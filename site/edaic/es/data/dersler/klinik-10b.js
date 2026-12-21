VERI.sorular = VERI.sorular || {};
VERI.sorular['kl10b-1'] = {
  no: 1, kok: 'Enfermedad presináptica y parálisis aguda', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1189–1194]]',
  onermeler: [
    { t: 'En el SMLE, el esfuerzo muscular repetido acentúa la debilidad.', d: false, n: 'El esfuerzo repetido puede aumentar la fuerza en el SMLE. [[K7 s. 1189]]' },
    { t: 'En el botulismo, la parálisis flácida puede progresar desde la cara hacia abajo.', d: true, n: 'A la debilidad facial y bulbar aguda le sigue una parálisis descendente simétrica. [[K7 s. 1192]]' },
    { t: 'Para el diagnóstico de tétanos es obligatorio un cultivo positivo de la herida.', d: false, n: 'El diagnóstico es clínico y el cultivo de la herida es positivo solo en alrededor del 30–50% de los casos. [[K7 s. 1192]]' },
    { t: 'En el síndrome de Guillain–Barré pueden aparecer fluctuaciones marcadas de la presión arterial.', d: true, n: 'La afectación autonómica puede causar fluctuaciones de la frecuencia cardiaca y de la presión arterial. [[K7 s. 1194]]' },
    { t: 'En la parálisis flácida aguda se recomienda la dosis habitual si se necesita un bloqueante para la intubación.', d: false, n: 'Puede que no se necesite bloqueante; si se usa, la dosis se mantiene por debajo de la habitual y se vigila su efecto. [[K7 s. 1193]]' },
  ],
};
VERI.sorular['kl10b-2'] = {
  no: 2, kok: 'Afectación de órganos y anestesia en las distrofias', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1195–1200]]',
  onermeler: [
    { t: 'En la distrofia de Becker, la miocardiopatía puede desarrollarse antes de que aparezca debilidad grave de la musculatura esquelética.', d: true, n: 'La afectación cardiaca puede manifestarse clínicamente antes de que la debilidad muscular sea avanzada. [[K7 s. 1196]]' },
    { t: 'En Duchenne, el aumento de tamaño de las pantorrillas puede explicarse por la infiltración grasa.', d: true, n: 'La infiltración grasa de los músculos de la pantorrilla causa pseudohipertrofia. [[K7 s. 1195]]' },
    { t: 'En la distrofia miotónica, el bloqueo no despolarizante elimina de forma fiable la contracción miotónica.', d: false, n: 'La contracción puede persistir aunque la respuesta al bloqueante sea la habitual. [[K7 s. 1199]]' },
    { t: 'En Duchenne se ha descrito rabdomiólisis con anestésicos inhalatorios sin administrar succinilcolina.', d: true, n: 'En Duchenne se han descrito rabdomiólisis e hiperpotasemia asociadas a anestésicos inhalatorios en casos sin succinilcolina. [[K7 s. 1198]]' },
    { t: 'En la distrofia miotónica la debilidad muscular distal puede ser marcada.', d: true, n: 'La atrofia y la debilidad afectan preferentemente a los músculos craneales y a los segmentos distales de las extremidades. [[K7 s. 1196]]' },
  ],
};
VERI.sorular['kl10b-3'] = {
  no: 3, kok: 'Rigidez muscular, ataques y biopsia', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1200–1204]]',
  onermeler: [
    { t: 'En la paramiotonía congénita, la rigidez desencadenada por el frío mejora con el movimiento.', d: false, n: 'La rigidez empeora con el movimiento. [[K7 s. 1200]]' },
    { t: 'Un potasio superior a 7 mEq/L entre ataques sugiere parálisis hiperpotasémica secundaria.', d: true, n: 'Este valor fuera del ataque obliga a buscar una causa secundaria. [[K7 s. 1202]]' },
    { t: 'En la parálisis hipopotasémica se evita la hiperventilación perioperatoria.', d: true, n: 'La alcalosis puede reducir el potasio plasmático. [[K7 s. 1202]]' },
    { t: 'En una miopatía de diagnóstico incierto, el antecedente familiar de anestesia sin incidentes hace de la succinilcolina una opción segura.', d: false, n: 'Los antecedentes familiares no bastan para predecir la respuesta posterior. [[K7 s. 1204]] Se evita la succinilcolina por el riesgo de una respuesta inesperada al bloqueo y de hiperpotasemia grave. [[K7 s. 1204]]' },
    { t: 'En la biopsia de cuádriceps puede hacer falta un bloqueo aparte para la piel anterolateral.', d: true, n: 'Puede ser necesario añadir al bloqueo femoral una inyección alrededor del nervio cutáneo lateral del muslo. [[K7 s. 1204]]' },
  ],
};

SAYFALAR['dersler/klinik/10b'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 10 · Lección 10b',
  baslik: 'Síndromes neuromusculares paraneoplásicos, distrofias musculares, miotonías y parálisis periódica',
  lede: 'Cuando se repite el movimiento, ¿aumenta la fuerza o la rigidez? ¿Cómo influye el patrón de debilidad del paciente en su plan de intubación, en la elección de los fármacos y en su plan de ventilación postoperatoria?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="kl10b-para">Síndromes paraneoplásicos</button>
<button type="button" data-scroll="kl10b-enf">Cuadros infecciosos</button>
<button type="button" data-scroll="kl10b-noron">Guillain–Barré y ELA</button>
<button type="button" data-scroll="kl10b-distrofi">Distrofias musculares</button>
<button type="button" data-scroll="kl10b-anestezi">Anestesia en la distrofia</button>
<button type="button" data-scroll="kl10b-miyotoni">Miotonías congénitas</button>
<button type="button" data-scroll="kl10b-paralizi">Parálisis periódica</button>
<button type="button" data-scroll="kl10b-vaka">Biopsia muscular</button>
<button type="button" data-scroll="kl10b-p1">Part I</button>
<button type="button" data-scroll="kl10b-p2">Part II</button>
<button type="button" data-scroll="kl10b-ozet">Resumen</button>
</nav>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-para">
<h2>¿Qué estructura está afectada?</h2>
<p class="intro">El síndrome paraneoplásico aparece cuando la respuesta inmunitaria asociada al cáncer altera la función de un tejido alejado del tumor primario y de sus metástasis. [[K7 s. 1188]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>SMLE</b> · Anticuerpo contra el canal de Ca²⁺ presináptico → Disminuye la liberación de acetilcolina → Debilidad proximal. [[K7 s. 1189]] En el SMLE, la fuerza muscular puede aumentar al repetir el mismo movimiento, y la sequedad de boca sugiere afectación autonómica. [[K7 s. 1189]]</li>
<li><b>Encefalitis límbica</b> · Sistema nervioso central → Cambio de conducta y convulsiones → Buscar el cáncer subyacente. [[K7 s. 1189]] Cuando aparecen los síntomas neurológicos, el cáncer de pulmón de células pequeñas puede no haberse reconocido aún. [[K7 s. 1189]]</li>
<li><b>Neuromiotonía</b> · Nervio periférico → Actividad continua de las fibras musculares → Mioquimia y calambres dolorosos. [[K7 s. 1190]] La ondulación continua del músculo es la señal visible de la hiperexcitabilidad del nervio periférico. [[K7 s. 1190]]</li>
<li><b>Persona rígida</b> · Rigidez axial → Afectación paraespinal → Dificultad para caminar y caídas. [[K7 s. 1190]] En el caso avanzado, la deformidad de la columna muestra la consecuencia funcional de la rigidez de los músculos axiales. [[K7 s. 1190]]</li>
<li><b>Polimiositis</b> · Miopatía inflamatoria → Debilidad orofaríngea → Disfagia y aspiración. [[K7 s. 1190]] En el paciente con neumonías de repetición, a la debilidad de los músculos torácicos puede sumarse un trastorno de la deglución. [[K7 s. 1190]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>¿Cuánta acetilcolina libera la terminación nerviosa en el SMLE?</h3></div>
<div data-viz="kl10b_para"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1189]]</p></div>
<p>La miastenia gravis, enfermedad autoinmune asociada a hiperplasia tímica y timoma, también puede considerarse en este grupo. [[K7 s. 1188]] El libro trata en este contexto el SMLE, la encefalitis límbica, la neuromiotonía, el síndrome de la persona rígida, la distrofia miotónica y la polimiositis. [[K7 s. 1188–1189]]</p>
<h3>Síndrome miasténico de Lambert–Eaton (SMLE)</h3>
<p>El SMLE se asocia sobre todo al cáncer de pulmón de células pequeñas, pero también puede aparecer con otras neoplasias malignas o como enfermedad autoinmune sin cáncer subyacente. [[K7 s. 1189]] El tumor de células pequeñas porta los mismos canales de calcio dependientes de voltaje que las terminaciones nerviosas motoras y, en el caso paraneoplásico, desencadena la respuesta autoinmune. [[K7 s. 1189]] Por los anticuerpos dirigidos contra estos canales, disminuye de forma marcada el número de cuantos de acetilcolina liberados desde la terminal presináptica a la placa motora. [[K7 s. 1189]]</p>
<p>La debilidad suele comenzar en los músculos proximales de las piernas y puede extenderse a los brazos, a los músculos bulbares y a los respiratorios. [[K7 s. 1189]] La sequedad de boca y la disfunción eréctil en los varones son pistas de la afectación autonómica concomitante. [[K7 s. 1189]]</p>
<p>Al hacer repetir al paciente el mismo movimiento, en el SMLE la fuerza muscular aumenta, mientras que la mejoría con anticolinesterásicos es más limitada que en la miastenia gravis. [[K7 s. 1189]] El clorhidrato de guanidina y la 3,4-diaminopiridina, que aumentan la liberación presináptica de acetilcolina, aportan con frecuencia un beneficio claro. [[K7 s. 1189]] Los corticoides, otros inmunosupresores o la plasmaféresis también pueden ser útiles. [[K7 s. 1189]]</p>
<h3>¿Qué hallazgo distingue los demás síndromes?</h3>
<ul class="kl10b-bulgular">
<li><b>Encefalitis límbica.</b> El proceso degenerativo puede afectar al cerebro, al tronco encefálico, al cerebelo y a la médula espinal. [[K7 s. 1189]] Cambios de personalidad, alucinaciones y convulsiones, con demencia de distinto grado, pueden acompañarse de trastorno autonómico y pérdida sensitiva asimétrica en las extremidades. [[K7 s. 1189]] Alrededor del 60% de los casos son paraneoplásicos, con una fuerte relación con el cáncer de pulmón de células pequeñas. [[K7 s. 1189]] El cuadro neurológico suele comenzar antes del diagnóstico del cáncer. [[K7 s. 1189]] El tratamiento incluye fármacos inmunosupresores y, si hay un tumor, se dirige también a este. [[K7 s. 1189]]</li>
<li><b>Neuromiotonía.</b> La hiperexcitabilidad del nervio periférico se asocia con frecuencia al cáncer, pero puede ser hereditaria o asociarse a la diabetes, a la exposición a fármacos o toxinas y a otras neuropatías adquiridas. [[K7 s. 1190]] El movimiento muscular que parece ondular de forma continua bajo la piel es la mioquimia. [[K7 s. 1190]] Pueden aparecer rigidez, dificultad para relajar el músculo, calambres dolorosos, sudoración excesiva e hipertrofia muscular. [[K7 s. 1190]] La inmunoglobulina, el recambio plasmático y los anticonvulsivos son opciones de tratamiento. [[K7 s. 1190]]</li>
<li><b>Síndrome de la persona rígida.</b> En este cuadro raro, que el libro asocia típicamente al cáncer, la rigidez progresiva puede extenderse desde los músculos axiales a las porciones proximales de las extremidades. [[K7 s. 1190]] La rigidez paraespinal avanzada puede causar una deformidad marcada de la columna, dificultad para caminar y caídas frecuentes. [[K7 s. 1190]] Al tratamiento del cáncer, si existe, pueden sumarse inmunoglobulina y benzodiazepinas. [[K7 s. 1190]]</li>
<li><b>Polimiositis.</b> La inflamación del músculo esquelético causa debilidad y fatiga rápida, sobre todo en las porciones proximales de las extremidades. [[K7 s. 1190]] La debilidad de los músculos torácicos y la disfagia por afectación orofaríngea predisponen a la aspiración y a la neumonía recurrente. [[K7 s. 1190]] Los trastornos de la conducción pueden causar arritmias. [[K7 s. 1190]] Además del tratamiento del tumor, si existe, otras opciones son el recambio plasmático, la inmunoglobulina, los corticoides, el metotrexato, la ciclosporina y los inhibidores del factor de necrosis tumoral alfa. [[K7 s. 1190]]</li>
</ul>
<h3>Durante la intubación y la cirugía</h3>
<p>En el SMLE y en otros síndromes neuromusculares paraneoplásicos, la sensibilidad a los bloqueantes neuromusculares, tanto despolarizantes como no despolarizantes, es muy alta. [[K7 s. 1191]] La anestesia volátil sola suele proporcionar una relajación suficiente para la intubación y para la mayoría de las intervenciones quirúrgicas. [[K7 s. 1191]] Si se necesita un bloqueante, se administra en pequeños incrementos y se vigila de cerca la respuesta neuromuscular. [[K7 s. 1191]] Por la marcada debilidad, las benzodiazepinas, los opioides y otros sedantes se administran solo con gran cuidado o no se usan. [[K7 s. 1191]]</p>
<p><a href="#/dersler/farmakoloji/12a">Unión neuromuscular y monitorización del bloqueo →</a></p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-enf">
<h2>¿Parálisis flácida o espasmo desencadenado por estímulos?</h2>
<p class="intro">La vía aérea y la ventilación se ven amenazadas por la pérdida de fuerza en la parálisis flácida aguda y el botulismo, y por el espasmo faríngeo o torácico prolongado en el tétanos. [[K7 s. 1191–1193]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>Pródromo viral</b> · Fiebre y síntomas sistémicos → Afectación de la motoneurona inferior → Debilidad flácida grave. [[K7 s. 1191]] A la parálisis grave que sigue a un pródromo febril puede acompañar una meningitis aséptica. [[K7 s. 1191]]</li>
<li><b>Trismo</b> · La descarga motora persiste → Espasmo desencadenado por estímulos → Contracción de la faringe y del tórax. [[K7 s. 1192]] El hallazgo que explica la amenaza respiratoria es la incapacidad de los músculos de la faringe o del tórax para relajarse. [[K7 s. 1192]]</li>
<li><b>Ptosis y debilidad facial</b> · Músculos faciales y bulbares → Parálisis descendente simétrica → Vía aérea y soporte respiratorio. [[K7 s. 1192]] La extensión hacia abajo de la parálisis tras una debilidad aguda de los músculos faciales y oculares sugiere botulismo. [[K7 s. 1192]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>¿Dónde bloquea la toxina botulínica la transmisión neuromuscular?</h3></div>
<div data-viz="kl10b_enf"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1192]]</p></div>
<h3>Parálisis flácida aguda</h3>
<p>La infección viral afecta a las motoneuronas inferiores del tronco encefálico y de la médula espinal. [[K7 s. 1191]] Antes el ejemplo más frecuente era la poliomielitis; hoy destacan los síndromes por el virus del Nilo Occidental y por diversos enterovirus. [[K7 s. 1191]] Al inicio pueden aparecer náuseas, vómitos, malestar general, cefalea, calambres abdominales y diarrea. [[K7 s. 1191]] A la fiebre, la erupción y la linfadenopatía pueden seguir una debilidad grave y una meningitis aséptica que puede extenderse a todo el neuroeje. [[K7 s. 1191]]</p>
<p>El análisis del líquido cefalorraquídeo, el aislamiento del virus en muestras de orofaringe y heces y el aumento de los títulos de anticuerpos séricos apoyan la sospecha clínica y confirman el diagnóstico. [[K7 s. 1191]]</p>
<h3>Tétanos</h3>
<p>El espasmo doloroso e intermitente y la rigidez de los maseteros y de los músculos del cuello se manifiestan como trismo. [[K7 s. 1191]] La contracción de los músculos faciales produce una expresión similar a una sonrisa (risus sardonicus), y la hiperextensión espástica del cuello y de la espalda produce opistótonos. [[K7 s. 1191]] En los países con vacunación generalizada la enfermedad es rara, pero puede aparecer en quienes se inyectan sustancias bajo la piel. [[K7 s. 1191]]</p>
<p>El libro refiere unas 250.000 muertes al año en todo el mundo por tétanos, un problema sanitario importante en los países en desarrollo. [[K7 s. 1191]]</p>
<p>El anaerobio Clostridium tetani, presente en el suelo y en las heces de animales, entra por una herida, y los síntomas suelen aparecer 7–21 días después de la lesión. [[K7 s. 1192]] La exotoxina de la bacteria, la tetanospasmina, se transporta de forma retrógrada dentro del axón motor hasta la médula espinal. [[K7 s. 1192]] La descarga continua de las motoneuronas causa rigidez generalizada, y la emoción, el ruido o el tacto pueden desencadenar espasmos intermitentes. [[K7 s. 1192]]</p>
<aside class="note"><b>Nota del Atlas.</b> El libro describe C. tetani como gramnegativo. [[K7 s. 1192]] En realidad, el agente es un bacilo anaerobio grampositivo.</aside>
<ul class="kl10b-bulgular">
<li><b>Diagnóstico.</b> El cuadro clínico es determinante; el cultivo de la herida es positivo en alrededor del 30–50% de los casos. [[K7 s. 1192]]</li>
<li><b>Afectación autonómica.</b> La disfunción autonómica es frecuente y las catecolaminas urinarias suelen estar muy elevadas. [[K7 s. 1192]] La menor inhibición de las neuronas simpáticas preganglionares puede explicar el estado hiperadrenérgico. [[K7 s. 1192]] Pueden aparecer hipertensión extrema, taquicardia e hiperpirexia. [[K7 s. 1192]]</li>
<li><b>Complicaciones.</b> La contracción intensa puede causar rotura de músculos o tendones, fracturas y rabdomiólisis. [[K7 s. 1192]] También pueden aparecer neumonía, retención urinaria e insuficiencia renal. [[K7 s. 1192]] El espasmo mantenido de los músculos de la faringe o del tórax puede causar en los casos graves obstrucción aguda de la vía aérea e insuficiencia respiratoria. [[K7 s. 1192]]</li>
</ul>
<h3>Botulismo</h3>
<p>La toxina del anaerobio grampositivo Clostridium botulinum impide la liberación presináptica de acetilcolina. [[K7 s. 1192]] La enfermedad, rara pero potencialmente mortal, comienza con debilidad facial aguda y simétrica, oftalmoplejía, ptosis y debilidad bulbar. [[K7 s. 1192]] Después la parálisis flácida simétrica progresa hacia abajo y puede evolucionar rápidamente a obstrucción de la vía aérea o insuficiencia respiratoria. [[K7 s. 1192]]</p>
<p>En el cuadro clínico predomina la afectación de la motoneurona, pero también pueden verse afectadas las neuronas sensitivas y las neuronas autonómicas colinérgicas. [[K7 s. 1192]] La midriasis, la visión borrosa, la incapacidad para sudar y la hipotensión ortostática son signos de afectación autonómica. [[K7 s. 1192]] El libro refiere unos 200 casos al año en EE. UU. [[K7 s. 1192]]</p>
<p>Con antitoxina y un soporte adecuado la mortalidad es inferior al 5%, pero puede necesitarse durante meses soporte de la vía aérea y ventilación mecánica. [[K7 s. 1192–1193]] Sin tratamiento la mortalidad es del 40–50%. [[K7 s. 1193]]</p>
<p>En el adulto, el antecedente principal es el consumo de alimentos mal conservados que contienen toxina o esporas, sobre todo conservas caseras. [[K7 s. 1193]] En la inyección de sustancias bajo la piel, una herida colonizada también puede ser la fuente. [[K7 s. 1193]] El uso prolongado de antibióticos puede alterar la flora intestinal y predisponer a la colonización tanto del lactante como del adulto. [[K7 s. 1193]] No debe darse miel a los lactantes porque puede contener esporas. [[K7 s. 1193]] También se han comunicado casos muy raros tras inyecciones cosméticas de toxina botulínica. [[K7 s. 1193]]</p>
<p>K7 trata también la exposición deliberada a la toxina botulínica como un riesgo para la salud pública. [[K7 s. 1193]]</p>
<h3>El problema al que se enfrenta el anestesista</h3>
<p>La afectación de los músculos bulbares y respiratorios conlleva riesgo de aspiración aguda e insuficiencia respiratoria. [[K7 s. 1193]] El tratamiento de soporte se administra sobre todo en cuidados intensivos, y el anestesista puede ser llamado para la intubación urgente, la ventilación mecánica o, en el tétanos, el tratamiento con relajantes musculares. [[K7 s. 1193]] En la enfermedad clínicamente manifiesta la necesidad de quirófano es rara y suele limitarse a intervenciones urgentes o emergentes. [[K7 s. 1193]] En la parálisis flácida aguda o el botulismo puede no hacer falta relajante para la intubación y la cirugía. [[K7 s. 1193]]</p>
<p>Si es necesario, se administra una dosis inferior a la habitual y se vigila de cerca el bloqueo. [[K7 s. 1193]] En el postoperatorio se requiere una observación estrecha por el riesgo de compromiso de la vía aérea e insuficiencia respiratoria, y gran cuidado al administrar analgésicos, incluidos los opioides, y sedantes. [[K7 s. 1193]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-noron">
<h2>¿Cómo influye la evolución de la debilidad en la valoración?</h2>
<p class="intro">En el síndrome de Guillain–Barré la parálisis simétrica comienza de forma brusca y asciende; en la esclerosis lateral amiotrófica (ELA) la debilidad es indolora y progresiva. [[K7 s. 1194]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>Brusco y ascendente</b> · Nervio periférico y raíz → Parálisis ascendente simétrica → Vigilancia ventilatoria y autonómica. [[K7 s. 1194]] Las fluctuaciones marcadas de la presión arterial y del pulso indican afectación autonómica que acompaña a la pérdida motora aguda. [[K7 s. 1194]]</li>
<li><b>Progresivo e indoloro</b> · Corteza motora y médula espinal → Degeneración de la motoneurona → Vía aérea y ventilación. [[K7 s. 1194]] En el paciente con ELA y debilidad indolora progresiva, la necesidad del equipo de anestesia suele surgir en la fase de soporte respiratorio. [[K7 s. 1194]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>¿En qué dirección avanza la pérdida de fuerza?</h3></div>
<div data-viz="kl10b_noron"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1192]] [[K7 s. 1194]]</p></div>
<h3>Síndrome de Guillain–Barré</h3>
<p>En este proceso autoinmune que afecta a los nervios periféricos y a las raíces nerviosas, el entumecimiento de las extremidades, el dolor y la parestesia acompañan a la pérdida motora. [[K7 s. 1194]] Las fluctuaciones marcadas de la frecuencia cardiaca y de la presión arterial sugieren disautonomía. [[K7 s. 1194]] Es una de las urgencias neuromusculares frecuentes; en EE. UU. su incidencia anual es de 1–2 por 100.000 personas y los ingresos hospitalarios anuales superan los 6000. [[K7 s. 1194]]</p>
<p>Se piensa que el desencadenante es una respuesta inmunitaria alterada frente a una infección. [[K7 s. 1194]] Los síntomas suelen comenzar 10–14 días después de una infección aguda de las vías respiratorias altas o de una diarrea. [[K7 s. 1194]] Entre los agentes asociados se encuentran el citomegalovirus, el virus de Epstein–Barr, el virus Zika y el virus de la varicela-zóster, Mycoplasma pneumoniae y Campylobacter jejuni. [[K7 s. 1194]] También se ha comunicado su asociación con la COVID-19. [[K7 s. 1194]]</p>
<p>El 30% de los casos evoluciona rápidamente a cuadriplejía y hasta el 40% requiere intubación y ventilación mecánica. [[K7 s. 1194]] El caso agudo suele encontrarse en urgencias o en cuidados intensivos, cuando se necesita soporte de la vía aérea y de la ventilación, y es raro verlo en quirófano. [[K7 s. 1194]]</p>
<h3>Esclerosis lateral amiotrófica</h3>
<p>En la ELA, también conocida como enfermedad de Lou Gehrig, se produce degeneración de las motoneuronas en la corteza motora y la médula espinal. [[K7 s. 1194]] En EE. UU. se diagnostican cada año 1–2 casos nuevos por 100.000 personas. [[K7 s. 1194]] La situación que el anestesista encuentra con más frecuencia es la necesidad de asegurar la vía aérea y proporcionar ventilación mecánica en urgencias o en cuidados intensivos. [[K7 s. 1194]]</p>
<p>En ambas enfermedades, si hay que usar un bloqueante en la cirugía, se vigila de cerca la respuesta neuromuscular. [[K7 s. 1194]] Los ansiolíticos y los opioides perioperatorios se administran con cuidado y se vigilan sus efectos; en el síndrome de Guillain–Barré agudo en particular se actúa con mucha cautela. [[K7 s. 1194]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-distrofi">
<h2>De la distribución de la debilidad a la afectación de órganos</h2>
<p class="intro">En las distrofias musculares hereditarias, la necrosis y la regeneración de las fibras musculares conducen con el tiempo a la degeneración y a una debilidad progresiva. [[K7 s. 1195]] El decaimiento general dificulta la eliminación de secreciones y la deambulación postoperatoria, y aumenta el riesgo de insuficiencia respiratoria y de aspiración pulmonar. [[K7 s. 1195]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>Proximal en el niño</b> · Trastorno de la marcha → Pseudohipertrofia de la pantorrilla → Evaluar la tos y el corazón. [[K7 s. 1195–1196]] Las pantorrillas agrandadas por infiltración grasa pueden verse junto con una pérdida de fuerza proximal simétrica y progresiva. [[K7 s. 1195]]</li>
<li><b>Proximal en el adolescente</b> · Distribución similar a Duchenne → Progresión más lenta → Puede haber miocardiopatía precoz. [[K7 s. 1196]] En la distrofia de Becker puede aparecer miocardiopatía cuando los músculos esqueléticos aún no están gravemente afectados. [[K7 s. 1196]]</li>
<li><b>Craneal y distal</b> · Distrofia miotónica → Afectación multiorgánica → Evaluar la conducción cardiaca. [[K7 s. 1196–1197]] Cuando al retraso de la relajación se suma atrofia distal, hay que pensar también en el trastorno de la conducción, que puede aparecer antes que los demás síntomas. [[K7 s. 1196–1197]]</li>
<li><b>Cara y hombro</b> · Tipo facioescapulohumeral → Los músculos respiratorios suelen respetarse → Afectación cardiaca rara. [[K7 s. 1197]] Lo distintivo de esta distribución es que, pese a la debilidad de la cara y de la cintura escapular, los músculos respiratorios suelen respetarse. [[K7 s. 1197]]</li>
<li><b>Hombro o cadera</b> · Distrofia de cinturas → Puede haber hipoventilación → Preguntar por infecciones respiratorias. [[K7 s. 1197–1198]] Cuando se afecta la cintura escapular o la pélvica, las infecciones respiratorias recurrentes pueden formar parte de la enfermedad. [[K7 s. 1198]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>¿Por qué parecen más grandes las pantorrillas en la distrofia de Duchenne?</h3></div>
<div data-viz="kl10b_distrofi"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1195]]</p></div>
<h3>Distrofia muscular de Duchenne</h3>
<p>La distrofia más frecuente y más grave, la de Duchenne, se hereda de forma recesiva ligada al X y afecta casi exclusivamente a varones. [[K7 s. 1195]] Se observan aproximadamente 1–3 casos por cada 10.000 nacidos vivos varones y los síntomas suelen comenzar a los 3–5 años. [[K7 s. 1195]] En los pacientes, la proteína distrofina del sarcolema de la fibra muscular es anormal. [[K7 s. 1195]]</p>
<ul class="kl10b-bulgular">
<li><b>Primeros signos.</b> La debilidad proximal simétrica altera la marcha. [[K7 s. 1195]] El aspecto voluminoso del músculo, sobre todo en la pantorrilla, se debe a la pseudohipertrofia por infiltración grasa. [[K7 s. 1195]] La afectación intelectual es frecuente, aunque en general no progresa. [[K7 s. 1195]]</li>
<li><b>Evolución.</b> La debilidad y las contracturas llevan con el tiempo a cifoescoliosis, y muchos pacientes usan silla de ruedas hacia los 12 años. [[K7 s. 1195]] Los glucocorticoides pueden retrasar la progresión hasta 2–3 años en algunos pacientes. [[K7 s. 1195]]</li>
<li><b>Laboratorio.</b> La creatina cinasa (CK) plasmática alcanza 10–100 veces lo normal incluso en fases tempranas, y este aumento puede reflejar una mayor permeabilidad de la membrana de la célula muscular. [[K7 s. 1195]] La mioglobina plasmática también puede estar elevada y, según el libro, el diagnóstico se confirma con biopsia muscular. [[K7 s. 1195]] En las mujeres portadoras son frecuentes la CK elevada y una debilidad muscular de grado variable, y la afectación cardiaca es rara. [[K7 s. 1195]]</li>
<li><b>Pulmón.</b> La pérdida de fuerza de los músculos respiratorios hace ineficaz la tos, se acumulan secreciones y se repiten las infecciones pulmonares. [[K7 s. 1195]] La cifoescoliosis avanzada junto con la pérdida muscular puede producir un trastorno ventilatorio restrictivo grave. [[K7 s. 1195–1196]] Cuando la enfermedad avanza, la hipertensión pulmonar es frecuente. [[K7 s. 1196]]</li>
<li><b>Corazón.</b> Aunque la degeneración del músculo cardiaco es frecuente, la miocardiopatía dilatada o hipertrófica solo aparece en el 10% de los pacientes. [[K7 s. 1196]] La insuficiencia mitral por disfunción del músculo papilar aparece hasta en el 25%. [[K7 s. 1196]] En el ECG puede haber prolongación del PR, cambios en el complejo QRS y en el segmento ST, una R prominente en las derivaciones precordiales derechas y ondas Q profundas en las precordiales izquierdas. [[K7 s. 1196]] Las arritmias auriculares son frecuentes. [[K7 s. 1196]] Las muertes a edad temprana suelen asociarse a infección pulmonar recurrente, insuficiencia respiratoria o miocardiopatía. [[K7 s. 1196]]</li>
</ul>
<h3>Distrofia muscular de Becker</h3>
<p>La herencia es recesiva ligada al X, como en Duchenne, pero la frecuencia es de aproximadamente uno por cada 30.000 nacimientos de varones. [[K7 s. 1196]] El aspecto clínico es similar, el inicio suele ser en la adolescencia y la progresión es más lenta. [[K7 s. 1196]] La discapacidad intelectual es menos frecuente. [[K7 s. 1196]] Los pacientes suelen llegar a la cuarta o quinta década de la vida y algunos pueden vivir hasta bien entrados los ochenta. [[K7 s. 1196]] La muerte suele deberse a complicaciones respiratorias. [[K7 s. 1196]] En algunos casos se desarrolla miocardiopatía, que puede aparecer antes de que aparezca debilidad grave de la musculatura esquelética. [[K7 s. 1196]]</p>
<h3>Distrofia miotónica</h3>
<p>La miotonía es la relajación tardía del músculo que se contrae por estímulo eléctrico o percusión, y su causa más frecuente es la distrofia miotónica. [[K7 s. 1196]] Esta enfermedad multisistémica se hereda de forma autosómica dominante, tiene una frecuencia de uno por cada 8000 y suele dar síntomas en la segunda o tercera década de la vida. [[K7 s. 1196]] También se han descrito casos paraneoplásicos asociados a timoma. [[K7 s. 1196]]</p>
<p>Al principio predomina la miotonía y, más adelante, la debilidad y la atrofia. [[K7 s. 1196]] Se afectan los músculos orbiculares de los ojos y de la boca, los maseteros y los esternocleidomastoideos. [[K7 s. 1196]] A diferencia de la mayoría de las miopatías, los músculos distales de las extremidades se afectan más que los proximales. [[K7 s. 1196]] La CK es normal o está ligeramente elevada. [[K7 s. 1196]]</p>
<ul class="kl10b-bulgular">
<li><b>Rigidez.</b> La disminución de la rigidez a medida que continúa el movimiento se denomina fenómeno de calentamiento, y con el frío la rigidez suele aumentar. [[K7 s. 1197]] En el tratamiento pueden usarse mexiletina, fenitoína, baclofeno, dantroleno o carbamazepina. [[K7 s. 1197]]</li>
<li><b>Respiración y deglución.</b> La capacidad vital disminuye; la hipoxemia crónica puede predisponer al cor pulmonale y la hipomotilidad gastrointestinal a la aspiración. [[K7 s. 1197]] Puede haber somnolencia excesiva junto con apnea del sueño. [[K7 s. 1197]]</li>
<li><b>Corazón.</b> La miocardiopatía, la arritmia auricular o el bloqueo cardiaco de distintos grados pueden aparecer antes que los demás síntomas. [[K7 s. 1197]] Incluso a un paciente asintomático con un defecto de conducción marcado puede colocársele un marcapasos. [[K7 s. 1197]]</li>
<li><b>Otros sistemas.</b> Pueden verse cataratas precoces, calvicie frontal e insuficiencia pancreática, suprarrenal, tiroidea y gonadal. [[K7 s. 1197]] La atonía uterina puede prolongar el trabajo de parto y aumentar la probabilidad de retención de la placenta. [[K7 s. 1197]]</li>
</ul>
<h3>Distrofia facioescapulohumeral y de cinturas</h3>
<p>La distrofia facioescapulohumeral es autosómica dominante, tiene una frecuencia aproximada de 1–3 por 100.000 y afecta a ambos sexos. [[K7 s. 1197]] Es más frecuente que la enfermedad curse sin síntomas en las mujeres que en los varones. [[K7 s. 1197]] Suele manifestarse en la segunda o tercera década con debilidad de la cara y de la cintura escapular; las piernas se afectan con menos frecuencia y los músculos respiratorios suelen respetarse. [[K7 s. 1197]]</p>
<p>La evolución es variable pero la progresión es lenta, la CK es normal o ligeramente elevada y la esperanza de vida apenas se altera. [[K7 s. 1197]] La afectación cardiaca es rara, pero se ha descrito que, con pérdida de la actividad eléctrica auricular, la aurícula no puede estimularse con marcapasos. [[K7 s. 1197]] En ese caso todavía es posible estimular el ventrículo. [[K7 s. 1197]]</p>
<p>Las distrofias de cinturas son genéticamente heterogéneas. [[K7 s. 1197]] En este grupo se incluyen la distrofia autosómica recesiva grave de la infancia y los tipos recesivos de Erb (escapulohumeral) y de Leyden–Moebius (pelvifemoral), no del todo definidos. [[K7 s. 1197–1198]]</p>
<p>El inicio varía desde la infancia hasta la segunda o tercera década de la vida. [[K7 s. 1198]] La debilidad de progresión lenta afecta a la cintura escapular, a la pélvica o a ambas, y la CK suele estar elevada. [[K7 s. 1198]] La afectación cardiaca es relativamente rara, pero puede manifestarse con arritmias frecuentes o insuficiencia cardiaca congestiva. [[K7 s. 1198]] Pueden aparecer hipoventilación e infecciones respiratorias recurrentes. [[K7 s. 1198]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-anestezi">
<h2>El mismo bloqueante, riesgos diferentes</h2>
<p class="intro">En el plan anestésico, además del tipo de distrofia, son determinantes la reserva respiratoria, el riesgo de aspiración y la afectación cardiaca. [[K7 s. 1198–1199]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>Duchenne / Becker</b> · Medir la reserva respiratoria → Capacidad vital &lt; 30% del valor previsto → Planificar ventilación transitoria. [[K7 s. 1198]] Una capacidad vital inferior al 30% de lo esperado señala al grupo que con frecuencia necesita ventilación mecánica transitoria tras la cirugía. [[K7 s. 1198]]</li>
<li><b>Distrofia miotónica</b> · Succinilcolina → Contracción de la laringe o del diafragma → La ventilación puede dificultarse. [[K7 s. 1199]] La contracción de los músculos del diafragma, de la pared torácica o de la laringe puede dificultar la ventilación e incluso hacerla imposible. [[K7 s. 1199]]</li>
<li><b>Otras distrofias</b> · Respuesta generalmente normal → Los fenotipos pueden solaparse → Usar con cuidado el no despolarizante. [[K7 s. 1199–1200]] En la distrofia facioescapulohumeral y de cinturas la respuesta suele ser la habitual, pero se evita la succinilcolina. [[K7 s. 1199–1200]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Capacidad vital y soporte respiratorio en las distrofias de Duchenne y Becker</h3></div>
<div data-viz="kl10b_anestezi"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1198]]</p></div>
<h3>Duchenne o Becker</h3>
<ul class="kl10b-bulgular">
<li><b>Preparación.</b> Como la debilidad de los músculos respiratorios y la hipomotilidad gástrica aumentan el riesgo de aspiración, se evita la premedicación con opioides o sedantes. [[K7 s. 1198]] La cifoescoliosis y las contracturas en flexión de las extremidades o del cuello pueden dificultar el posicionamiento quirúrgico. [[K7 s. 1198]]</li>
<li><b>Elección del relajante.</b> La respuesta a la succinilcolina es impredecible y se evita este fármaco por la preocupación de provocar hiperpotasemia grave y una posible hipertermia maligna. [[K7 s. 1198]] La relación propuesta entre Duchenne y Becker y la hipertermia maligna no está demostrada. [[K7 s. 1198]] Algunos pacientes responden de forma habitual a los bloqueantes no despolarizantes y otros son muy sensibles. [[K7 s. 1198]]</li>
<li><b>Técnica y recuperación.</b> En Duchenne se han descrito rabdomiólisis e hiperpotasemia asociadas a anestésicos inhalatorios incluso sin succinilcolina. [[K7 s. 1198]] En la enfermedad avanzada los agentes volátiles pueden causar una depresión respiratoria y circulatoria marcada, y puede preferirse la anestesia local o regional. [[K7 s. 1198]] La principal fuente de morbilidad perioperatoria es respiratoria. [[K7 s. 1198]] Quienes tienen una capacidad vital inferior al 30% de lo esperado están en el grupo de mayor riesgo y con frecuencia necesitan ventilación mecánica postoperatoria transitoria. [[K7 s. 1198]]</li>
</ul>
<h3>Distrofia miotónica</h3>
<p>El riesgo de complicaciones respiratorias y cardiacas perioperatorias está aumentado. [[K7 s. 1198]] Los problemas aparecen sobre todo en pacientes con debilidad grave o cuyo diagnóstico desconocen los equipos quirúrgico y anestésico. [[K7 s. 1198–1199]] En algunos pacientes se llegó al diagnóstico al investigar una apnea prolongada tras anestesia general. [[K7 s. 1199]]</p>
<ul class="kl10b-bulgular">
<li><b>Inducción.</b> Incluso una dosis pequeña de opioide, sedante o anestésico inhalatorio o intravenoso puede causar una apnea brusca y prolongada, por lo que se evita la premedicación. [[K7 s. 1199]] También se ha descrito una inducción sin incidentes con propofol y agentes inhalatorios. [[K7 s. 1199]] En el mantenimiento pueden usarse óxido nitroso y agentes inhalatorios; la relación propuesta con la hipertermia maligna no está demostrada. [[K7 s. 1199]]</li>
<li><b>Ventilación.</b> La succinilcolina puede provocar una contracción miotónica intensa en los músculos del diafragma, de la pared torácica o de la laringe que dificulte la ventilación o incluso la haga imposible. [[K7 s. 1199]] Por ello está relativamente contraindicada. [[K7 s. 1199]] Puede preferirse la anestesia regional, aunque no siempre evita la contracción. [[K7 s. 1199]]</li>
<li><b>Bloqueo y reversión.</b> Se ha descrito que la respuesta a los bloqueantes no despolarizantes es normal, pero estos fármacos no eliminan ni impiden de forma fiable la contracción miotónica. [[K7 s. 1199]] La neostigmina y la fisostigmina pueden agravar la miotonía. [[K7 s. 1199]] Si es necesario se usa un no despolarizante de acción corta y, cuando es posible, se evita la reversión con anticolinesterásicos. [[K7 s. 1199]]</li>
<li><b>Recuperación.</b> El temblor puede desencadenar una contracción miotónica; la petidina suele evitar el temblor y así también puede prevenir la contracción. [[K7 s. 1199]] Las principales complicaciones son la hipoventilación prolongada, la atelectasia, la aspiración y la neumonía. [[K7 s. 1199]] En quienes se someten a cirugía del abdomen superior o tienen una debilidad proximal avanzada aumenta la probabilidad de complicaciones pulmonares. [[K7 s. 1199]] Se vigilan de cerca las arritmias, se favorece la limpieza pulmonar con fisioterapia y espirometría incentivada y se aplica profilaxis de la aspiración. [[K7 s. 1199]]</li>
</ul>
<details><summary>Si el bloqueante no despolarizante mostró un efecto normal, ¿ha pasado ya el riesgo de contracción miotónica?</summary><p>No; en la distrofia miotónica la contracción miotónica puede persistir aunque la respuesta medida al bloqueo neuromuscular sea la habitual. [[K7 s. 1199]] Que los anticolinesterásicos en la fase de reversión y el temblor en la recuperación puedan desencadenar la contracción hace que estos dos periodos sean especialmente importantes. [[K7 s. 1199]]</p></details>
<h3>Otras distrofias</h3>
<p>En las distrofias facioescapulohumeral y de cinturas, la respuesta anestésica suele ser la habitual. [[K7 s. 1199–1200]] Dada la diversidad y el solapamiento de los cuadros clínicos, los sedantes-hipnóticos, los opioides y los no despolarizantes se usan con cuidado, y se evita la succinilcolina. [[K7 s. 1199–1200]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-miyotoni">
<h2>¿Cómo cambia la rigidez cuando continúa la actividad?</h2>
<p class="intro">La miotonía congénita aparece a edad temprana con rigidez generalizada; en la paramiotonía, en cambio, la rigidez desencadenada por el frío aumenta con el movimiento. [[K7 s. 1200]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>Fenómeno de calentamiento</b> · Distrofia miotónica → Iniciar el movimiento con el músculo rígido → Al repetir, la rigidez puede disminuir. [[K7 s. 1197]] Que el paciente refiera que se relaja con más facilidad a medida que continúa el movimiento describe el fenómeno de calentamiento. [[K7 s. 1197]]</li>
<li><b>Rigidez paradójica</b> · Paramiotonía congénita → Rigidez muscular que empieza con el frío → La rigidez empeora con el movimiento. [[K7 s. 1200]] Si moverse de nuevo tras el frío aumenta la rigidez, hay que pensar en el patrón de paramiotonía. [[K7 s. 1200]]</li>
<li><b>Espasmo en la cirugía</b> · Bloqueante neuromuscular → Puede haber trismo y espasmo generalizado → Se dificultan la intubación y la ventilación. [[K7 s. 1200]] El bloqueante neuromuscular puede causar un espasmo paradójico, y ante una contracción resistente limitada al campo quirúrgico puede ayudar un anestésico local diluido. [[K7 s. 1200]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Compare la relajación muscular al repetir el movimiento.</h3></div>
<div data-viz="kl10b_miyotoni"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1197]] [[K7 s. 1200]]</p></div>
<h3>Miotonía congénita</h3>
<p>El tipo de Thomsen es autosómico dominante y el tipo de Becker, autosómico recesivo. [[K7 s. 1200]] La afectación se limita al músculo esquelético y la debilidad es muy leve o inexistente. [[K7 s. 1200]] Que los músculos permanezcan casi continuamente contraídos conduce en muchos pacientes a un marcado desarrollo muscular. [[K7 s. 1200]] No se espera afectación cardiaca y la esperanza de vida es normal. [[K7 s. 1200]]</p>
<p>Las opciones de tratamiento antimiotónico son la fenitoína, la mexiletina, el sulfato de quinina y la procainamida. [[K7 s. 1200]] También se han usado la tocainida, el dantroleno, la prednisona, la acetazolamida y la taurina. [[K7 s. 1200]]</p>
<h3>Paramiotonía congénita</h3>
<p>En esta enfermedad autosómica dominante muy rara, el frío desencadena rigidez transitoria y a veces debilidad. [[K7 s. 1200]] Que la actividad aumente la rigidez distingue la paramiotonía de la verdadera miotonía. [[K7 s. 1200]] Tras el ataque, el potasio sérico puede elevarse como ocurre en la parálisis periódica hiperpotasémica. [[K7 s. 1200]] Se han usado mexiletina y tocainida para impedir la respuesta al frío. [[K7 s. 1200]]</p>
<h3>Espasmo en el quirófano</h3>
<p>Se evita la hipotermia, y cabe esperar una respuesta inusual a la succinilcolina y contracción miotónica durante la cirugía. [[K7 s. 1200]] El bloqueante neuromuscular puede causar de forma paradójica un espasmo generalizado, que incluye trismo, y por tanto dificultad para la intubación y la ventilación. [[K7 s. 1200]] Si se desarrolla una contracción resistente en el campo quirúrgico, la infiltración intramuscular de un anestésico local diluido puede aliviarla. [[K7 s. 1200]]</p>
<p>En estos dos tipos de miotonía no se ha comunicado una prueba in vitro de hipertermia maligna positiva. [[K7 s. 1200]] En el músculo extraído se observa una contracción miotónica prolongada con succinilcolina. [[K7 s. 1200]] Por ello es más probable que la contracción excesiva durante la anestesia refleje una exacerbación de la miotonía. [[K7 s. 1200]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-paralizi">
<h2>¿Qué decisión depende del valor de potasio?</h2>
<p class="intro">En la parálisis periódica, la despolarización parcial del potencial de reposo de la fibra muscular impide que se genere un nuevo potencial de acción. [[K7 s. 1201]] La pérdida de excitabilidad se convierte en un ataque de debilidad o parálisis transitoria de inicio espontáneo. [[K7 s. 1201]]</p>
<details class="kl10b-ozet"><summary>Compare los patrones clínicos</summary><ul class="kl10b-bulgular">
<li><b>Bajo en el ataque</b> · Potasio plasmático bajo → Evitar soluciones IV con glucosa → Monitorizar potasio y ECG. [[K7 s. 1201–1202]] Los sueros intravenosos con glucosa pueden reducir el potasio. [[K7 s. 1202]] La hiperventilación también puede reducirlo por la alcalosis. [[K7 s. 1202]]</li>
<li><b>Patrón tirotóxico</b> · K⁺ bajo en el ataque de debilidad → Hormonas tiroideas altas, TSH baja → Tratar el hipertiroidismo. [[K7 s. 1201]] En la parálisis tirotóxica el tratamiento primario se dirige al hipertiroidismo, y para la taquicardia se usa betabloqueo no selectivo. [[K7 s. 1201–1202]]</li>
<li><b>Alto en el ataque</b> · Parálisis hiperpotasémica → Succinilcolina contraindicada → Monitorizar de cerca el potasio. [[K7 s. 1201–1202]] En la parálisis hiperpotasémica, el aumento adicional de potasio que puede producir la succinilcolina es decisivo en la elección del fármaco. [[K7 s. 1202]]</li>
<li><b>Alto entre ataques</b> · K⁺ > 7 mEq/L → Considerar la forma secundaria → Tratar la causa, restringir el K⁺. [[K7 s. 1202]] Un potasio superior a 7 mEq/L entre ataques sugiere la forma hiperpotasémica secundaria. [[K7 s. 1202]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>¿De qué ion cambia la conductancia durante el ataque?</h3></div>
<div data-viz="kl10b_paralizi"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema sin escala. [[K7 s. 1201]]</p></div>
<h3>¿Qué cabe esperar entre ataques?</h3>
<p>Los síntomas suelen comenzar en la infancia y los músculos respiratorios típicamente se respetan. [[K7 s. 1201]] El libro describe los ataques como episodios de varias horas, y señala que la debilidad suele durar menos de una hora, aunque también puede durar días. [[K7 s. 1201]] Entre ataques, la fuerza muscular y el potasio sérico suelen ser normales. [[K7 s. 1201]] Con ataques frecuentes, algunos pacientes pueden quedar con el tiempo con una debilidad progresiva de larga duración. [[K7 s. 1201]] La hipotermia aumenta tanto la frecuencia como la gravedad de los ataques. [[K7 s. 1201]]</p>
<p>Las canalopatías primarias se deben a mutaciones de herencia dominante en los canales de sodio, calcio o potasio dependientes de voltaje; las formas secundarias son adquiridas. [[K7 s. 1201]] Defectos distintos en el mismo canal pueden dar cuadros clínicos distintos, y mutaciones en canales diferentes, aspectos clínicos similares. [[K7 s. 1201]] Aunque la clasificación clínica no determina el canal específico, orienta el pronóstico y el tratamiento. [[K7 s. 1201]]</p>
<ul class="kl10b-bulgular">
<li><b>Forma hipopotasémica.</b> Durante la debilidad, el potasio sérico suele estar bajo y la conductancia del potasio en la membrana muscular está disminuida. [[K7 s. 1201]] En la forma hiperpotasémica el potasio sube durante el ataque y la conductancia del sodio está aumentada. [[K7 s. 1201]] En ambos casos se desplazan líquidos y electrolitos, y la membrana muscular no responde a la estimulación directa ni indirecta. [[K7 s. 1201]]</li>
<li><b>Parálisis periódica tirotóxica.</b> Los ataques de debilidad marcada, más frecuentes en varones asiáticos, se acompañan de hormonas tiroideas altas, hormona estimulante del tiroides baja e hipopotasemia. [[K7 s. 1201]] El tratamiento básico es corregir el hipertiroidismo subyacente. [[K7 s. 1201]]</li>
<li><b>Pérdida de potasio por el riñón o el intestino.</b> En la pérdida grave, la debilidad puede ser periódica y el potasio puede encontrarse mucho más bajo que en las demás formas hipopotasémicas. [[K7 s. 1201–1202]] Para prevenir los ataques se trata la enfermedad de base, se repone el potasio y se corrige la acidosis o la alcalosis. [[K7 s. 1201–1202]]</li>
<li><b>Sales de bario.</b> Ingeridas en cantidad excesiva pueden bloquear los canales de potasio y causar parálisis hipopotasémica. [[K7 s. 1202]] En el tratamiento se suspende la ingesta de bario y se administra potasio por vía oral. [[K7 s. 1202]]</li>
<li><b>Forma hiperpotasémica secundaria.</b> Un potasio superior a 7 mEq/L entre los ataques de debilidad sugiere una causa secundaria. [[K7 s. 1202]] El tratamiento se dirige a la enfermedad de base y se restringe el potasio. [[K7 s. 1202]]</li>
</ul>
<details><summary>¿Por qué importa el potasio medido una vez resuelta la debilidad?</summary><p>En la parálisis periódica primaria, la fuerza muscular y el potasio sérico suelen ser normales entre ataques. [[K7 s. 1201]] Si el potasio medido entre ataques supera los 7 mEq/L, se considera la forma hiperpotasémica secundaria y se investiga la enfermedad de base. [[K7 s. 1202]]</p></details>
<h3>El objetivo perioperatorio es prevenir el ataque</h3>
<p>Se mide con frecuencia el potasio plasmático y se corrigen los valores anormales, y para detectar arritmias se vigila con atención el ECG. [[K7 s. 1202]] Como el temblor y la hipotermia pueden desencadenar o agravar el ataque, se mantiene la temperatura central durante toda la cirugía. [[K7 s. 1202]]</p>
<p>En la parálisis hipopotasémica, incluida la forma tirotóxica, la infusión de glucosa y la alcalosis pueden reducir el potasio plasmático. [[K7 s. 1202]] Se evitan los sueros intravenosos con glucosa y la hiperventilación, y se reduce al mínimo el uso de fármacos que bajan el potasio, como la insulina y la adrenalina. [[K7 s. 1202]] En la parálisis tirotóxica, la taquicardia se trata con betabloqueo no selectivo. [[K7 s. 1202]]</p>
<p>La respuesta al bloqueante neuromuscular es impredecible, por lo que, si se usa, se vigila de cerca la función neuromuscular. [[K7 s. 1202]] En la parálisis periódica hipopotasémica cabe esperar una mayor sensibilidad a los bloqueantes no despolarizantes. [[K7 s. 1202]] Por el peligro de hiperpotasemia, la succinilcolina está contraindicada en la parálisis hiperpotasémica y puede ser inadecuada en las demás formas. [[K7 s. 1202]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-vaka">
<h2>Caso clínico · Miopatía aún sin diagnóstico</h2>
<p class="intro">En un varón de 16 años con debilidad proximal progresiva se sospecha una miopatía primaria y se planifica una biopsia de cuádriceps. [[K7 s. 1203]]</p>
<div class="viz"><div class="viz-head"><h3>Seleccione por separado el músculo diana y la piel anterolateral.</h3></div>
<div data-viz="kl10b_vaka"><p>El bloqueo femoral puede usarse para la biopsia de cuádriceps; para la piel anterolateral puede hacer falta un bloqueo adicional. [[K7 s. 1204]]</p></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El área verde muestra esquemáticamente la piel anterolateral.</p></div>
<h3>Antes de la biopsia, ¿qué hallazgo cambia el plan?</h3>
<p>Las enfermedades hereditarias, inflamatorias, endocrinas, metabólicas y tóxicas entran en el diagnóstico diferencial. [[K7 s. 1203]] La biopsia muscular puede complementar los hallazgos de la exploración clínica, del laboratorio, de los estudios de conducción nerviosa y de la electromiografía. [[K7 s. 1203]] Mientras se espera el diagnóstico definitivo, se investiga la posible afectación de otros órganos asociada a una miopatía primaria. [[K7 s. 1203]]</p>
<ul class="kl10b-bulgular">
<li><b>Reserva respiratoria.</b> Ante una debilidad muscular se piensa que también pueden estar afectados los músculos respiratorios. [[K7 s. 1203]] Se pregunta por la disnea y por el nivel de actividad diaria, y si hay disnea marcada con el esfuerzo se solicita una prueba de función respiratoria. [[K7 s. 1203]]</li>
<li><b>Aspiración.</b> La disfagia, la regurgitación, las infecciones pulmonares recurrentes o la distensión abdominal sugieren riesgo de aspiración. [[K7 s. 1203]] En la radiografía de tórax pueden valorarse el esfuerzo inspiratorio, el parénquima y el tamaño del corazón, junto con la distensión gástrica por disfunción del músculo liso o autonómica. [[K7 s. 1203]]</li>
<li><b>Corazón.</b> Se buscan arritmia, prolapso de la válvula mitral y miocardiopatía. [[K7 s. 1203]] El ECG de 12 derivaciones ayuda a descartar defectos de conducción. [[K7 s. 1203]]</li>
<li><b>Causas corregibles.</b> Deben haberse investigado las causas metabólicas midiendo sodio, potasio, magnesio, calcio y fosfato. [[K7 s. 1203]] También deben descartarse los trastornos tiroideos, suprarrenales e hipofisarios. [[K7 s. 1203]] La CK por sí sola puede no orientar, pero valores muy altos, como 10 veces lo normal, suelen sugerir distrofia muscular o polimiositis. [[K7 s. 1203]]</li>
</ul>
<details><summary>Si la CK es 10 veces lo normal, ¿cómo cambia la evaluación previa a la biopsia?</summary><p>Este valor aumenta la probabilidad de distrofia o de polimiositis. [[K7 s. 1203]] Para el plan anestésico sigue siendo necesario evaluar la capacidad de esfuerzo del paciente, la dificultad para tragar, las infecciones pulmonares previas y el sistema de conducción del corazón. [[K7 s. 1203]]</p></details>
<h3>Técnica adecuada al procedimiento y al paciente</h3>
<p>La mayoría de las biopsias musculares pueden hacerse con anestesia local o regional y, si se necesita sedación intravenosa adicional, puede usarse una dosis pequeña de midazolam. [[K7 s. 1203–1204]] La anestesia espinal y epidural también son opciones. [[K7 s. 1204]]</p>
<p>Para la biopsia de cuádriceps, el bloqueo del nervio femoral puede proporcionar una buena anestesia. [[K7 s. 1204]] Para la piel anterolateral del muslo puede hacer falta una inyección adicional alrededor del nervio cutáneo lateral del muslo. [[K7 s. 1204]] Si el paciente no puede colaborar o la anestesia local o regional es insuficiente, puede ser necesaria la anestesia general, y se prepara de antemano un plan para esta posibilidad. [[K7 s. 1204]]</p>
<p>En la anestesia general se busca evitar la aspiración y limitar la depresión respiratoria y circulatoria. [[K7 s. 1204]] Si es posible, se evitan los bloqueantes neuromusculares y, según el caso, los agentes que puedan desencadenar hipertermia maligna. [[K7 s. 1204]] El que el paciente o un familiar haya recibido antes anestesia general sin incidentes puede ser tranquilizador, pero no garantiza la respuesta posterior. [[K7 s. 1204]]</p>
<p>En la inducción y el mantenimiento puede usarse una combinación de benzodiazepina, propofol y un opioide de acción corta, con o sin óxido nitroso. [[K7 s. 1204]] En el paciente con riesgo de aspiración aumentado se intuba la tráquea. [[K7 s. 1204]] Si el bloqueante es indispensable, se prefiere un no despolarizante de acción corta. [[K7 s. 1204]] Se evita la succinilcolina por la posibilidad de respuestas inusuales, como contracción miotónica, efecto prolongado o bloqueo de fase II, de hiperpotasemia grave y de desencadenar hipertermia maligna. [[K7 s. 1204]]</p>
</section>
<section class="wrap blk ders-sec" id="kl10b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl10b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl10b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl10b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="kl10b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un varón de 16 años con debilidad proximal progresiva acude para una biopsia de cuádriceps. [[K7 s. 1203]] En esta miopatía, cuyo subtipo aún se desconoce, ¿qué hallazgos cambian su técnica anestésica?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Interrogo sobre el nivel de actividad, la disnea de esfuerzo y la deglución, y si hay disnea marcada con el esfuerzo mido la función respiratoria. [[K7 s. 1203]]</li>
<li>Busco un defecto de conducción en el ECG y, con la radiografía de tórax, valoro la inspiración, el parénquima, el tamaño del corazón y la distensión gástrica. [[K7 s. 1203]]</li>
<li>Reviso los electrolitos y las causas endocrinas e interpreto la elevación de la CK junto con el cuadro clínico. [[K7 s. 1203]]</li>
<li>Si la colaboración es suficiente, valoro la técnica local o regional y considero aparte si el bloqueo femoral para el cuádriceps cubre la piel anterolateral. [[K7 s. 1203–1204]]</li>
<li>Si el bloqueo es insuficiente, paso a anestesia general y, si el riesgo de aspiración está aumentado, intubo. [[K7 s. 1204]] Evito la succinilcolina y, si hace falta un bloqueante, elijo un no despolarizante de acción corta. [[K7 s. 1204]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Muestre en la cara anterior del muslo el músculo del que se tomará la biopsia y la piel anterolateral. [[K7 s. 1203–1204]] Explique qué bloqueos pueden hacer falta para los dos objetivos. [[K7 s. 1204]]</div>
<h3>Preguntas adicionales</h3><ul><li>¿Cuánto cambia su plan anestésico el antecedente de una anestesia previa sin incidentes? [[K7 s. 1204]]</li><li>¿Cuáles son las razones para evitar la succinilcolina? [[K7 s. 1204]]</li><li>¿Qué valor de capacidad vital sugiere la necesidad de ventilación transitoria en Duchenne o Becker? [[K7 s. 1198]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl10b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el SMLE el esfuerzo repetido puede aumentar la fuerza y, aun así, la sensibilidad a ambas clases de bloqueantes es marcada. [[K7 s. 1189–1191]]</li>
<li>Ante una parálisis flácida descendente se piensa en botulismo; ante una parálisis ascendente brusca y disautonomía, en síndrome de Guillain–Barré. [[K7 s. 1192–1194]]</li>
<li>En Duchenne y Becker, la afectación cardiaca y respiratoria influye en el plan anestésico. [[K7 s. 1198]] En la distrofia miotónica, incluso dosis pequeñas de sedantes pueden causar apnea prolongada. [[K7 s. 1199]]</li>
<li>En la paramiotonía, la rigidez que comienza con el frío aumenta con el movimiento. [[K7 s. 1200]]</li>
<li>En la parálisis periódica, el plan de prevención de ataques incluye la vigilancia del potasio, del ritmo y de la temperatura central. [[K7 s. 1202]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="10b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/10a">← Miastenia gravis: fisiopatología, interacciones farmacológicas y manejo anestésico</a><a href="#/dersler/klinik/11a">Siguiente: Evaluación de la función renal y anestésicos en pacientes con deterioro de la función renal →</a></nav></section>`,
};
