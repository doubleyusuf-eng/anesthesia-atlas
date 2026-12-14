VERI.sorular = VERI.sorular || {};
VERI.sorular['far13b-1'] = {
  no: 1, kok: 'Resistencia vascular, gasto cardíaco y respuesta vasopresora', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 214–215]] [[K3 s. 219]]',
  onermeler: [
    {t:'La estimulación β₁ directa contribuye al efecto presor de la fenilefrina.', d:false, n:'La fenilefrina es un agonista α₁ directo y no estimula los receptores β. [[K3 s. 214]]'},
    {t:'Con fenilefrina, el gasto cardíaco puede disminuir mientras sube la presión arterial.', d:true, n:'La resistencia vascular aumenta y puede aparecer bradicardia refleja, de modo que el gasto disminuye. [[K3 s. 215]]'},
    {t:'La taquifilaxia a la efedrina se relaciona con el agotamiento de los depósitos de noradrenalina de los nervios simpáticos.', d:true, n:'A medida que se vacían los depósitos, el efecto indirecto de la efedrina se debilita. [[K3 s. 219]]'},
    {t:'El metaraminol reduce la presión de la arteria pulmonar.', d:false, n:'El aumento de la resistencia vascular pulmonar eleva la presión de la arteria pulmonar. [[K3 s. 219]]'},
    {t:'La efedrina aumenta el flujo sanguíneo renal.', d:false, n:'Disminuyen el flujo sanguíneo renal y la tasa de filtración glomerular. [[K3 s. 219]]'},
  ],
};
VERI.sorular['far13b-2'] = {
  no: 2, kok: 'Efectos y cinética de las catecolaminas sintéticas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 215–217]]',
  onermeler: [
    {t:'Con isoprenalina, el aumento del gasto puede no bastar para mantener la presión arterial.', d:true, n:'La estimulación β₂ puede reducir la resistencia vascular sistémica. [[K3 s. 215]]'},
    {t:'La dobutamina enlentece la respuesta ventricular en el aleteo auricular.', d:false, n:'Al acelerarse la conducción AV, puede aumentar la frecuencia ventricular. [[K3 s. 216]]'},
    {t:'La dopexamina tiene actividad agonista sobre los receptores D₁.', d:true, n:'Sus dianas principales son los receptores D₁ y β₂. [[K3 s. 217]]'},
    {t:'La semivida de la dobutamina es de 2 minutos.', d:true, n:'La COMT transforma con rapidez la dobutamina en metabolitos inactivos y su semivida es de 2 minutos. [[K3 s. 216]]'},
    {t:'La dopexamina aumenta la extracción miocárdica de oxígeno.', d:false, n:'El flujo coronario aumenta ligeramente y la extracción miocárdica de oxígeno no cambia. [[K3 s. 217]]'},
  ],
};
VERI.sorular['far13b-3'] = {
  no: 3, kok: 'Efectos de los agonistas β₂ y diferencias dentro del grupo', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 217–218]]',
  onermeler: [
    {t:'El salbutamol potencia la vasoconstricción pulmonar hipóxica.', d:false, n:'Como revierte esta vasoconstricción, el cortocircuito aumenta y puede aparecer hipoxemia. [[K3 s. 217]]'},
    {t:'El salbutamol lleva el potasio al interior de las células a través de la Na⁺/K⁺ ATPasa.', d:true, n:'La estimulación de la bomba aumenta el paso de potasio al interior celular y provoca hipopotasemia. [[K3 s. 218]]'},
    {t:'La cadena lateral larga y apolar del salmeterol contribuye a la duración de su efecto.', d:true, n:'La unión de la cadena al receptor β₂ proporciona un efecto de unas 12 horas. [[K3 s. 218]]'},
    {t:'La ritodrina atraviesa la placenta y puede causar taquicardia fetal.', d:true, n:'La taquicardia fetal es posible y en la madre la taquicardia es frecuente durante el tratamiento. [[K3 s. 218]]'},
    {t:'La terbutalina también tiene cierta actividad sobre los receptores β₁.', d:true, n:'Aunque en la terbutalina predomina el efecto β₂, se conserva la actividad β₁. [[K3 s. 218]]'},
  ],
};

const A13B_NAV = [
  ['fen','Fenilefrina'], ['katekol','Catecolaminas sintéticas'], ['beta','Agonistas β₂'],
  ['karma','Agonistas mixtos'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
SAYFALAR['dersler/farmakoloji/13b'] = {
  grup:'dersler', eyebrow:'Farmacología · Parte 3 · Capítulo 13 · Lección 13b', baslik:'Simpaticomiméticos sintéticos',
  lede:'La fenilefrina aumenta la presión al elevar la resistencia vascular. [[K3 s. 214]] La isoprenalina, en cambio, aunque aumente el gasto cardíaco, puede no mantener la presión. [[K3 s. 215]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${A13B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a13b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a13b-fen">
<h2>Fenilefrina · ¿Qué ocurre con el gasto cuando sube la resistencia?</h2>
<p class="intro">La fenilefrina es un agonista α₁ directo y potente, sin efecto β. [[K3 s. 214]]</p>
<ul><li><b>Bolo IV, 50–100 µg.</b> La presión sube con rapidez. El efecto dura 5–10 min. [[K3 s. 215]]</li>
<li><b>Intramuscular o subcutánea, 2–5 mg.</b> El efecto empieza a los 15 minutos y dura hasta 1 hora. [[K3 s. 215]]</li></ul>
<div class="viz"><div class="viz-head"><h3>De la vía de administración a la respuesta presora</h3></div><div data-viz="a13b_yol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Respuesta presora esquemática/cualitativa y tiempos de administración. [[K3 s. 214–215]]</p></div>
<p>La resistencia y la presión arterial suben con rapidez, puede aparecer bradicardia refleja y el gasto cardíaco disminuye. [[K3 s. 214–215]]</p>
<ul class="ozet">
<li><b>Preparado.</b> Solución transparente con 10 mg por 1 ml. [[K3 s. 215]]</li>
<li><b>Anestesia.</b> Eleva la resistencia vascular cuando esta disminuye por la anestesia espinal o por fármacos sistémicos. [[K3 s. 215]] En la anestesia general, cuando baja la resistencia, en algunos pacientes puede invertirse el cortocircuito (shunt) intracardíaco de izquierda a derecha; la fenilefrina puede restablecer la dirección inicial. [[K3 s. 215]]</li>
<li><b>Obstetricia.</b> En la hipotensión debida a la anestesia espinal, el perfil gasométrico del cordón es más favorable que con efedrina. [[K3 s. 215]]</li>
<li><b>Otros usos.</b> Se presenta como descongestionante nasal y midriático. [[K3 s. 215]] En la taquicardia supraventricular acompañada de hipotensión, su utilidad puede ser limitada. [[K3 s. 215]]</li>
<li><b>Efectos orgánicos.</b> No es arritmógena, no estimula el sistema nervioso central y, como la noradrenalina, reduce el flujo sanguíneo renal. [[K3 s. 215]]</li>
<li><b>Cinética.</b> Se metaboliza en el hígado por la monoaminooxidasa (MAO). [[K3 s. 215]] No se han definido sus metabolitos ni su vía de eliminación. [[K3 s. 215]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a13b-katekol">
<h2>Catecolaminas sintéticas · Tres vías para aumentar el gasto</h2>
<p class="intro">Entre los agentes sintéticos, solo la isoprenalina, la dobutamina y la dopexamina son catecolaminas. [[K3 s. 213]] Las tres tienen grupos hidroxilo en las posiciones 3 y 4 del anillo bencénico. [[K3 s. 213]]</p>
<ul><li><b>Isoprenalina.</b> Con la estimulación β₁ aumentan la frecuencia y la contractilidad. La presión arterial es variable por el descenso de la resistencia mediado por β₂. [[K3 s. 215]]</li>
<li><b>Dobutamina.</b> Aumentan la frecuencia y la contractilidad. A pesar del descenso limitado de la resistencia, la presión suele subir. [[K3 s. 216]]</li>
<li><b>Dopexamina.</b> Con la estimulación β₂ cardíaca aumenta la contractilidad. Con la estimulación β₂ periférica baja la poscarga y la presión puede disminuir. [[K3 s. 217]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Cómo cambia la presión cuando aumenta el gasto cardíaco?</h3></div><div data-viz="a13b_debi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Anillo de catecol común (R: cadena lateral). [[K3 s. 213–214]] La respuesta circulatoria es esquemática/cualitativa. [[K3 s. 215–217]]</p></div>
<h3>Isoprenalina</h3>
<ul class="ozet">
<li><b>Diana.</b> Es muy potente sobre los receptores β₁ y β₂ y carece de efecto α. [[K3 s. 215]] Con la estimulación β₁ aumentan la frecuencia cardíaca, la contractilidad, el automatismo y el gasto. [[K3 s. 215]]</li>
<li><b>Uso.</b> En el bloqueo AV o en la bradicardia grave asociada a β-bloqueantes se administra en perfusión intravenosa (IV) a partir de una solución transparente de 1 mg.ml⁻¹ (0,5–10 µg.min⁻¹). [[K3 s. 215]] El inhalador dosificador libera 80 o 400 µg; el comprimido de 30 mg se usa muy raramente. [[K3 s. 215]]</li>
<li><b>Vía aérea.</b> En la obstrucción reversible, su uso se ha asociado a un aumento de la mortalidad y la han sustituido agonistas β₂ más específicos como el salbutamol. [[K3 s. 215]] Produce una broncodilatación potente en el pulmón y mejora el flujo de moco al suprimir la liberación de histamina. [[K3 s. 216]] Aumentan el espacio muerto anatómico y el desajuste ventilación-perfusión, y puede aparecer hipoxemia sistémica. [[K3 s. 216]]</li>
<li><b>Circulación coronaria.</b> La taquicardia acorta el tiempo de llenado diastólico y, si una presión diastólica baja reduce la perfusión coronaria, el aporte de oxígeno al miocardio puede disminuir de forma notable. [[K3 s. 215–216]] Cierta vasodilatación coronaria atenúa este efecto. [[K3 s. 216]]</li>
<li><b>Otros efectos.</b> Estimula el sistema nervioso central y aumenta el flujo mesentérico y renal. [[K3 s. 216]] Por sus efectos β aumentan la glucemia y los ácidos grasos libres. [[K3 s. 216]]</li>
</ul>
<h3>Dobutamina</h3>
<ul class="ozet">
<li><b>Diana y uso.</b> Es un derivado de acción directa de la isoprenalina, con predominio del efecto β₁ y efecto β₂ débil. [[K3 s. 216]] Se administra en dosis de 0,5–20 µg.kg⁻¹.min⁻¹ en casos de bajo gasto cardíaco asociado a infarto, cirugía cardíaca o shock cardiogénico. [[K3 s. 216]] En la prueba de estrés cardíaco es una alternativa al ejercicio. [[K3 s. 216]]</li>
<li><b>Presentación.</b> Los dos preparados contienen 250 mg de dobutamina. [[K3 s. 216]] Uno contiene metabisulfito sódico en 20 ml de agua y el otro, ácido ascórbico en 5 ml de agua. [[K3 s. 216]]</li>
<li><b>Corazón.</b> La demanda miocárdica de oxígeno aumenta junto con la contractilidad y la frecuencia cardíaca. [[K3 s. 216]] Puede desencadenar arritmias y, al acelerar la conducción AV, aumentar la respuesta ventricular en la fibrilación o el aleteo auricular. [[K3 s. 216]] El libro cita la estenosis aórtica y el taponamiento cardíaco entre los ejemplos de obstrucción del tracto de salida y señala que debe evitarse la dobutamina. [[K3 s. 216]]</li>
<li><b>Diuresis.</b> No actúa sobre la circulación esplácnica, pero el aumento del gasto puede ir seguido de un aumento de la diuresis. [[K3 s. 216]]</li>
</ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro pone el taponamiento como ejemplo de obstrucción del tracto de salida. En el taponamiento, el mecanismo básico es la limitación del llenado diastólico del corazón por el aumento de la presión pericárdica.</div>
<h3>Dopexamina</h3>
<ul class="ozet">
<li><b>Diana.</b> Es un análogo sintético de la dopamina. [[K3 s. 216]] Estimula los receptores β₂ y D₁ y también puede inhibir la recaptación de noradrenalina. [[K3 s. 217]] Sus efectos D₂ y β₁ son mínimos y carece de efecto α. [[K3 s. 217]]</li>
<li><b>Presentación y uso.</b> El preparado IV contiene 50 mg en 5 ml (pH 2,5). [[K3 s. 217]] Se administra en dosis de 0,5–6 µg.kg⁻¹.min⁻¹ para mejorar el gasto y la perfusión mesentérica. [[K3 s. 217]]</li>
<li><b>Perfusión.</b> El flujo coronario aumenta ligeramente y la extracción miocárdica de oxígeno no cambia. [[K3 s. 217]] La respuesta de la frecuencia cardíaca es variable y la arritmia es rara. [[K3 s. 217]] El aumento del gasto y el descenso de la resistencia regional incrementan el flujo sanguíneo intestinal y renal, y sube la diuresis. [[K3 s. 217]]</li>
<li><b>Otros efectos.</b> La estimulación β₂ produce broncodilatación. [[K3 s. 217]] Pueden aparecer náuseas y vómitos, y se han descrito temblor y cefalea. [[K3 s. 217]]</li>
</ul>
<h3>Comparación de la cinética</h3>
<div class="tbl-wrap"><table class="tbl a13b-tablo"><thead><tr><th>Fármaco</th><th>Absorción, metabolismo y eliminación</th></tr></thead><tbody>
<tr><th>Isoprenalina</th><td>Aunque la absorción oral es buena, el rápido metabolismo de primer paso hepático por la COMT reduce la biodisponibilidad. [[K3 s. 216]] Una parte importante se elimina por la orina sin cambios, junto con sus metabolitos conjugados. [[K3 s. 216]]</td></tr>
<tr><th>Dobutamina</th><td>Se administra solo por vía IV y su semivida es de 2 minutos. [[K3 s. 216]] Los metabolitos inactivos que se forman con rapidez por la COMT se conjugan y se eliminan por la orina. [[K3 s. 216]]</td></tr>
<tr><th>Dopexamina</th><td>Se elimina rápidamente de la sangre y su semivida es de 7 minutos. [[K3 s. 217]]</td></tr>
</tbody></table></div></section>
<section class="wrap blk ders-sec" id="a13b-beta">
<h2>Agonistas β₂ · Bronquios, potasio y útero</h2>
<p class="intro">La diana principal del salbutamol es el receptor β₂ y su efecto fundamental es relajar el músculo liso bronquial. [[K3 s. 217]]</p>
<ul><li><b>Pulmón.</b> Cuando se resuelve la vasoconstricción pulmonar hipóxica, el cortocircuito aumenta y puede aparecer hipoxemia. Con el salbutamol nebulizado debe administrarse oxígeno suficiente. [[K3 s. 217]]</li>
<li><b>Potasio.</b> Al estimularse la Na⁺/K⁺ ATPasa, el K⁺ entra en la célula y aparece hipopotasemia. [[K3 s. 218]]</li>
<li><b>Útero.</b> A veces se usa en el trabajo de parto prematuro. [[K3 s. 217]] Relaja el útero grávido. Una pequeña cantidad atraviesa la placenta. [[K3 s. 218]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Adónde lleva el salbutamol el potasio?</h3></div><div data-viz="a13b_doku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Transporte de potasio esquemático/cualitativo. [[K3 s. 217–218]]</p></div>
<p>El salbutamol, una amina simpaticomimética sintética, se usa en la obstrucción reversible de la vía aérea inferior y, a veces, en el trabajo de parto prematuro. [[K3 s. 217]]</p>
<div class="cols"><div class="card"><h3>Preparados de salbutamol</h3><ul>
<li>Solución transparente que se diluye antes de la perfusión IV, 50–500 µg.ml⁻¹. [[K3 s. 217]]</li>
<li>Inhalador dosificador de 100 µg, polvo seco de 200–400 µg. [[K3 s. 217]]</li>
<li>Solución para nebulización, 2,5–5 mg.ml⁻¹. [[K3 s. 217]]</li>
<li>Jarabe de 0,4 mg.ml⁻¹, comprimidos de 2, 4 u 8 mg. [[K3 s. 217]]</li></ul></div>
<div class="card"><h3>Circulación y metabolismo</h3><ul>
<li>Sobre todo con dosis IV altas, la estimulación β₁ puede producir taquicardia, que limita la dosis. [[K3 s. 217]]</li>
<li>A dosis bajas, la vasodilatación mediada por β₂ puede reducir en ocasiones la presión. Pueden desencadenarse arritmias, sobre todo si hay hipopotasemia. [[K3 s. 217]]</li>
<li>La glucemia sube, sobre todo en diabéticos, y los esteroides concomitantes intensifican el aumento. [[K3 s. 218]]</li>
<li>El efecto directo sobre el músculo esquelético puede producir temblor. [[K3 s. 218]]</li></ul></div></div>
<p><b>Cinética.</b> La absorción intestinal es incompleta y el primer paso hepático es notable. [[K3 s. 218]] El efecto comienza rápidamente tanto por vía inhalatoria como por vía IV. [[K3 s. 218]] La unión a proteínas es del 10% y la semivida, de 4–6 horas. [[K3 s. 218]] El 4-O-sulfato inactivo formado en el hígado se elimina por la orina junto con el fármaco original. [[K3 s. 218]]</p>
<h3>¿Qué distingue a los fármacos del mismo grupo?</h3>
<ul class="ozet">
<li><b>Salmeterol.</b> Se usa en el asma nocturna y en la inducida por el ejercicio. Como su inicio de acción es relativamente lento, no debe usarse en la crisis aguda. [[K3 s. 218]] La unión de la cadena lateral larga y apolar al receptor β₂ proporciona un efecto de unas 12 horas. [[K3 s. 218]] En comparación con el salbutamol, es 15 veces más potente en β₂ y cuatro veces menos potente en β₁. [[K3 s. 218]]</li>
<li><b>Efectos adicionales del salmeterol.</b> Sus efectos generales son similares a los del salbutamol. [[K3 s. 218]] Impide la liberación de histamina, leucotrienos y prostaglandina D₂ de los mastocitos y tiene efectos antiinflamatorios adicionales distintos de los de los esteroides. [[K3 s. 218]]</li>
<li><b>Ritodrina.</b> Este agonista β₂ usado en el trabajo de parto prematuro produce con frecuencia taquicardia materna mediada por β₁. [[K3 s. 218]] Atraviesa la placenta y puede producir taquicardia fetal. [[K3 s. 218]] Se ha asociado a edema pulmonar materno mortal. [[K3 s. 218]] Causa hipopotasemia e hiperglucemia y, a niveles altos, además vómitos, inquietud y convulsiones. [[K3 s. 218]]</li>
<li><b>Terbutalina.</b> Este agonista β₂, con cierta actividad β₁, se usa en el asma y en el trabajo de parto pretérmino no complicado. [[K3 s. 218]] Sus efectos adversos son similares a los de otros fármacos del grupo. [[K3 s. 218]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a13b-karma">
<h2>Agonistas mixtos · Efedrina y metaraminol</h2>
<p class="intro">Las dos aminas tienen efecto directo e indirecto, pero el gasto cardíaco responde de forma distinta al subir la presión. [[K3 s. 219]]</p>
<ul><li><b>Efedrina.</b> Aumentan la frecuencia cardíaca, el gasto cardíaco y la presión arterial. [[K3 s. 219]]</li>
<li><b>Metaraminol.</b> El aumento de la resistencia sistémica eleva la presión. A pesar de su efecto β, el gasto cardíaco disminuye con frecuencia. [[K3 s. 219]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Por qué se debilita el efecto indirecto de la efedrina?</h3></div><div data-viz="a13b_karma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Liberación de noradrenalina esquemática/cualitativa. [[K3 s. 219]]</p></div>
<h3>Efedrina</h3>
<ul class="ozet">
<li><b>Origen y presentación.</b> Se encuentra de forma natural en algunas plantas y se sintetiza para uso médico. [[K3 s. 218]] De sus cuatro isómeros, solo la forma L es activa. [[K3 s. 219]] Se presenta en comprimidos, elixir, gotas nasales y solución inyectable de 30 mg.ml⁻¹. [[K3 s. 219]]</li>
<li><b>Uso.</b> Se administra por vía IV en la hipotensión asociada a la anestesia regional. [[K3 s. 219]] En obstetricia, el pH de la sangre del cordón es más bajo que con los agonistas α puros, pero se sigue prefiriendo la efedrina si hay bradicardia materna relativa. [[K3 s. 219]] También se usa en el broncoespasmo, la enuresis nocturna y la narcolepsia. [[K3 s. 219]]</li>
<li><b>Noradrenalina.</b> Inhibe el efecto de la MAO sobre la noradrenalina. [[K3 s. 219]] Su efecto indirecto depende de los depósitos de noradrenalina de las terminaciones nerviosas; a medida que se vacían, puede aparecer taquifilaxia. [[K3 s. 219]] Debe usarse con mucha precaución en quienes toman inhibidores de la MAO. [[K3 s. 219]]</li>
<li><b>Efectos orgánicos.</b> Aumentan el flujo coronario y el consumo miocárdico de oxígeno, y puede desencadenar arritmias. [[K3 s. 219]] Estimula la respiración y produce broncodilatación. [[K3 s. 219]] Disminuyen el flujo sanguíneo renal y la tasa de filtración glomerular. [[K3 s. 219]]</li>
<li><b>Cinética.</b> La absorción oral, intramuscular y subcutánea es buena. [[K3 s. 219]] A diferencia de la adrenalina, la efedrina no se degrada por acción de la MAO ni de la COMT. Su efecto dura más y su semivida de eliminación es de 4 horas. [[K3 s. 219]] Una parte se metaboliza en el hígado y el 65% se elimina sin cambios por la orina. [[K3 s. 219]]</li>
</ul>
<h3>Metaraminol</h3>
<ul class="ozet">
<li><b>Diana y dosis.</b> En esta amina sintética predomina el efecto α₁, aunque tiene cierta actividad β. [[K3 s. 219]] La solución transparente contiene 10 mg.ml⁻¹ y, en la hipotensión asociada a la anestesia espinal o epidural, suele bastar un bolo IV de 0,5–2 mg. [[K3 s. 219]]</li>
<li><b>Circulación regional.</b> El flujo de las arterias coronarias aumenta por vía indirecta. [[K3 s. 219]] El aumento de la resistencia vascular pulmonar eleva la presión de la arteria pulmonar. [[K3 s. 219]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a13b-p1">
<h2>Part I · Verdadero/Falso múltiple</h2><p>Responda cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far13b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a13b-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En la hipotensión asociada a la anestesia espinal en obstetricia, ¿cómo compara la fenilefrina con la efedrina? ¿Cómo influyen la frecuencia cardíaca y la gasometría del cordón en su elección?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La fenilefrina aumenta la resistencia y la presión mediante la estimulación α₁ directa. [[K3 s. 214]]</li>
<li>Puede aparecer bradicardia refleja y el gasto cardíaco disminuye. [[K3 s. 215]]</li>
<li>La efedrina, con sus efectos directo e indirecto, aumenta la frecuencia cardíaca, el gasto y la presión. [[K3 s. 219]]</li>
<li>Con la efedrina, por el agotamiento de los depósitos de noradrenalina, la respuesta puede debilitarse con administraciones repetidas. [[K3 s. 219]]</li>
<li>La gasometría del cordón es más favorable con fenilefrina. [[K3 s. 215]] La bradicardia materna relativa favorece la elección de la efedrina. [[K3 s. 219]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje una al lado de otra las flechas de presión, frecuencia cardíaca y gasto de los dos fármacos, e indique que, con la fenilefrina, puede producirse un descenso reflejo de la frecuencia cardíaca. [[K3 s. 215]] [[K3 s. 219]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué puede disminuir el gasto con metaraminol a pesar de su actividad β? [[K3 s. 219]] ¿Cómo modifica la dopexamina la poscarga? [[K3 s. 217]]</div></div></section>
<section class="wrap blk ders-sec" id="a13b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Con la fenilefrina, el aumento de la presión puede ir acompañado de bradicardia refleja. [[K3 s. 215]]</li>
<li>Con la isoprenalina, el descenso de la resistencia mediado por β₂ puede limitar el aumento de presión que cabría esperar al aumentar el gasto cardíaco. [[K3 s. 215]]</li>
<li>En la dobutamina predomina el efecto β₁, mientras que la dopexamina estimula los receptores β₂ y D₁. [[K3 s. 216–217]]</li>
<li>Con el salbutamol, mientras los bronquios se dilatan, el cortocircuito pulmonar puede aumentar. [[K3 s. 217]] El salmeterol tiene un inicio relativamente lento y un efecto de unas 12 horas. [[K3 s. 218]]</li>
<li>El efecto indirecto de la efedrina depende de los depósitos de noradrenalina; con el metaraminol, el gasto suele disminuir frente al aumento de la resistencia sistémica. [[K3 s. 219]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="13b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/13a">← 13a · Fisiología adrenérgica y catecolaminas naturales</a><a href="#/dersler/farmakoloji/13c">Siguiente: 13c · Otros agentes inotrópicos →</a></nav></section>`,
};
