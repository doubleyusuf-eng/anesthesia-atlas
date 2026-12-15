VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['aday', '¿A quién y cuándo?'],
    ['dolasim', 'Circulación hiperdinámica'],
    ['hps', 'SHP y HTPP'],
    ['bobrek', 'Riñón: SHR'],
    ['portal', 'Presión portal, ascitis, EH'],
    ['hemostaz', 'Hemostasia equilibrada'],
    ['hazirlik', 'Preparación y monitorización'],
    ['ilac', 'Fármacos anestésicos'],
    ['teknik', 'Piggyback y DVV'],
    ['metabolik', 'Na, K, Ca, glucosa'],
    ['reper', 'Reperfusión'],
    ['kanama', 'Hemorragia y TEG'],
    ['sonra', 'Posoperatorio'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/39b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 39 · Lección 39b · Suplemento de Miller',
    baslik: 'Trasplante hepático: SHP frente a HTPP, piggyback frente a DVV y hemostasia guiada por TEG/ROTEM',
    lede: `La misma hipertensión portal dilata los vasos pulmonares en un paciente y los contrae en otro; en el primer caso, la hipoxemia suele corregirse con el trasplante y, en el segundo, la vasoconstricción puede impedirlo. ${K8('415–416')} En el quirófano, en cambio, hay tres preguntas: ¿cómo se conservará el retorno venoso?, ¿cómo prepararse para la reperfusión?, ¿con qué se corregirá la hemorragia? ${K8('420–423')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39b-aday">
  <h2>¿A quién se trasplanta y qué aporta?</h2>
  <p class="intro">Cuando aparecen encefalopatía, ascitis, hemorragia digestiva o uremia, el trasplante aumenta de forma notable la supervivencia respecto al tratamiento médico; el paciente con una complicación de la cirrosis debe derivarse para valoración de trasplante. ${K8(413)}</p>
  ${sekil('trend', '¿Cómo cambiaron las indicaciones de trasplante en EE. UU.? (2005–2016)', `Los puntos son estimaciones a partir de la Figura 60.8 de K8. ${K8(414)}`)}
  <p>Entre las indicaciones de trasplante se encuentran la cirrosis descompensada por el virus de la hepatitis C (VHC) o por alcohol, las neoplasias malignas primarias del hígado no resecables y la insuficiencia hepática aguda. ${K8(413)} El libro incluye entre las causas metabólicas la enfermedad hepática grasa no alcohólica (EHGNA). ${K8(413)} El tratamiento antiviral redujo los trasplantes por VHC; en el periodo que recoge el libro, la hepatopatía grasa asociada a la obesidad pasó a ocupar el primer lugar. ${K8(413)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Supervivencia esperada tras una complicación de la cirrosis; supervivencia a 1 año tras el trasplante: 90% ${K8('413–414')}</caption><thead><tr><th>Evento</th><th>Supervivencia</th></tr></thead><tbody>
    <tr><td>Hemorragia por varices</td><td>65–70% a 1 año</td></tr>
    <tr><td>Ascitis</td><td>48–60% a 1 año</td></tr>
    <tr><td>Síndrome hepatorrenal</td><td>50% a 3 meses</td></tr>
    <tr><td>Encefalopatía (grado 2/3)</td><td>40–50% a 1 año</td></tr>
  </tbody></table></div>
  <details class="card"><summary>El trasplante en cifras: lista de espera y donantes</summary>
    <ul>
      <li><b>Indicaciones en adultos en 2016.</b> «Otras», que incluyen la EHGNA, 31%; hepatopatía alcohólica 24%; VHC 18%; carcinoma hepatocelular 14%; enfermedad colestásica 9%; insuficiencia hepática aguda 3%. ${K8(413)}</li>
      <li><b>Carga de enfermedad.</b> En EE. UU., la hepatopatía crónica es la cuarta causa de muerte entre los 45 y los 64 años (4,2% de las muertes). ${K8(413)} En 2015 ocupa el puesto 12.º en todas las edades, con más de 29.000 muertes. ${K8(413)}</li>
      <li><b>Número de trasplantes.</b> En EE. UU., más de 7800 trasplantes de adultos en 2016: un aumento del 10% en un año, el doble que en 1998. ${K8(413)} En Europa, unos 7000 en 2013. El aumento procede de los donantes cadavéricos. ${K8(413)}</li>
      <li><b>Resultados.</b> En 2016, el fracaso del injerto a 1 año es del 10%. ${K8(413)} La supervivencia de los pacientes a cinco años fue del 86% en 2016 y del 74% en 2015, según los datos publicados. ${K8(413)} El número de personas que viven con un injerto funcionante pasó de 30.000 en 2001 a unas 80.000 en 2015. ${K8(414)}</li>
      <li><b>Espera.</b> En EE. UU., a finales de 2015 el tiempo medio fue de 11,3 meses; había más de 13.000 candidatos en lista; la mortalidad en lista es del 10–12%. En 2015, más del 20% de los receptores tienen 65 años o más. ${K8(414)}</li>
      <li><b>Reserva de donantes.</b> La proporción de trasplantes con órganos de donantes tras muerte cardiaca aumentó del 2% (2001) al 6% (2011) y en 2015 se mantuvo en el mismo nivel. ${K8(414)} Los injertos de donante vivo para receptores adultos pasaron de más de 400 (2001) a menos de 300 (2015); el motivo es, sobre todo, la preocupación por las complicaciones en el donante de lóbulo derecho. ${K8(414)} En 2010 murieron dos donantes vivos. ${K8(414)}</li>
      <li><b>Niños.</b> En EE. UU., entre 2002 y 2015, 500–600 trasplantes al año; la proporción de donante vivo bajó del 20–25% al 10–15%. ${K8(414)} Indicaciones: enfermedad colestásica 43%, enfermedad metabólica 15%, insuficiencia aguda 4%, hepatoblastoma 2%. En Europa, los niños son aproximadamente el 10% de los receptores. ${K8(414)}</li>
    </ul>
  </details>
  <p>Un equipo multidisciplinar evalúa al candidato antes de la intervención. ${K8(419)} Para la lista de candidatos y el cálculo del MELD: <a href="#/dersler/klinik/13c">Resección y trasplante hepáticos (13c)</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-dolasim">
  <h2>Presión baja, gasto alto: ¿por qué se dilatan los vasos?</h2>
  <p class="intro">En la hepatopatía terminal es típica la circulación hiperdinámica. ${K8(414)} El gasto cardiaco es alto, y la presión arterial y la resistencia vascular sistémica (RVS) son bajas. ${K8(414)} Incluso con una presión sistólica inferior a 100 mmHg, el paciente puede estar bien perfundido. ${K8('414–415')}</p>
  ${sekil('hiperdinamik', '¿Dónde se acumula la sangre?', `El flujo y los diámetros son esquemáticos. ${K8('414–415')}`)}
  <p>La fibrosis opone resistencia al flujo portal y se abren cortocircuitos (shunt) entre los vasos portales y los sistémicos. ${K8(414)} La hipertensión portal aumenta el óxido nítrico, sobre todo, y también el péptido natriurético, el péptido intestinal vasoactivo, la endotoxina y el glucagón. ${K8(415)} El volumen intravascular total es alto, pero se acumula en el lecho esplácnico; el volumen circulante eficaz disminuye. ${K8(415)} Como la respuesta al estímulo simpático es débil, la dosis de vasopresor aumenta. ${K8(415)}</p>
  <div class="cols">
    <div class="card"><h3>Miocardiopatía cirrótica</h3><ul>
      <li><b>Sistólica:</b> está latente en reposo; con el ejercicio o con el estrés farmacológico, aunque el gasto y el volumen telediastólico aumentan, la fracción de eyección no puede aumentar. ${K8(415)}</li>
      <li><b>Diastólica:</b> la relación E/A disminuye o se invierte y el tiempo de deceleración de la onda E se alarga. ${K8(415)} El corazón es sensible a los cambios de llenado y propenso a la insuficiencia. ${K8(415)}</li>
      <li><b>Eléctrica y autonómica:</b> resistencia al estímulo β-adrenérgico, respuesta cronotrópica insuficiente, QTc largo. ${K8(415)} Precaución con los fármacos que prolongan el QT. ${K8(415)}</li>
      <li>La gravedad de la disfunción parece guardar relación con la gravedad de la hepatopatía. ${K8(415)}</li>
    </ul></div>
    <div class="card"><h3>Enfermedad coronaria (EAC)</h3><ul>
      <li>Los factores de riesgo son los mismos que en la población general: hipertensión, dislipemia, edad, sexo, obesidad. ${K8(415)} El candidato con esteatohepatitis no alcohólica (EHNA) añade la carga de la obesidad, la diabetes y la inflamación crónica. ${K8(415)}</li>
      <li>Como la mayoría de los pacientes no puede hacer ejercicio, lo más habitual es la prueba de estrés farmacológica. ${K8(415)} La sensibilidad de las pruebas funcionales no invasivas es baja y el valor predictivo negativo es variable (75–89%). ${K8(415)}</li>
      <li>Si la probabilidad de EAC en el candidato a trasplante es alta, se considera la coronariografía. ${K8(415)} En intervenciones más sencillas puede no preferirse. ${K8(415)} Hay evidencia de que, en la EAC tratada, la supervivencia tras el trasplante es similar a la de quienes no tienen EAC en la angiografía. ${K8(415)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39b-hps">
  <h2>SHP y HTPP: vasos dilatados en el SHP y resistencia elevada en la HTPP</h2>
  <p class="intro">El 50–70% de los pacientes con hepatopatía crónica refiere disnea; hay que distinguir dos enfermedades vasculares debidas a la hipertensión portal, porque su efecto sobre la decisión de trasplantar es distinto. ${K8(415)}</p>
  <p>Primero piense en las causas frecuentes: enfermedad obstructiva de las vías respiratorias, retención de líquidos, derrame pleural y reducción del volumen pulmonar por ascitis masiva. El déficit de α<sub>1</sub>-antitripsina y la fibrosis quística afectan tanto al pulmón como al hígado. ${K8(415)}</p>
  ${sekil('hps', 'Síndrome hepatopulmonar: ¿por qué el oxígeno no llega al centro de la columna de sangre?', `Los diámetros capilares proceden de la fuente; el alvéolo y el flujo son esquemáticos. ${K8(415)}`)}
  <p>El capilar normal tiene un diámetro de 8–15 µm; en la dilatación vascular intrapulmonar (DVIP) es de 50–500 µm. ${K8(415)} En el vaso dilatado, la sangre que circula rápido no se oxigena por completo y se produce un cortocircuito funcional; por eso la hipoxemia suele corregirse con oxígeno. ${K8(415)} La DVIP predomina en las bases pulmonares: al ponerse de pie la hipoxemia empeora (<strong>ortodeoxia</strong>). ${K8(415)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>SHP y HTPP, frente a frente ${K8('415–416')}</caption><thead><tr><th></th><th>Síndrome hepatopulmonar (SHP)</th><th>Hipertensión portopulmonar (HTPP)</th></tr></thead><tbody>
    <tr><td><b>Frecuencia en el candidato a trasplante</b></td><td>Hasta el 20% ${K8(415)}</td><td>4–6%. En la hipertensión portal, 2%; en la población general, 0,13% ${K8(416)}</td></tr>
    <tr><td><b>Criterios históricos de K8</b></td><td>Hipertensión portal + PaO<sub>2</sub> &lt;70 mmHg con aire ambiente (o gradiente alveoloarterial &gt;15 mmHg) + DVIP ${K8(415)}</td><td>Hipertensión portal (con o sin hepatopatía) + umbral de presión arterial pulmonar media (PAPm) (25 mmHg en reposo o 30 mmHg con ejercicio) + (presión de oclusión &lt;15 mmHg o gradiente transpulmonar &gt;12 mmHg) + resistencia vascular pulmonar (RVP) &gt;240 dyn·s·cm<sup>−5</sup> (3 unidades Wood). ${K8('415–416')} No existe otro factor predisponente. ${K8('415–416')}</td></tr>
    <tr><td><b>Prueba diagnóstica</b></td><td>Ecocardiografía con contraste: las burbujas llegan a la aurícula izquierda después de tres ciclos cardiacos. ${K8(415)} Alternativa: captación extrapulmonar de macroagregados de albúmina marcados con <sup>99m</sup>Tc &gt;5% ${K8(415)}</td><td>Cribado con ecocardiografía transtorácica (velocidad del chorro de regurgitación tricuspídea): en la HTPP moderada–grave, sensibilidad 97% y especificidad 77%. Confirmación con cateterismo cardiaco derecho ${K8(416)}</td></tr>
    <tr><td><b>Síntomas y evolución</b></td><td>Por lo general, hipoxemia progresiva ${K8(415)}</td><td>Inespecíficos: disnea, astenia, intolerancia al ejercicio. ${K8(416)} No guarda relación con la gravedad de la hepatopatía ${K8(416)}</td></tr>
    <tr><td><b>Efecto del trasplante</b></td><td>En más del 85% la hipoxemia se corrige, y la corrección puede tardar 1 año ${K8(415)}</td><td>Impredecible: puede mejorar, seguir requiriendo fármacos o empeorar ${K8(416)}</td></tr>
  </tbody></table></div>
  <p>En el SHP, el trasplante aumenta mucho la supervivencia respecto a no realizarlo. ${K8(415)} Antes se consideraba que una PaO<sub>2</sub> ≤50 mmHg era un indicador de mortalidad alta, con o sin trasplante. ${K8(415)} En cambio, en la serie unicéntrica más grande, la supervivencia a 5 años es del 76%, similar a la de los receptores sin SHP. ${K8(415)} Se ha definido una excepción para la inclusión en lista de quienes tienen una PaO<sub>2</sub> &lt;60 mmHg con aire ambiente. ${K8(415)}</p>

  <h3>Una presión alta no siempre significa una resistencia alta</h3>
  ${sekil('pvr', 'Los cuatro pacientes tienen la misma PAPm: 35 mmHg. ¿En cuál es alta la RVP?', `Los cuatro pacientes predefinidos proceden de la Tabla 60.2 de K8; el control deslizante aplica la misma relación: RVP = 80 × (PAPm − presión de enclavamiento) / gasto cardiaco. ${K8(416)}`)}
  <p>En la cirrosis, la presión pulmonar también puede aumentar solo por un gasto alto. ${K8(416)} Por eso no se diagnostica HTPP <strong>sin calcular</strong> la RVP. ${K8(416)} Si no hay estenosis de la válvula pulmonar, la presión sistólica del ventrículo derecho refleja bien la presión sistólica de la arteria pulmonar; el valor alto se confirma con cateterismo cardiaco derecho. ${K8(416)}</p>

  <h3>La decisión de trasplantar en la HTPP</h3>
  <div class="note plain"><b>Nota del Atlas.</b> Los umbrales diagnósticos y de trasplante del libro son históricos. En el diagnóstico actual de HTPP, además de la hipertensión portal y de descartar otras causas, se exigen una PAPm en reposo &gt;20 mmHg, una presión de enclavamiento ≤15 mmHg y una RVP &gt;2 unidades Wood.</div>
  ${sekil('ppht', 'De la eco a la lista de trasplante (criterios de K8)', `Las ondas de presión y la respuesta al tratamiento son esquemáticas. ${K8('415–416')}`)}
  <ul>
    <li><b>Clasificación (PAPm):</b> leve &lt;35, moderada 35–50, grave &gt;50 mmHg. ${K8(416)} Para la clasificación distinta de K7 y los umbrales diagnósticos actuales, véase <a href="#/dersler/klinik/13b">13b</a>.</li>
    <li><b>Riesgo:</b> más de un tercio de los 36 pacientes con HTPP trasplantados murió en el hospital durante las primeras 3 semanas. ${K8(416)} En 12 de los 13 fallecidos, la PAPm era &gt;35 mmHg. ${K8(416)}</li>
    <li><b>Primero el tratamiento:</b> en la HTPP moderada y grave, prostanoide (epoprostenol), inhibidor de la fosfodiesterasa (sildenafilo), antagonista de la endotelina (bosentán). ${K8(416)}</li>
    <li><b>No se administran:</b> los antagonistas del calcio están contraindicados en la cirrosis porque empeoran la hipertensión portal por vasodilatación mesentérica. ${K8(416)}</li>
    <li><b>Aptitud para el trasplante según K8:</b> con tratamiento, PAPm &lt;35 mmHg <em>y</em> RVP &lt;400 dyn·s·cm<sup>−5</sup>. ${K8(416)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-bobrek">
  <h2>Síndrome hepatorrenal: ¿por qué cae la perfusión renal?</h2>
  <p class="intro">El síndrome hepatorrenal (SHR) es un cuadro prerrenal y funcional que nace de la alteración circulatoria de la cirrosis avanzada; la vasodilatación esplácnica desempeña el papel principal. ${K8(416)}</p>
  ${sekil('hrs', 'El lecho esplácnico se dilata y los vasos renales se contraen', `Los diámetros de los vasos y el indicador de filtración son esquemáticos. ${K8('416–417')}`)}
  <p>El lecho esplácnico, dilatado por el óxido nítrico, reduce el volumen sanguíneo eficaz; entran en juego el sistema simpático, el sistema renina–angiotensina–aldosterona (SRAA) y la vasopresina. ${K8(416)} Como resultado, la perfusión renal y la filtración disminuyen gravemente. ${K8(416)} En K8, el SHR es un diagnóstico de exclusión. ${K8(416)} Primero se descartan la enfermedad parenquimatosa, la sepsis, la nefrotoxicidad y la hipovolemia. ${K8(416)}</p>
  <div class="cols">
    <div class="card"><h3>Frecuencia y tipos</h3><ul>
      <li>Aproximadamente una cuarta parte de las lesiones renales agudas en cirróticos hospitalizados; en la cirrosis con ascitis, alrededor del 40% a 5 años. ${K8(416)}</li>
      <li><b>Tipo I:</b> la creatinina se duplica en 2 semanas tras una peritonitis bacteriana espontánea, una sepsis, una hemorragia digestiva o un estrés quirúrgico. ${K8(416)} Supervivencia media sin tratamiento: 2–4 semanas. ${K8(416)}</li>
      <li><b>Tipo II:</b> supervivencia media de unos 6 meses. ${K8(416)}</li>
    </ul></div>
    <div class="card"><h3>Escalones de tratamiento</h3><ul>
      <li><b>Vasoconstrictor + volumen:</b> arginina vasopresina, somatostatina, noradrenalina, midodrina. ${K8(417)} En los ensayos de fase 3 de EE. UU. se estudió sobre todo la terlipresina. ${K8(417)}</li>
      <li><b>Sin beneficio demostrado:</b> prostaglandina, agonista de la dopamina o antagonista de la endotelina, que intentan aumentar directamente el flujo renal. ${K8(416)}</li>
      <li><b>Derivación portosistémica intrahepática transyugular (TIPS):</b> en estudios piloto con pacientes seleccionados pudo revertir ambos tipos; no es adecuada para todos porque puede empeorar la encefalopatía. ${K8(417)}</li>
      <li><b>El tratamiento definitivo es el trasplante;</b> el reemplazo renal es un puente. ${K8(417)}</li>
    </ul></div>
  </div>
  <p>El 35% de los pacientes con SHR previo al trasplante y el 5% de los que no lo tienen necesitan reemplazo renal posoperatorio. ${K8(417)} En el candidato que recibe diálisis al menos dos veces por semana desde hace más de seis semanas, se considera el trasplante combinado de hígado y riñón. ${K8(417)} La función renal se asocia a la mortalidad y es una de las tres variables del MELD clásico. ${K8(416)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro distingue el SHR en tipo I y tipo II; la clasificación actual denomina SHR-LRA al equivalente del tipo I y no espera que la creatinina se duplique en 2 semanas. El libro presenta el MELD con tres variables; en EE. UU. se usan versiones con sodio desde 2016 y el MELD 3.0 desde 2023.</div>
</section>

<section class="wrap blk ders-sec" id="kl39b-portal">
  <h2>Presión portal: varices, ascitis y encefalopatía</h2>
  <p class="intro">Cuando la diferencia entre la presión de la vena porta y la de la vena hepática supera los 10–12 mmHg, la hipertensión portal es grave; a este nivel pueden aparecer ascitis, hemorragia por varices, encefalopatía y SHR. ${K8(414)}</p>
  ${sekil('hvpg', 'Gradiente de presión venosa hepática (GPVH): reste la presión libre a la presión de enclavamiento', `El catéter y el sinusoide son esquemáticos; los umbrales proceden de la fuente. ${K8(417)}`)}
  <p>La presión de enclavamiento de la vena hepática refleja la presión portal de forma indirecta, pero fiable. ${K8(417)} Restar la presión venosa hepática libre (o de la vena cava inferior) elimina la contribución de la ascitis a la presión intraabdominal. ${K8(417)} El gradiente es normalmente de 3–5 mmHg y, en el paciente con varices, ≥10–12 mmHg. ${K8(417)}</p>
  <div class="cols">
    <div class="card"><h3>Varices: prevención</h3><ul>
      <li>El patrón oro diagnóstico es la esofagogastroduodenoscopia. ${K8(417)} El riesgo de hemorragia depende del tamaño de la variz, de los signos rojos sobre ella y del gradiente de presión venosa hepática. ${K8(417)}</li>
      <li>El β-bloqueante no selectivo reduce la presión portal por dos vías: disminuye el gasto (β<sub>1</sub>) y produce vasoconstricción esplácnica (β<sub>2</sub>). ${K8(417)}</li>
      <li>Si no se puede administrar un β-bloqueante, ligadura endoscópica. ${K8('417–418')} El TIPS es el método de rescate; en pacientes seleccionados se defiende su uso precoz. ${K8('417–418')} Aunque aumente la encefalopatía, puede reducir la mortalidad en pacientes seleccionados. ${K8('417–418')}</li>
    </ul></div>
    <div class="card"><h3>Varices: hemorragia aguda</h3><ul>
      <li>Con frecuencia, intubación electiva para proteger la vía aérea, reanimación con volumen y corrección de la coagulopatía grave. ${K8(418)}</li>
      <li><strong>No administre un volumen excesivo:</strong> la hemorragia depende de la presión; una reposición agresiva puede causar una hemorragia refractaria o recurrente. ${K8(418)}</li>
      <li>De elección: fármaco (vasopresina, somatostatina) + ligadura endoscópica precoz. ${K8(418)} En la fase aguda no se prefiere el β-bloqueante, porque reduce la presión sistémica. ${K8(418)}</li>
      <li>En la hemorragia refractaria, taponamiento con balón; hay riesgo de rotura esofágica y de aspiración. ${K8(418)} El taponamiento con balón sirve de puente hasta la derivación quirúrgica, el TIPS o el trasplante. ${K8(418)}</li>
    </ul></div>
  </div>
  <div class="cols">
    <div class="card"><h3>Ascitis</h3><ul>
      <li>Es la causa más frecuente de ingreso hospitalario en la cirrosis; si no hay contraindicación, exige una evaluación para trasplante. ${K8(417)}</li>
      <li>El 15% es de origen extrahepático: neoplasia, insuficiencia cardiaca, enfermedad renal, pancreatitis, tuberculosis. ${K8(417)} Cuando el gradiente de albúmina entre suero y ascitis es &gt;1,1 g/dL, indica hipertensión portal con una precisión del 97% según K8. ${K8(417)}</li>
      <li>En la ascitis refractaria las opciones son: paracentesis seriadas, TIPS, cortocircuito peritoneovenoso, trasplante. ${K8(417)}</li>
      <li>Riesgo de <b>peritonitis bacteriana espontánea:</b> episodio previo, hemorragia digestiva, albúmina en el líquido ascítico &lt;1,5 g/dL según K8. ${K8(417)} Tras un episodio se recomienda norfloxacino o trimetoprima–sulfametoxazol a largo plazo. ${K8(417)}</li>
    </ul></div>
    <div class="card"><h3>Encefalopatía hepática (EH)</h3><ul>
      <li>Abarca desde un hallazgo subclínico hasta una alteración franca del comportamiento, y es reversible. ${K8(417)} Su gravedad no siempre coincide con la concentración de amoniaco. ${K8(417)}</li>
      <li>Contribuyen: neurotoxinas intestinales, GABA y agonistas endógenos, estrés oxidativo, inflamación, hiponatremia, alteración de la serotonina y la histamina. ${K8(417)}</li>
      <li><b>Orden:</b> (1) descarte otra causa: uremia, sepsis, alteraciones de la glucemia o de los electrolitos, trastornos endocrinos, lesión estructural/vascular, infección del SNC, <strong>fármacos sedantes</strong>; (2) busque el desencadenante: peritonitis, sepsis, hemorragia digestiva. ${K8(417)}</li>
      <li>La lactulosa o los antibióticos (neomicina, metronidazol, rifaximina) tienen una eficacia similar; la preocupación por la toxicidad limita el uso prolongado del antibiótico. ${K8(417)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica el umbral del gradiente de albúmina entre suero y ascitis como 1,1 mg/dL; el umbral actual es ≥1,1 g/dL. Para el riesgo de peritonitis, el libro indica la albúmina del líquido ascítico; en la valoración actual se usa la proteína total del líquido ascítico.</div>
  <p>Para el abordaje perioperatorio de la ascitis, la diuresis y la encefalopatía: <a href="#/dersler/klinik/13b">Cirrosis y manejo perioperatorio (13b)</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-hemostaz">
  <h2>Un TP prolongado no significa hemorragia</h2>
  <p class="intro">La hepatopatía reduce tanto los factores procoagulantes como los anticoagulantes; el nuevo equilibrio es frágil y puede inclinarse hacia cualquiera de los dos lados. ${K8(418)}</p>
  ${sekil('pihti', 'Tres escenas en un vaso de un paciente con cirrosis: tapón, trombina, lisis', `El corte del vaso es esquemático. ${K8(418)}`)}
  <p>El hígado produce todos los factores procoagulantes y anticoagulantes, salvo la tromboplastina tisular (III), el calcio (IV) y el factor de von Willebrand, y aclara los factores activados. ${K8(418)} El TP y el TTPa solo miden una parte de los procoagulantes. ${K8(418)} Por eso no predicen bien la hemorragia tras procedimientos como la biopsia. ${K8(418)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Qué inclina el equilibrio hacia cada lado ${K8(418)}</caption><thead><tr><th>Paso</th><th>Hacia la hemorragia</th><th>Hacia el coágulo / compensación</th></tr></thead><tbody>
    <tr><td>Hemostasia primaria</td><td>Trombocitopenia; la causa principal es el secuestro en el bazo</td><td>El factor de von Willebrand elevado aumenta la interacción entre plaquetas y endotelio</td></tr>
    <tr><td>Generación de trombina</td><td>Los factores procoagulantes disminuyen</td><td>La proteína C, la S y la antitrombina III disminuyen. Si la disminución es desproporcionada y el FVIII aumenta, hipercoagulabilidad; se ha descrito tromboembolia venosa</td></tr>
    <tr><td>Fibrinólisis</td><td>Aumenta el nivel del activador tisular del plasminógeno (tPA), que se degrada en el hígado.</td><td>El hígado sintetiza el inhibidor del activador del plasminógeno-1 (PAI-1) y el inhibidor de la fibrinólisis activado por trombina. La lisis se valora con el tiempo de lisis del coágulo de euglobulinas o con la tromboelastografía (TEG)</td></tr>
  </tbody></table></div>
  <p><b>¿Coagulación intravascular diseminada (CID) o cirrosis?</b> Las pruebas habituales no distinguen el consumo de la síntesis reducida; el fragmento de protrombina F1+2, el fibrinopéptido A y el complejo trombina–antitrombina indican la generación de trombina. ${K8(418)} Según estas pruebas, la CID no es una característica de la hepatopatía crónica; se ha descrito un consumo de bajo grado (coagulación intravascular y fibrinólisis aceleradas). ${K8(418)} Si en estos pacientes se suma una causa como una sepsis o una peritonitis, el riesgo de CID es alto. ${K8(418)} Umbral de plaquetas, límite del INR y TEG/ROTEM: <a href="#/dersler/klinik/13a">13a</a>; pasos normales: <a href="#/dersler/fizyoloji/72">Hemostasia</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-hazirlik">
  <h2>Hay un órgano disponible: preparación, accesos y monitorización</h2>
  <p class="intro">En EE. UU., el tiempo medio de espera en 2015 fue de 11 meses; cuando haya un órgano disponible, reevalúe al paciente. ${K8('418–419')}</p>
  ${sekil('salon', 'El entorno del paciente en el quirófano de trasplante', `Disposición de ejemplo en un maniquí de formación. ${K8('419–421')} Las conexiones de los dispositivos y el número de bolsas son representativos. ${K8('419–421')}`)}
  <h3>¿Qué hay que revisar en la reevaluación?</h3>
  <ul>
    <li><b>Ingresos intercurrentes:</b> nueva encefalopatía, hemorragia por varices, ascitis, infección con deterioro hemodinámico. <b>Corazón y pulmón:</b> EAC, insuficiencia cardiaca, hipertensión pulmonar, arritmia. <b>Riñón:</b> lesión aguda. ${K8(419)} En la insuficiencia aguda, en cambio, destaca la presión intracraneal. ${K8(419)}</li>
    <li><b>Nutrición:</b> más del 50% de los cirróticos descompensados presenta desnutrición proteico-calórica. ${K8(418)} Se utilizan la Valoración Global Subjetiva y la escala del Royal Free Hospital; si el pliegue cutáneo del tríceps está por debajo del percentil 5, la desnutrición es grave. ${K8(418)} En la TC, la sarcopenia se asocia a la mortalidad antes del trasplante. ${K8(418)}</li>
    <li><b>Hígado graso:</b> la EHGNA es la esteatosis hepática sin una causa conocida de acumulación de grasa. ${K8(418)} Se divide en esteatosis aislada (hígado graso no alcohólico) y esteatohepatitis (EHNA); lo que distingue la EHNA es una inflamación similar a la de la esteatosis alcohólica. ${K8(418)} La progresión se asocia al índice de masa corporal (IMC), la diabetes y la edad avanzada. ${K8(418)} El libro señala que, con la extensión de la EHNA, el IMC de los receptores ha aumentado. ${K8(418)}</li>
    <li><b>Banco de sangre:</b> se preparan hematíes y plasma con un protocolo escrito; una causa de retraso, como los anticuerpos, se comunica de inmediato. ${K8(419)} En el paciente con anticuerpos, el enfoque del centro de origen es reservar hematíes compatibles para el inicio y la finalización del trasplante y, ante una necesidad masiva, usar sangre de compatibilidad desconocida. ${K8(419)}</li>
    <li><b>Reemplazo renal:</b> el paciente dependiente de diálisis puede beneficiarse de la diálisis preoperatoria, y el que presenta oliguria, hiperpotasemia o acidemia, del tratamiento intraoperatorio. ${K8(419)} En una serie, el circuito del filtro se coaguló en el 40%; según los autores, el coágulo del circuito refleja la hipercoagulabilidad asociada al tromboembolismo cardiaco. ${K8(419)}</li>
  </ul>
  <div class="note"><b>Futilidad.</b> El MELD dirige los injertos al más enfermo, pero con un MELD alto el resultado es, en general, peor. ${K8(419)} Hay definiciones como la mortalidad a 90 días o una supervivencia inferior al 50% a 5 años; como la edad, las enfermedades asociadas y la fragilidad no figuran en el MELD, siguen siendo subjetivas. ${K8(419)} Quienes necesitan retrasplante, ventilador, vasopresor o reemplazo renal pertenecen al grupo de alto riesgo con una supervivencia esperada inferior a un año. ${K8(419)}</div>
  <h3>Equipo, accesos y monitores</h3>
  <ul>
    <li><b>Equipo:</b> la mayoría de los centros emplea dos anestesiólogos (a menudo un especialista con experiencia y un residente de los últimos años) y un equipo de trasplante específico. ${K8(419)} En una serie, la mortalidad posoperatoria fue mayor con anestesiólogos que habían administrado anestesia en menos de seis trasplantes. ${K8(419)}</li>
    <li><b>Inducción:</b> por la cirugía urgente, los fármacos orales y la ascitis, el riesgo de aspiración es alto; por lo general se hace una inducción de secuencia rápida. ${K8(419)}</li>
    <li><b>Catéter arterial:</b> antes de la inducción o inmediatamente después, según la estabilidad. ${K8(419)} Por la preocupación de que, con vasodilatación intensa o dosis altas de vasopresor, la arteria radial subestime la presión central, algunos centros colocan de forma rutinaria un catéter femoral; no hay datos que lo recomienden de manera concluyente. ${K8(419)}</li>
    <li><b>Acceso venoso:</b> introductor de gran calibre de una o dos luces; en el retrasplante o con cirugía abdominal previa pueden necesitarse dos introductores. ${K8(419)} Si es posible, no utilice los lugares reservados para la derivación venovenosa (DVV). ${K8(419)}</li>
    <li><b>Catéter de arteria pulmonar:</b> su uso sistemático varía según el centro. ${K8('419–420')} Con antecedentes de HTPP o presión elevada en la eco, permite calcular la RVP <em>antes</em> de la incisión y puede cambiar la decisión de trasplantar; con una PAP alta o una RVP límite, puede orientar el tratamiento. ${K8('419–420')}</li>
    <li><b>Ecocardiografía transesofágica:</b> muestra con rapidez la insuficiencia ventricular, la isquemia, el infarto, el taponamiento y la trombosis intracardiaca; incluso con varices, la probabilidad de hemorragia parece baja. ${K8(420)} Algunos centros no colocan catéter de arteria pulmonar cuando la usan. ${K8(420)}</li>
    <li><b>No se recomiendan de forma sistemática:</b> el análisis de la onda arterial y la eco tridimensional; no se han correlacionado con la termodilución. ${K8(420)}</li>
    <li><b>Sistema de infusión rápida:</b> &gt;500 mL/min. ${K8(420)} Incluye reservorio, bomba, filtro y calentador; dispone de dispositivos de seguridad frente a la embolia gaseosa o de coágulos, la hipotermia y la obstrucción de la línea. ${K8(420)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-ilac">
  <h2>Fármacos anestésicos: proteja el flujo sanguíneo del injerto</h2>
  <p class="intro">Se desconoce el efecto de la técnica anestésica sobre el resultado del paciente; muchos centros combinan un agente inhalatorio a 0,5–1,0 CAM con un opioide sintético (por lo general fentanilo). ${K8(420)} El opioide reduce la respuesta simpática al estímulo y proporciona analgesia posoperatoria. ${K8(420)}</p>
  ${sekil('blok', '¿Qué dice la duración del relajante muscular sobre el injerto?', `Solo el límite de 150 minutos procede de la fuente; las curvas son esquemáticas. ${K8(420)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Lo que se sabe de cada agente en relación con el hígado ${K8(420)}</caption><thead><tr><th>Fármaco</th><th>¿Qué se sabe?</th></tr></thead><tbody>
    <tr><td>Isoflurano</td><td>Elección tradicional porque preserva el flujo esplácnico mejor que los agentes inhalatorios antiguos. En personas sanas dilata los vasos hepáticos; puede ser útil en un injerto recién reperfundido.</td></tr>
    <tr><td>Desflurano</td><td>Resultados contradictorios. En animales, disminución del flujo hepático dependiente de la dosis hasta 1,0 CAM; en personas sin hepatopatía, una disminución algo mayor que con isoflurano, sin significación estadística.</td></tr>
    <tr><td>Sevoflurano</td><td>Su metabolismo es 100 veces el del desflurano, pero parece poco probable que los metabolitos dañen el hígado. El compuesto A es nefrotóxico en animales; en humanos no se ha demostrado toxicidad renal ni siquiera con flujos bajos.</td></tr>
    <tr><td>Sevoflurano y desflurano, en el anciano</td><td>Ambos reducen el pH de la mucosa gástrica y aumentan las enzimas hepáticas citosólicas; aun así, la función del hepatocito se conserva bien.</td></tr>
    <tr><td>Midazolam</td><td>Proporciona amnesia cuando se reduce transitoriamente el agente inhalatorio en la hipotensión; tiene poco efecto hemodinámico.</td></tr>
    <tr><td>Cisatracurio</td><td>Eliminación independiente de órganos, escasa liberación de histamina. Como aumentan tanto el volumen de distribución como el aclaramiento, la semivida de eliminación y la duración de la acción son similares a las de las personas sanas.</td></tr>
    <tr><td>Rocuronio</td><td>La duración del bloqueo puede predecir la función del injerto: se ha observado disfunción primaria del injerto en pacientes cuya recuperación dura más de 150 minutos.</td></tr>
  </tbody></table></div>
  <p>En la insuficiencia fulminante y el edema cerebral se evita el agente inhalatorio o se administra con cuidado a baja concentración monitorizando la presión intracraneal. ${K8(420)} Farmacología de los relajantes: <a href="#/dersler/farmakoloji/12c">Relajantes musculares no despolarizantes</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-teknik">
  <h2>Tres fases, dos técnicas: cava clásica y piggyback</h2>
  <p class="intro">La pregunta del anestesiólogo es clara: ¿se cerrará la vena cava en la fase anhepática? El clampaje cruzado completo reduce el retorno venoso aproximadamente un 50%. ${K8(422)}</p>
  ${sekil('teknik', 'Interposición cava clásica y piggyback', `Las imágenes son dibujos propios; la posición de las suturas y los clamps sigue las descripciones de las Figuras 60.9–60.10 de K8. ${K8('420–421')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Fases de la intervención ${K8('419–422')}</caption><thead><tr><th>Fase</th><th>Inicio → fin</th><th>Problema principal</th></tr></thead><tbody>
    <tr><td><b>Preanhepática</b> (disección)</td><td>Incisión → separación de los vasos, hepatectomía</td><td>Hipovolemia por drenaje de la ascitis, hemorragia</td></tr>
    <tr><td><b>Anhepática</b></td><td>Cierre del flujo vascular hepático → reperfusión del injerto</td><td>Pérdida del retorno venoso, ausencia de producción de factores, puede iniciarse la fibrinólisis; los clamps limitan la hemorragia</td></tr>
    <tr><td><b>Neohepática</b></td><td>Reperfusión (por lo general por la vena porta) → anastomosis de la arteria hepática y la vía biliar, hemostasia, cierre</td><td>Hiperpotasemia, hipotensión, fibrinólisis</td></tr>
  </tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Interposición cava clásica</h3><p>Se clampan la vena porta, la arteria hepática y los segmentos suprahepático e infrahepático de la vena cava inferior. ${K8('420–421')} El injerto se anastomosa a los segmentos suprahepático e infrahepático de la vena cava inferior, a la vena porta, a la arteria hepática y al conducto biliar. ${K8('420–421')}</p></div>
    <div class="card"><h3>Piggyback</h3><p>La vena cava retrohepática del receptor permanece en su sitio; el clamp ocluye solo una parte de la cava. ${K8('420–422')} El injerto se conecta al orificio de la vena hepática. ${K8('420–422')} Disminuye la necesidad de DVV. ${K8('420–422')}</p></div>
  </div>
  <h3>¿Qué aporta la derivación venovenosa (DVV)?</h3>
  ${sekil('vvb', '¿Cómo vuelve la sangre al corazón cuando se clampa la cava?', `El grosor de las líneas de flujo es esquemático; solo el «aproximadamente 50%» procede de la fuente. ${K8(422)}`)}
  <p>La DVV lleva la sangre de la vena cava inferior y de la vena porta a la vena cava superior por la vena axilar. ${K8(422)} Reduce la pérdida de precarga, mejora la presión de perfusión renal, alivia la congestión esplácnica y puede retrasar la acidosis metabólica. ${K8(422)} La DVV calentada también ayuda a conservar la temperatura. ${K8(421)}</p>
  <p>Tiene un coste: la embolia gaseosa, el tromboembolismo y la decanulación incorrecta pueden ser mortales. ${K8(422)} En el metanálisis de tres estudios, la insuficiencia renal y la necesidad de transfusión no cambiaron en los pacientes aleatorizados; su uso varía según el centro. ${K8(422)}</p>
  <h3>En la fase preanhepática</h3>
  <p>Al drenarse la ascitis disminuye la precarga; la fuente recomienda prevenirlo con líquidos que contengan coloide. ${K8(420)} La hemorragia aumenta con la coagulopatía previa, la hipertensión portal, la cirugía abdominal previa, las adherencias y la duración de la cirugía. ${K8(420)} Con frecuencia se necesitan fármacos vasoactivos, sobre todo en la miocardiopatía cirrótica. ${K8(420)} Si aparece una anatomía difícil o una inestabilidad grave, se comenta con el cirujano la decisión de <strong>detener la intervención en esta fase</strong>. ${K8(420)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-metabolik">
  <h2>Antes de la reperfusión: sodio, potasio, calcio, glucosa</h2>
  <p class="intro">Al corregir la hipopotasemia, tenga en cuenta el aumento de potasio esperado en la reperfusión. ${K8('421–422')}</p>
  ${sekil('sodyum', 'Aumento perioperatorio del sodio y riesgo de mielinólisis', `Los intervalos proceden de un solo estudio; para el intervalo 16 ≤ aumento &lt; 21 mEq/L la fuente no da ningún valor. ${K8(421)}`)}
  <ul>
    <li><b>Sodio:</b> no corrija la hiponatremia con rapidez. ${K8(417)} En un estudio, un aumento perioperatorio de 21–32 mEq/L se asoció a mielinólisis central pontina; con un aumento inferior a 16 mEq/L no se encontró esta asociación. ${K8(421)} Esta observación no define una velocidad de corrección segura. ${K8(421)} Enlace: <a href="#/dersler/yogun/01b">Hiponatremia</a>.</li>
    <li><b>Potasio:</b> <strong>no trate</strong> la hipopotasemia de forma agresiva. ${K8(421)} Prevenga la hiperpotasemia con un diurético e insulina junto con glucosa y, si no basta, con diálisis intraoperatoria. ${K8(421)}</li>
    <li><b>Calcio:</b> mientras el hígado no funciona, el hemoderivado citratado produce hipocalcemia iónica; se previene con cloruro de calcio. ${K8(421)}</li>
    <li><b>Magnesio:</b> el citrato también reduce el magnesio iónico; tras la reperfusión vuelve lentamente a la normalidad. ${K8(421)} Su importancia es discutida y puede afectar a la función cardiovascular. ${K8(421)}</li>
    <li><b>Glucosa:</b> si no se administra insulina, por lo general no se necesita glucosa adicional; los niños y la insuficiencia fulminante son una excepción. ${K8(421)} Los valores superiores a 180 mg/dL se asocian a un aumento de las infecciones del sitio quirúrgico. ${K8(421)}</li>
    <li><b>Monitorización:</b> gasometría, electrolitos, glucosa, calcio iónico y hemoglobina de forma regular; cada hora si hay una hemorragia importante o una alteración previa. ${K8(421)}</li>
    <li><b>Riñón y temperatura:</b> mantenga la diuresis; no se ha demostrado el beneficio de la dopamina a dosis bajas. ${K8(421)} Con o sin DVV, coloque una manta de aire caliente forzado bajo el paciente y sobre las partes inferior y superior del tronco. ${K8(421)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-reper">
  <h2>Se retira el clamp portal: los primeros cinco minutos</h2>
  <p class="intro">El síndrome de posreperfusión (SPR) es la aparición conjunta de hipotensión sistémica e hipertensión pulmonar en los primeros 5 minutos tras la reperfusión; aproximadamente uno de cada tres pacientes presenta una hipotensión profunda. ${K8(422)}</p>
  ${sekil('prs', 'Cuatro trazados en la reperfusión', `Las curvas son esquemáticas; los 5 minutos, los 60 mmHg y las 6 horas proceden de la fuente. ${K8(422)}`)}
  <p>La sangre procedente del injerto eleva de forma brusca las concentraciones de potasio y de iones de hidrógeno y aumenta la precarga; la resistencia y la presión sistémicas descienden. ${K8(422)} El descenso de la temperatura medido en el catéter central indica que la sangre del injerto se incorpora a la circulación. ${K8(422)}</p>
  <div class="cols">
    <div class="card"><h3>¿En quién se espera?</h3><ul>
      <li>Hiperpotasemia precoz: potasio preanhepático alto, donante tras muerte cardiaca. ${K8(422)}</li>
      <li>SPR: injerto con esteatosis marcada e isquemia fría prolongada. ${K8(422)} En un estudio, en todos los casos de SPR definidos por una presión arterial media (PAM) &lt;60 mmHg, el injerto era subóptimo y la isquemia fría duró más de 6 horas. ${K8(422)} Tras la reperfusión, el potasio era más alto y la temperatura más baja. ${K8(422)}</li>
      <li>La causa no es segura: hiperpotasemia, acidosis, hipotermia, embolia gaseosa o de coágulos, sustancias vasoactivas. ${K8(422)}</li>
    </ul></div>
    <div class="card"><h3>¿Qué recomienda K8 ante un cambio del ECG por hiperpotasemia?</h3><ol>
      <li>De inmediato, <strong>cloruro de calcio</strong> y <strong>bicarbonato de sodio</strong>. ${K8(422)}</li>
      <li>Si hay tiempo, salbutamol (albuterol) e insulina. ${K8(422)}</li>
      <li>En el paciente con oliguria y potasio alto, no deje la diálisis para ese momento: considérela pronto. ${K8(422)}</li>
    </ol></div>
  </div>
  <p>La arritmia y el tromboembolismo intracardiaco pueden aparecer en cualquier fase, y son más probables tras la reperfusión. ${K8(422)} La arteria hepática y la vía biliar suelen anastomosarse después; en el niño, la anastomosis arterial puede completarse antes de la reperfusión. ${K8(422)} <b>¿Funciona el injerto?</b> Disminuye la necesidad de calcio, la acidosis se corrige, aumentan la diuresis y la temperatura corporal, y fluye la bilis. ${K8(422)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-kanama">
  <h2>Trate la hemorragia, no la prueba</h2>
  <p class="intro">En el trasplante, los hemoderivados y los concentrados de factores se administran solo en caso de hemorragia clínicamente significativa; no se recomienda la administración profiláctica. ${K8(423)}</p>
  ${sekil('teg', 'El trazado viscoelástico a medida que avanza la intervención', `Las formas del trazado son esquemáticas; en este capítulo la fuente no da ningún umbral numérico de TEG/ROTEM. ${K8('422–423')}`)}
  <p>A la coagulopatía existente se suman la transfusión masiva, la dilución, el cese de la producción de factores, el efecto similar a la heparina tras la reperfusión y la fibrinólisis. ${K8(422)} En la fase anhepática no se produce PAI-1, por lo que el tPA queda sin control. ${K8('422–423')} La fibrinólisis alcanza su mayor gravedad tras la reperfusión, cuando el endotelio del injerto libera tPA. ${K8('422–423')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Administre lo que falte ${K8('422–423')}</caption><thead><tr><th>Opción</th><th>¿Cuándo?</th><th>Limitación</th></tr></thead><tbody>
    <tr><td>Plasma fresco congelado (PFC)</td><td>En la coagulopatía puede ser necesario justo después de la incisión</td><td>Algunos autores cuestionan su necesidad. Lesión pulmonar aguda asociada a transfusión, sobrecarga circulatoria</td></tr>
    <tr><td>Concentrado de complejo protrombínico (CCP): II, VII, IX, X y cantidades variables de proteína C y S</td><td>Puede considerarse en lugar del plasma</td><td>Tromboembolismo; el riesgo varía según el paciente, la dosis y el producto. En pacientes no trasplantados, la trombosis al revertir el efecto de la warfarina es del 1,4%; en la fecha de publicación del libro no había ningún ensayo aleatorizado publicado sobre su seguridad en el trasplante</td></tr>
    <tr><td>Fibrinógeno: crioprecipitado (Norteamérica, Reino Unido) o concentrado (Europa)</td><td>Hipofibrinogenemia demostrada + hemorragia</td><td>El fibrinógeno disminuye por la hemorragia, la dilución y el consumo</td></tr>
    <tr><td>Plaquetas</td><td>Solo en la hemorragia clínicamente significativa</td><td>La profilaxis corrige las pruebas solo de forma limitada. El uso intraoperatorio se asocia a lesión pulmonar aguda, fracaso del injerto a 1 año y aumento de la mortalidad</td></tr>
    <tr><td>Análogo de la lisina: ácido ε-aminocaproico, ácido tranexámico</td><td>Hiperfibrinólisis sospechada o demostrada + hemorragia importante. También puede necesitarse crioprecipitado</td><td>No se ha establecido la dosis adecuada en el trasplante. En tres estudios la profilaxis redujo la transfusión; en un estudio, el antifibrinolítico se asoció a un mayor riesgo de trombosis venosa profunda</td></tr>
    <tr><td>Factor VIIa recombinante</td><td>—</td><td>Corrige las pruebas, pero no reduce la transfusión. Aumenta el tromboembolismo arterial, no el venoso</td></tr>
  </tbody></table></div>
  <h3>¿Reduce la necesidad de transfusión la guía por TEG?</h3>
  <p>K8 aborda la TEG en este capítulo. ${K8(423)} Para los principios básicos de la tromboelastometría rotacional (ROTEM) y la TEG: <a href="#/dersler/klinik/13a">13a</a>. El tratamiento de la coagulopatía se guía por la TEG o por el TP, el fibrinógeno y el recuento de plaquetas. El método viscoelástico ha reducido la transfusión en la cirugía cardiaca; en el trasplante, la evidencia es débil. ${K8(423)} En un protocolo unicéntrico (con CCP y concentrado de fibrinógeno), la necesidad media de concentrado de hematíes fue de dos unidades; el 29% de los pacientes recibió plaquetas y el 15%, plasma. ${K8(423)} En otra comparación unicéntrica, en cambio, no hubo reducción respecto al protocolo estándar. ${K8(423)}</p>
  <p>La necesidad de transfusión depende del donante, del receptor y de la técnica quirúrgica; varía de forma notable entre los centros y según el MELD. ${K8(423)} La transfusión intraoperatoria es un indicador de la supervivencia tras el trasplante. ${K8(423)} La aprotinina se retiró del mercado en 2008. ${K8(423)} No hay una evidencia clara de que el antifibrinolítico produzca hipercoagulabilidad, pero en el trasplante las trombosis mayores son bien conocidas. ${K8(423)} Elección de componentes y hemorragia masiva: <a href="#/dersler/klinik/34a">34a</a>, <a href="#/dersler/klinik/34b">34b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-sonra">
  <h2>En cuidados intensivos, una sola pregunta: ¿funciona el injerto?</h2>
  <p class="intro">Inmediatamente después de la cirugía hay tres objetivos: una salida suave de la anestesia, la monitorización de la función del injerto y la detección precoz de las complicaciones. ${K8(423)}</p>
  ${sekil('enzim', 'Si las transaminasas no descienden', `Las curvas son esquemáticas; los «primeros 2–3 días» proceden de la fuente. ${K8(423)}`)}
  <ul>
    <li><b>Transición:</b> estabilidad hemodinámica, equilibrio metabólico, analgesia adecuada. ${K8(423)} La hiperglucemia por esteroides puede requerir una infusión de insulina. ${K8(423)}</li>
    <li><b>Monitorización del injerto:</b> transaminasas, TP, bilirrubina, bilis y diuresis, equilibrio ácido–base. ${K8(423)} Un injerto funcionante produce, en horas, recuperación neurológica, estabilidad circulatoria y mejoría de la función renal. ${K8(423)}</li>
    <li><b>Complicaciones:</b> hemorragia, fuga biliar, trombosis vascular, fallo primario del injerto. ${K8(423)}</li>
    <li><b>Fallo primario del injerto:</b> sin bilis + hemodinámica alterada. ${K8(423)} Puede ser necesario un retrasplante urgente. ${K8(423)}</li>
    <li><b>Trombosis de la arteria hepática:</b> la elevación de las transaminasas en los primeros 2–3 días también puede deberse al daño del injerto por la obtención, la conservación y la reperfusión del órgano. ${K8(423)} Si después las transaminasas y la bilirrubina no descienden, ecografía Doppler inmediata. ${K8(423)} La necrosis del injerto puede requerir un retrasplante. ${K8(423)}</li>
    <li><b>Dolor:</b> opioide, incluida la analgesia controlada por el paciente. ${K8(423)} La necesidad puede ser menor que en otras cirugías abdominales mayores. ${K8(423)} La epidural suele estar contraindicada por la coagulopatía. ${K8(423)}</li>
    <li><b>Extubación:</b> el momento no está claro. ${K8(423)} En pacientes seleccionados es posible incluso en el quirófano; si el paciente va a ir de todos modos a cuidados intensivos, el beneficio parece limitado al ahorro de recursos. ${K8(423)} Muchos centros prefieren ver primero la función del injerto. ${K8(423)}</li>
  </ul>
  <p>Insuficiencia hepática aguda, donante vivo, niños y complicaciones tras el trasplante: <a href="#/dersler/klinik/39c">39c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Tres preguntas de cinco enunciados sobre las complicaciones vasculares pulmonares, las fases quirúrgicas y la hemostasia. Valore cada enunciado de forma independiente.</p>
  <div data-viz="mtf" data-q="kl39b-1"></div>
  <div data-viz="mtf" data-q="kl39b-2"></div>
  <div data-viz="mtf" data-q="kl39b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Interprete los datos del cateterismo cardiaco derecho del primer paciente de la Tabla 60.2 de K8. PAPm 35 mmHg, presión de enclavamiento 15 mmHg, gasto cardiaco 5 L/min. ${K8(416)} ¿Qué más debe saber para diagnosticar HTPP? Si se confirma la HTPP, ¿procede con el trasplante? En un candidato adecuado, ¿cómo maneja la fase anhepática, la reperfusión y la hemorragia?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Calcule.</strong> Gradiente transpulmonar 35 − 15 = 20 mmHg. ${K8('415–416')} RVP = 20 / 5 = 4 unidades Wood = 320 dyn·s·cm⁻⁵. ${K8('415–416')} Aunque la presión de enclavamiento no es inferior a 15 mmHg, el gradiente supera los 12 mmHg. ${K8('415–416')} Para el diagnóstico de HTPP, confirmo la hipertensión portal y descarto otras causas. ${K8('415–416')}</li>
    <li><strong>Decisión:</strong> si se confirma la HTPP, 35 mmHg es el límite inferior del grado moderado según K8. ${K8(416)} Aunque la RVP es inferior a 400 dyn·s·cm⁻⁵, la presión no es inferior a 35; las dos condiciones no se cumplen a la vez. ${K8(416)} Antes de la incisión, hablaría con el cirujano y defendería aplazar el trasplante y administrar un tratamiento vasodilatador. ${K8(416)} ${K8(420)} No administraría un antagonista del calcio. ${K8(416)}</li>
    <li><strong>Distinga la HTPP del SHP:</strong> en el SHP el problema son la hipoxemia y la DVIP; con el trasplante, la hipoxemia se corrige en más del 85% de los pacientes. ${K8('415–416')} En la HTPP, el efecto del trasplante es impredecible. ${K8('415–416')}</li>
    <li><strong>Preparación (en un paciente apto):</strong> inducción de secuencia rápida, catéter arterial, introductor central de gran calibre, sistema de infusión rápida, ecocardiografía transesofágica, calentamiento, aviso al banco de sangre. ${K8('419–421')}</li>
    <li><strong>Fase anhepática:</strong> el clampaje completo de la cava reduce el retorno venoso aproximadamente un 50%. ${K8('421–422')} Las opciones son el piggyback (se conserva la cava) o la DVV (disminuye la pérdida de precarga; riesgo de embolia y de decanulación; sin beneficio renal demostrado). ${K8('421–422')} Cloruro de calcio frente al citrato; evitar la reposición agresiva de potasio. ${K8('421–422')}</li>
    <li><strong>Reperfusión:</strong> SPR en los primeros 5 minutos. ${K8('421–422')} Prevenga la hiperpotasemia. ${K8('421–422')} Ante un cambio del ECG por hiperpotasemia, cloruro de calcio y bicarbonato de sodio y, si hay tiempo, insulina y salbutamol. ${K8('421–422')}</li>
    <li><strong>Hemorragia:</strong> si no hay una hemorragia clínicamente significativa, no administre productos. ${K8('422–423')} Si la hay, busque el déficit con la TEG o con pruebas convencionales: fibrinógeno, plasma o CCP, plaquetas; en la hiperfibrinólisis, un análogo de la lisina. ${K8('422–423')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> (1) Anote la PAPm, la presión de enclavamiento y el gasto, y calcule la RVP de los cuatro pacientes: 320, 160, 160, 80 dyn·s·cm⁻⁵. ${K8(416)} (2) Dibuje el corazón, las venas cavas inferior y superior, la vena porta y el hígado; muestre con distintos colores el clampaje clásico, el clampaje parcial del piggyback y la vía de DVV vena cava inferior + vena porta → vena axilar. ${K8('420–422')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Por qué se produce la ortodeoxia? ${K8(415)} (2) En el SHR, ¿por qué se administra un vasoconstrictor y no un vasodilatador renal? ${K8('416–417')} (3) ¿Cómo se desarrolla una trombosis venosa en un paciente cirrótico con INR alto? ${K8(418)} (4) ¿Por qué la fibrinólisis empeora tras la reperfusión? ${K8(423)} (5) La cirugía ha terminado, no hay bilis y el paciente está hipotenso; ¿qué piensa? ${K8(423)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el SHP, la hipoxemia suele corregirse con el trasplante. ${K8('415–416')} En la HTPP, los criterios de aptitud para el trasplante tras el tratamiento según K8 son una PAPm &lt;35 mmHg y una RVP &lt;400 dyn·s·cm⁻⁵. ${K8('415–416')}</li>
    <li>En la cirrosis, la causa de una PAP alta puede ser solo un gasto alto: calcule la RVP. ${K8(416)}</li>
    <li>La raíz del SHR es la vasodilatación esplácnica; el vasoconstrictor y el volumen son un puente, y el trasplante es el tratamiento definitivo. ${K8('416–417')}</li>
    <li>El TP por sí solo no predice bien la hemorragia; el paciente cirrótico puede tanto sangrar como formar coágulos. ${K8(418)}</li>
    <li>El clampaje completo de la cava reduce el retorno venoso aproximadamente un 50%. ${K8(422)} El piggyback conserva la cava; la DVV apoya el retorno venoso, pero no se ha demostrado beneficio renal ni en la transfusión. ${K8(422)}</li>
    <li>En la fase preanhepática, no reponga el potasio de forma agresiva ni corrija el sodio con rapidez. ${K8('421–422')} El SPR ocurre en los primeros 5 minutos; tenga preparados el cloruro de calcio y el bicarbonato. ${K8('421–422')}</li>
    <li>No administre hemoderivados de forma profiláctica. ${K8(423)} La fibrinólisis es más grave tras la reperfusión; el antifibrinolítico se administra si se acompaña de una hemorragia importante. ${K8(423)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/39a">← Trasplante renal en profundidad (retraso de la función del injerto, cirugía no relacionada con el trasplante) y trasplante de páncreas / simultáneo de riñón y páncreas (SPK)</a>
    <a href="#/dersler/klinik/39c">Siguiente: Insuficiencia hepática aguda, trasplante hepático de donante vivo/pediátrico, trasplante intestinal/multivisceral y complicaciones postrasplante (TLPT) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl39b-1'] = soru(
    1,
    'En un candidato a trasplante hepático, ¿cuáles de las siguientes afirmaciones sobre el síndrome hepatopulmonar (SHP) y la hipertensión portopulmonar (HTPP) son correctas según K8?',
    'K8 C2 B60 · Complicaciones pulmonares',
    [
      { t: 'El desarrollo de HTPP guarda relación directa con la gravedad de la hepatopatía subyacente.', d: false,
        n: 'Falso. La presencia de HTPP no guarda relación con la gravedad de la hepatopatía [[K8 C2 s. 416]].' },
      { t: 'En un paciente cirrótico con una presión arterial pulmonar media de 35 mmHg, una presión de enclavamiento de 15 mmHg y un gasto cardiaco de 10 L/min, la resistencia vascular pulmonar no cumple el criterio de HTPP.', d: true,
        n: 'Verdadero. RVP = 80 × (35 − 15) / 10 = 160 dyn·s·cm⁻⁵; el criterio es superior a 240. Lo que eleva la presión es la circulación hiperdinámica [[K8 C2 s. 416]].' },
      { t: 'En el SHP, como la dilatación vascular es más marcada en las bases pulmonares, estar de pie empeora la hipoxemia.', d: true,
        n: 'Verdadero. Este hallazgo se denomina ortodeoxia [[K8 C2 s. 415]].' },
      { t: 'En un paciente cirrótico con HTPP, los antagonistas del calcio son adecuados para reducir la presión antes del trasplante.', d: false,
        n: 'Falso. Están contraindicados en la cirrosis porque empeoran la hipertensión portal por vasodilatación mesentérica; se usan prostanoides, inhibidores de la fosfodiesterasa o antagonistas de la endotelina [[K8 C2 s. 416]].' },
      { t: 'Para confirmar una presión elevada en la ecocardiografía transtorácica y medir la resistencia vascular pulmonar se necesita un cateterismo cardiaco derecho.', d: true,
        n: 'Verdadero. La ecocardiografía es una prueba de cribado (sensibilidad 97% y especificidad 77% en la HTPP moderada–grave); la RVP se calcula a partir de los datos del catéter [[K8 C2 s. 416]].' }
    ]
  );

  VERI.sorular['kl39b-2'] = soru(
    2,
    'En el trasplante hepático, ¿cuáles de las siguientes afirmaciones sobre la técnica quirúrgica, la derivación venovenosa (DVV) y la reperfusión son correctas?',
    'K8 C2 B60 · Fases quirúrgicas',
    [
      { t: 'En la técnica de piggyback, la vena cava retrohepática del receptor se extirpa junto con el hígado.', d: false,
        n: 'Falso. En la técnica de piggyback se conserva la vena cava retrohepática del receptor [[K8 C2 s. 420]].' },
      { t: 'En el metanálisis de estudios aleatorizados, el uso de la DVV redujo de forma significativa la incidencia de insuficiencia renal.', d: false,
        n: 'Falso. En el metanálisis de tres estudios no hubo diferencias en la insuficiencia renal ni en la necesidad de transfusión de sangre [[K8 C2 s. 422]].' },
      { t: 'El rasgo distintivo del síndrome de posreperfusión es una hipertensión sistémica que se desarrolla horas después de la reperfusión.', d: false,
        n: 'Falso. El rasgo distintivo es la hipotensión sistémica y la hipertensión pulmonar que aparecen en los primeros 5 minutos [[K8 C2 s. 422]].' },
      { t: 'El clampaje cruzado de los segmentos suprahepático e infrahepático de la vena cava inferior puede reducir el retorno venoso aproximadamente un 50%.', d: true,
        n: 'Verdadero. La DVV se utiliza para reducir esta pérdida de precarga [[K8 C2 s. 422]].' },
      { t: 'En previsión del aumento de potasio durante la reperfusión, debe evitarse el tratamiento agresivo de la hipopotasemia.', d: true,
        n: 'Verdadero. La reperfusión eleva el potasio de forma brusca; una reposición agresiva previa aumenta el riesgo de hiperpotasemia [[K8 C2 s. 421–422]].' }
    ]
  );

  VERI.sorular['kl39b-3'] = soru(
    3,
    'En el trasplante hepático, ¿cuáles de las siguientes afirmaciones sobre la hemostasia y la transfusión son correctas?',
    'K8 C2 B60 · Hemostasia y transfusión',
    [
      { t: 'En la fase anhepática, la imposibilidad de producir inhibidor del activador del plasminógeno puede conducir al inicio de la fibrinólisis.', d: true,
        n: 'Verdadero. Sin el inhibidor, el activador tisular del plasminógeno queda sin control [[K8 C2 s. 422]].' },
      { t: 'En la cirrosis, la disminución de la proteína C puede contribuir a conservar la generación de trombina al compensar el descenso de los factores procoagulantes.', d: true,
        n: 'Verdadero. Por este equilibrio, el TP y el TTPa no predicen bien la hemorragia [[K8 C2 s. 418]].' },
      { t: 'En un receptor con trombocitopenia se recomienda la transfusión profiláctica de plaquetas aunque no haya hemorragia.', d: false,
        n: 'Falso. No se recomienda la profilaxis; la transfusión intraoperatoria de plaquetas se asocia a lesión pulmonar aguda, fracaso del injerto a 1 año y aumento de la mortalidad [[K8 C2 s. 423]].' },
      { t: 'La fibrinólisis es más grave después de la reperfusión del injerto.', d: true,
        n: 'Verdadero. Las células endoteliales del injerto liberan activador tisular del plasminógeno y su nivel aumenta de forma brusca [[K8 C2 s. 423]].' },
      { t: 'El factor VII activado recombinante mejora las pruebas de coagulación, pero no se ha demostrado que reduzca la necesidad de transfusión en el trasplante hepático.', d: true,
        n: 'Verdadero. Además, aumenta el riesgo de eventos tromboembólicos arteriales [[K8 C2 s. 422]].' }
    ]
  );
})();
