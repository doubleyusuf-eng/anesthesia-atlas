VERI.sorular = VERI.sorular || {};
VERI.sorular['far06a-1'] = {
  no: 1, kok: 'Supuestos del modelo y procesos exponenciales', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 52–54]]',
  onermeler: [
    { t: 'El volumen del compartimento virtual equivale al volumen plasmático medido.', d: false, n: 'El modelo no presupone que los volúmenes de los compartimentos correspondan a los volúmenes reales de líquido. [[K3 s. 52]]' },
    { t: 'El valor inicial de la curva simple de eliminación tras un bolo es C₀.', d: true, n: 'Cuando t = 0, el factor exponencial vale uno y C = C₀. [[K3 s. 53–54]]' },
    { t: 'Al cabo de una constante de tiempo queda aproximadamente el 63% de la concentración inicial.', d: false, n: 'Se ha eliminado aproximadamente el 63% y la concentración restante es C₀/e. [[K3 s. 53]]' },
    { t: 'En una perfusión a velocidad constante, la concentración aumenta cada vez más despacio a medida que se aproxima al estado estacionario.', d: true, n: 'La curva de acumulación pierde pendiente a medida que se aproxima al nivel Cₛₛ. [[K3 s. 53–54]]' },
    { t: 'La constante de tiempo es más corta que la semivida.', d: false, n: 'Como e es mayor que 2, alcanzar el nivel C/e lleva más tiempo que alcanzar C/2. [[K3 s. 53]]' },
  ],
};
VERI.sorular['far06a-2'] = {
  no: 2, kok: 'Exponentes y logaritmos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 54–56]]',
  onermeler: [
    { t: 'El logaritmo de 1000 en base 10 es 3.', d: true, n: 'La tercera potencia de 10 es 1000. [[K3 s. 54–55]]' },
    { t: 'Cuando cambia la base, también cambia el logaritmo de 1.', d: false, n: 'Todas las curvas logarítmicas pasan por el punto (1, 0). [[K3 s. 55]]' },
    { t: 'En la notación ln x, la base es e.', d: true, n: 'El logaritmo natural da el exponente que se usa al escribir un número como potencia de e. [[K3 s. 55–56]]' },
    { t: 'ln 2 es aproximadamente 0,693.', d: true, n: 'Al elevar e a 0,693 se obtiene aproximadamente 2. [[K3 s. 56]]' },
    { t: 'Cuando x se acerca a cero por la derecha, log x se acerca a cero.', d: false, n: 'Cuando x tiende a cero por la derecha, log x tiende a menos infinito. [[K3 s. 55]]' },
  ],
};
VERI.sorular['far06a-3'] = {
  no: 3, kok: 'Pendiente y área en la curva concentración–tiempo', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 56–57]]',
  onermeler: [
    { t: 'En la eliminación de primer orden, la pendiente de la curva es constante.', d: false, n: 'Como la pendiente es −kC, cambia con la concentración. [[K3 s. 56]]' },
    { t: 'En la cinética lineal, la velocidad de eliminación es proporcional a la primera potencia de C.', d: true, n: 'En el modelo monocompartimental simple, esta relación es dC/dt = −kC. [[K3 s. 56]]' },
    { t: 'En algunos fármacos, cuando la eliminación se satura, la gráfica concentración–tiempo es una recta.', d: true, n: 'En la eliminación de orden cero, la concentración desciende a velocidad constante. [[K3 s. 56]]' },
    { t: 'La integral da el área entre dos límites elegidos en el eje del tiempo.', d: true, n: 'La integral de la concentración respecto al tiempo mide el área bajo la curva en ese intervalo. [[K3 s. 57]]' },
    { t: 'Para calcular el área total, el límite superior de la integral respecto al tiempo es el infinito.', d: true, n: 'Para calcular el área total, se integra respecto al tiempo desde cero hasta el infinito. [[K3 s. 57]]' },
  ],
};

const A06A_NAV = [
  ['model', 'Modelo'], ['ustel', 'Procesos exponenciales'], ['log', 'Logaritmo'],
  ['turev', 'Derivada'], ['alan', 'Integral'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/06a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 6 · Lección 06a', baslik: 'Conceptos matemáticos',
  lede: 'Tras un bolo, la concentración plasmática desciende primero con rapidez y después más despacio. [[K3 s. 53]] La pendiente en un punto de la misma curva da la velocidad de cambio instantánea, y el área entre dos tiempos da la integral de la concentración en ese intervalo. [[K3 s. 56–57]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A06A_NAV.map(([id, ad]) => `<button type="button" data-scroll="a06a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a06a-model">
  <h2>¿Qué predice un modelo?</h2>
  <p class="intro">La farmacocinética estudia cómo el organismo procesa el fármaco administrado. [[K3 s. 52]]</p>
  <div class="viz"><div class="viz-head"><h3>Nivel plasmático tras un bolo y durante una perfusión</h3></div><div data-viz="a06a_model"></div><p class="viz-cap" aria-live="polite">Al cambiar la dosis y el intervalo entre dosis, cambia también el curso de la concentración que predice el modelo. [[K3 s. 52]]</p><p class="viz-foot">Esquemático/cualitativo · La jeringa y la curva muestran el mismo intervalo de tiempo. [[K3 s. 52]]</p></div>
  <p>Las ecuaciones del modelo compartimental se obtienen de observaciones experimentales. [[K3 s. 52]] Cuando cambian la dosis, el intervalo entre dosis o la perfusión, el modelo da la concentración plasmática esperada a lo largo del tiempo. [[K3 s. 52]] Como existe una relación entre la concentración plasmática y el efecto farmacodinámico, el modelo también ayuda a predecir la magnitud y la duración del efecto clínico. [[K3 s. 52]]</p>
  <div class="cols">
    <div class="card"><h3>Supuesto sobre el volumen</h3><p>El volumen del compartimento es virtual. [[K3 s. 52]] No representa directamente el volumen plasmático ni el del líquido extracelular. [[K3 s. 52]] Asociar un compartimento con tejidos bien o poco perfundidos resulta útil, pero es solo una correspondencia aproximada con el estado fisiológico. [[K3 s. 52]]</p></div>
    <div class="card"><h3>Límite de la observación</h3><p>Los parámetros de los modelos clínicos proceden de pocos pacientes. [[K3 s. 52]] Las perfusiones de los estudios duraron menos que las perfusiones más largas de la práctica clínica. [[K3 s. 52]]</p></div>
  </div>
  <p>Cuando se elige un nivel plasmático objetivo, la misma relación puede guiar la administración. [[K3 s. 52]] Se puede programar un ordenador para que modifique la velocidad de perfusión a lo largo del tiempo y alcance el nivel objetivo y, con ello, el efecto terapéutico deseado. [[K3 s. 52]]</p>
  <p>Para calcular la velocidad de perfusión a partir del modelo se usan la función exponencial, el logaritmo, la derivada y la integral. [[K3 s. 52]] Una función define un único valor de y para cada valor x de la variable independiente: y = f(x). [[K3 s. 52]] Aquí el tiempo es la variable independiente y la concentración, la dependiente: C = f(t). [[K3 s. 52–53]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-ustel">
  <h2>¿Qué cambia en los procesos exponenciales?</h2>
  <p class="intro">Tras un solo bolo, el descenso es rápido cuando la concentración es alta. [[K3 s. 53]] En tiempos iguales se elimina la misma proporción de la concentración. [[K3 s. 53]]</p>
  <div class="viz"><div class="viz-head"><h3>En el mismo tiempo, ¿cuánto queda y cuánto se acumula?</h3></div><div data-viz="a06a_ustel"></div><p class="viz-cap" aria-live="polite">Tras un solo bolo, la curva de eliminación parte del nivel C₀ y se aproxima a cero. [[K3 s. 53–54]]</p><p class="viz-foot">La curva del bolo se normaliza respecto al nivel inicial y la de la perfusión, respecto al nivel en estado estacionario. [[K3 s. 53–54]]</p></div>
  <div class="cols">
    <div class="card"><h3>Bolo · eliminación</h3><p>En el modelo monocompartimental más simple, <b>C = C₀e<sup>−kt</sup></b>. [[K3 s. 53]] El nivel inicial lo determina C₀ y la inclinación de la curva, la constante de velocidad de eliminación k. [[K3 s. 53]] Con estas dos constantes queda definida la curva de eliminación del fármaco. [[K3 s. 53]]</p></div>
    <div class="card"><h3>Perfusión · acumulación</h3><p>En una perfusión a velocidad constante, <b>C = C<sub>ss</sub>(1 − e<sup>−kt</sup>)</b>. [[K3 s. 54]] Al principio la concentración es cero, y la misma k determina la aproximación al nivel en estado estacionario C<sub>ss</sub>. [[K3 s. 54]] Aunque la concentración aumente, el signo del término exponencial es negativo porque el aumento se enlentece. [[K3 s. 53–54]]</p></div>
  </div>
  <p>Siga las dos curvas de izquierda a derecha. En el bolo hay un descenso y en la perfusión un aumento, pero en ambas curvas la distancia vertical recorrida en un intervalo de tiempo se hace cada vez menor. [[K3 s. 53–54]] Por eso, que la curva simplemente ascienda no basta para reconocer un crecimiento exponencial positivo. [[K3 s. 53–54]]</p>
  <h3>Dos medidas de tiempo en la curva de eliminación</h3>
  <ul><li><b>Constante de tiempo (τ = 1/k).</b> Tras una τ, C desciende a C/e y se completa aproximadamente el 63% de la eliminación. [[K3 s. 53]] Tras tres τ el proceso está casi completo. [[K3 s. 53]]</li>
  <li><b>Semivida (t½).</b> Tras una t½, C desciende a C/2. [[K3 s. 53]] En cinco semividas la eliminación está casi completa. [[K3 s. 53]] Como e es mayor que 2, τ es más larga que t½. [[K3 s. 53]]</li></ul>
  <p>En la figura, al subir desde la marca t½ hasta la curva se alcanza la mitad del valor inicial del eje vertical. [[K3 s. 53]] En la marca τ, situada más a la derecha, queda 1/e del valor inicial. [[K3 s. 53]] El tiempo transcurrido desde el inicio determina cómo se lee la concentración restante. [[K3 s. 53]]</p>
  <h3>Crecimiento exponencial positivo</h3>
  <p>La forma general es y = An<sup>ax</sup>, donde n es la base, x la variable del exponente y A y a son constantes. [[K3 s. 53]] La base puede cambiar, pero operar con e es fácil porque e<sup>x</sup> es la única función cuya derivada y cuya integral son iguales a ella misma. [[K3 s. 53]] El número e es trascendente e irracional: no puede escribirse como cociente de enteros y su desarrollo decimal es infinito. [[K3 s. 53]]</p>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro da las primeras cifras de e como 2,716… Lo correcto es 2,718…</aside>
  <p>En el crecimiento exponencial positivo (y = Ae<sup>ax</sup>, con A y a positivos), la tangente se vuelve cada vez más inclinada. [[K3 s. 53]] Son ejemplos una inversión con interés compuesto y la proliferación bacteriana. [[K3 s. 53]] Una bacteria se divide en dos y las dos bacterias resultantes también se dividen. [[K3 s. 54]] Si el tiempo entre divisiones es d, el número en el instante t es N = 2<sup>t/d</sup>. [[K3 s. 54]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-log">
  <h2>¿Qué exponente da el logaritmo?</h2>
  <p class="intro">Cuando se escribe un número positivo x como 10<sup>y</sup>, el exponente es el logaritmo de x en base 10. [[K3 s. 54–55]]</p>
  <div class="viz"><div class="viz-head"><h3>Elija el número y lea el exponente</h3></div><div data-viz="a06a_log"></div><p class="viz-cap" aria-live="polite">Como 10 elevado a cero es 1, log 1 = 0. [[K3 s. 55]]</p><p class="viz-foot">Los exponentes dependen de la base elegida. [[K3 s. 54–56]]</p></div>
  <p>Al elegir 1000, la gráfica muestra a qué potencia hay que elevar 10 para obtener 1000 (10³ = 1000) y la lectura bajo la gráfica muestra la misma operación escrita con logaritmo (log 1000 = 3). [[K3 s. 54–55]] Si elige 5, el exponente no es entero: 5 es aproximadamente 10 elevado a 0,699. [[K3 s. 54–55]]</p>
  <p>Las expresiones y = log x y x = 10<sup>y</sup> son equivalentes. Por tanto, x = 10<sup>log x</sup>. [[K3 s. 54–55]] Toda curva logarítmica pasa por el punto (1, 0). [[K3 s. 55]] En base 10 la curva no tiene límite superior y, cuando x se acerca a cero por la derecha, log x tiende a menos infinito. [[K3 s. 55]] Un número negativo no tiene logaritmo real. [[K3 s. 55]]</p>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro sitúa la asíntota sobre el eje x. La asíntota correcta es la recta x = 0, es decir, el eje y.</aside>
  <p>La base es 10 para log x, e para ln x y n para log<sub>n</sub> x. [[K3 s. 56]] En farmacocinética el término exponencial tiene base e, por lo que en la transformación logarítmica se usa el logaritmo natural. [[K3 s. 55–56]] El valor ln 2 ≈ 0,693 conecta los dos tiempos: t½ = τ ln 2. [[K3 s. 53–56]] Las operaciones con ecuaciones exponenciales y logarítmicas continúan en el apéndice del libro (p. 69). [[K3 s. 56]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-turev">
  <h2>Derivada: ¿a qué velocidad cambia la concentración en ese instante?</h2>
  <p class="intro">La pendiente de la tangente trazada en un punto del gráfico C–tiempo es la velocidad de cambio de la concentración en ese instante (dC/dt). [[K3 s. 56]]</p>
  <div class="viz"><div class="viz-head"><h3>Desplace la tangente a lo largo de la curva</h3></div><div data-viz="a06a_turev"></div><p class="viz-cap" aria-live="polite">En un punto temprano, como C es alta, la pendiente descendente de la tangente es más acusada. [[K3 s. 56]]</p><p class="viz-foot">Esquemático/cualitativo · El triángulo formado con la tangente discontinua muestra el cambio vertical correspondiente al mismo intervalo de tiempo. [[K3 s. 56]]</p></div>
  <div class="cols"><div class="card"><h3>Primer orden</h3><p>En el modelo monocompartimental simple, la velocidad de eliminación es proporcional a la primera potencia de C. [[K3 s. 56]] La ecuación diferencial <b>dC/dt = −kC</b> describe lo que se denomina cinética lineal. [[K3 s. 56]]</p></div>
  <div class="card"><h3>Orden cero</h3><p>En algunos fármacos, cuando los procesos de eliminación se saturan, C desciende a velocidad constante. [[K3 s. 56]] En la ecuación <b>dC/dt = −k</b>, la velocidad es independiente de C (C<sup>0</sup> = 1) y la gráfica es una recta. [[K3 s. 56]]</p></div></div>
  <p>Para hallar la tangente en la cinética de primer orden, derive respecto al tiempo la expresión C₀e<sup>−kt</sup>. [[K3 s. 56]] Se conserva el término exponencial y aparece el factor −k, la derivada del exponente −kt respecto al tiempo. [[K3 s. 56]] La concentración inicial C₀ permanece como factor constante. [[K3 s. 53–56]]</p>
  <aside class="note plain"><b>Nota del Atlas.</b> En un paso intermedio, el libro escribe la derivada de C₀e<sup>−kt</sup> como −C₀e<sup>−kt</sup>. La derivada correcta es −kC₀e<sup>−kt</sup> = −kC.</aside>
</section>
<section class="wrap blk ders-sec" id="a06a-alan">
  <h2>Integral: ¿qué área hay bajo la curva entre dos instantes?</h2>
  <p class="intro">Integrar la concentración respecto al tiempo es calcular el área bajo la curva entre dos instantes elegidos. [[K3 s. 57]]</p>
  <div class="viz"><div class="viz-head"><h3>Observe los límites de la integral</h3></div><div data-viz="a06a_alan"></div><p class="viz-cap" aria-live="polite">Lea el área coloreada entre los dos límites de tiempo. [[K3 s. 57]]</p><p class="viz-foot">Esquemático/cualitativo · En la vista del área total, la curva continúa a la derecha del dibujo. [[K3 s. 57]]</p></div>
  <p>Si elige dos instantes, considere solo la región comprendida entre la curva y el eje del tiempo durante ese intervalo. [[K3 s. 57]] Para estudiar toda la eliminación en farmacocinética, lleve el límite inferior al momento de la administración del fármaco y el superior al infinito. [[K3 s. 53–57]]</p>
  <p>El área total se representa con <b>∫₀<sup>∞</sup> C₀e<sup>−kt</sup> dt</b>. [[K3 s. 57]] «dt» indica que la integral se toma respecto al tiempo. [[K3 s. 57]]</p>
  <p>Integrar es la operación inversa de derivar. [[K3 s. 57]] Si se integra la ecuación dC/dt = −kC, sabiendo que la concentración debe tender a cero cuando el tiempo tiende a infinito, se vuelve a obtener la curva de eliminación C = C₀e<sup>−kt</sup>. [[K3 s. 57]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-p1"><h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa.</p>
<div class="viz"><div data-viz="mtf" data-q="far06a-1"></div></div><div class="viz"><div data-viz="mtf" data-q="far06a-2"></div></div><div class="viz"><div data-viz="mtf" data-q="far06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a06a-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Dibuje la curva de eliminación tras un bolo. ¿Cómo explicaría el valor inicial, la constante de tiempo, la pendiente de la tangente y el área total bajo la curva?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Coloco el tiempo en el eje horizontal y C en el vertical, y hago que la curva parta de C₀ en t = 0. [[K3 s. 53–54]]</li>
<li>En el modelo simple, como C = C₀e<sup>−kt</sup>, la curva se aproxima a cero. [[K3 s. 53–54]]</li>
<li>Marco el nivel C₀/e al cabo de una constante de tiempo (τ = 1/k) y el nivel C₀/2 al cabo de una semivida. [[K3 s. 53]]</li>
<li>La pendiente de la tangente es −kC y, a medida que C desciende, su valor absoluto disminuye. [[K3 s. 56]]</li>
<li>Escribo el área bajo la curva desde t = 0 hasta el infinito como ∫₀<sup>∞</sup> C₀e<sup>−kt</sup> dt. [[K3 s. 57]]</li></ol>
<p class="note"><b>Dibuje.</b> Señale t½ y τ en la curva, trace una tangente en un punto temprano y otra en uno tardío, y sombree el área total. [[K3 s. 53–57]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>En una perfusión a velocidad constante, ¿qué nivel indica la asíntota?</li><li>¿Qué dos tiempos relaciona ln 2?</li><li>¿Qué puede ocurrir con la tangente cuando se satura la eliminación?</li></ul></section>
<section class="wrap blk ders-sec" id="a06a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El modelo ayuda a predecir, a partir de la forma de administración, la concentración plasmática y el efecto clínico asociado. [[K3 s. 52]]</li>
<li>La curva del bolo se aproxima a cero y la de la perfusión constante, a la concentración en estado estacionario. [[K3 s. 53–54]]</li>
<li>Tras una τ queda C/e y tras una t½ queda C/2. [[K3 s. 53]]</li>
<li>ln 2 es aproximadamente 0,693 y equivale a la semivida dividida por la constante de tiempo. [[K3 s. 53–56]]</li>
<li>La pendiente es −kC en el primer orden y −k en el orden cero. [[K3 s. 56]]</li>
<li>Los límites de tiempo del área total son 0 y ∞. [[K3 s. 57]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="06a"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/05">← 5 · Isomería</a><a href="#/dersler/farmakoloji/06b">Siguiente: 06b · Modelos compartimentales →</a></nav></section>`,
};
