VERI.sorular = VERI.sorular || {};
VERI.sorular['far06b-1'] = {
  no: 1, kok: 'Bolo e infusión en un único compartimento', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 59–61]]',
  onermeler: [
    { t: 'La unidad del aclaramiento es mg/min.', d: false, n: 'El aclaramiento es el volumen depurado de fármaco por unidad de tiempo y se expresa en mL/min. [[K3 s. 59]]' },
    { t: 'Tras un periodo igual a una constante de tiempo, la concentración posterior al bolo es aproximadamente el 37% de la inicial.', d: true, n: 'En un tiempo τ, C₀ desciende a C₀/e. [[K3 s. 61]]' },
    { t: 'La pendiente de la recta ln C–tiempo tras el bolo es k.', d: false, n: 'Como la concentración disminuye, la pendiente es −k. [[K3 s. 59]]' },
    { t: 'En el estado estacionario, la cantidad de fármaco administrada y la eliminada por unidad de tiempo son iguales.', d: true, n: 'En el estado estacionario, la velocidad de entrada por infusión (Cᵢ × I) es igual a la de eliminación (Cₛₛ × Cl). [[K3 s. 61]]' },
    { t: 'En el modelo monocompartimental, la semivida es más larga que una constante de tiempo.', d: false, n: 'La semivida es 0,693 veces la constante de tiempo. [[K3 s. 61]]' },
  ],
};
VERI.sorular['far06b-2'] = {
  no: 2, kok: 'Bolo en el compartimento central en el modelo bicompartimental', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 62–64]]',
  onermeler: [
    { t: 'La distribución periférica contribuye a la caída rápida inicial.', d: true, n: 'Al principio, a la eliminación se suma el paso del compartimento central a la periferia. [[K3 s. 62]]' },
    { t: 'k₂₁ es la constante de velocidad del paso de la periferia al compartimento central.', d: true, n: 'Cuando el fármaco de la periferia vuelve al compartimento central, su contribución a la cantidad de fármaco en el compartimento central es +k₂₁X₂. [[K3 s. 62–63]]' },
    { t: 'La constante de velocidad de la fase terminal, β, es directamente igual a k₁₀.', d: false, n: 'β refleja el efecto conjunto de k₁₀ y de las constantes de paso en ambos sentidos. [[K3 s. 63–64]]' },
    { t: 'La concentración central inmediatamente después del bolo es A + B.', d: true, n: 'En t = 0, los dos factores exponenciales son iguales a uno. [[K3 s. 63]]' },
    { t: 'El volumen del compartimento central es necesariamente igual al volumen plasmático.', d: false, n: 'Los tejidos con una cinética similar a la del plasma también forman parte del volumen central. [[K3 s. 63–64]]' },
  ],
};
VERI.sorular['far06b-3'] = {
  no: 3, kok: 'Tres compartimentos y sitio de efecto', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 64–65]]',
  onermeler: [
    { t: 'La distribución al tercer compartimento es más rápida que al segundo.', d: false, n: 'La distribución al segundo compartimento es más rápida. [[K3 s. 64]]' },
    { t: 'El volumen de distribución en el estado estacionario es la suma de los tres volúmenes cinéticos.', d: true, n: 'El volumen central y los dos volúmenes periféricos juntos dan Vₛₛ. [[K3 s. 64]]' },
    { t: 'El aclaramiento corporal es el producto del volumen central por la constante de velocidad de eliminación.', d: true, n: 'El fármaco abandona el sistema a través del compartimento central, de modo que Cl = V₁ × k₁₀. [[K3 s. 62–64]]' },
    { t: 'No se asigna un volumen de distribución propio al compartimento del efecto.', d: true, n: 'El compartimento del efecto no tiene volumen; representa con kₑ₀ el retraso en el equilibrio sangre–cerebro. [[K3 s. 65]]' },
    { t: 'La semivida de equilibrio del sitio de efecto está relacionada con kₑ₀.', d: true, n: 'El libro denomina t½kₑ₀ a la semivida de la constante kₑ₀, que describe ese retraso. [[K3 s. 65]]' },
  ],
};

const A06B_NAV = [
  ['bolus', 'Un compartimento'], ['infuzyon', 'Estado estacionario'], ['gecis', 'Dos compartimentos'],
  ['faz', 'Dos fases exponenciales'], ['hedef', 'Tres compartimentos y efecto'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/06b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 6 · Lección 06b', baslik: 'Modelos compartimentales',
  lede: 'Tras un bolo, el nivel plasmático puede caer rápidamente, aunque parte del fármaco simplemente haya pasado a los tejidos. [[K3 s. 62]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A06B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a06b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a06b-bolus">
  <h2>Un compartimento · ¿Qué se aprende de un bolo?</h2>
  <p class="intro">En el modelo monocompartimental, el bolo se distribuye de forma instantánea y uniforme en un único volumen bien mezclado y, después, la concentración disminuye de forma exponencial con una sola constante de velocidad. [[K3 s. 57]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Interprete tres representaciones del mismo bolo</h3></div><div data-viz="a06b_bolus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Curvas esquemáticas/cualitativas y tangente inicial. [[K3 s. 59–61]]</p></div>
  <p>Los investigadores ajustan una ecuación a las concentraciones plasmáticas medidas en un grupo de voluntarios o pacientes a los que se administró el fármaco. [[K3 s. 57]] Esta ecuación sirve para predecir el nivel plasmático en otras condiciones. [[K3 s. 57]] Como en muchos fármacos el nivel y la actividad están estrechamente relacionados, también se puede predecir el efecto farmacodinámico. [[K3 s. 57]]</p>
  <p>Los modelos compartimentales, los modelos fisiológicos y los modelos no compartimentales son los tres enfoques utilizados con este fin. [[K3 s. 57]] Un solo compartimento rara vez se ajusta a los fármacos de uso clínico, pero constituye la base de los modelos más complejos. [[K3 s. 57]]</p>
  <div class="cols"><div class="card"><h3>Halle el volumen a partir de la intersección</h3>
  <p>Para una dosis en bolo X (mg), un nivel inicial C₀ (mg/mL) y un volumen de distribución Vd, <b>C₀ = X/Vd</b>. [[K3 s. 59]]</p>
  <p>Al tomar el logaritmo natural, la ecuación C = C₀e<sup>−kt</sup> se convierte en ln C = ln C₀ − kt. [[K3 s. 57–59]] El valor en el que la recta corta el eje vertical es ln C₀; de él se obtiene C₀ y, después, Vd = X/C₀. [[K3 s. 59]]</p></div>
  <div class="card"><h3>Lea la duración del descenso</h3>
  <p>La magnitud de la pendiente, k, es la fracción del volumen depurada de fármaco por unidad de tiempo. [[K3 s. 59]] Su inversa es la constante de tiempo (τ = 1/k), que al tratar los modelos puede usarse en lugar de la semivida. [[K3 s. 59–61]]</p>
  <p>Si se mantuviera la velocidad inicial, la concentración llegaría a cero al cabo de τ. [[K3 s. 61]] En la curva real, en ese mismo tiempo C desciende a C/e (aproximadamente el 37%) y la mitad se alcanza antes (t½ = 0,693τ). [[K3 s. 61]]</p></div></div>
  <h3>Volumen, cantidad y velocidad</h3>
  <p>Tras un bolo, distinga entre «¿cuánto fármaco queda?» y «¿cuánto fármaco se elimina en un minuto?». [[K3 s. 59–60]] La respuesta a la primera es la altura de la curva de cantidad; la de la segunda es la magnitud de la pendiente de la tangente trazada en la curva en ese instante. [[K3 s. 59–60]]</p>
  <ul><li><b>Aclaramiento (Cl, mL/min).</b> El volumen depurado de fármaco por unidad de tiempo es <b>k × Vd = Vd/τ</b>. [[K3 s. 59]] Como en el modelo k y Vd son constantes, Cl también lo es. [[K3 s. 59]] Si dos fármacos con volúmenes y constantes de tiempo muy distintos tienen la misma relación Vd/τ, su aclaramiento es igual. [[K3 s. 59]]</li>
  <li><b>Cantidad restante (Xₜ, mg).</b> Tras el bolo, Xₜ = Xe<sup>−kt</sup>; como la concentración, se aproxima a cero de forma exponencial. [[K3 s. 59]]</li>
  <li><b>Velocidad de cambio de la cantidad (mg/min).</b> La pendiente de la tangente de la curva de cantidad es dXₜ/dt = −kXₜ. [[K3 s. 59]] Al sustituir k por Cl/Vd y Xₜ/Vd por C se obtiene dXₜ/dt = −Cl × C. [[K3 s. 60]] El signo negativo indica que la cantidad disminuye, y la velocidad de eliminación es Cl × C. Esta velocidad es distinta de la constante de velocidad k. [[K3 s. 60]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a06b-infuzyon">
  <h2>Estado estacionario · ¿Cuándo la entrada compensa la salida?</h2>
  <p class="intro">La administración repetida de bolos cuando aún queda parte de la dosis anterior en el plasma produce una curva en dientes de sierra, mientras que una infusión a velocidad constante eleva la concentración con una curva regular. [[K3 s. 60]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Varíe el intervalo entre bolos sin cambiar la velocidad media de entrada</h3></div><div data-viz="a06b_infuzyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Niveles plasmáticos esquemáticos/cualitativos. [[K3 s. 60–61]]</p></div>
  <p>En la administración intermitente, cada nueva dosis se suma a lo que queda de la anterior. [[K3 s. 60]] El aclaramiento influye en la velocidad con la que se alcanza el nivel plasmático buscado. [[K3 s. 60]] En la infusión constante, el ascenso, que contiene un término exponencial negativo, se aproxima al nivel del estado estacionario (Cₛₛ). [[K3 s. 60–61]]</p>
  <ul><li><b>Calcule la entrada.</b> El producto de la concentración en la jeringa, Cᵢ, por la velocidad volumétrica de infusión, I, es la cantidad de fármaco administrada por unidad de tiempo. [[K3 s. 61]]</li>
  <li><b>Calcule la salida.</b> La velocidad de eliminación en el estado estacionario es Cₛₛ × Cl. [[K3 s. 61]]</li>
  <li><b>Establezca el equilibrio.</b> Cuando entrada y salida se igualan, Cᵢ × I = Cₛₛ × Cl. [[K3 s. 61]] Así, el nivel que se alcanzará con una infusión constante es <b>Cₛₛ = (Cᵢ × I)/Cl</b>. [[K3 s. 61]]</li></ul>
  <p>En el tramo en que la curva se aplana, la jeringa sigue administrando fármaco. [[K3 s. 60–61]] Lo que mantiene constante el nivel plasmático es que se elimina la misma cantidad de fármaco en el mismo tiempo. [[K3 s. 61]] Por eso, al calcular el nivel estacionario, escriba la concentración de la jeringa en el lado de la entrada y la concentración plasmática en el lado de la salida. [[K3 s. 61]]</p>
</section>
<section class="wrap blk ders-sec" id="a06b-gecis">
  <h2>Dos compartimentos · ¿Adónde va el fármaco que sale del plasma?</h2>
  <p class="intro">Tras un bolo administrado en el compartimento central, parte del fármaco abandona el organismo y parte se distribuye en el volumen periférico, desde donde puede volver al compartimento central. [[K3 s. 62]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Tres vías que modifican la cantidad central</h3></div><div data-viz="a06b_gecis"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Sentidos de paso y balance de cantidad esquemáticos/cualitativos. [[K3 s. 62–63]]</p></div>
  <p>Los compartimentos agrupan tejidos distintos en cuanto a flujo sanguíneo y captación de fármaco según su comportamiento farmacocinético común. [[K3 s. 62]] «Ricos en vasos» y «pobres en vasos» son los nombres que reciben estos grupos. [[K3 s. 62]] En teoría se puede construir el número de compartimentos que se desee, pero no es posible distinguir experimentalmente más de tres. [[K3 s. 62]]</p>
  <div class="cols"><div class="card"><h3>¿Qué representan los volúmenes?</h3>
  <p>El volumen de distribución total es la suma del central V₁ y el periférico V₂. [[K3 s. 62]] Estos volúmenes no se definen por límites anatómicos. [[K3 s. 63–64]] Como V₁ incluye tejidos que se comportan como el plasma, V₁ suele superar el volumen plasmático. [[K3 s. 64]]</p></div>
  <div class="card"><h3>¿Por qué cambia el paso?</h3>
  <p>La velocidad del paso exponencial viene determinada por la diferencia de concentración y la constante de velocidad del sentido correspondiente. [[K3 s. 62]] Los volúmenes y las velocidades de paso pueden variar mucho entre fármacos, porque cambian las propiedades fisicoquímicas del fármaco y el lugar y la velocidad de su metabolismo. [[K3 s. 62]]</p></div></div>
  <p>Supongamos que, transcurrido un tiempo t desde la administración de X mg en el compartimento central, hay una cantidad X₁ de fármaco en el central y X₂ en el periférico. [[K3 s. 63]] Cada flujo es el producto de la cantidad del compartimento de origen por la constante de velocidad de esa vía. [[K3 s. 63]]</p>
  <p class="note"><b>Balance de la cantidad central</b><br>dX₁/dt = −k₁₀X₁ − k₁₂X₁ + k₂₁X₂. [[K3 s. 63]] Los dos primeros términos reducen la cantidad central y el tercero la aumenta, pero solo la vía k₁₀ saca el fármaco del sistema. [[K3 s. 62–63]]</p>
</section>
<section class="wrap blk ders-sec" id="a06b-faz">
  <h2>Dos fases exponenciales · ¿Qué proceso domina en la curva?</h2>
  <p class="intro">Con dos compartimentos, el descenso temprano es más pronunciado que con uno, porque a la eliminación se suma la distribución a la periferia. [[K3 s. 62]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Descomponga el gráfico semilogarítmico en sus componentes</h3></div><div data-viz="a06b_faz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Curva esquemática/cualitativa y sus componentes exponenciales. [[K3 s. 62–64]]</p></div>
  <p>La ecuación de la cantidad se resuelve mediante transformadas de Laplace y, al dividir la cantidad central entre V₁, se obtiene la concentración plasmática. [[K3 s. 63]] El resultado tiene la forma <b>C = Ae<sup>−αt</sup> + Be<sup>−βt</sup></b>. [[K3 s. 63]]</p>
  <ul><li><b>Curva total.</b> Para obtener la C medida, sume primero los dos términos exponenciales en la escala de concentración. [[K3 s. 63]] En el gráfico semilogarítmico, cada término trazado por separado da una recta, mientras que el gráfico de la suma medida se curva. [[K3 s. 62–63]]</li>
  <li><b>Ordenadas en el origen.</b> Al prolongar las rectas de los componentes hasta t = 0 se leen ln A y ln B, y de ellos se obtienen A y B. [[K3 s. 63]] Como al inicio C₀ = A + B, para una dosis en bolo X resulta V₁ = X/(A + B). [[K3 s. 63]] El volumen calculado aquí es V₁, porque el bolo se administra inicialmente en el compartimento central y la concentración medida pertenece a ese volumen. [[K3 s. 62–63]]</li>
  <li><b>Pendientes.</b> Las pendientes de los componentes son −α y −β, y las constantes de tiempo son τ<sub>α</sub> = 1/α y τ<sub>β</sub> = 1/β. [[K3 s. 63–64]] Cada fase tiene su propia semivida (t½α y t½β). [[K3 s. 64]] Tanto α como β contienen el efecto conjunto de las tres constantes de velocidad. [[K3 s. 63–64]]</li>
  <li><b>Fase temprana.</b> En la fase α rápida domina la distribución. [[K3 s. 62–63]] Cuanto mayor es la relación k₁₂/k₂₁, más rápido es el paso a la periferia respecto al retorno y más pronunciado el descenso inicial. [[K3 s. 64]] En el fentanilo esta relación es de aproximadamente 4:1, por lo que tras el bolo el nivel plasmático cae muy deprisa. [[K3 s. 64]]</li>
  <li><b>Fase terminal.</b> En la fase β, más lenta, el descenso del nivel plasmático está determinado tanto por el fármaco que regresa de la periferia como por la eliminación en curso. [[K3 s. 62–63]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a06b-hedef">
  <h2>Tres compartimentos · De la distribución al sitio de efecto</h2>
  <p class="intro">El tercer compartimento añade un segundo volumen periférico (V₃) que intercambia fármaco con el volumen central más lentamente. [[K3 s. 58]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Siga la distribución y el retraso del efecto con propofol</h3></div><div data-viz="a06b_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Distribución y equilibrio sangre–cerebro esquemáticos/cualitativos. [[K3 s. 64–65]]</p></div>
  <p>La infusión entra en el compartimento central y el fármaco abandona el organismo solo desde él. [[K3 s. 62–64]] En el modelo, el volumen central puede representar el plasma, V₂ los tejidos bien perfundidos y V₃ los poco perfundidos. [[K3 s. 64]] La distribución al segundo compartimento es siempre más rápida que al tercero. [[K3 s. 64]]</p>
  <p>Debido a la distribución del fármaco desde el plasma al músculo y la grasa, este esquema es un modelo razonable para la mayoría de los anestésicos. [[K3 s. 64]] El volumen de distribución en el estado estacionario es <b>Vₛₛ = V₁ + V₂ + V₃</b>. [[K3 s. 64]]</p>
  <div class="cols"><div class="card"><h3>El tercer término exponencial</h3>
  <p>Al considerar también la entrada en V₃ y el retorno desde él, la ecuación es C(t) = Ae<sup>−αt</sup> + Be<sup>−βt</sup> + Ge<sup>−γt</sup>. [[K3 s. 64]] G es el coeficiente del tercer término y γ su constante de velocidad. [[K3 s. 64]]</p>
  <p>La fase final puede describirse con un único término exponencial. [[K3 s. 64]] La semivida de eliminación terminal refleja tanto el retorno desde la periferia como la salida del organismo. [[K3 s. 64]] Por tanto, la inversa de la constante de tiempo terminal no da k₁₀. [[K3 s. 64]] Una vez determinados los parámetros del modelo, se puede calcular k₁₀ y obtener <b>Cl = V₁ × k₁₀</b>. [[K3 s. 64]]</p>
  <p>Para saber qué volumen usar en este producto, siga la flecha de eliminación: el fármaco también puede estar en la periferia, pero la vía por la que abandona el organismo parte del volumen central. [[K3 s. 62–64]]</p></div>
  <div class="card"><h3>El compartimento del efecto</h3>
  <p>En la clínica, con el modelo de tres compartimentos se puede fijar como objetivo la concentración plasmática o la concentración en el sitio de efecto. [[K3 s. 65]] En el modelo del propofol, el sitio de efecto representa el retraso en el equilibrio entre la sangre y el cerebro. [[K3 s. 65]]</p>
  <p>A esta región no se le asigna volumen. [[K3 s. 65]] El retraso en el equilibrio con el nivel central lo define la constante de velocidad de eliminación del sitio de efecto, kₑ₀, y la semivida de equilibrio correspondiente es t½kₑ₀. [[K3 s. 65]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="a06b-p1">
  <h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa.</p>
  <div class="viz"><div data-viz="mtf" data-q="far06b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="far06b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="far06b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a06b-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3><p>Tras un bolo, el nivel plasmático desciende primero con rapidez y después más despacio. ¿Cómo modelaría esta evolución? ¿Cómo ampliaría el modelo para tener como objetivo el sitio de efecto con propofol? [[K3 s. 62–65]]</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
  <li>Con un compartimento, el gráfico ln C–tiempo es una recta y su pendiente es −k. [[K3 s. 59–60]]</li>
  <li>Con dos compartimentos, la primera caída rápida se explica por la eliminación central y la distribución periférica simultánea. [[K3 s. 62]]</li>
  <li>El descenso terminal refleja el efecto conjunto de la redistribución y la eliminación. [[K3 s. 62–63]]</li>
  <li>Los coeficientes de los dos términos exponenciales se suman al inicio y dan V₁ = X/(A + B). [[K3 s. 63]]</li>
  <li>El tercer volumen cinético intercambia fármaco más lentamente; la eliminación permanece en el compartimento central. [[K3 s. 58]] [[K3 s. 64]]</li>
  <li>El compartimento del efecto, sin volumen, incorpora al modelo, mediante kₑ₀, el retraso en el equilibrio sangre–cerebro. [[K3 s. 65]]</li></ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Muestre con flechas separadas los flujos de ida y vuelta entre V₁ y cada uno de los dos volúmenes periféricos y haga salir la flecha de eliminación del compartimento central. [[K3 s. 62–64]] Señale aparte el sitio de efecto y escriba kₑ₀ junto al retraso. [[K3 s. 65]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo explica la relación k₁₂/k₂₁ la caída inicial del fentanilo? [[K3 s. 64]] ¿Cómo se calcula Cₛₛ en una infusión constante? [[K3 s. 61]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a06b-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>Tras un único bolo, la intersección del gráfico ln C da el nivel inicial y la pendiente da la constante de velocidad de eliminación. [[K3 s. 59]]</li>
  <li>El aclaramiento tiene unidades de volumen/tiempo, mientras que Cl × C tiene unidades de cantidad/tiempo. [[K3 s. 59–60]]</li>
  <li>En el estado estacionario, la entrada y la salida por unidad de tiempo son iguales. [[K3 s. 61]]</li>
  <li>Con dos compartimentos, en el descenso inicial domina la distribución y la pendiente terminal incluye también el retorno desde la periferia. [[K3 s. 62–63]]</li>
  <li>Tres volúmenes cinéticos participan en la distribución y el fármaco se elimina del organismo desde el volumen central. [[K3 s. 64]]</li>
  <li>El sitio de efecto alcanza el equilibrio con retraso y no añade ningún volumen al modelo. [[K3 s. 65]]</li></ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="06b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/06a">← 06a · Conceptos matemáticos</a><a href="#/dersler/farmakoloji/06c">Siguiente: 06c · Modelos no compartimentales y medición de parámetros →</a></nav>
</section>`,
};
