VERI.sorular = VERI.sorular || {};
VERI.sorular['far15b-1'] = {
  no: 1, kok: 'Lidocaína y mexiletina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 247–248]]',
  onermeler: [
    { t: 'La lidocaína alarga la repolarización de la fase 3.', d: false, n: 'La fase 3 se acorta y el período refractario también. [[K3 s. 247]]' },
    { t: 'En la insuficiencia cardíaca disminuye el aclaramiento de lidocaína.', d: true, n: 'La reducción del flujo sanguíneo hepático disminuye el aclaramiento de lidocaína. [[K3 s. 247]]' },
    { t: 'La mexiletina sufre un marcado metabolismo de primer paso.', d: false, n: 'El metabolismo de primer paso se limita a un 10% aproximadamente. [[K3 s. 248]]' },
    { t: 'La mexiletina puede desencadenar bradicardia sinusal.', d: true, n: 'Además de bradicardia sinusal, pueden aparecer taquiarritmias supraventriculares y ventriculares. [[K3 s. 248]]' },
    { t: 'Los metabolitos de la mexiletina formados en el hígado son activos.', d: false, n: 'Los metabolitos formados en el hígado son inactivos. [[K3 s. 248]]' }
  ]
};
VERI.sorular['far15b-2'] = {
  no: 2, kok: 'Amiodarona, flecainida y procainamida', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 249–251]]',
  onermeler: [
    { t: 'La amiodarona bloquea la conversión periférica de T4 en T3.', d: true, n: 'Se suprime la conversión periférica y, durante el tratamiento, pueden aparecer tanto hipotiroidismo como hipertiroidismo. [[K3 s. 249]]' },
    { t: 'La semivida de eliminación de la amiodarona se mide en horas.', d: false, n: 'La semivida es de 20–100 días. [[K3 s. 249]]' },
    { t: 'La flecainida aumenta el umbral de estimulación.', d: true, n: 'Con flecainida aumenta el umbral necesario para estimular el corazón. [[K3 s. 250]]' },
    { t: 'La flecainida alarga la duración del potencial de acción.', d: false, n: 'La fase 0 se alarga y la duración total del potencial de acción no cambia. [[K3 s. 250]]' },
    { t: 'En los acetiladores lentos que toman procainamida aumenta la probabilidad de efectos adversos.', d: true, n: 'La acetilación varía por factores genéticos y los acetiladores lentos son más propensos a los efectos adversos. [[K3 s. 251]]' }
  ]
};
VERI.sorular['far15b-3'] = {
  no: 3, kok: 'Disopiramida, propafenona, sotalol, fenitoína e ivabradina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 252–254]]',
  onermeler: [
    { t: 'La semivida de eliminación de la disopiramida se acorta en la insuficiencia renal.', d: false, n: 'La semivida de unas 5 horas se prolonga de forma marcada en la insuficiencia renal o cardíaca. [[K3 s. 252]]' },
    { t: 'La biodisponibilidad de la propafenona aumenta cuando se saturan las enzimas del primer paso.', d: true, n: 'La biodisponibilidad oral, inicialmente del 50%, llega a casi el 100%. [[K3 s. 253]]' },
    { t: 'El isómero L del sotalol ejerce efecto betabloqueante.', d: true, n: 'Además del efecto de clase III, el isómero L proporciona bloqueo β. [[K3 s. 253]]' },
    { t: 'La fenitoína puede mejorar la conducción deprimida por la digoxina.', d: true, n: 'Este efecto sobre el sistema de conducción es especialmente evidente en la conducción deprimida por la digoxina. [[K3 s. 254]]' },
    { t: 'La ivabradina reduce la frecuencia cardíaca y preserva la inotropía.', d: true, n: 'El bloqueo selectivo de la corriente Iƒ en el nodo SA reduce la frecuencia cardíaca; la inotropía no cambia. [[K3 s. 254]]' }
  ]
};

const A15B_NAV = [['vent','Lidocaína y mexiletina'],['amio','Amiodarona'],['iletim','Flecainida y propafenona'],['ia','Procainamida y disopiramida'],['sotalol','Sotalol'],['dugum','Fenitoína e ivabradina'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/15b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 15 · Lección 15b', baslik: 'Antiarrítmicos ventriculares y de acción mixta',
  lede: 'La lidocaína y la mexiletina se usan en las taquiarritmias ventriculares, mientras que la amiodarona es eficaz tanto en las ventriculares como en las supraventriculares. [[K3 s. 247–249]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A15B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="a15b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a15b-vent">
<h2>Lidocaína y mexiletina</h2>
<p class="intro">La lidocaína es un antiarrítmico de clase Ib; su análogo, la mexiletina, tiene un efecto similar en las taquiarritmias ventriculares. [[K3 s. 247]]</p>
<ul>
<li><b>&gt; 4 µg/ml.</b> Hormigueo perioral, mareo y parestesias. [[K3 s. 247]]</li>
<li><b>&gt; 5 µg/ml.</b> Confusión, coma y convulsiones. [[K3 s. 247]]</li>
<li><b>&gt; 10 µg/ml.</b> Bloqueo AV e hipotensión refractaria por depresión miocárdica. También puede contribuir la depresión del bulbo raquídeo. [[K3 s. 247]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>¿A qué nivel se hace evidente la toxicidad de la lidocaína?</h3></div><div data-viz="a15b_vent"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El anillo abierto indica el umbral; la flecha, los niveles plasmáticos por encima de ese umbral. [[K3 s. 247]]</p></div>
<p>Ambos fármacos bloquean los canales de Na⁺, elevan el potencial umbral y enlentecen el ascenso de la fase 0. [[K3 s. 247–248]] Al acortarse la fase 3, se acortan tanto el potencial de acción como el período refractario. [[K3 s. 247–248]]</p>
<h3>Lidocaína</h3>
<ul class="a15b-profil">
  <li><strong>Uso.</strong> Se emplea en taquiarritmias ventriculares sostenidas, sobre todo en la isquemia, donde predominan los canales de Na⁺ inactivados, o cuando hay reentrada. [[K3 s. 247]] La lidocaína bloquea los canales inactivados. [[K3 s. 247]]</li>
  <li><strong>Administración.</strong> En las arritmias se administra solo por vía intravenosa (IV); las soluciones son al 1% o al 2% (10–20 mg/ml). [[K3 s. 247]] En el adulto, un bolo IV de 1 mg/kg va seguido de una perfusión de 1–3 mg/min. [[K3 s. 247]] Si disminuye el flujo sanguíneo hepático, el metabolismo se enlentece y debe reducirse la velocidad de perfusión. [[K3 s. 247]]</li>
</ul>
<h3>Mexiletina</h3>
<ul class="a15b-profil">
  <li><strong>Presentación y uso.</strong> La solución incolora contiene 250 mg de clorhidrato de mexiletina en 10 ml; también existe una forma oral de liberación modificada. [[K3 s. 248]] Sus indicaciones son similares a las de la lidocaína; se usa sobre todo en arritmias asociadas con isquemia o con digoxina. [[K3 s. 248]]</li>
  <li><strong>Efectos cardíacos.</strong> Su índice terapéutico es bajo y los efectos adversos son frecuentes; puede desencadenar bradicardia sinusal y taquiarritmias supraventriculares o ventriculares. [[K3 s. 248]]</li>
  <li><strong>Otros efectos.</strong> Hasta en el 40% de los pacientes aparecen náuseas, vómitos y cambios del hábito intestinal que no se toleran. [[K3 s. 248]] Pueden producirse confusión, diplopía, convulsiones, temblor y ataxia; se han descrito trombocitopenia, exantema e ictericia. [[K3 s. 248]]</li>
</ul>
<h3>Comparación cinética</h3><div class="tbl-wrap"><table class="tbl a15b-tablo"><thead><tr><th>Fármaco</th><th>Distribución y eliminación</th></tr></thead><tbody>
<tr><th scope="row">Lidocaína</th><td>El 33% no está ionizado y el 70% se une a proteínas. [[K3 s. 247]] Los productos formados por las amidasas hepáticas se eliminan por la orina. [[K3 s. 247]] La semivida es de unos 90 minutos; con función hepática normal, sin dosis de carga, se alcanza el estado estable en unas 6 horas. [[K3 s. 247]] En la insuficiencia cardíaca, la reducción del flujo sanguíneo hepático disminuye el aclaramiento. [[K3 s. 247]]</td></tr>
<tr><th scope="row">Mexiletina</th><td>Se absorbe bien en el intestino delgado proximal; el metabolismo de primer paso es de aproximadamente el 10% y la biodisponibilidad oral del 90%. [[K3 s. 248]] La unión a proteínas es del 65% y el volumen de distribución de 6–13 l/kg. [[K3 s. 248]] En el hígado se forman metabolitos inactivos; hasta el 20% se elimina sin cambios por la orina. [[K3 s. 248]]</td></tr>
</tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a15b-amio">
<h2>Amiodarona</h2>
<p class="intro">La amiodarona, un derivado del benzofurano, se usa en la taquicardia supraventricular (TSV), la taquicardia ventricular (TV) y el síndrome de Wolff–Parkinson–White (WPW). [[K3 s. 248]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo cambia el bloqueo de los canales de K⁺ la repolarización?</h3></div><div data-viz="a15b_amio"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Seleccione la amiodarona y compare cómo el potencial vuelve al nivel inicial. Representación esquemática y cualitativa. [[K3 s. 249]]</p></div>
<p>Al efecto clásico de clase III de la amiodarona se suman efectos de clase I, II y IV. [[K3 s. 249]]</p>
<h3>Administración y cinética</h3>
<ul class="a15b-profil">
  <li><strong>Presentación.</strong> Los comprimidos contienen 100–200 mg y las ampollas 150 mg; el preparado IV se diluye con dextrosa al 5%. [[K3 s. 248]] Por ser irritante, se administra por una vena central. [[K3 s. 249]]</li>
  <li><strong>Inicio IV.</strong> Tras una carga de 5 mg/kg en 1 hora, se administran 15 mg/kg en 24 horas; la dosis se ajusta según la respuesta. [[K3 s. 248]]</li>
  <li><strong>Tratamiento oral.</strong> Durante la primera semana, 200 mg tres veces al día; la segunda semana, 200 mg dos veces al día; después, 200 mg una vez al día. [[K3 s. 248]]</li>
  <li><strong>Distribución.</strong> Se absorbe mal en el intestino; la biodisponibilidad oral es del 50–70%, la unión a proteínas > 95% y el volumen de distribución de 2–70 l/kg. [[K3 s. 249]] Se acumula en el músculo y el tejido adiposo; la semivida de eliminación es de 20–100 días. [[K3 s. 249]]</li>
  <li><strong>Metabolismo y eliminación.</strong> La desmetilamiodarona, formada en el hígado, parece tener cierto efecto antiarrítmico. [[K3 s. 249]] La eliminación se produce por las glándulas lagrimales, la piel y la bilis. [[K3 s. 249]]</li>
</ul>
<h3>Efectos adversos y seguimiento</h3>
<ul class="a15b-profil">
  <li><strong>Duración.</strong> En el tratamiento prolongado, la mayoría de los pacientes presentan efectos adversos; la mayoría de estos efectos se resuelven al suspender el fármaco. [[K3 s. 249]]</li>
  <li><strong>Pulmón.</strong> La incidencia descrita de neumonitis, fibrosis o pleuritis es del 10% a los 3 años, con una mortalidad del 10%. [[K3 s. 249]] Si se suspende pronto, el proceso puede revertir; en pacientes críticos, una FiO₂ alta puede predisponer a toxicidad pulmonar aguda. [[K3 s. 249]]</li>
  <li><strong>Tiroides.</strong> Se bloquea la conversión periférica de T4 en T3; el hipertiroidismo (0,9%) y el hipotiroidismo (6%) suelen ser reversibles. [[K3 s. 249]]</li>
  <li><strong>Hígado.</strong> Se han descrito cirrosis, hepatitis e ictericia; antes y durante el tratamiento prolongado se realizan pruebas de función hepática. [[K3 s. 249]]</li>
  <li><strong>Corazón.</strong> La administración rápida de una dosis alta puede causar bradicardia e hipotensión; el QT puede alargarse, pero el potencial proarrítmico es bajo. [[K3 s. 249]]</li>
  <li><strong>Ojo.</strong> Los microdepósitos corneales, frecuentes, son reversibles y de escasa importancia clínica; pueden producir halos y visión ligeramente borrosa. [[K3 s. 249]] En el tratamiento prolongado se recomienda una exploración ocular anual. [[K3 s. 249]]</li>
  <li><strong>Intestino y sistema neuromuscular.</strong> Durante la carga hay sabor metálico y, a veces, molestias intestinales leves. [[K3 s. 249]] Se han descrito neuropatía periférica y, rara vez, miopatía. [[K3 s. 249]]</li>
  <li><strong>Piel.</strong> La fotosensibilidad puede persistir durante meses después de terminar el tratamiento; sobre todo la cara puede adquirir un color gris pizarra. [[K3 s. 249]]</li>
</ul>
<h3>Interacciones</h3>
<ul class="a15b-profil">
  <li><strong>Proteínas plasmáticas.</strong> Aumenta el efecto de la fenitoína y la warfarina, que presentan un alto grado de unión a proteínas; deben ajustarse sus dosis. [[K3 s. 249]] El libro señala que, al desplazarse la digoxina de su lugar de unión, puede aumentar su nivel plasmático y aparecer toxicidad. [[K3 s. 249]]</li>
  <li><strong>Conducción y QT.</strong> Se requiere precaución con los betabloqueantes y el verapamilo, que enlentecen la conducción AV. [[K3 s. 249]] Por el riesgo de torsades de pointes, no debe administrarse junto con otros fármacos que alargan el QT (fenotiazinas, antidepresivos tricíclicos, tiazidas). [[K3 s. 249]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-iletim">
<h2>Flecainida y propafenona</h2>
<p class="intro">Ambas alargan la fase 0 al impedir la entrada rápida de Na⁺; sus efectos sobre el período refractario son distintos. [[K3 s. 250]] [[K3 s. 252]]</p>
<div class="viz"><div class="viz-head"><h3>Fase 0 y duración del potencial de acción en el tejido de conducción</h3></div><div data-viz="a15b_iletim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Compare la pendiente de la rama ascendente y el punto en que la curva vuelve al nivel de reposo. Representación esquemática y cualitativa. [[K3 s. 250–252]]</p></div>
<p>Los efectos de la flecainida son especialmente marcados en las vías de conducción. [[K3 s. 250]] La propafenona eleva el potencial umbral y el umbral de fibrilación ventricular (FV) y reduce la excitabilidad; a dosis altas puede mostrar cierto bloqueo β. [[K3 s. 252]]</p>
<h3>Flecainida</h3>
<ul class="a15b-profil">
  <li><strong>Características y uso.</strong> Es un anestésico local de tipo amida y un antiarrítmico de clase Ic; es muy eficaz frente a las taquiarritmias auriculares y ventriculares, incluidas las asociadas al síndrome de WPW. [[K3 s. 250]]</li>
  <li><strong>Dosis.</strong> La dosis oral es de 100 mg dos veces al día, con un máximo diario de 400 mg. [[K3 s. 250]] La carga IV es de 2 mg/kg en 10–30 minutos (máximo 150 mg). [[K3 s. 250]] Después puede iniciarse una perfusión de 1,5 mg/kg/h; la velocidad se reduce a 100–250 µg/kg/h hasta 24 horas (máximo 600 mg en 24 horas). [[K3 s. 250]]</li>
  <li><strong>Conducción y frecuencia.</strong> Puede acentuar un trastorno de conducción existente; se requiere precaución en la enfermedad del nodo SA o AV y en el bloqueo de rama. [[K3 s. 250]] En la fibrilación o el aleteo auricular, la frecuencia ventricular puede aumentar de forma paradójica; el umbral de estimulación aumenta. [[K3 s. 250]]</li>
  <li><strong>Otros riesgos.</strong> Su uso para suprimir la ectopia ventricular tras un infarto se ha asociado con mayor mortalidad. [[K3 s. 250]] La inotropía negativa puede dificultar su uso en la insuficiencia cardíaca; pueden aparecer mareo, parestesias y cefalea. [[K3 s. 250]]</li>
  <li><strong>Cinética.</strong> Se absorbe bien en el intestino; la biodisponibilidad oral es del 90%, la unión a proteínas de aproximadamente el 50% y el volumen de distribución de 6–10 l/kg. [[K3 s. 250]] Los metabolitos activos formados en el hígado se eliminan por la orina junto con el fármaco inalterado. [[K3 s. 250]]</li>
</ul>
<h3>Propafenona</h3>
<ul class="a15b-profil">
  <li><strong>Presentación y dosis.</strong> En el Reino Unido solo existe en comprimidos recubiertos con película; se ha usado por vía IV a 1–2 mg/kg. [[K3 s. 252]] La dosis oral inicial es de 600–900 mg, seguida de 150–300 mg dos o tres veces al día. [[K3 s. 252]]</li>
  <li><strong>Uso.</strong> Es un tratamiento de segunda línea en la TSV resistente, incluidos la fibrilación y el aleteo auriculares, y en las taquiarritmias ventriculares. [[K3 s. 252]]</li>
  <li><strong>Efectos adversos.</strong> Suele ser bien tolerada; por su débil bloqueo β, se requiere precaución en la insuficiencia cardíaca y puede desencadenar asma. [[K3 s. 252]] Pueden aparecer efectos leves sobre el sistema nervioso, efectos gastrointestinales que se acentúan a dosis altas y empeoramiento de la miastenia gravis. [[K3 s. 252]] Aumenta los niveles plasmáticos de digoxina y warfarina. [[K3 s. 252]]</li>
  <li><strong>Cinética.</strong> La absorción es casi completa; cuando se saturan las enzimas del primer paso, la biodisponibilidad, inicialmente del 50%, aumenta de forma desproporcionada hasta cerca del 100%. [[K3 s. 253]] La unión a proteínas es > 95%; por el metabolismo hepático, la cantidad eliminada sin cambios es muy escasa. [[K3 s. 253]] El polimorfismo genético de la enzima que la metaboliza puede aumentar la respuesta en algunos pacientes. [[K3 s. 253]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-ia">
<h2>Procainamida y disopiramida</h2>
<p class="intro">Ambos fármacos de clase Ia bloquean los canales de Na⁺, enlentecen el ascenso de la fase 0, elevan el potencial umbral y alargan el período refractario. [[K3 s. 251–252]]</p>
<ul>
<li><b>Procainamida.</b> En el uso crónico, el lupus con factor antinuclear positivo aparece en el 20–30%. Muchos de los pacientes afectados son acetiladores lentos. [[K3 s. 251]]</li>
<li><b>Disopiramida.</b> La visión borrosa, la sequedad de boca y, a veces, la retención urinaria limitan la tolerancia. [[K3 s. 252]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Período refractario y duración del potencial de acción</h3></div><div data-viz="a15b_ia"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las líneas inferiores indican el período refractario. Representación esquemática y cualitativa. [[K3 s. 251–252]]</p></div>
<p>El libro señala que la procainamida no modifica la duración del potencial de acción, mientras que con la disopiramida esta aumenta junto con la prolongación del período refractario. [[K3 s. 251–252]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro afirma que la procainamida no modifica la duración del potencial de acción. En condiciones experimentales, esta duración puede alargarse.</aside>
<h3>Procainamida</h3>
<ul class="a15b-profil">
  <li><strong>Uso.</strong> Es similar a la quinidina, pero deprime menos el tono vagal. [[K3 s. 250–251]] Se ha usado en la TSV y en las taquiarritmias ventriculares; es tan eficaz como la lidocaína para terminar la TV. [[K3 s. 250]]</li>
  <li><strong>Dosis.</strong> La dosis oral, repartida, es de un máximo de 50 mg/kg/día. [[K3 s. 250]] Se administran 100 mg IV lentamente (máximo total 1 g); después puede aplicarse una perfusión de 2–6 mg/min y, a continuación, pasar al tratamiento oral. [[K3 s. 250]]</li>
  <li><strong>Circulación.</strong> La administración IV puede producir vasodilatación, hipotensión y disminución del gasto cardíaco. [[K3 s. 251]] Pueden aparecer bloqueo cardíaco, aceleración de la respuesta ventricular en la TSV, alargamiento del QT y torsades de pointes. [[K3 s. 251]]</li>
  <li><strong>Otros efectos.</strong> En el uso crónico se desarrolla un síndrome lupoide con factor antinuclear positivo en el 20–30%; muchos de los pacientes afectados son acetiladores lentos. [[K3 s. 251]] Pueden producirse molestias gastrointestinales leves, fiebre y exantema; la formación de ácido para-aminobenzoico reduce el efecto antimicrobiano de las sulfonamidas. [[K3 s. 251]]</li>
  <li><strong>Cinética.</strong> Se absorbe bien en el intestino y su biodisponibilidad oral es del 75%; la semivida de 3 horas exige dosis frecuentes o una forma de liberación lenta. [[K3 s. 251]] Las amidasas hepáticas y la acetilación intervienen en el metabolismo; con la acetilación se forma la N-acetilprocainamida activa. [[K3 s. 251]] El polimorfismo genético distingue acetiladores rápidos y lentos; en el grupo lento, la probabilidad de efectos adversos es alta. [[K3 s. 251]]</li>
</ul>
<h3>Disopiramida</h3>
<ul class="a15b-profil">
  <li><strong>Uso.</strong> Es de segunda línea en la TSV y en las taquiarritmias ventriculares; en la fibrilación o el aleteo auricular, primero se controla la frecuencia ventricular con un betabloqueante o verapamilo. [[K3 s. 251]]</li>
  <li><strong>Presentación y dosis.</strong> Existen comprimidos normales o de liberación lenta y una solución de 10 mg/ml. [[K3 s. 251]] La dosis oral, repartida, es de un máximo de 800 mg al día. [[K3 s. 251]] La carga IV es de 2 mg/kg en 30 minutos (máximo 150 mg), seguida de una perfusión de 1 mg/kg/h (máximo 800 mg/día). [[K3 s. 251]]</li>
  <li><strong>Corazón.</strong> A medida que aumenta el nivel, el QT se alarga y, en ocasiones, aparecen torsades de pointes. [[K3 s. 252]] Disminuye la contractilidad, mientras aumenta la excitabilidad ventricular y puede facilitarse la reentrada; la insuficiencia cardíaca y el choque cardiogénico son raros. [[K3 s. 252]]</li>
  <li><strong>Cinética.</strong> La absorción es buena y la biodisponibilidad oral del 75%; el libro describe un metabolismo parcial en el riñón, y la eliminación sin cambios por la orina es la vía principal. [[K3 s. 252]] La semivida, de unas 5 horas, se prolonga de forma marcada en la insuficiencia renal o cardíaca. [[K3 s. 252]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-sotalol">
<h2>Sotalol</h2>
<p class="intro">El sotalol racémico es un betabloqueante no selectivo; el libro describe además actividad de clase I y III. [[K3 s. 253]]</p>
<div class="viz"><div class="viz-head"><h3>Los dos isómeros del sotalol</h3></div><div data-viz="a15b_sotalol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Cambie de isómero y observe qué efecto es común a ambos. Representación esquemática y cualitativa. [[K3 s. 253]]</p></div>
<p>Cuando se alarga el potencial de acción en el tejido de conducción, también se alarga el período refractario efectivo. [[K3 s. 253]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro atribuye también al sotalol un efecto de clase I. La clasificación establecida del sotalol es II y III.</aside>
<h3>Perfil clínico del sotalol</h3>
<ul class="a15b-profil">
  <li><strong>Uso.</strong> Se emplea como tratamiento en las taquiarritmias ventriculares y como profilaxis en la TSV paroxística. [[K3 s. 253]] Mantiene el ritmo sinusal tras la cardioversión con corriente continua de la fibrilación auricular mejor que otros betabloqueantes; si la fibrilación recurre, también controla bien la frecuencia ventricular. [[K3 s. 253]]</li>
  <li><strong>Presentación y dosis.</strong> Existen comprimidos y una solución de 40 mg en 4 ml; la dosis oral es de 80–160 mg dos veces al día y la dosis IV, de 50–100 mg en 20 minutos. [[K3 s. 253]]</li>
  <li><strong>Riesgo cardíaco.</strong> El efecto adverso más grave son las torsades de pointes; aparecen en menos del 2% de los tratados por TV sostenida o FV. [[K3 s. 253]] Las dosis altas, el QT largo y los desequilibrios electrolíticos aumentan el riesgo; también puede desencadenarse una insuficiencia cardíaca. [[K3 s. 253]]</li>
  <li><strong>Otros riesgos.</strong> Son raros el broncoespasmo, el enmascaramiento de los síntomas de hipoglucemia y los trastornos visuales y de la función sexual. [[K3 s. 253]]</li>
  <li><strong>Cinética.</strong> Se absorbe por completo, con una biodisponibilidad oral > 90%; no se une a proteínas plasmáticas ni se metaboliza. [[K3 s. 253]] Alrededor del 90% se elimina sin cambios por la orina y el resto por la bilis; en la disfunción renal, el aclaramiento disminuye de forma marcada. [[K3 s. 253]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-dugum">
<h2>Fenitoína e ivabradina</h2>
<p class="intro">El papel de la fenitoína en las arritmias por digoxina es limitado; la ivabradina, en cambio, suprime de forma selectiva la corriente marcapasos del nodo sinusal. [[K3 s. 253–254]]</p>
<div class="viz"><div class="viz-head"><h3>El intervalo entre dos latidos con ivabradina</h3></div><div data-viz="a15b_dugum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Seleccione la ivabradina y compare la pendiente de la fase 4 y el tiempo entre los picos. Representación esquemática y cualitativa. [[K3 s. 254]]</p></div>
<p>El nombre «funny» proviene de que, al descubrirse, la corriente mostraba propiedades distintas de las demás. [[K3 s. 254]] HCN designa el canal activado por hiperpolarización y regulado por nucleótidos cíclicos. [[K3 s. 254]]</p>
<h3>Fenitoína</h3>
<ul class="a15b-profil">
  <li><strong>Uso y mecanismo.</strong> Es sobre todo un antiepiléptico. [[K3 s. 253]] Suprime la actividad marcapasos normal y mejora en particular la conducción deprimida por la digoxina; el bloqueo de los canales de Na⁺ produce un efecto de clase I. [[K3 s. 253–254]]</li>
</ul>
<h3>Ivabradina</h3>
<ul class="a15b-profil">
  <li><strong>Presentación y uso.</strong> Es una benzazepina con anillos de benceno y azepina; los comprimidos contienen 2,5–7,5 mg. [[K3 s. 254]] Se usa en la angina crónica estable y en la insuficiencia cardíaca leve o grave; el efecto parece más marcado en quienes tienen una frecuencia en reposo > 75 lpm antes del tratamiento. [[K3 s. 254]]</li>
  <li><strong>Dosis y asociación.</strong> Se inicia con 5 mg dos veces al día y se aumenta a 7,5 mg dos veces al día. [[K3 s. 254]] El libro califica de contraindicado su uso junto con los calcioantagonistas. [[K3 s. 254]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro generaliza la contraindicación a todos los calcioantagonistas. La asociación contraindicada es con verapamilo o diltiazem, que reducen la frecuencia.</aside>
<ul class="a15b-profil">
  <li><strong>Efectos adversos.</strong> Pueden aparecer sensación de mayor luminosidad, visión borrosa, bloqueo cardíaco de primer grado, cefalea, mareo y presión arterial no controlada. [[K3 s. 254]]</li>
  <li><strong>Cinética.</strong> La biodisponibilidad oral es del 40%, la unión a proteínas del 70% y la semivida de eliminación de 2 horas. [[K3 s. 254]] El derivado N-desmetilado activo, formado por la CYP3A4 hepática, se elimina por la bilis y la orina en proporciones iguales. [[K3 s. 254]] No se recomienda su uso con inhibidores potentes de la CYP3A4 ni con zumo de pomelo. [[K3 s. 254]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-p1">
<h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa.</p>
<div data-viz="mtf" data-q="far15b-1"></div>
<div data-viz="mtf" data-q="far15b-2"></div>
<div data-viz="mtf" data-q="far15b-3"></div>
</section>
<section class="wrap blk ders-sec" id="a15b-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En la taquicardia ventricular, ¿cómo compararía la lidocaína y la amiodarona en cuanto a canal diana, período refractario, administración IV y toxicidad?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La lidocaína se usa sobre todo en taquiarritmias ventriculares sostenidas asociadas con isquemia o reentrada. [[K3 s. 247]] El campo de uso de la amiodarona incluye también la TSV y el WPW. [[K3 s. 248]]</li>
<li>La lidocaína bloquea los canales de Na⁺ inactivados; enlentece el ascenso de la fase 0 y acorta la fase 3 y el período refractario. [[K3 s. 247]]</li>
<li>La amiodarona enlentece la repolarización al bloquear los canales de K⁺; se alargan el potencial de acción y el período refractario. [[K3 s. 249]]</li>
<li>Con la lidocaína, un bolo IV de 1 mg/kg va seguido de una perfusión de 1–3 mg/min; con flujo hepático bajo se reduce la velocidad. [[K3 s. 247]]</li>
<li>La amiodarona se diluye con dextrosa al 5%; para empezar se administran 5 mg/kg en 1 hora y luego 15 mg/kg en 24 horas, con ajuste según la respuesta. [[K3 s. 248]] El preparado irritante se administra por una vena central. [[K3 s. 249]]</li>
<li>Con la lidocaína, el hormigueo perioral es precoz, y el bloqueo AV y la hipotensión refractaria aparecen a niveles más altos. [[K3 s. 247]] Con la amiodarona, la administración rápida de una dosis alta puede producir bradicardia o hipotensión; en el tratamiento prolongado adquieren importancia los efectos pulmonares, tiroideos, hepáticos y oculares. [[K3 s. 249]]</li>
</ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Abra dos columnas, una para la lidocaína y otra para la amiodarona. Trace flechas desde el canal diana hasta la repolarización y de ahí al período refractario, e indique el sentido del cambio. [[K3 s. 247]] [[K3 s. 249]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se revisa la dosis de warfarina en quien recibe amiodarona? [[K3 s. 249]] ¿En qué condiciones aumenta con el sotalol el riesgo de torsades de pointes? [[K3 s. 253]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a15b-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>La lidocaína y la mexiletina acortan la fase 3; en la velocidad de perfusión de la lidocaína influye el flujo sanguíneo hepático. [[K3 s. 247–248]]</li>
<li>La semivida de la amiodarona es de 20–100 días; en el tratamiento prolongado los efectos adversos afectan a varios órganos. [[K3 s. 249]]</li>
<li>Con la flecainida no cambia la duración total del potencial de acción; con la propafenona se alarga, sobre todo en el tejido de conducción. [[K3 s. 250]] [[K3 s. 252]]</li>
<li>En la procainamida, la acetilación lenta predispone a efectos adversos; en la disopiramida, los efectos anticolinérgicos pueden limitar la tolerancia. [[K3 s. 251–252]]</li>
<li>El aclaramiento del sotalol depende de la función renal; un QT largo aumenta el riesgo de torsades de pointes. [[K3 s. 253]]</li>
<li>La fenitoína mejora la conducción deprimida por la digoxina; la ivabradina, en cambio, reduce la corriente marcapasos en el nodo SA. [[K3 s. 254]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/15a">← 15a · Arritmias, clasificación y fármacos de las taquiarritmias supraventriculares</a><a href="#/dersler/farmakoloji/16a">Siguiente: 16a · Nitrovasodilatadores y activadores de los canales de potasio →</a></nav>
</section>`,
};
