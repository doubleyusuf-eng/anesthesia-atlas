VERI.sorular = VERI.sorular || {};
VERI.sorular['far09e-1'] = {
  no: 1, kok: 'Óxido nitroso y Entonox', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 124–128]]',
  onermeler: [
    { t: 'En una bala con N₂O líquido, el manómetro indica la cantidad restante.', d: false, n: 'Mientras quede fase líquida, la presión no permite conocer el contenido. [[K3 s. 124]]' },
    { t: 'Con una fracción inspirada alta de N₂O, FA/FI aumenta más rápido.', d: true, n: 'El gran gradiente creado por la alta concentración aumenta el paso de gas a los capilares. [[K3 s. 125]]' },
    { t: 'La causa de la hipoxia por difusión es el paso de N₂O desde el alvéolo a la sangre.', d: false, n: 'Al final de la anestesia, el N₂O que vuelve de la sangre al alvéolo diluye los gases alveolares, incluido el oxígeno. [[K3 s. 126]]' },
    { t: 'El Entonox se usa para la analgesia en el parto.', d: true, n: 'La mezcla de N₂O/O₂ a partes iguales se usa en el parto y en otros procedimientos dolorosos. [[K3 s. 127]]' },
    { t: 'El N₂O inactiva la vitamina B₁₂ al reducir su cobalto.', d: false, n: 'El cobalto se oxida y la B₁₂ no puede actuar como cofactor de la metionina sintetasa. [[K3 s. 126]]' },
  ],
};
VERI.sorular['far09e-2'] = {
  no: 2, kok: 'Isoflurano y sevoflurano', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 128–132]]',
  onermeler: [
    { t: 'La reducción de la resistencia vascular sistémica por el isoflurano se acompaña de taquicardia refleja.', d: true, n: 'Esta respuesta sugiere que el reflejo del seno carotídeo se conserva. [[K3 s. 128]]' },
    { t: 'Se metaboliza el 3,5% del isoflurano.', d: false, n: 'La proporción de isoflurano metabolizado es del 0,2%. [[K3 s. 129]]' },
    { t: 'El sevoflurano es aquiral.', d: true, n: 'El sevoflurano se distingue de los demás agentes volátiles por su quiralidad. [[K3 s. 130]]' },
    { t: 'En el metabolismo hepático del sevoflurano se forma fluoruro inorgánico.', d: true, n: 'Los productos del metabolismo mediado por CYP2E1 son el hexafluoroisopropanol y el F⁻ inorgánico. [[K3 s. 131]]' },
    { t: 'El umbral de nefrotoxicidad del compuesto A medido directamente en humanos es de 150–200 ppm.', d: false, n: 'Este intervalo es una estimación para humanos a partir de estudios en animales. [[K3 s. 131–132]]' },
  ],
};
VERI.sorular['far09e-3'] = {
  no: 3, kok: 'Halotano, enflurano y desflurano', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 130–133]]',
  onermeler: [
    { t: 'En el hígado hipóxico predomina el metabolismo oxidativo del halotano.', d: false, n: 'En la hipoxia gana peso la vía reductiva. [[K3 s. 132]]' },
    { t: 'El halotano sensibiliza el miocardio a las catecolaminas exógenas.', d: true, n: 'Por ello, los preparados de anestésico local con adrenalina exigen precaución. [[K3 s. 132]]' },
    { t: 'Con una concentración alta de enflurano puede aparecer en el EEG un patrón de punta-onda de 3 Hz.', d: true, n: 'Este patrón epileptiforme es compatible con actividad de gran mal. [[K3 s. 133]]' },
    { t: 'El coeficiente de partición sangre:gas del desflurano es 0,42.', d: true, n: 'El coeficiente bajo explica el inicio y la finalización rápidos. [[K3 s. 133]]' },
    { t: 'El desflurano por encima de 1 CAM puede causar taquicardia e hipertensión.', d: true, n: 'La estimulación cardiovascular es especialmente importante en la cardiopatía isquémica. [[K3 s. 133]]' },
  ],
};

(function () {
  const nav = [['gaz','Óxido nitroso'],['b12','B₁₂'],['entonox','Entonox'],['profil','Comparación de agentes'],['izo','Isoflurano'],['sevo','Sevoflurano'],['halo','Halotano'],['eter','Enflurano y desflurano'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  // Kit, şekli kurmadan önce bu erişilebilir açıklamaları okur.
  const aciklamalar = {
    alveol: [
      ['yuksek','70% N₂O','Si se administra inicialmente N₂O al 70%, la fracción alveolar final es del 59,5% y la proporción del segundo agente pasa del 2% al 2,7%. [[K3 s. 124–125]]'],
      ['dusuk','20% N₂O','Si se administra inicialmente N₂O al 20%, en ese mismo momento la relación FA/FI es de solo 0,60 y la proporción del segundo agente es del 2,2%. [[K3 s. 124–125]]'],
    ],
    kobalt: [
      ['0','Vía normal','La B₁₂ con cobalto activo favorece la conversión de homocisteína y metiltetrahidrofolato en metionina y tetrahidrofolato (THF). [[K3 s. 126]]'],
      ['1','Efecto del N₂O','Además de la pérdida del cofactor, el N₂O parece inhibir directamente la metionina sintetasa. [[K3 s. 126]]'],
      ['2','Exposición','Aunque la exposición dure solo unas horas, pueden aparecer cambios megaloblásticos; si se prolonga días, puede desarrollarse agranulocitosis. [[K3 s. 126]]'],
    ],
    tup: [
      ['karisik','Mezclado','La mezcla de dos gases disueltos entre sí puede usarse en el parto o en procedimientos dolorosos. [[K3 s. 127]]'],
      ['bas','Primer gas tras la separación','Si se usa una bala en la que se han separado las fases, en el primer gas inspirado predomina el O₂ y la analgesia es escasa. [[K3 s. 128]]'],
      ['son','Al vaciarse la bala','A medida que se vacía, la bala suministra un gas cada vez más potente e hipóxico. [[K3 s. 128]]'],
    ],
    dolasim: [
      ['Halotano','Halotano','La contractilidad y la frecuencia cardiaca disminuyen a la vez; la sensibilización a las catecolaminas es más marcada con el halotano. [[K3 s. 130]]'],
      ['Isoflurano','Isoflurano','Al disminuir la resistencia, aumenta la frecuencia cardiaca; el libro clasifica el robo coronario como posible. [[K3 s. 130]]'],
      ['Enflurano','Enflurano','Disminuyen la contractilidad y el flujo sanguíneo esplácnico, mientras aumentan la frecuencia cardiaca y la sensibilidad a las catecolaminas. [[K3 s. 130]]'],
      ['Desflurano','Desflurano','¹ El aumento de la frecuencia cardiaca es más marcado por encima de 1,5 CAM. [[K3 s. 130]]'],
      ['Sevoflurano','Sevoflurano','² En la tabla comparativa la contractilidad disminuye levemente; el texto de la página siguiente indica que no se afecta. [[K3 s. 130–131]]'],
    ],
    perfuzyon: [
      ['varsayim','Hipótesis del robo','En el mecanismo propuesto, las arteriolas normales se dilatan, los vasos enfermos no pueden responder y la distribución de la sangre puede cambiar. [[K3 s. 128]]'],
      ['korunmus','Si se mantiene la perfusión','Estudios más recientes recogidos en el libro sugieren que, si se mantiene la perfusión, no se produce robo coronario. [[K3 s. 128]]'],
    ],
    ortam: [
      ['sise','Frasco','Si el agua añadida es inferior a 100 ppm, durante el almacenamiento los enlaces se vuelven sensibles al ataque de los ácidos de Lewis y se libera HF. [[K3 s. 129–130]]'],
      ['karaciger','Hígado','Se metaboliza el 3,5% del sevoflurano. [[K3 s. 123]] Entre los agentes volátiles de uso habitual, solo el halotano sufre más metabolismo hepático; el fluoruro inorgánico se asocia con toxicidad renal. [[K3 s. 131]]'],
      ['devre','Circuito','El absorbente seco a base de hidróxido de potasio favorece la formación de productos. [[K3 s. 131]] Hay estudios que sugieren que, incluso con flujo bajo, el nivel máximo de compuesto A permanece por debajo de 20 ppm. [[K3 s. 132]]'],
    ],
    karaciger: [
      ['oks','Vía oxidativa','Hasta el 25% del halotano inhalado forma, por metabolismo oxidativo, ácido trifluoroacético, Br⁻ y Cl⁻. [[K3 s. 132]] El cloruro de trifluoroacetilo, al actuar como hapteno, puede predisponer a una hepatitis fulminante. [[K3 s. 132]]'],
      ['red','Hígado hipóxico','Los productos reducidos son tóxicos, pero no se considera que sean responsables de la hepatitis por halotano. [[K3 s. 132]] La hipoxia hepática es una posible causa del aumento reversible de las transaminasas. [[K3 s. 132]]'],
    ],
    eter: [
      ['enf','Enflurano','Se sabe que el fluoruro liberado en el metabolismo del enflurano puede causar una nefropatía reversible; con concentraciones altas aparece en el EEG un patrón de punta-onda de 3 Hz compatible con actividad de gran mal. [[K3 s. 133]]'],
      ['des','Desflurano','Como el desflurano es muy volátil, el libro describe el vaporizador electrónico Tec 6, que calienta el agente a 39 °C a una presión de 2 atmósferas. [[K3 s. 133]]'],
    ],
  };
  function sekil(ad, baslik, dip) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="a09e_${ad}"><dl>${aciklamalar[ad].map(([id, etiket, metin]) => `<dt>${etiket}</dt><dd data-durum="${id}">${metin}</dd>`).join('')}</dl></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;
  }
  function kart(ad, maddeler) {
    return `<div class="card"><h3>${ad}</h3><ul>${maddeler.map(m => `<li>${m}</li>`).join('')}</ul></div>`;
  }
  // Her satır dar ekranda kendi sütun etiketleriyle okunur.
  function tablo(ad, basliklar, satirlar) {
    return `<table class="tbl a09e-tablo"><caption>${ad}</caption><thead><tr>${basliklar.map(b => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map(([ajan, ...degerler]) =>
      `<tr><th scope="row">${ajan}</th>${degerler.map((d,i) => `<td><span class="a09e-etiket" aria-hidden="true">${basliklar[i+1]}</span><span>${d}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  SAYFALAR['dersler/farmakoloji/09e'] = {
    grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 9 · Lección 09e',
    baslik: 'Agentes inhalatorios: farmacología y características de cada agente',
    lede: 'Explique las consecuencias clínicas siguiendo la entrada de un gas en el alvéolo, el vaciado de una bala y el metabolismo de un agente volátil.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad]) => `<button type="button" data-scroll="a09e-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09e-gaz">
<h2>¿Cómo afecta el óxido nitroso a los demás gases del alvéolo?</h2>
<p class="intro">El óxido nitroso (N₂O) inspirado a una fracción alta eleva la relación entre la fracción alveolar y la fracción inspirada (FA/FI) de forma desproporcionadamente rápida. [[K3 s. 124–125]]</p>
${sekil('alveol','Dos mezclas de gases distintas en un mismo instante','El modelo supone que la mitad del N₂O inicial pasa a los capilares. [[K3 s. 124–125]]')}
<p>En la figura, lea los porcentajes bajo las bandas de color. Cada banda muestra la composición de la mezcla en ese momento. El gran gradiente lleva mucho N₂O a la sangre pese a su baja solubilidad sangre:gas (0,47). [[K3 s. 125]] El déficit de volumen lo cubre el gas de las vías aéreas de conducción, con la misma composición que al inicio. [[K3 s. 125]]</p>
<div class="cols">${kart('Captación y retorno',[
'El N₂O es el único agente que se usa a una fracción lo bastante alta para mostrar el efecto de la concentración. [[K3 s. 125]] En el ejemplo de fracción baja, el 20% del volumen inicial es N₂O; cuando se capta la mitad, queda N₂O equivalente al 10% del volumen inicial. [[K3 s. 124–125]] El modelo tiene límites: no tiene en cuenta la absorción de otros gases ni el N₂ que sale del organismo. [[K3 s. 125]]',
'Efecto del segundo gas: la captación rápida de N₂O y el aumento de la ventilación alveolar concentran el O₂ acompañante y el agente volátil, si lo hay, y acortan la inducción. [[K3 s. 125–126]]',
'Hipoxia por difusión: al pasar de N₂O/O₂ a aire, el volumen de N₂O que vuelve al alvéolo supera el volumen de N₂ que pasa a la sangre y todos los gases alveolares se diluyen. [[K3 s. 126]] Según el libro, la administración de O₂ al 100% al final de la mayoría de las anestesias con agentes volátiles evita este efecto. [[K3 s. 126]]',
'Las cavidades con aire se expanden rápidamente; el neumotórax, la embolia gaseosa intravascular y la luz intestinal son ejemplos. [[K3 s. 126]]'
])}${kart('Perfil clínico',[
'El N₂O puede acompañar a los agentes volátiles o administrarse con O₂ como Entonox. [[K3 s. 123]] Salvo por su CAM alta, sus propiedades físicas son favorables, pero las náuseas, los vómitos y la preocupación por el medio ambiente están reduciendo su uso en el quirófano. [[K3 s. 123]]',
'El volumen corriente disminuye levemente y el aumento de la frecuencia respiratoria lo compensa; el volumen minuto y la PaCO₂ se mantienen. [[K3 s. 125]]',
'La leve depresión miocárdica directa se compensa con la estimulación simpática central, y en una persona sana la circulación cambia poco. [[K3 s. 124–125]] En un paciente con insuficiencia cardiaca que no puede aumentar su respuesta simpática, el GC puede disminuir de forma marcada; la sensibilidad a las catecolaminas no aumenta. [[K3 s. 125]]',
'El flujo sanguíneo cerebral aumenta; si la presión intracraneal es alta, a veces se evita el N₂O. [[K3 s. 125]] Aunque la CAM es del 105%, puede producirse anestesia, sobre todo en ancianos. [[K3 s. 125]]',
'El riesgo de náuseas y vómitos postoperatorios probablemente aumenta, sobre todo si hay factores de riesgo. [[K3 s. 125]]'
])}</div>
<h3>Producción y contenido de la bala</h3>
<p>La reacción básica de producción es NH₄NO₃ → N₂O + 2 H₂O (250 °C). [[K3 s. 123]] Si el control de la temperatura es insuficiente pueden aparecer NH₃, N₂, NO, NO₂ y HNO₃; en la purificación se usan lavadores, agua y sosa cáustica. [[K3 s. 124]]</p>
<ul><li>En la bala azul francés, el N₂O se almacena en estado líquido (C: 450 litros, G: 9000 litros); a 20 °C la presión manométrica es de 51 bar. [[K3 s. 124]] Hasta que todo el líquido pasa a gas, la presión no indica la cantidad restante. [[K3 s. 124]]</li>
<li>La relación de llenado es la relación entre la masa de N₂O y la masa de agua que cabe en la bala. [[K3 s. 124]] La relación de 0,75 en zonas templadas se reduce a 0,67 en zonas tropicales para evitar que la bala estalle. [[K3 s. 124]]</li>
<li>La temperatura crítica es 36,5 °C y la presión crítica, 72 bar. [[K3 s. 124]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-b12">
<h2>De la exposición al N₂O a la médula ósea</h2>
<p class="intro">El N₂O oxida el cobalto de la vitamina B₁₂ e inactiva el cofactor de la metionina sintetasa. [[K3 s. 126]]</p>
${sekil('kobalt','Consecuencias de la pérdida del cofactor','Esquemático/cualitativo. Vía bioquímica y duración de la exposición. [[K3 s. 126]]')}
<p>La recuperación depende de la síntesis de nueva metionina sintetasa, que dura varios días; el ácido folínico, que aporta una fuente alternativa de tetrahidrofolato, puede ayudar. [[K3 s. 126]]</p>
<ul><li>Si la concentración de N₂O es inferior a 50 ppm en un entorno con evacuación adecuada de gases residuales, la síntesis de ADN no se afecta. [[K3 s. 126]]</li>
<li>En clínicas dentales sin evacuación de gases residuales y con uso intensivo de N₂O se han descrito síndromes similares a la degeneración combinada subaguda de la médula espinal por inactivación crónica de la B₁₂. [[K3 s. 126]]</li>
<li>En ratas, el ácido folínico previene la teratogenicidad experimental. [[K3 s. 126]] En humanos no se ha demostrado con certeza la teratogenicidad; cuando se necesita anestesia, el N₂O no suele usarse en el primer trimestre. [[K3 s. 126]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-entonox">
<h2>¿Qué cambia si se separan las fases en la bala de Entonox?</h2>
<p class="intro">El Entonox, que proporciona analgesia en el parto y en otros procedimientos dolorosos, es una mezcla 50:50 de N₂O/O₂. [[K3 s. 127]]</p>
${sekil('tup','Gas que sale de la bala una vez separado su contenido','Esquemático/cualitativo. Composición del gas administrado al vaciarse la bala. [[K3 s. 127–128]]')}
<p>Como los gases se disuelven uno en otro, el comportamiento de la mezcla difiere de las propiedades de cada componente por separado (efecto Poynting). [[K3 s. 127]]</p>
<ul><li>El Entonox se almacena en estado gaseoso a 137 bar; la ojiva de la bala de color azul francés lleva cuadros blancos y azules (G: 3200 litros, J: 6400 litros). [[K3 s. 127]]</li>
<li>La temperatura pseudocrítica en la bala es de unos −7 °C; por debajo de ella, la probabilidad de separación es máxima a 117 bar y disminuye a presiones más bajas y más altas. [[K3 s. 127–128]]</li>
<li>En la tubería, a una presión de 4,1 bar, la temperatura pseudocrítica desciende por debajo de −30 °C. [[K3 s. 128]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-profil">
<h2>Efectos distintos sobre el mismo sistema</h2>
<p class="intro">Todos los agentes volátiles reducen la demanda cerebral de oxígeno; la magnitud del aumento del flujo sanguíneo cerebral varía según el agente. [[K3 s. 130–131]]</p>
${tablo('Efectos cardiovasculares · Tabla 9.9', ['Agente','Contractilidad','Frecuencia cardiaca','Resistencia vascular sistémica','Presión arterial','Robo coronario','Flujo esplácnico','Sensibilidad a catecolaminas'], [
['Halotano','↓↓↓','↓↓','↓','↓↓','Ausente','↓','↑↑↑ [[K3 s. 130]]'],
['Isoflurano','↓','↑↑','↓↓','↓↓','Posible','Sin cambios','Ausente [[K3 s. 130]]'],
['Enflurano','↓↓','↑','↓','↓↓','Ausente','↓','↑ [[K3 s. 130]]'],
['Desflurano','Mínima','↑ (↑↑ por encima de 1,5 CAM)','↓↓','↓↓','Ausente','Sin cambios','Ausente [[K3 s. 130]]'],
['Sevoflurano','↓','Sin cambios','↓','↓','Ausente','Sin cambios','Ausente [[K3 s. 130]]']
])}
${sekil('dolasim','Contracción ventricular y calibre arteriolar','Esquemático/cualitativo. La animación del latido y del calibre vascular muestra el sentido de los cambios indicados en la tabla. [[K3 s. 130]]')}
<p>Para la concentración alveolar mínima (CAM) y los coeficientes de partición, vuelva a la <a href="#/dersler/farmakoloji/09d">lección 09d</a>. Al pasar de un agente a otro, vigile, además de la presión arterial, la contractilidad, la frecuencia cardiaca y la resistencia vascular sistémica. Consulte en las tablas siguientes las propiedades físicas del mismo agente y sus efectos sobre otros sistemas. En la tabla respiratoria, la dirección de las flechas indica el sentido del cambio y su número, la magnitud relativa dada en el libro. [[K3 s. 129]]</p>
${tablo('Propiedades físicas y potencia', ['Agente','Peso molecular','Ebullición (°C)','Presión de vapor saturado a 20 °C (kPa)','CAM (%)','Sangre:gas','Aceite:gas','Olor'], [
['Halotano','197,0','50,2','32,3','0,75','2,40','224','Dulce, no irritante [[K3 s. 128]]'],
['Isoflurano','184,5','48,5','33,2','1,17','1,40','98','Irritante [[K3 s. 128]]'],
['Enflurano','184,5','56,5','23,3','1,68','1,80','98','No irritante [[K3 s. 128]]'],
['Desflurano','168,0','23,5','89,2','6,60','0,42','29','Acre [[K3 s. 129]]'],
['Sevoflurano','200,1','58,5','22,7','1,80','0,70','80','No irritante [[K3 s. 129]]'],
['N₂O','44,0','−88,0','5200','105','0,47','1,4','Inodoro [[K3 s. 129]]'],
['Xenón','131,0','−108','No indicado','71,0','0,14','1,9','Inodoro [[K3 s. 129]]']
])}
${tablo('Efectos respiratorios y cerebrales', ['Agente','Frecuencia respiratoria','Volumen corriente','PaCO₂','Flujo sanguíneo cerebral','EEG'], [
['Halotano','↑','↓','Sin cambios [[K3 s. 129]]','↑↑↑','Brote-supresión [[K3 s. 130]]'],
['Isoflurano','↑↑','↓↓','↑↑ [[K3 s. 129]]','↑ (sin aumento por debajo de 1 CAM)','Brote-supresión [[K3 s. 130]]'],
['Enflurano','↑↑','↓↓↓','↑↑↑ [[K3 s. 129]]','↑','Epileptiforme, punta-onda de 3 Hz [[K3 s. 130]]'],
['Desflurano','↑↑','↓↓','↑↑ [[K3 s. 129]]','↑','Brote-supresión [[K3 s. 131]]'],
['Sevoflurano','↑↑','↓','↑ [[K3 s. 129]]','↑','Brote-supresión [[K3 s. 131]]']
])}
<p>Los cinco agentes volátiles relajan algo el útero. [[K3 s. 130–131]] El halotano potencia algo la relajación muscular y no proporciona analgesia; los otros cuatro potencian claramente la relajación muscular y proporcionan cierta analgesia. [[K3 s. 130–131]]</p>
</section>
<section class="wrap blk ders-sec" id="a09e-izo">
<h2>Isoflurano: resistencia vascular y perfusión en el mantenimiento</h2>
<p class="intro">El isoflurano, de uso habitual en el mantenimiento de la anestesia, es un etil metil éter halogenado, isómero estructural del enflurano. [[K3 s. 128]]</p>
${sekil('perfuzyon','Hipótesis del robo coronario','Esquemático/cualitativo. La perfusión coronaria modifica la interpretación de la posibilidad de robo. [[K3 s. 128]]')}
<p>El isoflurano puede tener también un efecto protector del miocardio a través de los canales de potasio dependientes de ATP. [[K3 s. 128]]</p>
<div class="cols">${kart('Respiración y circulación',[
'El olor acre puede irritar la vía aérea superior y causar tos y retención de la respiración; por ello se usa poco en la inducción. [[K3 s. 128]] Produce cierta broncodilatación. [[K3 s. 128]]',
'La depresión ventilatoria es intermedia entre el halotano y el enflurano; el volumen minuto disminuye, mientras la frecuencia respiratoria y la PaCO₂ aumentan. [[K3 s. 128]]',
'El efecto principal es la reducción de la resistencia vascular sistémica; la taquicardia refleja sugiere que el reflejo del seno carotídeo se conserva. [[K3 s. 128]] La contractilidad y el gasto cardiaco disminuyen poco. [[K3 s. 128]]'
])}${kart('Cerebro y recuperación',[
'Entre los agentes volátiles, el isoflurano es el que mejor equilibra la reducción de la demanda cerebral de oxígeno con un aumento mínimo del flujo sanguíneo. [[K3 s. 129]] La autorregulación cerebral se conserva hasta 1 CAM. [[K3 s. 129]]',
'Un posible mecanismo de las náuseas y los vómitos es la estimulación del área postrema, situada en el bulbo raquídeo, en el suelo del cuarto ventrículo. [[K3 s. 129]] El efecto puede depender de la dosis y se limita al postoperatorio temprano. [[K3 s. 129]] La probabilidad aumenta con la duración, aunque también es posible que se administren más opioides en las intervenciones largas. [[K3 s. 129]]'
])}</div>
<h3>Distinga el metabolismo de la reacción en el circuito</h3>
<p>Solo se metaboliza el 0,2% del isoflurano; sus productos no se han asociado con toxicidad. [[K3 s. 129]] En cambio, cuando el grupo –CHF₂ reacciona con cal sodada seca o Baralyme seco, puede liberarse monóxido de carbono. [[K3 s. 129]]</p>
<p>Se ha detectado monóxido de carbono al usar isoflurano en circuitos circulares en los que se había dejado abierto el flujo de gas seco durante el fin de semana. [[K3 s. 129]] El enflurano y el desflurano, que tienen el mismo grupo, también pueden dar una reacción similar. [[K3 s. 129]]</p>
</section>
<section class="wrap blk ders-sec" id="a09e-sevo">
<h2>Sevoflurano: frasco, hígado y absorbente</h2>
<p class="intro">El sevoflurano es un isopropil metil éter polifluorado, adecuado para la inducción por su olor agradable, su bajo coeficiente sangre:gas (0,7) y su CAM relativamente baja (1,8%). [[K3 s. 129]] [[K3 s. 131]]</p>
${sekil('ortam','¿Qué producto se forma en cada entorno?','Esquemático/cualitativo. El almacenamiento, el metabolismo hepático y el circuito son procesos distintos. [[K3 s. 129–131]]')}
<p>En el frasco, el vidrio es una fuente de ácido de Lewis; a medida que el ácido fluorhídrico (HF) corroe el vidrio, el sevoflurano queda más expuesto a ácidos de Lewis. [[K3 s. 129–130]] Los ácidos de Lewis aceptan pares de electrones; muchos óxidos metálicos y el H⁺ pertenecen a este grupo. [[K3 s. 130]]</p>
<div class="cols">${kart('Formulación y producción',[
'La formulación contiene 300 ppm de agua para inhibir los ácidos de Lewis y se conserva en un frasco de naftalato de polietileno. [[K3 s. 130]]',
'La formulación seca contiene menos de 130 ppm de agua y se presenta en un frasco de aluminio lacado con resina epoxifenólica. [[K3 s. 130]] En los dibujos estructurales del libro, el asterisco indica el centro quiral. [[K3 s. 127]] A diferencia de los demás agentes volátiles, el sevoflurano es aquiral. [[K3 s. 130]]',
'En el método de un solo recipiente, los componentes se añaden juntos y después se ajusta el contenido de agua a 300 ppm. [[K3 s. 131]] En el método cloro-fluoro, primero se prepara el esqueleto molecular clorado y después el flúor sustituye al cloro. [[K3 s. 131]]'
])}${kart('Efectos sobre los sistemas',[
'El volumen minuto disminuye y la PaCO₂ aumenta. [[K3 s. 131]]',
'La resistencia vascular sistémica desciende; como la frecuencia cardiaca no cambia, la presión arterial disminuye. [[K3 s. 131]] La tabla del libro muestra una leve reducción de la contractilidad, mientras que el texto explicativo indica que la contractilidad no se afecta. [[K3 s. 130–131]]',
'El miocardio no se sensibiliza a las catecolaminas; la resistencia vascular cerebral y coronaria disminuye. [[K3 s. 131]]',
'Hay datos que indican que, en niños, la agitación y el delirio postoperatorios pueden ser más frecuentes que con el halotano y persistir más allá de la fase inicial de recuperación. [[K3 s. 131]] El mecanismo de las náuseas y vómitos es similar al de los demás agentes volátiles. [[K3 s. 131]]'
])}</div>
<h3>¿Cómo interpretar el compuesto A en el absorbente?</h3>
<p>En el absorbente de CO₂ se han detectado los compuestos A–E; solo el A y el B, menos tóxico, están en cantidad analizable. [[K3 s. 131]] Los absorbentes a base de KOH, sobre todo cuando están secos, favorecen más la formación de productos que los de NaOH. [[K3 s. 131]] Los dos signos observables de la reacción son la liberación de calor y el consumo de sevoflurano. [[K3 s. 131]]</p>
<ul><li><b>Experimento animal.</b> Una exposición de tres horas a 300–400 ppm de compuesto A es letal en el 50% de las ratas. [[K3 s. 131]]</li>
<li><b>Extrapolación a humanos.</b> El umbral de nefrotoxicidad humana estimado a partir de datos animales es de 150–200 ppm. [[K3 s. 131–132]]</li>
<li><b>Observación con flujo bajo.</b> Hay estudios que sugieren que, incluso con un flujo de 0,25 L·min⁻¹ durante cinco horas, el nivel máximo permanece por debajo de 20 ppm y no se asocia con pruebas de función renal anormales. [[K3 s. 132]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-halo">
<h2>Halotano: ¿qué lesión hepática?</h2>
<p class="intro">El aumento de transaminasas por halotano suele ser subclínico y reversible, mientras que la necrosis hepática fulminante es un cuadro clínico distinto. [[K3 s. 132]]</p>
${sekil('karaciger','Dos vías en el hígado, dos interpretaciones distintas','Esquemático/cualitativo. El vínculo entre el metabolito oxidativo y la hepatitis es posible. [[K3 s. 132]]')}
<p>El diagnóstico de la hepatitis fulminante por halotano se establece tras excluir otras causas de lesión hepática. [[K3 s. 132]] La frecuencia es de 1 de cada 80 000–200 000 en niños y de 1 de cada 2 500–35 000 en adultos; la mortalidad es del 50–75%. [[K3 s. 132]]</p>
<div class="cols">${kart('Presentación y uso',[
'Este hidrocarburo halogenado, inestable a la luz, corroe algunos metales; se conserva con un 0,01% de timol para evitar la liberación de bromo libre. [[K3 s. 132]]',
'Al disolverse en el caucho, puede filtrarse al circuito después de cerrar el vaporizador. [[K3 s. 132]] Aunque conserva algunos usos especiales, el sevoflurano lo ha sustituido en gran medida. [[K3 s. 132]]',
'Su olor dulce y no irritante es adecuado para la inducción; a concentración alta, la ventilación minuto disminuye de forma notable. [[K3 s. 132]] Su marcada broncodilatación es útil en el asma. [[K3 s. 132]]'
])}${kart('Corazón, cerebro e hígado',[
'El aumento del tono vagal y la depresión miocárdica directa reducen el gasto cardiaco. [[K3 s. 132]] Por la sensibilización a las catecolaminas endógenas y exógenas, hay que tener precaución con los anestésicos locales con adrenalina. [[K3 s. 132]]',
'Es el agente volátil que más aumenta el flujo sanguíneo cerebral; por encima de 0,6 CAM la presión intracraneal aumenta de forma notable, mientras la demanda cerebral de oxígeno disminuye. [[K3 s. 132]]',
'Los factores de riesgo de hepatitis son las exposiciones repetidas, la obesidad, la mediana edad y el sexo femenino. [[K3 s. 132]] Se evita el halotano si se ha administrado en los tres meses previos, si hubo una reacción adversa en una exposición anterior o si existe una hepatopatía. [[K3 s. 132]]',
'También se ha descrito necrosis hepática con el enflurano; como se metaboliza menos, su frecuencia es muy baja. [[K3 s. 132–133]] Una reacción similar con otros agentes volátiles aún menos metabolizados es teóricamente posible, pero menos probable. [[K3 s. 133]]'
])}</div>
</section>
<section class="wrap blk ders-sec" id="a09e-eter">
<h2>Enflurano y desflurano: ¿qué limita su uso clínico?</h2>
<p class="intro">En el enflurano, la formación de fluoruro es importante para la función renal, mientras que la elevada volatilidad del desflurano determina la elección del vaporizador. [[K3 s. 133]]</p>
${sekil('eter','Estructura molecular del enflurano y del desflurano','Esquemático/cualitativo. El asterisco indica el carbono quiral. [[K3 s. 127]] Las características clínicas de los agentes se comparan a continuación. [[K3 s. 133]]')}
<p>Las dificultades en la preparación y la administración del desflurano retrasaron su entrada en la anestesia. [[K3 s. 133]] Un coeficiente sangre:gas de 0,42 permite un inicio y una finalización rápidos; por ello, el libro indica que se prefiere en cirugías largas y en cirugía bariátrica. [[K3 s. 133]]</p>
<div class="cols">${kart('Enflurano',[
'Este etil metil éter halogenado, isómero estructural del isoflurano, ha cedido su lugar a otros agentes. [[K3 s. 133]]',
'A concentración alta, el EEG muestra un patrón de punta-onda de 3 Hz compatible con actividad de gran mal. [[K3 s. 133]]'
])}${kart('Desflurano',[
'Es un etil metil éter fluorado; su contribución al efecto invernadero es claramente mayor que la del sevoflurano y la del isoflurano. [[K3 s. 133]]',
'Deprime la respiración más que el halotano y menos que el isoflurano y el enflurano. [[K3 s. 133]] A medida que aumenta la concentración, disminuye la ventilación minuto y aumenta la PaCO₂. [[K3 s. 133]] Su olor acre provoca tos y retención de la respiración, por lo que no es adecuado para la inducción. [[K3 s. 133]]',
'Los efectos circulatorios son similares a los del isoflurano, pero por encima de 1 CAM pueden aparecer taquicardia e hipertensión; hay que tener precaución en la cardiopatía isquémica. [[K3 s. 133]] No sensibiliza el corazón a las catecolaminas y reduce la resistencia vascular cerebral y coronaria. [[K3 s. 133]]',
'Como solo se metaboliza el 0,02%, su potencial de toxicidad es muy bajo. [[K3 s. 133]]'
])}</div>
</section>
<section class="wrap blk ders-sec" id="a09e-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="far09e-1"></div><div data-viz="mtf" data-q="far09e-2"></div><div data-viz="mtf" data-q="far09e-3"></div></section>
<section class="wrap blk ders-sec" id="a09e-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>¿Cómo cambia la composición del gas alveolar cuando se administra un agente volátil junto con N₂O? Explique sus consecuencias para la inducción, la finalización de la anestesia y la exposición prolongada al N₂O.</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet">
<li><b>Gradiente.</b> Una fracción inspirada alta de N₂O permite una rápida captación por los capilares. [[K3 s. 125]]</li>
<li><b>Reposición del volumen.</b> Se aspira gas desde la vía aérea hacia el alvéolo; con una fracción alta de N₂O, FA/FI es mayor en ese mismo momento. [[K3 s. 124–125]]</li>
<li><b>Segundo gas.</b> El O₂ y el agente volátil acompañante se concentran; el tiempo de inducción se acorta. [[K3 s. 125–126]]</li>
<li><b>Retorno.</b> Al pasar a aire, el N₂O que vuelve al alvéolo diluye el O₂; el cambio a O₂ al 100% evita la hipoxia por difusión. [[K3 s. 126]]</li>
<li><b>Exposición.</b> La oxidación del cobalto de la B₁₂ reduce la actividad de la metionina sintetasa y la síntesis de ADN; en la médula ósea pueden aparecer cambios megaloblásticos. [[K3 s. 126]]</li></ol>
<div class="note"><b>Dibuje.</b> Muestre en dos dibujos enfrentados el flujo de N₂O entre el alvéolo y el capilar en la inducción y en la finalización; indique si la fracción alveolar de O₂ aumenta o disminuye en cada caso. [[K3 s. 125–126]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Por qué no se puede determinar cuánto N₂O queda en una bala a partir de la presión? [[K3 s. 124]]</li><li>Si el Entonox se separa, ¿cómo cambian la analgesia y el aporte de oxígeno al vaciarse la bala? [[K3 s. 127–128]]</li><li>¿Cómo distingue la producción hepática de fluoruro con el sevoflurano de la formación de compuesto A en el absorbente? [[K3 s. 131–132]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La captación de N₂O concentra el segundo gas; el N₂O que vuelve al alvéolo al final de la anestesia diluye los gases. [[K3 s. 125–126]]</li>
<li>La inactivación de la B₁₂ por el N₂O reduce la síntesis de metionina y de ADN. [[K3 s. 126]]</li>
<li>Si se separan las fases en la bala de Entonox, sale primero un gas en el que predomina el O₂ y al final un gas rico en N₂O e hipóxico. [[K3 s. 128]]</li>
<li>Con el isoflurano disminuye la resistencia vascular sistémica y se desarrolla taquicardia refleja; con el sevoflurano la presión desciende sin que cambie la frecuencia cardiaca. [[K3 s. 128]] [[K3 s. 131]]</li>
<li>En el halotano, el metabolito oxidativo se asocia con el mecanismo de la hepatitis; en el enflurano, el fluoruro se asocia con nefropatía reversible. [[K3 s. 132–133]]</li>
<li>El desflurano permite una recuperación rápida; su olor acre limita la inducción y su bajo punto de ebullición, el uso de un vaporizador clásico. [[K3 s. 133]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="09e"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/09d">← 09d · Agentes inhalatorios: CAM, propiedades físicas y cinética</a><a href="#/dersler/farmakoloji/09f">Siguiente: 09f · Xenón y gases médicos no anestésicos →</a></nav></section>
`
  };
})();
