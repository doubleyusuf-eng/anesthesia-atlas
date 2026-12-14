VERI.sorular = VERI.sorular || {};
VERI.sorular['far02c-1'] = {
  no: 1, kok: 'Paso de los fármacos por el riñón', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 21–22]]',
  onermeler: [
    { t: 'La filtración glomerular reduce la concentración de fármaco libre en el plasma restante.', d: false, n: 'En el plasma restante, la concentración de fármaco libre es igual que en la fracción filtrada. [[K3 s. 21]]' },
    { t: 'Un fármaco con elevada unión a proteínas puede eliminarse por secreción activa.', d: true, n: 'La unión a proteínas limita la cantidad eliminada por filtración, pero la eliminación por secreción tubular es posible. [[K3 s. 21]]' },
    { t: 'Los fármacos ácidos y básicos comparten la capacidad del mismo transportador en el túbulo proximal.', d: false, n: 'Existen sistemas de transporte separados, de capacidad limitada, para cada una de las dos clases de fármacos. [[K3 s. 21–22]]' },
    { t: 'El probenecid acelera la secreción tubular de la penicilina.', d: false, n: 'El probenecid inhibe la secreción de la penicilina. [[K3 s. 22]]' },
    { t: 'Un fármaco básico puede quedar atrapado como catión en la orina ácida.', d: true, n: 'Al no poder reabsorberse el catión, se facilita la eliminación del fármaco básico por la orina ácida. [[K3 s. 22]]' },
  ],
};
VERI.sorular['far02c-2'] = {
  no: 2, kok: 'Excreción biliar e insuficiencia orgánica', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 22–23]]',
  onermeler: [
    { t: 'El transporte de un fármaco desde el hepatocito al canalículo biliar requiere energía.', d: true, n: 'La secreción se produce contra un gradiente de concentración. [[K3 s. 22]]' },
    { t: 'La hidrólisis de un glucurónido en el intestino puede permitir la reabsorción del fármaco activo.', d: true, n: 'La glucuronidasa bacteriana puede liberar el fármaco activo liposoluble. [[K3 s. 22]]' },
    { t: 'En la insuficiencia renal se reduce la dosis de carga aunque el volumen de distribución siga igual.', d: false, n: 'Si el volumen de distribución no ha cambiado, se mantiene la dosis de carga. [[K3 s. 22]]' },
    { t: 'Un cortocircuito portocava puede reducir el aclaramiento hepático.', d: true, n: 'El cortocircuito portocava reduce el aclaramiento hepático y con ello aumenta la biodisponibilidad. [[K3 s. 23]]' },
    { t: 'Una cifra elevada de transaminasas indica por sí sola una pérdida grave de la función de síntesis.', d: false, n: 'A pesar de una inflamación marcada, la función de síntesis del hígado puede estar conservada. [[K3 s. 23]]' },
  ],
};
VERI.sorular['far02c-3'] = {
  no: 3, kok: 'Cinética de los fármacos en el neonato y el anciano', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 23–24]]',
  onermeler: [
    { t: 'En el neonato, la proporción relativa de agua extracelular es menor que en el adulto.', d: false, n: 'En el neonato son altas tanto la proporción de agua total como la proporción relativa de agua extracelular. [[K3 s. 23–24]]' },
    { t: 'En el neonato, el nivel de colinesterasa plasmática es bajo.', d: true, n: 'La colinesterasa plasmática está disminuida y la actividad hepática del P450 es claramente baja. [[K3 s. 24]]' },
    { t: 'En el neonato, el aclaramiento de creatinina por unidad de peso corporal es inferior al 10% del valor del adulto.', d: true, n: 'La comparación se refiere al aclaramiento por unidad de peso corporal. [[K3 s. 24]]' },
    { t: 'El aclaramiento de creatinina disminuye con la edad.', d: true, n: 'El descenso continuo del aclaramiento refleja la disminución de la función renal. [[K3 s. 24]]' },
    { t: 'En el anciano, la polimedicación puede alterar la respuesta farmacodinámica.', d: true, n: 'Las interacciones farmacológicas pueden alterar tanto la cinética como la respuesta farmacodinámica. [[K3 s. 24]]' },
  ],
};
const A02C_NAV = [
  ['renal','Excreción renal'], ['safra','Bilis e intestino'], ['bobrek','Enfermedad renal'],
  ['karaciger','Enfermedad hepática'], ['yas','Los extremos de la vida'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
SAYFALAR['dersler/farmakoloji/02c'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 2 · Lección 02c',
  baslik: 'Excreción, enfermedad y extremos de la vida',
  lede: 'Un fármaco puede desaparecer del plasma por distribución. [[K3 s. 21]] La excreción, en cambio, es la salida del fármaco del organismo. [[K3 s. 21]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A02C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a02c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a02c-renal">
  <h2>¿Cómo pasa el fármaco a la orina?</h2>
  <p class="intro">En el glomérulo se filtra el fármaco libre, en el túbulo proximal los transportadores pueden pasarlo a la orina y en el distal el fármaco puede reabsorberse. [[K3 s. 21–22]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué fármaco queda retenido en el túbulo distal?</h3></div><div data-viz="a02c_idrar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Siga el ion marcado en la luz y el fármaco sin carga al atravesar el epitelio. [[K3 s. 22]]</p></div>
  <ul class="iskelet">
    <li><b>Filtración.</b> Los fármacos pequeños, no unidos a proteínas, muy hidrosolubles y poco liposolubles pasan al ultrafiltrado. [[K3 s. 21]] Solo se elimina el fármaco libre de la fracción de plasma filtrada. [[K3 s. 21]] En el plasma restante, la concentración de fármaco libre es igual que en la fracción filtrada y la proporción de unión no cambia. [[K3 s. 21]]</li>
    <li><b>Secreción.</b> Los fármacos con fuerte unión a proteínas se filtran poco, pero pueden eliminarse de forma activa en el túbulo contorneado proximal. [[K3 s. 21]] Los transportadores trasladan diversas moléculas contra gradiente con gasto de energía. [[K3 s. 21]] Si un fármaco ácido satura la capacidad del transportador, disminuye el aclaramiento de otro fármaco ácido, mientras que el fármaco básico usa un sistema distinto. [[K3 s. 21–22]] El probenecid inhibe la secreción de la penicilina. [[K3 s. 22]]</li>
    <li><b>Reabsorción.</b> En el túbulo distal, el fármaco puede volver por difusión pasiva a favor del gradiente de concentración. [[K3 s. 22]]</li>
  </ul>
  <h3>¿Qué determina la vía de excreción?</h3>
  <p>La eliminación abarca la salida del plasma e incluye la distribución y el metabolismo. [[K3 s. 21]] La estructura y el peso molecular del fármaco determinan la contribución relativa de cada vía de excreción. [[K3 s. 21]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vía</th><th>Ejemplo y rasgo distintivo</th></tr></thead><tbody>
  <tr><td>Orina</td><td>Es una de las vías principales; una parte importante del pancuronio, de carga permanente, puede eliminarse sin cambios. [[K3 s. 21]]</td></tr>
  <tr><td>Bilis → intestino</td><td>Es la otra vía principal; los compuestos de &gt;30.000 Da por lo general no se filtran ni se secretan en el riñón y pasan sobre todo a la bilis. [[K3 s. 21]]</td></tr>
  <tr><td>Pulmón</td><td>Es la principal vía de salida de los anestésicos volátiles. [[K3 s. 21]] Sus metabolitos pueden hallarse en la orina y los del metoxiflurano pueden afectar de forma importante a la función renal. [[K3 s. 21]]</td></tr>
  <tr><td>Lágrimas y leche materna</td><td>Pueden detectarse cantidades mínimas de fármaco. [[K3 s. 21]]</td></tr>
  </tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a02c-safra">
  <h2>Retorno del fármaco eliminado por la bilis</h2>
  <p class="intro">Si un conjugado que pasa a la bilis se descompone en el intestino delgado, el fármaco activo puede volver al hígado con la sangre portal. [[K3 s. 22]]</p>
  <div class="viz"><div class="viz-head"><h3>Siga la circulación enterohepática</h3></div><div data-viz="a02c_dongu"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Siga las dos posibles vías del fármaco que vuelve al hígado. [[K3 s. 22]]</p></div>
  <p>La secreción del hepatocito al canalículo biliar contra gradiente requiere energía y puede haber competencia e inhibición en el transporte. [[K3 s. 22]]</p>
  <ul class="iskelet"><li>Los relajantes musculares de estructura esteroidea son un ejemplo de fármacos de elevado peso molecular eliminados por la bilis. [[K3 s. 22]]</li><li>La rifampicina pasa a la bilis sin cambios, mientras que los metabolitos de la morfina se eliminan como conjugados glucurónidos. [[K3 s. 22]]</li></ul>
  <aside class="note plain"><b>Nota del Atlas.</b> En el libro, la ineficacia del anticonceptivo oral al usar antibióticos de amplio espectro se atribuye a la reducción de la flora intestinal y, con ella, de la circulación enterohepática de estrógeno y progesterona. [[K3 s. 22]] La mayoría de los antibióticos de amplio espectro no reduce la eficacia de los anticonceptivos hormonales combinados, pero los inductores enzimáticos como la rifampicina y la rifabutina se consideran aparte.</aside>
</section>
<section class="wrap blk ders-sec" id="a02c-bobrek">
  <h2>Dosis de carga y de mantenimiento en la enfermedad renal</h2>
  <p class="intro">Cuanto mayor es la dependencia de la excreción renal, más importante es la acumulación en la insuficiencia renal; incluso una dosis única de un fármaco con aclaramiento totalmente renal puede tener acción prolongada. [[K3 s. 22]]</p>
  <div class="viz"><div class="viz-head"><h3>Si cambia el volumen de distribución, ¿qué dosis se ve afectada?</h3></div><div data-viz="a02c_doz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · En ambos casos el aclaramiento renal está disminuido. [[K3 s. 22–23]]</p></div>
  <p>Si es imprescindible un fármaco muy dependiente de la excreción renal, debe reducirse la dosis. [[K3 s. 22]] El aclaramiento de creatinina permite estimar la magnitud aproximada de esta reducción. [[K3 s. 23]]</p>
  <p class="note a02c-formul"><b>Dosis necesaria ≈ dosis habitual × (aclaramiento alterado / aclaramiento normal)</b> [[K3 s. 23]]</p>
  <ul class="iskelet"><li>Las tablas del British National Formulary orientan la reducción de la dosis según la disfunción renal leve, moderada o grave. [[K3 s. 23]]</li><li>El relajante muscular no despolarizante galamina tenía una acción tan prolongada en la insuficiencia renal que hacía falta diálisis o hemofiltración para reducir su nivel plasmático y revertir el efecto. [[K3 s. 22]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a02c-karaciger">
  <h2>Cinética y analgesia en la enfermedad hepática</h2>
  <p class="intro">El aclaramiento de creatinina como indicador de la función renal no tiene equivalente en la evaluación de la función hepática. [[K3 s. 23]]</p>
  <table class="tbl"><thead><tr><th>Indicador</th><th>Proceso que refleja</th></tr></thead><tbody>
    <tr><td>INR o tiempo de protrombina, albúmina</td><td>Síntesis proteica del hígado [[K3 s. 23]]</td></tr>
    <tr><td>Elevación de transaminasas</td><td>Daño inflamatorio en el hepatocito [[K3 s. 23]]</td></tr>
  </tbody></table>
  <div class="viz"><div class="viz-head"><h3>¿Qué pasa del hepatocito a la sangre?</h3></div><div data-viz="a02c_test"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Seleccione el grupo de pruebas. [[K3 s. 23]]</p></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cambio</th><th>Efecto en la cinética del fármaco</th></tr></thead><tbody>
    <tr><td>Disminuye la síntesis proteica</td><td>Disminuyen el nivel de proteínas plasmáticas y la unión del fármaco a proteínas. [[K3 s. 23]]</td></tr>
    <tr><td>Se afectan las reacciones de fase I y II</td><td>Disminuye el metabolismo del fármaco. [[K3 s. 23]]</td></tr>
    <tr><td>Aparece ascitis (acumulación de líquido en el abdomen)</td><td>Aumenta el volumen de distribución. [[K3 s. 23]]</td></tr>
    <tr><td>Se forma un cortocircuito portocava (shunt)</td><td>Disminuye el aclaramiento hepático y aumenta la biodisponibilidad. [[K3 s. 23]]</td></tr>
  </tbody></table></div>
  <h3>¿Cómo limita la encefalopatía la analgesia?</h3>
  <ol class="iskelet"><li>En la insuficiencia grave, si no se depuran el amoníaco y otras moléculas, puede aparecer encefalopatía hepática. [[K3 s. 23]]</li>
  <li>Estos pacientes son muy sensibles a las benzodiazepinas y a los opioides; si es posible, se evitan. [[K3 s. 23]]</li>
  <li>Cuando se necesita analgesia perioperatoria potente, la coagulopatía suele impedir la técnica regional. [[K3 s. 23]] Una de las pocas opciones restantes es titular con cuidado el opioide intravenoso, atendiendo al riesgo de desencadenar encefalopatía. [[K3 s. 23]]</li></ol>
</section>
<section class="wrap blk ders-sec" id="a02c-yas">
  <h2>Neonato, lactante y anciano</h2>
  <p class="intro">En el neonato y el lactante pequeño, las diferencias anatómicas y fisiológicas son tanto cuantitativas como cualitativas; en el anciano, los cambios en la composición corporal y en la función de los órganos afectan a la cinética. [[K3 s. 23–24]]</p>
  <div class="viz"><div class="viz-head"><h3>Aclaramiento renal con la edad</h3></div><div data-viz="a02c_yas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Se muestra el límite respecto al nivel del adulto para el neonato y el sentido del cambio para el anciano. [[K3 s. 24]]</p></div>
  <div class="cols">
  <div class="card"><h3>Neonato y lactante pequeño</h3><ul>
    <li><b>Agua.</b> Son altas la proporción de agua total y la fracción extracelular; el volumen disminuye por diuresis en las horas y los días posteriores al nacimiento. [[K3 s. 23–24]]</li>
    <li><b>Órganos.</b> El tamaño relativo de los órganos y los flujos sanguíneos regionales difieren de los del adulto. [[K3 s. 24]] Aunque el hígado es relativamente grande, puede tener una capacidad metabólica baja y funcionar con menos eficacia que el del adulto. [[K3 s. 24]]</li>
    <li><b>Unión.</b> El nivel de proteínas plasmáticas y la unión son bajos. [[K3 s. 24]] El pH sanguíneo tiende a ser bajo, lo que modifica la proporción de fármaco ionizado y no ionizado. [[K3 s. 24]] Así, la composición de la sangre y el estado acidobásico influyen conjuntamente en la unión. [[K3 s. 24]]</li>
    <li><b>Enzimas.</b> Algunos sistemas ya alcanzan el nivel del adulto al nacer, pero la mayoría tarda varios meses en madurar. [[K3 s. 24]] El nivel de colinesterasa plasmática es bajo y la actividad del citocromo P450 hepático está claramente disminuida. [[K3 s. 24]]</li>
    <li><b>Dosis.</b> Aunque la mayoría de los cambios cinéticos son predecibles, las dosis exactas se han establecido en gran medida por la experiencia clínica. [[K3 s. 24]] Se prefieren los fármacos usados con seguridad desde hace tiempo y cuyo ajuste de dosis se conoce de forma empírica. [[K3 s. 24]] Incluso a igual edad posconcepcional hay una amplia variabilidad entre individuos. [[K3 s. 24]]</li>
  </ul></div>
  <div class="card"><h3>Anciano</h3><ul>
    <li><b>Distribución.</b> La pérdida relativa de masa muscular aumenta la proporción de grasa y modifica el volumen de distribución. [[K3 s. 24]]</li>
    <li><b>Remifentanilo.</b> Como las esterasas musculares contribuyen de forma importante a su metabolismo, la pérdida de músculo es relevante para la sensibilidad al remifentanilo. [[K3 s. 24]]</li>
    <li><b>Hígado.</b> La actividad de las enzimas hepáticas disminuye con la edad y el aclaramiento hepático de los fármacos es relativamente menor. [[K3 s. 24]]</li>
    <li><b>Enfermedades concomitantes.</b> Es más probable que haya varias enfermedades, que pueden modificar directamente la cinética de los fármacos. [[K3 s. 24]]</li>
    <li><b>Polimedicación.</b> Las interacciones farmacológicas pueden alterar tanto la farmacocinética como la respuesta farmacodinámica. [[K3 s. 24]]</li>
  </ul></div></div>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro señala que el número y la función de las nefronas maduran en los primeros meses tras el nacimiento. [[K3 s. 24]] En los nacidos a término, la formación de nefronas suele completarse hacia la semana 36 de gestación y la función madura tras el parto, mientras que en los prematuros la nefrogénesis puede continuar.</aside>
</section>
<section class="wrap blk ders-sec" id="a02c-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2>
  <div class="viz"><div data-viz="mtf" data-q="far02c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a02c-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Explique el paso por el riñón de un fármaco que depende de la excreción renal. ¿Cómo valoraría las dosis de carga y de mantenimiento en la insuficiencia renal?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>En el glomérulo se filtra el fármaco libre; en el túbulo proximal, los fármacos ácidos y básicos pueden secretarse mediante transportadores activos distintos. [[K3 s. 21–22]]</li>
    <li>En el distal, la reabsorción pasiva depende de la ionización: el fármaco ácido queda retenido en la orina alcalina y el básico en la orina ácida. [[K3 s. 22]]</li>
    <li>Relacione la dosis de carga con el volumen de distribución. Si el volumen se mantiene, se mantiene la dosis; si aumenta por retención de líquidos, puede hacer falta una carga mayor. [[K3 s. 22]]</li>
    <li>La disminución del aclaramiento puede exigir reducir las dosis repetidas y alargar el intervalo. [[K3 s. 22]] Para una dosis aproximada, multiplique la dosis habitual por el cociente entre el aclaramiento de creatinina alterado y el normal. [[K3 s. 23]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Represente con flechas direccionales la filtración glomerular, la secreción proximal y la reabsorción distal. [[K3 s. 21–22]] Junto a ello, anote el volumen de distribución para la dosis de carga y el aclaramiento para la dosis repetida. [[K3 s. 22–23]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo vuelve a la circulación un fármaco eliminado por la bilis? [[K3 s. 22]] ¿Por qué se complica la analgesia perioperatoria en la insuficiencia hepática grave? [[K3 s. 23]] ¿Qué cambio tisular influye en la sensibilidad al remifentanilo en el anciano? [[K3 s. 24]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a02c-ozet">
  <h2>Resumen</h2><ul class="ozet">
  <li>Las principales vías de excreción son la orina y la bilis; en los anestésicos volátiles destaca el pulmón. [[K3 s. 21]]</li>
  <li>En el túbulo distal, el atrapamiento iónico puede facilitar la excreción, mientras que la hidrólisis del glucurónido en el intestino puede facilitar la reabsorción. [[K3 s. 22]]</li>
  <li>En la enfermedad renal, valore la dosis de carga según el volumen de distribución y la dosis de mantenimiento según el aclaramiento renal. [[K3 s. 22–23]]</li>
  <li>A pesar de la elevación de transaminasas, la función de síntesis hepática puede estar conservada. [[K3 s. 23]]</li>
  <li>En el neonato, la maduración tardía de las enzimas influye en la respuesta a los fármacos. En el anciano influyen la pérdida de masa muscular, la disminución del aclaramiento y la polimedicación. [[K3 s. 24]]</li>
  </ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="02c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/02b">← 02b · Distribución y metabolismo</a><a href="#/dersler/farmakoloji/03a">Siguiente: 03a · Mecanismos de acción y tipos de receptores →</a></nav>
</section>`,
};
