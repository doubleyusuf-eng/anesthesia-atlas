/* Fizyoloji Bölüm 08 · Oksijen taşınması (K1 İngilizce baskı s. 30–36).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz08-1'] = {
  no: 1, kok: 'Sobre el transporte de oxígeno en la sangre:', kagit: 'Paper A · fisiología, Capítulo 8', kaynak: '[[K1 s. 30]]',
  onermeler: [
    { t: 'Cada gramo de hemoglobina totalmente saturada une aproximadamente 1,34 mL de oxígeno.', d: true, n: 'Verdadero. Este valor es la constante de Hüfner (37 °C, sangre típica de un adulto). En las fuentes también aparecen valores entre 1,31 y 1,39 mL/g; en los cálculos utilice el valor de 1,34 del libro (Nota del Atlas). [[K1 s. 30]]' },
    { t: 'El volumen de oxígeno disuelto en el plasma es directamente proporcional a su presión parcial.', d: true, n: 'Verdadero. Ley de Henry: el volumen de gas disuelto es proporcional a la presión parcial. El término 0,023 × PO₂ de la ecuación del contenido lo expresa. [[K1 s. 30]]' },
    { t: 'La difusión a los tejidos se produce directamente a partir del oxígeno unido a la hemoglobina.', d: false, n: 'Falso. Según la ley de difusión de Fick, la difusión se produce a favor de un gradiente de presión; el oxígeno que pasa a los tejidos difunde desde la fracción disuelta en el plasma. A medida que baja la PO₂ plasmática, la Hb libera O₂ y repone la fracción disuelta. [[K1 s. 30]]' },
    { t: 'El oxígeno unido a la hemoglobina no contribuye a la presión parcial de oxígeno de la sangre.', d: true, n: 'Verdadero. La PO₂ de la sangre la determina el oxígeno disuelto; el oxígeno unido a la Hb no genera presión parcial y, a medida que baja la PO₂ plasmática, se libera de la Hb y repone la fracción disuelta. [[K1 s. 30]]' },
    { t: 'Aproximadamente el 20% del oxígeno que transporta la sangre está disuelto en el plasma.', d: false, n: 'Falso. La fracción disuelta es de aproximadamente el 2%; el 98% del oxígeno se transporta unido a la hemoglobina. En el ejemplo arterial del libro, de 19,8 mL solo 0,30 mL están disueltos. [[K1 s. 30]]' },
  ],
};
VERI.sorular['fiz08-2'] = {
  no: 2, kok: 'Sobre la curva de disociación de la oxihemoglobina:', kagit: 'Paper A · fisiología, Capítulo 8', kaynak: '[[K1 s. 32–33]]',
  onermeler: [
    { t: 'El aumento de la concentración de 2,3-difosfoglicerato desplaza la curva a la izquierda.', d: false, n: 'Falso. El aumento de 2,3-DPG desplaza la curva a la derecha (CADETS). El 2,3-DPG se une a las cadenas β de la desoxihemoglobina, estabiliza esta estructura y reduce la afinidad. [[K1 s. 32–33]]' },
    { t: 'La P50 es el valor de PO₂ al que el 50% de la hemoglobina está unida al oxígeno.', d: true, n: 'Verdadero. La posición de la curva se define por la P50. [[K1 s. 32]]' },
    { t: 'El desplazamiento a la derecha significa que, para una PO₂ dada, la saturación es menor.', d: true, n: 'Verdadero. El desplazamiento a la derecha reduce la afinidad: el oxígeno se libera con más facilidad y, a la misma PO₂, la SaO₂ es menor. [[K1 s. 32]]' },
    { t: 'La hipotermia desplaza la curva a la izquierda.', d: true, n: 'Verdadero. El descenso de la temperatura, la PCO₂ baja, la alcalosis y la disminución del 2,3-DPG desplazan la curva a la izquierda. [[K1 s. 33]]' },
    { t: 'La hemoglobina fetal desplaza la curva a la derecha y facilita la captación de oxígeno de la placenta.', d: false, n: 'Falso. La HbF desplaza la curva a la izquierda; como su afinidad es mayor que la de la Hb materna, puede captar oxígeno de la oxihemoglobina materna en la placenta. Además, el 2,3-DPG solo se une a las cadenas β, por lo que no puede unirse a la cadena γ fetal y la afinidad aumenta aún más. [[K1 s. 33]]' },
  ],
};
VERI.sorular['fiz08-3'] = {
  no: 3, kok: 'Sobre las hemoglobinas anormales y las intoxicaciones:', kagit: 'Paper A · fisiología, Capítulo 8', kaynak: '[[K1 s. 34–36]]',
  onermeler: [
    { t: 'La enfermedad de células falciformes se hereda de forma autosómica recesiva.', d: true, n: 'Verdadero. La enfermedad sintomática aparece en los homocigotos (HbSS); los heterocigotos para HbS (HbAS) son portadores del rasgo falciforme y normalmente están asintomáticos. Los heterocigotos compuestos, como HbSC, también presentan enfermedad (Nota del Atlas). [[K1 s. 34]]' },
    { t: 'La presencia de metahemoglobina desplaza a la derecha la curva de disociación de la hemoglobina normal restante.', d: false, n: 'Falso. La curva se desplaza a la izquierda; se libera menos oxígeno a los tejidos y la hipoxia tisular se agrava. [[K1 s. 35]]' },
    { t: 'La afinidad del monóxido de carbono por la hemoglobina es aproximadamente 250 veces la del oxígeno.', d: true, n: 'Verdadero. Por ello la Hb forma preferentemente COHb en lugar de oxihemoglobina y la capacidad de transporte disminuye. [[K1 s. 35]]' },
    { t: 'En la intoxicación por cianuro la saturación de la hemoglobina en la sangre venosa mixta disminuye.', d: false, n: 'Falso. La saturación aumenta: como la citocromo c oxidasa mitocondrial está inhibida, la sangre atraviesa la red capilar tisular sin liberar oxígeno; la sangre venosa es de color rojo brillante y se desarrolla acidosis láctica por el metabolismo anaerobio. [[K1 s. 36]]' },
    { t: 'En la metahemoglobinemia grave el pulsioxímetro marca aproximadamente 85%.', d: true, n: 'Verdadero. El pulsioxímetro interpreta mal la MetHb y la lectura se queda en torno al 85%; la medición correcta se hace con CO-oxímetro. [[K1 s. 35]] (Nota del Atlas: con niveles bajos de MetHb, la lectura desciende hacia el 85% a medida que aumenta la MetHb.)' },
  ],
};

const D8_NAV = [
  ['d08-tasima', 'Transporte y contenido'], ['d08-depo', 'Reservas y apnea'], ['d08-hb', 'Hematíe y Hb'],
  ['d08-koop', 'Unión cooperativa'], ['d08-egri', 'Curva y mioglobina'], ['d08-kayma', 'Desplazamientos y Bohr'],
  ['d08-formlar', 'Formas de Hb'], ['d08-orak', 'Células falciformes'], ['d08-zehir', 'MetHb, CO, cianuro'],
  ['d08-p1', 'Part I'], ['d08-p2', 'Part II'], ['d08-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/08'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 8', baslik: 'Transporte de oxígeno',
  lede: 'El oxígeno se transporta de los pulmones a los tejidos de dos formas: unido a la hemoglobina (98%) y disuelto en el plasma (2%). Este capítulo trata la ecuación del contenido, el pequeño tamaño de las reservas de oxígeno, la unión cooperativa, la curva de disociación y los factores que la desplazan, las hemoglobinas anormales y la mioglobina. [[K1 s. 30–36]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D8_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d08-tasima">
  <h2>Dos vías de transporte y la ecuación del contenido de oxígeno</h2>
  <p class="intro">El 98% del oxígeno de la sangre se transporta unido a la hemoglobina y el 2% disuelto en el plasma; la ecuación del contenido suma ambas fracciones. [[K1 s. 30]]</p>
  <div class="viz"><div data-viz="f08_icerik"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>El oxígeno circula de los pulmones a los tejidos de dos formas. El oxígeno <b>unido a la hemoglobina</b> representa el 98% del que transporta la sangre: cada gramo de hemoglobina totalmente saturada une 1,34 mL de oxígeno; este valor se conoce como <b>constante de Hüfner</b>. El oxígeno <b>disuelto en el plasma</b> representa solo el 2%: según la ley de Henry, el volumen de oxígeno disuelto es directamente proporcional a su presión parcial. El volumen total de oxígeno de la sangre es la suma de ambos. [[K1 s. 30]]</p>
    <p>Que la fracción disuelta sea pequeña no la hace irrelevante. Lo que determina la presión parcial de oxígeno de la sangre es la cantidad de oxígeno disuelto en el plasma; el oxígeno unido a la hemoglobina no contribuye a la presión parcial. Según la ley de difusión de Fick, la difusión se produce a favor de un gradiente de presión; por ello el oxígeno que pasa a los tejidos difunde desde la fracción disuelta en el plasma y no desde la propia hemoglobina. A medida que baja la PO₂ plasmática, la hemoglobina libera oxígeno y repone la fracción disuelta. [[K1 s. 30]]</p>
    <p>El contenido de oxígeno de la sangre es la suma de ambas fracciones: <b>O₂ en 100 mL de sangre = (1,34 × [Hb] × SaO₂/100%) + 0,023 × PO₂</b>. Aquí 1,34 mL/g es la constante de Hüfner (37 °C, sangre típica de un adulto), [Hb] es la concentración de hemoglobina (g/dL), SaO₂ es la saturación en porcentaje, 0,023 es el coeficiente de solubilidad del oxígeno (mL O₂·dL⁻¹·kPa⁻¹) y PO₂ es la presión parcial de oxígeno de la sangre (kPa). [[K1 s. 30]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Sangre</th><th class="num">[Hb]</th><th class="num">SaO₂</th><th class="num">PO₂</th><th class="num">Unido a la Hb</th><th class="num">Disuelto</th><th class="num">Total</th></tr></thead>
      <tbody>
        <tr><th>Arterial (CaO₂)</th><td class="num">15 g/dL</td><td class="num">97%</td><td class="num">13,0 kPa</td><td class="num">19,50 mL</td><td class="num">0,30 mL</td><td class="num">19,8 mL</td></tr>
        <tr><th>Venosa (CvO₂)</th><td class="num">15 g/dL</td><td class="num">75%</td><td class="num">5,3 kPa</td><td class="num">15,08 mL</td><td class="num">0,12 mL</td><td class="num">15,2 mL</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-bottom:14px">Ejemplo resuelto del libro: cada 100 mL de sangre arterial transportan aproximadamente 20 mL de oxígeno y cada 100 mL de sangre venosa, 15 mL; la diferencia de ≈4,6 mL/100 mL es el oxígeno cedido a los tejidos. La hemoglobina es una vía de transporte mucho más eficiente que el oxígeno disuelto en el plasma; aun así, la fracción disuelta no es irrelevante. [[K1 s. 30]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro indica que la PO₂ dentro del hematíe es baja porque todo el oxígeno está unido a la hemoglobina; esto no es correcto. El oxígeno atraviesa libremente la membrana del hematíe. En equilibrio la PO₂ intraeritrocitaria es igual a la plasmática y es esa PO₂ la que determina la saturación de la hemoglobina.</div>
</section>

<section class="wrap blk ders-sec" id="d08-depo">
  <h2>¿Hasta qué punto son pequeñas las reservas de oxígeno frente al consumo?</h2>
  <p class="intro">La reserva de oxígeno del organismo alcanza solo para unos pocos minutos de consumo; por eso la apnea conduce rápidamente a hipoxia. [[K1 s. 30]]</p>
  <div class="viz"><div data-viz="f08_depo"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>El oxígeno se almacena en los pulmones (en la capacidad residual funcional), en la sangre (disuelto en el plasma y unido a la hemoglobina) y en el músculo (unido a la mioglobina). El consumo de oxígeno en reposo del adulto es de ≈250 mL/min: basta una apnea de pocos minutos para una hipoxia celular significativa. Cuando la capacidad de transporte disminuye (anemia, intoxicación por monóxido de carbono) o el consumo aumenta (p. ej., en niños), el daño hipóxico se desarrolla aún más rápido. [[K1 s. 30]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <h3 style="margin-top:8px">Anestesia con flujos mínimos</h3>
    <p>La anestesia con flujos bajos y la anestesia con flujos mínimos son técnicas de reinhalación que se utilizan para reducir el coste y el impacto ambiental de la anestesia general: el flujo de gas fresco se ajusta por debajo de la ventilación alveolar y los gases espirados se reutilizan tras eliminar el CO₂. Se considera bajo un flujo de &lt;1000 mL/min y mínimo uno de &lt;500 mL/min. La técnica requiere un circuito cerrado o semicerrado (generalmente un sistema circular), absorbente de CO₂, vaporizador fuera del circuito y analizador de gases. [[K1 s. 30–31]]</p>
    <p>Con flujos bajos, el anestesiólogo debe asegurarse de que se repongan los gases que absorbe el paciente (oxígeno y agente volátil). Como el consumo de oxígeno en reposo es de 250 mL/min, el aporte mínimo de oxígeno necesario es de 250 mL/min; la mayoría de los anestesiólogos administra algo más, 300–500 mL/min, para evitar por completo la hipoxemia. [[K1 s. 31]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-hb">
  <h2>El hematíe y la hemoglobina</h2>
  <p class="intro">El hematíe es una «bolsa de hemoglobina» sin núcleo ni mitocondrias; la hemoglobina que contiene consta de cuatro subunidades, cada una de las cuales se une a una molécula de oxígeno. [[K1 s. 31]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Del hematíe al grupo hemo</h3></div>
    <div data-viz="f08_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Tres escalas.</b> El hematíe, la molécula de HbA que contiene y un único grupo hemo; toque una parte. [[K1 s. 31]]</p>
    <p class="viz-foot">Dibujo esquemático, las escalas no son proporcionales; las medidas, la composición de las cadenas y el tipo de enlace proceden del libro [[K1 s. 31]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los hematíes son discos bicóncavos pequeños y flexibles (diámetro de 6–8 µm) que pueden deformarse para atravesar a presión los capilares más pequeños (de unos 3 µm). En la superficie externa de la membrana celular hay antígenos importantes para la medicina transfusional: el sistema ABO está formado por antígenos de naturaleza glucídica de la superficie celular y el sistema Rh, por proteínas transmembrana. [[K1 s. 31]]</p>
    <p>Los hematíes son únicos por carecer de núcleo y de mitocondrias; funcionalmente pueden considerarse bolsas de hemoglobina. Cuando los blastos se transforman en reticulocitos, la última fase de la eritropoyesis, ya se ha perdido el ADN nuclear; en los reticulocitos hay en su lugar una red de ARN ribosómico en forma de malla (de ahí el nombre). Los reticulocitos constituyen normalmente el 1% de los hematíes circulantes; esta proporción aumenta cuando la eritropoyesis de la médula ósea es muy activa (anemia hemolítica, tras una hemorragia). [[K1 s. 31]]</p>
    <p>Al no haber mitocondrias, el metabolismo aerobio es imposible: los hematíes son el único tipo celular que depende por completo de la glucosa y de la vía glucolítica para obtener energía. Incluso el cerebro puede adaptarse a usar cuerpos cetónicos en el ayuno, mientras que el hematíe no tiene esa opción. [[K1 s. 31]]</p>
    <p>La hemoglobina es una proteína grande que contiene hierro y se encuentra dentro de los hematíes. En el adulto la forma más frecuente es la HbA, que constituye más del 95% de la hemoglobina circulante. Su estructura cuaternaria consta de cuatro subunidades polipeptídicas de globina (dos cadenas α y dos β) dispuestas de forma aproximadamente tetraédrica; las cadenas se mantienen unidas por fuerzas electrostáticas débiles. Cada cadena de globina tiene su propio grupo hemo, un anillo de porfirina que contiene hierro en estado ferroso (Fe²⁺). Las moléculas de oxígeno se unen de forma reversible a cada grupo hemo mediante un enlace de coordinación débil con el ion Fe²⁺: a cada molécula de hemoglobina pueden unirse cuatro moléculas de oxígeno en total, una por cada grupo hemo. [[K1 s. 31]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-koop">
  <h2>Unión cooperativa</h2>
  <p class="intro">Cada molécula de oxígeno que se une aumenta la afinidad por el siguiente; por eso, en la práctica, la hemoglobina está totalmente saturada (oxihemoglobina) o totalmente desaturada (desoxihemoglobina). [[K1 s. 32]]</p>
  <div class="viz"><div data-viz="f08_koop"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>La primera molécula se une con relativa dificultad: para el cambio de conformación necesario hay que vencer fuertes cargas electrostáticas. Esta estructura, en la que las cadenas β están alejadas entre sí, es la conformación <b>tensa</b>. Tras unirse la primera molécula, la conformación cambia, las cadenas β se acercan y aumenta la afinidad por la segunda molécula; así continúa y la cuarta molécula se une aproximadamente 300 veces más fácilmente que la primera. Tras la cuarta, la hemoglobina está en conformación <b>relajada</b>. [[K1 s. 32]]</p>
  </div>
  <p class="small muted" style="margin-top:10px">El libro también presenta como discutido el mecanismo molecular real de la unión cooperativa: se ha propuesto que la unión del oxígeno al Fe²⁺ desplaza simultáneamente un residuo de histidina y que esto desencadena el cambio de conformación. [[K1 s. 32]]</p>
</section>

<section class="wrap blk ders-sec" id="d08-egri">
  <h2>Curva de disociación y mioglobina</h2>
  <p class="intro">La curva de disociación de la oxihemoglobina describe la relación entre la saturación y la presión parcial de oxígeno de la sangre; su forma sigmoidea se debe a la unión cooperativa. [[K1 s. 32]]</p>
  <div class="viz"><div data-viz="f08_egri"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>La posición de la curva la da la <b>P50</b>: la PO₂ a la que el 50% de la hemoglobina está unida al oxígeno. Los puntos principales de la figura del libro son una P50 ≈ 3,5 kPa, una saturación de la sangre venosa del 75% a 5,3 kPa y de la sangre arterial de aproximadamente el 97% a 13,3 kPa (esta saturación procede del ejemplo resuelto del libro). [[K1 s. 30, 32]]</p>
    <p>La forma sigmoidea tiene consecuencias clínicas importantes. En la <b>parte superior plana</b> la saturación casi no cambia aunque la PaO₂ baje algo; en cambio, un paciente con una PaO₂ patológicamente baja (p. ej., con enfermedad respiratoria) se encuentra en un tramo de pendiente mucho mayor de la curva y allí un pequeño descenso de la PaO₂ supone una gran desaturación. El <b>tramo central de gran pendiente</b> es importante en los tejidos periféricos, donde la PO₂ es baja: a cambio de un pequeño descenso de la PO₂ se libera una gran cantidad de oxígeno. [[K1 s. 32]]</p>
    <p>La <b>mioglobina</b>, como la hemoglobina, es una proteína grande que contiene hierro y une oxígeno, pero solo tiene una cadena de globina y un grupo hemo. Su función es almacenar oxígeno; por eso se encuentra en el músculo esquelético, donde la demanda de oxígeno es alta, y los pigmentos de Fe²⁺ de la mioglobina dan su color a la carne roja. Una sola cadena no permite la unión cooperativa: la curva de la oximioglobina es hiperbólica y está claramente a la izquierda de la curva de la oxihemoglobina. Su P50 es mucho menor que la de la hemoglobina; esto es necesario para que el oxígeno pueda transferirse de la oxihemoglobina a la mioglobina (botón «Curva de mioglobina» en la figura). [[K1 s. 36]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-kayma">
  <h2>Desplazamientos, efecto Bohr y 2,3-DPG</h2>
  <p class="intro">Cuando la curva se desplaza a la derecha, la afinidad de la hemoglobina por el oxígeno disminuye: el oxígeno se libera con más facilidad, es decir, para una PO₂ dada la saturación es menor. El desplazamiento a la izquierda, en cambio, aumenta la afinidad. [[K1 s. 32–33]]</p>
  <div class="cols" style="margin-bottom:14px">
    <div class="card"><span class="tag crit">A la derecha · CADETS</span><h3 style="margin-top:8px">La afinidad disminuye, la P50 aumenta</h3><p>Aumento de la PCO₂, acidosis, aumento del 2,3-difosfoglicerato (DPG), ejercicio, aumento de la temperatura y presencia de HbS en la enfermedad de células falciformes. La regla mnemotécnica CADETS procede de las iniciales en inglés: CO₂, acidosis, DPG, exercise, temperature, sickle cell disease. [[K1 s. 32]]</p></div>
    <div class="card"><span class="tag basic">A la izquierda</span><h3 style="margin-top:8px">La afinidad aumenta, la P50 baja</h3><p>Lo contrario de lo anterior (PCO₂ baja, alcalosis, 2,3-DPG disminuido, hipotermia), además de la carboxihemoglobina (COHb), la metahemoglobina (MetHb) y la hemoglobina fetal (HbF). [[K1 s. 33]]</p></div>
  </div>
  <div class="viz"><div data-viz="f08_bohr"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>El desplazamiento a la derecha es un mecanismo fisiológico importante. <b>Efecto Bohr:</b> los tejidos metabólicamente activos producen CO₂, calor y H⁺; cuando la sangre llega a esos capilares, la curva se desplaza a la derecha y el oxígeno se libera donde más se necesita. <b>Metabolismo anaerobio:</b> cuando la PO₂ celular desciende por debajo de un valor umbral, predomina el metabolismo anaerobio; se produce energía por la degradación de la glucosa a piruvato (glucólisis), el piruvato se convierte en lactato y uno de los intermediarios de la vía glucolítica se transforma en 2,3-DPG por una vía lateral; probablemente la controla una enzima de la glucólisis sensible al oxígeno, la fosfofructocinasa. A medida que aumenta el metabolismo anaerobio, también aumenta la concentración de 2,3-DPG. El 2,3-DPG se une específicamente a las cadenas β de la desoxihemoglobina, estabiliza esta estructura y reduce la afinidad de la hemoglobina por el oxígeno; así se libera oxígeno adicional a las células que realizan metabolismo anaerobio. [[K1 s. 32–33]]</p>
    <p><b>Carga en el pulmón:</b> cuando la sangre llega a los pulmones, se elimina el CO₂ y el pH vuelve a la normalidad; la P50 regresa a su posición central, es decir, la afinidad aumenta. El oxígeno disuelto se une a la hemoglobina, lo que reduce la presión parcial de oxígeno de la sangre y facilita la difusión a través de la barrera alveolocapilar. [[K1 s. 33]]</p>
    <p><b>Vida fetal:</b> para que la HbF pueda captar oxígeno de la oxihemoglobina materna, su afinidad debe ser mayor que la de la hemoglobina materna. Esto se consigue con dos mecanismos: la HbF desplaza la curva a la izquierda y, aunque en los hematíes fetales hay 2,3-DPG, no puede unirse a la HbF porque el 2,3-DPG solo se une a las cadenas de β-globina y no a la cadena γ fetal. [[K1 s. 33]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El 2,3-DPG no se produce en el tejido sino en la propia glucólisis del hematíe (derivación de Rapoport–Luebering) y su nivel cambia en horas, no en segundos. Por eso el rápido desplazamiento a la derecha durante el paso por el capilar lo producen el CO₂ y el H⁺ (efecto Bohr) y el calor; el 2,3-DPG es una adaptación a la hipoxia crónica (anemia, gran altitud).</div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <h3 style="margin-top:8px">Transfusión de sangre</h3>
    <p>En la sangre almacenada la concentración de 2,3-DPG de los hematíes disminuye rápidamente y es casi nula tras 1–2 semanas de almacenamiento. El 2,3-DPG bajo desplaza la curva a la izquierda y aumenta la unión de oxígeno; tras la transfusión, el 2,3-DPG eritrocitario tarda hasta 24 h en normalizarse. Por ello la sangre transfundida no es tan eficaz como la propia sangre del paciente para liberar oxígeno. La sangre obtenida con un recuperador celular, en cambio, conserva casi todo su 2,3-DPG; la afinidad y la liberación de oxígeno no se ven afectadas. [[K1 s. 33]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-formlar">
  <h2>¿Qué otras formas de hemoglobina existen?</h2>
  <p class="intro">Las formas de hemoglobina se clasifican en fisiológicas (HbA, HbA₂, HbF) y patológicas (HbS, MetHb, COHb, cianohemoglobina). [[K1 s. 34]]</p>
  <div class="viz"><div data-viz="f08_dishb"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las formas fisiológicas se distinguen por sus cadenas de globina: HbA α₂β₂, la otra variante normal del adulto HbA₂ α₂δ₂ (2–3% de la Hb total) y la variante de la vida fetal HbF α₂γ₂. La afinidad de la HbF por el oxígeno es mayor que la de la HbA; por eso puede captar oxígeno de la sangre materna en la placenta. Según el libro, la HbF se produce hasta los 3 meses de edad, después se pasa de sintetizar γ-globina a sintetizar β-globina adulta y a los 6 meses de edad las variantes del adulto deben haber sustituido a la HbF; si la síntesis de β-globina está alterada (p. ej., β-talasemia), la HbF puede persistir. [[K1 s. 34]]</p>
    <p>En las formas patológicas cambia la cadena de globina o el grupo hemo. En la HbS, el glutamato de la sexta posición de la β-globina está sustituido por valina. En la MetHb, el hierro del hemo está oxidado a estado férrico (Fe³⁺) y el Fe³⁺ no puede unir oxígeno, es decir, la MetHb no participa en el transporte. La COHb se forma por el monóxido de carbono inhalado y la cianohemoglobina por la unión de iones cianuro. [[K1 s. 34]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-orak">
  <h2>Enfermedad de células falciformes: ¿cómo causa enfermedad una mutación puntual?</h2>
  <p class="intro">Un único cambio de aminoácido en la β-globina hace que, en condiciones hipóxicas, la hemoglobina se agregue y el hematíe adopte forma de hoz; la enfermedad se manifiesta por dos vías. [[K1 s. 34]]</p>
  <div class="viz">
    <div class="viz-head"><h3>De la mutación al cuadro clínico</h3></div>
    <div data-viz="f08_orak"></div>
    <p class="viz-cap" aria-live="polite"><b>β6 glutamato → valina.</b> Toque uno de los pasos de la cadena: se muestra qué ocurre en ese paso y a qué conduce. [[K1 s. 34]]</p>
    <p class="viz-foot">Diagrama de flujo esquemático; todas las cifras proceden del libro [[K1 s. 34]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La enfermedad de células falciformes se hereda de forma autosómica recesiva. Según el libro, la enfermedad sintomática solo aparece en las personas homocigotas, es decir, cuando hay una mutación puntual de aminoácido en las dos cadenas de β-globina. Los heterocigotos son portadores del rasgo falciforme, normalmente están asintomáticos y el estado de portador confiere resistencia al paludismo. En la HbS, el glutamato de la sexta posición de la cadena de β-globina está sustituido por valina. [[K1 s. 34]]</p>
    <p>El cambio de un solo aminoácido afecta de forma notable al comportamiento de la molécula: en condiciones hipóxicas las moléculas de hemoglobina se agregan y dan al hematíe forma de hoz. La presión parcial de oxígeno de la sangre venosa normal puede ser lo bastante baja como para provocar la falciformación, sobre todo en el flujo lento del bazo. La agregación y dispersión repetidas cuando los hematíes pasan de presiones arteriales de oxígeno a niveles venosos y de nuevo a niveles arteriales reducen la flexibilidad de la membrana. [[K1 s. 34]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Mecanismo 1</span><h3 style="margin-top:8px">Oclusión vascular</h3><p>Los hematíes falciformes con flexibilidad reducida se deforman menos al atravesar capilares estrechos; aumenta la viscosidad y se desarrollan trombosis venosa e isquemia. Las oclusiones capilares y venosas conllevan riesgo de infarto de órganos completos: dolor isquémico y disfunción orgánica. El infarto esplénico, frecuente en la infancia, deja predisposición a infecciones por bacterias encapsuladas, como la septicemia meningocócica y la osteomielitis por Salmonella. Las crisis vasooclusivas se tratan con hidratación, analgesia y transfusión de recambio. [[K1 s. 34]]</p></div>
    <div class="card"><span class="tag crit">Mecanismo 2</span><h3 style="margin-top:8px">Acortamiento de la vida del hematíe</h3><p>Los hematíes normalmente viven 100–120 días en la circulación, mientras que en la enfermedad de células falciformes viven solo 10–20 días por la hemólisis crónica; el resultado es una hemoglobina de 7–11 g/dL con reticulocitosis. Hay predisposición a crisis aplásicas: la infección por parvovirus B19 destruye los precursores eritrocitarios y detiene la eritropoyesis durante un breve periodo (según el libro, 2–3 días). Esta breve pausa, que normalmente no tiene importancia clínica, puede causar una anemia profunda en estos pacientes, cuya vida eritrocitaria es corta. [[K1 s. 34]]</p></div>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <h3 style="margin-top:8px">Anestesia en la enfermedad de células falciformes</h3>
    <ul style="margin-top:8px">
      <li><b>Detección de la enfermedad no diagnosticada.</b> El paciente puede desconocer su situación; deben estudiarse los pacientes de orígenes étnicos de riesgo. El cribado estándar es la electroforesis de hemoglobina; en urgencias puede usarse la prueba rápida «sickledex», pero esta no permite distinguir entre los portadores y los enfermos. [[K1 s. 34–35]]</li>
      <li><b>Optimización preoperatoria.</b> Se identifica y corrige la disfunción de órganos diana; se abordan las alteraciones fisiológicas como hipoxia, acidosis, hipotermia e hipotensión. Antes de una cirugía electiva mayor a veces se realiza una transfusión de recambio; en la cirugía urgente rara vez hay tiempo para ello. [[K1 s. 35]]</li>
      <li><b>Manejo intraoperatorio.</b> Se evitan los desencadenantes conocidos de la falciformación (hipoxia, acidosis, hipotermia, hipotensión). Tradicionalmente se evitan los torniquetes, y se usan de forma ocasional cuando el beneficio supera el riesgo. La anestesia regional tiene varias ventajas sobre la general, pero el bloqueo neuroaxial conlleva riesgo de hipotensión. [[K1 s. 35]]</li>
      <li><b>Manejo postoperatorio.</b> El paciente se vigila en una unidad de cuidados intermedios, recibe oxígeno suplementario y se mantiene caliente y bien hidratado. Como son pocos los pacientes sin exposición previa a opiáceos, la analgesia puede ser difícil. [[K1 s. 35]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-zehir">
  <h2>Tóxicos que se unen a la hemoglobina y a la mitocondria: MetHb, CO y cianuro</h2>
  <p class="intro">La metahemoglobina, el monóxido de carbono y el cianuro alteran el transporte de oxígeno en puntos distintos; en los tres la curva se desplaza a la izquierda o el oxígeno no puede utilizarse en absoluto. [[K1 s. 35–36]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Tres tóxicos, tres puntos de bloqueo</h3></div>
    <div data-viz="f08_zehir"></div>
    <p class="viz-cap" aria-live="polite"><b>El camino del oxígeno.</b> Seleccione un tóxico: se muestra en qué paso del camino se detiene, qué marca el pulsioxímetro y cuál es su tratamiento. [[K1 s. 35–36]]</p>
    <p class="viz-foot">Dibujo esquemático; los mecanismos, los umbrales y los tratamientos proceden del libro [[K1 s. 35–36]].</p>
  </div>
  <h3 style="margin:18px 0 8px">Metahemoglobina</h3>
  <div class="blk-body">
    <p>La metahemoglobina normalmente constituye menos del 1% de la concentración total de hemoglobina. Este nivel bajo se mantiene mediante dos mecanismos: el <b>sistema glutatión/NADPH</b> reduce los agentes oxidantes dentro del hematíe antes de que oxiden el Fe²⁺ del grupo hemo a Fe³⁺; la vía de las pentosas fosfato es parte integrante de este proceso porque aporta el NADPH que devuelve el glutatión a su forma reducida. El <b>sistema MetHb reductasa/NADH</b>, por su parte, reduce de nuevo a Fe²⁺ el ion Fe³⁺ de la MetHb formada. [[K1 s. 35]]</p>
    <p>La metahemoglobinemia aparece cuando los agentes oxidantes superan la capacidad del sistema del glutatión (antibióticos del grupo de las sulfonamidas, óxido nítrico y el anestésico local de tipo amida prilocaína; la prilocaína se usa en el bloqueo de Bier y como componente de la crema tópica EMLA) o cuando el sistema reductor protector es insuficiente (p. ej., el déficit de G6PD, en el que un defecto genético de la vía de las pentosas fosfato provoca déficit de glutatión reducido). [[K1 s. 35]]</p>
    <p>El problema clínico es doble: la MetHb no puede unir oxígeno, de modo que el contenido total de oxígeno disminuye («anemia funcional»); además cambia la afinidad de la hemoglobina normal restante y la curva se desplaza a la izquierda, con lo que se libera menos oxígeno a los tejidos. Los pulsioxímetros interpretan mal la MetHb: según el libro, marcan aproximadamente 85% con independencia de la concentración. La medición correcta se hace con CO-oxímetro. El tratamiento es oxígeno suplementario en los casos leves y azul de metileno en los graves. [[K1 s. 35]]</p>
  </div>
  <h3 style="margin:18px 0 8px">Monóxido de carbono</h3>
  <div class="blk-body">
    <p>El monóxido de carbono es una molécula muy parecida al oxígeno y se une de forma reversible, de manera similar, al ion Fe²⁺ de la hemoglobina; sin embargo, su afinidad es 250 veces la del oxígeno. En presencia de monóxido de carbono, la hemoglobina forma preferentemente COHb y la capacidad de transporte disminuye. Como en la metahemoglobinemia, el desplazamiento de la curva a la izquierda reduce la liberación de oxígeno a los tejidos y agrava la hipoxia tisular. [[K1 s. 35]]</p>
    <p>Normalmente la proporción de COHb en la sangre es inferior al 2%. Debido a la gran afinidad, un paciente expuesto a niveles bajos puede tener una COHb significativa; en los grandes fumadores puede llegar al 9%. Los aparatos de gas defectuosos, los incendios domésticos y la inhalación de humo de escape de vehículos pueden provocar niveles más altos. Los síntomas se agravan con el nivel de COHb: con 15–20%, cefalea y confusión; con niveles más altos, debilidad, mareo, náuseas y vómitos; por encima del 60%, convulsiones, coma y muerte. [[K1 s. 35–36]]</p>
    <p>Aunque su capacidad de transporte está reducida, estos pacientes no parecen cianóticos: la cianosis solo se hace clínicamente evidente con al menos 5 g/dL de desoxihemoglobina, y la hemoglobina que no ha unido monóxido de carbono suele estar totalmente saturada de oxígeno. Raramente aparece una coloración rojo cereza en la piel y las mucosas. El tratamiento consiste en conseguir una PaO₂ alta (FiO₂ alta o cámara hiperbárica) para desplazar de forma competitiva de la hemoglobina el monóxido de carbono unido de forma reversible. [[K1 s. 36]]</p>
  </div>
  <h3 style="margin:18px 0 8px">Cianuro</h3>
  <div class="blk-body">
    <p>La toxicidad del cianuro es resultado de dos mecanismos. El primero es la disminución de la capacidad de transporte de oxígeno: según el libro, a diferencia del monóxido de carbono, el cianuro se une de forma irreversible a la hemoglobina y produce una anemia funcional que no se corrige con oxígeno. El segundo y principal efecto tóxico es la inhibición de la citocromo c oxidasa (complejo IV) de la cadena de transporte de electrones mitocondrial. Así, no solo disminuye la capacidad de transporte, sino que las mitocondrias tampoco pueden utilizar el oxígeno que les llega. Uno de los signos clínicos es que la sangre venosa es de color rojo brillante: la sangre ha atravesado la red capilar tisular sin ceder oxígeno, es decir, la saturación venosa mixta está elevada; hay acidosis láctica por el metabolismo anaerobio. [[K1 s. 36]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro indica que el cianuro se une al sitio de unión del oxígeno en el Fe²⁺ de la hemoglobina. En realidad, la alta afinidad del cianuro es por el hierro férrico (Fe³⁺): forma cianometahemoglobina con la metahemoglobina, y el uso del nitrito de sodio en la intoxicación por cianuro (generar metahemoglobinemia de forma intencionada para retirar el cianuro de la mitocondria) se basa exactamente en ello. Lo que hace letal la intoxicación no es la disminución de la capacidad de transporte, sino la inhibición de la citocromo c oxidasa.</div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <h3 style="margin-top:8px">Intoxicación por cianuro</h3>
    <p>La intoxicación por cianuro es una causa de muerte frecuente en la ficción, en parte porque la dosis letal es de solo 1 mg/kg, aunque en la vida real es relativamente rara. Puede verse en el medio industrial y tras la administración de nitroprusiato de sodio; con mayor frecuencia aparece por inhalación del humo de materiales de nailon que arden en incendios domésticos. [[K1 s. 36]]</p>
    <p>El manejo ha cambiado recientemente: además de las medidas de soporte habituales, se administra hidroxocobalamina (vitamina B₁₂a) a dosis altas. El catión cobalto de la hidroxocobalamina une los iones cianuro y forma cianocobalamina (vitamina B₁₂), no tóxica y de eliminación renal. Lo importante es que la hidroxocobalamina puede entrar en la mitocondria: allí une el cianuro de forma irreversible y restablece el metabolismo oxidativo. [[K1 s. 36]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en las cifras y el sentido de los cambios: la constante de Hüfner y la ecuación del contenido, la proporción y la función de la fracción disuelta, los volúmenes de las reservas y el consumo en reposo, la P50 y la dirección de los desplazamientos (CADETS), la cadena a la que se une el 2,3-DPG, los dos mecanismos de la HbF, la composición de las cadenas (α₂β₂, α₂δ₂, α₂γ₂), la localización de la mutación de la HbS, la afinidad 250 veces mayor del monóxido de carbono, los 5 g/dL de desoxihemoglobina necesarios para la cianosis y el valor que marca el oxímetro en la MetHb. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz08-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz08-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz08-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d08-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo se transporta el oxígeno en la sangre? Dibuje la curva de disociación de la oxihemoglobina; explique los factores que la desplazan y su importancia fisiológica.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura del SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Dos formas, con cifras.</b> Unido a la hemoglobina 98% (constante de Hüfner 1,34 mL/g) y disuelto en el plasma 2% (ley de Henry). Ecuación del contenido: (1,34 × [Hb] × SaO₂/100%) + 0,023 × PO₂. Arterial ≈19,8, venosa ≈15,2 mL/100 mL; diferencia ≈4,6 mL/100 mL. [[K1 s. 30]]</li>
    <li><b>¿Por qué es importante la fracción disuelta?</b> Es la que determina la PO₂ de la sangre; la difusión se produce a favor del gradiente de presión (Fick) desde la fracción disuelta y, a medida que baja la PO₂ plasmática, la hemoglobina libera oxígeno y repone la fracción disuelta. [[K1 s. 30]]</li>
    <li><b>Hemoglobina y cooperatividad.</b> α₂β₂, un grupo hemo con Fe²⁺ por cadena y cuatro moléculas de oxígeno por molécula de Hb. En la conformación tensa las cadenas β están alejadas; cada molécula que se une aumenta la afinidad, la cuarta se une ≈300 veces más fácilmente que la primera; conformación relajada. De ahí procede la forma sigmoidea. [[K1 s. 31–32]]</li>
    <li><b>Dibuje la curva.</b> Ejes (PO₂ kPa, SaO₂ %), curva sigmoidea, P50 ≈ 3,5 kPa; venosa 75% a 5,3 kPa, arterial ≈97% a 13,3 kPa. Indique las consecuencias clínicas de la parte superior plana y del tramo central de gran pendiente. [[K1 s. 30, 32]]</li>
    <li><b>Desplazamientos.</b> A la derecha: aumento de la PCO₂, acidosis, aumento del 2,3-DPG, ejercicio, aumento de la temperatura, HbS (CADETS). A la izquierda: lo contrario de lo anterior, además de COHb, MetHb, HbF. [[K1 s. 32–33]]</li>
    <li><b>Importancia fisiológica.</b> Efecto Bohr; unión del 2,3-DPG a las cadenas β de la desoxihemoglobina (se produce en la glucólisis del hematíe, es una adaptación a la hipoxia crónica; Nota del Atlas); retorno de la P50 al centro en el pulmón y facilitación de la difusión por la unión del oxígeno disuelto; los dos mecanismos de la HbF. [[K1 s. 32–33]]</li>
    <li><b>Termine con una conexión clínica.</b> En la sangre almacenada el 2,3-DPG cae a casi cero en 1–2 semanas, la curva se desplaza a la izquierda y la concentración de este compuesto tarda hasta 24 h en normalizarse tras la transfusión (la sangre obtenida con un recuperador celular lo conserva); la COHb y la MetHb reducen la capacidad y además desplazan la curva a la izquierda. [[K1 s. 33, 35]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es la curva de disociación: nombre los ejes, trace la sigmoide, marque la P50 y los puntos venoso y arterial, añada después las flechas de desplazamiento a la derecha y a la izquierda y escriba los factores junto a ellas. Si se pide, añada también la curva hiperbólica de la mioglobina en los mismos ejes.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué ocurre con el contenido en un paciente anémico y por qué la saturación parece normal? ¿Dónde se une exactamente el 2,3-DPG y por qué no puede unirse a la hemoglobina fetal? ¿Por qué el paciente no está cianótico en la intoxicación por monóxido de carbono? ¿Por qué la sangre venosa es de color rojo brillante en la intoxicación por cianuro? ¿Por qué la hipoxia se desarrolla tan rápido durante la apnea? Todas las respuestas están en los apartados anteriores. [[K1 s. 30–36]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El oxígeno se transporta unido a la hemoglobina (98%; constante de Hüfner 1,34 mL/g) y disuelto en el plasma (2%; ley de Henry); contenido = (1,34 × [Hb] × SaO₂/100%) + 0,023 × PO₂. [[K1 s. 30]]</li>
    <li>La sangre arterial transporta ≈19,8 y la venosa ≈15,2 mL de O₂/100 mL; lo que determina la PO₂ de la sangre y la difusión es la fracción disuelta, que es pequeña. [[K1 s. 30]]</li>
    <li>La reserva total es ≈1550 mL (sangre 850, mioglobina 250, pulmón 450 respirando aire) y el consumo en reposo es de 250 mL/min: la apnea produce hipoxia celular en pocos minutos; en la anestesia con flujos mínimos deben aportarse al menos 250 mL/min de oxígeno (en la práctica 300–500). [[K1 s. 30–31]]</li>
    <li>HbA α₂β₂, un grupo hemo con Fe²⁺ por cadena y cuatro moléculas de oxígeno por molécula de Hb; la unión cooperativa aumenta la afinidad con el paso de la conformación tensa a la relajada (la cuarta molécula se une ≈300 veces más fácilmente) y hace sigmoidea la curva. [[K1 s. 31–32]]</li>
    <li>La P50 (≈3,5 kPa) da la posición de la curva; el desplazamiento a la derecha se produce con CADETS y facilita la liberación de oxígeno, el desplazamiento a la izquierda aumenta la afinidad (COHb, MetHb, HbF, hipotermia, alcalosis, 2,3-DPG bajo). [[K1 s. 32–33]]</li>
    <li>El efecto Bohr facilita la liberación de oxígeno en el tejido y el retorno de la P50 al centro en el pulmón facilita la carga; el 2,3-DPG se une solo a las cadenas β de la desoxihemoglobina; no puede unirse a la cadena γ fetal. [[K1 s. 32–33]]</li>
    <li>La enfermedad de células falciformes es autosómica recesiva (β6 glutamato→valina); se manifiesta por oclusión vascular y por el acortamiento de la vida del hematíe a 10–20 días; en anestesia se evitan la hipoxia, la acidosis, la hipotermia y la hipotensión. [[K1 s. 34–35]]</li>
    <li>La MetHb (Fe³⁺) y la COHb (afinidad 250 veces la del O₂) reducen la capacidad de transporte y desplazan la curva a la izquierda; el oxímetro marca ≈85% en la metahemoglobinemia grave, en la intoxicación por CO el paciente no parece cianótico (la cianosis requiere 5 g/dL de desoxihemoglobina). El efecto principal del cianuro es la inhibición de la citocromo c oxidasa. La mioglobina tiene una sola cadena: curva hiperbólica, P50 muy baja. [[K1 s. 35–36]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="8"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/07">← Capítulo 7 · Vías aéreas inferiores</a>
    <a href="#/dersler/fizyoloji/09">Siguiente: Capítulo 9 · Transporte de dióxido de carbono →</a>
  </nav>
</section>`,
};
