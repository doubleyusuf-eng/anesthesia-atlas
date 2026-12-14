VERI.sorular = VERI.sorular || {};
VERI.sorular['fk27-1'] = {
  no: 1, kok: 'Números, escalas y funciones', kagit: 'Paper A · Física', kaynak: '[[K6 s. 426–432]]',
  onermeler: [
    {t:'Solo se cuentan como significativas las cifras que siguen a la coma.',d:false,n:'Las cifras significativas pueden encontrarse a ambos lados de la coma. [[K6 s. 426]]'},
    {t:'El número 0,333… puede escribirse como cociente de dos números enteros.',d:true,n:'Este decimal periódico es igual a la fracción 1/3. [[K6 s. 428]]'},
    {t:'En una solución con pH 7,1, la concentración de iones hidrógeno es aproximadamente la mitad que en una solución con pH 7,4.',d:false,n:'Como las concentraciones son de unos 80 y 40 nmol/L, respectivamente, la concentración de la primera solución es aproximadamente el doble. [[K6 s. 430]]'},
    {t:'La pendiente de una función lineal varía con x.',d:false,n:'A lo largo de una recta, la razón entre el cambio en y y el cambio en x es constante. [[K6 s. 431]]'},
    {t:'El grado del polinomio lo determina el término de mayor potencia cuyo coeficiente no es cero.',d:true,n:'En un polinomio de segundo grado, la potencia más alta es x². [[K6 s. 432]]'}
  ]
};
VERI.sorular['fk27-2'] = {
  no: 2, kok:'Ángulo, pendiente y área', kagit:'Paper A · Física', kaynak:'[[K6 s. 432–439]]',
  onermeler:[
    {t:'La hipotenusa es el lado opuesto al ángulo recto.',d:true,n:'El lado más largo del triángulo rectángulo se encuentra frente al ángulo de 90°. [[K6 s. 432]]'},
    {t:'El desfase entre el seno y el coseno es de π radianes.',d:false,n:'El desfase es de π/2 radianes, es decir, de 90°. [[K6 s. 435]]'},
    {t:'La derivada de una constante respecto a x es cero.',d:true,n:'El valor de la constante no cambia cuando x varía. [[K6 s. 436]]'},
    {t:'En la integral definida, la constante de integración desaparece del resultado.',d:true,n:'Al restar los valores en los límites superior e inferior, la misma constante se resta de sí misma. [[K6 s. 437–438]]'},
    {t:'En el gráfico flujo–tiempo, la pendiente de la región inspiratoria da el volumen inspirado.',d:false,n:'El volumen lo da la integral del flujo respecto al tiempo. [[K6 s. 439]]'}
  ]
};
VERI.sorular['fk27-3'] = {
  no:3, kok:'Cambio exponencial y eliminación', kagit:'Paper A · Física', kaynak:'[[K6 s. 440–444]]',
  onermeler:[
    {t:'En el interés simple, el interés del segundo año se aplica al saldo total al final del primer año.',d:false,n:'En el interés simple, cada año se toma como base la cantidad inicial. [[K6 s. 442]]'},
    {t:'Si el número de monedas se duplica en casillas sucesivas, el aumento es exponencial.',d:true,n:'Si la primera casilla tiene dos monedas, el número de monedas en la casilla n es 2ⁿ. [[K6 s. 440–441]]'},
    {t:'En la eliminación de primer orden, la velocidad de descenso de la concentración es proporcional a la concentración plasmática en ese momento.',d:true,n:'A medida que la concentración desciende, la cantidad eliminada por unidad de tiempo disminuye. [[K6 s. 443]]'},
    {t:'Cuando la constante de eliminación es mayor, la concentración desciende más deprisa.',d:true,n:'Una constante de eliminación mayor corresponde a una disminución más rápida con la misma concentración. [[K6 s. 443–444]]'},
    {t:'Tras una semivida queda el 50% de la concentración que había al inicio de ese intervalo.',d:true,n:'La semivida es el tiempo que tarda la concentración en reducirse a la mitad. [[K6 s. 444]]'}
  ]
};

(() => {
  const nav = [['temel','Números'],['log','Logaritmo y pH'],['fonk','Funciones'],['ucgen','Triángulo rectángulo'],['dalga','Radián y fase'],['kalk','Derivada e integral'],['araba','Velocidad y recorrido'],['solunum','Flujo y volumen'],['buyume','Crecimiento exponencial'],['azalma','Decaimiento exponencial'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const figure = (name,title,foot) => `<div class="viz"><div class="viz-head"><h3>${title}</h3></div><div data-viz="fk27_${name}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${foot}</p></div>`;
  SAYFALAR['dersler/fizik/27'] = {
    grup:'dersler', eyebrow:'Física · Capítulo 27', baslik:'Conceptos matemáticos básicos: funciones, cálculo, crecimiento y decaimiento exponenciales',
    lede:'La altura, la pendiente y el área bajo la curva de flujo del ventilador responden a tres preguntas distintas. [[K6 s. 439]]',
    html:`<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad])=>`<button type="button" data-scroll="fk27-${id}">${ad}</button>`).join('')}</nav>
<div class="fk27-ders">
<section class="wrap blk ders-sec" id="fk27-temel">
<h2>¿Cómo escribir un número?</h2>
<p class="intro">Podemos expresar la misma magnitud como fracción, en notación decimal o con potencias de diez. [[K6 s. 426–428]]</p>
${figure('kesir','¿Dónde cae un tercio en la recta numérica?','Amplíe en la fila siguiente el intervalo de una décima resaltado. [[K6 s. 426–428]]')}
<h3>De la fracción a la cifra significativa</h3>
<ul><li><b>Fracción.</b> El denominador indica en cuántas partes iguales dividimos el todo y el numerador, cuántas de ellas tomamos. [[K6 s. 426–428]] Por ejemplo, 12,5% = 0,125 = 1/8. [[K6 s. 426]]</li>
<li><b>Decimal periódico.</b> Cuando la misma cifra se repite indefinidamente, podemos poner un punto sobre ella: 1/3 = 0,3̇. [[K6 s. 428]]</li>
<li><b>Número irracional.</b> No puede expresarse como fracción de dos números enteros y su desarrollo decimal no termina. [[K6 s. 428]] Lo redondeamos a la cifra que vayamos a usar en el cálculo: √2 ≈ 1,414. [[K6 s. 428]]</li>
<li><b>Redondeo.</b> El número de cifras decimales indica los dígitos después de la coma; el número de cifras significativas indica el total de dígitos significativos a ambos lados de la coma. [[K6 s. 426]] Por ejemplo, con cuatro cifras significativas, 2,4936 → 2,494 y 24,9357 → 24,94. [[K6 s. 426]]</li></ul>
<p>En la figura, el paso de una parte a dos partes es la operación 1/3 + 1/3 = 2/3. [[K6 s. 426–428]] Como el número de partes iguales en que se divide el todo no cambia, el denominador se mantiene al sumar. [[K6 s. 426–428]] Al sumar o restar fracciones con distinto denominador, exprese primero ambas con partes del mismo tamaño. [[K6 s. 426–428]]</p>
<div class="fk27-hesap"><b>Dos redondeos del mismo número</b><p>Si redondea el valor 1,414 de √2 a dos cifras decimales, obtiene 1,41; si lo redondea a dos cifras significativas, obtiene 1,4. [[K6 s. 426–428]] En la primera operación se conservan dos dígitos a la derecha de la coma; en la segunda, dos dígitos en total a partir de la primera cifra significativa de la izquierda. [[K6 s. 426–428]]</p></div>
<h3>La escritura abreviada del álgebra</h3>
<p>Cuando las magnitudes desconocidas se representan con letras como <i>x</i> e <i>y</i> o con letras griegas, la misma ley puede escribirse para valores variables. [[K6 s. 426]] La tensión <i>V</i>, la corriente <i>I</i> y la temperatura <i>T</i> son variables; la velocidad de la luz <i>c</i> y la constante gravitacional <i>G</i> son constantes. [[K6 s. 427]] Los símbolos de las variables y de las constantes se escriben en cursiva. [[K6 s. 427]]</p>
<ul><li>Para no confundir el signo de multiplicación con la incógnita <i>x</i>, en lugar de <i>a</i> × <i>b</i> puede escribirse <i>ab</i> o <i>a</i>·<i>b</i>. [[K6 s. 427]]</li>
<li>La multiplicación y la división tienen prioridad sobre la suma y la resta. [[K6 s. 427]] Por ejemplo, en <i>a</i> + <i>bc</i> se calcula primero el producto, y en (<i>a</i> + <i>b</i>)<i>c</i>, primero la suma entre paréntesis. [[K6 s. 427]]</li>
<li>El signo más delante de un número positivo suele omitirse, y delante del número negativo va el signo menos. [[K6 s. 427]] El producto de dos factores negativos es positivo; el de un factor positivo y otro negativo es negativo. [[K6 s. 427]]</li></ul>
<div class="fk27-hesap"><b>Notación científica</b><p>En la forma <i>a</i> × 10<sup><i>b</i></sup>, <i>a</i> es el coeficiente y <i>b</i>, el exponente de 10. [[K6 s. 428]] El coeficiente suele elegirse entre 1 y 10 y se redondea a tres o, como máximo, cuatro cifras significativas. [[K6 s. 428]]</p><p>Si un número positivo es menor que 1, el exponente en esta notación es negativo. [[K6 s. 428–429]] Por ejemplo, 4 750 000 = 4,75 × 10⁶ y 0,000028 = 2,8 × 10<sup>−5</sup>. [[K6 s. 428]] 10⁶ es un millón, 10³ es mil, 10⁰ = 1, 10<sup>−1</sup> = 0,1 y 10<sup>−2</sup> = 0,01. [[K6 s. 429]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk27-log">
<h2>Logaritmo y escala de pH</h2>
<p class="intro">El logaritmo responde a la pregunta: «¿A qué potencia debo elevar la base para obtener este número?». [[K6 s. 429]]</p>
${figure('ph','¿Qué cambia cuando el pH baja de 7,4 a 7,1?','Seleccione un punto de la tabla y compárelo con la referencia de pH 7,4. [[K6 s. 430]]')}
<p>Si <i>b</i><sup><i>y</i></sup> = <i>x</i>, entonces log<sub><i>b</i></sub>(<i>x</i>) = <i>y</i>. [[K6 s. 429]] Dos bases habituales son 10 y el número de Euler <i>e</i>: «log» suele indicar la base 10 y «ln», el logaritmo natural. [[K6 s. 429]] Por ejemplo, log 100 000 = 5, log 236 = 2,373 (10<sup>2,373</sup> = 236) y ln 7,839 = 2 (<i>e</i>² = 7,839). [[K6 s. 429]]</p>
<p>Puede comprobarlo sustituyendo la base y el resultado: log<sub>10</sub>(1) = 0 porque 10⁰ = 1; ln(<i>e</i>) = 1 porque <i>e</i>¹ = <i>e</i>. [[K6 s. 428–429]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro escribe 2,7818 para <i>e</i>; el valor aproximado correcto es 2,71828. [[K6 s. 429]]</div>
<p>El logaritmo facilita el cálculo con números grandes. [[K6 s. 429–430]] Antes de las calculadoras de bolsillo, para multiplicar y dividir se usaban tablas de logaritmos o la regla de cálculo. [[K6 s. 429–430]] En la época del programa Apolo, los ingenieros de la NASA y los equipos de control de la misión también usaban reglas de cálculo. [[K6 s. 429–430]]</p>
<ul><li>Logaritmo de un producto: log(<i>ab</i>) = log <i>a</i> + log <i>b</i>. [[K6 s. 429–430]]</li>
<li>Logaritmo de un cociente: log(<i>a</i>/<i>b</i>) = log <i>a</i> − log <i>b</i>. [[K6 s. 429–430]]</li>
<li>Logaritmo de una potencia: log(<i>a</i><sup><i>n</i></sup>) = <i>n</i> log <i>a</i>; estas reglas también valen para los logaritmos naturales con la misma base. [[K6 s. 429–430]]</li></ul>
<div class="fk27-hesap"><b>Multiplicar con logaritmos</b><p>Escriba los valores 100 y 1 000 de la tabla como potencias de diez: 10² × 10³ = 10⁵. [[K6 s. 428–430]] Para hacer el mismo cálculo con logaritmos, se suman 2 y 3 y después se eleva la base a esa suma. [[K6 s. 429–430]] En la división 1 000/100, como la diferencia de exponentes es 3 − 2 = 1, el resultado es 10¹. [[K6 s. 429–430]]</p></div>
<p>Como la concentración de iones hidrógeno abarca un intervalo muy amplio, el pH se expresa en escala logarítmica: pH = −log<sub>10</sub>[H⁺] (valor numérico de la concentración en mol/L). [[K6 s. 430]] Por eso, al interpretar una diferencia de pH nos fijamos en la razón entre concentraciones. [[K6 s. 430]]</p>
<table class="tbl"><thead><tr><th>pH</th><th>[H⁺] (nmol/L)</th></tr></thead><tbody>${[['3','1 000 000'],['6','1 000'],['7','100'],['7,1','80'],['7,4','40'],['7,7','20'],['8','10'],['9','1']].map(([p,h])=>`<tr><td>${p}</td><td>${h} [[K6 s. 430]]</td></tr>`).join('')}</tbody></table>
<p>Al leer la tabla de arriba abajo, se ve que al pasar de pH 6 a 7 la concentración baja de 1 000 a 100 nmol/L. [[K6 s. 430]] El mismo paso de una unidad, de pH 8 a 9, reduce la concentración de 10 a 1 nmol/L. [[K6 s. 430]] En las dos transiciones las diferencias absolutas de concentración son distintas, pero la proporción de descenso respecto al valor inicial es la misma. [[K6 s. 430]]</p>
<div class="fk27-hesap"><b>Lea la razón de concentraciones</b><p>Divida los valores redondeados para pH 7,1 y 7,4: 80/40 = 2. [[K6 s. 430]] Aunque la diferencia de pH es de solo 0,3, la solución con menor pH contiene aproximadamente el doble de H⁺. [[K6 s. 430]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk27-fonk">
<h2>La forma y la pendiente de una función</h2>
<p class="intro">Una función relaciona el valor de una o varias variables independientes con un resultado: <i>y</i> = <i>f</i>(<i>x</i>); <i>y</i> es la variable dependiente y <i>x</i>, la independiente. [[K6 s. 430–431]]</p>
${figure('egim','¿Cómo cambia la pendiente cuando los dos puntos se acercan?','El esquema compara dos polinomios cuyos coeficientes se toman como unidad. [[K6 s. 431–432]]')}
<div class="fk27-hesap"><b>Compare pasos iguales</b><p>En la figura, para <i>x</i> = 0, 1 y 2, las salidas de la recta <i>y</i> = <i>x</i> son 0, 1 y 2. [[K6 s. 431]] Las mismas entradas dan 0, 1 y 4 en la parábola <i>y</i> = <i>x</i>². [[K6 s. 432]] El segundo paso horizontal también es de una unidad, pero en la parábola el cambio vertical correspondiente ha subido a tres unidades. [[K6 s. 431–432]]</p></div>
<ul><li><b>Una entrada.</b> El área del círculo <i>A</i> = π<i>r</i>² depende solo del radio; si el radio se duplica, el área se multiplica por cuatro. [[K6 s. 431]]</li>
<li><b>Dos entradas.</b> El índice de masa corporal es la masa (kg) dividida por el cuadrado de la estatura (m); su unidad es kg/m². [[K6 s. 431]]</li>
<li><b>Recta.</b> En la ecuación <i>y</i> = <i>mx</i> + <i>c</i>, <i>c</i> es el valor obtenido cuando <i>x</i> es cero y <i>m</i> es la pendiente Δ<i>y</i>/Δ<i>x</i>. [[K6 s. 431]] Demos el mismo paso horizontal en cualquier punto de la recta: el cambio vertical es el mismo. [[K6 s. 431]]</li>
<li><b>Polinomio.</b> En la expresión <i>ax</i>² + <i>bx</i> + <i>c</i>, <i>a</i>, <i>b</i> y <i>c</i> son los coeficientes. [[K6 s. 432]] Los polinomios de grado superior incluyen además potencias enteras mayores de <i>x</i>. [[K6 s. 432]] El grado lo determina el mayor exponente entre los términos con coeficiente distinto de cero: la recta es de primer grado y la parábola, de segundo. [[K6 s. 431–432]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk27-ucgen">
<h2>¿Qué lado es cuál en el triángulo rectángulo?</h2>
<p class="intro">La trigonometría, sistematizada en la antigua Grecia, relaciona las longitudes de los lados con los ángulos; se usa en mecánica, ondas y movimiento armónico simple. [[K6 s. 432]]</p>
${figure('ucgen','Observe el área de los tres cuadrados al variar el ángulo','La hipotenusa es el lado más largo, opuesto al ángulo de 90°. [[K6 s. 432]]')}
<p>Primero elija el ángulo θ: el cateto opuesto es el que está frente a él, y el cateto adyacente forma ese ángulo junto con la hipotenusa. [[K6 s. 432–433]] Si agranda el triángulo conservando el ángulo, la razón entre los lados no cambia. [[K6 s. 433]]</p>
<table class="tbl"><thead><tr><th>Función</th><th>Razón de lados</th></tr></thead><tbody><tr><td>sin θ</td><td>Opuesto / hipotenusa [[K6 s. 433]]</td></tr><tr><td>cos θ</td><td>Adyacente / hipotenusa [[K6 s. 433]]</td></tr><tr><td>tan θ</td><td>Opuesto / adyacente [[K6 s. 433]]</td></tr></tbody></table>
<p>Los nombres de adyacente y opuesto dependen del ángulo elegido. [[K6 s. 432–433]] Si en la figura considera el otro ángulo agudo en lugar de θ, los catetos opuesto y adyacente se intercambian y la hipotenusa sigue siendo la misma. [[K6 s. 432–433]] Por eso el seno de un ángulo es igual al coseno del otro ángulo agudo. [[K6 s. 433]]</p>
<p><b>SOH–CAH–TOA</b> reúne las iniciales de seno–opuesto–hipotenusa, coseno–adyacente–hipotenusa y tangente–opuesto–adyacente, respectivamente. [[K6 s. 433]] Según el teorema de Pitágoras, el cuadrado de la hipotenusa es la suma de los cuadrados de los dos catetos. [[K6 s. 433]] Si divide cada término por el cuadrado de la hipotenusa, obtiene sin²θ + cos²θ = 1. [[K6 s. 433–435]]</p></section>
<section class="wrap blk ders-sec" id="fk27-dalga">
<h2>Del círculo a la onda: radián y fase</h2>
<p class="intro">Expresar en radianes el ángulo que avanza sobre una circunferencia facilita los cálculos de círculos y ondas. [[K6 s. 434]]</p>
${figure('dalga','Del movimiento circular al seno y al coseno','La proyección vertical en la circunferencia da el seno y la horizontal, el coseno. Entre los picos hay un cuarto de ciclo. [[K6 s. 434–435]]')}
<p>La razón entre la circunferencia y el diámetro es π = 3,14159265359 (12 cifras significativas); π no puede escribirse como cociente de dos números enteros. [[K6 s. 433–434]] Con radio <i>r</i>, la circunferencia es 2π<i>r</i> y el área, π<i>r</i>². [[K6 s. 431]] [[K6 s. 433–434]]</p>
<p>Un radián es el ángulo central que abarca un arco de longitud igual al radio; con tres cifras significativas equivale a 57,3°. [[K6 s. 434]] Una vuelta completa son 2π radianes (360°), media vuelta, π radianes (180°) y un cuarto de vuelta, π/2 radianes (90°). [[K6 s. 434–435]] Aunque los valores en radianes a menudo no son números enteros, en las gráficas de ondas, de movimiento circular y de fase el ángulo se da en esta unidad. [[K6 s. 434]]</p>
<p>Las ondas que se propagan en el espacio pueden describirse con la función seno. [[K6 s. 432]] El pico del coseno llega π/2 radianes antes que el del seno: cos θ = sin(θ + π/2). [[K6 s. 434–435]] Para dos ángulos independientes, las fórmulas de adición simplifican expresiones más complejas. [[K6 s. 435]]</p>
<div class="fk27-hesap"><b>Lea la fase en el gráfico</b><p>Lleve el control deslizante primero a cero y después a π/2. [[K6 s. 434–435]] En la primera posición el seno es cero y el coseno es uno; en la segunda, el seno es uno y el coseno es cero. [[K6 s. 434–435]] Así puede leer directamente a qué distancia horizontal el seno alcanza el valor inicial del coseno. [[K6 s. 434–435]]</p></div>
<ul><li>sin²θ + cos²θ = 1; tan θ = sin θ/cos θ; sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ. [[K6 s. 435]]</li><li>sin(α ± β) = sin α cos β ± cos α sin β. [[K6 s. 435]]</li><li>cos(α ± β) = cos α cos β ∓ sin α sin β. [[K6 s. 435]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> En el desarrollo de cos(θ ± φ), el libro escribe ± en el segundo término; lo correcto es ∓. [[K6 s. 435]]</div></section>
<section class="wrap blk ders-sec" id="fk27-kalk">
<h2>Cálculo: la pendiente en un punto, el área en un intervalo</h2>
<p class="intro">La derivada da la tasa de cambio instantánea de una magnitud respecto a otra, y la integral definida, el área con signo que se acumula bajo la curva entre dos límites. [[K6 s. 435–437]]</p>
${figure('integral','¿Cómo cambia la estimación del área al estrechar las franjas?','Elija el extremo izquierdo, el punto medio o el extremo derecho. Compare las estimaciones del área aumentando el número de franjas. [[K6 s. 437]]')}
<p>La necesidad de explicar sistemas en movimiento, como una manzana que cae o la Luna que gira alrededor de la Tierra, llevó a Newton al cálculo de cambios infinitamente pequeños. [[K6 s. 435]] Newton y el filósofo y matemático alemán Leibniz discutieron sobre la prioridad en el cálculo; la notación diferencial que se usa hoy es de Leibniz. [[K6 s. 435]]</p>
<h3>De la pendiente entre dos puntos a la tangente</h3>
<p>Para dos puntos, al dividir la diferencia vertical por la horizontal obtenemos la pendiente media Δ<i>y</i>/Δ<i>x</i>. [[K6 s. 436]] A medida que acercamos los puntos sobre la curva, tanto Δ<i>x</i> como Δ<i>y</i> disminuyen; el límite de su cociente es la pendiente de la tangente en ese punto. [[K6 s. 436]] Esta derivada se representa con <i>dy</i>/<i>dx</i> o <i>f</i>′(<i>x</i>). [[K6 s. 436]]</p>
<ul><li><b>Regla de la potencia.</b> La derivada del término <i>ax</i><sup><i>n</i></sup> es <i>anx</i><sup><i>n</i>−1</sup>. [[K6 s. 436]] Se multiplica el coeficiente por el exponente original y se resta uno al exponente. [[K6 s. 436]]</li>
<li><b>Polinomio.</b> Para <i>ax</i>² + <i>bx</i> + <i>c</i> el resultado es 2<i>ax</i> + <i>b</i>; en el término lineal <i>x</i>⁰ = 1 y la derivada de la constante es cero. [[K6 s. 432]] [[K6 s. 436]] Ejemplos del libro: <i>d</i>(<i>x</i>² + 3)/<i>dx</i> = 2<i>x</i>, <i>d</i>(2<i>x</i>³ + 7<i>x</i>)/<i>dx</i> = 6<i>x</i>² + 7. [[K6 s. 436]]</li>
<li><b>Otras derivadas.</b> Cuando el ángulo se da en radianes, la derivada de sin <i>x</i> es cos <i>x</i> y la de cos <i>x</i> es −sin <i>x</i>. [[K6 s. 437]] <i>e</i><sup><i>x</i></sup> es su propia derivada; la derivada de ln <i>x</i> es 1/<i>x</i>. [[K6 s. 437]]</li></ul>
<div class="fk27-hesap"><b>Distinga el cambio medio del cambio instantáneo</b><p>En la curva <i>y</i> = <i>x</i>², la pendiente media entre 1 y 2 es (4 − 1)/(2 − 1) = 3. [[K6 s. 432]] [[K6 s. 436]] Sin embargo, como la derivada es 2<i>x</i>, la pendiente de la tangente al inicio del mismo intervalo es 2 y al final, 4. [[K6 s. 436]]</p></div>
<h3>Calcule el área acumulada</h3>
<p>El área de una franja fina de anchura <i>dx</i> y altura <i>f</i>(<i>x</i>) es <i>f</i>(<i>x</i>) <i>dx</i>. [[K6 s. 437]] Cuando las franjas se hacen infinitamente finas, la suma de sus áreas tiende a la integral ∫ <i>f</i>(<i>x</i>) <i>dx</i>. [[K6 s. 437]]</p>
<p>Si en la figura se elige una sola franja, el punto medio es <i>x</i> = ½; la altura del rectángulo es (½)² y la anchura, 1, de modo que la estimación del área es ¼. [[K6 s. 436–437]] Al estrechar las franjas, la suma refleja mejor cómo varía la altura en cada intervalo. [[K6 s. 437]]</p>
<p>La integral es la operación inversa de la derivada: si <i>F</i>′ = <i>f</i>, la integral indefinida es <i>F</i>(<i>x</i>) + <i>C</i>; <i>C</i> es la constante de integración. [[K6 s. 437]] Aplique la regla de la potencia a la inversa: para <i>n</i> ≠ −1, ∫ <i>ax</i><sup><i>n</i></sup> <i>dx</i> = <i>ax</i><sup><i>n</i>+1</sup>/(<i>n</i> + 1) + <i>C</i>. [[K6 s. 436–437]] Así, la integral de la constante <i>a</i> es <i>ax</i> + <i>C</i>. [[K6 s. 437]]</p>
<div class="fk27-hesap"><b>Área entre dos límites</b><p>∫<sub>x₁</sub><sup>x₂</sup> <i>f</i>(<i>x</i>) <i>dx</i> = <i>F</i>(<i>x</i>₂) − <i>F</i>(<i>x</i>₁); la constante <i>C</i> desaparece al restar. [[K6 s. 437–438]] Para <i>x</i>² de la figura, el área de 0 a 1 es [<i>x</i>³/3]₀¹ = 1/3. [[K6 s. 436–437]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-araba">
<h2>Ejemplo resuelto: de la velocidad a la aceleración y al recorrido</h2>
<p class="intro">Un vehículo parado en una carretera recta acelera, mantiene un tiempo su velocidad máxima y después frena hasta detenerse. [[K6 s. 438]]</p>
${figure('araba','¿En qué fase recorre el vehículo más distancia?','En el esquema, la duración de cada fase se escala a una unidad y la velocidad máxima, también a una unidad. [[K6 s. 438]]')}
<div class="fk27-hesap"><b>Divida el gráfico en tres partes</b>
<p>La derivada de la velocidad respecto al tiempo es la aceleración: <i>a</i> = <i>dv</i>/<i>dt</i>. [[K6 s. 438]] Como la primera recta asciende, la aceleración es positiva; en el tramo horizontal es cero y durante el frenado es negativa. [[K6 s. 438]]</p>
<p>El recorrido entre <i>t</i>₁ y <i>t</i>₂ es la integral de la velocidad respecto al tiempo. [[K6 s. 438]] En la figura, sume a las áreas triangulares de la aceleración y del frenado el área rectangular de la fase de velocidad constante: recorrido = <i>v</i><sub>máx</sub> × (duración de la aceleración/2 + duración de la velocidad constante + duración del frenado/2). [[K6 s. 438]]</p>
<p>En las unidades relativas del esquema, el recorrido total es ½ + 1 + ½ = 2; en el tramo horizontal, aunque la aceleración es cero, el vehículo sigue avanzando. [[K6 s. 438]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-solunum">
<h2>Medición clínica: el volumen corriente a partir de la curva de flujo</h2>
<p class="intro">Para hallar el cambio de volumen entre dos instantes del ciclo ventilatorio, integre el flujo respecto al tiempo en ese intervalo. [[K6 s. 439]]</p>
${figure('solunum','Siga el área con signo a lo largo de la respiración','La curva sinusoidal ilustra un posible patrón de flujo en ejes con unidades relativas; no representa los valores medidos de la figura del libro. [[K6 s. 434]] [[K6 s. 439]]')}
<ul><li><b>Altura.</b> El valor vertical en el instante elegido es el flujo <i>Q</i>; el flujo es la derivada del volumen respecto al tiempo: <i>Q</i> = <i>dV</i>/<i>dt</i>. [[K6 s. 439]]</li>
<li><b>Pendiente.</b> Al comienzo de la inspiración la pendiente es positiva porque el flujo aumenta; tras pasar el pico, mientras el flujo sigue en sentido inspiratorio, se frena y la pendiente se vuelve negativa. [[K6 s. 439]]</li>
<li><b>Área.</b> Desde el inicio hasta el cambio de fase, ∫ <i>Q dt</i> da el volumen inspirado; desde el cambio hasta el final, la magnitud del área por debajo de cero es el volumen espirado. [[K6 s. 439]] Dividiendo la curva en rectángulos finos, estos volúmenes también pueden calcularse con flujos no lineales. [[K6 s. 437]] [[K6 s. 439]]</li></ul>
<div class="fk27-hesap"><b>Interprete el pico de la inspiración</b><p>En el pico del flujo la tangente es horizontal; en ese instante la tasa de cambio del flujo respecto al tiempo es cero. [[K6 s. 435–436]] [[K6 s. 439]] El flujo en sí, en cambio, es positivo, y la fina franja de tiempo situada justo a la derecha del pico sigue sumando un área positiva al volumen inspirado total. [[K6 s. 437]] [[K6 s. 439]]</p></div>
<p>En el ejemplo del libro, las magnitudes de las áreas inspiratoria y espiratoria son aproximadamente iguales; por tanto, los volúmenes inspirado y espirado son muy parecidos. [[K6 s. 439]]</p></section>
<section class="wrap blk ders-sec" id="fk27-buyume">
<h2>Crecimiento exponencial: de qué depende el aumento</h2>
<p class="intro">En el crecimiento exponencial, la cantidad añadida es proporcional a la cantidad existente; a medida que la magnitud crece, también aumenta lo que se añade por unidad de tiempo. [[K6 s. 439–440]]</p>
${figure('faiz','¿Sobre qué importe se calcula el interés en el segundo año?','Compare los saldos de los años completos. En la vista de acumulación, la altura de cada escalón es el interés añadido ese año. [[K6 s. 442]]')}
<div class="fk27-hesap"><b>El tablero de ajedrez</b><p>Ponga dos monedas en la primera casilla y duplique el número en cada casilla: 2, 4, 8, 16, 32, 64, 128… [[K6 s. 440]] Como el número de monedas en la casilla <i>n</i> es <i>x</i> = 2<sup><i>n</i></sup>, solo en la casilla 64 hay aproximadamente 1,8 × 10<sup>19</sup> monedas. [[K6 s. 440–441]] Si se apilaran estas monedas, cada una de 2 mm de grosor, la altura superaría la mitad de la distancia a Alfa Centauri. [[K6 s. 441–442]]</p></div>
<p>Fíjese en las monedas que se añaden al avanzar una casilla en el tablero: al pasar de dos monedas a cuatro se añaden dos, y al pasar de cuatro a ocho, cuatro. [[K6 s. 440]] La razón de aumento respecto a la casilla anterior se mantiene, mientras que el aumento absoluto crece. [[K6 s. 440–441]] La forma general es <i>x</i>(<i>t</i>) = <i>a</i>·<i>b</i><sup><i>t</i>/τ</sup>: <i>a</i> es el valor inicial, <i>b</i> el factor de crecimiento positivo, <i>t</i> el tiempo y τ el tiempo en que <i>x</i> se multiplica por <i>b</i> (constante de tiempo). [[K6 s. 440]]</p>
<p>En el interés simple, la ganancia anual se calcula sobre el dinero depositado inicialmente; en el interés compuesto, sobre el saldo final del año anterior. [[K6 s. 442]] Con 100 £ y un interés anual del 10%, ambos métodos dan 10 £ el primer año. [[K6 s. 442]] En el segundo año, la base del interés simple sigue siendo 100 £ y la del compuesto, 110 £. [[K6 s. 442]]</p>
<table class="tbl"><thead><tr><th>Final del año</th><th>Interés simple (£)</th><th>Interés compuesto (£)</th></tr></thead><tbody>${[['0','100','100'],['1','110','110'],['2','120','121'],['3','130','133,10'],['4','140','146,41'],['5','150','161,05'],['10','200','259,37']].map(([y,a,b])=>`<tr><td>${y}</td><td>${a}</td><td>${b} [[K6 s. 442]]</td></tr>`).join('')}</tbody></table>
<p>En el interés simple, el saldo al final de <i>n</i> años puede escribirse como 100 + 10<i>n</i>. [[K6 s. 442]] En el compuesto, cada año el saldo anterior se multiplica por 1,10; el saldo en ese mismo punto es 100 × 1,10<sup><i>n</i></sup>. [[K6 s. 442]] El segundo año de la tabla muestra esta diferencia: con el primer método se obtienen 110 + 10 = 120 £ y con el segundo, 110 × 1,10 = 121 £. [[K6 s. 442]]</p>
<div class="fk27-hesap"><b>Aplique el mismo cálculo al aumento horario de bacterias</b><p>Para 100 000 bacterias que aumentan un 10% cada hora en un medio adecuado, piense en una hora en lugar de un año y en 1 000 bacterias en lugar de cada 1 £. [[K6 s. 442]] Entre los dos saldos del décimo año hay una diferencia de unas 60 £; para el número de bacterias usamos la columna del interés compuesto. [[K6 s. 442]] Al cabo de diez horas se obtienen 100 000 × 1,10<sup>10</sup> ≈ 260 000 bacterias. [[K6 s. 442]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-azalma">
<h2>Decaimiento exponencial: ¿por qué primero deprisa y luego despacio?</h2>
<p class="intro">En el decaimiento exponencial, en intervalos de tiempo iguales se pierde la misma proporción de la cantidad restante. [[K6 s. 443]]</p>
${figure('azalma','¿Cómo cambian el volumen y el caudal en la bañera que se vacía?','La bañera muestra el modelo del libro en el que el caudal es proporcional al volumen restante. En el gráfico, el volumen está escalado respecto al inicial. [[K6 s. 443–444]]')}
<p>En el modelo de la bañera del libro, a medida que el agua disminuye, la columna de agua sobre el desagüe baja, la presión cae y la salida se enlentece. [[K6 s. 442–443]] En el modelo, el caudal de salida es proporcional al volumen de agua restante. [[K6 s. 443]] La forma general es <i>x</i>(<i>t</i>) = <i>a</i>·<i>e</i><sup>−<i>t</i>/τ</sup>: <i>a</i> es el valor inicial y τ el tiempo en que <i>x</i> disminuye en un factor <i>e</i> (constante de tiempo). [[K6 s. 443]]</p>
<div class="fk27-hesap"><b>Eliminación de fármacos por cinética de primer orden</b><p>Si la concentración plasmática es <i>C</i>, la concentración inicial <i>C</i>₀ y la constante de eliminación <i>k</i> (<i>k</i><sub>e</sub> en el libro), entonces <i>C</i> = <i>C</i>₀ <i>e</i><sup>−<i>kt</i></sup>; la velocidad de descenso es directamente proporcional a la concentración plasmática. [[K6 s. 443–444]] Al principio, con la concentración alta, el descenso absoluto es más rápido; cuando la concentración se acerca a cero, la curva se aplana. [[K6 s. 443]]</p>
<p>Compare en el control deslizante dos semividas consecutivas: en la primera se pasa del 100% al 50% del valor inicial y en la segunda, del 50% al 25%. [[K6 s. 443–444]] Aunque la duración de los dos intervalos es igual, la pérdida expresada como porcentaje de la concentración inicial es primero de 50 y luego de 25 puntos porcentuales. [[K6 s. 443–444]]</p>
<p>El producto <i>kt</i> del exponente es adimensional; si cambia la unidad de tiempo, <i>k</i> se expresa en la inversa de la misma unidad de tiempo. [[K6 s. 443–444]] Al poner <i>t</i> = 0, el factor exponencial vale 1 y la ecuación devuelve la concentración inicial. [[K6 s. 443]]</p>
<p>La semivida <i>t</i><sub>½</sub> es el tiempo que tarda la concentración en bajar al 50% del valor que tenía al inicio del intervalo. [[K6 s. 444]] Al escribir <i>C</i>/<i>C</i>₀ = ½ se obtiene <i>t</i><sub>½</sub> = ln(2)/<i>k</i>; cuanto mayor es la constante de eliminación, más rápido es el descenso y más corta la semivida. [[K6 s. 443–444]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="fk27-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk27-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk27-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk27-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>En la pantalla del ventilador se observa la curva de flujo–tiempo de un ciclo respiratorio. ¿Cómo calcularía el volumen inspirado? ¿Puede ser negativa la pendiente mientras dura la inspiración?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Identifico los ejes y los dos límites: el tiempo está en el eje horizontal y el flujo en el vertical; trabajo entre el inicio de la inspiración y el paso a la espiración. [[K6 s. 439]]</li><li>Integro el flujo respecto al tiempo en este intervalo; el área obtenida es el volumen inspirado. [[K6 s. 439]]</li><li>El flujo puede disminuir mientras es positivo: sigue entrando gas, pero la pendiente es negativa. [[K6 s. 439]]</li><li>Comparo la magnitud absoluta del área espiratoria con la inspiratoria; en el ejemplo, los dos volúmenes son aproximadamente iguales. [[K6 s. 439]]</li></ol>
<div class="note"><b>Dibuje.</b> En los ejes flujo–tiempo, sombree por separado las áreas inspiratoria y espiratoria; trace una tangente antes y otra después del pico inspiratorio. [[K6 s. 439]]</div>
<h3>Preguntas adicionales</h3><ul><li>Si le dieran un gráfico volumen–tiempo, ¿cómo hallaría el flujo instantáneo? [[K6 s. 439]]</li><li>En un gráfico velocidad–tiempo, ¿qué dos magnitudes dan las mismas operaciones de pendiente y área? [[K6 s. 438]]</li><li>Cuando la concentración plasmática disminuye según un modelo de primer orden, ¿por qué difieren las tangentes en el tramo inicial y en el final? [[K6 s. 443–444]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk27-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El logaritmo da el exponente; una pequeña diferencia de pH puede corresponder a una diferencia de varias veces en la concentración de H⁺. [[K6 s. 429–430]]</li>
<li>El desfase entre el seno y el coseno es un cuarto de vuelta, es decir, π/2 radianes. [[K6 s. 434–435]]</li>
<li>La derivada da la pendiente instantánea y la integral definida, el área con signo entre dos límites; la integral del flujo es el cambio de volumen. [[K6 s. 435–439]]</li>
<li>En el cambio exponencial, la velocidad depende de la cantidad en ese momento; en la eliminación de primer orden, en cada semivida la concentración restante se reduce a la mitad. [[K6 s. 440]] [[K6 s. 443–444]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="27"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/26">← Física nuclear, radiación e imagen</a><a href="#/dersler/fizik/28">Siguiente: Magnitudes físicas y unidades del SI →</a></nav></section></div>`
  };
})();
