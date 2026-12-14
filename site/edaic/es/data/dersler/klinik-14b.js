VERI.sorular = VERI.sorular || {};
VERI.sorular['kl14b-1'] = {
  no: 1, kok: 'Decisiones perioperatorias en el hipertiroidismo', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1417–1419]]',
  onermeler: [
    { t: 'Para la cirugía electiva basta con que desaparezca la taquicardia en reposo.', d: false, n: 'La mejoría clínica debe acompañarse además de niveles normales de T₃ y T₄. [[K7 s. 1417]]' },
    { t: 'La tormenta tiroidea puede comenzar durante la operación.', d: true, n: 'Suele comenzar 6–24 h después de la intervención, aunque también puede iniciarse durante la cirugía. [[K7 s. 1418]]' },
    { t: 'El hipertiroidismo aumenta la concentración alveolar mínima de los anestésicos inhalatorios.', d: false, n: 'En el hipertiroidismo la concentración alveolar mínima no aumenta. [[K7 s. 1418]]' },
    { t: 'En la tormenta tiroidea, el yoduro sódico se administra después del propiltiouracilo.', d: true, n: 'K7 describe la administración de yoduro sódico a continuación del propiltiouracilo en el tratamiento de la tormenta tiroidea. [[K7 s. 1418]]' },
    { t: 'El hallazgo típico de la parálisis unilateral del nervio laríngeo recurrente es la afonía.', d: false, n: 'La parálisis unilateral causa disfonía; la bilateral, afonía y estridor. [[K7 s. 1418–1419]]' }
  ]
};
VERI.sorular['kl14b-2'] = {
  no: 2, kok: 'Anestesia en el hipotiroidismo', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1419–1421]]',
  onermeler: [
    { t: 'En el coma mixedematoso puede observarse hipoventilación.', d: true, n: 'En el déficit hormonal grave pueden coexistir coma, hipotermia e hipoventilación. [[K7 s. 1420]]' },
    { t: 'En el paciente que necesita una derivación coronaria urgente, el hipotiroidismo leve es una contraindicación absoluta.', d: false, n: 'El hipotiroidismo leve o moderado no constituye una contraindicación absoluta para una intervención necesaria. [[K7 s. 1420]]' },
    { t: 'Ante una hipotensión refractaria debe considerarse una insuficiencia suprarrenal primaria.', d: true, n: 'El hipotiroidismo clínico puede acompañarse de insuficiencia suprarrenal primaria. [[K7 s. 1421]]' },
    { t: 'La hipotermia puede retrasar la recuperación de la anestesia general.', d: true, n: 'La hipotermia, la depresión respiratoria y el enlentecimiento del metabolismo de los fármacos pueden prolongar la recuperación. [[K7 s. 1421]]' },
    { t: 'Una T₃ baja con TSH normal indica siempre hipotiroidismo primario.', d: false, n: 'Este patrón puede observarse en el síndrome del enfermo eutiroideo tras una cirugía mayor. [[K7 s. 1420]]' }
  ]
};
VERI.sorular['kl14b-3'] = {
  no: 3, kok: 'Hallazgos y mecanismos en los trastornos del calcio', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1423–1426]]',
  onermeler: [
    { t: 'La hipoalbuminemia por sí sola reduce el calcio ionizado.', d: false, n: 'Cuando la albúmina disminuye, el calcio total desciende mientras la fracción ionizada no cambia. [[K7 s. 1425]]' },
    { t: 'En la hipercalcemia el QT puede acortarse.', d: true, n: 'El QT suele acortarse, pero puede alargarse si el calcio sérico supera los 16 mg/dL. [[K7 s. 1423–1424]]' },
    { t: 'La alcalosis por hiperventilación puede agravar la hipocalcemia.', d: true, n: 'La alcalosis reduce aún más el nivel de calcio ionizado. [[K7 s. 1426]]' },
    { t: 'La hipocalcemia puede causar estridor inspiratorio.', d: true, n: 'El aumento de la excitabilidad neuromuscular puede manifestarse con laringospasmo y estridor inspiratorio. [[K7 s. 1425]]' },
    { t: 'La osteoporosis por hiperparatiroidismo aumenta el riesgo de fractura durante el traslado.', d: true, n: 'Durante las maniobras anestésicas, el posicionamiento y el traslado pueden fracturarse la columna o los huesos largos. [[K7 s. 1424]]' }
  ]
};

// Her seçim soldan sağa (dar ekranda yukarıdan aşağıya) bir klinik ilişkiyi izletir.
const kl14bSekil = (ad, baslik) => `<div class="viz kl14b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl14b_${ad}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
const KL14B_NAV = [['hormon','Hormona tiroidea'],['hazirlik','Hipertiroidismo'],['firtina','Tormenta tiroidea'],['boyun','Tras la tiroidectomía'],['hipo','Hipotiroidismo'],['eksen','Equilibrio del calcio'],['yuksek','Hipercalcemia'],['dusuk','Hipocalcemia'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/klinik/14b'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 14 · Lección 14b',
  baslik: 'Enfermedades del tiroides (tormenta tiroidea, hipotiroidismo) y de las paratiroides',
  lede: 'En el paciente con enfermedad tiroidea, ¿qué cirugía puede esperar? Cuando tras una tiroidectomía aparecen fiebre, estridor o tetania, ¿qué hallazgo determina su primera actuación?',
  html: `<nav class="wrap ders-nav" aria-label="En esta lección">${KL14B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl14b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl14b-hormon"><h2>¿Cómo modifica la hormona tiroidea el metabolismo y la circulación?</h2>
<p class="intro">Aunque la secreción principal de la glándula es la T₄, la T₃ es la hormona más potente y determina la tasa metabólica de los tejidos. [[K7 s. 1416]]</p>
${kl14bSekil('hormon','Del yodo a la hormona activa: síntesis, conversión y control')}
<p>La T₃ acelera el metabolismo de los hidratos de carbono y de las grasas y participa en el crecimiento. [[K7 s. 1416]] A medida que el metabolismo se acelera, aumentan el consumo de oxígeno y la producción de dióxido de carbono, y el corazón se contrae con más rapidez y fuerza. [[K7 s. 1416]]</p>
<a href="#/dersler/fizyoloji/81">Fisiología 81 · Glándulas tiroides, paratiroides y suprarrenales</a></section>

<section class="wrap blk ders-sec" id="kl14b-hazirlik"><h2>¿Está el paciente hipertiroideo listo para la cirugía?</h2>
<p class="intro">La fibrilación auricular de reciente comienzo es el hallazgo clásico de presentación del hipertiroidismo. [[K7 s. 1417]] Las pruebas de función tiroidea anormales confirman el diagnóstico: pueden observarse T₃ y T₄ elevadas y TSH baja. [[K7 s. 1417]]</p>
${kl14bSekil('hazirlik','¿Puede esperar la cirugía? ¿Es eutiroideo el paciente?')}
<h3>Identifique la causa y el patrón clínico</h3><ul>
<li><b>Causas.</b> La enfermedad de Graves, el bocio multinodular tóxico, un tumor hipofisario secretor de TSH, un adenoma tiroideo caliente o la ingesta excesiva de hormona, accidental o deliberada, pueden causar hipertiroidismo. [[K7 s. 1416]]</li>
<li><b>Exploración.</b> La pérdida de peso, la intolerancia al calor, la debilidad muscular, la diarrea, los reflejos vivos y la irritabilidad pueden acompañarse de arritmias. [[K7 s. 1417]] El temblor fino, el exoftalmos y el bocio sugieren sobre todo enfermedad de Graves; también pueden observarse taquicardia sinusal o insuficiencia cardiaca congestiva. [[K7 s. 1417]]</li>
<li><b>Dianas farmacológicas.</b> El propiltiouracilo y el tiamazol bloquean la síntesis; el yoduro potásico o sódico bloquea la liberación. [[K7 s. 1417]] Los β-bloqueantes como el propranolol enmascaran los síntomas adrenérgicos y reducen la conversión periférica de T₄ en T₃ sin modificar la función de la glándula. [[K7 s. 1417]]</li>
<li><b>Tratamiento definitivo.</b> En la enfermedad de Graves suelen emplearse un fármaco antitiroideo o yodo radiactivo. [[K7 s. 1417]] El yodo radiactivo anula la función de las células tiroideas y puede causar hipotiroidismo; no se recomienda en gestantes. [[K7 s. 1417]] La tiroidectomía subtotal, una alternativa poco frecuente al tratamiento médico, se reserva por lo general para el bocio multinodular tóxico grande o el adenoma tóxico único. [[K7 s. 1417]]</li></ul>
<h3>Inducción y estímulo quirúrgico</h3><ul>
<li>Ante un bocio grande o una masa, las pruebas de imagen preoperatorias permiten evaluar la extensión al mediastino; para la resección completa puede ser necesaria una esternotomía. [[K7 s. 1417]] En el exoftalmos por enfermedad de Graves aumenta el riesgo de abrasión y úlcera corneales. [[K7 s. 1418]]</li>
<li>El paciente tratado de forma insuficiente puede estar hipovolémico y presentar hipotensión durante la inducción. [[K7 s. 1418]] Si la anestesia es superficial durante la laringoscopia o la incisión, pueden aparecer taquicardia, hipertensión o arritmia ventricular. [[K7 s. 1418]]</li>
<li>En la enfermedad activa o corregida recientemente conviene evitar la ketamina, la efedrina (agonista adrenérgico indirecto) y otros estimulantes simpáticos, porque el pulso y la presión pueden elevarse en exceso. [[K7 s. 1418]]</li>
<li>Como la tirotoxicosis puede acompañarse de miopatía o de miastenia gravis, administre los bloqueantes neuromusculares con cautela. [[K7 s. 1418]] El hipertiroidismo no aumenta la concentración alveolar mínima de los anestésicos inhalatorios. [[K7 s. 1418]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-firtina"><h2>Reconocimiento y tratamiento de la tormenta tiroidea</h2>
<p class="intro">En el paciente hipertiroideo sometido a cirugía, la amenaza más grave es la tormenta tiroidea, que cursa con hiperpirexia, taquicardia, alteración de la conciencia e hipotensión. [[K7 s. 1418]]</p>
${kl14bSekil('firtina','Objetivo del tratamiento y orden de los fármacos')}
<p><b>Diagnóstico diferencial.</b> La rigidez muscular, la creatina cinasa elevada y la acidosis metabólica (láctica) y respiratoria marcadas son compatibles con hipertermia maligna y no se esperan en la tormenta tiroidea. [[K7 s. 1418]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-boyun"><h2>Cambio de voz y compresión de la vía aérea tras la tiroidectomía</h2>
<p class="intro">Ante una obstrucción posoperatoria de la vía aérea, la parálisis del nervio laríngeo recurrente y el hematoma de la herida que comprime la tráquea pueden exigir actuaciones distintas. [[K7 s. 1418–1419]]</p>
${kl14bSekil('boyun','Glotis, compresión traqueal y paratiroides')}
${kl14bSekil('boyun_res','Cara posterior del tiroides, nervios y glotis en la laringoscopia directa')}
<p>Otra complicación poco frecuente que conviene recordar tras la exploración cervical es el neumotórax. [[K7 s. 1419]] Las complicaciones quirúrgicas importantes tras la paratiroidectomía son también similares a las de la tiroidectomía subtotal. [[K7 s. 1424]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-hipo"><h2>Hipotiroidismo: de la decisión quirúrgica a la recuperación</h2>
<p class="intro">En el adulto, el hipotiroidismo puede comenzar con síntomas sutiles; cuando se agrava, disminuyen a la vez la frecuencia cardiaca, la contractilidad miocárdica, el volumen sistólico y el gasto cardiaco. [[K7 s. 1419]]</p>
${kl14bSekil('hipo','Decisión según la gravedad de la enfermedad')}
<h3>Anamnesis, exploración y laboratorio</h3><ul>
<li><b>Origen.</b> Entre las causas figuran las enfermedades autoinmunes como la tiroiditis de Hashimoto, la tiroidectomía, el yodo radiactivo, los fármacos antitiroideos y el déficit de yodo. [[K7 s. 1419]] La insuficiencia del eje hipotálamo-hipofisario produce hipotiroidismo secundario, y el déficit hormonal en el periodo neonatal causa retraso del desarrollo físico y mental (cretinismo). [[K7 s. 1419]]</li>
<li><b>Hallazgos en el adulto.</b> Pueden observarse infertilidad, aumento de peso, intolerancia al frío, fatigabilidad muscular, letargo, estreñimiento, disminución de los reflejos, facies inexpresiva y depresión. [[K7 s. 1419]] En fases avanzadas, la vasoconstricción periférica deja las extremidades frías y moteadas, y son frecuentes los derrames pleurales, abdominales y pericárdicos. [[K7 s. 1419]]</li>
<li><b>Interpretación de la prueba.</b> El hallazgo que distingue el hipotiroidismo primario, más frecuente, del secundario es una TSH elevada; a menudo también está baja la T₃ libre o total. [[K7 s. 1419]] Tras una cirugía mayor y en muchas enfermedades crónicas o críticas, la combinación de TSH normal y T₃ baja se observa en el síndrome del enfermo eutiroideo (enfermedad no tiroidea). [[K7 s. 1420]]</li>
<li><b>Tratamiento sustitutivo.</b> El efecto fisiológico de la hormona tiroidea administrada por vía oral aparece en unos días, y la mejoría clínica evidente en unas semanas. [[K7 s. 1419–1420]] Quienes ya son eutiroideos pueden tomar la dosis habitual la mañana de la operación, aunque, dada la semivida de unos 8 días de la T₄, omitir una sola dosis carece de importancia clínica. [[K7 s. 1420]]</li></ul>
<p><b>Reconozca el coma mixedematoso.</b> Una infección, una cirugía o un traumatismo pueden desencadenar este cuadro potencialmente mortal, sobre todo en el paciente de edad avanzada. [[K7 s. 1420]] Al coma, la hipoventilación, la hipotermia y la insuficiencia cardiaca congestiva puede sumarse hiponatremia por secreción inadecuada de hormona antidiurética. [[K7 s. 1420]]</p>
<h3>¿Qué reservas están disminuidas durante la anestesia?</h3><ul>
<li><b>Respiración.</b> En el paciente sintomático, la depresión respiratoria inducida por fármacos se instaura con facilidad y la ventilación minuto puede no aumentar en respuesta a la hipoxia. [[K7 s. 1420]] Por ello, reduzca al mínimo la sedación preoperatoria. [[K7 s. 1420]]</li>
<li><b>Circulación.</b> El bajo gasto cardiaco, los reflejos barorreceptores deprimidos y el volumen intravascular reducido potencian el efecto hipotensor de los anestésicos. [[K7 s. 1421]] En la inducción pueden considerarse la ketamina o el etomidato; ante una hipotensión refractaria, sospeche una insuficiencia suprarrenal primaria asociada. [[K7 s. 1421]]</li>
<li><b>Problemas asociados.</b> Pueden coexistir hipoglucemia, anemia e hiponatremia; una lengua grande puede dificultar la intubación, y el metabolismo basal bajo predispone a la hipotermia. [[K7 s. 1421]]</li>
<li><b>Recuperación.</b> La hipotermia, la depresión respiratoria y la biotransformación lenta de los fármacos pueden retrasar el despertar. [[K7 s. 1421]] La analgesia multimodal es adecuada para tratar el dolor posoperatorio y reducir la necesidad de opioides, que deprimen la respiración. [[K7 s. 1421]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-eksen"><h2>Paratiroides, vitamina D, hueso y riñón</h2>
<p class="intro">El 99% del calcio del organismo se encuentra en el esqueleto. [[K7 s. 1422]] El 40% del calcio de la sangre está unido a proteínas; el 60% restante está ionizado o formando complejos con iones orgánicos, y la fracción fisiológicamente más importante es el calcio ionizado libre. [[K7 s. 1422]]</p>
${kl14bSekil('eksen','Origen de la hormona, órgano diana y efecto en la sangre')}
<h3>Efectos de las hormonas en el órgano diana</h3><dl class="kl14b-kartlar">
<dt>Parathormona</dt><dd>Aumenta la resorción de calcio y fosfato del hueso y la reabsorción renal de calcio, mientras reduce la reabsorción renal de fosfato y bicarbonato. [[K7 s. 1422]] Su efecto sobre el intestino es indirecto: al aumentar en el riñón la conversión de 25-hidroxivitamina D₃ en 1,25-dihidroxivitamina D₃, favorece la absorción intestinal de calcio. [[K7 s. 1421–1422]]</dd>
<dt>Calcitonina</dt><dd>Se libera de las células C parafoliculares del tiroides y, en algunas especies animales, equilibra el efecto de la PTH sobre el calcio. [[K7 s. 1421]] Es eficaz como fármaco en el ser humano, aunque su papel en la fisiología normal parece insignificante. [[K7 s. 1421–1422]] Suprime la resorción osteoclástica y reduce la reabsorción renal de calcio y fosfato. [[K7 s. 1422]] La tabla de K7 señala además la supresión de la reabsorción de fosfato y el aumento de la excreción urinaria de sodio y calcio. [[K7 s. 1422]]</dd>
<dt>Vitamina D activa</dt><dd>Se une al receptor de la vitamina D del núcleo y regula la expresión de determinados genes. [[K7 s. 1422]] Favorece el crecimiento y la remodelación del hueso, contribuye al equilibrio del calcio y el fosfato y aumenta la absorción intestinal de calcio. [[K7 s. 1422]] La tabla de K7 indica que su efecto reductor de la reabsorción renal de calcio es probablemente menos importante que el de la PTH. [[K7 s. 1422]]</dd></dl>
<p><b>Déficit.</b> Si a una ingesta alimentaria insuficiente se suma la falta de luz solar, aparecen raquitismo en los niños y osteomalacia en los adultos. [[K7 s. 1426]] Los niveles bajos son más frecuentes en los ancianos, en quienes viven en latitudes altas del hemisferio norte y en las personas demasiado frágiles o enfermas para salir al exterior. [[K7 s. 1426]]</p>
<p><b>Límite de la evidencia.</b> La vitamina D interviene en la inmunidad, pero los detalles de este papel y el efecto de la suplementación sobre la competencia inmunitaria son inciertos. [[K7 s. 1422]] Aunque se asocian muchas enfermedades con niveles bajos, no está claro si la relación es causal, a partir de qué umbral es imprescindible la reposición, cuál es el mejor método ni si la reposición mejora los resultados clínicos. [[K7 s. 1426]] En el paciente quirúrgico la evidencia es aún más incierta. [[K7 s. 1426]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-yuksek"><h2>Hiperparatiroidismo e hipercalcemia</h2>
<p class="intro">El calcio sérico elevado explica casi todos los hallazgos clínicos del hiperparatiroidismo, y la elección del tratamiento la determina la causa subyacente. [[K7 s. 1423]]</p>
${kl14bSekil('yuksek','Aumento de PTH e hipercalcemia asociada a tumores')}
<p>Un tumor poco frecuente situado fuera de las paratiroides que produce PTH causa hiperparatiroidismo ectópico. [[K7 s. 1423]] Las metástasis óseas de tumores sólidos, la intoxicación por vitamina D, el síndrome de leche y alcalinos, el litio, la sarcoidosis y la inmovilización prolongada son causas más raras de hipercalcemia. [[K7 s. 1423]]</p>
<h3>Manifestaciones de la hipercalcemia por órganos</h3><ul>
<li><b>Corazón.</b> Pueden observarse hipertensión, arritmias ventriculares, QT corto y onda T ancha en el ECG. [[K7 s. 1423]] Si el calcio sérico supera los 16 mg/dL, el QT, por el contrario, puede prolongarse. [[K7 s. 1424]]</li>
<li><b>Riñón.</b> Pueden aparecer defecto de concentración de la orina, poliuria, polidipsia, deshidratación, cálculos, acidosis metabólica hiperclorémica e insuficiencia renal. [[K7 s. 1423]]</li>
<li><b>Aparato digestivo.</b> Pueden desarrollarse estreñimiento, náuseas, vómitos, anorexia, pancreatitis y úlcera péptica. [[K7 s. 1423–1424]]</li>
<li><b>Músculo, hueso y conciencia.</b> Además de la debilidad muscular y la osteoporosis, pueden observarse síndrome confusional agudo, psicosis y coma. [[K7 s. 1424]]</li></ul>
<h3>Antes y durante la anestesia</h3><ol>
<li>En la hipercalcemia por hiperparatiroidismo, la hidratación con suero salino isotónico y la diuresis favorecida por la furosemida suelen reducir el calcio por debajo de 14 mg/dL (7 mEq/L o 3,5 mmol/L). [[K7 s. 1424]]</li>
<li>En la hipercalcemia maligna pueden ser necesarios pamidronato o etidronato por vía IV. [[K7 s. 1424]] Si estos bisfosfonatos son insuficientes o están contraindicados, pueden hacer falta plicamicina (mitramicina), glucocorticoides, calcitonina o diálisis. [[K7 s. 1424]]</li>
<li>Evite la hipoventilación, porque la acidosis aumenta el calcio ionizado y el calcio elevado puede provocar arritmias. [[K7 s. 1424]] En el paciente con debilidad muscular debida al efecto del calcio en la unión neuromuscular, la respuesta a los bloqueantes neuromusculares puede estar alterada. [[K7 s. 1424]]</li>
<li>En la osteoporosis agravada por el hiperparatiroidismo, tenga en cuenta el riesgo de fractura vertebral y de huesos largos al posicionar y trasladar al paciente y durante las maniobras anestésicas. [[K7 s. 1424]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl14b-dusuk"><h2>Hipoparatiroidismo e hipocalcemia</h2>
<p class="intro">El hipoparatiroidismo se debe sobre todo al déficit de PTH tras una paratiroidectomía, y el descenso de la calcemia causa los síntomas. [[K7 s. 1425]] La tetania es el hallazgo clásico de presentación de la hipocalcemia. [[K7 s. 1425]]</p>
${kl14bSekil('trousseau','Signo de Trousseau: del manguito a la mano')}
<p><b>Dos signos a pie de cama.</b> En el signo de Trousseau, inflar el manguito del brazo por encima de la presión sistólica durante 3 min provoca espasmo carpiano. [[K7 s. 1425]] En el signo de Chvostek, un golpe suave sobre el nervio facial produce una contracción dolorosa de los músculos de la cara. [[K7 s. 1425]]</p>
<ul><li><b>Distinga la causa.</b> La insuficiencia renal, la hipomagnesemia, el déficit de vitamina D o la pancreatitis aguda también pueden causar hipocalcemia. [[K7 s. 1425]] Una caída de 1 g/dL de albúmina reduce el calcio total en 0,8 mg/dL, pero la hipoalbuminemia por sí sola no modifica el calcio ionizado efectivo. [[K7 s. 1425]]</li>
<li><b>Corazón.</b> Pueden observarse prolongación del QT, hipotensión e insuficiencia cardiaca congestiva. [[K7 s. 1425]]</li>
<li><b>Sistema nervioso.</b> El aumento de la excitabilidad neuromuscular puede manifestarse con laringospasmo, estridor inspiratorio, tetania y convulsiones. [[K7 s. 1425]] También pueden observarse parestesias periorales, demencia, depresión y psicosis. [[K7 s. 1425]]</li></ul>
${kl14bSekil('albumin','¿Cuánto modifica el calcio total la caída de la albúmina?')}
<h3>¿Qué descenso exige actuar?</h3><ul>
<li>En la hipocalcemia sintomática se utilizan sales de calcio por vía intravenosa. [[K7 s. 1425]] Si la hipocalcemia grave tiene manifestaciones cardiacas, el calcio sérico debe normalizarse sin falta. [[K7 s. 1426]]</li>
<li>Tras la circulación extracorpórea o una infusión de albúmina es frecuente una hipocalcemia leve. [[K7 s. 1425]] En muchos adultos la hemodinámica no se ve afectada y el eje PTH–vitamina D normaliza el calcio ionizado, por lo que puede no ser necesario tratar. [[K7 s. 1425]]</li>
<li>La alcalosis producida por la hiperventilación o por el bicarbonato sódico reduce aún más el calcio ionizado. [[K7 s. 1426]] Aunque los hemoderivados citratados no suelen reducir de forma marcada el calcio, deben administrarse con cautela en el paciente con hipocalcemia previa. [[K7 s. 1426]]</li>
<li>La albúmina fija el calcio y disminuye la fracción ionizada; por ello evite los bolos de albúmina y tenga presente la posibilidad de coagulopatía debida a la hipocalcemia. [[K7 s. 1426]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="kl14b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl14b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Presentación del caso</b><p>Un paciente hipertiroideo desarrolla tras la operación hiperpirexia, taquicardia, agitación e hipotensión. [[K7 s. 1418]] ¿Qué diagnóstico plantea y cómo ordenaría el tratamiento?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Pienso en una tormenta tiroidea; aunque suele comenzar 6–24 h después de la intervención, también puede iniciarse durante la cirugía. [[K7 s. 1418]] La rigidez, la creatina cinasa elevada y la acidosis marcada apoyan una hipertermia maligna. [[K7 s. 1418]]</li>
<li>Bajo vigilancia estrecha, administro líquidos y aplico medidas de enfriamiento. Con esmolol IV intento reducir la frecuencia cardiaca a menos de 100 lpm. [[K7 s. 1418]]</li>
<li>Administro propiltiouracilo, 250–500 mg cada 6 h por vía oral o por sonda nasogástrica, y a continuación 1 g de yoduro sódico IV a lo largo de 12 h. [[K7 s. 1418]]</li>
<li>Ante una posible supresión suprarrenal, administro hidrocortisona (100–200 mg cada 8 h) o un equivalente, y trato los desencadenantes como la infección. [[K7 s. 1418]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje en dos recuadros la síntesis y la liberación en la glándula tiroides, sitúe el propiltiouracilo y el yoduro en sus dianas y explique el orden de administración. [[K7 s. 1417–1418]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> Si tras una tiroidectomía un hematoma comprime la vía aérea, ¿cuál es su primera actuación? [[K7 s. 1419]] ¿Qué lesiones nerviosas sugieren la disfonía y la afonía? [[K7 s. 1418–1419]] Si aparecen tetania y QT prolongado, ¿qué electrolito corrige? [[K7 s. 1425–1426]]</div></section>
<section class="wrap blk ders-sec" id="kl14b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el hipertiroidismo, antes de una intervención electiva espere a que la T₃ y la T₄ sean normales y desaparezca la taquicardia en reposo. [[K7 s. 1417]]</li>
<li>En la tormenta tiroidea, mientras controla la circulación y la temperatura, administre el propiltiouracilo antes que el yoduro. [[K7 s. 1418]]</li>
<li>Ante un hematoma compresivo tras la tiroidectomía, abra la herida y evacue el coágulo; después reevalúe la necesidad de intubación. [[K7 s. 1419]]</li>
<li>En el hipotiroidismo grave, la depresión respiratoria, la hipotermia y la hipotensión condicionan el plan anestésico. [[K7 s. 1420–1421]]</li>
<li>En la hipercalcemia, la acidosis por hipoventilación eleva el calcio ionizado; en la hipocalcemia, la alcalosis reduce aún más el calcio efectivo. [[K7 s. 1424]] [[K7 s. 1426]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="14b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/14a">← Diabetes mellitus: manejo perioperatorio de la glucemia</a><a href="#/dersler/klinik/14c">Siguiente: Enfermedades suprarrenales (feocromocitoma, Cushing, Addison), obesidad mórbida y carcinoide →</a></nav></section>`
};
