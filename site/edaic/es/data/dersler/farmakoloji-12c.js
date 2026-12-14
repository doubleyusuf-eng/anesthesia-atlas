VERI.sorular = VERI.sorular || {};
VERI.sorular['far12c-1'] = {
  no: 1, kok: 'Bloqueo no despolarizante e interacciones', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 191–194]]',
  onermeler: [
    { t: 'Los relajantes no despolarizantes compiten con la ACh en la subunidad α del receptor nicotínico.', d: true, n: 'El grupo amonio cuaternario se une de forma competitiva al receptor postsináptico. [[K3 s. 191]]' },
    { t: 'Basta con que esté ocupado exactamente el 70% de los receptores para detectar el bloqueo con el estimulador de nervio periférico.', d: false, n: 'Por el margen de seguridad de la unión, la ocupación debe superar el 70%. [[K3 s. 192]]' },
    { t: 'La hipopotasemia aguda potencia el bloqueo no despolarizante.', d: true, n: 'El potencial de reposo se hace más negativo y aumenta el efecto de los no despolarizantes. [[K3 s. 194]]' },
    { t: 'La acidosis prolonga el efecto de la galamina.', d: false, n: 'La acidosis prolonga el efecto de la mayoría de los relajantes, pero acorta el de la galamina. [[K3 s. 194]]' },
    { t: 'El litio prolonga el efecto relajante muscular al bloquear los canales de Na⁺.', d: true, n: 'K3 indica el bloqueo de los canales de sodio como causa del bloqueo prolongado por litio. [[K3 s. 194]]' }
  ]
};
VERI.sorular['far12c-2'] = {
  no: 2, kok: 'Inicio, efectos circulatorios y excreción de los aminoesteroides', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 193–196]]',
  onermeler: [
    { t: 'El inicio rápido del rocuronio se debe a su alta potencia.', d: false, n: 'Una potencia baja exige una dosis mayor, y el mayor gradiente de concentración acelera la difusión hacia la unión. [[K3 s. 195]]' },
    { t: 'El vecuronio puede no contrarrestar la bradicardia asociada al fentanilo.', d: true, n: 'El vecuronio no tiene efecto cardiaco directo. [[K3 s. 193]]' },
    { t: 'La principal vía de excreción del pancuronio sin cambios es la bilis.', d: false, n: 'El fármaco original pasa sobre todo a la orina y sus metabolitos a la bilis. [[K3 s. 196]]' },
    { t: 'El pancuronio provoca taquicardia al bloquear los receptores muscarínicos cardiacos.', d: true, n: 'El aumento de la frecuencia cardiaca se explica por el bloqueo muscarínico cardiaco. [[K3 s. 196]]' },
    { t: 'Al aumentar la dosis de rocuronio, se acorta la duración del efecto.', d: false, n: 'Con dosis altas el inicio se acelera, pero el efecto se prolonga de forma notable. [[K3 s. 195]]' }
  ]
};
VERI.sorular['far12c-3'] = {
  no: 3, kok: 'Degradación de los bencilisoquinolinios y sus metabolitos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 197–199]]',
  onermeler: [
    { t: 'La colinesterasa plasmática cataliza la hidrólisis del éster del atracurio.', d: false, n: 'De esta vía son responsables esterasas inespecíficas, sin relación con la colinesterasa plasmática. [[K3 s. 197]]' },
    { t: 'La hipotermia enlentece la eliminación de Hofmann del atracurio.', d: true, n: 'La degradación espontánea se enlentece en la hipotermia y la acidosis. [[K3 s. 197]]' },
    { t: 'Los metabolitos del cisatracurio no tienen efecto bloqueante neuromuscular.', d: true, n: 'La eliminación de Hofmann y la posterior hidrólisis del éster no generan ningún metabolito que produzca bloqueo neuromuscular. [[K3 s. 197]]' },
    { t: 'La semivida del isómero cis-cis del mivacurio es diez veces la de los otros dos isómeros.', d: true, n: 'El cis-cis, que no se metaboliza por vía enzimática, es poco potente y su semivida es 10 veces la de los demás. [[K3 s. 198]]' },
    { t: 'En la hepatopatía terminal el efecto del mivacurio se prolonga.', d: true, n: 'El factor principal de la prolongación es la menor actividad de la colinesterasa plasmática. [[K3 s. 199]]' }
  ]
};

(function () {
  const nav = [['blok','Bloqueo y clases'],['etki','Interacciones'],['amino','Aminoesteroides'],['yikim','Atracurio y cisatracurio'],['miva','Mivacurio'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  function tablo(ad, basliklar, satirlar, sayfa) {
    return '<div class="tbl-wrap a12c-tablo"><table class="tbl"><caption>' + ad + '</caption><thead><tr>' +
      basliklar.map(b => '<th scope="col">' + b + '</th>').join('') + '</tr></thead><tbody>' +
      satirlar.map(([ilac, ...deger]) => '<tr><th scope="row">' + ilac + '</th>' +
        deger.map((d, i) => '<td data-alan="' + basliklar[i + 1] + '"><span>' + d + (i === deger.length - 1 ? ' [[K3 s. ' + sayfa + ']]' : '') + '</span></td>').join('') +
        '</tr>').join('') + '</tbody></table></div>';
  }
  SAYFALAR['dersler/farmakoloji/12c'] = {
    grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 12 · Lección 12c', baslik: 'Relajantes musculares no despolarizantes',
    lede: 'Los relajantes no despolarizantes compiten con la acetilcolina en la placa motora terminal del músculo. [[K3 s. 191]] El inicio rápido distingue al rocuronio y la acción corta, al mivacurio. [[K3 s. 195]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="a12c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12c-blok">
<h2>¿Cuándo se traduce la unión al receptor en un bloqueo detectable?</h2>
<p class="intro">Aunque una parte de los receptores esté ocupada por el relajante, el margen de seguridad de la unión neuromuscular preserva la contracción. [[K3 s. 192]]</p>
<div class="viz"><div class="viz-head"><h3>Competencia, ocupación y detección</h3></div><div data-viz="a12c_blok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática y cualitativa. El umbral de detección corresponde al estimulador de nervio periférico. [[K3 s. 192]]</p></div>
<p>Los compuestos bicuaternarios, con dos grupos de amonio cuaternario, son más potentes que los monocuaternarios, que tienen un solo grupo. [[K3 s. 191]] Las características del bloqueo no despolarizante son básicamente las mismas que las del bloqueo de fase II. [[K3 s. 192]]</p>
<div class="cols"><div class="card"><h3>Aminoesteroides</h3><p>El vecuronio, el rocuronio y el pancuronio pertenecen a este grupo. [[K3 s. 192]]</p></div><div class="card"><h3>Bencilisoquinolinios</h3><p>El atracurio, el mivacurio y la tubocurarina pertenecen a este grupo. [[K3 s. 192]] El cisatracurio es uno de los estereoisómeros del atracurio. [[K3 s. 197]]</p></div></div>
<p>Al ser relativamente polares, no atraviesan las membranas lipídicas y su volumen de distribución es pequeño. [[K3 s. 192]] Mientras que el atracurio y el mivacurio se hidrolizan en el plasma, el pancuronio y el vecuronio se metabolizan en parte en el hígado. [[K3 s. 192]] El fármaco que permanece sin cambios se elimina por la orina o la bilis. [[K3 s. 192]]</p>
${tablo('Dosis de intubación, perfil temporal y efectos sistémicos', ['Fármaco','Dosis (mg/kg)','Inicio / duración','Efecto cardiovascular / liberación de histamina'], [
  ['Rocuronio','0,6','Rápido / intermedia','Ninguno / rara'], ['Vecuronio','0,1','Intermedio / intermedia','Ninguno o bradicardia / rara'],
  ['Pancuronio','0,1','Intermedio / larga','Taquicardia / rara'], ['Atracurio','0,5','Intermedio / intermedia','Ninguno / leve'],
  ['Cisatracurio','0,2','Intermedio / intermedia','Ninguno / rara'], ['Mivacurio','0,2','Intermedio / corta','Ninguno / leve']
], '195')}
</section>

<section class="wrap blk ders-sec" id="a12c-etki">
<h2>¿Qué condiciones modifican el bloqueo?</h2>
<p class="intro">Como los relajantes musculares no se administran solos, hay que tener en cuenta el efecto de los fármacos asociados sobre el bloqueo. [[K3 s. 192]]</p>
<div class="viz"><div class="viz-head"><h3>Modifique la concentración de potasio y compare los dos tipos de bloqueo</h3></div><div data-viz="a12c_potasyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. Las flechas indican el sentido del cambio en la intensidad del bloqueo. [[K3 s. 194]]</p></div>
<p>En el caso del potasio, el sentido del efecto depende del tipo de relajante. [[K3 s. 194]] Para distinguir las demás interacciones, observe el metabolismo del fármaco, la liberación de ACh desde la terminación nerviosa y los efectos sobre la membrana. [[K3 s. 194]]</p>
${tablo('Interacciones con fármacos', ['Agente','Bloqueo','Mecanismo'], [
  ['Anestésicos volátiles','Se prolonga','Al suprimirse los reflejos somáticos en el sistema nervioso central, disminuye la liberación del neurotransmisor en la unión.'],
  ['Aminoglucósidos (dosis intraperitoneales altas), polimixinas y tetraciclina','Se prolonga','Probablemente la competencia con el Ca²⁺ reduce la liberación de ACh. [[K3 s. 194]] La reversión con calcio es impredecible.'],
  ['Anestésicos locales','Variable','A dosis bajas, el bloqueo parcial de los canales de Na⁺ puede potenciar el efecto del relajante.'],
  ['Litio','Se prolonga','Bloquea los canales de Na⁺.'], ['Diuréticos','Variable','El efecto sobre el AMPc es variable. [[K3 s. 194]] También pueden actuar a través de la concentración sérica de K⁺.'],
  ['Antagonistas de los canales de Ca²⁺','Se prolonga','Cuando disminuye la entrada de Ca²⁺ en la terminación nerviosa, se reduce la liberación de ACh.']
], '194')}
<ul class="a12c-liste"><li><b>Hipotermia.</b> El metabolismo del relajante se enlentece y el bloqueo se prolonga. [[K3 s. 194]]</li>
<li><b>Acidosis.</b> Prolonga el bloqueo de la mayoría de los fármacos, pero acorta el de la galamina. [[K3 s. 194]] Cuando la amina terciaria de la tubocurarina (dTC) se protona, aumenta su afinidad por el receptor de ACh. [[K3 s. 194]]</li>
<li><b>Hipermagnesemia.</b> El Mg²⁺ compite con el Ca²⁺, reduce la liberación de ACh y estabiliza la membrana postsináptica, por lo que el bloqueo se prolonga. [[K3 s. 194]] Por ejemplo, en la preeclampsia, concentraciones de magnesio superiores a lo normal pueden causar apnea por un mecanismo similar. [[K3 s. 194]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a12c-amino">
<h2>Inicio de acción, efectos circulatorios y excreción de los aminoesteroides</h2>
<p class="intro">La baja potencia del rocuronio obliga a administrar más moléculas en la dosis eficaz. [[K3 s. 195]]</p>
<div class="viz"><div class="viz-head"><h3>Modifique la dosis de rocuronio</h3></div><div data-viz="a12c_doz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los tiempos indican el momento de alcanzar condiciones de intubación con la dosis elegida. [[K3 s. 195]]</p></div>
<p>Cuanto mayor es la diferencia de concentración entre el plasma y la unión neuromuscular, más rápida es la difusión y antes comienza el efecto. [[K3 s. 195]] El libro señala para el rocuronio, en general, 60–90 segundos y asocia el «RO» de su nombre con el inicio rápido. [[K3 s. 195]]</p>
<article class="card a12c-kart"><h3>Vecuronio</h3><ul class="a12c-liste">
<li><b>Estructura y preparación.</b> Es un análogo monocuaternario que se diferencia del pancuronio en un solo grupo metilo. [[K3 s. 192]] Como puede ser inestable en solución, se presenta como polvo liofilizado de 10 mg con manitol e hidróxido de sodio y se disuelve en 5 ml de agua antes de administrarlo. [[K3 s. 192]]</li>
<li><b>Inicio.</b> Con 0,1 mg/kg se logran condiciones de intubación en unos 90–120 segundos y el efecto es de duración intermedia. [[K3 s. 192]]</li>
<li><b>Circulación.</b> Como no se esperan efectos cardiovasculares ni liberación de histamina, se considera un fármaco «limpio». [[K3 s. 192]] A diferencia del pancuronio y la tubocurarina, puede no contrarrestar la bradicardia asociada al fentanilo o al propofol. [[K3 s. 193]]</li>
<li><b>Músculo.</b> La miopatía del enfermo crítico se observa con más frecuencia en pacientes críticos que reciben corticoides, relajantes musculares o ambos, y la recuperación puede ser larga. [[K3 s. 193]]</li>
<li><b>Cinética.</b> La desacetilación hepática genera derivados 3-hidroxi, 17-hidroxi y 3,17-dihidroxi. [[K3 s. 194]] La semivida del 3-hidroxivecuronio activo es muy corta, a diferencia de la del metabolito correspondiente del pancuronio, y su importancia clínica es escasa si la función renal es normal. [[K3 s. 194]]</li>
<li><b>Excreción.</b> Por su único grupo cargado, es más lipófilo que el pancuronio y, aunque las tasas de metabolismo hepático son similares, pasa una proporción mayor a la bilis. [[K3 s. 194–195]] Puede acumularse durante la perfusión. [[K3 s. 195]]</li></ul></article>
<article class="card a12c-kart"><h3>Rocuronio</h3><ul class="a12c-liste">
<li><b>Estructura y presentación.</b> Se desarrolló a partir del vecuronio y su estructura difiere en cuatro posiciones. [[K3 s. 195]] Cada 5 ml de la solución incolora contienen 50 mg. [[K3 s. 195]]</li>
<li><b>Dosis y duración.</b> Con 0,6 mg/kg se logran condiciones de intubación en 100–120 segundos. [[K3 s. 195]] Con 0,9–1,2 mg/kg el tiempo puede bajar a 60 segundos, pero la relajación se prolonga de forma notable. [[K3 s. 195]]</li>
<li><b>Circulación y reversión.</b> Al igual que el vecuronio, el rocuronio tiene efectos circulatorios mínimos, aunque con dosis altas puede aumentar la frecuencia cardiaca. [[K3 s. 196]] El bloqueo puede revertirse con anticolinesterásicos o con sugammadex. [[K3 s. 195]]</li>
<li><b>Excreción.</b> Aunque pueden formarse algunos metabolitos desacetilados, la mayor parte pasa sin cambios a la bilis y una proporción menor a la orina. [[K3 s. 196]] En la insuficiencia hepática y renal el efecto puede prolongarse. [[K3 s. 196]]</li></ul></article>
<article class="card a12c-kart"><h3>Pancuronio</h3><ul class="a12c-liste">
<li><b>Presentación y perfil temporal.</b> La solución incolora de este aminoesteroide bicuaternario contiene 4 mg en 2 ml y se conserva a 4 °C. [[K3 s. 196]] Con 0,1 mg/kg las condiciones de intubación se logran en 90–150 segundos y el efecto dura unos 45 minutos. [[K3 s. 196]]</li>
<li><b>Taquicardia.</b> Bloquea los receptores muscarínicos del corazón. [[K3 s. 196]] También puede mostrar un efecto simpaticomimético indirecto al impedir la recaptación de noradrenalina en las terminaciones nerviosas posganglionares. [[K3 s. 196]]</li>
<li><b>Cinética.</b> El volumen de distribución es bajo. [[K3 s. 196]] Según el texto descriptivo del libro, la unión a proteínas plasmáticas es del 10–40% y la desacetilación hepática ronda el 35%. [[K3 s. 196]] Se forman derivados 3-hidroxi, 17-hidroxi y 3,17-dihidroxi; la potencia del primero es la mitad de la del fármaco original. [[K3 s. 196]] El fármaco sin cambios se elimina sobre todo por la orina y los metabolitos, por la bilis. [[K3 s. 196]]</li></ul></article>
</section>

<section class="wrap blk ders-sec" id="a12c-yikim">
<h2>¿Cómo se degradan el atracurio y el cisatracurio?</h2>
<p class="intro">El atracurio se degrada por dos vías; en el cisatracurio, la vía principal es la eliminación de Hofmann. [[K3 s. 197]]</p>
<div class="viz"><div class="viz-head"><h3>Siga el fármaco original y sus productos de degradación</h3></div><div data-viz="a12c_yikim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La representación esquemática se centra en el enlace que cambia en la vía elegida. [[K3 s. 197]]</p></div>
<p>Observe el paso en el que interviene la esterasa. El cisatracurio no se hidroliza directamente por las esterasas plasmáticas, pero el acrilato que se forma en la vía de Hofmann sí es sustrato de estas enzimas. [[K3 s. 197]]</p>
<article class="card a12c-kart"><h3>Atracurio</h3><ul class="a12c-liste">
<li><b>Estructura y presentación.</b> Tiene cuatro centros quirales y el preparado contiene 10 estereoisómeros. [[K3 s. 196]] La solución incolora de 10 mg/ml se presenta en viales de 2,5, 5 y 25 ml y se conserva a 4 °C. [[K3 s. 196]] Con 0,5 mg/kg se logran condiciones de intubación en 90–120 segundos. [[K3 s. 196]]</li>
<li><b>Velocidad de administración.</b> Con la inyección rápida, la liberación de histamina puede quedar limitada al lugar de inyección o extenderse y causar broncoespasmo e hipotensión. [[K3 s. 196]] La inyección intravenosa lenta reduce al mínimo estos efectos. [[K3 s. 196]] Como el vecuronio, se asocia a miopatía del enfermo crítico. [[K3 s. 197]]</li>
<li><b>Hidrólisis del éster.</b> Las esterasas inespecíficas no guardan relación con la colinesterasa plasmática. [[K3 s. 197]] El medio ácido acelera la hidrólisis, pero no es probable que los cambios de pH dentro del rango clínico afecten a la velocidad. [[K3 s. 197]]</li>
<li><b>Eliminación de Hofmann.</b> El fármaco es estable a pH 4 y 4 °C. [[K3 s. 197]] La acidosis y la hipotermia enlentecen la degradación espontánea. [[K3 s. 197]] Ambos productos de Hofmann pueden causar convulsiones a concentraciones superiores a las que se observan en la clínica. [[K3 s. 197]]</li>
<li><b>Función de los órganos.</b> La eliminación del fármaco original es independiente de la función hepática y renal, lo que supone una ventaja en algunas situaciones clínicas. [[K3 s. 197]] La laudanosina, en cambio, es un antagonista de la glicina que se elimina por vía renal y no produce bloqueo neuromuscular. [[K3 s. 197]]</li></ul></article>
<article class="card a12c-kart"><h3>Cisatracurio</h3><ul class="a12c-liste">
<li><b>Presentación.</b> La solución incolora de cisatracurio, uno de los 10 estereoisómeros del atracurio, contiene 2 o 5 mg/ml y se conserva a 4 °C. [[K3 s. 197]]</li>
<li><b>Potencia.</b> Como es entre tres y cuatro veces más potente que el atracurio, su efecto comienza más lentamente. [[K3 s. 197]] Dado que es muy poco probable que libere histamina, el inicio puede acelerarse aumentando la dosis. [[K3 s. 197]]</li>
<li><b>Cinética.</b> Su cinética general es similar a la del atracurio y sus metabolitos no producen bloqueo neuromuscular. [[K3 s. 197]] Se ha usado con seguridad en niños desde los dos años y en ancianos, con muy pocos cambios en su cinética. [[K3 s. 197]] Su perfil cinético no cambia en la disfunción renal o hepática terminal. [[K3 s. 197]]</li></ul></article>
</section>

<section class="wrap blk ders-sec" id="a12c-miva">
<h2>¿Cuándo se prolonga el efecto del mivacurio?</h2>
<p class="intro">Este éster de bencilisoquinolinio, similar al atracurio, es de acción corta, pero sus tres estereoisómeros no se metabolizan a la misma velocidad. [[K3 s. 198–199]]</p>
<ul class="a12c-liste"><li>Cis-trans · 36% [[K3 s. 198]]</li><li>Trans-trans · 58% [[K3 s. 198]]</li><li>Cis-cis · 6% [[K3 s. 198]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Qué isómero tarda más en reducirse a la mitad?</h3></div><div data-viz="a12c_izomer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La curva es un modelo relativo dibujado con la hipótesis de una semivida constante. El libro solo indica para el cis-cis «10 veces la de los otros dos». El cis-trans y el trans-trans se muestran con la misma curva. El punto indica la semivida. [[K3 s. 198]]</p></div>
<p>La colinesterasa plasmática degrada los isómeros cis-trans y trans-trans, que forman la mayor parte de la mezcla. [[K3 s. 198–199]] El bloqueo se prolonga cuando los niveles de la enzima son bajos por causas genéticas. [[K3 s. 199]] En la hepatopatía terminal el efecto también se prolonga de forma notable, debido sobre todo a la menor actividad de la enzima. [[K3 s. 199]]</p>
<ul class="a12c-liste">
<li><b>Presentación y conservación.</b> La solución acuosa ácida (pH 3,5–5,0) contiene 2 mg/ml y se presenta en ampollas de 5 o 10 ml. [[K3 s. 198]] Por debajo de 25 °C, la vida útil es de 18 meses. [[K3 s. 198]]</li>
<li><b>Circulación y respiración.</b> Una dosis alta puede causar descenso de la presión arterial y broncoespasmo por liberación de histamina. [[K3 s. 199]]</li>
<li><b>Reversión.</b> Debido a la rápida degradación enzimática, puede no ser necesaria la neostigmina de forma sistemática. [[K3 s. 198]] Además, al inhibir la colinesterasa plasmática, la neostigmina puede dificultar el metabolismo del mivacurio. [[K3 s. 198]] Si se va a revertir el bloqueo, el edrofonio puede ser más adecuado. [[K3 s. 198]]</li></ul>
${tablo('Cinética de seis fármacos · K3 Tabla 12.5', ['Fármaco','Unión a proteínas (%)','Volumen de distribución (L/kg)','Metabolizado (%)','Bilis / orina (%)'], [
  ['Mivacurio','10','0,21–0,32 (específico de cada isómero)','90','0 / 5'],
  ['Atracurio','15','0,15','90','0 / 10'], ['Cisatracurio','15','0,15','95','0 / 5'],
  ['Rocuronio','10','0,20','&lt;5','60 / 40'], ['Vecuronio','10','0,23','20','70 / 30'],
  ['Pancuronio','20–60','0,27','30','20 / 80']
], '198')}
<p>La tabla cinética de K3 indica para el pancuronio una unión a proteínas del 20–60% y una fracción metabolizada del 30%. [[K3 s. 198]] Los valores correspondientes en la descripción del fármaco son 10–40% y alrededor del 35%, respectivamente. [[K3 s. 196]]</p>
</section>

<section class="wrap blk ders-sec" id="a12c-p1"><h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far12c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12c-3"></div></div></section>
<section class="wrap blk ders-sec" id="a12c-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Cómo explica el inicio rápido del rocuronio y la acción corta del mivacurio? Compare el comportamiento del rocuronio, el mivacurio y el atracurio cuando la función de los órganos está alterada.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li><b>Diana.</b> El relajante compite con la ACh por la subunidad α en el receptor nicotínico postsináptico de la unión. [[K3 s. 191]]</li>
<li><b>Inicio.</b> La baja potencia del rocuronio exige administrar más moléculas, y el mayor gradiente del plasma a la unión acelera la difusión. [[K3 s. 195]]</li>
<li><b>Duración del rocuronio.</b> Se elimina sobre todo sin cambios por la bilis y en menor medida por la orina, y su efecto puede prolongarse en la insuficiencia hepática o renal. [[K3 s. 196]]</li>
<li><b>Duración del mivacurio.</b> La colinesterasa plasmática metaboliza con rapidez los dos isómeros principales. [[K3 s. 198–199]] En la hepatopatía terminal, la baja actividad enzimática prolonga el bloqueo. [[K3 s. 199]]</li>
<li><b>Diferencia del atracurio.</b> Gracias a la hidrólisis del éster y a la eliminación de Hofmann, la eliminación del fármaco original es independiente de la función renal y hepática. [[K3 s. 197]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Para el rocuronio, muestre la difusión del plasma a la unión y la excreción por la bilis y la orina. [[K3 s. 195–196]] Vincule los dos isómeros principales del mivacurio con la colinesterasa. [[K3 s. 198–199]] Para el atracurio, dibuje una al lado de la otra las vías de la hidrólisis del éster y de Hofmann. [[K3 s. 197]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Cómo cambian el inicio y la duración del efecto con una dosis alta de rocuronio? [[K3 s. 195]]</li><li>¿Qué vía de degradación se ralentiza con la hipotermia? [[K3 s. 197]]</li><li>¿Cómo puede afectar la neostigmina a la degradación del mivacurio? [[K3 s. 198]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a12c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Por el margen de seguridad de la unión, para detectar el bloqueo con el estimulador de nervio periférico la ocupación de receptores debe superar el 70%. [[K3 s. 192]]</li>
<li>La hipopotasemia aguda potencia el bloqueo no despolarizante, mientras que la hiperpotasemia actúa en sentido contrario. [[K3 s. 194]]</li>
<li>El rocuronio actúa con rapidez y su efecto se prolonga al aumentar la dosis. [[K3 s. 195]]</li>
<li>El pancuronio produce taquicardia, mientras que el vecuronio puede no contrarrestar la bradicardia asociada al fentanilo o al propofol. [[K3 s. 193]] [[K3 s. 196]]</li>
<li>La degradación del atracurio por hidrólisis del éster y por la vía de Hofmann permite una eliminación independiente de la función de los órganos. [[K3 s. 197]] En el cisatracurio predomina la vía de Hofmann. [[K3 s. 197]]</li>
<li>El mivacurio es de acción corta, pero el bloqueo se prolonga si la colinesterasa plasmática es baja. [[K3 s. 198–199]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12c"></div>
<nav class="ders-gec" aria-label="Paso entre lecciones"><a href="#/dersler/farmakoloji/12b">← 12b · Relajantes musculares despolarizantes</a><a href="#/dersler/farmakoloji/12d">Siguiente: 12d · Agentes de reversión →</a></nav>
</section>`
  };
})();
