VERI.sorular = VERI.sorular || {};
VERI.sorular['far13a-1'] = {
  no: 1, kok: 'Transmisión autonómica y señalización de los receptores', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 206–210]]',
  onermeler: [
    { t: 'Los ganglios parasimpáticos se encuentran en el asta lateral de la médula espinal.', d: false, n: 'Estos ganglios se encuentran cerca del órgano efector o en su interior. [[K3 s. 206]]' },
    { t: 'La fibra simpática posganglionar que llega a la glándula sudorípara libera acetilcolina.', d: true, n: 'En la vía que inerva la glándula sudorípara, el neurotransmisor preganglionar y posganglionar es la acetilcolina. [[K3 s. 208–209]]' },
    { t: 'La adrenalina liberada a la circulación desde la médula suprarrenal actúa como hormona.', d: true, n: 'La fibra preganglionar estimula directamente la célula cromafín y la adrenalina se libera a la sangre. [[K3 s. 208]]' },
    { t: 'La estimulación α₂ activa la adenilato ciclasa.', d: false, n: 'α₂ inhibe la adenilato ciclasa a través de Gi y reduce el AMPc. [[K3 s. 210]]' },
    { t: 'La estimulación D₁ produce vasodilatación en los vasos mesentéricos.', d: true, n: 'La respuesta vascular periférica de D₁ se observa en la circulación renal y mesentérica. [[K3 s. 210]]' }
  ]
};
VERI.sorular['far13a-2'] = {
  no: 2, kok: 'Adrenalina y noradrenalina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 210–212]]',
  onermeler: [
    { t: 'En una infusión de adrenalina a dosis bajas predominan los efectos β.', d: true, n: 'A dosis bajas aumentan el gasto cardíaco y el consumo miocárdico de oxígeno. [[K3 s. 210–211]]' },
    { t: 'La adrenalina se absorbe más rápido por vía subcutánea que por vía intramuscular.', d: false, n: 'La absorción intramuscular es más rápida que la subcutánea. [[K3 s. 211]]' },
    { t: 'La adrenalina reduce la resistencia vascular pulmonar.', d: false, n: 'Mientras los bronquios se dilatan, la resistencia vascular pulmonar aumenta. [[K3 s. 211]]' },
    { t: 'La infusión de noradrenalina puede causar bradicardia refleja.', d: true, n: 'Con la vasoconstricción periférica, las presiones sistólica y diastólica suben y el pulso puede enlentecerse. [[K3 s. 212]]' },
    { t: 'La noradrenalina endógena se inactiva sobre todo por la recaptación 2.', d: false, n: 'El mecanismo principal es el transporte activo a la terminación nerviosa, es decir, la recaptación 1. [[K3 s. 212]]' }
  ]
};
VERI.sorular['far13a-3'] = {
  no: 3, kok: 'Efectos orgánicos y cinética de la dopamina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 213]]',
  onermeler: [
    { t: 'La dopamina atraviesa la barrera hematoencefálica.', d: false, n: 'El precursor que puede atravesar la barrera es la L-dopa. [[K3 s. 213]]' },
    { t: 'La dopamina reduce la respuesta del cuerpo carotídeo a la hipoxemia.', d: true, n: 'Durante la infusión de dopamina disminuye la sensibilidad del cuerpo carotídeo a la baja concentración de oxígeno. [[K3 s. 213]]' },
    { t: 'La dopamina estimula la liberación de noradrenalina endógena.', d: true, n: 'En los efectos circulatorios de la dopamina, este efecto indirecto se suma a la estimulación directa de los receptores. [[K3 s. 213]]' },
    { t: 'La dopamina inhibe la liberación de prolactina de la hipófisis.', d: true, n: 'La disminución de la secreción de prolactina es uno de los efectos centrales de la dopamina. [[K3 s. 213]]' },
    { t: 'La semivida de la dopamina es de unos 3 min.', d: true, n: 'A pesar de una semivida de unos 3 min, el efecto clínico dura 10 min. [[K3 s. 213]]' }
  ]
};

const A13A_NAV = [['otonom','Vías autónomas'],['reseptor','Receptores'],['adrenalin','Adrenalina'],['noradrenalin','Noradrenalina'],['dopamin','Dopamina'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/13a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 13 · Lección 13a',
  baslik: 'Fisiología adrenérgica y catecolaminas naturales',
  lede: 'La noradrenalina liberada por una terminación nerviosa aumenta la frecuencia cardíaca, mientras que durante la infusión sistémica el pulso puede enlentecerse. [[K3 s. 212]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A13A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a13a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a13a-otonom">
<h2>¿Cómo llega el nervio autónomo al órgano efector?</h2>
<p class="intro">La primera fibra de las vías simpática y parasimpática utiliza el mismo transmisor, pero cambian la posición del ganglio y la señal que alcanza el órgano efector. [[K3 s. 206–209]]</p>
<div class="viz"><div class="viz-head"><h3>Elección del transmisor, del ganglio al órgano efector</h3></div><div data-viz="a13a_yollar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 206–209]]</p></div>
<p>El sistema autónomo regula el medio interno de forma involuntaria y se distingue anatómicamente del sistema somático. [[K3 s. 206]] La vía eferente controla los órganos y el músculo liso; la vía aferente transporta la sensibilidad visceral, a veces por nervios somáticos, y puede participar en el arco reflejo. [[K3 s. 206]]</p>
<p>El neocórtex controla el hipotálamo, que actúa como integrador central. [[K3 s. 206]] Las secreciones intestinales se regulan localmente, algunos reflejos se procesan en la médula espinal y las respuestas vitales de los barorreceptores, en el bulbo raquídeo. [[K3 s. 206]]</p>
<div class="cols"><div class="card"><h3>Salida parasimpática</h3><ul>
<li>Los pares craneales III, VII, IX y X llegan a los ojos, las glándulas salivales, el corazón, los bronquios, el tubo digestivo hasta el ángulo esplénico y los uréteres. [[K3 s. 206]]</li>
<li>Las fibras S2–S4 se dirigen al intestino distal, la vejiga y los órganos genitales. [[K3 s. 206]]</li>
<li>En ambas salidas el ganglio está dentro del órgano o cerca de él, y el transmisor posganglionar es la acetilcolina (ACh). [[K3 s. 206]]</li>
<li>Los anticolinérgicos y los anticolinesterásicos modulan este sistema. [[K3 s. 206]]</li></ul></div>
<div class="card"><h3>Salida simpática</h3><ul>
<li>La fibra que sale del asta lateral T1–L2 pasa por la rama primaria anterior y, a través del ramo comunicante blanco, llega a la cadena simpática. [[K3 s. 206]]</li>
<li>La sinapsis puede establecerse en el mismo nivel o en uno vecino, o bien la fibra avanza por el nervio esplácnico y termina en un ganglio prevertebral. [[K3 s. 206]]</li>
<li>La fibra posganglionar amielínica que vuelve de la cadena al nervio espinal vecino atraviesa el ramo comunicante gris y estimula los adrenorreceptores con noradrenalina. [[K3 s. 206–207]]</li></ul></div></div>
<p><b>Abreviaturas del esquema anatómico.</b> GRD: ganglio de la raíz dorsal; RPA: ramas primarias anteriores; RCB y RCG: ramos comunicantes blanco y gris; GPV: ganglio prevertebral; CS: cadena simpática. [[K3 s. 207]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro atribuye la acción de la ACh posganglionar parasimpática a un receptor nicotínico. El receptor del órgano efector es muscarínico; el del ganglio autónomo es nicotínico.</div>
</section>
<section class="wrap blk ders-sec" id="a13a-reseptor">
<h2>Del receptor al segundo mensajero</h2><p class="intro">Los simpaticomiméticos de acción directa se unen al adrenorreceptor o al receptor de dopamina; los de acción indirecta estimulan la liberación de noradrenalina. [[K3 s. 208]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué señal desencadena cada receptor?</h3></div><div data-viz="a13a_sinyal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 210]]</p></div>
<p>En los simpaticomiméticos, una cadena lateral de amina se une al C1 del anillo de benceno. [[K3 s. 208]] La presencia de hidroxilos en C3 y C4 define el catecol (3,4-dihidroxibenceno) y, por tanto, la estructura de catecolamina. [[K3 s. 208]]</p>
<p>El libro clasifica por separado las catecolaminas naturales, los agentes sintéticos y los demás inótropos. [[K3 s. 208]] En el grupo natural, las vías de síntesis de dopamina, noradrenalina y adrenalina están relacionadas. [[K3 s. 208–209]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Receptor</th><th>Localización y respuesta a la estimulación</th></tr></thead><tbody>
<tr><th>α₁</th><td>El músculo liso vascular se contrae. [[K3 s. 210]]</td></tr><tr><th>α₂</th><td>Está ampliamente distribuido en el sistema nervioso, produce sedación y analgesia y atenúa las respuestas simpáticas. [[K3 s. 210]]</td></tr>
<tr><th>β₁</th><td>En el corazón aumentan la fuerza de contracción y la frecuencia. [[K3 s. 210]]</td></tr>
<tr><th>β₂</th><td>Se relaja el músculo liso bronquial, vascular y uterino; el receptor también existe en el corazón. [[K3 s. 210]]</td></tr>
<tr><th>β₃</th><td>Aumenta la lipólisis en el tejido adiposo. [[K3 s. 210]]</td></tr>
<tr><th>D₁</th><td>En el sistema nervioso central regula la actividad extrapiramidal; en la periferia dilata los vasos renales y mesentéricos. [[K3 s. 210]]</td></tr>
<tr><th>D₂</th><td>En el sistema nervioso central inhibe la liberación de hormonas hipofisarias; en la periferia inhibe la liberación ulterior de noradrenalina. [[K3 s. 210]]</td></tr></tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> En la tabla traducida del libro, la agregación plaquetaria aparece en la fila de β₁. El receptor adrenérgico que media la agregación plaquetaria es α₂.</div>
</section>
<section class="wrap blk ders-sec" id="a13a-adrenalin">
<h2>Adrenalina</h2><p class="intro">La dosis determina el efecto circulatorio de la adrenalina: con velocidades de infusión bajas predominan los efectos β y con dosis altas, el efecto α₁. [[K3 s. 210–211]]</p>
<div class="viz"><div class="viz-head"><h3>Respuesta circulatoria al cambiar la dosis</h3></div><div data-viz="a13a_adrenalin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 210–211]]</p></div>
<h3>Preparados de las tres catecolaminas naturales y sus usos</h3>
<div class="tbl-wrap"><table class="tbl a13a-preparat"><thead><tr><th>Fármaco y contenido de la solución transparente</th><th>Uso</th></tr></thead><tbody>
<tr><td><b>Adrenalina</b><br>0,1–1 mg.ml⁻¹. [[K3 s. 208]]</td><td>Bolo en asistolia o anafilaxia; infusión (0,01–0,5 µg.kg⁻¹.min⁻¹) en el paciente crítico con insuficiencia circulatoria. [[K3 s. 208]]</td></tr>
<tr><td><b>Noradrenalina</b><br>0,2–2 mg.ml⁻¹ de bitartrato, equivalente a 0,1–1 mg.ml⁻¹ de base; el conservante es el metabisulfito sódico. [[K3 s. 211]]</td><td>Infusión intravenosa para aumentar la resistencia vascular sistémica (0,05–0,5 µg.kg⁻¹.min⁻¹). [[K3 s. 211]]</td></tr>
<tr><td><b>Dopamina</b><br>5 ml de agua contienen 200 u 800 mg de dopamina y metabisulfito sódico. [[K3 s. 212]]</td><td>Se utiliza para mejorar la hemodinámica y la diuresis. [[K3 s. 212]]</td></tr></tbody></table></div>
<h3>Otras aplicaciones de la adrenalina</h3><ul>
<li>En la obstrucción aguda de la vía aérea superior, la adrenalina nebulizada reduce temporalmente el edema mediante vasoconstricción. [[K3 s. 208]]</li>
<li>El libro describe la solución oftálmica al 1% para el glaucoma de ángulo abierto y un inhalador de dosis medida que libera 280 µg para la anafilaxia por picadura de insecto o por fármacos. [[K3 s. 208]]</li>
<li>Se presenta con anestésicos locales a una concentración de 1 en 80000–200000 y se usa con frecuencia para provocar vasoconstricción antes de la disección. [[K3 s. 208]] [[K3 s. 211]]</li>
<li>El libro limita la dosis a 100 µg en 10 min para prevenir arritmias con halotano y desaconseja la infiltración de zonas con arterias terminales para preservar la perfusión. [[K3 s. 211]]</li>
<li>La extravasación puede causar necrosis tisular. [[K3 s. 211]]</li></ul>
<div class="cols"><div class="card"><h3>Aparato respiratorio, sistema nervioso y riñón</h3><ul>
<li>La broncodilatación es potente, la ventilación minuto aumenta ligeramente y las secreciones pueden volverse espesas y adherentes. [[K3 s. 211]]</li>
<li>La resistencia vascular pulmonar aumenta. [[K3 s. 211]]</li>
<li>Aumentan la concentración alveolar mínima (CAM) y el umbral del dolor periférico. [[K3 s. 211]]</li>
<li>El flujo sanguíneo renal disminuye de forma moderada, y la micción puede dificultarse cuando aumenta el tono del esfínter vesical. [[K3 s. 211]]</li></ul></div>
<div class="card"><h3>Metabolismo y electrolitos</h3><ul>
<li>Se acelera el metabolismo basal, se estimulan la glucogenólisis hepática y muscular, la lipólisis y la gluconeogénesis, y la glucemia aumenta. [[K3 s. 211]]</li>
<li>Al principio, la estimulación β₂ aumenta la secreción de insulina. A menudo, el efecto α posterior inhibe esta secreción y acentúa el aumento de la glucemia. [[K3 s. 211]]</li>
<li>Aumentan el glucagón y el lactato; los ácidos grasos libres liberados por la lipasa incrementan la oxidación hepática y la cetogénesis. [[K3 s. 211]] Estos efectos limitan su uso, sobre todo en la diabetes. [[K3 s. 211]]</li>
<li>La estimulación directa del transporte tubular y el aumento de la producción de renina–aldosterona incrementan la reabsorción de Na⁺. [[K3 s. 211]]</li>
<li>El K⁺ aumenta transitoriamente al liberarse primero desde el hígado y después se transporta al interior de la célula mediante la estimulación β₂. [[K3 s. 211]]</li></ul></div></div>
<h3>Absorción y degradación</h3><p>La adrenalina oral se inactiva, y la absorción subcutánea es más lenta que la intramuscular. [[K3 s. 211]] La absorción traqueal es irregular; el libro menciona esta vía cuando no se consigue un acceso vascular en urgencias. [[K3 s. 211]]</p>
<p>En el hígado, el riñón y la sangre, la monoaminooxidasa (MAO) mitocondrial y la catecol-O-metiltransferasa (COMT) metabolizan rápidamente la adrenalina, con una semivida de unos 2 min. [[K3 s. 211]] Se eliminan por la orina el ácido 3-metoxi-4-hidroximandélico (ácido vanilmandélico, AVM), inactivo, y la metanefrina, conjugada con ácido glucurónico o sulfato. [[K3 s. 211]]</p>
</section>
<section class="wrap blk ders-sec" id="a13a-noradrenalin">
<h2>Noradrenalina</h2><p class="intro">La noradrenalina estimula sobre todo α₁ y también los receptores β, pero la respuesta de la frecuencia cardíaca y del gasto cardíaco difiere entre la liberación endógena y la infusión sistémica. [[K3 s. 212]]</p>
<div class="viz"><div class="viz-head"><h3>¿Liberación desde la terminación nerviosa o infusión?</h3></div><div data-viz="a13a_noradrenalin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 212]]</p></div>
<div class="cols"><div class="card"><h3>Durante la infusión</h3><ul>
<li>Aumenta el consumo miocárdico de oxígeno y, con la vasodilatación coronaria, el flujo coronario. [[K3 s. 212]]</li>
<li>La venoconstricción aumenta el retorno venoso y la resistencia vascular pulmonar puede aumentar. [[K3 s. 212]]</li>
<li>La vasoconstricción reduce el flujo sanguíneo renal y hepático. [[K3 s. 212]]</li>
<li>En el útero gestante, la disminución del flujo sanguíneo puede causar bradicardia fetal, y la noradrenalina puede provocar asfixia fetal al contraer el útero. [[K3 s. 212]]</li></ul></div>
<div class="card"><h3>Exceso de efecto e interacción</h3><ul>
<li>El exceso causa hipertensión, bradicardia, cefalea y vasoconstricción periférica intensa, y a veces se desarrollan isquemia de las extremidades y gangrena. [[K3 s. 212]]</li>
<li>La extravasación puede causar necrosis tisular. [[K3 s. 212]]</li>
<li>Aunque es de acción directa, en quienes toman inhibidores de la MAO su efecto puede intensificarse y prolongarse, por lo que se requiere precaución. [[K3 s. 212]]</li></ul></div></div>
<h3>¿Adónde va la noradrenalina liberada?</h3><ul>
<li><b>Recaptación 1.</b> La acción de la noradrenalina cesa principalmente por su recaptación activa en la terminación nerviosa. [[K3 s. 212]] Allí la noradrenalina se reutiliza o se degrada por la MAO; el nervio simpático no contiene COMT. [[K3 s. 212]]</li>
<li><b>Recaptación 2.</b> En esta vía, menos importante, la noradrenalina se difunde lejos del nervio y alcanza la circulación. [[K3 s. 212]] Se eliminan por la orina el AVM inactivo formado por la COMT y la normetanefrina, conjugada con ácido glucurónico o sulfato. [[K3 s. 212]]</li>
<li><b>Pulmón y semivida.</b> A diferencia de la adrenalina y de la dopamina, en el paso por el pulmón se retiene hasta un 25%, y por el metabolismo rápido su semivida es de unos 2 min. [[K3 s. 212]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a13a-dopamin">
<h2>Dopamina</h2><p class="intro">La dopamina actúa sobre los receptores α, β, D₁ y D₂, y la respuesta circulatoria varía con la velocidad de infusión y de un paciente a otro. [[K3 s. 213]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué efecto predomina según la velocidad de infusión?</h3></div><div data-viz="a13a_dopamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 213]]</p></div>
<p>Algunas células cerebrales y las interneuronas de los ganglios autónomos liberan dopamina como transmisor, sin convertirla en noradrenalina. [[K3 s. 212]] Como fármaco, además de su efecto directo sobre los receptores, la dopamina estimula la liberación de noradrenalina endógena. [[K3 s. 213]]</p>
<ul><li><b>Circulación.</b> Como con otros inótropos, se necesita una precarga suficiente para limitar la taquicardia. [[K3 s. 213]] La dopamina es menos arritmogénica que la adrenalina, y su extravasación puede causar necrosis tisular. [[K3 s. 213]]</li>
<li><b>Aparato respiratorio.</b> Disminuye la respuesta del cuerpo carotídeo a la hipoxemia y aumenta la resistencia vascular pulmonar. [[K3 s. 213]]</li>
<li><b>Circulación esplácnica y diuresis.</b> Se ha demostrado vasodilatación mesentérica mediada por D₁. [[K3 s. 213]] La mejora de la diuresis puede deberse por completo a la inhibición de la reabsorción de Na⁺ en el túbulo proximal y a la mejora del gasto cardíaco y de la presión arterial. [[K3 s. 213]]</li>
<li><b>Efectos centrales.</b> La dopamina regula los movimientos extrapiramidales y suprime la secreción de prolactina. [[K3 s. 213]] Su precursor, la L-dopa, atraviesa la barrera hematoencefálica; la dopamina no. [[K3 s. 213]]</li>
<li><b>Aparato digestivo.</b> La estimulación de la zona gatillo quimiorreceptora produce náuseas y vómitos, y el tiempo de tránsito gástrico se alarga. [[K3 s. 213]]</li>
<li><b>Interacción.</b> Los efectos de esta amina de acción directa pueden potenciarse y prolongarse de forma marcada con inhibidores de la MAO. [[K3 s. 213]]</li></ul>
<h3>Administración y cinética</h3><p>Se administra solo por vía intravenosa, preferiblemente por una vena central. [[K3 s. 213]] El efecto comienza en los primeros 5 min, dura 10 min y la semivida es de unos 3 min. [[K3 s. 213]] Alrededor del 25% de la dosis se convierte en noradrenalina en las terminaciones nerviosas simpáticas. [[K3 s. 213]]</p>
<p>En el hígado, el riñón y el plasma, la MAO y la COMT forman ácido 3,4-dihidroxifenilacético inactivo y ácido homovanílico (AHV). [[K3 s. 213]] Los metabolitos se eliminan por la orina como conjugados de sulfato y glucurónido. [[K3 s. 213]]</p>
</section>
<section class="wrap blk ders-sec" id="a13a-p1"><h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa.</p>
<div class="viz"><div data-viz="mtf" data-q="far13a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a13a-p2"><h2>Part II · SOE 2 (Farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Compare las tres catecolaminas naturales a partir de sus efectos circulatorios. ¿Cómo explican la selección de receptores, la forma de administración y la velocidad de infusión estas diferencias?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La estimulación α₁ aumenta la cantidad de Ca²⁺ intracelular en el músculo liso y produce vasoconstricción. [[K3 s. 210]]</li>
<li>β₁ aumenta la frecuencia y la fuerza de contracción del corazón, y β₂ relaja el músculo liso vascular. [[K3 s. 210]]</li>
<li>Con adrenalina a dosis bajas aumenta el gasto cardíaco y puede descender la presión diastólica; a dosis altas, α₁ eleva la resistencia sistémica. [[K3 s. 210–211]]</li>
<li>En la infusión de noradrenalina, la vasoconstricción y el aumento de la presión pueden acompañarse de bradicardia refleja, mientras que la liberación endógena produce taquicardia. [[K3 s. 212]]</li>
<li>Con dopamina predomina la respuesta β₁ a velocidades bajas y, en su mayor parte, la respuesta α a velocidades más altas; además se libera noradrenalina endógena. [[K3 s. 213]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Trace flechas hacia la respuesta circulatoria correspondiente: desde las dosis baja y alta para la adrenalina, desde la terminación nerviosa y la infusión para la noradrenalina, y desde dos velocidades de infusión para la dopamina. [[K3 s. 210–213]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo se diferencian las vías de recaptación de la noradrenalina? [[K3 s. 212]] ¿Cuáles son las posibles explicaciones del aumento de la diuresis con dopamina? [[K3 s. 213]]</div></div></section>
<section class="wrap blk ders-sec" id="a13a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el ganglio autónomo, la fibra preganglionar mielínica libera ACh y se estimula el receptor nicotínico. [[K3 s. 208]]</li>
<li>En la señal α₁ aumentan el IP₃ y el Ca²⁺; en la señal β, el AMPc; en las señales α₂ y D₂, el AMPc disminuye. [[K3 s. 210]]</li>
<li>Con adrenalina, al aumentar la dosis predomina el efecto α₁, que eleva la resistencia vascular. [[K3 s. 210–211]]</li>
<li>La infusión de noradrenalina eleva la presión arterial, pero el gasto cardíaco puede disminuir. [[K3 s. 212]]</li>
<li>Con dopamina predominan los efectos β₁ hasta 10 µg.kg⁻¹.min⁻¹; a velocidades mayores tienden a predominar los efectos α. [[K3 s. 213]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="13a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/12d">← 12d · Agentes de reversión</a><a href="#/dersler/farmakoloji/13b">Siguiente: 13b · Simpaticomiméticos sintéticos →</a></nav></section>`
};
