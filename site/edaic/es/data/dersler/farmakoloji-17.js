VERI.sorular = VERI.sorular || {};
VERI.sorular['far17-1'] = {
  no: 1, kok: 'Sistema renina-angiotensina y su bloqueo', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 269–273]]',
  onermeler: [
    { t: 'La disminución de sodio en la mácula densa suprime la liberación de renina.', d: false, n: 'Falso. Cuando el sodio disminuye en la mácula densa, se estimula la liberación de renina. [[K3 s. 269]]' },
    { t: 'La ECA inactiva la bradicinina.', d: true, n: 'Verdadero. La ECA forma angiotensina II y también degrada la bradicinina. [[K3 s. 269]]' },
    { t: 'El ramipril reduce la precarga más que la poscarga.', d: false, n: 'Falso. El descenso de la poscarga es mayor. [[K3 s. 271]]' },
    { t: 'El losartán aumenta la liberación de renina mediante el bloqueo de AT₁.', d: true, n: 'Verdadero. Se suprime la retroalimentación negativa de la angiotensina II sobre la renina. [[K3 s. 272]]' },
    { t: 'El lisinopril es un profármaco que se activa en el hígado.', d: false, n: 'Falso. El lisinopril es activo y se elimina por la orina sin metabolizarse. [[K3 s. 271]]' },
  ],
};
VERI.sorular['far17-2'] = {
  no: 2, kok: 'Síntesis, recaptación y liberación en la terminación nerviosa adrenérgica', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 273–274]]',
  onermeler: [
    { t: 'La captación 1 es el principal mecanismo que pone fin al efecto de la noradrenalina.', d: true, n: 'Verdadero. El transportador de alta afinidad devuelve la noradrenalina a la terminal nerviosa. [[K3 s. 273]]' },
    { t: 'Los antidepresivos tricíclicos facilitan la entrada de guanetidina en la neurona.', d: false, n: 'Falso. Al bloquear la captación 1, impiden la entrada de guanetidina. [[K3 s. 274]]' },
    { t: 'La guanetidina no modifica la secreción de catecolaminas de la médula suprarrenal.', d: true, n: 'Verdadero. El bloqueo de la liberación ocurre en la terminal nerviosa adrenérgica. [[K3 s. 274]]' },
    { t: 'La guanetidina atraviesa la barrera hematoencefálica.', d: false, n: 'Falso. La guanetidina no atraviesa esta barrera. [[K3 s. 274]]' },
    { t: 'La metirosina inhibe de forma competitiva la tirosina hidroxilasa.', d: true, n: 'Verdadero. Por esta vía puede impedir la síntesis de catecolaminas. [[K3 s. 274]]' },
  ],
};
VERI.sorular['far17-3'] = {
  no: 3, kok: 'Fármacos de acción central y antagonismo α₂', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 275–277]]',
  onermeler: [
    { t: 'La metildopa da lugar a valores falsamente elevados de ácido vanilmandélico en orina.', d: false, n: 'Falso. La medición de catecolaminas puede resultar falsamente elevada; la medición de ácido vanilmandélico no se ve afectada. [[K3 s. 275]]' },
    { t: 'La clonidina deprime la conducción en el nodo auriculoventricular.', d: true, n: 'Verdadero. El intervalo PR se alarga. [[K3 s. 276]]' },
    { t: 'La señal α₂ de la clonidina reduce el AMPc intracelular.', d: true, n: 'Verdadero. El receptor se acopla a Gi y también se activan los canales de potasio. [[K3 s. 276]]' },
    { t: 'Aunque la clonidina suprime la liberación de insulina, la glucemia rara vez aumenta.', d: true, n: 'Verdadero. La disminución de la liberación de insulina no suele acompañarse de un aumento de la glucemia. [[K3 s. 277]]' },
    { t: 'El atipamezol revierte la sedación asociada a la dexmedetomidina.', d: true, n: 'Verdadero. Este antagonista α₂ selectivo, que pasa al cerebro, revierte también la analgesia. [[K3 s. 277]]' },
  ],
};

const A17_NAV = [
  ['raas', 'Renina y angiotensina'], ['ace', 'Inhibidores de la ECA'], ['ara', 'Losartán'],
  ['nor', 'Neurona adrenérgica'], ['metil', 'Metildopa'], ['klon', 'Clonidina y atipamezol'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/17'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 17', baslik: 'Antihipertensivos',
  lede: 'Para reducir la presión arterial se puede impedir la formación o la acción de la angiotensina II, reducir la liberación de noradrenalina en la terminación nerviosa adrenérgica o disminuir la actividad simpática eferente central. [[K3 s. 270–276]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A17_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a17-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a17-raas">
<h2>Señal del sistema renina-angiotensina del riñón al vaso sanguíneo</h2>
<p class="intro">La liberación de renina se inicia cuando disminuye la perfusión renal, baja la concentración de Na⁺ en la mácula densa o se produce estimulación simpática renal a través de los receptores β₁. [[K3 s. 269]]</p>
<div class="viz"><div class="viz-head"><h3>De la renina a la retroalimentación</h3></div><div data-viz="a17_raas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Conversión y retroalimentación esquemáticas/cualitativas. [[K3 s. 269–270]]</p></div>
<h3>¿Qué célula libera la renina?</h3>
<ul><li><b>Las células yuxtaglomerulares</b> se sitúan en la pared de la arteriola aferente que entra en el glomérulo y reciben inervación simpática. [[K3 s. 269]] Convierten la prorrenina en renina, una proteasa ácida, antes de liberar esta última a la circulación sistémica. [[K3 s. 269]]</li>
<li><b>La mácula densa</b> se encuentra en la misma nefrona, al comienzo del túbulo contorneado distal, junto a las células yuxtaglomerulares. [[K3 s. 269]]</li>
<li><b>Las células lacis agranulares</b> están junto al glomérulo, entre las arteriolas aferente y eferente. [[K3 s. 269]]</li></ul>
<p>La semivida de la renina es de 80 min. [[K3 s. 269]] Su sustrato, el angiotensinógeno, se sintetiza en el hígado y circula en la fracción de α₂-globulinas del plasma. [[K3 s. 269]] El riñón y el hígado degradan la angiotensina II en metabolitos inactivos y en angiotensina III, parcialmente activa. [[K3 s. 269]]</p>
<h3>Efectos de la angiotensina II</h3>
<ul><li><b>Vaso y nervio.</b> La angiotensina II tiene más afinidad por el receptor AT₁, acoplado a una proteína G, que por el otro receptor, el AT₂. [[K3 s. 269]] Su efecto vasoconstrictor es unas cinco veces mayor que el de la noradrenalina; actúa directamente sobre la arteriola e indirectamente por mecanismos centrales. [[K3 s. 269]] Activa el sistema simpático e impide la recaptación de noradrenalina hacia la terminación nerviosa (captación 1). [[K3 s. 269]]</li>
<li><b>Sistema nervioso central y riñón.</b> Aumentan la sed y la liberación de ADH y ACTH, y disminuye la tasa de filtración glomerular. [[K3 s. 270]]</li>
<li><b>Dianas farmacológicas.</b> Los inhibidores de la ECA y los antagonistas del receptor de angiotensina II se utilizan ampliamente en la hipertensión. [[K3 s. 270]] La reducción de la liberación de renina inducida por la estimulación simpática contribuye al efecto antihipertensivo de los β-bloqueantes. [[K3 s. 270]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a17-ace">
<h2>Inhibidores de la ECA y perfusión renal</h2>
<p class="intro">El ramiprilato, producto activo del ramipril, inhibe de forma competitiva la ECA, con lo que se impiden la formación de angiotensina II y sus efectos. [[K3 s. 271]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo influye la perfusión renal en la respuesta al ramipril?</h3></div><div data-viz="a17_perfuzyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Respuesta renal esquemática/cualitativa. [[K3 s. 271]]</p></div>
<p>En la insuficiencia cardíaca de cualquier grado y en el infarto de miocardio con disfunción ventricular izquierda, los inhibidores de la ECA mejoran el pronóstico. [[K3 s. 270]] En la hipertensión se utilizan sobre todo en diabéticos insulinodependientes con nefropatía. [[K3 s. 270]] En los pacientes de raza negra la hipertensión es relativamente resistente y puede ser necesario añadir un diurético. [[K3 s. 270]]</p>
<p>Mientras que la mayoría de los fármacos se mantienen en el período perioperatorio, los inhibidores de la ECA y los antagonistas del receptor de angiotensina II se suspenden con frecuencia, porque aumenta la incidencia de hipotensión. [[K3 s. 270]]</p>
<h3>Efectos similares, cinética distinta</h3>
<table class="a17-kinetik"><thead><tr><th scope="col">Grupo y fármaco</th><th scope="col">Activación y eliminación</th></tr></thead><tbody>
<tr><th scope="row">1 · Captopril</th><td>Es un fármaco activo; el libro clasifica también sus metabolitos como activos. [[K3 s. 270]]</td></tr>
<tr><th scope="row">2 · Ramipril</th><td>El profármaco se absorbe con rapidez en el intestino y las esterasas hepáticas lo convierten casi por completo en ramiprilato, el diácido activo. [[K3 s. 271–272]] La biodisponibilidad oral del ramiprilato es del 50%. [[K3 s. 272]] A dosis altas la ECA se satura; la semivida es de unas 15 h y es más larga a dosis bajas. [[K3 s. 272]] La eliminación principal es renal y se altera en la insuficiencia renal. [[K3 s. 272]]</td></tr>
<tr><th scope="row">2 · Enalapril</th><td>El profármaco oral se hidroliza en el hígado y el riñón al diácido activo enalaprilato, que puede administrarse por vía intravenosa. [[K3 s. 271–272]] La semivida de eliminación, de 4–8 h, asciende a 11 h en el tratamiento prolongado; el efecto dura unas 20 h. [[K3 s. 272]]</td></tr>
<tr><th scope="row">3 · Lisinopril</th><td>Se administra en forma activa y se elimina por la orina sin metabolizarse. [[K3 s. 271]]</td></tr></tbody></table>
<div class="note"><b>Nota del Atlas.</b> El libro considera activos los metabolitos del captopril. Sus principales metabolitos disulfuro son inactivos.</div>
<h3>Al iniciar el ramipril</h3>
<p>Los comprimidos son de 1,25–10 mg; se comienza con 1,25 mg y la dosis se aumenta según la indicación. [[K3 s. 271]] Como al principio puede aparecer hipotensión transitoria, el tratamiento puede iniciarse bajo supervisión especializada. [[K3 s. 271]]</p>
<ul><li><b>Circulación.</b> La resistencia vascular sistémica disminuye de forma marcada y la presión desciende. [[K3 s. 271]] La poscarga disminuye más que la precarga y, sobre todo en la insuficiencia cardíaca, el gasto cardíaco puede aumentar. [[K3 s. 271]] El barorreflejo se conserva; la frecuencia cardíaca suele mantenerse estable, aunque puede aumentar. [[K3 s. 271]]</li>
<li><b>Riñón.</b> La estenosis bilateral de la arteria renal y la estenosis de la arteria de un único riñón funcionante son contraindicaciones. [[K3 s. 271]]</li>
<li><b>Metabolismo.</b> Al disminuir la aldosterona se altera la retroalimentación negativa y sube la renina. [[K3 s. 271]] Pueden aparecer hiperpotasemia y aumento de urea y creatinina, incluso con una pérdida leve de función renal. [[K3 s. 271]]</li>
<li><b>Interacciones.</b> Por el riesgo de hiperpotasemia, no debe combinarse con diuréticos ahorradores de potasio. [[K3 s. 271]] Se ha descrito hipoglucemia inexplicada en la diabetes de tipo I y II; estos efectos suelen atenuarse al continuar el tratamiento. [[K3 s. 271]] Los antiinflamatorios no esteroideos reducen el efecto antihipertensivo y pueden desencadenar insuficiencia renal. [[K3 s. 271]]</li>
<li><b>Tolerancia.</b> La acumulación de bradicinina puede explicar la tos seca persistente. [[K3 s. 271]] El angioedema (0,2%), la agranulocitosis y la trombocitopenia son raros pero graves. [[K3 s. 271]] La pérdida del gusto, el exantema, el prurito, la fiebre y las úlceras aftosas son más frecuentes, sobre todo a dosis altas o con alteración de la función renal. [[K3 s. 271–272]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a17-ara">
<h2>Losartán y bloqueo de AT₁</h2>
<p class="intro">El losartán se utiliza en pacientes hipertensos que no toleran la tos seca causada por los inhibidores de la ECA. [[K3 s. 272]]</p>
<div class="viz"><div class="viz-head"><h3>Dos dianas farmacológicas en el mismo sistema</h3></div><div data-viz="a17_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Comparación esquemática/cualitativa de las dianas. [[K3 s. 271–273]]</p></div>
<p>El losartán bloquea de forma selectiva el AT₁ en todo el organismo. [[K3 s. 272]] Al suprimirse la retroalimentación negativa sobre la renina, suben la renina y la angiotensina II, pero el bloqueo generalizado de AT₁ limita el efecto de ese aumento. [[K3 s. 272]]</p>
<ul><li><b>Comparación.</b> Como otras vías ajenas a la ECA también pueden formar angiotensina II, el bloqueo de AT₁ es el que previene de forma más selectiva sus efectos adversos en la insuficiencia cardíaca y la hipertensión. [[K3 s. 273]] Se preserva el AT₂, que podría ser cardioprotector. [[K3 s. 273]] Los efectos son en general similares a los de los inhibidores de la ECA, pero la tos y el angioedema son mucho menos frecuentes y el cumplimiento es mejor. [[K3 s. 272–273]] Estas características pueden extender el uso de los antagonistas del receptor. [[K3 s. 273]]</li>
<li><b>Presentación.</b> Está disponible en comprimidos de 25–50 mg y también en combinación con hidroclorotiazida. [[K3 s. 272]] El embarazo y la estenosis bilateral de la arteria renal son contraindicaciones para ambos grupos. [[K3 s. 273]]</li>
<li><b>Activación.</b> El losartán, un imidazol sustituido, tiene una actividad limitada; su metabolito es hasta 40 veces más potente en el receptor, por lo que es en esencia un profármaco. [[K3 s. 272]] Tras una buena absorción intestinal, se produce un marcado efecto de primer paso, y se forman el ácido carboxílico activo, de acción no competitiva, y varios metabolitos inactivos. [[K3 s. 273]]</li>
<li><b>Distribución y eliminación.</b> La biodisponibilidad oral es del 30% y la unión a proteínas plasmáticas del 99%. [[K3 s. 273]] Las semividas de eliminación son de 2 h para el losartán y de 7 h para el metabolito activo. [[K3 s. 273]] Menos del 10% pasa a la orina activo e inalterado; los metabolitos inactivos se eliminan por la bilis y la orina. [[K3 s. 273]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a17-nor">
<h2>Dos dianas en la terminación nerviosa adrenérgica</h2>
<p class="intro">La guanetidina bloquea la liberación de noradrenalina, mientras que la metirosina puede reducir la síntesis de catecolaminas. [[K3 s. 273–274]]</p>
<div class="viz"><div class="viz-head"><h3>Las tres fases de la guanetidina intravenosa</h3></div><div data-viz="a17_guan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Respuesta de la presión esquemática/cualitativa. [[K3 s. 274]]</p></div>
<p>La noradrenalina, sintetizada a partir de la tirosina en la terminación nerviosa, se almacena en vesículas, se libera a la hendidura sináptica y actúa sobre los adrenorreceptores. [[K3 s. 273]]</p>
<dl class="a17-karsilastir"><dt>Captación 1 · hacia la neurona</dt><dd>El principal mecanismo que pone fin al efecto de la noradrenalina es la recaptación de alta afinidad. [[K3 s. 273]] La noradrenalina vuelve a transportarse a las vesículas y una parte de la que queda en el citoplasma puede desaminarse por la MAO. [[K3 s. 273]]</dd>
<dt>Captación 2 · fuera de la neurona</dt><dd>Los tejidos extraneuronales, incluido el hígado, captan la noradrenalina que pasa a la circulación por difusión, y la catecol-O-metiltransferasa (COMT) la metaboliza. [[K3 s. 273]]</dd></dl>
<h3>Guanetidina</h3>
<ul><li><b>Presentación y uso.</b> Existen comprimidos y una solución inyectable incolora de 10 mg.ml⁻¹. [[K3 s. 273]] Cuando se usaba como antihipertensivo, se empezaba con 10 mg.día⁻¹ y se aumentaba la dosis hasta alcanzar una dosis de mantenimiento de 30–50 mg.día⁻¹. [[K3 s. 273]] El libro limita su uso actual al dolor crónico de mediación simpática; en el bloqueo regional intravenoso se administran 20 mg y el bloqueo suele repetirse. [[K3 s. 273–274]]</li>
<li><b>Vía de administración.</b> La guanetidina entra en la neurona por captación 1. [[K3 s. 274]] Por vía oral, el efecto comienza mucho más lentamente, por lo que no se observan las tres fases. La secreción de catecolaminas en la médula suprarrenal no cambia. [[K3 s. 274]]</li>
<li><b>Efectos no deseados.</b> El efecto básico es la hipotensión; como se bloquea la respuesta simpática compensadora, la hipotensión postural es frecuente. [[K3 s. 274]] Pueden aparecer retención de líquidos y edema; la diarrea es frecuente y puede no producirse la eyaculación. [[K3 s. 274]]</li>
<li><b>Interacciones.</b> Los antidepresivos tricíclicos y la cocaína bloquean la captación 1; antagonizan el efecto de la guanetidina al impedir que entre en la neurona y altere las reservas de noradrenalina. [[K3 s. 274]] Con el uso prolongado, la regulación al alza de los adrenorreceptores genera una marcada sensibilidad a las aminas simpaticomiméticas de acción directa. [[K3 s. 274]]</li>
<li><b>Cinética.</b> La absorción oral es variable e incompleta y, tras el primer paso hepático, la biodisponibilidad es del 50%. [[K3 s. 274]] No se une a proteínas plasmáticas y no atraviesa la barrera hematoencefálica. [[K3 s. 274]] La semivida de eliminación es de varios días; se metaboliza en el hígado y tanto el fármaco inalterado como los metabolitos se eliminan por la orina. [[K3 s. 274]]</li></ul>
<h3>Metirosina</h3>
<p>Inhibe de forma competitiva la tirosina hidroxilasa y su uso se limita al control de la hipertensión causada por feocromocitoma. [[K3 s. 274]] Pueden aparecer diarrea intensa, sedación, efectos extrapiramidales e hipersensibilidad. [[K3 s. 274]]</p>
</section>
<section class="wrap blk ders-sec" id="a17-metil">
<h2>Metildopa y retroalimentación negativa central</h2>
<p class="intro">El producto activo de la metildopa, formado en el cerebro, reduce el tono simpático, y descienden la resistencia vascular sistémica y la presión arterial. [[K3 s. 275]]</p>
<div class="viz"><div class="viz-head"><h3>Del paso al cerebro a la respuesta de la presión</h3></div><div data-viz="a17_metil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Efecto central esquemático/cualitativo. [[K3 s. 275]]</p></div>
<p>Se utiliza sobre todo en la hipertensión asociada al embarazo. Se administran 250 mg tres veces al día, hasta un máximo de 3 g.día⁻¹. [[K3 s. 275]] Los comprimidos recubiertos con película son de 125–500 mg y la suspensión oral de 50 mg.ml⁻¹. [[K3 s. 275]] El preparado intravenoso incoloro, de uso infrecuente, contiene 50 mg.ml⁻¹ y metabisulfito sódico como conservante. [[K3 s. 275]]</p>
<ul><li><b>Circulación.</b> El gasto cardíaco se conserva pese a la bradicardia relativa y a veces hay hipotensión postural. [[K3 s. 275]] En la suspensión brusca, la hipertensión de rebote es menos frecuente que con la clonidina. [[K3 s. 275]]</li>
<li><b>Sistema nervioso central.</b> La sedación es frecuente; los mareos, la depresión, las pesadillas y las náuseas son menos frecuentes. [[K3 s. 275]] Disminuye la concentración alveolar mínima (CAM) de los anestésicos volátiles. [[K3 s. 275]]</li>
<li><b>Sangre e inmunidad.</b> La prueba de Coombs directa es positiva en el 10–20%; la trombocitopenia y la leucopenia son raras. [[K3 s. 275]] Pueden aparecer anemia hemolítica autoinmune y miocarditis por hipersensibilidad. En las primeras semanas puede presentarse eosinofilia, a veces con fiebre. [[K3 s. 275]]</li>
<li><b>Orina e hígado.</b> Cuando el fármaco o sus metabolitos se degradan, la orina puede oscurecerse en contacto con el aire. [[K3 s. 275]] En el tratamiento prolongado puede alterarse la función hepática y se ha descrito necrosis hepática mortal. [[K3 s. 275]]</li>
<li><b>Medición.</b> La metildopa, que emite fluorescencia en las mismas longitudes de onda que las catecolaminas, puede dar lugar a valores falsamente elevados de catecolaminas en orina sin afectar a la medición de ácido vanilmandélico. [[K3 s. 275]]</li>
<li><b>Otros.</b> Pueden aparecer estreñimiento y ginecomastia. [[K3 s. 275]]</li>
<li><b>Cinética.</b> Con una absorción intestinal irregular, la biodisponibilidad oral es muy variable y el efecto se inicia lentamente. [[K3 s. 275]] En el primer paso hepático se forma O-sulfato, la unión a proteínas es inferior al 20% y cerca del 50% se elimina inalterado por la orina. [[K3 s. 275–276]]</li></ul>
<div class="note"><b>Nota del Atlas.</b> El libro resume la activación en una sola descarboxilación, pero primero se forma α-metildopamina y después la dopamina-β-hidroxilasa genera α-metilnoradrenalina. El libro atribuye la ginecomastia a la supresión de la prolactina, pero con metildopa la prolactina puede aumentar.</div>
</section>
<section class="wrap blk ders-sec" id="a17-klon">
<h2>Clonidina y atipamezol</h2>
<p class="intro">La afinidad de la clonidina por α₂ es 200 veces mayor que por α₁; algunos estudios describen este α-agonista como agonista parcial. [[K3 s. 276]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué cambia según el lugar de la estimulación α₂?</h3></div><div data-viz="a17_klon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Efectos centrales esquemáticos/cualitativos. [[K3 s. 276]]</p></div>
<p>El receptor α₂ se acopla a Gi, disminuye el AMPc intracelular y se abren los canales de K⁺. [[K3 s. 276]]</p>
<dl class="a17-karsilastir"><dt>Presentación</dt><dd>Hay comprimidos de 25–300 μg, solución inyectable incolora de 150 μg.ml⁻¹ y un parche transdérmico que alcanza el nivel terapéutico en 48 h. [[K3 s. 276]]</dd>
<dt>Uso</dt><dd>Hipertensión, dolor agudo y crónico, supresión de los síntomas de abstinencia de opioides y refuerzo de la sedación en el paciente crítico ventilado. [[K3 s. 276]]</dd></dl>
<h3>Respuesta circulatoria</h3>
<ul><li>Con la administración intravenosa, la presión puede subir primero por la estimulación α₁ periférica y luego desciende durante más tiempo. [[K3 s. 276]] Al aumentar la dosis crece la estimulación α₁ y se observa un efecto techo. [[K3 s. 276]]</li>
<li>Pese a la bradicardia, el gasto cardíaco se mantiene bien, el intervalo PR se prolonga y se deprime la conducción en el nodo auriculoventricular. [[K3 s. 276]] Como aumenta la sensibilidad del barorreflejo, con el mismo aumento de presión la frecuencia cardíaca es menor. [[K3 s. 276]]</li>
<li>Los efectos coronarios son complejos: la disminución del tono simpático y la liberación local de óxido nítrico pueden compensar la vasoconstricción directa. [[K3 s. 276]] Las respuestas cardiovasculares a los estímulos perioperatorios son más estables. [[K3 s. 276]]</li>
<li>Con la suspensión brusca de dosis altas, la hipertensión de rebote es más frecuente. [[K3 s. 276]] Se debe a la vasoconstricción periférica y al aumento de las catecolaminas plasmáticas; el β-bloqueo puede agravarla al dejar la vasoconstricción sin oposición. [[K3 s. 276]]</li></ul>
<div class="note"><b>Nota del Atlas.</b> Para la suspensión brusca, el libro escribe «más de 1,2 g.día⁻¹». Por un posible error de unidades, esta cifra no puede usarse como umbral validado ni como recomendación de dosis.</div>
<h3>Efectos centrales y de otros sistemas</h3>
<ul><li><b>Sedación.</b> La clonidina produce sedación y reduce la CAM de los agentes volátiles hasta un 50%; a dosis bajas es ansiolítica y a dosis altas, ansiógena. [[K3 s. 276]]</li>
<li><b>Analgesia.</b> La clonidina subaracnoidea y epidural proporciona analgesia prolongada sin bloqueo motor ni sensitivo y parece sinérgica con los opioides concomitantes. [[K3 s. 276]] A diferencia de los opioides, no causa depresión respiratoria marcada, y la administración intravenosa parece reducir la necesidad de opioides en el postoperatorio. [[K3 s. 276–277]]</li>
<li><b>Renal y endocrino.</b> Uno de los mecanismos propuestos para explicar la diuresis es la inhibición de la liberación de ADH. [[K3 s. 277]] Se suprimen la respuesta al estrés quirúrgico y la liberación de insulina, y la glucemia rara vez aumenta. [[K3 s. 277]]</li>
<li><b>Plaquetas.</b> Aunque tienen receptores α₂, a dosis terapéuticas la agregación no aumenta, y la simpatólisis impide la agregación estimulada por la adrenalina. [[K3 s. 277]]</li></ul>
<h3>Cinética y antagonismo</h3>
<p>La clonidina se absorbe con rapidez y casi por completo por vía oral, con una biodisponibilidad de alrededor del 100%. [[K3 s. 277]] La unión a proteínas es del 20%, el volumen de distribución de unos 2 l.kg⁻¹ y la semivida de eliminación de 9–18 h. [[K3 s. 277]] Cerca del 50% se convierte en el hígado en metabolitos inactivos y el resto se elimina inalterado por la orina; cuando la función renal está alterada debe reducirse la dosis. [[K3 s. 277]]</p>
<p>El <b>atipamezol</b> es un antagonista α₂ selectivo que atraviesa la barrera hematoencefálica y revierte la sedación y la analgesia de la clonidina y de la dexmedetomidina. [[K3 s. 277]] Que su semivida de eliminación (2 h) sea similar a la de la dexmedetomidina supone una ventaja clínica. [[K3 s. 277]]</p>
<p class="note plain">De los demás grupos de antihipertensivos, los diuréticos se tratan en el capítulo 22, los antagonistas de los adrenorreceptores en el capítulo 14 y los antagonistas de los canales de calcio en el capítulo 16. [[K3 s. 277]]</p>
</section>
<section class="wrap blk ders-sec" id="a17-p1">
<h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="far17-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far17-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far17-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a17-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Cómo compararía el ramipril con el losartán en la hipertensión? Partiendo de sus dianas, explique la tos seca, el riesgo renal y el abordaje perioperatorio.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>El ramiprilato inhibe de forma competitiva la ECA; el losartán bloquea el AT₁ y preserva el AT₂. [[K3 s. 271–273]]</li>
<li>La acumulación de bradicinina por la inhibición de la ECA puede explicar la tos seca; con el losartán se mantiene la degradación de bradicinina. [[K3 s. 271–272]]</li>
<li>Si la perfusión es baja, el mantenimiento de la presión en la arteriola eferente depende de la angiotensina II, y la pérdida de este apoyo puede llevar a insuficiencia renal. [[K3 s. 271]] La estenosis bilateral de la arteria renal es una contraindicación para ambos fármacos. [[K3 s. 273]]</li>
<li>Como aumenta la incidencia de hipotensión perioperatoria, ambos grupos se suspenden con frecuencia. [[K3 s. 270]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje la vía del angiotensinógeno al AT₁ y la rama de la bradicinina de la ECA, y señale las dianas de los dos fármacos. [[K3 s. 269–273]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué sube la renina con losartán? [[K3 s. 272]] ¿Qué riesgo supone un diurético ahorrador de potasio con ramipril? [[K3 s. 271]] ¿Cómo puede afectar a la presión la suspensión brusca de la clonidina? [[K3 s. 276]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a17-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>La ECA forma angiotensina II e inactiva la bradicinina; el losartán bloquea el AT₁. [[K3 s. 269]] [[K3 s. 272]]</li>
<li>Con ramipril la poscarga disminuye más que la precarga; con perfusión renal baja se pierde el apoyo de la arteriola eferente. [[K3 s. 271]]</li>
<li>La entrada de guanetidina en la neurona depende de la captación 1; la metirosina inhibe la tirosina hidroxilasa. [[K3 s. 274]]</li>
<li>La metildopa y la clonidina reducen el tono simpático central; el efecto espinal de la clonidina contribuye a la analgesia. [[K3 s. 275–276]]</li>
<li>El atipamezol revierte los efectos sedantes y analgésicos de la clonidina y de la dexmedetomidina. [[K3 s. 277]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="17"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/16b">← 16b · Antagonistas de los canales de calcio y otros vasodilatadores</a><a href="#/dersler/farmakoloji/18a">Siguiente: 18a · Hipnóticos y ansiolíticos →</a></nav>
</section>`,
};
