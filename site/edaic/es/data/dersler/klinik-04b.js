VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04b-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Preparación y monitorización invasiva en cirugía cardiaca', kaynak: '[[K7 s. 823–825]]',
  onermeler: [
    {t:'Se prefiere la premedicación con lorazepam de acción prolongada porque facilita la recuperación rápida.', d:false, n:'Se evitan los fármacos de premedicación de acción prolongada, como el lorazepam, para que el paciente pueda seguir la vía de recuperación acelerada. [[K7 s. 823]]'},
    {t:'Tras abrir el separador esternal, la presión de la arteria radial puede leerse falsamente baja.', d:true, n:'La arteria subclavia puede quedar comprimida entre la clavícula y la primera costilla. [[K7 s. 824]]'},
    {t:'Se ha demostrado que colocar el catéter de arteria pulmonar con el paciente despierto es superior a colocarlo bajo anestesia.', d:false, n:'Los estudios no han demostrado ningún beneficio de colocar el catéter venoso central o de arteria pulmonar con el paciente despierto. [[K7 s. 823]]'},
    {t:'Durante la circulación extracorpórea el catéter de arteria pulmonar se retira de forma rutinaria 2–3 cm.', d:true, n:'Durante la CEC el catéter migra distalmente y puede enclavarse sin inflar el balón; inflarlo puede romper la arteria. [[K7 s. 825]]'},
    {t:'El catéter que más fácilmente avanza hacia la vena cava superior es el colocado por la vena yugular interna izquierda.', d:false, n:'La vena yugular interna derecha ofrece un trayecto recto hacia la aurícula derecha; por las yugulares interna y externa izquierdas el catéter avanza con más dificultad. [[K7 s. 825]]'}
  ]
};
VERI.sorular['kl04b-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Ecocardiografía transesofágica intraoperatoria', kaynak: '[[K7 s. 827–836]]',
  onermeler: [
    {t:'En el Doppler color, el flujo que se dirige hacia la sonda suele mostrarse en rojo.', d:true, n:'Los colores suelen ajustarse de modo que el flujo hacia la sonda sea rojo y el flujo en sentido contrario, azul. [[K7 s. 831]]'},
    {t:'El flujo a través de la válvula aórtica debe medirse con Doppler desde la vista mesoesofágica de cuatro cámaras.', d:false, n:'El flujo a través de la válvula aórtica se mide con Doppler desde la vista transgástrica profunda, mirando hacia arriba. [[K7 s. 831]]'},
    {t:'La alteración de la motilidad parietal regional por isquemia miocárdica puede verse antes que los cambios del ECG.', d:true, n:'El libro indica que estas alteraciones suelen aparecer antes que los cambios del ECG. [[K7 s. 835]]'},
    {t:'La discinesia es la ausencia total de movimiento de un segmento de la pared.', d:false, n:'La ausencia de movimiento es acinesia; la discinesia es el movimiento parietal paradójico. [[K7 s. 835]]'},
    {t:'El corte de eje corto a media altura de los músculos papilares incluye a la vez los territorios de irrigación de las tres arterias coronarias principales.', d:true, n:'El libro indica que la vista de eje corto a media altura de los músculos papilares incluye a la vez los territorios de las tres arterias coronarias principales. [[K7 s. 836]]'}
  ]
};
VERI.sorular['kl04b-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Control de la temperatura, parámetros analíticos y monitorización cerebral', kaynak: '[[K7 s. 826–840]]',
  onermeler: [
    {t:'Durante el enfriamiento y el recalentamiento, la temperatura esofágica refleja la temperatura corporal media.', d:false, n:'En este periodo la vejiga y el recto representan la temperatura corporal media y el esófago la temperatura central. [[K7 s. 826]]'},
    {t:'Las sondas nasofaríngea y timpánica pueden dar el valor más cercano a la temperatura cerebral.', d:true, n:'Según el libro, las mediciones en estos dos puntos son las que mejor estiman la temperatura cerebral. [[K7 s. 826]]'},
    {t:'La mayoría de los ictus asociados a la circulación extracorpórea se anuncian con cambios del EEG.', d:false, n:'En la mayoría de los casos de ictus o déficit neuroconductual permanente no hay cambios previos en el EEG. [[K7 s. 839]]'},
    {t:'El mayor número de émbolos detectados por DTC se asocia con el riesgo de alteración neuroconductual postoperatoria.', d:true, n:'El DTC y el Doppler carotídeo detectan embolias cerebrales, y un mayor número de émbolos se ha asociado con este riesgo. [[K7 s. 840]]'},
    {t:'La anemia puede reducir la saturación cerebral de oxígeno.', d:true, n:'La PaCO₂ baja, la anemia, la saturación arterial de oxígeno baja y el gasto cardiaco reducido pueden disminuir el valor al alterar el aporte de oxígeno. [[K7 s. 840]]'}
  ]
};

const KL04B_NAV = [
  ['hazir','Valoración y preparación'], ['yol','Acceso venoso y arterial'], ['pak','PVC y CAP'],
  ['isi','Diuresis, temperatura y analítica'], ['tee','Planos de ETE'], ['kapak','Válvulas'],
  ['ventrikul','Función ventricular'], ['aort','Aorta y aire'], ['beyin','Monitorización cerebral'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
function kl04bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/04b'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 4 · Lección 04b', baslik: 'Preparación, monitorización y ETE perioperatoria en la cirugía cardiaca del adulto',
  lede: '¿Qué debe estar listo antes de que el paciente de cirugía cardiaca entre en el quirófano? ¿Por qué puede resultar engañosa la presión radial, qué ocurre con el catéter de arteria pulmonar durante la CEC y qué muestra la ETE en cada plano?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL04B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl04b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl04b-hazir"><h2>Valoración, premedicación y preparación</h2>
<p class="intro">El paciente que llega a cirugía cardiaca es, por definición, un paciente con cardiopatía avanzada; por eso el plan se mantiene sencillo, pero se está preparado para cualquier eventualidad. [[K7 s. 822–823]]</p>
${kl04bSekil('hazirlik', 'Cuatro pasos antes de entrar en el quirófano', 'Siga lo que debe estar listo en cada paso, desde la valoración hasta la primera incisión. [[K7 s. 822–823]]', 'El corazón, los equipos y el esternón se dibujan de forma esquemática.')}
<p>La valoración preoperatoria y los principios anestésicos en las enfermedades cardiovasculares frecuentes son los mismos que en la cirugía no cardiaca. [[K7 s. 822]] <a href="#/dersler/klinik/03a">Paciente cardiovascular en cirugía no cardiaca →</a> La diferencia es que el objetivo de la cirugía cardiaca es corregir la función del corazón, y lo consigue en la mayoría de los pacientes. [[K7 s. 822]] Los pacientes suelen haber sido estudiados en detalle antes de la operación. [[K7 s. 822]]</p>
<div class="cols"><div class="card"><h4>Suficiencia de la función cardiaca</h4><ul>
<li>Capacidad de ejercicio y fracción de eyección del ventrículo izquierdo [[K7 s. 822]]</li>
<li>Localización y gravedad de las estenosis coronarias, alteraciones de la motilidad parietal ventricular [[K7 s. 822]]</li>
<li>Presiones telediastólicas y gasto cardiaco [[K7 s. 822]]</li>
<li>Función valvular, áreas valvulares y gradientes [[K7 s. 822]]</li></ul></div>
<div class="card"><h4>Otros órganos</h4><p>También se valoran la función pulmonar, neurológica y renal. [[K7 s. 822]] La alteración preoperatoria de estos sistemas predispone a numerosas complicaciones postoperatorias. [[K7 s. 822]]</p></div></div>
<h3>Premedicación: antes y hoy</h3>
<ul><li><b>En el pasado.</b> Dado el temor que suscita la cirugía cardiaca, se prescribía una premedicación relativamente intensa: diazepam oral 5–10 mg, solo o con morfina intramuscular 5–10 mg o hidromorfona 1–2 mg. [[K7 s. 823]]</li>
<li><b>Hoy.</b> La mayoría de los pacientes no recibe premedicación hasta llegar a la unidad quirúrgica, donde a la mayoría se le administran dosis pequeñas de midazolam intravenoso. [[K7 s. 823]]</li>
<li><b>Se evitan.</b> Los fármacos de acción prolongada, como el lorazepam, no se administran para que el paciente pueda seguir la vía de recuperación acelerada. [[K7 s. 823]]</li></ul>
<p>La lógica del cambio es no retrasar con una sedación prolongada el programa de recuperación potenciada tras la operación. [[K7 s. 823]]</p>
<h3>Preparación</h3>
<p>En una urgencia no hay tiempo para esperar a que el ayudante busque fármacos y material. [[K7 s. 823]] La preparación, el orden y la atención al detalle permiten resolver con más eficacia los problemas imprevistos. [[K7 s. 823]] Antes de que llegue el paciente se comprueban el aparato de anestesia, los monitores, las bombas de infusión y el calentador de sangre, y se tienen a mano los fármacos anestésicos y vasoactivos. [[K7 s. 823]] Los autores exigen que, antes de empezar, estén listas una infusión de vasoconstrictor y otra de vasodilatador. [[K7 s. 823]]</p></section>

<section class="wrap blk ders-sec" id="kl04b-yol"><h2>Acceso vascular, ECG y presión arterial</h2>
<p class="intro">En cirugía cardiaca pueden producirse pérdidas de sangre rápidas y abundantes y ser necesarias múltiples infusiones de fármacos, por lo que se necesitan una vía venosa de gran calibre y una cánula arterial en todos los pacientes. [[K7 s. 823–824]]</p>
${kl04bSekil('yol', 'Elegir vía de acceso', 'Seleccione un lugar: vea por dónde pasa la vía venosa y cuándo engaña la arteria radial. [[K7 s. 824–825]]', 'Vista anterior esquemática; la amplitud de los trazados de presión no procede del libro.')}
<p>En la figura siga el trayecto desde las venas del cuello hasta la vena cava superior y la aurícula derecha, y en el brazo las situaciones en que la arteria radial puede engañar. [[K7 s. 824–825]] La diferencia entre el trayecto recto de la derecha y el sinuoso de la izquierda explica por qué se prefiere la vena yugular interna derecha. [[K7 s. 825]]</p>
<h3>Vía venosa</h3>
<ul><li><b>Número y calibre.</b> Se prefieren al menos dos catéteres intravenosos de 16 G o más gruesos, uno de ellos en una vena central grande: por lo general la yugular interna o externa o la subclavia. [[K7 s. 823]]</li>
<li><b>Momento.</b> No se ha demostrado que colocar el catéter venoso central o de arteria pulmonar con el paciente despierto aporte beneficio respecto a hacerlo bajo anestesia. [[K7 s. 823]]</li>
<li><b>Vía de infusión.</b> Las infusiones de fármacos se administran por el catéter central, si es posible directamente o por el puerto de inyección más próximo al catéter, para reducir el espacio muerto. [[K7 s. 823]] Los catéteres centrales multilumen y las vainas introductoras multilumen permiten medir la presión a la vez que se infunde. [[K7 s. 824]]</li>
<li><b>Vena yugular interna derecha.</b> Se prefiere para la canulación central intraoperatoria porque ofrece un trayecto recto hacia la aurícula derecha. [[K7 s. 825]] Los catéteres colocados por las venas yugulares interna y externa izquierdas avanzan con más dificultad hacia la vena cava superior. [[K7 s. 825]]</li>
<li><b>Accesos separados.</b> Un acceso se reserva solo para infusiones y los bolos de fármacos y de líquidos se administran por otro. [[K7 s. 824]]</li>
<li><b>Reintervención.</b> Tras una esternotomía previa, el ventrículo derecho o los injertos coronarios pueden haber quedado adheridos al esternón y cortarse o desgarrarse en la nueva esternotomía, por lo que la sangre debe estar lista para transfundirse de inmediato. [[K7 s. 824]]</li></ul>
<h3>ECG</h3>
<p>El ECG se monitoriza de forma continua con dos derivaciones, por lo general II y V5, y puede registrarse un ECG basal de todas las derivaciones para compararlo después. [[K7 s. 824]] El análisis informatizado del segmento ST y la ETE han mejorado de forma notable la detección de los episodios de isquemia. [[K7 s. 824]]</p>
<h3>Presión arterial</h3>
<p>Además de toda la monitorización básica, la canulación arterial se hace en todos los pacientes antes de la inducción o inmediatamente después. [[K7 s. 824]] La arteria radial exige atención en cuatro situaciones. [[K7 s. 824]]</p>
<ol><li><b>Separación esternal.</b> La arteria subclavia puede quedar comprimida entre la clavícula y la primera costilla, y el valor radial se lee falsamente bajo. [[K7 s. 824]]</li>
<li><b>Justo después de la circulación extracorpórea (CEC).</b> Durante el recalentamiento se abren cortocircuitos arteriovenosos (shunt) en la mano, y el valor puede volver a ser falsamente bajo. [[K7 s. 824]]</li>
<li><b>Incisión braquial previa.</b> En el lado con una incisión previa para acceder a la arteria braquial, la trombosis y la deformación de la onda son más frecuentes en la arteria radial, por lo que se evita ese lado. [[K7 s. 824]]</li>
<li><b>Injerto radial.</b> La arteria radial que se va a extraer como conducto para el injerto coronario no puede usarse para monitorizar la presión. [[K7 s. 824]]</li></ol>
<p>También pueden usarse las arterias braquial, femoral y axilar, y como respaldo se dispone de un manguito de presión arterial manual o automático. [[K7 s. 824]]</p></section>

<section class="wrap blk ders-sec" id="kl04b-pak"><h2>PVC y catéter de arteria pulmonar</h2>
<p class="intro">La PVC se monitoriza en casi todos los pacientes cardiacos, pero una única medición sirve poco para diagnosticar hipovolemia; los autores la usan como indicador de tendencia. [[K7 s. 824]]</p>
${kl04bSekil('pak', 'Migración del CAP en la CEC', 'Observe el corte transversal a la altura de la línea discontinua. ¿Cómo se ocluye la luz con el balón desinflado? [[K7 s. 825]]', 'Los cortes son esquemáticos. En el corte transversal, el diámetro del vaso se ajusta al tamaño de la pantalla. [[K7 s. 825]]')}
<p>El control deslizante indica con cuántos mL de aire se enclava el balón: cuanto menor es el volumen, más lejos ha avanzado la punta del catéter, hacia una rama más pequeña y distal. [[K7 s. 825]] Por debajo de 1,5 mL, la figura indica que el catéter debe retirarse aún más. [[K7 s. 825]]</p>
<p>La presión de oclusión de la arteria pulmonar (presión de enclavamiento) refleja mejor la presión de llenado del ventrículo izquierdo. [[K7 s. 824–825]] Cuando no puede medirse la presión de enclavamiento, puede usarse durante la operación y después de ella el catéter de presión de la aurícula izquierda que el cirujano coloca durante la CEC. [[K7 s. 825]]</p>
<ul><li><b>Uso en descenso.</b> Como hay muy pocas pruebas de que mejore el resultado de los pacientes, el uso del catéter de arteria pulmonar ha caído con rapidez en casi todas las situaciones. [[K7 s. 825]]</li>
<li><b>¿Quién decide?</b> En teoría debería decidirse según el paciente y la intervención, pero en la mayoría de los centros pesa la preferencia de los equipos de anestesia, cirugía y cuidados intensivos. [[K7 s. 825]] En muchos centros se coloca a todos los pacientes o a casi ninguno. [[K7 s. 825]]</li>
<li><b>Pacientes en que se usa con frecuencia.</b> Función ventricular reducida, hipertensión pulmonar, trasplante cardiaco y otras intervenciones complejas. [[K7 s. 825]]</li>
<li><b>Datos más útiles.</b> Presiones de la arteria pulmonar, presión de enclavamiento y gasto cardiaco por termodilución. [[K7 s. 825]] <a href="#/dersler/fizik/16">Termodilución →</a></li>
<li><b>Catéteres especiales.</b> Ofrecen puertos adicionales de infusión, medición continua de la saturación venosa mixta de oxígeno y del gasto cardiaco y estimulación del ventrículo derecho o secuencial auriculoventricular. [[K7 s. 825]] Como todo catéter de arteria pulmonar tiene riesgos, algunos clínicos consideran razonable colocar solo estos dispositivos avanzados. [[K7 s. 825]]</li></ul>
<div class="note"><b>Seguridad.</b> Durante la CEC el catéter migra distalmente y puede enclavarse espontáneamente sin inflar el balón; en ese caso, inflarlo puede romper la arteria pulmonar y causar una hemorragia mortal. [[K7 s. 825]] Por eso el catéter se retira de forma rutinaria 2–3 cm durante la CEC, el balón se infla lentamente después y, si se enclava con menos de 1,5 mL de aire, se retira aún más. [[K7 s. 825]]</div></section>

<section class="wrap blk ders-sec" id="kl04b-isi"><h2>Diuresis, temperatura, laboratorio y campo quirúrgico</h2>
<p class="intro">Una vez dormido el paciente se colocan la sonda urinaria y varias sondas de temperatura; cada lugar de medición representa una temperatura distinta. [[K7 s. 825–826]]</p>
${kl04bSekil('isi', '¿Dónde se mide la temperatura?', 'Seleccione un punto de medición. [[K7 s. 826]]', 'Durante el enfriamiento y el recalentamiento, la temperatura esofágica refleja la temperatura central, y la vesical y la rectal reflejan la temperatura corporal media. [[K7 s. 826]]')}
<p>Con frecuencia se monitorizan a la vez las temperaturas de la vejiga, el recto, el esófago y la arteria pulmonar. [[K7 s. 826]] Durante el enfriamiento y el recalentamiento estos valores se separan, por lo que hay que saber qué muestra cada sonda. [[K7 s. 826]]</p>
<table class="tbl"><thead><tr><th>Lugar de medición</th><th>¿Qué representa?</th></tr></thead><tbody>
<tr><td>Vejiga o recto</td><td>Temperatura corporal media durante el enfriamiento y el recalentamiento [[K7 s. 826]]</td></tr>
<tr><td>Esófago</td><td>Temperatura central [[K7 s. 826]]</td></tr>
<tr><td>Arteria pulmonar</td><td>Temperatura de la sangre; igual a la temperatura central cuando no hay enfriamiento ni calentamiento activos [[K7 s. 826]]</td></tr>
<tr><td>Nasofaringe, membrana timpánica</td><td>Mejor estimación de la temperatura cerebral [[K7 s. 826]]</td></tr>
<tr><td>Miocardio</td><td>Con frecuencia se mide directamente mientras se administra la cardioplejía [[K7 s. 826]]</td></tr></tbody></table>
<p>Aunque la temperatura vesical se usa como temperatura central, cuando disminuye el flujo de orina puede no seguirla bien. [[K7 s. 825–826]] <a href="#/dersler/fizik/04b">Física de la medición de la temperatura →</a></p>
<ul><li><b>Orina.</b> La aparición brusca de orina rojiza puede indicar una hemólisis excesiva de hematíes por la CEC o una reacción transfusional. [[K7 s. 826]]</li>
<li><b>Laboratorio.</b> En cirugía cardiaca las pruebas de laboratorio son obligatorias: deben poder medirse de inmediato los gases en sangre, la hemoglobina, el potasio, el calcio iónico y la glucosa. [[K7 s. 826]] El tiempo de coagulación activado (TCA) se aproxima al tiempo de coagulación de Lee–White y permite monitorizar la anticoagulación con heparina y su reversión con protamina. [[K7 s. 826]] Algunos centros usan de forma rutinaria la tromboelastografía (TEG) para hallar la causa de la hemorragia tras la CEC. [[K7 s. 826]]</li>
<li><b>Campo quirúrgico.</b> Vigilar el campo de forma continua es una de las formas de monitorización intraoperatoria más importantes. [[K7 s. 826]] Al abrir el esternón se observa la expansión pulmonar a través de la pleura, y al abrir el pericardio el corazón visible (sobre todo el ventrículo derecho) da con frecuencia una idea a simple vista del ritmo, el volumen y la fuerza de contracción. [[K7 s. 826]] La pérdida de sangre y las maniobras quirúrgicas se vigilan de cerca y se relacionan con los cambios de hemodinámica y de ritmo. [[K7 s. 826]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-tee"><h2>ETE: sonda, niveles y planos</h2>
<p class="intro">La ETE bidimensional multiplano aporta información valiosa sobre la anatomía y la función del corazón durante la operación. [[K7 s. 826]]</p>
${kl04bSekil('prob', 'Posición y punta de la sonda de ETE', 'Pulse un número para ver con qué parte de la sonda se modifica la imagen. [[K7 s. 830]]')}
<p>Flexionando la punta de la sonda hacia delante (anteflexión) o hacia atrás (retroflexión) y cambiando el ángulo del haz entre 0° y 180°, desde cada posición se obtienen imágenes distintas. [[K7 s. 830]] Para mostrar mejor las estructuras, la sonda se gira además en sentido horario o antihorario. [[K7 s. 830]] En la vista transversal se muestran los ejes derecha–izquierda y anterior–posterior del paciente. En la sagital se muestran los ejes cefalocaudal y anterior–posterior. [[K7 s. 828]]</p>
<p>La ETE detecta alteraciones ventriculares regionales y globales, el tamaño de las cámaras, la anatomía valvular y el aire intracardiaco. [[K7 s. 826–827]] También ayuda a confirmar la canulación del seno coronario para la cardioplejía. [[K7 s. 827]] La ecocardiografía tridimensional muestra mejor la anatomía compleja, sobre todo la de las válvulas. [[K7 s. 827]] <a href="#/dersler/fizik/05b">Efecto Doppler →</a></p>
${kl04bSekil('kesit', 'Plano según nivel y ángulo', 'Seleccione un nivel y cambie el ángulo del haz: se muestra el plano que da el libro para ese nivel y ese ángulo. [[K7 s. 827–839]]', 'Los cortes laterales y las imágenes de eco son esquemáticos. Los rangos de ángulos y las cifras Doppler son los valores del libro.')}
<p>Las imágenes se obtienen desde las posiciones esofágica superior, mesoesofágica y transgástrica, en los planos transversal, sagital e intermedios. [[K7 s. 827]] Las dos vistas más usadas para la monitorización en cirugía cardiaca son la mesoesofágica de cuatro cámaras y el eje corto transgástrico a nivel de los músculos papilares. [[K7 s. 827]][[K7 s. 831]] En la vista de cuatro cámaras se ven a la vez las dos aurículas y los dos ventrículos. [[K7 s. 830]] En la vista de eje corto la sonda mira hacia arriba, hacia el ventrículo izquierdo, a la altura de los músculos papilares, desde el esófago inferior o desde el nivel transgástrico. [[K7 s. 831]] Junto con el análisis informatizado del ST, la ETE ha mejorado de forma notable la detección de los episodios de isquemia. [[K7 s. 824]]</p>
<p>En la figura de planos, lleve primero la punta de la sonda a un nivel y luego modifique el ángulo del haz: en el mismo nivel, con solo cambiar el ángulo, se pasa del eje corto al eje largo de la válvula. [[K7 s. 830–832]]</p>
<table class="tbl"><thead><tr><th>Nivel</th><th>Planos del libro</th></tr></thead><tbody>
<tr><td>Parte superior del esófago medio</td><td>Arteria pulmonar principal, eje corto y eje largo de la válvula aórtica, eje largo de la aorta ascendente, vista bicava [[K7 s. 828]]</td></tr>
<tr><td>Parte inferior del esófago medio</td><td>Cuatro cámaras, dos cámaras, comisural mitral, eje largo del ventrículo izquierdo, seno coronario y flujo de entrada al ventrículo derecho [[K7 s. 829]]</td></tr>
<tr><td>Transgástrico</td><td>Eje corto a nivel de los músculos papilares, eje largo de dos cámaras, vista transgástrica profunda [[K7 s. 829]]</td></tr></tbody></table></section>

<section class="wrap blk ders-sec" id="kl04b-kapak"><h2>Valoración de la función valvular</h2>
<p class="intro">La morfología valvular se evalúa con ETE multiplano y tridimensional, y el gradiente de presión, el área y la gravedad de la estenosis y el grado de insuficiencia, con Doppler y flujo en color. [[K7 s. 831]]</p>
${kl04bSekil('mitral', 'Regiones de la válvula mitral y plano de corte', 'Cambie el ángulo del haz: ¿qué regiones de la válvula corta el plano? [[K7 s. 831]][[K7 s. 834]]', 'Vista esquemática de la válvula desde arriba; el giro del plano de corte con el ángulo es aproximado.')}
<p>La valva posterior tiene tres segmentos, llamados P1, P2 y P3. [[K7 s. 834]] La valva anterior se divide por lo general en dos, A1 y A2, y en algunas clasificaciones en tres, A1, A2 y A3, que corresponden a las regiones posteriores opuestas. [[K7 s. 834]] La válvula mitral es adyacente a la válvula aórtica y a la arteria circunfleja izquierda. [[K7 s. 834]]</p>
<ul><li><b>Código de color.</b> El flujo hacia la sonda suele ser rojo y el flujo en sentido contrario, azul. [[K7 s. 831]] El Doppler pulsado muestra en el flujo de entrada mitral las ondas de llenado precoz (E) y de llenado auricular (A), y el Doppler color muestra el chorro de regurgitación mitral durante la sístole. [[K7 s. 832]]</li>
<li><b>Válvula protésica.</b> La ETE puede detectar la disfunción protésica en forma de obstrucción, insuficiencia, fuga paravalvular y vegetaciones de endocarditis. [[K7 s. 831]]</li>
<li><b>Válvula aórtica.</b> En la parte superior del esófago medio, en la vista de 40–60° suelen verse a la vez las tres valvas, y en la de 110–130° se ven el tracto de salida del ventrículo izquierdo, la válvula y la aorta ascendente. [[K7 s. 831–832]] El diámetro del anillo valvular puede estimarse con precisión. [[K7 s. 831]] El flujo a través de la válvula debe medirse con Doppler desde la vista transgástrica profunda, mirando hacia arriba. [[K7 s. 831]]</li>
<li><b>Válvula mitral.</b> Desde el esófago medio el aparato valvular se explora en el intervalo de 0–180°, con y sin color; los cortes de ejemplo del libro son 0°, 71° y 142°. [[K7 s. 831]][[K7 s. 835]] La vista comisural, a unos 60°, es especialmente útil porque corta muchos segmentos. [[K7 s. 831]] La ETE es muy valiosa para guiar la reparación mitral y para evaluar si la reparación es adecuada. [[K7 s. 831]]</li></ul>
<div class="card"><h4>Medición de ejemplo del libro</h4><p>El Doppler continuo dirigido a la válvula aórtica desde la vista transgástrica profunda registra en la estenosis aórtica grave una velocidad máxima de 409 cm/s, que corresponde a un gradiente de 66,9 mmHg. [[K7 s. 833]]</p></div></section>

<section class="wrap blk ders-sec" id="kl04b-ventrikul"><h2>Función ventricular y territorios de irrigación coronaria</h2>
<p class="intro">En la isquemia miocárdica, la alteración de la motilidad parietal regional suele verse antes que los cambios del ECG, y su localización puede indicar en qué arteria coronaria ha disminuido el flujo. [[K7 s. 835–836]]</p>
${kl04bSekil('duvar', 'Motilidad parietal y territorios coronarios', 'Seleccione un tipo de movimiento y luego active los territorios coronarios: observe qué hace la pared en sístole en el eje corto. [[K7 s. 835–836]]', 'El corte de eje corto es esquemático. Los territorios coronarios son una distribución aproximada y varían de una persona a otra.')}
<h3>Tres aspectos de la función ventricular</h3>
<ul><li><b>Sistólica global.</b> Fracción de eyección (a menudo por el método de discos de Simpson) y volumen telediastólico del ventrículo izquierdo. [[K7 s. 835]]</li>
<li><b>Diastólica.</b> Se buscan patrones de relajación anormal y de llenado restrictivo mediante la velocidad del flujo mitral o los movimientos del anillo mitral con Doppler tisular. [[K7 s. 835]]</li>
<li><b>Sistólica regional.</b> Se evalúan las alteraciones del movimiento y del engrosamiento de la pared. [[K7 s. 835]]</li></ul>
<table class="tbl"><thead><tr><th>Gravedad</th><th>¿Qué hace la pared?</th></tr></thead><tbody>
<tr><td>Hipocinesia</td><td>El movimiento está disminuido [[K7 s. 835]]</td></tr>
<tr><td>Acinesia</td><td>No hay movimiento [[K7 s. 835]]</td></tr>
<tr><td>Discinesia</td><td>Se mueve de forma paradójica [[K7 s. 835]]</td></tr></tbody></table>
<p>En la figura, seleccione primero el tipo de movimiento de un segmento y luego active los territorios coronarios para leer a qué arteria puede pertenecer ese segmento. [[K7 s. 835–836]] La localización de la alteración regional permite deducir la arteria con flujo disminuido. [[K7 s. 835–836]]</p>
<p>La clasificación se hace comparando la posición del segmento en la telediástole con su posición en la telesístole. [[K7 s. 836]] Un segmento normal se mueve hacia dentro y se engrosa en la sístole; a medida que aumenta la gravedad, este movimiento hacia dentro disminuye, desaparece y por fin se invierte. [[K7 s. 835–836]]</p>
<p>El miocardio del ventrículo izquierdo está irrigado por la arteria descendente anterior izquierda, la arteria circunfleja izquierda y la arteria coronaria derecha. [[K7 s. 836]] Tras un corto trayecto, el tronco coronario izquierdo se divide en las ramas descendente anterior y circunfleja. [[K7 s. 838]] Las regiones consideradas clásicamente territorio de la circunfleja pueden estar irrigadas también por la coronaria derecha o por la descendente anterior izquierda. [[K7 s. 836]] La vista de eje corto a media altura de los músculos papilares incluye a la vez los territorios de las tres arterias. [[K7 s. 836]] El libro muestra esta distribución en las vistas de eje corto, de cuatro cámaras y de tres cámaras. [[K7 s. 838]]</p>
<div class="cols"><div class="card"><h4>Ramas coronarias izquierdas</h4><p>Arteria descendente anterior izquierda con sus ramas septales, rama intermedia, arteria diagonal, primera rama septal, arteria circunfleja izquierda, circunfleja auricular izquierda y arteria marginal obtusa. [[K7 s. 838]]</p></div>
<div class="card"><h4>Ramas coronarias derechas</h4><p>Arteria del cono, arteria del nódulo sinoauricular, arteria marginal aguda, arteria descendente posterior con sus ramas septales, arteria del nódulo auriculoventricular y arteria ventricular izquierda posterior. [[K7 s. 838]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl04b-aort"><h2>Otras estructuras, aorta y aire residual</h2>
<p class="intro">Durante la operación la ETE también muestra problemas estructurales inesperados, enfermedad de la aorta y el aire que queda dentro del corazón. [[K7 s. 838–839]]</p>
${kl04bSekil('aort', 'ETE: aorta y aire residual', 'Siga los pasos: qué parte de la aorta se ve, dónde hay un punto ciego y dónde se acumula el aire residual. [[K7 s. 838–839]]', 'El corte lateral (anterior a la izquierda) y las imágenes de ETE son esquemáticos.')}
<ul><li><b>Hallazgos previamente desconocidos.</b> En adultos con cirugía cardiaca electiva, la ETE puede reconocer defectos congénitos no detectados, como las comunicaciones interauriculares o interventriculares, así como el derrame pericárdico, la pericarditis constrictiva y los tumores cardiacos. [[K7 s. 838]] El Doppler color revela los flujos intracardiacos y los cortocircuitos. [[K7 s. 838]]</li>
<li><b>Miocardiopatía hipertrófica.</b> En la estenosis subaórtica hipertrófica idiopática puede valorarse la amplitud de la miectomía. [[K7 s. 838]]</li>
<li><b>Enfermedad de la aorta.</b> Las vistas del esófago superior, medio e inferior son valiosas para diagnosticar disección, aneurisma y ateroma, y permiten determinar con precisión la extensión de la disección en la aorta ascendente y descendente. [[K7 s. 838]] Las estructuras de la vía aérea impiden ver todo el cayado. [[K7 s. 838]] El cayado y la aorta descendente se observan desde el esófago superior en eje largo y en eje corto. [[K7 s. 839]] La aorta ascendente se ve en la parte superior del esófago medio, a nivel de la válvula aórtica, con anteflexión, en la vista de 110–130°. [[K7 s. 839]]</li>
<li><b>Ateroma.</b> El ateroma que protruye en la luz de la aorta ascendente aumenta el riesgo de ictus postoperatorio. [[K7 s. 838]] En ese caso puede hacerse un barrido epiaórtico para hallar un lugar de canulación sin ateroma, o cambiar el lugar de canulación. [[K7 s. 838–839]]</li>
<li><b>Aire residual.</b> En todas las intervenciones a corazón abierto, como la cirugía valvular, entra aire en las cavidades cardiacas, y puede quedar en el vértice del ventrículo izquierdo incluso tras las mejores maniobras de desaireación. [[K7 s. 839]] La ETE muestra la cantidad de este aire y permite decidir si hacen falta maniobras quirúrgicas adicionales para evitar la embolia cerebral o coronaria. [[K7 s. 839]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-beyin"><h2>Monitorización cerebral: EEG, DTC y NIRS</h2>
<p class="intro">La monitorización cerebral muestra la profundidad de la anestesia y el silencio eléctrico previo a la parada circulatoria, pero no anuncia la mayoría de los ictus asociados a la CEC. [[K7 s. 839]]</p>
${kl04bSekil('eeg', 'Enfriamiento, profundización de la anestesia y artefacto de bomba', 'Avance el control deslizante y observe cómo cambia el EEG al profundizar la hipotermia o la anestesia. Active y desactive la bomba. [[K7 s. 839–840]]', 'Los trazados son esquemáticos. El superior muestra la actividad cerebral y el inferior, el registro sin procesar. El procesamiento informático suele reconocer el artefacto de la bomba. [[K7 s. 840]]')}
<p>El control deslizante de la figura representa el enfriamiento o la profundización de la anestesia; en cada paso el trazado se hace algo más lento y plano. [[K7 s. 839–840]] Al activar el artefacto de bomba en el registro bruto se añaden ondas agudas regulares, que el registro procesado elimina. [[K7 s. 840]]</p>
<ul><li><b>EEG procesado.</b> El registro procesado por ordenador puede usarse para evaluar la profundidad de la anestesia. [[K7 s. 839]] El EEG procesado o bruto sirve para confirmar el silencio eléctrico completo conseguido con fármacos antes de la parada circulatoria, con la esperanza de proteger el cerebro. [[K7 s. 839]]</li>
<li><b>Enfriamiento y profundización.</b> A medida que avanza la hipotermia o se profundiza la anestesia, el EEG primero se enlentece, luego pasa a un patrón de salvas–supresión y por último se hace isoeléctrico. [[K7 s. 839–840]]</li>
<li><b>Limitación.</b> Un registro convencional de uno o dos canales no suele ser útil para detectar el daño neurológico durante la CEC. [[K7 s. 839]] En la mayoría de los casos de ictus asociado a la CEC o de déficit neuroconductual permanente no hay cambios previos en el EEG. [[K7 s. 839]]</li>
<li><b>Artefacto.</b> La bomba de rodillos puede producir un artefacto en el EEG bruto por el efecto piezoeléctrico de la compresión del tubo; el procesamiento informatizado suele distinguirlo. [[K7 s. 840]] <a href="#/dersler/fizik/21b">Física del EEG →</a></li>
<li><b>Doppler transcraneal (DTC).</b> Mide de forma no invasiva la velocidad del flujo sanguíneo en la arteria cerebral media a través del hueso temporal. [[K7 s. 840]] El DTC y el Doppler carotídeo detectan embolias cerebrales, y un mayor número de émbolos se ha asociado con un mayor riesgo de alteración neuroconductual postoperatoria. [[K7 s. 840]]</li></ul>
<div class="card"><h4>Oximetría cerebral (NIRS)</h4><p>La oximetría cerebral por infrarrojo cercano se usa cada vez más en cirugía cardiaca, y en cada paciente el valor basal se toma antes de la preoxigenación. [[K7 s. 840]] Cuatro situaciones que alteran el aporte de oxígeno pueden reducir la saturación cerebral de oxígeno: [[K7 s. 840]]</p><ul>
<li>PaCO₂ baja [[K7 s. 840]]</li><li>anemia [[K7 s. 840]]</li><li>saturación arterial de oxígeno baja [[K7 s. 840]]</li><li>gasto cardiaco reducido [[K7 s. 840]]</li></ul>
<p><a href="#/dersler/fizik/15b">Física de la NIRS →</a></p></div></section>

<section class="wrap blk ders-sec" id="kl04b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl04b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>A un paciente con una derivación coronaria previa y función ventricular reducida se le va a hacer una reparación de la válvula mitral. [[K7 s. 824–825]][[K7 s. 831]] ¿Qué prepara antes de que llegue al quirófano y qué monitorización usa durante la operación?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Valoro el corazón con la capacidad de ejercicio, la fracción de eyección, la anatomía coronaria, la motilidad parietal, las presiones de llenado y los datos valvulares, y además la función pulmonar, neurológica y renal. [[K7 s. 822]]</li>
<li>Compruebo el aparato, los monitores, las bombas y el calentador de sangre, dejo listas una infusión de vasoconstrictor y otra de vasodilatador y no administro premedicación de acción prolongada. [[K7 s. 823]]</li>
<li>Canalizo al menos dos vías gruesas (≥16 G), una de ellas central (preferentemente la yugular interna derecha), y tengo la sangre lista por la reesternotomía. [[K7 s. 823–825]]</li>
<li>Coloco la cánula arterial antes de la inducción o justo después, y sé que durante la separación esternal y el recalentamiento el valor radial puede ser falsamente bajo. [[K7 s. 824]] La función ventricular reducida es un motivo para considerar la colocación de un catéter de arteria pulmonar, y durante la CEC lo retiro 2–3 cm. [[K7 s. 825]]</li>
<li>Con la ETE guío la reparación y evalúo si es adecuada, y antes del cierre busco aire en el vértice del ventrículo izquierdo. [[K7 s. 831]][[K7 s. 839]] Monitorizo la temperatura en varios lugares y, de forma regular, el TCA, los gases en sangre, el potasio, el calcio iónico y la glucosa. [[K7 s. 826]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje la válvula mitral desde arriba y muestre las regiones A1–A2(–A3) y P1–P3, y su vecindad con la válvula aórtica y la arteria circunfleja; luego señale en el eje corto transgástrico los territorios de irrigación de las tres arterias coronarias. [[K7 s. 834–838]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Por qué la arteria radial puede no ser utilizable o resultar engañosa y cuál es su alternativa?</li><li>Si durante la CEC el catéter de arteria pulmonar se enclava con 1 mL de aire, ¿qué hace?</li><li>Si durante la CEC aparece de pronto orina roja, ¿qué sospecha?</li><li>Si el valor de la oximetría cerebral cae respecto al basal, ¿qué causas busca?</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el paciente de cirugía cardiaca el plan es sencillo y la preparación, completa: desde el principio hay listas una infusión de vasoconstrictor y otra de vasodilatador, y no se administra premedicación de acción prolongada. [[K7 s. 823]]</li>
<li>Se usan al menos dos vías gruesas, una de ellas central, y una cánula arterial en todos los pacientes; la presión radial puede ser falsamente baja durante la separación esternal y el recalentamiento. [[K7 s. 823–824]]</li>
<li>El catéter de arteria pulmonar migra distalmente durante la CEC, se retira 2–3 cm y, si se enclava con menos de 1,5 mL de aire, se retira aún más. [[K7 s. 825]]</li>
<li>Las vistas de monitorización más usadas en la ETE son la mesoesofágica de cuatro cámaras y la transgástrica de eje corto, y la alteración de la motilidad parietal puede mostrar la isquemia antes que el ECG. [[K7 s. 827]][[K7 s. 835]]</li>
<li>El EEG con frecuencia no anuncia el ictus durante la CEC, el DTC muestra la embolia y la caída de la NIRS sugiere un deterioro del aporte de oxígeno. [[K7 s. 839–840]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/04a">← Circulación extracorpórea: circuito, hipotermia, cardioplejía y efectos fisiológicos</a><a href="#/dersler/klinik/04c">Siguiente: Inducción, anticoagulación y manejo del periodo de CEC en cirugía cardiaca →</a></nav></section>`
};
