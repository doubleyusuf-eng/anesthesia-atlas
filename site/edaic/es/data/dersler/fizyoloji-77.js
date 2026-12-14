/* Fizyoloji Bölüm 77 · Metabolizma (K1 İngilizce baskı s. 373–383).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz77-1'] = {
  no: 1, kok: 'Para la glucólisis y el ciclo del ácido cítrico:', kagit: 'Paper A · fisiología, capítulo 77', kaynak: '[[K1 s. 373–375]]',
  onermeler: [
    { t: 'La enzima que convierte la glucosa en glucosa-6-fosfato en el hígado es la hexocinasa.', d: false, n: 'Falso. Esta etapa la catalizan la glucocinasa en el hígado y la hexocinasa en los demás tejidos; se gasta un ATP. [[K1 s. 373]]' },
    { t: 'La glucólisis no consume O₂ ni produce CO₂; por eso transcurre en condiciones aerobias y anaerobias.', d: true, n: 'Verdadero. La glucólisis ocurre en el citoplasma; al convertir la glucosa en dos piruvatos rinde 2 ATP y 2 NADH netos. [[K1 s. 373–374]]' },
    { t: 'En condiciones anaerobias, el piruvato se reduce a lactato por la lactato deshidrogenasa con NADH; así se regenera NAD⁺.', d: true, n: 'Verdadero. Si no se regenera NAD⁺, la glucólisis se detiene; después el lactato se convierte en el hígado en piruvato o en glucosa (ciclo de Cori). [[K1 s. 374]]' },
    { t: 'Como el ciclo del ácido cítrico no consume O₂, sigue funcionando aunque la PO₂ mitocondrial caiga por debajo de 0,4 kPa.', d: false, n: 'Falso. El ciclo no consume O₂, pero la cadena de transporte de electrones, que regenera NAD⁺ y FAD, depende del O₂; con una PO₂ < 0,4 kPa el ciclo se detiene. [[K1 s. 375]]' },
    { t: 'En las etapas desde el succinil-CoA hasta el oxalacetato no se libera CO₂.', d: true, n: 'Verdadero. El número de carbonos se mantiene en 4; este tramo produce un ATP, un NADH y un FADH₂. El CO₂ se libera en los pasos isocitrato–α-cetoglutarato y α-cetoglutarato–succinil-CoA. [[K1 s. 375]]' },
  ],
};
VERI.sorular['fiz77-2'] = {
  no: 2, kok: 'Para la cadena de transporte de electrones, el rendimiento de ATP y el metabolismo de las grasas:', kagit: 'Paper A · fisiología, capítulo 77', kaynak: '[[K1 s. 376–378]]',
  onermeler: [
    { t: 'El cianuro se une al grupo hemo del complejo III y detiene el flujo de electrones.', d: false, n: 'Falso. El cianuro se une al grupo hemo del complejo IV (citocromo c oxidasa) e impide la unión del O₂. [[K1 s. 376]]' },
    { t: 'En el tejido adiposo pardo el H⁺ regresa a la matriz sin pasar por el complejo V y la energía se convierte en calor en lugar de ATP.', d: true, n: 'Verdadero. Esto se llama desacoplamiento (uncoupling); es una vía importante de producción de calor en el recién nacido. [[K1 s. 377]]' },
    { t: 'Según el cálculo del libro, una molécula de glucosa rinde 36 ATP por metabolismo aerobio.', d: true, n: 'Verdadero. 4 ATP + 10 NADH × 3 + 2 FADH₂ × 1 = 36; en condiciones anaerobias, solo 2 ATP. [[K1 s. 377–378]]' },
    { t: 'Los ácidos grasos de cadena larga cruzan la membrana mitocondrial sin transportador.', d: false, n: 'Falso. Los de cadena corta y media entran directamente; los de cadena larga deben unirse a la carnitina para utilizar su lanzadera. [[K1 s. 378]]' },
    { t: 'En el ayuno prolongado, los eritrocitos pueden utilizar los cuerpos cetónicos como fuente de energía.', d: false, n: 'Falso. El eritrocito no tiene mitocondrias; depende por completo de la glucólisis y no puede utilizar cuerpos cetónicos. [[K1 s. 378]]' },
  ],
};
VERI.sorular['fiz77-3'] = {
  no: 3, kok: 'Para el almacenamiento, las hormonas y la tasa metabólica basal:', kagit: 'Paper A · fisiología, capítulo 77', kaynak: '[[K1 s. 380–383]]',
  onermeler: [
    { t: 'El glucógeno muscular no puede aportar glucosa a la circulación porque no hay glucosa-6-fosfatasa.', d: true, n: 'Verdadero. Esta etapa solo existe en el hígado; el glucógeno muscular (≈ 200 g) se utiliza solo para el metabolismo del propio músculo. [[K1 s. 380–381]]' },
    { t: 'Los nervios simpáticos que llegan a las células β inhiben la secreción de insulina a través de receptores α2.', d: true, n: 'Verdadero. La inervación simpática directa suprime la secreción mediante α2. El libro también indica que la adrenalina circulante la aumenta mediante β2; el efecto neto es sobre todo supresor, por el predominio de α2 (Nota del Atlas). [[K1 s. 382]]' },
    { t: 'El transportador de glucosa GLUT-1 de las células del cerebro depende de la insulina.', d: false, n: 'Falso. El GLUT-1 del cerebro y el GLUT-2 del hígado no dependen de la insulina; el dependiente de la insulina es el GLUT-4 del tejido adiposo, el músculo esquelético y el corazón. [[K1 s. 382]]' },
    { t: 'En el embarazo la tasa metabólica basal aumenta aproximadamente un 20%.', d: true, n: 'Verdadero. Por el metabolismo del feto y la placenta y el crecimiento del útero y las mamas. [[K1 s. 383]]' },
    { t: 'La metformina puede agravar la acidosis láctica al inhibir la gluconeogénesis hepática.', d: true, n: 'Verdadero. El hígado utiliza el lactato como sustrato de la gluconeogénesis; la metformina reduce la captación hepática de lactato. [[K1 s. 375]] [[K1 s. 381]]' },
  ],
};

const D77_NAV = [
  ['d77-genel', 'Respiración celular'], ['d77-glikoliz', 'Glucólisis'], ['d77-laktik', 'Acidosis láctica'],
  ['d77-krebs', 'Ciclo del ácido cítrico'], ['d77-etz', 'Cadena de transporte de electrones'], ['d77-atp', '¿Cuántos ATP rinde una glucosa?'],
  ['d77-yag', 'Metabolismo de las grasas'], ['d77-keton', 'Cuerpos cetónicos'], ['d77-protein', 'Degradación de proteínas'],
  ['d77-depo', 'Almacenamiento'], ['d77-glukoneo', 'Gluconeogénesis'], ['d77-ppp', 'Vía de las pentosas fosfato'],
  ['d77-hormon', 'Insulina y glucagón'], ['d77-dka', 'Cetoacidosis diabética'], ['d77-bmh', 'TMB y MET'],
  ['d77-p1', 'Part I'], ['d77-p2', 'Part II'], ['d77-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/77'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 8 · Capítulo 77', baslik: 'Metabolismo',
  lede: 'Los hidratos de carbono, las grasas y las proteínas confluyen en la misma vía común: acetil-CoA, ciclo del ácido cítrico y cadena de transporte de electrones. Quien conoce estas vías, las reservas y el equilibrio insulina–glucagón que las regula entiende la acidosis láctica, la CAD y la evaluación preoperatoria de los MET. [[K1 s. 373–383]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D77_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d77-genel">
  <h2>Metabolismo y respiración celular</h2>
  <p class="intro">El metabolismo es el conjunto de todas las reacciones bioquímicas de un ser vivo: el <b>anabolismo</b> construye moléculas grandes a partir de otras pequeñas y el <b>catabolismo</b> las degrada y libera energía. [[K1 s. 373]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres nutrientes, una vía común</h3></div>
    <div data-viz="f77_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucosa.</b> En el citoplasma se convierte en piruvato por la glucólisis y en la mitocondria en acetil-CoA; la glucólisis transcurre en condiciones aerobias y anaerobias. Toque otro nutriente. [[K1 s. 373]]</p>
    <p class="viz-foot">Mapa esquemático; de los intermediarios solo se muestran las etapas principales.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>respiración celular</b> es el proceso catabólico en el que los hidratos de carbono, las grasas y las proteínas se convierten en ATP mediante una serie de reacciones redox; el oxidante final es el O₂. Como el O₂ es demasiado reactivo para usarse directamente, los electrones se transfieren mediante portadores intermedios: el <b>NAD⁺</b> (dinucleótido de nicotinamida y adenina) y el <b>FAD</b> (dinucleótido de flavina y adenina). [[K1 s. 373]]</p>
    <p>Tiene cuatro etapas: la <b>glucólisis</b> (glucosa → piruvato), la <b>lipólisis</b> (ácido graso libre → acetil-CoA), la <b>degradación de proteínas</b> (cetoácido por desaminación oxidativa; el grupo amino va al ciclo de la urea) y el <b>ciclo del ácido cítrico</b>, al que llegan todas. La <b>cadena de transporte de electrones</b> de la membrana mitocondrial interna cede al O₂ el NADH, el FADH₂ y el H⁺ del ciclo; con la energía liberada se bombea H⁺ y el gradiente resultante impulsa la síntesis de ATP. [[K1 s. 373]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-glikoliz">
  <h2>Glucólisis</h2>
  <p class="intro">La glucólisis (vía de Embden–Meyerhof) convierte en el citoplasma una glucosa en dos piruvatos y rinde dos ATP y dos NADH netos. [[K1 s. 373]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la glucosa al piruvato: ATP gastado y ganado</h3></div>
    <div data-viz="f77_glikoliz"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Fosforilación.</b> Con el gasto de un ATP, la glucosa se convierte en glucosa-6-fosfato, su forma «activa»: por la glucocinasa en el hígado y por la hexocinasa en los demás tejidos. Pulse el botón Siguiente. [[K1 s. 373]]</p>
    <p class="viz-foot">Vía simplificada; de los siete intermediarios solo se dibujan las etapas principales. Ecuación global: C₆H₁₂O₆ + 2 NAD⁺ + 2 ADP + 2 Pᵢ → 2 piruvato + 2 H⁺ + 2 ATP + 2 H₂O + 2 NADH (el libro escribe el coeficiente del NAD⁺ como 1; lo correcto es 2). [[K1 s. 374]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Fosforilar la glucosa de inmediato mantiene baja la glucosa citoplasmática, con lo que se conserva el gradiente de difusión hacia el interior de la célula. La glucosa-6-fosfato también procede de la degradación del glucógeno por la glucógeno fosforilasa. La molécula de seis carbonos pasa por siete intermediarios y se divide en dos piruvatos de tres carbonos; por el camino se gasta un ATP más y se ganan cuatro. No se consume O₂ ni se produce CO₂. [[K1 s. 373–374]]</p>
    <p>Para que la glucólisis continúe se necesita NAD⁺; a partir de aquí, el proceso difiere según haya o no O₂. En condiciones <b>aerobias</b>, el NADH intercambia sus electrones con NAD⁺ o FAD a través de la membrana mitocondrial, y el piruvato entra en la mitocondria y se incorpora al ciclo. En condiciones <b>anaerobias</b> la cadena no funciona; el piruvato se reduce a lactato por la <b>lactato deshidrogenasa</b> y se regenera NAD⁺. Cuando la PO₂ se normaliza, el lactato se oxida de nuevo a piruvato o viaja por la circulación al hígado, donde vuelve a piruvato o, por gluconeogénesis, a glucosa: el <b>ciclo de Cori</b>. La levadura, que no tiene hígado, regenera el NAD⁺ por fermentación, convirtiendo el lactato en etanol. [[K1 s. 374]]</p>
    <p>El intermediario <b>1,3-bisfosfoglicerato</b> se isomeriza a <b>2,3-DPG</b>, que se une con fuerza a la desoxihemoglobina. Cuando baja la PO₂, la fosfofructocinasa, sensible al O₂, acelera la glucólisis; el aumento de 2,3-DPG facilita que la Hb libere O₂ (capítulo 8). [[K1 s. 375]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-laktik">
  <h2>Importancia clínica: acidosis láctica</h2>
  <p class="intro">La acidosis láctica suele deberse a una disminución del aporte de O₂, regional o general, pero esa no es su única causa. [[K1 s. 375]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Dónde se acumula el lactato? Producción y aclaramiento</h3></div>
    <div data-viz="f77_laktik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> El hígado capta el lactato formado en los tejidos y lo utiliza en la gluconeogénesis: la producción y el aclaramiento están equilibrados. Seleccione una causa. [[K1 s. 375]]</p>
    <p class="viz-foot">Los anchos de los flujos son cualitativos; el libro no da valores de lactato.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Disminución del aporte de O₂:</b> isquemia de las extremidades o mesentérica, parada cardiaca, shock grave (séptico, cardiogénico, etc.). <b>Disminución del aclaramiento de lactato:</b> disfunción hepática o renal; la biguanida <b>metformina</b> reduce la gluconeogénesis hepática, disminuye la captación hepática de lactato y agrava la acidosis. <b>Hipoxia citotóxica:</b> venenos como el cianuro detienen la cadena; la célula no puede usar el O₂ y depende de la glucólisis para obtener ATP. [[K1 s. 375]]</p>
    <p>El tratamiento consiste en establecer el diagnóstico y corregir la causa: cirugía o soporte de órganos (O₂, líquidos, inotrópicos, hemofiltración, etc.). Solo raramente se administra bicarbonato sódico, si hay deterioro cardiovascular por la acidosis profunda o hiperpotasemia grave concomitante. [[K1 s. 375]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-krebs">
  <h2>Ciclo del ácido cítrico</h2>
  <p class="intro">El ciclo del ácido cítrico (de Krebs, de los ácidos tricarboxílicos) quema el grupo acetilo hasta CO₂ en la matriz mitocondrial y transfiere la energía al NADH y al FADH₂. [[K1 s. 375]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dé una vuelta al ciclo: siga el número de carbonos</h3></div>
    <div data-viz="f77_krebs"></div>
    <p class="viz-cap" aria-live="polite"><b>Entrada.</b> El piruvato (3C) pasa a acetil-CoA (2C) con CoA-SH y NAD⁺; se liberan un CO₂ y un NADH. Pulse el botón Siguiente. [[K1 s. 375–376]]</p>
    <p class="viz-foot">Ciclo esquemático: se nombran ocho intermediarios. Los productos de la reacción de entrada no se incluyen en el contador del ciclo; en pantallas anchas y estrechas se usa un anillo rectangular.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El principal combustible del ciclo es el <b>acetil-CoA</b>: un grupo acetilo de dos carbonos unido al portador coenzima A, derivado de una vitamina B. El acetil-CoA procede del piruvato o de la β-oxidación de los ácidos grasos; otras sustancias, como los cetoácidos de la desaminación de aminoácidos, entran en el ciclo por otros puntos. [[K1 s. 375]]</p>
    <p>El acetil-CoA (2C) se une al oxalacetato (4C) y forma citrato (6C); el citrato es el inicio del ciclo y por convención se dibuja en la posición de las 12. El citrato pasa por un intermediario a α-cetoglutarato (5C), que se descarboxila con CoA a succinil-CoA (4C); en cada paso se liberan un NADH y un CO₂. Desde el succinil-CoA hasta el oxalacetato el número de carbonos se mantiene en 4 y no se libera CO₂; este tramo rinde un ATP, un NADH y un FADH₂. [[K1 s. 375]]</p>
    <p>Total por cada grupo acetilo: acetil-CoA + 3 NAD⁺ + FAD + ADP + Pᵢ + 2 H₂O → CoA-SH + 3 NADH + FADH₂ + 3 H⁺ + ATP + 2 CO₂. El ciclo no consume O₂, pero como la cadena que regenera el NAD⁺ y el FAD depende del O₂, se detiene con una <b>PO₂ mitocondrial &lt; 0,4 kPa</b>. [[K1 s. 375]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-etz">
  <h2>Cadena de transporte de electrones y fosforilación oxidativa</h2>
  <p class="intro">La cadena está formada por cinco complejos proteicos en la cara interna de la membrana mitocondrial interna: transfieren los electrones del NADH y del FADH₂ al O₂, con esa energía bombean H⁺ y con el H⁺ que regresa sintetizan ATP. [[K1 s. 376]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Flujo de electrones, gradiente de H⁺, ATP sintasa</h3></div>
    <div data-viz="f77_etz"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal (acoplada).</b> El NADH cede sus electrones al complejo I y el FADH₂ al complejo II; la coenzima Q los lleva al III y el citocromo c al IV; el IV cede los electrones al O₂ y forma agua. El H⁺ bombeado regresa por el complejo V y produce ATP. Cambie el estado. [[K1 s. 376–377]]</p>
    <p class="viz-foot">Corte esquemático de membrana: las dos filas son la misma membrana interna, con la matriz en medio y el espacio intermembrana por fuera; el número de H⁺ bombeados es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>coenzima Q</b> (ubiquinona) transporta los electrones de los complejos I y II al III, y el <b>citocromo c</b> del III al IV. El <b>complejo IV</b> (citocromo c oxidasa) cede los electrones al O₂ y forma agua; el <b>cianuro</b> se une a su grupo hemo e impide la unión del O₂. La energía liberada en la transferencia de electrones bombea H⁺ desde la matriz al espacio intermembrana y crea un gradiente electroquímico. [[K1 s. 376]]</p>
    <p>La etapa final es la síntesis de ATP: el <b>complejo V</b> (ATP sintasa) es un canal de la membrana interna; el H⁺ regresa por él a la matriz y se forma ATP. Esto se llama <b>fosforilación oxidativa</b> y normalmente está <b>acoplada</b>. En el tejido adiposo pardo se abren canales que devuelven el H⁺ sin pasar por el complejo V: el <b>desacoplamiento</b> (uncoupling); la energía se convierte en calor en lugar de ATP, una vía importante de termogénesis en el recién nacido. En la cadena, un NADH rinde 3 ATP y un FADH₂ rinde 1 ATP. [[K1 s. 376–377]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-atp">
  <h2>¿Cuántos ATP rinde una glucosa?</h2>
  <p class="intro">El metabolismo anaerobio rinde 2 ATP por glucosa y el aerobio 36 ATP. [[K1 s. 377–378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Balance de ATP: sume etapa por etapa</h3></div>
    <div data-viz="f77_atp"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucólisis.</b> Una glucosa rinde 2 ATP, 2 piruvatos y 2 NADH. Sin O₂ el balance termina aquí: los 2 NADH no se pueden utilizar y el rendimiento es de 2 ATP. Pulse el botón Siguiente. [[K1 s. 377]]</p>
    <p class="viz-foot">Coeficientes de conversión del libro: NADH = 3 ATP, FADH₂ = 1 ATP [[K1 s. 377–378]]. En la enseñanza clásica el FADH₂ cuenta como 2 ATP; con las relaciones P/O medidas (NADH ≈ 2,5, FADH₂ ≈ 1,5) el rendimiento real es de ≈ 30–32 ATP.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cuando cada piruvato pasa a acetil-CoA rinde un NADH, y en el ciclo cada acetil-CoA rinde 3 NADH, 1 FADH₂ y 1 ATP. El total es de 4 ATP, 10 NADH y 2 FADH₂; en la cadena se añaden 10 × 3 + 2 × 1 = 32 ATP y el resultado es de 36 ATP. [[K1 s. 377–378]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-yag">
  <h2>Metabolismo de las grasas: lipólisis y β-oxidación</h2>
  <p class="intro">La grasa rinde más del doble de ATP que la misma masa de hidratos de carbono o de proteínas; en la mitocondria, los ácidos grasos se dividen por β-oxidación en fragmentos de acetil-CoA de dos carbonos. [[K1 s. 378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del triglicérido al acetil-CoA</h3></div>
    <div data-viz="f77_yag"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Lipólisis.</b> En el tejido adiposo, las lipasas separan el triglicérido en tres ácidos grasos libres y glicerol; los ácidos grasos circulan unidos a la albúmina y el glicerol va al hígado. Pulse el botón Siguiente. [[K1 s. 378–379]]</p>
    <p class="viz-foot">Esquemático; en el ejemplo de 12 carbonos el número de portadores se ha corregido según la nota inferior. El transporte con albúmina corresponde a los ácidos grasos; para el glicerol no se usa la flecha de albúmina del libro. ≈ 100 ATP es un cálculo clásico aproximado y no se combina con los coeficientes 3/1 de la figura anterior.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los ácidos grasos se almacenan como <b>triglicérido</b>, tres ácidos grasos esterificados con glicerol. El glicerol vuelve a glucosa en el hígado por gluconeogénesis, y las células usan la glucosa circulante para obtener ATP. Los ácidos grasos de cadena corta y media entran directamente en la mitocondria; los de cadena larga se activan antes con coenzima A (acil-CoA graso) y después cruzan la membrana interna mediante la <b>lanzadera de carnitina</b>; la carnitina regresa. En la matriz, cada vuelta de β-oxidación separa un fragmento de dos carbonos como acetil-CoA, que entra en el ciclo. [[K1 s. 378–379]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> La figura del libro indica 7 NADH y 7 FADH₂ para un ácido graso de 12 carbonos; cinco vueltas de β-oxidación rinden 6 acetil-CoA, 5 NADH y 5 FADH₂. El resultado de ≈ 100 ATP sigue siendo aproximadamente correcto con los coeficientes clásicos (≈ 95).</div>
</section>

<section class="wrap blk ders-sec" id="d77-keton">
  <h2>Importancia clínica: cuerpos cetónicos y combustible de los tejidos</h2>
  <p class="intro">Cuando disminuyen los hidratos de carbono (ayuno) o no pueden entrar en la célula (CAD), la principal fuente de energía pasa a ser la grasa; del acetil-CoA que se acumula en la mitocondria se forman cuerpos cetónicos. [[K1 s. 378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué combustible quema cada tejido?</h3></div>
    <div data-viz="f77_yakit"></div>
    <p class="viz-cap" aria-live="polite"><b>Posprandial.</b> El cerebro usa solo glucosa, el corazón sobre todo ácidos grasos y el eritrocito solo glucosa (glucólisis); los cuerpos cetónicos son prácticamente inexistentes. Cambie el estado. [[K1 s. 378]]</p>
    <p class="viz-foot">Las proporciones son cualitativas; la única cifra del libro es que, en el ayuno prolongado, hasta el 70% de las necesidades energéticas del cerebro se cubre con cuerpos cetónicos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cuando sube el acetil-CoA, dos moléculas se condensan espontáneamente y forman los cuerpos cetónicos: <b>acetona, ácido acetoacético y ácido β-hidroxibutírico</b>. En el ayuno es normal y en la cetoacidosis diabética es patológico. Según el libro, el hígado reconvierte los cuerpos cetónicos en acetil-CoA y los incorpora al ciclo; el corazón utiliza cetonas además de ácidos grasos durante el ayuno; el cerebro normalmente no usa ácidos grasos y en el ayuno se adapta a las cetonas. El eritrocito, que carece de mitocondrias, depende de la glucólisis y no puede usar cetonas. [[K1 s. 378]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El hígado produce cuerpos cetónicos, pero no puede utilizarlos: carece de la enzima que reactiva el acetoacetato (succinil-CoA:3-cetoácido-CoA transferasa). Los principales tejidos que queman cetonas son el cerebro, el corazón, el músculo esquelético y el riñón.</div>
</section>

<section class="wrap blk ders-sec" id="d77-protein">
  <h2>Degradación de proteínas</h2>
  <p class="intro">La proteína es el material estructural del cuerpo; solo se usa para obtener energía cuando sobran aminoácidos o en el ayuno, y es ineficiente: para obtener la energía de 1 g de hidratos de carbono se necesitan 1,75 g de proteína. [[K1 s. 378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dos maneras de retirar el grupo amino</h3></div>
    <div data-viz="f77_protein"></div>
    <p class="viz-cap" aria-live="polite"><b>Desaminación oxidativa.</b> En el hígado, las desaminasas separan el grupo amino: se liberan un cetoácido y amoníaco (NH₃). Cambie la vía. [[K1 s. 378]]</p>
    <p class="viz-foot">Esquemático; el esqueleto del aminoácido se muestra como un solo bloque.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La proteína se degrada primero a aminoácidos; un aminoácido solo es útil cuando se le retira el grupo amino. El cetoácido de la <b>desaminación oxidativa</b> entra en el ciclo: se usa para energía, gluconeogénesis o síntesis de otro aminoácido o de un ácido graso. El NH₃, tóxico, se convierte en urea, no tóxica, en el <b>ciclo de la urea (de la ornitina)</b>; se consumen 3 ATP por cada molécula de urea. El glutamato, en cambio, también se desamina en el riñón y su NH₃ se elimina de inmediato por la orina: sin gastar energía en el ciclo de la urea. [[K1 s. 378]]</p>
    <p>En la <b>transaminación</b>, las aminotransferasas transfieren el grupo amino a un cetoácido o a otro aminoácido y forman un aminoácido nuevo. Los nueve <b>aminoácidos esenciales</b> no pueden formarse así y deben proceder de la dieta: fenilalanina, valina, treonina, triptófano, isoleucina, metionina, leucina, lisina e histidina. [[K1 s. 378]] [[K1 s. 380]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-depo">
  <h2>¿Cómo se almacenan los hidratos de carbono, las grasas y las proteínas?</h2>
  <p class="intro">El ser humano come de forma intermitente, pero debe producir ATP de forma continua; por eso los nutrientes se almacenan y se liberan poco a poco. [[K1 s. 380]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Glucogénesis y glucogenólisis: hígado y músculo</h3></div>
    <div data-viz="f77_depo"></div>
    <p class="viz-cap" aria-live="polite"><b>Posprandial (insulina).</b> Glucosa → glucosa-6-fosfato → glucosa-1-fosfato (fosfoglucomutasa) → glucógeno (glucógeno sintasa); la insulina aumenta la actividad de esta enzima. Cambie el estado. [[K1 s. 380–381]]</p>
    <p class="viz-foot">Esquemático; las cantidades almacenadas son los valores redondeados del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>glucógeno</b> es un polímero de glucosa parecido al almidón de las plantas. El hígado contiene ≈ 100 g, que se liberan a la circulación como glucosa y mantienen la glucosa plasmática solo ≈ 24 h; después predomina la gluconeogénesis. El músculo contiene ≈ 200 g, pero no se pueden liberar a la circulación y solo se usan dentro del propio músculo. Cuando baja la glucosa, la glucógeno fosforilasa degrada el glucógeno (<b>glucogenólisis</b>); la estimulan el glucagón y la adrenalina, y en el músculo esquelético la hormona del crecimiento. La glucosa-6-fosfato resultante va a la glucólisis o a la vía de las pentosas fosfato; como la glucosa-6-fosfatasa solo existe en el hígado, la conversión a glucosa sanguínea solo se produce allí. [[K1 s. 380–381]]</p>
    <p>El <b>triglicérido</b> es la principal reserva de energía del cuerpo y está sobre todo en los adipocitos. Los enterocitos empaquetan el triglicérido de la dieta en <b>quilomicrones</b>; estos entregan a los tejidos triglicérido exógeno y el exceso va al tejido adiposo (capítulo 64). El hígado también fabrica triglicéridos (<b>lipogénesis</b>): tras una comida la insulina está alta y, cuando se llenan las reservas de glucógeno, el exceso de hidratos de carbono y aminoácidos se convierte en ácidos grasos y glicerol, que se esterifican y se liberan a la circulación como <b>VLDL</b>; las VLDL distribuyen a los tejidos triglicérido endógeno. La <b>proteína</b> es estructural, pero el músculo es una reserva de aminoácidos que puede degradarse en el ayuno. [[K1 s. 380]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-glukoneo">
  <h2>Gluconeogénesis</h2>
  <p class="intro">La gluconeogénesis es la vía anabólica que, gastando energía, construye glucosa a partir de precursores que no son hidratos de carbono; junto con la glucogenólisis evita que la glucosa plasmática baje demasiado. [[K1 s. 380]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Por dónde entra cada precursor?</h3></div>
    <div data-viz="f77_glukoneo"></div>
    <p class="viz-cap" aria-live="polite"><b>Lactato.</b> El lactato procedente del músculo y del eritrocito vuelve en el hígado a piruvato, de ahí a oxalacetato y a glucosa: ciclo de Cori. Toque otro precursor. [[K1 s. 374]] [[K1 s. 380]]</p>
    <p class="viz-foot">Esquemático; la vía no se dibuja como la inversa de la glucólisis, sino como una vía distinta que parte del oxalacetato.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Se produce sobre todo en el hígado y una parte menor en el riñón. Puede parecer extraño que el hígado gaste energía para fabricar glucosa que quemarán otros tejidos; pero el cerebro depende en gran parte de la glucosa y el eritrocito por completo. Los sustratos son el lactato, el piruvato, el glicerol, los aminoácidos y todos los intermediarios del ciclo. La vía no es la inversa de la glucólisis, sino una vía distinta; parte del <b>oxalacetato</b> de cuatro carbonos. El <b>glucagón</b>, que se libera cuando baja la glucosa, dirige la vía; la <b>metformina</b> actúa inhibiendo la gluconeogénesis. [[K1 s. 380–381]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-ppp">
  <h2>Vía de las pentosas fosfato</h2>
  <p class="intro">La vía de las pentosas fosfato (cortocircuito (shunt) de las hexosas monofosfato) es una vía anabólica de los hidratos de carbono con dos funciones: produce pentosas para los ácidos nucleicos y NADPH para las reacciones de reducción intracelulares. [[K1 s. 381]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La puerta de la G6PD: del NADPH al Fe²⁺</h3></div>
    <div data-viz="f77_ppp"></div>
    <p class="viz-cap" aria-live="polite"><b>G6PD normal.</b> Cuando sube el NADP⁺, la G6PD se activa y la glucosa-6-fosfato entra en la vía; el NADPH reduce el glutatión y el glutatión mantiene la Hb en estado Fe²⁺. Cambie el estado. [[K1 s. 381]]</p>
    <p class="viz-foot">Esquemático; la única cifra del libro es que ≈ 60% del NADPH que necesita la célula procede de esta vía.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La vía comienza con la glucosa-6-fosfato, la forma activa de la glucosa. La enzima del primer paso, la <b>glucosa-6-fosfato deshidrogenasa (G6PD)</b>, determina si la molécula va a la glucólisis o a esta vía; cuanto más sube el NADP⁺, más activa es. La vía aporta ≈ 60% del NADPH de la célula; el NADPH reduce el <b>glutatión</b>, un antioxidante que previene el daño de las especies reactivas del oxígeno (capítulo 24). En el <b>déficit de G6PD</b> la vía no puede utilizarse, se pierde el poder reductor y aparece predisposición a la formación de metHb (Fe³⁺) (capítulo 8). [[K1 s. 381]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-hormon">
  <h2>Insulina y glucagón</h2>
  <p class="intro">En reposo, la glucosa plasmática se mantiene estrictamente en el intervalo de 3,5–5,5 mmol/L: la insulina la baja y el glucagón la sube. [[K1 s. 381]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Las dos hormonas según la glucemia y sus dianas</h3></div>
    <div data-viz="f77_hormon"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucosa 4,5 mmol/L.</b> Dentro del rango normal las dos hormonas están en equilibrio. Cambie la glucosa con el control deslizante. [[K1 s. 381]]</p>
    <p class="viz-foot">Esquemático; las barras de hormonas son cualitativas y no representan una ecuación de secreción ni un modelo absoluto de todo o nada. El libro solo da el rango de 3,5–5,5 mmol/L.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>insulina</b> es la principal hormona anabólica del cuerpo; es un péptido que se sintetiza en las células β de los islotes de Langerhans del páncreas. Su precursor, la <b>proinsulina</b>, consta de las cadenas A y B, unidas por dos puentes disulfuro, y del péptido C; las endopeptidasas separan el péptido C y se forma la insulina, que se almacena en las mismas vesículas que el péptido C libre. El principal estímulo de la exocitosis es el aumento de la glucosa plasmática. La secreción es <b>bifásica</b>: primero se vacían las vesículas con insulina ya formada y la insulina plasmática sube con rapidez; cuando se agotan, las células β secretan la insulina a medida que la sintetizan. Los nervios simpáticos inhiben directamente la secreción mediante α2; el libro indica que la adrenalina liberada por la médula suprarrenal la aumenta mediante β2 y que esto es importante en el ejercicio (el músculo capta la glucosa mediante GLUT-4, dependiente de insulina). Nota del Atlas: el efecto β2 existe, pero el efecto neto de la adrenalina circulante es sobre todo supresor, por el predominio de α2; en el ejercicio la insulina plasmática disminuye. [[K1 s. 381–382]]</p>
    <p>Los tres efectos principales de la insulina son: la <b>captación de glucosa</b> (GLUT-4: tejido adiposo, músculo esquelético, corazón; el GLUT-1 del cerebro y el GLUT-2 del hígado no dependen de la insulina); el <b>almacenamiento</b> (glucogénesis hepática, síntesis de ácidos grasos en el hígado, esterificación en el tejido adiposo); y la <b>supresión de la producción endógena de glucosa</b> (lipólisis, glucogenólisis, gluconeogénesis). La insulina también aumenta la captación de aminoácidos (síntesis de proteínas) y de K⁺. El efecto sobre el K⁺ es un mecanismo de regulación anticipatoria frente a la hiperpotasemia posprandial: el aumento de la glucosa anuncia la ingesta y la llegada de K⁺; en la hiperpotasemia, la infusión de insulina y dextrosa se basa en esto. [[K1 s. 382]]</p>
    <p>El <b>glucagón</b> es el péptido de las células α. Según el libro, las células α no tienen un sensor de glucosa; su secreción la estimulan la actividad autonómica, que aumenta con la hipoglucemia, y la adrenalina circulante; la inhiben la insulina, la somatostatina y los niveles altos de ácidos grasos libres y de cetonas. El glucagón aumenta la gluconeogénesis y la glucogenólisis y suprime la glucólisis en el hígado (los intermediarios se dejan para la gluconeogénesis). Es especialmente importante en el ayuno, porque el cerebro depende mucho de la glucosa (capítulo 78). [[K1 s. 382–383]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-dka">
  <h2>Importancia clínica: cetoacidosis diabética</h2>
  <p class="intro">En la diabetes de tipo 1, la destrucción autoinmune de las células β produce un déficit absoluto de insulina; si la insulina administrada no es suficiente (enfermedad aguda, mal cumplimiento del tratamiento) se desarrolla CAD. [[K1 s. 382]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del déficit de insulina a la respiración de Kussmaul</h3></div>
    <div data-viz="f77_dka"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Insulina insuficiente.</b> Disminuye la captación de glucosa por las células y aumentan la glucogenólisis y la gluconeogénesis hepáticas: sube la glucosa plasmática. Pulse el botón Siguiente. [[K1 s. 382]]</p>
    <p class="viz-foot">Cadena esquemática; el libro no da cifras para la CAD. La pérdida de K⁺ y el nivel plasmático de K⁺ no son lo mismo; en la figura la hipopotasemia se muestra como posible consecuencia.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La insulina baja activa la lipólisis y la β-oxidación; en el hígado sube el acetil-CoA y se forman cuerpos cetónicos. La hiperglucemia provoca, por <b>diuresis osmótica</b>, hipovolemia marcada y pérdida renal de electrolitos; puede aparecer una <b>hipopotasemia</b> especialmente intensa. Las cetonas producen acidemia; los cuerpos carotídeos estimulan el centro respiratorio y el VT aumenta: <b>respiración de Kussmaul</b>. En la hipovolemia grave el ácido láctico agrava la acidosis. Paradoja: con la glucosa plasmática alta, la mayoría de las células carecen de suficiente glucosa porque el GLUT-4 no funciona. [[K1 s. 382]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-bmh">
  <h2>Tasa metabólica basal y equivalente metabólico</h2>
  <p class="intro">La tasa metabólica basal (TMB) es la energía gastada por unidad de tiempo en reposo mental y físico, en un entorno confortable y 12 h después de comer; se corrige según la edad y la superficie corporal. [[K1 s. 383]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Factores que modifican la TMB y escalera de MET</h3></div>
    <div data-viz="f77_bmh"></div>
    <p class="viz-cap" aria-live="polite"><b>TMB del adulto.</b> ≈ 200 kJ m⁻² h⁻¹ (40 kcal m⁻² h⁻¹). Seleccione un factor o pase a la escalera de MET. [[K1 s. 383]]</p>
    <p class="viz-foot">Esquemático; solo se escriben las magnitudes que da el libro (embarazo 20%, recién nacido ≈ 2 veces, edad 2% por década). Los valores de 200 kJ y 40 kcal del libro no son equivalentes exactos entre sí.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>La aumentan:</b> el ejercicio; las catecolaminas elevadas, incluido el estrés; el hipertiroidismo (las hormonas tiroideas son el principal regulador de la tasa basal); el embarazo (≈ 20%, por el metabolismo del feto y la placenta y el crecimiento del útero y las mamas) y la lactancia (producción de leche; se recomienda la lactancia para favorecer la pérdida de peso tras el parto); la temperatura ambiente alta o baja y la fiebre; la comida (durante 6 h tras una comida abundante, sobre todo por la desaminación oxidativa de los aminoácidos en el hígado); la infancia (crecimiento y termorregulación; en el recién nacido ≈ 2 veces la del adulto, capítulo 84). <b>La reducen:</b> el hipotiroidismo; el ayuno (para conservar las reservas de grasa y proteínas); la edad (≈ 2% por década). Antes se creía que era menor en la mujer; al tener en cuenta la masa magra no hay diferencia por sexo. [[K1 s. 383]]</p>
    <p>El <b>MET</b> expresa el coste energético de una actividad como múltiplos de la TMB: 1 MET es estar despierto en reposo y tras más de 12 h de ayuno; 3 MET, caminar a paso moderado en llano; 4 MET, subir dos tramos de escaleras sin parar; 8 MET, correr suavemente; 10 MET, ejercicio intenso. En la evaluación preoperatoria, una capacidad funcional inferior a 4 MET significa mala reserva fisiológica y mayor riesgo de eventos cardiacos perioperatorios (capítulo 43). [[K1 s. 383]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: el lugar, las enzimas y el rendimiento de la glucólisis, la distinción entre aerobio y anaerobio y el destino del lactato, el 2,3-DPG, las causas de la acidosis láctica, el número de carbonos del ciclo y el umbral de 0,4 kPa, los complejos y el cianuro, el desacoplamiento, 36 y 2 ATP, la lanzadera de carnitina, los cuerpos cetónicos y el eritrocito, la degradación de proteínas y los aminoácidos esenciales, las reservas de glucógeno, la gluconeogénesis y la metformina, la G6PD, la secreción de insulina y los tipos de GLUT, el glucagón, la CAD, los factores de la TMB y el umbral de 4 MET. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz77-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz77-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz77-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d77-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo se obtiene ATP a partir de una molécula de glucosa? ¿Por qué sube el lactato en un paciente en shock séptico y qué otras causas producen acidosis láctica?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Respiración celular: degradación de los nutrientes a ATP mediante reacciones redox; oxidante final, el O₂; portadores intermedios, NAD⁺ y FAD. [[K1 s. 373]]</li>
    <li><b>Glucólisis.</b> Citoplasma; glucocinasa/hexocinasa; se gastan 2 ATP y se ganan 4: neto 2 ATP, 2 NADH, 2 piruvatos; no consume O₂. [[K1 s. 373–374]]</li>
    <li><b>Vía aerobia.</b> Piruvato → acetil-CoA (NADH, CO₂); en el ciclo, cada acetil-CoA da 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂; se detiene con una PO₂ &lt; 0,4 kPa. [[K1 s. 375]]</li>
    <li><b>Cadena.</b> I, II → Q → III → citocromo c → IV → O₂; gradiente de H⁺ y complejo V; NADH 3 ATP, FADH₂ 1 ATP; total 36 ATP. [[K1 s. 376–378]]</li>
    <li><b>Vía anaerobia.</b> Para regenerar NAD⁺, piruvato → lactato por la LDH; rendimiento 2 ATP; el lactato vuelve en el hígado a piruvato o a glucosa (Cori). [[K1 s. 374]] [[K1 s. 377]]</li>
    <li><b>Acidosis láctica.</b> Disminución del aporte de O₂ (shock, isquemia, parada); disminución del aclaramiento (hígado, riñón, metformina); hipoxia citotóxica (cianuro, complejo IV). [[K1 s. 375–376]]</li>
    <li><b>Tratamiento.</b> La causa: control del foco, O₂, líquidos, inotrópicos, hemofiltración; bicarbonato solo si hay deterioro cardiovascular por acidosis profunda o hiperpotasemia grave. [[K1 s. 375]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. A la izquierda, la caja del citoplasma: glucosa → G6P → 2 piruvatos (−2 / +4 ATP, 2 NADH), con una rama hacia abajo LDH → lactato. A la derecha, la mitocondria: acetil-CoA, el ciclo que empieza con el citrato en la posición de las 12 (6C → 5C → 4C, dos CO₂) y, debajo, en la membrana interna, los complejos I–V, las flechas de H⁺ y la ATP sintasa. En el margen, la cuenta: 4 ATP + 10 × 3 + 2 × 1 = 36. [[K1 s. 374–377]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿De dónde viene el 2,3-DPG? ¿Por qué el cianuro eleva el lactato? ¿Qué es el desacoplamiento y por qué es importante en el recién nacido? ¿Por qué el eritrocito no puede usar cetonas? ¿Por qué el glucógeno muscular no contribuye a la glucosa sanguínea? ¿Cómo disminuye la insulina el K⁺? ¿Por qué hay hipopotasemia y respiración de Kussmaul en la CAD? ¿Qué factores modifican la TMB y por qué son importantes 4 MET? [[K1 s. 375–383]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Las cuatro etapas del catabolismo (glucólisis, lipólisis, degradación de proteínas, ciclo del ácido cítrico) confluyen en la cadena de transporte de electrones; el O₂ es el aceptor final de electrones. [[K1 s. 373]]</li>
    <li>La glucólisis transcurre en el citoplasma sin O₂; el NAD⁺ se regenera en condiciones aerobias por intercambio con la mitocondria y en condiciones anaerobias por la formación de lactato. [[K1 s. 373–374]]</li>
    <li>Los tres mecanismos de la acidosis láctica: disminución del aporte de O₂, disminución del aclaramiento (hígado, riñón, metformina) e hipoxia citotóxica (cianuro). [[K1 s. 375]]</li>
    <li>El ciclo libera dos CO₂ con 6C → 5C → 4C, rinde por acetilo 3 NADH, 1 FADH₂ y 1 ATP, y se detiene con una PO₂ &lt; 0,4 kPa. [[K1 s. 375]]</li>
    <li>El cianuro bloquea el complejo IV; en la grasa parda el desacoplamiento produce calor; el rendimiento aerobio es de 36 ATP y el anaerobio de 2. [[K1 s. 376–378]]</li>
    <li>El ácido graso de cadena larga entra por la lanzadera de carnitina; al acumularse acetil-CoA se forman cuerpos cetónicos; en el ayuno prolongado el cerebro obtiene hasta el 70% de su energía de las cetonas y el eritrocito usa solo glucosa. [[K1 s. 378]]</li>
    <li>Glucógeno hepático ≈ 100 g (≈ 24 h), muscular ≈ 200 g (no se libera a la circulación); la gluconeogénesis parte del oxalacetato, la activa el glucagón y la suprime la metformina; el déficit de G6PD predispone a la metHb. [[K1 s. 380–381]]</li>
    <li>La insulina se secreta en dos fases, activa el GLUT-4 e introduce K⁺ en la célula; su ausencia en la CAD produce hiperglucemia, cetosis, hipopotasemia y respiración de Kussmaul. TMB ≈ 40 kcal m⁻² h⁻¹; por debajo de 4 MET la reserva es mala. [[K1 s. 381–383]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="77"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/76">← Capítulo 76 · Componentes del plasma</a>
    <a href="#/dersler/fizyoloji/78">Siguiente: Capítulo 78 · Ayuno →</a>
  </nav>
</section>`,
};
