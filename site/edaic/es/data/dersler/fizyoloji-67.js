/* Fizyoloji Bölüm 67 · Böbrek işlevi, anatomisi ve kan akımı (K1 İngilizce baskı s. 307–312).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz67-1'] = {
  no: 1, kok: 'Sobre las funciones y la anatomía del riñón:', kagit: 'Paper A · fisiología, capítulo 67', kaynak: '[[K1 s. 307–308]]',
  onermeler: [
    { t: 'La arteria renal derecha es más corta que la izquierda, porque la aorta está algo a la izquierda de la línea media.', d: false, n: 'Falso. Como la aorta está a la izquierda de la línea media, la arteria renal derecha es más larga; y como la VCI está a la derecha, la vena renal izquierda también es más larga. [[K1 s. 307]]' },
    { t: 'El riñón desempeña un papel importante en la gluconeogénesis.', d: true, n: 'Verdadero. El libro incluye la gluconeogénesis en la homeostasis de la composición de la sangre. [[K1 s. 307]]' },
    { t: 'Cada riñón contiene unas 100 000 nefronas.', d: false, n: 'Falso. Cada riñón contiene unas 1 000 000 nefronas. [[K1 s. 307]]' },
    { t: 'Los vasos rectos salen de las arteriolas eferentes e irrigan la médula.', d: true, n: 'Verdadero. La sangre de estos vasos fluye en sentido opuesto al líquido tubular del asa de Henle, lo que crea un sistema de contracorriente. [[K1 s. 308]]' },
    { t: 'Las células de la mácula densa se encuentran en la pared de la arteriola aferente y secretan renina.', d: false, n: 'Falso. La renina la secretan las células granulares de la pared de la arteriola aferente; la mácula densa, en la unión del TCD con la rama ascendente gruesa, detecta la concentración tubular de Na⁺ y Cl⁻. [[K1 s. 308]]' },
  ],
};
VERI.sorular['fiz67-2'] = {
  no: 2, kok: 'Sobre el flujo sanguíneo renal y la autorregulación:', kagit: 'Paper A · fisiología, capítulo 67', kaynak: '[[K1 s. 309–310]]',
  onermeler: [
    { t: 'Los riñones, aunque suponen cerca del 1% del peso corporal, reciben aproximadamente el 20% del gasto cardiaco.', d: true, n: 'Verdadero. Equivale a unos 1000 mL/min, muy por encima de la necesidad metabólica, porque su función es filtrar. [[K1 s. 309]]' },
    { t: 'El flujo sanguíneo de la médula interna es mayor que el que llega al glomérulo.', d: false, n: 'Falso. El glomérulo recibe unos 500, la médula externa 100 y la médula interna solo 20 mL/100 g/min. [[K1 s. 309]]' },
    { t: 'La constricción de la arteriola eferente aumenta la presión hidrostática de los capilares glomerulares y eleva la TFG.', d: true, n: 'Verdadero. La sangre se acumula en el glomérulo; pero, como la resistencia renal total aumenta, el FSR disminuye. [[K1 s. 309]]' },
    { t: 'En la retroalimentación tubuloglomerular, el segundo mensajero liberado por la mácula densa dilata la arteriola aferente a través de los receptores A1 de adenosina.', d: false, n: 'Falso. La estimulación de A1 constriñe la arteriola aferente, contrae las células mesangiales y suprime la liberación de renina; como resultado, el FSR y la TFG disminuyen. [[K1 s. 310]]' },
    { t: 'En la respuesta miogénica, el estiramiento del músculo liso de la arteriola abre canales catiónicos no selectivos activados mecánicamente.', d: true, n: 'Verdadero. La membrana se despolariza y el músculo liso se contrae; la resistencia aumenta y el flujo se mantiene constante. [[K1 s. 309]]' },
  ],
};
VERI.sorular['fiz67-3'] = {
  no: 3, kok: 'Sobre el sistema renina–angiotensina, la lesión renal aguda y la medición del FSR:', kagit: 'Paper A · fisiología, capítulo 67', kaynak: '[[K1 s. 310–311]]',
  onermeler: [
    { t: 'La renina eleva la presión arterial contrayendo directamente el músculo liso vascular.', d: false, n: 'Falso. La renina es una enzima proteolítica que no actúa directamente sobre los vasos; escinde el angiotensinógeno en angiotensina I. [[K1 s. 310]]' },
    { t: 'La estimulación simpática aumenta la liberación de renina mediante receptores β1-adrenérgicos.', d: true, n: 'Verdadero. Los otros dos estímulos son la disminución del flujo tubular detectada por la mácula densa y la presión baja de la arteriola aferente. [[K1 s. 310]]' },
    { t: 'La lesión renal aguda prerrenal es potencialmente reversible porque la función del glomérulo y del túbulo permanece intacta.', d: true, n: 'Verdadero. En la lesión renal intrínseca, en cambio, hay daño estructural; no se corrige de inmediato al desaparecer la causa. [[K1 s. 311]]' },
    { t: 'En la enfermedad de Goodpasture, la glomerulonefritis se concentra en los podocitos.', d: false, n: 'Falso. La enfermedad de Goodpasture afecta a la membrana basal; los podocitos se afectan en la enfermedad de cambios mínimos. [[K1 s. 311]]' },
    { t: 'El aclaramiento de PAH da directamente el flujo sanguíneo renal, no el flujo plasmático renal.', d: false, n: 'Falso. El aclaramiento de PAH da el FPR; FSR = FPR / (1 − hematocrito). [[K1 s. 311]]' },
  ],
};

const D67_NAV = [
  ['d67-islev', 'Funciones'], ['d67-anatomi', 'Anatomía'], ['d67-nefron', 'La nefrona y su irrigación'], ['d67-jga', 'Aparato yuxtaglomerular'],
  ['d67-rbf', 'Flujo sanguíneo renal'], ['d67-arteriyol', 'Tono aferente y eferente'], ['d67-mekanizma', 'Mecanismo de autorregulación'],
  ['d67-raas', 'Renina–angiotensina–aldosterona'], ['d67-pg', 'Eicosanoides'], ['d67-aki', 'Lesión renal aguda'], ['d67-olcum', 'Medición del FSR'],
  ['d67-p1', 'Part I'], ['d67-p2', 'Part II'], ['d67-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/67'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 6 · Capítulo 67', baslik: 'Función, anatomía y flujo sanguíneo renales',
  lede: 'El riñón filtra la sangre para regular su composición y produce hormonas. Para ello recibe un flujo sanguíneo estrechamente regulado y muy elevado en relación con la fracción del peso corporal que representa. [[K1 s. 307–309]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D67_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d67-islev">
  <h2>Funciones del riñón</h2>
  <p class="intro">Las funciones del riñón se agrupan en dos: la homeostasis de la composición de la sangre y las funciones endocrinas. [[K1 s. 307]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ocho funciones en dos grupos</h3></div>
    <div data-viz="f67_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Funciones del riñón.</b> Toque una función: se ve dónde se realiza y en qué capítulo se detalla. [[K1 s. 307]]</p>
    <p class="viz-foot">Mapa de clasificación; el tamaño de los recuadros no indica orden de importancia.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Homeostasis:</b> volumen plasmático y concentración de electrolitos, osmolaridad plasmática, excreción de productos de desecho y de fármacos (o sus metabolitos), gluconeogénesis (el riñón desempeña un papel importante en la gluconeogénesis) y componente metabólico del equilibrio ácido-base. <b>Endocrinas:</b> eritropoyetina, que controla la producción de hematíes; activación de la vitamina D a 1,25-dihidroxicolecalciferol; y renina, la primera hormona del eje renina–angiotensina–aldosterona. [[K1 s. 307]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-anatomi">
  <h2>Anatomía y vasos del riñón</h2>
  <p class="intro">Los riñones son órganos sólidos retroperitoneales, en forma de judía, a la altura de T12–L3; tienen la corteza fuera, la médula dentro y el sistema colector hacia el hilio. [[K1 s. 307]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corte, cubiertas y grandes vasos</h3></div>
    <div data-viz="f67_anatomi"></div>
    <p class="viz-cap" aria-live="polite"><b>Corte.</b> La corteza está fuera y la médula dentro; las columnas renales, prolongaciones de la corteza, se introducen profundamente en la médula. Cambie entre capas y vasos. [[K1 s. 307]]</p>
    <p class="viz-foot">Esquemático; los tamaños y las diferencias de longitud de los vasos están exagerados.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las cubiertas, de dentro afuera, son: cápsula renal, grasa perirrenal, fascia renal y capa pararrenal. Por el hilio, en la mitad del borde medial cóncavo, entran los nervios, los vasos y los linfáticos. Los cálices menores se unen y forman los cálices mayores, que forman la pelvis renal; la pelvis continúa en el uréter. [[K1 s. 307]]</p>
    <p>Las arterias renales son arterias pares que salen directamente de la aorta; a veces hay también arterias accesorias. Como la aorta está algo a la izquierda de la línea media, la arteria renal derecha es más larga. Las venas renales desembocan directamente en la VCI; como la VCI está a la derecha de la línea media, la vena renal izquierda es más larga. [[K1 s. 307]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro llama «fascia pararrenal» a la capa situada fuera de la fascia renal; el nombre establecido es grasa pararrenal.</div>
</section>

<section class="wrap blk ders-sec" id="d67-nefron">
  <h2>La nefrona y su irrigación</h2>
  <p class="intro">La unidad funcional es la nefrona (aproximadamente 1 000 000 por riñón); el filtrado pasa por una serie de túbulos desde el glomérulo hasta el conducto colector, y la nefrona recibe sangre a través de una red arteriolar poco habitual. [[K1 s. 307–308]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vía del filtrado y de la sangre</h3></div>
    <div data-viz="f67_nefron"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Glomérulo.</b> En la corteza, ovillo capilar que filtra el plasma; el filtrado se recoge en la cápsula de Bowman. Pulse «Siguiente» o cambie a «Vía sanguínea». [[K1 s. 307]]</p>
    <p class="viz-foot">Nefrona única esquemática; la longitud de los segmentos y la disposición de los vasos rectos son representativas. Detalles: capítulos 68–69.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Túbulo.</b> El TCP, contorneado, permanece en la corteza y reabsorbe la mayor parte de lo filtrado. El asa de Henle (AH) consta de la rama descendente delgada que entra en la médula, el giro en horquilla y las ramas ascendentes delgada y gruesa; su función principal es establecer un gradiente osmótico longitudinal en la médula. El TCD es la sede de la reabsorción regulada en la corteza; el conducto colector (CC) es un lugar importante de reabsorción de agua y desemboca en el cáliz menor. [[K1 s. 307]]</p>
    <p><b>Sangre.</b> La arteriola aferente se divide en los capilares glomerulares, que se reúnen en la arteriola eferente. La resistencia relativa de ambas arteriolas regula la presión hidrostática de los capilares glomerulares, principal fuerza impulsora de la filtración, y con ello la TFG. Los vasos rectos nacen de la arteriola eferente e irrigan la médula. Por ellos, la sangre fluye en sentido opuesto al líquido tubular del asa (contracorriente). Resultado: la corteza está bien irrigada y la médula, mal; esto evita el lavado de los solutos medulares necesarios para la reabsorción de agua. [[K1 s. 308]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El gradiente medular lo establece el multiplicador de contracorriente del asa de Henle; los vasos rectos solo lo conservan mediante el intercambio a contracorriente (capítulo 69). La expresión del libro «necesarios para generar el gradiente» difumina este reparto de funciones.</div>
</section>

<section class="wrap blk ders-sec" id="d67-jga">
  <h2>Aparato yuxtaglomerular</h2>
  <p class="intro">El TCD se curva de nuevo hacia su propio glomérulo; los tres grupos de células especializadas del punto de contacto forman el aparato yuxtaglomerular (AYG) y regulan el FSR y la TFG. [[K1 s. 308–309]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres componentes, una cadena de señales</h3></div>
    <div data-viz="f67_jga"></div>
    <p class="viz-cap" aria-live="polite"><b>Aparato yuxtaglomerular.</b> Toque un componente. [[K1 s. 308]]</p>
    <p class="viz-foot">Esquemático; los tamaños de las células no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Las células granulares</b> están en la pared de la arteriola aferente y secretan renina. <b>Las células de la mácula densa</b> están en la unión del TCD con la rama ascendente gruesa del asa de Henle; detectan la concentración tubular de Na⁺ y Cl⁻. <b>Las células mesangiales extraglomerulares</b> se comunican con la mácula densa mediante señalización purinérgica y controlan las células granulares y el músculo liso de la arteriola aferente. [[K1 s. 308–309]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-rbf">
  <h2>Flujo sanguíneo renal y autorregulación</h2>
  <p class="intro">Los riñones suponen el 1% del peso corporal, pero reciben el 20% del gasto cardiaco, unos 1000 mL/min; este flujo se mantiene constante en un amplio rango de presiones. [[K1 s. 309]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cambie la presión arterial media</h3></div>
    <div data-viz="f67_otoreg"></div>
    <p class="viz-cap" aria-live="polite"><b>PAM 100 mmHg.</b> Está dentro del rango de autorregulación (75–165 mmHg); la TFG se mantiene constante en unos 125 mL/min. Arrastre el control deslizante. [[K1 s. 309]]</p>
    <p class="viz-foot">La curva es esquemática según la figura del libro; la pendiente fuera del rango es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A diferencia de tejidos como el músculo esquelético, el riñón recibe mucha más sangre de la que necesita metabólicamente: su función es filtrar la sangre. El flujo no se reparte por igual: el glomérulo recibe unos 500, la médula externa 100 y la médula interna 20 mL/100 g/min. [[K1 s. 309]]</p>
    <p>Si el flujo es muy alto, la presión elevada causa daño de órgano diana y en los túbulos no hay tiempo para la reabsorción: diuresis por presión. Si es muy bajo, se produce isquemia; se afectan sobre todo la médula, mal irrigada, y el TCP, metabólicamente activo, y al disminuir la filtración se acumulan metabolitos tóxicos en la sangre. Por eso el FSR se mantiene constante con una PAM de 75–165 mmHg: autorregulación renal (capítulo 34). [[K1 s. 309]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-arteriyol">
  <h2>Tono de las arteriolas aferente y eferente</h2>
  <p class="intro">El FSR y la TFG se ajustan mediante el tono de ambas arteriolas; como se controlan por separado, el FSR y la TFG pueden determinarse de forma independiente. [[K1 s. 309]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dos grifos: FSR, presión glomerular y TFG</h3></div>
    <div data-viz="f67_arteriyol"></div>
    <p class="viz-cap" aria-live="polite"><b>Ambas arteriolas con tono basal.</b> Constriña la arteriola aferente o la eferente. [[K1 s. 309]]</p>
    <p class="viz-foot">Modelo direccional: las flechas muestran el sentido del cambio; su magnitud es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Se constriña la que se constriña, la resistencia vascular renal total aumenta y el FSR disminuye. En la TFG, en cambio, las dos arteriolas actúan en sentido opuesto: la constricción aferente reduce la presión que llega al glomérulo y la TFG disminuye; la constricción eferente acumula sangre en el glomérulo y la presión y la TFG aumentan. [[K1 s. 309]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-mekanizma">
  <h2>Mecanismos de la autorregulación: miogénico y tubuloglomerular</h2>
  <p class="intro">El mecanismo no está del todo aclarado; tiene dos componentes: la respuesta de la arteriola aferente al estiramiento y la retroalimentación tubuloglomerular (RTG), que funciona mediante la detección del flujo por la mácula densa. [[K1 s. 309–310]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuando aumenta la presión de perfusión: paso a paso</h3></div>
    <div data-viz="f67_tgf"></div>
    <p class="viz-cap" aria-live="polite"><b>Miogénico · 1.</b> La presión de perfusión aumenta y la arteriola aferente se distiende. Pulse «Siguiente» o cambie al descenso de presión. [[K1 s. 309]]</p>
    <p class="viz-foot">Esquemático; no se sabe con certeza si el segundo mensajero es ATP, ADP o AMP.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Miogénico.</b> Al aumentar la presión, la arteriola aferente se distiende, se contrae, su calibre disminuye, la resistencia aumenta y el flujo se mantiene constante; al bajar la presión, se relaja. El estiramiento abre canales catiónicos no selectivos activados mecánicamente en el músculo liso; la membrana se despolariza y el músculo se contrae. [[K1 s. 309]]</p>
    <p><b>RTG.</b> El AYG vigila el flujo que pasa por el TCD. Al aumentar la presión, aumentan la presión glomerular y la filtración, y llegan más Na⁺ y Cl⁻ a la mácula densa. La mácula densa capta los iones con su cotransportador Na⁺/K⁺/2Cl⁻; el agua que entra tras ellos hincha la célula en proporción a la TFG. El segundo mensajero basado en la adenosina, liberado en proporción a la tumefacción, se une a los receptores A1 de adenosina del AYG: la arteriola aferente se constriñe (FSR ↓), las células mesangiales glomerulares se contraen y reducen la superficie de filtración (TFG ↓) y se suprime la secreción de renina de las células granulares. Cuando la presión baja, todo se invierte. [[K1 s. 309–310]]</p>
    <p>Una posibilidad sobre el origen del mensajero: para eliminar la tumefacción se acelera la Na⁺/K⁺-ATPasa basolateral, el ATP intracelular disminuye, y el ADP y el AMP aumentan y salen de la célula. [[K1 s. 310]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-raas">
  <h2>Eje renina–angiotensina–aldosterona</h2>
  <p class="intro">Con una perfusión baja se libera renina; la angiotensina II resultante eleva la presión sistémica y, con ella, la presión de perfusión renal por cuatro vías. [[K1 s. 310]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del estímulo a las cuatro dianas</h3></div>
    <div data-viz="f67_raas"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Estímulos.</b> Las células granulares liberan renina en respuesta a tres estímulos. Pulse «Siguiente». [[K1 s. 310]]</p>
    <p class="viz-foot">Diagrama de flujo; el grosor de las flechas es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Estímulos:</b> la disminución del flujo tubular detectada por la mácula densa; la presión baja de la arteriola aferente (las células granulares son el «barorreceptor intrarrenal»); el estímulo simpático mediante receptores β1-adrenérgicos. La renina no actúa directamente sobre los vasos: escinde el angiotensinógeno, producido por el hígado, en angiotensina I, y la ECA la convierte en angiotensina II. El paso que limita la velocidad y se regula es el de la renina. [[K1 s. 310]]</p>
    <p><b>En el riñón,</b> la angiotensina II constriñe ambas arteriolas, pero su efecto es mayor en la eferente, cuyo calibre basal es menor: la presión sistémica aumenta y la presión glomerular y la TFG se conservan relativamente. A concentraciones muy altas, en cambio, contrae las células mesangiales, la superficie de filtración disminuye y la TFG baja claramente. <b>En los vasos sistémicos</b> es un potente venoconstrictor y vasoconstrictor. <b>En la suprarrenal</b> estimula la secreción de aldosterona de la zona glomerulosa; la aldosterona aumenta la reabsorción de Na⁺ y agua en el TCD y el CC y expande el volumen plasmático (capítulo 69). <b>En el cerebro</b> aumenta la sed en el hipotálamo y la liberación de ADH de la hipófisis posterior (la ADH aumenta la reabsorción de agua en el CC); aumenta directamente la liberación de noradrenalina de las neuronas simpáticas y causa vasoconstricción arteriolar. [[K1 s. 310]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-pg">
  <h2>Eicosanoides y AINE</h2>
  <p class="intro">Cuando los vasopresores se mantienen elevados mucho tiempo, el riñón contrarresta su efecto con sus propias prostaglandinas vasodilatadoras; los AINE suprimen este mecanismo de seguridad. [[K1 s. 310–311]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Equilibrio arteriolar en la hemorragia o la sepsis</h3></div>
    <div data-viz="f67_pg"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Vasopresores bajos; arteriolas abiertas. Seleccione una situación. [[K1 s. 310]]</p>
    <p class="viz-foot">Modelo direccional; la altura de la barra del FSR es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En la hemorragia y la sepsis, la noradrenalina y la angiotensina II se mantienen elevadas; la constricción prolongada de las arteriolas aferente y eferente reduce claramente el FSR. El riñón responde produciendo localmente PGE₂ y PGI₂, que contrarrestan a los vasoconstrictores e intentan aumentar el FSR y la TFG. Los AINE inhiben la ciclooxigenasa, necesaria para producir prostaglandinas; estos pacientes se benefician menos del mecanismo de seguridad. [[K1 s. 310–311]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-aki">
  <h2>Importancia clínica: fisiopatología de la lesión renal aguda</h2>
  <p class="intro">La lesión renal aguda (LRA) es la pérdida rápida (&lt; 48 h) de la función renal, definida por el aumento de la creatinina sérica o la disminución de la diuresis; sus causas se dividen en tres grupos. [[K1 s. 311]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Prerrenal, renal intrínseca, posrenal</h3></div>
    <div data-viz="f67_aki"></div>
    <p class="viz-cap" aria-live="polite"><b>Lesión renal aguda.</b> Toque un grupo de causas para ver qué parte de la nefrona se lesiona y cómo disminuye la TFG. [[K1 s. 311]]</p>
    <p class="viz-foot">Mapa de clasificación sobre una nefrona esquemática.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Prerrenal:</b> la hipovolemia grave y la hipotensión alteran el FSR, la presión glomerular cae y la TFG disminuye. Como el glomérulo y el túbulo están íntegros, es potencialmente reversible. <b>Posrenal:</b> se obstruye el flujo de orina; el aumento de la presión tubular reduce la presión de filtración y la TFG. [[K1 s. 311]]</p>
    <p><b>Renal intrínseca:</b> un factor isquémico, citotóxico o inflamatorio causa daño estructural en el glomérulo o el túbulo; por eso no se corrige de inmediato al desaparecer la causa. Según la localización: <b>necrosis tubular aguda</b> (NTA; la más frecuente; el metabolismo elevado y la mala irrigación hacen al túbulo sensible a la isquemia, y la hipoperfusión prolongada provoca la muerte de las células tubulares; toxinas: mioglobina en la rabdomiólisis, aminoglucósidos); <b>glomerulonefritis</b> (podocito: enfermedad de cambios mínimos; membrana basal: Goodpasture; mesangio: nefropatía por IgA, con depósito de IgA; capilares glomerulares: depósito de complejos antígeno–anticuerpo en el LES y la artritis reumatoide); <b>nefritis intersticial aguda</b> (hipersensibilidad a AINE, penicilinas, alopurinol). [[K1 s. 311]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-olcum">
  <h2>Medición del flujo sanguíneo renal</h2>
  <p class="intro">Para medir el FSR hace falta una sustancia que se filtre libremente y además se secrete activamente: así toda la que llega a la arteria renal pasa a la orina y no queda nada en la sangre venosa. La sustancia que más se acerca a este criterio es el ácido para-aminohipúrico (PAH). [[K1 s. 311]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>FPR y FSR a partir del aclaramiento de PAH</h3></div>
    <div data-viz="f67_pah"></div>
    <p class="viz-cap" aria-live="polite"><b>FPR = 550 mL/min, FSR = 1000 mL/min.</b> Cambie el flujo de orina, las concentraciones de PAH y el hematocrito. [[K1 s. 311]]</p>
    <p class="viz-foot">Los valores iniciales son ejemplos (el libro no da cifras), elegidos según FSR ≈ 1000 mL/min.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El PAH (194 Da) es lo bastante pequeño para filtrarse libremente y se secreta al túbulo mediante el transportador de aniones orgánicos OAT1. Si el PAH que entra en el riñón es igual al PAH de la orina, el FPR es igual al aclaramiento de PAH. El aclaramiento de una sustancia X es el volumen de plasma que queda totalmente libre de X por unidad de tiempo (capítulo 69): volumen de orina/tiempo × [X]orina / [X]plasma. El método da el FPR, no el FSR: FSR = FPR / (1 − hematocrito). [[K1 s. 311]]</p>
    <p>Es más exacto canular la arteria y la vena renales, medir el PAH en ambas y aplicar el principio de Fick, pero es demasiado invasivo para el uso habitual. Según el libro, el PAH subestima el FSR por ambas vías: solo el 90% del FSR llega al glomérulo; el resto irriga el parénquima, desde donde el PAH no puede secretarse al túbulo. [[K1 s. 311]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La subestimación solo se aplica al método del aclaramiento urinario: el método de Fick no subestima el FSR porque la muestra de sangre venosa renal permite tener en cuenta la fracción de extracción (≈ 90%).</div>
</section>

<section class="wrap blk ders-sec" id="d67-p1">
  <h2>En el Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: funciones del riñón, diferencias de longitud de los vasos renales, segmentos de la nefrona y número de nefronas, vasos rectos, los tres componentes del AYG, valores del FSR y rango de autorregulación, efectos de la constricción aferente y eferente, RTG, estímulos para la liberación de renina y efectos de la angiotensina II, AINE, clasificación de la LRA y aclaramiento de PAH. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz67-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz67-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz67-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d67-p2">
  <h2>En el Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es la autorregulación renal? ¿Mediante qué mecanismos se consigue y por qué es importante en anestesia?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Cifras.</b> 1% del peso corporal, 20% del gasto cardiaco (≈ 1000 mL/min); glomérulo 500, médula externa 100, médula interna 20 mL/100 g/min. [[K1 s. 309]]</li>
    <li><b>Definición.</b> Con una PAM de 75–165 mmHg, el FSR (y la TFG) se mantienen constantes. Por qué es necesaria: flujo alto → daño por presión y diuresis por presión; flujo bajo → isquemia de la médula y del TCP, acumulación de metabolitos tóxicos. [[K1 s. 309]]</li>
    <li><b>Efectores.</b> La constricción aferente o eferente reduce el FSR; la aferente reduce la TFG y la eferente la aumenta; así el FSR y la TFG se ajustan de forma independiente. [[K1 s. 309]]</li>
    <li><b>Respuesta miogénica.</b> Estiramiento → canales catiónicos activados mecánicamente → despolarización → la arteriola aferente se contrae; al bajar la presión, se relaja. [[K1 s. 309]]</li>
    <li><b>RTG.</b> ↑ TFG → ↑ Na⁺/Cl⁻ a la mácula densa → captación por NKCC, la célula se hincha → mensajero basado en la adenosina → A1: constricción aferente, contracción mesangial, supresión de la renina. [[K1 s. 309–310]]</li>
    <li><b>Hormonas.</b> Renina (disminución del flujo tubular, presión aferente baja, β1) → la angiotensina II constriñe más la eferente y la TFG se conserva; si los vasopresores se mantienen elevados mucho tiempo, la PGE₂ y la PGI₂ protegen el FSR, y los AINE lo impiden. [[K1 s. 310–311]]</li>
    <li><b>Clínica.</b> La hipotensión por debajo del rango de autorregulación y la hipovolemia causan LRA prerrenal; si se prolonga, evoluciona a NTA. [[K1 s. 311]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En el eje x, la PAM (mmHg; marque 75 y 165), y en el eje y, el flujo; entre las dos marcas, una meseta plana y, fuera, tramos inclinados. Al lado, dibuje el glomérulo: arteriolas aferente y eferente, entre ellas los capilares glomerulares, la mácula densa en el punto de contacto del TCD y las células granulares en la pared aferente. [[K1 s. 308–309]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuáles son los componentes del AYG? ¿Por qué la angiotensina II conserva la TFG? ¿Por qué son peligrosos los AINE en un paciente con hemorragia? ¿Cómo se clasifica la LRA? ¿Cómo se mide el FSR y por qué se usa el PAH? Todas las respuestas están en las secciones anteriores. [[K1 s. 308–311]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Funciones: volumen plasmático, electrolitos y osmolaridad, excreción, gluconeogénesis, equilibrio ácido-base metabólico; endocrinas: eritropoyetina, vitamina D activa, renina. [[K1 s. 307]]</li>
    <li>T12–L3, retroperitoneal; la arteria renal derecha y la vena renal izquierda son más largas; ≈ 1 000 000 nefronas por riñón. [[K1 s. 307]]</li>
    <li>Aferente → glomérulo → eferente → vasos rectos: la corteza está bien irrigada y la médula, mal, y los solutos medulares no se lavan. [[K1 s. 308]]</li>
    <li>AYG: célula granular (renina), mácula densa (detecta Na⁺/Cl⁻), célula mesangial extraglomerular (señalización purinérgica). [[K1 s. 308–309]]</li>
    <li>FSR ≈ 1000 mL/min (20% del gasto cardiaco); constante con una PAM de 75–165 mmHg; mecanismo miogénico + RTG (adenosina, A1). [[K1 s. 309–310]]</li>
    <li>La constricción eferente aumenta la TFG y la aferente la reduce; la angiotensina II constriñe más la eferente; la PGE₂ y la PGI₂ contrarrestan el efecto de los vasopresores y los AINE lo impiden. [[K1 s. 309–311]]</li>
    <li>LRA (&lt; 48 h): prerrenal (reversible), intrínseca (NTA la más frecuente; GN; nefritis intersticial), posrenal (obstrucción). [[K1 s. 311]]</li>
    <li>FPR = aclaramiento de PAH (194 Da, OAT1); FSR = FPR / (1 − Hto). [[K1 s. 311]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="67"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/66">← Capítulo 66 · Función hepática</a>
    <a href="#/dersler/fizyoloji/68">Siguiente: capítulo 68 · Filtración y reabsorción renal →</a>
  </nav>
</section>`,
};
