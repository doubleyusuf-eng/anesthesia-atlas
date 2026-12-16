VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02a-1'] = {
  no: 1, kagit: 'Paper A · Química ácido-base', kok: '¿Qué afirmaciones sobre el equilibrio y los pares tampón son verdaderas?', kaynak: '[[K7 s. 2204–2208]]',
  onermeler: [
    {t:'Cuando el pH arterial sube, aumenta la concentración de iones hidrógeno.', d:false, n:'El pH es el logaritmo decimal negativo de la concentración molar de H⁺. [[K7 s. 2204]]'},
    {t:'Al calcular la diferencia de iones fuertes, el lactato se sitúa del lado de los aniones.', d:true, n:'Las cargas del cloruro y del lactato se restan de la suma de las cargas de los cationes fuertes. [[K7 s. 2207]]'},
    {t:'En el enfoque de Stewart, el H⁺ es una variable independiente.', d:false, n:'La concentración de H⁺ depende de la SID, la PaCO₂ y la concentración total de ácidos débiles. [[K7 s. 2207]]'},
    {t:'Cuando los dos miembros de un par tampón tienen la misma concentración, el pH es igual al pK.', d:true, n:'Cuando la relación entre la base conjugada y el ácido es de uno, el término logarítmico es cero. [[K7 s. 2206–2208]]'},
    {t:'El pH neutro del agua pura a 37 °C es de 7,0.', d:false, n:'El pH neutro es de 7,0 a 25 °C y de aproximadamente 6,8 a 37 °C. [[K7 s. 2205]]'}
  ]
};
VERI.sorular['yb02a-2'] = {
  no: 2, kagit:'Paper B · Cuidados intensivos', kok:'Valore el tamponamiento y la respuesta ventilatoria.', kaynak:'[[K7 s. 2210–2215]]',
  onermeler:[
    {t:'La hemoglobina también tampona la carga de ácido no volátil.', d:true, n:'Los grupos de la hemoglobina que fijan protones actúan tanto frente al ácido carbónico como frente a los ácidos no carbónicos. [[K7 s. 2214]]'},
    {t:'El efecto tampón del bicarbonato intersticial requiere 15–20 min.', d:true, n:'El efecto en el plasma es inmediato, mientras que la respuesta en el líquido intersticial es más lenta. [[K7 s. 2210]]'},
    {t:'En la acidosis metabólica, la ventilación alveolar disminuye como mecanismo de compensación.', d:false, n:'El estímulo bulbar aumenta la ventilación y la PaCO₂ desciende. [[K7 s. 2214]]'},
    {t:'La hipoxemia limita la hipoventilación compensadora en la alcalosis metabólica.', d:true, n:'La estimulación de los quimiorreceptores sensibles al oxígeno vuelve a aumentar la ventilación. [[K7 s. 2215]]'},
    {t:'El aumento agudo del bicarbonato mide directamente la gravedad de la acidosis respiratoria.', d:false, n:'En el par tampón del bicarbonato, el cambio en la concentración de bicarbonato debido únicamente al aumento de CO₂ es insignificante. [[K7 s. 2213]]'}
  ]
};
VERI.sorular['yb02a-3'] = {
  no:3, kagit:'Paper B · Cuidados intensivos', kok:'¿Qué afirmaciones sobre la respuesta renal y el exceso de bases son verdaderas?', kaynak:'[[K7 s. 2216–2220]]',
  onermeler:[
    {t:'La mayor parte del bicarbonato filtrado se reabsorbe en el túbulo distal.', d:false, n:'El túbulo proximal recupera el 80–90% de la carga filtrada. [[K7 s. 2216]]'},
    {t:'En la acidemia, la respuesta compensadora máxima del riñón puede tardar hasta cinco días.', d:true, n:'El efecto suele hacerse evidente pasadas 12–24 h, y la respuesta completa puede alcanzarse más tarde. [[K7 s. 2216]]'},
    {t:'En la mitocondria del túbulo proximal, la glutamina es la fuente principal de amoníaco.', d:true, n:'El NH₃ formado por la desaminación de la glutamina puede pasar a la luz. [[K7 s. 2218–2219]]'},
    {t:'El efecto mineralocorticoide distal puede aumentar la formación de bicarbonato.', d:true, n:'La secreción de H⁺ que acompaña a la reabsorción de sodio puede iniciar o mantener la alcalosis. [[K7 s. 2220]]'},
    {t:'Un exceso de bases negativo indica un componente de acidosis metabólica.', d:true, n:'Para volver a las condiciones estándar hay que añadir base. [[K7 s. 2220]]'}
  ]
};

// Bileşenin her görünümü aynı kaynaklı açıklamayı etkileşimli ve düz okumada kullanır.
const YB02A_GORUNUM = {
  iyon: [
    {ad:'Iones fuertes', yol:['Carga de los cationes fuertes','Restar la carga de los aniones fuertes','Diferencia de iones fuertes (SID)'], metin:'Los cationes fuertes, como el sodio, el potasio, el calcio y el magnesio, se disocian total o casi totalmente en el agua. [[K7 s. 2207]] Restando de su carga positiva total la cantidad de carga negativa de los aniones fuertes, como el cloruro y el lactato, se obtiene la diferencia de iones fuertes aparente (SIDa). [[K7 s. 2207]]'},
    {ad:'CO₂', yol:['Ventilación alveolar','Presión arterial de CO₂','Equilibrio de disociación del agua'], metin:'Mientras se mantenga la ventilación, la presión arterial de dióxido de carbono (PaCO₂) se trata como una variable independiente. [[K7 s. 2207]] Cuando cambia la PaCO₂, también cambia el equilibrio de disociación del agua y aparece una nueva concentración de H⁺. [[K7 s. 2205–2207]]'},
    {ad:'Ácidos débiles', yol:['HA sin disociar','Sumar la base conjugada A⁻','Total de ácidos débiles (Aᴛᴏᴛ)'], metin:'A la reserva de A⁻ contribuyen sobre todo los fosfatos y las proteínas. [[K7 s. 2207]] La concentración de A⁻ se ve afectada por el equilibrio, pero la suma de las formas disociada y no disociada es independiente. [[K7 s. 2207]]'}
  ],
  tani:[
    {ad:'Acidemia · HCO₃⁻ bajo', yol:['pH < 7,35','PaCO₂ ↓ (primario: HCO₃⁻ ↓)','Acidosis metabólica'], metin:'Si el cambio primario que causa la acidemia es la pérdida o el consumo de bicarbonato, el proceso es una acidosis metabólica. [[K7 s. 2208–2210]] En un trastorno simple, la respuesta esperada del pulmón es aumentar la eliminación de CO₂. [[K7 s. 2214]]'},
    {ad:'Acidemia · CO₂ alto', yol:['pH < 7,35','PaCO₂ ↑ (aumento primario)','Acidosis respiratoria'], metin:'Si la acidemia se debe a una acumulación primaria de CO₂, el proceso es una acidosis respiratoria. [[K7 s. 2208–2210]] En la forma crónica, por cada 10 mmHg de aumento de la PaCO₂ por encima de 40 mmHg, el bicarbonato plasmático sube unos 4 mEq/L. [[K7 s. 2202]]'},
    {ad:'Alcalemia · CO₂ bajo', yol:['pH > 7,45','PaCO₂ ↓ (descenso primario)','Alcalosis respiratoria'], metin:'El descenso primario de la PaCO₂ eleva el pH. [[K7 s. 2208–2210]] En la alcalosis respiratoria crónica, cada descenso de 10 mmHg por debajo de 40 mmHg puede acompañarse de una disminución del bicarbonato de 2–5 mEq/L. [[K7 s. 2202–2203]] Como esta respuesta es variable, las formas aguda y crónica no siempre se pueden distinguir. [[K7 s. 2202–2203]]'},
    {ad:'Alcalemia · HCO₃⁻ alto', yol:['pH > 7,45','PaCO₂ ↑ (primario: HCO₃⁻ ↑)','Alcalosis metabólica'], metin:'El aumento primario del bicarbonato plasmático eleva el pH. [[K7 s. 2208–2210]] En la alcalosis metabólica simple se deprime el centro respiratorio, disminuye la ventilación alveolar y la PaCO₂ tiende a subir. [[K7 s. 2215]]'}
  ],
  zaman:[
    {ad:'Plasma', yol:['Carga ácida','Bicarbonato plasmático','Inmediato'], metin:'El principal tampón del líquido extracelular es el bicarbonato, y la parte presente en el plasma reacciona con la carga ácida de forma casi instantánea. [[K7 s. 2210]] La hemoglobina de los eritrocitos, dentro del vaso, también participa en esta defensa. [[K7 s. 2210]]'},
    {ad:'Intersticio', yol:['Carga ácida','Bicarbonato intersticial','15–20 min'], metin:'En el espacio tisular también existe el mismo par tampón, pero el efecto tampón de este compartimento tarda 15–20 min en manifestarse. [[K7 s. 2210]] La concentración de un tampón en el líquido donde se encuentra determina su eficacia en ese compartimento. [[K7 s. 2210]]'},
    {ad:'Célula y hueso', yol:['Carga ácida','Proteínas y hueso','2–4 h'], metin:'La contribución de las proteínas intracelulares y del hueso aparece en 2–4 h. [[K7 s. 2210]] Al final, hasta el 50–60% de la carga ácida puede tamponarse por estas dos vías. [[K7 s. 2210]]'}
  ],
  yuk:[
    {ad:'Inicio', yol:['PaCO₂ 40 mmHg','HCO₃⁻ 24 mEq/L','H⁺ ≈ 40 nEq/L'], metin:'Para los dos experimentos, parta del mismo líquido extracelular. [[K7 s. 2212–2213]] Al sustituir los valores iniciales en la ecuación práctica resulta 24 × 40 / 24 = 40 nEq/L, y el pH arterial es de aproximadamente 7,40. [[K7 s. 2204]] [[K7 s. 2211–2213]]'},
    {ad:'Añadir HCl', yol:['3 mEq/L de ácido no volátil','HCO₃⁻ 24 → 21 mEq/L','H⁺ 45,7 nEq/L · pH 7,34'], metin:'Los iones H⁺ del HCl añadido se combinan con el bicarbonato y el CO₂ formado se elimina por el pulmón, que funciona con normalidad. [[K7 s. 2212–2213]] Mientras la PaCO₂ se mantiene en 40 mmHg, el descenso de 3 mEq/L del bicarbonato indica la cantidad de ácido no volátil añadida. [[K7 s. 2213]]'},
    {ad:'Acumular CO₂', yol:['PaCO₂ 40 → 80 mmHg','H⁺ 80 nEq/L · pH 7,10','HCO₃⁻ ≈ 24 mEq/L'], metin:'En el ejemplo que considera solo el par del bicarbonato, el H⁺ y el HCO₃⁻ se forman en cantidades iguales. [[K7 s. 2213]] Un aumento de 40 nEq/L duplica la concentración de H⁺ y hace bajar el pH a 7,10, pero eleva el bicarbonato solo de 24 a 24,000040 mEq/L. [[K7 s. 2213]]'}
  ],
  bobrek:[
    {ad:'Recuperar el bicarbonato', yol:['En la célula, CO₂ + H₂O','H⁺ → luz · HCO₃⁻ → sangre','En la luz se vuelve a formar CO₂'], metin:'En la célula tubular, con la ayuda de la anhidrasa carbónica, el CO₂ y el agua forman ácido carbónico, que se disocia con rapidez en H⁺ y HCO₃⁻. [[K7 s. 2216]] Mientras el bicarbonato pasa a la sangre, el protón secretado a la luz se combina con el bicarbonato filtrado. [[K7 s. 2216]] El CO₂ que se vuelve a formar por la acción de la anhidrasa carbónica del borde en cepillo puede regresar a la célula. [[K7 s. 2216]]'},
    {ad:'Fijar el protón al fosfato', yol:['En la luz, HPO₄²⁻ + H⁺','H₂PO₄⁻ se excreta en orina','HCO₃⁻ nuevo → sangre'], metin:'Una vez recuperado el bicarbonato del líquido tubular, el protón secretado puede unirse al fosfato. [[K7 s. 2217]] El H₂PO₄⁻ formado, por su carga, se reabsorbe con dificultad y se elimina en la orina, mientras que el bicarbonato formado en la célula se incorpora a la sangre. [[K7 s. 2217]]'},
    {ad:'Retener el amonio en la luz', yol:['NH₃ de glutamina','En la luz, NH₃ + H⁺','NH₄⁺ se excreta en orina'], metin:'Cuando se completa la reabsorción del bicarbonato y se agota la capacidad del fosfato, el par amoníaco/amonio pasa a ser el principal tampón urinario. [[K7 s. 2218]] En las mitocondrias del túbulo proximal, la desaminación de la glutamina aporta NH₃, y la acidemia aumenta notablemente esta producción. [[K7 s. 2218]] El NH₃ pasa pasivamente a la luz, donde capta un protón y forma NH₄⁺. Este ion atraviesa la membrana con dificultad y por ello se elimina en la orina. [[K7 s. 2219]]'}
  ],
  alkali:[
    {ad:'Carga de bicarbonato', yol:['Carga filtrada elevada','HCO₃⁻ no reabsorbido','Excreción urinaria de base'], metin:'Normalmente se filtra y se reabsorbe una gran cantidad de bicarbonato. [[K7 s. 2219]] Como, cuando es necesario, el riñón puede eliminar con rapidez gran parte de esta carga, constituye una protección potente frente a la alcalosis metabólica. [[K7 s. 2219–2220]]'},
    {ad:'Deficiencia de sodio', yol:['Volumen extracelular ↓','Reabsorción proximal de Na⁺ ↑','Recuperación de HCO₃⁻ ↑'], metin:'Cuando el volumen disminuye, el túbulo proximal reabsorbe más sodio y, para el equilibrio eléctrico, el cloruro acompaña al sodio. [[K7 s. 2220]] Cuando el cloruro urinario desciende por debajo de 10 mEq/L, hay menos cloruro que acompañe al sodio y se reabsorbe bicarbonato. [[K7 s. 2220]]'},
    {ad:'Efecto mineralocorticoide', yol:['Efecto de la aldosterona ↑','Captación distal de Na⁺ · secreción de H⁺','Formación de HCO₃⁻ nuevo ↑'], metin:'La mayor actividad mineralocorticoide aumenta en el túbulo distal la reabsorción de sodio y, a cambio, la secreción de protones. [[K7 s. 2220]] La formación de bicarbonato nuevo puede iniciar la alcalosis o mantener una alcalosis existente. [[K7 s. 2220]]'}
  ],
  baz:[
    {ad:'Negativo', yol:['Sangre en condiciones estándar','Se requiere base para pH 7,40','Componente de acidosis metabólica'], metin:'Un exceso de bases negativo indica un déficit de bases. [[K7 s. 2220]] Este signo señala que hay que añadir base para llevar la sangre a las condiciones estándar y que el componente metabólico va en el sentido de la acidosis. [[K7 s. 2220]]'},
    {ad:'Positivo', yol:['Sangre en condiciones estándar','Se requiere ácido para pH 7,40','Componente de alcalosis metabólica'], metin:'Si el exceso de bases es positivo, hay que añadir ácido para llevar la muestra en condiciones estándar al pH objetivo. [[K7 s. 2220]] El resultado indica que el componente metabólico va en el sentido de la alcalosis. [[K7 s. 2220]]'}
  ]
};

(function () {
  const nav = [
    ['ph','pH y H⁺'], ['iyon','Diferencia de iones fuertes'], ['tani','Clasificación del trastorno'],
    ['zaman','Cronología de los tampones'], ['yuk','Dos cargas ácidas'], ['solunum','Respuesta respiratoria'],
    ['bobrek','Eliminación renal de ácido'], ['alkali','Persistencia de la alcalosis'], ['baz','Exceso de bases'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
  ];
  function sekil(id, baslik, aciklama, foot) {
    const gorunum = YB02A_GORUNUM[id] || [];
    return `<div class="viz yb02a-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
      <div data-viz="yb02a_${id}">${gorunum.map(g => `<p><b>${g.ad}.</b> ${g.metin}</p>`).join('')}</div>
      <p class="viz-cap" aria-live="polite">${aciklama || ''}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  }
  SAYFALAR['dersler/yogun/02a'] = {
    grup:'dersler', eyebrow:'Cuidados intensivos · Capítulo 2 · Lección 02a', baslik:'Química ácido-base, tampones y compensación',
    lede:'Cuando el pH arterial desciende, ¿cómo averigua qué cambia primero? Siga en la gasometría el rastro del tamponamiento y de la respuesta de los órganos.',
    html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="yb02a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb02a-ph"><h2>¿Cuánto aumenta el H⁺ cuando baja el pH?</h2>
<p class="intro">En la sangre arterial normal, 40 nEq/L de H⁺ corresponden a un pH de aproximadamente 7,40. [[K7 s. 2204]]</p>
${sekil('ph','Cambie el pH y lea la concentración de H⁺','La concentración de H⁺ disminuye a medida que sube el pH. [[K7 s. 2204–2205]]')}
<p>El pH es el logaritmo decimal negativo de la concentración de H⁺ expresada en mol/L. [[K7 s. 2204]] El intervalo de 6,8–7,8 del gráfico corresponde a unos 160–16 nEq/L, compatibles con la vida. [[K7 s. 2204]] El tramo de la curva comprendido entre 7,10 y 7,50 es casi lineal. [[K7 s. 2205]]</p>
<p>El agua se disocia de forma reversible en iones H⁺ y OH⁻. [[K7 s. 2204]] Como la concentración de agua apenas varía, se incorpora a la constante de equilibrio y, en la relación K<sub>w</sub> = [H⁺] × [OH⁻], basta conocer la concentración de uno de los iones para calcular la del otro. [[K7 s. 2204]] En el agua pura, en el punto neutro, ambas concentraciones son iguales. [[K7 s. 2205–2206]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro expresa en nEq/L las concentraciones de 10⁻⁸ y 10⁻⁶ del ejemplo del agua. [[K7 s. 2204]] La unidad correcta es mol/L: con K<sub>w</sub> = 10⁻¹⁴, si [H⁺] = 10⁻⁸ mol/L, entonces [OH⁻] = 10⁻⁶ mol/L. [[K7 s. 2204]]</div>
<details class="card"><summary>¿Cómo se pasa del pH al H⁺ y viceversa?</summary>
<p>Para convertir en mol/L los 40 nEq/L de la sangre arterial, escriba 40 × 10⁻⁹ y calcule su logaritmo negativo. [[K7 s. 2204]] En sentido inverso, si se conoce el pH, multiplique 10⁻ᵖᴴ mol/L por 10⁹ para pasar a la unidad nEq/L del eje vertical del gráfico. [[K7 s. 2204]]</p>
<table class="yb02a-tablo"><caption>Relación entre el pH y el H⁺ [[K7 s. 2212]]</caption><thead><tr><th scope="col">pH arterial</th><th scope="col">H⁺ (nEq/L)</th></tr></thead><tbody>
<tr><td>6,80</td><td>158</td></tr><tr><td>6,90</td><td>126</td></tr><tr><td>7,00</td><td>100</td></tr><tr><td>7,10</td><td>79</td></tr><tr><td>7,20</td><td>63</td></tr><tr><td>7,30</td><td>50</td></tr><tr><td>7,40</td><td>40</td></tr><tr><td>7,50</td><td>32</td></tr><tr><td>7,60</td><td>25</td></tr><tr><td>7,70</td><td>20</td></tr></tbody></table></details>
<p><b>Temperatura.</b> El pH del agua neutra es de 7,0 a 25 °C y de aproximadamente 6,8 a 37 °C. [[K7 s. 2205]] En la hipotermia disminuyen la PaCO₂ y la PaO₂, la concentración de bicarbonato apenas cambia y, como la disociación del agua se reduce, el H⁺ disminuye y el pH aumenta. [[K7 s. 2203]]</p>
<p>La mayoría de las reacciones bioquímicas dependen de la concentración fisiológica de H⁺, y cuando esta se altera pueden aparecer disfunciones en muchos órganos. [[K7 s. 2203]] En anestesia, los cambios de la ventilación y la perfusión, así como la infusión de líquidos con electrolitos, pueden modificar con rapidez el equilibrio. [[K7 s. 2203]]</p>
</section>

<section class="wrap blk ders-sec" id="yb02a-iyon"><h2>¿Qué variables determinan la concentración de H⁺?</h2>
<p class="intro">Para predecir la concentración de H⁺ en un líquido fisiológico, valore conjuntamente la diferencia de iones fuertes, la PaCO₂ y la concentración total de ácidos débiles. [[K7 s. 2203–2207]]</p>
${sekil('iyon','Examine las tres variables independientes','','Las alturas de las columnas son esquemáticas; por electroneutralidad, la carga total de las dos columnas es igual. SIG = SIDa − SIDe. [[K7 s. 2207]]')}
<p><b>Equilibrio de carga y de masa.</b> El H⁺ no se cuenta entre los iones fuertes, porque el agua no se disocia por completo. [[K7 s. 2207]] Cuando cambia una de las variables independientes, la disociación del agua produce o consume H⁺, y así se mantienen la neutralidad eléctrica y la conservación de la masa. [[K7 s. 2207]] Si las cargas de los iones fuertes no se compensan entre sí, en la solución debe haber otros iones que equilibren la diferencia. [[K7 s. 2207]]</p>
<p>Al restar la diferencia de iones fuertes efectiva (SIDe) de la diferencia de iones fuertes aparente, se obtiene el hiato de iones fuertes (SIG). [[K7 s. 2207]] Esta diferencia representa el hiato aniónico. [[K7 s. 2207]]</p>
<div class="cols">
<div class="card"><h3>Intercambio de protones</h3><p>En la definición de Brønsted–Lowry, el ácido cede protones y la base los acepta. [[K7 s. 2205]] El ácido fuerte libera el protón con facilidad y de forma casi irreversible, mientras que la base fuerte lo fija con firmeza. [[K7 s. 2206]] En los ácidos y las bases débiles el intercambio es reversible, de modo que, a igual concentración, el efecto sobre el H⁺ es menor. [[K7 s. 2206]]</p></div>
<div class="card"><h3>En solución acuosa</h3><p>En la definición de Arrhenius, un ácido que contiene hidrógeno forma H⁺ al interactuar con el agua, y una base forma OH⁻ en agua. [[K7 s. 2205–2206]] El libro considera esta definición más adecuada para las soluciones fisiológicas, en las que otros cationes y aniones también influyen en la disociación del agua. [[K7 s. 2205–2206]]</p></div></div>
<p><b>Par conjugado.</b> Los ácidos y las bases biológicos son débiles: en el equilibrio HA ⇌ H⁺ + A⁻, A⁻ es la base conjugada, capaz de volver a captar el protón. [[K7 s. 2206–2208]] De forma similar, el BH⁺ que se forma cuando B acepta un protón es su ácido conjugado. [[K7 s. 2208]]</p>
<p>Como la constante de disociación del ácido débil es K = [H⁺][A⁻]/[HA], la relación de Henderson–Hasselbalch adopta la forma pH = pK + log₁₀([A⁻]/[HA]). [[K7 s. 2206]] Si hay cantidad suficiente de ácido y de base conjugada, al captar y ceder protones limitan el cambio del pH. [[K7 s. 2208]] Cuando las concentraciones de ambas formas son iguales, pH = pK y el tampón se encuentra en su zona de máxima eficacia. [[K7 s. 2208]]</p>
<details class="card"><summary>¿Cómo funcionan los dos miembros de un tampón?</summary><p>Cuando se añaden protones al medio, A⁻ los capta y se transforma en HA; cuando se añade una base que fija protones, HA puede cederlos. [[K7 s. 2207–2208]] Por eso no basta con conocer el nombre del ácido débil: la forma complementaria también debe estar presente en la solución en cantidad significativa. [[K7 s. 2208]]</p>
<p>La relación y la concentración total responden a preguntas distintas. [[K7 s. 2206–2208]] El cociente A⁻/HA se relaciona con el pH de la solución, mientras que la suma de A⁻ y HA es la variable independiente de ácido débil en el líquido fisiológico. [[K7 s. 2206–2207]]</p></details>
<p>Puede repasar los equilibrios básicos en la lección <a href="#/dersler/fizyoloji/70">Fisiología del equilibrio ácido-base</a>.</p></section>

<section class="wrap blk ders-sec" id="yb02a-tani"><h2>Estado ácido-base en la gasometría y proceso que lo origina</h2>
<p class="intro">El pH arterial indica el resultado neto de todos los procesos, y la variable primaria señala el tipo de trastorno. [[K7 s. 2208–2210]]</p>
${sekil('tani','Relacione el pH con la variable primaria en un trastorno simple','','Primero el pH indica la situación neta y después la variable primaria determina el tipo de trastorno. [[K7 s. 2208–2210]]')}
${sekil('kangazi_res','Valores medidos y calculados en la gasometría arterial')}
<p>En el adulto, el intervalo habitual del pH arterial es de 7,35–7,45. [[K7 s. 2209–2210]] Una medición por debajo de este intervalo se denomina <b>acidemia</b> y por encima, <b>alcalemia</b>. [[K7 s. 2210]] Que un proceso se llame acidosis o alcalosis depende, en cambio, de hacia dónde desplaza el pH. [[K7 s. 2208]]</p>
<p><b>¿Simple o mixto?</b> Un proceso patológico origina un trastorno simple, y dos o más procesos primarios originan un trastorno mixto. [[K7 s. 2209]] Denomine compensación a la respuesta fisiológica secundaria; por ejemplo, «acidosis metabólica con compensación respiratoria». [[K7 s. 2208]]</p>
<details class="card"><summary>Si las dos variables se mueven en el mismo sentido, ¿cuál es la primaria?</summary>
<p>En un trastorno simple pueden descender tanto la PaCO₂ como el bicarbonato. [[K7 s. 2208–2209]] Si el pH es bajo, la disminución del bicarbonato explica la acidemia y el descenso de la PaCO₂ limita este cambio. [[K7 s. 2208–2210]] [[K7 s. 2214]] Si el pH es alto, las mismas dos flechas significan otra cosa: el descenso primario de la PaCO₂ explica la alcalemia y el descenso del bicarbonato va en el sentido de la compensación. [[K7 s. 2202–2203]] [[K7 s. 2208–2210]]</p>
<p>También cuando aumentan ambos valores, examine primero el pH arterial. [[K7 s. 2208–2210]] En la acidemia, la PaCO₂ elevada explica el descenso del pH y en la alcalemia, el bicarbonato elevado explica su aumento. [[K7 s. 2208–2210]]</p></details>
<ul><li>La diarrea es una de las causas frecuentes de acidosis metabólica hiperclorémica. [[K7 s. 2202]]</li>
<li>La pérdida continua de líquido gástrico por vómitos o aspiración nasogástrica puede provocar una alcalosis metabólica marcada, una pérdida de volumen extracelular e hipopotasemia. [[K7 s. 2203]]</li>
<li>Cuando la alcalemia se acompaña de hipopotasemia, pueden desencadenarse arritmias auriculares y ventriculares graves. [[K7 s. 2203]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02a-zaman"><h2>¿Qué tampón hace frente primero a una carga ácida?</h2>
<p class="intro">La primera defensa es el tamponamiento químico; después, si es posible, viene la respuesta respiratoria y, por último, la compensación renal, de desarrollo más lento. [[K7 s. 2210]]</p>
${sekil('zaman','Siga el orden en que entran en acción los tampones','','El eje del tiempo es logarítmico; la respuesta renal se hace evidente en 12–24 h y puede alcanzar su nivel máximo en 5 días. [[K7 s. 2210]] [[K7 s. 2216]]')}
<p>Fuera de las células actúa el par ácido carbónico/bicarbonato (H₂CO₃/HCO₃⁻); en el eritrocito, la hemoglobina (HbH/Hb⁻) y, en las demás células, probablemente sobre todo las proteínas (PrH/Pr⁻). [[K7 s. 2210]] En la orina cobran importancia el fosfato (H₂PO₄⁻/HPO₄²⁻) y el amoníaco/amonio (NH₃/NH₄⁺). [[K7 s. 2210]]</p>
<p>El H⁺ extracelular puede intercambiarse con el K⁺ intracelular o con el Na⁺ y el Ca²⁺ del hueso. [[K7 s. 2210]] La carga ácida puede causar desmineralización ósea y la liberación de compuestos alcalinos como CaCO₃ y CaHPO₄. [[K7 s. 2210]] La carga alcalina en forma de NaHCO₃, en cambio, aumenta el depósito de carbonato en el hueso. [[K7 s. 2210]]</p>
<p>Aunque la respuesta renal se desarrolla con más lentitud que el tamponamiento, es eficaz: puede acercar el pH arterial a la normalidad incluso mientras persiste el proceso patológico de fondo. [[K7 s. 2210]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-yuk"><h2>¿Por qué responde el bicarbonato de forma distinta a las dos cargas ácidas?</h2>
<p class="intro">El ácido no volátil consume bicarbonato, mientras que, ante la acumulación de CO₂, el tamponamiento que aporta por sí solo el par del bicarbonato es muy limitado. [[K7 s. 2212–2213]]</p>
${sekil('yuk','Compare las cargas de HCl y CO₂ en las mismas condiciones iniciales','','La línea discontinua es el valor inicial. Las cifras proceden del ejemplo del libro; el número de puntos es esquemático. [[K7 s. 2212–2213]]')}
<p>La anhidrasa carbónica acelera la combinación del CO₂ con el agua, y el H₂CO₃ formado se equilibra con el H⁺ y el HCO₃⁻. [[K7 s. 2211]] Si para el CO₂ disuelto se usa 0,03 × PaCO₂, la relación se escribe como pH = 6,1 + log₁₀([HCO₃⁻]/(0,03 × PaCO₂)). [[K7 s. 2206]] [[K7 s. 2211]]</p>
<p>El pK′ de este par, 6,1, está lejos del pH arterial de 7,40. [[K7 s. 2211]] Aun así, el bicarbonato es abundante fuera de las células y los dos componentes de la relación están controlados por órganos distintos: los pulmones regulan la PaCO₂ y los riñones, el bicarbonato plasmático. [[K7 s. 2211]]</p>
<div class="card"><h3>Calcule el bicarbonato a partir de la gasometría</h3><p>La relación práctica es [H⁺] (nEq/L) ≈ 24 × PaCO₂ (mmHg) / [HCO₃⁻] (mEq/L). [[K7 s. 2211–2213]] En la conversión aproximada del libro, por debajo de 7,40 cada descenso de 0,01 del pH corresponde a un aumento de 1,25 nEq/L del H⁺, y por encima cada aumento de 0,01 corresponde a una disminución de 0,8 nEq/L. [[K7 s. 2211]]</p>
<p>En el ejemplo con pH de 7,28 y PaCO₂ de 24 mmHg, la diferencia respecto a 7,40 es de 0,12. [[K7 s. 2211–2212]] Con este atajo se obtiene [H⁺] ≈ 40 + 12 × 1,25 = 55 nEq/L y [HCO₃⁻] ≈ 24 × 24 / 55 = 10,5 mEq/L. [[K7 s. 2211–2212]]</p></div>
<details class="card"><summary>Compare el atajo con el cálculo logarítmico</summary>
<p>Si se invierte directamente el logaritmo negativo para un pH de 7,28, el H⁺ resulta de unos 52,5 nEq/L. [[K7 s. 2204]] [[K7 s. 2212]] Con la misma PaCO₂, la relación práctica da esta vez un bicarbonato de unos 11 mEq/L. [[K7 s. 2211–2212]] La diferencia entre ambas estimaciones se debe a que en el primer cálculo se usa un aumento constante por cada 0,01 de pH en lugar de la curva logarítmica. [[K7 s. 2204–2205]] [[K7 s. 2211]]</p></details>
<p><b>Lea los experimentos de la figura.</b> Al añadir HCl, el denominador (HCO₃⁻) disminuye, el numerador (PaCO₂) permanece constante y la [H⁺] resulta de unos 24 × 40 / 21 = 45,7 nEq/L. [[K7 s. 2213]] En la carga de CO₂, en cambio, como solo se hidrata una parte limitada del gas disuelto, el cambio de la concentración de bicarbonato no refleja la gravedad de la acidosis respiratoria. [[K7 s. 2213]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro da 1,2 y 2,2 mEq/L para el CO₂ disuelto cuando la PaCO₂ pasa de 40 a 80 mmHg. [[K7 s. 2213]] Con el coeficiente 0,03 indicado, el segundo valor correcto es 0,03 × 80 = 2,4 mEq/L. [[K7 s. 2211–2213]]</div>
<p><b>¿Qué distingue a la hemoglobina?</b> En el eritrocito, la hemoglobina puede considerarse en equilibrio entre el ácido débil HHb y su sal potásica KHb. [[K7 s. 2214]] Es rica en histidina, cuyo pKa es de 6,8, por lo que proporciona un tamponamiento eficaz en el intervalo de pH de 5,7–7,7. [[K7 s. 2214]] Como principal tampón no carbónico intravascular, puede fijar protones procedentes tanto del CO₂ como de los ácidos no volátiles: H⁺ + KHb ⇌ HHb + K⁺ y H₂CO₃ + KHb ⇌ HHb + KHCO₃. [[K7 s. 2214]]</p>
<p>Al interpretar estos dos tampones, tenga en cuenta el límite del modelo: el valor de 24,000040 mEq/L se ha calculado solo para la respuesta química del par del bicarbonato al aumento de CO₂. [[K7 s. 2213]] En la sangre total, la hemoglobina también fija protones, y en la elevación crónica del CO₂ el bicarbonato medido aumenta de forma notable con la contribución de los riñones. [[K7 s. 2202]] [[K7 s. 2214–2216]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-solunum"><h2>PaCO₂ esperada ante un cambio metabólico</h2>
<p class="intro">La acidosis metabólica estimula la ventilación; en la alcalosis metabólica, en cambio, la hipoxemia resultante limita el grado de hipoventilación. [[K7 s. 2214–2215]]</p>
${sekil('solunum','Halle el intervalo de PaCO₂ esperado cuando cambia el bicarbonato','Se parte de un HCO₃⁻ de 24 mEq/L y una PaCO₂ de 40 mmHg. [[K7 s. 2213]]','La línea continua marca el límite superior del intervalo esperado de PaCO₂ y la discontinua, el inferior; el punto naranja es el ejemplo de la Part II (HCO₃⁻ 10,5, PaCO₂ 24). [[K7 s. 2212–2215]]')}
<details class="card"><summary>Calcule a mano el intervalo de la figura</summary>
<p>En la rama de la acidosis metabólica, elija el cambio de 3 mEq/L: el bicarbonato desciende de 24 a 21 mEq/L. [[K7 s. 2213–2214]] El extremo menor del descenso esperado de la PaCO₂ es 3 × 1 = 3 mmHg, y el mayor, 3 × 1,5 = 4,5 mmHg. [[K7 s. 2214]] Al restarlos de 40 mmHg, el intervalo de presión esperado es de 35,5–37 mmHg. [[K7 s. 2213–2214]]</p>
<p>En el experimento anterior con HCl se mantuvo constante la PaCO₂ de 40 mmHg porque allí solo se examinaba la eliminación del CO₂ liberado por la reacción del tampón. [[K7 s. 2213]] El descenso adicional de la PaCO₂ que se observa ahora se debe al aumento de la ventilación provocado por la estimulación bulbar. [[K7 s. 2214]]</p>
<p>Ahora elija en la rama de la alcalosis un cambio de la misma magnitud: el bicarbonato sube de 24 a 27 mEq/L. [[K7 s. 2213–2215]] Como el aumento esperado está entre 3 × 0,25 y 3 × 1 mmHg, el nuevo intervalo de PaCO₂ es de 40,75–43 mmHg. [[K7 s. 2213–2215]] Que un cambio de bicarbonato de igual magnitud dé intervalos de presión distintos en los dos sentidos se debe a las diferentes pendientes de las respuestas respiratorias. [[K7 s. 2214–2215]]</p></details>
<p>Los quimiorreceptores del tronco encefálico y de los cuerpos carotídeos y aórticos participan en la respuesta de la ventilación alveolar, y el cambio del pH del líquido cefalorraquídeo interviene en esta regulación. [[K7 s. 2214]] Por cada 1 mmHg de aumento agudo de la PaCO₂, la ventilación minuto aumenta 1–4 L/min. [[K7 s. 2214]] Para el circuito básico, consulte la lección <a href="#/dersler/fizyoloji/22">Control de la ventilación</a>.</p>
<p>Los pulmones eliminan cada día unos 15.000–20.000 mEq de CO₂, subproducto del metabolismo de los hidratos de carbono y las grasas. [[K7 s. 2214]] En un trastorno metabólico, utilizan esa misma vía de eliminación del CO₂ para limitar la desviación del pH arterial. [[K7 s. 2214]]</p>
<div class="cols"><div class="card"><h3>Si el bicarbonato disminuye</h3><p>El descenso del pH arterial estimula los centros respiratorios bulbares, de modo que la ventilación alveolar aumentada reduce la PaCO₂. [[K7 s. 2214]] Por cada 1 mEq/L de descenso del bicarbonato se espera que la PaCO₂ baje 1–1,5 mmHg desde 40 mmHg. [[K7 s. 2214]] La respuesta se inicia con rapidez, pero el equilibrio previsible puede tardar 12–24 h y el pH no se normaliza por completo. [[K7 s. 2214]]</p></div>
<div class="card"><h3>Si el bicarbonato aumenta</h3><p>El aumento del pH deprime los centros respiratorios y la hipoventilación alveolar eleva la PaCO₂. [[K7 s. 2215]] Por cada 1 mEq/L de aumento del bicarbonato, el ascenso esperado de la PaCO₂ es de 0,25–1 mmHg. [[K7 s. 2215]] La respuesta es menos predecible que en la acidosis; como la hipoxemia resultante estimula los quimiorreceptores sensibles al oxígeno y limita la hipoventilación, la PaCO₂ no suele superar los 55 mmHg. [[K7 s. 2215]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="yb02a-bobrek"><h2>¿Cómo conserva el riñón la base filtrada y cómo genera base nueva?</h2>
<p class="intro">En la acidemia, el riñón aumenta la reabsorción del bicarbonato filtrado, la eliminación de acidez titulable y la producción de amoníaco. [[K7 s. 2202]] [[K7 s. 2216]]</p>
${sekil('bobrek','Siga al aceptor del protón en la luz','','AC: anhidrasa carbónica. Luz, célula tubular y capilar peritubular, de izquierda a derecha. [[K7 s. 2216–2219]]')}
${sekil('nefron_res','Eliminación de bicarbonato y de ácido a lo largo de la nefrona')}
<p><b>Cronología de la respuesta.</b> Estos mecanismos probablemente se activan de inmediato, pero sus efectos suelen hacerse evidentes en 12–24 h y la respuesta máxima puede tardar hasta cinco días. [[K7 s. 2216]] Así, el riñón puede influir en el pH tanto durante un trastorno respiratorio como durante uno metabólico. [[K7 s. 2215]]</p>
<details class="card"><summary>¿En qué fase es nuevo el bicarbonato que pasa a la sangre?</summary>
<p>En la primera fase, el aceptor del protón del lado de la luz es el propio bicarbonato filtrado. [[K7 s. 2216]] Por cada ion bicarbonato que pasa de la célula a la sangre se consume otro en la luz, de modo que la base filtrada vuelve a la circulación. [[K7 s. 2216]] El CO₂ formado en el lado de la luz, al volver a la célula, puede reemplazar al CO₂ utilizado al comienzo del ciclo. [[K7 s. 2216]]</p>
<p>En la fase del fosfato, en cambio, el protón secretado permanece en la orina como H₂PO₄⁻. [[K7 s. 2217]] Así, a cambio del bicarbonato que entra en la sangre no se consume bicarbonato en la luz: esta vez la misma reacción celular aporta base nueva a la circulación. [[K7 s. 2216–2217]]</p></details>
<p><b>Carga diaria.</b> Del metabolismo de las proteínas, las nucleoproteínas y los fosfatos orgánicos, tanto endógenos como procedentes de la dieta, se originan ácidos sulfúrico, fosfórico, úrico y orgánicos incompletamente oxidados. [[K7 s. 2215]] Las fosfoproteínas y los fosfolípidos son fuentes de fosfato orgánico, y la carga ácida normal que elimina el riñón es de aproximadamente 1 mEq/kg/día. [[K7 s. 2215]]</p>
<p>El metabolismo incompleto de los ácidos grasos forma cetoácidos, y el de la glucosa, ácido láctico. [[K7 s. 2215]] El metabolismo de aminoácidos aniónicos como el glutamato y el aspartato, y también del citrato, el acetato y el lactato, aporta base, pero esta producción no basta para compensar la carga ácida endógena. [[K7 s. 2215]]</p>
<ul><li><b>Lugar de la recuperación.</b> El túbulo proximal reabsorbe normalmente, junto con el sodio, el 80–90% del bicarbonato filtrado, y el túbulo distal recupera el 10–20% restante. [[K7 s. 2216]] En la lección <a href="#/dersler/fizyoloji/68">Filtración y reabsorción renal</a> puede seguir la carga filtrada.</li>
<li><b>Gradiente distal.</b> La bomba de protones distal no depende obligatoriamente de la reabsorción de sodio y puede establecer un gradiente de H⁺ muy acusado entre la célula y la luz. [[K7 s. 2216]] Con un pH plasmático de 7,40, el pH urinario puede descender hasta 4,4. [[K7 s. 2216]]</li>
<li><b>Límite del fosfato.</b> Como el pK del par H₂PO₄⁻/HPO₄²⁻ es de 6,8, normalmente es un tampón adecuado para la orina. [[K7 s. 2217]] Cuando el pH urinario se acerca a 4,4, todo el fosfato que llega al túbulo distal está en forma de H₂PO₄⁻ y ya no queda HPO₄²⁻ para fijar nuevos protones. [[K7 s. 2217–2218]]</li>
<li><b>Trampa del amonio.</b> Cuando el amoníaco pasa a la luz y se transforma en amonio al captar un protón, cambia su carga. [[K7 s. 2218–2219]] La diferencia de permeabilidad entre el NH₃ y el NH₄⁺ hace que el ion H⁺ secretado quede retenido en la orina y se elimine. [[K7 s. 2219]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02a-alkali"><h2>Si el riñón puede eliminar base, ¿cómo persiste la alcalosis?</h2>
<p class="intro">Como el riñón puede eliminar con rapidez el bicarbonato, la alcalosis metabólica suele observarse junto con una deficiencia de sodio o un exceso de mineralocorticoides. [[K7 s. 2219–2220]]</p>
${sekil('alkali','Compare las condiciones en las que se elimina y se conserva el bicarbonato','','Las barras de la derecha indican el sentido y la escala es esquemática; la única cifra es el umbral de Cl⁻ urinario. [[K7 s. 2219–2220]]')}
<p>En la deficiencia de sodio disminuye el volumen extracelular y se refuerza la tendencia del túbulo proximal a recuperar sodio. [[K7 s. 2220]] El aumento de la secreción de H⁺ a cambio de la reabsorción de sodio favorece también la formación de bicarbonato. [[K7 s. 2220]]</p>
<p>Si la actividad mineralocorticoide está aumentada, puede haber alcalosis metabólica aunque no exista deficiencia de sodio ni de cloruro. [[K7 s. 2220]] Por ello, el mismo cuadro gasométrico puede alcanzarse mediante la respuesta a la pérdida de volumen en el túbulo proximal o mediante el aumento del efecto de la aldosterona en el distal. [[K7 s. 2220]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-baz"><h2>¿Qué indica el signo del exceso de bases?</h2>
<p class="intro">El exceso de bases resume el componente metabólico del trastorno, teniendo en cuenta también los tampones no carbónicos de la sangre. [[K7 s. 2220]]</p>
${sekil('baz','¿En qué sentido hay que corregir en condiciones estándar?','','Los valores del control deslizante son ejemplos; en la clínica, el exceso de bases se obtiene de un nomograma midiendo la hemoglobina. [[K7 s. 2220]]')}
<p>La sangre se considera con saturación completa de oxígeno y a 37 °C, y la PaCO₂ se lleva a 40 mmHg. [[K7 s. 2220]] En estas condiciones, la cantidad de ácido o de base necesaria para devolver el pH a 7,40 se expresa en mEq/L. [[K7 s. 2220]]</p>
<p><b>Lea juntas las dos mediciones.</b> El pH arterial muestra el efecto total de los procesos primarios y de las respuestas fisiológicas de la muestra real. [[K7 s. 2209–2210]] Al interpretar el exceso de bases, en cambio, como la PaCO₂ se mantiene en el nivel estándar, la pregunta es cuánto ácido o base se necesita para compensar el componente metabólico. [[K7 s. 2220]]</p>
<p>Como en el cálculo también interviene la hemoglobina, hay que medir su concentración, y el exceso de bases suele obtenerse de un nomograma. [[K7 s. 2220]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="yb02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02a-3"></div></div></section>

<section class="wrap blk ders-sec" id="yb02a-p2"><h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
<div class="card soe-soru"><h3>Gasometría en la reanimación</h3><p>Interprete la gasometría que se le presenta, con un pH arterial de 7,28 y una PaCO₂ de 24 mmHg. [[K7 s. 2212]] ¿Cómo estima el bicarbonato y cómo valora la dirección y la magnitud del cambio en la ventilación?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Como el pH es inferior a 7,35, la situación neta es de acidemia. [[K7 s. 2209–2210]]</li>
<li>Un descenso de 0,12 unidades desde 7,40 eleva la concentración de H⁺ de 40 a unos 55 nEq/L según la conversión aproximada del libro. [[K7 s. 2211–2212]]</li>
<li>Con la fórmula 24 × PaCO₂ / [H⁺], el bicarbonato resulta de unos 10,5 mEq/L. [[K7 s. 2211–2212]]</li>
<li>El bicarbonato bajo explica la acidemia, y que la PaCO₂ también haya descendido va en el sentido de la respuesta respiratoria esperada ante una acidosis metabólica. [[K7 s. 2208–2210]] [[K7 s. 2214]]</li>
<li>Ante un descenso del bicarbonato de 24 a unos 10,5, se espera que la PaCO₂ baje de 40 al intervalo de unos 19,8–26,5 mmHg; los 24 mmHg medidos están dentro de este intervalo. [[K7 s. 2212–2214]]</li>
<li>Aunque la respuesta ventilatoria se inicia con rapidez, alcanzar un nivel estable puede tardar 12–24 h. [[K7 s. 2214]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Enlace con flechas los sentidos de cambio del pH, la ventilación alveolar y la PaCO₂ cuando disminuye el bicarbonato. [[K7 s. 2214]] Dibuje el mismo esquema para la alcalosis y muestre dónde limita la hipoxemia la respuesta. [[K7 s. 2215]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿En qué se diferencia la eliminación de acidez titulable de la recuperación del bicarbonato filtrado? [[K7 s. 2216–2217]] ¿Cómo se retiene el amonio en la luz? [[K7 s. 2218–2219]] Al interpretar el exceso de bases, ¿qué condiciones considera constantes? [[K7 s. 2220]]</div></section>
<section class="wrap blk ders-sec" id="yb02a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La SID, la PaCO₂ y la concentración total de ácidos débiles determinan conjuntamente la concentración de H⁺. [[K7 s. 2206–2207]]</li>
<li>El pH arterial indica la situación neta, y el cambio primario del HCO₃⁻ o de la PaCO₂ señala el tipo de trastorno. [[K7 s. 2208–2210]]</li>
<li>El bicarbonato es especialmente eficaz ante la carga ácida metabólica, mientras que la hemoglobina tampona tanto el ácido carbónico como los ácidos no volátiles. [[K7 s. 2212–2214]]</li>
<li>La ventilación aumenta en la acidosis metabólica y disminuye en la alcalosis, en la que la hipoxemia limita la hipoventilación. [[K7 s. 2214–2215]]</li>
<li>El riñón recupera la base filtrada y elimina ácido neto con el fosfato y el amonio. [[K7 s. 2216–2219]]</li>
<li>Un exceso de bases positivo indica un componente de alcalosis metabólica, y uno negativo, un componente de acidosis metabólica. [[K7 s. 2220]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/yogun/01d">← Trastornos del calcio, el fósforo y el magnesio</a><a href="#/dersler/yogun/02b">Siguiente: Acidemia: acidosis respiratoria y metabólica →</a></nav></section>`
  };
})();
