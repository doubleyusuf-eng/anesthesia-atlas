/* Fizyoloji Bölüm 81 · Tiroit, paratiroit ve adrenal bezler (K1 İngilizce baskı s. 396–404).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz81-1'] = {
  no: 1, kok: 'Sobre las hormonas tiroideas y las enfermedades tiroideas:', kagit: 'Paper A · fisiología, Capítulo 81', kaynak: '[[K1 s. 396–398]]',
  onermeler: [
    { t: 'Aproximadamente el 90% de la hormona que secreta el tiroides es T3.', d: false, n: 'Falso. El 90% de la hormona liberada es T4, de acción débil, y solo el 10% es T3, de acción potente. [[K1 s. 396]]' },
    { t: 'La semivida de la T4 es de unos 7 días y la de la T3, de unas 24 horas.', d: true, n: 'Verdadero. El gran depósito que forman la T3 y la T4 unidas explica por qué los síntomas del hipotiroidismo aparecen tarde. [[K1 s. 396]]' },
    { t: 'El carbimazol y el propiltiouracilo actúan sobre todo bloqueando el cotransportador Na⁺/I⁻.', d: false, n: 'Falso. Inhiben sobre todo la oxidación I⁻ → I₂ catalizada por la peroxidasa tiroidea; sin I₂ no se puede yodar la tirosina. [[K1 s. 398]]' },
    { t: 'El acoplamiento oxidativo de dos moléculas de DIT forma T4 y el de MIT con DIT forma T3.', d: true, n: 'Verdadero. El acoplamiento ocurre sobre la tiroglobulina y la TSH lo acelera. [[K1 s. 397]]' },
    { t: 'En la oftalmopatía de Graves, los fármacos antitiroideos, el radioyodo y la tiroidectomía no son eficaces.', d: true, n: 'Verdadero. Los autoanticuerpos causan la oftalmopatía; se trata con corticoides o con cirugía de reducción de volumen. [[K1 s. 398]]' },
  ],
};
VERI.sorular['fiz81-2'] = {
  no: 2, kok: 'Sobre la homeostasis del calcio:', kagit: 'Paper A · fisiología, Capítulo 81', kaynak: '[[K1 s. 399–401]]',
  onermeler: [
    { t: 'En la hipoalbuminemia el Ca²⁺ plasmático total disminuye, mientras que el Ca²⁺ ionizado no cambia.', d: true, n: 'Verdadero. Ca²⁺ corregido = Ca²⁺ medido + 0,02 × (40 − albúmina, g/L); o bien se mide el Ca²⁺ ionizado en la gasometría. [[K1 s. 399]]' },
    { t: 'La hipocalcemia hiperpolariza la membrana de las células excitables.', d: false, n: 'Falso. La hipocalcemia modifica la permeabilidad de la membrana al Na⁺ y la despolariza hacia el potencial umbral; el resultado es la tetania. [[K1 s. 399]]' },
    { t: 'La PTH aumenta la reabsorción renal de fosfato.', d: false, n: 'Falso. La PTH aumenta la reabsorción renal de Ca²⁺ y disminuye la de fosfato. [[K1 s. 399]]' },
    { t: 'El paso limitante en la síntesis de calcitriol es la 1-α-hidroxilación renal, y la PTH aumenta la cantidad de la enzima que cataliza este paso.', d: true, n: 'Verdadero. Por eso la PTH controla directamente el nivel plasmático de calcitriol. [[K1 s. 400]]' },
    { t: 'La calcitonina se secreta cuando el Ca²⁺ plasmático desciende por debajo de 2,2 mmol/L.', d: false, n: 'Falso. Las células C parafoliculares del tiroides solo secretan calcitonina cuando el Ca²⁺ plasmático supera 2,4 mmol/L; la hormona reduce el Ca²⁺. [[K1 s. 400]]' },
  ],
};
VERI.sorular['fiz81-3'] = {
  no: 3, kok: 'Sobre las glándulas suprarrenales:', kagit: 'Paper A · fisiología, Capítulo 81', kaynak: '[[K1 s. 401–404]]',
  onermeler: [
    { t: 'La zona glomerular es la capa más interna de la corteza y produce andrógenos.', d: false, n: 'Falso. La zona glomerular es la capa más externa y produce aldosterona; los andrógenos los produce la zona reticular, la más interna. [[K1 s. 401]]' },
    { t: 'La hiperpotasemia estimula directamente la secreción de aldosterona en la corteza suprarrenal.', d: true, n: 'Verdadero. La hipopotasemia, en cambio, la reduce; aun así, el estímulo más importante sigue siendo la angiotensina II. [[K1 s. 402]]' },
    { t: 'El etomidato suprime la síntesis de cortisol al inhibir de forma reversible la 11-β-hidroxilasa.', d: true, n: 'Verdadero. La enzima convierte el 11-desoxicortisol en cortisol; bajo estrés surge el riesgo de insuficiencia corticosuprarrenal. [[K1 s. 402]]' },
    { t: 'La PNMT, que convierte la noradrenalina en adrenalina, se encuentra en las células cromafines de la médula suprarrenal y no en las terminaciones nerviosas simpáticas.', d: true, n: 'Verdadero. La noradrenalina también puede sintetizarse en las terminaciones nerviosas simpáticas, mientras que la adrenalina solo en la médula suprarrenal. [[K1 s. 403]]' },
    { t: 'La secreción de catecolaminas de la médula suprarrenal está controlada por retroalimentación negativa.', d: false, n: 'Falso. A diferencia de las hormonas corticales, la médula responde a la actividad simpática; la secreción de catecolaminas no tiene control por retroalimentación negativa. [[K1 s. 403]]' },
  ],
};

const D81_NAV = [
  ['d81-hormon', 'T3, T4 y sus efectos'], ['d81-sentez', 'Síntesis hormonal'], ['d81-eksen', 'Eje y TSH'],
  ['d81-graves', 'Enfermedad de Graves'], ['d81-cerrahi', 'Cirugía tiroidea'], ['d81-kalsiyum', 'Calcio'],
  ['d81-denge', 'PTH y calcitonina'], ['d81-vitd', 'Vitamina D'], ['d81-adrenal', 'Estructura suprarrenal'],
  ['d81-aldo', 'Aldosterona'], ['d81-kortizol', 'Cortisol'], ['d81-katekol', 'Síntesis de catecolaminas'],
  ['d81-salgi', 'Secreción y efectos'], ['d81-p1', 'Part I'], ['d81-p2', 'Part II'], ['d81-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/81'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 9 · Capítulo 81', baslik: 'Tiroides, paratiroides y glándulas suprarrenales',
  lede: 'El tiroides regula el ritmo del metabolismo, las paratiroides la calcemia y las suprarrenales el equilibrio hidrosalino, la respuesta al estrés y la secreción de catecolaminas; las tres glándulas tienen relevancia directa en el quirófano. [[K1 s. 396–404]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D81_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d81-hormon">
  <h2>Hormonas tiroideas y efectos de la T3</h2>
  <p class="intro">En la parte anterior del cuello, el tiroides, cuyos dos lóbulos se unen por el istmo, secreta dos hormonas: la T4, que se libera en abundancia pero es de acción débil, y la T3, que se libera en poca cantidad pero es la verdaderamente activa. [[K1 s. 396]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Efectos del descenso y del aumento de la T3 en los órganos</h3></div>
    <div data-viz="f81_etki"></div>
    <p class="viz-cap" aria-live="polite"><b>Hipertiroidismo.</b> Aumentan la tasa metabólica basal, el consumo de O₂ y la producción de CO₂; en el corazón aumenta el número de receptores β y sube el gasto cardiaco. Seleccione el hipotiroidismo y compare. [[K1 s. 396]]</p>
    <p class="viz-foot">Mapa esquemático de órganos; las flechas indican solo la dirección y la magnitud es cualitativa.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>T3 (triyodotironina)</th><th>T4 (tiroxina)</th></tr></thead>
    <tbody>
      <tr><td>Proporción de la hormona liberada</td><td>10%</td><td>90% (producto principal)</td></tr>
      <tr><td>Actividad biológica</td><td>potente</td><td>débil</td></tr>
      <tr><td>Unión a proteínas</td><td>99,7%; según el libro, sobre todo a la albúmina</td><td>muy alta; sobre todo a la globulina fijadora de tiroxina (TBG)</td></tr>
      <tr><td>Semivida</td><td>24 horas</td><td>7 días</td></tr>
      <tr><td>Destino</td><td>solo la fracción libre pasa al tejido</td><td>la mitad se convierte en T3 en la periferia y la otra mitad en T3 inversa inactiva (rT3)</td></tr>
    </tbody></table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>La T3 y la T4 unidas forman un gran depósito; por eso los síntomas del hipotiroidismo aparecen tarde. La T3 atraviesa la membrana celular hasta el núcleo y regula la transcripción génica; actúa sobre casi todos los tejidos, salvo el bazo y el propio tiroides. [[K1 s. 396]]</p>
    <p>Estos efectos se aprecian mejor cuando se altera la función tiroidea. En el hipertiroidismo se aceleran la lipólisis y la gluconeogénesis, aumentan los ácidos grasos libres y la glucosa; sube la ventilación minuto; hay ansiedad y miopatía proximal (catabolismo proteico). En el hipotiroidismo ocurre lo contrario; en la infancia produce retraso del crecimiento, porque la T3 estimula la mielinización y el crecimiento axonal en el sistema nervioso central; también pueden aparecer depresión y psicosis. [[K1 s. 396]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El libro indica que la T3 se une sobre todo a la albúmina; la T3, igual que la T4, circula unida sobre todo a la TBG, y la albúmina es un transportador secundario.</div>
</section>

<section class="wrap blk ders-sec" id="d81-sentez">
  <h2>¿Cómo se sintetizan la T3 y la T4?</h2>
  <p class="intro">La hormona se sintetiza en los residuos de tirosina de la tiroglobulina, una proteína gigante situada en el centro de los folículos, y permanece allí lista para usarse. [[K1 s. 396–397]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del capilar a la luz y de vuelta: cinco pasos</h3></div>
    <div data-viz="f81_sentez"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Captación de yoduro.</b> El I⁻ se transporta a la célula folicular por transporte activo secundario mediante el cotransportador Na⁺/I⁻; el tiroides concentra el 25% del yoduro del organismo. Pulse el botón Siguiente. [[K1 s. 396–397]]</p>
    <p class="viz-foot">Esquema de una sola célula folicular; los tamaños moleculares son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El folículo es una esfera formada por células foliculares que rodean un núcleo de tiroglobulina. Al final, las pequeñas moléculas de T3 y T4 quedan dispersas dentro de la gigantesca tiroglobulina; por eso a la tiroglobulina se la llama <b>coloide</b> (una sustancia dispersa dentro de otra). La glándula almacena suficiente T3 y T4 para cubrir las necesidades del organismo durante 1–3 meses. [[K1 s. 397]]</p>
    <p>La TSH acelera casi todos los eslabones de la cadena: la captación de yoduro, la oxidación, el acoplamiento y la endocitosis de las gotas de tiroglobulina. [[K1 s. 397]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-eksen">
  <h2>Eje hipotálamo–hipófisis–tiroides</h2>
  <p class="intro">La TRH del hipotálamo hace que la hipófisis anterior secrete TSH, que estimula el tiroides. La T3 libre cierra el circuito al inhibir la liberación de TRH. [[K1 s. 397]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Si el trastorno está en la glándula, la TSH va en sentido contrario</h3></div>
    <div data-viz="f81_eksen"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> TRH → TSH → T3/T4; la T3 libre inhibe la actividad del hipotálamo. Seleccione Hashimoto o Graves. [[K1 s. 397]]</p>
    <p class="viz-foot">Eje esquemático; el grosor de las flechas indica solo aumento o disminución.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El trastorno del eje suele originarse en la propia glándula. En la <b>tiroiditis de Hashimoto</b>, los anticuerpos contra la peroxidasa tiroidea o contra la tiroglobulina reducen la secreción de T3 y T4; la TRH y la TSH aumentan. En la <b>enfermedad de Graves</b>, la T3 y la T4 aumentan; la TRH y la TSH disminuyen. En la práctica, una TSH alta sugiere hipotiroidismo y una TSH baja, hipertiroidismo. [[K1 s. 397–398]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El libro describe la retroalimentación solo en el hipotálamo; el principal lugar de supresión es la hipófisis anterior. Allí, la T3 procedente de la T4 reduce directamente la secreción de TSH.</div>
</section>

<section class="wrap blk ders-sec" id="d81-graves">
  <h2>Enfermedad de Graves y su tratamiento</h2>
  <p class="intro">En la enfermedad de Graves, los autoanticuerpos estimulan el receptor de TSH: aparecen tanto hipertiroidismo como oftalmopatía, pero las tres opciones terapéuticas solo corrigen el hipertiroidismo. [[K1 s. 398]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres tratamientos, tres puntos de acción</h3></div>
    <div data-viz="f81_graves"></div>
    <p class="viz-cap" aria-live="polite"><b>Fármaco antitiroideo.</b> El carbimazol y el propiltiouracilo inhiben la oxidación I⁻ → I₂ catalizada por la peroxidasa tiroidea; sin I₂ no se puede yodar la tirosina. Pruebe las demás opciones. [[K1 s. 398]]</p>
    <p class="viz-foot">Esquema; la vía ocular se dibuja aparte para mostrar que ninguno de los tratamientos la afecta.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hallazgos debidos al hipertiroidismo:</b> palpitaciones, intolerancia al calor, pérdida de peso con aumento del apetito, temblor fino, diarrea, sudoración excesiva; taquicardia sinusal, fibrilación auricular, retraso palpebral (lid lag), tiroides liso y difusamente aumentado de tamaño (bocio). [[K1 s. 398]]</p>
    <p><b>Hallazgos debidos al autoanticuerpo:</b> los mismos anticuerpos se dirigen contra los fibroblastos de los músculos extraoculares; la inflamación produce exoftalmos (retracción del párpado superior), proptosis y conjuntivitis. La oftalmopatía grave se trata con corticoides o con cirugía de reducción de volumen. [[K1 s. 398]]</p>
    <p>Con cualquiera de las tres opciones, el paciente suele presentar hipotiroidismo y necesita tratamiento sustitutivo con T4. [[K1 s. 398]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El exoftalmos es la protrusión del globo ocular y es sinónimo de proptosis; la retracción del párpado superior es un hallazgo distinto.</div>
</section>

<section class="wrap blk ders-sec" id="d81-cerrahi">
  <h2>Importancia clínica: anestesia para la cirugía tiroidea</h2>
  <p class="intro">El tiroides se extirpa por malignidad, hipertiroidismo y bocio que causa complicaciones, como la compresión; la dificultad procede de la vecindad de la glándula con la tráquea. [[K1 s. 398]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corte del cuello: primero la compresión, después la complicación</h3></div>
    <div data-viz="f81_cerrahi"></div>
    <p class="viz-cap" aria-live="polite"><b>Antes de la operación.</b> Seleccione la estructura que comprime o invade el bocio: tráquea → estridor, vena cava superior → obstrucción, cadena simpática → síndrome de Horner y nervio laríngeo recurrente → ronquera. [[K1 s. 398]]</p>
    <p class="viz-foot">Vista esquemática del cuello; las cuatro paratiroides se muestran juntas y no están en un único plano axial. La VCS se muestra en el tórax, fuera del corte.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Preparación:</b> se lleva al paciente a un estado eutiroideo con fármacos. Además de la valoración habitual de la vía aérea, la TC del cuello muestra el tamaño y la localización del bocio. [[K1 s. 398]]</p>
    <p><b>Inducción:</b> si la tráquea está comprimida o la anatomía muy alterada, puede ser necesaria una inducción inhalatoria o una intubación con fibroscopio en el paciente despierto; a veces la única opción es la traqueostomía con anestesia local. La monitorización electrofisiológica intraoperatoria del nervio laríngeo recurrente puede impedir el uso de relajantes musculares tras la inducción; por eso se utiliza con frecuencia una perfusión de remifentanilo. [[K1 s. 398]]</p>
    <p><b>Después de la operación:</b> una hemorragia puede comprimir la tráquea y obstruirla con rapidez; ante la sospecha hacen falta una valoración quirúrgica urgente y la retirada de las grapas, y a pie de cama debe haber un quitagrapas. La parálisis del nervio recurrente, por tracción o por sección, puede ser unilateral o bilateral; en la parálisis bilateral las cuerdas quedan en aducción completa, la vía aérea se obstruye por completo y se debe reintubar de inmediato y, si hace falta, practicar una traqueostomía. La lesión de las paratiroides puede causar hipocalcemia grave y laringoespasmo. Con un bocio de larga evolución o muy grande el riesgo de <b>traqueomalacia</b> es alto: el cartílago laxo colapsa en la inspiración; antes de la extubación se desinfla el balón y se comprueba que haya fuga de aire. [[K1 s. 398–399]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-kalsiyum">
  <h2>Funciones del calcio y su distribución en el organismo</h2>
  <p class="intro">El organismo contiene alrededor de 1 kg de calcio, casi todo en los huesos. La pequeña fracción ionizada del plasma es la biológicamente activa. [[K1 s. 399]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuánto Ca²⁺ hay en cada sitio y la trampa de la albúmina</h3></div>
    <div data-viz="f81_kalsiyum"></div>
    <p class="viz-cap" aria-live="polite"><b>Albúmina 40 g/L.</b> Ca²⁺ plasmático total 2,4 mmol/L, fracción ionizada de aproximadamente el 45%. Reduzca la albúmina: el total disminuye y el ionizado no cambia. [[K1 s. 399]]</p>
    <p class="viz-foot">Las proporciones de distribución y la fórmula de corrección proceden del libro; el descenso del calcio total medido al disminuir la albúmina se ha modelizado invirtiendo la fórmula.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Funciones:</b> el fosfato de calcio da dureza al hueso; el Ca²⁺ es cofactor de la cascada de la coagulación (el EDTA y el citrato impiden la coagulación en el tubo al unirse al Ca²⁺ de forma irreversible); desencadena la liberación de neurotransmisores en la terminación nerviosa y el acoplamiento excitación–contracción en los músculos; es segundo mensajero en la vía del inositol trifosfato. [[K1 s. 399]]</p>
    <p>El Ca²⁺ extracelular influye en la permeabilidad de la membrana al Na⁺ y, por tanto, en el potencial de membrana en reposo: la hipocalcemia despolariza la membrana hacia el umbral, se producen descargas nerviosas espontáneas y aparece <b>tetania</b>. Signos: Trousseau (espasmo carpiano al inflar el manguito de presión) y Chvostek (espasmo facial al percutir sobre el cigoma). [[K1 s. 399]]</p>
    <p>El 99% que está en el hueso no se moviliza con rapidez; el 1% está en los dientes y los tejidos blandos. Solo el 0,1% está en el líquido extracelular, y un tercio de esa cantidad está en el plasma. El Ca²⁺ plasmático es de 2,2–2,6 mmol/L; el 45% está ionizado y el 55% unido a proteínas o a aniones como el HCO₃⁻, el citrato y el fosfato. El valor total se corrige o se mide el Ca²⁺ ionizado en la gasometría (1,1–1,4 mmol/L). [[K1 s. 399]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-denge">
  <h2>PTH, vitamina D y calcitonina</h2>
  <p class="intro">El Ca²⁺ plasmático cambia con la absorción intestinal, la excreción renal y el paso entre compartimentos; la PTH y la vitamina D lo elevan, y la calcitonina lo reduce. [[K1 s. 399]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres dianas cuando el Ca²⁺ baja y cuando sube</h3></div>
    <div data-viz="f81_denge"></div>
    <p class="viz-cap" aria-live="polite"><b>Ca²⁺ bajo.</b> El CaSR detecta el descenso, la PTH aumenta y acelera la activación de la vitamina D; aumentan la absorción intestinal y la reabsorción renal, y en el hueso el efecto neto es casi nulo. Seleccione Ca²⁺ alto. [[K1 s. 399–401]]</p>
    <p class="viz-foot">Esquema; el tamaño de las flechas es cualitativo. El umbral de 2,4 mmol/L corresponde al Ca²⁺ plasmático total; no es un umbral del Ca²⁺ ionizado.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>PTH</b> es una hormona proteica; las glándulas paratiroides, por lo general cuatro, se sitúan en la cara posterior del tiroides y detectan los cambios de Ca²⁺ mediante el receptor sensible al calcio (CaSR). En el riñón aumenta la reabsorción de Ca²⁺ y reduce la de fosfato; en el hueso estimula los osteoclastos; actúa de forma indirecta en el intestino (aumenta la 1-α-hidroxilasa renal). [[K1 s. 399–400]]</p>
    <p>La <b>vitamina D</b> (un esteroide) aumenta la absorción intestinal de Ca²⁺ y fosfato y su reabsorción renal, y aumenta la calcificación en el hueso. Con Ca²⁺ bajo, el efecto neto en el hueso es pequeño: la calcificación ósea inducida por la vitamina D compensa la resorción ósea estimulada por la PTH. [[K1 s. 400]]</p>
    <p>La <b>calcitonina</b> es un péptido que liberan las células C parafoliculares del tiroides; en el ser humano su papel es pequeño y solo se libera cuando el Ca²⁺ supera 2,4 mmol/L. Reduce la absorción intestinal de Ca²⁺ y fosfato, su reabsorción renal, la actividad de la 1-α-hidroxilasa renal y la actividad osteoclástica en el hueso. Los esteroides gonadales y la hormona del crecimiento aumentan la densidad ósea; los glucocorticoides la reducen. [[K1 s. 400]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-vitd">
  <h2>Vía de la vitamina D; enfermedad renal y hepática</h2>
  <p class="intro">Antes de ser activa, la vitamina D pasa por tres estaciones, la piel, el hígado y el riñón; el paso limitante final es renal y está controlado por la PTH. [[K1 s. 400]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la piel al calcitriol; cuando falla una estación</h3></div>
    <div data-viz="f81_vitd"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> La radiación UVB convierte el 7-deshidrocolesterol en colecalciferol (D3); el hígado forma calcidiol con la 25-hidroxilasa y el riñón calcitriol con la 1-α-hidroxilasa. Seleccione la enfermedad renal crónica. [[K1 s. 400–401]]</p>
    <p class="viz-foot">Vía esquemática; el alfacalcidol omite la 1-α-hidroxilación renal; sigue haciendo falta la 25-hidroxilación hepática.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El colecalciferol también se obtiene con los alimentos; pero quien recibe suficiente sol no necesita aporte adicional, por lo que la vitamina D no es estrictamente una vitamina. El calcidiol es la 25-hidroxi D3 y el calcitriol la 1,25-dihidroxi D3. Como la PTH controla la 1-α-hidroxilasa, determina directamente el calcitriol plasmático. [[K1 s. 400]]</p>
    <p><b>Enfermedad renal crónica:</b> la 1-α-hidroxilación se altera y no se forma vitamina D activa; la excreción renal de Ca²⁺ supera la absorción intestinal y aparece hipocalcemia. Las paratiroides aumentan la secreción de PTH: <b>hiperparatiroidismo secundario</b>. La PTH desmineraliza el hueso de forma generalizada: <b>osteodistrofia renal</b>. En el tratamiento se da alfacalcidol, ya activado, que omite el paso renal. [[K1 s. 401]]</p>
    <p><b>Cirrosis:</b> la causa de la enfermedad ósea es más compleja: déficit dietético de Ca²⁺ en el alcoholismo, insuficiencia gonadal con osteoporosis en la hemocromatosis; el trastorno hepático grave también altera la 25-hidroxilación. El <b>hiperparatiroidismo</b>, puede tratarse con cirugía o con cinacalcet, un calcimimético: aumenta la sensibilidad del CaSR y reduce la PTH; se ha utilizado en el hiperparatiroidismo primario, secundario y terciario. [[K1 s. 401]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-adrenal">
  <h2>Estructura de las glándulas suprarrenales</h2>
  <p class="intro">La glándula suprarrenal es la fusión de dos órganos de origen embriológico distinto: fuera, la corteza, que fabrica esteroides, y dentro, la médula, que libera catecolaminas. [[K1 s. 401]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Capas de fuera adentro y sus productos</h3></div>
    <div data-viz="f81_adrenal"></div>
    <p class="viz-cap" aria-live="polite"><b>Zona glomerular.</b> Capa más externa; fuente principal de aldosterona. Toque otra capa. [[K1 s. 401]]</p>
    <p class="viz-foot">Corte esquemático; los grosores de las capas son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las glándulas, de forma triangular, se apoyan en el polo superior de los riñones a la altura de T12; las rodean una almohadilla grasa protectora y la fascia renal. La <b>corteza</b> es el 70% del peso de la glándula, procede del mesodermo y tiene tres capas: glomerular (aldosterona), fascicular (glucocorticoides), reticular (deshidroepiandrosterona y androstenediona; son andrógenos débiles que se convierten en testosterona en la periferia). Regla mnemotécnica: las capas son <b>GFR</b>, los productos <b>ACTH</b> (aldosterona, cortisol, «testosterona»). [[K1 s. 401]]</p>
    <p>La <b>médula</b> es un ganglio simpático modificado, inervado por neuronas simpáticas preganglionares de T5–T9. La actividad simpática hace que las células cromafines liberen gránulos que contienen aproximadamente un 80% de adrenalina y un 20% de noradrenalina. [[K1 s. 401]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-aldo">
  <h2>Aldosterona</h2>
  <p class="intro">La aldosterona, esteroide de la zona glomerular, aporta el 95% de la actividad mineralocorticoide del organismo (la mayor parte del resto procede del cortisol) y regula el volumen sanguíneo y, con ello, la presión arterial. [[K1 s. 401]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro estímulos, una respuesta</h3></div>
    <div data-viz="f81_aldo"></div>
    <p class="viz-cap" aria-live="polite"><b>Angiotensina II.</b> Disminuye el flujo sanguíneo renal → la renina convierte el angiotensinógeno en angiotensina I y la ECA pulmonar la convierte en angiotensina II → la aldosterona aumenta el volumen plasmático y corrige el flujo sanguíneo. Seleccione los demás estímulos. [[K1 s. 401–402]]</p>
    <p class="viz-foot">Circuito esquemático de retroalimentación; la fuerza relativa de los estímulos se muestra de forma cualitativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La aldosterona aumenta la reabsorción de Na⁺ y agua y la excreción de K⁺ y H⁺. El estímulo más importante es la angiotensina II (el principal desencadenante de la secreción de renina es la disminución del flujo sanguíneo renal; Capítulo 67). La hiperpotasemia aumenta directamente la secreción y la hipopotasemia la reduce. La acidosis plasmática estimula directamente la secreción, y la aldosterona aumenta la secreción renal de H⁺. La contribución de la ACTH es pequeña. [[K1 s. 401–402]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-kortizol">
  <h2>Cortisol: efectos, regulación y etomidato</h2>
  <p class="intro">El cortisol de la zona fascicular es el principal glucocorticoide del organismo (la corticosterona, de estructura similar, desempeña un papel menor) y está en el centro de la respuesta fisiológica al estrés. [[K1 s. 402]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la CRH al cortisol y el punto donde actúa el etomidato</h3></div>
    <div data-viz="f81_kortizol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · CRH.</b> El hipotálamo secreta CRH con un ritmo diario, sobre todo a primeras horas de la mañana; el estrés, como el dolor, la infección y la cirugía, aumenta la liberación. Pulse el botón Siguiente. [[K1 s. 402]]</p>
    <p class="viz-foot">Eje esquemático; la forma de la curva del ritmo diario es cualitativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los <b>efectos metabólicos</b> son opuestos a los de la insulina: se movilizan aminoácidos del músculo esquelético para la gluconeogénesis; la lipólisis libera ácidos grasos libres y glicerol (sustrato de la gluconeogénesis); disminuye la utilización periférica de glucosa y se estimula la gluconeogénesis, y la glucosa plasmática aumenta. <b>Efectos cardiovasculares:</b> el cortisol aumenta la sensibilidad de los vasos a las catecolaminas, y en su ausencia hay vasodilatación generalizada; su efecto mineralocorticoide aumenta el volumen plasmático. [[K1 s. 402]]</p>
    <p>En el exceso crónico (p. ej., enfermedad de Cushing) se añaden osteoporosis, efecto antiinflamatorio e inmunodepresor, efectos centrales como psicosis y pérdida de memoria, y úlcera péptica. [[K1 s. 402]]</p>
    <p><b>Importancia clínica: etomidato.</b> El uso de este agente de inducción, conocido por su estabilidad cardiovascular, disminuyó tras el estudio que mostró que su perfusión continua para la sedación de pacientes críticos con traumatismos aumentaba la mortalidad. Inhibe de forma reversible la 11-β-hidroxilasa, que realiza el último paso de la síntesis de cortisol (11-desoxicortisol → cortisol); en el perioperatorio y en momentos de estrés, como la sepsis grave, puede causar insuficiencia corticosuprarrenal. Pero no se ha demostrado que una dosis única para la inducción de secuencia rápida en el paciente crítico aumente la mortalidad. [[K1 s. 402]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-katekol">
  <h2>Síntesis y degradación de las catecolaminas</h2>
  <p class="intro">Una catecolamina es una molécula con un anillo de benceno con dos hidroxilos (catecol) y una cadena lateral con un grupo amino. Se sintetiza a partir de la tirosina con cuatro enzimas. [[K1 s. 402–403]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la tirosina a la adrenalina y de ahí al AVM</h3></div>
    <div data-viz="f81_katekol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Tirosina.</b> Se obtiene con los alimentos o se forma en el hígado por hidroxilación de la fenilalanina, y luego pasa al citoplasma de la célula cromafín. Pulse el botón Siguiente. [[K1 s. 402–403]]</p>
    <p class="viz-foot">Vía esquemática; se conservan los nombres de las enzimas y su orden según el libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El paso limitante es la formación de L-DOPA por la tirosina hidroxilasa. La PNMT se encuentra solo en las células cromafines de la médula suprarrenal: la noradrenalina también puede sintetizarse en otros lugares (p. ej., las terminaciones nerviosas simpáticas), la adrenalina solo en la médula. Las dos aminas se empaquetan en gránulos junto con ATP, cromogranina A y péptidos opioides como la met-encefalina. [[K1 s. 403]]</p>
    <p>La semivida plasmática es muy corta: unos 2 minutos para ambas. La COMT y la MAO, ampliamente distribuidas por el organismo, las degradan de forma sucesiva; la metanefrina es un producto intermedio y, tras las dos enzimas, queda el ácido vanilmandélico (AVM). El <b>feocromocitoma</b>, tumor de células cromafines, puede reconocerse por las metanefrinas plasmáticas elevadas. [[K1 s. 404]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-salgi">
  <h2>Secreción de catecolaminas y sus efectos</h2>
  <p class="intro">Las hormonas de la corteza están controladas por retroalimentación negativa; la médula, en cambio, responde a la actividad simpática y la secreción de catecolaminas no tiene retroalimentación negativa. [[K1 s. 403]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del estímulo a la descarga de gránulos</h3></div>
    <div data-viz="f81_salgi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Estímulo.</b> El ejercicio, el traumatismo, el dolor, la hipovolemia, la hipoglucemia, la hipotermia o la ansiedad inician un potencial de acción en las fibras simpáticas preganglionares. Pulse el botón Siguiente. [[K1 s. 403]]</p>
    <p class="viz-foot">Esquema de una sola célula cromafín.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Adrenalina</th><th>Noradrenalina</th></tr></thead>
    <tbody>
      <tr><td>Metabolismo</td><td>glucogenólisis, glucosa plasmática ↑; ácidos grasos libres del tejido adiposo, aminoácidos del músculo</td><td>gluconeogénesis y lipólisis</td></tr>
      <tr><td>Corazón</td><td>β1: cronotropismo e inotropismo positivos</td><td>bradicardia refleja mediada por barorreceptores</td></tr>
      <tr><td>Vasos</td><td>vasoconstricción en la periferia; vasodilatación en el lecho capilar del músculo esquelético</td><td>α1: vasoconstricción periférica</td></tr>
      <tr><td>Pulmón / SNC</td><td>β2: broncodilatación</td><td>importante en el funcionamiento habitual del SNC</td></tr>
    </tbody></table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Desde la terminación preganglionar se libera acetilcolina, como en las demás neuronas simpáticas preganglionares (Capítulo 59). La secreción de la médula no se produce de forma aislada: forma parte de una amplia respuesta simpática que incluye la liberación generalizada de noradrenalina en las terminaciones nerviosas simpáticas. [[K1 s. 403]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: proporción de T3/T4, unión y semivida, pasos de la síntesis y lugar de acción de los fármacos antitiroideos, interpretación de la TSH, tratamiento de Graves, complicaciones de la tiroidectomía; distribución del calcio, Ca²⁺ corregido, PTH, vitamina D y calcitonina; capas suprarrenales, estímulos de la aldosterona, cortisol y etomidato, vía de las catecolaminas. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz81-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz81-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz81-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d81-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la regulación del calcio plasmático. 12 horas después de una tiroidectomía total, el paciente presenta adormecimiento perioral y estridor. ¿Qué sospecha y cómo abordaría el caso?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Distribución.</b> ≈1 kg de Ca²⁺; 99% en el hueso, 0,1% en el líquido extracelular (un tercio en el plasma); plasma 2,2–2,6 mmol/L, 45% ionizado (1,1–1,4 mmol/L). [[K1 s. 399]]</li>
    <li><b>Medición.</b> En la hipoalbuminemia el total disminuye y el ionizado no cambia: Ca²⁺ corregido = medido + 0,02 × (40 − albúmina) o Ca²⁺ ionizado en la gasometría. [[K1 s. 399]]</li>
    <li><b>PTH.</b> El CaSR detecta el Ca²⁺ bajo; reabsorción renal de Ca²⁺ ↑, fosfato ↓; osteoclastos ↑; 1-α-hidroxilasa ↑. [[K1 s. 399–400]]</li>
    <li><b>Vitamina D.</b> Piel (UVB) → hígado (25-hidroxilasa, calcidiol) → riñón (1-α-hidroxilasa, calcitriol; limitante, ↑ con la PTH); Ca²⁺ y fosfato ↑ en el intestino y el riñón, calcificación ósea ↑. [[K1 s. 400]]</li>
    <li><b>Calcitonina.</b> Células C, solo con >2,4 mmol/L; reduce la absorción intestinal, la reabsorción renal y la actividad osteoclástica. Su papel es limitado en el ser humano. [[K1 s. 400]]</li>
    <li><b>Caso: hipocalcemia.</b> Lesión o extirpación de las paratiroides; membrana despolarizada → tetania, Trousseau, Chvostek; la hipocalcemia grave puede causar laringoespasmo. [[K1 s. 398–399]]</li>
    <li><b>Diagnóstico diferencial: estridor.</b> Hemorragia (valoración quirúrgica urgente, quitagrapas a pie de cama), parálisis bilateral del nervio recurrente (reintubación, traqueostomía), traqueomalacia. [[K1 s. 398–399]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En el centro, un recuadro «Ca²⁺ plasmático»; debajo, tres dianas: intestino, riñón, hueso. A la izquierda, la paratiroides (PTH) y la vía de la vitamina D (piel → hígado → riñón, con una flecha que une la 1-α-hidroxilasa con la PTH); a la derecha, la célula C tiroidea (calcitonina). Marque las flechas con «+» y «−». [[K1 s. 399–401]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la hipocalcemia produce tetania? ¿Por qué se altera el hueso en la enfermedad renal crónica y por qué se da alfacalcidol? ¿Cómo actúa el cinacalcet? ¿Cómo se prepara al paciente antes de la tiroidectomía? ¿Por qué el etomidato puede causar insuficiencia suprarrenal? ¿Por qué solo la médula fabrica adrenalina? Todas las respuestas están en los apartados anteriores. [[K1 s. 398–403]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El tiroides secreta un 90% de T4 y un 10% de T3; la T4 (7 días) se convierte en la periferia en T3 (24 horas) y rT3, la forma activa es la T3 libre, que regula la transcripción génica en el núcleo. [[K1 s. 396]]</li>
    <li>Síntesis: captación con Na⁺/I⁻ → I₂ con la peroxidasa tiroidea → MIT/DIT → acoplamiento (DIT+DIT = T4, MIT+DIT = T3) → endocitosis; la TSH acelera cada paso, y el carbimazol y el PTU interrumpen la oxidación. [[K1 s. 396–398]]</li>
    <li>Una TSH alta sugiere hipotiroidismo (en la mayoría de los casos por tiroiditis de Hashimoto) y una TSH baja, hipertiroidismo (en la mayoría de los casos por enfermedad de Graves); los tratamientos de Graves no afectan a la oftalmopatía y suelen requerir tratamiento sustitutivo con T4. [[K1 s. 397–398]]</li>
    <li>En la cirugía tiroidea se investigan la compresión y la invasión; tras la operación, la hemorragia, la parálisis del nervio recurrente, la hipocalcemia y la traqueomalacia amenazan la vía aérea. [[K1 s. 398–399]]</li>
    <li>Solo el 0,1% del Ca²⁺ está fuera de las células; en el plasma el 45% está ionizado y no depende de la albúmina. La PTH y el calcitriol elevan el Ca²⁺ y la calcitonina (>2,4 mmol/L) lo reduce. [[K1 s. 399–400]]</li>
    <li>El paso limitante del calcitriol es la 1-α-hidroxilación renal, dependiente de la PTH; en la ERC aparecen hiperparatiroidismo secundario y osteodistrofia renal, y el alfacalcidol omite este paso. [[K1 s. 400–401]]</li>
    <li>Corteza GFR → ACTH (aldosterona, cortisol, andrógenos); a la aldosterona la estimulan sobre todo la angiotensina II y además la hiperpotasemia y la acidosis. El cortisol libre suprime la CRH y la ACTH; el etomidato inhibe la 11-β-hidroxilasa. [[K1 s. 401–402]]</li>
    <li>La médula es un ganglio simpático modificado: 80% de adrenalina; la PNMT solo está aquí; la secreción ocurre por la vía ACh–receptor nicotínico–Ca²⁺ y no hay retroalimentación; las catecolaminas tienen una semivida de ≈2 minutos y la COMT y la MAO las degradan y en el feocromocitoma aumentan las metanefrinas. [[K1 s. 401–404]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="81"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/80">← Capítulo 80 · Hipotálamo e hipófisis</a>
    <a href="#/dersler/fizyoloji/82">Siguiente: Capítulo 82 · Fisiología materna en el embarazo →</a>
  </nav>
</section>`,
};
