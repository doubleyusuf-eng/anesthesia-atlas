VERI.sorular = VERI.sorular || {};
VERI.sorular['rs06a-1'] = {
  no: 1, kok: 'Shock por quemaduras y lesión por inhalación', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 1188–1191]]',
  onermeler: [
    { t: 'Para que el gasto cardiaco disminuya, antes debe producirse una pérdida marcada de plasma.', d: false, n: 'El gasto puede disminuir antes de que la pérdida de volumen sea evidente. [[K8 C2 s. 1189]]' },
    { t: 'La mayor parte de la pérdida por imbibición se produce en las primeras 3–4 h.', d: true, n: 'La pérdida inicial por imbibición dura menos que la fase de pérdida intensa por aumento de la permeabilidad. [[K8 C2 s. 1189]]' },
    { t: 'La pérdida de proteínas en un tejido distante e indemne equivale a la del lecho quemado.', d: false, n: 'En el tejido sano distante, la pérdida de cristaloide no se acompaña de proteínas. [[K8 C2 s. 1188]]' },
    { t: 'Una FBC normal descarta la lesión alveolar.', d: false, n: 'La endoscopia puede subestimar la lesión del parénquima. [[K8 C2 s. 1191]]' },
    { t: 'Tras una escaldadura puede desarrollarse lesión pulmonar incluso sin inhalación de humo.', d: true, n: 'Los efectos sistémicos de la quemadura cutánea pueden producir hallazgos broncoscópicos similares. [[K8 C2 s. 1190]]' }
  ]
};
VERI.sorular['rs06a-2'] = {
  no: 2, kok: 'Lund–Browder y líquidos en el niño', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 1194–1196]]',
  onermeler: [
    { t: 'En el primer año, la cabeza representa el 19%.', d: true, n: 'En el adulto, la misma región baja al 7%. [[K8 C2 s. 1195]]' },
    { t: 'La proporción de un muslo disminuye desde el primer año hasta la edad adulta.', d: false, n: 'La proporción pasa del 5,5% al 9,5%. [[K8 C2 s. 1195]]' },
    { t: 'La proporción de cada pie se mantiene en el 3,5% en todos los grupos de edad.', d: true, n: 'El pie es una de las regiones cuya proporción no cambia con la edad. [[K8 C2 s. 1195]]' },
    { t: 'En un niño de 28 kg, el mantenimiento diario es de 1660 mL.', d: true, n: 'Las aportaciones de los tres tramos de peso son 1000, 500 y 160 mL. [[K8 C2 s. 1196]]' },
    { t: 'En una quemadura pequeña, el 0,5% que se toma para la palma incluye también los dedos.', d: false, n: 'Esta estimación se hace sin contar los dedos. [[K8 C2 s. 1194]]' }
  ]
};
VERI.sorular['rs06a-3'] = {
  no: 3, kok: 'Lesiones especiales', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 1197–1199]]',
  onermeler: [
    { t: 'En la lesión eléctrica, unos valores normales de enzimas cardiacas descartan una lesión del sistema de conducción.', d: false, n: 'Las enzimas pueden ser normales a pesar de la lesión del tejido de conducción. [[K8 C2 s. 1197]]' },
    { t: 'Mientras persiste la mioglobinuria, el objetivo de diuresis puede ser 1–2 mL/kg/h.', d: true, n: 'Cuando el pigmento desaparece, el objetivo puede bajarse a 1 mL/kg/h. [[K8 C2 s. 1197]]' },
    { t: 'Intentar neutralizar el agente químico puede liberar calor adicional.', d: true, n: 'Por ello, para la mayoría de los agentes químicos la dilución es fundamental. [[K8 C2 s. 1198]]' },
    { t: 'En la congelación, la pérdida de sensibilidad a pesar de una normotermia prolongada sugiere mal pronóstico.', d: true, n: 'Que la sensibilidad no regrese tras el recalentamiento es un hallazgo desfavorable. [[K8 C2 s. 1198]]' },
    { t: 'Un desprendimiento epidérmico del 30% exacto pertenece al grupo de solapamiento.', d: true, n: 'Para la NET, el desprendimiento debe superar el 30%. [[K8 C2 s. 1198]]' }
  ]
};

SAYFALAR['dersler/resus/06a'] = {
  grup: 'dersler', eyebrow: 'Reanimación · Capítulo 6 · Lección 06a · suplemento de Miller',
  baslik: 'Fisiopatología de la quemadura, inhalación/broncoscopia, Lund–Browder/objetivos de fluidoterapia y quemaduras especiales (eléctricas, ácido fluorhídrico, SSJ/NET)',
  lede: '¿Adónde va el líquido intravascular en las primeras horas? ¿Hasta qué punto es tranquilizador que los bronquios parezcan normales? ¿En qué paciente se subestiman las necesidades de líquidos al basarse en la superficie quemada?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="rs06a-sok"><span>01</span>Shock por quemaduras</button>
<button type="button" data-scroll="rs06a-basinc"><span>02</span>Imbibición</button>
<button type="button" data-scroll="rs06a-kacak"><span>03</span>Fuga capilar</button>
<button type="button" data-scroll="rs06a-fob"><span>04</span>Inhalación y FBC</button>
<button type="button" data-scroll="rs06a-destek"><span>05</span>Soporte respiratorio</button>
<button type="button" data-scroll="rs06a-eskar"><span>06</span>Valoración inicial y derivación</button>
<button type="button" data-scroll="rs06a-alan"><span>07</span>Mapa de lesiones</button>
<button type="button" data-scroll="rs06a-yas"><span>08</span>Superficie según la edad</button>
<button type="button" data-scroll="rs06a-idame"><span>09</span>Mantenimiento en el niño</button>
<button type="button" data-scroll="rs06a-hedef"><span>10</span>Objetivos de fluidoterapia</button>
<button type="button" data-scroll="rs06a-elektrik"><span>11</span>Electricidad</button>
<button type="button" data-scroll="rs06a-kimya"><span>12</span>Agentes químicos y HF</button>
<button type="button" data-scroll="rs06a-donma"><span>13</span>Congelación</button>
<button type="button" data-scroll="rs06a-ten"><span>14</span>SSJ y NET</button>
<button type="button" data-scroll="rs06a-p1"><span>15</span>Part I</button>
<button type="button" data-scroll="rs06a-p2"><span>16</span>Part II</button>
<button type="button" data-scroll="rs06a-ozet"><span>17</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec rs06a-ders" id="rs06a-sok">
<h2>¿Por qué el gasto cardiaco no se normaliza enseguida al reponer el volumen intravascular?</h2>
<p class="intro">El shock por quemaduras es una lesión de isquemia y reperfusión. [[K8 C2 s. 1188]] En la fase inicial disminuyen tanto el volumen intravascular como el gasto cardiaco. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Ventrículo izquierdo y flujo anterógrado · esquema</h3></div><div data-viz="rs06a_sok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El trazado del flujo, la frecuencia de los latidos y el calibre de la arteriola son esquemáticos. Muestran el sentido del cambio entre las fases. [[K8 C2 s. 1189–1190]]</p></div>
<p>El shock grave por quemaduras tiene un componente hipovolémico y otro distributivo. [[K8 C2 s. 1189]] Las catecolaminas, la hormona antidiurética y la hemoconcentración elevan la resistencia vascular sistémica (RVS) y agravan el cuadro. [[K8 C2 s. 1189]] El gasto puede disminuir sin que el volumen plasmático caiga de forma marcada y puede seguir bajo aunque se corrija el volumen. [[K8 C2 s. 1189]]</p>
<table class="tbl">
<thead><tr><th>Fase</th><th>Circulación y metabolismo</th></tr></thead><tbody>
<tr><th scope="row">Primeras 24–48 h · fase hipodinámica</th><td>El líquido sale rápidamente del espacio intravascular. [[K8 C2 s. 1188]] Los grandes volúmenes necesarios para reperfundir los órganos diluyen las proteínas plasmáticas. [[K8 C2 s. 1188]] Sin tratamiento, el shock es mortal. [[K8 C2 s. 1188]]</td></tr>
<tr><th scope="row">Generalmente 24–36 h</th><td>La relajación isovolumétrica se enlentece, y disminuyen la fuerza de contracción y la distensibilidad (compliancia) diastólica del ventrículo izquierdo. [[K8 C2 s. 1189]] La alteración es más marcada cuando se quema el 40% de la superficie corporal total (SCTQ) y contribuye al fallo multiorgánico y a la muerte. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">Unas 48 h tras una reanimación eficaz · fase hiperdinámica</th><td>Las moléculas liberadas por el tejido dañado (DAMP) pueden desencadenar inflamación sistémica incluso sin infección. [[K8 C2 s. 1188]] Aumentan el gasto, el consumo de oxígeno, el catabolismo de la proteína muscular y la temperatura. [[K8 C2 s. 1188]] El hipermetabolismo puede persistir meses, incluso años, tras el cierre de la herida. [[K8 C2 s. 1188]]</td></tr>
<tr><th scope="row">Por lo general, días 3–4</th><td>El gasto supera 1,5 veces el valor normal y el metabolismo sube a cerca de 1,5 veces el basal. [[K8 C2 s. 1190]] Al aumentar el flujo sanguíneo hepático y renal, puede cambiar la eliminación dependiente del flujo de algunos antibióticos y anestésicos. [[K8 C2 s. 1190]]</td></tr>
</tbody></table>
<p>En la transición a la fase hipercinética (48–72 h) disminuyen la permeabilidad vascular y la RVS, y aumenta la frecuencia cardiaca. [[K8 C2 s. 1189–1190]] La sepsis puede elevar aún más el gasto y reducir la RVS. [[K8 C2 s. 1189–1190]]</p>
<p>La hiperglucemia también forma parte de la respuesta tardía. [[K8 C2 s. 1186]]</p>
<h3>Tras el cierre de la herida</h3>
<p>Las cifras anuales que recoge Miller son unos 11 millones de consultas en el mundo y más de 265.000 muertes. [[K8 C2 s. 1187]] Más del 95% de los casos ocurren en países de ingresos bajos y medios. [[K8 C2 s. 1187]] Para EE. UU. se notifican unos 486.000 tratamientos, 40.000 ingresos y 3275 muertes. [[K8 C2 s. 1187]]</p>
<p>La resistencia a la insulina, los trastornos neuromusculares, el dolor y el prurito pueden durar años. [[K8 C2 s. 1187]] La infección y la miocardiopatía pueden provocar reingresos. [[K8 C2 s. 1187]] La atención, desde el primer hospital hasta la unidad de quemados, puede requerir cirugías repetidas, curas frecuentes y una rehabilitación prolongada. [[K8 C2 s. 1187]]</p>
<p>El soporte vital temprano y la derivación, una mejor reanimación, la escisión y el injerto precoces, la anestesia, los cuidados intensivos, el tratamiento de la infección, la nutrición y el apoyo en salud mental han mejorado los resultados. [[K8 C2 s. 1187]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-basinc">
<h2>¿Por qué la pérdida de líquido se acelera en las primeras horas?</h2>
<p class="intro">El tejido quemado atrae mucho más líquido del que explica el aumento de la permeabilidad. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Presión intersticial · curvas aproximadas de la Figura 87.1</h3></div><div data-viz="rs06a_basinc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas se han leído de forma aproximada en la Figura 87.1. Las flechas muestran de forma esquemática el efecto de la presión negativa y no miden el volumen del edema. [[K8 C2 s. 1188]]</p></div>
<p>La <b>presión negativa de imbibición</b> es una fuerza de succión, distinta de los efectos hidrostático y osmótico, que aumenta el volumen del tejido al absorber agua o cristaloide. [[K8 C2 s. 1188]] La caída de presión propuesta por Arturson en 1960 se demostró en el laboratorio entre −25 y −50 mmHg y se apoyó en experimentos in vivo. [[K8 C2 s. 1188]]</p>
<p>El calor podría alterar la función de las integrinas que regulan la presión intersticial. [[K8 C2 s. 1188]] Cuanto mayor es la quemadura, más marcada es la caída precoz de la presión. [[K8 C2 s. 1188]] Administrar más líquido puede aumentar la succión inicial, la fuga y, por tanto, la necesidad de líquidos. [[K8 C2 s. 1188]]</p>
<table class="tbl">
<thead><tr><th>Tiempo</th><th>Cambio predominante</th></tr></thead><tbody>
<tr><th scope="row">Primeras 3–4 h</th><td>Se produce la mayor parte de la pérdida por imbibición. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">Primeras 8–10 h</th><td>Según estudios en humanos, la pérdida por aumento de la permeabilidad empieza con la lesión y es marcada en este intervalo. [[K8 C2 s. 1189]] Si no hay sepsis, un efecto más leve por inflamación sistémica puede persistir incluso pasadas 48 h. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">Primeras 12–16 h</th><td>La pérdida inicial puede superar el aporte de líquidos, sobre todo con pautas basadas solo en cristaloides. [[K8 C2 s. 1189]] El paciente puede quedar en hipovolemia controlada. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">24–48 h</th><td>Cesa la mayor parte de la pérdida intravascular mientras el edema tisular alcanza su máximo. [[K8 C2 s. 1188–1189]]</td></tr>
<tr><th scope="row">Hasta el día 7–14</th><td>El líquido del edema vuelve lentamente a la circulación y se elimina por la orina. [[K8 C2 s. 1189]] La duración depende de la extensión de la quemadura. [[K8 C2 s. 1189]] Entretanto, la hipervolemia puede alterar la función pulmonar. [[K8 C2 s. 1189]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-kacak">
<h2>¿Pierden lo mismo el lecho quemado y el tejido distante?</h2>
<p class="intro">En la zona quemada la pérdida de cristaloide se acompaña de pérdida de proteínas, mientras que en el tejido sano distante la proteína permanece en el vaso. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Paso de líquido y proteínas a través de la pared de la vénula · esquema</h3></div><div data-viz="rs06a_kacak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Con el zoom, observe el paso entre las células endoteliales. El tamaño, el número y la velocidad de las partículas son esquemáticos. [[K8 C2 s. 1188–1189]]</p></div>
<p>Incluso en una quemadura que afecta solo al 5% de la SCTQ, la permeabilidad puede aumentar de inmediato y formarse ampollas. [[K8 C2 s. 1188]] La liberación continua de citocinas dilata los vasos y eleva la presión hidrostática de la microcirculación. [[K8 C2 s. 1188]]</p>
<p>Siga la filtración de líquido (Jv) con la relación <b>Jv = Kf × [(Pc − Pi) − σ × (πc − πi)]</b>. [[K8 C2 s. 1188]] Kf es el coeficiente de filtración y σ el de reflexión. [[K8 C2 s. 1188]] P indica la presión hidrostática y π la osmótica; c, los capilares; i, el intersticio. [[K8 C2 s. 1188]]</p>
<ul>
<li><b>Diferencia hidrostática</b> · Kf puede superar 20 veces el valor normal, Pc aumenta y Pi disminuye. [[K8 C2 s. 1188–1189]]</li>
<li><b>Distribución de proteínas</b> · Con la fuga, πc disminuye y πi aumenta. [[K8 C2 s. 1189]] El efecto parece más intenso en el extremo venular. [[K8 C2 s. 1189]] Aunque la mayoría son pequeñas, también se pierden proteínas grandes. [[K8 C2 s. 1189]]</li>
<li><b>Albúmina</b> · El aumento de la permeabilidad, la pérdida de proteínas y la dilución por la reanimación reducen la albúmina sérica. [[K8 C2 s. 1189]] Las proteínas de fase aguda de nueva síntesis también contribuyen a la presión oncótica intravascular. [[K8 C2 s. 1189]]</li>
</ul>
<p>La serotonina, el óxido nítrico, los tromboxanos, las prostaglandinas, las especies reactivas de oxígeno, las citocinas proinflamatorias y los leucocitos pueden participar en la fuga. [[K8 C2 s. 1189]] La coagulación y el complemento también se activan de forma precoz. [[K8 C2 s. 1189]]</p>
<h3>¿Por qué no hay un momento único para iniciar los coloides?</h3>
<p>Incluso en una persona sin quemaduras, solo un 20% aproximadamente del cristaloide permanece en el vaso. [[K8 C2 s. 1189]] Un volumen elevado puede reducir la presión oncótica y aumentar la pérdida. [[K8 C2 s. 1189]] Por otro lado, el coloide administrado mientras persiste la fuga de proteínas también puede aumentar el edema en el tejido. [[K8 C2 s. 1189]]</p>
<p>La gran pérdida de proteínas es la justificación de la estrategia de rescate con coloides, que busca reducir a la vez la pérdida de coloide y la de líquido. [[K8 C2 s. 1189]] No se conoce la duración de la fuga regional. [[K8 C2 s. 1189]] Según Miller, ya no es válida la premisa de administrar solo cristaloides durante las primeras 24 h, y la mayoría de los médicos que atienden a pacientes quemados consideran adecuado iniciar la administración de coloides a las 8–12 h para reducir el volumen total. [[K8 C2 s. 1189]]</p>
<p>También se ha probado la albúmina precoz para limitar el exceso de volumen. [[K8 C2 s. 1197]] En el abordaje más extendido, el rescate con coloides empieza entre las 12 y las 24 h, cuando se considera que la integridad capilar se ha recuperado. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-fob">
<h2>¿Qué muestra la broncoscopia y qué pasa por alto?</h2>
<p class="intro">Una fibrobroncoscopia (FBC) normal no descarta la lesión alveolar. [[K8 C2 s. 1191]]</p>
<div class="viz"><div class="viz-head"><h3>Luz bronquial · imagen endoscópica esquemática</h3></div><div data-viz="rs06a_fob"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las imágenes broncoscópicas esquemáticas ilustran hallazgos distintos. Las opciones no forman una escala de gravedad. [[K8 C2 s. 1191]]</p></div>
<p>La lesión por inhalación, junto con la edad y la superficie quemada, determina el pronóstico. [[K8 C2 s. 1190]] El tiempo de exposición por sí solo no explica la gravedad. [[K8 C2 s. 1190]] También importan las sustancias inhaladas, la quemadura cutánea y la respuesta individual. [[K8 C2 s. 1190]]</p>
<table class="tbl">
<thead><tr><th>Lesión</th><th>Mecanismo y consecuencia</th></tr></thead><tbody>
<tr><th scope="row">Vía aérea superior · calor o vapor</th><td>La cara, la lengua, la epiglotis y la glotis pueden hincharse. [[K8 C2 s. 1190]] La escaldadura de la epiglotis puede simular una epiglotitis. [[K8 C2 s. 1190]] El intercambio de calor en la nasofaringe y la orofaringe, junto con el cierre reflejo de la laringe, protege parcialmente la vía aérea inferior del calor directo. [[K8 C2 s. 1190]]</td></tr>
<tr><th scope="row">Vía subglótica y alvéolo · agentes químicos</th><td>La lesión del epitelio y del endotelio libera mediadores y produce edema en el bronquio distal y el alvéolo. [[K8 C2 s. 1190]] Los radicales de los neutrófilos amplifican la inflamación. [[K8 C2 s. 1190]] Las secreciones con proteínas y restos necróticos se acumulan al alterarse el transporte ciliar y forman tapones. [[K8 C2 s. 1190]]</td></tr>
<tr><th scope="row">Efecto sistémico</th><td>El monóxido de carbono (CO) y el cianuro pueden agravar juntos la hipoxia tisular. [[K8 C2 s. 1190–1191]] Miller considera el oxígeno hiperbárico en el paciente con afectación neurológica grave y COHb &gt;50%, sin quemadura extensa ni lesión pulmonar grave, que no mejora con oxígeno a alto flujo. [[K8 C2 s. 1190]] Para el diagnóstico y los antídotos, consulte la lección sobre <a href="#/dersler/yogun/04a">inhalación de humo</a>. [[K8 C2 s. 1190–1191]]</td></tr>
</tbody></table>
<p>La pérdida de surfactante o la obstrucción de las vías aéreas pequeñas pueden colapsar los alvéolos. [[K8 C2 s. 1190]] Se altera el aclaramiento bacteriano. [[K8 C2 s. 1190]] El broncoespasmo, la atelectasia y la neumonía alteran la relación ventilación/perfusión, el intercambio gaseoso y la distensibilidad. [[K8 C2 s. 1190]]</p>
<p>Incluso en un paciente escaldado que no ha inhalado humo, la inflamación sistémica, los líquidos y la infección pueden producir hallazgos broncoscópicos similares. [[K8 C2 s. 1190]]</p>
<h3>De la anamnesis a la reevaluación</h3>
<ul>
<li>Pregunte por la posible exposición en un espacio cerrado, su duración, la pérdida de conciencia en el lugar del suceso y la quemadura cutánea extensa. [[K8 C2 s. 1191]] Busque quemadura facial, vello nasal quemado, ronquera, esputo con hollín, y enrojecimiento e hinchazón de la orofaringe. [[K8 C2 s. 1191]]</li>
<li>La disnea, la taquipnea, las sibilancias y el descenso de la saturación sugieren afectación de la vía aérea inferior. [[K8 C2 s. 1191]] En la estrechamiento de la vía aérea superior, el estridor, el esfuerzo respiratorio marcado y la cianosis pueden indicar una fase crítica. [[K8 C2 s. 1191]]</li>
<li>Una carboxihemoglobina (COHb) elevada respalda una exposición importante. [[K8 C2 s. 1190]] Si se administró oxígeno durante el traslado, un valor bajo puede inducir a error. [[K8 C2 s. 1190]] La PaO₂ y la pulsioximetría no reflejan el efecto del CO; hace falta cooximetría. [[K8 C2 s. 1190]]</li>
<li>Una acidosis con hiato aniónico a pesar de un aporte de oxígeno adecuado sugiere intoxicación por cianuro. [[K8 C2 s. 1191]] La acidosis láctica no es específica del cianuro. [[K8 C2 s. 1191]] Como la semivida del cianuro en sangre es de aproximadamente 1 h, una muestra tardía dificulta el diagnóstico. [[K8 C2 s. 1191]]</li>
<li>Aunque la primera radiografía de tórax es poco sensible, sirve de comparación para las posteriores. [[K8 C2 s. 1191]] La TC, las pruebas de función respiratoria y la gammagrafía con xenón pueden ayudar. [[K8 C2 s. 1191]] La broncoscopia virtual se usa poco. [[K8 C2 s. 1191]]</li>
<li>Si no se espera lesión subglótica, no hace falta FBC. [[K8 C2 s. 1191]] Predecir el pronóstico por el aspecto de la mucosa es discutible. [[K8 C2 s. 1191]] Si es preciso, repita la exploración a intervalos o si el paciente empeora. [[K8 C2 s. 1191]] Tras iniciar la reanimación, Miller considera el cociente PaO₂/FiO₂ el criterio más fiable para valorar el efecto. [[K8 C2 s. 1191]]</li>
<li>Examine la laringe antes de introducir el tubo y registre los hallazgos patológicos. [[K8 C2 s. 1191]] Una consulta temprana de laringología puede cambiar la decisión sobre la traqueostomía y reducir la morbilidad a largo plazo. [[K8 C2 s. 1191]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-destek">
<h2>¿Cómo se protege la vía aérea mientras avanza el edema?</h2>
<p class="intro">El edema supraglótico puede alcanzar su máximo unas horas después de iniciar los líquidos y durar días. [[K8 C2 s. 1191]]</p>
<div class="viz"><div class="viz-head"><h3>Elevación de la cabecera y oxígeno con mascarilla</h3></div><div data-viz="rs06a_destek"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El riesgo de obstrucción es alto en los niños por el pequeño calibre de la vía aérea y en los pacientes con quemaduras circunferenciales del cuello. [[K8 C2 s. 1192]] Aspire las secreciones y asegure una limpieza bronquial frecuente. [[K8 C2 s. 1192]] Si a la quemadura cutánea se añade una lesión por inhalación, pueden aumentar las necesidades de líquidos. [[K8 C2 s. 1192]] Con una diuresis adecuada (generalmente 0,5–1 mL/kg/h), la lesión por inhalación por sí sola no justifica líquidos adicionales. [[K8 C2 s. 1192]]</p>
<ul>
<li><b>Observación estrecha.</b> Siente al paciente con el tronco erguido, haga que un anestesista con experiencia lo valore con frecuencia y evite el exceso de líquidos. [[K8 C2 s. 1191]]</li>
<li><b>Si la permeabilidad de la vía está amenazada</b>, hace falta intubación o traqueostomía. [[K8 C2 s. 1191]] A medida que avanza la hinchazón, la intubación se vuelve más difícil. [[K8 C2 s. 1191]] La obstrucción prevista, la alteración de la oxigenación o de la ventilación y el deterioro neurológico por hipoxia o por CO son motivos de intubación precoz. [[K8 C2 s. 1191]]</li>
<li><b>Si el traslado va a ser largo</b>, parece más seguro intubar de antemano por el riesgo de dificultad respiratoria durante el trayecto. [[K8 C2 s. 1193]] Aun así, la intubación preventiva solo se hace con una indicación clara. [[K8 C2 s. 1191]] La lesión sintomática, el estridor, el edema observado en la laringoscopia, el traumatismo de la vía aérea superior, la alteración de la conciencia o la dificultad respiratoria respaldan la protección precoz de la vía aérea. [[K8 C2 s. 1193]]</li>
<li><b>Lesión leve, muy poco edema.</b> En un paciente seleccionado con buena distensibilidad, que tosa y proteja la vía aérea, la ventilación no invasiva (VNI) puede evitar la intubación o dar soporte tras la extubación. [[K8 C2 s. 1192]]</li>
<li><b>Quemadura facial o riesgo de obstrucción.</b> No debe usarse la VNI si requiere una mascarilla ajustada. [[K8 C2 s. 1192]] Puede enmascarar una obstrucción progresiva. [[K8 C2 s. 1192]] Los opioides y los sedantes deprimen la respiración y dificultan su aplicación. [[K8 C2 s. 1192]]</li>
</ul>
<p>La VNI puede facilitar el habla, la tos y la expectoración y reducir la necesidad de sedación. [[K8 C2 s. 1192]] Permite evitar el traumatismo por el tubo, las úlceras y la neumonía asociada al ventilador. [[K8 C2 s. 1192]]</p>
<p>El oxígeno nasal de alto flujo lava el espacio muerto de la nasofaringe con un flujo húmedo que supera la ventilación minuto y reduce el trabajo respiratorio y de acondicionamiento del gas. [[K8 C2 s. 1192]] Aporta algo de presión positiva, pero los datos en la lesión por inhalación son limitados. [[K8 C2 s. 1192]]</p>
<h3>Proteger el parénquima</h3>
<p>Siga la recuperación con gasometría e imagen. [[K8 C2 s. 1192]] Puede hacer falta intubar cuando aumenta el trabajo respiratorio o se altera el intercambio gaseoso. [[K8 C2 s. 1192]] Como la inflamación sistémica, el edema y la sepsis también contribuyen al fallo, es difícil separar el efecto independiente de la inhalación. [[K8 C2 s. 1192]]</p>
<table class="tbl">
<thead><tr><th>Opción</th><th>Valoración de Miller</th></tr></thead><tbody>
<tr><th scope="row">Inicio de la ventilación invasiva</th><td>Se recomiendan un volumen corriente de 5–8 mL/kg de peso corporal predicho, una presión meseta &lt;28 cmH₂O y una presión positiva al final de la espiración que mantenga abiertos los alvéolos y asegure la oxigenación. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Límite de presión</th><td>Salvo que haya lesión neurológica con sospecha de hipertensión intracraneal, puede considerarse una hipercapnia permisiva que mantenga la PaCO₂ &lt;60 mmHg. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">SDRA grave</th><td>El decúbito prono puede mejorar la oxigenación. [[K8 C2 s. 1192]] Las pruebas a favor del volumen corriente bajo proceden de estudios en SDRA. [[K8 C2 s. 1192]] Hay datos contradictorios sobre su aplicación a los niños. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Rescate</th><td>La ventilación percusiva o oscilatoria de alta frecuencia puede facilitar la eliminación de secreciones, pero no se ha demostrado beneficio en los resultados. [[K8 C2 s. 1192]] En la hipoxemia refractaria, las pruebas sobre el uso de ECMO en pacientes con lesión por inhalación son insuficientes. [[K8 C2 s. 1192]]</td></tr>
</tbody></table>
<p>No hay consenso sobre el mejor método. [[K8 C2 s. 1192]] La presión alta causa barotrauma, la distensión excesiva volutrauma, la apertura y el cierre repetidos atelectrauma, y la respuesta de citocinas biotrauma. [[K8 C2 s. 1192]] Prevenga la neumonía asociada al ventilador. [[K8 C2 s. 1192]] En el broncoespasmo puede ser útil un broncodilatador y, en las secreciones y los restos epiteliales acumulados, la broncoscopia. [[K8 C2 s. 1192]]</p>
<p>Entre las opciones no rutinarias, la adrenalina racémica en aerosol puede tener efecto broncodilatador, vasoconstrictor y mucolítico. [[K8 C2 s. 1192]] La N-acetilcisteína y la heparina nebulizadas pueden eliminar radicales y disolver el moco. [[K8 C2 s. 1192]] El óxido nítrico inhalado puede mejorar la oxigenación y la hemodinámica pulmonar mediante una vasodilatación selectiva en las zonas a las que llega. [[K8 C2 s. 1192]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-eskar">
<h2>¿Qué hallazgo es urgente en la quemadura circunferencial?</h2>
<p class="intro">Una quemadura circunferencial en el cuello y el tronco puede comprometer la respiración, y en una extremidad, la perfusión. [[K8 C2 s. 1193]]</p>
<div class="viz"><div class="viz-head"><h3>Perfusión bajo la escara · corte esquemático</h3></div><div data-viz="rs06a_eskar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte esquemático y el trazado del flujo muestran el cambio de la perfusión. La abertura del anillo no indica el lugar de la incisión. [[K8 C2 s. 1193]]</p></div>
<p>Más del 5% de los pacientes que acuden a un centro de quemados tienen un traumatismo asociado. [[K8 C2 s. 1193]] Desde el lugar del suceso, aplique la <a href="#/dersler/resus/01a">valoración del politraumatizado</a> y corrija las lesiones que amenazan la vida a medida que las detecte. [[K8 C2 s. 1193]]</p>
<ul>
<li><b>Respiración.</b> Asegure primero la vía aérea y reconozca rápidamente el coma. [[K8 C2 s. 1193]] Valore el pulmón, la pared torácica y el diafragma con los ruidos respiratorios, la frecuencia y la profundidad. [[K8 C2 s. 1193]] En la restricción circunferencial puede hacer falta una escarotomía a pie de cama. [[K8 C2 s. 1193]]</li>
<li><b>Circulación.</b> Vigile de forma continua el pulso, la presión y la oximetría. [[K8 C2 s. 1193]] Observe el color de la piel no quemada y la perfusión de todos los miembros. [[K8 C2 s. 1193]] Si la perfusión está alterada en una quemadura circunferencial, realice una escarotomía. [[K8 C2 s. 1193]] En el adulto puede esperarse una frecuencia de 100–120 lpm; un pulso más rápido sugiere hipovolemia, traumatismo asociado o analgesia insuficiente. [[K8 C2 s. 1193]]</li>
<li><b>Acceso.</b> Elija un catéter periférico grueso para un flujo alto. [[K8 C2 s. 1193]] La ecografía puede ayudar. [[K8 C2 s. 1193]] Cuando sea necesario, puede usarse un acceso a través del tejido quemado, una vía central o una vía intraósea. [[K8 C2 s. 1193]] Planifique los líquidos según el peso y la superficie. [[K8 C2 s. 1193]]</li>
<li><b>Conciencia y entorno.</b> Registre la respuesta ocular, verbal y motora con la escala de coma de Glasgow (GCS). [[K8 C2 s. 1193]] Investigue el traumatismo, las sustancias, la hipoxia, la inhalación y las enfermedades previas. [[K8 C2 s. 1193]] Desvista por completo al paciente para retirar el agente químico y la fuente de calor, y limite la pérdida de calor con un ambiente cálido y paños limpios. [[K8 C2 s. 1193]]</li>
<li><b>Valoración secundaria.</b> Si sospecha lesiones asociadas, considere la TC de cuerpo entero, la ecografía dirigida al traumatismo y la ecocardiografía. [[K8 C2 s. 1193]] Complete los análisis y las pruebas de imagen necesarias y coloque las sondas vesical y nasogástrica. [[K8 C2 s. 1193]] Interrogue sobre el mecanismo, el maltrato, la talla, el peso, el CO, la quemadura facial, las alergias, los fármacos y los antecedentes. [[K8 C2 s. 1193]]</li>
</ul>
<h3>Derivación tras la estabilización</h3>
<p>La atención temprana por especialistas se asocia a mejores resultados. [[K8 C2 s. 1194]] Al valorar la derivación, distinga la explicación de Miller de los límites de superficie del Cuadro 87.1. [[K8 C2 s. 1193–1194]]</p>
<table class="tbl">
<thead><tr><th>Fuente</th><th>Criterio de superficie</th></tr></thead><tbody>
<tr><th scope="row">Texto principal</th><td>Se indica quemadura de espesor parcial &gt;10% de la SCTQ o quemadura de espesor total de cualquier extensión. [[K8 C2 s. 1193–1194]]</td></tr>
<tr><th scope="row">Cuadro 87.1</th><td>En quemaduras de segundo y tercer grado, se indica &gt;10% para menores de 10 años o mayores de 50, y &gt;20% para las demás edades. [[K8 C2 s. 1193]] Para el tercer grado se indica además &gt;5% a cualquier edad. [[K8 C2 s. 1193]]</td></tr>
</tbody></table>
<p>Los criterios de localización, agente, enfermedad asociada, traumatismo, edad pediátrica y necesidades sociales coinciden con los de la lista de la lección <a href="#/dersler/resus/03">prehospitalaria</a>. [[K8 C2 s. 1193]]</p>
<p>Trabajan en equipo la cirugía de quemados, la anestesia, los cuidados intensivos, la enfermería, la fisioterapia y la terapia ocupacional, la farmacia y la nutrición. [[K8 C2 s. 1194]] El apoyo psicológico, el ejercicio, la educación y la orientación profesional facilitan la vuelta a la escuela o al trabajo. [[K8 C2 s. 1194]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-alan">
<h2>¿Qué grados de quemadura se incluyen en el cálculo de la superficie quemada?</h2>
<p class="intro">En la valoración inicial, registre la localización y la profundidad de la herida y, en la suma de la Figura 87.2, incluya solo el segundo y el tercer grado. [[K8 C2 s. 1195]]</p>
<div class="viz"><div class="viz-head"><h3>Lund–Browder · caras anterior y posterior en el adulto</h3></div><div data-viz="rs06a_alan"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En el ingreso, el médico que valora indica la fecha de la quemadura y del registro, y firma el esquema. [[K8 C2 s. 1195]] Marque con líneas cruzadas las zonas de segundo grado y coloree por completo las de tercer grado. [[K8 C2 s. 1195]] El esquema es una estimación y no tiene la precisión de una fotografía. [[K8 C2 s. 1195]]</p>
<p>La superficie, la profundidad y la inhalación determinan en conjunto el pronóstico, el plan de líquidos, la derivación y la necesidad de cirugía. [[K8 C2 s. 1194]] Estime en la primera valoración y precise en la segunda. [[K8 C2 s. 1194]] La coagulación y la isquemia pueden profundizar la herida durante los primeros 2–3 días. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Profundidad</th><th>Característica distintiva</th></tr></thead><tbody>
<tr><th scope="row">I · epidermis</th><td>Seca, roja y muy dolorosa al tacto. [[K8 C2 s. 1194]] Cura en 3–5 días. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">II superficial · dermis papilar</th><td>Superficie roja, exudativa y con ampollas, que palidece a la presión. [[K8 C2 s. 1194]] Suele curar en menos de 2 semanas. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">II profundo · dermis reticular</th><td>Seca, amarilla o blanca. [[K8 C2 s. 1194]] Puede ser muy dolorosa y, a veces, se pierde la sensibilidad. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">III · toda la dermis</th><td>Seca, de consistencia coriácea, negra o blanca, y no palidece a la presión. [[K8 C2 s. 1194]] La destrucción nerviosa puede enmascarar el dolor al principio. [[K8 C2 s. 1194]] Después, la inflamación subcutánea puede doler más que una herida superficial. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">IV · más allá de la dermis</th><td>Llega hasta el músculo, la fascia o el hueso. [[K8 C2 s. 1194]]</td></tr>
</tbody></table>
<p>Las quemaduras de segundo grado profundo, tercer y cuarto grado requieren desbridamiento quirúrgico e injerto, mientras que las heridas superficiales no suelen necesitarlos. [[K8 C2 s. 1194]]</p>
<p>La pérdida de la barrera de la piel y de la vía aérea, junto con la alteración de la función y la permeabilidad intestinales, aumenta la predisposición a la infección. [[K8 C2 s. 1187]] La escisión precoz de la escara favorece la circulación local y limita la proliferación bacteriana. [[K8 C2 s. 1187]] Use los dispositivos invasivos de forma selectiva y mantenga los apósitos antimicrobianos y el control de la infección. [[K8 C2 s. 1187]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-yas">
<h2>¿Cómo cambia la proporción de una misma región al crecer el niño?</h2>
<p class="intro">Aplicada correctamente, la escala de Lund–Browder tiene en cuenta las proporciones que cambian con la edad, sobre todo en el niño, y se considera el método más preciso. [[K8 C2 s. 1194]]</p>
<div class="viz"><div class="viz-head"><h3>Lund–Browder · cabeza, un muslo y una pierna</h3></div><div data-viz="rs06a_yas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las líneas muestran la proporción de una sola región y el anillo, la proporción de las regiones seleccionadas dentro de la superficie corporal total. [[K8 C2 s. 1195]]</p></div>
<p>La <a href="#/dersler/resus/01c">regla de los nueves</a> es más fiable en el adulto. [[K8 C2 s. 1194]] En heridas menores del 10% de la SCTQ, la palma del paciente sin los dedos puede contarse como un 0,5% aproximadamente. [[K8 C2 s. 1194]] En las áreas grandes aumenta el error. [[K8 C2 s. 1194]] Los métodos informatizados tienen alta concordancia y repetibilidad. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Edad</th><th>Cabeza / un muslo / una pierna · SCTQ</th></tr></thead><tbody>
<tr><th scope="row">Primer año</th><td>19% / 5,5% / 5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">1–4 años</th><td>17% / 6,5% / 5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">5–9 años</th><td>13% / 8% / 5,5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">10–14 años</th><td>11% / 8,5% / 6% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">15 años</th><td>9% / 9% / 6,5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">Adulto</th><td>7% / 9,5% / 7% [[K8 C2 s. 1195]]</td></tr>
</tbody></table>
<p><b>Proporciones fijas.</b> El cuello representa el 2%, la cara anterior y la posterior del tronco representan el 13% cada una, y la región genital el 1%. [[K8 C2 s. 1195]] Cada nalga representa el 2,5%, el brazo el 4%, el antebrazo el 3%, la mano el 2,5% y el pie el 3,5%. [[K8 C2 s. 1195]]</p>
<p>Por ejemplo, la cabeza y un muslo entero suman el 24,5% en el primer año y el 16,5% en el adulto. [[K8 C2 s. 1195]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-idame">
<h2>¿Cómo se suma el mantenimiento del niño a la reposición por quemadura?</h2>
<p class="intro">Como el glucógeno hepático del niño puede agotarse tras 12–14 h de ayuno, se añade a la reanimación un mantenimiento con glucosa. [[K8 C2 s. 1194–1195]]</p>
<div class="viz"><div class="viz-head"><h3>Cuadro 87.2 · mantenimiento diario según el peso</h3></div><div data-viz="rs06a_idame"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los colores de la bolsa esquemática muestran la aportación de cada tramo de peso al mantenimiento diario. La reposición por quemadura se calcula aparte. [[K8 C2 s. 1195–1196]]</p></div>
<p>Se calculan 100 mL/kg para los primeros 10 kg, 50 mL/kg por cada kilogramo adicional entre 11 y 20 kg, y 20 mL/kg por cada kilogramo por encima de 20 kg. [[K8 C2 s. 1196]] Para 28 kg resultan 1000 + 500 + 160 = 1660 mL/24 h. [[K8 C2 s. 1196]]</p>
<p>Ajuste la infusión de glucosa a la resistencia a la insulina y la hiperglucemia que puedan aparecer. [[K8 C2 s. 1195]]</p>
<p>Miller señala que, en quemaduras que afectan a menos del 15% de la SCTQ, con una vigilancia cuidadosa de la hidratación puede bastar un aporte de líquidos por vía oral o intravenosa equivalente a 1,5 veces el volumen de mantenimiento. [[K8 C2 s. 1194]]</p>
<h3>Al leer las fórmulas de Miller</h3>
<p>Los trabajos de Underhill en la década de 1920 fueron seguidos por la experiencia con el tratamiento intravenoso en incidentes con múltiples víctimas de quemaduras en Boston. [[K8 C2 s. 1194]] Evans desarrolló en 1953 el cálculo basado en el peso y la superficie. [[K8 C2 s. 1194]] La <a href="#/dersler/resus/01c">fórmula de Parkland</a>, publicada por Baxter en 1974, se extendió por ser barata, accesible y de fácil seguimiento. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Fórmula</th><th>Diferencia entre el texto y la Tabla 87.1</th></tr></thead><tbody>
<tr><th scope="row">Parkland</th><td>La explicación indica 4 mL/kg/% SCTQ de lactato de Ringer durante las primeras 24 h, mientras que en la tabla figuran 2–4 mL/kg/% SCTQ. [[K8 C2 s. 1194–1196]] La mitad corresponde a las primeras 8 h desde la lesión y el resto a las 16 h siguientes. [[K8 C2 s. 1194–1196]]</td></tr>
<tr><th scope="row">Brooke modificada</th><td>En la tabla figura lactato de Ringer a 2–4 mL/kg/% SCTQ. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">Brooke</th><td>La fila impresa recoge lactato de Ringer a 1,5 mL/kg/% SCTQ, coloide a 0,5 mL/kg y glucosa al 5% a 2000 mL/24 h. [[K8 C2 s. 1196]] El coloide puede ser albúmina o plasma fresco congelado. [[K8 C2 s. 1196]] Como no se indica el multiplicador porcentual para el coloide, no debe calcularse la dosis a partir de esta fila. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">Monafo</th><td>Lactato de Ringer con 250 mmol/L de sodio, ajustado a 30 mL/h de orina. [[K8 C2 s. 1196]] Los efectos hiperosmolares limitan su uso. [[K8 C2 s. 1196]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-hedef">
<h2>Si la diuresis es suficiente, ¿hay que normalizar todas las mediciones?</h2>
<p class="intro">Intentar normalizar rápidamente con líquidos el gasto cardiaco, el uso de oxígeno o la acidosis no ha demostrado superioridad y ha provocado sobrecarga. [[K8 C2 s. 1196]]</p>
<div class="viz"><div class="viz-head"><h3>Presión intraabdominal y función orgánica · criterios de Miller</h3></div><div data-viz="rs06a_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El cuadrante esquemático muestra los intervalos de este capítulo de Miller. La aguja no da un valor intermedio. [[K8 C2 s. 1196–1197]] Para la definición actual, consulte la Nota del Atlas más abajo.</p></div>
<p>La diuresis horaria con sonda de Foley se mide con facilidad, refleja el flujo sanguíneo y la filtración renales, y da información indirecta sobre el gasto y la perfusión de los órganos. [[K8 C2 s. 1195]] El objetivo es 0,5 mL/kg/h en el adulto y 1 mL/kg/h en el niño. [[K8 C2 s. 1195]]</p>
<p>Miller parece considerar la estrategia más adecuada la hipovolemia controlada que mantiene una diuresis de 30–50 mL/h en el adulto. [[K8 C2 s. 1196]] Incluso con la presión, la diuresis y el gasto en objetivo, puede persistir una hipoperfusión regional. [[K8 C2 s. 1196]] La alteración grave de la microcirculación se asocia a malos resultados. [[K8 C2 s. 1196]]</p>
<ul>
<li><b>Medición precoz.</b> El índice de volumen sanguíneo intratorácico, la presión de cuña de la arteria pulmonar, el volumen sistólico en la ecografía o el gasto pueden ser bajos. [[K8 C2 s. 1196]] Los indicadores de llenado central pueden normalizarse en 18 h, mientras que la normalización del gasto y de otros criterios puede tardar al menos 18–24 h. [[K8 C2 s. 1196]]</li>
<li><b>Error de medición.</b> PiCCO mide el gasto y el agua pulmonar extravascular por termodilución. [[K8 C2 s. 1196]] La fuga por inhalación y la alteración de la relación ventilación/perfusión pueden falsear ambos. [[K8 C2 s. 1196]]</li>
<li><b>Reposición insuficiente.</b> Algunos datos sugieren que la reanimación insuficiente puede estar aumentando. [[K8 C2 s. 1196]] En Europa se desconoce el efecto del aumento del uso precoz de coloides, vasopresores e inotrópicos. [[K8 C2 s. 1196]] La piel es rica en receptores α₁. [[K8 C2 s. 1196]] En la piel edematosa, que recibe gran parte del líquido, la isquemia puede hacer progresar una herida de segundo grado a tercer grado. [[K8 C2 s. 1196]]</li>
</ul>
<h3>Cuando se supera la fórmula</h3>
<p>El retraso puede causar hipoperfusión, shock y fallo multiorgánico, y el exceso de volumen puede provocar edema pulmonar y cerebral, y aumento de la presión en los compartimentos muscular, abdominal u orbitario. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Señal de alarma</th><th>Reevaluación</th></tr></thead><tbody>
<tr><th scope="row">Oliguria, hipotensión recurrente, necesidad de vasopresores, aumento del déficit de bases o volumen que supera la estimación del primer día</th><td>La reanimación puede estar fracasando. [[K8 C2 s. 1196]] Si se supera la estimación de Parkland, se ha propuesto añadir albúmina o plasma, en lugar de cristaloide o junto a él, para reducir el riesgo de síndrome compartimental. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">&gt;6 mL/kg/% SCTQ / 24 h</th><td>Sobre todo en heridas que superan la dermis, precise el volumen y la función cardiaca. [[K8 C2 s. 1196]] Pueden ayudar la ecocardiografía transtorácica o transesofágica, la variación del volumen sistólico, el volumen sanguíneo intratorácico, la presión de cuña y el índice cardiaco. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">&gt;250 mL/kg/24 h</th><td>El riesgo de síndrome compartimental abdominal aumenta de forma marcada. [[K8 C2 s. 1196]] Vigile con regularidad el abdomen mediante la presión vesical, y también los compartimentos orbitarios y de las extremidades. [[K8 C2 s. 1196]]</td></tr>
</tbody></table>
<p>La saturación venosa central de oxígeno, el déficit de bases, el lactato y la tonometría gástrica pueden aportar información adicional. [[K8 C2 s. 1196]] No todos ellos se han validado como objetivo rutinario en las quemaduras. [[K8 C2 s. 1196]] Intentar corregir muchas mediciones a la vez puede llevar a un exceso de líquidos. [[K8 C2 s. 1196]]</p>
<p>En este capítulo de Miller se indica vigilancia estrecha con una presión intraabdominal de 12–25 mmHg e intervención, generalmente, por encima de 25 mmHg. [[K8 C2 s. 1196–1197]] Una presión sostenida &gt;25 mmHg junto con un nuevo fallo orgánico se define como síndrome compartimental abdominal. [[K8 C2 s. 1196–1197]] En el aumento sintomático de la presión o en el síndrome, hace falta descompresión mediante paracentesis, laparoscopia o laparotomía. [[K8 C2 s. 1196–1197]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> Este capítulo da &gt;25 mmHg sostenidos para el síndrome compartimental abdominal. La definición de consenso actual es &gt;20 mmHg sostenidos con un nuevo fallo orgánico, y concuerda con el umbral de la <a href="#/dersler/resus/01c">Lección 01c</a>.</aside>
<p>Para reducir el riesgo de <a href="#/dersler/resus/01c">reanimación excesiva (exceso progresivo de aporte de líquidos)</a>, revise la estimación de la superficie, los objetivos por encima de lo fisiológico, la carga de opioides y si ha reducido el ritmo cuando la perfusión era suficiente. [[K8 C2 s. 1197]]</p>
<p>El exceso de volumen puede ampliar la lesión con edema local y aumentar el riesgo de infección hospitalaria, fallo multiorgánico y muerte. [[K8 C2 s. 1197]] El apoyo informatizado a la decisión puede reducir pronto el cristaloide cuando la diuresis es suficiente. [[K8 C2 s. 1197]] Aunque el suero salino hipertónico puede limitar el volumen, su asociación con hipernatremia y insuficiencia renal aguda exige una vigilancia estrecha. [[K8 C2 s. 1197]] Se ha probado la plasmaféresis, pero no se ha consolidado. [[K8 C2 s. 1197]]</p>
<p>En estudios aleatorizados en animales y humanos, la vitamina C a dosis altas, que actúa como captador de radicales, redujo la pérdida y tuvo también efecto sobre la imbibición. [[K8 C2 s. 1189]]</p>
<p>Aunque puedan disminuir el volumen y la duración, las preocupaciones por la diuresis osmótica, la insuficiencia renal y la seudohiperglucemia limitan su uso. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-elektrik">
<h2>¿Qué lesión profunda puede ocultar una pequeña marca de contacto?</h2>
<p class="intro">En la lesión eléctrica, la superficie cutánea puede subestimar el daño muscular profundo y visceral, por lo que el cálculo estándar de líquidos puede resultar insuficiente. [[K8 C2 s. 1197]]</p>
<div class="viz"><div class="viz-head"><h3>Del daño muscular a la obstrucción tubular · esquema</h3></div><div data-viz="rs06a_elektrik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El músculo, la circulación y el túbulo se muestran a escalas distintas. La densidad del pigmento y la velocidad del flujo son esquemáticas. [[K8 C2 s. 1197]]</p></div>
<p>El 4% de las consultas en los centros de quemados se relacionan con la electricidad. [[K8 C2 s. 1197]] El voltaje, la magnitud de la corriente, su carácter alterno o continuo, el trayecto, el tiempo de contacto, la resistencia del tejido y la sensibilidad individual determinan la gravedad. [[K8 C2 s. 1197]]</p>
<table class="tbl">
<thead><tr><th>Exposición</th><th>Herida visible y riesgo oculto</th></tr></thead><tbody>
<tr><th scope="row">&lt;1000 V</th><td>El bajo voltaje puede dañar el tejido en el punto de contacto. [[K8 C2 s. 1197]] Al transformarse la electricidad en calor, pueden aparecer heridas que van del eritema a la quemadura de espesor total. [[K8 C2 s. 1197]]</td></tr>
<tr><th scope="row">&gt;1000 V</th><td>Con alto voltaje, el daño puede extenderse sobre todo a los músculos que rodean los huesos largos. [[K8 C2 s. 1197]] Al principio es difícil determinar el límite de la mionecrosis. [[K8 C2 s. 1197]]</td></tr>
<tr><th scope="row">Rayo</th><td>Como el contacto con la fuente es muy breve, la quemadura cutánea suele ser superficial. [[K8 C2 s. 1197]]</td></tr>
</tbody></table>
<p>Con alto voltaje pueden darse a la vez pérdida de conciencia, arritmia, mioglobinuria y síndrome compartimental. [[K8 C2 s. 1186]]</p>
<h3>¿Qué problemas del primer día no pueden esperar?</h3>
<ul>
<li><b>Traumatismo.</b> La contracción tetánica puede fracturar huesos, incluida la columna. [[K8 C2 s. 1197]] Valore la columna, el tronco y el abdomen por si hay traumatismo cerrado. [[K8 C2 s. 1197]]</li>
<li><b>Extremidad.</b> Busque rabdomiólisis y síndrome compartimental, y valore la necesidad de fasciotomía. [[K8 C2 s. 1197]] La cirugía urgente en las primeras 24 h puede salvar la vida y el miembro. [[K8 C2 s. 1197]]</li>
<li><b>Corazón.</b> Puede desarrollarse necrosis miocárdica directa o un trastorno del ritmo. [[K8 C2 s. 1197]] Lo más frecuente es la taquicardia sinusal, que puede acompañarse de cambios inespecíficos del ST y de la onda T. [[K8 C2 s. 1197]] El bloqueo cardiaco también es frecuente. [[K8 C2 s. 1197]] Las consecuencias más graves son la fibrilación ventricular y la parada. [[K8 C2 s. 1197]]</li>
<li><b>Distinga el ECG de las enzimas.</b> Si el primer ECG es normal, es poco probable una arritmia que amenace la vida. [[K8 C2 s. 1197]] Unas enzimas normales no descartan la lesión del sistema de conducción. [[K8 C2 s. 1197]] La lesión miocárdica suele parecerse a una contusión con poco efecto hemodinámico. [[K8 C2 s. 1197]]</li>
<li><b>Riñón.</b> La mioglobina puede precipitar en el túbulo y causar una lesión aguda. [[K8 C2 s. 1197]] Hasta que desaparezca el pigmento, el objetivo de diuresis puede ser 1–2 mL/kg/h y después 1 mL/kg/h. [[K8 C2 s. 1197]] Miller menciona el bicarbonato sódico, el manitol y la furosemida para favorecer la eliminación de mioglobina. [[K8 C2 s. 1197]]</li>
</ul>
<p>Como la necrosis puede progresar, tras la primera escisión puede hacer falta un desbridamiento por etapas antes de la reconstrucción. [[K8 C2 s. 1197]] Para el cierre pueden necesitarse injerto, colgajo local o a distancia y, en un caso grave, amputación. [[K8 C2 s. 1197]] El dolor crónico y los síntomas psicológicos resistentes pueden requerir una rehabilitación prolongada. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-kimya">
<h2>¿Por qué se vigila la herida tras retirar el agente químico?</h2>
<p class="intro">El agente químico que queda en las capas profundas puede mantener la hidrólisis de proteínas en una herida que al principio parece superficial. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Penetración del agente químico desde la superficie hasta las capas profundas · esquema</h3></div><div data-viz="rs06a_kimya"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte de la piel y el zoom son esquemáticos. La retirada del agente de la superficie no descarta un residuo en profundidad. [[K8 C2 s. 1198]]</p></div>
<p>Las quemaduras químicas representan aproximadamente el 3% de las consultas, pero pueden causar una morbilidad grave. [[K8 C2 s. 1197–1198]] En los países de ingresos medios y altos predominan los accidentes laborales y, a veces, se trata de una agresión en la cara. [[K8 C2 s. 1197–1198]]</p>
<p>El calor coagula las proteínas de forma rápida e irreversible mediante enlaces cruzados. [[K8 C2 s. 1198]] En la lesión química, el factor determinante más importante es el tiempo de contacto. [[K8 C2 s. 1198]] La concentración, la penetración y el mecanismo de acción también importan. [[K8 C2 s. 1198]] Puede aparecer toxicidad sistémica. [[K8 C2 s. 1198]]</p>
<ul>
<li><b>Proteja al equipo.</b> Planifique la primera descontaminación fuera del hospital e inclúyala en el protocolo de catástrofes. [[K8 C2 s. 1198]] Retire la ropa evitando la contaminación y lave con abundante agua. [[K8 C2 s. 1198]] Neutralizar la mayoría de los agentes químicos está contraindicado porque puede liberar calor y aumentar el daño. [[K8 C2 s. 1198]]</li>
<li><b>Ácido fluorhídrico (HF).</b> Como excepción al abordaje general de dilución, Miller recoge la inyección de gluconato cálcico al 10% bajo la escara. [[K8 C2 s. 1198]]</li>
<li><b>Fósforo blanco.</b> Como segunda excepción, Miller recoge el lavado con sulfato de cobre al 1% o 2% en agua. [[K8 C2 s. 1198]] El texto presenta además la difoterina como quelante en estudio. [[K8 C2 s. 1198]]</li>
<li><b>Seguimiento.</b> Vigile los líquidos y la perfusión de los órganos con la diuresis. [[K8 C2 s. 1198]] En la toxicidad sistémica puede cambiar el pH. [[K8 C2 s. 1198]] Repita la gasometría y los electrolitos hasta controlar el trastorno metabólico. [[K8 C2 s. 1198]]</li>
<li><b>Herida y pulmón.</b> Tras el lavado y el desbridamiento pueden seguir un antimicrobiano tópico y un apósito. [[K8 C2 s. 1198]] Es difícil estimar la profundidad y pueden ser necesarios la escisión y el injerto precoces. [[K8 C2 s. 1198]] Si hay exposición a aerosoles, trate la lesión por inhalación como una lesión por humo. [[K8 C2 s. 1198]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro recoge el lavado con sulfato de cobre en las quemaduras por fósforo blanco. Como el cobre absorbido puede causar hemólisis y lesión renal, hoy no se recomienda: se lava con abundante agua, se mantiene la herida húmeda y se retiran las partículas.</aside>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-donma">
<h2>¿Ha vuelto el flujo tras el recalentamiento?</h2>
<p class="intro">Antes de recalentar un miembro congelado, valore las enfermedades asociadas inestables, el traumatismo y la hipotermia. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Microcirculación y vasoespasmo · esquema</h3></div><div data-viz="rs06a_donma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los cortes esquemáticos muestran la misma arteriola en sección transversal y longitudinal. El movimiento de las células indica el sentido del flujo. [[K8 C2 s. 1198]]</p></div>
<p>La lesión se produce cuando el tejido permanece mucho tiempo por debajo de su punto de congelación (típicamente −0,55 °C). [[K8 C2 s. 1198]] Se afectan con frecuencia las zonas distales de las extremidades y las partes expuestas de la cara. [[K8 C2 s. 1198]] La temperatura, el tiempo, la humedad, la inmersión en agua, la enfermedad vascular, la neuropatía, el tabaco, los problemas psiquiátricos y el consumo de sustancias influyen en la gravedad. [[K8 C2 s. 1198]]</p>
<ul>
<li><b>Primero, la temperatura central.</b> Corrija la hipotermia moderada o grave y lleve la temperatura central por encima de 35 °C. [[K8 C2 s. 1198]] Como recalentar el miembro puede ser muy doloroso, proporcione analgesia. [[K8 C2 s. 1198]]</li>
<li><b>Después el miembro.</b> Idealmente, recaliente en un baño de remolino a 37–39 °C hasta que el tejido tome un color rojo o morado y se vuelva flexible. [[K8 C2 s. 1198]] Este intervalo puede enlentecer algo el proceso, pero reduce el dolor. [[K8 C2 s. 1198]] La pérdida de sensibilidad a pesar de una normotermia prolongada es un signo de mal pronóstico. [[K8 C2 s. 1198]]</li>
<li><b>Si no vuelve el flujo</b>, pueden hacer falta angiografía precoz, trombólisis y anticoagulación. [[K8 C2 s. 1198]] Junto con la trombólisis, la nitroglicerina o la papaverina intravenosas pueden aliviar el vasoespasmo. [[K8 C2 s. 1198]] La angiografía por RM puede mostrar los vasos ocluidos, el entorno y el límite de la isquemia. [[K8 C2 s. 1198]]</li>
</ul>
<p>Una ampolla de aspecto superficial puede progresar en días o semanas a pérdida de espesor total por la lesión microvascular. [[K8 C2 s. 1198]] Los dedos pueden momificarse. [[K8 C2 s. 1198]] La evolución va desde la curación completa hasta la amputación mayor de una extremidad. [[K8 C2 s. 1198]]</p>
<p>Por lo general, antes de la escisión se espera a que el límite se defina. [[K8 C2 s. 1198]] Pueden hacer falta injerto y colgajo local o a distancia. [[K8 C2 s. 1198]] Miller no considera necesaria la profilaxis antibiótica sistemática en la congelación. [[K8 C2 s. 1198]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-ten">
<h2>¿Cómo se leen los límites del desprendimiento epidérmico?</h2>
<p class="intro">El síndrome de Stevens–Johnson (SSJ) y la necrólisis epidérmica tóxica (NET) pertenecen al mismo espectro y se distinguen por la extensión del desprendimiento epidérmico y de las erosiones de las mucosas. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Superficie desprendida · clasificación esquemática</h3></div><div data-viz="rs06a_ten"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En la regla esquemática, ambos umbrales pertenecen al grupo de solapamiento. La clasificación se basa en la proporción de superficie desprendida. [[K8 C2 s. 1198]]</p></div>
<p>Los fármacos o los síndromes virales pueden desencadenar la respuesta inmunitaria. [[K8 C2 s. 1198]] Hay que preguntar en particular por los anticonvulsivantes, los antibióticos y el alopurinol. [[K8 C2 s. 1198]]</p>
<table class="tbl">
<thead><tr><th>SCTQ desprendida</th><th>Clase y mortalidad que indica Miller</th></tr></thead><tbody>
<tr><th scope="row">&lt;10%</th><td>SSJ · &lt;5% [[K8 C2 s. 1198]]</td></tr>
<tr><th scope="row">10–30%</th><td>Solapamiento SSJ/NET [[K8 C2 s. 1198]]</td></tr>
<tr><th scope="row">&gt;30%</th><td>NET · aproximadamente 15% [[K8 C2 s. 1198]]</td></tr>
</tbody></table>
<p>La edad y la superficie influyen en el pronóstico. [[K8 C2 s. 1198]] Las principales causas de muerte son la infección y el fallo multiorgánico. [[K8 C2 s. 1198]]</p>
<p>Por su experiencia en la pérdida de piel, los centros de quemados también pueden encargarse de la atención de estos pacientes. [[K8 C2 s. 1198–1199]]</p>
<ul>
<li>Suspenda los posibles fármacos responsables. [[K8 C2 s. 1199]] Cuando sea necesario, proteja la vía aérea y administre líquidos y proporcione soporte nutricional. [[K8 C2 s. 1199]] Mantenga el cuidado ocular y la vigilancia de la sepsis. [[K8 C2 s. 1199]]</li>
<li>Se usa un antimicrobiano tópico para prevenir la sequedad y la sobreinfección. [[K8 C2 s. 1199]] En pacientes seleccionados puede considerarse una membrana para la herida. [[K8 C2 s. 1199]]</li>
<li>En la NET se han probado los corticoides, la ciclosporina, la ciclofosfamida, la plasmaféresis, la pentoxifilina, la N-acetilcisteína, la ulinastatina y el infliximab. [[K8 C2 s. 1199]] En la leucopenia también se ha probado el factor estimulante de colonias de granulocitos. [[K8 C2 s. 1199]] La eficacia de estos tratamientos complementarios es incierta. [[K8 C2 s. 1199]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs06a-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="rs06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs06a-p2"><h2>Part II · SOE 4 · Reanimación y urgencias</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>El paciente, rescatado de un incendio en un espacio cerrado, con quemadura facial y ronquera, tendrá un traslado largo. [[K8 C2 s. 1191–1193]] ¿Qué hallazgos exigen asegurar la vía aérea antes del traslado? Al administrar líquidos, ¿qué reevalúa?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Priorice la vía aérea con el enfoque de soporte avanzado del traumatizado y busque lesiones asociadas y alteración de la conciencia. [[K8 C2 s. 1193]]</li>
<li>Administre oxígeno, valore el edema de forma seriada y registre los hallazgos laríngeos. [[K8 C2 s. 1191–1192]] Justifique la intubación precoz ante una obstrucción prevista o un intercambio gaseoso alterado. [[K8 C2 s. 1191]]</li>
<li>Interprete la COHb junto con el oxígeno administrado durante el traslado. [[K8 C2 s. 1190]] Valore la luz mediante la FBC y el intercambio gaseoso mediante el cociente PaO₂/FiO₂. [[K8 C2 s. 1191]]</li>
<li>Renueve la estimación de la superficie y la profundidad, y vigile la diuresis horaria. [[K8 C2 s. 1194–1195]] </li>
<li>Ante una necesidad de volumen inesperada, compruebe la función cardiaca y las presiones de los compartimentos. [[K8 C2 s. 1196]]</li></ol>
<div class="note plain"><b>Dibuje/Explique.</b> Dibuje a la misma escala las proporciones de la cabeza y de un muslo en el primer año y en el adulto. [[K8 C2 s. 1195]] Explique la evolución de la presión intersticial negativa en las primeras horas. [[K8 C2 s. 1188]]</div>
<p><b>Posibles preguntas adicionales.</b> ¿Por qué está desaconsejada la VNI en la quemadura facial? [[K8 C2 s. 1192]] ¿Cómo cambia la mioglobinuria el objetivo de diuresis? [[K8 C2 s. 1197]] ¿En qué se distingue el HF de los demás agentes químicos? [[K8 C2 s. 1198]]</p></section>
<section class="wrap blk ders-sec" id="rs06a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la pérdida precoz actúan a la vez la succión que ejerce el tejido y la permeabilidad. [[K8 C2 s. 1188]]</li>
<li>Puede haber lesión alveolar y edema posterior de la vía aérea a pesar de un aspecto bronquial normal. [[K8 C2 s. 1191]]</li>
<li>Con la edad disminuye la proporción de la cabeza y aumenta la del muslo y la pierna. [[K8 C2 s. 1195]]</li>
<li>Pregunte por el daño muscular profundo en las lesiones eléctricas, el contacto persistente en las quemaduras químicas, la reperfusión en la congelación y los antecedentes de fármacos en el SSJ/NET. [[K8 C2 s. 1197–1199]]</li></ul>
<p>Para el edema y las contracturas tardías, la tolerancia a los sedantes, la respuesta cambiante a los relajantes musculares, el sangrado de la escisión, la pérdida de calor, el traspaso a cuidados intensivos y el dolor, pase a la lección de <a href="#/dersler/resus/06b">cirugía de quemados</a>. [[K8 C2 s. 1186–1187]]</p>
<div data-viz="tamam" data-modul="resus" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/resus/05c">← Reanimación pediátrica (SVB/SVA), cuerpo extraño, ahogamiento y diferencias entre las guías del ERC de SVA y soporte vital pediátrico</a><a href="#/dersler/resus/06b">Siguiente: Vía aérea difícil en la cirugía de quemados, cambios farmacocinéticos y farmacodinámicos, resistencia a los BNM (succinilcolina/rocuronio) y dolor/prurito de la quemadura →</a></nav></section>`,
};
