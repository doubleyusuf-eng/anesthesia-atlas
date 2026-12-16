VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02c-1'] = {
  no: 1, kagit: 'Paper B · Cuidados intensivos', kok: 'Evalúe las siguientes afirmaciones sobre los efectos de la alcalemia y la alcalosis respiratoria.', kaynak: '[[K7 s. 2233–2235]]',
  onermeler: [
    { t: 'La alcalosis facilita la cesión de oxígeno de la hemoglobina a los tejidos.', d: false, n: 'La afinidad por el oxígeno aumenta y la curva de disociación se desplaza a la izquierda. [[K7 s. 2233]]' },
    { t: 'En la alcalosis, más calcio puede unirse a las proteínas plasmáticas.', d: true, n: 'Al aumentar los sitios de unión aniónicos, el calcio iónico puede disminuir. [[K7 s. 2233]]' },
    { t: 'En la alcalosis respiratoria aumenta la resistencia vascular pulmonar.', d: false, n: 'El tono del músculo liso bronquial aumenta, mientras que la resistencia vascular pulmonar disminuye. [[K7 s. 2233]]' },
    { t: 'Los salicilatos pueden estimular la respiración por vía central.', d: true, n: 'Los salicilatos figuran entre los fármacos que pueden causar alcalosis respiratoria por estimulación central. [[K7 s. 2234]]' },
    { t: 'El cambio primario de la alcalosis respiratoria es el aumento del bicarbonato plasmático.', d: false, n: 'El cambio primario es el descenso de la presión arterial de dióxido de carbono. [[K7 s. 2233]]' },
  ],
};
VERI.sorular['yb02c-2'] = {
  no: 2, kagit: 'Paper B · Cuidados intensivos', kok: 'Evalúe las causas y el tratamiento de la alcalosis metabólica.', kaynak: '[[K7 s. 2235–2238]]',
  onermeler: [
    { t: 'La hipopotasemia puede aumentar la secreción renal de iones hidrógeno.', d: true, n: 'El aumento de la secreción de H⁺ y de la reabsorción de bicarbonato mantiene la alcalosis. [[K7 s. 2236]]' },
    { t: 'En la alcalosis sensible al cloruro, la concentración urinaria de cloruro suele ser superior a 20 mEq/L.', d: false, n: 'En el tipo sensible, el valor esperado es inferior a 10 mEq/L. [[K7 s. 2236]]' },
    { t: 'La aspiración nasogástrica continua puede producir una alcalosis marcada con hipopotasemia asociada.', d: true, n: 'La pérdida de jugo gástrico también puede reducir el volumen extracelular. [[K7 s. 2237]]' },
    { t: 'La alcalosis por exceso primario de mineralocorticoides responde a la espironolactona.', d: true, n: 'La espironolactona antagoniza la acción de la aldosterona. [[K7 s. 2238]]' },
    { t: 'El citrato administrado en una transfusión masiva puede convertirse en bicarbonato en el hígado.', d: true, n: 'Esta conversión de los aniones orgánicos aportados con los hemoderivados puede contribuir a la alcalosis. [[K7 s. 2237]]' },
  ],
};
VERI.sorular['yb02c-3'] = {
  no: 3, kagit: 'Paper B · Cuidados intensivos', kok: 'Interprete la muestra y la compensación en la gasometría.', kaynak: '[[K7 s. 2239–2241]]',
  onermeler: [
    { t: 'En la gasometría de rutina, el bicarbonato se mide directamente.', d: false, n: 'El bicarbonato se calcula con la ecuación de Henderson–Hasselbalch a partir del pH y de la PaCO₂. [[K7 s. 2240]]' },
    { t: 'La presión venosa de oxígeno indica la función de oxigenación del pulmón.', d: false, n: 'La presión venosa de oxígeno refleja la extracción de oxígeno por los tejidos. [[K7 s. 2240]]' },
    { t: 'Que la PaCO₂ y el bicarbonato cambien en sentidos opuestos sugiere un trastorno mixto.', d: true, n: 'En la compensación de un trastorno simple, ambos valores cambian en el mismo sentido. [[K7 s. 2239]]' },
    { t: 'El exceso de heparina que diluye la muestra puede disminuir la PaCO₂.', d: true, n: 'El descenso de la PaCO₂ es proporcional al porcentaje de dilución. [[K7 s. 2241]]' },
    { t: 'En el método alfa-stat se usa la medición a 37 °C, con independencia de la temperatura del paciente.', d: true, n: 'En el método alfa-stat, los valores medidos no se recalculan según la temperatura del paciente. [[K7 s. 2241]]' },
  ],
};

(function () {
  const nav = [
    ['etki','Alcalosis respiratoria'], ['klorur','Alcalosis metabólica'], ['tani','Interpretación de la gasometría'],
    ['ornek','Medición y muestra'], ['olgu','Trastorno mixto'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
  ];
  const sekil = (ad, baslik, cap) => `<div class="viz"><div class="viz-head"><b>${baslik}</b></div><div data-viz="yb02c_${ad}"></div><p class="viz-cap">${cap}</p></div>`;
  SAYFALAR['dersler/yogun/02c'] = {
    grup: 'dersler', eyebrow: 'Cuidados intensivos · Capítulo 2 · Lección 02c',
    baslik: 'Alcalosis, diagnóstico de los trastornos ácido-base y medición de gases en sangre',
    lede: '¿Cómo se reconoce una acidosis láctica grave con el pH arterial elevado? Evalúe conjuntamente el bicarbonato esperado, el hiato aniónico y la perfusión en las gasometrías sucesivas de un lactante con coartación. [[K7 s. 2241–2244]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad]) => `<button type="button" data-scroll="yb02c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb02c-etki"><h2>¿Qué cambia en la alcalosis respiratoria?</h2>
<p class="intro">El punto de partida de la alcalosis respiratoria es el descenso de la PaCO₂. [[K7 s. 2233]] En muchos casos, la ventilación alveolar es excesiva con respecto a la producción de CO₂ del organismo. [[K7 s. 2233]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Diana de la alcalemia</th><th>Cambio</th></tr></thead><tbody>
<tr><th>Hemoglobina</th><td>La afinidad por el O₂ aumenta y la curva de disociación se desplaza a la izquierda. [[K7 s. 2233]]</td></tr>
<tr><th>Proteínas plasmáticas</th><td>La unión del Ca²⁺ aumenta y el calcio iónico puede disminuir. [[K7 s. 2233]]</td></tr>
<tr><th>Circulación cerebral</th><td>En la alcalosis respiratoria, el flujo sanguíneo disminuye. [[K7 s. 2238]]</td></tr>
</tbody></table></div>
${sekil('etki','¿En qué sentido atraviesan H⁺ y K⁺ la membrana celular en la alcalosis?','En la alcalosis, el H⁺ sale de la célula mientras el K⁺ extracelular entra en ella. [[K7 s. 2233]]')}
<p>Compare el desplazamiento a la izquierda de la curva de disociación del oxígeno con la curva de la lección <a href="#/dersler/fizyoloji/08">Transporte de oxígeno</a>. [[K7 s. 2233]]</p>
<ul><li><b>Potasio.</b> Mientras el H⁺ sale de la célula, el K⁺ extracelular entra en ella y puede aparecer hipopotasemia. [[K7 s. 2233]]</li>
<li><b>Calcio.</b> Aumenta el número de sitios con carga negativa de las proteínas plasmáticas capaces de unir Ca²⁺. [[K7 s. 2233]] La disminución del calcio iónico puede deprimir la circulación y aumentar la excitabilidad neuromuscular. [[K7 s. 2233]]</li>
<li><b>Cerebro y pulmón.</b> La alcalosis respiratoria reduce el flujo sanguíneo cerebral. [[K7 s. 2233]] El tono del músculo liso bronquial aumenta y provoca broncoconstricción, mientras que la resistencia vascular pulmonar desciende. [[K7 s. 2233]]</li></ul>
<h3>¿De dónde procede el impulso respiratorio?</h3>
<div class="cols"><div class="card"><h4>Estímulo central</h4><p>El dolor, la ansiedad, la isquemia, el ictus, los tumores, las infecciones y la fiebre son causas centrales. [[K7 s. 2234]] Pregunte también por los salicilatos, la progesterona del embarazo y los analépticos como el doxapram. [[K7 s. 2234]]</p></div>
<div class="card"><h4>Estímulo periférico</h4><p>La hipoxemia, la altitud elevada y la anemia grave pertenecen a este grupo. [[K7 s. 2234]] Entre las causas pulmonares figuran la insuficiencia cardiaca congestiva, el edema pulmonar no cardiogénico, el asma y la embolia pulmonar. [[K7 s. 2234]]</p></div>
<div class="card"><h4>Otras causas</h4><p>El libro clasifica la sepsis y las encefalopatías metabólicas entre las causas de mecanismo desconocido. [[K7 s. 2234]] La hiperventilación por el ventilador es una causa iatrogénica. [[K7 s. 2234]]</p></div></div>
<p>En la alcalosis respiratoria, cuando la PaCO₂ es inferior a 40 mmHg, cada descenso de 10 mmHg suele acompañarse de una disminución de 2–5 mEq/L del HCO₃⁻ plasmático. [[K7 s. 2233]] Dada la variabilidad de la respuesta, no siempre se distingue entre alcalosis respiratoria aguda y crónica. [[K7 s. 2233]]</p>
<p><b>Durante la anestesia</b>, si además hay hipotensión, el descenso marcado del flujo sanguíneo cerebral puede producir isquemia. [[K7 s. 2238]] La alcalemia junto con la hipopotasemia puede desencadenar arritmias graves. [[K7 s. 2238]] Los informes sobre cómo se modifica el efecto de los bloqueantes neuromusculares son contradictorios. [[K7 s. 2238]]</p>
<p>Dirija el tratamiento al proceso que causa la alcalosis respiratoria. [[K7 s. 2235]] Según el libro, con un pH arterial &gt;7,60 pueden ser necesarios ácido clorhídrico, cloruro de arginina o cloruro de amonio por vía intravenosa. [[K7 s. 2235]]</p></section>
<section class="wrap blk ders-sec" id="yb02c-klorur"><h2>¿Qué indica el cloruro urinario en la alcalosis metabólica?</h2>
<p class="intro">El cambio primario es el aumento de la concentración plasmática de HCO₃⁻. [[K7 s. 2235]] En la mayoría de los casos hay pérdida de NaCl y de líquido extracelular, o bien una actividad mineralocorticoide aumentada. [[K7 s. 2235]]</p>
${sekil('klorur','Reabsorción y secreción en el túbulo','El cloruro urinario es típicamente inferior a 10 mEq/L en la pérdida de volumen y superior a 20 mEq/L en el exceso de mineralocorticoides. [[K7 s. 2236–2237]]')}
<h3>Alcalosis sensible al cloruro</h3>
<p>Cuando el volumen extracelular disminuye, los túbulos aumentan la reabsorción de Na⁺. [[K7 s. 2236]] Si el Cl⁻ que acompaña al sodio es insuficiente, para conservar el equilibrio eléctrico aumenta la secreción de H⁺ y se reabsorbe el bicarbonato que podría eliminarse por la orina. [[K7 s. 2236]] Así, el riñón conserva el volumen mientras la alcalosis persiste. [[K7 s. 2236]]</p>
<p>El equilibrio eléctrico también puede mantenerse mediante la secreción de K⁺. [[K7 s. 2236]] La hipopotasemia, que se desarrolla con la pérdida creciente de potasio, aumenta aún más la secreción de H⁺ y la reabsorción de HCO₃⁻. [[K7 s. 2236]] La hipopotasemia grave puede causar alcalosis por sí sola. [[K7 s. 2236]]</p>
<ul><li><b>Riñón.</b> La causa más frecuente es el uso de diuréticos. [[K7 s. 2236]] La furosemida, el ácido etacrínico y las tiazidas aumentan la eliminación de Na⁺, Cl⁻ y K⁺. [[K7 s. 2236]] El resultado es pérdida de NaCl, hipopotasemia y, por lo general, una alcalosis metabólica leve. [[K7 s. 2236]]</li>
<li><b>Tras una hipercapnia.</b> Si la PaCO₂ se normaliza con rapidez antes de que descienda el bicarbonato elevado de una acidosis respiratoria crónica, aparece una alcalosis metabólica. [[K7 s. 2237]]</li>
<li><b>Aporte de cloruro.</b> En el lactante alimentado con una fórmula sódica sin cloruro, la reabsorción de sodio se acompaña de secreción de H⁺ o K⁺, y la alcalosis se desarrolla con facilidad. [[K7 s. 2237]]</li>
<li><b>Aparato digestivo.</b> Los vómitos y la aspiración nasogástrica continua pueden producir una alcalosis metabólica marcada, pérdida de volumen e hipopotasemia. [[K7 s. 2236–2237]] El jugo gástrico contiene H⁺ 25–100, Na⁺ 40–160, K⁺ unos 15 y Cl⁻ unos 200 mEq/L. [[K7 s. 2237]] La diarrea con pérdida de cloruro y el adenoma velloso también son causas del tipo sensible. [[K7 s. 2235]]</li>
<li><b>Sudor.</b> En la fibrosis quística, la pérdida de cloruro por el sudor puede causar una alcalosis sensible al cloruro. [[K7 s. 2235]]</li></ul>
<h3>Alcalosis resistente al cloruro</h3>
<p>Cuando la actividad mineralocorticoide aumenta de forma inapropiada, se retiene sodio y se expande el volumen del líquido extracelular. [[K7 s. 2237]] La secreción de H⁺ y K⁺ que compensa el aumento de la reabsorción de sodio conduce a alcalosis e hipopotasemia. [[K7 s. 2237]] En este cuadro la alcalosis se desarrolla sin necesidad de déficit de volumen, y el cloruro urinario suele ser superior a 20 mEq/L. [[K7 s. 2237]]</p>
<p>Este grupo incluye el hiperaldosteronismo primario, el hiperaldosteronismo secundario de las enfermedades con edema, el síndrome de Cushing, el consumo de regaliz y el síndrome de Bartter. [[K7 s. 2235–2236]] La hipopotasemia grave también figura entre las causas de alcalosis resistente al cloruro. [[K7 s. 2236]]</p>
<h3>Otras causas metabólicas</h3>
<ul><li>Si el riñón puede eliminar bicarbonato, la alcalosis metabólica es infrecuente incluso con dosis altas de NaHCO₃. [[K7 s. 2237]] En la insuficiencia renal puede deberse al tratamiento alcalinizante o al uso de una resina de intercambio catiónico junto con un antiácido. [[K7 s. 2236]]</li>
<li>Cuando se administran grandes cantidades de hemoderivados o algunos coloides con proteínas plasmáticas, el citrato, el lactato y el acetato se convierten en bicarbonato en el hígado. [[K7 s. 2237]] Por ello, en la anamnesis se pregunta por transfusiones masivas y por la administración de coloides con acetato. [[K7 s. 2236–2237]]</li>
<li>Las penicilinas sódicas a dosis altas, en especial la carbenicilina, actúan como aniones no reabsorbibles en el túbulo. [[K7 s. 2237]] Mientras se reabsorbe el sodio, puede aumentar la secreción de H⁺ o K⁺. [[K7 s. 2237]]</li>
<li>Entre las causas de hipercalcemia no paratiroidea, el síndrome de leche y alcalinos y las metástasis óseas se asocian con frecuencia a alcalosis metabólica. [[K7 s. 2237]] La realimentación con glucosa tras el ayuno también forma parte del diagnóstico diferencial. [[K7 s. 2236]]</li></ul>
<h3>Vincule el tratamiento a la causa</h3>
<ul><li>Para una corrección duradera, trate el trastorno subyacente. [[K7 s. 2238]] En la ventilación controlada, si un componente respiratorio también contribuye a la alcalemia, normalice la PaCO₂ reduciendo la ventilación minuto. [[K7 s. 2238]]</li>
<li>En el tipo sensible al cloruro, se prefiere administrar NaCl y KCl por vía intravenosa. [[K7 s. 2238]] En la pérdida excesiva de jugo gástrico es útil un bloqueante de los receptores H₂. [[K7 s. 2238]] En el paciente con edema, la acetazolamida puede ser útil. [[K7 s. 2238]]</li>
<li>En el exceso primario de mineralocorticoides es eficaz la espironolactona, antagonista de la aldosterona. [[K7 s. 2238]]</li>
<li>Con un pH arterial &gt;7,60, el libro recomienda valorar ácido clorhídrico intravenoso (0,1 mol/L), cloruro de amonio (0,1 mol/L), clorhidrato de arginina o hemodiálisis. [[K7 s. 2238]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb02c-tani"><h2>¿Cómo se busca un segundo trastorno en la gasometría?</h2>
<p class="intro">Tras establecer el diagnóstico preliminar con el pH, compare el sentido y la magnitud de los cambios de la PaCO₂ y del HCO₃⁻. [[K7 s. 2238–2239]]</p>
${sekil('tani','Del diagnóstico preliminar al trastorno mixto','La desviación en cualquiera de los dos sentidos respecto a la compensación esperada indica un trastorno mixto. [[K7 s. 2239]]')}
<ol><li>Observe el pH arterial y determine si hay acidemia o alcalemia. [[K7 s. 2238]]</li>
<li>¿En qué sentido ha cambiado la PaCO₂? Si esto explica por qué ha subido o bajado el pH, identifique el componente respiratorio. [[K7 s. 2238]]</li>
<li>Si el cambio de la PaCO₂ no explica el pH, compruebe si el cambio del HCO₃⁻ indica el componente metabólico. [[K7 s. 2239]]</li>
<li>Con estos datos, establezca un diagnóstico preliminar del trastorno primario. [[K7 s. 2239]]</li>
<li>El pH depende del cociente entre las dos variables y, en la respuesta compensadora de un trastorno simple, la PaCO₂ y el HCO₃⁻ cambian en el mismo sentido. [[K7 s. 2239]] Que una variable aumente y la otra disminuya indica un trastorno mixto. [[K7 s. 2239]]</li>
<li>Si el sentido es el adecuado, compare con el cambio esperado que figura más abajo. [[K7 s. 2239]] Si la respuesta es menor o mayor de lo necesario, existe un segundo proceso primario asociado. [[K7 s. 2239]]</li>
<li>Ante una acidosis metabólica, calcule el hiato aniónico plasmático. [[K7 s. 2239]]</li>
<li>Ante una alcalosis metabólica, mida la concentración de cloruro urinario. [[K7 s. 2239]]</li></ol>
<h3>¿Cuánta compensación cabe esperar?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cambio primario</th><th>Respuesta esperada</th></tr></thead><tbody>
<tr><th>Acidosis respiratoria</th><td>Por cada aumento de 10 mmHg de la PaCO₂, el HCO₃⁻ aumenta 1 mEq/L en la fase aguda y 4 mEq/L en la crónica. [[K7 s. 2239]]</td></tr>
<tr><th>Alcalosis respiratoria</th><td>Por cada descenso de 10 mmHg de la PaCO₂, el HCO₃⁻ disminuye 2 mEq/L en la fase aguda y 4 mEq/L en la crónica. [[K7 s. 2239]]</td></tr>
<tr><th>Acidosis metabólica</th><td>Por cada descenso de 1 mEq/L del HCO₃⁻, la PaCO₂ disminuye unos 1,2 mmHg. [[K7 s. 2239]]</td></tr>
<tr><th>Alcalosis metabólica</th><td>Por cada aumento de 1 mEq/L del HCO₃⁻, la PaCO₂ aumenta unos 0,7 mmHg. [[K7 s. 2239]]</td></tr>
</tbody></table></div>
<h3>Cambie la PaCO₂ y halle el bicarbonato esperado</h3>
<p>Suponiendo inicialmente una PaCO₂ de 40 mmHg y un HCO₃⁻ de 24 mEq/L, estudie la respuesta ante una alcalosis exclusivamente respiratoria. [[K7 s. 2239]][[K7 s. 2242]] Seleccione primero la respuesta aguda y, a continuación, active la respuesta crónica con la misma PaCO₂. [[K7 s. 2239]]</p>
${sekil('beklenen','HCO₃⁻ esperado en la alcalosis respiratoria','El modelo usa los coeficientes de la tabla de compensación para la respuesta aguda y la crónica. [[K7 s. 2239]]')}
<details><summary>¿Cómo se compara el modelo con la primera muestra del caso?</summary><p>En la primera muestra, la PaCO₂ es de 11 mmHg. [[K7 s. 2241]] En el primer cálculo, el libro toma 40 mmHg como referencia y redondea la magnitud del descenso a unos 30 mmHg. [[K7 s. 2242]] El cálculo del deslizador, en cambio, usa directamente la diferencia de presión que usted seleccione. [[K7 s. 2239]][[K7 s. 2242]] En ambos cálculos, el bicarbonato esperado para una alcalosis respiratoria aguda queda claramente por encima de los 7,7 mEq/L del lactante. [[K7 s. 2242]]</p>
<p>En la alcalosis respiratoria cabe esperar cierto descenso del bicarbonato. [[K7 s. 2233]] En esta muestra, el dato que indica un segundo trastorno primario es que el descenso supera la cantidad esperada. [[K7 s. 2239]][[K7 s. 2242]] Los 4 mEq/L utilizados para la opción crónica son un valor de tabla; el libro señala también que la respuesta suele variar entre 2 y 5 mEq/L. [[K7 s. 2233]][[K7 s. 2239]]</p></details>
<p><b>Estimación rápida.</b> En el método alternativo, menos exacto, el cambio primario se compara directamente con el cambio del pH. [[K7 s. 2240]] En un trastorno respiratorio, por cada 10 mmHg de cambio de la PaCO₂, el pH cambia unos 0,08 en sentido contrario. [[K7 s. 2240]] En un trastorno metabólico, por cada 6 mEq/L de cambio del bicarbonato, el pH cambia unos 0,1 en el mismo sentido. [[K7 s. 2240]]</p>
<p>Si el cambio del pH queda por encima o por debajo de esta estimación, es probable un trastorno mixto. [[K7 s. 2240]] Para repasar los mecanismos básicos, puede consultar las lecciones <a href="#/dersler/fizyoloji/70">Equilibrio ácido-base</a> y <a href="#/dersler/fizyoloji/ek70">Compensación ácido-base</a>.</p></section>
<section class="wrap blk ders-sec" id="yb02c-ornek"><h2>¿Qué muestra refleja el resultado de la gasometría?</h2>
<p class="intro">Las muestras arterial, venosa y capilar tienen significados distintos. [[K7 s. 2240]] Interprete el resultado sabiendo de dónde y cómo se obtuvo la muestra. [[K7 s. 2240–2241]]</p>
${sekil('ornek','Examine la muestra en la jeringa de gasometría','Se eliminan las burbujas de aire de la jeringa heparinizada y se cierra la punta. [[K7 s. 2240]]')}
<div class="cols"><div class="card"><h3>Valores medidos directamente</h3><p>En el análisis de rutina se miden, por regla general, la presión arterial de oxígeno (PaO₂), la presión de dióxido de carbono (PaCO₂) y el pH. [[K7 s. 2240]] El cooxímetro mide la concentración de hemoglobina y la saturación porcentual de oxígeno de la hemoglobina. [[K7 s. 2240]]</p></div>
<div class="card"><h3>Valores calculados</h3><p>El HCO₃⁻ del informe se obtiene de la ecuación de Henderson–Hasselbalch y el exceso de bases, del nomograma de Siggaard–Andersen. [[K7 s. 2240]] El CO₂ total medido con los electrolitos incluye la suma del bicarbonato plasmático y del CO₂ disuelto en el plasma. [[K7 s. 2242]]</p></div></div>
<h3>Origen de la muestra</h3>
<ul><li><b>Arteria.</b> Es la muestra más utilizada en la práctica clínica. [[K7 s. 2240]]</li>
<li><b>Vena.</b> La PO₂ venosa es normalmente de unos 40 mmHg y, como refleja la extracción de oxígeno por los tejidos, no resulta adecuada para evaluar la función pulmonar. [[K7 s. 2240]] La PCO₂ venosa suele ser 4–6 mmHg superior al valor arterial, y el pH venoso es unos 0,05 inferior. [[K7 s. 2240]] Teniendo en cuenta estas limitaciones, la sangre venosa suele ser útil para evaluar el estado ácido-base. [[K7 s. 2240]]</li>
<li><b>Capilar.</b> La muestra capilar contiene una mezcla de sangre arterial y venosa, por lo que ambas influyen en el resultado. [[K7 s. 2240]]</li></ul>
<p><b>Conservación de la muestra.</b> Según el procedimiento descrito en el libro, tras eliminar las burbujas y cerrar la jeringa, se coloca la muestra sobre hielo y se analiza lo antes posible. [[K7 s. 2240]] El objetivo es limitar el consumo de gases por las células de la sangre y la fuga de gases a la atmósfera. [[K7 s. 2240]] Aunque la heparina es un ácido fuerte, un exceso suele reducir el pH muy poco. [[K7 s. 2240–2241]] La PaCO₂ disminuye en proporción al porcentaje de dilución, mientras que el efecto sobre la PaO₂ es variable. [[K7 s. 2241]]</p>
<h3>¿Cómo leer la medición en la hipotermia?</h3>
<p>Al bajar la temperatura aumenta la solubilidad de los gases. [[K7 s. 2241]] Incluso con un contenido total de gas constante, la presión parcial en la solución disminuye, por lo que en la hipotermia descienden la PaCO₂ y la PaO₂. [[K7 s. 2241]] Mientras la concentración de bicarbonato no cambia de forma apreciable, la disociación del agua disminuye, disminuye la concentración de H⁺ y el pH aumenta. [[K7 s. 2241]]</p>
<p>El análisis se realiza a 37 °C. [[K7 s. 2241]] Como no se conocen los valores normales a otras temperaturas, corregir el resultado según la temperatura del paciente es controvertido. [[K7 s. 2241]] Muchos clínicos usan directamente el resultado medido a 37 °C con el método <b>alfa-stat</b>. [[K7 s. 2241]] Para su aplicación durante la circulación extracorpórea, consulte la lección <a href="#/dersler/klinik/04a">Circulación extracorpórea e hipotermia</a>.</p></section>
<section class="wrap blk ders-sec" id="yb02c-olgu"><h2>Caso · ¿Por qué no mejoró la perfusión mientras el pH aumentaba?</h2>
<p class="intro">Un lactante varón de un mes, intervenido de anoplastia por una malformación anorrectal, presenta insuficiencia cardiaca congestiva por coartación aórtica. [[K7 s. 2241]]</p>
${sekil('olgu','Siga el trastorno dominante en las tres muestras','En la primera muestra, pese a la alcalemia, el bicarbonato es muy inferior al esperado. [[K7 s. 2241–2242]]')}
<div class="card"><h3>Ingreso en cuidados intensivos</h3><p>Presenta taquipnea, diuresis disminuida, mala perfusión periférica, hepatomegalia y cardiomegalia. [[K7 s. 2241]] Se intuba al lactante y se le conecta a ventilación con presión de soporte. [[K7 s. 2241]]</p></div>
<h3>Mediciones sucesivas</h3>
<div class="tbl-wrap"><table class="tbl yb02c-olcut"><thead><tr><th>Medición</th><th>Primera muestra [[K7 s. 2241–2242]]</th><th>Tras la diuresis [[K7 s. 2243–2244]]</th><th>En 24 h [[K7 s. 2244]]</th></tr></thead><tbody>
<tr><th>FiO₂</th><td>1,0</td><td>0,5</td><td>—</td></tr>
<tr><th>pH</th><td>7,47</td><td>7,52</td><td>7,51</td></tr>
<tr><th>PaCO₂ (mmHg)</th><td>11</td><td>23</td><td>35</td></tr>
<tr><th>PaO₂ (mmHg)</th><td>209</td><td>136</td><td>124</td></tr>
<tr><th>HCO₃⁻ (mEq/L)</th><td>7,7</td><td>18</td><td>26,8</td></tr>
<tr><th>Déficit / exceso de bases (mEq/L)</th><td>−14,6</td><td>−3,0</td><td>+5,0</td></tr>
<tr><th>Hb (g/dL)</th><td>9,5</td><td>10,3</td><td>15</td></tr>
<tr><th>Na⁺ (mEq/L)</th><td>135</td><td>137</td><td>136</td></tr>
<tr><th>Cl⁻ (mEq/L)</th><td>95</td><td>92</td><td>91</td></tr>
<tr><th>K⁺ (mEq/L)</th><td>5,5</td><td>3,9</td><td>3,2</td></tr>
<tr><th>CO₂ total (mEq/L)</th><td>8</td><td>18,5</td><td>27</td></tr>
<tr><th>Lactato (mEq/L)</th><td>14,4</td><td>13,2</td><td>2,7</td></tr>
</tbody></table></div>
<p><b>Primera muestra.</b> Como el pH es superior a 7,45 y la PaCO₂ inferior a 40 mmHg, la alcalemia tiene un componente respiratorio. [[K7 s. 2241–2242]] Tomando un descenso de la PaCO₂ de unos 30 mmHg, en la respuesta aguda cabe esperar un HCO₃⁻ de 24 − 3 × 2 = 18 mEq/L. [[K7 s. 2242]] El valor calculado de 7,7 mEq/L queda unos 10 mEq/L por debajo, y esa diferencia refleja de forma aproximada la contribución de la acidosis metabólica. [[K7 s. 2242]]</p>
<p>El hiato aniónico es 135 − (95 + 8) = 32 mEq/L y el lactato, 14,4 mEq/L. [[K7 s. 2242]] La mala perfusión explica la acidosis láctica, y la insuficiencia cardiaca, probablemente desencadenada por la sobrecarga de líquidos, explica la taquipnea y la alcalosis respiratoria. [[K7 s. 2241–2243]] El tratamiento se dirigió a la insuficiencia cardiaca, con diuresis e inotrópicos. [[K7 s. 2243]]</p>
<p><b>Tras la diuresis.</b> La taquipnea remite, pero la perfusión sigue siendo mala. [[K7 s. 2243]] La hemoglobina ha aumentado algo, el potasio ha descendido y el déficit de bases se ha reducido. [[K7 s. 2243]] Mientras persiste la alcalosis respiratoria, el bicarbonato esperado es de 20,6 mEq/L y el valor hallado, de 18 mEq/L. [[K7 s. 2243]] La diferencia es cercana al déficit de bases y apoya una acidosis metabólica asociada. [[K7 s. 2243]]</p>
<aside class="note plain"><b>Nota del Atlas</b><p>En la ecuación de la segunda muestra, el libro escribe «40 − 10». [[K7 s. 2243]] Con la PaCO₂ de esa muestra, el cálculo correcto es 24 − (40 − 23) × 2/10 = 20,6 mEq/L. [[K7 s. 2243]]</p></aside>
<p>El hiato aniónico es 137 − (92 + 18) = 27 mEq/L y el lactato sigue en 13,2 mEq/L. [[K7 s. 2243–2244]] Con tan poco cambio de la perfusión y del lactato, la mejoría del déficit de bases sugiere un proceso nuevo que enmascara la gravedad de la acidosis. [[K7 s. 2243–2244]] El posible tercer trastorno es una alcalosis metabólica sensible al cloruro que aparece con la hipovolemia por diuresis excesiva. La magnitud de esta alcalosis es similar a la de la acidosis metabólica. [[K7 s. 2244]]</p>
<details><summary>¿Por qué induce a error el aumento del bicarbonato en la segunda muestra?</summary><p>Como la PaCO₂ pasó de 11 mmHg en la primera medición a 23 mmHg tras la diuresis, también aumenta el valor de bicarbonato esperado según el proceso exclusivamente respiratorio. [[K7 s. 2241–2243]] Al interpretar la segunda medición, haga la comparación con esta nueva expectativa. [[K7 s. 2243]]</p><p>El déficit de bases de la segunda muestra refleja el resultado neto en el momento en que coexisten la acidosis metabólica y la posible alcalosis metabólica. [[K7 s. 2243–2244]] Que ambos efectos metabólicos sean parecidos explica la importancia del lactato elevado y de la mala perfusión que persiste en la clínica. [[K7 s. 2243–2244]]</p></details>
<p><b>Seguimiento.</b> En las 24 h posteriores a la administración de concentrado de hematíes en suero salino, los tres procesos comenzaron a mejorar. [[K7 s. 2244]] Al resolverse la alcalosis respiratoria y la acidosis metabólica, la alcalosis metabólica quedó en primer plano. [[K7 s. 2244]] Con una reposición cuidadosa de KCl por vía intravenosa y una pequeña cantidad de suero salino, la alcalosis metabólica se corrigió por completo y después se reparó quirúrgicamente la coartación. [[K7 s. 2244]]</p></section>
<section class="wrap blk ders-sec" id="yb02c-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="yb02c-1"></div><div data-viz="mtf" data-q="yb02c-2"></div><div data-viz="mtf" data-q="yb02c-3"></div></section>
<section class="wrap blk ders-sec" id="yb02c-p2"><h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
<div class="card soe-soru"><p>En el lactante con coartación, tras la diuresis la taquipnea mejora, pero la perfusión periférica sigue siendo mala. [[K7 s. 2243]] Con un pH de 7,52 y un déficit de bases de −3,0 mEq/L, ¿cómo explicaría al equipo qué proceso podría pasar inadvertido? [[K7 s. 2243–2244]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Reconozca la alcalemia y relacione la PaCO₂ de 23 mmHg con la alcalosis respiratoria persistente. [[K7 s. 2243]]</li>
<li>Calcule el HCO₃⁻ esperado, 20,6 mEq/L, y compárelo con el valor hallado de 18 mEq/L. [[K7 s. 2243]]</li>
<li>Combine el hiato aniónico, que se mantiene en 27 mEq/L, y el lactato, en 13,2 mEq/L, con los datos de perfusión. [[K7 s. 2243–2244]]</li>
<li>Explique que, con la acidosis láctica persistente, la reducción del déficit de bases puede deberse a una alcalosis metabólica surgida con la diuresis. [[K7 s. 2243–2244]]</li>
<li>Exponga que, en el caso, tras administrar concentrado de hematíes en suero salino el lactato descendió a 2,7 mEq/L, y que la alcalosis metabólica restante se corrigió con KCl y una pequeña cantidad de suero salino. [[K7 s. 2244]]</li></ol>
<div class="note"><b>Dibuje / Explique</b><p>Para las dos primeras muestras, escriba uno junto al otro los valores esperado y obtenido de bicarbonato. [[K7 s. 2242–2243]] Añada junto a ellos el lactato y el hiato aniónico, y muestre qué proceso queda enmascarado cuando solo se vigila el pH. [[K7 s. 2242–2244]]</p></div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué tipo de alcalosis metabólica ayuda a distinguir el cloruro urinario?</li><li>¿Por qué la PO₂ de la sangre venosa no refleja la oxigenación arterial?</li><li>¿Cómo afecta un exceso de heparina a la PaCO₂ medida?</li></ul></section>
<section class="wrap blk ders-sec" id="yb02c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la alcalosis respiratoria, el cambio primario es el descenso de la PaCO₂, y con hipotensión puede desarrollarse isquemia cerebral. [[K7 s. 2233]][[K7 s. 2238]]</li>
<li>El cloruro urinario suele ser &lt;10 mEq/L en la pérdida de volumen y cloruro, y &gt;20 mEq/L cuando la actividad mineralocorticoide está aumentada. [[K7 s. 2236–2237]]</li>
<li>Aunque la PaCO₂ y el HCO₃⁻ cambien en el mismo sentido, compruebe la magnitud de la compensación. [[K7 s. 2239]]</li>
<li>El hiato aniónico en la acidosis metabólica y el cloruro urinario en la alcalosis metabólica orientan el diagnóstico. [[K7 s. 2239]]</li>
<li>En la gasometría de rutina se miden el pH, la PaCO₂ y la PaO₂, y el bicarbonato se calcula. [[K7 s. 2240]]</li>
<li>En el caso de la coartación, el lactato y el hiato aniónico se mantuvieron elevados mientras el déficit de bases disminuía, lo que sugirió un tercer proceso. [[K7 s. 2243–2244]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02c"></div>
<nav class="ders-gec"><a href="#/dersler/yogun/02b">← Acidemia: acidosis respiratoria y metabólica</a><a href="#/dersler/yogun/03">Siguiente: Nutrición perioperatoria y en cuidados intensivos →</a></nav></section>`,
  };
})();
