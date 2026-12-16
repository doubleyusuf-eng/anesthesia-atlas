VERI.sorular = VERI.sorular || {};
VERI.sorular['ag03b-1'] = {
  no: 1, kok: 'Infusión epidural y seguridad', kagit: 'Paper B · Dolor', kaynak: '[[K8 C2 s. 1065–1067]]',
  onermeler: [
    { t: 'Ante un bloqueo motor persistente, primero se esperan dos horas para valorarlo.', d: false, n: 'Aunque la mayoría de los bloqueos remite en unas dos horas, un bloqueo persistente o creciente se investiga de inmediato. [[K8 C2 s. 1066]]' },
    { t: 'Para la toracotomía, T4–8 es el intervalo recomendado para el catéter.', d: true, n: 'La Tabla 81.5 empareja las intervenciones torácicas con este intervalo. [[K8 C2 s. 1065]]' },
    { t: 'En el ejemplo general de PCEA con ropivacaína epidural al 0,2% y fentanilo 5 µg/mL, el intervalo de bloqueo es de 20 min.', d: true, n: 'En esta fila, la velocidad basal es de 5 mL/h y el intervalo de bloqueo de 20 min. [[K8 C2 s. 1067]]' },
    { t: 'La causa principal del prurito por opioides neuroaxiales es la liberación periférica de histamina.', d: false, n: 'Se destacan los mecanismos centrales y no se atribuye el prurito a la liberación periférica de histamina. [[K8 C2 s. 1066]]' },
    { t: 'Tras un opioide neuroaxial puede requerirse una infusión de naloxona.', d: true, n: 'El efecto clínico de la naloxona puede ser más corto que la depresión respiratoria. [[K8 C2 s. 1067]]' }
  ]
};
VERI.sorular['ag03b-2'] = {
  no: 2, kok: 'Tolerancia a los opioides y conversión', kagit: 'Paper B · Dolor', kaynak: '[[K8 C2 s. 1071–1073]]',
  onermeler: [
    { t: 'El uso regular de 60 mg/día de morfina oral durante una semana cumple el criterio de tolerancia que da el libro.', d: true, n: 'Esta cantidad es el límite inferior recogido para la morfina oral. [[K8 C2 s. 1071]]' },
    { t: 'La dependencia física por sí sola demuestra un consumo compulsivo.', d: false, n: 'La abstinencia tras la suspensión brusca es una propiedad farmacológica. [[K8 C2 s. 1071]]' },
    { t: 'En la Tabla 81.7, a 30 mg de morfina oral corresponden 7,5 mg de hidromorfona parenteral.', d: false, n: 'Para la hidromorfona, 7,5 mg es el valor oral y 1,5 mg el parenteral. [[K8 C2 s. 1072]]' },
    { t: 'La tolerancia cruzada incompleta puede intensificar la respuesta al nuevo opioide más de lo esperado.', d: true, n: 'Como la conversión es aproximada, se requiere una titulación individual. [[K8 C2 s. 1073]]' },
    { t: 'La infusión basal de opioide IV a dosis altas se suspende bruscamente al administrar la primera dosis oral de liberación sostenida.', d: false, n: 'Se tiene en cuenta el inicio lento del efecto y la infusión se reduce gradualmente. [[K8 C2 s. 1073]]' }
  ]
};
VERI.sorular['ag03b-3'] = {
  no: 3, kok: 'Grupos especiales y ámbito del servicio', kagit: 'Paper B · Dolor', kaynak: '[[K8 C2 s. 1074–1076]]',
  onermeler: [
    { t: 'El aporte de oxígeno excluye la desaturación en el paciente con obesidad mórbida.', d: false, n: 'Aun sin AOS puede haber desaturación a pesar del aporte. [[K8 C2 s. 1075]]' },
    { t: 'La evidencia sobre añadir una infusión basal a la PCA sistémica en la AOS es limitada.', d: true, n: 'Los expertos discrepan sobre las consecuencias de evitar la infusión basal. [[K8 C2 s. 1075]]' },
    { t: 'En niños con dolor moderado pueden considerarse tanto el tratamiento oral como el regional.', d: true, n: 'El dolor moderado está dentro del rango de intensidades que cubren ambas vías. [[K8 C2 s. 1074]]' },
    { t: 'El dolor agudo por pancreatitis puede entrar en el ámbito del APS.', d: true, n: 'El APS también se ocupa del dolor agudo no quirúrgico. [[K8 C2 s. 1075]]' },
    { t: 'La hoja de valoración a pie de cama figura entre los documentos del APS.', d: true, n: 'El Cuadro 81.2 incluye esta hoja junto con las notas diarias y las órdenes basadas en protocolos. [[K8 C2 s. 1076]]' }
  ]
};

SAYFALAR['dersler/agri/03b'] = {
  grup: 'dersler',
  eyebrow: 'Dolor · Capítulo 3 · Lección 03b · suplemento de Miller',
  baslik: 'Pautas de epidural continua/PCEA, conversión equianalgésica en la tolerancia a opioides, seguridad en la AOS y servicio de dolor agudo (APS)',
  lede: '¿Cómo reduce el dolor con el movimiento y cómo cubre la necesidad basal de opioide? ¿Cómo influyen el riesgo respiratorio y el plan de alta en estas decisiones?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="ag03b-vas"><span>01</span>Analgesia epidural</button>
<button type="button" data-scroll="ag03b-seviye"><span>02</span>Incisión y catéter</button>
<button type="button" data-scroll="ag03b-akciger"><span>03</span>Funciones orgánicas</button>
<button type="button" data-scroll="ag03b-yan"><span>04</span>Efectos adversos</button>
<button type="button" data-scroll="ag03b-solunum"><span>05</span>Monitorización respiratoria</button>
<button type="button" data-scroll="ag03b-pompa"><span>06</span>Dispositivo de PCEA</button>
<button type="button" data-scroll="ag03b-rejim"><span>07</span>Regímenes de PCEA</button>
<button type="button" data-scroll="ag03b-kateter"><span>08</span>Seguridad del catéter</button>
<button type="button" data-scroll="ag03b-alternatif"><span>09</span>Otros métodos</button>
<button type="button" data-scroll="ag03b-tolerans"><span>10</span>Reconocer la tolerancia</button>
<button type="button" data-scroll="ag03b-donusum"><span>11</span>Equianalgesia</button>
<button type="button" data-scroll="ag03b-gecis"><span>12</span>Paso a vía oral</button>
<button type="button" data-scroll="ag03b-cocuk"><span>13</span>Analgesia en el niño</button>
<button type="button" data-scroll="ag03b-osa"><span>14</span>AOS y sueño</button>
<button type="button" data-scroll="ag03b-aps"><span>15</span>Servicio de dolor agudo</button>
<button type="button" data-scroll="ag03b-p1"><span>16</span>Part I</button>
<button type="button" data-scroll="ag03b-p2"><span>17</span>Part II</button>
<button type="button" data-scroll="ag03b-ozet"><span>18</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec" id="ag03b-vas">
<h2>¿Cómo cambia la puntuación de dolor a lo largo de los días?</h2>
<p class="intro">El resultado de la analgesia epidural continua depende del fármaco, de la dosis, del nivel del catéter, de cuándo se inicia la administración y de cuánto dura. [[K8 C2 s. 1064]]</p>
<div class="viz"><div class="viz-head"><h3>Dolor y número de observaciones desde el día de la intervención hasta el cuarto día</h3></div><div data-viz="ag03b_vas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las medias de la EVA se han leído de forma aproximada en la Figura 81.2. Las columnas muestran, a la misma escala, el número de observaciones diarias. Las vías de administración son esquemáticas. [[K8 C2 s. 1064]]</p></div>
<p>El catéter epidural puede aliviar el dolor posoperatorio agudo de forma segura y eficaz. [[K8 C2 s. 1064]] Los pacientes a quienes se añade una epidural durante la intervención bajo anestesia general pueden tener menos dolor y recuperarse más deprisa que quienes reciben solo anestesia general seguida de opioides sistémicos. [[K8 C2 s. 1064]]</p>
<p>En el gráfico, lea conjuntamente, para cada día, la media de la escala visual analógica (EVA) y el número de observaciones que contribuyen a esa media. [[K8 C2 s. 1064]] Los puntos huecos indican el opioide parenteral y los puntos llenos, la epidural. [[K8 C2 s. 1064]] La diferencia entre las medias de los grupos es más marcada en los primeros días. [[K8 C2 s. 1064]]</p>
<h3>Elección del fármaco en la infusión epidural continua</h3>
<ul>
<li><b>Solo anestésico local.</b> El efecto puede producirse en las raíces nerviosas espinales, en el ganglio de la raíz dorsal o en la médula espinal. [[K8 C2 s. 1064]] Permite evitar los efectos adversos de los opioides, pero el bloqueo sensitivo puede remitir y la analgesia ser insuficiente. [[K8 C2 s. 1064]] El bloqueo motor y la hipotensión también limitan su uso en monoterapia. [[K8 C2 s. 1065]]</li>
<li><b>Solo opioide.</b> Por lo general no causa bloqueo motor ni hipotensión por bloqueo simpático. [[K8 C2 s. 1065]] No está claro en qué medida el fentanilo y el sufentanilo, lipofílicos, actúan a nivel espinal o sistémico en la infusión continua. [[K8 C2 s. 1065]] Algunos datos sugieren una ventaja frente a la vía IV, pero su superioridad epidural en monoterapia no está establecida. [[K8 C2 s. 1065]]</li>
<li><b>Opioide hidrofílico.</b> El efecto epidural continuo de la morfina y la hidromorfona es sobre todo espinal. [[K8 C2 s. 1065]] Pueden ser útiles si el catéter no concuerda con la incisión o si el anestésico local causa hipotensión o bloqueo motor. [[K8 C2 s. 1065]] La morfina continua puede ofrecer mejor analgesia con menos efectos adversos que los bolos epidurales intermitentes. [[K8 C2 s. 1065]] Un opioide hidrofílico continuo también puede ser más eficaz que un opioide sistémico administrado a demanda. [[K8 C2 s. 1065]]</li>
<li><b>Combinación.</b> Al añadir un opioide al anestésico local, el dolor con el movimiento se controla mejor que con cada fármaco por separado y el bloqueo sensitivo remite menos. [[K8 C2 s. 1065]] La necesidad de anestésico local puede disminuir, pero la naturaleza de la interacción y su contribución a la frecuencia de efectos adversos no son seguras. [[K8 C2 s. 1065]] Esta infusión puede ser incluso superior a la analgesia opioide IV controlada por el paciente. [[K8 C2 s. 1065]]</li>
</ul>
<p>La bupivacaína y la ropivacaína se prefieren porque producen bloqueo sensitivo conservando en gran medida la función motora. [[K8 C2 s. 1065]] Tras la intervención se usan concentraciones más bajas que en la anestesia quirúrgica. [[K8 C2 s. 1065]] Para una titulación rápida se eligen con frecuencia opioides lipofílicos, aunque también pueden lograrse combinaciones eficaces con los hidrofílicos. [[K8 C2 s. 1065]] Aún no se han definido la mejor dosis según la cirugía y el nivel del catéter ni la eficacia comparada con la administración controlada por el paciente. [[K8 C2 s. 1065]]</p>
<h3>Beneficio y coste del adyuvante</h3>
<p>La clonidina y la adrenalina son de los fármacos adicionales más estudiados, pero ningún adyuvante ha recibido una aceptación generalizada. [[K8 C2 s. 1065]] La clonidina epidural se usa habitualmente a <b>5–20 µg/h</b>. [[K8 C2 s. 1065]] Actúa sobre los receptores α₂ de las fibras aferentes primarias y las interneuronas del asta dorsal, y a través de la vía noradrenérgica descendente. [[K8 C2 s. 1065]] La sedación, la hipotensión dependiente de la dosis y la bradicardia limitan su uso. [[K8 C2 s. 1065]]</p>
<p>Los antagonistas de los receptores NMDA, como la ketamina, podrían en teoría reducir la sensibilización central y potenciar el efecto del opioide epidural. [[K8 C2 s. 1065]] Se necesitan más datos sobre la eficacia y la seguridad de su administración epidural. [[K8 C2 s. 1065]] <a href="#/dersler/agri/03a">Difusión de los opioides neuroaxiales en el líquido cefalorraquídeo y PCA IV</a></p>
</section>

<section class="wrap blk ders-sec" id="ag03b-seviye">
<h2>¿Qué dermatomas debe cubrir el catéter?</h2>
<p class="intro">Un catéter acorde con la incisión puede lograr mejor analgesia con menos fármaco y reducir el bloqueo motor de las extremidades y la retención urinaria. [[K8 C2 s. 1065]] [[K8 C2 s. 1066]]</p>
<div class="viz"><div class="viz-head"><h3>Seleccione la zona quirúrgica y encuentre el nivel recomendado</h3></div><div data-viz="ag03b_seviye"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La columna y el catéter son esquemáticos. El intervalo resaltado indica los niveles recomendados. [[K8 C2 s. 1065]]</p></div>
<table class="tbl"><thead><tr><th>Incisión y nivel</th><th>Intervenciones de ejemplo</th></tr></thead><tbody>
<tr><th scope="row">Tórax · T4–8</th><td>Resección pulmonar, mastectomía radical, toracotomía y timectomía. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Abdomen superior · T6–8</th><td>Colecistectomía, esofagectomía, gastrectomía, resección hepática e intervención de Whipple. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Abdomen medio · T7–11</th><td>Cistoprostatectomía y nefrectomía. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Abdomen inferior · T8–11</th><td>Reparación del aneurisma de aorta abdominal, colectomía, prostatectomía radical e histerectomía abdominal total. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Extremidad inferior · L1–4</th><td>Derivación femoropoplítea, prótesis total de cadera o de rodilla. [[K8 C2 s. 1065]]</td></tr>
</tbody></table>
<p>Si para una toracotomía se elige un catéter lumbar bajo, el dolor puede persistir y el catéter puede retirarse antes de tiempo. [[K8 C2 s. 1065]] El bloqueo motor de las piernas es más frecuente con la colocación lumbar. [[K8 C2 s. 1066]] Una epidural torácica alta conserva la actividad simpática de las extremidades inferiores y puede reducir la retención urinaria y la necesidad de sonda vesical sistemática. [[K8 C2 s. 1066]] No se ha documentado que la colocación torácica cause más complicaciones neurológicas que la lumbar. [[K8 C2 s. 1066]]</p>
<p>En la cirugía torácica y abdominal, el beneficio sobre la morbilidad se asocia a una colocación torácica acorde con la incisión. [[K8 C2 s. 1066]] Con un catéter adecuado pueden disminuir el prurito, las náuseas, los vómitos y la hipotensión, la función intestinal puede recuperarse antes y el infarto de miocardio puede ser menos frecuente. [[K8 C2 s. 1068]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-akciger">
<h2>¿Qué resultados puede modificar la epidural torácica?</h2>
<p class="intro">En la cirugía torácica y abdominal, la analgesia epidural basada en anestésicos locales puede reducir las complicaciones pulmonares. [[K8 C2 s. 1068]]</p>
<div class="viz"><div class="viz-head"><h3>Dolor de la incisión, diafragma y respiración profunda</h3></div><div data-viz="ag03b_akciger"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La profundidad respiratoria, el flujo bronquial y el movimiento del diafragma son esquemáticos. [[K8 C2 s. 1068]]</p></div>
<p>El paciente cuyo dolor aumenta al inspirar profundamente puede limitar la profundidad de su respiración. [[K8 C2 s. 1068]] Con el control del dolor, respirar hondo y toser resulta más fácil, y también puede aliviarse el reflejo espinal que restringe el movimiento del diafragma. [[K8 C2 s. 1068]] Estos dos mecanismos explican cómo la epidural torácica puede preservar la función pulmonar. [[K8 C2 s. 1068]]</p>
<h3>Emparejar técnica y resultado</h3>
<p>La respuesta fisiológica a la cirugía se suprime sobre todo con las epidurales basadas en anestésicos locales. [[K8 C2 s. 1068]] En un análisis de 141 ensayos aleatorizados con un total de 9.559 personas, la mortalidad global fue aproximadamente un 30% menor con la anestesia y la analgesia neuroaxiales perioperatorias. [[K8 C2 s. 1068]] La comparación se hizo con anestesia general y opioides sistémicos, y la diferencia se observó sobre todo en pacientes de ortopedia. [[K8 C2 s. 1068]]</p>
<ul>
<li><b>Intestino.</b> La epidural torácica puede reducir la actividad simpática eferente, el consumo de opioides y los reflejos espinales que inhiben la motilidad. [[K8 C2 s. 1068]] Puede acelerar la motilidad sin aumentar las fugas de las anastomosis. [[K8 C2 s. 1068]] En la cirugía abdominal, con el anestésico local epidural la función intestinal se recupera antes que con el opioide epidural y pueden cumplirse antes los criterios de alta. [[K8 C2 s. 1068]]</li>
<li><b>Pulmón.</b> Un análisis de 48 ensayos aleatorizados y un estudio de gran tamaño describen una reducción de las infecciones y de las complicaciones pulmonares con la administración de anestésico local a nivel torácico. [[K8 C2 s. 1068]] En los pacientes que recibieron opioide epidural, bloqueo intercostal, infiltración de la herida o analgesia intrapleural, las complicaciones pulmonares no disminuyeron de forma significativa. [[K8 C2 s. 1068]] Un metanálisis posterior también respaldó el beneficio pulmonar de la epidural torácica. [[K8 C2 s. 1068]]</li>
<li><b>Corazón.</b> El bloqueo torácico segmentario puede reducir el riesgo de infarto al disminuir la respuesta de estrés y la hipercoagulabilidad y al redistribuir el flujo coronario. [[K8 C2 s. 1068]] En experimentos se redujo la vasoconstricción simpática, mejoró la perfusión de la zona de riesgo y disminuyeron la gravedad de la isquemia o el área del infarto. [[K8 C2 s. 1068]] En la cirugía cardiaca se han descrito menos arritmias supraventriculares y complicaciones respiratorias. [[K8 C2 s. 1068]]</li>
<li><b>Límite de la evidencia.</b> No está claro el beneficio independiente de la epidural posoperatoria sobre la trombosis venosa profunda, la embolia pulmonar y el fracaso del injerto vascular, que disminuyen con la anestesia regional intraoperatoria. [[K8 C2 s. 1068]] Los efectos sobre la cognición y la inmunidad también son inciertos. [[K8 C2 s. 1068]] La superioridad analgésica es más constante; la satisfacción y la calidad de vida relacionada con la salud pueden mejorar, pero son difíciles de medir. [[K8 C2 s. 1068]]</li>
</ul>
<p>Posibles explicaciones son la menor inmunosupresión con las técnicas regionales, el menor uso de anestésicos inhalatorios y opioides, la mejor oxigenación tisular por la simpatectomía y el efecto de los anestésicos locales sobre las células tumorales. [[K8 C2 s. 1068]] Debido al gran número de variables, el efecto sobre la recurrencia del cáncer es incierto. [[K8 C2 s. 1069]] En la prótesis de cadera o de rodilla, la técnica neuroaxial puede reducir la infección del sitio quirúrgico en comparación con la anestesia general. [[K8 C2 s. 1069]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-yan">
<h2>Hipotensión, bloqueo motor y prurito: la primera distinción</h2>
<p class="intro">Ante una hipotensión se descartan la pérdida de volumen, la hemorragia y el gasto cardiaco bajo; si la respiración se deteriora, también un accidente cerebrovascular, el edema pulmonar y la sepsis. [[K8 C2 s. 1066]]</p>
<div class="viz"><div class="viz-head"><h3>Frecuencia en la revisión e intervalo de confianza del 95%</h3></div><div data-viz="ag03b_yan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El punto indica la media y los extremos, el intervalo de confianza del 95%. El dispositivo y los cortes son esquemáticos. [[K8 C2 s. 1066]]</p></div>
<p>El régimen de analgesia, la vigilancia neurológica, el tratamiento de los efectos adversos y los hallazgos críticos ante los que debe avisarse al médico deben constar en las órdenes escritas y en los protocolos de enfermería. [[K8 C2 s. 1066]]</p>
<ul>
<li><b>Hipotensión.</b> El anestésico local bloquea las fibras simpáticas. [[K8 C2 s. 1066]] En la revisión, la frecuencia media es del 5,6% (intervalo de confianza del 95%: 3,0–10,2%). [[K8 C2 s. 1066]] En los casos no críticos se trata la causa y pueden reducirse la velocidad de infusión o la concentración. [[K8 C2 s. 1066]] Como la contribución del opioide neuroaxial a la presión arterial es baja, puede plantearse una infusión solo de opioide. [[K8 C2 s. 1066]]</li>
<li><b>Bloqueo motor.</b> Aparece en las piernas en un 2–3% aproximadamente y puede causar úlceras por presión en el talón. [[K8 C2 s. 1066]] En un metanálisis de analgesia epidural controlada por el paciente (PCEA) la media fue del 3,2%. [[K8 C2 s. 1066]] Una concentración baja y una colocación acorde con la incisión pueden reducir el riesgo. [[K8 C2 s. 1066]] Al detener la infusión, la mayoría de los bloqueos remite en unas 2 horas. [[K8 C2 s. 1066]] <b>Un bloqueo persistente o creciente se evalúa de inmediato.</b> [[K8 C2 s. 1066]] Se consideran el hematoma espinal, el absceso y la migración del catéter al espacio intratecal. [[K8 C2 s. 1066]]</li>
</ul>
<h3>Náuseas y vómitos</h3>
<p>Con una dosis única de opioide neuroaxial la frecuencia puede alcanzar el 50% y, en la infusión continua, la frecuencia acumulada puede llegar al 80%. [[K8 C2 s. 1066]] En general, los vómitos son similares en los grupos de opioide epidural y sistémico y son más frecuentes en las mujeres, con independencia del método. [[K8 C2 s. 1066]] Un efecto de la dosis es posible, pero en un metanálisis el riesgo no aumentó al comparar la morfina intratecal &gt;0,3 mg con &lt;0,3 mg. [[K8 C2 s. 1066]]</p>
<p>Puede influir que el opioide alcance, a través del líquido cefalorraquídeo, el área postrema del bulbo raquídeo. [[K8 C2 s. 1066]] Con fentanilo epidural, solo o con anestésicos locales, se han descrito menos náuseas y vómitos que con morfina. [[K8 C2 s. 1066]] En el tratamiento se han usado naloxona, droperidol, metoclopramida, dexametasona, ondansetrón y escopolamina transdérmica. [[K8 C2 s. 1066]]</p>
<h3>Prurito y vejiga</h3>
<p>El prurito con opioide epidural o intratecal es de aproximadamente el 60% y, con anestésico local epidural u opioide sistémico, del 15–18%. [[K8 C2 s. 1066]] En la revisión que evalúa conjuntamente distintos regímenes se encontró un 16,1% (12,8–20%) para la analgesia epidural y un 13,8% (10,7–17,5%) para la PCA IV con opioides. [[K8 C2 s. 1066]]</p>
<p>La liberación periférica de histamina no explica el prurito. [[K8 C2 s. 1066]] Con la extensión craneal pueden estimularse los receptores opioides de un centro bulbar, del núcleo del trigémino o de las raíces nerviosas. [[K8 C2 s. 1066]] La relación con la dosis no está clara. [[K8 C2 s. 1066]] La naloxona IV, la naltrexona, la nalbufina y el droperidol parecen eficaces, y los antagonistas de los receptores de serotonina pueden ser útiles en la prevención. [[K8 C2 s. 1066]] La morfina epidural se asocia a la reactivación del herpes labial tras el parto. [[K8 C2 s. 1066]]</p>
<p>Por los receptores opioides espinales, la contracción del detrusor se debilita. [[K8 C2 s. 1067]] La retención es más frecuente que con la vía sistémica y no parece depender de la dosis de opioide. [[K8 C2 s. 1067]] Aunque se ha descrito un 23% sobre todo en pacientes que reciben analgesia epidural, la sonda vesical sistemática en la cirugía mayor puede ocultar la frecuencia real. [[K8 C2 s. 1067]] La naloxona a dosis baja puede resolver la retención, pero también puede revertir la analgesia. [[K8 C2 s. 1067]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-solunum">
<h2>¿Por qué no basta la frecuencia respiratoria?</h2>
<p class="intro">Tras un opioide neuroaxial, la frecuencia respiratoria por sí sola no indica de forma fiable el estado del paciente ni una depresión inminente. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Efecto precoz y ventana de riesgo tardío</h3></div><div data-viz="ag03b_solunum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La difusión y los trazados respiratorios son esquemáticos. El eje horizontal no representa a escala el tiempo transcurrido. [[K8 C2 s. 1067]]</p></div>
<p>Con una dosis adecuada de opioide neuroaxial, la depresión respiratoria no es más frecuente que con la vía sistémica. [[K8 C2 s. 1066]] La frecuencia típica, que varía con la dosis, es del 0,1–0,9%. [[K8 C2 s. 1066]] Si se define solo por la respiración lenta, se espera menos del 1%. [[K8 C2 s. 1067]] En los estudios también se usan como criterios la saturación de oxígeno, la presión parcial de dióxido de carbono y la necesidad de fármacos para estimular o restablecer la respiración. [[K8 C2 s. 1067]]</p>
<ul>
<li><b>Precoz.</b> Los opioides lipofílicos pueden causar una depresión grave en la fase precoz, pero su efecto tardío es menor que el de los hidrofílicos. [[K8 C2 s. 1067]]</li>
<li><b>Tardía.</b> Se asocia a la extensión craneal del opioide hidrofílico y se observa sobre todo en las 12 horas siguientes a la inyección de morfina. [[K8 C2 s. 1067]]</li>
<li><b>Factores que aumentan el riesgo.</b> Son importantes la dosis alta, la edad avanzada, el uso simultáneo de opioides sistémicos o sedantes, la cirugía larga o extensa y las enfermedades concomitantes, como la apnea obstructiva del sueño (AOS). [[K8 C2 s. 1067]]</li>
<li><b>Intervención.</b> El libro describe la naloxona en incrementos de 0,1–0,4 mg junto con el manejo de la vía aérea cuando es necesario. [[K8 C2 s. 1067]] Como su efecto es más corto que el del opioide neuroaxial, puede requerirse una infusión continua de 0,5–5 µg/kg/h. [[K8 C2 s. 1067]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-pompa">
<h2>¿Cómo se añade la demanda del paciente al flujo basal?</h2>
<p class="intro">Frente a la infusión epidural continua de velocidad fija, la PCEA puede adaptar la dosis a la necesidad de cada persona, reducir el consumo de fármaco y aumentar la satisfacción. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Bomba, solución y mando del paciente</h3></div><div data-viz="ag03b_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Con la PCEA puede lograrse mejor control del dolor que con la analgesia IV controlada por el paciente (PCA). [[K8 C2 s. 1067]] En la PCEA la infusión basal se usa con más frecuencia que en la PCA IV y puede proporcionar mejor analgesia que la dosis de demanda por sí sola. [[K8 C2 s. 1067]]</p>
<p>En dos series observacionales en plantas de hospitalización quirúrgica convencionales, cada una con más de 1.000 pacientes, la analgesia fue adecuada en más del 90%. [[K8 C2 s. 1067]] Sobre diez, la mediana del dolor fue de 1 en reposo y de 4 con la actividad. [[K8 C2 s. 1067]] Las proporciones siguientes fueron similares a las descritas con la infusión epidural continua. [[K8 C2 s. 1067]]</p>
<table class="tbl"><thead><tr><th>Durante la PCEA</th><th>Frecuencia descrita en las dos series</th></tr></thead><tbody>
<tr><th scope="row">Prurito</th><td>1,8–16,7% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Náuseas</th><td>3,8–14,8% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Sedación</th><td>13,2% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Hipotensión</th><td>4,3–6,8% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Bloqueo motor</th><td>0,1–2% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Depresión respiratoria</th><td>0,2–0,3% [[K8 C2 s. 1067]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec" id="ag03b-rejim">
<h2>Solución, velocidad basal, demanda y bloqueo</h2>
<p class="intro">Los ajustes óptimos de la PCEA no están establecidos. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo se ha aplicado la misma mezcla en distintas cirugías?</h3></div><div data-viz="ag03b_rejim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La bomba y el flujo son esquemáticos. El sombreado muestra el intervalo en el que la tabla admite varios intervalos de bloqueo. [[K8 C2 s. 1067]]</p></div>
<p>Para limitar el bloqueo motor y la depresión respiratoria se usan conjuntamente un anestésico local a baja concentración y un opioide. [[K8 C2 s. 1067]] Se eligen con frecuencia los opioides lipofílicos de inicio rápido y acción más corta. [[K8 C2 s. 1068]] La bupivacaína o la ropivacaína diluidas pueden proporcionar una analgesia potente sin un bloqueo motor marcado. [[K8 C2 s. 1068]]</p>
<p>En la tabla, <b>B</b> es bupivacaína, <b>R</b> ropivacaína, <b>F</b> fentanilo y <b>S</b> sufentanilo. [[K8 C2 s. 1067]] Las concentraciones de opioide se leen en µg/mL, la velocidad basal en mL/h y el intervalo de bloqueo en min. [[K8 C2 s. 1067]] En la tabla impresa no se indica la unidad en la columna de la dosis de demanda. [[K8 C2 s. 1067]]</p>
<table class="tbl"><thead><tr><th>Zona y solución</th><th>Basal / demanda / bloqueo</th></tr></thead><tbody>
<tr><th scope="row">General · B 0,05% + F 4</th><td>4 / 2 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">General · B 0,0625% + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">General · B 0,1% + F 5</th><td>6 / 2 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">General · R 0,2% + F 5</th><td>5 / 2 / 20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Tórax · B 0,0625% + F 5 †</th><td>3–4 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Abdomen · B 0,0625% + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Abdomen · B 0,125% + S 0,5</th><td>3–5 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Abdomen · R 0,1–0,2% + F 2</th><td>3–5 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Extremidad inferior · B 0,0625–0,125% + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
</tbody></table>
<div class="note plain"><b>Nota del Atlas.</b> En la tabla traducida se ha omitido la unidad de la dosis de demanda; en la PCEA la dosis de demanda se programa como volumen de la mezcla, en mL.</div>
<h3>Dos programas distintos con la misma solución</h3>
<p>Compare los ejemplos de tórax y abdomen con bupivacaína al 0,0625% y fentanilo 5 µg/mL. [[K8 C2 s. 1067]] La velocidad basal es de 3–4 mL/h en el tórax y de 4–6 mL/h en el abdomen. [[K8 C2 s. 1067]] Con dosis de demanda de 2–3 y 3–4 respectivamente, el intervalo de bloqueo es de 10–20 min en ambas filas. [[K8 C2 s. 1067]]</p>
<p>En los regímenes generales, en la fila de ropivacaína al 0,2% con fentanilo 5 µg/mL el bloqueo figura con un único valor, 20 min. [[K8 C2 s. 1067]] Si en la figura lleva el tiempo transcurrido a 10 min, en esta fila el bloqueo continúa, mientras que en los demás ejemplos la respuesta depende del intervalo de bloqueo elegido. [[K8 C2 s. 1067]]</p>
<p>† Los ejemplos marcados son regímenes de uso habitual en el Hospital Johns Hopkins. [[K8 C2 s. 1067]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-kateter">
<h2>Si el catéter no funciona o el bloqueo cambia</h2>
<p class="intro">El catéter inoperante, la finalización precoz y la migración del catéter a otro espacio son problemas distintos. [[K8 C2 s. 1069]]</p>
<div class="viz"><div class="viz-head"><h3>Superficie del catéter, colonización e infección</h3></div><div data-viz="ag03b_kateter"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los cortes y las ampliaciones son esquemáticos. Los porcentajes corresponden a infusiones de menos de cuatro días. [[K8 C2 s. 1069]]</p></div>
<p>En una revisión, la incidencia de complicaciones neurológicas tras un bloqueo neuroaxial central fue inferior a 4 de cada 10.000 (0,04%) y la de neuropatía tras un bloqueo periférico, inferior a 3 de cada 100 (3%). [[K8 C2 s. 1069]] Con ambos métodos el daño neurológico permanente es raro. [[K8 C2 s. 1069]]</p>
<h3>Anticoagulación y hematoma</h3>
<p>Tras la introducción de la heparina de bajo peso molecular en 1993 en Norteamérica, aumentaron las notificaciones de hematoma espinal. [[K8 C2 s. 1069]] Los estudios observacionales y retrospectivos no demuestran una seguridad absoluta. [[K8 C2 s. 1069]] La evidencia es limitada porque el hematoma es infrecuente, y el riesgo obstétrico puede diferir del de los pacientes quirúrgicos. [[K8 C2 s. 1069]]</p>
<ul>
<li>En las recomendaciones de la ASRA, el momento de colocar la aguja o el catéter y de retirar el catéter se determina según la farmacocinética de cada fármaco. [[K8 C2 s. 1069]] Para el detalle por fármacos, véanse las <a href="#/dersler/klinik/22b">guías de bloqueo neuroaxial y anticoagulantes</a>.</li>
<li>El uso combinado de varios anticoagulantes puede aumentar el riesgo de hemorragia. [[K8 C2 s. 1069]] El régimen de analgesia debe permitir una exploración neurológica frecuente. [[K8 C2 s. 1069]] En algunos casos el seguimiento continúa 24 horas después de retirar el catéter. [[K8 C2 s. 1069]]</li>
<li>Existen también series de observación con catéteres retirados fuera de los límites de las guías, pero no definen un intervalo de tiempo seguro. [[K8 C2 s. 1069]]</li>
</ul>
<h3>¿Cómo se interpreta el cultivo del catéter?</h3>
<p>La infección puede ser de origen interno o externo. [[K8 C2 s. 1069]] La infección asociada a la epidural es de aproximadamente 1 de cada 1.000, y las infecciones graves, como la meningitis y el absceso espinal, son menos de 1 de cada 10.000. [[K8 C2 s. 1069]] En las series con una mayor tasa de abscesos destacan la cateterización prolongada, la inmunosupresión, la neoplasia maligna o el traumatismo. [[K8 C2 s. 1069]] En la cirugía general, el uso de unos 2–4 días no suele asociarse a absceso. [[K8 C2 s. 1069]]</p>
<p>En infusiones de menos de cuatro días, la inflamación superficial o la celulitis pueden ser del 4–14% y la colonización del catéter del 20–35%. [[K8 C2 s. 1069]] La positividad del cultivo aumenta con la duración, pero la colonización predice mal la infección del espacio epidural. [[K8 C2 s. 1069]] La Sociedad Americana de Anestesiólogos (ASA) ha publicado recomendaciones para la prevención, el diagnóstico y el manejo de la infección neuroaxial. [[K8 C2 s. 1069]]</p>
<h3>Medida del éxito</h3>
<p>Si se cuentan juntos el catéter que no funciona y la finalización precoz por cualquier causa, el fracaso es de aproximadamente el 6–25% y, en muchos centros, del 10–20%. [[K8 C2 s. 1069]] La media de la finalización precoz por sí sola es del 5,7% (intervalo de confianza del 95%: 4,0–7,4%). [[K8 C2 s. 1069]] Si para el éxito se exigen también analgesia suficiente mientras el catéter permanece, movilización y rehabilitación, cada centro puede determinar la tasa real mediante su propia auditoría. [[K8 C2 s. 1069]]</p>
<ul>
<li>El catéter puede desplazarse al espacio intratecal, intravascular o subcutáneo y perder su eficacia. [[K8 C2 s. 1069]] Las dos primeras formas de migración son menos frecuentes que el conjunto de los fallos del catéter. [[K8 C2 s. 1069]]</li>
<li>La aspiración antes del bolo, la dosis de prueba con adrenalina y la administración fraccionada del anestésico local pueden ayudar a prevenir el bloqueo raquídeo alto o total, las convulsiones y la neurotoxicidad. [[K8 C2 s. 1069]]</li>
<li>No está claro si la epidural con anestésico local enmascara durante mucho tiempo el síndrome compartimental de la extremidad inferior. [[K8 C2 s. 1069]] También se ha descrito retraso diagnóstico con los opioides sistémicos. [[K8 C2 s. 1069]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-alternatif">
<h2>¿Qué cabe esperar de las opciones distintas de la epidural?</h2>
<p class="intro">La analgesia periférica de inyección única o continua puede lograr mejor control del dolor regional que el opioide sistémico. [[K8 C2 s. 1069]]</p>
<div class="viz"><div class="viz-head"><h3>Compare las duraciones del efecto descritas en los estudios</h3></div><div data-viz="ag03b_alternatif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los cortes son esquemáticos. Los tiempos corresponden a estudios y criterios de valoración distintos. [[K8 C2 s. 1070–1071]]</p></div>
<p>Las <a href="#/dersler/klinik/23a">técnicas de catéter periférico y ecografía</a> figuran entre las opciones posoperatorias, junto con la infiltración de la herida y los bloqueos del plexo braquial o lumbar, femoral, ciático-poplíteo y del cuero cabelludo. [[K8 C2 s. 1069]] [[K8 C2 s. 1070]] Pueden disminuir los efectos adversos de los opioides respecto a la vía sistémica y la inestabilidad hemodinámica y el riesgo de hematoma espinal respecto a la técnica neuroaxial. [[K8 C2 s. 1070]]</p>
<ul>
<li><b>Inyección única.</b> Contribuye a la anestesia durante la intervención o a la analgesia posterior. [[K8 C2 s. 1070]] Frente al placebo, disminuyen el dolor, el uso de opioides y los efectos adversos, y aumenta la satisfacción. [[K8 C2 s. 1070]] La analgesia puede prolongarse hasta 24 horas, y la dexametasona, la clonidina o la dexmedetomidina pueden aumentar la duración o la calidad del bloqueo. [[K8 C2 s. 1070]]</li>
<li><b>Catéter.</b> Puede colocarse con neuroestimulación o con ecografía. [[K8 C2 s. 1070]] La administración continua o controlada por el paciente mejora la analgesia y la satisfacción y reduce los efectos adversos respecto al opioide sistémico. [[K8 C2 s. 1070]] La movilidad articular pasiva puede recuperarse antes, y pueden acelerarse la preparación para el alta y la salida del hospital o de la rehabilitación. [[K8 C2 s. 1070]] Con una bomba portátil es posible la infusión en el domicilio. [[K8 C2 s. 1070]] No están claros la elección del fármaco, de la concentración, del opioide y del adyuvante, ni la mejor combinación de administración continua, intermitente o controlada por el paciente. [[K8 C2 s. 1070]]</li>
</ul>
<h3>Tórax y abdomen</h3>
<table class="tbl"><thead><tr><th>Método</th><th>Resultado posoperatorio</th></tr></thead><tbody>
<tr><th scope="row"><a href="#/dersler/klinik/23g">Paravertebral torácico</a></th><td>En el dolor torácico (especialmente el mamario), el del abdomen superior y el causado por fracturas costales, es posible un efecto somático, simpático o epidural. [[K8 C2 s. 1070]] Con inyección única o infusión se han descrito una analgesia igual o mejor que con la epidural torácica, menos hipotensión y menos complicaciones pulmonares. [[K8 C2 s. 1070]] Con catéter, las puntuaciones de dolor con la administración continua son más bajas que con el bolo intermitente. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row"><a href="#/dersler/klinik/23h">Plano del transverso del abdomen (TAP)</a></th><td>Por lo general el bloqueo se dirige a las fibras aferentes de la pared abdominal bajo guía ecográfica. [[K8 C2 s. 1070]] Los estudios se han hecho sobre todo en adultos y algunos en niños. [[K8 C2 s. 1070]] Disminuyen el consumo de morfina y las náuseas y los vómitos, y probablemente también el dolor. [[K8 C2 s. 1070]] El beneficio es más claro en las primeras 24 horas, pero no están definidos el procedimiento, la dosis, la técnica ni el momento. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Otras técnicas de tronco</th><td>El bloqueo del cuadrado lumbar, el del plano del erector de la columna y la crioanalgesia figuran entre las opciones. [[K8 C2 s. 1070]] Faltan comparaciones directas de los bloqueos de tronco nuevos con los métodos establecidos. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Interpleural</th><td>Puede producir bloqueo sensitivo o simpático. [[K8 C2 s. 1070]] En la toracotomía queda por detrás de los métodos epidural y paravertebral en el control del dolor, la preservación de la función pulmonar y la reducción de las complicaciones pulmonares. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Intercostal</th><td>Es de acción corta y puede repetirse, pero el riesgo de neumotórax aumenta con la repetición: se han descrito un 1,4% por nervio y un 8,7% por paciente. [[K8 C2 s. 1070]] Al igual que con el método interpleural, no reduce las complicaciones pulmonares en comparación con la epidural. [[K8 C2 s. 1070]]</td></tr>
</tbody></table>
<h3>Articulación y herida</h3>
<p>El aumento de los receptores opioides en las terminaciones aferentes primarias durante la inflamación ha hecho esperar con el opioide local una analgesia de hasta 24 horas y menos dolor crónico. [[K8 C2 s. 1070]] Sin embargo, la revisión sistemática no ha confirmado la eficacia de la morfina intraarticular tras la artroscopia de rodilla, y no puede descartarse un efecto sistémico. [[K8 C2 s. 1070]] Los antiinflamatorios no esteroideos (AINE) intraarticulares pueden proporcionar una analgesia periférica significativa. [[K8 C2 s. 1070]] El efecto de los anestésicos locales es de duración limitada y su beneficio clínico es incierto. [[K8 C2 s. 1070]]</p>
<p>Aunque hay estudios que respaldan la infiltración de la herida, el anestésico local administrado por catéteres de herida puede no reducir la intensidad del dolor. [[K8 C2 s. 1070]] La infiltración de gran volumen se usa, sobre todo en la prótesis de rodilla, por su sencillez y porque no requiere un manejo adicional posterior. [[K8 C2 s. 1071]] En una revisión de 27 ensayos aleatorizados sobre prótesis de cadera y de rodilla se describieron, en la rodilla, menos dolor y menor necesidad de opioides hasta 72 horas. [[K8 C2 s. 1071]] También se han descrito casos de condrólisis glenohumeral con la infusión de anestésico local. [[K8 C2 s. 1071]]</p>
<h3>Contribución no farmacológica</h3>
<ul>
<li>En la estimulación nerviosa eléctrica transcutánea (TENS), puede influir la modificación de la transmisión nociceptiva espinal o la liberación de encefalinas endógenas. [[K8 C2 s. 1071]] La TENS y la acupuntura pueden reducir el dolor, la necesidad de opioides, los efectos adversos y la activación simpatoadrenal. [[K8 C2 s. 1071]] Estos métodos no invasivos son relativamente seguros, pero los problemas metodológicos de los estudios dificultan una interpretación definitiva. [[K8 C2 s. 1071]]</li>
<li>La movilización precoz mejora la función en la cirugía ortopédica. [[K8 C2 s. 1071]] La reducción de las conductas de dolor en modelos quirúrgicos de dolor neuropático se ha observado en animales. [[K8 C2 s. 1071]] El ejercicio y la actividad son opciones baratas y accesibles. [[K8 C2 s. 1071]]</li>
<li>El dolor tiene aspectos sensoriales y emocionales. [[K8 C2 s. 1071]] La personalidad, el sexo, la edad, la cultura, el miedo, la depresión, la ira y el modo de afrontamiento pueden modificar la respuesta al dolor de la incisión. [[K8 C2 s. 1071]] Los enfoques cognitivos y conductuales pueden reducir el malestar y el dolor y aumentar la respuesta al fármaco. [[K8 C2 s. 1071]] En la respuesta al placebo puede intervenir la activación de los opioides endógenos. [[K8 C2 s. 1071]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-tolerans">
<h2>Tolerancia, dependencia física y trastorno por consumo</h2>
<p class="intro">Los pacientes que reciben opioides por dolor crónico, quienes los consumen por un trastorno por consumo de sustancias y los que presentan ambas situaciones pueden desarrollar tolerancia. [[K8 C2 s. 1071]]</p>
<div class="viz"><div class="viz-head"><h3>Diferencia entre el criterio de uso regular y la equianalgesia</h3></div><div data-viz="ag03b_tolerans"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El calendario y los envases son esquemáticos. El número de cápsulas no indica una dosis. [[K8 C2 s. 1071–1072]]</p></div>
<p>No existe un único tiempo ni una única dosis a partir de los cuales comience la tolerancia. [[K8 C2 s. 1071]] La definición de la FDA que recoge el libro exige <b>al menos una semana</b> de uso regular y una exposición al menos equivalente a una de las opciones siguientes. [[K8 C2 s. 1071]]</p>
<table class="tbl"><thead><tr><th>Fármaco y vía</th><th>Límite inferior usado en la definición</th></tr></thead><tbody>
<tr><th scope="row">Morfina oral</th><td>60 mg/día [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Fentanilo transdérmico</th><td>25 µg/h [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oxicodona oral</th><td>30 mg/día [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Hidromorfona oral</th><td>8 mg/día [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oximorfona oral</th><td>25 mg/día [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Otro opioide</th><td>Dosis equianalgésica [[K8 C2 s. 1071]]</td></tr>
</tbody></table>
<ul>
<li>La <b>tolerancia</b> es la necesidad de una cantidad mayor para mantener la misma analgesia. [[K8 C2 s. 1071]]</li>
<li>La <b>dependencia física</b> se manifiesta por la aparición de un síndrome de abstinencia tras la suspensión brusca o la administración de un antagonista. [[K8 C2 s. 1071]]</li>
<li>La <b>adicción</b> es un trastorno crónico en la que persiste el consumo compulsivo pese al daño físico, psíquico o social. [[K8 C2 s. 1071]] Las dos primeras propiedades farmacológicas, por sí solas, no permiten establecer este diagnóstico. [[K8 C2 s. 1071]]</li>
</ul>
<h3>Dos necesidades analgésicas distintas en el pase de visita</h3>
<p>En pacientes tolerantes a los opioides pueden ser menos fiables los métodos de valoración del dolor basal y de la respuesta al tratamiento utilizados en pacientes sin exposición previa a opioides. [[K8 C2 s. 1071]] Es previsible que los pacientes refieran dolor intenso y existe riesgo de tratamiento insuficiente por temor a la dependencia o a los efectos adversos. [[K8 C2 s. 1071]] A la puntuación del paciente añada su capacidad de respirar hondo, toser y moverse. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]]</p>
<p>No todos los pacientes con dolor crónico son tolerantes a los opioides. [[K8 C2 s. 1072]] El objetivo hospitalario es lograr, para el <a href="#/dersler/agri/01a">dolor crónico</a>, un tratamiento ambulatorio estable y, cuando sea necesario, más adecuado. [[K8 C2 s. 1072]] No se espera resolver un dolor crónico refractario en una estancia corta, y la desintoxicación no suele considerarse un objetivo perioperatorio adecuado. [[K8 C2 s. 1072]]</p>
<ul>
<li>Conozca las expectativas del paciente, de su familia y del cirujano y comparta el plan pronto con el paciente, el equipo quirúrgico y enfermería. [[K8 C2 s. 1072]] Investigue también las fuentes de malestar no nociceptivas. [[K8 C2 s. 1072]]</li>
<li>Cubra la necesidad basal y aborde aparte el dolor de la incisión. [[K8 C2 s. 1072]] Anticipe el aumento de la necesidad de analgésicos, valore los fármacos adicionales y las técnicas regionales y planifique el paso a la vía oral. [[K8 C2 s. 1072]]</li>
<li>El efecto de los fármacos adicionales iniciados durante el ingreso sobre el dolor crónico puede ser limitado. [[K8 C2 s. 1072]] El uso regular de AINE puede potenciar la analgesia aguda y reducir el consumo de opioides. [[K8 C2 s. 1072]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-donusum">
<h2>¿Cómo se comparan las dosis al cambiar de vía o de opioide?</h2>
<p class="intro">La Tabla 81.7 ofrece equivalentes iniciales aproximados, y la dosis se ajusta según la respuesta del paciente. [[K8 C2 s. 1072]]</p>
<div class="viz"><div class="viz-head"><h3>De la morfina oral al equivalente parenteral y luego a la fracción basal</h3></div><div data-viz="ag03b_donusum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El émbolo esquemático solo muestra la fracción basal elegida. El cálculo es un ejercicio de tabla. [[K8 C2 s. 1072]]</p></div>
<p>En el paciente tolerante a los opioides no se recomienda un régimen con fármaco solo a demanda, porque deja sin cubrir la necesidad basal. [[K8 C2 s. 1072]] Cubrir la necesidad basal puede mejorar la analgesia y prevenir la abstinencia. [[K8 C2 s. 1072]] Hasta que se reanude la ingesta oral, esta necesidad suele poder cubrirse por vía IV. [[K8 C2 s. 1072]] En el ejemplo de PCA IV del libro, se cubre como basal el <b>50–100%</b> de la necesidad inicial y, para el dolor de la incisión, se define además una dosis de demanda. [[K8 C2 s. 1072]] Puede requerirse una dosis de demanda mayor, y el flujo basal y la dosis de demanda pueden reevaluarse a intervalos frecuentes. [[K8 C2 s. 1072]]</p>
<h3>Lea primero la vía y después el fármaco</h3>
<p>Si solo cambia la vía de administración, avance por la misma fila. [[K8 C2 s. 1072]] Por ejemplo, la razón entre los equivalentes oral y parenteral de la morfina es 30/10, mientras que la de la hidromorfona es 7,5/1,5. [[K8 C2 s. 1072]] Si también cambia el fármaco, elija el valor del fármaco anterior en la vía usada y el del fármaco nuevo en la vía de destino. [[K8 C2 s. 1072]]</p>
<p>En la tabla, 20 mg de oxicodona oral, 30 mg de morfina oral y 1,5 mg de hidromorfona parenteral son aproximadamente equianalgésicos. [[K8 C2 s. 1072]] La respuesta del paciente al tratamiento puede diferir de esta relación aproximada. [[K8 C2 s. 1072]]</p>
<h3>Equivalencias aproximadas</h3>
<p>Cada fila se compara con 30 mg de morfina oral o 10 mg de morfina parenteral. [[K8 C2 s. 1072]] El primer valor indica la dosis oral y el segundo la parenteral, en mg. [[K8 C2 s. 1072]] El guion significa que no se da valor para esa vía. [[K8 C2 s. 1072]] Las velocidades transdérmicas se indican aparte. [[K8 C2 s. 1072]]</p>
<table class="tbl"><thead><tr><th>Opioide</th><th>Oral / parenteral</th></tr></thead><tbody>
<tr><th scope="row">Morfina</th><td>30 / 10 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Buprenorfina</th><td>— / 0,4 · transdérmica 7,5 µg/h [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Butorfanol</th><td>— / 2 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Codeína</th><td>200 / 125 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Fentanilo</th><td>— / 0,1 · transdérmico 16,5 µg/h [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Hidrocodona</th><td>30 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Hidromorfona</th><td>7,5 / 1,5 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Levorfanol</th><td>4 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Metadona</th><td>10 / 5 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Nalbufina</th><td>— / 10 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Oxicodona</th><td>20 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Oximorfona</th><td>10 / 1 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Pentazocina</th><td>150 / 60 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Tapentadol</th><td>100 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Tramadol</th><td>300 / — [[K8 C2 s. 1072]]</td></tr>
</tbody></table>
<p>El libro sitúa la buprenorfina y el fentanilo como mucho más potentes que la morfina, y el butorfanol, la hidromorfona, el levorfanol, la metadona, la nalbufina, la oxicodona y la oximorfona en el grupo de los que son más potentes que la morfina. [[K8 C2 s. 1072]] La hidrocodona se clasifica como aproximadamente equivalente o algo más débil; la codeína, la pentazocina y el tapentadol, como más débiles; y el tramadol, como claramente más débil. [[K8 C2 s. 1072]]</p>
<div class="note plain"><b>Nota del Atlas.</b> La tabla da para la metadona una única razón fija; en realidad, cuanto mayor es la dosis previa de opioide, mayor es la potencia relativa de la metadona, y la conversión directa con esta razón puede causar una sobredosis. El butorfanol, la nalbufina y la pentazocina, en cambio, pueden desencadenar abstinencia en el paciente tolerante a los opioides, y el valor de la tabla no hace segura la transición a estos fármacos.</div>
<h3>Cálculo de ejemplo</h3>
<p>Para 60 mg/día de morfina oral, la operación 60 × 10 / 30 da un equivalente de unos 20 mg/día de morfina parenteral. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]] El 50–100% de esta cifra, 10–20 mg/día, es el equivalente basal. [[K8 C2 s. 1072]] La dosis de demanda para el dolor de la incisión no se incluye en este cálculo. [[K8 C2 s. 1072]]</p>
<div class="card"><h3>Distinga los dos valores del fentanilo</h3>
<p>Al valorar en la definición de tolerancia al menos una semana de uso regular, para el fentanilo transdérmico se lee 25 µg/h. [[K8 C2 s. 1071]] En la tabla de equianalgesia, en cambio, frente a 30 mg de morfina oral figuran para el fentanilo 0,1 mg parenteral y 16,5 µg/h transdérmico. [[K8 C2 s. 1072]]</p></div>
<p>En el paciente que no tolera un opioide puede considerarse otro fármaco, cuyos efectos adversos pueden ser distintos. [[K8 C2 s. 1072]] Más que el nombre del fármaco elegido, importa valorar el equivalente equianalgésico aproximado y la respuesta individual. [[K8 C2 s. 1072]] En teoría, los opioides neuroaxiales pueden prevenir la abstinencia además de proporcionar analgesia. [[K8 C2 s. 1072]] [[K8 C2 s. 1073]] Aun así, debe estarse preparado para reconocer y tratar la abstinencia perioperatoria. [[K8 C2 s. 1072]] [[K8 C2 s. 1073]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-gecis">
<h2>Del tratamiento IV al esquema del alta</h2>
<p class="intro">Cuando se reanuda la ingesta oral, pueden considerarse conjuntamente un opioide de liberación controlada pautado a intervalos regulares y, cuando sea necesario, un opioide de acción corta de liberación rápida. [[K8 C2 s. 1073]]</p>
<div class="viz"><div class="viz-head"><h3>Reparto del equivalente en el paciente con el dolor en gran parte controlado</h3></div><div data-viz="ag03b_gecis"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas son esquemáticas. El anillo muestra el reparto que puede considerarse cuando el dolor está en gran parte controlado. [[K8 C2 s. 1073]]</p></div>
<p>La transición puede completarse en 24 horas, pero en los casos difíciles puede prolongarse. [[K8 C2 s. 1073]] Si la dosis basal IV es alta, la infusión no se suspende de forma brusca: se reduce gradualmente, teniendo en cuenta el inicio tardío del efecto del preparado de liberación sostenida. [[K8 C2 s. 1073]]</p>
<ul>
<li>La respuesta varía entre pacientes y, en el mismo paciente, con el tiempo. [[K8 C2 s. 1073]] Por la tolerancia cruzada incompleta, el nuevo opioide puede tener un efecto más intenso del esperado, y el dolor posoperatorio precoz puede disminuir con rapidez. [[K8 C2 s. 1073]]</li>
<li>Si el dolor está en gran parte controlado, el libro describe como posible punto de partida destinar el 50–75% del equivalente aproximado a un opioide de liberación sostenida o a fentanilo transdérmico y el resto a un opioide de acción corta a demanda. [[K8 C2 s. 1073]] Puede requerirse una titulación adicional. [[K8 C2 s. 1073]]</li>
<li>Para la ketamina a dosis bajas puede consultarse, si existe, al servicio de dolor de pacientes ingresados. [[K8 C2 s. 1073]] El libro menciona la infusión basal, la PCA con ketamina, la PCA combinada con opioide y las administraciones subcutánea y oral. [[K8 C2 s. 1073]] En comparación con el opioide continuo, la analgesia puede ser mejor, la depresión respiratoria menos frecuente y el efecto gastrointestinal más limitado. [[K8 C2 s. 1073]]</li>
</ul>
<h3>Paciente en tratamiento con buprenorfina</h3>
<p>La buprenorfina, agonista parcial µ, puede limitar el efecto de los agonistas completos. [[K8 C2 s. 1073]] Como el tiempo de disociación del receptor cambia, es difícil predecir cuándo aparecerá el efecto completo de la morfina, la oxicodona o la hidromorfona. [[K8 C2 s. 1073]] Una dosis que antes parecía adecuada puede causar después depresión respiratoria y otros problemas dependientes de la dosis. [[K8 C2 s. 1073]] <a href="#/dersler/farmakoloji/10b">Farmacología de los opioides y sus antagonistas</a></p>
<ul>
<li><b>Riesgo de la decisión de suspender.</b> Esta edición analiza la opción de suspenderla 3 días antes de la intervención, pero la primera consulta de anestesia puede estar muy cerca de la cirugía. [[K8 C2 s. 1073]] En el trastorno por consumo de opioides, la suspensión puede causar abstinencia y la sustitución por un agonista completo puede desencadenar una recaída. [[K8 C2 s. 1073]]</li>
<li><b>Tratamiento continuado.</b> La dosis inicial puede mantenerse por vía sublingual o transdérmica y, en caso de urgencia perioperatoria, puede valorarse el equivalente IV si es necesario. [[K8 C2 s. 1073]] Se puede mantener estable la dosis de buprenorfina y ajustar la de un agonista completo añadido, o elegirse fármacos adicionales como clonidina, ketamina, lidocaína y dexmedetomidina. [[K8 C2 s. 1073]]</li>
<li><b>Cirugía mayor y dolorosa.</b> Algunos autores han discutido el cambio previo a un opioide de acción corta o a la metadona, agonista completo de semivida larga, para prevenir la abstinencia. [[K8 C2 s. 1073]] La metadona puede contribuir a mantener el tratamiento asistido con medicación. [[K8 C2 s. 1073]]</li>
<li><b>Continuidad.</b> El equipo de dolor agudo, el cirujano y el médico que prescribe la buprenorfina planifican conjuntamente la vuelta del paciente a la dosis pautada. [[K8 C2 s. 1073]] Por la dificultad de la transición, muchos anestesiólogos prefieren mantener la buprenorfina y reforzar el tratamiento multimodal. [[K8 C2 s. 1073]] Si es posible, se añaden anestesia regional e infiltración local. [[K8 C2 s. 1073]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-cocuk">
<h2>¿Cómo se valora el dolor si el niño no puede expresarlo?</h2>
<p class="intro">Suponer que el lactante no siente el dolor, que no lo recuerda, o que este es inocuo, obstaculiza el tratamiento. [[K8 C2 s. 1073]]</p>
<div class="viz"><div class="viz-head"><h3>Vía de administración según la intensidad del dolor</h3></div><div data-viz="ag03b_cocuk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los intervalos esquemáticos se solapan en la intensidad moderada. Los instrumentos de administración son ejemplos. [[K8 C2 s. 1074]]</p></div>
<p>El dolor agudo en los niños suele tratarse de forma insuficiente, y un mal control puede aumentar la morbilidad o la mortalidad. [[K8 C2 s. 1073]] A las diferencias anatómicas, fisiológicas y farmacológicas se suman los efectos del desarrollo, la cognición y el estado emocional. [[K8 C2 s. 1073]] En los niños pequeños se usan escalas específicas que facilitan el autoinforme y, en los que no hablan, signos conductuales y fisiológicos. [[K8 C2 s. 1074]] La discapacidad intelectual puede dificultar la valoración, y es importante reevaluar de forma regular. [[K8 C2 s. 1074]]</p>
<p>Hablar del plan con el niño y su familia antes de la intervención, abordar las preocupaciones sobre el dolor y los fármacos y manejar los efectos adversos facilita la adhesión. [[K8 C2 s. 1074]] En el dolor leve y moderado es adecuada la vía oral, y en el dolor moderado e intenso, la analgesia IV o regional. [[K8 C2 s. 1074]] No se recomienda la inyección intramuscular. [[K8 C2 s. 1074]] Es dolorosa, su absorción es variable y el miedo a la aguja puede llevar al niño a ocultar su dolor. [[K8 C2 s. 1074]]</p>
<h3>¿Puede el niño usar la PCA?</h3>
<ul>
<li>Los niños con capacidad física y cognitiva suficiente pueden usar la PCA IV incluso a los 4 años. [[K8 C2 s. 1074]] El niño puede manejar la analgesia según su necesidad. [[K8 C2 s. 1074]] Si no puede usarla, pueden ser eficaces la infusión continua o el opioide IV intermitente. [[K8 C2 s. 1074]]</li>
<li>La morfina es el patrón de comparación, pero a dosis equianalgésicas no tiene una superioridad clara sobre la hidromorfona. [[K8 C2 s. 1074]] Por su metabolito tóxico y por la existencia de mejores opciones, el libro recomienda evitar la petidina en niños y adultos. [[K8 C2 s. 1074]]</li>
<li>En un metanálisis, al añadir infusión basal a la PCA IV aumentaron los episodios respiratorios en adultos, pero no se demostró en niños. [[K8 C2 s. 1074]] En casos seleccionados, la administración controlada por los padres o por enfermería puede ser eficaz. [[K8 C2 s. 1074]] Aunque algunos datos no muestran efectos adversos adicionales, se ha descrito depresión respiratoria importante en aproximadamente el 1,7% de los casos, por lo que puede requerirse una vigilancia estrecha. [[K8 C2 s. 1074]]</li>
<li>Los opioides por cualquier vía pueden causar depresión respiratoria, pero la depresión clínicamente importante es relativamente rara en el niño. [[K8 C2 s. 1074]] El patrón de desaturación marcada recurrente que se observa en los adultos tras la administración neuroaxial, IV o intramuscular no se ha descrito de la misma forma en los niños. [[K8 C2 s. 1074]]</li>
</ul>
<h3>Reducir la necesidad de opioides</h3>
<p>Los AINE o el paracetamol pueden aumentar la analgesia y reducir el consumo de opioides, las náuseas y los vómitos. [[K8 C2 s. 1074]] Esta edición señala que, con paracetamol rectal, 40 mg/kg seguidos de tres dosis de 20 mg/kg cada 6 horas pueden permitir alcanzar concentraciones séricas más adecuadas. [[K8 C2 s. 1074]] El libro también analiza la ketamina y el tramadol en casos seleccionados. [[K8 C2 s. 1074]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro no da un límite de edad para el tramadol; desde 2017 la FDA lo contraindica por debajo de los 12 años y por debajo de los 18 años tras amigdalectomía o adenoidectomía.</div>
<ul>
<li>Para la <a href="#/dersler/klinik/36a">anestesia regional en niños</a> pueden usarse técnicas periféricas o neuroaxiales guiadas por ecografía, así como la epidural en dosis única o continua. [[K8 C2 s. 1074]] La colocación torácica, lumbar o caudal suele hacerse bajo anestesia general. [[K8 C2 s. 1074]] Este abordaje es frecuente porque, por vía caudal, el catéter puede avanzar en sentido craneal hacia el dermatoma objetivo. [[K8 C2 s. 1074]]</li>
<li>Por la aguja o el catéter pueden administrarse un anestésico local, un opioide o ambos, y la clonidina puede potenciar la analgesia. [[K8 C2 s. 1074]] En el recién nacido, la baja concentración de α₁-glucoproteína ácida y la capacidad limitada del hígado para metabolizar las amidas pueden hacer que la dosis máxima de infusión sea menor. [[K8 C2 s. 1074]]</li>
<li>En la epidural caudal continua la colonización es relativamente frecuente y la infección, muy rara. [[K8 C2 s. 1074]] También pueden usarse catéteres periféricos continuos y anestésicos locales tópicos. [[K8 C2 s. 1074]] La reparación de hernias, la orquidopexia, la toracotomía y las intervenciones ortopédicas pueden beneficiarse de las técnicas regionales. [[K8 C2 s. 1074]]</li>
<li>Aunque los datos comparativos con los opioides sistémicos son limitados, con la epidural son posibles una extubación precoz, una recuperación más temprana de la función intestinal y una estancia más corta. [[K8 C2 s. 1074]] Para demostrar la contribución de la acupuntura se necesitan ensayos aleatorizados más amplios. [[K8 C2 s. 1074]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-osa">
<h2>¿Por qué sigue en riesgo el paciente que recibe oxígeno?</h2>
<p class="intro">En la obesidad mórbida, con AOS o sin ella, puede haber desaturación frecuente a pesar del aporte de oxígeno. [[K8 C2 s. 1075]]</p>
<div class="viz"><div class="viz-head"><h3>Flujo de aire y circulación durante la obstrucción</h3></div><div data-viz="ag03b_osa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte de la faringe y los trazados son esquemáticos. Los cambios circulatorios muestran una respuesta posible. [[K8 C2 s. 1075]]</p></div>
<p>La obesidad y la AOS son entidades distintas; la AOS es más frecuente en las personas obesas y ambas pueden aumentar el riesgo de complicaciones posoperatorias. [[K8 C2 s. 1074]] [[K8 C2 s. 1075]] La alteración del sueño en el posoperatorio precoz puede influir en la morbilidad y en los resultados referidos por el paciente. [[K8 C2 s. 1075]] No están establecidos el mejor régimen de analgesia ni el de monitorización. [[K8 C2 s. 1075]]</p>
<p>El libro define la <a href="#/dersler/klinik/30a">obesidad, la obesidad mórbida y la supermórbida</a> con un IMC &gt;30, &gt;40 y &gt;60 kg/m², respectivamente. [[K8 C2 s. 1075]] Describe un aumento generalizado, también en niños y adolescentes, en distintos grupos étnicos, educativos y de ingresos. [[K8 C2 s. 1075]] Con la AOS aumenta el riesgo de hipertensión pulmonar y sistémica, miocardiopatía y, posiblemente, infarto de miocardio. [[K8 C2 s. 1075]]</p>
<h3>Del sueño al riesgo de parada</h3>
<p>Sobre todo durante el sueño de movimientos oculares rápidos, la faringe puede colapsar por detrás del paladar, de la lengua o de la epiglotis. [[K8 C2 s. 1075]] Durante el episodio pueden aparecer hipoxia, bradiarritmia o taquiarritmia, isquemia miocárdica, descenso brusco del volumen sistólico del ventrículo izquierdo y del gasto cardiaco, y aumento de la presión pulmonar y sistémica. [[K8 C2 s. 1075]]</p>
<p>La AOS puede aumentar el riesgo de parada respiratoria. [[K8 C2 s. 1075]] No está claro cuánto aumenta la AOS el riesgo adicional de hipoxemia posoperatoria en la obesidad mórbida. [[K8 C2 s. 1075]] Las dosis sedantes de opioides y las benzodiazepinas pueden causar con frecuencia hipoxemia y apnea. [[K8 C2 s. 1075]]</p>
<ul>
<li><b>Limite el consumo de opioides.</b> El libro plantea evitar las benzodiazepinas y valorar opciones adicionales como los AINE, la clonidina, la ketamina y la dexmedetomidina. [[K8 C2 s. 1075]] El tramadol también es uno de los fármacos analizados en el texto. [[K8 C2 s. 1075]]</li>
<li><b>Valore las opciones regionales.</b> La epidural con anestésico local, el bloqueo periférico y la infiltración local pueden reducir el riesgo de depresión respiratoria y de parada. [[K8 C2 s. 1075]]</li>
<li><b>Distinga la recomendación de la evidencia.</b> Los expertos de la ASA que cita el libro apoyan, en el paciente con riesgo perioperatorio aumentado, el uso de técnicas regionales en lugar de opioides sistémicos, la exclusión de los opioides de la analgesia neuroaxial y el uso de AINE para reducir el consumo de opioides. [[K8 C2 s. 1075]]</li>
<li><b>La infusión basal es discutible.</b> No está establecida la superioridad de los opioides epidurales sobre los opioides intramusculares o IV en cuanto a la depresión respiratoria. [[K8 C2 s. 1075]] Los expertos no han alcanzado un consenso sobre si evitar el opioide basal en la PCA sistémica reduce los resultados adversos. [[K8 C2 s. 1075]] Faltan datos de ensayos aleatorizados para formular recomendaciones firmes. [[K8 C2 s. 1075]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-aps">
<h2>¿Qué equipo se hace cargo del dolor del paciente ingresado?</h2>
<p class="intro">El Servicio de Dolor Agudo (APS, en el libro AAS) abarca también el dolor agudo no quirúrgico y las agudizaciones del dolor crónico. [[K8 C2 s. 1075]]</p>
<div class="viz"><div class="viz-head"><h3>Siga el ámbito del servicio según el grupo de pacientes</h3></div><div data-viz="ag03b_aps"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El caso y los documentos son esquemáticos. Los anillos muestran el ámbito de los servicios. Las áreas no son proporcionales al número de pacientes. [[K8 C2 s. 1075–1076]]</p></div>
<table class="tbl"><thead><tr><th>Servicio</th><th>¿A quiénes sigue?</th></tr></thead><tbody>
<tr><th scope="row">Servicio de dolor de anestesiología regional (RAAS)</th><td>Sigue a los pacientes a quienes el anestesiólogo coloca un catéter para el dolor posoperatorio. [[K8 C2 s. 1075]]</td></tr>
<tr><th scope="row">Servicio de dolor perioperatorio (PAS)</th><td>Atiende solo el dolor perioperatorio, con fármacos o con catéter. [[K8 C2 s. 1075]]</td></tr>
<tr><th scope="row">APS / Medicina del Dolor Agudo (AAT)</th><td>Se ocupa del dolor agudo de todos los pacientes ingresados. [[K8 C2 s. 1075]] Entran aquí también las agudizaciones dolorosas de la drepanocitosis, la pancreatitis o la enfermedad inflamatoria intestinal. [[K8 C2 s. 1075]]</td></tr>
</tbody></table>
<p>El modelo del hospital depende de la experiencia local, del presupuesto y del perfil de pacientes. [[K8 C2 s. 1075]] En los servicios de ámbito reducido, los equipos de dolor crónico pueden cubrir la necesidad restante. [[K8 C2 s. 1075]] A medida que los equipos de anestesia regional se abren a todos los pacientes ingresados, puede disminuir la carga del médico de dolor crónico ambulatorio dentro del hospital. [[K8 C2 s. 1075]]</p>
<h3>Creación del servicio con el Cuadro 81.2</h3>
<ul>
<li><b>Formación.</b> Se planifica la formación de anestesiólogos, residentes y médicos en formación en subespecialidades si los hay, cirujanos, enfermeras, farmacéuticos, pacientes y familias. [[K8 C2 s. 1076]] Las aseguradoras y los gestores del hospital también son destinatarios de la formación. [[K8 C2 s. 1076]]</li>
<li><b>Gestión.</b> Se planifican la economía, la evaluación de los equipos, el personal clínico y el apoyo de secretaría, las funciones institucionales, la garantía y la mejora de la calidad y, si existe, la investigación. [[K8 C2 s. 1076]]</li>
<li><b>Enfermería.</b> Se definen la formación continua y en el servicio, los roles de atención al paciente, las políticas y los procedimientos. [[K8 C2 s. 1076]] Si existe, la enfermera del servicio de dolor y las actividades de garantía y mejora de la calidad se incorporan a esta estructura. [[K8 C2 s. 1076]]</li>
<li><b>Registro.</b> Se preparan las políticas y los procedimientos de la institución, la hoja de valoración del dolor a pie de cama, las notas diarias de interconsulta, los paquetes de formación y los conjuntos de órdenes basados en protocolos. [[K8 C2 s. 1076]]</li>
</ul>
<h3>Coste y resultados</h3>
<p>Para su creación y continuidad se requieren apoyo y financiación nacionales, institucionales y de departamento. [[K8 C2 s. 1075]] En EE. UU., la expectativa de un servicio más amplio contrasta con la disminución de los reembolsos. [[K8 C2 s. 1075]] Los grandes hospitales tienen más acceso a los métodos tecnológicos y a la analgesia regional, y los hospitales docentes tienen más probabilidad de crear un servicio formal basado en protocolos. [[K8 C2 s. 1075]]</p>
<p>Dos revisiones sistemáticas sugieren que las puntuaciones de dolor pueden disminuir, pero el efecto sobre las náuseas, los vómitos, la satisfacción y el coste total es incierto. [[K8 C2 s. 1075]] No hay evidencia farmacoeconómica suficiente que abarque los gastos de personal, equipos y fármacos. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]] La analgesia epidural puede reducir los gastos al disminuir la estancia en cuidados intensivos y las complicaciones. [[K8 C2 s. 1076]]</p>
<p>Un ensayo aleatorizado comparó la combinación de un APS a cargo de enfermería bajo la dirección de un anestesiólogo y PCA con la administración de opioides sistémicos en bolos. [[K8 C2 s. 1076]] El servicio ampliado a cirugías mayores seleccionadas puede ser coste-efectivo, pero no existe un modelo universal de financiación. [[K8 C2 s. 1076]] Integrar los roles de la atención aguda y crónica puede reducir el coste innecesario y aumentar la continuidad. [[K8 C2 s. 1076]]</p>
<p>La formación en anestesia regional incluye también el manejo del dolor crónico durante el ingreso, el mantenimiento del tratamiento a largo plazo y su interacción con el tratamiento agudo. [[K8 C2 s. 1076]] La destreza en la realización de bloqueos, el conocimiento de la nocicepción y de los fármacos y la experiencia en dolor agudo y crónico respaldan el liderazgo del anestesiólogo en el APS. [[K8 C2 s. 1076]] Junto con la valoración preoperatoria y los cuidados intensivos, esta tarea amplía el papel de consultor fuera del quirófano. [[K8 C2 s. 1076]]</p>
</section>
<section class="wrap blk ders-sec" id="ag03b-p1"><h2>Part I · Verdadero / falso múltiple</h2>
<p>Valore cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="ag03b-1"></div>
<div data-viz="mtf" data-q="ag03b-2"></div>
<div data-viz="mtf" data-q="ag03b-3"></div></section>

<section class="wrap blk ders-sec" id="ag03b-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Tratamiento oral interrumpido en la visita</h3>
<p>Tome como ejemplo el criterio de tolerancia del libro. [[K8 C2 s. 1071]] Un paciente que lleva al menos una semana usando de forma regular 60 mg/día de morfina oral no puede, tras la intervención, tomar aún nada por vía oral. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]] ¿Cómo separa la necesidad basal del dolor de la incisión y cómo devuelve al paciente al tratamiento oral?</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet">
<li>Confirmo la vía del fármaco, el tiempo de uso regular y la dosis. [[K8 C2 s. 1071]] No equiparo la tolerancia con el trastorno por consumo. [[K8 C2 s. 1071]]</li>
<li>Valoro, junto con la puntuación de dolor del paciente, su capacidad de toser, respirar hondo y moverse. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]]</li>
<li>30 mg de morfina oral equivalen aproximadamente a 10 mg de morfina parenteral; por tanto, para 60 mg/día el equivalente aproximado es de 20 mg/día. [[K8 C2 s. 1072]]</li>
<li>Explico el ejemplo de fracción basal del 50–100% del libro y reservo una dosis de demanda aparte para el dolor de la incisión. [[K8 C2 s. 1072]] Reevalúo la necesidad y los efectos adversos. [[K8 C2 s. 1072]]</li>
<li>Comento con el equipo las opciones de técnica regional y de analgésicos adicionales regulares. [[K8 C2 s. 1072]] Vigilo la abstinencia. [[K8 C2 s. 1073]]</li>
<li>Cuando se reanuda la ingesta oral, tengo en cuenta el inicio tardío del efecto del preparado de liberación sostenida y reduzco gradualmente la infusión IV si la dosis basal es alta. [[K8 C2 s. 1073]] Ajusto la dosis según la evolución del dolor. [[K8 C2 s. 1073]]</li></ol>
<p class="note"><b>Dibuje/Explique.</b> Escriba la razón entre la dosis oral y el equivalente parenteral y dibuje por separado los componentes basal y de demanda. [[K8 C2 s. 1072]] Explique en qué condiciones se considera la fracción del 50–75% en el paso a la vía oral. [[K8 C2 s. 1073]]</p>
<h3>Preguntas adicionales</h3><ul><li>Si coexiste una AOS, ¿cómo limita la necesidad de opioides?</li><li>En el paciente que usa buprenorfina, ¿por qué puede cambiar con el tiempo el efecto de un agonista completo?</li><li>Si el dolor crónico se agudiza durante el ingreso, ¿qué servicio puede intervenir?</li></ul></section>

<section class="wrap blk ders-sec" id="ag03b-ozet"><h2>Resumen</h2>
<ul class="ozet">
<li>Una epidural acorde con la incisión puede ayudar a controlar el dolor con menos fármaco. [[K8 C2 s. 1065]] [[K8 C2 s. 1066]]</li>
<li>El bloqueo motor persistente o creciente se evalúa de inmediato. [[K8 C2 s. 1066]]</li>
<li>En la PCEA se leen conjuntamente la solución, la velocidad basal, la dosis de demanda y el bloqueo. [[K8 C2 s. 1067]]</li>
<li>La equianalgesia da un punto de partida aproximado, y la necesidad basal y el dolor de la incisión se abordan por separado. [[K8 C2 s. 1072]]</li>
<li>Si la dosis basal de opioide IV es alta, se reduce gradualmente al pasar a la vía oral. [[K8 C2 s. 1073]]</li>
<li>En la AOS es importante el ahorro de opioides, y el aporte de oxígeno no excluye la desaturación. [[K8 C2 s. 1075]]</li>
<li>El APS abarca el dolor agudo médico y quirúrgico, y la enfermería y el sistema de registro forman parte del servicio. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/agri/03a">← Transición del dolor agudo al crónico, analgesia preventiva, gráfico del NNT, PCA IV y farmacocinética de los opioides neuroaxiales en el LCR</a><a href="#/dersler/agri">Índice →</a></nav></section>`
};
