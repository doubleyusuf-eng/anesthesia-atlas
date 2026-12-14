VERI.sorular = VERI.sorular || {};
VERI.sorular['far09d-1'] = {
  no: 1, kok: 'Evalúe las siguientes afirmaciones sobre la concentración alveolar mínima (CAM).',
  kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 119–120]]',
  onermeler: [
    {t: 'La presión en la que se basa la definición de CAM es la presión arterial.', d: false, n: 'La presión de una atmósfera indicada en la definición corresponde a la presión ambiental. [[K3 s. 119]]'},
    {t: 'Como estímulo quirúrgico estándar se utiliza la incisión cutánea.', d: true, n: 'Se mide la concentración, a una atmósfera y en estado estable, con la que se evita la respuesta a la incisión cutánea en la mitad de los sujetos. [[K3 s. 119]]'},
    {t: 'El consumo crónico de anfetamina aumenta la CAM.', d: false, n: 'La CAM aumenta con el consumo agudo de anfetamina y disminuye con el crónico. [[K3 s. 120]]'},
    {t: 'La gestación reduce la CAM.', d: true, n: 'La gestación, el aumento de la edad y la hipotensión se cuentan entre los factores que reducen la CAM. [[K3 s. 119]]'},
    {t: 'El hipertiroidismo reduce la CAM.', d: false, n: 'La CAM aumenta en el hipertiroidismo y disminuye en el hipotiroidismo. [[K3 s. 120]]'}
  ]
};
VERI.sorular['far09d-2'] = {
  no: 2, kok: 'Evalúe las siguientes afirmaciones sobre el impacto ambiental de los agentes inhalados.', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 120–121]]',
  onermeler: [
    {t: 'Para el CO₂ se considera un GWP₁₀₀ de 1.', d: true, n: 'El potencial de calentamiento de los gases se expresa tomando el CO₂ como referencia. [[K3 s. 120]]'},
    {t: 'La vida atmosférica del desflurano es más corta que la del isoflurano.', d: false, n: 'La vida atmosférica es de 14 años para el desflurano y de 3,2 años para el isoflurano. [[K3 s. 121]]'},
    {t: 'Para hallar el equivalente de CO₂ de un gas se multiplica su masa por el GWP del intervalo de tiempo correspondiente.', d: true, n: 'El producto da la cantidad de CO₂ que produciría el mismo calentamiento en ese intervalo. [[K3 s. 121]]'},
    {t: 'El uso médico representa menos del 4% de las emisiones de N₂O.', d: true, n: 'El uso médico supone una parte pequeña y la mayoría de las emisiones es de origen agrícola. [[K3 s. 121]]'},
    {t: 'Los agentes volátiles habituales absorben la radiación infrarroja en la banda de 7–10 µm.', d: true, n: 'Los perfiles de absorción específicos de los agentes en esta banda determinan su eficiencia radiativa. [[K3 s. 121]]'}
  ]
};
VERI.sorular['far09d-3'] = {
  no: 3, kok: 'Evalúe las siguientes afirmaciones sobre la cinética y el metabolismo de los agentes inhalados.',
  kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 121–123]]',
  onermeler: [
    {t: 'En estado estable, las presiones parciales en el cerebro y en el alvéolo son diferentes.', d: false, n: 'En estado estable, las presiones parciales del alvéolo, de la sangre arterial y del cerebro están en equilibrio. [[K3 s. 121]]'},
    {t: 'Una capacidad residual funcional grande diluye más el gas inspirado.', d: true, n: 'Una mayor dilución enlentece el aumento de la presión parcial alveolar y la inducción. [[K3 s. 122]]'},
    {t: 'En los agentes poco solubles en sangre, el efecto del gasto cardiaco sobre la inducción es menor.', d: true, n: 'Las variaciones del gasto cardiaco afectan más a la velocidad con que los agentes más solubles en sangre se aproximan al equilibrio. [[K3 s. 122]]'},
    {t: 'El enlace carbono–flúor se metaboliza con más facilidad que el enlace carbono–yodo.', d: false, n: 'El C–F se metaboliza muy poco, mientras que el C–I es el enlace que más fácilmente se metaboliza en la secuencia. [[K3 s. 123]]'},
    {t: 'La fracción metabolizada del desflurano es del 0,02%.', d: true, n: 'Se metaboliza el 0,02% del desflurano y se forma ácido trifluoroacético. [[K3 s. 123]]'}
  ]
};

const A09D_NAV = [['mak','CAM y agente ideal'], ['cevre','Impacto ambiental'], ['kinetik','Del alvéolo al cerebro'],
  ['metabolizma','Metabolismo'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']];

SAYFALAR['dersler/farmakoloji/09d'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 9 · Lección 09d',
  baslik: 'Agentes inhalatorios: CAM, propiedades físicas y cinética',
  lede: 'La CAM indica la potencia de un agente. [[K3 s. 119]] La velocidad de inicio del efecto depende, en cambio, de la rapidez con que sube la presión parcial del agente en el cerebro. [[K3 s. 121–123]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A09D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a09d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09d-mak">
  <h2>¿Qué mide la CAM?</h2>
  <p class="intro">La concentración alveolar mínima (CAM) es la concentración alveolar en estado estable que evita la respuesta a la incisión cutánea en el 50% de los sujetos a una atmósfera de presión. [[K3 s. 119]]</p>
  <div class="viz"><div class="viz-head"><h3>¿En qué sentido cambia la CAM?</h3></div><div data-viz="a09d_mak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. La intersección con la línea del 50% indica la CAM. La distancia horizontal solo señala el sentido del cambio. [[K3 s. 119]] [[K3 s. 120]]</p></div>
  <p>La mayoría de las anestesias se administran a aproximadamente una atmósfera, y lo determinante es la presión parcial del agente. [[K3 s. 119]] A esta presión (unos 100 kPa), la concentración porcentual del agente y su presión parcial en kPa son numéricamente muy próximas. [[K3 s. 119]] Cuando se administran varios agentes a la vez, las contribuciones a la CAM se suman. [[K3 s. 119]]</p>
  <div class="cols">
    <div class="card"><h3>Factores que aumentan la CAM</h3><ul class="a09d-liste">
      <li>Edad de lactante [[K3 s. 119]]</li><li>Hipertermia, hipertiroidismo, hipernatremia [[K3 s. 120]]</li><li>Catecolaminas y simpaticomiméticos [[K3 s. 120]]</li><li>Consumo crónico de opioides o alcohol, consumo agudo de anfetamina [[K3 s. 120]]</li>
    </ul></div>
    <div class="card"><h3>Factores que reducen la CAM</h3><ul class="a09d-liste">
      <li>Periodo neonatal, aumento de la edad, gestación, hipotensión [[K3 s. 119]]</li><li>Hipotermia, hipotiroidismo [[K3 s. 120]]</li><li>Agonistas α₂, sedantes, litio [[K3 s. 120]]</li><li>Consumo agudo de opioides o alcohol, consumo crónico de anfetamina [[K3 s. 120]]</li>
    </ul></div>
  </div>
  <h3>¿Qué se espera de un agente ideal?</h3>
  <p>Entre los agentes inhalados se encuentran el óxido nitroso (N₂O) y los líquidos volátiles isoflurano, sevoflurano, desflurano, halotano y enflurano. [[K3 s. 119]] A pesar de las propiedades útiles del xenón, el coste de obtenerlo de la atmósfera limita su uso clínico. [[K3 s. 119]]</p>
  <p>Ninguno de los agentes actuales reúne todas las propiedades ideales. [[K3 s. 119]] Expectativas como la ausencia de efecto epileptógeno reflejan los efectos adversos observados en los agentes utilizados. [[K3 s. 119]]</p>
  <div class="cols"><div class="card"><h3>Propiedades físicas</h3><ul class="a09d-liste">
    <li>Estable a la luz y al calor, inerte en contacto con metal, caucho y cal sodada [[K3 s. 120]]</li>
    <li>Sin conservantes, no inflamable ni explosivo [[K3 s. 120]]</li>
    <li>Que tenga un olor agradable, sea barato y no actúe como gas de efecto invernadero [[K3 s. 120]]</li></ul></div>
    <div class="card"><h3>Propiedades bioquímicas</h3><ul class="a09d-liste">
    <li>Coeficiente de partición aceite:gas alto, coeficiente de partición sangre:gas bajo y CAM baja [[K3 s. 120]]</li>
    <li>Que no se metabolice ni sea tóxico [[K3 s. 120]]</li>
    <li>Que actúe solo sobre el sistema nervioso central, no sea epileptógeno y proporcione cierta analgesia [[K3 s. 120]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a09d-cevre">
  <h2>¿Cómo se compara el impacto ambiental?</h2>
  <p class="intro">Los agentes inhalados actúan como gases de efecto invernadero al absorber la radiación infrarroja que escaparía de la baja atmósfera. [[K3 s. 120]]</p>
  <table class="tbl a09d-tablo"><caption>Indicadores del impacto ambiental de los agentes inhalados [[K3 s. 121]]</caption>
  <thead><tr><th scope="col">Agente</th><th scope="col">Vida atmosférica (años)</th><th scope="col">ER (W·m⁻²·ppb⁻¹)</th><th scope="col">GWP₁₀₀</th></tr></thead>
  <tbody><tr><th scope="row">Óxido nitroso</th><td>114</td><td>0,00303</td><td>298</td></tr>
  <tr><th scope="row">Isoflurano</th><td>3,2</td><td>0,453</td><td>510</td></tr>
  <tr><th scope="row">Sevoflurano</th><td>1,1</td><td>0,351</td><td>130</td></tr>
  <tr><th scope="row">Desflurano</th><td>14</td><td>0,469</td><td>2540</td></tr></tbody></table>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica la masa liberada el equivalente de CO₂?</h3></div><div data-viz="a09d_cevre"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La pendiente de la recta es el GWP₁₀₀ del agente. [[K3 s. 121]]</p></div>
  <p>Compare primero isoflurano y desflurano según la eficiencia radiativa y pase después a la vida atmosférica. Con una eficiencia radiativa similar, el desflurano permanece en la atmósfera unas cinco veces más y su GWP₁₀₀ es mucho mayor. [[K3 s. 121]]</p>
  <p>Aunque aumente el uso de agentes intravenosos, para el mantenimiento de la anestesia general los más utilizados son los agentes inhalados. [[K3 s. 120]] Lo que dificulta calcular el efecto total es la necesidad de evaluar todo el ciclo de vida. [[K3 s. 120]] Esta evaluación abarca desde la extracción de los recursos hasta la producción, el transporte, la aplicación clínica y la eliminación. [[K3 s. 120]]</p>
  <ul class="ozet">
    <li><b>Eficiencia radiativa (ER).</b> El perfil de absorción específico de los agentes volátiles habituales en la banda de 7–10 µm determina su efecto sobre la energía que la atmósfera recibe y pierde. [[K3 s. 121]]</li>
    <li><b>Potencial de calentamiento global (GWP).</b> El calor retenido se expresa en relación con el CO₂, cuyo GWP₁₀₀ se considera 1. [[K3 s. 120]] Como la vida atmosférica de los agentes distintos del N₂O es relativamente corta, puede usarse el valor a 20 años, aunque el valor a 100 años es más habitual. [[K3 s. 120]] La ER, ponderada por la vida atmosférica, determina el GWP₁₀₀. [[K3 s. 121]]</li>
    <li><b>Equivalente de CO₂ (CO₂e).</b> La cantidad de CO₂ que produciría el mismo calentamiento en el mismo periodo es el producto de la masa del gas liberado por el GWP de ese periodo. [[K3 s. 121]]</li>
  </ul>
  <div class="cols"><div class="card"><h3>Desflurano</h3>
    <p>Como es el menos potente de los agentes volátiles, en anestesia se necesita una cantidad mayor. [[K3 s. 121]] Aunque las masas liberadas a escala global son aproximadamente similares, cerca del 80% del CO₂e total de los agentes volátiles corresponde al desflurano. [[K3 s. 121]]</p></div>
    <div class="card"><h3>Óxido nitroso</h3><p>Por su CAM más alta, su larga vida atmosférica y su uso en grandes volúmenes en el parto, el mayor CO₂e corresponde al N₂O. [[K3 s. 121]] Menos del 4% de las emisiones de N₂O procede del uso médico; la mayoría es de origen agrícola. [[K3 s. 121]] La contribución de las fuentes naturales puede ser el doble de la de origen humano. [[K3 s. 121]]</p></div></div>
  <h3>Efecto sobre la capa de ozono</h3>
  <p>La capa de ozono protege frente a la radiación ultravioleta nociva. [[K3 s. 121]] La capacidad de muchos compuestos sintéticos para destruir el ozono depende sobre todo de su contenido en cloro. [[K3 s. 121]] De los agentes volátiles de la comparación ambiental, solo el isoflurano tiene este potencial, y su efecto es muy pequeño por su corta vida atmosférica. [[K3 s. 121]]</p>
  <p>El N₂O libera un átomo de oxígeno por fotólisis en la estratosfera superior, de modo que el O₃ se descompone y se forma O₂. [[K3 s. 121]] Los estudios recogidos en el libro sugieren que el N₂O es la principal sustancia que destruye el ozono y que podría seguir siéndolo durante el siglo 21. [[K3 s. 121]]</p>
</section>
<section class="wrap blk ders-sec" id="a09d-kinetik">
  <h2>Del alvéolo al cerebro: aproximación al equilibrio</h2>
  <p class="intro">En estado estable, las presiones parciales del alvéolo (P<sub>A</sub>), de la sangre arterial (P<sub>a</sub>) y del cerebro (P<sub>B</sub>) se equilibran. [[K3 s. 121]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué agente se aproxima antes al equilibrio alveolar?</h3></div><div data-viz="a09d_kinetik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. Dibujado según el orden de la Figura 9.8. F<sub>A</sub>/F<sub>I</sub> es la razón entre la concentración alveolar y la concentración inspirada, y tiende a 1 al acercarse al equilibrio. [[K3 s. 122]]</p></div>
  <p>El gas inspirado se diluye más en una CRF grande y la P<sub>A</sub> sube más despacio. [[K3 s. 122]] En una CRF pequeña, el volumen en el que se diluye el mismo gas es menor, por lo que la anestesia comienza antes. [[K3 s. 122]]</p>
  <p>La P<sub>A</sub> es una medida indirecta de la P<sub>B</sub>. [[K3 s. 121]] Como con la mayoría de los agentes alcanzar el equilibrio puede llevar horas, en la clínica rara vez se llega al estado estable. [[K3 s. 121]]</p>
  <ul class="ozet">
    <li><b>Ventilación.</b> Cuando aumenta la ventilación alveolar, primero la P<sub>A</sub> y después la P<sub>B</sub> suben más rápido y la anestesia comienza antes. [[K3 s. 122]]</li>
    <li><b>Concentración inspirada.</b> Una concentración alta acelera el aumento de la P<sub>A</sub> y la inducción. [[K3 s. 122]]</li>
    <li><b>Gasto cardiaco.</b> Un gasto alto tiende a mantener el gradiente entre el alvéolo y la sangre pulmonar, y la P<sub>A</sub> sube despacio. [[K3 s. 122]] Con gasto bajo, la aproximación al equilibrio y la inducción se aceleran. [[K3 s. 122]] En los agentes modernos poco solubles en sangre, el efecto del gasto es mucho menor. [[K3 s. 122]]</li>
  </ul>
  <h3>Cantidad disuelta en sangre y presión parcial</h3>
  <p>El coeficiente de partición sangre:gas es la razón entre la cantidad de anestésico en sangre y en gas cuando volúmenes iguales de sangre y gas están en equilibrio a presiones iguales y a 37 °C. [[K3 s. 122]] Si el coeficiente es alto, la presión parcial permanece baja aunque la sangre capte una gran cantidad de agente. [[K3 s. 123]]</p>
  <p>El efecto lo determina la presión parcial que alcanza el agente en la sangre y después en el cerebro. [[K3 s. 123]] Con un coeficiente bajo, la presión parcial sube rápido, y el efecto comienza y termina antes. [[K3 s. 123]] La CAM y la irritación de la vía aérea también pueden modificar la velocidad de inducción. [[K3 s. 123]]</p>
  <p>En la comparación del libro, la razón F<sub>A</sub>/F<sub>I</sub> se aproxima a 1 a distinta velocidad para el N₂O, el desflurano, el sevoflurano, el isoflurano y el halotano. [[K3 s. 122]] Entre los agentes volátiles, la razón sube más rápido con el desflurano, seguido del sevoflurano, el isoflurano y el halotano. [[K3 s. 122]] Para el N₂O se muestran dos curvas. [[K3 s. 122]] Para el efecto de la concentración y del segundo gas, puede pasar a la <a href="#/dersler/farmakoloji/09e">lección sobre óxido nitroso</a>. [[K3 s. 123]]</p>
</section>
<section class="wrap blk ders-sec" id="a09d-metabolizma">
  <h2>Metabolismo y productos liberados</h2>
  <p class="intro">En el hígado, la enzima de la familia del citocromo P450 denominada CYP2E1 rompe el enlace carbono–halógeno y libera iones haluro. [[K3 s. 123]]</p>
  <ul><li>Orden del enlace más difícil al más fácil de metabolizar: C–F, C–Cl, C–Br, C–I. [[K3 s. 123]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Cuando CYP2E1 rompe el enlace carbono–halógeno</h3></div><div data-viz="a09d_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. Observe el fragmento del enlace en el bolsillo de la enzima y el ion que se libera. [[K3 s. 123]]</p></div>
  <p>Los iones F⁻, Cl⁻ y Br⁻ liberados pueden causar daño hepático o renal. [[K3 s. 123]]</p>
  <table class="a09d-tablo"><caption>Fracción metabolizada y productos específicos de cada agente [[K3 s. 123]]</caption>
  <thead><tr><th scope="col">Agente</th><th scope="col">Fracción (%)</th><th scope="col">Productos</th></tr></thead><tbody>
    <tr><th scope="row">Halotano</th><td>20</td><td>Ácido trifluoroacético, Cl⁻, Br⁻ [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Sevoflurano</th><td>3,5</td><td>Fluoruros inorgánicos y orgánicos [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Enflurano</th><td>2</td><td>Fluoruros inorgánicos y orgánicos [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Isoflurano</th><td>0,2</td><td>Ácido trifluoroacético, F⁻ [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Desflurano</th><td>0,02</td><td>Ácido trifluoroacético [[K3 s. 123]]</td></tr>
    <tr><th scope="row">N₂O</th><td>&lt; 0,01</td><td>N₂ [[K3 s. 123]]</td></tr>
  </tbody></table>
  <p>Para el sevoflurano también se describe la formación del compuesto A en presencia de cal sodada y calor, y además se mencionan los compuestos B, C, D y E. [[K3 s. 123]]</p>
</section>
<section class="wrap blk ders-sec" id="a09d-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado y compruebe su justificación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far09d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a09d-p2"><h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Cómo define la potencia de un agente inhalado? ¿Qué determina la velocidad con que suben las presiones parciales en el alvéolo y en el cerebro durante la inducción?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>La CAM es la concentración alveolar en estado estable que evita la respuesta a la incisión cutánea en la mitad de los sujetos a una atmósfera. [[K3 s. 119]] El criterio esencial es la presión parcial, y las CAM de los agentes administrados juntos se suman. [[K3 s. 119]]</li>
    <li>Cuando se equilibran las presiones parciales del alvéolo, de la sangre arterial y del cerebro, la P<sub>A</sub> indica de forma indirecta la P<sub>B</sub>. [[K3 s. 121]]</li>
    <li>La ventilación alveolar aumentada, una CRF pequeña y una concentración inspirada alta aceleran el aumento de la P<sub>A</sub>. [[K3 s. 122]]</li>
    <li>Un gasto alto mantiene el gradiente alvéolo–sangre y enlentece el aumento de la P<sub>A</sub>; este efecto es menor en los agentes poco solubles en sangre. [[K3 s. 122]]</li>
    <li>Con un agente muy soluble en sangre, la presión parcial puede seguir baja aunque se capte una gran cantidad. [[K3 s. 123]] Un coeficiente sangre:gas bajo favorece un inicio rápido, aunque la CAM y la irritación de la vía aérea también pueden influir en la velocidad. [[K3 s. 123]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Ordene el alvéolo, la sangre arterial y el cerebro y marque las presiones del estado estable. [[K3 s. 121]] Debajo, dibuje la aproximación de F<sub>A</sub>/F<sub>I</sub> a 1 a lo largo del tiempo y rotule las curvas de CRF pequeña y grande. [[K3 s. 122]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo cambia la CAM con el consumo agudo y crónico de alcohol? [[K3 s. 120]] ¿Por qué tienen el isoflurano y el desflurano distintos valores de GWP₁₀₀ si sus valores de ER son similares? [[K3 s. 121]] ¿Qué productos se liberan con el metabolismo del halotano? [[K3 s. 123]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a09d-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>Los dos pilares de la definición de CAM son la presión de una atmósfera y la ausencia de respuesta a la incisión cutánea en el 50% de los sujetos. [[K3 s. 119]]</li>
  <li>Los efectos del consumo agudo y crónico de opioides, alcohol y anfetamina sobre la CAM van en sentidos opuestos. [[K3 s. 120]]</li>
  <li>El CO₂ equivalente total de un agente lo determinan tanto su GWP como la masa liberada. [[K3 s. 121]]</li>
  <li>La menor dilución en una CRF pequeña y la mayor rapidez con que se alcanza el equilibrio cuando el gasto cardiaco es bajo aceleran la inducción. [[K3 s. 122]]</li>
  <li>Un coeficiente sangre:gas bajo se asocia a un inicio y un cese rápidos del efecto. [[K3 s. 123]]</li>
  <li>En los agentes halogenados, la fracción metabolizada y los productos formados varían según el agente. [[K3 s. 123]]</li>
  </ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="09d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/09c">← 09c · Ketamina y etomidato</a><a href="#/dersler/farmakoloji/09e">Siguiente: 09e · Farmacología de los agentes inhalados y agentes individuales →</a></nav>
</section>`
};
