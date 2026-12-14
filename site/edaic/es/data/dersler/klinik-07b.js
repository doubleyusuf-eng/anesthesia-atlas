VERI.sorular = VERI.sorular || {};
VERI.sorular['kl07b-1'] = {
  no: 1, kok: 'Isquemia y protección metabólica', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1095–1098]]',
  onermeler: [
    {t:'En la isquemia aumenta el potasio intracelular.', d:false, n:'El potasio intracelular disminuye mientras se acumula sodio. [[K7 s. 1095]]'},
    {t:'Incluso tras el silencio eléctrico, el enfriamiento puede reducir la demanda metabólica.', d:true, n:'La hipotermia suprime, además de la actividad eléctrica, el metabolismo basal. [[K7 s. 1097]]'},
    {t:'La vasoconstricción por hipocapnia puede agravar la isquemia cerebral.', d:true, n:'En la isquemia el objetivo es la normocapnia. [[K7 s. 1098]]'},
    {t:'Lograr el silencio eléctrico con propofol elimina la demanda energética basal.', d:false, n:'Aunque desaparezca el coste de la actividad eléctrica, la demanda basal persiste. [[K7 s. 1097]]'},
    {t:'Una pérdida marcada de función en la penumbra indica daño irreversible.', d:false, n:'El tejido que sigue viable puede recuperarse por completo si el flujo se normaliza con rapidez. [[K7 s. 1096]]'}
  ]
};
VERI.sorular['kl07b-2'] = {
  no: 2, kok: 'Registro electrofisiológico bajo anestesia', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1099–1101]]',
  onermeler: [
    {t:'El óxido nitroso puede aumentar a la vez la frecuencia y la amplitud del EEG.', d:true, n:'Con óxido nitroso se observa una activación de gran amplitud. [[K7 s. 1099]]'},
    {t:'Los potenciales evocados visuales son las respuestas menos afectadas por los anestésicos.', d:false, n:'Las respuestas visuales son las más afectadas y las auditivas de tronco encefálico, las menos. [[K7 s. 1100]]'},
    {t:'La ketamina suele aumentar la amplitud de la respuesta evocada de latencia corta.', d:true, n:'En las señales de latencia corta, el efecto típico de la ketamina es el aumento de la amplitud. [[K7 s. 1100]]'},
    {t:'En la cirugía aórtica se prefieren los potenciales evocados motores para evaluar la perfusión de la parte anterior de la médula espinal.', d:true, n:'La respuesta motora evalúa la parte anterior de la médula espinal, mientras que la somatosensorial explora las cordones dorsales. [[K7 s. 1100]]'},
    {t:'Cambiar con frecuencia la concentración del agente inhalatorio facilita la interpretación de los potenciales evocados.', d:false, n:'Los cambios frecuentes hacen la interpretación casi imposible. [[K7 s. 1100–1101]]'}
  ]
};
VERI.sorular['kl07b-3'] = {
  no: 3, kok: 'Perfusión en la endarterectomía carotídea', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1101–1105]]',
  onermeler: [
    {t:'El sangrado retrógrado desde la carótida distal mide de forma cuantitativa el flujo colateral.', d:false, n:'El sangrado retrógrado es un signo subjetivo de circulación colateral. [[K7 s. 1102]]'},
    {t:'En el paciente despierto se puede vigilar durante el pinzamiento la fuerza de prensión de la mano contralateral.', d:true, n:'La mano contralateral se explora cada 2–5 minutos y se mantiene el contacto verbal con el paciente. [[K7 s. 1102]]'},
    {t:'La manipulación del seno carotídeo puede provocar bradicardia vagal.', d:true, n:'La estimulación vagal por manipulación del seno puede enlentecer la frecuencia cardiaca. [[K7 s. 1104]]'},
    {t:'Tras retirar la pinza puede aparecer hipotensión en la estenosis carotídea grave.', d:true, n:'La hipotensión que sigue a la retirada de la pinza es especialmente frecuente en la estenosis avanzada. [[K7 s. 1104]]'},
    {t:'En el síndrome de hiperperfusión, la cefalea puede preceder a la hemiparesia.', d:true, n:'Pasadas unas horas puede aparecer cefalea y, en casos graves, hemiparesia. [[K7 s. 1105]]'}
  ]
};

const KL07B_OKUMA = {
  hucre: [
    'Cuando el flujo sanguíneo cerebral desciende por debajo de 10 mL/100 g/min, la función celular se altera y las bombas iónicas ya no pueden mantener viable la célula. [[K7 s. 1095]] Aquí la caída del flujo sobrecarga a la neurona por dos vías: llegan menos sustratos para producir energía y los productos del metabolismo se eliminan del tejido con más lentitud. [[K7 s. 1095]]',
    'Cuando disminuye el ATP, las bombas que transportan el calcio al exterior de la célula y a los depósitos intracelulares resultan insuficientes. [[K7 s. 1095–1096]] El aumento del sodio intracelular y la liberación de glutamato también contribuyen a que el calcio se acumule en el citoplasma. [[K7 s. 1095–1096]]',
    'El glutamato estimula el receptor NMDA y hace que entre aún más calcio en la célula. [[K7 s. 1096]] De ahí procede el posible beneficio protector de los bloqueadores NMDA. [[K7 s. 1096]] Si el calcio permanece elevado, se activan lipasas y proteasas y progresa el daño estructural de la neurona. [[K7 s. 1096]]',
    'Cuando el flujo sanguíneo se restablece, los radicales libres derivados del oxígeno pueden causar un daño añadido. [[K7 s. 1096]] La inflamación y el edema pueden agravar la lesión e inducir la apoptosis celular. [[K7 s. 1096]]'
  ],
  koruma: [
    'En la isquemia focal, el tejido que rodea el núcleo gravemente dañado puede seguir viable aunque su función esté muy alterada. [[K7 s. 1096]] Se considera que en esta penumbra el flujo es inferior a 15 mL/100 g/min. [[K7 s. 1096]] Este valor expresa cuán limitada es la perfusión del tejido que rodea el núcleo; no significa que la función de esa zona se haya perdido de forma permanente. [[K7 s. 1096]]',
    'La isquemia global puede producirse cuando cesa toda la circulación o cuando el encéfalo sufre una hipoxia generalizada. [[K7 s. 1096]] Cuando la causa es corregible, el objetivo prioritario es restablecer la circulación eficaz y la oxigenación arterial. [[K7 s. 1096]]'
  ],
  koruma_res: [
    'En el corte axial se observan el núcleo del infarto, gravemente dañado, la penumbra recuperable que lo rodea y la ACM con trombo en la cisura de Silvio. [[K7 s. 1096]]'
  ],
  enerji: [
    'La hipotermia reduce en todo el encéfalo la demanda energética tanto de las funciones basales como de la actividad eléctrica. [[K7 s. 1097]] Incluso cuando el EEG queda totalmente silente, el enfriamiento sigue reduciendo la demanda metabólica. [[K7 s. 1097]]',
    'Los anestésicos capaces de producir silencio eléctrico pueden suprimir el gasto energético de la actividad eléctrica. [[K7 s. 1097]] Un EEG suprimido con estos agentes no indica que haya disminuido la demanda energética de los procesos celulares basales. [[K7 s. 1097]]'
  ],
  eeg: [
    'Con anestesia superficial o por estímulo quirúrgico puede verse activación. [[K7 s. 1099]] En el registro predominan las ondas de alta frecuencia y bajo voltaje. [[K7 s. 1099]] Fíjese en que, en el esquema, caben más ondas en el mismo intervalo y la distancia entre sus crestas y valles es pequeña. [[K7 s. 1099]]',
    'La anestesia profunda o la disfunción cerebral pueden producir depresión del EEG. [[K7 s. 1099]] Las ondas se enlentecen y predomina la actividad de alto voltaje. [[K7 s. 1099]] Cuando el trazado se enlentece, el aumento del tamaño de las ondas por sí solo no indica activación; lea la amplitud junto con la frecuencia. [[K7 s. 1099]]',
    'A concentraciones altas, el isoflurano, el desflurano y el sevoflurano pueden producir un patrón de brote-supresión en el EEG. [[K7 s. 1099]] Localice en el esquema los periodos de supresión que se intercalan entre los grupos de actividad y, después, examine la misma ventana temporal en la opción de silencio eléctrico. [[K7 s. 1097–1099]]',
    'Con dosis altas de barbitúricos, etomidato o propofol, el EEG puede suprimirse hasta el silencio eléctrico. [[K7 s. 1100]]'
  ],
  yol: [
    'Los potenciales evocados somatosensoriales exploran la integridad funcional de las cordones dorsales y de la corteza sensitiva. [[K7 s. 1100]] Pueden utilizarse en la resección de tumores espinales, la instrumentación de la columna y la cirugía carotídea y aórtica. [[K7 s. 1100]]',
    'En la cirugía aórtica, los potenciales evocados motores permiten una mejor evaluación de la perfusión medular. [[K7 s. 1100]] Este registro refleja sobre todo la función de la parte anterior de la médula. [[K7 s. 1100]] Aunque en la misma intervención aórtica también pueda vigilarse la respuesta somatosensorial, la región medular sobre la que informa cada respuesta es distinta. [[K7 s. 1100]]',
    'En la cirugía de fosa posterior pueden utilizarse los potenciales evocados auditivos de tronco encefálico. [[K7 s. 1100]] Se evalúa la integridad del octavo par craneal y de las vías auditivas por encima del puente. [[K7 s. 1100]] En esta opción, la respuesta auditiva vigilada ocupa el extremo opuesto al de la respuesta visual en cuanto a sensibilidad al efecto de los anestésicos. [[K7 s. 1100]]',
    'Los potenciales evocados visuales pueden utilizarse durante la extirpación de grandes tumores hipofisarios. [[K7 s. 1100]] Las estructuras vigiladas son el nervio óptico y la corteza occipital. [[K7 s. 1100]]'
  ],
  klemp: [
    'Si en la anestesia regional la sedación se mantiene al mínimo, la función neurológica, tanto global como focal, puede vigilarse de forma continua. [[K7 s. 1102]] Compruebe la fuerza de prensión de la mano contralateral cada 2–5 minutos mientras mantiene la conversación para valorar la conciencia. [[K7 s. 1102]]',
    'Bajo anestesia general, tanto los agentes inhalatorios como los intravenosos pueden modificar el EEG. [[K7 s. 1104]] Aun así, los cambios marcados del EEG que aparecen con el pinzamiento se distinguen con facilidad. [[K7 s. 1104]] Si se detecta un cambio isquémico al colocar la pinza, el cirujano tiene la oportunidad de intervenir. Un cortocircuito (shunt) puede mantener el flujo sanguíneo al hemisferio ipsilateral durante la reparación. [[K7 s. 1104]]',
    'Si se emplea la monitorización de la saturación cerebral, compare el valor tras el pinzamiento con el valor basal del propio paciente. [[K7 s. 1104]] Una disminución del 10–20% respecto al valor basal aconseja valorar la colocación de un cortocircuito. [[K7 s. 1104]] Lo que se tiene en cuenta es cuánto se aleja la saturación de la que el paciente tenía antes del pinzamiento. [[K7 s. 1104]]'
  ],
  klemp_res: [
    'La imagen muestra al paciente despierto y con la cara descubierta durante una endarterectomía carotídea derecha. Se observan la zona del bloqueo del plexo cervical superficial, los sensores de oximetría cerebral en la frente, la pelota para apretar con la mano izquierda contralateral y la monitorización invasiva de la presión arterial. [[K7 s. 1102–1105]]'
  ],
  zaman: [
    'Que la debilidad del lado izquierdo se advierta en la recuperación no demuestra por sí solo que comenzara durante la operación. [[K7 s. 1101]] Si ya existía una pérdida de fuerza en el lado izquierdo, la hemiparesia que ahora se observa puede ser un hallazgo antiguo. [[K7 s. 1101]] Cuando se comprueba que la pérdida de fuerza es nueva, el mecanismo más probable es la embolia de arteria a arteria y la evaluación debe iniciarse de inmediato. [[K7 s. 1101–1105]]',
    'Cuando la estenosis es muy avanzada, restablecer el flujo al hemisferio afectado puede dar lugar a un cuadro clínico distinto. [[K7 s. 1105]] En este cuadro, el síntoma de alarma suele ser una cefalea que comienza pasadas unas horas, y la hemiparesia aparece en los casos graves. [[K7 s. 1105]]'
  ],
  karotis: [
    'En el paciente con estenosis avanzada, puede desarrollarse un síndrome de hiperperfusión cuando se restablece el flujo sanguíneo del mismo hemisferio. [[K7 s. 1105]]',
    'En los pacientes que desarrollan síndrome de hiperperfusión, la estenosis carotídea suele superar el 95%. [[K7 s. 1105]]',
    'La luz residual de la arteria carótida afectada suele ser inferior a 1 mm. [[K7 s. 1105]]'
  ]
};
function kl07bSekil(id, ad) {
  return `<div class="viz"><div class="viz-head"><b>${ad}</b></div><div data-viz="kl07b_${id}"><ul>${KL07B_OKUMA[id].map(t=>`<li>${t}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p></div>`;
}
const KL07B_NAV = [['hucre','Daño celular'],['koruma','Proteger la penumbra'],['enerji','Protección metabólica'],['eeg','EEG'],['yol','Potenciales evocados'],['klemp','Pinzamiento carotídeo'],['vaka','Caso en la URPA'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/klinik/07b'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 7 · Lección 07b',
  baslik:'Isquemia cerebral, estrategias de protección cerebral y monitorización electrofisiológica',
  lede:'Si el EEG se enlentece al colocar la pinza carotídea, ¿cómo lo interpreta? En un paciente que no puede apretar con la mano contralateral durante la recuperación, ¿qué querría saber en primer lugar?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL07B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl07b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl07b-hucre"><h2>¿Qué le ocurre a la neurona cuando se interrumpe el flujo sanguíneo?</h2>
<p class="intro">El encéfalo consume mucho oxígeno y depende casi por completo del metabolismo aerobio de la glucosa para producir energía. [[K7 s. 1095]]</p>
${kl07bSekil('hucre','Equilibrio de ATP, iones y Ca²⁺ en la neurona al caer el flujo')}
<p>La interrupción de la perfusión o del aporte de glucosa, o la hipoxemia grave, alteran con rapidez la función cerebral. [[K7 s. 1095]] Una segunda consecuencia del flujo bajo es que los metabolitos potencialmente tóxicos no se eliminan del tejido de forma suficiente. [[K7 s. 1095]] Si la presión de oxígeno, el flujo sanguíneo y el aporte de glucosa no se normalizan con rapidez, en la mayoría de los casos se agotan las reservas de ATP y comienza el daño neuronal irreversible. [[K7 s. 1095]]</p>
<ul><li><b>Metabolismo anaerobio.</b> Aumenta el cociente lactato/piruvato; el potasio intracelular disminuye mientras el sodio aumenta. [[K7 s. 1095]]</li>
<li><b>Daño de membrana.</b> El aumento de los ácidos grasos libres y la mayor actividad de la ciclooxigenasa y de la lipoxigenasa llevan a la formación de prostaglandinas y leucotrienos. [[K7 s. 1096]] Algunos de ellos son potentes mediadores del daño celular. [[K7 s. 1096]]</li>
<li><b>Reparación.</b> Los metabolitos tóxicos acumulados alteran tanto las funciones que la célula aún mantiene como los mecanismos que reparan el daño. [[K7 s. 1096]] El daño por radicales libres, que comienza cuando la sangre vuelve al tejido, puede sumarse al que se produjo mientras el flujo estaba interrumpido. [[K7 s. 1096]]</li></ul>
<p><a href="#/dersler/fizyoloji/48">Fisiología · Flujo sanguíneo cerebral</a></p></section>
<section class="wrap blk ders-sec" id="kl07b-koruma"><h2>¿Qué tejido es recuperable?</h2>
<p class="intro">La isquemia puede ser focal (parcial) o global (completa), pero en ambas el enfoque más eficaz es prevenir el daño. [[K7 s. 1096–1097]]</p>
${kl07bSekil('koruma','Isquemia focal y global: núcleo, penumbra y umbrales de flujo')}
${kl07bSekil('koruma_res','Núcleo del infarto y penumbra en la isquemia cerebral focal')}
<div class="kl07b-kartlar"><div class="card"><h3>Isquemia focal</h3><p>Pertenecen a este grupo los ictus embólicos, hemorrágicos y ateroscleróticos, así como los traumatismos romos, penetrantes o quirúrgicos. [[K7 s. 1096]] A veces es posible reabrir un vaso ocluido y colocar en él un stent. [[K7 s. 1096]] Si el flujo se normaliza con rapidez y el daño adicional se limita, la penumbra puede recuperar por completo su función. [[K7 s. 1096]]</p></div>
<div class="card"><h3>Isquemia global</h3><p>La parada cardiaca o la parada circulatoria programada pueden interrumpir la perfusión de todo el encéfalo. [[K7 s. 1096]] La insuficiencia respiratoria grave y la asfixia, incluidos el ahogamiento y los accidentes anestésicos, pueden dejar todo el encéfalo en hipoxia. [[K7 s. 1096]]</p></div></div>
<p>Si es posible corregir la circulación, la oxigenación arterial o la capacidad de la sangre para transportar oxígeno, hay que aprovechar esa oportunidad. [[K7 s. 1096]] Cuando no es posible reabrir el vaso ni restablecer el aporte de oxígeno, el tratamiento se centra en proteger de más daño a las neuronas que aún están vivas. [[K7 s. 1096]] En la isquemia focal y en la global, los objetivos comunes son mejorar la presión de perfusión cerebral (PPC), reducir la demanda basal y eléctrica y, si es posible, bloquear los mediadores del daño. [[K7 s. 1096–1097]]</p>
<h3>¿Qué protegemos a pie de cama?</h3>
<ul><li><b>Perfusión.</b> Para una PPC adecuada, evite la hipotensión arterial, el aumento de la presión venosa y el aumento de la presión intracraneal. [[K7 s. 1098]]</li>
<li><b>Aporte de oxígeno.</b> Mantenga la capacidad de la sangre para transportar oxígeno y la presión arterial de oxígeno en valores normales. [[K7 s. 1098]]</li>
<li><b>Glucosa.</b> Mantenga la glucemia por debajo de 180 mg/dL, porque la hiperglucemia aumenta el daño neurológico tras la isquemia, tanto focal como global. [[K7 s. 1098]]</li>
<li><b>Ventilación.</b> Mantenga la normocapnia. [[K7 s. 1098]] La vasoconstricción cerebral por hipocapnia puede agravar la isquemia. [[K7 s. 1098]] La hipercapnia, en cambio, puede desviar la sangre del territorio isquémico hacia otras regiones en la isquemia focal (fenómeno de robo) o empeorar la acidosis intracelular. [[K7 s. 1098]]</li></ul>
<p>Según el libro, en neuroanestesia las intervenciones con más probabilidad de mejorar el resultado del paciente son estas medidas generales de cuidado. [[K7 s. 1098]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-enerji"><h2>¿Cómo se distinguen la hipotermia y la supresión anestésica?</h2>
<p class="intro">La diferencia fundamental entre el enfriamiento y el efecto de los anestésicos es qué gasto energético persiste cuando el EEG queda silente. [[K7 s. 1097]]</p>
${kl07bSekil('enerji','Demanda energética basal y de la actividad eléctrica')}
<ul><li><b>Enfriamiento.</b> La hipotermia es un método de protección propuesto tanto para la isquemia focal como para la global. [[K7 s. 1097]] La hipotermia profunda se utiliza con frecuencia en la parada circulatoria completa de hasta una hora. [[K7 s. 1097]] El enfriamiento reduce además los radicales libres y otros mediadores del daño isquémico. [[K7 s. 1097]]</li>
<li><b>Supresión eléctrica.</b> Los barbitúricos, el etomidato, el propofol, el isoflurano, el desflurano y el sevoflurano pueden producir brote-supresión. [[K7 s. 1097]] Al enumerar en este grupo los agentes capaces de producir silencio completo, el libro deja fuera el desflurano y el sevoflurano. [[K7 s. 1097]] Salvo los barbitúricos, el efecto de estos fármacos varía entre las distintas regiones del encéfalo. [[K7 s. 1097]]</li>
<li><b>Posibles protectores.</b> El bloqueo de la acción del glutamato en el receptor NMDA por la ketamina podría tener un efecto protector. También se ha propuesto el xenón con este fin. [[K7 s. 1096–1097]] Se ha comunicado que la dexmedetomidina podría ser protectora en niños con riesgo de neurotoxicidad por anestesia general. [[K7 s. 1097]] Los estudios que apuntan a una posible neurotoxicidad anestésica, sobre todo en lactantes, hacen discutible el papel protector de los agentes volátiles. [[K7 s. 1097]]</li>
<li><b>Tratamiento específico.</b> El nimodipino se utiliza en el tratamiento del vasoespasmo asociado a la hemorragia subaracnoidea. [[K7 s. 1097]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl07b-eeg"><h2>Interprete el cambio del EEG en función de la profundidad anestésica</h2>
<p class="intro">En la endarterectomía carotídea (EC), el EEG permite vigilar si la perfusión cerebral es adecuada; para valorar la profundidad anestésica suele emplearse el EEG procesado. [[K7 s. 1099]]</p>
${kl07bSekil('eeg','Patrón de EEG según el agente y la dosis')}
<p class="viz-foot">Los trazados son esquemáticos. Compare con el trazado en vigilia la activación y la depresión a partir de la frecuencia y la amplitud de las ondas; la escala de dosis de abajo muestra qué patrón produce cada agente y a qué dosis. [[K7 s. 1099–1100]]</p>
<p>La mayoría de los anestésicos producen primero activación a dosis subanestésicas y, al aumentar la dosis, una depresión cada vez más marcada. [[K7 s. 1099]] Por eso, cuando se observa un cambio en el monitor, hay que valorar a la vez el estímulo quirúrgico, el nivel de anestesia y la perfusión cerebral. [[K7 s. 1098–1099]]</p>
<table class="kl07b-tablo"><caption>Hallazgo del EEG según el agente anestésico</caption><thead><tr><th scope="col">Agente</th><th scope="col">¿Qué cambia en el registro?</th></tr></thead><tbody>
<tr><th scope="row">Isoflurano, desflurano, sevoflurano</th><td>A dosis altas (&gt;1,2–1,5 CAM) puede verse brote-supresión. [[K7 s. 1099]]</td></tr>
<tr><th scope="row">Óxido nitroso</th><td>Aumentan la frecuencia y la amplitud, y aparece una activación de gran amplitud. [[K7 s. 1099]]</td></tr>
<tr><th scope="row">Benzodiazepinas</th><td>Pueden producir en el EEG tanto activación como depresión. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Barbitúricos, etomidato, propofol</th><td>Siguen una evolución similar y, entre los agentes intravenosos de uso habitual, son los que a dosis altas pueden producir brote-supresión y silencio eléctrico. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Opioides</th><td>El efecto típico es una depresión del EEG que se hace más profunda al aumentar la dosis. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Ketamina</th><td>Primero aparece actividad theta rítmica de gran amplitud y, después, actividad gamma de amplitud muy alta y beta de amplitud baja. [[K7 s. 1100]]</td></tr></tbody></table>
<table class="kl07b-tablo kl07b-iki"><caption>Factores que activan y que deprimen el EEG [[K7 s. 1099]]</caption><thead><tr><th scope="col">Activación</th><th scope="col">Depresión</th></tr></thead><tbody>
<tr><td>Agentes inhalatorios (subanestésicos)</td><td>Agentes inhalatorios (1–2 CAM)</td></tr>
<tr><td>Barbitúricos (dosis bajas)</td><td>Barbitúricos</td></tr>
<tr><td>Benzodiazepinas (dosis bajas)</td><td>Opioides</td></tr>
<tr><td>Etomidato (dosis bajas)</td><td>Propofol, etomidato</td></tr>
<tr><td>Óxido nitroso, ketamina</td><td>Hipocapnia, hipercapnia marcada</td></tr>
<tr><td>Hipercapnia leve</td><td>Hipotermia</td></tr>
<tr><td>Estímulo sensorial, hipoxia precoz</td><td>Hipoxia tardía, isquemia</td></tr></tbody></table>
<p><a href="#/dersler/fizyoloji/ek45">Fisiología · EEG, potenciales evocados y sueño</a></p></section>
<section class="wrap blk ders-sec" id="kl07b-yol"><h2>¿Qué vía sigue cada respuesta evocada?</h2>
<p class="intro">Estos registros evalúan la integridad funcional del sistema nervioso central; en neurocirugía los potenciales evocados se usan con más frecuencia que el EEG. [[K7 s. 1098]]</p>
${kl07bSekil('yol','Vía de la respuesta evocada y efecto del anestésico volátil sobre el registro')}
<p>La interpretación de los potenciales evocados es más compleja que la del EEG. [[K7 s. 1100]] El tiempo que transcurre desde el estímulo hasta la aparición de la respuesta, es decir, la latencia, da pistas sobre el origen de la respuesta y su sensibilidad a los anestésicos. [[K7 s. 1100]]</p>
<ul><li><b>Latencia corta.</b> La respuesta nace del nervio estimulado o del tronco encefálico y, por lo general, es la menos afectada por los anestésicos. [[K7 s. 1100]] La ketamina suele aumentar la amplitud de la señal de latencia corta. [[K7 s. 1100]]</li>
<li><b>Latencia media y larga.</b> El origen de las respuestas es sobre todo cortical. [[K7 s. 1100]] La mayoría de los agentes alteran las respuestas de latencia larga incluso a niveles subanestésicos. [[K7 s. 1100]]</li>
<li><b>Modalidad.</b> El registro más sensible a la anestesia es el visual y el menos sensible es la respuesta evocada auditiva de tronco encefálico. [[K7 s. 1100]]</li></ul>
<p>A dosis clínicas, los agentes intravenosos suelen alterar las respuestas evocadas menos que los volátiles, aunque a dosis altas también pueden reducir la amplitud y prolongar la latencia. [[K7 s. 1100]] Cambiar con frecuencia la concentración del agente inhalatorio hace que casi no se pueda interpretar el registro. [[K7 s. 1100–1101]] Si van a usar un agente volátil durante esta monitorización, los autores prefieren mantener una concentración constante de ≤0,5 CAM. [[K7 s. 1101]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-klemp"><h2>¿Se perfunde adecuadamente el mismo hemisferio durante el pinzamiento carotídeo?</h2>
<p class="intro">Detectar pronto que el hemisferio del lado operado recibe poco flujo al colocar la pinza da la oportunidad de corregir el problema mientras la cirugía continúa. [[K7 s. 1102]]</p>
${kl07bSekil('klemp','Flujo colateral a través del polígono de Willis y monitorización durante el pinzamiento')}
${kl07bSekil('klemp_res','Endarterectomía carotídea con el paciente despierto: bloqueo regional y monitorización neurológica')}
<p class="viz-foot">Se basa en el esquema de la circulación cerebral. Los indicadores son esquemáticos; el libro no da una relación numérica entre la presión del muñón y el EEG o la saturación. [[K7 s. 1102–1104]]</p>
<h3>Establezca un punto de comparación antes de la operación</h3>
<p>La aterosclerosis es una enfermedad sistémica y la estenosis carotídea suele acompañarse de enfermedad coronaria o arterial periférica. [[K7 s. 1101]] En la evaluación cardiaca, el libro se basa en los algoritmos del Colegio Americano de Cardiología y de la Asociación Americana del Corazón, que parten de los factores de riesgo del paciente. [[K7 s. 1101]] En la exploración neurológica detallada, registre en especial la función motora para determinar si la debilidad que se detecte durante la recuperación es nueva. [[K7 s. 1101]]</p>
<div class="kl07b-kartlar"><div class="card"><h3>Anestesia general</h3><p>En Estados Unidos se ha utilizado esta técnica en la mayoría de los pacientes. [[K7 s. 1101]] Muchos cirujanos han preferido que, si se desarrolla isquemia, la vía aérea esté controlada y el paciente esté completamente anestesiado. [[K7 s. 1101]]</p></div>
<div class="card"><h3>Anestesia regional</h3><p>Suele realizarse un bloqueo del plexo cervical superficial. [[K7 s. 1102]] Algunos centros consideran una ventaja que los cuidados anestésicos monitorizados permitan lograr comodidad del paciente, un campo quirúrgico adecuado y estabilidad hemodinámica. [[K7 s. 1102]] En el paciente despierto se pueden observar directamente la afasia, la caída de un lado de la cara o la hemiparesia, y esta exploración es el mejor indicador clínico de la perfusión durante el pinzamiento. [[K7 s. 1102]]</p></div></div>
<h3>Signos indirectos y decisión de colocar un cortocircuito (shunt)</h3>
<ul><li><b>Circulación colateral.</b> El sangrado retrógrado por el extremo distal tras colocar la pinza e incidir la arteria sugiere que hay flujo colateral más allá de la pinza, pero no lo mide de forma cuantitativa. [[K7 s. 1102]] La presión del muñón intenta cuantificar esta perfusión. [[K7 s. 1102]]</li>
<li><b>Límites discutidos.</b> Algunos cirujanos colocan un cortocircuito en pacientes con antecedentes de ictus independientemente de la presión y, en los demás, si la presión del muñón es inferior a 25 mmHg. [[K7 s. 1102]] Muchos cirujanos adoptan el límite de 50 mmHg, y la fiabilidad de la presión del muñón para predecir la necesidad de colocar un cortocircuito de forma selectiva es discutible. [[K7 s. 1102]] Los resultados no han demostrado qué estrategia es superior entre colocar un cortocircuito a todos los pacientes, no colocarlo a ninguno o utilizarlo de forma selectiva. [[K7 s. 1102–1103]]</li>
<li><b>Otros registros.</b> La saturación venosa yugular de oxígeno y el Doppler transcraneal son también métodos indirectos que se usan bajo anestesia general. [[K7 s. 1102]] Analizar los detalles finos del EEG requiere mucho esfuerzo y tecnología, y rara vez es necesario. [[K7 s. 1104]] También pueden utilizarse los potenciales evocados y, si hay signos neurofisiológicos de isquemia, el cirujano puede colocar un cortocircuito para mantener la perfusión del hemisferio ipsilateral durante toda la reparación. [[K7 s. 1104]]</li></ul>
<h3>Hemodinámica durante el pinzamiento y en la recuperación</h3>
<p>Durante el pinzamiento y en las primeras fases de la recuperación, la hemodinámica suele ser variable. [[K7 s. 1104]]</p>
<ul><li><b>Frecuencia cardiaca.</b> La manipulación quirúrgica del seno carotídeo puede producir bradicardia por estimulación vagal. [[K7 s. 1104]] La taquicardia, por su parte, puede deberse al estrés, al dolor o a la liberación de catecolaminas por la manipulación del seno. [[K7 s. 1104]]</li>
<li><b>Hipotensión.</b> Los efectos vasodilatador e inotrópico negativo de los anestésicos pueden reducir la presión arterial. [[K7 s. 1104]] Al retirar la pinza, la hipotensión es especialmente frecuente en la estenosis avanzada. [[K7 s. 1104]] Como posible explicación, el libro discute la menor producción de renina, vasopresina y noradrenalina durante la autorregulación protectora frente a la reperfusión. [[K7 s. 1104]]</li>
<li><b>Hipertensión.</b> La hipertensión previa puede agravarse por el estrés quirúrgico y por la manipulación del cuerpo carotídeo, con la contribución de la liberación de catecolaminas y de la estimulación simpática. [[K7 s. 1104–1105]]</li></ul>
<p>En la cirugía carotídea se necesitan monitorización invasiva de la presión arterial y un acceso venoso adecuado para la infusión de fármacos vasoactivos. [[K7 s. 1105]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-vaka"><h2>Caso · Debilidad del lado izquierdo tras una operación carotídea derecha</h2>
<div class="card"><p class="intro">En un varón de 62 años intervenido de endarterectomía carotídea derecha se advierte debilidad contralateral nada más llegar a la sala de recuperación. [[K7 s. 1101]]</p></div>
${kl07bSekil('karotis','Estenosis carotídea avanzada, en la que puede aparecer hiperperfusión tardía')}
<p><b>Distinga el momento de aparición.</b> En la debilidad nueva que aparece de inmediato, la causa más probable es un ictus por embolia de arteria a arteria; el libro incluye en este grupo a más del 95% de los pacientes similares. [[K7 s. 1105]] El síndrome de hiperperfusión, en cambio, no suele manifestarse en los primeros minutos en la sala de recuperación, sino pasadas unas horas con cefalea, y en los casos graves aparece hemiparesia. [[K7 s. 1105]]</p>
${kl07bSekil('zaman','¿Embolia o hiperperfusión? Mecanismo y momento de inicio')}
<ol><li>Compare con la exploración motora previa a la operación y considere urgente el nuevo hallazgo. [[K7 s. 1101]] Realice de inmediato una exploración neurológica detallada y registre la afectación de pares craneales y el grado de pérdida de fuerza del lado contralateral. [[K7 s. 1105]]</li>
<li>Trate sin demora los cambios hemodinámicos y asegúrese de que la hemoglobina y la oxigenación son adecuadas. [[K7 s. 1105]]</li>
<li>Avise de inmediato al cirujano. [[K7 s. 1105]] Para valorar si hay un problema en la línea de sutura de la íntima suele hacer falta una ecografía carotídea, y puede ser necesario reintervenir para explorar la arteria. [[K7 s. 1105]]</li></ol></section>
<section class="wrap blk ders-sec" id="kl07b-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl07b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl07b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl07b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl07b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente de 62 años intervenido de endarterectomía carotídea derecha tiene dificultad para apretarle la mano con la izquierda durante la recuperación. [[K7 s. 1101]] ¿Cuál es su evaluación inicial y qué hallazgos comunicaría al cirujano?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Consulte los resultados de la exploración motora previa. [[K7 s. 1101]] Gradúe la pérdida de fuerza actual y los hallazgos de los pares craneales. [[K7 s. 1105]]</li>
<li>Si el inicio es precoz, considere en primer lugar la embolia de arteria a arteria; si horas después se añade cefalea, piense en la posibilidad de hiperperfusión. [[K7 s. 1105]]</li>
<li>Al evaluar la hemodinámica, la hemoglobina y la oxigenación, informe al cirujano sin demora. [[K7 s. 1105]]</li>
<li>Evalúe la línea de sutura de la íntima con la ecografía carotídea y comente la posibilidad de una nueva exploración. [[K7 s. 1105]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Tomando como punto de partida el pinzamiento carotídeo, dibuje dos ramas, una para el paciente despierto y otra para la anestesia general. [[K7 s. 1102]] En una, explique la conversación y la exploración de la mano contralateral; en la otra, cómo un cambio del EEG lleva a valorar la colocación de un cortocircuito. [[K7 s. 1102–1104]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la presión del muñón no basta por sí sola para decidir? [[K7 s. 1102–1103]] ¿Con qué referencia compara la saturación cerebral? [[K7 s. 1104]] ¿Cómo puede cambiar la presión arterial al retirar la pinza? [[K7 s. 1104]]</div></section>
<section class="wrap blk ders-sec" id="kl07b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Aunque la pérdida de función en la penumbra sea marcada, el tejido puede recuperarse si el flujo se normaliza a tiempo. [[K7 s. 1096]]</li>
<li>La hipotermia reduce a la vez la demanda basal y la eléctrica; en el silencio eléctrico producido por anestésicos persiste el gasto energético basal. [[K7 s. 1097]]</li>
<li>Al interpretar un cambio en los potenciales evocados, tenga en cuenta la vía vigilada, la latencia y si ha variado la concentración del anestésico. [[K7 s. 1100–1101]]</li>
<li>Ante una debilidad nueva inmediatamente después de una operación carotídea, no deben retrasarse la exploración neurológica, el aseguramiento de la circulación y del aporte de oxígeno ni el aviso al cirujano. [[K7 s. 1105]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="07b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/07a">← Efectos de los anestésicos inhalatorios e intravenosos sobre la fisiología cerebral</a><a href="#/dersler/klinik/08a">Siguiente: Hipertensión intracraneal, masas supratentoriales y cirugía de fosa posterior →</a></nav></section>`
};
