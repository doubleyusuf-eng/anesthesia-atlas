/* Farmakoloji · Bölüm 20: Bağırsak üzerine etkili ilaçlar (K3 s. 306–312, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far20-1'] = {
  no: 1, kok: 'Antiácidos y antagonistas de los receptores H₂', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 306–308]]',
  onermeler: [
    { t: 'Dada la limitada duración de acción del citrato sódico, los 30 mL de solución 0,3 M utilizados antes de una cesárea deben administrarse menos de 10 minutos antes de la cirugía.', d: true, n: 'Verdadero. Se usa con frecuencia junto con ranitidina para reducir la acidez gástrica y tiene un inicio de acción rápido. [[K3 s. 306]]' },
    { t: 'Los antiácidos con aluminio causan diarrea y los que contienen magnesio causan estreñimiento.', d: false, n: 'Falso. Ocurre lo contrario: los que contienen aluminio causan estreñimiento (y su acción es más lenta) y los que contienen magnesio causan diarrea. [[K3 s. 306]]' },
    { t: 'La cimetidina inhibe el citocromo P450 hepático y enlentece el metabolismo de la lidocaína, el diazepam y la warfarina.', d: true, n: 'Verdadero. También enlentece el metabolismo del propranolol, la fenitoína, los ATC y la aminofilina. [[K3 s. 307]]' },
    { t: 'La cimetidina aumenta de forma marcada el tono del esfínter esofágico inferior.', d: false, n: 'Falso. No hay cambios en el tiempo de vaciamiento gástrico ni en el tono del esfínter esofágico inferior. [[K3 s. 307]]' },
    { t: 'La ranitidina, igual que la cimetidina, causa efectos adversos antiandrogénicos marcados.', d: false, n: 'Falso. No tiene efectos antiandrogénicos; la ginecomastia, la impotencia y la reducción del recuento de espermatozoides son propias de la cimetidina. [[K3 s. 307–308]]' },
  ],
};
VERI.sorular['far20-2'] = {
  no: 2, kok: 'Inhibidores de la bomba de protones (omeprazol)', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 308–309]]',
  onermeler: [
    { t: 'Como el omeprazol es estable en el ácido gástrico, se absorbe rápidamente en el estómago sin necesidad de recubrimiento protector.', d: false, n: 'Falso. Como se degrada en el ácido gástrico, se formula en cápsulas que contienen gránulos gastrorresistentes para que se absorba en el intestino delgado. [[K3 s. 309]]' },
    { t: 'El omeprazol bloquea de forma irreversible la ATPasa K⁺/H⁺ de la membrana de la célula parietal.', d: true, n: 'Verdadero. Al bloquear la vía final común de la secreción de ácido gástrico, produce aclorhidria completa. [[K3 s. 308]]' },
    { t: 'El esomeprazol es un preparado puro que contiene solo el enantiómero R del omeprazol.', d: false, n: 'Falso. El esomeprazol contiene solo el enantiómero S; el omeprazol es una mezcla racémica de los enantiómeros R y S. [[K3 s. 308]]' },
    { t: 'En los metabolizadores ultrarrápidos CYP2C19*17, el tratamiento con omeprazol puede resultar ineficaz.', d: true, n: 'Verdadero. Hasta el 20% de los asiáticos presentan el alelo CYP2C19*3, de metabolización lenta. [[K3 s. 309]]' },
    { t: 'El omeprazol puede reducir el efecto antiagregante del clopidogrel al afectar negativamente su metabolización a la forma activa.', d: true, n: 'Verdadero. Es el inhibidor de CYP2C19 más potente de todos los IBP. [[K3 s. 309]]' },
  ],
};
VERI.sorular['far20-3'] = {
  no: 3, kok: 'Procinéticos y protectores de la mucosa', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 309–311]]',
  onermeler: [
    { t: 'La atropina no puede bloquear la estimulación de los receptores muscarínicos gástricos por la metoclopramida.', d: false, n: 'Falso. Además del antagonismo D₂ periférico, estimula de forma selectiva los receptores muscarínicos gástricos, y este efecto puede bloquearse con atropina. [[K3 s. 309]]' },
    { t: 'In vitro, la metoclopramida aumenta la actividad de la colinesterasa plasmática.', d: false, n: 'Falso. In vitro inhibe la actividad de la colinesterasa plasmática y puede prolongar los efectos de los fármacos metabolizados por esta enzima. [[K3 s. 309–310]]' },
    { t: 'La metoclopramida puede causar hipertensión aguda en pacientes con feocromocitoma.', d: true, n: 'Verdadero. Además, tras la administración IV rápida pueden aparecer trastornos agudos de la conducción. [[K3 s. 309]]' },
    { t: 'Por unión directa, el sucralfato puede reducir la absorción de ciprofloxacino, warfarina, fenitoína y antagonistas H₂.', d: true, n: 'Verdadero. En pacientes con insuficiencia renal o en diálisis aumenta la absorción de aluminio. [[K3 s. 310]]' },
    { t: 'El misoprostol aumenta el tono uterino y puede desencadenar un aborto.', d: true, n: 'Verdadero. Con el misoprostol, análogo de la PGE₁, también se han descrito menorragia y hemorragia vaginal. [[K3 s. 310–311]]' },
  ],
};

const A20_NAV = [
  ['antasit', 'Antiácidos y fisiología'], ['h2', 'Antagonistas H₂'],
  ['ppi', 'IBP (omeprazol)'], ['prokinetik', 'Procinéticos'],
  ['mukoza', 'Protectores de la mucosa'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/20'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 20', baslik: 'Fármacos con acción sobre el intestino',
  lede: 'En este capítulo se tratan los antiácidos, que neutralizan la acidez gástrica, los antagonistas de los receptores H₂ y los inhibidores de la bomba de protones, que reducen la secreción ácida, los fármacos de la motilidad gástrica y los protectores de la mucosa. [[K3 s. 306–311]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A20_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a20-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a20-antasit">
  <h2>Antiácidos y fisiología de la secreción gástrica</h2>
  <p class="intro">Las células parietales se estimulan directamente por la gastrina y la ACh, y de forma paracrina por la histamina; el estímulo principal es la histamina, que eleva el AMPc. [[K3 s. 306]]</p>
  <div class="viz"><div class="viz-head"><h3>Secreción ácida en la célula parietal y dianas farmacológicas</h3></div><div data-viz="a20_pariyetal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vías de secreción esquemáticas/cualitativas. [[K3 s. 306–308]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Grupos de antiácidos</span><ul class="ozet" style="margin-top:8px">
      <li>Neutralizan la acidez gástrica y alivian los síntomas de dispepsia y reflujo gastroesofágico; aunque favorecen la cicatrización de la úlcera, son menos eficaces que otros tratamientos. [[K3 s. 306]]</li>
      <li><b>Con aluminio y magnesio.</b> No se absorben de forma significativa y, por su baja solubilidad en agua, actúan durante mucho tiempo mientras permanecen en el estómago. El aluminio actúa más lentamente, causa estreñimiento y reduce la absorción de fármacos como la tetraciclina al formar complejos con ellos; el magnesio, en cambio, causa diarrea. [[K3 s. 306]]</li>
      <li><b>Bicarbonato sódico y citrato sódico.</b> Son solubles en agua y de inicio más rápido que los antiácidos de Al/Mg; se absorben de forma sistémica y, si se ingieren en exceso, pueden causar alcalosis metabólica. El bicarbonato sódico libera CO₂ con el ácido y provoca eructos. [[K3 s. 306]]</li>
      <li><b>Antes de una cesárea.</b> Para reducir la acidez gástrica se usan con frecuencia 30 mL de citrato sódico 0,3 M junto con ranitidina; como su duración de acción es limitada, deben administrarse menos de 10 minutos antes de la cirugía. [[K3 s. 306]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Fisiología de la secreción gástrica</span><ul class="ozet" style="margin-top:8px">
      <li>La gastrina, secretada por las células G de la mucosa antral, y la ACh, liberada por las fibras posganglionares parasimpáticas, actúan sobre los receptores de gastrina y los receptores muscarínicos, respectivamente, y estimulan la secreción de H⁺ por la célula parietal. [[K3 s. 306]]</li>
      <li>La gastrina y la ACh también estimulan a las células paracrinas vecinas para que produzcan y liberen histamina. [[K3 s. 306]]</li>
      <li>El estímulo principal de la secreción ácida es la activación del receptor de histamina; la histamina aumenta el AMPc y la secreción ácida en la célula parietal. [[K3 s. 306]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a20-h2">
  <h2>Antagonistas de los receptores H₂</h2>
  <p class="intro">La cimetidina y la ranitidina bloquean los receptores H₂ de la célula parietal, elevan el pH gástrico y reducen el volumen de secreción (no cambian el tono del EEI ni el tiempo de vaciamiento gástrico); la nizatidina y la famotidina son agentes más recientes con mayor potencia. [[K3 s. 307–308]]</p>
  <ul class="ozet">
    <li>La cimetidina tiene estructura de imidazol y efectos antiandrogénicos. [[K3 s. 307]]</li>
    <li>La ranitidina, la nizatidina y la famotidina no inhiben el CYP450 hepático. [[K3 s. 307–308]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo influye la elección del antagonista H₂ en el metabolismo hepático?</h3></div><div data-viz="a20_h2_kars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Actividad del CYP450 esquemática/cualitativa. [[K3 s. 307–308]]</p></div>
  <ul class="ozet">
    <li><b>Indicaciones comunes.</b> Se usan en la úlcera péptica, la esofagitis por reflujo, el síndrome de Zollinger–Ellison y, de forma preoperatoria, ante riesgo de aspiración; no se ha demostrado que la cimetidina sea útil en la hematemesis activa. [[K3 s. 307–308]]</li>
    <li><b>Cimetidina.</b> Es el único antagonista H₂ con estructura de imidazol. Tras la administración IV rápida aparecen bradicardia e hipotensión. La confusión, las alucinaciones y las convulsiones suelen verse solo cuando la insuficiencia renal produce niveles plasmáticos altos. [[K3 s. 307]] La microaspiración de contenido gástrico que ha perdido su acidez aumenta la incidencia de infecciones pulmonares nosocomiales en pacientes críticos ventilados. Por su efecto antiandrogénico causa ginecomastia, impotencia y descenso del recuento de espermatozoides en varones; al inhibir el CYP450, enlentece el metabolismo de la lidocaína, el propranolol, el diazepam, la fenitoína, los ATC, la warfarina y la aminofilina. Por vía oral, hasta el 60% se metaboliza por el CYP450. Se absorbe bien en el intestino delgado (biodisponibilidad oral de aproximadamente 60%), se une a proteínas en un 20% y alrededor del 50% se elimina sin cambios por la orina. [[K3 s. 307]]</li>
    <li><b>Ranitidina, nizatidina, famotidina.</b> La ranitidina es más potente que la cimetidina y, como no inhibe el CYP450, se prefiere con frecuencia; se usa ampliamente con antibióticos en la erradicación de <i>H. pylori</i> y durante el trabajo de parto, sin efectos aparentemente perjudiciales sobre el feto ni sobre la progresión del parto. [[K3 s. 307–308]] Puede causar arritmias con la administración IV rápida; aunque no hay pruebas firmes, debe evitarse en la porfiria. No tiene efecto antiandrogénico; rara vez causa trombocitopenia, leucopenia, alteración reversible de las pruebas de función hepática y anafilaxia. La nizatidina y la famotidina son agentes más recientes, de mayor potencia, que no inhiben el CYP450. [[K3 s. 308]] La ranitidina se absorbe bien, se une a proteínas en un 15%, sufre más metabolismo de primer paso que la cimetidina (biodisponibilidad oral de aproximadamente 50%) y el 50% de la dosis se elimina sin cambios por la orina. [[K3 s. 308]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Parámetro</th><th>Cimetidina</th><th>Ranitidina</th></tr></thead>
    <tbody>
      <tr><td>Biodisponibilidad oral</td><td>~60% (buena absorción en el intestino delgado)</td><td>~50% (buena absorción, mayor metabolismo de primer paso)</td></tr>
      <tr><td>Metabolismo hepático</td><td>Parcial (hasta 60% por vía oral, CYP450)</td><td>Parcial</td></tr>
      <tr><td>Unión a proteínas</td><td>20%</td><td>15%</td></tr>
      <tr><td>Inhibición del CYP450</td><td>Sí</td><td>No</td></tr>
      <tr><td>Eliminación urinaria sin cambios</td><td>~50%</td><td>50%</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro presenta la ranitidina como un fármaco de uso habitual. Los preparados anteriores se retiraron del mercado por la preocupación que suscitó la presencia de NDMA como impureza. La autorización de comercialización varía según el país y el momento.</div>
</section>

<section class="wrap blk ders-sec" id="a20-ppi">
  <h2>Inhibidores de la bomba de protones: omeprazol</h2>
  <p class="intro">El omeprazol, que posee un centro quiral, se administra como mezcla racémica R/S o como esomeprazol, que contiene solo el enantiómero S. [[K3 s. 308]]</p>
  <ul class="ozet">
    <li>El omeprazol oral llega al intestino delgado en gránulos con cubierta entérica. [[K3 s. 309]]</li>
    <li>Tras el metabolismo hepático, el 80% de los metabolitos inactivos se elimina por la orina y el 20% por la bilis. [[K3 s. 309]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo detiene el omeprazol el intercambio iónico en la bomba de protones?</h3></div><div data-viz="a20_ppi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte de membrana esquemático/cualitativo. [[K3 s. 308–309]]</p></div>
  <ul class="ozet">
    <li><b>Uso y mecanismo.</b> Además de las indicaciones de la ranitidina, se administra por vía oral o IV cuando el bloqueo H₂ es insuficiente. Al bloquear de forma irreversible la ATPasa K⁺/H⁺ produce aclorhidria completa; el tono del EEI y el vaciamiento gástrico no cambian. [[K3 s. 308]]</li>
    <li><b>Interacciones y efectos adversos.</b> Inhibe el CYP450 de forma limitada; aunque se recomienda vigilancia estrecha con warfarina y fenitoína, rara vez potencia sus efectos, y los del diazepam pueden aumentar. El exantema y las molestias digestivas son raros. Por ser el inhibidor de CYP2C19 más potente, puede reducir la activación del clopidogrel; el libro cita el pantoprazol y el esomeprazol como alternativas. [[K3 s. 308–309]]</li>
    <li><b>Cinética.</b> Como se degrada en el estómago, se presenta en cápsulas que contienen gránulos gastrorresistentes; es un profármaco que se activa en la célula parietal. Se transforma, por el CYP2C19 (y en menor medida por el CYP3A4), en metabolitos inactivos que se eliminan en un 80% por la orina y en un 20% por la bilis; el polimorfismo CYP2C19*17 se asocia a un metabolismo ultrarrápido (el tratamiento puede ser ineficaz) y el CYP2C19*3 a un metabolismo lento (hasta en el 20% de los asiáticos). [[K3 s. 309]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro cita también el esomeprazol como alternativa en la interacción con el clopidogrel; en la práctica clínica se evitan tanto el omeprazol como el esomeprazol con clopidogrel y se prefiere el pantoprazol.</div>
</section>

<section class="wrap blk ders-sec" id="a20-prokinetik">
  <h2>Fármacos que afectan a la motilidad gástrica</h2>
  <p class="intro">La metoclopramida y la domperidona son antagonistas de la dopamina; los efectos centrales de la metoclopramida sobre las náuseas y los vómitos se tratan en la <a href="#/dersler/farmakoloji/19a">Lección 19a</a>. [[K3 s. 309–310]]</p>
  <ul class="ozet">
    <li>La metoclopramida actúa por antagonismo D₂ periférico y por estimulación muscarínica gástrica. [[K3 s. 309]]</li>
    <li>La domperidona no atraviesa la barrera hematoencefálica. La probabilidad de efectos extrapiramidales es menor. [[K3 s. 310]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo afecta la metoclopramida a la entrada y a la salida del estómago?</h3></div><div data-viz="a20_motilite"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte gástrico esquemático/cualitativo. [[K3 s. 309–310]]</p></div>
  <ul class="ozet">
    <li><b>Mecanismo de la metoclopramida.</b> Aunque no tiene propiedades de anestésico local, guarda semejanza estructural con la procainamida. Además del antagonismo D₂ periférico, estimula de forma selectiva los receptores muscarínicos gástricos, que pueden bloquearse con atropina; el tono del EEI aumenta, el píloro se relaja y la secreción gástrica no cambia. [[K3 s. 309]]</li>
    <li><b>Efectos y cinética de la metoclopramida.</b> La acinesia y la crisis oculógira son los síntomas extrapiramidales más frecuentes; el libro indica que solo se observan con dosis altas, en insuficiencia renal, en ancianos y en jóvenes, y añade que pueden tratarse con prociclidina, un anticolinérgico. Puede producir cierta sedación, potenciar el efecto de los antidepresivos y desencadenar un síndrome neuroléptico maligno. Tras la administración IV rápida aparece un trastorno agudo de la conducción y, en el feocromocitoma, hipertensión aguda; puede causar hiperprolactinemia/galactorrea, debe evitarse en la porfiria y, por la inhibición in vitro de la colinesterasa plasmática, puede prolongar el efecto de los fármacos que se degradan por esta vía. Se absorbe bien, pero debido a la variabilidad del metabolismo de primer paso su biodisponibilidad oral es del 30–90%; puede administrarse por vía IV, se conjuga en el hígado y se excreta en la orina tanto en forma conjugada como sin modificar. [[K3 s. 309–310]]</li>
    <li><b>Domperidona.</b> Como no atraviesa la BHE, la probabilidad de síntomas extrapiramidales es menor; su uso en niños se limita a los vómitos por quimioterapia/radioterapia. Aumenta la prolactina y puede causar galactorrea y ginecomastia; por las arritmias graves a dosis altas se retiró la forma IV y solo hay comprimidos o supositorios. [[K3 s. 310]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica que los síntomas extrapiramidales causados por la metoclopramida solo se observan con ciertas dosis y en ciertos grupos; también pueden aparecer reacciones distónicas agudas incluso con dosis comprendidas en el intervalo habitual para adultos.</div>
</section>

<section class="wrap blk ders-sec" id="a20-mukoza">
  <h2>Protectores de la mucosa y análogos de las prostaglandinas</h2>
  <p class="intro">El sucralfato forma una barrera en la luz, mientras que el misoprostol, análogo sintético de la PGE₁, reduce la secreción ácida y aumenta la producción de moco. [[K3 s. 310–311]]</p>
  <ul class="ozet">
    <li>El sucralfato puede reducir la absorción de algunos fármacos al unirse a ellos en la luz. [[K3 s. 310]]</li>
    <li>El misoprostol se usa en la prevención y el tratamiento de las úlceras causadas por los AINE. [[K3 s. 310]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Cubierta de sucralfato y capa de moco sobre la superficie de la úlcera</h3></div><div data-viz="a20_koruma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte de mucosa esquemático/cualitativo. [[K3 s. 310–311]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Sucralfato</span><ul class="ozet" style="margin-top:8px">
      <li>Forma una barrera citoprotectora extensa, sobre todo en las zonas ulceradas; aunque se han descrito efectos bacteriostáticos, no modifica el pH gástrico, la motilidad ni el tono del EEI. [[K3 s. 310]]</li>
      <li>Como casi no se absorbe, no tiene efectos sobre el SNC ni sobre el sistema cardiorrespiratorio; puede causar leves molestias gástricas. [[K3 s. 310]]</li>
      <li>En pacientes con insuficiencia renal o en diálisis aumenta la absorción de aluminio; por unión directa puede reducir la absorción de ciprofloxacino, warfarina, fenitoína y antagonistas H₂. [[K3 s. 310]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Misoprostol</span><ul class="ozet" style="margin-top:8px">
      <li>Se usa en la prevención y el tratamiento de las úlceras causadas por los AINE; inhibe la secreción ácida y aumenta el moco. [[K3 s. 310–311]]</li>
      <li>Aumenta el tono uterino y puede desencadenar un aborto; se han descrito menorragia, hemorragia vaginal y diarrea intensa. [[K3 s. 311]]</li>
      <li>A dosis normales es poco probable la hipotensión, pero debe tenerse precaución en la enfermedad cerebrovascular o cardiovascular. Se absorbe rápidamente en el tubo digestivo; se metaboliza por los sistemas oxidantes de ácidos grasos del organismo y el libro indica que no es necesario ajustar la dosis en la insuficiencia renal o hepática. [[K3 s. 311]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a20-p1">
  <h2>Part I · Verdadero o falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far20-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far20-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far20-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a20-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En una gestante que va a ser sometida a una cesárea urgente, ¿qué enfoques farmacológicos pueden usarse para reducir el riesgo de aspiración? Explique los mecanismos de acción y los efectos adversos importantes de los antiácidos, los antagonistas H₂, los inhibidores de la bomba de protones y la metoclopramida.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El citrato sódico (30 mL 0,3 M) es soluble en agua y de inicio rápido; como su duración de acción es limitada, se administra con frecuencia junto con ranitidina menos de 10 minutos antes del inicio de la cirugía; al absorberse de forma sistémica, en exceso puede causar alcalosis metabólica. [[K3 s. 306]]</li>
    <li>La ranitidina bloquea el receptor H₂ de la célula parietal, eleva el pH y reduce el volumen; no inhibe el CYP450 y se ha usado durante el trabajo de parto sin efectos aparentemente perjudiciales sobre el feto (la cimetidina, en cambio, enlentece el metabolismo de muchos fármacos como la lidocaína y la warfarina, y es antiandrogénica). [[K3 s. 307–308]]</li>
    <li>El omeprazol, activado en la célula parietal, bloquea de forma irreversible la ATPasa K⁺/H⁺ y produce aclorhidria completa; por la inhibición del CYP2C19 puede reducir la activación del clopidogrel. [[K3 s. 308–309]]</li>
    <li>Los antagonistas H₂ y los IBP no modifican el tono del EEI ni el tiempo de vaciamiento gástrico; en cambio, la metoclopramida, por antagonismo D₂ periférico y estimulación muscarínica, aumenta el tono del EEI y relaja el píloro. [[K3 s. 307–309]]</li>
    <li>La metoclopramida conlleva riesgo de acinesia, crisis oculógira (tratable con prociclidina), trastorno de la conducción con la administración IV rápida, hipertensión en el feocromocitoma e inhibición de la colinesterasa plasmática. [[K3 s. 309–310]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje el esquema de la célula parietal: receptores de gastrina y de ACh, liberación de histamina desde la célula paracrina vecina, receptor H₂ → AMPc ↑ y los puntos de acción de la cimetidina y la ranitidina en el receptor H₂ y del omeprazol en la ATPasa K⁺/H⁺, la vía final común. [[K3 s. 306–308]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo afectan al omeprazol los polimorfismos CYP2C19*17 y CYP2C19*3? ¿Cuáles son las principales advertencias e interacciones del sucralfato y del misoprostol? [[K3 s. 309–311]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a20-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Los antiácidos con aluminio causan estreñimiento y se unen a otros fármacos, y los de magnesio causan diarrea; se administran 30 mL de citrato sódico 0,3 M &lt;10 min antes de la cirugía. [[K3 s. 306]]</li>
    <li>La cimetidina inhibe el CYP450 y es antiandrogénica; la ranitidina, la nizatidina y la famotidina no inhiben el CYP450. [[K3 s. 307–308]]</li>
    <li>El omeprazol bloquea de forma irreversible la ATPasa K⁺/H⁺; es un profármaco con cubierta entérica y, como inhibidor más potente del CYP2C19, puede reducir la activación del clopidogrel. [[K3 s. 308–309]]</li>
    <li>La metoclopramida aumenta el tono del EEI y relaja el píloro (riesgo de síntomas extrapiramidales que mejoran con prociclidina y de hipertensión en pacientes con feocromocitoma); la domperidona no atraviesa la BHE. [[K3 s. 309–310]]</li>
    <li>El sucralfato forma una barrera sin absorberse (no modifica el pH ni el tono del EEI y se une a otros fármacos); el misoprostol es un análogo de la PGE₁ (ácido ↓, moco ↑, tono uterino ↑). [[K3 s. 310–311]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="20"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/19b">← 19b · Anticolinérgicos, antihistamínicos y otros antieméticos</a><a href="#/dersler/farmakoloji/21a">Siguiente: 21a · Compartimentos de líquidos y cristaloides →</a></nav>
</section>`,
};
