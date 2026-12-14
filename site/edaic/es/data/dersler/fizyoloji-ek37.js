/* Fizyoloji Ek ders (Bölüm 37 ardından) · Venöz dönüş, ortalama sistemik dolum basıncı ve kalp debisiyle ilişkisi
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 156–160).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek37.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek37-1'] = {
  no: 1, kok: 'Sobre la presión media de llenado sistémico (MSFP):', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 37', kaynak: '[[K2 s. 156–159]]',
  onermeler: [
    { t: 'El valor normal que da el libro es de unos 25 mmHg.', d: false, n: 'Falso. El libro da una MSFP normal de 7 mmHg (rango 0–20 mmHg); la presión media de llenado pulmonar es de 2 mmHg. [[K2 s. 156]]' },
    { t: 'Es la presión estática medida en la circulación tras detener experimentalmente el corazón, cuando se igualan las presiones arterial y venosa.', d: true, n: 'Verdadero. Al detenerse el corazón, la sangre pasa de las arterias a las venas y las presiones se igualan con rapidez; esa presión común medida en todos los vasos es la MSFP. [[K2 s. 156]]' },
    { t: 'Aumenta cuando aumenta la resistencia periférica total.', d: false, n: 'Falso. La MSFP aumenta al subir el volumen sanguíneo o el tono venomotor y desciende con la venodilatación o la pérdida de sangre; los cambios de la resistencia periférica total no modifican la MSFP. [[K2 s. 156]]' },
    { t: 'Cuando el corazón se detiene, el descenso de la presión arterial es menor que el aumento de la presión venosa.', d: false, n: 'Falso. Como la distensibilidad de las venas es muy alta, la sangre que llega de las arterias eleva poco la presión venosa; el descenso de la presión arterial es mucho mayor. Por eso, en la circulación en funcionamiento, la MSFP se aproxima a la presión venosa media. [[K2 s. 156]] [[K1 s. 163]]' },
    { t: 'En el ejemplo del libro, una disminución del 15% del volumen sanguíneo reduce la MSFP a cero.', d: true, n: 'Verdadero. En el mismo ejemplo, un aumento del 15% del volumen sanguíneo duplica la MSFP; por eso el retorno venoso depende del volumen sanguíneo. [[K2 s. 159]]' },
  ],
};
VERI.sorular['fizek37-2'] = {
  no: 2, kok: 'Sobre los mecanismos que favorecen el retorno venoso:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 37', kaynak: '[[K2 s. 156–157]]',
  onermeler: [
    { t: 'En la inspiración, la presión intrapleural desciende de unos −5 a −8 cmH₂O.', d: true, n: 'Verdadero. El descenso del diafragma también eleva la presión intraabdominal; ambos efectos aumentan el flujo de las venas extratorácicas a la aurícula derecha, y en la espiración el efecto se invierte. [[K2 s. 156]]' },
    { t: 'La variación del volumen sistólico del ventrículo izquierdo entre la inspiración y la espiración es de aproximadamente el 25%.', d: false, n: 'Falso. Esta variación es de solo un 5%. [[K2 s. 157]]' },
    { t: 'En la inspiración, el volumen sistólico del ventrículo derecho aumenta mientras que el del ventrículo izquierdo disminuye.', d: true, n: 'Verdadero. En la inspiración, el volumen sanguíneo torácico aumenta 250 mL y el volumen sistólico del ventrículo derecho 20 mL; como aumenta la capacidad de los vasos pulmonares, el volumen sistólico del ventrículo izquierdo disminuye. [[K2 s. 156–157]]' },
    { t: 'El aumento del tono venomotor eleva la MSFP al reducir la distensibilidad y la capacidad de las venas.', d: true, n: 'Verdadero. El tono venomotor aumenta de forma refleja, mediante el sistema simpático, durante el ejercicio o la pérdida de sangre; su efecto es mayor cuando la presión venosa es normal y las venas tienen sección circular. [[K2 s. 157]]' },
    { t: 'Durante la fase de eyección rápida del ventrículo, la presión auricular aumenta.', d: false, n: 'Falso. La contracción ventricular tira del anillo fibroso AV hacia abajo, la aurícula se alarga y su volumen aumenta; la presión auricular desciende a cero o a valores negativos y aumenta el flujo desde las venas cavas y las venas pulmonares. [[K2 s. 157]]' },
  ],
};
VERI.sorular['fizek37-3'] = {
  no: 3, kok: 'Sobre las curvas de gasto cardiaco y de retorno venoso de Guyton:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 37', kaynak: '[[K2 s. 157–160]]',
  onermeler: [
    { t: 'Cuando la presión auricular derecha está entre 0 y la MSFP, el retorno venoso es proporcional a la diferencia entre la MSFP y la presión auricular derecha.', d: true, n: 'Verdadero. En este intervalo, retorno venoso = (MSFP − presión auricular derecha) / resistencia al retorno venoso. [[K2 s. 158]]' },
    { t: 'A medida que la presión auricular derecha desciende por debajo de cero, el retorno venoso sigue aumentando de forma lineal.', d: false, n: 'Falso. Las venas extratorácicas se colapsan y se comportan como una resistencia de Starling; el retorno venoso alcanza una meseta un 20% por encima del valor con PAD 0, porque la presión de las venas extratorácicas no puede bajar de −4 mmHg. [[K2 s. 158]]' },
    { t: 'En el bloqueo simpático generalizado de una anestesia espinal alta, la curva de función cardiaca se desplaza a la derecha y la curva de retorno venoso a la izquierda.', d: true, n: 'Verdadero. La contractilidad disminuye y los vasos de capacitancia se dilatan, con lo que baja la MSFP; en el modelo del libro el gasto cardiaco disminuye un 40%. [[K2 s. 160]]' },
    { t: 'La disminución de la resistencia al retorno venoso desplaza la curva de retorno venoso a la derecha de forma paralela.', d: false, n: 'Falso. El desplazamiento paralelo lo produce un cambio de la MSFP. Un cambio de resistencia modifica la pendiente: al disminuir la resistencia, la curva gira en sentido horario y el retorno venoso aumenta. [[K2 s. 159]]' },
    { t: 'Con la estimulación simpática máxima, la mayor parte del aumento del gasto cardiaco se debe al desplazamiento de la curva de retorno venoso.', d: true, n: 'Verdadero. La estimulación máxima puede duplicar el gasto mientras baja la PAD; la mayor parte del aumento no procede de la función de bomba, sino del desplazamiento de la curva de retorno venoso por la constricción de los vasos de capacitancia. [[K2 s. 160]]' },
  ],
};

const DEK37_NAV = [
  ['dek37-msfp', 'Presión de llenado'], ['dek37-pompa', 'Bombas auxiliares'], ['dek37-egri', 'Dos curvas'],
  ['dek37-denge', 'Punto de equilibrio'], ['dek37-p1', 'Part I'], ['dek37-p2', 'Part II'], ['dek37-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek37'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el capítulo 37', baslik: 'Retorno venoso, presión media de llenado sistémico y su relación con el gasto cardiaco',
  lede: 'El corazón solo puede bombear la sangre que le llega. ¿Qué determina el retorno venoso y cómo determinan conjuntamente las dos curvas de Guyton el gasto cardiaco? [[K2 s. 156–160]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${DEK37_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek37-msfp">
  <h2>Presión media de llenado sistémico: la presión que empuja la sangre hacia el corazón</h2>
  <p class="intro">La velocidad del retorno venoso la determina sobre todo el gradiente entre la presión media de llenado sistémico (mean systemic filling pressure, MSFP) y la presión auricular derecha (PAD). [[K2 s. 156]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Detenga el corazón: las presiones se igualan en la MSFP</h3></div>
    <div data-viz="fek37_msfp"></div>
    <p class="viz-cap" aria-live="polite">Pulse «Detener el corazón»; después modifique el volumen sanguíneo, el tono venomotor y la resistencia periférica, y observe la MSFP y el gradiente de retorno venoso. [[K2 s. 156]]</p>
    <p class="viz-foot">Modelo esquemático de dos compartimentos: la distensibilidad (compliancia) venosa es 30 veces la arterial [[K1 s. 163]]; en el modelo, con el corazón en marcha, la presión arterial media es de 93 y la presión venosa media de 4,1 mmHg (media ponderada 7 mmHg), con una PAD de 1 mmHg. La relación entre el volumen sanguíneo y la MSFP se representa mediante una recta entre los dos extremos del libro (−15% → 0, +15% → 14 mmHg); con venoconstricción máxima, la MSFP es de 17 mmHg, y la magnitud de la venodilatación es esquemática. [[K2 s. 156, 159]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La MSFP, descrita por Guyton, es la media de las presiones de los vasos ponderada por su distensibilidad: expresa con una sola presión cuán llena está la circulación. Al detener el corazón, la sangre pasa de las arterias, de baja distensibilidad, a las venas, de alta distensibilidad; la presión arterial desciende mucho más de lo que aumenta la presión venosa, y la presión estática que se iguala es la MSFP. Por eso, en la circulación en funcionamiento, la MSFP se aproxima a la presión venosa media. [[K2 s. 156]]</p>
    <p>La MSFP normal es de 7 mmHg (0–20 mmHg) y la presión media de llenado pulmonar es de 2 mmHg. Con una PAD de 1 mmHg, el gradiente que genera el retorno venoso es 7 − 1 = 6 mmHg. La MSFP aumenta cuando suben el volumen sanguíneo o el tono venomotor y desciende con la venodilatación o la pérdida de sangre; la resistencia periférica total no la modifica. [[K2 s. 156]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los 7 mmHg son el valor clásico procedente de los experimentos de Guyton en animales. En personas (durante una parada cardiaca o en cuidados intensivos), la MSFP medida suele ser más alta.</div>
</section>

<section class="wrap blk ders-sec" id="dek37-pompa">
  <h2>Factores que favorecen el retorno venoso</h2>
  <p class="intro">Además del gradiente de presión, otros cinco factores determinan el retorno venoso: las válvulas venosas, la bomba del músculo esquelético, la bomba respiratoria, la contracción y relajación del ventrículo y el tono venomotor. [[K2 s. 156]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Mecanismos que favorecen el retorno venoso</h3></div>
    <div data-viz="fek37_pompa"></div>
    <p class="viz-cap" aria-live="polite">Elija un mecanismo y observe el ciclo: ¿en qué momento y por qué se empuja la sangre hacia el corazón? [[K2 s. 156–157]]</p>
    <p class="viz-foot">Dibujo esquemático; los valores del indicador de presión auricular son ejemplos, los demás números proceden del libro. [[K2 s. 156–157]]</p>
  </div>

  <div class="tbl-wrap" style="margin:14px 0 0">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>¿Cómo actúa?</th></tr></thead>
      <tbody>
        <tr><th>Válvulas y bomba del músculo esquelético</th><td>Las válvulas unidireccionales de las venas de las extremidades impiden el reflujo. Al contraerse, el músculo comprime las venas y empuja la sangre hacia el corazón; al relajarse, las venas se vuelven a llenar. En bipedestación, la contracción rítmica de la pierna reduce la presión y el volumen venosos; durante el ejercicio, el retorno venoso aumenta. [[K2 s. 156]]</td></tr>
        <tr><th>Bomba respiratoria</th><td>En la inspiración, la presión intrapleural desciende de −5 a −8 cmH₂O y el descenso del diafragma eleva la presión intraabdominal: aumenta el flujo de las venas extratorácicas a la aurícula derecha, y en la espiración ocurre lo contrario. El volumen sanguíneo torácico aumenta 250 mL y el volumen sistólico del ventrículo derecho 20 mL; como aumenta la capacidad de los vasos pulmonares, el volumen sistólico del ventrículo izquierdo disminuye (diferencia de solo ≈ 5%). El efecto crece con el ejercicio, pero lo limita el colapso de las venas al entrar en el tórax. [[K2 s. 156–157]]</td></tr>
        <tr><th>Contracción y relajación del ventrículo</th><td>En la eyección rápida, el anillo fibroso AV desciende; la aurícula se alarga y se ensancha, su presión cae a cero o por debajo y aumenta el flujo desde las venas cavas y las venas pulmonares. En la diástole precoz, el ventrículo se llena rápidamente y ambas presiones descienden (descenso de la onda v), lo que puede facilitar el flujo hacia la aurícula. [[K2 s. 157]]</td></tr>
        <tr><th>Tono venomotor</th><td>Su aumento reduce la distensibilidad y la capacidad de las venas y eleva la MSFP; aumenta de forma refleja, mediante el sistema simpático, durante el ejercicio o la pérdida de sangre. Su efecto es mayor cuando la presión venosa es normal y las venas tienen sección circular y contienen mucha sangre. [[K2 s. 157]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-egri">
  <h2>Dos curvas: la curva de gasto cardiaco y la curva de retorno venoso</h2>
  <p class="intro">El sistema nervioso autónomo controla el corazón, pero el gasto cardiaco suele estar limitado por la sangre que vuelve desde la circulación al corazón, es decir, por el retorno venoso. [[K2 s. 157]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Los experimentos de Guyton: dibuje las dos curvas</h3></div>
    <div data-viz="fek37_egri"></div>
    <p class="viz-cap" aria-live="polite">Elija una vista y ajuste la presión auricular derecha con el control deslizante: lea el gasto en la curva de gasto cardiaco y el retorno venoso en el montaje de derivación. [[K2 s. 157–159]]</p>
    <p class="viz-foot">Curvas esquemáticas. Puntos de referencia: 5 L/min con PAD 0; meseta normal de 10–15 L/min con PAD 4 mmHg (en el modelo, 13), meseta con estimulación simpática máxima de 20–30 L/min (en el modelo, 25); meseta del retorno venoso un 20% por encima del valor con PAD 0, a −4 mmHg. La posición de la curva sin tono simpático y la forma de la zona de transición son esquemáticas. [[K2 s. 157–159]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La <b>curva de gasto cardiaco</b> muestra el mecanismo de Frank–Starling; Guyton la trazó canulando la aurícula derecha y variando la altura de un reservorio conectado. La rama ascendente es muy empinada: un pequeño cambio de la PAD modifica mucho el gasto. Con el tono simpático normal de reposo, el gasto es de 5 L/min con PAD 0 y alcanza una meseta de 10–15 L/min con PAD 4 mmHg. La meseta es la capacidad máxima de bombeo del corazón; con la estimulación simpática, como en el ejercicio, sube a 20–30 L/min. Gracias a esta gran reserva, el corazón ajusta su gasto al retorno venoso mediante el mecanismo de Frank–Starling; el gasto lo determinan los factores periféricos que regulan el retorno venoso. [[K2 s. 157–158]]</p>
    <p>La <b>curva de retorno venoso</b> se traza con un montaje de derivación del corazón derecho: una bomba sustituye al ventrículo derecho, toma la sangre de un tubo colapsable con una aspiración de −10 a −20 mmHg y la envía a la arteria pulmonar; la PAD se ajusta con la altura del tubo. Cuando la PAD se eleva a 7 mmHg, el retorno venoso se anula, la circulación se detiene, la sangre se acumula en las venas de capacitancia, de alta distensibilidad, y la presión se iguala en todos los vasos. Esa presión es la MSFP; la determinan el volumen sanguíneo y la capacitancia venosa. [[K2 s. 158]]</p>
    <p>Entre la PAD 0 y la MSFP la curva es una recta (en las personas, ≈ 5 L/min con PAD 0): <b>retorno venoso = (MSFP − PAD) / resistencia al retorno venoso</b>; esta resistencia refleja la resistencia y la capacitancia de la circulación venosa. Con PAD por debajo de cero, las venas extratorácicas se colapsan y se comportan como una resistencia de Starling: su presión no puede bajar de −4 mmHg. La curva alcanza una meseta un 20% por encima del valor con PAD 0; por eso, una bomba que solo reduce la PAD apenas aumenta el gasto si no aumenta el retorno venoso. [[K2 s. 158]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-denge">
  <h2>Desplazar las curvas: punto de equilibrio y situaciones clínicas</h2>
  <p class="intro">El retorno venoso y el gasto cardiaco no pueden diferir durante más de unos pocos latidos; el punto donde se cruzan las dos curvas es el punto de equilibrio de la circulación. [[K2 s. 159]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Diagrama de Guyton: desplace el punto de equilibrio</h3></div>
    <div data-viz="fek37_denge"></div>
    <p class="viz-cap" aria-live="polite">Elija una situación predefinida o modifique el volumen sanguíneo, el tono venomotor, la resistencia al retorno venoso y la función cardiaca; lea la PAD y el gasto cardiaco en el punto de equilibrio. [[K2 s. 159–160]]</p>
    <p class="viz-foot">Modelo esquemático. Puntos de referencia del libro: cruce normal con PAD 0 y 5 L/min; volumen sanguíneo ±15% → MSFP 14 / 0 mmHg; MSFP con estimulación simpática máxima ≈ 17 mmHg; ½R y 2R; en la espinal alta, el gasto disminuye un 40%; con estimulación simpática máxima, el gasto es ≈ el doble [[K2 s. 159–160]]. Se han tomado como hipótesis del modelo: resistencia un 20% más alta con estimulación simpática máxima, MSFP de 5 mmHg en la espinal alta y una pérdida de sangre del 15% en el escenario «Hipovolemia + estimulación simpático».</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p><b>Cuando cambia la MSFP</b>, la curva de retorno venoso se desplaza de forma paralela: hacia la derecha si aumenta (más retorno con la misma PAD) y hacia la izquierda si disminuye. En el ejemplo del libro, un aumento del 15% del volumen sanguíneo duplica la MSFP y una disminución del 15% la reduce a cero; por eso el retorno venoso depende del volumen sanguíneo. El tono simpático modifica la MSFP a través de los vasos de capacitancia: la descarga máxima la eleva a ≈ 17 mmHg; en la hipovolemia, esta compensación es importante. [[K2 s. 159]]</p>
    <p><b>Cuando cambia la resistencia al retorno venoso</b>, cambia la pendiente y el punto de la MSFP permanece donde está: si la resistencia disminuye, la curva gira en sentido horario y el retorno venoso aumenta; si aumenta, gira en sentido contrario. Estos cambios proceden de las modificaciones de la resistencia periférica por vasoconstricción o vasodilatación autorreguladoras; durante el ejercicio, la vasodilatación producida por los metabolitos musculares reduce la resistencia. [[K2 s. 159]]</p>
    <p>Las curvas normales se cruzan con PAD 0 y 5 L/min; si cambian el gasto o el retorno venoso, cambian también el punto de equilibrio y la PAD. En el bloqueo simpático generalizado de una anestesia espinal alta, la contractilidad disminuye (la curva cardiaca se desplaza a la derecha), los vasos de capacitancia se dilatan (la MSFP baja y la curva de retorno venoso se desplaza a la izquierda) y el gasto disminuye un 40%. Con la estimulación simpática, en cambio, aumenta la función cardiaca y la venoconstricción eleva la MSFP: el nuevo equilibrio es un gasto mayor con una PAD menor. La estimulación máxima puede duplicar el gasto; la mayor parte del aumento no procede de la bomba, sino del desplazamiento de la curva de retorno venoso. [[K2 s. 160]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px">El gasto cardiaco está regulado por la frecuencia cardiaca y el volumen sistólico, que modifica el sistema autónomo, y por los cambios de la circulación periférica que afectan al retorno venoso; con este marco puede analizar los trastornos circulatorios. [[K2 s. 160]] Según K1, la hemorragia y el bloqueo neuroaxial central reducen el retorno venoso al disminuir la presión venosa, y la ventilación con presión positiva y la PEEP lo reducen al aumentar la presión intratorácica. [[K1 s. 164]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-p1">
  <h2>En Part I</h2>
  <p class="intro">Los puntos de esta lección complementaria que más se preguntan en MTF: la definición de la MSFP, su valor normal (7 mmHg) y los factores que la modifican o no (resistencia periférica total), el gradiente de retorno venoso, las cifras de la bomba respiratoria, el efecto de la contracción ventricular sobre la presión auricular, las mesetas de la curva de gasto cardiaco, la ecuación del retorno venoso y la meseta con PAD por debajo de cero, el desplazamiento paralelo por la MSFP frente al cambio de pendiente por la resistencia, y el punto de equilibrio en la anestesia espinal alta y con estimulación simpática máxima. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek37-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek37-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek37-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek37-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué determina el retorno venoso al corazón? Defina la presión media de llenado sistémico y explique, con las curvas de Guyton, el efecto de la anestesia espinal alta sobre el gasto cardiaco.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Empiece por enunciar el principio fisiológico.</b> El corazón solo bombea la sangre que le llega; ajusta su gasto al retorno venoso mediante el mecanismo de Frank–Starling, de modo que el gasto suele estar determinado por la circulación periférica. [[K2 s. 157–158]]</li>
    <li><b>Enumere los determinantes.</b> Gradiente de retorno venoso (MSFP − PAD), válvulas venosas, bomba del músculo esquelético, bomba respiratoria (en la inspiración, presión intrapleural −5 → −8 cmH₂O), contracción y relajación del ventrículo, tono venomotor. [[K2 s. 156–157]]</li>
    <li><b>Defina la MSFP.</b> Presión media de los vasos ponderada por la distensibilidad; presión estática que se iguala al detenerse el corazón; normal 7 mmHg (0–20). Aumenta con el volumen sanguíneo y el tono venomotor, desciende con la venodilatación y la pérdida de sangre, y no depende de la resistencia periférica total. Ejemplo: MSFP 7, PAD 1 → gradiente de 6 mmHg. [[K2 s. 156]]</li>
    <li><b>Dibuje la curva de gasto cardiaco.</b> Rama ascendente empinada, 5 L/min con PAD 0; meseta de 10–15 L/min con PAD 4 mmHg; 20–30 L/min con estimulación simpática. [[K2 s. 157]]</li>
    <li><b>Dibuje la curva de retorno venoso.</b> Experimento de derivación del corazón derecho; flujo cero cuando PAD = MSFP; entre 0 y la MSFP, RV = (MSFP − PAD) / resistencia; con PAD por debajo de cero, meseta un 20% por encima del valor con PAD 0 por el colapso de las venas (la presión venosa no puede bajar de −4 mmHg). La MSFP desplaza la curva de forma paralela (volumen sanguíneo ±15% → MSFP doble / cero); la resistencia modifica la pendiente al hacer girar la curva. [[K2 s. 158–159]]</li>
    <li><b>Use el punto de equilibrio.</b> Cruce normal con PAD 0 y 5 L/min. Espinal alta: la contractilidad disminuye (curva cardiaca a la derecha), las venas de capacitancia se dilatan (la MSFP baja, curva de RV a la izquierda); el gasto disminuye un 40%. [[K2 s. 160]]</li>
    <li><b>Termine con el contraste.</b> La estimulación simpática eleva la MSFP a ≈ 17 mmHg por venoconstricción; la estimulación máxima puede duplicar el gasto mientras baja la PAD, y la mayor parte se debe al desplazamiento de la curva de retorno venoso. Según K1, la presión venosa aumenta al subir el volumen sanguíneo o al aumentar el tono venoso por actividad simpática. [[K2 s. 159–160]] [[K1 s. 164]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí, el esquema más útil es el diagrama de Guyton: el eje horizontal es la PAD (de −4 a 12 mmHg) y el vertical, el gasto cardiaco o el retorno venoso (0–15 L/min). Dibuje la curva sigmoidea de gasto cardiaco (5 L/min con PAD 0, meseta de 13 L/min) y la curva de retorno venoso, que corta el eje horizontal en 7 mmHg y se aplana hasta formar una meseta a la izquierda, y marque el cruce como «punto de equilibrio». Después añada, para la espinal alta, la curva cardiaca desplazada hacia abajo y la curva de retorno venoso desplazada a la izquierda, y muestre el nuevo cruce, más bajo.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la MSFP se aproxima a la presión venosa media y no a la presión arterial media? ¿Por qué la resistencia periférica total no modifica la MSFP? ¿Por qué el retorno venoso no aumenta cuando la PAD desciende por debajo de cero? ¿Por qué apenas aumenta el gasto si solo se incrementa la capacidad de bombeo del corazón? ¿Cómo se distinguen los efectos del volumen sanguíneo y de la resistencia sobre la curva de retorno venoso? ¿De dónde procede el aumento del gasto con la estimulación simpática? ¿Por qué los volúmenes sistólicos de los ventrículos derecho e izquierdo cambian en sentido opuesto en la inspiración? Todas las respuestas están en los apartados anteriores. [[K2 s. 156–160]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek37-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El retorno venoso lo determina sobre todo el gradiente entre la MSFP y la presión auricular derecha; lo favorecen las válvulas, las bombas del músculo esquelético y respiratoria, la contracción y relajación del ventrículo y el tono venomotor. [[K2 s. 156]]</li>
    <li>La MSFP es la presión media de los vasos ponderada por la distensibilidad, la presión estática medida al detenerse el corazón; su valor normal es de 7 mmHg (0–20), y su equivalente pulmonar, de 2 mmHg. El volumen sanguíneo y el tono venomotor la elevan, la venodilatación y la pérdida de sangre la reducen, y la resistencia periférica total no la modifica. [[K2 s. 156]]</li>
    <li>En la inspiración, la presión intrapleural desciende de −5 a −8 cmH₂O; el volumen sanguíneo torácico aumenta 250 mL, el volumen sistólico del ventrículo derecho aumenta 20 mL y el del izquierdo disminuye (≈ 5%). En la eyección rápida, la presión auricular baja a cero o por debajo. [[K2 s. 156–157]]</li>
    <li>La curva de gasto cardiaco asciende con gran pendiente: 5 L/min con PAD 0, meseta de 10–15 L/min con PAD 4 mmHg y 20–30 L/min con estimulación simpática. Por esta reserva, el gasto suele estar limitado por el retorno venoso. [[K2 s. 157–158]]</li>
    <li>Retorno venoso = (MSFP − PAD) / resistencia al retorno venoso (entre PAD 0 y la MSFP); con PAD = MSFP el flujo se detiene. Con PAD por debajo de cero, las venas se colapsan y el retorno alcanza una meseta un 20% por encima del valor con PAD 0 (la presión venosa no baja de −4 mmHg). [[K2 s. 158]]</li>
    <li>La MSFP desplaza la curva de forma paralela (volumen sanguíneo +15% → doble, −15% → cero; estimulación simpática máxima ≈ 17 mmHg); la resistencia modifica la pendiente (si disminuye la resistencia, la curva gira en sentido horario y el retorno aumenta). [[K2 s. 159]]</li>
    <li>El punto de equilibrio es el cruce de las dos curvas (normal: PAD 0, 5 L/min). En la espinal alta, la curva cardiaca se desplaza a la derecha y la de retorno venoso a la izquierda, y el gasto disminuye un 40%; la estimulación simpática máxima puede duplicar el gasto con una PAD menor, sobre todo por el desplazamiento de la curva de retorno venoso. [[K2 s. 160]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek37"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/37">← Capítulo 37 · Sistema venoso</a>
    <a href="#/dersler/fizyoloji/38">Siguiente: Capítulo 38 · Formas de onda de la presión venosa →</a>
  </nav>
</section>`,
};
