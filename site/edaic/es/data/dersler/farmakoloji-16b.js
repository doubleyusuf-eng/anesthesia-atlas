VERI.sorular = VERI.sorular || {};
VERI.sorular['far16b-1'] = {
  no: 1, kok: 'Canales de calcio y sus antagonistas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 262–264]]',
  onermeler: [
    { t: 'Los canales de tipo T se encuentran en el miocardio ventricular.', d: false, n: 'Falso. Los canales de tipo T se encuentran en el nódulo SA y en algunos músculos lisos vasculares, no en el miocardio ventricular. [[K3 s. 262]]' },
    { t: 'El isómero L del verapamilo muestra afinidad por los canales de calcio nodales.', d: true, n: 'Verdadero. El bloqueo de los canales de calcio por el isómero L es especialmente marcado en los nódulos SA y AV. [[K3 s. 262]]' },
    { t: 'El nifedipino reduce el flujo sanguíneo coronario.', d: false, n: 'Falso. La disminución del tono de las arterias coronarias aumenta el flujo. [[K3 s. 263]]' },
    { t: 'El nimodipino puede atravesar la barrera hematoencefálica.', d: true, n: 'Verdadero. Es más liposoluble que el nifedipino. [[K3 s. 264]]' },
    { t: 'El diltiazem acorta el tiempo de conducción AV.', d: false, n: 'Falso. El tiempo se alarga, aunque este efecto es más débil que con el verapamilo. [[K3 s. 264]]' }
  ]
};
VERI.sorular['far16b-2'] = {
  no: 2, kok: 'Hidralazina, minoxidil y diazóxido', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 265–267]]',
  onermeler: [
    { t: 'Con la hidralazina, el flujo sanguíneo renal aumenta mientras que la diuresis puede disminuir.', d: true, n: 'Verdadero. Aunque el flujo aumente, son frecuentes la retención de líquidos, el edema y la disminución de la diuresis. [[K3 s. 265]]' },
    { t: 'En los acetiladores rápidos, la semivida de la hidralazina puede descender a 45 min.', d: true, n: 'Verdadero. El tiempo, normalmente de 2–3 h, puede acortarse en los acetiladores rápidos. [[K3 s. 265]]' },
    { t: 'El efecto hipotensor del minoxidil está limitado por su semivida plasmática.', d: false, n: 'Falso. Con una semivida de 3 h, el efecto sobre la presión puede durar 3 días. [[K3 s. 266]]' },
    { t: 'El diazóxido aumenta la secreción de insulina.', d: false, n: 'Falso. Suprime la secreción de insulina y aumenta la liberación de catecolaminas. [[K3 s. 266]]' },
    { t: 'El efecto hiperglucemiante del diazóxido dura más que su efecto hipotensor.', d: true, n: 'Verdadero. Estas duraciones son de aproximadamente 8 y 5 h, respectivamente. [[K3 s. 267]]' }
  ]
};
VERI.sorular['far16b-3'] = {
  no: 3, kok: 'Sildenafilo y bosentán en la hipertensión arterial pulmonar', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 267]]',
  onermeler: [
    { t: 'El bosentán bloquea únicamente el receptor A de la endotelina.', d: false, n: 'Falso. Antagoniza los subtipos A y B. [[K3 s. 267]]' },
    { t: 'Con el uso continuado de bosentán, la concentración plasmática disminuye.', d: true, n: 'Verdadero. Al inducir su propio metabolismo, reduce la concentración un 50%. [[K3 s. 267]]' },
    { t: 'El metabolito N-desmetilado del sildenafilo es activo.', d: true, n: 'Verdadero. Su contribución al efecto total es de aproximadamente el 35%. [[K3 s. 267]]' },
    { t: 'El volumen de distribución del sildenafilo es de 100 litros.', d: true, n: 'Verdadero. El volumen de distribución del sildenafilo es de 100 litros y su unión a proteínas plasmáticas es del 95%. [[K3 s. 267]]' },
    { t: 'El bosentán también reduce la resistencia vascular sistémica.', d: true, n: 'Verdadero. Las resistencias pulmonar y sistémica disminuyen sin que aumente la frecuencia cardiaca. [[K3 s. 267]]' }
  ]
};

const A16B_NAV = [['kanal','Canales'],['kalp','Corazón y vasos'],['arter','Arteriolas'],['pulmoner','Circulación pulmonar'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/16b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 16 · Lección 16b',
  baslik: 'Antagonistas de los canales de calcio y otros vasodilatadores',
  lede: 'De los fármacos que bloquean el mismo canal de tipo L, uno puede reducir la frecuencia cardiaca y otro provocar taquicardia refleja. [[K3 s. 262–263]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A16B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a16b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a16b-kanal">
<h2>¿Qué canal de calcio?</h2>
<p class="intro">Aunque sus estructuras químicas son distintas, todos los antagonistas del calcio bloquean de forma selectiva la entrada de Ca²⁺ por el canal de tipo L. [[K3 s. 262]]</p>
<div class="viz"><div class="viz-head"><h3>¿En qué canal detiene el antagonista la entrada de Ca²⁺?</h3></div><div data-viz="a16b_kanal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 262]]</p></div>
<p>El canal de tipo L es frecuente en el sistema cardiovascular y está regulado por una proteína cinasa dependiente del AMPc. [[K3 s. 262]] Los canales de tipo T, N y P no se ven afectados por estos fármacos. [[K3 s. 262]]</p>
<ul class="ozet">
<li><b>Clase I · Fenilalquilaminas.</b> Verapamilo. [[K3 s. 263]]</li>
<li><b>Clase II · Dihidropiridinas.</b> Nifedipino, amlodipino y nimodipina. [[K3 s. 263]]</li>
<li><b>Clase III · Benzotiazepinas.</b> Diltiazem. [[K3 s. 263]]</li>
</ul>
<p>Todos son útiles en la hipertensión esencial. [[K3 s. 262]] Su afinidad por el miocardio, el tejido nodal y el músculo liso vascular es diferente, por lo que algunos resultan especialmente útiles en la angina o en las arritmias. [[K3 s. 262]]</p>
</section>
<section class="wrap blk ders-sec" id="a16b-kalp">
<h2>¿Cómo responde el corazón cuando baja la presión?</h2>
<p class="intro">El verapamilo, el nifedipino y el diltiazem reducen la presión arterial, pero sus efectos sobre la conducción, la contracción y el tono arterial son distintos. [[K3 s. 262–264]]</p>
<table class="tbl a16b-etkiler"><caption>Efectos cardiovasculares · Tabla 16.2 [[K3 s. 263]]</caption>
<thead><tr><th>Efecto</th><th>Verapamilo</th><th>Nifedipino</th><th>Diltiazem</th></tr></thead><tbody>
<tr><th>Presión arterial</th><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><th>Frecuencia cardiaca</th><td>↓</td><td>→ / ↑</td><td>↓</td></tr>
<tr><th>Tiempo de conducción AV</th><td>↑</td><td>→ / ↑</td><td>↑</td></tr>
<tr><th>Contractilidad miocárdica</th><td>↓↓</td><td>→ / ↑</td><td>↓</td></tr>
<tr><th>Dilatación de arterias periféricas y coronarias</th><td>↑</td><td>↑↑↑</td><td>↑↑</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>Conducción en el corazón, dilatación en la arteria</h3></div><div data-viz="a16b_yanit"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. Las flechas repetidas indican la intensidad relativa del efecto. [[K3 s. 263]]</p></div>
<p>En la figura, observe el tiempo de conducción AV: la flecha hacia arriba indica que el impulso tarda más en atravesar el nódulo AV. [[K3 s. 262–264]] Para el nifedipino, las dos flechas contiguas indican que la respuesta puede mantenerse sin cambios o aumentar. [[K3 s. 263]]</p>
<div class="cols">
<div class="card"><h3>Verapamilo</h3><ul>
<li>Es un derivado sintético racémico de la papaverina. [[K3 s. 262]] El isómero L bloquea los canales de Ca²⁺ especialmente en los nódulos SA y AV, mientras que el isómero D muestra cierto efecto anestésico local a través de los canales rápidos de Na⁺. [[K3 s. 262]]</li>
<li>Comprimidos de 20–240 mg (también hay formas de liberación modificada), suspensión oral de 40 mg/5 ml y preparado intravenoso incoloro de 2,5 mg.ml⁻¹. [[K3 s. 262]]</li>
<li>Se usa en la angina y en determinadas arritmias supraventriculares, pero no en la fibrilación auricular asociada al síndrome de Wolff–Parkinson–White (WPW). [[K3 s. 262]] La inotropía negativa limita su uso en la hipertensión. [[K3 s. 262]]</li>
<li>Si la función ventricular está alterada, puede aparecer bloqueo cardiaco de grado variable o insuficiencia cardiaca. En el síndrome de WPW puede aparecer fibrilación ventricular. [[K3 s. 263]]</li>
<li>Dilata los vasos cerebrales. [[K3 s. 263]] Con el uso crónico puede potenciar el efecto de los relajantes musculares despolarizantes y no despolarizantes. [[K3 s. 263]]</li></ul></div>
<div class="card"><h3>Nifedipino</h3><ul>
<li>Cápsulas de 5–10 mg, comprimidos de 10–60 mg (algunos de liberación sostenida). [[K3 s. 263]]</li>
<li>El efecto comienza a los 15–20 min por vía oral y a los 5–10 min cuando el contenido de la cápsula se administra por vía sublingual. [[K3 s. 263]] Tragar el contenido de una cápsula abierta puede acortar aún más el tiempo. [[K3 s. 263]]</li>
<li>Se usa en la profilaxis y el tratamiento de la angina, en la hipertensión y en el síndrome de Raynaud. [[K3 s. 263]]</li>
<li>La resistencia periférica disminuye y el flujo coronario y el gasto cardiaco aumentan. [[K3 s. 263]] El aumento reflejo de la frecuencia y de la contractilidad a veces empeora la relación entre aporte y demanda de oxígeno. [[K3 s. 263]]</li></ul></div>
<div class="card"><h3>Nimodipino</h3><ul>
<li>Es un análogo del nifedipino con mayor liposolubilidad y puede atravesar la barrera hematoencefálica. [[K3 s. 264]]</li>
<li>Se usa para prevenir o tratar el vasoespasmo cerebral tras una hemorragia subaracnoidea y en la migraña; puede administrarse por vía oral o intravenosa. [[K3 s. 264]]</li>
<li>Su beneficio puede deberse a que interrumpe la cadena de eventos dependientes del Ca²⁺ que conduce al daño y la destrucción celulares. [[K3 s. 264]]</li></ul></div>
<div class="card"><h3>Diltiazem</h3><ul>
<li>Existe en comprimidos de 60–200 mg, preparados de liberación lenta y una combinación con hidroclorotiazida. [[K3 s. 264]]</li>
<li>Se usa en la profilaxis y el tratamiento de la angina y en la hipertensión. [[K3 s. 264]]</li>
<li>Su efecto de alargar el tiempo de conducción AV y de reducir la contracción es más débil que el del verapamilo. [[K3 s. 264]] Mientras la resistencia sistémica disminuye, por lo general no se observa taquicardia refleja, y la dilatación de las arterias coronarias aumenta el flujo sanguíneo. [[K3 s. 264]]</li></ul></div></div>
<h3>De la absorción a la eliminación</h3>
<p>Los tres fármacos se absorben en un 95% en el intestino, pero la biodisponibilidad oral es menor por el primer paso hepático. [[K3 s. 263–265]]</p>
<div class="tbl-wrap"><table class="tbl a16b-tablo"><thead><tr><th>Fármaco</th><th>Biodisponibilidad oral y unión a proteínas</th><th>Metabolismo, aclaramiento y semivida</th></tr></thead><tbody>
<tr><th>Verapamilo</th><td>20% y 90% [[K3 s. 263–264]]</td><td>La desmetilación produce norverapamilo, que conserva la eficacia antiarrítmica. [[K3 s. 263]] Tras el metabolismo, la eliminación es principalmente urinaria y hasta un 20% por la bilis. [[K3 s. 263]] Semivida de 6–12 h. [[K3 s. 264]]</td></tr>
<tr><th>Nifedipino</th><td>60% y 95% [[K3 s. 264]]</td><td>No tiene metabolitos activos; la eliminación es sobre todo urinaria en forma de metabolitos inactivos. [[K3 s. 264]] La semivida es de 2–5 h en la tabla y de 5 h en el texto tras la administración oral. [[K3 s. 264]]</td></tr>
<tr><th>Diltiazem</th><td>50% y aproximadamente 75% [[K3 s. 264–265]]</td><td>Aclaramiento 60% hepático y 40% renal, semivida de 3–6 h. [[K3 s. 264]] El desacetildiltiazem activo, formado en el hígado, se elimina por la orina. [[K3 s. 265]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro indica que el 40% del diltiazem se elimina sin cambios por la orina. [[K3 s. 265]] La proporción correcta para el fármaco inalterado es del 2–4%.</div>
</section>
<section class="wrap blk ders-sec" id="a16b-arter">
<h2>Tono arteriolar y respuesta refleja</h2>
<p class="intro">La hidralazina y el diazóxido dilatan principalmente las arteriolas y afectan poco a los vasos de capacitancia. [[K3 s. 265–266]]</p>
<div class="viz"><div class="viz-head"><h3>Arteriola y respuesta cardiaca refleja con hidralazina</h3></div><div data-viz="a16b_refleks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 265]]</p></div>
<p>Con la hidralazina, como los vasos de capacitancia se afectan menos, la hipotensión postural no suele ser un problema. [[K3 s. 265]] En la figura, observe la opción «Hidralazina + bloqueo β»: la taquicardia refleja y el aumento del gasto que produce la hidralazina pueden limitarse con el bloqueo β. [[K3 s. 265]]</p>
<h3>Hidralazina</h3>
<ul class="ozet">
<li><b>Preparación.</b> Los comprimidos son de 25–50 mg. [[K3 s. 265]] Para uso intravenoso, 20 mg de polvo se reconstituyen con agua; no se usa dextrosa al 5% porque acelera la degradación. [[K3 s. 265]]</li>
<li><b>Uso.</b> Se administra por vía oral junto con otros fármacos en la hipertensión crónica y en la insuficiencia cardiaca crónica grave. [[K3 s. 265]] En la hipertensión aguda por preeclampsia, la dosis intravenosa es de 10–20 mg; el efecto puede tardar hasta 20 min y puede ser necesaria una nueva dosis. [[K3 s. 265]]</li>
<li><b>Respuesta orgánica.</b> Las arterias cerebrales se dilatan y el flujo cerebral aumenta. [[K3 s. 265]] Aunque el flujo sanguíneo renal aumente, son frecuentes la retención de líquidos, el edema y la disminución de la diuresis, que un diurético concomitante puede corregir. [[K3 s. 265]]</li>
<li><b>Efectos adversos.</b> Son frecuentes las náuseas y los vómitos, y pueden aparecer neuropatía periférica y discrasias sanguíneas. [[K3 s. 265]] El síndrome lupoide, que a veces aparece con el uso prolongado, puede ser más frecuente en mujeres y en acetiladores lentos, y puede requerir corticoides durante un tiempo prolongado. [[K3 s. 265]]</li>
<li><b>Cinética.</b> Se absorbe bien en el intestino; la biodisponibilidad oral es del 25–55% por el fenotipo acetilador y la variabilidad del metabolismo de primer paso. [[K3 s. 265]] La unión a proteínas es del 90%. La semivida plasmática es de 2–3 h y puede reducirse a 45 min en los acetiladores rápidos. [[K3 s. 265]]</li>
<li><b>Eliminación y placenta.</b> Hasta el 85% se elimina por la orina en forma de metabolitos acetilados e hidroxilados; algunos metabolitos se conjugan con ácido glucurónico. [[K3 s. 266]] Atraviesa la placenta y puede producir taquicardia fetal. [[K3 s. 266]]</li>
</ul>
<h3>Minoxidil</h3>
<ul class="ozet"><li><b>Presentación y uso.</b> Se usa en la hipertensión grave y en la alopecia areata; sus preparados son comprimidos de 2,5–10 mg, solución al 2% y loción al 5%. [[K3 s. 266]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe la solución de minoxidil al 2% como un preparado intravenoso. [[K3 s. 266]] La administración correcta es exclusivamente tópica en el cuero cabelludo.</div>
<ul class="ozet">
<li><b>Efectos.</b> El libro asemeja el mecanismo básico y los principales efectos a los de la hidralazina; no está claro cómo estimula el folículo piloso. [[K3 s. 266]] Puede producir hipertricosis en la cara y los brazos, así como sensibilidad mamaria, pero no causa reacción lupoide. [[K3 s. 266]]</li>
<li><b>Cinética.</b> Se absorbe bien en el intestino, su biodisponibilidad oral es del 90% y no se une a proteínas plasmáticas. [[K3 s. 266]] Aunque la semivida plasmática es de 3 h, el efecto hipotensor puede durar 3 días. [[K3 s. 266]] Tras la glucuronidación hepática, se excreta por la orina. [[K3 s. 266]]</li></ul>
<h3>Diazóxido</h3>
<ul class="ozet">
<li><b>Presentación y uso.</b> Está químicamente relacionado con los diuréticos tiazídicos y se presenta en comprimidos de 50 mg y en solución intravenosa de 15 mg.ml⁻¹. [[K3 s. 266]] En la emergencia hipertensiva por enfermedad renal se administran 1–3 mg.kg⁻¹ por vía intravenosa (máximo 150 mg), que pueden repetirse a los 15 min. [[K3 s. 266]] También se ha usado en la hipoglucemia refractaria y en los tumores malignos de células de los islotes. [[K3 s. 266]]</li>
<li><b>Respuesta vascular.</b> El cambio del nivel de AMPc en las arteriolas produce vasodilatación; la menor entrada de Ca²⁺ también puede contribuir. [[K3 s. 266]] La presión baja, la frecuencia cardiaca y el gasto cardiaco aumentan y la hipotensión postural no supone un problema. [[K3 s. 266]]</li>
<li><b>Efectos metabólicos.</b> Se suprime la secreción de insulina y aumenta la liberación de catecolaminas. [[K3 s. 266]] Aumentan los niveles de glucosa, catecolaminas, renina y aldosterona, y la retención de líquidos puede requerir un diurético de asa. [[K3 s. 266]]</li>
<li><b>Efectos secundarios.</b> Pueden aparecer náuseas, sobre todo al inicio, así como efectos extrapiramidales, incluida la crisis oculógira, trombocitopenia e hiperuricemia. [[K3 s. 266]]</li>
<li><b>Cinética.</b> Se absorbe bien en el intestino, su biodisponibilidad oral es del 80% y su unión a proteínas plasmáticas es de aproximadamente el 90%. [[K3 s. 267]] El efecto hiperglucemiante dura unas 8 h y el hipotensor unas 5 h; la semivida plasmática puede prolongarse hasta 36 h. [[K3 s. 267]] Se metaboliza en parte en el hígado y en la orina se encuentran fármaco inalterado y metabolitos inactivos. [[K3 s. 267]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a16b-pulmoner">
<h2>Dos dianas en la hipertensión arterial pulmonar</h2>
<p class="intro">El sildenafilo actúa a través del GMPc y el bosentán a través de los receptores de endotelina. [[K3 s. 267]]</p>
<div class="viz"><div class="viz-head"><h3>Dos dianas farmacológicas en el músculo liso vascular pulmonar</h3></div><div data-viz="a16b_pulmoner"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 267]]</p></div>
<div class="cols"><div class="card"><h3>Sildenafilo</h3><ul>
<li>En la hipertensión arterial pulmonar se administran 20 mg tres veces al día; su otra indicación es la disfunción eréctil. [[K3 s. 267]]</li>
<li>Se absorbe con rapidez; su biodisponibilidad oral es del 40%, la unión a proteínas del 95% y el volumen de distribución de 100 litros. [[K3 s. 267]]</li>
<li>El metabolito activo N-desmetilado, formado principalmente por la CYP3A4, aporta aproximadamente el 35% del efecto total. [[K3 s. 267]] Debe considerarse un ajuste de dosis si hay inducción o inhibición de la CYP3A4. [[K3 s. 267]]</li>
<li>La semivida es de 3–5 h y el 80% se elimina por las heces. [[K3 s. 267]] En la disfunción renal marcada y en la disfunción hepática aumenta el área bajo la curva concentración–tiempo. [[K3 s. 267]]</li></ul></div>
<div class="card"><h3>Bosentán</h3><ul>
<li>Se usa en el tratamiento de la hipertensión arterial pulmonar en niños y adultos. [[K3 s. 267]] En adultos, durante las primeras 4 semanas se administran 62,5 mg dos veces al día. Después se aumenta la dosis a 125 mg. [[K3 s. 267]]</li>
<li>Su biodisponibilidad oral es del 50%. [[K3 s. 267]] El uso continuado induce su propio metabolismo y la concentración plasmática disminuye un 50%. [[K3 s. 267]]</li>
<li>Induce las enzimas que lo metabolizan, incluida la CYP3A4, y se elimina por la bilis. [[K3 s. 267]]</li></ul></div></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro denomina la diana del sildenafilo «GMPc tipo 5» y la enzima que desempeña un papel secundario en su metabolismo y que también metaboliza el bosentán «CYP2CY». [[K3 s. 267]] La diana del sildenafilo es la fosfodiesterasa tipo 5 (PDE5), que degrada el GMPc; el nombre correcto de la isoenzima para ambos fármacos es CYP2C9.</div>
</section>
<section class="wrap blk ders-sec" id="a16b-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Responda cada afirmación por separado y revise su justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="far16b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far16b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far16b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a16b-p2"><h2>Part II · SOE 2 (Farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Con el verapamilo, el nifedipino y el diltiazem, ¿cómo cambian la frecuencia cardiaca y la conducción AV mientras baja la presión arterial? ¿Cómo influye esta diferencia en la elección del fármaco?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La diana común es el canal de tipo L; la afinidad por el tejido nodal, el miocardio y el músculo liso vascular varía. [[K3 s. 262]]</li>
<li>El verapamilo enlentece la conducción SA y AV y reduce la frecuencia; se usa en determinadas arritmias supraventriculares. [[K3 s. 262]] En la fibrilación auricular asociada al WPW existe riesgo de fibrilación ventricular. [[K3 s. 262–263]]</li>
<li>Con el nifedipino el efecto predominante es la dilatación arterial; la frecuencia puede aumentar de forma refleja y el tiempo de conducción AV puede mantenerse o alargarse. [[K3 s. 263]] Sus indicaciones son la angina, la hipertensión y el síndrome de Raynaud. [[K3 s. 263]]</li>
<li>El diltiazem reduce la frecuencia cardiaca y alarga el tiempo de conducción AV; el flujo coronario aumenta. [[K3 s. 263–264]] Se usa en la angina y en la hipertensión. [[K3 s. 264]]</li>
<li>Si la función ventricular está alterada, el verapamilo puede causar bloqueo cardiaco o insuficiencia cardiaca. [[K3 s. 263]]</li></ol>
<div class="note"><b>Dibuje.</b> Represente con flechas contiguas la dilatación arterial, la frecuencia cardiaca y el tiempo de conducción AV de los tres fármacos. [[K3 s. 263]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué respuesta refleja limita el bloqueo β con la hidralazina? ¿Por qué disminuye el nivel plasmático con el uso continuado de bosentán? [[K3 s. 265]] [[K3 s. 267]]</div></section>
<section class="wrap blk ders-sec" id="a16b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El verapamilo enlentece la conducción nodal; con el nifedipino, la dilatación arterial puede acompañarse de taquicardia refleja. [[K3 s. 262–263]]</li>
<li>El diltiazem actúa tanto en el corazón como en los vasos, y el nimodipino se usa en el vasoespasmo cerebral. [[K3 s. 264]]</li>
<li>Con la hidralazina pueden observarse taquicardia refleja y retención de líquidos. [[K3 s. 265]]</li>
<li>El efecto hipotensor del minoxidil puede durar más que su semivida; con el diazóxido, el efecto hiperglucemiante dura más que el hipotensor. [[K3 s. 266–267]]</li>
<li>El sildenafilo aumenta el nivel de GMPc y el bosentán bloquea los receptores A y B de la endotelina. [[K3 s. 267]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="16b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/16a">← 16a · Nitrovasodilatadores y activadores de los canales de potasio</a><a href="#/dersler/farmakoloji/17">Siguiente: 17 · Antihipertensivos →</a></nav></section>`
};
