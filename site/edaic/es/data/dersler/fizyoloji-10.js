/* Fizyoloji Bölüm 10 · Alveoler difüzyon (K1 s. 40–44). Ders sayfası ve soruları.
   Metinler, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz10-1'] = {
  no: 1, kok: 'Sobre la velocidad de difusión a través de la barrera alvéolo-capilar:', kagit: 'Paper A · fisiología, Capítulo 10', kaynak: '[[K1 s. 40]]',
  onermeler: [
    { t: 'La velocidad de difusión de un gas es directamente proporcional a la diferencia de presión parcial entre los dos lados de la barrera.', d: true, n: 'Verdadero. El libro lo presenta como la ley de Fick; en los gases, el gradiente de concentración se sustituye por el gradiente de presión parcial. [[K1 s. 40]]' },
    { t: 'La velocidad de difusión es inversamente proporcional al peso molecular del gas.', d: false, n: 'Falso. Según la ley de Graham, la velocidad es inversamente proporcional no al peso molecular, sino a la raíz cuadrada del peso molecular. [[K1 s. 40]]' },
    { t: 'El grosor de la barrera alvéolo-capilar llega a ser de solo 200 nm en algunas zonas.', d: true, n: 'Verdadero. El escaso grosor de la barrera y los cerca de 70 m² de superficie que aportan unos 300 millones de alvéolos constituyen las dos bases anatómicas de un intercambio gaseoso eficaz. [[K1 s. 40]]' },
    { t: 'El CO₂ difunde unas 20 veces más rápido que el O₂ porque su peso molecular es menor.', d: false, n: 'Falso. El CO₂ es más pesado (44 Da; O₂ 32 Da). La diferencia de velocidad se debe a su coeficiente de solubilidad mucho más alto. [[K1 s. 40]]' },
    { t: 'La superficie y el grosor son factores de la barrera; la solubilidad y el peso molecular, de la sustancia que difunde.', d: true, n: 'Verdadero. El quinto factor es el gradiente de presión parcial; en el caso del O₂ se puede modificar aumentando la FiO₂. [[K1 s. 40]]' },
  ],
};
VERI.sorular['fiz10-2'] = {
  no: 2, kok: 'Sobre la transferencia de gases en el capilar pulmonar:', kagit: 'Paper A · fisiología, Capítulo 10', kaynak: '[[K1 s. 40–42]]',
  onermeler: [
    { t: 'En condiciones normales, la transferencia de O₂ está limitada por la difusión.', d: false, n: 'Falso. Normalmente la transferencia de O₂ está limitada por la perfusión: la PO₂ alveolar y la capilar se igualan antes de que el hematíe salga del capilar. Puede pasar a estar limitada por la difusión en situaciones como el engrosamiento de la barrera, el ejercicio y la altitud. [[K1 s. 41–42]]' },
    { t: 'En reposo, el hematíe atraviesa el capilar pulmonar en una media de 0,75 s; en el pulmón normal, la difusión del O₂ se completa en unos 0,25 s.', d: true, n: 'Verdadero. Esto supone un margen de seguridad de aproximadamente el triple en reposo. [[K1 s. 40]]' },
    { t: 'Como el N₂O se une a la Hb, su presión parcial en el plasma tarda en alcanzar el valor alveolar.', d: false, n: 'Falso. El N₂O no se une a la Hb y se transporta en el plasma solo disuelto; su presión parcial plasmática alcanza el valor alveolar en 0,075 s. [[K1 s. 41]]' },
    { t: 'Lo que limita la transferencia de CO es la velocidad de difusión, no la cantidad de sangre que llega al capilar.', d: true, n: 'Verdadero. Como el CO se une con mucha fuerza a la Hb, la PCO plasmática se mantiene baja y no se alcanza el equilibrio ni siquiera al final del capilar: la transferencia está limitada por la difusión. [[K1 s. 41]]' },
    { t: 'En el ejercicio extremo, el tiempo que el hematíe pasa en el capilar pulmonar puede acortarse hasta 0,25 s.', d: true, n: 'Verdadero. El aumento del gasto cardíaco acorta el tiempo de tránsito; con una barrera normal, la PO₂ alveolar y la plasmática apenas logran equilibrarse en ese tiempo. [[K1 s. 42]]' },
  ],
};
VERI.sorular['fiz10-3'] = {
  no: 3, kok: 'Sobre la capacidad de difusión (DLCO) y la alteración de la difusión:', kagit: 'Paper A · fisiología, Capítulo 10', kaynak: '[[K1 s. 40, 42–43]]',
  onermeler: [
    { t: 'En la prueba de DLCO se realiza una única inspiración de capacidad vital con 0,3% de CO y se contiene la respiración durante 10 s.', d: true, n: 'Verdadero. Después se espira; la diferencia entre la PCO inspirada y la espirada es la cantidad de CO que ha atravesado la barrera y se ha unido a la Hb. [[K1 s. 42]]' },
    { t: 'El enfisema, la embolia pulmonar y la neumonectomía reducen la DLCO al disminuir la superficie de intercambio gaseoso.', d: true, n: 'Verdadero. El libro cita estos tres casos como ejemplos de DLCO baja por reducción de la superficie; la fibrosis pulmonar y el edema pulmonar, en cambio, reducen la DLCO al engrosar la barrera. [[K1 s. 42–43]]' },
    { t: 'La hemorragia pulmonar y la obesidad reducen la DLCO.', d: false, n: 'Falso. Ambas figuran entre las situaciones en que la DLCO puede aumentar (la DLCO aumentada es menos frecuente que la disminuida); el ejercicio y el asma también están en este grupo (en el asma la DLCO puede ser normal). [[K1 s. 43]]' },
    { t: 'En el edema pulmonar agudo, la PEEP abre los alvéolos colapsados, con lo que aumenta la superficie de difusión, y redistribuye el edema, con lo que adelgaza la barrera.', d: true, n: 'Verdadero. El libro presenta la PEEP como una medida añadida al aumento de la FiO₂. [[K1 s. 43]]' },
    { t: 'En la fibrosis pulmonar, la consecuencia esperable de la alteración de la difusión es la insuficiencia respiratoria de tipo 2.', d: false, n: 'Falso. Como el CO₂ difunde unas 20 veces más rápido que el O₂, primero se limita la difusión de O₂ y se desarrolla insuficiencia respiratoria de tipo 1. La alteración de la difusión no causa una hipercapnia clínicamente significativa. [[K1 s. 40]]' },
  ],
};

const D10_NAV = [['d10-etken', 'Cinco factores · O₂ y CO₂'], ['d10-alveol', 'Estructura del alvéolo'], ['d10-sinir', '¿Perfusión o difusión?'], ['d10-o2', '¿Cuándo se limita el O₂?'], ['d10-dlco', 'Capacidad de difusión'], ['d10-rezeksiyon', 'Clínica: resección'], ['d10-yonetim', 'Clínica: manejo'], ['d10-p1', 'Part I'], ['d10-p2', 'Part II'], ['d10-ozet', 'Resumen']];

SAYFALAR['dersler/fizyoloji/10'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 10', baslik: 'Difusión alveolar',
  lede: 'Los cinco factores que determinan la velocidad de difusión, la diferencia entre O₂ y CO₂, la transferencia limitada por la perfusión y por la difusión, la capacidad de difusión y dos aplicaciones clínicas. [[K1 s. 40–43]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D10_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d10-etken">
  <h2>Velocidad de difusión: cinco factores, O₂ y CO₂</h2>
  <p class="intro">La velocidad de difusión de un gas a través de una membrana depende de cinco factores: dos pertenecen a la barrera, dos al gas y el quinto es la diferencia de presión entre ambos lados. [[K1 s. 40]]</p>
  <div class="viz"><div data-viz="f10_fick"></div></div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>Relación con la velocidad de difusión</th><th>¿A qué pertenece?</th></tr></thead>
      <tbody>
        <tr><th>Gradiente de concentración<br><span class="small muted">en los gases, gradiente de presión parcial · ley de Fick</span></th><td>Directamente proporcional</td><td>Modificable en la clínica: para el O₂ se aumenta la FiO₂ [[K1 s. 40]]</td></tr>
        <tr><th>Peso molecular (PM)<br><span class="small muted">ley de Graham</span></th><td>Inversamente proporcional a la raíz cuadrada del PM</td><td>Sustancia que difunde [[K1 s. 40]]</td></tr>
        <tr><th>Solubilidad</th><td>Directamente proporcional</td><td>Sustancia que difunde [[K1 s. 40]]</td></tr>
        <tr><th>Superficie</th><td>Directamente proporcional</td><td>Barrera [[K1 s. 40]]</td></tr>
        <tr><th>Grosor de la membrana</th><td>Inversamente proporcional</td><td>Barrera [[K1 s. 40]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="f10-denklem" style="margin-top:14px" role="img" aria-label="La velocidad de difusión es proporcional a la superficie multiplicada por el gradiente de presión parcial y por la solubilidad y dividida por el producto del grosor y la raíz cuadrada del peso molecular">
    <span class="f10-dk-sol">Velocidad de difusión ∝</span>
    <span class="f10-kesir"><span>superficie × gradiente × solubilidad</span><span>grosor × √PM</span></span>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Según el libro, el único factor que se puede modificar en una situación clínica concreta es el gradiente: para el O₂, se aumenta la fracción inspirada de O₂ (FiO₂) [[K1 s. 40]]. Al final del capítulo, el libro añade que en el edema pulmonar la PEEP también puede influir en la superficie y el grosor [[K1 s. 43]].</p>
    <p>Los PM del O₂ (32 Da) y del CO₂ (44 Da) son parecidos; pero el CO₂, con un coeficiente de solubilidad mucho más alto, difunde unas <b>20 veces</b> más rápido (en el modelo, seleccione el gas CO₂). Por eso, en un defecto de difusión (p. ej., fibrosis pulmonar), primero se limita la difusión de O₂ y se desarrolla <b>insuficiencia respiratoria de tipo 1</b>; la alteración de la difusión no causa una hipercapnia clínicamente significativa. [[K1 s. 40]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Según la ley de Graham, el CO₂, más pesado, debería difundir √(44/32) ≈ 1,17 veces más despacio que el O₂; toda la ventaja de 20 veces procede de la solubilidad. La insuficiencia respiratoria de tipo 1 es hipoxemia sin hipercapnia.</div>
</section>

<section class="wrap blk ders-sec" id="d10-alveol">
  <h2>Alvéolo: gran superficie, barrera fina, tiempo breve</h2>
  <p class="intro">Dos características anatómicas hacen eficaz el intercambio gaseoso: una superficie muy grande y una barrera muy fina; el tiempo dedicado a la difusión es breve, pero más que suficiente para el O₂. [[K1 s. 40]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Unidad alvéolo-capilar: superficie, grosor, tiempo</h3></div>
    <div data-viz="f10_bariyer"></div>
    <p class="viz-cap" aria-live="polite"><b>Tres cifras.</b> ≈ 300 millones de alvéolos aportan ≈ 70 m² de superficie; la barrera mide 200 nm en su punto más fino. En reposo, el hematíe atraviesa el capilar en una media de 0,75 s y el equilibrio del O₂ se alcanza por lo general en 0,25 s. [[K1 s. 40]]</p>
    <p class="viz-foot">Dibujo esquemático, sin escala; las cifras proceden del libro [[K1 s. 40]].</p>
  </div>
  <div class="blk-body">
    <p>En la barra de tiempo, el equilibrio se alcanza en el primer tercio del tránsito: en reposo hay un <b>margen de seguridad de aproximadamente el triple</b>. Al ser el margen tan amplio, la causa de la hipoxemia rara vez es un defecto de difusión, frente a factores como la discordancia V̇/Q̇. [[K1 s. 40]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-sinir">
  <h2>Transferencia limitada por la perfusión y por la difusión</h2>
  <p class="intro">Lo que limita la transferencia de un gas depende de si se une o no a la Hb: el gas que no se une alcanza rápidamente el equilibrio en el plasma; el que se une con mucha fuerza no lo alcanza nunca. [[K1 s. 41]]</p>
  <div class="viz"><div data-viz="f10_kapiller"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>La PO₂ la determina el O₂ disuelto en el plasma, no el unido a la Hb (Capítulo 8). Cuando el hematíe recorre el capilar, el O₂ que pasa al plasma eleva la PO₂ y el gradiente disminuye; a los ≈ 0,25 s la PO₂ alveolar y la plasmática se igualan y cesa la difusión neta. [[K1 s. 41]]</p>
    <p>Los gases inspirados importantes en anestesia son el N₂O, los anestésicos volátiles y el monóxido de carbono (CO); todos son moléculas pequeñas de PM bajo y, según el libro, el CO y el N₂O son mucho más solubles que el O₂ en agua. [[K1 s. 41]]</p>
    <p>La diferencia se explica así: a medida que el gas que no se une a la Hb entra en la sangre, eleva de inmediato la presión parcial plasmática y el gradiente desaparece en poco tiempo; el gas que la Hb capta y fija mantiene baja la presión parcial plasmática y el gradiente persiste a lo largo del capilar. [[K1 s. 41]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Gas</th><th>Hb y plasma</th><th>Al final del capilar</th><th>Qué limita la transferencia</th></tr></thead>
      <tbody>
        <tr><th>N₂O</th><td>No se une a la Hb; relativamente poco soluble, se transporta solo disuelto</td><td>Equilibrio, el más rápido: en 0,075 s</td><td><b>Perfusión:</b> con más sangre pasaría más N₂O [[K1 s. 41]]</td></tr>
        <tr><th>Anestésicos volátiles</th><td>Como el N₂O</td><td>Equilibrio, algo más tarde que el N₂O</td><td>Perfusión [[K1 s. 41]]</td></tr>
        <tr><th>O₂ (condiciones normales)</th><td>La mayor parte unida a la Hb y una parte disuelta</td><td>Equilibrio (≈ 0,25 s), antes de que el hematíe salga del capilar</td><td>Perfusión [[K1 s. 41]]</td></tr>
        <tr><th>CO</th><td>Afinidad por la Hb 250 veces la del O₂; casi no hay CO disuelto en el plasma, la PCO es muy baja</td><td>Sin equilibrio: persiste una gran diferencia de presión</td><td><b>Difusión:</b> por eso la capacidad de difusión se mide con CO [[K1 s. 41]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro califica el N₂O tanto de «mucho más soluble que el O₂» como de «relativamente poco soluble»: lo primero es la solubilidad física; lo segundo, la pequeña cantidad que la sangre puede retener por unidad de presión parcial cuando el gas se transporta sin unirse a la Hb. En cambio, no es correcto que el CO sea mucho más soluble que el O₂ en agua (su solubilidad es parecida a la del O₂, algo menor); lo que distingue al CO es su unión muy fuerte a la Hb.</div>
</section>

<section class="wrap blk ders-sec" id="d10-o2">
  <h2>¿Cuándo se limita por la difusión la transferencia de O₂?</h2>
  <p class="intro">La transferencia de O₂, normalmente limitada por la perfusión, puede pasar a estar limitada por la difusión en tres situaciones: cuando el hematíe llega al final del capilar, la PO₂ alveolar y la capilar no se han igualado y el resultado es hipoxemia. [[K1 s. 42]]</p>
  <div class="viz"><div data-viz="f10_sinir"></div></div>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><span class="tag crit">1 · Barrera</span><h3>Barrera engrosada</h3><p>En la fibrosis pulmonar disminuye la velocidad de difusión; no se alcanza el equilibrio ni siquiera al final del capilar. [[K1 s. 42]]</p></div>
    <div class="card"><span class="tag warn">2 · Tiempo</span><h3>Ejercicio</h3><p>El aumento del gasto cardíaco acorta el tiempo de tránsito, hasta 0,25 s en el ejercicio extremo. Con una barrera normal, apenas da tiempo a alcanzar el equilibrio; en un paciente con enfermedad de la barrera, cualquier acortamiento produce hipoxemia. [[K1 s. 42]]</p></div>
    <div class="card"><span class="tag basic">3 · Gradiente</span><h3>Altitud</h3><p>Una PB baja reduce la PO₂ alveolar (Capítulos 18 y 87); la limitación comienza en un umbral más bajo. Un paciente con enfermedad leve que a nivel del mar apenas alcanza el equilibrio desarrolla una alteración de la difusión en altitud; incluso en un pulmón normal, el ejercicio intenso puede causar hipoxemia. [[K1 s. 42]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El texto del libro dice que en la enfermedad leve el equilibrio en reposo se alcanza «apenas», mientras que la curva de barrera gruesa de la Figura 10.2 muestra la PO₂ algo más baja al final del capilar. El engrosamiento «leve» y el «marcado» del modelo muestran por separado estos dos grados.</div>
</section>

<section class="wrap blk ders-sec" id="d10-dlco">
  <h2>Capacidad de difusión pulmonar (DLCO, TLCO)</h2>
  <p class="intro">La DLCO («factor de transferencia», TLCO) es, en las pruebas de función respiratoria, la medida de la capacidad de los pulmones para transferir gases; como el CO está limitado por la difusión, su captación refleja el estado de la barrera. [[K1 s. 41–42]]</p>
  <div class="viz"><div data-viz="f10_dlco"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>El paciente realiza una única inspiración de capacidad vital con 0,3% de CO, contiene la respiración durante 10 s y espira; la diferencia de PCO entre el gas inspirado y el espirado corresponde a la cantidad de CO que ha atravesado la barrera y se ha unido a la Hb. El resultado suele corregirse según la concentración de Hb; la altitud, la edad y el sexo también influyen. La prueba se utiliza en el diagnóstico de la enfermedad de la barrera alvéolo-capilar. [[K1 s. 42]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">La DLCO disminuye</span><ul><li><b>Barrera gruesa:</b> fibrosis pulmonar y otras enfermedades intersticiales (crónicas), edema pulmonar (agudo). [[K1 s. 42]]</li><li><b>Superficie pequeña:</b> enfisema, embolia pulmonar, tras neumonectomía o lobectomía. [[K1 s. 43]]</li></ul></div>
    <div class="card"><span class="tag ok">La DLCO aumenta · menos frecuente</span><ul><li><b>Ejercicio:</b> apertura (reclutamiento) y dilatación de los capilares pulmonares. [[K1 s. 43]]</li><li>Hemorragia pulmonar; obesidad. [[K1 s. 43]]</li><li>Asma (la DLCO también puede ser normal). [[K1 s. 43]]</li></ul></div>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Coeficiente de transferencia (KCO):</b> es la corrección según la pérdida de volumen alveolar tras una neumonectomía o lobectomía; indica la capacidad de difusión de los alvéolos restantes. [[K1 s. 43]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-rezeksiyon">
  <h2>Importancia clínica: resección pulmonar</h2>
  <p class="intro">Antes de una resección pulmonar, el VEF₁ y la DLCO, conjuntamente, predicen la función pulmonar posoperatoria y el riesgo. [[K1 s. 43]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Riesgo antes de la resección: dos mediciones, una decisión</h3></div>
    <div data-viz="f10_rezeksiyon"></div>
    <p class="viz-cap" aria-live="polite"><b>Lea de izquierda a derecha.</b> El VEF₁ mide a grandes rasgos la capacidad mecánica del pulmón y de la pared torácica, y la DLCO la función alvéolo-capilar; con ambos se calcula el valor posoperatorio, se compara con los valores esperados y el paciente se clasifica como de riesgo bajo o alto. [[K1 s. 43]]</p>
    <p class="viz-foot">Flujo esquemático; el libro no da el detalle del cálculo ni los umbrales de riesgo [[K1 s. 43]].</p>
  </div>
  <div class="blk-body">
    <p>La mortalidad de la neumonectomía llega hasta el 8% y la de la lobectomía es de alrededor del 2%; por eso se realizan de forma rutinaria pruebas de función respiratoria en los pacientes en los que se considera una resección. El riesgo se refiere tanto a la muerte como a las complicaciones pulmonares posoperatorias. [[K1 s. 43]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-yonetim">
  <h2>Importancia clínica: manejo del paciente con alteración de la difusión</h2>
  <p class="intro">La consecuencia de la alteración de la difusión es la hipoxemia; la principal preocupación del anestesista es prevenirla y tratarla. La solubilidad y el PM del O₂ son fijos; sobre los otros tres factores hay cierto control. [[K1 s. 43]]</p>
  <div class="viz"><div data-viz="f10_odem"></div></div>
  <div class="cols" style="margin-top:14px">
    <div class="card gold"><span class="tag gold">Gradiente → FiO₂</span><p>Aumentar la FiO₂ incrementa el gradiente de O₂ y compensa la difusión enlentecida por una barrera gruesa; por eso se usa O₂ suplementario portátil para la hipoxemia inducida por el ejercicio en la fibrosis pulmonar. [[K1 s. 43]]</p></div>
    <div class="card gold"><span class="tag gold">Superficie y grosor → PEEP</span><p>En el edema pulmonar agudo, el aumento de la presión venosa pulmonar hace que salga líquido hacia los alvéolos y el intersticio: la barrera se engrosa y la superficie se reduce. La PEEP, añadida a la FiO₂, abre los alvéolos colapsados (aumenta la superficie) y, al elevar la presión alveolar, redistribuye el edema (adelgaza la barrera). [[K1 s. 43]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en las relaciones de proporcionalidad y las cifras: con qué factores varía la velocidad de difusión de forma directamente proporcional y con cuáles de forma inversamente proporcional; 0,75 s frente a 0,25 s; la velocidad 20 veces mayor del CO₂ y su causa; qué gas está limitado por la perfusión y cuál por la difusión; en qué situaciones disminuye o aumenta la DLCO. Las preguntas siguientes se han redactado para este atlas; la explicación de cada enunciado remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz10-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz10-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz10-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d10-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué factores determinan la difusión de gases a través de la barrera alvéolo-capilar? ¿Qué significa que la transferencia esté limitada por la perfusión o por la difusión? ¿Cuándo está limitada por la difusión la transferencia de O₂?»</b></p><p class="small muted" style="margin-top:6px">Pregunta redactada para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Cinco factores y ecuación.</b> Velocidad ∝ superficie × gradiente de presión parcial × solubilidad / (grosor × √PM). La superficie y el grosor pertenecen a la barrera; la solubilidad y el PM, al gas; en la clínica se modifica el gradiente (FiO₂). [[K1 s. 40]]</li>
    <li><b>Diseño del alvéolo.</b> Unos 300 millones de alvéolos, 70 m², barrera de 200 nm en algunas zonas. En reposo el tránsito es de 0,75 s y el equilibrio del O₂ se alcanza en 0,25 s: margen de seguridad del triple; la hipoxemia rara vez se debe a la difusión. [[K1 s. 40]]</li>
    <li><b>O₂ y CO₂.</b> PM de 32 y 44 Da; el CO₂ es 20 veces más rápido gracias a su solubilidad. El defecto de difusión causa insuficiencia respiratoria de tipo 1, no hipercapnia significativa. [[K1 s. 40]]</li>
    <li><b>Transferencia limitada por la perfusión y por la difusión.</b> El N₂O y los volátiles no se unen a la Hb y alcanzan rápidamente el equilibrio (N₂O 0,075 s): más sangre, más transferencia. El CO se une a la Hb con una afinidad 250 veces mayor, la PCO plasmática se mantiene baja y no se alcanza el equilibrio: la velocidad de difusión limita la transferencia. El O₂ normalmente está limitado por la perfusión. [[K1 s. 41]]</li>
    <li><b>¿Cuándo se limita el O₂ por la difusión?</b> Barrera engrosada (fibrosis pulmonar), ejercicio (el tiempo de tránsito se acorta hasta 0,25 s), altitud (PAO₂ baja, umbral más bajo). [[K1 s. 42]]</li>
    <li><b>Medición: DLCO.</b> CO al 0,3%, una única inspiración de capacidad vital, apnea de 10 s; corrección según la Hb. Disminuye: barrera gruesa (fibrosis, edema), superficie pequeña (enfisema, embolia, resección); puede aumentar: ejercicio, hemorragia pulmonar, asma (también puede ser normal), obesidad. KCO tras la resección. [[K1 s. 42–43]]</li>
    <li><b>Termine con la conexión clínica.</b> Antes de una resección pulmonar, el VEF₁ y la DLCO predicen la función posoperatoria y el riesgo. En la alteración de la difusión, aumente la FiO₂; en el edema pulmonar agudo, la PEEP aumenta la superficie y adelgaza la barrera. [[K1 s. 43]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí, lo más útil es representar la presión parcial capilar frente al tiempo de tránsito por el capilar (0–0,75 s): el N₂O, que alcanza rápidamente la meseta; el O₂, que se equilibra a los 0,25 s; y el CO, que se queda en la base. Como segundo dibujo, muestre en los mismos ejes la curva del O₂ con barrera normal y engrosada, con las líneas de reposo (0,75 s) y de ejercicio extremo (0,25 s).</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se mide la capacidad de difusión con CO? ¿Por qué la alteración de la difusión no causa hipercapnia significativa? ¿Cómo afectan el ejercicio y la altitud a la difusión del O₂? ¿En qué situaciones aumenta la DLCO? ¿Qué es el KCO y cuándo se utiliza? ¿Cómo mejoraría usted la difusión en un paciente con edema pulmonar? ¿Por qué se evalúan conjuntamente el VEF₁ y la DLCO antes de una resección pulmonar? Todas las respuestas están más arriba. [[K1 s. 40–43]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d10-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Velocidad de difusión ∝ superficie × gradiente × solubilidad / (grosor × √PM). La superficie y el grosor pertenecen a la barrera; la solubilidad y el PM, al gas; el factor modificable en una situación clínica concreta es el gradiente (FiO₂). [[K1 s. 40]]</li>
    <li>Unos 300 millones de alvéolos, 70 m² de superficie, barrera de 200 nm en algunas zonas. En reposo el tránsito es de 0,75 s y el equilibrio del O₂ se alcanza en 0,25 s: margen de seguridad del triple. [[K1 s. 40]]</li>
    <li>El CO₂ difunde 20 veces más rápido que el O₂; la causa es la solubilidad, no el PM. El defecto de difusión causa insuficiencia respiratoria de tipo 1, no hipercapnia significativa. [[K1 s. 40]]</li>
    <li>El N₂O y los volátiles no se unen a la Hb y alcanzan rápidamente el equilibrio (N₂O 0,075 s): limitados por la perfusión. El CO se une a la Hb con una afinidad 250 veces mayor y no alcanza el equilibrio: limitado por la difusión. El O₂ normalmente está limitado por la perfusión. [[K1 s. 41]]</li>
    <li>La transferencia de O₂ puede estar limitada por la difusión con una barrera engrosada, en el ejercicio (el tránsito se acorta hasta 0,25 s) y en la altitud (PO₂ alveolar baja). [[K1 s. 42]]</li>
    <li>DLCO (TLCO): CO al 0,3%, una única inspiración de capacidad vital, 10 s; se corrige según la Hb. Disminuye con barrera gruesa y superficie pequeña; puede aumentar en el ejercicio, la hemorragia pulmonar, el asma y la obesidad. Tras la resección se usa el KCO. [[K1 s. 42–43]]</li>
    <li>Antes de una resección pulmonar, el VEF₁ (mecánica) y la DLCO (función alvéolo-capilar) predicen conjuntamente la función posoperatoria y el riesgo. [[K1 s. 43]]</li>
    <li>En la alteración de la difusión, la FiO₂ aumenta el gradiente; en el edema pulmonar agudo, la PEEP aumenta la superficie y adelgaza la barrera. [[K1 s. 43]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="10"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/09">← Capítulo 9 · Transporte de dióxido de carbono</a>
    <a href="#/dersler/fizyoloji/11">Siguiente: Capítulo 11 · Ventilación y espacio muerto →</a>
  </nav>
</section>`,
};
