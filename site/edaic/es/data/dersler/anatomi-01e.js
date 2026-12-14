VERI.sorular = VERI.sorular || {};
VERI.sorular['an01e-1'] = {
  no: 1, kok: 'Mediastino, proyección de superficie y hilio', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 56–63]]',
  onermeler: [
    { t: 'A medio camino entre la inspiración y la espiración, el borde inferior cruza la sexta costilla en la línea axilar media.', d: false, n: 'Falso. El borde inferior cruza la sexta costilla en la línea medioclavicular y la octava en la línea axilar media. [[K5 s. 61]]' },
    { t: 'La estructura situada por encima de la raíz izquierda es el cayado aórtico.', d: true, n: 'Verdadero. El cayado aórtico pasa por encima de la raíz izquierda. [[K5 s. 62]]' },
    { t: 'En el hilio, el bronquio del lóbulo superior derecho está por delante de los vasos pulmonares.', d: false, n: 'Falso. El bronquio del lóbulo superior derecho está por encima y por detrás de estos vasos. [[K5 s. 62]]' },
    { t: 'La escotadura cardiaca izquierda está por detrás de los cartílagos costales quinto y sexto.', d: true, n: 'Verdadero. La escotadura cardiaca del borde anterior izquierdo pasa por detrás de estos dos cartílagos. [[K5 s. 61]]' },
    { t: 'El mediastino anterior está dentro del pericardio.', d: false, n: 'Falso. El mediastino anterior se sitúa entre el esternón y el pericardio. [[K5 s. 57]]' },
  ],
};
VERI.sorular['an01e-2'] = {
  no: 2, kok: 'Anatomía segmentaria y broncoscopia', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 63–67]]',
  onermeler: [
    { t: 'El bronquio apical del lóbulo inferior derecho se dirige directamente hacia atrás.', d: true, n: 'Verdadero. Esta orientación explica la acumulación de cuerpos extraños y secreciones en el paciente encamado. [[K5 s. 63]]' },
    { t: 'Los bronquios segmentarios de la língula se dividen en medial y lateral.', d: false, n: 'Falso. En la língula, las ramas son superior e inferior. [[K5 s. 66]]' },
    { t: 'En el lóbulo superior izquierdo, los bronquios apical y posterior suelen salir de un tronco común.', d: true, n: 'Verdadero. La rama anterior suele salir por separado y las otras dos comparten el tronco apicoposterior. [[K5 s. 65]]' },
    { t: 'En la entrada del bronquio lobar superior derecho suelen observarse tres orificios similares.', d: true, n: 'Verdadero. Los orificios apical, anterior y posterior dan el aspecto de tres cuernos. [[K5 s. 67]]' },
    { t: 'El bronquio basal posterior derecho es la más pequeña de las ramas basales.', d: false, n: 'Falso. La rama basal más grande es la posterior, que continúa la dirección del bronquio del lóbulo inferior. [[K5 s. 64]]' },
  ],
};
VERI.sorular['an01e-3'] = {
  no: 3, kok: 'Circulación, linfáticos e inervación', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 69–71]]',
  onermeler: [
    { t: 'Las tributarias de las venas pulmonares pasan entre los segmentos vecinos.', d: true, n: 'Verdadero. Esta disposición ayuda a encontrar el límite en la resección segmentaria. [[K5 s. 70]]' },
    { t: 'La sangre del lóbulo medio derecho drena en la vena pulmonar superior derecha.', d: true, n: 'Verdadero. Los lóbulos superior y medio drenan en la aurícula izquierda por la misma vena superior. [[K5 s. 70]]' },
    { t: 'El plexo linfático profundo se extiende más allá de los conductos alveolares.', d: false, n: 'Falso. El plexo profundo drena los bronquios y no llega a los espacios aéreos distales a los conductos alveolares. [[K5 s. 71]]' },
    { t: 'Las fibras vagales que llegan al músculo bronquial producen broncoconstricción.', d: true, n: 'Verdadero. El vago contrae el músculo bronquial y, con fibras secretomotoras parasimpáticas, estimula la secreción de las glándulas. [[K5 s. 71]]' },
    { t: 'El edema de la pared bronquial comprime las venas de baja presión antes que las arterias.', d: true, n: 'Verdadero. La dificultad para el drenaje venoso agrava el edema de la mucosa y la obstrucción bronquial. [[K5 s. 71]]' },
  ],
};

SAYFALAR['dersler/anatomi/01e'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 1 · Lección 01e', baslik: 'Mediastino y pulmones',
  lede: 'Al llegar a la carina con el broncoscopio, ¿cómo distingue el bronquio principal derecho del izquierdo? Trace primero la proyección del pulmón sobre la pared torácica y siga después el trayecto desde el hilio hasta el bronquio segmentario y el alvéolo.',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
    <button type="button" data-scroll="an01e-mediasten"><span>01</span>Mediastino</button>
    <button type="button" data-scroll="an01e-loblar"><span>02</span>Lóbulos y cisuras</button>
    <button type="button" data-scroll="an01e-hilus"><span>03</span>Hilio</button>
    <button type="button" data-scroll="an01e-segment"><span>04</span>Segmentos</button>
    <button type="button" data-scroll="an01e-bronkoskopi"><span>05</span>Broncoscopia</button>
    <button type="button" data-scroll="an01e-duvar"><span>06</span>Pared y alvéolo</button>
    <button type="button" data-scroll="an01e-kan"><span>07</span>Circulación</button>
    <button type="button" data-scroll="an01e-lenf"><span>08</span>Linfa y nervios</button>
    <button type="button" data-scroll="an01e-gelisim"><span>09</span>Desarrollo</button>
    <button type="button" data-scroll="an01e-p1"><span>10</span>Part I</button>
    <button type="button" data-scroll="an01e-p2"><span>11</span>Part II</button>
    <button type="button" data-scroll="an01e-ozet"><span>12</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec" id="an01e-mediasten">
  <h2>Las cuatro divisiones del mediastino</h2>
  <p class="intro">Para describir el mediastino, que queda entre los dos sacos pleurales, usamos el pericardio como límite. [[K5 s. 56–57]]</p>
  <div class="viz"><div class="viz-head"><h3>Identifique las estructuras que rodean el pericardio</h3></div><div data-viz="an01e_bolmeler"></div><p class="viz-cap" aria-live="polite"></p></div>
</section>

<section class="wrap blk ders-sec" id="an01e-loblar">
  <h2>Proyecte los lóbulos sobre la pared torácica</h2>
  <p class="intro">Ambos pulmones tienen una cisura oblicua. [[K5 s. 61]] La cisura horizontal adicional de la derecha separa el lóbulo medio del superior. [[K5 s. 61]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare los lóbulos · pulmón derecho e izquierdo</h3></div><div data-viz="an01e_loblar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Forma</dt><dd>La cavidad pleural da al pulmón una forma aproximadamente cónica. [[K5 s. 57]] El pulmón, libre salvo en el hilio, tiene vértice, base, caras costal y medial, y bordes anterior, posterior e inferior. [[K5 s. 57]] El peso medio es de 620 g a la derecha y de 570 g a la izquierda. [[K5 s. 57]] Los pulmones son mayores y más pesados en el varón. [[K5 s. 57]]</dd></div>
    <div><dt>Vértice</dt><dd>En la base del cuello sobresale 4 cm por encima del tercio medial de la clavícula. [[K5 s. 57]] En la superficie sigue la línea de la pleura cervical. [[K5 s. 61]] Como la entrada del tórax es oblicua, por detrás no sobrepasa el cuello de la primera costilla. [[K5 s. 58]] En el surco que forma la arteria subclavia, entre la arteria y el vértice se interponen la pleura cervical y la fascia de Sibson. [[K5 s. 58]] Se puede perforar la pleura en el bloqueo supraclavicular del plexo braquial, en la punción de la vena subclavia y en las heridas penetrantes del cuello. [[K5 s. 57–58]]</dd></div>
    <div><dt>Base y cara costal</dt><dd>La base cóncava descansa sobre la cúpula del diafragma. [[K5 s. 58]] Como la cúpula derecha es más alta, el pulmón derecho, que es mayor, es más achatado. [[K5 s. 58]] Los surcos que deja la caja torácica en la cara costal se distinguen en una pieza endurecida con formol. [[K5 s. 58–59]]</dd></div>
    <div><dt>Borde anterior</dt><dd>Los bordes anteriores, finos, se insinúan entre la pared torácica y el pericardio. [[K5 s. 61]] A la derecha, el borde sigue la línea de la pleura mediastínica. [[K5 s. 61]] A la izquierda, la escotadura cardiaca, por detrás de los cartílagos costales quinto y sexto, deja una parte del ventrículo derecho en contacto con la pared solo a través del pericardio. [[K5 s. 61]]</dd></div>
    <div><dt>Borde inferior</dt><dd>La proyección de superficie del pulmón es más estrecha que la de la pleura parietal y cambia con la respiración. [[K5 s. 61]] A mitad de camino entre la inspiración y la espiración, marque el borde inferior en la 6.ª costilla en la línea medioclavicular, en la 8.ª en la línea axilar media y en la 10.ª junto a la columna, por detrás. [[K5 s. 61]] El desplazamiento entre las dos fases extremas de la respiración puede ser de 5–8 cm. [[K5 s. 61]]</dd></div>
    <div><dt>Cisura oblicua</dt><dd>A la derecha, se separa de la columna por detrás a la altura de la quinta costilla y desciende hacia delante siguiendo un trayecto justo por debajo de esta costilla. [[K5 s. 61–62]] Termina cerca de la unión costocondral, en el quinto espacio o en la sexta costilla. [[K5 s. 62]] A la izquierda, el inicio varía entre la tercera y la quinta costilla y el resto del trayecto es semejante al derecho. [[K5 s. 62]] Con el brazo elevado sobre la cabeza, el borde vertebral de la escápula es una referencia de superficie fiable de la cisura. [[K5 s. 62]]</dd></div>
    <div><dt>Cisura horizontal</dt><dd>Avanza horizontalmente desde el cartílago de la cuarta costilla derecha y se une a la cisura oblicua en la línea axilar media, a la altura de la quinta costilla o del quinto espacio. [[K5 s. 62]] Con frecuencia es incompleta o falta. [[K5 s. 62]]</dd></div>
    <div><dt>Variantes de las cisuras</dt><dd>La fusión en la parte superior de la cisura oblicua puede unir el segmento superior del lóbulo inferior con el lóbulo superior. [[K5 s. 62]] Las depresiones de superficie en los límites segmentarios a veces alcanzan la profundidad de una cisura independiente. [[K5 s. 62]] Si se profundiza la escotadura del límite superior de la língula, a la izquierda aparece una imagen de lóbulo medio. [[K5 s. 62]] En el vértice derecho, el arco de la ácigos y su mesenterio pleural pueden separar un lobulillo medial de la ácigos. [[K5 s. 62]] El aspecto varía desde un surco leve hasta un lóbulo grande, casi totalmente separado. [[K5 s. 62]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>¿La prominencia en forma de lengua de la izquierda es un lóbulo independiente?</summary>
    <p>En la imagen del pulmón izquierdo, localice primero los dos lados de la cisura oblicua. [[K5 s. 58]] Si sigue hacia arriba la prominencia en forma de lengua de la parte anteroinferior, verá que continúa con el lóbulo superior. [[K5 s. 65–66]]</p>
    <p>Una escotadura profunda en su borde superior puede hacer que la língula parezca un lóbulo medio independiente. [[K5 s. 62]] Confírmelo identificando el origen del bronquio: el bronquio lingular nace del bronquio del lóbulo superior izquierdo y el del lóbulo medio derecho, de la parte inferior del bronquio principal derecho. [[K5 s. 63–66]]</p>
  </details>
  <details class="an01e-okuma"><summary>¿Cómo trazaría la proyección pulmonar sobre el tórax del paciente?</summary>
    <p>Al dibujar el borde inferior derecho, diga primero qué fase de la respiración describe. [[K5 s. 61]] A mitad de camino entre la inspiración y la espiración, la sexta costilla que encuentra al bajar desde el centro de la clavícula está dos costillas por encima del nivel que buscará en la axila. [[K5 s. 61]]</p>
    <p>Para situar la cisura oblicua, eleve el brazo sobre la cabeza y siga el borde de la escápula que mira hacia la columna. [[K5 s. 62]] La cisura horizontal no la empiece por detrás: parta del cartílago de la cuarta costilla derecha y avance hacia la línea axilar media, donde se une a la cisura oblicua. [[K5 s. 62]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-hilus">
  <h2>Cara medial y raíz del pulmón</h2>
  <p class="intro">La parte posterior de la cara medial mira hacia la columna torácica y la anterior, hacia el mediastino. [[K5 s. 59]] La impresión cardiaca, anteroinferior al hilio, es más profunda a la izquierda. [[K5 s. 59]]</p>
  <div class="viz"><div class="viz-head"><h3>Cuatro direcciones alrededor de la raíz</h3></div><div data-viz="an01e_hilus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Cara medial derecha</dt><dd>La impresión cardiaca la forman la aurícula derecha y, en parte, el ventrículo derecho. [[K5 s. 59]] Las venas cavas superior e inferior, el arco de la ácigos que pasa sobre el hilio, el borde derecho del esófago, la tráquea, el vago derecho y el nervio frénico se relacionan con esta cara. [[K5 s. 59]] El vago derecho está sobre la tráquea y, en la cara medial del pulmón derecho, también se distingue el surco de la vena braquiocefálica. [[K5 s. 59]]</dd></div>
    <div><dt>Cara medial izquierda</dt><dd>La impresión cardiaca corresponde a la orejuela izquierda y al ventrículo izquierdo. [[K5 s. 59]] El cayado y la aorta descendente, la arteria subclavia izquierda y la carótida común izquierda, la vena braquiocefálica izquierda, la tráquea, el esófago, el vago izquierdo y el conducto torácico se relacionan con esta cara. [[K5 s. 59]] En la vista medial se muestra también la huella del nervio frénico. [[K5 s. 60]]</dd></div>
    <div><dt>Relaciones profundas</dt><dd>Al levantar el pulmón también pueden verse la primera costilla, la cadena simpática torácica y las fibras que se unen al nervio esplácnico mayor. [[K5 s. 60–61]] En la raíz derecha se distingue el borde pleural cortado junto con el bronquio y los vasos pulmonares. [[K5 s. 60]]</dd></div>
    <div><dt>Vaina de la raíz</dt><dd>La vaina pleural envuelve el bronquio, la arteria pulmonar, las dos venas pulmonares, los vasos bronquiales, los vasos linfáticos, los ganglios y los nervios autónomos. [[K5 s. 62]] Las estructuras de la raíz están entre los plexos nerviosos pulmonares anterior y posterior. [[K5 s. 62]]</dd></div>
    <div><dt>Orden interno de la raíz</dt><dd>Como el corazón y las raíces de los grandes vasos están por delante de los bronquios, en el hilio el bronquio queda por detrás de los vasos pulmonares. [[K5 s. 62]] Los vasos bronquiales se apoyan en la cara posterior del bronquio. [[K5 s. 62]] La arteria pulmonar sigue el borde superior de las aurículas, por lo que está por encima de las venas que desembocan en la aurícula izquierda. [[K5 s. 62]] A la derecha, el bronquio del lóbulo superior está tanto por encima como por detrás de los vasos. [[K5 s. 62]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>¿Con qué claves ordena las estructuras dentro de la raíz?</summary>
    <p>Siga mentalmente el trayecto de las dos venas pulmonares hasta la aurícula izquierda, en la que desembocan. [[K5 s. 62]] La arteria pulmonar, que viene del borde superior de las aurículas, queda por encima de estas venas. [[K5 s. 62]] Como el bronquio viene del plano situado detrás del corazón, en la sección está por detrás de los vasos pulmonares. [[K5 s. 62]] Si a la derecha ve también una sección bronquial por encima de los vasos, esto no altera la lógica: aunque está más arriba, el bronquio del lóbulo superior queda por detrás de los vasos. [[K5 s. 62]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-segment">
  <h2>Mapa de los bronquios segmentarios</h2>
  <p class="intro">Un segmento broncopulmonar tiene su propio bronquio, su rama de la arteria pulmonar y un parénquima separado del de los vecinos. [[K5 s. 63]] La resección, el drenaje postural y la localización radiológica se basan en esta disposición. [[K5 s. 63]]</p>
  <div class="viz"><div class="viz-head"><h3>Seleccione un lóbulo e identifique sus bronquios segmentarios</h3></div><div data-viz="an01e_segment"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Lóbulo superior derecho · 1–3</dt><dd>El bronquio principal da el bronquio del lóbulo superior en ángulo recto a unos 2,5 cm. [[K5 s. 63]] El bronquio del lóbulo superior se divide por primera vez tras recorrer aproximadamente 1 cm. [[K5 s. 63]] La rama apical (1) se dirige hacia arriba y hacia fuera, la posterior (2) hacia atrás, hacia fuera y ligeramente hacia arriba, y la anterior (3) hacia delante, ligeramente hacia fuera y hacia abajo. [[K5 s. 63–64]]</dd></div>
    <div><dt>Lóbulo medio derecho · 4–5</dt><dd>Tras dar origen al bronquio del lóbulo superior, el bronquio principal avanza unos 3 cm más. [[K5 s. 63]] El bronquio del lóbulo medio va hacia delante y abajo y se ramifica a 1–1,5 cm. [[K5 s. 63–64]] La arteria pulmonar pasa sobre este segmento intermedio, cuyo nombre exacto no está establecido. [[K5 s. 63]] En la nomenclatura antigua, la parte inferior del bronquio principal se denomina hiparterial y el bronquio del lóbulo superior derecho, por encima de la arteria, eparterial. [[K5 s. 63]]</dd></div>
    <div><dt>Lóbulo inferior derecho · 6</dt><dd>El bronquio del segmento apical (superior) nace frente al orificio del bronquio del lóbulo medio, justo por debajo de él o, a veces, a su misma altura. [[K5 s. 63]] Su tronco, de 1 cm como máximo, se dirige hacia atrás y da las ramas superior, medial y lateral. [[K5 s. 63]] En el paciente encamado, en esta rama dirigida hacia atrás se acumulan con frecuencia cuerpos extraños o secreciones que no se expulsan. [[K5 s. 63]]</dd></div>
    <div><dt>Lóbulo inferior derecho · 7–10</dt><dd>Unos 1,5 cm por debajo de la rama superior, de la cara medial del tronco principal sale el bronquio basal medial (cardiaco, 7). [[K5 s. 64]] A continuación, el basal anterior (8) se dirige hacia abajo, hacia delante y hacia fuera, y el basal lateral (9), hacia abajo y hacia fuera. [[K5 s. 64]] El basal posterior (10), la rama más grande, desciende hacia abajo y atrás en la dirección del tronco principal. [[K5 s. 64]]</dd></div>
    <div><dt>Lóbulo superior izquierdo · 1–3</dt><dd>El bronquio principal izquierdo avanza 5 cm antes de dar la rama del lóbulo superior. [[K5 s. 65]] Como la arteria pulmonar pasa en arco por encima del bronquio, a la izquierda no hay bronquio eparterial. [[K5 s. 65]] El bronquio del lóbulo superior recorre aproximadamente 1 cm en sentido lateral y se bifurca en una rama superior y otra inferior (lingular). [[K5 s. 65]] En la división superior suele separarse primero la rama anterior y después el tronco apicoposterior. [[K5 s. 64–65]] A veces las tres nacen de raíces separadas. [[K5 s. 65]]</dd></div>
    <div><dt>Língula · 4–5</dt><dd>La língula es la prominencia en forma de lengua de la parte anteroinferior del lóbulo superior izquierdo. [[K5 s. 65–66]] Su bronquio se dirige hacia abajo, hacia delante y ligeramente hacia fuera y se ramifica a 1–2 cm. [[K5 s. 64–66]] Esta dirección descendente explica que, en la infección y la bronquiectasia, la língula se afecte con frecuencia junto con el lóbulo inferior izquierdo. [[K5 s. 66]]</dd></div>

  </dl>
</section>

<section class="wrap blk ders-sec" id="an01e-bronkoskopi">
  <h2>Orientación en la broncoscopia</h2>
  <p class="intro">La carina es una cresta sagital corta, brillante y de borde afilado. [[K5 s. 66–67]] Como el bronquio principal derecho es más vertical, se ve algo a la izquierda de la línea media de la tráquea. [[K5 s. 67]]</p>
  <div class="viz"><div class="viz-head"><h3>Vista desde la tráquea hacia la bifurcación</h3></div><div data-viz="an01e_karina"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Tráquea</dt><dd>En la luz brillante, los anillos cartilaginosos son blancos y los espacios entre ellos, rojizos. [[K5 s. 66]] Donde pasa el cayado aórtico, la pared se aplana ligeramente y puede verse la pulsación del cayado. [[K5 s. 66]]</dd></div>
    <div><dt>Avance hacia la derecha</dt><dd>Es más fácil entrar en el bronquio principal derecho, más ancho y vertical. [[K5 s. 67]] Localice primero el orificio del bronquio lobar superior en la pared lateral. [[K5 s. 67]] En su interior, los orificios de las ramas apical, anterior y posterior tienen un calibre similar y dan un aspecto de tres cuernos. [[K5 s. 67]]</dd></div>
    <div><dt>Del lóbulo medio a la base</dt><dd>Junto al orificio anterior del bronquio lobar medio aparece una cresta horizontal. Por debajo de ella se accede al bronquio lobar inferior. [[K5 s. 67]] Primero se ve el orificio apical en la pared posterior y después el cardiaco en la pared medial. [[K5 s. 67]] Las tres últimas aberturas, muy agrupadas, son, de arriba abajo, la basal anterior, la lateral y la posterior. [[K5 s. 67]]</dd></div>
    <div><dt>Avance hacia la izquierda</dt><dd>Al volver a la tráquea y entrar en el bronquio principal izquierdo, se recorre una distancia mayor para llegar a el orificio del bronquio lobar superior en la pared lateral. [[K5 s. 67]] Poco después del orificio, el bronquio lobar superior se bifurca en una rama superior y otra lingular. [[K5 s. 67]] En el lóbulo inferior se ve primero la abertura apical, por detrás, y más distalmente las aberturas basales anterior, lateral y posterior. [[K5 s. 67]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>¿En qué lado está al mirar por el orificio del bronquio lobar superior?</summary>
    <p>A la derecha, al mirar dentro de la abertura de la pared lateral, cabe esperar tres orificios de tamaño similar. [[K5 s. 67]] A la izquierda, recorre un bronquio principal más largo hasta llegar a el orificio del bronquio lobar superior en la pared lateral y la primera división que encuentra es la que separa la división superior de la língula. [[K5 s. 67]]</p>
    <p>Valore ambas pistas en conjunto. Tanto el trayecto desde la carina como la ramificación que se observa al mirar por el orificio del bronquio lobar ayudan a identificar el lado. [[K5 s. 65–67]]</p>
  </details>
  <details class="an01e-okuma"><summary>Al encontrar el bronquio que se abre hacia atrás, ¿qué comprueba?</summary>
    <p>Determine primero que el broncoscopio está en el bronquio del lóbulo inferior. [[K5 s. 67]] En ambos lados el orificio apical está por detrás, así que no se puede decidir entre derecha e izquierda solo por su dirección. [[K5 s. 67]] A la derecha, más adelante se ven el orificio cardiaco medial y, a continuación, tres aberturas basales muy agrupadas. [[K5 s. 67]] A la izquierda, más allá de la rama apical se ven directamente los orificios basales anterior, lateral y posterior. [[K5 s. 67]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-duvar">
  <h2>De la pared bronquial al alvéolo</h2>
  <p class="intro">Siga la pared bronquial desde la luz hacia fuera: mucosa, membrana basal, submucosa elástica, músculo liso y capa fibrosa con cartílago. [[K5 s. 67]]</p>
  <div class="viz"><div class="viz-head"><h3>Las últimas seis estructuras a las que llega el aire</h3></div><div data-viz="an01e_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Epitelio de conducción</dt><dd>En la tráquea y los bronquios grandes se observan, sobre una membrana basal evidente, células basales, células fusiformes en el centro y, en la superficie, células cilíndricas ciliadas y células caliciformes que secretan moco. [[K5 s. 67]] En la inflamación crónica, con la intubación prolongada o tras la traqueostomía puede desarrollarse metaplasia a epitelio estratificado sin cilios. [[K5 s. 67]] En los bronquios finos, el epitelio se vuelve cúbico ciliado y las células caliciformes escasean. [[K5 s. 67]]</dd></div>
    <div><dt>Tejido elástico</dt><dd>En la submucosa, las fibras elásticas longitudinales se acompañan de una abundante red capilar y de tejido linfoide. [[K5 s. 68]] El retroceso elástico, al tender a alejar el pulmón de la pared torácica, contribuye a la presión intrapleural negativa. [[K5 s. 68]] Con la edad, el retroceso disminuye. [[K5 s. 68]] El libro lo relaciona con la disminución de la presión intrapleural, de la distensibilidad (compliancia) y de la capacidad residual funcional. [[K5 s. 68]]</dd></div>
    <div><dt>Red muscular</dt><dd>Las fibras de músculo liso situadas en profundidad respecto a la capa elástica forman una red geodésica que sigue el camino más corto entre dos puntos de la superficie. [[K5 s. 68]] Esta disposición limita el deslizamiento de las fibras y es adecuada para generar presión dentro del tubo y soportarla. [[K5 s. 68]] A medida que las ramas se estrechan, aumenta la proporción relativa de músculo, que alcanza su máximo en los bronquiolos terminales. [[K5 s. 68]] El músculo forma un esfínter en el paso del conducto alveolar al atrio y desaparece más distalmente. [[K5 s. 68]]</dd></div>
    <div><dt>Soporte cartilaginoso</dt><dd>Los anillos de los bronquios principales extrapulmonares dan paso, en las ramas intrapulmonares, a placas irregulares incluidas en la capa fibrosa externa. [[K5 s. 68]] Un cartílago en forma de silla de montar sostiene la bifurcación. [[K5 s. 68]] Los cartílagos, que se hacen más pequeños y escasos hacia distal, desaparecen en los bronquiolos de unos 0,6 mm de diámetro. [[K5 s. 68]]</dd></div>
    <div><dt>Bronquiolo y bronquiolo respiratorio</dt><dd>En el bronquiolo hay una lámina elástica fina entre el músculo relativamente grueso y el epitelio cúbico ciliado con pocas células caliciformes. [[K5 s. 68]] Los pequeños alvéolos de la pared del bronquiolo respiratorio y el epitelio cúbico sin cilios caracterizan la transición. [[K5 s. 68–69]]</dd></div>
    <div><dt>Lobulillo pulmonar primario</dt><dd>Un bronquiolo y todas sus ramificaciones forman el lobulillo pulmonar primario. [[K5 s. 69]]</dd></div>
    <div><dt>Barrera aire–sangre</dt><dd>Fuera del núcleo, el epitelio alveolar se reduce a solo 0,2 µm de grosor y en una preparación habitual con frecuencia no se distingue. [[K5 s. 67]] La microscopía electrónica y las tinciones especiales muestran que el epitelio sobre la fina membrana basal es continuo. [[K5 s. 67]] De la sangre al aire se atraviesan, por orden, la pared capilar, la membrana basal capilar, la membrana basal alveolar y el epitelio alveolar. [[K5 s. 67]]</dd></div>
    <div><dt>Surfactante</dt><dd>Entre las células alveolares planas, los grandes neumocitos tipo II, con vacuolas, secretan un complejo lipoproteico tensioactivo que evita el colapso de los alvéolos. [[K5 s. 67]] Su cantidad aumenta con la maduración fetal y la lecitina del líquido amniótico indica su producción. [[K5 s. 68]] La deficiencia debida a inmadurez o a un trastorno genético causa síndrome de dificultad respiratoria en el recién nacido. [[K5 s. 68]]</dd></div>
  </dl>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro dice que el surfactante puede encontrarse en el pulmón fetal a las 2–3 semanas. [[K5 s. 68]] Lo correcto es que la producción de surfactante por los neumocitos tipo II comienza en el segundo trimestre de la gestación.</aside>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro dice que con el envejecimiento disminuyen la distensibilidad pulmonar y la capacidad residual funcional. [[K5 s. 68]] Lo correcto es que, en el envejecimiento sano, al disminuir el retroceso elástico la distensibilidad pulmonar suele aumentar, la distensibilidad de la pared torácica disminuye y la capacidad residual funcional tiende a aumentar.</aside>
  <details class="an01e-okuma"><summary>¿Cómo reconoce el nivel en un corte de la vía aérea?</summary>
    <p>Busque primero el cartílago: el anillo corresponde al bronquio principal extrapulmonar y la placa irregular, al bronquio intrapulmonar. [[K5 s. 68]] Cuando el cartílago desaparece, observe el epitelio y si hay alvéolos en la pared. [[K5 s. 68–69]] Un epitelio cúbico ciliado que cubre una capa muscular relativamente gruesa sugiere un bronquiolo. [[K5 s. 68]] Si en la pared ya se abren alvéolos y las células cúbicas no tienen cilios, ha llegado al bronquiolo respiratorio. [[K5 s. 69]]</p>
  </details>
  <details class="an01e-okuma"><summary>¿Por qué una pared alveolar fina puede verse vacía en la preparación?</summary>
    <p>El epitelio entre el aire y la sangre capilar se adelgaza sobre todo al alejarse del núcleo celular. [[K5 s. 67]] Que en un corte habitual no se distingan los límites celulares no indica que haya huecos en el revestimiento epitelial. [[K5 s. 67]]</p>
    <p>El revestimiento continuo entre los núcleos y la membrana basal subyacente pueden demostrarse con métodos especiales. [[K5 s. 67]] Si observa una célula grande con vacuolas en esa misma superficie, no la confunda con la superficie plana de intercambio gaseoso. La función de esta célula de tipo II es secretar surfactante. [[K5 s. 67]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-kan">
  <h2>Las dos circulaciones del pulmón</h2>
  <p class="intro">La red capilar de la arteria pulmonar, junto al alvéolo, sirve para el intercambio gaseoso y las arterias bronquiales, para la nutrición del estroma pulmonar. [[K5 s. 69–70]]</p>
  <div class="viz"><div class="viz-head"><h3>Siga la sangre en la superficie alveolar y en la pared bronquial</h3></div><div data-viz="an01e_kan"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Arteria y vena pulmonares</dt><dd>Las ramas arteriales siguen a los bronquios, dan una pequeña rama a cada saco aéreo y forman la red capilar más rica del cuerpo. [[K5 s. 69–70]] Las tributarias de las venas pulmonares recogen sangre tanto de los capilares pulmonares como de los bronquiales. [[K5 s. 70]] Las venas entre segmentos marcan el límite de resección. [[K5 s. 70]] En el vértice del segmento, la vena se encuentra con la arteria segmentaria y va con ella hacia el hilio. [[K5 s. 70]]</dd></div>
    <div><dt>Retorno a la aurícula izquierda</dt><dd>De cada pulmón, dos venas pulmonares principales desembocan por separado en la aurícula izquierda. [[K5 s. 70]] A la izquierda, los lóbulos superior e inferior drenan cada uno en su vena; a la derecha, los lóbulos superior y medio drenan en una vena superior común y el lóbulo inferior, en la vena inferior. [[K5 s. 70]]</dd></div>
    <div><dt>Orígenes de las arterias bronquiales</dt><dd>El número y el origen de las arterias que nutren los bronquios, el tejido pulmonar, la pleura visceral y los ganglios linfáticos pulmonares pueden variar. [[K5 s. 69–70]] Por lo general, las dos arterias de la izquierda salen de la cara anterior de la aorta torácica descendente. [[K5 s. 70]] La única arteria de la derecha puede proceder de la aorta, de la primera o la tercera arteria intercostal, de la arteria torácica interna o de la subclavia derecha. [[K5 s. 70]] La tercera arteria intercostal es la primera rama intercostal de la aorta. [[K5 s. 70]] A veces las tres arterias bronquiales salen de la aorta por un tronco común. [[K5 s. 70]]</dd></div>
    <div><dt>Límite distal</dt><dd>Las arterias bronquiales siguen la pared posterior del bronquio y sus ramas hasta los bronquiolos pequeños. [[K5 s. 70]] Cuando aparecen alvéolos en la pared del conducto, estos vasos desaparecen y el epitelio respiratorio se nutre de la red de la arteria pulmonar. [[K5 s. 70]]</dd></div>
    <div><dt>Venas bronquiales</dt><dd>En cada lado suele haber dos venas bronquiales. [[K5 s. 70]] Estas recogen sangre solo de las dos o tres primeras bifurcaciones bronquiales. [[K5 s. 70]] Desembocan a la derecha en la ácigos y a la izquierda en la hemiácigos superior o en la vena intercostal superior izquierda. [[K5 s. 70]] Aunque no hay conexión directa entre los dos sistemas arteriales, una parte importante de la sangre bronquial distal regresa a las venas pulmonares desde los bronquios pequeños y los capilares alveolares. [[K5 s. 69–70]]</dd></div>
    <div><dt>Cortocircuito (shunt) fisiológico</dt><dd>El retorno venoso bronquial distal y las venas más pequeñas del corazón (venas de Tebesio) hacen que en el corazón izquierdo la sangre venosa se mezcle con la arterial. [[K5 s. 70]] El libro cifra esta proporción normalmente en menos del 1–2% del gasto cardiaco. [[K5 s. 70]] Con pequeñas desigualdades de ventilación/perfusión, el cortocircuito total puede llegar al 5%. [[K5 s. 70]] Si en la infección aguda o en la bronquiectasia aumenta el flujo sanguíneo bronquial, el efecto del cortocircuito es mayor. [[K5 s. 70]]</dd></div>
    <div><dt>Edema y obstrucción</dt><dd>Los vasos que salen del plexo arterial situado fuera del músculo lo perforan y forman la red capilar submucosa. [[K5 s. 70]] Las venas pequeñas atraviesan de nuevo el músculo y desembocan en el plexo venoso del tejido conjuntivo laxo externo. [[K5 s. 70–71]] El edema comprime primero las venas de baja presión. [[K5 s. 71]] La obstrucción del retorno venoso aumenta la hinchazón de la mucosa y estrecha aún más el bronquio. [[K5 s. 71]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>En la resección segmentaria, ¿qué vaso sigue como límite?</summary>
    <p>La rama de la arteria pulmonar que va junto a un bronquio indica al cirujano el interior del segmento que ese bronquio ventila. [[K5 s. 69–70]] Las tributarias venosas entre segmentos vecinos indican por qué línea puede separarse el parénquima. [[K5 s. 70]]</p>
    <p>Hacia el vértice del segmento, la vena vuelve a ir junto a la arteria y avanza así hacia el hilio. [[K5 s. 70]] Por ello, al valorar la posición del vaso respecto al bronquio, tenga en cuenta también si el corte pasa por el límite del segmento o por el vértice. [[K5 s. 69–70]]</p>
  </details>
  <details class="an01e-okuma"><summary>¿Qué relación hay entre la infección bronquial y el cortocircuito?</summary>
    <p>Siga la sangre que aporta una arteria bronquial desde la pared del bronquio pequeño. [[K5 s. 69–70]] Como la vía de retorno distal de esta sangre es la vena pulmonar, llega a la aurícula izquierda junto con la sangre procedente de los capilares alveolares. [[K5 s. 69–70]] En la infección aguda o en la bronquiectasia puede aumentar el flujo bronquial. [[K5 s. 70]] Al aumentar el flujo, la sangre venosa que vuelve por esta vía al lado izquierdo del corazón contribuye más al cortocircuito. [[K5 s. 70]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-lenf">
  <h2>Drenaje linfático y plexos pulmonares</h2>
  <p class="intro">Mientras el flujo linfático se reúne en los puntos de bifurcación de los bronquios, las fibras autónomas entran en el pulmón desde los plexos alrededor de la raíz. [[K5 s. 71]]</p>
  <div class="viz"><div class="viz-head"><h3>De la pleura y los bronquios al ángulo venoso</h3></div><div data-viz="an01e_lenf"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Dos redes linfáticas</dt><dd>La red superficial drena la pleura visceral. [[K5 s. 71]] La red profunda, que avanza con los vasos pulmonares, drena los bronquios y no llega a los espacios aéreos más allá de los conductos alveolares. [[K5 s. 71]]</dd></div>
    <div><dt>Vía común</dt><dd>Ambas redes desembocan en los ganglios broncopulmonares de las bifurcaciones de los bronquios grandes, después en los ganglios traqueobronquiales y en los troncos broncomediastínicos de los dos lados. [[K5 s. 71]] El tronco derecho puede abrirse al conducto linfático derecho y el izquierdo, al conducto torácico. [[K5 s. 71]] Con más frecuencia, cada uno desemboca de forma independiente en su lado, en la unión de la vena yugular interna con la subclavia. [[K5 s. 71]]</dd></div>
    <div><dt>Situación de los plexos</dt><dd>Las fibras simpáticas de T2–4 y las fibras parasimpáticas vagales forman, por detrás de la raíz, el plexo pulmonar posterior. [[K5 s. 71]] Las fibras rodean la raíz, se unen al plexo anterior y entran en el pulmón siguiendo los vasos y los bronquios. [[K5 s. 71]]</dd></div>
    <div><dt>Estructuras diana</dt><dd>Las fibras parasimpáticas estimulan la secreción de las glándulas mucosas y producen constricción del músculo bronquial. [[K5 s. 71]] Las fibras simpáticas tienen un efecto inhibidor, broncodilatador, sobre el músculo bronquial y regulan el tono de los vasos bronquiales. [[K5 s. 71]] El lecho vascular pulmonar de pared fina responde poco a la estimulación simpática y se adapta de forma pasiva, sobre todo a factores como la presión del ventrículo derecho. [[K5 s. 71]]</dd></div>
    <div><dt>Vía aferente</dt><dd>Las fibras que perciben la distensión del pulmón llegan, por el vago, al centro respiratorio del bulbo raquídeo. [[K5 s. 71]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>¿Dónde se reúne la linfa de la pleura visceral y la de la pared bronquial?</summary>
    <p>Dibuje los orígenes como dos vías distintas. [[K5 s. 71]] Conecte la vía de la superficie pleural con la red superficial y la de la pared bronquial con la red profunda que acompaña a los vasos pulmonares. [[K5 s. 71]] Una las dos líneas en los ganglios de las bifurcaciones de los bronquios grandes. [[K5 s. 71]]</p>
    <p>A partir de aquí, la vía común avanza por los ganglios traqueobronquiales y el tronco broncomediastínico. [[K5 s. 71]] Al dibujar el final de los troncos derecho e izquierdo, muestre en ambos lados la desembocadura venosa directa, que es la más frecuente. [[K5 s. 71]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-gelisim">
  <h2>Del intestino anterior a la vía aérea</h2>
  <p class="intro">La estrecha relación entre las vías respiratorias y el esófago durante el desarrollo explica la localización de la fístula traqueoesofágica congénita. [[K5 s. 71–72]]</p>
  <div class="viz"><div class="viz-head"><h3>Separación del intestino anterior y fístula típica</h3></div><div data-viz="an01e_gelisim"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Inicio</dt><dd>En el embrión de 3 mm aparece en la línea media ventral del intestino anterior un divertículo llamado surco traqueobronquial. [[K5 s. 71]] El surco se profundiza, sus bordes se unen caudalmente y se separa del esófago primitivo, salvo en la entrada de la laringe. [[K5 s. 71]]</dd></div>
    <div><dt>Dos yemas</dt><dd>El extremo caudal se divide en dos bronquios principales y, por proliferación, se desarrolla una yema pulmonar a cada lado. [[K5 s. 71]]</dd></div>
    <div><dt>Fístula típica</dt><dd>La conexión persistente suele acompañarse de atresia esofágica y la fístula está por debajo del segmento atrésico. [[K5 s. 71–72]] En el caso típico, el esófago superior termina en fondo de saco y el esófago inferior se abre a la tráquea a la altura de T4. [[K5 s. 72]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>En el esquema de la fístula, ¿cómo distingue el fondo de saco de la conexión?</summary>
    <p>Si sigue el esófago desde arriba, en el caso típico lo primero que verá es la bolsa ciega. [[K5 s. 72]] Trace la segunda línea empezando por el esófago caudal: la parte que se conecta con la tráquea queda por debajo de la atresia. [[K5 s. 72]] En la localización típica que muestra K5, esta conexión está a la altura de la cuarta vértebra torácica. [[K5 s. 72]] Puede explicar esta relación por el desarrollo del esbozo de la vía aérea junto al esófago primitivo en el embrión precoz. [[K5 s. 71–72]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-p1">
  <h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="an01e-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01e-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01e-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01e-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Sospecha una aspiración en un paciente encamado en decúbito supino. Con el broncoscopio, ¿cómo llega desde la carina al segmento apical del lóbulo inferior derecho? ¿Por qué examina este segmento?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Localice la brillante cresta sagital de la carina y dirígase al bronquio principal derecho, más ancho y vertical. [[K5 s. 67]]</li>
    <li>Reconozca el orificio del bronquio lobar superior derecho en la pared lateral por sus tres aberturas similares. [[K5 s. 67]]</li>
    <li>Rebase el orificio anterior del bronquio lobar medio y avance al lóbulo inferior por debajo de la cresta horizontal. [[K5 s. 67]]</li>
    <li>El bronquio que se abre frente al orificio del bronquio lobar medio, algo más abajo y hacia atrás, va al segmento apical. [[K5 s. 63]] En el paciente encamado, esta dirección favorece la acumulación de cuerpos extraños y secreciones. [[K5 s. 63]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Señale en un solo dibujo la carina, el orificio del bronquio lobar superior derecho, el orificio anterior del bronquio lobar medio y la rama apical del lóbulo inferior por detrás. [[K5 s. 63–67]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué rama llega a la língula a la izquierda? [[K5 s. 65–67]] En la resección segmentaria, ¿qué límite indica la vena al cirujano? [[K5 s. 70]] ¿Cómo distingue las estructuras superiores a las raíces derecha e izquierda? [[K5 s. 62–63]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an01e-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El pericardio y su contenido forman el mediastino medio y el espacio por encima, hasta la entrada del tórax, el mediastino superior. [[K5 s. 57]]</li>
    <li>A medio camino entre la inspiración y la espiración, de delante hacia atrás, el borde inferior llega a la 6.ª, la 8.ª y la 10.ª costilla en las líneas medioclavicular, axilar media y paravertebral, respectivamente. [[K5 s. 61]]</li>
    <li>El nervio frénico está por delante de ambas raíces y el vago, por detrás. [[K5 s. 62–63]]</li>
    <li>Busque los segmentos lateral y medial en el lóbulo medio derecho y los segmentos superior e inferior en la língula izquierda. [[K5 s. 64–66]]</li>
    <li>La arteria acompaña al bronquio del segmento y las tributarias venosas pasan entre los segmentos. [[K5 s. 69–70]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="01e"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/01d">← Tráquea, bronquios principales, pleura y pared torácica</a><a href="#/dersler/anatomi/01f">Siguiente: Diafragma →</a></nav>
</section>`,
};
