/* Fizyoloji Bölüm 34 · Arteriyel sistem (K1 İngilizce baskı s. 148–154).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz34-1'] = {
  no: 1, kok: 'Sobre la pared arterial, los tipos de arterias y la resistencia al flujo sanguíneo:', kagit: 'Paper A · fisiología, Capítulo 34', kaynak: '[[K1 s. 148–149]]',
  onermeler: [
    { t: 'El retroceso elástico de las arterias elásticas en la diástole ayuda a mantener la presión diastólica.', d: true, n: 'Verdadero. Las arterias elásticas se dilatan en la sístole al recibir la sangre eyectada y en la diástole retroceden y mantienen la presión diastólica, amortiguando el flujo pulsátil. [[K1 s. 148]]' },
    { t: 'La túnica íntima es la capa más externa, formada por tejido conectivo laxo con fibras de colágeno.', d: false, n: 'Falso. La capa más externa es la túnica externa (antes llamada adventicia); la íntima es la capa más interna, formada por una sola capa de células endoteliales. [[K1 s. 148]]' },
    { t: 'Según la ecuación de Hagen–Poiseuille, si el resto de las variables permanece constante, duplicar el radio aumenta el flujo 16 veces.', d: true, n: 'Verdadero. El flujo es proporcional a la cuarta potencia del radio: 2⁴ = 16. [[K1 s. 149]]' },
    { t: 'El efecto Fahraeus–Lindqvist reduce la resistencia al flujo en vasos de menos de 300 μm.', d: true, n: 'Verdadero. Los eritrocitos circulan por el centro del vaso y junto a la pared queda plasma de menor viscosidad; la resistencia disminuye. [[K1 s. 149]]' },
    { t: 'El descenso de la temperatura corporal reduce la viscosidad de la sangre.', d: false, n: 'Falso. La viscosidad aumenta al bajar la temperatura; por eso disminuía el flujo en los pacientes enfriados tras una parada cardíaca. [[K1 s. 149]]' },
  ],
};
VERI.sorular['fiz34-2'] = {
  no: 2, kok: 'Sobre el control del tono del músculo liso arteriolar:', kagit: 'Paper A · fisiología, Capítulo 34', kaynak: '[[K1 s. 150–151]]',
  onermeler: [
    { t: 'En la autorregulación miogénica, el aumento de la presión intravascular produce vasoconstricción a través de canales activados por estiramiento y canales de Ca²⁺ dependientes de voltaje.', d: true, n: 'Verdadero. El estiramiento abre canales iónicos mecanosensibles y luego los canales de Ca²⁺ dependientes de voltaje; la entrada de Ca²⁺ contrae el músculo liso arteriolar. [[K1 s. 150]]' },
    { t: 'La autorregulación miogénica es una característica importante de las arteriolas de la piel.', d: false, n: 'Falso. La autorregulación es importante en las arteriolas del cerebro, el corazón y el riñón; no se observa en la piel. [[K1 s. 150]]' },
    { t: 'La adrenalina produce vasodilatación en las arteriolas de la piel y del intestino, porque allí predominan los adrenorreceptores β2.', d: false, n: 'Falso. Las arteriolas de la piel y del intestino tienen una alta densidad de adrenorreceptores α1; aquí la adrenalina produce vasoconstricción. El predominio β2 se da en el corazón y en el músculo esquelético. [[K1 s. 151]]' },
    { t: 'El control parasimpático del tono arteriolar es evidente en los vasos del cerebro y del corazón.', d: false, n: 'Falso. El control parasimpático del músculo liso arteriolar existe solo en el pene (vasodilatación y erección). [[K1 s. 151]]' },
    { t: 'La serotonina y el tromboxano A₂ liberados por las plaquetas activadas contraen las arteriolas.', d: true, n: 'Verdadero. El flujo local disminuye y el coágulo puede formarse sin que la sangre lo arrastre. [[K1 s. 151]]' },
  ],
};
VERI.sorular['fiz34-3'] = {
  no: 3, kok: 'Sobre la medición de la resistencia vascular sistémica y de la presión arterial:', kagit: 'Paper A · fisiología, Capítulo 34', kaynak: '[[K1 s. 151–153]]',
  onermeler: [
    { t: 'Con una PAM de 100 mmHg, una PAD (presión auricular derecha) de 2 mmHg y un gasto cardíaco de 5 L/min, la RVS es de aproximadamente 2000 dyn·s·cm⁻⁵.', d: false, n: 'Falso. RVS = 80 × (100 − 2)/5 = 1568 dyn·s·cm⁻⁵. [[K1 s. 152]]' },
    { t: 'Con la frecuencia cardíaca en reposo, la PAM puede calcularse sumando a la PAD un tercio de la presión de pulso.', d: true, n: 'Verdadero. En reposo la diástole dura el doble que la sístole: PAM = PAD + 1/3 PP. [[K1 s. 152]]' },
    { t: 'En el método oscilométrico automático, la PAM es la presión a la que las oscilaciones son máximas.', d: true, n: 'Verdadero. El dispositivo oscilométrico mide la PAM en el punto de máxima oscilación. [[K1 s. 152]]' },
    { t: 'En el método de manguito y manómetro, la PAD es la presión a la que empieza el primer ruido de Korotkoff.', d: false, n: 'Falso. El primer ruido de Korotkoff da la PAS y el quinto da la PAD. [[K1 s. 152]]' },
    { t: 'En la medición invasiva, calcular la PAM a partir del área bajo la curva da un resultado correcto también en la taquicardia.', d: true, n: 'Verdadero. Dividir el área por la duración del ciclo es correcto a cualquier frecuencia cardíaca; en cambio, la fórmula PAD + 1/3 PP falla en la taquicardia. [[K1 s. 152–153]]' },
  ],
};

const D34_NAV = [
  ['d34-duvar', 'Pared arterial'], ['d34-tip', 'Elásticas y musculares'], ['d34-hp', 'Hagen–Poiseuille'],
  ['d34-viskozite', 'Viscosidad'], ['d34-esneme', 'Distensión y autorregulación'], ['d34-arteriol', 'Arteriolas'],
  ['d34-kontrol', 'Factores del tono'], ['d34-svr', 'RVS'], ['d34-olcum', 'Medición de la presión'],
  ['d34-klinik', 'PAM y clínica'], ['d34-p1', 'Part I'], ['d34-p2', 'Part II'], ['d34-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/34'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 34', baslik: 'Sistema arterial',
  lede: 'El sistema arterial es la parte de alta presión de la circulación sistémica: la aorta se ramifica en arterias grandes, luego en arterias pequeñas y arteriolas, y estas se conectan con las redes capilares. La resistencia reside en las arteriolas; la presión arterial depende del gasto cardíaco y de la RVS. [[K1 s. 148]] [[K1 s. 153]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D34_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d34-duvar">
  <h2>Pared arterial: tres capas</h2>
  <p class="intro">La pared arterial consta, de dentro afuera, de las capas íntima, media y externa; lo que determina el tipo de vaso es la proporción de tejido elástico y músculo liso de la túnica media. [[K1 s. 148]] [[K1 s. 150]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corte arterial: capas y tipos de vaso</h3></div>
    <div data-viz="f34_kesit"></div>
    <p class="viz-cap" aria-live="polite"><b>Arteria elástica.</b> Toque una capa o cambie el tipo de vaso. En la arteria muscular y en la arteriola, modifique la actividad simpática y observe la luz. [[K1 s. 148]]</p>
    <p class="viz-foot">Corte esquemático; los grosores de las capas y el calibre de la luz no están a escala [[K1 s. 148]] [[K1 s. 150]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La pared gruesa y muscular rodea una luz normalmente circular. En el exterior está la túnica externa (antes llamada adventicia), de tejido conectivo laxo (p. ej., fibras de colágeno); en el centro, la túnica media, gruesa, de músculo liso circular y tejido elástico; y en el interior, la túnica íntima, de una sola capa de células endoteliales. En algunos vasos grandes hay bajo la íntima un subendotelio de tejido conectivo y membrana basal. [[K1 s. 148]]</p>
    <p>Las capas externas de la pared de las arterias grandes están nutridas por su propia red de vasos pequeños, los vasa vasorum. Las arterias llevan normalmente sangre totalmente oxigenada a los capilares; las dos excepciones son las arterias pulmonares y las arterias umbilicales del feto. [[K1 s. 148]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-tip">
  <h2>Arterias elásticas y musculares: conducción y distribución</h2>
  <p class="intro">Las arterias elásticas proximales conducen la sangre y suavizan el pulso; las arterias musculares que las siguen distribuyen la sangre a los órganos y se contraen y dilatan según el tono simpático. [[K1 s. 148]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La arteria elástica se dilata en la sístole y retrocede en la diástole</h3></div>
    <div data-viz="f34_elastik"></div>
    <p class="viz-cap" aria-live="polite"><b>Sístole.</b> Al distenderse su pared, la aorta almacena parte de la sangre eyectada por el corazón. Reproduzca la animación o seleccione el tubo rígido para comparar el flujo diastólico. [[K1 s. 148]]</p>
    <p class="viz-foot">Modelo esquemático; las curvas de presión y flujo son representativas y no contienen valores numéricos. El tubo rígido es para comparar.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Las arterias elásticas</b> son la aorta y sus primeras ramas; su función es conducir la sangre. Como su radio es grande, su resistencia al flujo es baja. En su túnica media hay más tejido elástico que muscular: en la sístole soportan la alta presión generada por el corazón y reciben la sangre eyectada; en la diástole retroceden y mantienen la presión diastólica. La dilatación y el retroceso elástico amortiguan el flujo arterial pulsátil. [[K1 s. 148]]</p>
    <p><b>Las arterias musculares</b> son arterias de calibre medio que siguen a las elásticas; nutren órganos individuales (p. ej., las arterias renales y coronarias) y se ramifican en los pequeños vasos de «resistencia», las arteriolas. La mayor parte de su túnica media es músculo liso y su calibre está controlado de forma tónica por el sistema nervioso simpático. Cuando aumenta la actividad simpática, el músculo liso se contrae (vasoconstricción), la luz se estrecha y el flujo disminuye; cuando disminuye la actividad simpática, se produce vasodilatación, la luz se ensancha y el flujo aumenta. [[K1 s. 148]]</p>
    <p>Según el libro, el mediador de esta vasodilatación es el esfuerzo cortante (shear stress) producido por el aumento de la presión intravascular: en la célula endotelial sube el Ca²⁺, aumentan la actividad de la óxido nítrico sintasa y la producción de óxido nítrico (NO); el NO relaja con fuerza el músculo liso vascular. En las arteriolas la inervación parasimpática es prácticamente inexistente; los receptores muscarínicos de acetilcolina (ACh) de la pared podrían mediar algunos efectos locales, paracrinos. [[K1 s. 148]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El esfuerzo cortante lo produce el flujo (el gradiente de velocidad en la pared), no la presión; el estímulo para la liberación de NO es el aumento del flujo. La dilatación que ocurre en la respuesta miogénica al bajar la presión tampoco se explica por el esfuerzo cortante, sino por el cierre de los canales sensibles al estiramiento.</div>
</section>

<section class="wrap blk ders-sec" id="d34-hp">
  <h2>Hagen–Poiseuille: la cuarta potencia del radio</h2>
  <p class="intro">La ecuación de Hagen–Poiseuille describe el flujo laminar de un líquido newtoniano incompresible de viscosidad constante en un tubo rígido de sección circular; la variable que más influye en el flujo es el radio. [[K1 s. 148–149]]</p>
  <div class="note" style="margin-top:12px"><b>Ecuación básica.</b> ΔP = 8Q̇ηl / πr⁴, es decir, Q̇ = ΔPπr⁴ / 8ηl. Según la ley de Darcy, presión = flujo × resistencia, por lo que la resistencia es R = 8ηl / πr⁴. [[K1 s. 149]]</div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cómo cambian el flujo el radio, la viscosidad y la longitud?</h3></div>
    <div data-viz="f34_poiseuille"></div>
    <p class="viz-cap" aria-live="polite"><b>Inicio.</b> Todas las variables valen 1 (relativo). Duplique el radio: el flujo aumenta 16 veces. [[K1 s. 149]]</p>
    <p class="viz-foot">Unidades relativas; la diferencia de presión se mantiene constante. Supuesto de tubo rígido y líquido newtoniano [[K1 s. 149]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>ΔP es la caída de presión a lo largo del tubo, Q̇ el flujo, η la viscosidad, l la longitud del tubo y r el radio. Como el radio interviene a la cuarta potencia, duplicarlo aumenta el flujo 16 veces. [[K1 s. 149]]</p>
    <p>La ecuación solo da una aproximación del flujo sanguíneo: la caída de presión a lo largo del vaso no es continua, tiene un componente pulsátil; la sangre no se comporta como un líquido newtoniano; y los vasos no son tubos rígidos y regulares. Los dos últimos puntos se tratan en los dos apartados siguientes. [[K1 s. 149]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-viskozite">
  <h2>La viscosidad de la sangre no es constante</h2>
  <p class="intro">La viscosidad de la sangre cambia con la velocidad del flujo, el hematocrito y la temperatura; en los vasos estrechos, el efecto Fahraeus–Lindqvist reduce la resistencia. [[K1 s. 149]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro factores que cambian la viscosidad</h3></div>
    <div data-viz="f34_viskozite"></div>
    <p class="viz-cap" aria-live="polite"><b>Velocidad del flujo.</b> Enlentezca el flujo: los eritrocitos forman rouleaux y la viscosidad aumenta. Elija los demás factores en las pestañas. [[K1 s. 149]]</p>
    <p class="viz-foot">Esquemático; el indicador de viscosidad solo muestra la dirección. El hematocrito de 0,3 y el umbral de 300 μm proceden del libro [[K1 s. 149]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Velocidad del flujo.</b> Con flujo bajo, los eritrocitos interactúan más entre sí y forman rouleaux (pilas de monedas); la viscosidad y la resistencia al flujo aumentan. Con flujo normal, los residuos de ácido siálico de carga negativa de la superficie del eritrocito repelen las células entre sí y evitan la agregación. [[K1 s. 149]]</p>
    <p><b>Hematocrito.</b> Por la interacción entre eritrocitos, un hematocrito alto aumenta la viscosidad; en la anemia, un hematocrito bajo aumenta el flujo. Se considera que el mejor equilibrio entre el flujo y la capacidad de transporte de O₂ se alcanza con un hematocrito de ≈ 0,3. [[K1 s. 149]]</p>
    <p><b>Temperatura.</b> La viscosidad aumenta al bajar la temperatura. Hasta hace poco, en los pacientes enfriados tras una parada cardíaca la viscosidad subía y reducía aún más un flujo que ya podía ser bajo por el shock cardiogénico. [[K1 s. 149]]</p>
    <p><b>Efecto Fahraeus–Lindqvist.</b> En los vasos de menos de 300 μm de calibre (arteriolas) los eritrocitos circulan por el centro del vaso y junto a la pared queda plasma. Como la viscosidad del plasma es menor que la de la sangre total, la resistencia disminuye; esto contrarresta la tendencia de la resistencia a aumentar al reducirse el radio, sobre todo en arteriolas y capilares. [[K1 s. 149]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-esneme">
  <h2>Los vasos no son tubos rígidos: distensión y autorregulación</h2>
  <p class="intro">Los vasos no son regulares y se distienden; por eso la relación presión–flujo no es lineal como en un tubo rígido, y las arteriolas mantienen el flujo constante mediante la autorregulación miogénica. [[K1 s. 149–150]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Presión–flujo: tubo rígido, vaso distensible, autorregulación</h3></div>
    <div data-viz="f34_basinc_akim"></div>
    <p class="viz-cap" aria-live="polite"><b>Tubo rígido.</b> La resistencia es constante y el flujo es directamente proporcional a la presión. Ajuste la presión con el control deslizante y active las demás curvas. [[K1 s. 149]]</p>
    <p class="viz-foot">Curvas esquemáticas basadas en la comparación de la Figura 34.1 del libro; los ejes no llevan números [[K1 s. 149]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los vasos se ramifican, hacen curvas o se estrechan por placas ateroscleróticas o compresión externa; esto aumenta el riesgo de turbulencia. En un tubo rígido la resistencia es constante. Los vasos grandes, en cambio, se distienden: al subir la presión aumenta el radio, baja la resistencia y aumenta el flujo. Si la presión se acerca a cero (como puede ocurrir en las venas), el vaso se colapsa y el flujo se detiene. [[K1 s. 149–150]]</p>
    <p><b>La autorregulación miogénica</b> es una propiedad intrínseca del músculo liso arteriolar: al subir la presión intravascular, el estiramiento abre los canales iónicos mecanosensibles de la pared y después los canales de Ca²⁺ dependientes de voltaje; entra Ca²⁺ y el músculo liso se contrae. Al bajar la presión la arteriola se dilata (el libro lo atribuye también al esfuerzo cortante). El resultado es un flujo relativamente constante dentro de un rango de presión. La autorregulación es importante en las arteriolas del cerebro, el corazón y el riñón; no existe en la piel. [[K1 s. 150]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-arteriol">
  <h2>Arteriolas: resistencia, distribución y presión capilar</h2>
  <p class="intro">Las arteriolas son los vasos de menor radio del árbol arterial y por eso la principal fuente de resistencia al flujo; por la relación r⁴, un pequeño cambio en su tono modifica mucho la resistencia. [[K1 s. 150]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tono arteriolar: distribución del flujo, RVS y presión capilar</h3></div>
    <div data-viz="f34_agac"></div>
    <p class="viz-cap" aria-live="polite"><b>Tono de reposo.</b> El pulso es evidente en las arterias y desaparece en los capilares. Estreche la arteriola del órgano A: disminuyen el flujo y la presión capilar de ese órgano, y aumenta la resistencia total. [[K1 s. 150]]</p>
    <p class="viz-foot">Modelo esquemático de dos lechos en paralelo; los números son relativos [[K1 s. 150]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La túnica media de la arteriola consta de una o dos capas de músculo liso circular; a diferencia de las arterias, no contiene elastina. La vasoconstricción aumenta la resistencia y la vasodilatación la disminuye. El flujo pulsátil se amortigua en las arteriolas y al llegar a los capilares es continuo. [[K1 s. 150]]</p>
    <p>Además de conducir la sangre desde las arterias pequeñas a los capilares, las arteriolas tienen tres funciones: controlar la distribución de la sangre entre los órganos modificando la resistencia vascular de cada órgano, controlar la resistencia vascular sistémica total (RVS) y regular el flujo en masa de agua entre los compartimentos de líquido intravascular e intersticial modificando la presión hidrostática capilar (Capítulo 36). [[K1 s. 150]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-kontrol">
  <h2>¿Qué cambia el tono arteriolar?</h2>
  <p class="intro">El músculo liso arteriolar está controlado en conjunto por factores locales, humorales y nerviosos; según la distribución de receptores del órgano, un mismo factor contrae en un lugar y dilata en otro. [[K1 s. 150–151]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Elija un factor: ¿se contrae o se dilata la arteriola y dónde?</h3></div>
    <div data-viz="f34_kontrol"></div>
    <p class="viz-cap" aria-live="polite"><b>Elija un factor.</b> En el esquema aparecen el calibre arteriolar y los órganos afectados. Para la adrenalina y la estimulación simpática, vea el mapa de órganos. [[K1 s. 150–151]]</p>
    <p class="viz-foot">Mapa de clasificación; el cambio de calibre solo indica la dirección y las barras de receptores solo representan densidad alta o baja [[K1 s. 150–151]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>Origen / estímulo</th><th>Efecto en la arteriola y detalle</th></tr></thead>
      <tbody>
        <tr><td colspan="3"><b>Local</b></td></tr>
        <tr><td>Autorregulación miogénica</td><td>Presión intravascular</td><td>Presión ↑ → constricción, presión ↓ → dilatación (véase arriba) [[K1 s. 150]]</td></tr>
        <tr><td>Metabolitos</td><td>Metabolismo ↑: PO₂ tisular ↓; CO₂, H⁺, lactato ↑</td><td>Dilatación: el flujo y el aporte de O₂ aumentan en proporción al metabolismo. La hiperemia reactiva se debe probablemente a este mecanismo: gran aumento del flujo tras una interrupción temporal de la perfusión (p. ej., isquemia crítica de una extremidad, al soltar un torniquete) [[K1 s. 150]]</td></tr>
        <tr><td colspan="3"><b>Humoral</b></td></tr>
        <tr><td>Cininas (p. ej., bradicinina)</td><td>Locales</td><td>Dilatación: glándulas salivales, intestino, piel [[K1 s. 150]]</td></tr>
        <tr><td>Histamina</td><td>Basófilos y mastocitos; inflamación</td><td>Dilatación, flujo ↑ en el tejido afectado; en una reacción alérgica, la liberación sistémica produce una dilatación arteriolar generalizada [[K1 s. 150]]</td></tr>
        <tr><td>NO (antes llamado factor relajante derivado del endotelio)</td><td>Endotelio; esfuerzo cortante</td><td>Dilatación potente, flujo ↑ hacia la zona dañada; dilata también las venas: es el mecanismo de dar golpecitos en la piel sobre la vena antes de canalizarla [[K1 s. 150]]</td></tr>
        <tr><td>Serotonina, tromboxano A₂</td><td>Plaquetas activadas (p. ej., al seccionarse un vaso)</td><td>Constricción: el flujo local disminuye y el coágulo se forma sin ser arrastrado [[K1 s. 151]]</td></tr>
        <tr><td>Adrenalina</td><td>Hormona circulante</td><td>α1 → constricción, β2 → dilatación; el resultado depende de la proporción α1/β2 del órgano: en el intestino y la piel predomina α1 (constricción, flujo ↓), en el corazón y el músculo esquelético predomina β2 (dilatación) [[K1 s. 151]]</td></tr>
        <tr><td>ADH (arginina vasopresina)</td><td>Síntesis en el hipotálamo, liberación desde la hipófisis posterior; volumen plasmático bajo, osmolaridad plasmática alta</td><td>Además de su efecto antidiurético en los conductos colectores, constricción potente: de poca importancia en personas sanas, mantiene la presión en la hemorragia. Se usa como vasoconstrictor en cuidados intensivos; en el shock séptico se han hallado niveles de ADH relativamente bajos [[K1 s. 151]]</td></tr>
        <tr><td>Angiotensina II; péptido natriurético auricular (PNA)</td><td>Hormona</td><td>La angiotensina II contrae con fuerza; el PNA dilata y reduce la sensibilidad de las arteriolas a los demás vasoconstrictores. Junto con la ADH, su función principal es controlar el volumen sanguíneo y el agua corporal total [[K1 s. 151]]</td></tr>
        <tr><td colspan="3"><b>Nervioso</b></td></tr>
        <tr><td>Simpático</td><td>Inervación abundante; la actividad simpática basal determina el tono de reposo. Noradrenalina desde la terminación posganglionar</td><td>α1 → constricción; estimula débilmente β2, con muy poca dilatación. Se contraen las arteriolas de la piel, el riñón y el intestino, donde abundan los receptores α1. Las del cerebro y el corazón, con pocos receptores α1, apenas se ven afectadas: la sangre se dirige a los órganos vitales [[K1 s. 151]]</td></tr>
        <tr><td>Parasimpático</td><td>Solo en el pene</td><td>Dilatación y erección [[K1 s. 151]]</td></tr>
        <tr><td>Simpático colinérgico (músculo esquelético)</td><td>Inicio o anticipación del ejercicio, miedo, ira, dolor; ACh en lugar de noradrenalina desde la terminación posganglionar</td><td>Dilatación, el flujo del músculo esquelético aumenta de forma notable. La glándula sudorípara ecrina también recibe inervación simpática colinérgica [[K1 s. 151]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-svr">
  <h2>RVS: la resistencia total de todas las arteriolas</h2>
  <p class="intro">La resistencia combinada de todas las arteriolas es la RVS; se calcula con la ley de Darcy considerando la circulación sistémica como un solo circuito. [[K1 s. 151]]</p>
  <div class="note" style="margin-top:12px"><b>Ecuación básica.</b> Diferencia de presión = flujo × resistencia → PAM − PAD = GC × RVS → RVS = 80 × (PAM − PAD) / GC. [[K1 s. 151–152]]</div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Calculadora de RVS</h3></div>
    <div data-viz="f34_svr"></div>
    <p class="viz-cap" aria-live="polite"><b>Valores típicos.</b> PAM 100 mmHg, PAD 2 mmHg, GC 5 L/min: RVS = 80 × 98 / 5 = 1568 dyn·s·cm⁻⁵. Cambie los valores. [[K1 s. 152]]</p>
    <p class="viz-foot">80 es el factor que convierte mmHg·min/L en dyn·s·cm⁻⁵ [[K1 s. 152]]. Los ejemplos predefinidos son para practicar el cálculo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La diferencia de presión es la diferencia de presión hidráulica entre la circulación arterial y la venosa; el flujo es el gasto cardíaco (GC, L/min) y la resistencia es la RVS (dyn·s·cm⁻⁵). La PAM es la presión arterial media y, en esta ecuación, la PAD es la presión auricular derecha (mmHg). La ecuación es una simplificación que trata la circulación como un todo, sin separar sus partes arterial y venosa. [[K1 s. 151–152]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-olcum">
  <h2>Presión sistólica, diastólica y media</h2>
  <p class="intro">En cada ciclo, la presión máxima es la sistólica (PAS) y la mínima es la diastólica (PAD); la intermedia, la PAM, es la más importante, porque una vez amortiguado el pulso la presión que perfunde los órganos en las arteriolas es la PAM. [[K1 s. 152]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Onda de presión arterial: ¿por qué la PAM no es un simple promedio?</h3></div>
    <div data-viz="f34_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>Frecuencia cardíaca 60 lpm.</b> En reposo la diástole dura aproximadamente el doble que la sístole; la PAM calculada con PAD + 1/3 PP y la obtenida del área bajo la curva casi coinciden. Aumente la frecuencia cardíaca. [[K1 s. 152]]</p>
    <p class="viz-foot">Onda esquemática (120/80 mmHg; el rango de la Figura 34.2 del libro). La magnitud de la desviación de la fórmula en la taquicardia procede del modelo [[K1 s. 152]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La PAM no es el promedio simple de la PAS y la PAD: en reposo la sístole es la parte corta del ciclo y la diástole dura el doble. Por eso PAM = 2/3 PAD + 1/3 PAS o PAM = PAD + 1/3 PP; PP es la presión de pulso (PAS − PAD). En la taquicardia el supuesto «la sístole es un tercio del ciclo» deja de cumplirse y la PAM calculada puede ser errónea. Qué valor se mide y cuál se calcula depende del método: [[K1 s. 152]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px">
    <table class="tbl">
      <thead><tr><th>Método</th><th>PAS</th><th>PAD</th><th>PAM</th></tr></thead>
      <tbody>
        <tr><td><b>Manguito y manómetro</b> (no invasivo)</td><td>Presión a la que empieza el primer ruido de Korotkoff</td><td>Quinto ruido de Korotkoff</td><td>Se calcula con la fórmula</td></tr>
        <tr><td><b>Oscilométrico automático</b> (DINAMAP; no invasivo)</td><td>Cuando el transductor detecta las primeras oscilaciones</td><td>Se calcula con la fórmula; como no se mide, puede ser errónea en la taquicardia</td><td>Presión a la que las oscilaciones son máximas</td></tr>
        <tr><td><b>Invasivo</b></td><td>Pico de la onda</td><td>Valle de la onda</td><td>Área bajo la curva ÷ duración del ciclo; correcta a cualquier frecuencia cardíaca</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 152–153]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los dispositivos oscilométricos tampoco miden la PAS directamente, sino que la calculan a partir de la envolvente de oscilaciones con un algoritmo propio del fabricante; lo único que se mide directamente es la PAM. Por eso tanto la PAS como la PAD pueden desviarse en la arritmia y en la taquicardia.</div>
</section>

<section class="wrap blk ders-sec" id="d34-klinik">
  <h2>¿Qué determina la PAM? Manejo clínico de la presión</h2>
  <p class="intro">PAM − PAD = GC × RVS; en el adulto la PAD es mucho menor que la PAM, por lo que PAM ≈ GC × RVS (la PAD puede cobrar importancia en la insuficiencia ventricular derecha). [[K1 s. 153]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Determinantes de la PAM y cuatro cuadros clínicos</h3></div>
    <div data-viz="f34_map"></div>
    <p class="viz-cap" aria-live="polite"><b>Cinco factores.</b> PAM ≈ GC × RVS; GC = FC × VS; el VS depende de la precarga, la contractilidad y la poscarga. Elija un cuadro clínico: ¿qué factor cambia y qué alteración corrige cada fármaco? [[K1 s. 153]]</p>
    <p class="viz-foot">Árbol esquemático; las flechas indican aumento o descenso y la magnitud es representativa [[K1 s. 153]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La RVS depende del grado de contracción del músculo liso arteriolar, que a su vez depende de la interacción de factores locales, humorales y nerviosos. GC = FC × VS (Capítulo 29); el VS está determinado por la interacción de la precarga, la contractilidad miocárdica y la poscarga; la FC depende del equilibrio entre la actividad simpática, que acelera el corazón, y la parasimpática, que lo ralentiza. El anestesiólogo aumenta o reduce la PAM modificando estos cinco factores (precarga, contractilidad, poscarga, FC, RVS) por vías farmacológicas o no farmacológicas. [[K1 s. 153]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag clin">Bloqueo neuroaxial</span><p style="margin-top:8px">Por debajo del nivel del bloqueo disminuye la actividad simpática, las arteriolas se dilatan y la RVS y la PAM bajan. Se administran vasopresores que aumentan la RVS: fenilefrina (agonista α1) o metaraminol (agonista α1 directo e indirecto, con algo de efecto β). [[K1 s. 153]]</p></div>
    <div class="card"><span class="tag clin">Shock séptico</span><p style="margin-top:8px">Dos mecanismos: la fuga de líquido desde el espacio intravascular al intersticio reduce la precarga, el VS y el GC; la liberación sistémica de mediadores inflamatorios vasodilatadores reduce la RVS. Tratamiento: reanimación con líquidos para reponer el volumen y vasopresores frente a la dilatación arteriolar; dos de uso frecuente son la noradrenalina («agonista α1 selectivo» en el libro) y la vasopresina. [[K1 s. 153]]</p></div>
    <div class="card"><span class="tag clin">Shock cardiogénico</span><p style="margin-top:8px">En la hipotensión por disfunción del VI, los inotrópicos positivos aumentan la contractilidad y la PAM: dobutamina (agonista β1) y adrenalina (a dosis bajas o moderadas, sobre todo agonista β1 y β2). El balón de contrapulsación intraaórtico aumenta el flujo anterógrado, reduce la poscarga del VI y mejora la perfusión coronaria. [[K1 s. 153]]</p></div>
    <div class="card"><span class="tag clin">Anestesia hipotensora</span><p style="margin-top:8px">Hipotensión controlada para lograr un campo quirúrgico exangüe (en gran parte histórica; sobre todo en cirugía del oído medio). Vías: posición de Trendelenburg inverso (retorno venoso y precarga del VI ↓); vasodilatadores arteriolares que reducen la RVS (anestésicos volátiles, nitroglicerina, nitroprusiato sódico); fármacos que reducen la FC y la contractilidad (esmolol: antagonista β1; labetalol: antagonista mixto α1 y β). [[K1 s. 153]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La noradrenalina no es un agonista α1 selectivo: además de su potente efecto α1, tiene un efecto β1 marcado y un efecto β2 débil. En el shock séptico, puede apoyar también la contractilidad gracias a este efecto β1.</div>
</section>

<section class="wrap blk ders-sec" id="d34-p1">
  <h2>En la Part I</h2>
  <p class="intro">En las MTF, de este capítulo se pregunta sobre todo: capas de la pared, diferencia entre arterias elásticas y musculares, ecuación de Hagen–Poiseuille y r⁴ (radio doble = flujo 16 veces mayor), factores que cambian la viscosidad y efecto Fahraeus–Lindqvist, mecanismo de la autorregulación miogénica y órganos en que se observa, dirección del efecto de los factores que cambian el tono arteriolar, cálculo de la RVS (1568 dyn·s·cm⁻⁵), fórmula de la PAM y métodos de medición. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz34-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz34-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz34-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d34-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la estructura y las funciones de las arteriolas. ¿Qué factores determinan la resistencia al flujo sanguíneo en un vaso y cómo se controla el tono arteriolar?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Sitúe las arteriolas en el sistema arterial.</b> Sistema arterial: aorta → arterias elásticas (conducción, amortiguación del pulso) → arterias musculares (distribución) → arteriolas → capilares. Pared: íntima, media, externa; la media de la arteriola tiene 1–2 capas de músculo liso, sin elastina. [[K1 s. 148]] [[K1 s. 150]]</li>
    <li><b>Resistencia.</b> Hagen–Poiseuille: R = 8ηl/πr⁴; el radio es determinante, radio doble = flujo 16 veces mayor. Limitaciones: flujo pulsátil, sangre no newtoniana (velocidad del flujo y rouleaux, hematocrito ≈ 0,3, temperatura, Fahraeus–Lindqvist &lt; 300 μm), vasos irregulares y distensibles. [[K1 s. 149]]</li>
    <li><b>Funciones de las arteriolas.</b> Resistencia principal y amortiguación del pulso; control de la distribución a los órganos, de la RVS y de la presión hidrostática capilar (intercambio de líquido). [[K1 s. 150]]</li>
    <li><b>Control local.</b> Autorregulación miogénica (canales activados por estiramiento → canales de Ca²⁺ dependientes de voltaje → contracción; cerebro, corazón, riñón; ausente en la piel); metabolitos e hiperemia reactiva. [[K1 s. 150]]</li>
    <li><b>Control humoral y nervioso.</b> Dilatadores: cininas, histamina, NO, PNA, β2 (adrenalina). Constrictores: serotonina, TXA₂, ADH, angiotensina II, α1. La noradrenalina liberada por el simpático contrae las arteriolas de la piel, el riñón y el intestino y preserva la perfusión cerebral y cardíaca; el parasimpático solo en el pene; en el músculo esquelético, dilatación simpática colinérgica. [[K1 s. 150–151]]</li>
    <li><b>Conecte con la clínica.</b> RVS = 80 × (PAM − PAD)/GC (típica 1568 dyn·s·cm⁻⁵); PAM ≈ GC × RVS. En el bloqueo neuroaxial y en la sepsis la RVS baja: fenilefrina, metaraminol, noradrenalina, vasopresina. [[K1 s. 151–153]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En el eje x la presión y en el eje y el flujo: para el tubo rígido, una recta que pasa por el origen; para el vaso distensible, una curva que se arquea hacia arriba y que cae a cero cuando el vaso se colapsa a baja presión; para la autorregulación miogénica, una meseta horizontal en el rango medio de presión. Escriba al lado R = 8ηl/πr⁴.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué ocurre con el flujo si el radio se reduce a la mitad? ¿Por qué aumenta el flujo en la anemia y cuál es el mejor hematocrito? ¿En qué órganos no existe autorregulación? ¿Por qué la estimulación simpática dirige la sangre al cerebro y al corazón? ¿Qué mide y qué calcula un dispositivo oscilométrico? ¿Cómo corregiría la hipotensión tras una anestesia espinal? Todas las respuestas están en los apartados anteriores. [[K1 s. 149–153]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Pared: externa (tejido conectivo), media (músculo liso y tejido elástico), íntima (endotelio); los vasa vasorum nutren las arterias grandes. Salvo las arterias pulmonares y umbilicales, las arterias llevan sangre oxigenada. [[K1 s. 148]]</li>
    <li>Las arterias elásticas conducen, mantienen la presión diastólica y amortiguan el pulso; las arterias musculares distribuyen la sangre a los órganos y se contraen según el tono simpático. [[K1 s. 148]]</li>
    <li>R = 8ηl/πr⁴: al duplicar el radio, el flujo aumenta 16 veces. La sangre no es newtoniana: los rouleaux con flujo bajo, el hematocrito alto y el frío aumentan la viscosidad (mejor equilibrio ≈ 0,3 de hematocrito); por debajo de 300 μm el efecto Fahraeus–Lindqvist reduce la resistencia. [[K1 s. 149]]</li>
    <li>En un vaso distensible, la resistencia baja al subir la presión y el vaso se colapsa con presión cercana a cero; la autorregulación miogénica mantiene constante el flujo en el cerebro, el corazón y el riñón, y no existe en la piel. [[K1 s. 149–150]]</li>
    <li>Las arteriolas son el principal sitio de resistencia: controlan el flujo de los órganos, la RVS y la presión hidrostática capilar; su tono lo determinan factores locales, humorales y nerviosos. [[K1 s. 150–151]]</li>
    <li>RVS = 80 × (PAM − PAD)/GC ≈ 1568 dyn·s·cm⁻⁵; PAM = PAD (diastólica) + 1/3 PP. Esta fórmula falla en la taquicardia. En la medición invasiva, la PAM obtenida a partir del área bajo la curva es correcta a cualquier frecuencia cardíaca. [[K1 s. 152–153]]</li>
    <li>PAM ≈ GC × RVS: el anestesiólogo maneja la presión mediante la precarga, la contractilidad, la poscarga, la FC y la RVS (bloqueo neuroaxial, shock séptico y cardiogénico, anestesia hipotensora). [[K1 s. 153]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="34"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/33">← Capítulo 33 · Circulación sistémica</a>
    <a href="#/dersler/fizyoloji/35">Siguiente: Capítulo 35 · Formas de onda de la presión arterial →</a>
  </nav>
</section>`,
};
