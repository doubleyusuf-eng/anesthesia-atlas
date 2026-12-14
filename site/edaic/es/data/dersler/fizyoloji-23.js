/* Fizyoloji Bölüm 23 · Pulmoner dolaşım (K1 İngilizce baskı s. 97–101).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır (komşu bölümlerden alınan sayılar kendi sayfalarıyla). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz23-1'] = {
  no: 1, kok: 'Respecto a la circulación pulmonar y la resistencia vascular pulmonar (RVP):', kagit: 'Paper A · Fisiología, Capítulo 23', kaynak: '[[K1 s. 97–98]]',
  onermeler: [
    { t: 'Con los valores típicos del libro, la RVP equivale aproximadamente a la mitad de la resistencia vascular sistémica (RVS).', d: false, n: 'Falso. La RVP es aproximadamente una décima parte de la RVS: con los valores típicos se calcula una RVP de 160 y una RVS de 1568 dyn·s·cm⁻⁵. [[K1 s. 98]]' },
    { t: 'Con una PAPm de 15 mmHg, una PCP de 5 mmHg y un gasto cardiaco de 5 L/min, la RVP se calcula en 160 dyn·s·cm⁻⁵.', d: true, n: 'Verdadero. RVP = 80 × (PAPm − PCP) / GC = 80 × (15 − 5) / 5 = 160 dyn·s·cm⁻⁵; el 80 es una constante de conversión de unidades. [[K1 s. 98]]' },
    { t: 'Todos los valores necesarios para calcular la RVP pueden medirse con un catéter de arteria pulmonar.', d: true, n: 'Verdadero. La PAPm, la PCP y el gasto cardiaco se miden con el CAP. De los valores necesarios para calcular la RVP y la RVS, solo la presión arterial media (PAM) no puede medirse con el CAP. [[K1 s. 98]]' },
    { t: 'La RVP aumenta a medida que sube la presión arterial pulmonar media.', d: false, n: 'Falso. El aumento de la PAPm reduce de forma notable la RVP: a presión baja se reabren los capilares cerrados (reclutamiento) y a presión alta se dilatan los capilares abiertos (distensión). [[K1 s. 98]]' },
    { t: 'Parte de la sangre venosa de la circulación bronquial, que nutre las vías aéreas de conducción, drena en las venas pulmonares y contribuye al cortocircuito anatómico.', d: true, n: 'Verdadero. Esta sangre con menos oxígeno se mezcla con sangre oxigenada en las venas pulmonares y pasa a la circulación sistémica; es una de las causas del cortocircuito anatómico. [[K1 s. 97]]' },
  ],
};
VERI.sorular['fiz23-2'] = {
  no: 2, kok: 'Respecto a los factores que afectan a la resistencia vascular pulmonar:', kagit: 'Paper A · Fisiología, Capítulo 23', kaynak: '[[K1 s. 98–100]]',
  onermeler: [
    { t: 'La RVP es mínima en la capacidad residual funcional (CRF).', d: true, n: 'Verdadero. Como la respiración corriente transcurre alrededor de la CRF, la RVP es baja durante la mayor parte del tiempo y disminuye el trabajo del ventrículo derecho. [[K1 s. 99]]' },
    { t: 'La causa principal del aumento de la RVP con volúmenes pulmonares altos es la resistencia de los vasos extraalveolares.', d: false, n: 'Falso. A volumen alto aumenta la resistencia de los capilares alveolares, que se estiran y se deforman; los vasos extraalveolares, en cambio, se ensanchan por tracción radial y contribuyen poco a la resistencia. La resistencia de los vasos extraalveolares predomina a volumen pulmonar bajo. [[K1 s. 99]]' },
    { t: 'El mecanismo más importante de la caída de la RVP con PAPm baja es la dilatación de los capilares abiertos (distensión).', d: false, n: 'Falso. Con PAPm baja el mecanismo más importante es la reapertura de los capilares cerrados (reclutamiento); la distensión destaca con PAPm alta. [[K1 s. 98]]' },
    { t: 'En la ventilación unipulmonar, una PEEP excesiva en el pulmón declive puede desviar la sangre hacia el pulmón superior y empeorar la hipoxemia.', d: true, n: 'Verdadero. La PEEP aumenta la presión alveolar, comprime los capilares alveolares y eleva la RVP del pulmón declive; la sangre se desplaza al pulmón superior no ventilado y aumenta el desajuste V̇/Q̇. [[K1 s. 100]]' },
    { t: 'Los vasos extraalveolares se comprimen cuando aumenta la presión alveolar.', d: false, n: 'Falso. Los vasos expuestos a la presión alveolar, que se comprimen cuando esta aumenta, son los capilares alveolares. Los vasos extraalveolares no están expuestos a la presión alveolar; se mantienen abiertos por la tracción radial del parénquima circundante. [[K1 s. 99]]' },
  ],
};
VERI.sorular['fiz23-3'] = {
  no: 3, kok: 'Respecto a la vasoconstricción pulmonar hipóxica (VPH):', kagit: 'Paper A · Fisiología, Capítulo 23', kaynak: '[[K1 s. 99–100]]',
  onermeler: [
    { t: 'Se produce a través del sistema nervioso autónomo y desaparece en el pulmón trasplantado (denervado).', d: false, n: 'Falso. La VPH persiste en el pulmón denervado, es decir, también tras el trasplante pulmonar; no está mediada por mecanismos extrínsecos (nerviosos). [[K1 s. 99]]' },
    { t: 'La vasoconstricción tiene lugar sobre todo en las arteriolas pulmonares; las vénulas pulmonares pequeñas contribuyen en menor medida.', d: true, n: 'Verdadero. La constricción de las pequeñas vénulas pulmonares contribuye menos a la VPH que la de las arteriolas. [[K1 s. 99]]' },
    { t: 'El N₂O tiene poco efecto sobre la VPH; los anestésicos intravenosos no tienen ningún efecto.', d: true, n: 'Verdadero. Entre los anestésicos, los que inhiben la VPH son los agentes volátiles; el efecto del N₂O es escaso y el de los agentes intravenosos, nulo. [[K1 s. 100]]' },
    { t: 'Su determinante principal es la PO₂ alveolar baja; la PO₂ venosa mixta baja contribuye aproximadamente a una quinta parte de la respuesta.', d: true, n: 'Verdadero. La respuesta se desencadena sobre todo por la hipoxia alveolar; la PO₂ venosa mixta contribuye aproximadamente a una quinta parte de la respuesta. [[K1 s. 99]]' },
    { t: 'Con los anestésicos volátiles de uso habitual, la inhibición evidente de la VPH solo aparece por encima de 1 CAM.', d: true, n: 'Verdadero. Los agentes volátiles inhiben la VPH y pueden causar un cortocircuito notable e hipoxemia en un paciente con neumonía; sin embargo, la inhibición evidente se observa por encima de 1 CAM. [[K1 s. 100]]' },
  ],
};

const D23_NAV = [
  ['d23-ozellik', 'Características y circulación bronquial'], ['d23-direnc', 'RVP y RVS'], ['d23-basinc', 'Reclutamiento y distensión'],
  ['d23-hacim', 'Volumen pulmonar'], ['d23-hpv', 'VPH'], ['d23-ornek', 'VPH en la clínica'], ['d23-tav', 'Anestesia y ventilación unipulmonar'],
  ['d23-pac', 'Catéter de arteria pulmonar'], ['d23-p1', 'Part I'], ['d23-p2', 'Part II'], ['d23-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/23'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 23', baslik: 'Circulación pulmonar',
  lede: 'La circulación pulmonar transporta todo el gasto cardiaco con una presión arterial pulmonar media de solo 15 mmHg. El capítulo trata la estructura de este sistema de baja resistencia, los tres factores que determinan la RVP, la importancia clínica y anestésica de la VPH y el catéter de arteria pulmonar. [[K1 s. 97–101]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D23_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d23-ozellik">
  <h2>¿Qué hace singular a la circulación pulmonar?</h2>
  <p class="intro">La circulación pulmonar es <b>de baja presión, baja resistencia y alto flujo</b>: todo el gasto cardiaco (5 L/min) atraviesa los pulmones con una presión arterial pulmonar media (PAPm) de solo 15 mmHg. [[K1 s. 97]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Estructura: ramificación, capilares y circulación bronquial</h3></div>
    <div data-viz="f23_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Ramificación.</b> A cada pulmón llega una arteria pulmonar y de cada pulmón salen dos venas pulmonares, al menos cuatro en total. Arteria, vena y bronquio discurren al principio juntos y se ramifican en los mismos puntos; en la periferia se separan: la arteria y el bronquio van al centro del lobulillo y la vena pasa entre los lobulillos. Toque los otros dos paneles. [[K1 s. 97]]</p>
    <p class="viz-foot">Esquema estático; las dimensiones no son proporcionales.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>La presión puede ser baja:</b> a diferencia de la circulación sistémica, la pulmonar no tiene que dirigir la sangre de una región a otra, salvo en la vasoconstricción pulmonar hipóxica (VPH); basta con que la sangre llegue a los vértices. [[K1 s. 97]]</p>
    <p><b>La presión debe ser baja:</b> los capilares pulmonares están rodeados casi por completo de gas alveolar; son muy estrechos (7–10 µm, el hematíe solo pasa deformándose), frágiles y con poco tejido conjuntivo, por lo que se dilatan o colapsan con facilidad. El paso de líquido del capilar al alvéolo (edema pulmonar) depende en parte de la presión transmural, es decir, de la diferencia de presión entre el capilar y el alvéolo. Como la presión alveolar es muy baja, la presión capilar también debe serlo para evitar el edema; el surfactante también contribuye a impedir el paso de líquido. [[K1 s. 97]]</p>
    <p><b>Circulación bronquial:</b> las vías aéreas de conducción tienen su propia irrigación, que recibe el 3–5% del gasto cardiaco. Una parte de la sangre bronquial con menos oxígeno drena en las venas pulmonares, se mezcla con la sangre oxigenada y pasa a la circulación sistémica: es una de las causas del cortocircuito (shunt) anatómico (capítulo 14). [[K1 s. 97]]</p>
  </div>
  <div class="card clin" style="margin-top:12px">
    <span class="tag clin">Importancia clínica</span>
    <h3 style="margin-top:8px">Trasplante de pulmón y circulación bronquial</h3>
    <p>En el trasplante de pulmón, la arteria bronquial del donante antes no se reconectaba; como la mayoría de los injertos sobrevivía, la circulación bronquial se consideró innecesaria. Sin embargo, en algunos pacientes aparece una bronquiolitis obliterante isquémica atribuida a la pérdida de la circulación bronquial; hoy existe una tendencia hacia la revascularización directa de la arteria bronquial. [[K1 s. 97]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-direnc">
  <h2>Resistencia vascular pulmonar y sistémica</h2>
  <p class="intro">La resistencia se calcula con la <b>ley de Darcy</b>, el equivalente vascular de la ley de Ohm (V = IR): diferencia de presión = flujo total × resistencia vascular. Con el mismo flujo, la resistencia de la circulación pulmonar es aproximadamente una décima parte de la de la sistémica. [[K1 s. 97–98]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Mismo flujo, una décima parte de resistencia</h3></div>
    <div data-viz="f23_direnc"></div>
    <p class="viz-cap" aria-live="polite"><b>RVP = 80 × (PAPm − PCP) / GC</b> = 80 × (15 − 5) / 5 = 160 dyn·s·cm⁻⁵. <b>RVS ≈ 80 × (PAM − presión media de la aurícula derecha) / GC</b> = 80 × (100 − 2) / 5 = 1568 dyn·s·cm⁻⁵. Presiones en mmHg, GC en L/min; 80 es la constante de conversión de unidades. [[K1 s. 98]]</p>
    <p class="viz-foot">Esquema estático; los valores son los típicos del libro.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>El flujo es el mismo en ambos circuitos (5 L/min); lo que los diferencia es la caída de presión: 98 mmHg en el circuito sistémico y solo 10 mmHg en el pulmonar. La PCP es la presión capilar pulmonar de enclavamiento y la PAM, la presión arterial media. Todos los valores del cálculo de la RVP y la RVS, salvo la PAM, pueden medirse con el catéter de arteria pulmonar (CAP). [[K1 s. 98]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-basinc">
  <h2>Al subir la presión baja la resistencia: reclutamiento y distensión</h2>
  <p class="intro">La RVP depende de tres factores principales: la presión arterial pulmonar, el volumen pulmonar y la VPH. En cuanto al primer factor, la RVP disminuye de forma notable a medida que aumenta la PAPm. [[K1 s. 98]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Al aumentar el gasto cardiaco: los capilares primero se abren y después se dilatan</h3></div>
    <div data-viz="f23_acilma"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> Gasto cardiaco de 5 L/min, PAPm de 15 mmHg, PCP de 5 mmHg: RVP = 80 × (15 − 5) / 5 = 160 dyn·s·cm⁻⁵. Una parte de los capilares está cerrada. Aumente el gasto cardiaco: primero se abren los capilares cerrados y, cuando todos están abiertos, se dilatan los abiertos; como la RVP desciende, la PAPm solo sube de forma moderada. [[K1 s. 98]]</p>
    <p class="viz-foot">Modelo esquemático. Los valores en reposo son los del libro [[K1 s. 98]]; las cifras del ejercicio solo indican la dirección. La línea discontinua muestra cuál sería la PAPm si la resistencia fuera constante; el aumento del radio está exagerado.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Existen dos mecanismos: con PAPm baja, la reapertura de capilares cerrados (<b>reclutamiento</b>); con PAPm alta, la dilatación adicional de los capilares abiertos (<b>distensión</b>). Por eso, en el ejercicio el gasto cardiaco aumenta mucho y la PAPm solo sube de forma moderada. [[K1 s. 98]]</p>
    <p>Esta reserva tiene un límite: en los caballos de carreras se alcanza con ejercicio moderado, y el ejercicio intenso puede causar una PAPm muy alta y hemorragia pulmonar. En el ser humano esto no es frecuente. [[K1 s. 99]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-hacim">
  <h2>Volumen pulmonar: vasos alveolares y extraalveolares</h2>
  <p class="intro">Funcionalmente hay dos tipos de vasos pulmonares y su forma cambia en sentidos opuestos al variar el volumen pulmonar; por eso la RVP dibuja una curva en U con el mínimo en la CRF. [[K1 s. 99]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Volumen pulmonar y RVP: curva en U</h3></div>
    <div data-viz="f23_hacim"></div>
    <p class="viz-cap" aria-live="polite"><b>CRF (3,0 L).</b> La resistencia total de los dos grupos de vasos es mínima. Reduzca el volumen: los vasos extraalveolares se estrechan y la RVP sube. Auméntelo: los capilares alveolares se estiran y aplanan y la RVP vuelve a subir. [[K1 s. 99]]</p>
    <p class="viz-foot">Modelo esquemático; las resistencias se expresan en unidades relativas (total en la CRF = 100). Los volúmenes son los del adulto de 70 kg del libro (VR 1,5, CRF 3,0, CPT 6,0 L, volumen corriente 0,5 L) [[K1 s. 50]]; en decúbito supino la CRF disminuye ≈ 1 L [[K1 s. 51]]. El sentido de las curvas sigue la figura del libro [[K1 s. 98–99]].</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Los <b>capilares alveolares</b> son vasos con muy poco tejido conjuntivo, expuestos a la presión alveolar: se comprimen al subir esta; a volumen alto se estiran y se deforman y su resistencia aumenta de forma notable. Los <b>vasos extraalveolares</b> no están expuestos a la presión alveolar; se abren por la tracción radial del parénquima circundante; al aumentar el volumen crece su radio y disminuye su contribución a la resistencia. [[K1 s. 99]]</p>
    <p>A volumen bajo, la RVP la elevan los vasos extraalveolares muy estrechos; a volumen alto, los capilares alveolares estirados. Como la respiración corriente transcurre alrededor de la CRF, la RVP es baja la mayor parte del tiempo y disminuye el trabajo del ventrículo derecho: un diseño útil. [[K1 s. 99]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-hpv">
  <h2>Vasoconstricción pulmonar hipóxica (VPH)</h2>
  <p class="intro">Mientras que los vasos sistémicos se dilatan ante la hipoxia tisular y adaptan la perfusión al metabolismo local, los vasos pulmonares se contraen cuando baja la presión alveolar de O₂ (<b>PAO₂ &lt; 8 kPa</b>) y desvían la sangre hacia las zonas mejor ventiladas. [[K1 s. 99]]</p>

  <div class="viz">
    <div class="viz-head"><h3>VPH: la sangre se dirige al alvéolo bien ventilado</h3></div>
    <div data-viz="f23_hpv"></div>
    <p class="viz-cap" aria-live="polite"><b>Ambas unidades con ventilación normal.</b> La PAO₂ es de 13 kPa en las dos unidades; el flujo sanguíneo se reparte por igual y la sangre arterial está bien oxigenada. Baje la PAO₂ de la unidad B por debajo de 8 kPa o elija una situación predefinida: la VPH contrae la arteriola que va a B y dirige la sangre a A. [[K1 s. 99]]</p>
    <p class="viz-foot">Modelo esquemático de dos unidades. El umbral (8 kPa) y la reducción a la mitad del flujo de la zona hipóxica son del libro [[K1 s. 99]]; la magnitud de la VPH «reducida» y «potenciada» es un ejemplo. Las saturaciones se calculan con la curva estándar de la oxihemoglobina; en la unidad no ventilada la PAO₂ se toma igual a la PO₂ venosa mixta (5,3 kPa) [[K1 s. 30]].</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Las <b>arteriolas pulmonares</b> próximas a los alvéolos hipóxicos se contraen y aumentan la resistencia local; la venoconstricción de las vénulas pulmonares pequeñas contribuye menos. La respuesta empieza en segundos, el flujo sanguíneo de un lóbulo puede reducirse a la mitad en minutos y, si la hipoxia se prolonga, sigue una segunda fase lenta y sostenida. [[K1 s. 99]]</p>
    <p>El mecanismo exacto se desconoce. El determinante principal es la PO₂ alveolar baja; la PO₂ venosa mixta baja aporta aproximadamente una quinta parte de la respuesta. Como la VPH persiste en el pulmón denervado (tras el trasplante), no está mediada por los nervios. Los mediadores más probables son dos: [[K1 s. 99]]</p>
  </div>
  <div class="cols" style="margin-top:10px">
    <div class="card"><span class="tag">Endotelio</span><h3 style="margin-top:8px">Óxido nítrico (NO)</h3><p>Es un potente vasodilatador de las arteriolas pulmonares; se sintetiza en el endotelio pulmonar cuando la PAO₂ supera 9,3 kPa. La hipoxia alveolar reduce la producción de NO y la arteriola se contrae. [[K1 s. 99]]</p></div>
    <div class="card"><span class="tag">Músculo liso</span><h3 style="margin-top:8px">Canales de K⁺ sensibles al O₂</h3><p>Según el libro, la hipoxia alveolar estimula estos canales, la membrana de la arteriola se despolariza, se abren los canales de Ca²⁺ y la arteriola se contrae. [[K1 s. 99]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La apertura de los canales de K⁺ hiperpolariza la membrana, no la despolariza. Según la explicación más aceptada, la hipoxia <b>inhibe</b> los canales de K⁺ dependientes de voltaje (Kv) sensibles al O₂ del músculo liso: disminuye la salida de K⁺, la membrana se despolariza, se abren los canales de Ca²⁺ de tipo L y el músculo se contrae.</div>
</section>

<section class="wrap blk ders-sec" id="d23-ornek">
  <h2>VPH en la clínica: desvío regional, constricción generalizada</h2>
  <p class="intro">La VPH es determinante en muchas situaciones fisiológicas y patológicas: si la hipoxia es regional, desvía la sangre hacia zonas mejor ventiladas; si es generalizada, eleva la RVP en todo el pulmón. [[K1 s. 99–100]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Las dos caras de la VPH: regional y generalizada</h3></div>
    <div data-viz="f23_klinik"></div>
    <p class="viz-cap" aria-live="polite">A la izquierda, hipoxia regional: la sangre se dirige a la zona bien ventilada. A la derecha, hipoxia generalizada: los vasos de todo el pulmón se contraen y la RVP sube. La franja inferior recoge los factores que potencian y reducen la VPH. Toque una situación. [[K1 s. 99–100]]</p>
    <p class="viz-foot">Esquema de clasificación estático.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>Regional.</b> En la neumonía, la VPH aumenta la resistencia de las arteriolas próximas a los alvéolos hipóxicos y reduce el desajuste V̇/Q̇. En la insuficiencia ventricular izquierda aumentan la presión telediastólica del ventrículo izquierdo y la presión venosa pulmonar; por el efecto de las zonas de West, la presión venosa es mayor en las bases y allí produce edema. Cuando los alvéolos basales se vuelven hipóxicos, la VPH dirige la sangre a los vértices: en el edema cardiogénico, <b>desvío hacia los lóbulos superiores</b>. [[K1 s. 100]]</p>
    <p><b>Generalizada.</b> En el feto los pulmones no están expandidos y la PAO₂ es cero: por la VPH generalizada solo el 10% del gasto cardiaco fetal pasa por los pulmones y la sangre se dirige al conducto arterioso. Con la primera respiración el O₂ entra en los alvéolos, la RVP desciende de forma drástica y el flujo pulmonar aumenta. [[K1 s. 99]] En el síndrome de dificultad respiratoria del recién nacido, el déficit de surfactante aumenta la tensión superficial, causa atelectasia generalizada y dificulta mucho la primera respiración; la RVP, que la VPH mantiene alta, perjudica la perfusión alveolar y los neumocitos mueren. La barrera formada por los neumocitos necróticos (membrana hialina, por su aspecto histopatológico) altera la difusión y aumenta la VPH: círculo vicioso. [[K1 s. 99–100]]</p>
    <p>A gran altitud, la baja presión barométrica produce vasoconstricción y venoconstricción en todo el pulmón; la venoconstricción interviene en el edema pulmonar de las grandes alturas (capítulo 87). Parte de la VPH es también una respuesta a la hipoxemia arterial: en algunos pacientes con hipoxemia arterial por enfermedad pulmonar crónica (fibrosis pulmonar, EPOC) se desarrollan hipertensión arterial pulmonar e insuficiencia ventricular derecha (cor pulmonale) atribuidas a la VPH generalizada. [[K1 s. 100]]</p>
    <p><b>Factores modificadores.</b> La acidosis y la hipercapnia aumentan la VPH; la alcalosis, la hipocapnia, los vasodilatadores (nitratos, nitroprusiato sódico, NO), los broncodilatadores y los anestésicos volátiles la reducen. [[K1 s. 100]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-tav">
  <h2>VPH, PEEP y ventilación unipulmonar en anestesia</h2>
  <p class="intro">La VPH reduce el desajuste V̇/Q̇ al alejar la sangre de los alvéolos hipóxicos; en anestesia, si se inhibe la VPH o si la PEEP empuja la sangre hacia el pulmón no ventilado, aparecen desajuste V̇/Q̇ e hipoxemia. [[K1 s. 100]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Ventilación unipulmonar: ¿adónde envían la sangre la PEEP y la CPAP?</h3></div>
    <div data-viz="f23_tak"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin PEEP.</b> En decúbito lateral se ventila el pulmón declive y no el superior. La sangre que pasa por el pulmón superior es cortocircuito; la que atraviesa la parte atelectásica del pulmón declive también se suma al cortocircuito. Aumente la PEEP paso a paso y después añada CPAP al pulmón superior. [[K1 s. 100]]</p>
    <p class="viz-foot">Modelo esquemático. La distribución del flujo sanguíneo (a favor del pulmón declive por la gravedad y la VPH), la magnitud del efecto de la PEEP y la PEEP intrínseca de 5 cmH₂O en la EPOC son cifras de ejemplo; el libro solo indica el sentido de los cambios [[K1 s. 68, 100]]. El efecto de la CPAP sobre la oxigenación de la sangre del pulmón superior (nota inferior) no está en el modelo.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La PEEP y la ventilación con presión positiva aumentan la presión alveolar, comprimen los capilares alveolares y elevan la RVP. En decúbito lateral, el peso del mediastino y del pulmón superior (no declive) reduce el volumen del pulmón declive ventilado; la atelectasia, que se produce con más facilidad a volumen bajo, causa desajuste V̇/Q̇ e hipoxemia. [[K1 s. 100]]</p>
    <p>La PEEP en el pulmón declive previene la atelectasia; el exceso eleva la RVP de ese pulmón, desplaza la sangre al pulmón superior y empeora la hipoxemia. La CPAP con la misma presión (p. ej., 5 cmH₂O) en el pulmón superior aumenta también su RVP y vuelve a dirigir la sangre al pulmón declive; su inconveniente es que el pulmón superior insuflado puede molestar al cirujano (según el libro, aun así menos que volver a la ventilación de ambos pulmones). Paradójicamente, los pacientes con buena espirometría desaturan con más frecuencia que los pacientes con EPOC; una posible causa, no demostrada, es que en la EPOC el atrapamiento aéreo genera PEEP intrínseca, aumenta el volumen del pulmón declive, reduce la atelectasia y mejora la relación V̇/Q̇. [[K1 s. 100]]</p>
    <p><b>Agentes anestésicos.</b> Los anestésicos volátiles inhiben la VPH: en un paciente con neumonía esto puede causar un cortocircuito notable e hipoxemia durante la operación. Por suerte, con los agentes volátiles habituales la inhibición evidente solo se observa por encima de 1 CAM; el efecto del N₂O es escaso y el de los agentes intravenosos, nulo. Sin VPH, la ventilación unipulmonar crearía un enorme desajuste V̇/Q̇: la VPH dirige la sangre del pulmón no ventilado al ventilado («Ventilación unipulmonar» en el componente de VPH). [[K1 s. 100]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Las fuentes clínicas atribuyen el beneficio principal de la CPAP con oxígeno en el pulmón superior a que mantiene abiertos y llenos de oxígeno los alvéolos de ese pulmón, de modo que la sangre que circula por ese pulmón también capta oxígeno. La redirección de la sangre hacia el pulmón declive que describe el libro es un efecto concomitante.</div>
</section>

<section class="wrap blk ders-sec" id="d23-pac">
  <h2>Catéter de arteria pulmonar</h2>
  <p class="intro">Al avanzar el catéter de arteria pulmonar con balón en la punta y guiado por el flujo (CAP, catéter de Swan–Ganz), la presión en su punta se transmite a un transductor; la morfología de la onda indica dónde está la punta. [[K1 s. 101]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Hacer flotar el CAP: onda de presión según avanza la punta</h3></div>
    <div data-viz="f23_pac"></div>
    <p class="viz-cap" aria-live="polite"><b>Aurícula derecha.</b> Onda auricular de baja presión: ondas a, c y v, con una media de aproximadamente 2 mmHg. Infle el balón y avance el catéter paso a paso. [[K1 s. 98, 101, 166]]</p>
    <p class="viz-foot">Morfologías de onda esquemáticas; frecuencia cardiaca de 60 lpm. El libro indica una presión auricular derecha de 2 mmHg y una PCP de 5 mmHg [[K1 s. 98]], así como una presión arterial pulmonar de 25/8 mmHg (media de 15) [[K1 s. 146]]; la presión del ventrículo derecho, los detalles de las ondas y las profundidades son aproximados.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Según el libro, el catéter de 150 cm suele introducirse a través de una vaina en la vena yugular interna derecha; cuando llega al ventrículo derecho (unos 20 cm) se infla el balón. El flujo sanguíneo lleva la punta a través de la válvula pulmonar hasta la arteria pulmonar y al final se enclava en una rama: la presión que se lee es la PCP. [[K1 s. 101]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La longitud útil de los CAP de adulto más habituales es de 110 cm. En la práctica, el balón se infla cuando la punta está en la aurícula derecha y la válvula tricúspide se atraviesa con el balón inflado; por la vía yugular interna derecha, las profundidades típicas son 20–25 cm en la aurícula derecha, 30–35 en el ventrículo derecho, 40–45 en la arteria pulmonar y 45–55 en el enclavamiento.</div>
  <div class="card clin" style="margin-top:12px">
    <span class="tag clin">Importancia clínica</span>
    <h3 style="margin-top:8px">Usos y por qué ha disminuido su empleo</h3>
    <p>El CAP se utiliza en el diagnóstico (p. ej., hipertensión pulmonar, síndrome de dificultad respiratoria aguda), en la medición hemodinámica (p. ej., gasto cardiaco, saturación venosa mixta de O₂) y en el tratamiento (p. ej., aspiración de aire en caso de embolia aérea). Pese a su amplio uso en el paciente crítico, su empleo ha disminuido: no se ha demostrado que reduzca la mortalidad en la población general de cuidados intensivos de adultos y tiene complicaciones graves como infección del catéter, infarto pulmonar y rotura de la arteria pulmonar. [[K1 s. 101]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en las cifras y en el sentido de los cambios: los valores típicos y el cálculo de la RVP y la RVS, el sentido en que la PAPm y el volumen pulmonar modifican la RVP, la diferencia entre vasos alveolares y extraalveolares, el umbral, la localización y el estímulo de la VPH y los factores que la modifican, el efecto de los agentes anestésicos sobre la VPH y la PEEP en la ventilación unipulmonar. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz23-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz23-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz23-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d23-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Compare la circulación pulmonar con la sistémica. ¿Qué factores determinan la resistencia vascular pulmonar? ¿Qué importancia tiene la vasoconstricción pulmonar hipóxica en la anestesia con ventilación unipulmonar?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Marco.</b> Baja presión, baja resistencia, alto flujo: todo el gasto cardiaco (5 L/min) pasa con una PAPm de 15 mmHg; la presión arterial pulmonar es 25/8 y la sistémica, 140/80 mmHg. La presión puede ser baja (no hay que dirigir la sangre, basta con llegar a los vértices) y debe serlo (capilares frágiles rodeados de gas alveolar; presión transmural y edema). [[K1 s. 97, 146]]</li>
    <li><b>Con cifras.</b> Ley de Darcy: resistencia = diferencia de presión / flujo. RVP = 80 × (PAPm − PCP) / GC = 160 dyn·s·cm⁻⁵; RVS = 80 × (PAM − presión de la aurícula derecha) / GC = 1568 dyn·s·cm⁻⁵; la RVP es aproximadamente una décima parte de la RVS; todos los valores, salvo la PAM, se miden con el CAP. [[K1 s. 98]]</li>
    <li><b>Factor 1, presión arterial pulmonar.</b> A medida que aumenta la PAPm, la RVP desciende: a presión baja, apertura de capilares (reclutamiento); a presión alta, dilatación de capilares (distensión); en el ejercicio la PAPm solo sube de forma moderada. Tiene un límite: hemorragia pulmonar en los caballos de carreras con ejercicio intenso. [[K1 s. 98–99]]</li>
    <li><b>Factor 2, volumen pulmonar.</b> Los capilares alveolares se comprimen con la presión alveolar y se estiran a volumen alto; los vasos extraalveolares se abren por tracción radial y se estrechan a volumen bajo. El resultado es una curva en U: la RVP es mínima en la CRF y disminuye el trabajo del ventrículo derecho. [[K1 s. 99]]</li>
    <li><b>Factor 3, VPH.</b> Con una PAO₂ &lt; 8 kPa se contraen las arteriolas (y, menos, las vénulas); empieza en segundos, el flujo lobular puede reducirse a la mitad en minutos y con hipoxia prolongada aparece una segunda fase. El estímulo es sobre todo la PO₂ alveolar (la PO₂ venosa mixta, aproximadamente una quinta parte); la VPH no está mediada por el sistema nervioso; los posibles mediadores son el NO y los canales de K⁺ sensibles al O₂ (la hipoxia inhibe los canales Kv, Nota del Atlas). La acidosis y la hipercapnia la aumentan; la alcalosis, la hipocapnia, los vasodilatadores, los broncodilatadores y los agentes volátiles la reducen. [[K1 s. 99–100]]</li>
    <li><b>VPH en la clínica.</b> Circulación fetal y primera respiración; círculo vicioso en el síndrome de dificultad respiratoria del recién nacido; conservación de la relación V̇/Q̇ en la neumonía; VPH generalizada y edema a gran altitud; desvío de la sangre a los lóbulos superiores en el edema cardiogénico; hipertensión pulmonar y cor pulmonale en la hipoxemia crónica. [[K1 s. 99–100]]</li>
    <li><b>Termine hablando de la anestesia con ventilación unipulmonar.</b> La VPH aleja la sangre del pulmón no ventilado y limita la hipoxemia. Los agentes volátiles solo producen una inhibición evidente por encima de 1 CAM; el efecto del N₂O es escaso y el de los agentes intravenosos, nulo. La PEEP en el pulmón declive previene la atelectasia; el exceso desplaza la sangre al pulmón superior; la CPAP con la misma presión en el pulmón superior vuelve a dirigirla al pulmón declive. Los pacientes con pulmones normales desaturan con más frecuencia que los pacientes con EPOC (posible causa: PEEP intrínseca). [[K1 s. 100]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es el gráfico RVP–volumen pulmonar: en el eje horizontal, el volumen residual, la CRF y la CPT; una curva de resistencia de los vasos alveolares que sube con el volumen, otra de los vasos extraalveolares que baja con el volumen y la RVP total, suma de ambas, en forma de U con el punto más bajo en la CRF. Añada al lado el gráfico RVP–PAPm: una curva que desciende al aumentar la PAPm; llame «reclutamiento» a su tramo izquierdo y «distensión» al derecho.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo contribuye la circulación bronquial al cortocircuito y por qué es importante en el trasplante de pulmón? ¿Por qué es alta la RVP en la circulación fetal y qué ocurre con la primera respiración? ¿Qué fármacos y situaciones reducen la VPH? ¿Por qué desatura con más frecuencia el paciente con pulmón «normal» en la ventilación unipulmonar? ¿Cómo cambia la onda de presión al avanzar el CAP? Todas las respuestas están más arriba. [[K1 s. 97–101]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d23-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La circulación pulmonar es de baja presión, baja resistencia y alto flujo: todo el gasto cardiaco pasa con una PAPm de 15 mmHg; la presión capilar baja es imprescindible para evitar el edema. [[K1 s. 97]]</li>
    <li>La circulación bronquial (3–5% del GC) nutre las vías aéreas de conducción; una parte de su sangre venosa drena en las venas pulmonares y se suma al cortocircuito anatómico; su pérdida en el trasplante se asocia a bronquiolitis obliterante isquémica. [[K1 s. 97]]</li>
    <li>RVP = 80 × (PAPm − PCP) / GC ≈ 160 dyn·s·cm⁻⁵, RVS ≈ 1568 dyn·s·cm⁻⁵: la RVP es aproximadamente una décima parte de la RVS. [[K1 s. 98]]</li>
    <li>A medida que aumenta la PAPm, la RVP desciende: reclutamiento a presión baja, distensión a presión alta; en el ejercicio la PAPm solo sube de forma moderada. [[K1 s. 98]]</li>
    <li>La RVP es mínima en la CRF; a volumen bajo predomina la resistencia de los vasos extraalveolares y a volumen alto la de los vasos alveolares. [[K1 s. 99]]</li>
    <li>VPH: con una PAO₂ &lt; 8 kPa se contraen las arteriolas y la sangre se dirige a las zonas bien ventiladas; la VPH comienza en segundos y no está mediada por el sistema nervioso; la acidosis y la hipercapnia la aumentan, y la alcalosis, la hipocapnia, los vasodilatadores, los broncodilatadores y los agentes volátiles la reducen. [[K1 s. 99–100]]</li>
    <li>Los agentes volátiles inhiben la VPH de forma evidente solo por encima de 1 CAM; el efecto del N₂O es escaso y el de los agentes intravenosos, nulo. En la ventilación unipulmonar, el exceso de PEEP desplaza la sangre al pulmón superior y la CPAP con la misma presión en el pulmón superior vuelve a dirigirla al pulmón declive. [[K1 s. 100]]</li>
    <li>La posición del CAP se sigue por la onda de presión en la punta (aurícula derecha, ventrículo derecho, arteria pulmonar, enclavamiento); no se ha demostrado que reduzca la mortalidad y tiene complicaciones graves. [[K1 s. 101]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="23"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/ek22">← Lección adicional · Apnea voluntaria, ejercicio y efecto de los agentes anestésicos sobre el control de la ventilación</a>
    <a href="#/dersler/fizyoloji/24">Siguiente: Capítulo 24 · Toxicidad del oxígeno →</a>
  </nav>
</section>`,
};
