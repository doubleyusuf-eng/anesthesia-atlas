VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01d-1'] = {
  no: 1, kok: 'Patrón y función en el dolor neuropático', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2016–2019]]',
  onermeler: [
    { t: 'Para diagnosticar un SDRC de tipo 1 se requiere una lesión nerviosa documentada.', d: false, n: 'La lesión nerviosa documentada distingue el tipo 2. [[K7 s. 2017]]' },
    { t: 'En la polineuropatía diabética, la pérdida de propiocepción puede alterar la marcha.', d: true, n: 'La pérdida de sensibilidad profunda puede dificultar la marcha y la de sensibilidad superficial puede dificultar la detección de traumatismos repetidos. [[K7 s. 2017]]' },
    { t: 'Los efectos anticolinérgicos de la desipramina tienden a ser más intensos que los de la amitriptilina.', d: false, n: 'La desipramina, una amina secundaria, puede producir menos efectos adversos anticolinérgicos. [[K7 s. 2016]]' },
    { t: 'En la causalgia, el miedo y el ruido pueden aumentar el dolor.', d: true, n: 'Los estímulos que aumentan el tono simpático pueden agravar el dolor. [[K7 s. 2018]]' },
    { t: 'En el SDRC crónico, la simpatectomía quirúrgica suele dar un alivio permanente.', d: false, n: 'El alivio suele ser transitorio y puede aparecer un nuevo síndrome doloroso. [[K7 s. 2019]]' },
  ],
};
VERI.sorular['ag01d-2'] = {
  no: 2, kok: 'Evolución temporal en el herpes zóster y la cefalea', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2019–2024]]',
  onermeler: [
    { t: 'El dolor del herpes zóster puede comenzar 48–72 h antes de la erupción.', d: true, n: 'El dolor suele aparecer antes de que se vean las vesículas. [[K7 s. 2019]]' },
    { t: 'Está demostrado que las inyecciones epidurales de esteroides previenen la neuralgia posherpética.', d: false, n: 'El efecto protector no está demostrado. [[K7 s. 2020]]' },
    { t: 'En la cefalea en racimos, un solo ataque puede durar 30–120 min.', d: true, n: 'Dentro de un racimo que dura semanas, cada ataque dura 30–120 min. [[K7 s. 2023]]' },
    { t: 'En la migraña clásica, el aura precede a la cefalea.', d: true, n: 'El libro define la migraña clásica por la presencia de un aura previa. [[K7 s. 2022]]' },
    { t: 'En la arteritis temporal, la afectación de la arteria oftálmica amenaza la visión.', d: true, n: 'La progresión de la enfermedad puede conducir a la ceguera. [[K7 s. 2024]]' },
  ],
};
VERI.sorular['ag01d-3'] = {
  no: 3, kok: 'Origen del dolor y vía de tratamiento', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2024–2029]]',
  onermeler: [
    { t: 'El dolor abdominal que no cede con el bloqueo TAP confirma el origen visceral.', d: false, n: 'La ausencia de alivio mientras el anestésico local actúa es compatible con un origen visceral o central. [[K7 s. 2025]]' },
    { t: 'En el paciente con cáncer, un dolor nuevo puede ser independiente del tumor.', d: true, n: 'También se evalúa el dolor agudo o crónico no relacionado con el cáncer. [[K7 s. 2025]]' },
    { t: 'La suspensión brusca de ziconotida intratecal produce un síndrome de abstinencia marcado.', d: false, n: 'No se espera un síndrome de abstinencia marcado tras la suspensión brusca. [[K7 s. 2026]]' },
    { t: 'La absorción enteral insuficiente justifica el tratamiento parenteral.', d: true, n: 'Aunque se pueda tomar el fármaco por vía oral, si la absorción es insuficiente se requiere la vía parenteral. [[K7 s. 2025]]' },
    { t: 'La concentración en sangre de un anticonvulsivo y su eficacia analgésica pueden disociarse.', d: true, n: 'La concentración en sangre terapéutica puede no coincidir con el control del dolor. [[K7 s. 2029]]' },
  ],
};

// Satırın son hücresindeki kaynak işareti aynı ilacın bütün değerlerini kapsar.
function ag01dTablo(baslik, sutunlar, satirlar, sayfa) {
  const satir = ([ilac, ...degerler]) => '<tr><th scope="row">' + ilac + '</th>' +
    degerler.map((deger, i) => '<td data-etiket="' + sutunlar[i + 1] + '">' + deger +
      (i === degerler.length - 1 ? ' [[K7 s. ' + sayfa + ']]' : '') + '</td>').join('') + '</tr>';
  return '<details class="ag01d-tablo"><summary>' + baslik + '</summary><table><thead><tr>' +
    sutunlar.map(ad => '<th scope="col">' + ad + '</th>').join('') + '</tr></thead><tbody>' +
    satirlar.map(satir).join('') + '</tbody></table></details>';
}

const ag01dIlaclar = [
  ag01dTablo('Analgésicos no opioides orales · dosis e intervalo', ['Fármaco y grupo', 'Inicio (h)', 'Dosis única (mg)', 'Intervalo (h)', 'Límite diario (mg)'], [
    ['Aspirina · salicilato', '0,5–1', '500–1000', '4', '3600–6000'],
    ['Diflunisal · salicilato', '1–2', '500–1000', '8–12', '1500'],
    ['Trisalicilato de colina y magnesio', '1–2', '500–1000', '12', '2000–3000'],
    ['Paracetamol · p-aminofenol', '0,5', '500–1000', '4', '1200–4000 (valor de la tabla)'],
    ['Ibuprofeno · derivado del ácido propiónico', '0,5', '400', '4–6', '3200'],
    ['Naproxeno · derivado del ácido propiónico', '1', '250–500', '12', '1500'],
    ['Naproxeno sódico · derivado del ácido propiónico', '1–2', '275–550', '6–8', '1375'],
    ['Indometacina · indol', '0,5', '25–50', '8–12', '150–200'],
    ['Ketorolaco · indol', '0,5–1', '10', '4–6', '40'],
    ['Celecoxib · inhibidor de la COX-2', '3', '100–200', '12', '400'],
  ], 2026),
  ag01dTablo('Opioides orales · comparación de preparados del libro', ['Fármaco', 'Inicio (h)', 'Potencia relativa¹', 'Dosis inicial en la tabla (mg)', 'Intervalo (h)'], [
    ['Codeína', '0,25–1', '20', '30–60', '4'],
    ['Hidromorfona', '0,3–0,5', '0,6', '2–4', '4'],
    ['Hidrocodona²', '0,5–1', '3', '5–7,5', '4–6'],
    ['Oxicodona³', '0,5', '3', '5–10', '6'],
    ['Levorfanol', '1–2', '0,4', '4', '6–8'],
    ['Metadona', '0,5–1', '1', '20', '6–8'],
    ['Propoxifeno⁴', '1–2', '30', '100', '6'],
    ['Tramadol', '1–2', '30', '50', '4–6'],
    ['Solución de morfina⁵', '0,5–1', '1', '10', '3–4'],
    ['Morfina de liberación prolongada⁵ · MS Contin / Oramorph SR', '1', '1', '15', '8–12'],
    ['Morfina de liberación prolongada⁵ · Kadian', '1', '1', '10–20', '12–24'],
    ['Morfina de liberación prolongada⁵ · Avinza', '1', '1', '30', '24'],
  ], 2027).replace('</details>', '<p>¹ La potencia relativa es el encabezado de columna de la tabla de K7. [[K7 s. 2027]] ² Los preparados de hidrocodona listados contienen paracetamol. [[K7 s. 2027]] ³ La oxicodona se asocia a paracetamol o aspirina y ⁴ el propoxifeno, en algunos preparados, a paracetamol. [[K7 s. 2027]] ⁵ El uso principal de los preparados de morfina listados es el dolor oncológico. [[K7 s. 2027]]</p></details>'),
  ag01dTablo('Antidepresivos · recaptación, efectos adversos y dosis', ['Fármaco', 'Inhibición de la recaptación de noradrenalina', 'Inhibición de la recaptación de serotonina', 'Sedación', 'Actividad antimuscarínica', 'Hipotensión ortostática', 'Semivida (h)', 'Dosis diaria (mg)'], [
    ['Amitriptilina', '++', '++++', 'Alta', 'Alta', 'Moderada', '30–40', '25–300'],
    ['Bupropión', '+', '+', 'Baja', 'Baja', 'Baja', '11–14', '300–450'],
    ['Citalopram', '0', '+++', 'Baja', 'Baja', 'Baja', '35', '20–40'],
    ['Clomipramina', '+++', '+++', 'Alta', 'Moderada', 'Moderada', '20–80', '75–300'],
    ['Desipramina', '+++', '0', 'Baja', 'Baja', 'Baja', '12–50', '50–300'],
    ['Doxepina', '+', '++', 'Alta', 'Alta', 'Moderada', '8–24', '75–400'],
    ['Escitalopram', '0', '+++', 'Baja', 'Baja', 'Baja', '27–32', '10–20'],
    ['Fluoxetina', '0', '+++', 'Baja', 'Baja', 'Baja', '160–200', '20–80'],
    ['Imipramina', '++', '+++', 'Moderada', 'Moderada', 'Alta', '6–20', '75–400'],
    ['Nefazodona', '0', '+', 'Baja', 'Baja', 'Baja', '2–4', '300–600'],
    ['Nortriptilina', '++', '+++', 'Moderada', 'Moderada', 'Baja', '15–90', '40–150'],
    ['Paroxetina', '0', '+++', 'Baja', 'Baja', 'Baja', '31', '20–40'],
    ['Sertralina', '0', '+++', 'Baja', 'Baja', 'Baja', '26', '50–200'],
    ['Trazodona', '0', '++', 'Alta', 'Baja', 'Moderada', '3–9', '150–400'],
    ['Venlafaxina', '+', '+++', 'Baja', 'Baja', 'Baja', '5–11', '75–375'],
  ], 2028),
  ag01dTablo('Anticonvulsivos · semivida, dosis y concentración en sangre', ['Fármaco', 'Semivida (h)', 'Dosis diaria (mg)', 'Nivel terapéutico (µg/mL)'], [
    ['Carbamazepina', '10–20', '200–1200', '4–12'],
    ['Clonazepam', '40–30 (orden del libro)', '1–40', '0,01–0,08'],
    ['Gabapentina', '5–7', '900–4000', '>2'],
    ['Lamotrigina', '24', '25–400', '2–20'],
    ['Fenitoína', '22', '200–600', '10–20'],
    ['Pregabalina', '6', '150–600', '2,8–8,2'],
    ['Topiramato', '20–30', '25–200', 'Desconocido'],
    ['Ácido valproico', '6–16', '750–1250', '50–100'],
  ], 2029).replace('</details>', '<p>La concentración en sangre puede no coincidir con la eficacia en el tratamiento del dolor. [[K7 s. 2029]]</p></details>'),
].join('');

const ag01dNav = [
  ['sinir', 'Neuropatía'], ['crps', 'SDRC'], ['zoster', 'Zóster'], ['bas', 'Cefalea'],
  ['yuz', 'Sien y cara'], ['karin', 'Abdomen'], ['kanser', 'Cáncer'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];
const ag01dSekil = (ad, baslik) => '<div class="viz"><div class="viz-head"><h3>' + baslik +
  '</h3></div><div data-viz="ag01d_' + ad + '"></div><p class="viz-cap" aria-live="polite"></p></div>';
SAYFALAR['dersler/agri/01d'] = {
  grup: 'dersler', eyebrow: 'Dolor · Capítulo 1 · Lección 01d',
  baslik: 'Dolor neuropático, herpes zóster, cefalea, dolor abdominal y dolor oncológico',
  lede: '¿Dónde empieza el dolor, cuánto dura y qué signo lo acompaña? Relacione estas tres preguntas con el diagnóstico y la elección del tratamiento.',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${ag01dNav.map(([id, ad]) => '<button type="button" data-scroll="ag01d-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01d-sinir"><h2>Dolor neuropático y neuropatía diabética</h2>
<p class="intro">El dolor ardiente, a veces lancinante, que aparece en ataques suele acompañarse de hiperpatía. [[K7 s. 2016]]</p>
${ag01dSekil('dagilim','Distribución en guante y calcetín en la polineuropatía diabética')}
<p>La neuropatía diabética, la causalgia, el dolor del miembro fantasma y la neuralgia posherpética pueden mostrar este patrón. [[K7 s. 2016]] El ictus, la lesión medular y la esclerosis múltiple también son causas posibles. [[K7 s. 2016]] El dolor oncológico y la lumbalgia crónica pueden tener un componente neuropático marcado. [[K7 s. 2016]]</p>
<p><a href="#/dersler/anatomi/08">Anatomía de las vías del dolor</a> · <a href="#/dersler/agri/01b">Mecanismos del dolor crónico</a></p>
<h3>¿Qué limita el tratamiento?</h3><ul>
<li><b>Elección del fármaco.</b> Un solo método puede ser insuficiente. [[K7 s. 2016]] Entre las opciones están la gabapentina o la pregabalina, los antidepresivos tricíclicos y los inhibidores de la recaptación de serotonina y noradrenalina. [[K7 s. 2016]] También pueden usarse la mexiletina (antiarrítmico), la clonidina (agonista α₂), la lidocaína o la capsaicina tópicas, los antiinflamatorios no esteroideos (AINE) y los opioides. [[K7 s. 2016]]</li>
<li><b>Tolerancia.</b> En los tricíclicos, los efectos anticolinérgicos pueden limitar su uso. [[K7 s. 2016]] Las aminas secundarias (nortriptilina y desipramina) pueden producir efectos anticolinérgicos menos frecuentes o más leves que las terciarias (amitriptilina e imipramina). [[K7 s. 2016]]</li>
<li><b>Intervenciones.</b> En cuadros seleccionados, el bloqueo simpático es eficaz. [[K7 s. 2016]] En el paciente que no tolera otros tratamientos o no responde a ellos, la estimulación medular y, en pacientes seleccionados, los opioides por vía raquídea pueden ser útiles. [[K7 s. 2016]]</li></ul>
<h3>¿Qué nervios están afectados en la diabetes?</h3>
<p>La neuropatía diabética, la causa más frecuente de dolor neuropático, supone una carga de enfermedad y una pérdida de función importantes. [[K7 s. 2017]] La glicación anómala de las proteínas y la microangiopatía debidas a la hiperglucemia crónica pueden participar en la patogenia. [[K7 s. 2017]] La afectación puede ser difusa, simétrica, focal o multifocal, y puede comprometer los nervios sensitivos o motores periféricos, los craneales o los autónomos. [[K7 s. 2017]]</p>
<ul><li><b>Polineuropatía.</b> El patrón más frecuente es el adormecimiento simétrico en guante y calcetín, con parestesias, disestesias y dolor. [[K7 s. 2017]] El dolor es de intensidad variable, a veces intenso y suele aumentar por la noche. [[K7 s. 2017]] La pérdida de propiocepción puede alterar la marcha y el déficit sensitivo puede causar lesiones traumáticas repetidas. [[K7 s. 2017]]</li>
<li><b>Mononeuropatía.</b> Cuando se afecta un solo nervio puede aparecer mano caída, pie caído o parálisis de un par craneal. [[K7 s. 2017]] El inicio suele ser brusco y el cuadro se autolimita en pocas semanas. [[K7 s. 2017]]</li>
<li><b>Afectación autonómica.</b> La diarrea, el retraso del vaciamiento gástrico y el trastorno de la motilidad esofágica son las consecuencias gastrointestinales típicas. [[K7 s. 2017]] La hipotensión ortostática y otros trastornos autonómicos son frecuentes. [[K7 s. 2017]]</li></ul>
<p>La mejora del control glucémico tiene por objetivo frenar la progresión y el tratamiento sintomático, aliviar el dolor. [[K7 s. 2017]] En el dolor moderado–intenso, el paracetamol y los AINE suelen ser ineficaces y los riesgos limitan el uso de opioides. [[K7 s. 2017]] Los coadyuvantes son importantes y la combinación de un antiepiléptico con un antidepresivo tricíclico puede ser especialmente eficaz. [[K7 s. 2017]]</p></section>
<section class="wrap blk ders-sec" id="ag01d-crps"><h2>Síndrome de dolor regional complejo (SDRC)</h2>
<p class="intro">En ambos tipos destacan los signos autonómicos. La diferencia radica en si se ha documentado una lesión nerviosa. [[K7 s. 2017]]</p>
${ag01dSekil('tip','¿Hay lesión nerviosa documentada?')}
<p>El tipo 1 se llamaba antes distrofia simpática refleja y el tipo 2, causalgia. [[K7 s. 2017]] Los hallazgos, los posibles mecanismos y la respuesta al tratamiento son similares. [[K7 s. 2017]] Hay pruebas de que el dolor no depende de la actividad simpática en todos los casos. [[K7 s. 2017–2018]]</p>
<ul><li><b>Claves diagnósticas.</b> El dolor ardiente puede acompañarse de hiperalgesia y alodinia. [[K7 s. 2018]] Busque cambios de la sudoración, del color o de la temperatura de la piel y cambios tróficos de la piel, el pelo y las uñas. [[K7 s. 2018]] La fuerza y el rango de movimiento de la extremidad pueden disminuir. [[K7 s. 2018]]</li>
<li><b>¿A quién afecta?</b> El SDRC, a menudo no reconocido, afecta al menos a 50.000 personas al año solo en EE. UU. [[K7 s. 2018]] Puede aparecer desde la infancia hasta la edad avanzada y puede ser más frecuente en mujeres. [[K7 s. 2018]] El tipo 2 puede desarrollarse también tras lesiones menores; los desencadenantes frecuentes son la cirugía, las fracturas, los aplastamientos y los esguinces. [[K7 s. 2018]]</li>
<li><b>Mecanismo.</b> Probablemente participan conjuntamente el sistema nervioso simpático y el central. [[K7 s. 2018]] Tras la lesión pueden cambiar la inervación cutánea y la sensibilización central y periférica. [[K7 s. 2018]] Los factores genéticos, inflamatorios y psicológicos también pueden contribuir. [[K7 s. 2018]]</li></ul>
<p><b>Causalgia</b> significa «dolor ardiente» y fue descrita por Weir Mitchell en soldados heridos durante la Guerra de Secesión estadounidense. [[K7 s. 2018]] Tras una herida de bala en un nervio grande u otro traumatismo grave, el dolor suele comenzar de inmediato. [[K7 s. 2018]] Se acompaña de alodinia, hiperpatía y trastornos vasomotores y sudomotores. [[K7 s. 2018]] El miedo, la ansiedad, la luz, el ruido y el tacto pueden agravar el dolor al aumentar el tono simpático. [[K7 s. 2018]]</p>
<p>La duración puede ir de días a meses y el dolor puede ser permanente. [[K7 s. 2018]] En el miembro superior se afecta con frecuencia el plexo braquial, sobre todo el nervio mediano, y en el miembro inferior, la porción tibial del nervio ciático. [[K7 s. 2018]]</p>
<h3>En el tratamiento, el objetivo es recuperar el movimiento</h3>
<ul><li><b>Rehabilitación precoz.</b> Algunos pacientes mejoran espontáneamente, pero sin tratamiento el curso puede progresar a una pérdida funcional grave e irreversible. [[K7 s. 2018]] Para evitar la pérdida funcional y psicológica se requiere un abordaje multidisciplinar. [[K7 s. 2018]] El eje de la fisioterapia son el movimiento activo sin carga y los ejercicios de desensibilización. [[K7 s. 2018]]</li>
<li><b>Papel de los bloqueos.</b> El bloqueo simpático y el bloqueo simpaticolítico regional intravenoso facilitan la fisioterapia con una eficacia similar. [[K7 s. 2018]] Los bloqueos pueden mantenerse hasta la mejoría o hasta que la respuesta alcance una meseta; muchos pacientes requieren 3–7 bloqueos. [[K7 s. 2018]] El libro indica una probabilidad de mejoría &gt;90% si el tratamiento empieza en el primer mes de síntomas y señala que la probabilidad disminuye con el retraso. [[K7 s. 2018–2019]]</li>
<li><b>Estimulación.</b> Algunos pacientes se benefician de la estimulación eléctrica nerviosa transcutánea (TENS). [[K7 s. 2019]] La estimulación medular puede ser eficaz en la fase aguda y en la crónica. [[K7 s. 2019]] En la fase aguda se investigan la infusión por catéter epidural tunelizado y las pruebas de estimulación prolongada con un electrodo percutáneo para facilitar la tolerancia a la fisioterapia. [[K7 s. 2019]] Un estimulador periférico colocado quirúrgicamente sobre el nervio grande lesionado puede beneficiar a muchos pacientes. [[K7 s. 2019]]</li>
<li><b>Dolor mantenido por la actividad simpática.</b> Pueden ser útiles la fenoxibenzamina oral (bloqueante α no selectivo) o la prazosina (selectiva α₁). [[K7 s. 2019]] Como puede aparecer hipotensión ortostática, la dosis se aumenta de forma gradual. [[K7 s. 2019]] Los anticonvulsivos y los antidepresivos también pueden ser beneficiosos. [[K7 s. 2019]]</li>
<li><b>Curso refractario.</b> En el caso crónico, la simpatectomía quirúrgica suele dar un alivio transitorio y a veces aparece un síndrome doloroso diferente. [[K7 s. 2019]] En el dolor refractario a fármacos o intervenciones puede obtenerse respuesta con una infusión intravenosa de ketamina bajo monitorización. [[K7 s. 2019]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-zoster"><h2>Herpes zóster y neuralgia posherpética</h2>
<p class="intro">El virus varicela-zóster, que se aloja en los ganglios de la raíz posterior durante la varicela de la infancia, permanece latente y, al reactivarse, produce dolor dermatomal y erupción. [[K7 s. 2019]]</p>
${ag01dSekil('seyir','Del dolor a la fase posterior a la erupción')}
<p>Los dermatomas T3–L3 son los más afectados y las vesículas sobre una base eritematosa suelen acompañarse de dolor intenso. [[K7 s. 2019]] El dolor suele comenzar 48–72 h antes de la erupción, que dura habitualmente 1–2 semanas. [[K7 s. 2019]] Aproximadamente una de cada tres personas padece herpes zóster a lo largo de la vida. [[K7 s. 2019]] Aunque puede aparecer a cualquier edad, es más frecuente en edades avanzadas y en personas inmunodeprimidas, y suele autolimitarse en pacientes sanos menores de 50 años. [[K7 s. 2019]]</p>
<ul><li><b>Fase aguda.</b> El tratamiento de apoyo emplea aciclovir, famciclovir, ganciclovir o valaciclovir por vía oral junto con analgésicos orales. [[K7 s. 2019]] El tratamiento antiviral acorta la duración de la erupción y acelera la curación. [[K7 s. 2019–2020]] En el paciente inmunodeprimido, las vesículas que se extienden fuera del dermatoma sugieren una infección diseminada y requieren aciclovir intravenoso. [[K7 s. 2020]]</li>
<li><b>Una vez resuelta la erupción.</b> La persistencia de un dolor radicular intenso se denomina neuralgia posherpética (NPH). [[K7 s. 2020]] El libro da una frecuencia de aproximadamente el 50% en los pacientes mayores de 50 años. [[K7 s. 2020]] El dolor incapacitante puede durar meses o años y es difícil de tratar. [[K7 s. 2020]]</li>
<li><b>Pruebas sobre la prevención.</b> Es discutible que un corticoide oral en la fase aguda reduzca la NPH y, en la inmunosupresión, puede aumentar el riesgo de diseminación viral. [[K7 s. 2020]] El bloqueo simpático suele reducir de forma notable el dolor agudo, pero su efecto preventivo sobre la NPH es discutible. [[K7 s. 2020]] En algunos estudios, con el bloqueo simpático iniciado en los dos primeros meses tras la erupción, se notificó resolución de la NPH en hasta el 80% de los pacientes. [[K7 s. 2020]] En la NPH establecida, los bloqueos y otros tratamientos suelen ser ineficaces. [[K7 s. 2020]]</li>
<li><b>Control de los síntomas.</b> Los antidepresivos, los anticonvulsivos y la TENS benefician a algunos pacientes. [[K7 s. 2020]] Los tricíclicos pueden ser especialmente eficaces, pero los efectos adversos anticolinérgicos limitan su uso. [[K7 s. 2020]] El parche de lidocaína al 5% aplicado en la zona más dolorosa alivia, probablemente al reducir la sensibilización periférica en los receptores y las terminaciones nerviosas. [[K7 s. 2020]]</li>
<li><b>Capsaicina.</b> La crema o el parche al 8% pueden ser útiles, y el parche de alta concentración se aplica bajo monitorización. [[K7 s. 2020]] Aplicar una crema con una mezcla eutéctica de anestésicos locales (EMLA) una hora antes del parche puede reducir la frecuencia y la intensidad del dolor debido a la capsaicina. [[K7 s. 2020]]</li>
<li><b>Prevención.</b> No está demostrado que el esteroide epidural prevenga la NPH. [[K7 s. 2020]] El libro recomienda con firmeza la vacuna contra el zóster (Shingrix) en personas inmunocompetentes de 50 años o más sin contraindicaciones. [[K7 s. 2020]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-bas"><h2>Cefalea: interprete el patrón de los ataques</h2>
<p class="intro">Casi todo el mundo tiene cefalea y, aunque la mayoría de los ataques no requiere atención médica, siempre deben buscarse los síntomas y signos acompañantes que sugieran una causa grave. [[K7 s. 2020–2021]]</p>
${ag01dSekil('atak','Relacione la localización, la duración y los síntomas acompañantes del ataque')}
<p>Sobre todo en la migraña y la cefalea tensional, los síntomas pueden solaparse. [[K7 s. 2021]]</p>
<details class="ag01d-tablo"><summary>Diagnóstico diferencial de la cefalea</summary><ul>
<li><b>Síndromes clásicos y enfermedades vasculares.</b> Además de la migraña, la cefalea tensional y la cefalea en racimos, considere la arteritis temporal, el ictus y la trombosis venosa. [[K7 s. 2021]]</li>
<li><b>Neuralgias.</b> Puede haber dolor originado en los nervios trigémino, glosofaríngeo u occipital. [[K7 s. 2021]]</li>
<li><b>Causas intracraneales.</b> El tumor, la fuga de líquido cefalorraquídeo, el seudotumor cerebral, la meningitis y el aneurisma forman parte del diagnóstico diferencial. [[K7 s. 2021]]</li>
<li><b>Estructuras vecinas.</b> El glaucoma, la neuritis óptica, la enfermedad sinusal alérgica o bacteriana, la enfermedad de la articulación temporomandibular y las enfermedades dentales pueden presentarse con cefalea. [[K7 s. 2021–2022]]</li>
<li><b>Sustancias y enfermedad sistémica.</b> La ingesta aguda o la abstinencia de sustancias (cafeína, alcohol), las infecciones víricas (por ejemplo, la gripe), bacterianas o fúngicas, la hipoglucemia, la hipoxemia y la hipercapnia son causas posibles. [[K7 s. 2022]]</li>
<li><b>Otras causas.</b> El traumatismo y los estímulos fríos, como tragar líquidos fríos, también pueden producir dolor. [[K7 s. 2022]]</li></ul></details>
<h3>Cefalea tensional</h3><p>El dolor opresivo en banda alrededor de la cabeza suele acompañarse de tensión en los músculos del cuello. [[K7 s. 2022]] Es de localización frontal, temporal u occipital y más a menudo bilateral. [[K7 s. 2022]] Su intensidad aumenta lentamente y fluctúa, y puede durar de horas a días. [[K7 s. 2022]] Puede acompañarse de estrés emocional o depresión. [[K7 s. 2022]] En el tratamiento sintomático se usan AINE, paracetamol o ambos, y los preparados combinados pueden contener cafeína. [[K7 s. 2022]]</p>
<h3>Migraña</h3><p>El dolor pulsátil puede acompañarse de fotofobia, escotomas, náuseas y vómitos. [[K7 s. 2022]] El aura es un síntoma neurológico focal transitorio y puede ser sensitiva, motora, visual u olfativa. [[K7 s. 2022]] En la definición de migraña clásica del libro, el aura precede al dolor; en el tipo de migraña común no hay aura previa. [[K7 s. 2022]]</p>
<p>El ataque dura 4–72 h y suele ser unilateral, aunque también puede haber dolor frontotemporal bilateral. [[K7 s. 2022–2023]] En los niños se afectan ambos sexos por igual, mientras que en los adultos jóvenes es más frecuente en mujeres, y los antecedentes familiares son habituales. [[K7 s. 2023]] Los olores, los alimentos y bebidas como el vino tinto, la menstruación y la falta de sueño pueden desencadenarla, y el sueño suele aliviar el dolor. [[K7 s. 2023]] Pueden participar alteraciones de la función vasomotora, de la función autonómica asociada a los sistemas serotoninérgicos del tronco encefálico y de la función del núcleo del trigémino. [[K7 s. 2023]]</p>
<ul><li><b>Tratamiento rápido del ataque.</b> Las opciones del libro son oxígeno, sumatriptán 6 mg subcutáneo, dihidroergotamina 1 mg intramuscular o subcutánea, lidocaína 100 mg intravenosa, butorfanol nasal 1–2 mg y el bloqueo del ganglio esfenopalatino. [[K7 s. 2023]]</li>
<li><b>Otras vías de administración.</b> El zolmitriptán, el sumatriptán y la dihidroergotamina pueden administrarse en aerosol nasal. [[K7 s. 2023]] Entre los agonistas orales 5-HT₁B/₁D se cuentan almotriptán, frovatriptán, naratriptán, rizatriptán, eletriptán y sumatriptán. [[K7 s. 2023]]</li>
<li><b>Profilaxis.</b> Pueden usarse los β-bloqueantes, los antagonistas del calcio, el ácido valproico, la amitriptilina y las inyecciones de onabotulinumtoxina A. [[K7 s. 2023]] En 2018, la FDA aprobó para el tratamiento preventivo el erenumab, el fremanezumab y el galcanezumab, que actúan sobre la vía del CGRP. [[K7 s. 2023]]</li></ul>
<h3>Cefalea en racimos</h3><p>El dolor periorbitario unilateral, urente o terebrante, puede despertar al paciente. [[K7 s. 2023]] Los ataques, de 30–120 min cada uno, se repiten 1–3 veces al día durante 4–8 semanas. [[K7 s. 2023]] Son frecuentes las remisiones de un año, pero también es posible un curso crónico sin remisión. [[K7 s. 2023]]</p>
<p>El enrojecimiento y el lagrimeo del ojo, la congestión nasal, la ptosis y el síndrome de Horner son los acompañantes clásicos. [[K7 s. 2023]] El 90% de los pacientes son varones. [[K7 s. 2023]] En el ataque pueden usarse oxígeno y el bloqueo esfenopalatino, y en la profilaxis, litio, un ciclo corto de corticoides y verapamilo. [[K7 s. 2023]]</p></section>
<section class="wrap blk ders-sec" id="ag01d-yuz"><h2>¿Dolor sordo en la sien o descarga eléctrica en la cara?</h2>
<p class="intro">En la arteritis temporal el dolor se desarrolla en horas, mientras que en la neuralgia del trigémino un único ataque de dolor dura de segundos a minutos. [[K7 s. 2024]]</p>
${ag01dSekil('yuz','Localización del dolor en la sien, la mejilla y la mandíbula')}
${ag01dSekil('temas','Contacto vascular en la salida del nervio trigémino')}
<ul><li><b>Arteritis temporal.</b> Es una inflamación de las arterias extracraneales y el dolor puede ser unilateral o bilateral. [[K7 s. 2024]] En al menos el 50% de los pacientes se afecta la sien y el cuero cabelludo suele estar sensible. [[K7 s. 2024]] El dolor suele ser sordo, a veces punzante, y puede aumentar por la noche o con el frío. [[K7 s. 2024]] La polimialgia reumática, la fiebre y la pérdida de peso se asocian con frecuencia. [[K7 s. 2024]]</li>
<li><b>Riesgo visual.</b> Aparece sobre todo por encima de los 55 años, la incidencia anual es de aproximadamente 1/10.000 y es algo más frecuente en mujeres. [[K7 s. 2024]] Como la afectación de la arteria oftálmica puede causar ceguera, son importantes el diagnóstico precoz y el tratamiento con esteroides. [[K7 s. 2024]]</li>
<li><b>Neuralgia del trigémino (tic doloroso).</b> Un dolor unilateral similar a una descarga eléctrica, sobre todo en el territorio V2 o V3, puede desencadenarse al tocar un punto concreto. [[K7 s. 2024]] Puede haber espasmo de los músculos faciales. [[K7 s. 2024]] Afecta a personas de mediana edad o de edad avanzada, con una relación mujer/varón de 2/1. [[K7 s. 2024]] <a href="#/dersler/anatomi/06b">Ganglio del trigémino y sus ramas</a></li>
<li><b>Causa y tratamiento.</b> La compresión del nervio por la arteria cerebelosa superior a su salida del tronco encefálico, la esclerosis múltiple y el tumor del ángulo pontocerebeloso son causas frecuentes. [[K7 s. 2024]] La primera opción es la carbamazepina, que conlleva riesgo de agranulocitosis. [[K7 s. 2024]] Si no se tolera una dosis suficiente, puede añadirse sobre todo fenitoína o baclofeno. [[K7 s. 2024]] Si no hay respuesta al fármaco, las opciones son la inyección de glicerol, la ablación por radiofrecuencia, la compresión con balón del ganglio de Gasser y la descompresión microvascular del nervio trigémino. [[K7 s. 2024]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-karin"><h2>En el dolor abdominal crónico, distinga el origen</h2>
<p class="intro">El dolor somatosensorial de la pared abdominal, el dolor visceral y el de origen central pueden responder a tratamientos distintos. [[K7 s. 2024–2025]]</p>
${ag01dSekil('karin','De la respuesta al bloqueo al posible origen')}
<p>El bloqueo epidural diferencial puede aclarar el origen predominante, pero se usa poco por el tiempo que requiere y la dificultad de su interpretación. [[K7 s. 2024]] Cuando se sospecha un origen en la pared abdominal, el bloqueo del plano del músculo transverso del abdomen (TAP) guiado por ecografía puede contribuir al diagnóstico y al tratamiento. [[K7 s. 2024–2025]] <a href="#/dersler/klinik/23h">Anatomía y técnica de los bloqueos de la pared abdominal</a></p>
<ul><li><b>Dolor de origen parietal.</b> El bloqueo del nervio cutáneo abdominal anterior o la inyección en los puntos gatillo de la pared abdominal son otras opciones de tratamiento. [[K7 s. 2025]]</li>
<li><b>Si el TAP no alivia.</b> Si el dolor no cambia mientras dura el efecto del anestésico local, son posibles tanto el origen visceral como el central. [[K7 s. 2025]]</li>
<li><b>Origen visceral.</b> Puede beneficiar el bloqueo celíaco o de los nervios esplácnicos y después puede considerarse la ablación esplácnica por radiofrecuencia. [[K7 s. 2025]]</li>
<li><b>Origen central.</b> Puede obtenerse respuesta con un tratamiento multidisciplinar que incluya asesoramiento y entrenamiento en biorretroalimentación. [[K7 s. 2025]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-kanser"><h2>Dolor oncológico: causa, intensidad y vía de administración</h2>
<p class="intro">El dolor del paciente con cáncer puede deberse al tumor primario, a las metástasis, a la compresión nerviosa, a una infección o a la cirugía, la quimioterapia y la radioterapia. [[K7 s. 2025]]</p>
<table class="tbl"><caption>Escalones de analgésicos orales en el dolor oncológico [[K7 s. 2025]]</caption><thead><tr><th scope="col">Dolor</th><th scope="col">Grupo de fármacos</th><th scope="col">Ejemplos en K7</th></tr></thead><tbody>
<tr><th scope="row">Leve</th><td>No opioide</td><td>Aspirina, paracetamol o AINE [[K7 s. 2025]]</td></tr>
<tr><th scope="row">Moderado</th><td>Opioide «débil»</td><td>Codeína u oxicodona [[K7 s. 2025]]</td></tr>
<tr><th scope="row">Intenso</th><td>Opioide potente</td><td>Morfina o hidromorfona [[K7 s. 2025]]</td></tr></tbody></table>
${ag01dSekil('basamak','¿Cuándo bastan los escalones orales?')}
<p>El dolor también puede deberse a una enfermedad aguda o crónica independiente del cáncer. [[K7 s. 2025]] En la evaluación, considere conjuntamente el tipo y el estadio del tumor, la presencia de metástasis y los tratamientos aplicados. [[K7 s. 2025]] La cirugía, la radioterapia, la quimioterapia y los cuidados paliativos integrales pueden prolongar la supervivencia. [[K7 s. 2029]] Durante la supervivencia puede haber dolor agudo o crónico por causas como la fibrosis por radiación o la neuropatía periférica inducida por la quimioterapia. [[K7 s. 2029]]</p>
<ul><li><b>Escalones orales.</b> La mayor parte del dolor oncológico puede manejarse con analgésicos orales. [[K7 s. 2025]] El libro presenta el enfoque de la OMS así: aspirina, paracetamol o AINE en el dolor leve; codeína u oxicodona en el moderado; morfina o hidromorfona en el intenso. [[K7 s. 2025]]</li>
<li><b>Horario y vía.</b> En la mayoría de los casos el tratamiento se administra a horas regulares y se dispone de un fármaco adicional de acción corta para el dolor irruptivo. [[K7 s. 2025]] Si el dolor es refractario, el paciente no puede tomar medicación por vía oral o la absorción enteral es insuficiente, se requiere tratamiento parenteral. [[K7 s. 2025]]</li>
<li><b>Coadyuvantes.</b> Los antidepresivos y los anticonvulsivos pueden potenciar la analgesia y reducir los efectos adversos debidos a los opioides. [[K7 s. 2025]] <a href="#/dersler/farmakoloji/10a">Receptores opioides y morfina</a></li>
<li><b>Vía intratecal.</b> Los sistemas de administración intratecal de fármacos pueden mejorar la analgesia y, al reducir la necesidad de fármacos orales o intravenosos, aliviar los efectos adversos. [[K7 s. 2025]] Se han investigado diversos agentes y se han usado opioides solos o combinados con otros fármacos. [[K7 s. 2025]]</li>
<li><b>Ziconotida.</b> Como bloqueante directo de los canales de calcio de tipo N, puede ser útil en el dolor refractario o como primera opción. [[K7 s. 2025–2026]] Administrada por vía intratecal, reduce la liberación de sustancia P desde la terminal presináptica del asta posterior de la médula. [[K7 s. 2026]] Las alucinaciones auditivas y el empeoramiento de una depresión o psicosis existentes dependen de la dosis; la suspensión brusca no produce un síndrome de abstinencia marcado. [[K7 s. 2026]]</li>
<li><b>Otras intervenciones.</b> Pueden aplicarse el bloqueo nervioso con anestésico local y esteroide o con solución neurolítica, la ablación por radiofrecuencia y la neuromodulación. [[K7 s. 2029–2030]] Las intervenciones psicológicas, la fisioterapia, la terapia ocupacional y la acupuntura son opciones multidisciplinares. [[K7 s. 2030]]</li></ul>
<h3>Tablas de fármacos</h3><p>Abra el grupo de fármacos que desee comparar. No utilice estas tablas para calcular una conversión de opioides ni una dosis inicial individualizada. Los valores corresponden a las tablas de la edición de 2022 de K7. [[K7 s. 2026–2029]]</p>
<p>El límite máximo de paracetamol que figura en la tabla difiere de la recomendación del texto. [[K7 s. 2026–2030]] <a href="#/dersler/agri/01e">Explicación en el texto del límite de dosis de paracetamol</a></p>
${ag01dIlaclar}
<div class="note plain"><b>Nota del Atlas.</b> La tabla de opioides del libro incluye el propoxifeno entre las opciones. Situación actual: el fármaco se retiró del mercado en Europa y en EE. UU. en 2009–2010 por cardiotoxicidad.</div>
</section>
<section class="wrap blk ders-sec" id="ag01d-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01d-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01d-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Si la erupción del zóster se ha curado pero persiste un dolor radicular intenso en la misma zona, ¿qué diagnóstico considera? [[K7 s. 2020]] ¿Cómo explicaría el objetivo del tratamiento en la fase aguda y sus opciones actuales?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Ordeno cronológicamente el dolor previo a la erupción, la fase vesiculosa y el dolor radicular que persiste tras la erupción. [[K7 s. 2019–2020]]</li>
<li>En el zóster agudo proporciono analgesia y, con el tratamiento antiviral, busco acortar la duración de la erupción. [[K7 s. 2019–2020]] Si hay diseminación fuera del dermatoma en una persona inmunodeprimida, se requiere aciclovir intravenoso. [[K7 s. 2020]]</li>
<li>El dolor que persiste tras la erupción es compatible con NPH y, en la neuralgia establecida, el beneficio del bloqueo simpático suele ser limitado. [[K7 s. 2020]]</li>
<li>Valoro el parche de lidocaína al 5% en la zona más dolorosa, un anticonvulsivo, un antidepresivo o la TENS. [[K7 s. 2020]] El parche de capsaicina al 8% requiere monitorización. [[K7 s. 2020]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Sitúe la erupción en el centro de la línea de tiempo y marque el dolor previo de 48–72 h, la erupción de 1–2 semanas y el posible periodo de NPH. [[K7 s. 2019–2020]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>En el zóster agudo, ¿en qué difieren las pruebas sobre la eficacia del bloqueo simpático para aliviar el dolor y para prevenir la NPH? [[K7 s. 2020]]</li><li>¿Cuándo y con qué fin puede aplicarse EMLA antes del parche de capsaicina? [[K7 s. 2020]]</li><li>¿A quiénes recomienda vacunar el libro según la edad y el estado inmunitario? [[K7 s. 2020]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="ag01d-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la neuropatía diabética, la distribución ayuda a determinar la pérdida funcional; en el SDRC, la lesión nerviosa documentada ayuda a determinar el tipo de síndrome. [[K7 s. 2017]]</li>
<li>En el zóster, al remitir la erupción puede persistir el dolor radicular y la NPH establecida es difícil de tratar. [[K7 s. 2020]]</li>
<li>En la cefalea, la duración del ataque y los síntomas acompañantes orientan el diagnóstico diferencial; en la arteritis temporal, la pérdida visual hace importante el tratamiento precoz. [[K7 s. 2022–2024]]</li>
<li>En el dolor abdominal que no cede con el bloqueo TAP se consideran tanto el origen visceral como el central. [[K7 s. 2025]]</li>
<li>En el dolor oncológico, complete la analgesia regular con un fármaco de acción corta para el dolor irruptivo. [[K7 s. 2025]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01d"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/agri/01c">← Síndromes de atrapamiento, dolor miofascial, fibromialgia y lumbalgia</a><a href="#/dersler/agri/01e">Siguiente: Tratamiento farmacológico del dolor crónico →</a></nav></section>`,
};
