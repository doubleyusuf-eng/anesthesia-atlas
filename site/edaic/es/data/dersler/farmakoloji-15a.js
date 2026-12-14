VERI.sorular = VERI.sorular || {};
VERI.sorular['far15a-1'] = {
  no: 1, kagit: 'Paper A · Farmacología', kok: 'Potencial de acción y mecanismos de las arritmias', kaynak: '[[K3 s. 238–240]]',
  onermeler: [
    { t: 'En el nodo SA, los canales lentos de tipo L se abren a −40 mV.', d: true, n: 'Al alcanzarse este umbral, la entrada de Ca²⁺ produce la despolarización. [[K3 s. 238]]' },
    { t: 'En la meseta de la fase 2 de la célula contráctil, un estímulo más fuerte inicia una nueva despolarización.', d: false, n: 'La meseta se encuentra dentro del período refractario absoluto. [[K3 s. 238]]' },
    { t: 'En el modelo de reentrada nodal AV, el período refractario de la vía lenta es más largo que el de la vía rápida.', d: false, n: 'La vía lenta se recupera antes. [[K3 s. 240]]' },
    { t: 'En el miocardio isquémico, si la posdespolarización alcanza el umbral, puede iniciarse una taquiarritmia.', d: true, n: 'La isquemia puede generar oscilaciones del potencial de membrana capaces de alcanzar el umbral. [[K3 s. 239]]' },
    { t: 'En el WPW, el haz de Kent se encuentra dentro del nodo AV.', d: false, n: 'El haz de Kent es una vía accesoria separada del nodo AV. [[K3 s. 240]]' },
  ],
};
VERI.sorular['far15a-2'] = {
  no: 2, kagit: 'Paper A · Farmacología', kok: 'Efectos y toxicidad de la digoxina', kaynak: '[[K3 s. 241–243]]',
  onermeler: [
    { t: 'La digoxina acorta el período refractario del nodo AV.', d: false, n: 'Los efectos directos y vagales prolongan el período refractario. [[K3 s. 241]]' },
    { t: 'La hipopotasemia aumenta la toxicidad cardíaca de la digoxina.', d: true, n: 'La corrección de la hipopotasemia forma parte del tratamiento de la toxicidad. [[K3 s. 243]]' },
    { t: 'En quien toma digoxina, la depresión característica del ST indica por sí sola toxicidad.', d: false, n: 'Este cambio del ECG es uno de los efectos de la digoxina que pueden verse sin toxicidad. [[K3 s. 242]]' },
    { t: 'La insuficiencia renal prolonga la semivida de eliminación de la digoxina.', d: true, n: 'La digoxina se elimina por el riñón en su mayor parte sin cambios. [[K3 s. 242]]' },
    { t: 'Los fragmentos Fab se unen a la digoxina con mayor afinidad que su receptor.', d: true, n: 'Esta diferencia de afinidad aleja la digoxina de su lugar de acción. [[K3 s. 243]]' },
  ],
};
VERI.sorular['far15a-3'] = {
  no: 3, kagit: 'Paper A · Farmacología', kok: 'Características distintivas de los fármacos para la TSV', kaynak: '[[K3 s. 243–246]]',
  onermeler: [
    { t: 'La adenosina convierte el aleteo auricular en ritmo sinusal.', d: false, n: 'El circuito del aleteo no depende del nodo AV y la adenosina enlentece la respuesta ventricular. [[K3 s. 243]]' },
    { t: 'El dipiridamol puede aumentar el efecto de la adenosina al inhibir su captación.', d: true, n: 'La inhibición de la captación puede potenciar el efecto de la adenosina. [[K3 s. 244]]' },
    { t: 'La biodisponibilidad oral del verapamilo es de aproximadamente un 25% por el metabolismo de primer paso.', d: true, n: 'Aunque la absorción intestinal es de aproximadamente un 90%, la pérdida por el efecto de primer paso es elevada. [[K3 s. 245]]' },
    { t: 'Las esterasas eritrocitarias hidrolizan rápidamente el esmolol.', d: true, n: 'Este metabolismo limita la semivida de eliminación a 10 min. [[K3 s. 246]]' },
    { t: 'La quinidina aumenta el efecto de los relajantes musculares despolarizantes.', d: true, n: 'Aumenta el efecto de los relajantes tanto despolarizantes como no despolarizantes. [[K3 s. 246]]' },
  ],
};

const A15A_NAV = [
  ['potansiyel','Potencial de acción'], ['devre','Arritmias'], ['sinif','Clasificación'], ['digoksin','Digoxina'],
  ['adenozin','Adenosina'], ['verapamil','Verapamilo'], ['beta','β-bloqueantes'], ['kinidin','Quinidina'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];

SAYFALAR['dersler/farmakoloji/15a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 15 · Lección 15a',
  baslik: 'Arritmias, clasificación y fármacos para las taquiarritmias supraventriculares',
  lede: 'El enlentecimiento de la conducción en el nodo auriculoventricular (AV) puede terminar una taquicardia que depende de este nodo. [[K3 s. 243]] En la fibrilación auricular, en cambio, este mismo nodo es la diana para controlar la frecuencia ventricular. [[K3 s. 242]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A15A_NAV.map(([id, ad],i) => `<button type="button" data-scroll="a15a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a15a-potansiyel">
<h2>¿Qué célula determina el ritmo del corazón?</h2>
<p class="intro">El nodo sinoauricular (SA) de la aurícula derecha es el tejido que se despolariza espontáneamente más rápido y determina la frecuencia cardíaca. [[K3 s. 238]]</p>
<div class="viz"><div class="viz-head"><h3>Del potencial del nodo a las cinco fases del miocito</h3></div><div data-viz="a15a_potansiyel"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Curvas esquemáticas y cualitativas, sin escala de tiempo. [[K3 s. 238–239]]</p></div>
<p>Los distintos potenciales de acción de los tejidos que generan impulsos, los que los conducen y los que se contraen permiten el trabajo coordinado del corazón. [[K3 s. 238]] En el nodo, el prepotencial asciende lentamente hasta el umbral, mientras que el potencial de reposo de la célula contráctil es más estable, en torno a −80 mV. [[K3 s. 238]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe en la fase 1 una salida de Cl⁻. La corriente principal de la repolarización precoz es la corriente transitoria de salida de K⁺.</div>
</section>
<section class="wrap blk ders-sec" id="a15a-devre">
<h2>¿Cómo entra el impulso en un circuito?</h2>
<p class="intro">En las dos vías del nodo AV, distintas anatómica y fisiológicamente, la rama de conducción rápida se recupera tarde y la de conducción lenta, pronto. [[K3 s. 240]]</p>
<div class="viz"><div class="viz-head"><h3>Del latido normal a la taquicardia autosostenida</h3></div><div data-viz="a15a_devre"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. Las flechas indican la dirección de la conducción y la cruz, la vía refractaria. [[K3 s. 240]]</p></div>
<ul class="ozet">
<li><b>Reentrada.</b> Tras el potencial de acción viene el período refractario; si el impulso que retorna encuentra tejido recuperado, el circuito puede comportarse como un foco ectópico. [[K3 s. 239–240]] La vía accesoria del circuito análogo del síndrome de Wolff–Parkinson–White (WPW), el haz de Kent, es independiente del nodo AV. [[K3 s. 240]]</li>
<li><b>Automatismo aumentado.</b> En la isquemia o la hipopotasemia, el potencial de reposo del tejido contráctil puede volverse inestable y el tejido puede alcanzar el umbral antes que el nodo SA. [[K3 s. 239]]</li>
<li><b>Posdespolarizaciones.</b> En el miocardio isquémico, las oscilaciones del potencial de membrana pueden alcanzar el umbral y desencadenar una taquiarritmia. [[K3 s. 239]]</li>
<li><b>Bradiarritmia.</b> El libro describe la alteración de la conducción desde el nodo SA hacia el tejido circundante. [[K3 s. 240]] El bloqueo de segundo y tercer grado tiene importancia clínica y puede requerir atropina, estimulación β o marcapasos. [[K3 s. 240]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a15a-sinif">
<h2>Mecanismo de acción y uso clínico</h2>
<p class="intro">La clasificación de Vaughan–Williams agrupa los fármacos según su mecanismo de acción, pero no incluye la digoxina ni la adenosina. [[K3 s. 240–241]]</p>
<table class="tbl"><thead><tr><th>Subclase</th><th>Bloqueantes de los canales de Na⁺</th></tr></thead><tbody>
<tr><th scope="row">Ia</th><td>Quinidina, procainamida, disopiramida. [[K3 s. 241]]</td></tr>
<tr><th scope="row">Ib</th><td>Lidocaína, mexiletina, fenitoína. [[K3 s. 241]]</td></tr>
<tr><th scope="row">Ic</th><td>Flecainida, propafenona. [[K3 s. 241]]</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Período refractario con el canal de Na⁺ bloqueado</h3></div><div data-viz="a15a_sinif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 241]]</p></div>
<p>Las subclases de la clase I se distinguen por su efecto sobre el período refractario. [[K3 s. 241]] Las clases pueden solaparse; por ejemplo, el libro atribuye al sotalol actividad de clase I, II y III. [[K3 s. 240]]</p>
<div class="cols"><div class="card"><h3>Otras clases</h3><ul>
<li><b>II · Bloqueo de los receptores β-adrenérgicos.</b> Propranolol, atenolol, esmolol. [[K3 s. 241]]</li>
<li><b>III · Bloqueo de los canales de K⁺.</b> Amiodarona, bretilio, sotalol. [[K3 s. 241]]</li>
<li><b>IV · Bloqueo de los canales de Ca²⁺.</b> Verapamilo, diltiazem. [[K3 s. 241]]</li></ul></div>
<div class="card"><h3>Grupos según el uso</h3><ul>
<li><b>Taquiarritmia supraventricular (TSV).</b> Digoxina, adenosina, verapamilo, β-bloqueantes, quinidina. [[K3 s. 240]]</li>
<li><b>Taquiarritmia ventricular (TV).</b> Lidocaína, mexiletina. [[K3 s. 240]]</li>
<li><b>TSV y TV.</b> Amiodarona, flecainida, procainamida, disopiramida, propafenona, sotalol. [[K3 s. 240]]</li>
<li><b>Toxicidad por digoxina.</b> Fenitoína. [[K3 s. 240]]</li></ul></div></div></section>
<section class="wrap blk ders-sec" id="a15a-digoksin">
<h2>Digoxina · fuerza de contracción y respuesta ventricular</h2>
<p class="intro">La digoxina aumenta la fuerza de contracción y la excitabilidad del miocardio y enlentece la conducción AV. [[K3 s. 241]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo modifica la digoxina el equilibrio iónico del miocito?</h3></div><div data-viz="a15a_digoksin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 241]]</p></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro dice que el aumento de Na⁺ incrementa el intercambio con el Ca²⁺ externo. Cuando aumenta el Na⁺ intracelular, el intercambiador Na⁺/Ca²⁺ expulsa menos Ca²⁺ y este se acumula en la célula.</div>
<p>En el efecto directo se prolonga el período refractario del nodo AV y del haz de His y disminuye la conductividad. En el efecto indirecto aumenta la liberación de ACh en los receptores muscarínicos cardíacos, la conducción se enlentece aún más y el período refractario se prolonga. [[K3 s. 241]]</p>
<p>En la fibrilación auricular (FA), la frecuencia auricular no permite una respuesta ventricular 1:1. [[K3 s. 242]] Al enlentecer la conducción AV baja la frecuencia ventricular, se alarga el tiempo para el flujo coronario y aumentan el llenado ventricular y el gasto cardíaco. [[K3 s. 242]]</p>
<div class="cols"><div class="card"><h3>Presentación y dosis</h3><ul>
<li>Es un glucósido obtenido de la hoja de Digitalis lanata (dedalera) y se presenta en comprimidos de 62,5–250 µg, elixir de 50 µg/ml y preparado intravenoso (IV) de 100–250 µg/ml. [[K3 s. 241]]</li>
<li>La absorción intramuscular es variable y la inyección se asocia con dolor y necrosis tisular. [[K3 s. 241]]</li>
<li>La dosis de carga se administra de forma fraccionada durante 24 h y es de 1,0–1,5 mg. La dosis de mantenimiento es de 125–500 µg al día y el intervalo terapéutico es de 1–2 µg/l. [[K3 s. 241]]</li></ul></div>
<div class="card"><h3>Uso</h3><ul><li>Se usa mucho en la FA y el aleteo; en el corazón normal tiene muy poco efecto. [[K3 s. 241]]</li>
<li>En la insuficiencia cardíaca, el aumento inicial del gasto puede no mantenerse y otros fármacos pueden dar mejores resultados. [[K3 s. 241]]</li>
<li>Se evita la digoxina en la extrasístole ventricular o la TV, porque el aumento de la excitabilidad puede desencadenar una fibrilación ventricular. [[K3 s. 241]]</li></ul></div></div>
<h3>¿Cuándo sugiere toxicidad un cambio del ECG?</h3>
<ul class="ozet"><li><b>ECG esperado.</b> La prolongación del PR, la depresión característica del ST, el aplanamiento de la T y el acortamiento del QT no indican toxicidad por sí solos. [[K3 s. 242]]</li>
<li><b>Efectos adversos cardíacos.</b> El índice terapéutico es bajo y los efectos adversos son frecuentes. [[K3 s. 242]] Pueden aparecer latidos ventriculares prematuros, bigeminismo, bloqueo AV de cualquier tipo, incluido el de tercer grado, ritmo de la unión y taquicardia auricular o ventricular. [[K3 s. 242]] La hipopotasemia, la hipercalcemia y los cambios del pH pueden desencadenarlos. [[K3 s. 242]]</li>
<li><b>Cardioversión con corriente continua.</b> Con niveles tóxicos, la descarga puede iniciar una arritmia ventricular grave. [[K3 s. 242]] El libro recomienda suspender la digoxina 24 h antes de una cardioversión electiva. [[K3 s. 242]]</li>
<li><b>Efectos extracardíacos.</b> Pueden aparecer anorexia, náuseas, vómitos, diarrea y letargia. [[K3 s. 242]] Son frecuentes los problemas visuales, incluida la alteración de la discriminación rojo–verde, y la cefalea. [[K3 s. 242]] Con el uso prolongado aparece ginecomastia y, rara vez, exantema que puede acompañarse de eosinofilia. [[K3 s. 242]]</li></ul>
<h3>¿Qué fármacos modifican el nivel de digoxina?</h3>
<ul class="ozet"><li><b>Lo aumentan.</b> Amiodarona, captopril, eritromicina, carbenoxolona y verapamilo. [[K3 s. 242]]</li>
<li><b>Lo reducen.</b> Antiácidos, colestiramina, fenitoína y metoclopramida. [[K3 s. 242]]</li>
<li><b>Efecto variable.</b> Nifedipino y diltiazem pueden no modificar el nivel o elevarlo ligeramente. [[K3 s. 242]]</li></ul>
<h3>Evaluación y tratamiento de la toxicidad</h3>
<p>Un nivel plasmático superior a 2,5 µg/l se asocia con toxicidad y por debajo de 10 µg/l los problemas graves son poco frecuentes. [[K3 s. 242]] La relación entre el nivel y la gravedad clínica es débil. [[K3 s. 242]] El libro asocia siempre con la muerte las dosis superiores a 30 mg si no se usa el fragmento de anticuerpo específico (Fab). [[K3 s. 242]]</p>
<ul class="ozet"><li><b>Lavado.</b> Requiere precaución porque, al aumentar el tono vagal, puede agravar la bradicardia o causar una parada. [[K3 s. 243]]</li>
<li><b>Potasio.</b> Se corrigen tanto la hiperpotasemia que puede aparecer por la inhibición de la bomba como la hipopotasemia, que aumenta la toxicidad cardíaca. [[K3 s. 243]]</li>
<li><b>Ritmo.</b> En la bradicardia sintomática se prefieren la atropina o el marcapasos, porque la infusión de catecolaminas puede desencadenar arritmias adicionales. [[K3 s. 243]] En la arritmia ventricular pueden usarse lidocaína o fenitoína. [[K3 s. 243]]</li>
<li><b>Fab específico.</b> Está indicado cuando el nivel supera 20 µg/l, si hay una arritmia potencialmente mortal o si la hiperpotasemia no se controla. [[K3 s. 243]] El fragmento de IgG se une a la digoxina con más fuerza que su receptor y la aleja del lugar de acción. [[K3 s. 243]] El complejo inactivo se elimina por el riñón y, ante una nueva exposición, pueden aparecer hipersensibilidad o anafilaxia. [[K3 s. 243]]</li></ul></section>
<section class="wrap blk ders-sec" id="a15a-adenozin">
<h2>Adenosina · bloqueo nodal de acción breve</h2>
<p class="intro">El descenso transitorio de la frecuencia ventricular con adenosina ayuda a distinguir el mecanismo de la taquiarritmia. [[K3 s. 243]]</p>
<div class="viz"><div class="viz-head"><h3>¿Disminuye la frecuencia o se interrumpe el circuito?</h3></div><div data-viz="a15a_adenozin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las tiras de ritmo esquemáticas muestran la misma duración. FA: fibrilación auricular. [[K3 s. 243]]</p></div>
<p>Este nucleósido púrico natural, presente en todas las células, está formado por la base adenina y la pentosa D-ribosa. [[K3 s. 243]] El libro explica su efecto en el corazón por los receptores A₁ propios de los nodos SA y AV. [[K3 s. 243]] La apertura de los canales de K⁺ hiperpolariza la membrana, las proteínas Gᵢ reducen el AMPc y en el nodo AV se produce un enlentecimiento marcado de la frecuencia. [[K3 s. 243]]</p>
<ul class="ozet"><li><b>Administración.</b> La solución incolora de 3 mg/ml en viales se conserva a temperatura ambiente. [[K3 s. 243]] Se administra en bolo IV, preferentemente por una vía central, con dosis crecientes de 3–12 mg. [[K3 s. 244]]</li>
<li><b>Ritmo.</b> Por su semivida corta, los efectos adversos son breves, aunque pueden resultar muy molestos para el paciente. [[K3 s. 243]] Al acortar el período refractario auricular, puede iniciar una FA o un aleteo. [[K3 s. 243]] Está contraindicada en el bloqueo AV de segundo o tercer grado y en la enfermedad del seno. [[K3 s. 243]]</li>
<li><b>Efectos extracardíacos.</b> Pueden aparecer molestias torácicas, disnea y rubefacción facial. [[K3 s. 244]] El riesgo de broncoespasmo exige precaución en el asma. [[K3 s. 244]]</li>
<li><b>Interacción.</b> El dipiridamol puede aumentar el efecto al impedir la captación celular; las metilxantinas, en especial la aminofilina, pueden antagonizarlo. [[K3 s. 244]]</li></ul></section>
<section class="wrap blk ders-sec" id="a15a-verapamil">
<h2>Verapamilo · tres sitios de acción del bloqueo de los canales de tipo L</h2>
<p class="intro">El verapamilo es un antagonista competitivo de los canales de Ca²⁺ y su efecto es relativamente marcado en el tejido cardíaco. [[K3 s. 244]]</p>
<div class="viz"><div class="viz-head"><h3>Corriente de calcio en el canal de tipo L</h3></div><div data-viz="a15a_verapamil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 244]]</p></div>
<ul class="ozet"><li><b>Presentación.</b> Hay comprimidos recubiertos con película y de liberación modificada, y una solución IV de 2,5 mg/ml. [[K3 s. 244]]</li>
<li><b>Uso.</b> En la TSV puede reducir la frecuencia o restablecer el ritmo sinusal y también se usa en la FA y el aleteo. [[K3 s. 244]] Otros usos son la profilaxis de la angina y el tratamiento de la hipertensión. [[K3 s. 244]]</li>
<li><b>Vía accesoria.</b> En la TSV asociada al WPW, la conducción por la vía accesoria puede aumentar y desencadenar una TV. [[K3 s. 244]] Si la función del ventrículo izquierdo está alterada, puede aparecer insuficiencia cardíaca. [[K3 s. 244]]</li>
<li><b>Uso combinado.</b> Con digoxina, β-bloqueantes o halotano, el enlentecimiento de la conducción AV puede dar lugar a bradicardia grave y bloqueo AV. [[K3 s. 244]] El verapamilo puede aumentar la digoxina sérica. [[K3 s. 244]] Se ha descrito que el zumo de pomelo aumenta el nivel de verapamilo y se evita su consumo durante el tratamiento. [[K3 s. 244]]</li></ul></section>
<section class="wrap blk ders-sec" id="a15a-beta">
<h2>β-bloqueantes y esmolol · control de la frecuencia</h2>
<p class="intro">Los β-bloqueantes, que antagonizan el efecto de las catecolaminas, enlentecen tanto la formación del impulso como la conducción AV. [[K3 s. 245]]</p>
<div class="viz"><div class="viz-head"><h3>Intervalo entre dos latidos con bloqueo β</h3></div><div data-viz="a15a_beta"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 245]]</p></div>
<ul class="ozet"><li><b>Efectos de clase.</b> El efecto de estabilización de membrana de clase I que muestran algunos es probablemente limitado en la clínica. [[K3 s. 245]] El sotalol bloquea además los canales de K⁺ y prolonga la repolarización (clase III). [[K3 s. 245]]</li>
<li><b>Ritmo.</b> El uso antiarrítmico se limita al control de la frecuencia en la TSV paroxística, la FA y la taquicardia sinusal por exceso de catecolaminas. [[K3 s. 245]] Tras un infarto agudo de miocardio pueden reducir las arritmias y prevenir nuevos infartos. [[K3 s. 245]]</li>
<li><b>Otros usos.</b> Hipertensión, angina, infarto de miocardio, tirotoxicosis, ansiedad, profilaxis de la migraña y tratamiento tópico del glaucoma. [[K3 s. 245]]</li></ul>
<div class="cols"><div class="card"><h3>Lugar del esmolol y su presentación</h3>
<p>El esmolol, relativamente cardioselectivo y de inicio y fin de acción rápidos, se usa en el tratamiento a corto plazo de la taquicardia y la hipertensión perioperatorias y en la TSV aguda. [[K3 s. 245]] No tiene actividad simpaticomimética intrínseca ni estabilizadora de membrana. [[K3 s. 245]]</p>
<ul><li>El preparado transparente de 2,5 g/10 ml se diluye antes de la infusión y la dosis es de 50–200 µg.kg⁻¹.min⁻¹. [[K3 s. 245]]</li><li>El preparado de 100 mg/10 ml se ajusta con bolos de 10 mg según el efecto. [[K3 s. 245]]</li></ul></div>
<div class="card"><h3>Efectos adversos del esmolol</h3><ul><li>A dosis altas, por el bloqueo β₂, requiere precaución en el asma. [[K3 s. 245]]</li><li>Como otros β-bloqueantes, puede desencadenar insuficiencia cardíaca; su acción breve limita la duración de estos efectos adversos. [[K3 s. 245]]</li><li>Irrita las venas y su extravasación puede causar necrosis tisular. [[K3 s. 245]]</li></ul></div></div></section>
<section class="wrap blk ders-sec" id="a15a-kinidin">
<h2>Quinidina · período refractario y tono vagal</h2>
<p class="intro">Las opciones con menos efectos adversos han reducido el uso de la quinidina, pero aún puede emplearse en la TSV, incluidos la FA y el aleteo, y en los latidos ectópicos ventriculares. [[K3 s. 246]]</p>
<div class="viz"><div class="viz-head"><h3>Fase 0 y período refractario con quinidina</h3></div><div data-viz="a15a_kinidin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 246]]</p></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro dice que la quinidina no modifica la duración del potencial de acción. El bloqueo de los canales de K⁺ por la quinidina puede prolongar la repolarización y la duración del potencial de acción.</div>
<p>La quinidina también antagoniza el tono vagal. [[K3 s. 246]]</p>
<p>En la FA o el aleteo, antes de la quinidina se enlentece la conducción AV con un β-bloqueante, un antagonista de los canales de Ca²⁺ o digoxina. [[K3 s. 246]] De lo contrario, la conducción AV puede aumentar y la frecuencia ventricular igualar a la auricular. [[K3 s. 246]]</p>
<ul class="ozet"><li><b>Corazón y circulación.</b> Los efectos adversos son frecuentes y llegan a ser inaceptables hasta en el 30% de los pacientes. [[K3 s. 246]] Pueden aparecer bloqueo cardíaco, taquicardia sinusal vagolítica y arritmias ventriculares. [[K3 s. 246]] En el ECG pueden prolongarse el PR y el QT y ensancharse el QRS. [[K3 s. 246]] La depresión miocárdica directa, agravada por el bloqueo α o la hiperpotasemia, puede causar hipotensión. [[K3 s. 246]]</li>
<li><b>Cinchonismo.</b> La toxicidad en el sistema nervioso central se manifiesta con acúfenos, visión borrosa, alteración de la audición, cefalea y confusión. [[K3 s. 246]]</li>
<li><b>Interacciones.</b> La quinidina desplaza la digoxina de sus lugares de unión y eleva su nivel sérico. [[K3 s. 246]] La fenitoína, inductora de las enzimas hepáticas, reduce el nivel de quinidina, mientras que la cimetidina, inhibidora, lo eleva. [[K3 s. 246]] Aumenta el efecto de los relajantes musculares despolarizantes y no despolarizantes. [[K3 s. 246]]</li></ul>
<h3>Compare la cinética de los fármacos</h3>
<div class="tbl-wrap"><table class="tbl a15a-kinetik"><thead><tr><th>Fármaco</th><th>Absorción y distribución</th><th>Eliminación</th></tr></thead><tbody>
<tr><th scope="row">Digoxina</th><td>La absorción intestinal depende de la formulación; la biodisponibilidad oral es &gt;70%, la unión a proteínas ≈25% y el volumen de distribución de 5–10 l/kg. [[K3 s. 242]] El volumen aumenta de forma marcada en la tirotoxicosis y disminuye en el hipotiroidismo. [[K3 s. 242]]</td><td>El metabolismo hepático es mínimo y la mayor parte se elimina sin cambios por filtración glomerular y secreción tubular activa. [[K3 s. 242]] La semivida es de ≈35 h y se prolonga de forma marcada en la insuficiencia renal. [[K3 s. 242]]</td></tr>
<tr><th scope="row">Adenosina</th><td>Tras el bolo IV, los eritrocitos la captan. [[K3 s. 244]]</td><td>Se desamina con rapidez en el plasma y su semivida es inferior a 10 s. [[K3 s. 244]]</td></tr>
<tr><th scope="row">Verapamilo</th><td>La absorción oral es de ≈90%, la biodisponibilidad de ≈25% por el intenso metabolismo de primer paso, la unión a proteínas de ≈90% y el volumen de distribución de 3–5 l/kg. [[K3 s. 245]]</td><td>Al menos 12 metabolitos inactivos formados en el hígado se eliminan por la orina. [[K3 s. 245]] La semivida es de 3–7 h y se prolonga con dosis altas por saturación de las enzimas hepáticas. [[K3 s. 245]]</td></tr>
<tr><th scope="row">Esmolol</th><td>Se usa solo por vía IV. El 60% se une a proteínas y el volumen de distribución es de 3,5 l/kg. [[K3 s. 246]]</td><td>Las esterasas de los eritrocitos forman un metabolito ácido inactivo de semivida larga y alcohol metílico; la semivida del esmolol es de 10 min. [[K3 s. 246]] Como las esterasas son distintas de la colinesterasa plasmática, el efecto de la succinilcolina (suxametonio) no se prolonga. [[K3 s. 246]]</td></tr>
<tr><th scope="row">Quinidina</th><td>Se absorbe bien en el intestino; la biodisponibilidad oral es de ≈75% y la unión a proteínas de ≈90%. [[K3 s. 246]]</td><td>Sus metabolitos hepáticos son activos y se eliminan sobre todo por la orina; la semivida de eliminación es de 5–9 h. [[K3 s. 246]]</td></tr>
</tbody></table></div></section>
<section class="wrap blk ders-sec" id="a15a-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far15a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far15a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far15a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a15a-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En una taquicardia por reentrada en la que participa el nodo AV y en el aleteo auricular, ¿qué espera ver tras administrar adenosina? Explique la diferencia a partir del circuito, el receptor y la cinética del fármaco.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Cuando un impulso auricular precoz encuentra la vía rápida refractaria, desciende por la vía lenta. [[K3 s. 240]]</li>
<li>Retorna por la vía rápida ya recuperada y puede volver a entrar en la vía lenta, de período refractario corto. [[K3 s. 240]]</li>
<li>En los nodos, la activación de A₁ abre los canales de K⁺, se produce hiperpolarización y el AMPc disminuye a través de Gᵢ. [[K3 s. 243]]</li>
<li>Cuando se interrumpe el circuito que incluye el nodo AV, puede volver el ritmo sinusal. [[K3 s. 243]]</li>
<li>El circuito del aleteo persiste porque no depende del nodo AV, pero el enlentecimiento de la respuesta ventricular ayuda al diagnóstico por ECG. [[K3 s. 243]]</li>
<li>El efecto del bolo IV es breve: por la desaminación plasmática y la captación por los eritrocitos, la semivida es inferior a 10 s. [[K3 s. 244]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Marque las dos vías nodales y la bajada y el retorno del impulso precoz. [[K3 s. 240]] Al lado, coloque el ritmo auricular que persiste en el aleteo y la respuesta ventricular enlentecida por la adenosina. [[K3 s. 243]]</div><div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo cambian la respuesta el dipiridamol o la aminofilina? [[K3 s. 244]] ¿Qué riesgo conlleva el verapamilo en el WPW? [[K3 s. 244]]</div></div></section>
<section class="wrap blk ders-sec" id="a15a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Si un impulso precoz encuentra la vía rápida refractaria y la lenta abierta, puede iniciarse una reentrada. [[K3 s. 240]]</li>
<li>En las subclases de la clase I, el período refractario se prolonga (Ia), se acorta (Ib) o no cambia (Ic), respectivamente. [[K3 s. 241]]</li>
<li>La digoxina reduce la frecuencia ventricular en la FA y gana tiempo para el llenado. [[K3 s. 242]]</li>
<li>La adenosina puede terminar una taquicardia que depende del nodo AV y, en el aleteo, enlentece la respuesta ventricular. [[K3 s. 243]]</li>
<li>El verapamilo actúa sobre los canales L y los β-bloqueantes, sobre el efecto de las catecolaminas. [[K3 s. 244–245]]</li>
<li>En la FA y el aleteo, si no se enlentece antes la conducción AV, con quinidina la frecuencia ventricular puede alcanzar la auricular. [[K3 s. 246]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="15a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/14b">← 14b · Antagonistas de los receptores β-adrenérgicos</a><a href="#/dersler/farmakoloji/15b">Siguiente: 15b · Antiarrítmicos ventriculares y de acción mixta →</a></nav></section>`,
};
