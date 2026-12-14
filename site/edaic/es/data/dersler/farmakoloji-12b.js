VERI.sorular = VERI.sorular || {};
VERI.sorular['far12b-1'] = {
  no: 1, kagit: 'Paper A · Farmacología', kok: 'Acción y degradación de la succinilcolina', kaynak: '[[K3 s. 187]]',
  onermeler: [
    { t: 'La mayor parte de la primera dosis intravenosa llega a la unión neuromuscular.', d: false, n: 'Debido a la rápida hidrólisis plasmática, solo llega a la unión el 20%. [[K3 s. 187]]' },
    { t: 'La despolarización mantenida inactiva los canales de sodio dependientes de voltaje cercanos.', d: true, n: 'Por efecto de las corrientes locales, los canales situados a 1–2 mm se inactivan y la conducción se interrumpe. [[K3 s. 187]]' },
    { t: 'La succinilmonocolina es un metabolito potente.', d: false, n: 'La succinilmonocolina, primer producto de la hidrólisis, tiene un efecto débil. [[K3 s. 187]]' },
    { t: 'Los anticolinesterásicos aumentan el bloqueo parcial de fase I.', d: true, n: 'Los anticolinesterásicos profundizan el bloqueo de fase I, mientras que antagonizan el de fase II. [[K3 s. 187]]' },
    { t: 'En el bloqueo parcial de fase II desaparece la potenciación postetánica.', d: false, n: 'La potenciación postetánica aparece en la fase II y no en la fase I. [[K3 s. 187]]' },
  ],
};
VERI.sorular['far12b-2'] = {
  no: 2, kagit: 'Paper A · Farmacología', kok: 'Efectos sistémicos de la succinilcolina', kaynak: '[[K3 s. 187–189]]',
  onermeler: [
    { t: 'Tras la segunda dosis, la bradicardia suele ser más intensa.', d: true, n: 'Con la dosis repetida la bradicardia puede acentuarse, y la atropina puede prevenirla. [[K3 s. 187]]' },
    { t: 'En la paraplejía, el riesgo de hiperpotasemia es especialmente alto durante los seis primeros meses.', d: true, n: 'En la paraplejía destacan los seis primeros meses; en la enfermedad muscular progresiva, el riesgo crece a medida que aumenta la afectación muscular. [[K3 s. 188]]' },
    { t: 'Junto con la presión intragástrica, también aumenta el riesgo de reflujo.', d: false, n: 'Como el tono del esfínter esofágico inferior también aumenta, el riesgo de reflujo no se incrementa. [[K3 s. 189]]' },
    { t: 'El tiopental administrado simultáneamente puede compensar el aumento de la presión intraocular.', d: true, n: 'Con tiopental la presión puede mantenerse estable e incluso descender. [[K3 s. 189]]' },
    { t: 'La probabilidad de anafilaxia es menor que con los relajantes no despolarizantes.', d: false, n: 'El libro indica una probabilidad aproximadamente doble con la succinilcolina. [[K3 s. 189]]' },
  ],
};
VERI.sorular['far12b-3'] = {
  no: 3, kagit: 'Paper A · Farmacología', kok: 'Hipertermia maligna y apnea por succinilcolina', kaynak: '[[K3 s. 189–191]]',
  onermeler: [
    { t: 'El número de dibucaína mide la cantidad de colinesterasa en el plasma.', d: false, n: 'El número refleja el porcentaje de inhibición de la enzima por la dibucaína y, por tanto, su característica genética. [[K3 s. 191]]' },
    { t: 'El dantroleno bloquea la liberación de calcio del retículo en el músculo estriado.', d: true, n: 'Al unirse al receptor de rianodina, disocia la excitación de la contracción. [[K3 s. 190]]' },
    { t: 'Aunque no haya habido problemas en anestesias previas, puede aparecer hipertermia maligna.', d: true, n: 'Haber recibido anestesia muchas veces antes no excluye la posibilidad de hipertermia maligna. [[K3 s. 189]]' },
    { t: 'En la biopsia muscular, una respuesta positiva solo a la cafeína sitúa al paciente en el grupo dudoso.', d: true, n: 'Quien responde solo a uno de los dos agentes se clasifica como MHE. [[K3 s. 190]]' },
    { t: 'Eu:Es y Eu:Eu pueden dar el mismo número de dibucaína.', d: true, n: 'En ambos el número es 80, pero con Eu:Es se prolonga la duración del bloqueo. [[K3 s. 191]]' },
  ],
};

const A12B_NAV = [['blok','Bloqueo y degradación'],['etki','Efectos sistémicos'],['mh','Hipertermia maligna'],['tedavi','Dantroleno'],['apne','Bloqueo prolongado'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/12b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 12 · Lección 12b', baslik: 'Relajantes musculares despolarizantes',
  lede: 'La succinilcolina relaja el músculo con rapidez y durante poco tiempo. [[K3 s. 186]] El efecto comienza en la unión, pero su duración la determina en gran medida la hidrólisis en el plasma. [[K3 s. 187]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A12B_NAV.map(([id,ad],i) => `<button type="button" data-scroll="a12b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12b-blok">
<h2>Bloqueo en la unión, degradación en el plasma</h2>
<p class="intro">La ventaja de la succinilcolina, introducida en 1952, sobre la tubocurarina era que producía una relajación profunda de forma rápida y por poco tiempo. [[K3 s. 186]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo interrumpe la despolarización la conducción?</h3></div><div data-viz="a12b_kavsak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. Las flechas muestran el movimiento neto del fármaco. [[K3 s. 187]]</p></div>
<ul class="ozet">
<li><b>Estructura y presentación.</b> Piense en la molécula como dos moléculas de acetilcolina (ACh) unidas por sus grupos acetilo, espalda con espalda. [[K3 s. 186]] La solución incolora contiene 50 mg/ml y se conserva a 4 °C. [[K3 s. 186]]</li>
<li><b>Uso.</b> Durante la inducción de secuencia rápida, la relajación muscular se instaura en poco tiempo. [[K3 s. 186–187]] También se ha utilizado en perfusión en intervenciones quirúrgicas breves. [[K3 s. 187]]</li>
<li><b>Inicio.</b> El fármaco estimula el receptor nicotínico de ACh y despolariza la membrana. [[K3 s. 187]] La colinesterasa plasmática (pseudocolinesterasa) se encuentra en el hígado y el plasma, no en la unión. [[K3 s. 187]] Por eso la despolarización dura más que la de la ACh. [[K3 s. 187]]</li>
<li><b>Pérdida de conducción.</b> Las corrientes locales generadas por la despolarización mantenida inactivan los canales de Na⁺ dependientes de voltaje situados a 1–2 mm. [[K3 s. 187]] Cuando esta zona no puede conducir un nuevo potencial de acción, el músculo se relaja. [[K3 s. 187]]</li>
<li><b>Finalización.</b> Debido a la rápida hidrólisis, solo el 20% de la primera dosis intravenosa llega a la unión. [[K3 s. 187]] Cuando la concentración en el plasma desciende, el gradiente se invierte y la conducción en la unión se recupera. [[K3 s. 187]]</li>
<li><b>Metabolitos.</b> La primera hidrólisis produce colina y succinilmonocolina, de efecto débil. [[K3 s. 187]] La misma enzima degrada la succinilmonocolina en ácido succínico y colina. [[K3 s. 187]] Debido al metabolismo rápido, menos del 10% del fármaco se elimina por la orina. [[K3 s. 187]]</li>
</ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro denomina ACh a la molécula que se aleja de la unión cuando el gradiente se invierte. Aquí, la molécula que regresa de la unión al plasma es la succinilcolina.</div>
<h3>Respuesta a la estimulación en el bloqueo parcial</h3>
<p>El bloqueo de fase I inicial puede transformarse en fase II con dosis adicionales. [[K3 s. 187]] La fase II se parece al bloqueo no despolarizante, pero se considera que su mecanismo es distinto y probablemente presináptico. [[K3 s. 187]]</p>
<div class="tbl-wrap"><table class="tbl a12b-faz"><thead><tr><th>Criterio</th><th>Fase I</th><th>Fase II / no despolarizante</th></tr></thead><tbody>
<tr><th>Contracción simple</th><td>Disminuye</td><td>Disminuye [[K3 s. 187]]</td></tr>
<tr><th>Tren de cuatro (T₄:T₁)</th><td>&gt; 0,7</td><td>&lt; 0,7 [[K3 s. 187]]</td></tr>
<tr><th>Estimulación a 1 Hz</th><td>La respuesta se mantiene</td><td>Disminución progresiva de la respuesta [[K3 s. 187]]</td></tr>
<tr><th>Potenciación postetánica</th><td>Ausente</td><td>Presente [[K3 s. 187]]</td></tr>
<tr><th>Anticolinesterásico</th><td>El bloqueo aumenta</td><td>El bloqueo se antagoniza [[K3 s. 187]]</td></tr>
</tbody></table></div></section>
<section class="wrap blk ders-sec" id="a12b-etki">
<h2>Salida de potasio y otros efectos sistémicos</h2>
<p class="intro">La despolarización desplaza el K⁺ al medio extracelular. [[K3 s. 188]] El pequeño aumento del K⁺ sérico en una persona sana puede convertirse, en una quemadura extensa o en una enfermedad neuromuscular, en una liberación brusca capaz de provocar parada cardiaca. [[K3 s. 188]]</p>
<div class="viz"><div class="viz-head"><h3>¿En qué situaciones cambia la respuesta del K⁺?</h3></div><div data-viz="a12b_potasyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. Las flechas indican la salida de K⁺. El número de receptores e iones es esquemático. [[K3 s. 188]]</p></div>
<p>Los receptores de ACh extrajuncionales, que proliferan en la superficie muscular, portan la subunidad fetal γ en lugar de la ε del adulto. [[K3 s. 188]] Cuando se estimulan, liberan K⁺ a la circulación. [[K3 s. 188]]</p>
<ul class="ozet">
<li><b>Momento del riesgo.</b> En quemaduras &gt; 10%, el riesgo comienza unas 24 horas después de la lesión y puede durar hasta 18 meses. [[K3 s. 188]] En la paraplejía, el riesgo es especialmente alto durante los primeros 6 meses. [[K3 s. 188]] En la enfermedad muscular progresiva el riesgo persiste y aumenta con la cantidad de músculo afectado. [[K3 s. 188]] La inmovilidad secundaria a un traumatismo conlleva un riesgo por un mecanismo similar. [[K3 s. 188]]</li>
<li><b>Insuficiencia renal.</b> Por sí sola no aumenta el riesgo de una respuesta hiperpotasémica brusca. [[K3 s. 188]] En la insuficiencia aguda, en cambio, un K⁺ sérico previamente muy alterado puede aumentar el riesgo de arritmia. [[K3 s. 188]]</li>
<li><b>Ritmo.</b> La estimulación muscarínica en el nodo sinusal puede provocar bradicardia sinusal o nodal y arritmias ventriculares. [[K3 s. 187]] La bradicardia suele agravarse con la segunda dosis, es con frecuencia más marcada en los niños y puede prevenirse con atropina. [[K3 s. 187]]</li>
<li><b>Mialgia.</b> Es más frecuente en mujeres jóvenes que se movilizan pronto tras la intervención. [[K3 s. 188]] La administración previa de una dosis pequeña de un relajante no despolarizante (por ejemplo, vecuronio), diazepam o dantroleno ha tenido un éxito limitado. [[K3 s. 188]]</li>
<li><b>Ojo.</b> La presión intraocular, normalmente de 10–15 mmHg, aumenta unos 10 mmHg durante unos minutos, lo que es importante en la perforación del globo ocular. [[K3 s. 189]] El mecanismo se ha explicado en parte: se contraen las miofibrillas tónicas y los vasos coroideos se dilatan transitoriamente. [[K3 s. 189]] Con tiopental administrado simultáneamente la presión puede mantenerse estable e incluso descender. [[K3 s. 189]]</li>
<li><b>Estómago.</b> La presión intragástrica aumenta unos 10 cmH₂O. [[K3 s. 189]] Como el tono del esfínter esofágico inferior también aumenta, el riesgo de reflujo no se incrementa. [[K3 s. 189]]</li>
<li><b>Anafilaxia.</b> Aparece aproximadamente en 1 de cada 10000 administraciones, con el doble de probabilidad que con los relajantes no despolarizantes. [[K3 s. 189]] Otras complicaciones importantes son la hipertermia maligna y el bloqueo prolongado. [[K3 s. 189]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a12b-mh">
<h2>Hipertermia maligna: de la rigidez a la producción de calor</h2>
<p class="intro">En la hipertermia maligna (HM), el paso excesivo de Ca²⁺ por el canal RYR1 anormal produce rigidez muscular generalizada. [[K3 s. 189]]</p>
<div class="viz"><div class="viz-head"><h3>¿De dónde se libera el Ca²⁺ y dónde se consume el ATP?</h3></div><div data-viz="a12b_kalsiyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 189]]</p></div>
<ul class="ozet">
<li><b>Predisposición.</b> La herencia es autosómica dominante y en el Reino Unido la frecuencia es de 1 por cada 50000–70000. [[K3 s. 189]] El 62% de los casos son varones y el 38% mujeres. [[K3 s. 189]] Puede aparecer también en personas que han superado muchas anestesias sin problemas. [[K3 s. 189]]</li>
<li><b>Canal.</b> Aunque no se conoce todo el mecanismo, hay una estrecha relación con RYR1, codificado en el cromosoma 19 y situado en la membrana del retículo sarcoplásmico. [[K3 s. 189]] De las isoformas codificadas por tres genes distintos, RYR1 se encuentra principalmente en el músculo esquelético, RYR2 en el corazón y RYR3 en el cerebro. [[K3 s. 189]]</li>
<li><b>Coste energético.</b> Normalmente, el Ca²⁺ de depósito que pasa al citoplasma por el canal principal RYR1 inicia la contracción. [[K3 s. 189]] Bombear de nuevo el Ca²⁺ liberado en exceso aumenta el consumo de ATP y, con ello, la producción de CO₂, calor y lactato. [[K3 s. 189]] Finalmente, la destrucción celular causa mioglobinemia e hiperpotasemia. [[K3 s. 189]]</li>
<li><b>Diagnóstico.</b> Se evalúa la respuesta de la muestra muscular obtenida por biopsia al halotano al 2% y a la cafeína (2 mmol/l). [[K3 s. 190]] Si ambas respuestas son positivas, el paciente se clasifica como susceptible (MHS), si solo una es positiva, como dudoso (MHE) y si ambas son negativas, como no susceptible (MHN). [[K3 s. 190]]</li>
<li><b>Elección de fármacos.</b> Los fármacos que el libro considera seguros son los opioides, tiopental, propofol, etomidato, ketamina, benzodiacepinas, atropina, anestésicos locales y N₂O. [[K3 s. 190]] En el Reino Unido, el libro recomienda derivar los casos sospechosos a la unidad de investigación de HM de Leeds. [[K3 s. 190]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a12b-tedavi">
<h2>Tratamiento de la hipertermia maligna y dantroleno</h2>
<p class="intro">El dantroleno se une al receptor de rianodina en el músculo estriado y, al bloquear la liberación de Ca²⁺ del retículo, disocia la excitación eléctrica de la contracción. [[K3 s. 190]]</p>
<div class="viz"><div class="viz-head"><h3>¿En qué parte del músculo actúan los dos fármacos?</h3></div><div data-viz="a12b_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Comparación esquemática/cualitativa de fármacos. [[K3 s. 187]] [[K3 s. 190]]</p></div>
<ul class="ozet">
<li><b>Dosis ante la sospecha de HM.</b> El resumen terapéutico del libro describe el dantroleno intravenoso en incrementos de 1 mg/kg hasta 10 mg/kg. [[K3 s. 189]] En la sección detallada del fármaco, la dosis inicial es de 2,5 mg/kg y se administra 1 mg/kg cada 5 minutos hasta que los hallazgos metabólicos empiecen a corregirse. [[K3 s. 190]] Aquí no se indica un límite superior estricto, pero por encima de 10 mg/kg el beneficio adicional es muy escaso. [[K3 s. 190]]</li>
<li><b>Tratamiento simultáneo.</b> Para un enfriamiento agresivo se lavan la vejiga y, si está abierto, el peritoneo con suero fisiológico helado. [[K3 s. 189]] Se corrigen las alteraciones bioquímicas y hematológicas. [[K3 s. 189]] Como puede haber recidiva, el tratamiento se continúa en cuidados intensivos hasta la resolución completa de los síntomas. [[K3 s. 189]]</li>
<li><b>Resultado.</b> Antes de la introducción del dantroleno en 1979, la mortalidad podía alcanzar el 70%. [[K3 s. 189]] El libro indica una mortalidad inferior al 5% con el tratamiento. [[K3 s. 189]]</li>
<li><b>Indicaciones.</b> Tratamiento y profilaxis de la HM, síndrome neuroléptico maligno, espasticidad crónica de los músculos voluntarios e intoxicación por éxtasis. [[K3 s. 190]]</li>
<li><b>Presentación.</b> Existen cápsulas y viales con polvo anaranjado. [[K3 s. 190]] Cada vial contiene 20 mg de dantroleno, 3 g de manitol e hidróxido de sodio. [[K3 s. 190]] La solución preparada con 60 ml de agua tiene un pH de 9,5. [[K3 s. 190]] La extravasación produce una irritación marcada; por el manitol, a la administración intravenosa le sigue diuresis. [[K3 s. 190]]</li>
<li><b>Selectividad.</b> El músculo liso vascular y el músculo cardiaco, al no depender principalmente de la liberación de Ca²⁺ de depósito para contraerse, generalmente no se ven afectados. [[K3 s. 190]] El dantroleno no modifica el potencial de acción muscular y, por lo general, influye muy poco en la duración del efecto clínico de los relajantes no despolarizantes. [[K3 s. 190]]</li>
<li><b>Efectos adversos.</b> La debilidad del músculo esquelético puede causar insuficiencia respiratoria. [[K3 s. 190]] El uso crónico se asocia con hepatitis y derrame pleural. [[K3 s. 190]]</li>
<li><b>Cinética.</b> La biodisponibilidad oral es variable y en el plasma cerca del 85% se une a la albúmina. [[K3 s. 190]] Se metaboliza en el hígado y se elimina por la orina. [[K3 s. 190]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a12b-apne">
<h2>Bloqueo prolongado y número de dibucaína</h2>
<p class="intro">Una actividad baja de la colinesterasa plasmática, hereditaria o adquirida, puede prolongar el bloqueo por succinilcolina. [[K3 s. 190]] El número de dibucaína indica la característica genética de la enzima. [[K3 s. 191]]</p>
<div class="viz"><div class="viz-head"><h3>¿Mismo número de dibucaína, distinta duración del bloqueo?</h3></div><div data-viz="a12b_dibukain"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Inhibición medida con benzoilcolina. Eu:Eu se muestra en cada selección a modo de comparación. [[K3 s. 191]]</p></div>
<ul class="ozet">
<li><b>Genética.</b> Los cambios de un solo aminoácido pueden modificar la actividad enzimática. [[K3 s. 190]] Los alelos de un único locus en el cromosoma 3, el habitual (Eu), el atípico resistente a la dibucaína (Ea), el silente (Es, sin enzima) y el resistente al fluoruro (Ef), forman 10 genotipos. [[K3 s. 190–191]]</li>
<li><b>Duración.</b> El 96% de la población es homocigota Eu y metaboliza el fármaco con rapidez. [[K3 s. 190]] La heterocigosis puede darse hasta en el 4% y el bloqueo puede prolongarse hasta 10 minutos. [[K3 s. 190]] En genotipos muy raros el bloqueo puede durar varias horas. [[K3 s. 190–191]]</li>
<li><b>Soporte.</b> Se puede aplicar sedación y ventilación hasta la resolución espontánea. [[K3 s. 191]] Como otra opción, el libro indica que el bloqueo puede revertirse con plasma fresco congelado, que aporta la enzima. [[K3 s. 191]]</li>
<li><b>Medición.</b> La dibucaína (cincocaína), un anestésico local de tipo amida, inhibe la enzima normal con más intensidad que las variantes. [[K3 s. 191]] Con benzoilcolina como sustrato y dibucaína 10⁻⁵ mol/l, la inhibición es del 80% para Eu:Eu y del 20% para Ea:Ea. [[K3 s. 191]] Los demás valores medibles se sitúan en el intervalo del 20–80%. [[K3 s. 191]] Este porcentaje se denomina número de dibucaína; con esta prueba no se mide la cantidad de enzima en el plasma. [[K3 s. 191]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl a12b-gen"><caption>Frecuencia según el genotipo, prolongación del bloqueo (signos +) y número de dibucaína. [[K3 s. 191]]</caption>
<thead><tr><th>Genotipo</th><th>Frecuencia</th><th>Bloqueo</th><th>Número de dibucaína</th></tr></thead><tbody>
${[['Eu:Eu','96%','Normal','80'],['Eu:Ea','1:25','+','60'],['Eu:Es','1:90','+','80'],['Eu:Ef','1:200','+','75'],['Ea:Ea','1:2800','++++','20'],['Ea:Ef','1:20000','++','50'],['Es:Ea','1:29000','++++','20'],['Es:Es','1:100000','++++','−'],['Ef:Es','1:150000','++','60'],['Ef:Ef','1:154000','++','70']].map(([g,f,b,d])=>`<tr><th scope="row">${g}</th><td>${f}</td><td>${b}</td><td>${d}</td></tr>`).join('')}
</tbody></table></div>
<h3>Factores adquiridos que pueden reducir la actividad</h3><ul class="ozet">
<li>Embarazo, hepatopatía, insuficiencia renal o cardiaca, tirotoxicosis y cáncer. [[K3 s. 191]]</li>
<li>Los fármacos pueden actuar directamente o como sustrato o inhibidor de la acetilcolinesterasa. [[K3 s. 191]] El libro menciona metoclopramida, ketamina, anticonceptivos orales, litio, lidocaína, anestésicos locales de tipo éster, agentes citotóxicos, edrofonio, neostigmina y trimetafán. [[K3 s. 191]]</li></ul></section>

<section class="wrap blk ders-sec" id="a12b-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="far12b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a12b-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Cómo produce la succinilcolina el bloqueo neuromuscular? Si el bloqueo dura más de lo esperado, ¿cómo lo explicaría, cómo interpretaría el número de dibucaína y qué medidas de soporte aplicaría al paciente?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La estimulación del receptor nicotínico mantiene la despolarización, los canales de Na⁺ cercanos se inactivan y no se puede conducir un nuevo potencial de acción. [[K3 s. 187]]</li>
<li>La duración del bloqueo depende de la hidrólisis en el plasma. [[K3 s. 187]] Las variantes genéticas o las causas adquiridas pueden reducir la actividad enzimática. [[K3 s. 190–191]]</li>
<li>El número de dibucaína es el porcentaje de inhibición: 80 en Eu:Eu y 20 en Ea:Ea. [[K3 s. 191]] No indica la cantidad de enzima. [[K3 s. 191]]</li>
<li>Se puede aplicar sedación y ventilación hasta la recuperación espontánea. [[K3 s. 191]] El libro menciona también el plasma fresco congelado como fuente de enzima. [[K3 s. 191]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje el plasma y la unión. Señale la fracción de la primera dosis que llega a la unión, la zona de despolarización y la dirección del gradiente tras la hidrólisis plasmática. [[K3 s. 187]]</div><div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo se distingue la fase I de la fase II con estimulación a 1 Hz? [[K3 s. 187]] ¿Por qué cambia la respuesta del K⁺ en la quemadura? [[K3 s. 188]] ¿Sobre qué etapa actúa el dantroleno en la HM? [[K3 s. 189–190]]</div></div></section>
<section class="wrap blk ders-sec" id="a12b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El 20% de la primera dosis intravenosa llega a la unión y la velocidad de hidrólisis determina la duración del bloqueo. [[K3 s. 187]]</li>
<li>La proliferación de receptores extrajuncionales predispone a una hiperpotasemia brusca y grave. [[K3 s. 188]]</li>
<li>En la HM, la liberación excesiva de Ca²⁺ conduce a rigidez y su recaptación, a un mayor consumo de ATP. [[K3 s. 189]] El dantroleno bloquea la liberación. [[K3 s. 190]]</li>
<li>El número de dibucaína ayuda a evaluar la variante genética; el mismo número puede observarse con duraciones de bloqueo distintas. [[K3 s. 191]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/12a">← 12a · Unión neuromuscular y monitorización del bloqueo</a><a href="#/dersler/farmakoloji/12c">Siguiente: 12c · Relajantes musculares no despolarizantes →</a></nav></section>`,
};
