VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kagit = 'Paper B · Anestesia clínica';
  const ref = (n) => '[[L04 s. ' + n + ']]';
  function oner(kod, drc, sayfa, metin) {
    return `<li><strong>${kod}</strong> <span class="lt06-derece">${drc}</span> ${metin} ${ref(sayfa)}</li>`;
  }
  function sekil(ad, baslik, cap) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt06_${ad}"></div><p class="viz-cap"></p><p class="viz-foot">${cap}</p></div>`;
  }
  const nav = [
    ['anemi','Anemia y principios de 2017'], ['antitrombotik','Antitrombóticos'], ['komorbid','Comorbilidad y trastornos hereditarios'],
    ['kalp-ort','Cirugía cardiaca y ortopédica'], ['visseral-gis','Cirugía visceral, hemorragia digestiva y ginecología'], ['obst-masif','Obstetricia y hemorragia masiva'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
  ];

  SAYFALAR['dersler/literatur/06'] = {
    grup: 'dersler',
    eyebrow: 'Literatura actual · ESAIC · 2023',
    baslik: 'ESAIC 2023: manejo de la hemorragia perioperatoria grave',
    lede: '16 grupos de recomendaciones sistemáticas, desde la anemia preoperatoria y los antitrombóticos hasta el tratamiento dirigido de la coagulación, y 4 principios mantenidos. [[L04 s. 1, 5–10]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad]) => `<button type="button" data-scroll="lt06-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt06-anemi"><h2>Anemia preoperatoria y principios de 2017 reconfirmados</h2>
<aside class="note"><b>Ficha de la guía.</b> La segunda actualización de 2022, elaborada por Kietaibl, Ahmed, Afshari y colaboradores en nombre de la Sociedad Europea de Anestesiología y Cuidados Intensivos (ESAIC), se publicó en 2023 en la revista <i>European Journal of Anaesthesiology</i> (40, 226–304). [[L04 s. 1]] Abarca a adultos y niños sometidos a cirugía electiva o (semi)urgente, excluidos los pacientes con trauma, y a gestantes con riesgo de hemorragia periparto; según la definición de 2017, la hemorragia grave es la pérdida de más del 20% de la volemia periprocedimiento. [[L04 s. 2]] En el sistema GRADE, 1 indica una recomendación fuerte y 2 una débil; A indica evidencia alta, B moderada y C baja (las letras sin grado son declaraciones clínicas). [[L04 s. 4]] Tras cribar 137.999 registros, se obtuvieron a partir de 5.131 estudios 16 grupos de recomendaciones nuevas o actualizadas (R1–R16) y 4 grupos de principios mantenidos de 2017 (G1–G4); en la votación Delphi, el 97% de los 253 enunciados de la guía alcanzó un consenso fuerte (&gt;90%) y el 3% restante, un consenso del 75–90%. [[L04 s. 1, 4, 11]]</aside>

<ul>
<li>En la cirugía mayor electiva no oncológica, la intervención se aplaza hasta corregir la anemia (1A). [[L04 s. 5]]</li>
<li>Entre los principios mantenidos figuran la anamnesis hemorrágica estructurada, la intervención guiada por pruebas viscoelásticas y el logro de la normotermia. [[L04 s. 10]]</li>
</ul>
${sekil('anemi', '¿Cuánto tiempo se reserva para tratar la anemia?', 'Los extremos de las líneas indican el tiempo mínimo y máximo recomendados (2C). [[L04 s. 5]]')}

<h3>R1 · Pacientes con anemia preoperatoria</h3>
<ul class="lt06-liste">
${oner('R1.1', 'A', 5, 'En adultos y niños, la anemia preoperatoria es un fuerte predictor de transfusión de sangre perioperatoria y se asocia a eventos adversos.')}
${oner('R1.2', '1B', 5, 'Se recomienda evaluar la anemia en los pacientes con riesgo hemorrágico con la antelación suficiente a la cirugía para dejar tiempo a corregirla cuando sea necesario.')}
${oner('R1.3', '2C', 5, 'Se recomienda reservar 1–2 semanas tras la estimulación parenteral de la eritropoyesis en la anemia no complicada, y 3–8 semanas para la corrección oral de la anemia ferropénica (AF) y las causas complejas.')}
${oner('R1.4', '1A', 5, 'En pacientes sin cáncer con anemia preoperatoria y cirugía mayor electiva programada, se recomienda aplazar la cirugía hasta corregir la anemia.')}
${oner('R1.5', '1C', 5, 'Si hay anemia preoperatoria, se recomienda determinar su causa (déficit de hierro, insuficiencia renal o inflamación).')}
${oner('R1.6', '1C', 5, 'Se recomienda definir un algoritmo hospitalario para el diagnóstico diferencial completo de la anemia preoperatoria.')}
${oner('R1.7', '1A', 5, 'Se recomienda tratar la anemia ferropénica con suplementos de hierro dosificados según el peso corporal, teniendo en cuenta las contraindicaciones.')}
${oner('R1.8', '1C', 5, 'Se recomienda el hierro intravenoso con preferencia sobre el oral.')}
${oner('R1.9', '2A', 5, 'Si hay anemia preoperatoria y se han descartado y tratado otras causas (trastornos autoinmunes, disfunción de la médula ósea, déficits nutricionales), se recomiendan los agentes estimulantes de la eritropoyesis (AEE).')}
${oner('R1.10', '1C', 5, 'Se recomienda no transfundir concentrados de hematíes (CH) antes de la cirugía para enmascarar una anemia preoperatoria leve o moderada.')}
${oner('R1.11', '2C', 5, 'Puede considerarse la transfusión de CH en la anemia preoperatoria que no se corrige con un tratamiento hematológico completo.')}
${oner('R1.12', 'C', 5, 'La monitorización no invasiva de la hemoglobina al indicar la cirugía o en una fase temprana de la evaluación preanestésica en consulta puede acelerar la detección y el tratamiento de la anemia preoperatoria.')}
${oner('R1.13', '2C', 5, 'Si se realiza donación autóloga, se recomienda el tratamiento simultáneo con hierro y/o AEE para evitar la anemia preoperatoria y el aumento del total de transfusiones.')}
</ul>

<h3>G1–G4 · Principios reconfirmados de la guía de 2017</h3>
<ul class="lt06-liste">
${oner('G1.1', 'G1', 10, 'Antes de la cirugía o del procedimiento debe usarse una entrevista estructurada con el paciente o un cuestionario estándar, que incluya los antecedentes hemorrágicos clínicos y familiares y información detallada sobre la medicación.')}
${oner('G1.2', 'G1', 10, 'En la cirugía electiva, los cuestionarios estándar sobre antecedentes hemorrágicos y uso de medicamentos se prefieren a las pruebas de cribado convencionales, como el TTPa, el INR y el recuento de plaquetas sistemáticos.')}
${oner('G1.3', 'G1', 10, 'Para guiar la intervención hemostática individual en la hemorragia perioperatoria se recomiendan algoritmos con umbrales predefinidos e intervención dirigida basados en pruebas viscoelásticas de hemostasia.')}
${oner('G1.4', 'G1', 10, 'Si no se dispone de pruebas viscoelásticas, deben usarse algoritmos de intervención con umbrales predefinidos basados en las pruebas de coagulación convencionales.')}
${oner('G1.5', 'G1', 10, 'La prueba de función plaquetaria preoperatoria solo se recomienda ante antecedentes hemorrágicos positivos y para detectar una disminución de la función plaquetaria por enfermedades o por antiagregantes.')}
${oner('G1.6', 'G1', 10, 'El tiempo de hemorragia depende de muchas variables y no es útil para clasificar el riesgo hemorrágico.')}
${oner('G2.1', 'G2', 10, 'Debe mantenerse la normotermia perioperatoria, pues reduce la pérdida de sangre y la necesidad de transfusión.')}
${oner('G2.2', 'G2', 10, 'En el tratamiento de la coagulopatía acidótica debe mantenerse la corrección del pH, aunque por sí sola no corrija de inmediato la coagulopatía; el factor VII activado recombinante (rFVIIa) solo debe considerarse junto con la corrección del pH.')}
${oner('G2.3', 'G2', 10, 'En la transfusión masiva, si el calcio está bajo debe administrarse calcio para mantener la normocalcemia (&gt;0,9 mmol/L); los déficits de factores del plasma deben tratarse de forma temprana y dirigida.')}
${oner('G2.4', 'G2', 10, 'En los pacientes de cirugía electiva que sangran, se recomienda no administrar suplementos de antitrombina.')}
${oner('G3.1', 'G3', 10, 'Deben aplicarse sistemas nacionales de calidad en hemovigilancia, una estrategia transfusional restrictiva (la transfusión alogénica aumenta el riesgo de infección nosocomial), la política de primero en entrar, primero en salir para los CH, la leucorreducción y los PNT para identificar al paciente y actuar ante reacciones transfusionales.')}
${oner('G3.2', 'G3', 10, 'Se recomiendan la inactivación de patógenos en el plasma fresco congelado (PFC) y las plaquetas, la política de donantes solo varones en los productos con plasma para prevenir el TRALI, y la irradiación de todos los CH, plaquetas y leucocitos en receptores de riesgo, incluidas las donaciones de familiares de 1.er–2.º grado.')}
${oner('G3.3', 'G3', 10, 'La transfusión de plasma por sí sola no basta para corregir la hipofibrinogenemia; se desaconseja el uso indiscriminado de plasma, así como su transfusión para corregir una elevación leve o moderada del INR antes del procedimiento o para reponer volumen.')}
${oner('G4.1', 'G4', 10, 'Se recomienda la formación y capacitación estructuradas del personal.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-antitrombotik"><h2>R2 · Antiagregantes, heparina/AVK y anticoagulantes orales directos</h2>
<ul>
<li>La decisión de suspender el antiagregante depende del fármaco, del riesgo hemorrágico y de los antecedentes de stent. [[L04 s. 5]]</li>
<li>Cuando la coagulopatía asociada a los AVK contribuye a la hemorragia, se recomienda CCP de cuatro factores junto con vitamina K IV (1B). [[L04 s. 6]]</li>
</ul>
${sekil('antitrombotik', '¿Cuántos días se dejan entre la última dosis de dabigatrán y el procedimiento?', 'El árbol abarca a los pacientes con un procedimiento de riesgo hemorrágico moderado o alto y un aclaramiento de creatinina de al menos 30 mL/min (1C). [[L04 s. 6]]')}

<h3>Fármacos antiagregantes</h3>
<ul class="lt06-liste">
${oner('R2.1', '1C', 5, 'Se recomienda mantener en el perioperatorio la aspirina prescrita para prevención secundaria en la mayoría de las situaciones quirúrgicas, en especial en la cirugía cardiaca.')}
${oner('R2.2', '1B', 5, 'Cuando se prescribe como prevención primaria, se recomienda suspender la aspirina antes de la cirugía.')}
${oner('R2.3', '1C', 5, 'Si se plantea suspender la aspirina antes de la cirugía, deben esperarse 3 días entre la última dosis y el procedimiento; en procedimientos de alto riesgo hemorrágico puede considerarse una suspensión más larga (5 días).')}
${oner('R2.4', '1B', 5, 'En pacientes con factores de riesgo vascular que no tomaban antiagregantes, se recomienda no iniciar aspirina antes de la cirugía (salvo en la endarterectomía carotídea).')}
${oner('R2.5', '1B', 5, 'En quienes toman aspirina de forma crónica como prevención secundaria (salvo portadores de stent coronario), puede suspenderse en procedimientos de riesgo hemorrágico muy alto, pero debe mantenerse en los de riesgo hemorrágico bajo y moderado.')}
${oner('R2.6', '2C', 5, 'Para reducir las complicaciones hemorrágicas posoperatorias, deben sopesarse con cuidado el momento y la dosis del primer anticoagulante tras el procedimiento y el momento de reiniciar la aspirina.')}
${oner('R2.7', '2C', 5, 'En la hemorragia intraoperatoria o posoperatoria que se atribuya a la aspirina (p. ej., en neurocirugía), en adultos puede considerarse la transfusión de plaquetas a dosis de 0,7 × 10¹¹ por 10 kg de peso corporal.')}
${oner('R2.8', '1A', 5, 'Salvo que el riesgo de hemorragia quirúrgica potencialmente mortal sea inaceptablemente alto, se recomienda mantener la aspirina al menos 4 semanas tras la implantación de un stent metálico no recubierto y 3–12 meses tras la de un stent farmacoactivo.')}
${oner('R2.9', '2A', 5, 'Debe considerarse mantener el inhibidor de P2Y12 al menos 4 semanas tras la implantación de un stent metálico no recubierto y 3–6 meses tras la de un stent farmacoactivo (salvo riesgo hemorrágico inaceptable).')}
${oner('R2.10', '2B', 5, 'Si no hay alto riesgo de eventos isquémicos, y si es clínicamente posible, debe considerarse aplazar la cirugía al menos 5 días tras suspender ticagrelor y clopidogrel, y 7 días en el caso de prasugrel.')}
${oner('R2.11', '1C', 5, 'Para prevenir la activación plaquetaria y los eventos isquémicos, se recomienda reiniciar el tratamiento antiagregante lo antes posible tras la cirugía.')}
${oner('R2.12', '2C', 5, 'Debido al mayor riesgo trombótico, los inhibidores de P2Y12 que hayan debido suspenderse en el perioperatorio deben reiniciarse pronto con el mismo fármaco, si es posible en 24–72 horas (no hay recomendación sobre la dosis de carga).')}
${oner('R2.13', '1C', 5, 'En pacientes con doble antiagregación se desaconseja el uso perioperatorio de AINE; el uso de coxibs es posible.')}
${oner('R2.14', '1C', 5, 'En la cirugía urgente y semiurgente, el equipo multidisciplinar debe decidir en una reunión si se utilizan antiagregantes.')}
${oner('R2.15', '1A', 5, 'La cirugía electiva no cardiaca debe aplazarse hasta completar el ciclo íntegro de doble antiagregación.')}
${oner('R2.16', '2C', 5, 'Se recomienda realizar la cirugía urgente o semiurgente, si es posible, con aspirina/clopidogrel o aspirina/prasugrel y, como mínimo, con aspirina sola.')}
${oner('R2.17', '2C', 5, 'En la hemorragia perioperatoria por clopidogrel o prasugrel puede considerarse la transfusión de plaquetas a una dosis mayor que la empleada para neutralizar la aspirina.')}
${oner('R2.18', 'C', 5, 'Si se ha tomado ticagrelor en las últimas 12 horas, la transfusión de plaquetas puede resultar ineficaz si la hemorragia se debe a este fármaco.')}
${oner('R2.19', '2C', 5, 'En pacientes con alto riesgo trombótico en doble antiagregación, si el equipo considera inaceptable suspender el inhibidor de P2Y12, puede considerarse la terapia puente con cangrelor, de acción ultracorta, o con inhibidores de GPIIbIIIa de acción corta.')}
</ul>

<h3>Heparina, fondaparinux, AVK y ACOD</h3>
<ul class="lt06-liste">
${oner('R2.20', '1A', 5, 'En la hemorragia grave por HNF intravenosa se recomienda 1 mg de protamina IV por cada 100 UI de HNF administradas en las 2–3 horas previas.')}
${oner('R2.21', '2C', 5, 'En la hemorragia por HNF subcutánea que no responde a una dosis única de protamina IV, puede considerarse una perfusión continua de protamina IV guiada por la actividad anti-Xa (o por el TTPa si no se dispone de esa determinación); en la hemorragia por HBPM subcutánea, puede considerarse administrar 1 mg de protamina IV por cada 100 unidades anti-FXa (si no responde, medir anti-Xa); en la hemorragia por fondaparinux subcutáneo puede considerarse el rFVIIa fuera de indicación.')}
${oner('R2.22', '1C', 5, 'En procedimientos de bajo riesgo hemorrágico (cirugía cutánea, dental u oral, endoscopia digestiva con biopsia pero sin polipectomía, y la mayoría de las cirugías oculares, como la de cámara anterior/catarata) no deben suspenderse los AVK.')}
${oner('R2.23', '1C', 5, 'En pacientes con riesgo trombótico bajo, moderado y alto, en los procedimientos que exigen INR &lt;1,5 deben esperarse 3–5 días desde la última dosis de AVK hasta el procedimiento; si el día antes de la cirugía el INR es &gt;1,5, se recomiendan 5 mg de vitamina K oral.')}
${oner('R2.24', '2C', 6, 'En pacientes con riesgo trombótico bajo, moderado y alto se desaconseja la terapia puente de los AVK con HBPM o HNF; los casos de riesgo alto muy específicos se valoran de forma individual.')}
${oner('R2.25', '1C', 6, 'En los pacientes que tomaban AVK antes de la cirugía, debe reanudarse el tratamiento en las 24 horas posteriores al procedimiento y administrarse HBPM a dosis profiláctica hasta alcanzar el INR objetivo en dos mediciones consecutivas; en casos seleccionados que no pueden tomar fármacos orales, puede iniciarse terapia puente posoperatoria con HBPM a dosis terapéutica a las 48–72 horas, una vez lograda la hemostasia.')}
${oner('R2.26', '1B', 6, 'En el paciente con AVK que va a someterse a un procedimiento urgente de riesgo hemorrágico moderado–alto, debe medirse el INR al ingreso y, para revertir el efecto de los AVK, administrarse CCP de cuatro factores (25 UI de FIX/kg al inicio con INR 4) en lugar de plasma.')}
${oner('R2.27', '1B', 6, 'Cuando la coagulopatía por AVK contribuye a la hemorragia, se recomiendan 25–50 UI de FIX/kg de CCP de cuatro factores más 5–10 mg de vitamina K IV; si no hay CCP, 15–20 mL/kg de plasma + 5–10 mg de vitamina K IV (1C).')}
${oner('R2.28', '1B', 6, 'En pacientes en tratamiento con ACOD con cirugía programada debe evaluarse el aclaramiento de creatinina.')}
${oner('R2.29', '2C', 6, 'En procedimientos de bajo riesgo hemorrágico (cirugía cutánea o dental, endoscopia sin polipectomía, la mayoría de las cirugías oftálmicas), los ACOD pueden administrarse hasta el día anterior a la cirugía.')}
${oner('R2.30', '1C', 6, 'En procedimientos de riesgo hemorrágico moderado y alto, rivaroxabán, apixabán y edoxabán se suspenden durante 3 días a partir de la última dosis con un aclaramiento de creatinina de Cockcroft–Gault &gt;30 mL/min; dabigatrán, 3 días si es &gt;50 mL/min y 5 días si es de 30–50 mL/min; en ninguno se recomienda terapia puente.')}
${oner('R2.31', '2C', 6, 'En la hemorragia grave por dabigatrán, puede considerarse el antídoto específico (idarucizumab); en la hemorragia por fármacos anti-Xa puede considerarse en primer lugar el CCP (25 UI/kg) en lugar de andexanet alfa.')}
${oner('R2.32', '2C', 6, 'En procedimientos de bajo riesgo, los ACOD se reinician unas 6 horas después de lograda la hemostasia, sin dar HBPM; en los de riesgo moderado/alto, cuando es necesario se administra HBPM o un ACOD a dosis profilácticas en el posoperatorio y se vuelve a la dosis terapéutica completa de ACOD en ≤72 horas, una vez lograda la hemostasia quirúrgica.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-komorbid"><h2>R3–R6 · Comorbilidades hemostáticas, fármacos, trastornos hereditarios y pacientes críticos</h2>
<ul>
<li>En la cirrosis, una prolongación leve o moderada del TP/INR no predice de forma fiable la hemorragia durante el procedimiento. [[L04 s. 6]]</li>
<li>En la coagulopatía por COVID-19 se recomienda evitar la cirugía mayor electiva (1C). [[L04 s. 6]]</li>
</ul>
${sekil('komorbid', 'Hemofilia A y B en hemorragia mayor o cirugía', 'En un trastorno hemorrágico hereditario, el tratamiento se planifica con el hematólogo, preferentemente en un centro con experiencia (1B). [[L04 s. 6]]')}

<h3>R3–R4 · Uremia, hepatopatía y medicación habitual</h3>
<ul class="lt06-liste">
${oner('R3.1', '2C', 6, 'En pacientes urémicos, las pruebas de función plaquetaria en el punto de atención y el tiempo de hemorragia no sirven para predecir el riesgo hemorrágico antes de un procedimiento invasivo; en urémicos de alto riesgo puede considerarse la desmopresina para reducir la hemorragia, y los estrógenos conjugados en la disfunción plaquetaria.')}
${oner('R3.2', 'C', 6, 'En la hepatopatía crónica estable la hemostasia puede estar equilibrada aunque las pruebas estándar estén alteradas; una prolongación leve o moderada del TP/INR y una trombocitopenia moderada antes del procedimiento no predicen hemorragia.')}
${oner('R3.3', '2C', 6, 'En la hepatopatía avanzada debe evaluarse el nivel de fibrinógeno antes de un procedimiento invasivo.')}
${oner('R3.4', '1C', 6, 'En los pacientes cirróticos que se someten a un procedimiento invasivo, se recomienda guiar el tratamiento con pruebas viscoelásticas para reducir la transfusión de hemoderivados alogénicos.')}
${oner('R3.5', '2B', 6, 'En cirróticos con trombocitopenia grave y un procedimiento de alto riesgo hemorrágico, pueden considerarse los agonistas del receptor de trombopoyetina (avatrombopag o lusutrombopag).')}
${oner('R3.6', '1C', 6, 'Los pacientes con hepatopatía crónica no están autoanticoagulados; se recomienda una estrategia individualizada de tromboprofilaxis.')}
${oner('R3.7', '1C', 6, 'En la insuficiencia hepática aguda, un INR alto no predice el riesgo hemorrágico (C); salvo para colocar un monitor de presión intracraneal, no debe corregirse un INR moderadamente alto antes de procedimientos invasivos.')}
${oner('R4.1', '2B/2C', 6, 'El manejo perioperatorio de los inhibidores selectivos de la recaptación de serotonina (ISRS · 2B) y de los antiepilépticos que pueden aumentar la hemorragia, como el ácido valproico (2C), debe individualizarse.')}
${oner('R4.2', '1B', 6, 'No se recomienda suspender los extractos de Ginkgo biloba antes de la cirugía.')}
</ul>

<h3>R5 · Trastornos hemorrágicos hereditarios</h3>
<ul class="lt06-liste">
${oner('R5.1', '2B/1B', 6, 'Ante un trastorno hemorrágico hereditario sospechado o confirmado, se recomiendan herramientas de evaluación hemorrágica para determinar el riesgo (2B); los pacientes deben tratarse preferentemente en centros especializados en coagulopatías, en colaboración con el hematólogo (1B).')}
${oner('R5.2', '2C', 6, 'Se recomienda una corrección hemostática preoperatoria individualizada según el tipo de trastorno, la cirugía y el fenotipo hemorrágico.')}
${oner('R5.3', '1C', 6, 'En la hemorragia/cirugía mayor con enfermedad de von Willebrand (EvW) o hemofilia A y B se recomienda la reposición con concentrados de factores derivados del plasma o recombinantes; en la hemofilia con inhibidor se considera el rFVIIa o los CCP activados (2C).')}
${oner('R5.4', '1C', 6, 'En los trastornos plaquetarios hereditarios se desaconseja la transfusión perioperatoria sistemática de plaquetas.')}
${oner('R5.5', '2C/2B', 6, 'En la hemorragia/cirugía menor con EvW o hemofilia A leve, tras una dosis de prueba y si no hay contraindicaciones, se recomienda la desmopresina como primera opción (2C); se recomiendan además antifibrinolíticos en la hemofilia/EvW (2B) y, antifibrinolíticos en monoterapia para procedimientos menores en mucosas o dientes y para los trastornos plaquetarios (2C).')}
${oner('R5.6', '2C', 6, 'En pacientes con trombastenia de Glanzmann sometidos a cirugía y en la hemorragia perioperatoria por déficit hereditario de factor VII se recomienda el rFVIIa.')}
</ul>

<h3>R6 · Enfermedad crítica, coagulopatía por COVID-19 y fase de recuperación</h3>
<ul class="lt06-liste">
${oner('R6.1', '1C', 6, 'En pacientes con coagulopatía por COVID-19 se recomienda no realizar cirugía mayor electiva.')}
${oner('R6.2', '2C', '6–7', 'En un paciente con coagulopatía por COVID-19 y cirugía (semi)urgente debe evitarse el ácido tranexámico (ATX) profiláctico; en la hemorragia por coagulopatía adquirida debe aplicarse tratamiento procoagulante dirigido por objetivos con ayuda de pruebas viscoelásticas, evitando la sobrecorrección.')}
${oner('R6.3', '2C', 7, 'En pacientes ingresados en la UCI por COVID-19 se recomienda monitorizar en el perioperatorio la HBPM utilizada como anticoagulante estándar; si hay hemorragia clínica y la actividad anti-Xa es &gt;0,3 UI/mL, puede considerarse revertirla con protamina.')}
${oner('R6.4', '2C/1C', 7, 'En la COVID-19 también se sigue una estrategia restrictiva de transfusión de CH (2C); en los recuperados asintomáticos rigen los principios generales (2C); la tromboprofilaxis posoperatoria se da lo antes posible (1C).')}
${oner('R6.5', '1C/2C', '7, 11', 'En la enfermedad crítica se recomienda una estrategia restrictiva de transfusión de CH, plasma y plaquetas (1C); ante una hemorragia persistente se aplica un algoritmo dirigido con laboratorio + pruebas viscoelásticas (2C); ante una hemorragia sin respuesta o un defecto de cicatrización se vigila el FXIII y se corrige su déficit (2C; el umbral del 60% se eliminó en el Delphi); cuando se suprime la fibrinólisis, se restringe el uso de ATX (2C); y cuando predomina el riesgo tromboembólico, la tromboprofilaxis se inicia de inmediato (1C).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-kalp-ort"><h2>R7–R8 · Cirugía cardiovascular y ortopédica</h2>
<ul>
<li>En la cirugía cardiaca mayor se recomienda recuperar los hematíes del propio paciente (1B). [[L04 s. 7]]</li>
<li>En la cirugía ortopédica mayor con riesgo hemorrágico significativo se recomienda ácido tranexámico profiláctico (1A). [[L04 s. 7]]</li>
</ul>
${sekil('kalp_ort', 'Clavo y trazo de fractura en una fractura trocantérea', 'El corte frontal muestra la relación del clavo intramedular proximal con el trazo de fractura. [[L04 s. 7]]')}

<h3>R7 · Cirugía cardiovascular</h3>
<ul class="lt06-liste">
${oner('R7.1', 'B', 7, 'Suspender la aspirina antes de la cirugía puede aumentar el riesgo de trombosis coronaria, mientras que mantenerla aumenta el riesgo hemorrágico; del mismo modo, suspender el inhibidor de P2Y12 aumenta el riesgo de trombosis, mientras que continuar el clopidogrel aumenta la hemorragia.')}
${oner('R7.2', '2B/B', 7, 'En pacientes con doble antiagregación plaquetaria (DAPT), puede considerarse aplazar la cirugía cardiaca no urgente ≥5 días tras suspender ticagrelor/clopidogrel y 7 días tras prasugrel (2B); en quienes han tomado un inhibidor de P2Y12 recientemente, puede considerarse la prueba de función plaquetaria para decidir el momento (B).')}
${oner('R7.3', '1A/2B', 7, 'No se recomienda la terapia puente de los antiagregantes orales con HBPM (1A); con alto riesgo isquémico puede considerarse la terapia puente del inhibidor de P2Y12 con inhibidores de la GP IIb/IIIa o cangrelor (2B). Iniciar aspirina/inhibidor de P2Y12 en el posoperatorio temprano es posible sin aumentar el riesgo hemorrágico (2C).')}
${oner('R7.4', '1B/2C', 7, 'Antes de la circulación extracorpórea (CEC), para reducir la pérdida de sangre posoperatoria y la transfusión, se recomienda ATX profiláctico IV a dosis bajas (o, si no está disponible, ácido ε-aminocaproico) (1B); si el ATX sistémico está contraindicado (p. ej., convulsiones refractarias), se recomienda ATX tópico (2C).')}
${oner('R7.5', '2B', 7, 'Al salir de la CEC, se recomienda monitorizar la heparina para evitar que la relación de dosis protamina/heparina supere 1.')}
${oner('R7.6', '1B', 7, 'Si la hemorragia se acompaña de hipofibrinogenemia (déficit de fibrinógeno funcional en las pruebas viscoelásticas o fibrinógeno plasmático medido por el método de Clauss ≤1,5 g/L), se recomienda concentrado de fibrinógeno o crioprecipitado; si hay signos de déficit de factores (pruebas viscoelásticas o cociente de TP alto), se recomienda CCP en lugar de PFC.')}
${oner('R7.7', '2B', 7, 'En las hemorragias resistentes al tratamiento hemostático convencional, puede considerarse el rFVIIa sopesando el riesgo de trombosis.')}
${oner('R7.8', '1B/2C', 7, 'En la coagulopatía de la cirugía cardiaca se recomiendan algoritmos hemostáticos estandarizados con criterios predefinidos para intervenir (1B), en lugar de decidir a criterio del clínico, y se prefieren las pruebas hemostáticas a pie de cama a las convencionales (2C).')}
${oner('R7.9', '2C/1B', '7, 11', 'En pacientes con CEC sometidos a cirugía cardiaca/aórtica urgente bajo ticagrelor o rivaroxabán puede considerarse la hemoadsorción complementaria (2C · la frase sobre la hemoadsorción de citocinas en ECMO se eliminó en el Delphi). Se recomiendan la hemodilución normovolémica aguda con Hb inicial normal/alta (2C) y el rescate celular en la cirugía cardiaca mayor (1B); se desaconseja la plasmaféresis intraoperatoria sistemática para obtener plasma rico en plaquetas en la CEC (1B).')}
</ul>

<h3>R8 · Cirugía ortopédica</h3>
<ul class="lt06-liste">
${oner('R8.1', '1A/1B', 7, 'En la cirugía ortopédica mayor con riesgo hemorrágico significativo se recomienda el uso profiláctico de ATX por ser seguro (1A); puede darse por vía oral, IV y/o tópica, y la combinación sistémica + tópica reduce aún más la pérdida de sangre (1B); si no está disponible, el ácido ε-aminocaproico es una alternativa (2B).')}
${oner('R8.2', 'C', 7, 'En la artroplastia primaria de rodilla, el torniquete puede no reducir la hemorragia ni la transfusión globales; en la cirugía de rodilla, cadera y columna el uso de drenajes, y en la artroplastia total de cadera el tipo de abordaje quirúrgico, pueden no reducir la pérdida de sangre.')}
${oner('R8.3', '1B/B', 7, 'Para prevenir complicaciones globales, la fractura de cadera debe tratarse en ≤48 horas (1B); en la fractura trocantérea de fémur, el enclavado endomedular proximal puede reducir la pérdida de sangre (1B). La transfusión de sangre alogénica se asocia a más infecciones del sitio quirúrgico (B).')}
${oner('R8.4', '2C/2B', 7, 'En la fractura de cadera se recomiendan umbrales transfusionales restrictivos (2C), la monitorización y corrección del FXIII ante hemorragia persistente dentro de un algoritmo de coagulación dirigido (2C) y el rescate celular intra/posoperatorio en la cirugía ortopédica mayor de alto riesgo hemorrágico (2B).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-visseral-gis"><h2>R9–R11 · Cirugía visceral, trasplante, hemorragia digestiva alta aguda y cirugía ginecológica</h2>
<ul>
<li>En la resección hepática se recomienda una presión venosa central baja y una administración restringida de líquidos para reducir la hemorragia (1A). [[L04 s. 7]]</li>
<li>En el tratamiento de la hemorragia digestiva no se recomienda el ácido tranexámico sistémico (1B). [[L04 s. 8]]</li>
</ul>
${sekil('visseral_gis', 'Variz esofágica y banda de ligadura en la endoscopia', 'La banda rodea la base de la variz. Si no hay respuesta al tratamiento inicial en la hemorragia aguda por varices, puede considerarse un cortocircuito (shunt) de rescate (2C). [[L04 s. 8]]')}

<h3>R9 · Cirugía visceral y de trasplante</h3>
<ul class="lt06-liste">
${oner('R9.1', '1A/2C/2B', '7–8', 'En la resección hepática, para reducir la hemorragia se recomiendan una presión venosa central (PVC) baja y un manejo restrictivo de líquidos (1A); en casos seleccionados, flebotomía hipovolémica o pinzamiento infrahepático de la VCI (2C), ventilación con volumen corriente bajo y baja presión en la vía aérea sin PEEP (2B) y agentes hemostáticos tópicos (2C); pueden considerarse una alta variabilidad del volumen sistólico (10–20% · 2B) y la infusión de terlipresina (2B). También pueden considerarse la continuación de la monoterapia con aspirina antes de la cirugía (2C), las pruebas viscoelásticas para detectar hipercoagulabilidad en pacientes con colangiocarcinoma o hepatopatía crónica (2C) y el ATX en la resección hepática en pacientes con cirrosis (2C).')}
${oner('R9.2', '1C', 8, 'En el trasplante hepático ortotópico (THO), la pérdida de sangre elevada y la transfusión reducen la supervivencia (C); se recomiendan una estrategia de reducción de la presión portal en la disección y la resección y la transfusión guiada por pruebas viscoelásticas (1C). Las pruebas convencionales no predicen la hemorragia ni descartan la hipercoagulabilidad; las pruebas viscoelásticas preoperatorias pueden predecir la pérdida (C).')}
${oner('R9.3', '1C/2C', 8, 'Durante el THO y en el posoperatorio se recomienda guiar con pruebas viscoelásticas la reposición de fibrinógeno y el manejo de factores (1C/2C); el concentrado de fibrinógeno solo debe usarse en la hipofibrinogenemia documentada, y se desaconseja el fibrinógeno preventivo antes del trasplante (1C).')}
${oner('R9.4', '1C/2C', 8, 'En el THO se recomiendan el ATX para tratar la fibrinólisis y no para la profilaxis sistemática (1C; el riesgo de fibrinólisis aumenta con injertos marginales/DMC), el CCP a dosis bajas con pruebas viscoelásticas (2C), el rFVIIa solo como rescate en la hemorragia incontrolada (1C) y el rescate celular/autotransfusión con filtro de leucorreducción, también en pacientes con CHC (2C).')}
${oner('R9.5', '2B/1C/2C', 8, 'En la nefrolitotomía percutánea y en la cirugía de próstata se recomienda el ATX (2B); en la próstata se desaconseja el fibrinógeno profiláctico (1C). En la hemorragia tardía tras pancreatectomía se recomiendan TC/angiografía y tratamiento endovascular primario (2C); en la cirugía hepatobiliopancreática, el tratamiento antitrombótico crónico y la profilaxis farmacológica no parecen aumentar la hemorragia (C). En la cirugía oncológica, el rescate celular no está contraindicado si se evita la aspiración cercana al tumor y se usa un filtro de leucorreducción (2C).')}
</ul>

<h3>R10–R11 · Hemorragia digestiva alta aguda y cirugía ginecológica</h3>
<ul class="lt06-liste">
${oner('R10.1', '1C/1B', 8, 'En las varices esofágicas de alto riesgo se recomiendan, como profilaxis primaria, betabloqueante, ligadura con bandas, escleroterapia o betabloqueante + nitrato (1C); como profilaxis secundaria, betabloqueante + ligadura con bandas (1C). En la hemorragia aguda por varices un equipo multidisciplinar aplica un protocolo multimodal (1C) y realiza una endoscopia intervencionista precoz con somatostatina/terlipresina/octreótido (1B); si fracasa, se considera un TIPS de rescate o un cortocircuito quirúrgico o, en casos seleccionados de alto riesgo, un TIPS temprano en las 72 horas posteriores a la endoscopia (2C).')}
${oner('R10.2', '1B/1C', 8, 'En pacientes con cirrosis y hemorragia por varices, el uso de PFC se asocia a mayor mortalidad y a hemorragia no controlada (C); en la hemorragia digestiva alta hemodinámicamente estable se recomienda la transfusión restrictiva con objetivo de Hb 7–8 g/dL (1B) y hay una recomendación fuerte en contra del ATX sistémico en la hemorragia digestiva (1B). En la hemorragia ulcerosa péptica no varicosa se aplican endoscopia + IBP a dosis altas (1C) y, si fracasan, embolización angiográfica/cirugía (2C).')}
${oner('R11.1', '2B/1C', 8, 'En el cáncer ginecológico, la hemodilución normovolémica (2B) y, en la cirugía ginecológica, el rescate celular (B) pueden reducir la transfusión alogénica. Se recomiendan hierro IV preoperatorio en pacientes con anemia que reciben quimioterapia por cáncer ginecológico (1C) y en la menorragia (2B), la combinación de EPO + hierro en la AF (1C) y misoprostol preoperatorio en la miomectomía (1C).')}
${oner('R11.2', '1C/C', 8, 'Se recomienda el ATX en toda cirugía de cáncer ginecológico y en la miomectomía y la histerectomía por cualquier vía (1C; dosis única de 1000 mg IV, 10–15 mg/kg o aplicación tópica · 1C); no se recomienda de forma sistemática en la histeroscopia ni en el embarazo ectópico (C).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-obst-masif"><h2>R12–R16 · Obstetricia, neurocirugía, pediatría, volumen y anemia posoperatoria</h2>
<ul>
<li>En la hemorragia posparto se administra 1 g de ácido tranexámico IV lo antes posible, dentro de las primeras 3 horas (1B). [[L04 s. 9]]</li>
<li>En la hemorragia activa, el objetivo de hemoglobina es de 7–9 g/dL (1B). [[L04 s. 9]]</li>
</ul>
${sekil('obst_masif', 'Decisión sobre el fibrinógeno en la hemorragia posparto en curso', 'Un fibrinógeno por debajo de 2 g/L en una paciente que sangra puede indicar riesgo de hemorragia posparto grave (1C). [[L04 s. 9]]')}

<h3>R12 · Cirugía obstétrica y hemorragia posparto (HPP)</h3>
<ul class="lt06-liste">
${oner('R12.1', '1C/1B/2C', 9, 'La HPP debe manejarse con un equipo multidisciplinar (1C) y con un protocolo escalonado que incluya uterotónicos, intervenciones quirúrgicas/endovasculares y procoagulantes (1B); son esenciales la conciencia del riesgo y el diagnóstico temprano (C). En el espectro de placenta acreta (PAS) conocido se recomiendan la atención multidisciplinar (2C) y la gestión de la sangre del paciente (PBM) en obstetricia (2B).')}
${oner('R12.2', '1B/2B', 9, 'En pacientes anémicas hemodinámicamente estables se recomienda la estrategia de una sola unidad de CH en lugar de 2 (1B) y, en la cesárea de alto riesgo hemorrágico, el rescate celular con medidas de prevención de la isoinmunización Rh (C/2B). El hierro IV posparto, frente al oral, da una recuperación más rápida y menos efectos adversos digestivos (1B) y mejora las puntuaciones de fatiga/depresión (B).')}
${oner('R12.3', '1C/1B', 9, 'En la gestante que sangra, un fibrinógeno &lt;2 g/L y un recuento plaquetario en descenso o &lt;150 × 10⁹/L pueden indicar riesgo de HPP grave (1C/C), mientras que el TP/TTPa al inicio del parto no es predictivo (C); el riesgo de coagulopatía se valora según la situación obstétrica y no solo por la pérdida de sangre estimada (1C), y los cristaloides/coloides en gran volumen agravan la coagulopatía (C). Las pruebas viscoelásticas detectan la coagulopatía obstétrica y reducen la necesidad de hemoderivados (B/2C); se desaconseja el fibrinógeno preventivo y, en la HPP persistente con hipofibrinogenemia, se hace reposición, pero con fibrinógeno &gt;2 g/L o FIBTEM A5 &gt;12 mm no está indicado darlo (1B).')}
${oner('R12.4', '1B/2B/2C', 9, 'En la HPP se recomienda 1 g de ATX IV lo antes posible, dentro de las 3 horas, repetible si la hemorragia persiste (1B); en la cesárea/parto vaginal de alto riesgo y en la hemorragia anteparto puede considerarse la administración anticipada de ATX (2B). En la HPP potencialmente mortal que no cede con tratamiento estándar/quirúrgico/radiológico puede considerarse el rFVIIa (2C), pero se desaconseja su uso profiláctico/general por el riesgo de trombosis mortal (1C).')}
</ul>

<h3>R13–R14 · Neurocirugía y cirugía pediátrica</h3>
<ul class="lt06-liste">
${oner('R13.1', '1B/2C', 9, 'Para revertir el efecto de los AVK en la hemorragia intracraneal (HIC) no traumática asociada a estos fármacos se recomienda CCP (1B) y se desaconseja la transfusión de plasma (1B). La cirugía intracraneal puede realizarse con seguridad con aspirina a dosis bajas (2C); en la HIC no traumática asociada a antiagregantes se recomiendan plaquetas o desmopresina (2C). En la cirugía intracraneal y de columna electiva se recomienda ATX IV profiláctico en bolo ± infusión desde la inducción hasta el final de la cirugía (1B).')}
${oner('R14.1', '2C/1C/1B/2B', 9, 'En neonatos y niños sometidos a cirugía cardiaca y no cardiaca se recomienda guiar el tratamiento con pruebas viscoelásticas (2C); la decisión de dar CH debe basarse en el estado clínico y en el balance beneficio–riesgo, no solo en el laboratorio (1C). Se desaconseja transfundir si el niño está hemodinámicamente estable y la Hb es ≥7 g/dL (1B); se recomiendan concentrado de fibrinógeno en el niño que sangra con hipofibrinogenemia (2B) y antifibrinolíticos profilácticos en la cirugía no cardiaca de alto riesgo hemorrágico (1C).')}
</ul>

<h3>R15–R16 · Umbrales de transfusión intraoperatorios, volumen y anemia posoperatoria</h3>
<ul class="lt06-liste">
${oner('R15.1', '1B/1C/2C', 9, 'En la hemorragia activa, el objetivo de Hb es de 7–9 g/dL (1B); si hay catéter venoso central, debe monitorizarse la ScvO₂ o la diferencia arteriovenosa de oxígeno (1C). También deben monitorizarse el hematocrito o la Hb, el lactato y el déficit de bases (1C), así como el gasto cardiaco, la VVS/VPP y la diferencia de CO₂ (1C). La pérdida de líquido extracelular se repone con cristaloides isotónicos según protocolo (1B); los coloides isooncóticos estabilizan con menos volumen y edema, pero en la hemorragia grave pueden alterar la polimerización de la fibrina y la agregación plaquetaria (C), y se recomiendan soluciones balanceadas como cristaloide y vehículo (2C).')}
${oner('R16.1', '2C/1C/1A', '9–10', 'En la fase inicial de una hemorragia masiva no controlada en cirugía electiva se recomienda la transfusión masiva con una proporción alta de plasma:CH (1:1) (6–10 unidades · 2C) y el paso cuanto antes a una estrategia dirigida (1C). En cirugía de alto riesgo y ante sospecha de hemorragia oculta, debe monitorizarse la Hb antes, durante y después de la cirugía y en los primeros días del posoperatorio (1A/1C); en niños puede considerarse la monitorización continua no invasiva de la Hb para reducir la extracción de sangre (2C).')}
${oner('R16.2', '2C/1B/1C', 10, 'En la anemia posoperatoria con Hb ≥10 g/dL, se recomienda hierro IV según el peso si la ferritina es &lt;100 µg/L o si es &lt;300 µg/L y la saturación de transferrina es &lt;20% (2C). Con Hb &lt;10 g/dL se da hierro IV a tiempo (1B) ± AEE (2C); con Hb &lt;6–8 g/dL o por debajo de los umbrales de isquemia fisiológica se recomienda una sola unidad de CH (1C). El hierro IV posoperatorio se prefiere al oral (1B); las formulaciones de dosis única alta, como la derisomaltosa férrica y la carboximaltosa férrica, pueden ser más eficaces que el hierro sacarosa (B).')}
</ul>

<aside class="note"><h3>Diferencias con el libro</h3><ul>
<li>En la lección <a href="#/dersler/klinik/25b">Clínica 25b · Grupos sanguíneos y hemocomponentes</a> se explican el enfoque 1:1:1 en la reanimación del trauma y el papel del plasma en la reposición de factores; en cambio, en cirugía no traumática, ESAIC 2023 prefiere el CCP al PFC si hay hemorragia en pacientes tratados con AVK o con cardiopatía (1B) y se opone al plasma para corregir un INR levemente o moderadamente elevado antes del procedimiento o para reponer volumen. [[L04 s. 6–7, 10]]</li>
<li>En la lección <a href="#/dersler/klinik/25c">Clínica 25c · Transfusión masiva y ahorro de sangre</a> se explican la administración simultánea de hemocomponentes en pacientes con traumatismos y la utilidad del análisis viscoelástico; la guía, por su parte, para la hemorragia en cirugía electiva no traumática precisa que se empiece en la fase inicial con 6–10 U en proporción plasma:CH 1:1 y se pase cuanto antes a una estrategia dirigida (2C/1C), y que en la cirugía oncológica se use el rescate celular con filtro de leucorreducción (2C). [[L04 s. 8–10]]</li>
<li>En la lección <a href="#/dersler/klinik/18d">Clínica 18d · Hemorragia posparto y desprendimiento</a> se explica que un fibrinógeno &lt;150 mg/dL en el desprendimiento de placenta es un indicador de CID; ESAIC 2023, en cambio, considera que un nivel &lt;2 g/L en la gestante que sangra indica riesgo de HPP grave (1C), desaconseja administrar fibrinógeno si el FIBTEM A5 es &gt;12 mm o el fibrinógeno es &gt;2 g/L (1B) y recomienda 1 g de ATX IV lo antes posible, dentro de las 3 horas, en la HPP (1B). [[L04 s. 9]]</li>
</ul></aside>
</section>

<section class="wrap blk ders-sec" id="lt06-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<p>Valore cada afirmación según la clase de recomendación y los umbrales numéricos de la guía ESAIC 2023 sobre hemorragia perioperatoria grave.</p>
<div data-viz="mtf" data-q="lt06-1"></div>
<div data-viz="mtf" data-q="lt06-2"></div>
<div data-viz="mtf" data-q="lt06-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt06-p2"><h2>Part II · SOE 3 · Hemostasia dirigida en el paciente en tratamiento antitrombótico crónico o con HPP</h2>
<div class="card soe-soru"><b>Presentación del caso</b><p>En un paciente de 68 años en tratamiento con AVK, sin alto riesgo trombótico, que va a someterse a cirugía abdominal urgente con riesgo hemorrágico moderado–alto, el INR es de 4,0; como segundo caso, una gestante con hemorragia posparto grave tras una cesárea presenta una pérdida estimada de 1600 mL y un fibrinógeno plasmático de 1,6 g/L. [[L04 s. 6, 9]] ¿Qué estrategia seguiría en cada caso para revertir la anticoagulación, administrar ATX y reponer factores?</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet">
<li>En el paciente tratado con AVK que precisa cirugía urgente administro CCP de cuatro factores en lugar de plasma (dosis inicial de 25 UI de FIX/kg con INR 4; 25–50 UI/kg si hay hemorragia activa) y 5–10 mg de vitamina K IV, y no realizo terapia puente sistemática con HBPM. [[L04 s. 6]]</li>
<li>Si el paciente tomara apixabán o rivaroxabán y se planificara una cirugía electiva de riesgo moderado–alto, con un aclaramiento de creatinina &gt;30 mL/min esperaría 3 días desde la última dosis (sin terapia puente); y ante una hemorragia por anti-Xa consideraría en primer lugar el CCP (25 UI/kg) en lugar de andexanet. [[L04 s. 6]]</li>
<li>En el caso de HPP tras cesárea, además del protocolo escalonado, administro 1 g de ATX IV en las 3 horas siguientes al inicio de la hemorragia (repetible si persiste). [[L04 s. 9]]</li>
<li>Como el fibrinógeno es &lt;2 g/L, repongo fibrinógeno no de forma preventiva sino por hipofibrinogenemia documentada; evito los cristaloides en gran volumen, manejo el caso con pruebas viscoelásticas (FIBTEM A5 ≤12 mm) y planifico una sola unidad de CH y hierro IV. [[L04 s. 9]]</li>
<li>En la hemorragia activa intraoperatoria mantengo como objetivo general una Hb de 7–9 g/dL, con calcio &gt;0,9 mmol/L y normotermia. [[L04 s. 9–10]]</li>
</ol>
<div class="note"><b>Dibuje/Explique.</b> En la rama izquierda compare la reversión urgente de los AVK (CCP-4F + vitamina K IV) con los tiempos de suspensión y reversión de los ACOD (Xa 3 días; dabigatrán 3 frente a 5 días); en la rama derecha, la pauta de ATX en la HPP (1 g IV en ≤3 h) y el umbral de fibrinógeno (&lt;2 g/L / FIBTEM A5 ≤12 mm). [[L04 s. 6, 9]]</div>
<h3>Posibles preguntas adicionales</h3>
<ul><li>¿Por qué en la hemorragia digestiva alta aguda no se administra ATX sistémico, como sí se hace en la cirugía obstétrica u ortopédica? [[L04 s. 8]]</li><li>En un paciente cirrótico con INR levemente prolongado y trombocitopenia moderada antes de un procedimiento, ¿hace falta transfundir PFC? [[L04 s. 6, 10]]</li><li>¿Qué recomendaría a un paciente con Hb posoperatoria de 10,5 g/dL pero con ferritina de 75 µg/L? [[L04 s. 10]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="lt06-ozet"><h2>Recomendaciones para recordar</h2>
<ul class="ozet">
<li>En la cirugía mayor electiva no oncológica se aplaza la intervención hasta corregir la anemia preoperatoria (1A) y se prefiere el hierro IV, dosificado según el peso, al oral (1A/1C). [[L04 s. 5]]</li>
<li>Con riesgo trombótico de bajo a alto, los AVK y los ACOD no se sustituyen de forma sistemática mediante terapia puente; en la hemorragia urgente por AVK se da CCP-4F + vitamina K IV en lugar de PFC (1B). [[L04 s. 6]]</li>
<li>En cirugía cardiaca se administran ATX a dosis bajas antes de la CEC, fibrinógeno si su concentración por el método de Clauss es ≤1,5 g/L y CCP en lugar de PFC (1B); en la HPP, 1 g de ATX IV en ≤3 horas y el umbral de &lt;2 g/L (FIBTEM A5 ≤12 mm) (1B). [[L04 s. 7, 9]]</li>
<li>En la hemorragia digestiva alta aguda hay una recomendación fuerte en contra del ATX sistémico (1B); en la cirrosis se recomienda guiar el tratamiento con pruebas viscoelásticas (1C); en niños con Hb estable ≥7 g/dL se desaconseja la transfusión (1B). [[L04 s. 6, 8–9]]</li>
<li>En la hemorragia activa el objetivo es una Hb de 7–9 g/dL (1B); en la hemorragia masiva, tras 6–10 U (1:1), se pasa cuanto antes a una estrategia transfusional dirigida (1C); y con Hb posoperatoria &lt;10 g/dL se recomienda hierro IV (1B). [[L04 s. 9–10]]</li>
</ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="06"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/05">← ESAIC 2024: evaluación del adulto antes de la cirugía electiva no cardiaca</a><a href="#/dersler/literatur/07">Siguiente: ESAIC/ESRA 2022: anestesia regional en pacientes con fármacos antitrombóticos →</a></nav>
</section>`
  };

  function soru(no, kok, sayfa, satirlar) {
    return {
      no, kok, kagit, kaynak: ref(sayfa),
      onermeler: satirlar.map(([t, d, n, s]) => ({ t, d, n: n + ' ' + ref(s) }))
    };
  }

  VERI.sorular['lt06-1'] = soru(1, 'Anemia preoperatoria y manejo de antitrombóticos', '5–6', [
    ['En el paciente con anemia preoperatoria que va a cirugía oncológica, la cirugía debe aplazarse siempre hasta corregir la anemia.', false, 'La recomendación de aplazar de grado 1A corresponde a los pacientes de cirugía mayor electiva no oncológica.', 5],
    ['Antes de una cirugía de riesgo hemorrágico moderado–alto, en el paciente con aclaramiento de creatinina >30 mL/min se dejan 3 días entre la última dosis de apixabán y el procedimiento, y no se hace terapia puente.', true, 'Para rivaroxabán, apixabán y edoxabán, con un aclaramiento de creatinina >30 mL/min se recomienda esperar 3 días sin terapia puente.', 6],
    ['En el paciente con AVK que va a cirugía urgente y tiene un INR de 4, para la reversión debe darse primero plasma fresco congelado en lugar de CCP de 4 factores.', false, 'R2 recomienda en la reversión urgente el CCP de 4 factores (dosis inicial de 25 UI de FIX/kg) en lugar de plasma.', 6],
    ['Tras la colocación de un stent farmacoactivo, si no hay un riesgo hemorrágico inaceptable, debe continuarse la aspirina durante 3–12 meses.', true, 'R2 recomienda mantener la aspirina al menos 4 semanas con stent metálico no recubierto y 3–12 meses con stent farmacoactivo (1A).', 5],
    ['En la hemorragia de un paciente que ha tomado ticagrelor en las últimas 12 horas, la transfusión de plaquetas es siempre eficaz.', false, 'Con ticagrelor tomado en las últimas 12 horas, la transfusión de plaquetas puede resultar ineficaz.', 5]
  ]);

  VERI.sorular['lt06-2'] = soru(2, 'Comorbilidades, cirugía cardiaca y visceral', '6–8', [
    ['Antes de un procedimiento invasivo en pacientes cirróticos, se recomienda guiar el tratamiento con pruebas viscoelásticas para reducir la transfusión de hemoderivados alogénicos.', true, 'R3 recomienda guiar el tratamiento con pruebas viscoelásticas antes del procedimiento en pacientes cirróticos, con grado 1C.', 6],
    ['En la insuficiencia hepática aguda, un INR moderadamente alto debe corregirse antes del procedimiento aunque no se coloque un monitor de presión intracraneal.', false, 'Un INR alto no predice el riesgo hemorrágico y no debe corregirse, salvo para colocar un monitor de PIC.', 6],
    ['Antes de la circulación extracorpórea se recomienda ácido tranexámico profiláctico a dosis bajas.', true, 'R7 recomienda, con grado 1B, dar ATX IV a dosis bajas antes de la CEC (o, si no se dispone de ATX, ácido ε-aminocaproico).', 7],
    ['En la hemorragia por déficit de factores en la cirugía cardiovascular se prefiere el plasma fresco congelado al CCP.', false, 'R7 recomienda dar, si es posible, CCP en lugar de PFC en el déficit de factores (1B).', 7],
    ['En el tratamiento de la hemorragia digestiva alta aguda hay una recomendación fuerte en contra del ácido tranexámico sistémico.', true, 'R10 desaconseja con grado 1B el uso de ATX sistémico en la hemorragia digestiva.', 8]
  ]);

  VERI.sorular['lt06-3'] = soru(3, 'Hemorragia obstétrica, pediatría y umbrales de transfusión', '9–10', [
    ['En la hemorragia posparto debe darse fibrinógeno profiláctico aunque el fibrinógeno plasmático sea superior a 2 g/L o el FIBTEM A5 supere 12 mm.', false, 'Con fibrinógeno >2 g/L o FIBTEM A5 >12 mm no está indicada la reposición de fibrinógeno. Tampoco está indicada su administración preventiva.', 9],
    ['En la hemorragia posparto debe administrarse el ácido tranexámico a dosis de 1 g IV lo antes posible y en las 3 horas siguientes.', true, 'R12 recomienda, con grado 1B, dar en la HPP 1 g de ATX IV lo antes posible, dentro de las 3 horas, y repetirlo si persiste.', 9],
    ['Durante una hemorragia perioperatoria activa, la concentración de hemoglobina objetivo es de 7–9 g/dL.', true, 'R15 recomienda un objetivo de hemoglobina de 7–9 g/dL en la hemorragia activa, con grado 1B.', 9],
    ['En un niño hemodinámicamente estable sometido a cirugía cardiaca y no cardiaca, con hemoglobina de 7 g/dL debe realizarse transfusión de hematíes.', false, 'R14 desaconseja, con grado 1B, transfundir a un niño hemodinámicamente estable con Hb ≥7 g/dL.', 9],
    ['En pacientes con hemoglobina posoperatoria inferior a 10 g/dL, si no hay contraindicaciones, debe darse hierro intravenoso a tiempo.', true, 'R16 recomienda, con grado 1B, dar a tiempo hierro IV, frente al oral, en la anemia posoperatoria con Hb <10 g/dL.', 10]
  ]);
})();
