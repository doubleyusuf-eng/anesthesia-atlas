VERI.sorular = VERI.sorular || {};

VERI.sorular['an02b-1'] = {
  no: 1, kok: 'Septación del corazón y arcos aórticos', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 92–95]]',
  onermeler: [
    { t: 'El septum secundum se desarrolla a la izquierda del septum primum.', d: false, n: 'El septum secundum se desarrolla a la derecha del primum y, con su borde libre inferior, cubre la abertura del primum. [[K5 s. 92]]' },
    { t: 'La pared de la aurícula derecha con músculos pectíneos se desarrolla a partir de la aurícula primitiva.', d: true, n: 'La aurícula primitiva origina la pared trabeculada; la parte a la que se incorpora el seno venoso permanece lisa. [[K5 s. 93]]' },
    { t: 'La parte muscular del tabique interventricular crece hacia el vértice.', d: false, n: 'La parte muscular asciende desde el vértice hacia los cojinetes endocárdicos. [[K5 s. 93]]' },
    { t: 'El nervio laríngeo recurrente derecho rodea la arteria subclavia derecha.', d: true, n: 'La porción distal del sexto arco derecho involuciona y el nervio queda en torno al derivado del cuarto arco. [[K5 s. 94]]' },
    { t: 'El quinto arco forma la arteria pulmonar izquierda en el adulto.', d: false, n: 'El quinto arco involuciona; las arterias pulmonares se desarrollan a partir de los sextos arcos. [[K5 s. 94]]' },
  ],
};

VERI.sorular['an02b-2'] = {
  no: 2, kok: 'Flujo fetal y transición al nacer', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 95–97]]',
  onermeler: [
    { t: 'La válvula de la vena cava inferior dirige la sangre hacia el foramen oval.', d: true, n: 'Esta orientación limita la mezcla de las dos corrientes de las cavas en la aurícula derecha. [[K5 s. 95]]' },
    { t: 'En el feto, la mayor parte de la sangre que sale del ventrículo derecho pasa a la aorta descendente a través del ductus arterioso.', d: true, n: 'El flujo que llega al pulmón es limitado; la vía de salida principal del tronco pulmonar es el ductus. [[K5 s. 96]]' },
    { t: 'La resistencia vascular pulmonar aumenta al nacer.', d: false, n: 'Al expandirse los pulmones, los vasos pulmonares se enderezan y la resistencia desciende con rapidez. [[K5 s. 96]]' },
    { t: 'El aumento de la tensión de oxígeno contrae la pared del ductus arterioso.', d: true, n: 'La contracción produce el cierre funcional; la obliteración completa se produce en los 2–3 meses siguientes. [[K5 s. 96]]' },
    { t: 'En la tetralogía de Fallot la aorta cabalga solo sobre el ventrículo izquierdo.', d: false, n: 'La aorta ancha cabalga sobre la salida de ambos ventrículos y también recibe sangre del ventrículo derecho. [[K5 s. 97]]' },
  ],
};

VERI.sorular['an02b-3'] = {
  no: 3, kok: 'Grandes venas del cuello y catéter venoso central', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 99–103]]',
  onermeler: [
    { t: 'La cadena simpática cervical discurre dentro de la vaina carotídea.', d: false, n: 'La cadena asciende inmediatamente por detrás de la vaina. [[K5 s. 99]]' },
    { t: 'La lesión de la vena yugular externa en el punto en que atraviesa la fascia profunda puede causar embolia aérea.', d: true, n: 'La luz de la vena que atraviesa la fascia tiende a permanecer abierta y puede aspirar aire. [[K5 s. 100]]' },
    { t: 'El nervio frénico derecho pasa entre la vena braquiocefálica derecha y la pleura.', d: true, n: 'El nervio desciende a lo largo de la cara lateral de la vena. [[K5 s. 100]]' },
    { t: 'La vena braquiocefálica izquierda recibe la vena tímica.', d: true, n: 'La vena tímica y la vena intercostal superior izquierda son afluentes adicionales del lado izquierdo. [[K5 s. 101]]' },
    { t: 'El objetivo de un catéter venoso central introducido por vía yugular es la vena cava superior a la entrada de la aurícula derecha.', d: true, n: 'K5 describe que, tanto por vía yugular como subclavia, la punta debe quedar dentro de la cava en esta unión. [[K5 s. 103]]' },
  ],
};

SAYFALAR['dersler/anatomi/02b'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 2 · Lección 02b',
  baslik: 'Desarrollo del corazón, circulación fetal y grandes venas del cuello',
  lede: '¿Qué recorrido sigue la sangre de la placenta hasta llegar al cerebro? ¿Qué vasos confluyen en la unión por la que pasa un catéter introducido por el cuello?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an02b-kalp"><span>01</span>Tubo cardíaco</button>
  <button type="button" data-scroll="an02b-ark"><span>02</span>Arcos aórticos</button>
  <button type="button" data-scroll="an02b-fetus"><span>03</span>Circulación fetal</button>
  <button type="button" data-scroll="an02b-anomali"><span>04</span>Anomalías congénitas</button>
  <button type="button" data-scroll="an02b-juguler"><span>05</span>Venas yugulares</button>
  <button type="button" data-scroll="an02b-birlesim"><span>06</span>Entrada del tórax</button>
  <button type="button" data-scroll="an02b-kateter"><span>07</span>Catéter central</button>
  <button type="button" data-scroll="an02b-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an02b-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an02b-ozet"><span>10</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec" id="an02b-kalp">
  <h2>Del tubo cardíaco a las cuatro cavidades</h2>
  <p class="intro">Al principio, la entrada venosa y la salida arterial están dispuestas una tras otra en un solo tubo; con el plegamiento del tubo quedan una detrás de la otra. [[K5 s. 92]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo se separan las cavidades comunes?</h3></div><div data-viz="an02b_bolunme"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Los surcos externos del tubo delimitan, de atrás hacia delante, el seno venoso, la aurícula, el ventrículo y el bulbo cardíaco. [[K5 s. 92]] En el tubo en crecimiento, el extremo venoso caudal pasa por detrás del extremo arterial cefálico. [[K5 s. 92]] El seno se incorpora a la aurícula y el bulbo al ventrículo. [[K5 s. 92]] Por ello, en el adulto las aurículas y las grandes venas quedan por detrás de los ventrículos y de las raíces de las grandes arterias. [[K5 s. 92]]</p>
  <h3>El tabique interauricular después del nacimiento</h3>
  <p>El foramen oval suele cerrarse por completo y en la cara septal de la aurícula derecha queda la fosa oval. [[K5 s. 92–93]] Según K5, en cerca del 10% de los adultos el foramen está funcionalmente cerrado, pero una sonda puede atravesarlo. [[K5 s. 93]]</p>
  <h3>Foramen interventricular transitorio</h3>
  <p>El tabique muscular asciende desde el vértice hacia los cojinetes. [[K5 s. 93]] El foramen interventricular transitorio, que queda por encima de su borde libre superior, se cierra cuando se forma la pequeña parte membranosa del tabique. [[K5 s. 93]] El trayecto en espiral de las dos grandes arterias, una en torno a la otra, procede de la división en espiral de la salida común. [[K5 s. 93]]</p>
  <div class="cols"><div class="card"><h3>Pared de la aurícula derecha</h3><p>La parte a la que se incorpora el seno venoso es lisa, y las dos venas cavas, que antes desembocaban en el seno, se abren ahora en la aurícula por orificios separados. [[K5 s. 93]] La parte abombada por los músculos pectíneos procede de la aurícula primitiva. [[K5 s. 93]]</p></div>
  <div class="card"><h3>Pared de la aurícula izquierda</h3><p>Cuando el tronco venoso pulmonar único inicial se incorpora a la aurícula, aparecen la parte de superficie lisa y los cuatro orificios separados de las venas pulmonares. [[K5 s. 93]] El origen de la parte trabeculada es la pared de la aurícula primitiva. [[K5 s. 93]]</p></div></div>

</section>
<section class="wrap blk ders-sec" id="an02b-ark">
  <h2>Arcos aórticos y nervios laríngeos recurrentes</h2>
  <p class="intro">La parte del arco que persiste en cada lado determina qué vaso rodea el nervio laríngeo recurrente. [[K5 s. 94–95]]</p>
  <div class="viz"><div class="viz-head"><h3>Observe dónde gira cada nervio, a la derecha y a la izquierda</h3></div><div data-viz="an02b_ark"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El tronco arterioso, que sale del bulbo cardíaco, da seis pares de arcos. [[K5 s. 93–94]] Estos arcos, equivalentes a las arterias que irrigan las hendiduras branquiales de los peces, se curvan hacia atrás a ambos lados de la faringe. [[K5 s. 94]] En cada lado desembocan en una aorta dorsal longitudinal; las dos aortas dorsales se fusionan en su parte distal y forman la aorta descendente. [[K5 s. 94]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Arco</th><th>Resultado final</th></tr></thead><tbody>
  <tr><th>Primero, segundo y quinto</th><td>El primero y el segundo desaparecen, y el quinto, rudimentario, también involuciona. [[K5 s. 94]]</td></tr>
  <tr><th>Tercer par</th><td>Se desarrollan las arterias carótidas. [[K5 s. 94]]</td></tr>
  <tr><th>Cuarto derecho</th><td>K5 relaciona con este arco el tronco braquiocefálico y la arteria subclavia derecha. [[K5 s. 94]]</td></tr>
  <tr><th>Cuarto izquierdo</th><td>Forma el arco aórtico definitivo, da la arteria subclavia izquierda y se une distalmente a la aorta descendente. [[K5 s. 94]]</td></tr>
  <tr><th>Sexto par</th><td>Cuando el tronco se divide longitudinalmente en aorta ascendente y tronco pulmonar, los sextos arcos quedan unidos al tronco pulmonar y dan las dos arterias pulmonares. [[K5 s. 94]] La conexión dorsal izquierda se observa como ductus arterioso en el feto y como ligamento arterioso en el adulto. [[K5 s. 94]]</td></tr>
  </tbody></table></div>
  <p>En las etapas iniciales el vago está lateral a la faringe, con los arcos aórticos interpuestos. [[K5 s. 94]] Las ramas que inervarán la laringe se dirigen medialmente desde el lado caudal de los arcos. [[K5 s. 94]] A medida que el cuello se alarga y el corazón desciende, las porciones de los nervios que pasan bajo los arcos también son arrastradas hacia abajo. [[K5 s. 94]]</p>
  <p>Cuando el ductus arterioso permanece abierto, el nervio recurrente izquierdo se encuentra justo al lado de este vaso. [[K5 s. 98]]</p>
</section>
<section class="wrap blk ders-sec" id="an02b-fetus">
  <h2>De la placenta al cerebro y de nuevo a la placenta</h2>
  <p class="intro">La sangre de las venas cavas inferior y superior entra en la aurícula derecha, pero, como las corrientes de las cavas tienen direcciones distintas, la mezcla es limitada. [[K5 s. 95]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare los dos cortocircuitos (shunts) en el feto y después del nacimiento</h3></div><div data-viz="an02b_fetus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="cols"><div class="card"><h3>Vía hacia el corazón y el cerebro</h3><p>La mayor parte de la sangre oxigenada que llega de la placenta por la vena umbilical alcanza la vena cava inferior a través del conducto venoso, sin pasar por el hígado. [[K5 s. 95]] La válvula situada en la desembocadura de la cava dirige esta corriente hacia el foramen oval. [[K5 s. 95]] En la aurícula izquierda se suma a esta corriente una pequeña cantidad de sangre con poco oxígeno que vuelve de los pulmones. [[K5 s. 95–96]]</p><p>La sangre que sale del ventrículo izquierdo hacia la aorta ascendente llega al cerebro por las arterias vertebrales y carótidas, y al corazón por las coronarias. [[K5 s. 96]]</p></div>
  <div class="card"><h3>Vía hacia la parte inferior del cuerpo</h3><p>La sangre pobre en oxígeno de la vena cava superior se dirige al ventrículo derecho a través de la válvula tricúspide. [[K5 s. 95]] Como los pulmones fetales aún no funcionan, la mayor parte de la sangre del tronco pulmonar pasa a la aorta descendente a través del ductus arterioso. [[K5 s. 96]]</p><p>Esta sangre irriga los órganos abdominales y las extremidades inferiores y regresa a la placenta para reoxigenarse. Lo hace por las arterias umbilicales, ramas de las arterias ilíacas internas. [[K5 s. 96]]</p></div></div>
  <h3>¿Qué presiones cambian con la primera respiración?</h3>
  <p>Al expandirse los pulmones, los vasos pulmonares tortuosos se enderezan, la resistencia pulmonar desciende con rapidez y aumenta el flujo de la arteria pulmonar. [[K5 s. 96]] Mientras aumenta la resistencia sistémica, la presión de la aurícula derecha desciende y la de la aurícula izquierda aumenta. [[K5 s. 96]] La diferencia de presión empuja los dos tabiques uno contra otro y cierra funcionalmente el foramen oval. [[K5 s. 96]]</p>
  <p>El aumento de la tensión de oxígeno contrae la pared muscular del ductus arterioso y produce primero el cierre funcional. [[K5 s. 96]] La obliteración completa se produce en los 2–3 meses siguientes. [[K5 s. 96]] Tras cortar el cordón, la trombosis y la obliteración de los vasos umbilicales se desarrollan en 3–4 semanas, pero inmediatamente después del nacimiento estos vasos pueden utilizarse para transfusión. [[K5 s. 96]]</p>
  <details class="an02b-okuma"><summary>Distinga los dos conductos fetales fijándose solo en su entrada y su salida.</summary><p>Si sigue la sangre que vuelve de la placenta, el paso que busca está a la altura del hígado y llega a la cava inferior. [[K5 s. 95]] Si sigue la sangre que sale del ventrículo derecho, el paso va del tronco pulmonar a la aorta descendente. [[K5 s. 96]] En el mismo feto, la primera vía lleva al corazón sangre relativamente bien oxigenada, mientras que la segunda dirige a la parte inferior del cuerpo la mayor parte de la sangre pobre en oxígeno. [[K5 s. 95–96]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-anomali">
  <h2>Localización de la abertura y de la estenosis en las anomalías congénitas</h2>
  <p class="intro">Los trastornos del desarrollo del corazón y de las grandes arterias pueden afectar a una sola estructura o presentarse combinados. [[K5 s. 96]]</p>
  <p><b>Posición.</b> En la dextroposición, el corazón y los vasos que salen de él son la imagen especular de la disposición habitual. [[K5 s. 96]] También todos los órganos abdominales pueden estar invertidos (situs inversus). [[K5 s. 96]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Defecto</th><th>Hallazgo distintivo</th></tr></thead><tbody>
  <tr><th>Foramen oval permeable persistente</th><td>Aparece en cerca del 10% de las personas y se cuenta entre los defectos septales. [[K5 s. 96]]</td></tr>
  <tr><th>Ostium secundum</th><td>La comunicación interauricular se sitúa en la parte superior del tabique y el cierre quirúrgico es relativamente fácil. [[K5 s. 96]]</td></tr>
  <tr><th>Ostium primum</th><td>El defecto está justo por encima del límite auriculoventricular y puede haber también un defecto del tabique interventricular membranoso, por lo que su reparación es más difícil. [[K5 s. 96]]</td></tr>
  <tr><th>Comunicación interventricular</th><td>Una abertura amplia puede convertir los dos ventrículos en una sola cavidad y dar lugar a un corazón de tres cámaras. [[K5 s. 96]]</td></tr>
  <tr><th>Estenosis pulmonar</th><td>La estenosis puede localizarse en el tronco pulmonar, en la válvula o en el infundíbulo del ventrículo derecho. [[K5 s. 96]] Si la presión del ventrículo derecho hipertrófico aumenta lo suficiente, la sangre pasa a la izquierda por el defecto septal asociado y el niño puede ser cianótico al nacer. [[K5 s. 96–97]]</td></tr>
  <tr><th>Ductus arterioso persistente</th><td>El nervio laríngeo recurrente izquierdo pasa cerca del ductus abierto. [[K5 s. 98]] Si este defecto, relativamente frecuente, no se corrige, se desarrollan hipertrofia progresiva del corazón izquierdo e hipertensión pulmonar. [[K5 s. 97]]</td></tr>
  </tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>Localice en el corte los cuatro hallazgos de la tetralogía de Fallot</h3></div><div data-viz="an02b_fallot"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>K5 presenta la tetralogía de Fallot como la asociación más frecuente de anomalías congénitas que producen cianosis. [[K5 s. 97]] El tabique en espiral divide la salida de forma desigual y, junto al tronco pulmonar estrecho, la aorta ancha cabalga sobre los dos ventrículos. [[K5 s. 97]] El tabique desplazado no cierra la abertura interventricular y la estenosis pulmonar provoca hipertrofia del ventrículo derecho. [[K5 s. 97]]</p>
  <h3>En la coartación, ¿de dónde recibe sangre la parte inferior del cuerpo?</h3>
  <p>Se piensa que la coartación se relaciona con una alteración del proceso que cierra el ductus. [[K5 s. 97]] La estenosis extensa puede ir desde la arteria subclavia izquierda hasta un ductus ampliamente abierto, y el ductus irriga la parte inferior del cuerpo. [[K5 s. 97]] En estos lactantes suele haber otros defectos y la muerte temprana es frecuente. [[K5 s. 97]]</p>
  <p>La estenosis corta, más frecuente, se sitúa a la altura del ligamento arterioso o del ductus abierto. [[K5 s. 97]] Las conexiones de las arterias alrededor de la escápula con las intercostales, y de las arterias torácicas internas con las epigástricas inferiores, mantienen la circulación de las extremidades inferiores. [[K5 s. 97–98]] Los vasos dilatados pueden palparse en los bordes de la escápula, y las arterias intercostales dilatadas provocan en la radiografía muescas en los bordes inferiores de las costillas. [[K5 s. 98]]</p>
  <p><b>Otras anomalías arteriales.</b> El arco puede ser derecho o doble. [[K5 s. 98]] Una arteria subclavia derecha anómala, que sale de la aorta dorsal y pasa por detrás del esófago, rara vez puede causar disfagia lusoria. [[K5 s. 98]] Si la división del tronco arterioso es incompleta, puede quedar una fístula congénita poco frecuente entre la aorta y la arteria pulmonar, la ventana aortopulmonar. [[K5 s. 98]]</p>
  <details class="an02b-okuma"><summary>¿Cómo explicaría la cianosis de un niño sin limitarse a enumerar los cuatro hallazgos?</summary><p>Muestre primero la estenosis que dificulta el vaciado del ventrículo derecho. [[K5 s. 96–97]] A continuación siga las dos salidas separadas. [[K5 s. 97]] La sangre desaturada puede pasar al ventrículo izquierdo por la abertura interventricular, y la aorta ancha, que se abre a ambos ventrículos, también puede recibirla directamente del ventrículo derecho. [[K5 s. 97]] Así se entiende de dónde procede la sangre que se mezcla en la circulación sistémica. [[K5 s. 97]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-juguler">
  <h2>Reconocer la vena yugular interna en un corte</h2>
  <p class="intro">La vena yugular interna, continuación del seno sigmoideo, va desde el agujero yugular hasta su unión con la vena subclavia, por detrás del extremo esternal de la clavícula. [[K5 s. 98]]</p>
  <div class="viz"><div class="viz-head"><h3>Vaina carotídea derecha · vista transversal desde abajo</h3></div><div data-viz="an02b_kilif"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>En la vaina carotídea, la vena está lateral a la carótida interna por arriba y a la carótida común por abajo. [[K5 s. 99]] En el triángulo anterior pasa superficial a la carótida externa, donde el latido de la arteria suele verse y palparse. [[K5 s. 99]] Más abajo, la vena se sitúa en profundidad respecto al músculo esternocleidomastoideo. [[K5 s. 99]]</p>
  <ul class="ozet">
  <li><b>Nervios.</b> El vago está entre los dos vasos, algo posterior, y la cadena simpática asciende inmediatamente por detrás de la vaina. [[K5 s. 99]] Por esta proximidad, los dos vasos y los dos nervios comparten las relaciones con las estructuras vecinas. [[K5 s. 99]]</li>
  <li><b>Ganglios linfáticos.</b> La cadena cervical profunda está cerca de la vena y, en la afectación maligna o inflamatoria, los ganglios pueden adherirse firmemente a la pared venosa. [[K5 s. 99]]</li>
  <li><b>Afluentes directos.</b> El plexo venoso faríngeo, la vena facial común, la vena lingual y las venas tiroideas superior y media desembocan en la yugular interna. [[K5 s. 99]]</li></ul>
  <h3>Siga las venas superficiales desde sus uniones</h3>
  <p>La disposición de las venas superficiales es variable. [[K5 s. 99]] En la disposición habitual, la vena temporal superficial se une con la vena maxilar, que drena el plexo pterigoideo, y forma la vena retromandibular. [[K5 s. 99–100]] Tras la bifurcación dentro de la parótida, la rama anterior se une con la vena facial, y la vena facial común resultante desemboca en la yugular interna. [[K5 s. 99–100]] La rama posterior continúa como vena yugular externa. [[K5 s. 99–100]] La vena auricular posterior también forma parte de esta disposición superficial habitual. [[K5 s. 100]]</p>
  <div class="cols"><div class="card"><h3>Yugular externa</h3><p>Cruza el esternocleidomastoideo dentro de la fascia superficial y pasa por el techo del triángulo posterior. [[K5 s. 100]] A 2,5 cm por encima de la clavícula perfora la fascia profunda y desemboca en la vena subclavia. [[K5 s. 100]] Como la fascia puede mantener la luz abierta, en la vena desgarrada justo en este punto puede entrar aire y provocar una embolia. [[K5 s. 100]]</p></div>
  <div class="card"><h3>Yugular anterior</h3><p>A cada lado de la línea media desciende una vena que cruza el istmo tiroideo. [[K5 s. 100]] Justo por encima del esternón se comunica con la del lado contrario; después se dirige lateralmente en profundidad respecto al esternocleidomastoideo y desemboca en la yugular externa. [[K5 s. 100]]</p></div></div>
  <details class="an02b-okuma"><summary>En el cuello, yendo de la superficie a la profundidad, ¿cómo distingue las dos venas yugulares?</summary><p>Localice primero el músculo esternocleidomastoideo. [[K5 s. 99–100]] El vaso que cruza el músculo por encima es la yugular externa y se dirige al techo del triángulo posterior. [[K5 s. 100]] El vaso que desciende en profundidad respecto al músculo junto con la carótida es la yugular interna. [[K5 s. 99]] En el corte, señale primero la arteria y la vena, luego el vago por detrás de ambas y, por último, la cadena simpática por detrás de la vaina común. [[K5 s. 99]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-birlesim">
  <h2>De la vena subclavia a la vena cava superior</h2>
  <p class="intro">A ambos lados, la unión venosa está por detrás de la articulación esternoclavicular, pero la longitud y la dirección de los trayectos hasta la vena cava superior son distintas. [[K5 s. 100–101]]</p>
  <div class="viz"><div class="viz-head"><h3>Grandes venas de la raíz del cuello · vista anterior</h3></div><div data-viz="an02b_venler"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>La vena axilar recibe el nombre de vena subclavia en el borde externo de la primera costilla. [[K5 s. 100]] Abre un surco poco profundo en la cara superior de la costilla, primero se arquea hacia arriba y luego se dirige medialmente, hacia abajo y algo hacia delante. [[K5 s. 100]] En el borde medial del escaleno anterior se une con la yugular interna. [[K5 s. 100]]</p>
  <ul class="ozet">
  <li><b>Relaciones anteriores de la vena subclavia.</b> La clavícula y el músculo subclavio están por delante del vaso. [[K5 s. 100]] A la izquierda, la porción terminal del conducto torácico desemboca en la vena subclavia. [[K5 s. 100]]</li>
  <li><b>Venas braquiocefálicas (innominadas).</b> Ambas se sitúan lateralmente a la carótida común y por delante del escaleno anterior. [[K5 s. 100]] Reciben las venas vertebral, tiroidea inferior y torácica interna; estos afluentes se corresponden con las ramas que salen de la primera porción de la arteria subclavia. [[K5 s. 100]]</li>
  <li><b>Trayecto derecho.</b> La vena braquiocefálica derecha, de unos 3 cm, desciende verticalmente por detrás del borde derecho del manubrio. [[K5 s. 100]] El nervio frénico derecho, que desciende lateral a ella, separa la vena de la pleura. [[K5 s. 100]]</li>
  <li><b>Trayecto izquierdo.</b> La vena izquierda, de unos 6 cm, desciende oblicuamente por detrás del manubrio y pasa por encima del arco aórtico, por delante de la carótida común izquierda, la tráquea y el tronco braquiocefálico. [[K5 s. 101]] Además recibe la vena tímica y la vena intercostal superior izquierda. [[K5 s. 101]]</li>
  <li><b>Unión.</b> En el borde inferior del primer cartílago costal las dos venas forman la vena cava superior; el punto donde desemboca la vena ácigos está por debajo de esta unión. [[K5 s. 101]]</li></ul>
  <div class="note"><b>Cúpula pleural.</b> La cúpula, cubierta por la fascia de Sibson, sobresale 2,5 cm por encima del tercio medial de la clavícula. [[K5 s. 101]] Este abombamiento, visible en la radiografía, depende de la inclinación de la abertura torácica superior. [[K5 s. 101]] Como la pleura está inmediatamente por detrás de las venas yugulares internas y braquiocefálicas, en esta región la aguja puede perforar la pleura y causar neumotórax. [[K5 s. 101]]</div>
  <details class="an02b-okuma"><summary>Si se ocultaran las etiquetas de lado en la vista anterior, ¿cómo encontraría la derecha y la izquierda?</summary><p>Localice los dos ángulos donde se unen las venas yugular interna y subclavia, y avance desde cada una hasta el origen de la cava. [[K5 s. 100–101]] El trayecto largo y oblicuo que cruza la línea media por detrás del manubrio está en el lado izquierdo del paciente. [[K5 s. 101]] La vena corta del lado opuesto es la derecha y, al descender, el nervio frénico derecho la acompaña por su cara lateral. [[K5 s. 100]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-kateter">
  <h2>Trayecto del catéter venoso central y posición de la punta</h2>
  <p class="intro">En el acceso yugular, la ecografía muestra la punta de la aguja. [[K5 s. 102–103]] La posición del catéter que queda colocado se comprueba con una radiografía. [[K5 s. 102]]</p>
  <div class="viz"><div class="viz-head"><h3>Punta de la aguja en el cuello y punta del catéter en el tórax</h3></div><div data-viz="an02b_kesit"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>¿Con qué finalidad y por qué vía?</h3>
  <p>El acceso a las venas del cuello y del mediastino superior se utiliza en la cirugía de alto riesgo y en cuidados intensivos, pero también en cuidados intermedios y en planta. [[K5 s. 101]] Por esta vía pueden realizarse la monitorización de la presión venosa central, el cateterismo cardíaco derecho y, si es necesario, con un catéter de arteria pulmonar, la medición del gasto cardíaco y de la saturación venosa mixta de oxígeno (SvO₂). [[K5 s. 101]]</p>
  <p>Otras aplicaciones son la transfusión rápida de sangre, la nutrición parenteral prolongada, el tratamiento farmacológico intravenoso y la colocación de marcapasos. [[K5 s. 98]] [[K5 s. 101]] En quirófano y en cuidados intensivos se utilizan catéteres de varias luces. [[K5 s. 102]] Las vías más frecuentes son las venas yugular y subclavia. [[K5 s. 102]] Una cánula larga introducida desde la fosa antecubital puede enrollarse sobre sí misma o girar hacia arriba y entrar en la yugular interna. [[K5 s. 102]]</p>
  <div class="cols"><div class="card"><h3>Vía subclavia</h3>
  <p>Esta vía se prefiere para catéteres tunelizados de larga duración, como el de Hickman. [[K5 s. 103]] El riesgo de infección es menor que en la vía yugular y, sobre todo, que en la femoral, y hay datos que sugieren que otras complicaciones mayores también podrían disminuir. [[K5 s. 103]] No es necesario girar la cabeza, el punto de entrada es más cómodo y resulta más fácil mantener el catéter fijo durante mucho tiempo. [[K5 s. 103]]</p>
  <p>En el abordaje infraclavicular, el más utilizado, el punto de entrada está justo debajo de la clavícula, en la unión de los tercios medio y medial del hueso. [[K5 s. 103]] La aguja se avanza hacia la escotadura supraesternal, con guía ecográfica, hasta aspirar sangre. [[K5 s. 103]] La vena suele estar a 1–2 cm por debajo de la clavícula. [[K5 s. 103]]</p>
  <p>En la técnica de Seldinger, la guía metálica pasa por la aguja y, una vez dilatado el trayecto, el catéter se avanza sobre la guía. [[K5 s. 103]] En el acceso subclavio derecho se usa con frecuencia un catéter más corto, de 15 cm, para reducir la probabilidad de que avance hasta la aurícula derecha. [[K5 s. 103]]</p>
  <p>Localizar la vena con ecografía puede ser difícil y durante la ventilación mecánica aumenta el riesgo de neumotórax. [[K5 s. 103]] Si se punciona accidentalmente la arteria subclavia no es posible comprimir el vaso y, en el lado izquierdo, también puede lesionarse el conducto torácico. [[K5 s. 103–104]]</p></div>
  <div class="card"><h3>Vía yugular interna</h3>
  <p>Se elige con frecuencia para catéteres de corta duración en cuidados intensivos y cuando la vía subclavia no es adecuada. [[K5 s. 104]] De los accesos alto y bajo, el más utilizado es el bajo. [[K5 s. 104]] Con el paciente en decúbito supino se gira la cabeza hacia el lado contrario y, si es seguro, se inclina 10–20° con la cabeza hacia abajo para dilatar las venas. [[K5 s. 104]]</p>
  <p>La referencia superficial es el punto medio entre las inserciones mastoidea y esternal del esternocleidomastoideo. [[K5 s. 104]] Justo medial al borde medial del músculo se palpa el pulso carotídeo. [[K5 s. 104]] La vena se sitúa lateralmente al pulso carotídeo, por lo general por debajo del vientre muscular, y en manos expertas puede palparse como una estructura blanda llena de líquido. [[K5 s. 104]]</p>
  <p>Más abajo, la vena pasa por debajo del surco entre las cabezas esternal y clavicular del músculo. [[K5 s. 104–105]] La dirección clásica es hacia el pezón del mismo lado, y la aguja puede formar unos 30–40° con la piel. [[K5 s. 105]] Al avanzar se busca la entrada en la vena con aspiración continua; en el adulto la vena suele estar a 1–2 cm de profundidad. [[K5 s. 105]] La guía metálica se pasa por la aguja. [[K5 s. 105]]</p></div></div>
  <h3>Comprobación de la posición</h3>
  <p>K5 recomienda la ecografía bidimensional en todas las colocaciones de catéter venoso central; el dispositivo puede utilizarse en el acceso subclavio y yugular, y en la imagen en tiempo real pueden seguirse las estructuras vecinas y la punta de la aguja. [[K5 s. 102–103]] En el acceso yugular se emplea ampliamente la guía en tiempo real. [[K5 s. 105]] K5 describe la sangre venosa como de color oscuro y con flujo no pulsátil. [[K5 s. 103]] Los catéteres son radioopacos y la posición de la cánula que va a quedar colocada se comprueba con una radiografía. [[K5 s. 102]]</p>
  <h3>Recuerde la complicación a partir de la anatomía</h3>
  <p>Como se han descrito morbilidad grave y muerte, sobre todo en manos inexpertas, K5 insiste en conocer las complicaciones y en asegurarse de que exista una indicación clara. [[K5 s. 102]]</p>
  <ul class="ozet">
  <li><b>Vaso y pleura.</b> Tras la anticoagulación puede desarrollarse un hematoma grande. [[K5 s. 102]] Las tasas que K5 señala para las técnicas a ciegas son del 3% para el neumotórax y del 9,4% para la punción carotídea. [[K5 s. 102]] También se han descrito hemotórax, vasoespasmo o embolia carotídea y fístula arteriovenosa. [[K5 s. 102]]</li>
  <li><b>Catéter y tejidos vecinos.</b> Pueden producirse embolia aérea o embolia por catéter, tromboflebitis, entrada accidental en el ventrículo derecho, taponamiento por hemopericardio y punción del manguito del tubo traqueal. [[K5 s. 102]] En lactantes se ha descrito tortícolis tardía. [[K5 s. 102]] Los líquidos y fármacos que escapan a los tejidos del cuello o del tórax por una cánula parcialmente extraída pueden causar daño químico. [[K5 s. 102]]</li>
  <li><b>Infección.</b> K5 señala como complicación más frecuente la sepsis asociada al catéter, con una frecuencia de hasta el 10% y una mortalidad de alrededor del 20% cuando se desarrolla. [[K5 s. 102]] Salvo en circunstancias excepcionales, la colocación debe ser totalmente aséptica, y muchos catéteres están recubiertos de antibiótico. [[K5 s. 102]]</li></ul>
  <details class="an02b-okuma"><summary>¿La aspiración de sangre venosa y la posición de la punta del catéter responden a la misma pregunta?</summary><p>En el acceso yugular, la aspiración sirve para valorar si la aguja alcanza la luz de la vena mientras avanza. [[K5 s. 105]] La posición final del catéter es una cuestión anatómica distinta, porque el catéter que avanza sobre la guía puede llegar hasta la aurícula derecha. [[K5 s. 103]] Por ello, al describir la posición deseada de la punta, indique tanto el nombre del vaso como el nivel. [[K5 s. 103]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-p1">
  <h2>Part I · Preguntas de verdadero o falso con varios enunciados</h2><p>Responda cada enunciado de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="an02b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an02b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an02b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an02b-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Va a colocar un catéter venoso central por la vena yugular interna derecha. ¿Cómo reconoce la vena en un corte transversal del cuello? Explique el trayecto que seguirá el catéter, su objetivo y la relación de esta vía con la pleura.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
  <li>En la parte baja del cuello, la vena se encuentra por debajo del surco entre las dos cabezas del esternocleidomastoideo. [[K5 s. 104–105]]</li>
  <li>La vena está lateral a la carótida común, el vago está entre los dos vasos y algo por detrás, y la cadena simpática está inmediatamente por detrás de la vaina. [[K5 s. 99]]</li>
  <li>Con ecografía en tiempo real puede observarse la relación entre la punta de la aguja y las estructuras vecinas. [[K5 s. 102–103]]</li>
  <li>La vena se une con la vena subclavia por detrás de la articulación esternoclavicular, y la vena braquiocefálica derecha desciende por detrás del borde derecho del manubrio. [[K5 s. 100]]</li>
  <li>La pleura está inmediatamente por detrás de las venas y su cúpula sobresale 2,5 cm por encima del tercio medial de la clavícula. [[K5 s. 101]] La perforación de la pleura puede causar neumotórax. [[K5 s. 101]]</li>
  <li>El objetivo es el interior de la vena cava superior, a la altura de su entrada en la aurícula derecha. [[K5 s. 103]] La posición del catéter que va a quedar colocado se comprueba en la radiografía. [[K5 s. 102]]</li></ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Primero muestre, en un corte del lado derecho del cuello, la vaina carotídea y los dos nervios. Después, en la vista anterior, una las dos venas braquiocefálicas y marque la punta del catéter. [[K5 s. 99–101]] [[K5 s. 103]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> En el acceso subclavio izquierdo, ¿qué estructura linfática está en riesgo? ¿Por qué el desgarro de la vena yugular externa en el punto en que atraviesa la fascia puede causar embolia aérea? [[K5 s. 100]] [[K5 s. 103–104]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an02b-ozet">
  <h2>Resumen</h2><ul class="ozet">
  <li>La superposición de los dos tabiques auriculares forma en el feto una válvula que se abre de derecha a izquierda. [[K5 s. 92–93]]</li>
  <li>La involución asimétrica de los arcos deja el nervio recurrente derecho en torno a la arteria subclavia y el izquierdo en torno al ligamento arterioso. [[K5 s. 94–95]]</li>
  <li>En el feto, la orientación de las corrientes de las cavas hace que la sangre muy oxigenada llegue primero al cerebro y al corazón. [[K5 s. 95–96]]</li>
  <li>En la tetralogía de Fallot, la sangre que pasa del ventrículo derecho tanto por el defecto septal como a la aorta cabalgante contribuye a la cianosis. [[K5 s. 97]]</li>
  <li>Cada vena braquiocefálica nace de la unión de las venas yugular interna y subclavia de su lado; la derecha es corta y vertical, y la izquierda larga y oblicua. [[K5 s. 100–101]]</li>
  <li>En el acceso venoso, la ecografía permite seguir la punta de la aguja, y la posición final del catéter radioopaco que va a quedar colocado se comprueba con una radiografía. [[K5 s. 102–103]]</li></ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/02a">← Pericardio y corazón</a><a href="#/dersler/anatomi/03a">Siguiente: Vértebras cervicales, torácicas y lumbares →</a></nav>
</section>`,
};
