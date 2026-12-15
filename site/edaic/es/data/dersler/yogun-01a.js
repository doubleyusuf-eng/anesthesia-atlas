VERI.sorular = VERI.sorular || {};
VERI.sorular['yb01a-1'] = {
  no: 1, kok: 'Solución y compartimento', kagit: 'Paper A · Cuidados intensivos', kaynak: '[[K7 s. 2134–2139]]',
  onermeler: [
    { t: 'El denominador de la molalidad es el volumen de la solución en litros.', d: false, n: 'La molalidad es el número de moles por kilogramo de disolvente. [[K7 s. 2134]]' },
    { t: 'Una solución isotónica no modifica el volumen de la célula.', d: true, n: 'La tonicidad se define por su efecto sobre el volumen celular. [[K7 s. 2135]]' },
    { t: 'Las concentraciones de proteínas del plasma y del intersticio son similares.', d: false, n: 'El endotelio restringe el paso de proteínas; su concentración es de 7 g/dL en el plasma y de 2 g/dL en el intersticio. [[K7 s. 2136]] [[K7 s. 2138]]' },
    { t: 'Durante la isquemia, el fallo de la bomba sodio-potasio puede hinchar la célula.', d: true, n: 'Cuando falla la bomba, se altera el equilibrio osmótico intracelular y el agua entra en la célula. [[K7 s. 2136–2137]]' },
    { t: 'La glucosa atraviesa la capa lipídica de la membrana celular sin transportador.', d: false, n: 'Las proteínas transportadoras de la membrana facilitan la difusión de la glucosa. [[K7 s. 2139]]' },
  ],
};
VERI.sorular['yb01a-2'] = {
  no: 2, kok: 'Intercambio capilar y carga de líquido', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2137–2144]]',
  onermeler: [
    { t: 'Cuando la presión intersticial se hace positiva, el líquido libre del tejido puede aumentar con rapidez.', d: true, n: 'El aumento del agua libre en el gel explica el edema y que el volumen adicional pase al intersticio. [[K7 s. 2137]]' },
    { t: 'En el ejemplo capilar del libro, la presión neta en el extremo arterial se dirige hacia fuera del vaso.', d: true, n: 'Frente a los 30 + 5 + 6 mmHg dirigidos hacia fuera actúan 28 mmHg hacia dentro, y quedan 13 mmHg netos hacia fuera. [[K7 s. 2141]]' },
    { t: 'El flujo linfático devuelve a la circulación todo el líquido filtrado.', d: false, n: 'En el modelo clásico, aproximadamente el 10% de lo filtrado vuelve por la vía linfática. [[K7 s. 2140]]' },
    { t: 'En el ejemplo, dos litros de agua libre expanden tanto el medio intracelular como el extracelular.', d: true, n: 'La ganancia de agua es de 1,2 L en el medio intracelular y de 0,8 L en el extracelular. [[K7 s. 2144]]' },
    { t: 'En el mismo ejemplo, dos litros de suero salino isotónico reducen la osmolalidad plasmática.', d: false, n: 'Mientras aumenta el volumen extracelular, la osmolalidad se mantiene en 280 mOsm/kg. [[K7 s. 2144]]' },
  ],
};
VERI.sorular['yb01a-3'] = {
  no: 3, kok: 'Brecha osmolal y control del agua', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2145–2147]]',
  onermeler: [
    { t: 'La urea es un término obligatorio en el cálculo de la osmolalidad efectiva.', d: false, n: 'La urea se excluye del cálculo de la osmolalidad efectiva porque atraviesa fácilmente la membrana celular. [[K7 s. 2145]]' },
    { t: 'En la cetoacidosis puede verse una brecha osmolal.', d: true, n: 'Una concentración alta de cuerpos cetónicos puede aumentar la diferencia entre el valor medido y el calculado. [[K7 s. 2145]]' },
    { t: 'La distensión de la aurícula puede aumentar la eliminación de sodio y agua.', d: true, n: 'La distensión auricular aumenta la liberación de péptido natriurético. [[K7 s. 2146]]' },
    { t: 'El dolor puede aumentar la liberación de ADH independientemente del estímulo osmótico.', d: true, n: 'La actividad simpática que aumenta con el dolor favorece la liberación de ADH. [[K7 s. 2146]]' },
    { t: 'La defensa que aumenta la ingesta de agua frente a la hiperosmolalidad es la sed.', d: true, n: 'La sed estimula la ingesta de agua y constituye la principal defensa frente a la hipernatremia. [[K7 s. 2146–2147]]' },
  ],
};

const YB01A_NAV = [
  ['uyari','Prioridades clínicas'], ['tonisite','Tonicidad'], ['hacim','Compartimentos'], ['bariyer','Dos barreras'],
  ['kapiller','Presiones capilares'], ['bilanco','Balance hídrico'], ['yuk','Carga de líquido'], ['acik','Brecha osmolal'],
  ['kontrol','ADH y sed'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
// Şekil yüklenene kadar aynı seçimlerin kaynaklı açıklamaları okunabilir.
const YB01A_OKUMA = {
  uyari: [
    'Al interpretar el sodio plasmático, valore conjuntamente los signos neurológicos y la velocidad de corrección. [[K7 s. 2132]]',
    'En una alteración del potasio, los efectos cardiacos y la debilidad muscular intensa pueden determinar la urgencia de la reposición intravenosa. [[K7 s. 2133]]',
    'En una alteración del calcio, la presencia de síntomas exige tratamiento rápido; la orientación del tratamiento depende de si el calcio está alto o bajo. [[K7 s. 2133]]',
    'En un paciente con hipofosfatemia grave tras la cirugía, la necesidad de ventilación puede deberse a debilidad muscular. [[K7 s. 2133]]',
    'En el exceso de magnesio destacan la parada respiratoria y cardiaca, y en su déficit el riesgo de arritmia. [[K7 s. 2133]]',
  ],
  tonisite: [
    'El líquido externo isotónico mantiene el volumen de la célula; el contorno discontinuo indica el tamaño inicial de la célula. [[K7 s. 2135]]',
    'En una célula expuesta a un líquido hipotónico entra agua y su límite externo supera el contorno inicial. [[K7 s. 2135]] [[K7 s. 2139]]',
    'En un líquido hipertónico el agua sale de la célula y su volumen final es menor que el inicial. [[K7 s. 2135]] [[K7 s. 2139]]',
  ],
  hacim: [
    'Los 28 L de agua intracelular corresponden al 40% del peso corporal y a aproximadamente el 67% del agua total. [[K7 s. 2135]]',
    'Los 10,5 L de agua del intersticio constituyen el 15% del peso corporal y el 25% del agua total. [[K7 s. 2135]]',
    'Los 3,5 L de agua del plasma son el 5% del peso corporal y aproximadamente el 8% del agua total. [[K7 s. 2135]]',
  ],
  kapiller: [
    'En el extremo arterial, la suma de las tres contribuciones dirigidas hacia fuera supera la presión oncótica plasmática dirigida hacia dentro, y el agua se dirige al tejido. [[K7 s. 2141]]',
    'En el extremo venoso, al disminuir la contribución hidrostática hacia fuera, predomina la presión oncótica plasmática y el flujo neto se dirige hacia el interior del vaso. [[K7 s. 2141]]',
  ],
  odem: [
    'En el primer tramo, cuando aumenta el volumen extracelular, el volumen sanguíneo también sube y el líquido intersticial se incrementa. [[K7 s. 2137–2138]]',
    'Cuando la presión intersticial se hace positiva, el líquido libre se acumula con rapidez; la curva del volumen sanguíneo se aplana mientras aumenta el edema tisular. [[K7 s. 2137–2138]]',
  ],
  bilanco: [
    'Contabilice por separado el agua metabólica y réstela del aporte diario total para calcular el resto. [[K7 s. 2142]]',
    'En la salida diaria, la evaporación por la piel y el sudor son partidas distintas, y la evaporación respiratoria también entra en el balance. [[K7 s. 2142]]',
  ],
  yuk: [
    'En el cálculo de la carga, la osmolalidad inicial de los dos compartimentos es igual, su total es de 42 L y las ganancias iniciales de agua son nulas. [[K7 s. 2143]]',
    'Con suero salino isotónico se mantienen el volumen y la osmolalidad intracelulares, y el aumento del volumen extracelular es igual al volumen administrado. [[K7 s. 2144]]',
    'Al añadir agua libre, la cantidad total de partículas disueltas es constante y la osmolalidad disminuye; ambos compartimentos ganan agua. [[K7 s. 2144]]',
    'En la carga hipertónica sin agua se conserva la cantidad total de agua, y el agua que gana el medio extracelular es igual a la que pierde el intracelular. [[K7 s. 2144]]',
  ],
  acik: [
    'Añada al total calculado de la osmolalidad plasmática el nitrógeno ureico y la glucosa, con las conversiones de unidades del libro. [[K7 s. 2145]]',
    'Al calcular la osmolalidad efectiva, tenga en cuenta que la urea atraviesa fácilmente la membrana celular y conserve el término de la glucosa. [[K7 s. 2145]]',
    'Al interpretar la diferencia entre el total medido y el calculado, considere tanto los solutos inesperados como la fracción de agua del plasma. [[K7 s. 2145]]',
  ],
  kontrol: [
    'La disminución del volumen del osmorreceptor estimula la liberación de ADH por la hipófisis posterior; el riñón retiene agua y la sed favorece la ingesta. [[K7 s. 2146]]',
    'La hinchazón del osmorreceptor suprime la liberación de ADH, y la diuresis acuosa ayuda a que la osmolalidad plasmática vuelva a subir. [[K7 s. 2146]]',
    'La disminución de la tensión de la pared aumenta por vía refleja la liberación de ADH y favorece la reabsorción de agua en el túbulo colector. [[K7 s. 2146]]',
    'El aumento de la distensión suprime la liberación de ADH; la distensión auricular también aumenta la liberación de PNA y contribuye a la eliminación de agua y sodio. [[K7 s. 2146]]',
  ],
};
const yb01aSekil = (ad, baslik, aciklama) => `<figure class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01a_${ad}">${(YB01A_OKUMA[ad] || []).map(m => `<p>${m}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;

SAYFALAR['dersler/yogun/01a'] = {
  grup: 'dersler', eyebrow: 'Cuidados intensivos · Capítulo 1 · Lección 01a', baslik: 'Compartimentos de líquidos, osmolalidad y balance hídrico',
  lede: '¿En qué situación los mismos dos litros de líquido hinchan la célula y en cuál pueden aumentar el edema fuera del vaso? ¿Cómo interpreta por separado el sodio plasmático y el volumen circulante?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${YB01A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb01a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb01a-uyari"><h2>¿Qué hallazgo es prioritario en el periodo perioperatorio?</h2>
<p class="intro">Durante la cirugía, para compensar el déficit de líquido y la pérdida de sangre pueden ser necesarios grandes volúmenes de líquidos intravenosos y componentes sanguíneos. [[K7 s. 2133]]</p>
${yb01aSekil('uyari','Seleccione el electrolito y vea la función amenazada','Las alteraciones notables de líquidos y electrolitos pueden afectar con rapidez a la circulación, al sistema nervioso y a la función neuromuscular. [[K7 s. 2133]]')}
${yb01aSekil('periop_res','Fluidoterapia y monitorización posoperatorias','Seleccione los dispositivos junto a la cama para ver con qué hallazgo clínico se relacionan.')}
<p>En el periodo perioperatorio estas alteraciones son frecuentes. [[K7 s. 2133]] Para la evaluación del volumen y la elección del líquido a administrar, consulte la lección sobre <a href="#/dersler/klinik/25a">tratamiento clínico con líquidos</a>; para la respuesta de los tampones, la de <a href="#/dersler/fizyoloji/70">fisiología del equilibrio ácido-base</a>.</p>
<div class="yb01a-kartlar">
<article class="card"><h3>Sodio y volumen</h3><p>Los signos de la hiponatremia grave suelen aparecer con un sodio plasmático inferior a 120 mEq/L. [[K7 s. 2132]] La corrección demasiado rápida se asocia a desmielinización en la protuberancia (mielinólisis central pontina) y al síndrome de desmielinización osmótica, que afecta a zonas pontinas o extrapontinas. [[K7 s. 2132]] Las secuelas neurológicas pueden ser transitorias o permanentes. [[K7 s. 2132]]</p><p>Con el aumento del volumen extracelular, el edema pulmonar intersticial o alveolar, un derrame pleural grande o el exceso de líquido ascítico pueden alterar el intercambio gaseoso. [[K7 s. 2132]]</p></article>
<article class="card"><h3>Potasio</h3><p>El cloruro potásico intravenoso se reserva en general para pacientes con signos cardiacos evidentes o debilidad muscular intensa, o con riesgo de ello. [[K7 s. 2133]] El primer objetivo es eliminar el peligro inmediato; la reposición completa del déficit de potasio es un objetivo aparte. [[K7 s. 2133]] El libro recomienda corregir siempre la hiperpotasemia superior a 6 mEq/L porque puede ser mortal. [[K7 s. 2133]]</p></article>
<article class="card"><h3>Calcio</h3><p>La hipercalcemia sintomática exige tratamiento rápido. [[K7 s. 2133]] K7 describe la rehidratación inicial con suero salino intravenoso seguida de una diuresis de 200–300 mL/h inducida con un diurético de asa para acelerar la eliminación de calcio. [[K7 s. 2133]] La hipocalcemia sintomática es una urgencia; el libro indica administrar de inmediato por vía intravenosa 3–5 mL de cloruro de calcio al 10% o 10–20 mL de gluconato de calcio al 10%. [[K7 s. 2133]]</p></article>
<article class="card"><h3>Fosfato y magnesio</h3><p>En la hipofosfatemia grave, la debilidad muscular puede requerir en algunos pacientes ventilación mecánica posoperatoria. [[K7 s. 2133]] La hipermagnesemia grave puede causar parada respiratoria y cardiaca. [[K7 s. 2133]] La hipomagnesemia aislada predispone a la arritmia cardiaca, por lo que debe corregirse antes de un procedimiento electivo. [[K7 s. 2133]]</p></article></div></section>

<section class="wrap blk ders-sec" id="yb01a-tonisite"><h2>¿Qué significa para la célula la concentración de la solución de la bolsa?</h2>
<p class="intro">Al describir una solución, lea por separado la cantidad de soluto, el número de partículas que genera y su efecto sobre el volumen celular. [[K7 s. 2134–2135]]</p>
${yb01aSekil('tonisite','Cambie el líquido externo y observe la respuesta de la célula','La célula se hincha en un medio hipotónico, se encoge en uno hipertónico y mantiene su volumen en uno isotónico. [[K7 s. 2135]]')}
<p>En la clínica se usan, junto con las unidades del SI, las expresiones antiguas de concentración. [[K7 s. 2134]] La cantidad se expresa en gramos, moles o equivalentes, y el denominador puede ser el volumen de la solución o la masa del disolvente. [[K7 s. 2134]]</p>
<dl class="yb01a-sozluk">
<dt>Mol y equivalente</dt><dd>Un mol corresponde a 6,02 × 10²³ moléculas. [[K7 s. 2134]] El número de equivalentes de un ion es el producto de la cantidad de moles por la magnitud de su valencia. [[K7 s. 2134]] En un litro de solución 1 M de MgCl₂ hay 2 equivalentes de magnesio y 2 de cloruro. [[K7 s. 2134]]</dd>
<dt>Molaridad y molalidad</dt><dd>La molaridad da el número de moles en un litro de solución (mol/L o M) y la molalidad el número de moles en un kilogramo de disolvente. [[K7 s. 2134]]</dd>
<dt>Osmol y osmolalidad</dt><dd>Un mol de una sustancia que no se disocia es un osmol; en la ionización completa se cuenta el número de partículas que forma un mol. [[K7 s. 2134]] Un mol de NaCl daría idealmente dos osmoles, pero la interacción catión-anión reduce la actividad y la sal se comporta como si estuviera ionizada en un 75%. [[K7 s. 2134–2135]]</dd>
<dt>¿Volumen o masa?</dt><dd>La osmolaridad es el número de osmoles por litro de solución y la osmolalidad el número de osmoles por kilogramo de disolvente. [[K7 s. 2135]] La tonicidad, que a menudo se usa como sinónimo de estos términos, se define por el cambio que produce la solución en el volumen celular. [[K7 s. 2135]]</dd></dl>
<p>En la ósmosis, la diferencia de concentración de las partículas que no atraviesan la membrana semipermeable atrae el agua hacia el lado donde la concentración de esas partículas es mayor. [[K7 s. 2134]] La presión que hay que aplicar en ese lado para detener la entrada neta de agua es la presión osmótica. [[K7 s. 2134]]</p>
<p>La energía cinética media de las partículas es similar con independencia de su masa; por ello, la presión osmótica suele estar determinada por el número de partículas que no atraviesan la membrana. [[K7 s. 2132]] Una diferencia de 1 mOsm/L entre dos soluciones genera una presión osmótica de 19,3 mmHg. [[K7 s. 2135]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-hacim"><h2>El denominador del agua total y el lugar del sodio</h2>
<p class="intro">El líquido extracelular lleva nutrientes y electrolitos a las células y retira los desechos; su porción circulante tiene una importancia vital. [[K7 s. 2137]]</p>
${yb01aSekil('hacim','Seleccione un compartimento en un varón de 70 kg','La membrana celular separa el medio intracelular del extracelular, y el endotelio vascular separa el plasma del líquido intersticial. [[K7 s. 2135]]')}
<p>Al trasladar <a href="#/dersler/fizyoloji/01">la distribución básica de los líquidos corporales</a> al cálculo clínico, indique el denominador. [[K7 s. 2135]] En un varón medio de 70 kg, el agua total es de 42 L, el 60% del peso corporal. [[K7 s. 2135]] De ellos, 28 L están dentro de las células, 10,5 L fuera de las células y del endotelio vascular y 3,5 L dentro de los vasos. [[K7 s. 2135]]</p>
<p>Al nacer, alrededor del 75% del peso es agua y al mes de edad el 65%. [[K7 s. 2142]] En el adulto, la proporción de agua es del 60% en el varón y del 50% en la mujer; el libro explica la diferencia por la proporción de tejido adiposo. [[K7 s. 2142]] En la obesidad y en la edad avanzada, el porcentaje de agua corporal también disminuye al aumentar el de grasa. [[K7 s. 2142]]</p>
<h3>¿Qué sustancia queda de qué lado?</h3>
<p>La permeabilidad selectiva de las membranas retiene sustancias distintas a cada lado, y su efecto osmótico determina el volumen de agua del compartimento. [[K7 s. 2136]] En la comparación siguiente, los iones se expresan en mEq/L, la proteína en g/dL y la masa molar en g/mol. [[K7 s. 2136]]</p>
<table class="yb01a-tablo"><caption>Concentraciones y masas molares por compartimento [[K7 s. 2136]]</caption><thead><tr><th>Sustancia</th><th>Intracelular</th><th>Plasma</th><th>Intersticio</th><th>Masa molar</th></tr></thead><tbody>
${[
  ['Sodio','10','145','142','23,0'], ['Potasio','140','4','4','39,1'], ['Calcio','&lt;1','3','3','40,1'],
  ['Magnesio','50','2','2','24,3'], ['Cloruro','4','105','110','35,5'], ['Bicarbonato','10','24','28','61,0'],
  ['Fósforo','75','2','2','31,0'], ['Proteína','16','7','2','—']
].map(([ad,...hucre])=>`<tr><th scope="row">${ad}</th>${hucre.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}
</tbody></table>
<p>Los 31 g/mol de la fila del fósforo corresponden al elemento; la masa molar del fosfato (PO₄³⁻) es de 95 g/mol. [[K7 s. 2136]]</p>
<p>La membrana celular es impermeable al Na⁺ y, en menor medida, al K⁺. [[K7 s. 2136]] La bomba que utiliza ATP expulsa tres Na⁺ e introduce dos K⁺, de modo que el principal determinante osmótico es el potasio en el interior y el sodio en el exterior. [[K7 s. 2136]]</p>
<p>Los aniones proteicos que permanecen en la célula atraen agua; la proporción desigual en que la bomba intercambia los iones evita la hiperosmolalidad intracelular relativa. [[K7 s. 2136–2137]] Cuando la bomba falla en la isquemia o la hipoxia, la célula se hincha progresivamente. [[K7 s. 2137]] El cambio del volumen extracelular se relaciona con la cantidad total de sodio corporal, que depende de la ingesta, de la eliminación renal y de las pérdidas extrarrenales. [[K7 s. 2137]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-bariyer"><h2>Dos obstáculos entre el plasma y la célula</h2>
<p class="intro">La composición electrolítica del plasma y del líquido intersticial es similar; en cambio, el endotelio limita en gran medida el paso de las proteínas plasmáticas, sobre todo de la albúmina. [[K7 s. 2138]]</p>
${yb01aSekil('bariyer','Sección desde la luz hasta la célula tisular','La pared capilar contiene una sola capa de células endoteliales y su membrana basal. [[K7 s. 2139]]')}
<p>Gran parte del intercambio de agua y solutos entre compartimentos se produce por difusión, que nace del movimiento aleatorio de las moléculas debido a su energía cinética. [[K7 s. 2138]] Su velocidad depende de la permeabilidad de la membrana y de la diferencia de concentración, y también de la diferencia de presión, porque la presión aumenta la energía cinética. [[K7 s. 2138–2139]] Para las partículas cargadas también importa la diferencia de potencial eléctrico entre los dos lados de la membrana. [[K7 s. 2139]]</p>
<div class="yb01a-kartlar"><article class="card"><h3>Endotelio capilar</h3>
<p>La pared típica tiene unos 0,5 µm de grosor y la hendidura entre células vecinas, 6–7 nm de ancho. [[K7 s. 2139]] El oxígeno, el dióxido de carbono, el agua y las sustancias liposolubles pueden atravesar las membranas de las dos caras de la célula endotelial. [[K7 s. 2139]] Las sustancias hidrosolubles pequeñas, como el sodio, el cloruro, el potasio y la glucosa, atraviesan con facilidad la hendidura entre células. [[K7 s. 2139]]</p>
<p>Las proteínas plasmáticas grandes atraviesan con dificultad estas hendiduras; el libro cita como excepción el hígado y el pulmón, que tienen hendiduras más anchas. [[K7 s. 2139]] La proteína que llega al intersticio vuelve a la circulación por la linfa, y la concentración de proteínas de este líquido se mantiene en torno a 2 g/dL. [[K7 s. 2138]]</p></article>
<article class="card"><h3>Membrana de la célula tisular</h3>
<p>Por la bicapa lipídica pueden pasar directamente el oxígeno, el dióxido de carbono, el agua y las moléculas liposolubles. [[K7 s. 2139]] El Na⁺, el K⁺ y el Ca²⁺ pasan por canales iónicos específicos, y la apertura del canal depende del voltaje o, en algunos canales, de la unión de un ligando como la acetilcolina al receptor. [[K7 s. 2139]]</p>
<p>La glucosa y los aminoácidos pasan por difusión facilitada, uniéndose de forma reversible a transportadores de la membrana. [[K7 s. 2139]] El agua se dirige del lado de baja osmolalidad al de alta osmolalidad por la diferencia que generan las sustancias que no pueden atravesar la membrana. [[K7 s. 2139]] <a href="#/dersler/fizyoloji/04">Transporte a través de la membrana celular</a></p></article></div></section>

<section class="wrap blk ders-sec" id="yb01a-kapiller"><h2>¿Cuándo se acumula en el tejido el líquido filtrado?</h2>
<p class="intro">La dirección del agua a través de la pared capilar depende de fuerzas hidrostáticas y osmóticas, y ambas actúan en los extremos arterial y venoso. [[K7 s. 2140]]</p>
${yb01aSekil('kapiller','Cambie de posición y sume las cuatro presiones','En el ejemplo clásico de K7, hay tendencia a la filtración hacia fuera en el extremo arterial y al retorno hacia dentro en el venoso. [[K7 s. 2140–2141]]')}
<p>En el extremo arterial, la presión hidrostática capilar aporta 30 mmHg hacia fuera. [[K7 s. 2141]] La presión hidrostática negativa del intersticio añade 5 mmHg hacia fuera y el efecto oncótico de las proteínas intersticiales, otros 6 mmHg. [[K7 s. 2141]] Con una presión oncótica plasmática de 28 mmHg hacia dentro, la presión neta es de 13 mmHg hacia fuera. [[K7 s. 2141]]</p>
<p>En el extremo venoso, la contribución hidrostática capilar baja a 10 mmHg; si las otras tres contribuciones no cambian, la presión neta es de 7 mmHg hacia dentro. [[K7 s. 2141]] La magnitud de las fuerzas varía según el lecho tisular. [[K7 s. 2140]] El tono del esfínter precapilar determina la presión capilar arterial. [[K7 s. 2140]] En el glomérulo, que requiere una presión alta, el tono del esfínter precapilar es bajo; en los capilares musculares, de baja presión, el tono es alto. [[K7 s. 2140]]</p>
<p>En el modelo del libro, alrededor del 90% de lo filtrado se reabsorbe hacia los capilares y el 10% restante (unos 2 mL/min) vuelve desde el intersticio al interior del vaso por la linfa. [[K7 s. 2140]] <a href="#/dersler/fizyoloji/36">Capilares y endotelio</a> · <a href="#/dersler/fizyoloji/39">Sistema linfático</a></p>
${yb01aSekil('odem','Observe el volumen sanguíneo mientras se llena el intersticio','Al principio, el aumento del volumen extracelular se reparte entre ambos compartimentos y después se concentra sobre todo en el tejido. [[K7 s. 2137–2138]]')}
<p>Normalmente, la mayor parte del agua intersticial está en forma de gel unido a proteoglucanos, el líquido libre es escaso y se considera que la presión tisular es de unos −5 mmHg. [[K7 s. 2137]] Al aumentar el volumen, la presión sube y, cuando se hace positiva, la cantidad de agua libre en el gel aumenta con rapidez. [[K7 s. 2137]] En esta fase, el volumen adicional solo expande el intersticio y el edema tisular se hace evidente. [[K7 s. 2137]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-bilanco"><h2>Cierre el balance hídrico diario</h2>
<p class="intro">En el adulto normal, el ingreso medio diario de 2.500 mL de agua compensa una pérdida de agua de la misma cantidad. [[K7 s. 2142]]</p>
${yb01aSekil('bilanco','Compare el ingreso de agua y las vías de pérdida','Los aproximadamente 300 mL de agua que se forman cuando el metabolismo utiliza sustratos energéticos están incluidos en el ingreso diario total. [[K7 s. 2142]]')}
<p>De la salida media diaria, 1.500 mL se pierden con la orina, 400 mL por evaporación respiratoria y 400 mL por evaporación cutánea. [[K7 s. 2142]] Las pérdidas por el sudor y las heces, de 100 mL por cada vía, elevan el total a 2.500 mL. [[K7 s. 2142]]</p>
<p>La evaporación también contribuye a la termorregulación: por esta vía se produce el 20–25% de la pérdida normal de calor. [[K7 s. 2142]] Para conservar el contenido de agua de los tejidos, la osmolalidad intracelular y extracelular se controla estrechamente, y un cambio del volumen celular puede causar una pérdida notable de función, sobre todo en el cerebro. [[K7 s. 2142]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-yuk"><h2>Del mismo punto de partida a tres cargas de líquido distintas</h2>
<p class="intro">En el líquido extracelular, la osmolalidad es la suma de las concentraciones de las partículas disueltas, y alrededor del 90% corresponde al sodio y a sus aniones acompañantes. [[K7 s. 2142]]</p>
${yb01aSekil('yuk','Estime el volumen de los dos compartimentos antes de elegir la carga','Como los medios intracelular y extracelular están en equilibrio osmótico, el sodio plasmático suele reflejar la osmolalidad de todo el cuerpo. [[K7 s. 2143]]')}
<p>En una primera aproximación, la osmolalidad plasmática se escribe ≈ 2 × [Na⁺]. [[K7 s. 2142]] Para todo el cuerpo, el numerador es la cantidad total de osmoles dentro y fuera de las células y el denominador es el agua corporal total. [[K7 s. 2143]] Al contar los principales cationes y los aniones que los acompañan, el numerador es aproximadamente 2 × (cantidad de Na⁺ extracelular + cantidad de K⁺ intracelular). [[K7 s. 2142–2143]] Por ello, las pérdidas importantes de potasio pueden contribuir a la hiponatremia. [[K7 s. 2143]]</p>
<div class="note plain"><b>Nota del Atlas.</b> En la ecuación combinada, el libro conserva el factor 2 en el numerador para la concentración plasmática de Na⁺. [[K7 s. 2143]] Al combinar las dos relaciones anteriores, este factor se simplifica y se obtiene [Na⁺] ≈ (cantidad de Na⁺ extracelular + cantidad de K⁺ intracelular) / agua corporal total. [[K7 s. 2142–2143]]</div>
<div class="yb01a-kartlar">
<article class="card"><h3>Cálculo inicial</h3><p>El cálculo de carga de K7 reparte, como ejemplo, 42 L de agua de un varón de 70 kg en 25 L de líquido intracelular y 17 L de extracelular. [[K7 s. 2143–2145]] Si se parte de 280 mOsm/kg en ambos, de los 11.760 mOsm totales, 7.000 están dentro y 4.760 fuera. [[K7 s. 2143]] Inicialmente, la ganancia neta de agua es nula en ambos medios y el sodio extracelular es 280 / 2 = 140 mEq/L. [[K7 s. 2143]]</p></article>
<article class="card"><h3>2 L de suero salino isotónico</h3><p>El agua total pasa a 44 L y la cantidad total de partículas sube a 12.320 mOsm; la osmolalidad sigue en 280 mOsm/kg. [[K7 s. 2144]] Los 5.320 mOsm del exterior se distribuyen en 19 L, mientras que en el interior se mantienen 7.000 mOsm y 25 L. [[K7 s. 2144]] Los dos litros administrados quedan íntegramente en el medio extracelular. [[K7 s. 2144]]</p></article>
<article class="card"><h3>2 L de agua libre</h3><p>Como el agua llega a 44 L sin añadir osmoles, la osmolalidad es 11.760 / 44 ≈ 267 mOsm/kg. [[K7 s. 2144]] El agua intracelular sube a 7.000 / 267 ≈ 26,2 L y la extracelular a 17,8 L; las ganancias son de 1,2 y 0,8 L, respectivamente. [[K7 s. 2144]] En el cálculo redondeado de K7, el sodio extracelular desciende a unos 133 mEq/L. [[K7 s. 2144]]</p></article>
<article class="card"><h3>Carga hipertónica sin agua</h3><p>La tabla denomina este ejemplo «600 mEq de NaCl» y en el cálculo añade 600 mOsm al medio extracelular. [[K7 s. 2144]] Con este supuesto numérico, 12.360 mOsm / 42 kg ≈ 294 mOsm/kg. [[K7 s. 2144]] Los 5.360 mOsm del exterior retienen unos 18,2 L de agua y en el interior quedan 23,8 L. [[K7 s. 2144]] Así, 1,2 L de agua pasan del interior al exterior y el sodio extracelular sube a unos 147 mEq/L. [[K7 s. 2144]]</p></article></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro usa mEq en el título de la carga hipertónica, pero los volúmenes de las filas se obtienen añadiendo 600 mOsm de partículas. [[K7 s. 2144]] Como el equivalente cuenta la carga eléctrica y el osmol la cantidad de partículas, estas dos unidades no son intercambiables. [[K7 s. 2134]]</div></section>

<section class="wrap blk ders-sec" id="yb01a-acik"><h2>Si el valor medido supera al calculado</h2>
<p class="intro">En la enfermedad, la glucosa y, en menor medida, la urea pueden contribuir de forma significativa a la osmolalidad extracelular. [[K7 s. 2145]]</p>
${yb01aSekil('acik','¿Qué partículas entran en el cálculo?','La urea atraviesa fácilmente la membrana celular, por lo que se excluye del cálculo de la osmolalidad efectiva. [[K7 s. 2145]]')}
<p><b>Osmolalidad calculada ≈ 2 × [Na⁺] + glucosa / 18 + BUN / 2,8</b>, con el resultado en mOsm/kg. [[K7 s. 2145]] Utilice el sodio en mEq/L y la glucosa y el nitrógeno ureico en sangre (BUN) en mg/dL. [[K7 s. 2145]] Para la osmolalidad efectiva se toma 2 × [Na⁺] + glucosa / 18. [[K7 s. 2145]]</p>
<p>K7 indica el intervalo plasmático habitual, en unidades de volumen, como 280–290 mOsm/L. [[K7 s. 2145]] Por cada aumento de 62 mg/dL de glucosa se espera un descenso de aproximadamente 1 mEq/L del sodio plasmático. [[K7 s. 2145]] A la diferencia entre la osmolalidad medida y la osmolalidad total calculada se la denomina <b>brecha osmolal</b>. [[K7 s. 2145]]</p>
<ul><li><b>Molécula que no entra en el cálculo.</b> Una brecha notable sugiere una concentración plasmática alta de una sustancia osmóticamente activa, como etanol, metanol, etilenglicol, alcohol isopropílico o manitol. [[K7 s. 2145]]</li>
<li><b>Soluto acumulado o administrado.</b> Las moléculas pequeñas retenidas en la enfermedad renal crónica, los cuerpos cetónicos aumentados en la cetoacidosis o las grandes cantidades de glicina absorbidas durante la resección transuretral de la próstata pueden generar una brecha. [[K7 s. 2145]] <a href="#/dersler/klinik/12a">Síndrome de RTUP</a></li>
<li><b>Fracción de agua del plasma.</b> Normalmente, el 93% del plasma es agua y el 7% lípidos y proteínas. [[K7 s. 2145]] En caso de hiperlipidemia o hiperproteinemia marcadas, aumenta el volumen no acuoso y la medición del sodio plasmático puede dar un valor bajo, mientras que el sodio de la fase acuosa y la osmolalidad real pueden ser normales. [[K7 s. 2145]] También en este caso puede verse una brecha osmolal. [[K7 s. 2145]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01a-kontrol"><h2>¿Cuánta agua retiene el riñón y cuánta bebe el paciente?</h2>
<p class="intro">El hipotálamo mantiene la osmolalidad plasmática en un intervalo estrecho regulando la eliminación de agua mediante la hormona antidiurética (ADH) y su ingesta mediante la sed. [[K7 s. 2146]]</p>
${yb01aSekil('kontrol','Cambie el estímulo y observe la respuesta hídrica','La osmolalidad extracelular y el grado de llenado vascular influyen en la liberación de ADH por vías distintas. [[K7 s. 2146]]')}
${yb01aSekil('adhyol_res','Estructuras que determinan la liberación de ADH y la reabsorción de agua','Localice primero el hipotálamo y la hipófisis posterior, después los receptores de distensión de la circulación y la diana en el riñón.')}
<ul><li><b>Cuando aumenta la osmolalidad</b>, las neuronas sensibles del hipotálamo pierden agua y se encogen, y la hipófisis posterior libera ADH. [[K7 s. 2146]] La reabsorción de agua en los túbulos colectores aumenta de forma notable y la osmolalidad plasmática desciende hacia su valor normal. [[K7 s. 2146]] <a href="#/dersler/fizyoloji/69">Equilibrio de agua y electrolitos en el riñón</a></li>
<li><b>Cuando desciende la osmolalidad</b>, los osmorreceptores se hinchan, la liberación de ADH se suprime y la diuresis acuosa eleva la osmolalidad hacia lo normal. [[K7 s. 2146]] Al metabolizarse la ADH circulante, la diuresis alcanza su máximo a los 90–120 min. [[K7 s. 2146]] Si la liberación se suprime por completo, el riñón puede eliminar hasta 10–20 L de agua al día. [[K7 s. 2146]]</li>
<li><b>Cuando disminuye la tensión de la pared</b>, los barorreceptores carotídeos y los receptores de baja presión de la aurícula, las venas cavas y las arterias pulmonares median un aumento reflejo de la ADH. [[K7 s. 2146]] El aumento de la distensión suprime la ADH, mientras que el péptido natriurético auricular (PNA), cuya liberación aumenta al distenderse la aurícula, favorece la eliminación renal de sodio y agua. [[K7 s. 2146]] La actividad simpática que acompaña al dolor, al estrés emocional y a la hipoxia también aumenta la liberación de ADH. [[K7 s. 2146]]</li>
<li><b>Cuando se necesita ingerir agua</b>, el aumento de la osmolalidad estimula los osmorreceptores del área preóptica lateral del hipotálamo y la sed lleva a la persona a beber. [[K7 s. 2146]] La hipoosmolalidad suprime este deseo. [[K7 s. 2146]] Por ser el único mecanismo capaz de aumentar la ingesta de agua, la sed es la principal defensa frente a la hiperosmolalidad y la hipernatremia. [[K7 s. 2147]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01a-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="yb01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01a-p2"><h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>La absorción excesiva de glicina durante la resección transuretral de la próstata puede asociarse a una brecha osmolal. [[K7 s. 2145]] En cuidados intensivos, ¿cómo evaluaría en este caso el sodio plasmático, la osmolalidad y el efecto respiratorio de la carga de volumen?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Interpreto el sodio plasmático junto con la glucosa; en caso de hiperglucemia marcada, la concentración de sodio puede disminuir. [[K7 s. 2145]]</li><li>Calculo la osmolalidad total con el sodio, la glucosa y el BUN, y obtengo la diferencia con el valor medido. [[K7 s. 2145]] La carga de glicina es un ejemplo de partículas que no aparecen en el cálculo. [[K7 s. 2145]]</li><li>Excluyo la urea del cálculo de la osmolalidad efectiva y explico la tonicidad por su efecto sobre el volumen celular. [[K7 s. 2135]] [[K7 s. 2145]]</li><li>Valoro que, con el aumento de volumen, el edema pulmonar intersticial o alveolar y los derrames grandes pueden alterar el intercambio gaseoso. [[K7 s. 2132]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Muestre al inicio 25 L de agua intracelular y 17 L de agua extracelular, y compare las distribuciones finales con 2 L de suero salino isotónico y con 2 L de agua libre. [[K7 s. 2143–2144]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿En qué condiciones puede medirse un sodio plasmático bajo a pesar de un sodio normal en la fase acuosa? [[K7 s. 2145]]</li><li>¿Qué receptores de volumen influyen en la liberación de ADH? [[K7 s. 2146]]</li><li>Si la hiponatremia se corrige demasiado rápido, ¿qué secuelas neurológicas pueden aparecer? [[K7 s. 2132]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb01a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El sodio total se relaciona con el volumen extracelular, mientras que la concentración plasmática de sodio suele reflejar la osmolalidad de los líquidos corporales. [[K7 s. 2137]] [[K7 s. 2143]]</li>
<li>El suero salino isotónico permanece en el medio extracelular, el agua libre se distribuye en ambos medios y la carga hipertónica extrae agua de la célula. [[K7 s. 2144]]</li>
<li>Para la brecha osmolal, compare el valor medido con la osmolalidad total calculada; para el volumen celular, interprete la osmolalidad efectiva. [[K7 s. 2135]] [[K7 s. 2145]]</li>
<li>La ADH reduce la eliminación de agua y la sed aumenta la ingesta de agua frente a la hiperosmolalidad. [[K7 s. 2146–2147]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/yogun">← Índice</a><a href="#/dersler/yogun/01b">Siguiente: Hiperosmolalidad/hipernatremia e hipoosmolalidad/hiponatremia →</a></nav></section>`,
};
