VERI.sorular = VERI.sorular || {};
VERI.sorular['far06c-1'] = {
  no: 1, kok: 'Áreas bajo la curva y volumen de distribución', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 65–67]]',
  onermeler: [
    {t:'El AUMC es el área bajo la curva de concentración–tiempo.', d:false, n:'Para el AUMC, en el eje vertical se coloca el producto de la concentración por el tiempo. [[K3 s. 65]]'},
    {t:'Dividir la dosis entre el AUC da el aclaramiento.', d:true, n:'El AUC es el cociente entre la dosis y el aclaramiento. [[K3 s. 65]]'},
    {t:'El volumen de distribución puede superar el agua corporal total.', d:true, n:'El volumen de distribución es un volumen aparente deducido de la concentración medida. [[K3 s. 66]]'},
    {t:'El volumen de distribución en el estado estacionario se calcula dividiendo el aclaramiento entre el TMR.', d:false, n:'Para el Vss se multiplican el aclaramiento y el tiempo medio de residencia. [[K3 s. 65]]'},
    {t:'La extrapolación desde la fase terminal subestima el volumen total cuando la distribución es marcada.', d:false, n:'Tener en cuenta solo la fase terminal puede llevar a sobrestimar el volumen. [[K3 s. 66–67]]'}
  ]
};
VERI.sorular['far06c-2'] = {
  no: 2, kok: 'Aclaramiento y capacidad metabólica', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 67–69]]',
  onermeler: [
    {t:'El aclaramiento de eliminación es el producto del volumen del compartimento central por k₁₀.', d:true, n:'Para calcular la pérdida de fármaco del sistema se utiliza el volumen V₁. [[K3 s. 67]]'},
    {t:'C₁₃ describe el paso del fármaco entre el primer y el tercer compartimento.', d:true, n:'C₁₃ es el aclaramiento entre estos dos compartimentos. [[K3 s. 67–68]]'},
    {t:'La velocidad a la que una enzima saturada metaboliza el sustrato aumenta en proporción a la concentración de sustrato.', d:false, n:'Cuando la enzima alcanza su capacidad máxima, el aumento de sustrato no incrementa la velocidad. [[K3 s. 68]]'},
    {t:'El metabolismo de la fenitoína puede saturarse en el extremo superior del intervalo normal.', d:true, n:'A este nivel, un pequeño aumento de la dosis puede provocar un gran aumento de la concentración. [[K3 s. 68]]'},
    {t:'En una infusión a velocidad constante, si la entrada supera la velocidad máxima de eliminación, la concentración sigue aumentando de forma lineal.', d:true, n:'Una vez superada la capacidad, la diferencia entre la entrada y la eliminación persiste. [[K3 s. 68–69]]'}
  ]
};
VERI.sorular['far06c-3'] = {
  no: 3, kok: 'Logaritmo, pendiente y semivida', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 70–73]]',
  onermeler: [
    {t:'log(w/z) es la suma de log w y log z.', d:false, n:'El logaritmo de un cociente es una diferencia y el logaritmo de un producto es una suma. [[K3 s. 70]]'},
    {t:'Para convertir el logaritmo natural a base diez, multiplicamos por ln 10.', d:false, n:'Al pasar a base diez, dividimos entre ln 10. [[K3 s. 71]]'},
    {t:'En un solo compartimento, la pendiente de la recta de ln C frente al tiempo es −k.', d:true, n:'En la ecuación ln C = ln C₀ − kt, el coeficiente de t es −k. [[K3 s. 72]]'},
    {t:'Cuando la concentración se reduce a la mitad, el producto de k por el tiempo transcurrido es ln 2.', d:true, n:'Como ln C − ln(C/2) = ln 2, se cumple k × t½ = ln 2. [[K3 s. 73]]'},
    {t:'En un solo compartimento, la semivida es más corta que la constante de tiempo.', d:true, n:'La t½ es aproximadamente 0,693 veces la constante de tiempo. [[K3 s. 73]]'}
  ]
};

(function () {
  const nav = [['alan','Áreas bajo la curva'],['hacim','Volumen de distribución'],['klirens','Aclaramiento'],['doyma','Saturación'],['log','Logaritmo'],['egim','Pendiente y tiempo'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  SAYFALAR['dersler/farmakoloji/06c'] = {
    grup:'dersler', eyebrow:'Farmacología · Parte 1 · Capítulo 6 · Lección 06c',
    baslik:'Modelos no compartimentales y medición de parámetros',
    lede:'El seguimiento de la concentración plasmática tras una dosis permite calcular el aclaramiento y el tiempo medio de residencia sin hacer suposiciones sobre los volúmenes en los que se distribuye el fármaco. [[K3 s. 65]]',
    html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad], i) => `<button type="button" data-scroll="a06c-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a06c-alan">
<h2>Dos áreas a partir de las mismas mediciones</h2>
<p class="intro">En el modelo no compartimental evaluamos la salida del fármaco del plasma mediante el área bajo la curva de concentración–tiempo (AUC). [[K3 s. 65]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué área medimos?</h3></div><div data-viz="a06c_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Curvas esquemáticas/cualitativas. [[K3 s. 65]]</p></div>
<ul class="ozet">
<li><b>Aclaramiento (Cl).</b> Como AUC = dosis / Cl, dividimos la dosis administrada entre el área medida. [[K3 s. 65]]</li>
<li><b>Tiempo medio de residencia (TMR).</b> La curva del primer momento se obtiene multiplicando, en cada medición, la concentración por el tiempo de esa medición. [[K3 s. 65]] Dividir el área de esta curva (AUMC) entre el AUC indica cuánto tiempo permanece el fármaco en el organismo. [[K3 s. 65]] El TMR es análogo a la constante de tiempo del modelo compartimental. [[K3 s. 65]]</li>
<li><b>Volumen de distribución en el estado estacionario (Vss).</b> Al multiplicar el aclaramiento por el tiempo medio de residencia obtenemos el volumen. [[K3 s. 65]] Si sustituimos las dos áreas, Vss = (dosis/AUC) × (AUMC/AUC) = dosis × AUMC / AUC². [[K3 s. 67]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a06c-hacim">
<h2>¿Cómo se estima el volumen de distribución?</h2>
<p class="intro">El volumen de distribución (Vd) es el volumen aparente que explica la concentración plasmática medida, no corresponde a un volumen fisiológico concreto y puede superar con mucho el agua corporal total. [[K3 s. 66]]</p>
<div class="viz"><div class="viz-head"><h3>Tres enfoques del volumen total</h3></div><div data-viz="a06c_hacim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Comparación esquemática/cualitativa de los métodos. [[K3 s. 66–67]]</p></div>
<p>El Vd, el aclaramiento y las constantes de tiempo sirven para comparar la persistencia de los fármacos en el organismo. [[K3 s. 66]] El Vd se expresa en litros o, según el peso, en L/kg. [[K3 s. 66]] El tamaño molecular, la liposolubilidad y la carga eléctrica influyen en la distribución del fármaco. [[K3 s. 66]]</p>
<div class="tbl-wrap"><table class="tbl a06c-tablo"><thead><tr><th>Fármaco</th><th>¿Qué explica el volumen de distribución?</th></tr></thead><tbody>
<tr><th>Propofol</th><td>Es muy soluble en lípidos y su Vd es de unos 250 L. [[K3 s. 66]]</td></tr>
<tr><th>Vecuronio y atracurio</th><td>Ambos son moléculas cargadas y su Vd es de unos 19 L y 11 L, respectivamente. [[K3 s. 66]]</td></tr>
<tr><th>Cloroquina</th><td>El Vd de este antipalúdico supera los 10 000 L. [[K3 s. 66]] La unión a los tejidos, sobre todo la retención intracelular, puede explicar volúmenes muy grandes. [[K3 s. 66]]</td></tr>
</tbody></table></div>
<p>En las enfermedades hepáticas y renales cambian los volúmenes relativos de los compartimentos líquidos y el Vd aumenta. [[K3 s. 66]]</p>
<h3>Distinga el volumen inicial del volumen total</h3>
<ul class="ozet">
<li><b>Modelo simple.</b> Al dividir la dosis inicial X entre la concentración plasmática inmediatamente después de la administración se obtiene Vd = X/C₀. [[K3 s. 66]]</li>
<li><b>Volumen central.</b> En un modelo multicompartimental, el fármaco se distribuye al principio en el volumen central. [[K3 s. 66]] El libro estima el volumen inicial como V<sub>inicial</sub> = X/A, a partir de la concentración A correspondiente a la intersección con el eje vertical de la fase rápida de distribución. [[K3 s. 66]]</li>
<li><b>Unión a proteínas.</b> En la comparación del libro, una unión elevada se asocia a un volumen central mayor. [[K3 s. 66]] El 98% del propofol está unido a proteínas, su volumen central es de unos 16 L y el volumen plasmático real, de unos 3 L. [[K3 s. 66]]</li>
</ul>
<p>El volumen de distribución total es la suma de los volúmenes del modelo. [[K3 s. 66]] En la figura, seleccione primero el método que usa una sola intersección y después los dos métodos que usan el área de la curva. [[K3 s. 66–67]]</p>
<ul class="ozet">
<li><b>Vextrap.</b> En el gráfico semilogarítmico, prolongue la recta terminal hasta el tiempo cero y halle la concentración (M) que corresponde a la intersección. [[K3 s. 66]] La intersección da ln M y el denominador del cálculo del volumen es M. [[K3 s. 66]] X/M representa solo la fase terminal y, sobre todo si la distribución es marcada, puede indicar un volumen total demasiado alto. [[K3 s. 66–67]]</li>
<li><b>Varea.</b> Divida el aclaramiento obtenido del AUC entre β en el modelo bicompartimental y entre γ en el tricompartimental. [[K3 s. 67]] Así, la inversa de la constante de tiempo terminal sustituye a la constante de velocidad media de salida del plasma. [[K3 s. 67]] Si la distribución y la redistribución son marcadas, β subestima esta velocidad y, por tanto, sobrestima el volumen. [[K3 s. 67]] En el modelo bicompartimental, el cálculo tiene dos formas equivalentes: Varea = Cl/β y Varea = X/(AUC × β). [[K3 s. 67]] Se calcula fácilmente a partir de datos experimentales y es una estimación mejor que Vextrap. [[K3 s. 67]]</li>
<li><b>Vss.</b> El cálculo no compartimental da una estimación del volumen independiente de la eliminación. [[K3 s. 67]] El orden de las estimaciones es Vextrap &gt; Varea &gt; Vss, y el Vss suele estar más cerca de Varea. [[K3 s. 67]]</li>
</ul>
<div class="note plain"><b>Nota del Atlas.</b> Al enumerar los parámetros, el libro llama «constantes de tiempo» a α, β y γ. Son las constantes de velocidad de las fases; las constantes de tiempo son sus inversas.</div>
</section>
<section class="wrap blk ders-sec" id="a06c-klirens">
<h2>¿Qué mide el aclaramiento?</h2>
<p class="intro">El aclaramiento es el volumen de plasma que, por unidad de tiempo, se considera totalmente libre del fármaco que contiene, y suele expresarse en mL/min. [[K3 s. 67]]</p>
<div class="viz"><div class="viz-head"><h3>Dos productos distintos, aclaramientos similares</h3></div><div data-viz="a06c_klirens"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En ambos fármacos, la longitud de la barra muestra el volumen plasmático equivalente en litros. [[K3 s. 67]]</p></div>
<ul class="ozet">
<li><b>Eliminación.</b> En un solo compartimento, el aclaramiento es el producto del Vd por la constante de velocidad de eliminación. [[K3 s. 67]] En varios compartimentos, la pérdida desde el sistema viene dada por V₁ × k₁₀. [[K3 s. 67]] En la práctica, el aclaramiento se calcula con frecuencia como dosis/AUC. [[K3 s. 67]]</li>
<li><b>Propofol.</b> Como k₁₀ ≈ 0,12, por unidad de tiempo se elimina la cantidad de fármaco contenida en aproximadamente una octava parte del volumen central. [[K3 s. 67]]</li>
<li><b>Remifentanilo.</b> En comparación con el propofol, el remifentanilo tiene un volumen central menor y una k₁₀ mayor. [[K3 s. 67]] Al reducirse el volumen central disminuye uno de los factores, mientras que al aumentar la constante de velocidad crece el otro. [[K3 s. 67]] El libro da como resultado del producto 5,1 × 0,5 aproximadamente «2,5 litros». [[K3 s. 67]]</li>
<li><b>Paso entre compartimentos.</b> C₁₂ es el aclaramiento entre el primer y el segundo compartimento, y C₁₃, entre el primero y el tercero. [[K3 s. 67–68]] Cuando los volúmenes son comparables, un aclaramiento intercompartimental mayor supone una distribución y una redistribución más rápidas. [[K3 s. 68]]</li>
</ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro escribe el aclaramiento del remifentanilo como «2,5 litros». En este ejemplo, la unidad correcta es L/min.</div>
</section>
<section class="wrap blk ders-sec" id="a06c-doyma">
<h2>Cuando se supera la capacidad de eliminación</h2>
<p class="intro">En el metabolismo, la enzima suele ser abundante en relación con el sustrato, de modo que la capacidad enzimática no limita la velocidad y la eliminación es de primer orden. [[K3 s. 68]]</p>
<div class="viz"><div class="viz-head"><h3>Observe la infusión a velocidad constante</h3></div><div data-viz="a06c_doyma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Curva esquemática/cualitativa de concentración–tiempo. [[K3 s. 68–69]]</p></div>
<p>Algunos procesos son de primer orden con dosis bajas y de orden cero con dosis más altas. [[K3 s. 68]] En la figura, al avanzar de A hacia B, el nivel plasmático aumenta cada vez más despacio. [[K3 s. 69]] Después de B, las enzimas hepáticas suelen trabajar a su capacidad máxima y la pendiente de la línea se mantiene constante. [[K3 s. 69]]</p><p>En la cinética de orden cero, también llamada cinética de saturación, la enzima trabaja a su capacidad máxima y la eliminación por unidad de tiempo permanece constante aunque aumente el sustrato. [[K3 s. 68]]</p>
<div class="tbl-wrap"><table class="tbl a06c-tablo"><thead><tr><th>Ejemplo</th><th>¿En qué condición?</th></tr></thead><tbody>
<tr><th>Etanol</th><td>Tras una ingesta moderada, el metabolismo se produce a una velocidad relativamente constante. [[K3 s. 68]] Un cofactor escaso en la vía de la alcohol deshidrogenasa limita la velocidad. [[K3 s. 68]]</td></tr>
<tr><th>Fenitoína</th><td>Su metabolismo puede saturarse en el extremo superior del intervalo normal. [[K3 s. 68]]</td></tr>
<tr><th>Tiopental</th><td>En una infusión prolongada, como en el tratamiento del estado epiléptico, su cinética pasa a orden cero. [[K3 s. 68]]</td></tr>
</tbody></table></div>
<ul class="ozet">
<li><b>Aumento de la dosis.</b> En el extremo superior del intervalo terapéutico, un pequeño aumento de la dosis puede elevar mucho el nivel plasmático y causar toxicidad. [[K3 s. 68]] Con la fenitoína debe vigilarse la concentración plasmática para evitar niveles tóxicos. [[K3 s. 68]]</li>
<li><b>Acumulación.</b> Si la velocidad de administración supera la eliminación máxima, no se alcanza el estado estacionario. [[K3 s. 68–69]] Mientras se siga administrando el fármaco, el nivel plasmático seguirá aumentando y la toxicidad puede ser mortal. [[K3 s. 68]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a06c-log">
<h2>Multiplicación, división y cambio de base con logaritmos</h2>
<p class="intro">El logaritmo en base diez es el exponente que obtenemos al escribir el número como una potencia de 10. [[K3 s. 70]]</p>
<div class="viz"><div class="viz-head"><h3>Dos operaciones con 13 y 257</h3></div><div data-viz="a06c_log"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los valores de logaritmos y antilogaritmos se dan con los redondeos del libro. [[K3 s. 69–70]]</p></div>
<p>Si w = 10<sup>x</sup> y z = 10<sup>y</sup>, entonces log w = x y log z = y. [[K3 s. 69]] Como log(wz) = x + y, al multiplicar sumamos los exponentes; como log(w/z) = x − y, al dividir los restamos. [[K3 s. 69–70]]</p>
<ul class="ozet">
<li><b>Lea la tabla.</b> En el ejemplo del libro, los logaritmos de los números de 1 a 9,999 se tabulan en el intervalo de 0 a 0,999. [[K3 s. 69]] Para el antilogaritmo, separe el exponente en una parte entera y una parte decimal positiva. [[K3 s. 69–70]]</li>
<li><b>Multiplicación.</b> Los logaritmos de 13 y 257 son aproximadamente 1,1139 y 2,4100. [[K3 s. 69]] Al sumarlos obtenemos 3,5239, pero este valor sigue siendo el exponente del producto. [[K3 s. 69]] Como 10<sup>3,5239</sup> = 10³ × 10<sup>0,5239</sup> y antilog(0,5239) ≈ 3,341, el resultado es 1000 × 3,341 = 3341. [[K3 s. 69–70]]</li>
<li><b>División.</b> La diferencia de los mismos dos logaritmos es 1,1139 − 2,4100 = −1,2961. [[K3 s. 70]] Como la tabla no contiene logaritmos negativos, separamos −1,2961 en la forma −2 + 0,7039. [[K3 s. 70]] Así escribimos 10<sup>−1,2961</sup> = 10<sup>−2</sup> × 10<sup>0,7039</sup> y buscamos en la tabla solo la parte decimal positiva. [[K3 s. 70]] Como antilog(0,7039) ≈ 5,057, el cociente es 0,01 × 5,057 ≈ 0,05057. [[K3 s. 70]] Una calculadora puede hacer la multiplicación y la división con más precisión que la tabla. [[K3 s. 70]]</li>
</ul>
<h3>Si cambia la base</h3>
<ul class="ozet">
<li><b>Lea el exponente.</b> Para 10⁻³, 10², 10⁴ y 10<sup>x</sup>, los valores de log son −3, 2, 4 y x, respectivamente. [[K3 s. 70]] Para e⁻², e⁴, e⁷ y e<sup>t</sup>, los valores de ln son −2, 4, 7 y t, por lo que ln(e<sup>−kt</sup>) = −kt. [[K3 s. 70]]</li>
<li><b>Lleve el exponente delante.</b> e⁴ es el producto de cuatro e, por lo que log(e⁴) es la suma de cuatro log e, es decir, 4 log e. [[K3 s. 71]] De forma análoga, ln(10<sup>y</sup>) = y ln 10. [[K3 s. 71]]</li>
<li><b>La misma C, dos representaciones.</b> En la igualdad C = e<sup>ln C</sup> = 10<sup>log C</sup>, al tomar el logaritmo natural de ambos lados se obtiene ln C = (log C) ln 10. [[K3 s. 71]] Como ln 10 ≈ 2,302, log C ≈ ln C / 2,302 ≈ 0,434 ln C. [[K3 s. 71]]</li>
<li><b>En sentido inverso.</b> Al tomar el logaritmo en base diez de la misma igualdad se obtiene log C = (ln C) log e. [[K3 s. 71–72]] Así, ln C = log C / log e y log e ≈ 0,434. [[K3 s. 72]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a06c-egim">
<h2>De la pendiente de la recta a la semivida</h2>
<p class="intro">En el modelo monocompartimental, elegir un eje logarítmico para la concentración convierte el descenso exponencial en una recta de la que podemos obtener k y C₀. [[K3 s. 72]]</p>
<div class="viz"><div class="viz-head"><h3>Cambie el eje vertical</h3></div><div data-viz="a06c_egim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Gráficos esquemáticos/cualitativos; las pendientes se dan en las ecuaciones. [[K3 s. 72]]</p></div>
<p>En la expresión C = C₀e<sup>−kt</sup>, como la base es e, el logaritmo natural facilita la operación. [[K3 s. 72]] El producto se convierte en suma y se obtiene ln C = ln C₀ + ln(e<sup>−kt</sup>) = ln C₀ − kt. [[K3 s. 72]] La intersección con el eje vertical es ln C₀ y la pendiente de la recta es −k. [[K3 s. 72]]</p><p>En base diez, al desarrollar el producto obtenemos log C = log C₀ + log(e<sup>−kt</sup>). [[K3 s. 72]] Como el último término es ln(e<sup>−kt</sup>)/2,302, resulta log C ≈ log C₀ − kt/2,302 ≈ log C₀ − 0,434kt. [[K3 s. 72]]</p>
<h3>¿Cuánto tarda la concentración en reducirse a la mitad?</h3>
<ol class="iskelet">
<li><b>Despeje el tiempo.</b> Resulta t = (ln C₀ − ln C)/k. [[K3 s. 73]]</li>
<li><b>Elija dos instantes.</b> Si se mide C en t₁ y C/2 en t₂, entonces t½ = t₂ − t₁. [[K3 s. 73]]</li>
<li><b>Calcule la diferencia.</b> El primer tiempo es (ln C₀ − ln C)/k y el segundo, (ln C₀ − ln(C/2))/k. [[K3 s. 73]] En la diferencia de ambos tiempos se anulan los términos ln C₀ y queda k × t½ = ln C − ln(C/2). [[K3 s. 73]]</li>
<li><b>Pase al cociente.</b> El lado derecho es ln[C/(C/2)] = ln 2 ≈ 0,693. [[K3 s. 73]] Como k = 1/τ, resulta t½ ≈ 0,693 τ; es decir, la semivida es más corta que la constante de tiempo. [[K3 s. 73]]</li>
</ol>
</section>
<section class="wrap blk ders-sec" id="a06c-p1">
<h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y compruebe su justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="far06c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far06c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far06c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a06c-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Ha medido las concentraciones plasmáticas a lo largo del tiempo tras una dosis conocida. ¿Cómo halla el aclaramiento, el tiempo medio de residencia y el volumen de distribución en el estado estacionario sin suponer un volumen de compartimento? ¿Cómo deduce la semivida en un descenso exponencial monocompartimental?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Represente C frente al tiempo, halle el AUC y calcule el aclaramiento dividiendo la dosis entre el AUC. [[K3 s. 65]]</li>
<li>Multiplique cada C por el tiempo t de la medición, represente el producto frente a t y halle el AUMC. [[K3 s. 65]]</li>
<li>AUMC/AUC es el tiempo medio de residencia del fármaco en el organismo. [[K3 s. 65]]</li>
<li>Multiplique el aclaramiento por este tiempo para obtener el Vss. [[K3 s. 65]]</li>
<li>Halle k a partir de la pendiente de la recta ln C–tiempo. [[K3 s. 72]] El tiempo que tarda la concentración en reducirse a la mitad es t½ = ln 2/k. [[K3 s. 73]]</li>
</ol>
<div class="note"><b>Dibuje.</b> En los gráficos C–t y (t × C)–t, sombree las áreas. [[K3 s. 65]] En un gráfico ln C–t aparte, señale los dos puntos que corresponden a C y C/2 y la diferencia de tiempo entre ellos. [[K3 s. 72–73]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Por qué Vextrap y Varea dan estimaciones distintas? [[K3 s. 66–67]]</li><li>¿Por qué los aclaramientos del propofol y del remifentanilo son similares? [[K3 s. 67]]</li><li>¿Cómo cambia la curva si la velocidad de infusión supera la capacidad de eliminación? [[K3 s. 68–69]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a06c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Dosis/AUC da el aclaramiento y AUMC/AUC, el tiempo medio de residencia. [[K3 s. 65]]</li>
<li>Vss = Cl × TMR es la menor de las tres estimaciones del volumen total. [[K3 s. 65–67]]</li>
<li>El aclaramiento que determina la pérdida desde el sistema es V₁ × k₁₀. [[K3 s. 67]]</li>
<li>Con eliminación saturada, si la entrada constante supera la eliminación, el nivel plasmático aumenta de forma lineal. [[K3 s. 68–69]]</li>
<li>En la recta ln C–tiempo, la pendiente es −k y la semivida es ln 2/k. [[K3 s. 72–73]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="06c"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/06b">← 06b · Modelos compartimentales</a><a href="#/dersler/farmakoloji/07a">Siguiente: 07a · Propofol, remifentanilo y TIVA manual →</a></nav>
</section>`
  };
})();
