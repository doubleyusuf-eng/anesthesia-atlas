/* ---------- Bölüm 5 · Enzimler (K1 s. 18–20) ----------
   Ders metni, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz.
   Kitapta olmayan kısa açıklamalar "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz05-1'] = {
  no: 1, kok: 'Sobre las enzimas:', kagit: 'Paper A · fisiología, capítulo 5', kaynak: '[[K1 s. 18–19]]',
  onermeler: [
    { t: 'Como el catalizador no se consume en la reacción, basta un número relativamente pequeño de moléculas de catalizador.', d: true, n: 'Verdadero. El catalizador sale químicamente inalterado y la misma molécula puede participar en la reacción una y otra vez. [[K1 s. 18]]' },
    { t: 'Las enzimas aceleran la reacción aumentando su energía de activación.', d: false, n: 'Falso. La enzima une los sustratos con la orientación adecuada y reduce la energía de activación; por eso la velocidad de reacción aumenta de forma espectacular. [[K1 s. 18]]' },
    { t: 'El sitio activo puede distinguir entre distintos estereoisómeros de la misma molécula.', d: true, n: 'Verdadero. La compleja estructura tridimensional de la enzima forma un sitio de unión extremadamente específico; esta especificidad permite a la enzima distinguir entre estereoisómeros. [[K1 s. 18]]' },
    { t: 'La enzima que controla el paso limitante de la glucólisis es la hexocinasa.', d: false, n: 'Falso. En la glucólisis, la enzima que controla el paso limitante es la fosfofructocinasa. En el libro, la hexocinasa aparece como ejemplo de enzima con Mg²⁺. [[K1 s. 18–19]]' },
    { t: 'Si la forma tridimensional del sitio activo se altera, por ejemplo por un aumento de la temperatura, la función de la enzima puede deteriorarse y la reacción se enlentece.', d: true, n: 'Verdadero. La forma del sitio activo es crítica; si la temperatura o el pH la modifican, la reacción se enlentece. [[K1 s. 18]]' },
  ],
};
VERI.sorular['fiz05-2'] = {
  no: 2, kok: 'Sobre la anhidrasa carbónica (AC) y los cofactores:', kagit: 'Paper A · fisiología, capítulo 5', kaynak: '[[K1 s. 18–19]]',
  onermeler: [
    { t: 'En el sitio activo de la AC hay un ion de zinc (Zn²⁺).', d: true, n: 'Verdadero. La AC contiene Zn²⁺ en su sitio activo como cofactor inorgánico. [[K1 s. 18–19]]' },
    { t: 'Un residuo de histidina vecino retira un ion H⁺ del agua unida al zinc; queda un OH⁻ muy activo unido al zinc.', d: true, n: 'Verdadero. A continuación, el CO₂, alojado en la cavidad del sitio activo, reacciona rápidamente porque está muy cerca de este OH⁻. [[K1 s. 18]]' },
    { t: 'La AC cataliza únicamente la formación de H₂CO₃ a partir de CO₂ y agua; no cataliza la reacción inversa.', d: false, n: 'Falso. La misma enzima también cataliza la reacción inversa, es decir, la conversión de H₂CO₃ en agua y CO₂. El sentido neto de la reacción obedece al principio de Le Chatelier. [[K1 s. 18]]' },
    { t: 'Un cofactor de naturaleza orgánica se denomina coenzima.', d: true, n: 'Verdadero. Ejemplos: la coenzima A, que transporta el grupo acilo, y el NAD⁺, que acepta el ion hidruro (H⁻). [[K1 s. 19]]' },
    { t: 'Las enzimas del grupo del citocromo P450 contienen cobre como cofactor.', d: false, n: 'Falso. Las enzimas del citocromo P450 contienen hierro (Fe²⁺ en el libro). En la lista del libro, la enzima que contiene cobre (Cu²⁺) es la superóxido dismutasa. [[K1 s. 19]]' },
  ],
};
VERI.sorular['fiz05-3'] = {
  no: 3, kok: 'Sobre las enzimas en anestesia:', kagit: 'Paper A · fisiología, capítulo 5', kaynak: '[[K1 s. 20]]',
  onermeler: [
    { t: 'El atracurio y el cisatracurio se metabolizan principalmente por el citocromo P450.', d: false, n: 'Falso. Ambos se degradan principalmente por eliminación de Hofmann (en el atracurio, la hidrólisis del éster también es una vía importante; Nota del Atlas); están entre las excepciones, citadas en el libro, al sistema P450 que metaboliza la mayoría de los fármacos anestésicos. [[K1 s. 20]]' },
    { t: 'En un paciente con actividad reducida de la pseudocolinesterasa, la parálisis muscular se prolonga tras la succinilcolina.', d: true, n: 'Verdadero. La enzima plasmática pseudocolinesterasa degrada la succinilcolina y el mivacurio. En pacientes sin la enzima o con actividad reducida, la parálisis se prolonga: apnea por succinilcolina. [[K1 s. 20]]' },
    { t: 'La neostigmina inhibe de forma reversible la acetilcolinesterasa.', d: true, n: 'Verdadero. La ACh aumenta en el espacio sináptico y desplaza competitivamente de sus receptores a los relajantes musculares no despolarizantes. [[K1 s. 20]]' },
    { t: 'El esmolol se degrada principalmente por la pseudocolinesterasa plasmática.', d: false, n: 'Falso. El esmolol se degrada con rapidez por las esterasas de los eritrocitos; por eso su efecto desaparece pronto al suspender la perfusión. [[K1 s. 20]]' },
    { t: 'En un paciente que toma un inhibidor de la MAO, los simpaticomiméticos de acción indirecta pueden provocar una crisis hipertensiva potencialmente mortal.', d: true, n: 'Verdadero. Los fármacos de acción indirecta liberan la noradrenalina de la terminación nerviosa; como la inhibición de la MAO aumenta la reserva de noradrenalina, la respuesta es exagerada (Nota del Atlas). Si es necesario, pueden usarse simpaticomiméticos de acción directa a dosis reducidas; estos también se degradan por la COMT. [[K1 s. 20]]' },
  ],
};

{
  const NAV = [['d05-tanim', 'Catalizador'], ['d05-aktif', 'Sitio activo'], ['d05-ca', 'Anhidrasa carbónica'], ['d05-sinif', 'Clases'], ['d05-kofaktor', 'Cofactor y coenzima'], ['d05-klinik', 'Importancia clínica'], ['d05-p1', 'Part I'], ['d05-p2', 'Part II'], ['d05-ozet', 'Resumen']];

  SAYFALAR['dersler/fizyoloji/05'] = {
    grup: 'dersler', eyebrow: 'Fisiología · Parte 1 · Conocimientos básicos · Capítulo 5', baslik: 'Enzimas',
    lede: 'Las enzimas son catalizadores biológicos que aceleran las reacciones metabólicas. Este capítulo trata de cómo funcionan las enzimas, cómo se clasifican y cómo ponen fin al efecto de muchos de los fármacos que usamos en anestesia. [[K1 s. 18–20]]',
    html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d05-tanim">
  <h2>Enzima: catalizador biológico</h2>
  <p class="intro">Las enzimas son catalizadores biológicos que aceleran las reacciones metabólicas: reducen la energía de activación de la reacción y salen inalteradas. [[K1 s. 18]]</p>
  <div class="viz"><div data-viz="f05_enerji"></div></div>
  <div class="blk-body">
    <p>Un <b>catalizador</b> es una sustancia que aumenta la velocidad de una reacción sin cambiar químicamente. Como no se consume, la misma molécula actúa una y otra vez; basta un número relativamente pequeño de moléculas. La enzima une los sustratos con una orientación determinada y los coloca en la posición óptima para reaccionar; la energía de activación disminuye y la velocidad aumenta de forma espectacular. [[K1 s. 18]]</p>
    <p>Las enzimas son proteínas complejas, tridimensionales, con tres propiedades importantes: <b>catálisis</b>, <b>especificidad</b> (sitio activo, más abajo) y <b>regulación</b>. Muchas reacciones de las rutas bioquímicas (p. ej., la glucólisis) son muy lentas sin enzima; por eso la velocidad de la ruta se controla regulando la actividad de las enzimas, sobre todo la que controla el paso limitante. En la glucólisis, esta enzima es la <b>fosfofructocinasa</b>. [[K1 s. 18]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La enzima no modifica la diferencia de energía libre (ΔG) entre el estado inicial y el final y, por tanto, tampoco la posición del equilibrio; solo acorta el tiempo que se tarda en alcanzarlo. Una reacción energéticamente desfavorable solo avanza si se acopla a una reacción favorable, como la hidrólisis de ATP (ligasas, [[K1 s. 19]]).</div>
</section>

<section class="wrap blk ders-sec" id="d05-aktif">
  <h2>Sitio activo: especificidad y forma</h2>
  <p class="intro">La estructura tridimensional de la enzima forma un sitio de unión extremadamente específico para los sustratos, el <b>sitio activo</b>; si la forma de este sitio se altera, la enzima deja de funcionar. [[K1 s. 18]]</p>
  <div class="viz"><div data-viz="f05_aktif"></div></div>
  <p style="margin-top:12px">Esta especificidad permite a la enzima distinguir entre los distintos estereoisómeros de la misma molécula. Si la forma del sitio activo se altera, por ejemplo por un aumento de la temperatura o un cambio del pH, la función de la enzima puede deteriorarse y la reacción se enlentece. [[K1 s. 18]] Como se vio en el capítulo 1, las enzimas trabajan con eficacia en un intervalo estrecho de pH y temperatura; un pH extremo altera la estructura terciaria o cuaternaria de la proteína (desnaturalización). [[K1 s. 2–3]]</p>
</section>

<section class="wrap blk ders-sec" id="d05-ca">
  <h2>Ejemplo: anhidrasa carbónica y catálisis bidireccional</h2>
  <p class="intro">La reacción, muy lenta, en la que el CO₂ y el agua forman ácido carbónico (H₂CO₃) es acelerada de forma notable por la <b>anhidrasa carbónica</b> (AC), que tiene un átomo de zinc en su sitio activo; la misma enzima cataliza también la reacción inversa. [[K1 s. 18]]</p>
  <div class="viz"><div data-viz="f05_ca"></div></div>
  <div class="blk-body">
    <p>Primero el agua se une al zinc; un residuo de histidina vecino arranca un H⁺ del agua y en el zinc queda un OH⁻ muy activo. El CO₂ se aloja en una cavidad del sitio activo que se ajusta exactamente a él y, al quedar junto al OH⁻, reacciona con rapidez. El producto se separa de la enzima; la enzima permanece químicamente inalterada. [[K1 s. 18]]</p>
    <p>La AC acelera también la reacción inversa (H₂CO₃ → H₂O + CO₂). Las bebidas gaseosas pierden gas bastante despacio al abrir el envase, pero muy rápido al contactar con la saliva, que contiene AC; el libro atribuye a esto la sensación de que la bebida «burbujea» en la lengua. [[K1 s. 18]]</p>
    <p>El sentido neto lo determina el <b>principio de Le Chatelier</b>: si en un sistema en equilibrio cambia la concentración o la presión parcial, el equilibrio se desplaza en el sentido que contrarresta ese cambio y se establece un nuevo equilibrio. La enzima determina la rapidez con que se alcanza el equilibrio, pero no el sentido de la reacción. [[K1 s. 18]] Por eso, en la sangre la reacción avanza en sentido directo en los tejidos y en sentido inverso en el pulmón (capítulo 9). [[K1 s. 37–38]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d05-sinif">
  <h2>Clases de enzimas</h2>
  <p class="intro">Las enzimas se dividen en seis clases según el tipo de reacción que catalizan. [[K1 s. 19]]</p>
  <div class="viz"><div data-viz="f05_sinif"></div></div>
  <p style="margin-top:12px">Las <b>oxidorreductasas</b> catalizan reacciones redox. Las <b>transferasas</b> transfieren un grupo funcional de una molécula a otra (p. ej., una cinasa transfiere un grupo fosfato). Las <b>hidrolasas</b> catalizan reacciones de hidrólisis; las <b>liasas</b> rompen enlaces por vías distintas de la hidrólisis y la oxidación. Las <b>isomerasas</b> interconvierten los isómeros de una molécula. Las <b>ligasas</b> unen dos moléculas con un enlace covalente usando la energía de la hidrólisis de ATP. [[K1 s. 19]] En la figura se señalan además reacciones de ejemplo y una séptima clase que no figura en el libro (translocasas, IUBMB 2018).</p>
</section>

<section class="wrap blk ders-sec" id="d05-kofaktor">
  <h2>Cofactor y coenzima</h2>
  <p class="intro">Algunas enzimas están formadas solo por proteína y catalizan la reacción por sí solas; otras necesitan moléculas auxiliares no proteicas, los <b>cofactores</b>. [[K1 s. 19]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cofactor: ion metálico inorgánico o coenzima orgánica</h3></div>
    <div data-viz="f05_kofaktor"></div>
    <p class="viz-cap" aria-live="polite">Toque un cofactor: se ve en qué enzima está y qué función cumple. [[K1 s. 19]]</p>
  </div>
  <p style="margin-top:12px">El cofactor puede ser inorgánico u orgánico; al cofactor orgánico se le llama <b>coenzima</b>. Los cofactores inorgánicos son iones metálicos del sitio activo: Zn²⁺ en la AC, Fe²⁺ en todo el grupo del citocromo P450, Co²⁺ en la vitamina B₁₂, Cu²⁺ en la superóxido dismutasa y Mg²⁺ en la hexocinasa. Ejemplos de coenzimas: la <b>coenzima A</b> (CoA), que muchas enzimas (p. ej., la acetil-CoA carboxilasa) usan para transferir el grupo acilo, y el <b>NAD⁺</b> (dinucleótido de nicotinamida y adenina), que acepta el ion hidruro (H⁻) y actúa, por ejemplo, junto con la alcohol deshidrogenasa. [[K1 s. 19]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas · la lista del libro está simplificada.</b> En reposo, el hierro del grupo hemo del P450 se encuentra en forma de Fe³⁺ y se reduce a Fe²⁺ en el ciclo catalítico; la B₁₂ (cobalamina) no es una enzima, sino un cofactor que contiene cobalto (Co³⁺ en sus formas estables), y el óxido nitroso oxida este cobalto e inactiva la metionina sintasa. La superóxido dismutasa citoplasmática contiene zinc además de cobre, y la forma mitocondrial contiene manganeso; en la hexocinasa, el Mg²⁺ actúa formando un complejo con el ATP (MgATP).</div>
</section>

<section class="wrap blk ders-sec" id="d05-klinik">
  <h2>Importancia clínica: las enzimas y el anestesiólogo</h2>
  <p class="intro">El efecto de muchos de los fármacos que usamos termina por la acción de una enzima. Algunos actúan inhibiendo directamente una enzima, y algunas enfermedades se deben a una actividad enzimática reducida. [[K1 s. 20]]</p>
  <div class="viz"><div data-viz="f05_kolin"></div></div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Enzima</th><th>¿Qué hace?</th><th>Punto clínico</th></tr></thead>
      <tbody>
        <tr><th>Citocromo P450 (superfamilia)</th><td>Metaboliza la mayoría de los fármacos anestésicos.</td><td>Excepciones: atracurio y cisatracurio (principalmente eliminación de Hofmann), catecolaminas, succinilcolina, mivacurio, remifentanilo. [[K1 s. 20]]</td></tr>
        <tr><th>Monoaminooxidasa (MAO, mitocondrial)</th><td>Degrada las catecolaminas (adrenalina, dopamina y noradrenalina), que son monoaminas.</td><td>Los inhibidores de la MAO son antidepresivos: los simpaticomiméticos de acción indirecta pueden provocar una crisis hipertensiva potencialmente mortal. Si es necesario, se administran simpaticomiméticos de acción directa a dosis reducidas; estos también se degradan por la catecol-O-metiltransferasa (COMT). Con fármacos serotoninérgicos como la petidina puede aparecer un síndrome serotoninérgico. [[K1 s. 20]]</td></tr>
        <tr><th>Pseudocolinesterasa (colinesterasa plasmática, butirilcolinesterasa)</th><td>Degrada en el plasma la succinilcolina y el mivacurio.</td><td>En el paciente sin la enzima o con actividad reducida, la parálisis muscular se prolonga tras estos fármacos: «apnea por succinilcolina». [[K1 s. 20]]</td></tr>
        <tr><th>Acetilcolinesterasa (AChE)</th><td>Hidroliza la ACh en el espacio sináptico de la unión neuromuscular y pone fin a la transmisión.</td><td>Su inhibidor reversible, la neostigmina, aumenta la ACh en el espacio; la ACh desplaza competitivamente de sus receptores a los relajantes musculares no despolarizantes. [[K1 s. 20]]</td></tr>
        <tr><th>Esterasas inespecíficas de tejidos y plasma</th><td>Hidrolizan con rapidez el remifentanilo, un opioide de acción ultracorta.</td><td>No se acumula; la semivida sensible al contexto se mantiene en 4 min incluso tras una perfusión prolongada. [[K1 s. 20]]</td></tr>
        <tr><th>Esterasas de los eritrocitos</th><td>Degradan con rapidez el esmolol, antagonista β₁ «cardioselectivo».</td><td>Al suspenderlo, su efecto termina enseguida; en anestesia se usa en las taquiarritmias y para controlar la frecuencia cardiaca y la presión arterial en la cirugía cardiaca. [[K1 s. 20]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas · MAO y serotonina.</b> El libro dice que «los inhibidores de la MAO participan en la degradación de la serotonina»; en realidad, quien degrada la serotonina es la propia MAO, y el inhibidor impide esa degradación. El riesgo de síndrome serotoninérgico procede de esta acumulación de serotonina.</div>
</section>

<section class="wrap blk ders-sec" id="d05-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran en definiciones, clases, ejemplos de cofactores y, sobre todo, emparejamientos clínicos: qué enzima degrada qué fármaco, cuáles son las excepciones del P450, cómo actúa la neostigmina, por qué el esmolol y el remifentanilo son de acción corta. Las preguntas siguientes se han escrito para este atlas; la explicación de cada enunciado remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz05-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz05-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz05-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d05-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es una enzima y cómo acelera una reacción? Explique la importancia de las enzimas con ejemplos de la práctica anestésica.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> La enzima es un catalizador biológico: acelera la reacción, no se altera ni se agota; basta una pequeña cantidad. [[K1 s. 18]]</li>
    <li><b>Tres propiedades.</b> Catálisis; especificidad (sitio activo, distinción de estereoisómeros); regulación (paso limitante; en la glucólisis, la fosfofructocinasa). [[K1 s. 18]]</li>
    <li><b>Explique el mecanismo con un dibujo.</b> Une el sustrato con la orientación adecuada y la energía de activación disminuye. La forma del sitio activo es crítica; si la temperatura y el pH la alteran, la velocidad disminuye. La enzima aumenta la velocidad con que se alcanza el equilibrio; el sentido neto obedece al principio de Le Chatelier. [[K1 s. 18]]</li>
    <li><b>Ejemplo: anhidrasa carbónica.</b> Agua unida al Zn²⁺, histidina que retira el H⁺, OH⁻ activo en el zinc, cavidad para el CO₂; catálisis bidireccional. Sentido directo en los tejidos, inverso en el pulmón. [[K1 s. 18]] [[K1 s. 37–38]]</li>
    <li><b>Clases y cofactores.</b> Oxidorreductasa, transferasa, hidrolasa, liasa, isomerasa, ligasa. Cofactor inorgánico (Zn²⁺, Fe, Co, Cu²⁺, Mg²⁺) y coenzima (CoA, NAD⁺). [[K1 s. 19]]</li>
    <li><b>Termine con la conexión clínica.</b> P450 y sus excepciones; MAO, inhibidores de la MAO y COMT; pseudocolinesterasa y apnea por succinilcolina; AChE y neostigmina; esterasas del remifentanilo y del esmolol. [[K1 s. 20]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En este caso, el dibujo más útil es el perfil de energía: niveles de sustrato y producto, barrera alta sin enzima y baja con enzima, y ΔG sin cambios.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Modifica la enzima la posición del equilibrio? ¿Por qué el efecto de la succinilcolina se prolonga en algunos pacientes? ¿Cómo revierte la neostigmina el bloqueo no despolarizante? ¿Por qué el remifentanilo no se acumula tras una perfusión prolongada? ¿Qué vasopresor elegiría en un paciente que toma un inhibidor de la MAO? Las respuestas están más arriba. [[K1 s. 18–20]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d05-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La enzima es un catalizador biológico: acelera la reacción, sale inalterada y basta una pequeña cantidad. Tres propiedades: catálisis, especificidad, regulación (en la glucólisis, la fosfofructocinasa). [[K1 s. 18]]</li>
    <li>Une el sustrato con la orientación adecuada y reduce la energía de activación. La forma del sitio activo es crítica; la temperatura y el pH pueden alterarla. [[K1 s. 18]]</li>
    <li>Anhidrasa carbónica: Zn²⁺, histidina, OH⁻ activo en el zinc y cavidad para el CO₂. La misma enzima cataliza ambos sentidos; el sentido neto obedece al principio de Le Chatelier y la enzima aumenta la velocidad con que se alcanza el equilibrio. [[K1 s. 18]]</li>
    <li>Las seis clases del libro: oxidorreductasa, transferasa, hidrolasa, liasa, isomerasa, ligasa. [[K1 s. 19]] En la clasificación actual de la IUBMB, la séptima son las translocasas (Nota del Atlas).</li>
    <li>Cofactor: inorgánico (Zn²⁺ AC, Fe P450, Co B₁₂, Cu²⁺ SOD, Mg²⁺ hexocinasa) u orgánico, es decir, coenzima (CoA, NAD⁺). [[K1 s. 19]]</li>
    <li>El P450 degrada la mayoría de los fármacos anestésicos; excepciones: atracurio, cisatracurio, catecolaminas, succinilcolina, mivacurio, remifentanilo. [[K1 s. 20]]</li>
    <li>Inhibidor de la MAO + simpaticomimético de acción indirecta: crisis hipertensiva; con petidina, síndrome serotoninérgico. Déficit de pseudocolinesterasa: apnea por succinilcolina. La neostigmina inhibe la AChE de forma reversible. El remifentanilo (esterasas de tejidos y plasma, semivida sensible al contexto de 4 min) y el esmolol (esterasas de los eritrocitos) son de acción corta. [[K1 s. 20]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="5"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/04">← Capítulo 4 · Membrana celular</a>
    <a href="#/dersler/fizyoloji/06">Siguiente: Capítulo 6 · Vía aérea superior →</a>
  </nav>
</section>`,
  };
}
