VERI.sorular = VERI.sorular || {};
VERI.sorular['rs04b-1'] = {
  no: 1, kok: 'Vía aérea y toxíndrome en la exposición química', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 622–623]]',
  onermeler: [
    { t: 'La descamación epitelial causada por un vesicante no afecta a la visión de la glotis.', d: false, n: 'El epitelio descamado y el tejido necrótico pueden ocultar la glotis. [[K8 C2 s. 622]]' },
    { t: 'En el cuadro colinérgico, las secreciones y el broncoespasmo pueden dificultar la intervención sobre la vía aérea.', d: true, n: 'Ambos efectos amenazan la permeabilidad de la vía aérea. [[K8 C2 s. 623]]' },
    { t: 'En la intoxicación por cianuro, el mecanismo principal de la hipoxia tisular es el aumento de la secreción bronquial.', d: false, n: 'El cianuro altera la utilización celular del oxígeno. [[K8 C2 s. 622]]' },
    { t: 'La exposición a agentes pulmonares puede simular un síndrome de distrés respiratorio agudo.', d: true, n: 'La fuga de líquido y la inflamación alteran el intercambio gaseoso. [[K8 C2 s. 623]]' },
    { t: 'La miosis figura en la columna de hallazgos leves de la Tabla 68.3.', d: false, n: 'La miosis se cuenta entre los hallazgos graves. [[K8 C2 s. 623]]' },
  ],
};
VERI.sorular['rs04b-2'] = {
  no: 2, kok: 'Protección y evaluación en un incidente QBRN', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 623–626]]',
  onermeler: [
    { t: 'En los niveles A y B se utiliza un equipo de respiración autónoma de presión positiva.', d: true, n: 'El equipo respiratorio es común a ambos niveles. [[K8 C2 s. 625]]' },
    { t: 'La Tabla 68.7 de Miller indica para el nivel C un respirador purificador de aire de máscara completa.', d: true, n: 'En este nivel se incluye un respirador purificador de aire que cubre toda la cara. [[K8 C2 s. 625]]' },
    { t: 'El nivel D proporciona protección cutánea específica frente a productos químicos.', d: false, n: 'La ropa de trabajo normal no proporciona protección cutánea específica. [[K8 C2 s. 625]]' },
    { t: 'En la exposición intensa a radiación, los vómitos pueden obligar a intubar para proteger la vía aérea.', d: true, n: 'Aunque la intervención urgente es infrecuente, las náuseas y los vómitos marcados pueden cambiar la decisión. [[K8 C2 s. 623]]' },
    { t: 'La evaluación del soporte vital avanzado en toxicología (TOXALS) abarca los fármacos y el entorno.', d: true, n: 'La segunda D representa los fármacos y la última E, el entorno. [[K8 C2 s. 626]]' },
  ],
};
VERI.sorular['rs04b-3'] = {
  no: 3, kok: 'Intervención y monitorización en enfermedades muy contagiosas', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 627–632]]',
  onermeler: [
    { t: 'En el ébola, la mera necesidad de monitorización hemodinámica basta para colocar un catéter central.', d: false, n: 'El libro reserva el uso del catéter para cuando el acceso vascular sea imprescindible. [[K8 C2 s. 631]]' },
    { t: 'En el SRAS, la mortalidad del grupo de 45–64 años es del 6% en la Tabla 68.8.', d: false, n: 'En este grupo la cifra es del 15% y en el grupo de 24–44 años, del 6%. [[K8 C2 s. 627]]' },
    { t: 'Ante la sospecha de gripe, la broncoscopia puede generar aerosoles.', d: true, n: 'Durante el procedimiento se considera una protección respiratoria adicional. [[K8 C2 s. 627]]' },
    { t: 'Al retirar el EPI en la atención a pacientes con ébola, el observador solo debe supervisar.', d: true, n: 'El riesgo de contaminación inadvertida durante la retirada exige una vigilancia especial. [[K8 C2 s. 632]]' },
    { t: 'En el ébola, uno de los motivos para evitar la línea arterial femoral es la contaminación por heces.', d: true, n: 'Si es posible, se elige la extremidad superior. [[K8 C2 s. 632]]' },
  ],
};
SAYFALAR['dersler/resus/04b'] = {
  grup: 'dersler', eyebrow: 'Reanimación · Capítulo 4 · Lección 04b · suplemento de Miller',
  baslik: 'Amenazas QBRN (agentes nerviosos, vesicantes, radiológicos/biológicos), descontaminación, EPI y pandemias de alta transmisibilidad',
  lede: '¿Qué medidas hacen falta primero para acercarse al paciente con seguridad? ¿Cómo modifican su decisión los hallazgos que dificultan la intervención sobre la vía aérea y el riesgo de exposición del equipo?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección"><button type="button" data-scroll="rs04b-alan"><span>01</span>Escenario</button>
<button type="button" data-scroll="rs04b-vezikan"><span>02</span>Vesicantes</button>
<button type="button" data-scroll="rs04b-brons"><span>03</span>Toxíndrome</button>
<button type="button" data-scroll="rs04b-biyo"><span>04</span>Cuadro biológico</button>
<button type="button" data-scroll="rs04b-isin"><span>05</span>Radiación</button>
<button type="button" data-scroll="rs04b-duzey"><span>06</span>Niveles A–D</button>
<button type="button" data-scroll="rs04b-destek"><span>07</span>Descontaminación</button>
<button type="button" data-scroll="rs04b-grip"><span>08</span>Gripe</button>
<button type="button" data-scroll="rs04b-sars"><span>09</span>SRAS y MERS</button>
<button type="button" data-scroll="rs04b-ebola"><span>10</span>Ébola</button>
<button type="button" data-scroll="rs04b-seri"><span>11</span>Serie de pacientes</button>
<button type="button" data-scroll="rs04b-unite"><span>12</span>Aislamiento</button>
<button type="button" data-scroll="rs04b-kke"><span>13</span>EPI en el ébola</button>
<button type="button" data-scroll="rs04b-p1"><span>14</span>Part I</button>
<button type="button" data-scroll="rs04b-p2"><span>15</span>Part II</button>
<button type="button" data-scroll="rs04b-ozet"><span>16</span>Resumen</button></nav>
<section class="wrap blk ders-sec" id="rs04b-alan"><h2>¿La seguridad de quién se prioriza al tomar la primera decisión?</h2>
<p class="intro">En un incidente químico, biológico, radiológico o nuclear (QBRN), el primer objetivo es evitar que también resulten lesionados quienes prestan ayuda. [[K8 C2 s. 624]] Si el peligro es incierto al principio, suponga que es persistente y que puede trasladarse entre las zonas de atención. [[K8 C2 s. 625]]</p>
<div class="viz"><div class="viz-head"><h3>Del lugar del incidente al quirófano</h3></div><div data-viz="rs04b_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el esquema, la zona caliente es el lugar del incidente, la templada es el área de descontaminación y la fría es la zona segura. [[K8 C2 s. 624–626]]</p></div>
<p>Los incidentes QBRN son emergencias que exigen que trabajen juntas distintas instituciones. [[K8 C2 s. 623]] Un incidente QBRN puede ser intencionado, deberse a un error humano o ser consecuencia directa o indirecta de un desastre natural. [[K8 C2 s. 624]] Los productos químicos tóxicos de uso industrial, los agentes biológicos y los materiales radiológicos también forman parte de esta evaluación. [[K8 C2 s. 622–624]]</p>
<h3>¿Cómo avanza la solicitud de ayuda local?</h3>
<p>Miller cita como modelo para la preparación civil el reparto de funciones y los procedimientos normalizados de los equipos sanitarios militares. [[K8 C2 s. 618]] En este modelo, la primera respuesta, el apoyo especializado y el mantenimiento de los servicios esenciales se desarrollan bajo un mando común. [[K8 C2 s. 619–620]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ejemplo de EE. UU.</th><th>Responsabilidad de coordinación</th></tr></thead><tbody>
<tr><td>Incidente nacional</td><td>La unidad local de primera respuesta acude al lugar. [[K8 C2 s. 620]] A nivel federal pueden asumir el liderazgo el Departamento de Seguridad Nacional o el de Defensa. [[K8 C2 s. 619]]</td></tr>
<tr><td>Instalación militar</td><td>El Departamento de Defensa coordina dentro de su propia estructura la primera respuesta y el apoyo adicional necesario. [[K8 C2 s. 619–620]]</td></tr>
<tr><td>Respuesta internacional</td><td>Pueden liderar el Departamento de Estado o el de Defensa. [[K8 C2 s. 619]] Se mantiene la comunicación con los equipos de los países socios y entre los escalones de mando. [[K8 C2 s. 619]]</td></tr>
</tbody></table></div>
<h3>El equipo que dirige el incidente</h3>
<ul><li>Primero garantice la seguridad del personal, determine el equipo de protección, establezca el mando y las comunicaciones en todo el escenario. [[K8 C2 s. 625]]</li>
<li>El gestor del incidente distribuye los recursos disponibles y dirige el trabajo de los equipos. [[K8 C2 s. 625]] El equipo local de primera respuesta transmite sus necesidades a los escalones superiores y el apoyo llega al lugar en coordinación con las autoridades correspondientes. [[K8 C2 s. 619–620]]</li>
<li>En el ejemplo estadounidense de Miller trabajan juntas las unidades locales, estatales y federales y las organizaciones civiles. [[K8 C2 s. 620]] La contribución de las unidades de defensa a la respuesta local forma parte del apoyo federal. [[K8 C2 s. 620]]</li>
<li>La vigilancia del lugar, la descontaminación y el mantenimiento de los servicios esenciales se desarrollan simultáneamente. [[K8 C2 s. 619]] Cuando sea necesario, transfiera con rapidez la responsabilidad a la autoridad adecuada y reinicie los servicios interrumpidos. [[K8 C2 s. 619]]</li>
</ul>
<p>Es difícil cerrar por completo un hospital civil durante horas para hacer un simulacro. [[K8 C2 s. 624–625]] Para aplicar con eficacia los protocolos de la Sociedad Estadounidense de Anestesiólogos, los equipos deben practicar con regularidad. [[K8 C2 s. 624]] La formación insuficiente aumenta la confusión y el cansancio. [[K8 C2 s. 624]]</p>
<div class="note">La experiencia de la intoxicación masiva de Tokio mostró que las carencias en la formación sobre materiales peligrosos, el control del incidente, la protección, la descontaminación del personal y la reanimación precoz pueden provocar pérdidas adicionales. [[K8 C2 s. 621–622]]</div>
<p>El anestesiólogo mantiene el quirófano preparado para una atención segura y participa en el triaje incluso antes de que los pacientes lleguen a cuidados intensivos o al quirófano. [[K8 C2 s. 626]] La reanimación en el lugar del incidente y el soporte vital continuado también figuran entre sus funciones. [[K8 C2 s. 618]] Repase el triaje general y el mando de incidentes hospitalario en la <a href="#/dersler/resus/04a">lección anterior</a>.</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-vezikan"><h2>Examine juntos el ojo, la piel y la tráquea</h2>
<p class="intro">Los vesicantes son productos químicos que forman ampollas. [[K8 C2 s. 622]] La lesión de los ojos y las mucosas puede ir acompañada de daño del epitelio respiratorio. [[K8 C2 s. 621–622]]</p>
<div class="viz"><div class="viz-head"><h3>Dos aspectos del daño superficial</h3></div><div data-viz="rs04b_vezikan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Compare la superficie de la piel con el corte de la vía aérea. [[K8 C2 s. 621–622]]</p></div>
<p>En el cuadro causado por gas mostaza, los signos cutáneos, oculares y pulmonares pueden tardar unas 4–6 h en aparecer. [[K8 C2 s. 622]] Además del efecto cáustico, la Tabla 68.2 señala la alquilación, el daño del ADN y la supresión de la médula ósea. [[K8 C2 s. 622]] La gravedad del efecto depende de la naturaleza de la sustancia, de la concentración y la duración de la exposición y de las condiciones meteorológicas. [[K8 C2 s. 622]]</p>
<h3>¿Qué dificulta la intubación?</h3>
<p>El epitelio descamado y el tejido necrótico pueden cubrir la glotis. [[K8 C2 s. 622]] En una vía aérea así, distinguir las estructuras anatómicas y asegurar la vía aérea puede resultar difícil. [[K8 C2 s. 622]] El daño traqueal, la lesión ocular y las vesículas cutáneas de las Figuras 68.13–15 son aspectos distintos de la misma exposición. [[K8 C2 s. 621]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-brons"><h2>Distinga el mecanismo de la dificultad respiratoria</h2>
<p class="intro">Tras una exposición química, la dificultad respiratoria puede deberse a obstrucción por secreciones, broncoespasmo, fuga de líquido o incapacidad de las células para utilizar el oxígeno. [[K8 C2 s. 622–623]]</p>
<div class="viz"><div class="viz-head"><h3>Luz bronquial y pulmón</h3></div><div data-viz="rs04b_brons"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Relacione el cambio en el corte bronquial con su distribución en el árbol respiratorio. [[K8 C2 s. 622–623]]</p></div>
<h3>Cuadro colinérgico</h3>
<p>La inhibición de la acetilcolinesterasa causada por los agentes nerviosos provoca acumulación de acetilcolina alrededor de los receptores muscarínicos y nicotínicos. [[K8 C2 s. 622]] Relacione con este mecanismo la <a href="#/dersler/farmakoloji/12a">transmisión en la unión neuromuscular</a>. [[K8 C2 s. 622]]</p>
<p>La miosis, la cefalea y las náuseas pueden acompañarse de sensación de ahogo, dificultad respiratoria y convulsiones. [[K8 C2 s. 622]] A medida que la exposición se intensifica, el deterioro clínico puede acelerarse y el corazón puede detenerse. [[K8 C2 s. 623]]</p>
<div class="note">Las secreciones abundantes y el broncoespasmo grave pueden impedir la intervención sobre la vía aérea. [[K8 C2 s. 623]] Miller indica administrar atropina antes de la intervención en este cuadro colinérgico. [[K8 C2 s. 623]] En este capítulo no se indica la dosis de atropina. [[K8 C2 s. 623]]</div>
<h3>¿Cómo se interpreta el momento de inicio?</h3>
<p>De los dos ejemplos de anticolinesterásicos de la Tabla 68.2, el inicio se indica en minutos para uno y en menos de 30 min para el otro. [[K8 C2 s. 622]] En la misma tabla, la aparición del daño por vesicantes se expresa en horas. [[K8 C2 s. 622]] Por ello, valore el dato temporal junto con los signos oculares, secretores, musculares y respiratorios. [[K8 C2 s. 622–623]]</p>
<h3>El mismo síntoma, distinta diana</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Patrón clínico</th><th>Hallazgo esperado y enfoque</th></tr></thead><tbody>
<tr><td>Cianuro</td><td>En la intoxicación por cianuro se altera la utilización celular del oxígeno y se desarrolla hipoxia tisular. [[K8 C2 s. 622]] Puede aparecer parálisis respiratoria en minutos. [[K8 C2 s. 622]]</td></tr>
<tr><td>Agente pulmonar</td><td>Puede pasar líquido a las vías aéreas pequeñas y, con una exposición más grave, producirse irritación y sequedad generalizadas en las vías aéreas grandes. [[K8 C2 s. 623]] La alteración del intercambio gaseoso puede ser mortal. [[K8 C2 s. 623]]</td></tr>
<tr><td>Irritante</td><td>Predominan el dolor breve, el lagrimeo o los vómitos. [[K8 C2 s. 623]] Muchos irritantes inhiben diversas enzimas y aumentan la liberación de bradicinina. [[K8 C2 s. 623]] Por lo general basta con retirar a la persona del ambiente y lavar los ojos. [[K8 C2 s. 623]]</td></tr>
</tbody></table></div>
<p>La respiración rápida y superficial, la tos dolorosa y la cianosis sugieren que la oxigenación está alterada por acumulación de líquido en el pulmón. [[K8 C2 s. 623]] La irritación, la inflamación y la fuga de líquido pueden producir un cuadro similar al del <a href="#/dersler/yogun/04a">síndrome de distrés respiratorio agudo</a>. [[K8 C2 s. 623]]</p>
<h3>Signos de gravedad en el triaje</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tabla 68.3</th><th>Hallazgos que se buscan conjuntamente</th></tr></thead><tbody>
<tr><td>Hallazgos del grupo leve</td><td>Rinorrea, cefalea intensa de inicio brusco, sialorrea, visión borrosa, dolor torácico, dificultad para respirar, sudoración, fasciculaciones o calambres musculares, calambres gástricos y náuseas. [[K8 C2 s. 623]]</td></tr>
<tr><td>Hallazgos del grupo grave</td><td>Confusión brusca, dificultad respiratoria sibilante o generalizada, miosis, ojos dolorosos y llorosos, vómitos intensos de inicio brusco, fasciculaciones marcadas o convulsiones, incontinencia urinaria y fecal. [[K8 C2 s. 623]]</td></tr>
</tbody></table></div>
<p>La dificultad respiratoria figura en ambas columnas. [[K8 C2 s. 623]] Algunos hallazgos pueden confundirse con un golpe de calor grave. [[K8 C2 s. 623]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-biyo"><h2>De la fiebre a la parálisis respiratoria</h2>
<p class="intro">El peligro biológico puede proceder de un organismo vivo, un virus o una toxina. [[K8 C2 s. 623]] Los síntomas iniciales pueden ser sutiles e inespecíficos. [[K8 C2 s. 623]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cuándo empiezan los síntomas?</h3></div><div data-viz="rs04b_biyo"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Seleccione el intervalo de inicio y observe qué hallazgo clínico destaca. [[K8 C2 s. 624]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tabla 68.4</th><th>Evolución clínica</th></tr></thead><tbody>
<tr><td>Carbunco<br><i>Bacillus anthracis</i></td><td>En 1–5 días pueden aparecer fiebre, escalofríos, cefalea y dolor muscular. [[K8 C2 s. 624]]</td></tr>
<tr><td>Peste<br><i>Yersinia pestis</i></td><td>Puede empezar en 2–3 días con fiebre, cefalea y taquicardia. [[K8 C2 s. 624]] Después pueden aparecer neumonía y hemorragias cutáneas y mucosas. [[K8 C2 s. 624]] La mortalidad de la peste neumónica sin tratamiento se acerca al 100%, mientras que con tratamiento precoz puede bajar hasta el 5%. [[K8 C2 s. 624]]</td></tr>
<tr><td>Tularemia<br><i>Francisella tularensis</i></td><td>En 3–5 días pueden aparecer fiebre, escalofríos, cefalea y mialgia. [[K8 C2 s. 624]] La Tabla 68.4 indica una mortalidad del 30–60% sin tratamiento, que puede descender al 1% con tratamiento, pero no especifica el subtipo clínico. [[K8 C2 s. 624]]</td></tr>
<tr><td>Botulismo<br><i>Clostridium botulinum</i></td><td>Tras una debilidad intensa, náuseas y cefalea y dolor intestinal que comienzan a las 2–26 h, puede sobrevenir una parálisis respiratoria potencialmente mortal. [[K8 C2 s. 624]]</td></tr>
</tbody></table></div>
<h3>Protección antes de identificar el agente</h3>
<p>Si la sospecha clínica es alta, no demore la protección de los equipos de primera intervención ni la del personal sanitario. [[K8 C2 s. 623]] Las barreras físicas y el equipo de protección individual (EPI) son las medidas primarias. [[K8 C2 s. 623]] Frente a algunos agentes se puede vacunar a los miembros del equipo, pero no dé por hecho que una vacuna ofrezca una protección del 100%. [[K8 C2 s. 623–624]]</p>
<p>En pacientes inmunodeprimidos o neutropénicos, preste especial atención a la técnica estéril. [[K8 C2 s. 624]] En caso de duda, consulte a especialistas en enfermedades infecciosas, a los Centros para el Control y la Prevención de Enfermedades (CDC) o a la Organización Mundial de la Salud (OMS). [[K8 C2 s. 624]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-isin"><h2>La vía aérea tras la radiación ionizante</h2>
<p class="intro">Incluso tras una exposición intensa a radiación ionizante, la intervención urgente sobre la vía aérea es infrecuente. [[K8 C2 s. 623]] Las náuseas y los vómitos marcados pueden hacer necesaria la intubación para proteger la vía aérea. [[K8 C2 s. 623]]</p>
<div class="viz"><div class="viz-head"><h3>Necesidad de soporte y riesgo de aspiración</h3></div><div data-viz="rs04b_isin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Observe el efecto del vómito sobre la decisión respecto a la vía aérea. [[K8 C2 s. 623]]</p></div>
<p>El peligro radiológico puede proceder de radiación electromagnética o de partículas. [[K8 C2 s. 623]] Los neutrones, los rayos gamma y las partículas alfa y beta pueden causar daño por ionización. [[K8 C2 s. 623]] En un incidente nuclear, en la fase temprana puede haber traumatismo por onda expansiva y, después, daño a corto y largo plazo por los residuos radiactivos. [[K8 C2 s. 623]]</p>
<ul><li>En la exposición a dosis altas, planifique el soporte de los sistemas hematológico, gastrointestinal, neurológico, cardiovascular y dermatológico. [[K8 C2 s. 623]]</li>
<li>La exposición del cerebro a la radiación puede causar problemas primarios, secundarios o terciarios del sistema nervioso central. [[K8 C2 s. 624]]</li>
<li>El libro considera que el riesgo que suponen para el equipo asistencial las personas expuestas a radiación ionizante es menor que en los incidentes químicos o biológicos. [[K8 C2 s. 624]] Aun así, evite la entrada de contaminados en las zonas seguras. [[K8 C2 s. 624]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro establece la norma general de descontaminación. [[K8 C2 s. 624–625]] En la persona solo irradiada no es necesaria la descontaminación, pero si hay material radiactivo en la superficie externa, retire con cuidado la ropa exterior y lave la piel con agua tibia y jabón, sin frotar.</aside>
</section>
<section class="wrap blk ders-sec" id="rs04b-duzey"><h2>¿Quién elige el nivel de EPI?</h2>
<p class="intro">El responsable del mando determina el nivel de protección de los equipos sanitarios, de rescate y de apoyo, y proporciona el equipo. [[K8 C2 s. 625]] Si al principio hay incertidumbre, puede ser ventajoso elegir una protección más alta. [[K8 C2 s. 625]]</p>
<div class="viz"><div class="viz-head"><h3>Protección respiratoria y uniones del traje</h3></div><div data-viz="rs04b_duzey"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Compare el equipo respiratorio, las capas de guantes y el sellado de las uniones. [[K8 C2 s. 625]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nivel</th><th>Equipo mínimo según Miller</th></tr></thead><tbody>
<tr><td>A</td><td>Se utilizan un equipo de respiración autónoma (ERA) de presión positiva y un traje resistente a productos químicos que cubre por completo el cuerpo. [[K8 C2 s. 625]] Las uniones del traje con los guantes dobles y las botas resistentes a productos químicos deben ser herméticas. [[K8 C2 s. 625]]</td></tr>
<tr><td>B</td><td>Se requieren un ERA de presión positiva, un traje de manga larga resistente a productos químicos, guantes dobles y botas. [[K8 C2 s. 625]]</td></tr>
<tr><td>C</td><td>El respirador purificador de aire de máscara completa se acompaña de un traje resistente a productos químicos, guantes exteriores y botas. [[K8 C2 s. 625]]</td></tr>
<tr><td>D</td><td>La ropa de trabajo habitual no proporciona protección respiratoria ni cutánea específica. [[K8 C2 s. 625]]</td></tr>
</tbody></table></div>
<h3>Reevaluación del nivel de protección</h3>
<p>La clasificación del libro está adaptada del enfoque de residuos peligrosos y respuesta a emergencias de la Agencia de Protección Ambiental de EE. UU. [[K8 C2 s. 625]] Al comienzo del incidente puede ser difícil determinar qué nivel de protección será suficiente. [[K8 C2 s. 625]] En especial, los equipos de búsqueda, rescate y descontaminación deben tener el equipo listo cuando empiezan a trabajar. [[K8 C2 s. 625]]</p>
<h3>Destreza manual en el escenario</h3>
<p>En el enfoque de campo estadounidense que recoge Miller, el nivel C conserva el tacto suficiente para el contacto con el paciente, el soporte vital básico y la administración de antídotos. [[K8 C2 s. 625]] En esta clasificación, Miller señala el nivel C como mínimo para la intubación o cuando exista riesgo de exposición a líquidos corporales o de transmisión por vía aérea. [[K8 C2 s. 625]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El nivel mínimo del libro no autoriza a entrar en un ambiente de peligro desconocido. [[K8 C2 s. 625]] Según la OSHA, para el nivel C deben estar identificadas las sustancias presentes en el aire, medidas sus concentraciones y cumplidas las condiciones de uso del respirador con el filtro adecuado.</aside>
<p>El gestor del incidente puede aumentar o reducir la protección a medida que cambian las condiciones del escenario. [[K8 C2 s. 625]] El anestesiólogo debe aprender de antemano a trabajar con distintas mascarillas y trajes y a realizar la descontaminación. [[K8 C2 s. 625]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-destek"><h2>Soporte vital en la zona de descontaminación</h2>
<p class="intro">El soporte vital precoz en la zona de descontaminación es de importancia crítica. [[K8 C2 s. 625]] Como no se puede llevar de inmediato al quirófano a todos los heridos graves, la estabilización comienza en el escenario. [[K8 C2 s. 626]]</p>
<div class="viz"><div class="viz-head"><h3>Triaje, toma de muestras y monitorización</h3></div><div data-viz="rs04b_destek"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Pase del triaje a las pruebas del herido grave. [[K8 C2 s. 625–626]]</p></div>
<h3>De la entrada contaminada a la zona segura</h3>
<ul><li>Acordone el lugar del incidente y controle a la multitud y los accesos. [[K8 C2 s. 626]] En el equipo que evaluará al herido, asegure primero la protección. [[K8 C2 s. 625]]</li>
<li>Organice en la zona de descontaminación el triaje, el soporte vital avanzado en toxicología (TOXALS), el antídoto adecuado y el resto del apoyo farmacológico. [[K8 C2 s. 625]]</li>
<li>Antes del traslado al quirófano, garantice la descontaminación de la zona del incidente y del paciente. [[K8 C2 s. 624]] Tras la descontaminación, continúe con el soporte vital avanzado y el soporte vital avanzado en trauma para la estabilización. [[K8 C2 s. 624]]</li>
<li>Un equipo móvil formado por un anestesiólogo, personal de enfermería de urgencias o de cuidados intensivos y un terapeuta respiratorio puede apoyar a los pacientes críticos en el triaje. [[K8 C2 s. 626]]</li>
</ul>
<h3>Evaluación con TOXALS</h3>
<p>Utilice la secuencia <b>ABCDDEE</b>. [[K8 C2 s. 626]] El enfoque, que según el libro se definió en 1996, adapta el soporte vital básico, el soporte vital cardiaco avanzado y el soporte vital avanzado en trauma a la exposición tóxica. [[K8 C2 s. 625]] En el escenario y en el hospital se emplean los mismos epígrafes de evaluación. [[K8 C2 s. 625–626]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Orden</th><th>Evaluación</th></tr></thead><tbody>
<tr><td>A · B · C</td><td>Vía aérea, respiración y circulación. [[K8 C2 s. 626]]</td></tr>
<tr><td>D · D</td><td>Pérdida de función neurológica y fármacos. [[K8 C2 s. 626]]</td></tr>
<tr><td>E · E</td><td>Exposición y entorno. [[K8 C2 s. 626]]</td></tr>
</tbody></table></div>
<h3>Herido grave con agente desconocido</h3>
<ul><li>Solicite urea y electrolitos, gasometría arterial, glucosa, lactato, calcio, fósforo y magnesio. [[K8 C2 s. 625]]</li>
<li>Junto con el hemograma completo, busque trastornos de la coagulación y realice un análisis de orina. [[K8 C2 s. 625]]</li>
<li>Realice un electrocardiograma (ECG) y una radiografía de tórax. [[K8 C2 s. 625]]</li>
<li>Reserve muestras de orina y sangre para estudios posteriores. [[K8 C2 s. 625]] Para proteger al personal, guarde todas las muestras de sangre en un lugar seguro. [[K8 C2 s. 625]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-grip"><h2>Riesgo del procedimiento en la preparación ante una pandemia</h2>
<p class="intro">Al planificar la respuesta a una pandemia de gripe A, hay que reducir tanto la transmisión de paciente a paciente como la de paciente a trabajador. [[K8 C2 s. 627]] Si se va a intervenir sobre la vía aérea, valore por separado los aerosoles que pueden generarse durante el procedimiento. [[K8 C2 s. 627]]</p>
<div class="viz"><div class="viz-head"><h3>Diferencia entre gotitas y aerosol</h3></div><div data-viz="rs04b_grip"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Compare la atención cercana de rutina con la intervención que puede generar aerosoles. [[K8 C2 s. 627]]</p></div>
<h3>Preparación ante un nuevo brote</h3>
<p>En el caso de la viruela, la vacunación mundial hizo posible la erradicación. [[K8 C2 s. 626]] El libro cita la viruela, la poliomielitis y el sarampión como ejemplos de iniciativas de erradicación dirigidas a los seres humanos. [[K8 C2 s. 626]] Miller subraya que una nueva pandemia puede comenzar con una transmisión de animales a personas. [[K8 C2 s. 626]]</p>
<p>Una modificación importante de las proteínas de superficie del virus de la gripe A se denomina cambio antigénico mayor. [[K8 C2 s. 626]] Si la inmunidad de la población es baja y la transmisión entre personas continúa, puede desarrollarse una pandemia. [[K8 C2 s. 626]] El libro menciona al menos 10 pandemias de gripe A en los últimos 300 años. [[K8 C2 s. 626]]</p>
<div class="note">Las experiencias de 1918–1919 (H1N1), 1957 (H2N2), 1968 (H3N2) y 2009 (H1N1) llaman la atención sobre la necesidad de atención masiva y sobre la preparación clínica. [[K8 C2 s. 626–627]]</div>
<p>Que en la pandemia de H1N1 de 2009 se registraran en EE. UU. más de 60 millones de casos en un año muestra que la preparación clínica no puede planificarse solo en función del número de muertes. [[K8 C2 s. 626]] Durante un brote, la función del anestesiólogo incluye manejar la vía aérea, prestar soporte en cuidados intensivos y limitar la exposición del equipo. [[K8 C2 s. 626–627]]</p>
<h3>Atención cercana y traslado</h3>
<ul><li>Se considera que la transmisión natural se produce sobre todo por gotitas a corta distancia y por contacto. [[K8 C2 s. 627]] Pueden formarse gotitas grandes al hablar, toser, estornudar o realizar una aspiración, así como durante una broncoscopia. [[K8 C2 s. 627]]</li>
<li>Como las gotitas grandes no permanecen suspendidas en el aire, para este mecanismo por sí solo no se necesita un flujo de aire especial. [[K8 C2 s. 627]] No se conocen del todo las condiciones en las que puede producirse la transmisión aérea. [[K8 C2 s. 627]]</li>
<li>Las precauciones estándar incluyen la higiene de manos, los guantes y la bata. [[K8 C2 s. 630]] Miller indica también precauciones frente a gotitas en los casos sospechosos o confirmados de gripe, síndrome respiratorio agudo severo (SRAS) y síndrome respiratorio de Oriente Medio (MERS). [[K8 C2 s. 630]]</li>
<li>Al entrar en la habitación de un paciente con sospecha de gripe, póngase al menos una mascarilla facial. [[K8 C2 s. 630–631]] Esta norma se aplica también en el área de espera preoperatoria y en la unidad de cuidados posanestésicos. [[K8 C2 s. 630–631]]</li>
<li>Si es médicamente adecuado, coloque una mascarilla al paciente durante el traslado dentro del hospital e incluya en este plan el trayecto de ida y vuelta al quirófano. [[K8 C2 s. 631]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> La recomendación común del libro sobre gotitas no basta por sí sola para el MERS. [[K8 C2 s. 630]] Los CDC recomiendan añadir a las precauciones estándar las de contacto y por vía aérea en los casos sospechosos o confirmados de MERS, y usar protección ocular y protección respiratoria de al menos el nivel N95.</aside>
<h3>Procedimientos que pueden generar aerosoles</h3>
<p>En la intubación y la broncoscopia pueden formarse aerosoles. [[K8 C2 s. 627]] A la luz de los datos limitados, Miller considera razonables en estos procedimientos las precauciones frente a la transmisión aérea y una protección más alta, como la N95. [[K8 C2 s. 627]] Esta distinción es importante para el anestesiólogo que maneja la vía aérea en urgencias, en planta, en el quirófano y en cuidados intensivos. [[K8 C2 s. 627]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-sars"><h2>Riesgo de transmisión hospitalaria de los coronavirus</h2>
<p class="intro">Las experiencias con el SRAS y el MERS muestran el riesgo que supone para los trabajadores sanitarios el contacto estrecho durante la atención al paciente. [[K8 C2 s. 627–628]]</p>
<div class="viz"><div class="viz-head"><h3>Edad y mortalidad en el SRAS</h3></div><div data-viz="rs04b_sars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Seleccione el grupo de edad y atienda a los signos de desigualdad. [[K8 C2 s. 627]]</p></div>
<h3>SRAS</h3>
<p>En esta zoonosis causada por el coronavirus asociado al SRAS, las primeras investigaciones se centraron en las civetas de los mercados de animales vivos. [[K8 C2 s. 627]] Al no poder confirmarse la infección en civetas silvestres ni criadas en granjas, se consideró a los murciélagos como el reservorio natural más probable. [[K8 C2 s. 627]]</p>
<ul><li>Las vías principales de transmisión son las gotitas y el contacto directo. [[K8 C2 s. 627]] La afectación extrapulmonar incluye el hígado, el riñón, las glándulas sudoríparas, la paratiroides, la hipófisis, el páncreas, las glándulas suprarrenales y el cerebro. [[K8 C2 s. 627]]</li>
<li>Además de las secreciones respiratorias, también puede haber transmisión por heces, orina y sudor. [[K8 C2 s. 627]] Por ello el libro apunta a un EPI que proteja más allá de las precauciones frente a gotitas y contacto. [[K8 C2 s. 627]]</li>
<li>En el brote de 2003 se notificaron 8096 casos y 774 muertes en 29 países. [[K8 C2 s. 627]] En Ontario se notificaron 361 casos y 33 muertes (9%); más de la mitad de los casos eran trabajadores sanitarios, entre ellos tres anestesiólogos y un intensivista. [[K8 C2 s. 627]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Edad</th><th>Mortalidad del SRAS en la Tabla 68.8</th></tr></thead><tbody>
<tr><td>Menos de 24 años</td><td>Menos del 1%. [[K8 C2 s. 627]]</td></tr>
<tr><td>24–44 años</td><td>6%. [[K8 C2 s. 627]]</td></tr>
<tr><td>45–64 años</td><td>15%. [[K8 C2 s. 627]]</td></tr>
<tr><td>Más de 65 años</td><td>Más del 50%. [[K8 C2 s. 627]]</td></tr>
</tbody></table></div>
<h3>MERS</h3>
<p>El coronavirus asociado al MERS se describió por primera vez en pacientes con neumonía adquirida en la comunidad en Arabia Saudí y se notificó a la OMS en septiembre de 2012. [[K8 C2 s. 627]] Los dromedarios son el reservorio principal probable. [[K8 C2 s. 628]] Los detalles del contacto directo o indirecto no están claros, pero es importante el antecedente de consumo de carne poco cocinada y de leche de camella sin pasteurizar. [[K8 C2 s. 628]]</p>
<p>Las pruebas de transmisión de persona a persona fuera del ámbito sanitario son limitadas. [[K8 C2 s. 628]] En la mayoría de los casos que recoge el libro hubo contacto estrecho en un centro sanitario. [[K8 C2 s. 628]] Por ello debe tenerse en cuenta el antecedente de viajes internacionales. [[K8 C2 s. 628]]</p>
<div class="note">En Corea del Sur, en 2015, 186 casos y 36 muertes que siguieron a la consulta de un paciente y afectaron a varias instituciones muestran las consecuencias de un control de la infección insuficiente. [[K8 C2 s. 628]]</div>
<p>El resumen de Miller de septiembre de 2018 notifica 2260 casos confirmados en 27 países y 803 muertes asociadas (35,5%). [[K8 C2 s. 627–628]] Más del 80% de los casos se vinculan a la exposición en Arabia Saudí. [[K8 C2 s. 628]] Las notificaciones proceden sobre todo de Arabia Saudí, los Emiratos Árabes Unidos y Corea del Sur. [[K8 C2 s. 628]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-ebola"><h2>Del déficit de líquidos al shock en el ébola</h2>
<p class="intro">En la enfermedad por el virus del Ébola (EVE), la diarrea y los vómitos progresivos pueden terminar en una pérdida grave de líquidos y electrolitos. [[K8 C2 s. 630]] En la fase tardía puede agravarse la fuga capilar. [[K8 C2 s. 630]]</p>
<div class="viz"><div class="viz-head"><h3>Circulación y fuga capilar</h3></div><div data-viz="rs04b_ebola"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Compare la pérdida de líquido intravascular, la perfusión tisular y la fuga de la fase tardía. [[K8 C2 s. 630]]</p></div>
<h3>Antecedentes de transmisión</h3>
<p>El virus del Ébola es un filovirus zoonótico de ARN que puede causar enfermedad en humanos y otros primates. [[K8 C2 s. 628]] Se piensa que los murciélagos frugívoros africanos son el reservorio, aunque esto no está confirmado. [[K8 C2 s. 628]] El virus de Marburgo también puede causar fiebre hemorrágica viral grave en humanos. [[K8 C2 s. 629]]</p>
<p>De las cinco especies del virus del Ébola que trata el libro, cuatro se asocian a enfermedad en humanos. [[K8 C2 s. 628]] La letalidad notificada de la especie Zaire es del 60–90%. [[K8 C2 s. 628]] Para las especies Sudán, Bosque de Taï y Bundibugyo se notifican tasas más bajas. [[K8 C2 s. 628–629]] La especie Reston se ha asociado a enfermedad en primates no humanos y cerdos. [[K8 C2 s. 629]]</p>
<ul><li>En los antecedentes de contacto, pregunte por sangre, saliva, vómito, heces, orina, sudor, secreción nasal, semen y otras secreciones genitales. [[K8 C2 s. 629]]</li>
<li>El contacto de líquidos infectados con las mucosas o con la piel lesionada puede causar transmisión. [[K8 C2 s. 629]] El libro no aporta pruebas de que el virus del Ébola se transmita por vía aérea. [[K8 C2 s. 629]]</li>
<li>El periodo de incubación es de 2–21 días. [[K8 C2 s. 629–630]] En el brote de 2014 se halló una media de 11,4 días, sin diferencias notificadas entre países. [[K8 C2 s. 630]]</li>
</ul>
<h3>¿Qué molestias aparecen antes de la consulta?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Desde el inicio de los síntomas hasta la detección del caso</th><th>Frecuencia notificada</th></tr></thead><tbody>
<tr><td>Fiebre y fatiga</td><td>Fiebre 87,1% y fatiga 76,4%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Aparato digestivo</td><td>Vómitos 67,6%, diarrea 65,6%, inapetencia 64,5% y dolor abdominal 44,3%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Cefalea</td><td>53,4%. [[K8 C2 s. 630]]</td></tr>
</tbody></table></div>
<h3>Signos de empeoramiento</h3>
<ul><li>A la deshidratación y los trastornos electrolíticos graves pueden seguir la <a href="#/dersler/yogun/04b">lesión renal aguda</a>, la hipoperfusión, el síndrome de respuesta inflamatoria sistémica (SRIS) y el shock. [[K8 C2 s. 630]]</li>
<li>La fuga capilar que se agrava en la fase tardía rara vez se acompaña de dificultad respiratoria. [[K8 C2 s. 630]]</li>
<li>Puede disminuir el nivel de conciencia y pueden aparecer convulsiones y coma. [[K8 C2 s. 630]] En la fase final de la vida pueden verse coagulación intravascular diseminada, necrosis hepática, insuficiencia renal y hemorragia gastrointestinal. [[K8 C2 s. 630]]</li>
<li>El fallo multiorgánico que no responde al soporte puede terminar en la muerte. [[K8 C2 s. 630]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-seri"><h2>¿Qué soportes pueden hacer falta durante el ingreso?</h2>
<p class="intro">Miller presenta conjuntamente los hallazgos y las intervenciones durante el ingreso de 27 pacientes con EVE tratados en EE. UU. o Europa. [[K8 C2 s. 630]] Estos porcentajes describen un periodo distinto al de los síntomas iniciales registrados durante el brote. [[K8 C2 s. 630]]</p>
<div class="viz"><div class="viz-head"><h3>Hallazgos e intervenciones en la misma serie</h3></div><div data-viz="rs04b_seri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · Compare las proporciones de intervención con los hallazgos. [[K8 C2 s. 630]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tabla 68.10</th><th>Lo notificado durante el ingreso</th></tr></thead><tbody>
<tr><td>Digestivo y fiebre</td><td>Diarrea 100%, fiebre 93%, vómitos 74%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Respiratorio</td><td>Necesidad de oxígeno suplementario 70%, hipoxemia 52%, edema pulmonar 44%, insuficiencia respiratoria 33%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Catéteres</td><td>Catéter venoso central 67%, sonda urinaria permanente 63% y tubo rectal 44%. [[K8 C2 s. 630]]</td></tr>
<tr><td>Otros hallazgos</td><td>SRIS 59%, exudación por el punto de acceso vascular 52% y alteración del ECG 41%. [[K8 C2 s. 630]]</td></tr>
</tbody></table></div>
<div class="card"><h3>Caso clínico · Tres pacientes que necesitaron soporte avanzado</h3>
<p>De los 11 pacientes tratados en EE. UU., tres varones traídos de África Occidental necesitaron ventilación mecánica y tratamiento renal sustitutivo. [[K8 C2 s. 630]] Los tres desarrollaron diarrea grave y disfunción respiratoria, circulatoria, renal y hepática. [[K8 C2 s. 630]] Dos presentaron encefalopatía. [[K8 C2 s. 630]]</p>
<p>En dos pacientes, la acidosis láctica refractaria y la distensión abdominal en las últimas 12 h sugirieron perforación o isquemia gastrointestinal. [[K8 C2 s. 630]] De los tres pacientes, uno sobrevivió y dos fallecieron. [[K8 C2 s. 630]]</p>
</div>
<h3>¿Cómo interpretar los resultados?</h3>
<p>En el brote de África Occidental, que se declaró terminado en junio de 2016, se notificaron 28.610 casos y 11.308 muertes (39%). [[K8 C2 s. 629]] Esta carga superó los menos de 2500 casos notificados en todo el mundo entre 1976 y 2014. [[K8 C2 s. 629]]</p>
<p>El libro da una mortalidad del 18,5% en el grupo tratado en EE. UU. y Europa, del 37–74% en los centros de tratamiento con recursos limitados y del 66% en las series históricas. [[K8 C2 s. 630]] Los hallazgos de la primera consulta son similares en los centros de ambas regiones. [[K8 C2 s. 630]] Los pacientes críticos que sobrevivieron acudieron pronto en el curso de la enfermedad. [[K8 C2 s. 630]] La intervención precoz puede ser beneficiosa, pero las observaciones por sí solas no demuestran una relación de causa y efecto. [[K8 C2 s. 630]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-unite"><h2>Planifique la intervención en la unidad de aislamiento</h2>
<p class="intro">Miller considera una cultura de seguridad que enseñe a los trabajadores a protegerse a sí mismos y al paciente más importante que la arquitectura de la unidad. [[K8 C2 s. 630]] En los casos sospechosos o confirmados, intervenga solo si es imprescindible para la atención del paciente. [[K8 C2 s. 631]]</p>
<div class="viz"><div class="viz-head"><h3>Relación entre las zonas limpias y sucias</h3></div><div data-viz="rs04b_unite"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática · En el ejemplo de Nebraska, localice el material limpio, el área de atención y la entrada del personal. [[K8 C2 s. 631]]</p></div>
<h3>Separación de áreas</h3>
<p>La entrada del personal y el vestuario están separados de la entrada de pacientes y de material. [[K8 C2 s. 631]] En el lado limpio hay material y personal no contaminados. [[K8 C2 s. 631]] La esclusa, el puesto de enfermería y el autoclave de residuos son otros componentes de la unidad. [[K8 C2 s. 631]]</p>
<p>Las habitaciones de los pacientes, el laboratorio de cabecera y la sala de material sucio están en el lado sucio. [[K8 C2 s. 631]] Los equipos de esta zona se consideran contaminados. [[K8 C2 s. 631]]</p>
<h3>Acceso vascular</h3>
<ul><li>En el ébola, no coloque un catéter central ni periférico solo con fines de monitorización hemodinámica. [[K8 C2 s. 631]]</li>
<li>Considere el catéter si se necesita un acceso crítico para la toma de muestras de sangre, que reduzca las punciones repetidas, o para administrar líquidos, electrolitos y fármacos vasoactivos. [[K8 C2 s. 631]]</li>
<li>En la línea arterial, elija la extremidad superior si es posible. [[K8 C2 s. 632]] Evite la región de la arteria femoral por el riesgo de contaminación con heces. [[K8 C2 s. 632]]</li>
</ul>
<h3>Ventilación e intubación</h3>
<p>La ventilación no invasiva con presión positiva puede aerosolizar líquidos que contengan virus. [[K8 C2 s. 632]] Este riesgo afecta al personal también en otras enfermedades de alta contagiosidad. [[K8 C2 s. 632]] Si se tienen en cuenta además los riesgos de vómito, hematemesis y aspiración, puede preferirse la intubación precoz a pesar de su propio riesgo de aerosoles. [[K8 C2 s. 632]]</p>
<ul><li>Prepare la intubación de forma planificada antes de que surjan las condiciones de urgencia. [[K8 C2 s. 632]]</li>
<li>Compruebe que están al alcance los fármacos que puedan hacer falta y todo el equipo para asegurar la vía aérea. [[K8 C2 s. 632]]</li>
<li>Antes de entrar en la zona del paciente, reserve tiempo para ponerse el EPI adecuado al nivel de protección biológica necesario. [[K8 C2 s. 632]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-kke"><h2>¿Quién supervisa el equipo de protección?</h2>
<p class="intro">En la atención a pacientes con ébola, el momento de mayor riesgo de contaminación inadvertida puede ser la retirada del EPI. [[K8 C2 s. 632]] Durante toda la retirada debe haber un observador cuya única tarea sea vigilar al trabajador. [[K8 C2 s. 632]]</p>
<div class="viz"><div class="viz-head"><h3>De la capucha a las cubiertas de los pies</h3></div><div data-viz="rs04b_kke"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Seleccionando los números, examine el equipo mínimo que el libro describe para la atención a pacientes con ébola. [[K8 C2 s. 632]]</p></div>
<h3>Antes de entrar en la habitación · Lista de equipo mínimo de Miller</h3>
<p>Todo el equipo debe repasar las instrucciones de protección específicas del agente. [[K8 C2 s. 632]] El personal de anestesia debe tener especialmente en cuenta el protocolo de la institución para infecciones respiratorias, por el contacto estrecho con las secreciones orales y respiratorias. [[K8 C2 s. 630]]</p>
<ul><li>Use un mono o una prenda de protección desechable, resistente al agua y con capucha. [[K8 C2 s. 632]]</li>
<li>Use una mascarilla N95 y una pantalla facial completa desechable. [[K8 C2 s. 632]]</li>
<li>Compruebe los guantes dobles herméticos y las cubiertas impermeables de los pies y las piernas. [[K8 C2 s. 632]]</li>
<li>En los procedimientos con alto riesgo de generar aerosoles, el libro recomienda además con firmeza un respirador purificador de aire motorizado. [[K8 C2 s. 632]]</li>
</ul>
<h3>A la salida</h3>
<p>El observador vigila cada fase de la retirada del equipo de protección y durante ese tiempo no asume ninguna otra tarea. [[K8 C2 s. 632]] Esta práctica forma parte de la preparación para los entornos de habitación del paciente, quirófano y cuidados intensivos, en los que los trabajadores están expuestos a un riesgo alto. [[K8 C2 s. 630–632]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="rs04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs04b-p2"><h2>Part II · SOE 4 · Reanimación y urgencias</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En tres pacientes con ébola traídos de África Occidental, la diarrea grave y el fallo multiorgánico hicieron necesarios la ventilación y el tratamiento renal sustitutivo. [[K8 C2 s. 630]] Si le llaman para atender a estos pacientes, ¿cómo organizaría al equipo y planificaría el acceso vascular y la intervención sobre la vía aérea?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Evito el contacto de los líquidos infectados con las mucosas y la piel lesionada. [[K8 C2 s. 629]] Separo las zonas limpias y sucias. [[K8 C2 s. 631]]</li>
<li>Según el protocolo de la institución, compruebo la capucha, la ropa de protección, los guantes dobles, las cubiertas de piernas y pies y la protección facial y respiratoria. [[K8 C2 s. 630–632]] Si el riesgo de aerosoles es alto, preveo utilizar el respirador purificador de aire motorizado que recomienda Miller. [[K8 C2 s. 632]]</li>
<li>Evalúo el trastorno electrolítico asociado a la diarrea y los vómitos, la hipoperfusión, la lesión renal y el shock. [[K8 C2 s. 630]]</li>
<li>Planifico el acceso crítico para la toma de muestras y el tratamiento y, si hace falta una línea arterial, prefiero la extremidad superior. [[K8 C2 s. 631–632]]</li>
<li>Sopeso el riesgo de vómito y aspiración junto con el riesgo de aerosoles del soporte no invasivo y preveo que puede ser necesaria una intubación precoz. [[K8 C2 s. 632]]</li>
<li>Planifico de antemano los fármacos, el material de vía aérea y el tiempo de colocación del equipo, y designo a una persona cuya única función en la salida sea vigilar la retirada del EPI. [[K8 C2 s. 632]]</li></ol>
<div class="note"><b>Dibuje/Explique</b><p>Señale la entrada del personal, el vestuario, el material limpio, la habitación del paciente y el área de material sucio. [[K8 C2 s. 631]] Explique la función del observador a la salida. [[K8 C2 s. 632]]</p></div>
<h3>Preguntas adicionales</h3><ul><li>¿Cuándo puede agravarse la fuga capilar? [[K8 C2 s. 630]]</li><li>¿Qué inconveniente tiene la región femoral al elegir la línea arterial? [[K8 C2 s. 632]]</li><li>Al trasladar al quirófano a un paciente con sospecha de gripe, ¿quién lleva puesta la mascarilla? [[K8 C2 s. 631]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs04b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Controle las entradas sucias e inicie pronto el soporte vital en la zona de descontaminación. [[K8 C2 s. 624–625]]</li>
<li>El manejo de la vía aérea se complica por el desprendimiento de tejido tras la exposición a vesicantes y por las secreciones y el broncoespasmo en el cuadro colinérgico. [[K8 C2 s. 622–623]]</li>
<li>En la exposición a radiación, los vómitos intensos obligan a valorar la protección de la vía aérea. [[K8 C2 s. 623]]</li>
<li>En la gripe, las necesidades de protección pueden diferir entre la atención de rutina y el procedimiento que genera aerosoles. [[K8 C2 s. 627]]</li>
<li>En el ébola, planifique de antemano las intervenciones críticas y vigile sin interrupción la retirada del equipo. [[K8 C2 s. 631–632]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="04b"></div>
<nav class="ders-gec"><a href="#/dersler/resus/04a">← Desastres naturales, síndrome de aplastamiento, triaje de traumatismos por explosión y víctimas en masa, y gestión del mando de incidentes hospitalario</a><a href="#/dersler/resus/05a">Siguiente: Monitorización fisiológica de la RCP de alta calidad (ETCO₂, PPC), manejo de la parada cardiaca en el paciente con DAVI y RCPE (ECMO-RCP) →</a></nav></section>`,
};
