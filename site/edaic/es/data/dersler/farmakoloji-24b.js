/* Farmakoloji · Bölüm 24 · Ders 24b: Heparinler, protamin ve varfarin (K3 s. 376–380, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24b-1'] = {
  no: 1, kok: 'Heparina no fraccionada (HNF) y HBPM', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 376–378]]',
  onermeler: [
    { t: 'La trombocitopenia inducida por heparina de origen no inmune (tipo I) aparece entre 4 y 14 días después de la administración y conlleva una elevada mortalidad por embolia pulmonar.', d: false, n: 'Falso. Este cuadro corresponde a la TIH de tipo II, de mediación inmune (complejo PF4–IgG; trombosis grave en la mitad de los casos y trombosis arterial en el 20%); el tipo I se desarrolla en los primeros 4 días y se resuelve sin suspender la heparina. [[K3 s. 377]]' },
    { t: 'La heparina no fraccionada aumenta mil veces la velocidad de formación del complejo inactivo entre la antitrombina III y la trombina, y no atraviesa la BHE ni la placenta.', d: true, n: 'Verdadero. A concentraciones bajas inhibe el FXa y, a concentraciones mayores, inhibe el FIXa, el FXIa y el FXIIa; en hipotermia (p. ej., CEC) disminuye su aclaramiento. [[K3 s. 376–377]]' },
    { t: 'La hiperpotasemia por heparina solo se observa con heparina no fraccionada; no se ha descrito con las HBPM.', d: false, n: 'Falso. La heparina, incluidas las HBPM, puede causar hiperpotasemia, posiblemente por inhibición de la secreción de aldosterona; los pacientes con diabetes mellitus e insuficiencia renal crónica son especialmente propensos y el riesgo aumenta con la duración del tratamiento. [[K3 s. 377]]' },
    { t: 'Las HBPM son más eficaces que la HNF para favorecer la formación del complejo AT-III–trombina y sus efectos se revierten por completo con protamina.', d: false, n: 'Falso. Las HBPM son más eficaces para inhibir el FXa y menos eficaces para favorecer la formación del complejo AT-III–trombina; la protamina no revierte por completo sus efectos. [[K3 s. 378]]' },
    { t: 'Como las HBPM no modifican el TTPa, en el seguimiento se mide la actividad anti-Xa en laboratorios especializados.', d: true, n: 'Verdadero. La HNF, en cambio, se controla con el TTPa (normal ~28–35 s), que mide los factores VIII, IX, XI y XII y la vía común. [[K3 s. 378]]' },
  ],
};
VERI.sorular['far24b-2'] = {
  no: 2, kok: 'Mecanismo de acción e interacciones de la protamina y la warfarina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 378–380]]',
  onermeler: [
    { t: 'La inyección intravenosa rápida de protamina puede causar hipotensión por liberación de histamina e hipertensión pulmonar por activación del complemento y liberación de tromboxano.', d: true, n: 'Verdadero. Además, los pacientes con alergia al pescado o que han recibido insulina con protamina pueden tener mayor riesgo de reacción alérgica; 1 mg de protamina i.v. revierte el efecto de 100 UI de heparina. [[K3 s. 378]]' },
    { t: 'La warfarina degrada directamente los factores II, VII, IX y X que ya circulan, por lo que alcanza su pleno efecto anticoagulante en 2 h.', d: false, n: 'Falso. Los factores circulantes no se ven afectados; como se inhibe la síntesis hepática de factores dependientes de la vitamina K, el efecto completo puede tardar hasta 72 h en aparecer. [[K3 s. 379]]' },
    { t: 'La rifampicina y la carbamazepina inducen las enzimas hepáticas y antagonizan el efecto anticoagulante de la warfarina, mientras que la eritromicina, el metronidazol y la cimetidina lo potencian.', d: true, n: 'Verdadero. Los AINE, la heparina y la colestiramina también potencian el efecto de la warfarina. [[K3 s. 379]]' },
    { t: 'Para revertir con rapidez el efecto de la warfarina se administran 10 mg de vitamina K; el PFC, en cambio, actúa mucho más despacio.', d: false, n: 'Falso. Lo que revierte con rapidez los efectos de la warfarina es el plasma fresco congelado (PFC); 1 mg de vitamina K lo hace más despacio, mientras que 10 mg de vitamina K evitan la anticoagulación durante varios días. [[K3 s. 379–380]]' },
    { t: 'Si se administra en exceso, la propia protamina puede ejercer cierto efecto anticoagulante.', d: true, n: 'Verdadero. Es una proteína básica preparada a partir de esperma de peces que, con su carga positiva, se une a la heparina y forma un complejo inactivo que el SRE elimina. [[K3 s. 378]]' },
  ],
};
VERI.sorular['far24b-3'] = {
  no: 3, kok: 'Cinética de la warfarina, farmacogenética y control del INR', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 379–380]]',
  onermeler: [
    { t: 'Las mutaciones que reducen la actividad de VKORC1 aumentan el riesgo de hemorragia, al igual que la disminución de la actividad de CYP2C9, la enzima que metaboliza la S-warfarina, el enantiómero más potente.', d: true, n: 'Verdadero. La hemorragia por polimorfismos genéticos anormales es más evidente cuando se usa una dosis de carga al inicio del tratamiento. [[K3 s. 380]]' },
    { t: 'La anestesia espinal y epidural está contraindicada en pacientes anticoagulados con warfarina; el tratamiento se controla con un INR objetivo de 2,0–4,5.', d: true, n: 'Verdadero. Según la situación clínica, se busca elevar el TP hasta un INR de 2,0–4,5. [[K3 s. 380]]' },
    { t: 'El tiempo de protrombina (TP) mide solo los factores del sistema intrínseco VIII, IX, XI y XII, y normalmente es de 28–35 s.', d: false, n: 'Falso. El TTPa evalúa la vía intrínseca (28–35 s); el TP mide el factor VII del sistema extrínseco y la vía común (se añade tromboplastina tisular + Ca²⁺ al plasma citratado; normal 10–14 s). [[K3 s. 378, 380]]' },
    { t: 'La warfarina se absorbe mal en el intestino y se une a las proteínas plasmáticas en menos del 10%.', d: false, n: 'Falso. Se absorbe por completo en el intestino y se une a las proteínas plasmáticas en más del 95%. [[K3 s. 380]]' },
    { t: 'La warfarina es teratógena en el primer trimestre; en el tercer trimestre atraviesa la placenta y puede causar hemorragia fetal.', d: true, n: 'Verdadero. La teratogenicidad es más frecuente y más grave en el primer trimestre. [[K3 s. 379]]' },
  ],
};

const A24B_NAV = [
  ['ufh', 'HNF'], ['lmwh', 'HBPM y control'],
  ['protamin', 'Protamina'], ['varfarin', 'Warfarina e INR'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/24b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 24 · Lección 24b', baslik: 'Heparinas, protamina y warfarina',
  lede: 'Tras los antiagregantes plaquetarios (<a href="#/dersler/farmakoloji/24a">24a</a>), se tratan las heparinas parenterales no fraccionadas y de bajo peso molecular, la protamina como antídoto y la warfarina como antagonista oral de la vitamina K. [[K3 s. 376–380]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A24B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24b-ufh">
  <h2>Heparina no fraccionada (HNF)</h2>
  <p class="intro">La heparina es un ácido orgánico mucopolisacárido aniónico, con numerosos residuos de sulfato y peso molecular variable (5000–25.000 Da), presente de forma natural en el hígado y en los gránulos de los mastocitos. [[K3 s. 376]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo reúne la heparina a la antitrombina y la trombina?</h3></div><div data-viz="a24b_ufh"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vista esquemática de la inhibición de la trombina de la Figura 24.2. [[K3 s. 376–377]]</p></div>
  <ul class="ozet">
    <li><b>Uso y mecanismo de acción.</b> Se usa en perfusión i.v. continua en TVP, TEP, angina inestable y oclusión arterial periférica crítica, en el líquido de cebado del circuito extracorpóreo y, de forma limitada, en la CID; para la profilaxis de la ETV en el periodo perioperatorio y en pacientes críticos, las HBPM han sustituido en gran medida a la HNF s.c., salvo en la insuficiencia renal. Aumenta <b>1000 veces</b> la velocidad con que la antitrombina III y la trombina forman un complejo inactivo: a baja concentración inhibe el factor Xa y, a concentraciones mayores, los factores IXa, XIa y XIIa; a concentración alta inhibe la agregación plaquetaria y, mediante la lipoproteína lipasa liberada de los tejidos, reduce los triglicéridos plasmáticos (turbidez). [[K3 s. 376]]</li>
    <li><b>Cinética y efectos adversos.</b> Por la variabilidad de su potencia se presenta en <b>unidades/mL</b> y no en mg/mL; es ineficaz por vía oral y se administra por vía s.c. o i.v., tiene baja liposolubilidad y no atraviesa la BHE ni la placenta; por su carga negativa se une en gran medida en el plasma a la AT-III, la albúmina, las proteasas y el fibrinógeno, se degrada por la heparinasa hepática, se elimina por la orina y en hipotermia (p. ej., CEC) disminuye su aclaramiento; sus efectos se revierten con protamina. El efecto adverso más frecuente es la hemorragia por sobredosis relativa. La <b>TIH de tipo I</b> (no inmune) aparece en los primeros 4 días, rara vez es importante y se resuelve sin suspender el fármaco; la <b>TIH de tipo II</b> (de mediación inmune, <b>4–14 días</b> después de HNF o HBPM i.v./s.c.) causa agregación mediante el complejo PF4–IgG (trombosis grave en la mitad de los casos con alta mortalidad por TEP; trombosis arterial en el 20%, con ictus/isquemia de extremidades). La administración rápida de una dosis i.v. alta puede causar hipotensión; se han descrito osteoporosis por unión al complejo mineral óseo y alopecia; tanto la HNF como las HBPM pueden causar <b>hiperpotasemia</b>, posiblemente por inhibición de la aldosterona (la DM y la IRC aumentan el riesgo, que también crece con la duración del tratamiento). [[K3 s. 377]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24b-lmwh">
  <h2>Heparinas de bajo peso molecular (HBPM) y control de la heparina</h2>
  <p class="intro">La enoxaparina, la dalteparina y la tinzaparina tienen un peso molecular de 2000–8000 Da y se obtienen por despolimerización química o enzimática de la heparina y han demostrado ser superiores a la HNF para reducir la incidencia de TEP mortal en cirugía ortopédica mayor. [[K3 s. 377]]</p>
  <div class="viz"><div class="viz-head"><h3>Longitud de la cadena y selectividad por la diana</h3></div><div data-viz="a24b_lmwh"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La longitud de la cadena y la diferencia de unión son esquemáticas. [[K3 s. 377–378]]</p></div>
  <ul class="ozet">
    <li><b>Ventajas y diferencia de efecto.</b> Frente a la HNF tienen cinco ventajas: <b>una sola dosis al día</b> gracias a su larga t½, baja afinidad por el FvW, poco efecto sobre las plaquetas, menor riesgo de TIH y menor necesidad de control. Son más eficaces para inhibir el factor Xa y menos para favorecer la formación del complejo AT-III–trombina; la <b>protamina</b> no revierte por completo el efecto de las HBPM. [[K3 s. 377–378]]</li>
    <li><b>Control: TTPa y anti-Xa.</b> La HNF se controla con el <b>TTPa</b>, que evalúa el sistema intrínseco (VIII, IX, XI, XII) y la vía común (fosfolípido, activador de superficie [p. ej., caolín] y Ca²⁺ añadidos a sangre citratada; normal ~28–35 s). Como las HBPM inhiben sobre todo el FXa, el TTPa no cambia; si es necesario, se mide la <b>actividad anti-Xa</b> en laboratorios especializados. [[K3 s. 378]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24b-protamin">
  <h2>Protamina</h2>
  <p class="intro">La protamina es una proteína básica preparada a partir de esperma de peces; con su carga positiva se une a la heparina y forma un complejo inactivo que el SRE elimina (la protamina también forma parte de algunas preparaciones de insulina). [[K3 s. 378]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo neutraliza la protamina a la heparina?</h3></div><div data-viz="a24b_protamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Unión esquemática. 1 mg de protamina intravenosa revierte el efecto de 100 UI de heparina. [[K3 s. 378]]</p></div>
  <ul class="ozet">
    <li><b>Dosis y efectos adversos.</b> <b>1 mg</b> de protamina i.v. revierte el efecto de <b>100 UI</b> de heparina; si se administra en exceso, ejerce por sí misma cierto efecto anticoagulante. La administración i.v. rápida puede causar hipotensión por liberación de histamina, <b>hipertensión pulmonar</b> por liberación de complemento y tromboxano, disnea, bradicardia y rubefacción. El riesgo de reacción alérgica puede estar aumentado en quienes han recibido insulina con protamina y en quienes tienen alergia al pescado. [[K3 s. 378]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24b-varfarin">
  <h2>Warfarina</h2>
  <p class="intro">La warfarina, derivado cumarínico, se usa en la profilaxis del tromboembolismo sistémico en la fibrilación auricular y en pacientes con valvulopatía reumática o prótesis valvulares, y en la profilaxis y el tratamiento de la TVP y el TEP. El desarrollo de los nuevos anticoagulantes orales se basó en la necesidad de tratar a quienes no toleran la warfarina y de prescindir de la monitorización gracias a una cinética predecible. [[K3 s. 378–379]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Dónde interrumpe la warfarina el ciclo de la vitamina K?</h3></div><div data-viz="a24b_varfarin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vista esquemática de los pasos de oxidación y regeneración de la vitamina K de la Figura 24.3. [[K3 s. 379–380]]</p></div>
  <ul class="ozet">
    <li><b>Mecanismo de acción, cinética y farmacogenética.</b> Al impedir la regeneración de la forma reducida de la vitamina K, inhibe en el hígado la γ-carboxilación (síntesis) de los precursores de los factores dependientes de la vitamina K, <b>II, VII, IX y X</b>. Como los factores circulantes no se ven afectados, el efecto completo puede tardar <b>hasta 72 h</b> en aparecer. Se absorbe por completo en el intestino, se une a las proteínas en una proporción &gt;95%, se metaboliza por completo en el hígado por oxidación/reducción y se elimina conjugada por la orina. El gen <b>VKORC1</b> codifica una subunidad de la epóxido reductasa de la vitamina K. Las mutaciones de este gen que reducen la actividad enzimática aumentan la predisposición a las hemorragias; la disminución de la actividad de <b>CYP2C9</b>, principal enzima del metabolismo de la S-warfarina (el enantiómero más potente), también potencia notablemente el efecto de la warfarina (la hemorragia es más frecuente con la dosis de carga inicial). [[K3 s. 379–380]]</li>
    <li><b>Efectos adversos, interacciones y control.</b> Además de causar hemorragias, la warfarina presenta <b>teratogenicidad</b> con mayor frecuencia y gravedad en el primer trimestre. En el tercero, la warfarina atraviesa la placenta y puede causar hemorragia fetal; en quienes toman warfarina, la <b>anestesia espinal y epidural está contraindicada</b>. Su efecto se potencia con fármacos que alteran la coagulación (AINE, heparina), por competición por los sitios de unión a las proteínas plasmáticas (AINE), por inhibición del metabolismo (cimetidina, alcohol, alopurinol, eritromicina, ciprofloxacino, metronidazol, ATC) y con colestiramina, que altera la absorción de vitaminas liposolubles; se antagoniza con barbitúricos, rifampicina y carbamazepina (inducción enzimática). Su efecto se revierte con rapidez con <b>PFC</b> y despacio con <b>1 mg de vitamina K</b>; <b>10 mg de vitamina K</b> evitan la anticoagulación durante varios días. El objetivo del <b>INR</b>, calculado a partir del <b>TP</b> (que mide el factor VII extrínseco y la vía común; tromboplastina tisular y Ca²⁺ añadidos al plasma citratado; normal 10–14 s), es de <b>2,0–4,5</b>. [[K3 s. 379–380]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> En el libro el INR se da solo como el cociente entre el TP del paciente y el TP de control; la definición técnica es <code>INR = (TP / MNPT)<sup>ISI</sup></code> (MNPT es el TP normal medio con el mismo método e ISI es el índice de sensibilidad internacional).</div>
</section>

<section class="wrap blk ders-sec" id="a24b-p1">
  <h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación por separado y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Durante la circulación extracorpórea se usa HNF para la anticoagulación y después se planea neutralizarla con protamina; en la planta, en otro paciente, el INR aumenta tras iniciar warfarina. Explique el aclaramiento y el control de la HNF y los riesgos de la protamina, los tipos de TIH y por qué tarda en actuar la warfarina.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>La HNF acelera 1000× la formación del complejo AT-III–trombina, su aclaramiento disminuye en la hipotermia de la CEC y se controla con el TTPa (normal 28–35 s), que evalúa la vía intrínseca y la común (con las HBPM el TTPa no cambia y se mide la actividad anti-Xa). [[K3 s. 376–378]]</li>
    <li>La TIH de tipo I aparece en los primeros 4 días, es no inmune y se resuelve sin suspender el fármaco, mientras que la TIH de tipo II (4–14 días, HNF y HBPM) causa mediante PF4–IgG trombosis grave en la mitad de los pacientes (la mortalidad se debe sobre todo a TEP) y trombosis arterial en el 20%. [[K3 s. 377]]</li>
    <li>1 mg de protamina i.v. neutraliza 100 UI de HNF; la administración i.v. rápida puede causar hipotensión mediada por histamina e hipertensión pulmonar mediada por el complemento y el TXA₂; el riesgo puede ser mayor en pacientes con alergia al pescado o que hayan recibido insulina con protamina. En dosis excesivas, la protamina actúa como anticoagulante. [[K3 s. 378]]</li>
    <li>La warfarina inhibe la γ-carboxilación/síntesis hepática de los factores II, VII, IX y X dependientes de la vitamina K y no afecta a los factores circulantes, por lo que su efecto completo puede tardar hasta 72 h en aparecer; los polimorfismos de VKORC1/CYP2C9 aumentan el riesgo de hemorragia con la dosis de carga. [[K3 s. 379–380]]</li>
    <li>La warfarina se revierte con rapidez con PFC y más despacio con 1 mg de vitamina K (10 mg evitan la anticoagulación durante varios días); la anestesia espinal/epidural está contraindicada y el INR objetivo es de 2,0–4,5. [[K3 s. 379–380]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Marque en el esquema de la coagulación los puntos de acción de la HNF (IIa + Xa; TTPa), las HBPM (predominio de la inhibición del Xa; anti-Xa) y la warfarina (II, VII, IX y X; epóxido reductasa del ciclo de la vitamina K; TP/INR). [[K3 s. 376–380]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿En qué grupos de pacientes la heparina predispone más a la hiperpotasemia? ¿Puede la protamina revertir por completo el efecto de las HBPM? [[K3 s. 377–378]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>La HNF acelera 1000× la formación del complejo AT-III–trombina (TTPa 28–35 s), no atraviesa la BHE ni la placenta y su aclaramiento disminuye en la hipotermia de la CEC; la TIH de tipo II (4–14 días, PF4–IgG) causa trombosis grave. [[K3 s. 376–377]]</li>
    <li>Las HBPM (2000–8000 Da) son más eficaces sobre el FXa, se dan una vez al día y tienen bajo riesgo de TIH (control con anti-Xa); la protamina no revierte por completo su efecto. [[K3 s. 377–378]]</li>
    <li>1 mg de protamina i.v. se une a 100 UI de HNF; la administración i.v. rápida puede causar hipotensión e hipertensión pulmonar por complemento/TXA₂. [[K3 s. 378]]</li>
    <li>La warfarina inhibe la síntesis de II, VII, IX y X y su efecto completo puede tardar hasta 72 h en aparecer (las variantes de VKORC1/CYP2C9 aumentan el riesgo de hemorragia; anestesia espinal/epidural contraindicada). [[K3 s. 379–380]]</li>
    <li>La warfarina se revierte con rapidez con PFC y despacio con 1 mg de vitamina K (10 mg evitan la anticoagulación durante días); el INR objetivo es de 2,0–4,5. [[K3 s. 379–380]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/24a">← 24a · Fisiología de la coagulación y antiagregantes plaquetarios</a><a href="#/dersler/farmakoloji/24c">Siguiente: 24c · Anticoagulantes orales directos y reversión de sus efectos →</a></nav>
</section>`,
};
