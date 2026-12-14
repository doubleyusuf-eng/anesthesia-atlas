/* Fizyoloji Bölüm 49 · İntrakraniyal basınç ve kafa travması (K1 İngilizce baskı s. 206–210).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz49-1'] = {
  no: 1, kok: 'Sobre la presión intracraneal (PIC) y su medición:', kagit: 'Paper A · fisiología, capítulo 49', kaynak: '[[K1 s. 206]]',
  onermeler: [
    { t: 'El drenaje ventricular externo (DVE) mide con exactitud la PIC mientras drena LCR.', d: false, n: 'Falso. Para medir la PIC hay que pinzar el DVE; durante la medición no se puede drenar LCR. [[K1 s. 206]]' },
    { t: 'En un adulto normal en reposo y en decúbito supino, la PIC es de 5–15 mmHg.', d: true, n: 'Verdadero. La PIC también fluctúa con los ciclos cardiaco y respiratorio. [[K1 s. 206]]' },
    { t: 'Las sondas subaracnoideas y subdurales miden con más exactitud que el DVE, pero sus tasas de infección son altas.', d: false, n: 'Falso. Las tasas de infección son bajas, pero son menos exactas, tienden a obstruirse, requieren lavados regulares y hoy están en gran parte abandonadas. [[K1 s. 206]]' },
    { t: 'En el cerebro normal, toser, hacer esfuerzo y estornudar pueden elevar la PIC de forma transitoria hasta 50 mmHg.', d: true, n: 'Verdadero. Estas elevaciones son transitorias. [[K1 s. 206]]' },
    { t: 'Si se produce una deriva en la medición de la sonda intraparenquimatosa con el uso prolongado, puede ponerse a cero de nuevo in situ.', d: false, n: 'Falso. La sonda se pone a cero al colocarla y no puede recalibrarse in situ; solo mide la presión del tejido donde está. [[K1 s. 206]]' },
  ],
};
VERI.sorular['fiz49-2'] = {
  no: 2, kok: 'Sobre la hipótesis de Monro–Kellie y el aumento de la PIC:', kagit: 'Paper A · fisiología, capítulo 49', kaynak: '[[K1 s. 206–208]]',
  onermeler: [
    { t: 'El tejido cerebral (≈ 1400 g) constituye aproximadamente el 80% del volumen intracraneal.', d: true, n: 'Verdadero. El LCR (≈ 150 mL) y la sangre (≈ 150 mL) ocupan cada uno alrededor del 10%. [[K1 s. 206]]' },
    { t: 'Cuando aumenta el volumen intracraneal, la primera compensación es una reducción marcada de la producción de LCR.', d: false, n: 'Falso. La tasa de producción de LCR se mantiene casi igual; el LCR se desplaza al espacio subaracnoideo espinal y aumenta su absorción por las vellosidades aracnoideas. [[K1 s. 207]]' },
    { t: 'Al aumentar la presión intracraneal, los senos venosos durales se comprimen y la sangre venosa se desplaza a la vena yugular interna.', d: true, n: 'Verdadero. Esta es la segunda vía de compensación, que reduce el volumen sanguíneo intracraneal. [[K1 s. 207]]' },
    { t: 'La parálisis de par craneal más frecuente en la PIC elevada es la del abducens (VI), por su largo trayecto intracraneal.', d: true, n: 'Verdadero. La dilatación pupilar, en cambio, se debe a la compresión del nervio oculomotor (III). [[K1 s. 207]]' },
    { t: 'La bradicardia de la respuesta de Cushing se produce porque la isquemia del tronco encefálico estimula directamente los núcleos del vago.', d: false, n: 'Falso. La isquemia aumenta la salida simpática desde el área vasomotora; los barorreceptores arteriales provocan una bradicardia refleja en respuesta a la hipertensión sistémica. [[K1 s. 207]]' },
  ],
};
VERI.sorular['fiz49-3'] = {
  no: 3, kok: 'Sobre el traumatismo craneoencefálico (TCE):', kagit: 'Paper A · fisiología, capítulo 49', kaynak: '[[K1 s. 209–210]]',
  onermeler: [
    { t: 'Un traumatismo craneal penetrante puede ser cerrado si la duramadre permanece intacta.', d: false, n: 'Falso. Por definición, el traumatismo craneal penetrante es abierto; la distinción cerrado/abierto corresponde al traumatismo contuso. [[K1 s. 209]]' },
    { t: 'Un GCS de 9–12 tras la reanimación corresponde a un TCE moderado, con una mortalidad de alrededor del 10%.', d: true, n: 'Verdadero. La mortalidad es del 0,1% en el TCE leve (13–15) y de alrededor del 50% en el grave (3–8). [[K1 s. 209]]' },
    { t: 'En la lesión cerebral primaria, los vasos sanguíneos se dañan con más facilidad que las neuronas.', d: false, n: 'Falso. El tejido neuronal es más sensible que los vasos; por eso las lesiones con rotura vascular suelen acompañarse de lesión axonal difusa. [[K1 s. 209]]' },
    { t: 'En el TCE, la hipoxemia se define como PaO₂ < 8 kPa y se asocia con peor desenlace.', d: true, n: 'Verdadero. La hipoxemia aumenta el FSC y, por tanto, la PIC. [[K1 s. 210]]' },
    { t: 'La hiperglucemia tras un TCE se asocia con peor desenlace; la insulina se inicia típicamente con una glucosa plasmática de 11 mmol/L.', d: true, n: 'Verdadero. La hiperglucemia es frecuente en la respuesta de estrés al traumatismo. [[K1 s. 210]]' },
  ],
};

const D49_NAV = [
  ['d49-icp', 'PIC y su medición'], ['d49-monro', 'Monro–Kellie'], ['d49-bulgu', 'Síntomas y signos'], ['d49-cushing', 'Cushing y enclavamiento'],
  ['d49-azalt', 'Reducir la PIC'], ['d49-sinif', 'Clasificación'], ['d49-hasar', 'Lesión primaria y secundaria'], ['d49-yonetim', 'Manejo del TCE'],
  ['d49-p1', 'Part I'], ['d49-p2', 'Part II'], ['d49-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/49'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 49', baslik: 'Presión intracraneal y traumatismo craneal',
  lede: 'El cráneo es una caja rígida: cuando uno de sus contenidos crece, la compensación se agota en poco tiempo, la PIC sube y la perfusión cerebral queda en peligro. En el traumatismo craneoencefálico el objetivo es prevenir esta cadena, es decir, la lesión cerebral secundaria. [[K1 s. 206–210]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D49_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d49-icp">
  <h2>¿Qué es la presión intracraneal y cómo se mide?</h2>
  <p class="intro">La PIC es la presión hidrostática dentro del cráneo; refleja la presión del LCR y del parénquima cerebral. En el adulto normal, en reposo y en decúbito supino, es de 5–15 mmHg; no puede estimarse, solo se mide de forma invasiva. [[K1 s. 206]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres vías de medición y la curva de PIC</h3></div>
    <div data-viz="f49_olcum"></div>
    <p class="viz-cap" aria-live="polite"><b>Drenaje ventricular externo (DVE).</b> Catéter que penetra en el ventrículo lateral; es el patrón de referencia. Para medir se pinza y, mientras tanto, no se puede drenar LCR. Seleccione un método o pulse «Toser». [[K1 s. 206]]</p>
    <p class="viz-foot">Corte coronal esquemático; la forma de la curva es representativa. Los valores de 5–15 y 50 mmHg proceden del libro [[K1 s. 206]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La PIC fluctúa con los ciclos cardiaco y respiratorio; incluso en el cerebro normal, toser, hacer esfuerzo y estornudar la elevan de forma transitoria hasta 50 mmHg. [[K1 s. 206]]</p>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Método</th><th>Ventaja</th><th>Inconveniente</th></tr></thead>
      <tbody>
        <tr><td><b>DVE</b></td><td>Patrón de referencia; drena LCR con fines diagnósticos y terapéuticos (reduce la PIC) y permite administrar fármacos por vía intratecal</td><td>Difícil de colocar si el ventrículo es pequeño o está desplazado; se obstruye con frecuencia; riesgo de infección de hasta 5%</td></tr>
        <tr><td><b>Sonda intraparenquimatosa</b></td><td>Catéter con punta de fibra óptica introducido por un pequeño orificio de trépano; mucho más fácil de colocar que el DVE, también si el ventrículo está comprimido; exactitud cercana a la del DVE y una tasa de infección mucho menor</td><td>Se pone a cero al colocarla y no puede recalibrarse in situ (se ha observado una deriva de tan solo 1 mmHg en 5 días); solo mide la presión del tejido donde está y puede no reflejar la PIC global</td></tr>
        <tr><td><b>Sonda subaracnoidea / subdural</b></td><td>Baja tasa de infección</td><td>En gran parte abandonada: menos exacta, se obstruye y requiere lavados regulares</td></tr>
      </tbody>
    </table></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los métodos no invasivos, como la medición ecográfica del diámetro de la vaina del nervio óptico y el Doppler transcraneal, se usan para estimar un aumento de la PIC. Sin embargo, no sustituyen a la medición invasiva para obtener el valor de la PIC.</div>
</section>

<section class="wrap blk ders-sec" id="d49-monro">
  <h2>Hipótesis de Monro–Kellie: caja fija, compensación limitada</h2>
  <p class="intro">El cráneo es una caja rígida de volumen fijo: si aumenta el volumen de uno de sus contenidos, la PIC sube a menos que otro, o ambos, se reduzcan en la misma medida. [[K1 s. 206]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Masa en expansión: compensación, descompensación, herniación</h3></div>
    <div data-viz="f49_monro"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Cerebro ≈ 1400 g (80%), LCR ≈ 150 mL (10%), sangre arterial y venosa ≈ 150 mL (10%). Aumente la masa. [[K1 s. 206]]</p>
    <p class="viz-foot">Modelo: la curva y el eje de volumen son esquemáticos (inspirados en la Figura 49.1); las proporciones de los compartimentos proceden del libro [[K1 s. 206–207]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Compartimento cuyo volumen aumenta: el <b>tejido cerebral</b>, de forma local (tumor, absceso) o difusa (edema cerebral); el <b>LCR</b>, en la hidrocefalia (capítulo 46); la <b>sangre</b>, en las hemorragias (extradural, subdural, intraparenquimatosa) o en la trombosis de los senos venosos. [[K1 s. 206]]</p>
    <p>El tramo plano de la curva corresponde a dos compensaciones pequeñas: el LCR se desplaza al espacio subaracnoideo espinal (la producción se mantiene y aumenta la absorción por las vellosidades aracnoideas) y los senos venosos durales comprimidos envían la sangre a la vena yugular interna. Cuando se agotan, la PIC sube con rapidez; solo quedan dos opciones catastróficas: la reducción del volumen de sangre arterial o el desplazamiento del parénquima a través del foramen magno. [[K1 s. 207]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-bulgu">
  <h2>Síntomas y signos de la PIC elevada</h2>
  <p class="intro">Primero aparecen cefalea y vómitos; al aumentar la presión se deteriora la consciencia y, al desplazarse el cerebro, se suman signos de los pares craneales y del tronco encefálico. [[K1 s. 207]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la cabeza al tronco encefálico: ¿qué signo procede de dónde?</h3></div>
    <div data-viz="f49_bulgu"></div>
    <p class="viz-cap" aria-live="polite"><b>Cefalea.</b> Peor por la mañana; aumenta con el esfuerzo y al tumbarse en horizontal. Toque un signo. [[K1 s. 207]]</p>
    <p class="viz-foot">Corte sagital esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Síntomas:</b> cefalea que empeora por la mañana y aumenta con el esfuerzo y al tumbarse en horizontal; náuseas y vómitos. <b>Signos:</b> fontanela tensa y abombada en el recién nacido y el lactante; papiledema; alteración de la consciencia. [[K1 s. 207]]</p>
    <p>En la hipertensión intracraneal grave el cerebro se desplaza: lo más frecuente es la parálisis del abducens (VI), por su largo trayecto intracraneal; la compresión del nervio oculomotor (III) dilata la pupila; por último aparece la tríada de Cushing: hipertensión sistémica, bradicardia y patrón respiratorio anormal. [[K1 s. 207]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-cushing">
  <h2>Tríada de Cushing y enclavamiento</h2>
  <p class="intro">La respuesta de Cushing es una respuesta tardía al aumento de la PIC: como PPC = PAM − PIC, mientras la PIC sube la única manera de perfundir el tronco encefálico es elevar la PAM. [[K1 s. 207]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>PAM, PPC y frecuencia cardiaca mientras sube la PIC</h3></div>
    <div data-viz="f49_cushing"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Inicio.</b> PIC normal, PPC = PAM − PIC suficiente; la autorregulación mantiene constante el FSC. Avance paso a paso. [[K1 s. 207]]</p>
    <p class="viz-foot">Modelo: los valores de PAM, PIC y frecuencia cardiaca son representativos; el umbral de PPC de 50 mmHg y el FSC de 50 mL/100 g/min proceden del libro [[K1 s. 207]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cuando la PPC desciende por debajo de 50 mmHg, las arteriolas cerebrales están al máximo de su dilatación, falla la autorregulación y el FSC cae por debajo del valor «normal» de 50 mL/100 g/min (capítulo 48). Cuando el tronco encefálico entra en isquemia, el área vasomotora aumenta mucho la salida simpática; la intensa vasoconstricción de las arteriolas sistémicas produce hipertensión y restablece el flujo del tronco encefálico. Los barorreceptores arteriales responden a esta hipertensión con una bradicardia refleja. [[K1 s. 207]]</p>
    <p>Si la PIC sigue subiendo, las amígdalas cerebelosas son empujadas a través del foramen magno (herniación amigdalar, enclavamiento) y aplastan el tronco encefálico: respiración irregular y apnea por compresión del centro respiratorio, pérdida de consciencia (GCS habitualmente de 3–5) e hipotensión por compresión del centro vasomotor. El reflejo de Cushing es un intento desesperado de preservar la PPC; si no se actúa con rapidez (y a menudo aunque se actúe), la muerte del tronco encefálico es inevitable. [[K1 s. 207–208]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> 50 mL/100 g/min es el FSC normal medio; descender por debajo no significa isquemia inmediata. La función neuronal suele empezar a fallar por debajo de ≈ 20 mL/100 g/min y la muerte celular por debajo de ≈ 10 mL/100 g/min.</div>
</section>

<section class="wrap blk ders-sec" id="d49-azalt">
  <h2>¿Cómo se reduce la PIC?</h2>
  <p class="intro">Lo inverso de Monro–Kellie: si se reduce el volumen de uno de los tres compartimentos, o de varios, la PIC desciende. [[K1 s. 208]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué compartimento, qué intervención?</h3></div>
    <div data-viz="f49_azalt"></div>
    <p class="viz-cap" aria-live="polite"><b>LCR: drenaje por el DVE.</b> Es útil aunque la causa no sea una hidrocefalia; incluso unos pocos mililitros de LCR reducen la PIC de forma notable. Seleccione una intervención. [[K1 s. 208]]</p>
    <p class="viz-foot">Modelo: el esquema reúne todas las causas de PIC elevada (hematoma, tumor, absceso, edema, ventrículos grandes); los descensos de la PIC son representativos y no comparan la eficacia de las intervenciones.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Sangre.</b> Si la causa es un hematoma, se evacúa con urgencia. La sangre venosa y la arterial se consideran por separado. La sangre venosa no tiene ninguna función dentro del cráneo y debe salir: como los senos durales carecen de válvulas, el flujo depende solo del gradiente de presión entre los senos y la aurícula derecha. Este gradiente se mantiene con la cabeza en posición neutra, sin collarín ni sujeciones apretadas del TET (para no acodar la vena yugular), con elevación de la cabeza de 30° y con la PEEP más baja posible; la presión intratorácica positiva reduce el gradiente, por lo que la PEEP se reduce al valor más bajo que garantice una oxigenación suficiente. El relajante muscular evita la tos y el esfuerzo, que elevan de forma transitoria la presión intratorácica. [[K1 s. 208]]</p>
    <p>La sangre arterial debe cubrir las necesidades metabólicas del cerebro; el exceso solo aumenta la PIC, y el objetivo es que el FSC sea «justo el necesario». Por el acoplamiento flujo–metabolismo, reducir la TMC reduce el FSC: la convulsión aumenta mucho la TMC y se detiene con rapidez con una benzodiazepina y un antiepiléptico; propofol, tiopental o midazolam reducen la TMC por debajo de lo normal. La hipoxemia y la hipercapnia dilatan las arteriolas: se mantienen PaO₂ &gt; 10 kPa y PaCO₂ de 4,5–5,0 kPa. [[K1 s. 208]]</p>
    <p><b>Parénquima.</b> La osmoterapia con manitol o suero salino hipertónico reduce el líquido extracelular cerebral y disminuye de forma transitoria un aumento grave de la PIC; el edema que rodea a un tumor se reduce con dexametasona o se extirpa el tumor; el absceso se drena y se administran antibióticos. Si todo fracasa, se realiza una craniectomía descompresiva: se retira un colgajo óseo, se cierra la piel y el cerebro se expande hacia arriba a través del defecto. [[K1 s. 208–209]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-sinif">
  <h2>¿Cómo se clasifica el traumatismo craneal?</h2>
  <p class="intro">El traumatismo craneal es todo traumatismo que afecta a la cabeza, con o sin lesión cerebral; se clasifica según el mecanismo y las lesiones asociadas y, si hay traumatismo craneoencefálico (TCE), también según la gravedad y la zona. [[K1 s. 209]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Árbol de clasificación y gravedad según el GCS</h3></div>
    <div data-viz="f49_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Mecanismo.</b> Contuso (accidente de tráfico, caída), penetrante (arma de fuego, arma blanca) o, en el ámbito militar, explosión. Toque una rama o un valor del GCS. [[K1 s. 209]]</p>
    <p class="viz-foot">Los límites de gravedad y las tasas de mortalidad proceden del libro [[K1 s. 209]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El traumatismo contuso puede ser cerrado (duramadre intacta) o abierto (duramadre desgarrada; el cerebro y el LCR quedan expuestos a los microorganismos del entorno); el traumatismo penetrante es abierto por definición. El traumatismo craneal puede presentarse solo o junto con otras lesiones. [[K1 s. 209]]</p>
    <p>La gravedad del TCE se determina con el GCS tras la reanimación, a la llegada al hospital: leve 13–15 (mortalidad 0,1%, buen pronóstico), moderado 9–12 (≈ 10%), grave 3–8 (≈ 50%); muchos de los supervivientes quedan con discapacidad grave. Según la zona, la lesión es local (hematoma extradural, contusión) o difusa (lesión axonal difusa, lesión cerebral hipóxica); con frecuencia coexisten ambas. [[K1 s. 209]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-hasar">
  <h2>Lesión cerebral primaria y secundaria</h2>
  <p class="intro">La lesión primaria ocurre en el momento del impacto y es irreversible; la lesión secundaria se desarrolla en horas o días y es el objetivo del esfuerzo médico y quirúrgico. [[K1 s. 209]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Desde el impacto hasta los días posteriores: cronología de la lesión</h3></div>
    <div data-viz="f49_hasar"></div>
    <p class="viz-cap" aria-live="polite"><b>Momento del impacto.</b> Las fuerzas mecánicas estiran y seccionan el tejido neuronal y vascular: lesión primaria. Avance en el tiempo. [[K1 s. 209]]</p>
    <p class="viz-foot">Eje temporal esquemático; el número de neuronas y el tamaño del anillo secundario son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El tejido neuronal se daña con más facilidad que los vasos; por eso las lesiones con rotura vascular, como el hematoma extradural o la hemorragia subaracnoidea traumática, suelen acompañarse de lesión axonal difusa. En la lesión secundaria, las células lesionadas desencadenan inflamación y se desarrollan edema y aumento de la PIC; los mecanismos son la lesión de la barrera hematoencefálica, el edema cerebral, el aumento de la PIC, las convulsiones, la isquemia y la infección. [[K1 s. 209]]</p>
    <p>La forma de reducir la lesión primaria es la prevención: límites de velocidad, conducción segura, airbag, cinturón de seguridad y casco para ciclistas y motoristas. El tratamiento, en cambio, se dirige a prevenir la lesión secundaria y a proteger el mayor número posible de neuronas. [[K1 s. 209]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-yonetim">
  <h2>Abordaje del paciente con TCE y manejo médico</h2>
  <p class="intro">El paciente con TCE suele tener lesiones más urgentes que amenazan la vida: tanto en urgencias como en el ámbito prehospitalario, el equipo multidisciplinar aplica el abordaje ABCDE, con inmovilización de la columna, y trata primero lo que amenaza la vida; tras la reanimación, el paciente se traslada con rapidez a una prueba de imagen cerebral que guíe el manejo. [[K1 s. 209–210]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cinco objetivos «normales»: ¿qué ocurre cuando el valor se desvía?</h3></div>
    <div data-viz="f49_hedef"></div>
    <p class="viz-cap" aria-live="polite"><b>Todos los valores en objetivo.</b> El manejo médico mantiene normoxia, normotensión, normocapnia, normoglucemia y normotermia para prevenir la lesión cerebral secundaria y reducir la PIC. Desplace un valor. [[K1 s. 210]]</p>
    <p class="viz-foot">Los límites objetivo proceden del libro [[K1 s. 210]]; con monitorización de la PIC se supone una PIC de 20 mmHg (representativa). El límite de hipoglucemia de 4 mmol/L y el límite superior de PAM de 110 mmHg son representativos; el gráfico interior es el modelo FSC–PaCO₂ del capítulo 48.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Normoxia.</b> La hipoxemia (PaO₂ &lt; 8 kPa) empeora el desenlace a través del FSC y la PIC; sus causas son la obstrucción de la vía aérea, la lesión torácica y la neumonía por aspiración. En la fase inicial se administra O₂ a alto flujo a todo paciente traumatizado y se intuba pronto a quien pueda desarrollar hipoxemia (p. ej., con GCS bajo). [[K1 s. 210]]</p>
    <p><b>Normotensión.</b> Una PPC &lt; 50 mmHg altera la autorregulación, el FSC cae y se produce isquemia. En cuidados intensivos, cuando se mide la PIC, se mantiene una PPC &gt; 60 mmHg; a la llegada, sin monitor de PIC, la AAGBI recomienda una PAM &gt; 80 mmHg: primero con líquidos y, si se sospecha hemorragia, con sangre. Incluso un solo episodio de presión sistólica &lt; 90 mmHg empeora el desenlace. La hipertensión también es perjudicial: la respuesta a la laringoscopia eleva la PAM por encima del límite superior de la autorregulación y aumenta el FSC y la PIC; en la intubación se atenúa la respuesta simpática (p. ej., con un opioide potente como pretratamiento). [[K1 s. 210]]</p>
    <p><b>Normocapnia.</b> El FSC varía de forma lineal con la PaCO₂ (capítulo 48): la hipercapnia eleva el FSC por encima de 50 mL/100 g/min y aumenta la PIC; la hipocapnia lo reduce por debajo y produce isquemia; la AAGBI recomienda una PaCO₂ de 4,5–5,0 kPa. <b>Normoglucemia.</b> El cerebro normalmente solo utiliza glucosa; la hiperglucemia de estrés se asocia con peor desenlace y la insulina se inicia típicamente a 11 mmol/L. La hipoglucemia rara vez es consecuencia directa del TCE, pero puede ser la causa del accidente en un diabético insulinodependiente; aumenta la acidosis celular y, si se prolonga, causa muerte neuronal. [[K1 s. 210]]</p>
    <p><b>Normotermia.</b> La fiebre (temperatura corporal central &gt; 37,6 °C) aumenta la TMC, el FSC y la PIC; se trata de inmediato con antipiréticos (paracetamol) y enfriamiento externo. <b>Drenaje venoso:</b> elevación de la cabeza de 30°, cabeza neutra, sujeciones del TET flojas, PEEP más baja. [[K1 s. 210]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: la PIC normal y sus elevaciones transitorias, las ventajas e inconvenientes de los métodos de medición, las proporciones de Monro–Kellie y las vías de compensación, los síntomas y signos (nervios VI y III), el mecanismo de la tríada de Cushing, el enclavamiento, las vías para reducir la PIC y los valores objetivo, la gravedad y la mortalidad según el GCS, la lesión primaria y secundaria y los cinco «normales» en el TCE. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz49-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz49-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz49-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d49-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la hipótesis de Monro–Kellie. En un paciente con traumatismo craneal grave, ¿por qué sube la PIC, qué ocurre cuando sube y cómo la reduciría?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y medición.</b> Presión hidrostática intracraneal; normal 5–15 mmHg, hasta 50 de forma transitoria con la tos. Solo invasiva: DVE patrón de referencia (debe pinzarse, hasta 5% de infección), sonda intraparenquimatosa (fácil, no recalibrable in situ, local). [[K1 s. 206]]</li>
    <li><b>Monro–Kellie.</b> Caja rígida: cerebro 80%, LCR 10%, sangre 10%. Si uno aumenta y otro no disminuye, sube la PIC; compensación: LCR al espacio espinal, sangre venosa a la yugular. Después la curva se vuelve vertical. [[K1 s. 206–207]]</li>
    <li><b>Síntomas y signos.</b> Cefalea matutina, vómitos; papiledema, deterioro de la consciencia, fontanela en el lactante; parálisis del VI, midriasis por compresión del III. [[K1 s. 207]]</li>
    <li><b>Cushing y enclavamiento.</b> PPC = PAM − PIC; con PPC &lt; 50 falla la autorregulación; isquemia del tronco → hipertensión simpática → bradicardia barorrefleja; en la herniación amigdalar, apnea, GCS 3–5, hipotensión. [[K1 s. 207–208]]</li>
    <li><b>Reducir la PIC.</b> LCR: DVE. Sangre: evacuar el hematoma; drenaje venoso (30°, cabeza neutra, sujeciones flojas, PEEP más baja, relajante muscular); arterial: reducir la TMC (tratar las convulsiones, propofol, tiopental, midazolam), PaO₂ &gt; 10, PaCO₂ 4,5–5,0 kPa. Parénquima: manitol/suero salino hipertónico, dexametasona, drenaje del absceso. Último recurso, craniectomía descompresiva. [[K1 s. 208–209]]</li>
    <li><b>Prevenir la lesión secundaria en el TCE.</b> ABCDE, inmovilización de la columna, imagen. Normoxia (PaO₂ &lt; 8 kPa es mala), normotensión (PAM &gt; 80, PPC &gt; 60, atenuar la respuesta a la laringoscopia), normocapnia, normoglucemia (insulina a 11 mmol/L), normotermia (tratar &gt; 37,6 °C). [[K1 s. 209–210]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Sitúe en el eje horizontal el volumen de la masa y en el vertical la PIC (mmHg): dibuje una curva que, tras un tramo largo y plano, se verticaliza; marque en el codo el «punto de descompensación» y, arriba, los niveles de isquemia local y global. Añada al lado una caja craneal con tres compartimentos (cerebro 80%, LCR 10%, sangre 10%). [[K1 s. 206–207]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se pinza el DVE durante la medición? ¿Por qué hay bradicardia en la tríada de Cushing? ¿Cómo afecta la PEEP a la PIC? ¿Por qué puede ser perjudicial la hiperventilación? ¿Por qué el traumatismo penetrante es siempre abierto? ¿Se puede prevenir la lesión primaria? Todas las respuestas están en las secciones anteriores. [[K1 s. 206–210]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>PIC normal de 5–15 mmHg; solo se mide de forma invasiva: el DVE es el patrón de referencia y además terapéutico; la sonda intraparenquimatosa es fácil, pero local y no recalibrable. [[K1 s. 206]]</li>
    <li>Monro–Kellie: cerebro, LCR y sangre comparten una caja fija; cuando se agota el desplazamiento del LCR y de la sangre venosa, la PIC sube con rapidez. [[K1 s. 206–207]]</li>
    <li>La tríada de Cushing (hipertensión, bradicardia, respiración anormal) es una respuesta tardía a la isquemia del tronco encefálico; al enclavamiento le siguen apnea, coma profundo e hipotensión. [[K1 s. 207–208]]</li>
    <li>La PIC baja al reducir el volumen de los compartimentos: drenaje de LCR, facilitar el flujo venoso, control de la TMC y de la PaCO₂, osmoterapia; último recurso, craniectomía descompresiva. [[K1 s. 208–209]]</li>
    <li>La gravedad del TCE se determina con el GCS tras la reanimación: 13–15, 9–12, 3–8; mortalidad 0,1%, ≈ 10%, ≈ 50%. [[K1 s. 209]]</li>
    <li>La lesión primaria es irreversible y el mejor método es la prevención; el objetivo del tratamiento es la lesión secundaria. [[K1 s. 209]]</li>
    <li>Los cinco «normales» en el TCE: sin hipoxemia (PaO₂ &lt; 8 kPa), PAM &gt; 80 mmHg (PPC &gt; 60 si se mide la PIC), PaCO₂ de 4,5–5,0 kPa, insulina si la glucosa supera 11 mmol/L, tratamiento de la fiebre (&gt; 37,6 °C); se preserva el drenaje venoso. [[K1 s. 210]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="49"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/48">← Capítulo 48 · Flujo sanguíneo cerebral</a>
    <a href="#/dersler/fizyoloji/50">Siguiente: Capítulo 50 · Médula espinal →</a>
  </nav>
</section>`,
};
