/* Fizyoloji Bölüm 38 · Venöz basınç dalga biçimleri (K1 İngilizce baskı s. 166–167).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz38-1'] = {
  no: 1, kok: 'Sobre la forma de onda normal de la presión venosa central (PVC):', kagit: 'Paper A · fisiología, Capítulo 38', kaynak: '[[K1 s. 166]]',
  onermeler: [
    { t: 'La onda a corresponde a la contracción de la aurícula derecha y se ve justo después de la onda P del ECG.', d: true, n: 'Verdadero. La contracción auricular eleva la presión; el fenómeno eléctrico (P) precede inmediatamente al mecánico (a). [[K1 s. 166]]' },
    { t: 'La onda c se debe a que, al abrirse la válvula tricúspide, la sangre pasa de la aurícula derecha al ventrículo derecho.', d: false, n: 'Falso. Eso es el descenso y. La onda c se produce porque, en la sístole precoz, la contracción del VD abomba la válvula tricúspide hacia la aurícula, y coincide con el pulso carotídeo. [[K1 s. 166]]' },
    { t: 'La onda v refleja el llenado del ventrículo derecho con la válvula tricúspide abierta.', d: false, n: 'Falso. La onda v es el llenado de la aurícula derecha por el retorno venoso que continúa durante la sístole ventricular, con la válvula tricúspide cerrada. [[K1 s. 166]]' },
    { t: 'El descenso x se debe a la relajación auricular y al desplazamiento de la aurícula derecha hacia abajo mientras el VD se contrae.', d: true, n: 'Verdadero. El descenso de la PVC en ese momento permite que la aurícula derecha se llene con rapidez. [[K1 s. 166]]' },
    { t: 'La punta del catéter que mide la PVC debe situarse dentro del ventrículo derecho.', d: false, n: 'Falso. La punta del catéter queda justo por encima de la aurícula derecha, dentro de la vena cava superior. [[K1 s. 166]]' },
  ],
};
VERI.sorular['fiz38-2'] = {
  no: 2, kok: 'Sobre la forma de onda de la PVC en las arritmias y en la valvulopatía:', kagit: 'Paper A · fisiología, Capítulo 38', kaynak: '[[K1 s. 166]]',
  onermeler: [
    { t: 'En la fibrilación auricular desaparece la onda v.', d: false, n: 'Falso. Lo que desaparece es la onda a: no hay contracción auricular coordinada. [[K1 s. 166]]' },
    { t: 'En el bloqueo cardiaco de tercer grado, la onda a en cañón aparece cuando la aurícula se contrae contra la válvula tricúspide cerrada.', d: true, n: 'Verdadero. El impulso no atraviesa el nodo AV; la aurícula y el ventrículo se contraen de forma independiente y, de vez en cuando, lo hacen a la vez. [[K1 s. 166]]' },
    { t: 'En el bloqueo cardiaco de tercer grado, la onda a en cañón se ve de forma ocasional, no en cada latido.', d: true, n: 'Verdadero. Solo cuando la contracción auricular coincide con la sístole ventricular aparece una onda a grande. [[K1 s. 166]]' },
    { t: 'El hallazgo típico de la insuficiencia tricuspídea es una onda a gigante.', d: false, n: 'Falso. En la insuficiencia tricuspídea, la sangre que refluye del VD a la AD durante la sístole produce una onda v gigante. [[K1 s. 166]]' },
    { t: 'En la insuficiencia tricuspídea, una gran onda positiva sustituye a la onda c, al descenso x y a la onda v.', d: true, n: 'Verdadero. La sangre expulsada del VD a la AD durante toda la sístole eleva la PVC; estos tres componentes se funden en una única onda grande. [[K1 s. 166]]' },
  ],
};
VERI.sorular['fiz38-3'] = {
  no: 3, kok: 'Sobre el valor de la PVC y su uso en el manejo de líquidos:', kagit: 'Paper A · fisiología, Capítulo 38', kaynak: '[[K1 s. 167]]',
  onermeler: [
    { t: 'Si el transductor está por debajo del nivel de la aurícula derecha, la PVC se lee más baja de lo real.', d: false, n: 'Falso. Si el transductor está por debajo del nivel de la AD, se sobreestima la PVC. Si está por encima, se subestima. [[K1 s. 167]]' },
    { t: 'La PEEP y la pericarditis constrictiva elevan la PVC.', d: true, n: 'Verdadero. Ambas son causas frecuentes de PVC alta (> 8 mmHg). [[K1 s. 167]]' },
    { t: 'Un aumento sostenido de la PVC tras un bolo de líquido indica que el VD está en la rama ascendente de su curva de Starling.', d: false, n: 'Falso. El aumento sostenido indica la meseta, es decir, la precarga máxima; lo que indica la rama ascendente es el aumento transitorio. [[K1 s. 167]]' },
    { t: 'La PVC media normal, medida a nivel de la aurícula derecha, es de 2–8 mmHg.', d: true, n: 'Verdadero. Aun así, un valor aislado debe interpretarse con cautela; la PVC también depende de la distensibilidad y de la presión intratorácica. [[K1 s. 167]]' },
    { t: 'La hemorragia aguda y la anafilaxia son causas de PVC baja (< 2 mmHg).', d: true, n: 'Verdadero. Ambas son ejemplos de hipovolemia aguda. [[K1 s. 167]]' },
  ],
};

const D38_NAV = [
  ['d38-dalga', 'Forma de onda'], ['d38-aritmi', 'Arritmias'], ['d38-deger', 'PVC normal'], ['d38-sivi', 'Manejo de líquidos'],
  ['d38-p1', 'Part I'], ['d38-p2', 'Part II'], ['d38-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/38'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 38', baslik: 'Formas de onda de la presión venosa',
  lede: 'La forma de onda de la presión venosa central (PVC) refleja los acontecimientos del ciclo cardiaco y permite detectar arritmias. Para orientar la fluidoterapia, solo resulta útil la tendencia de la PVC media, no un valor aislado. [[K1 s. 166–167]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D38_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d38-dalga">
  <h2>Forma de onda normal de la PVC</h2>
  <p class="intro">La PVC se mide con un catéter venoso central cuya punta queda en la vena cava superior, justo por encima de la aurícula derecha (AD); la forma de onda tiene tres ondas positivas (a, c, v) y dos descensos (x, y). [[K1 s. 166]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La PVC en un ciclo cardiaco: a, c, x, v, y</h3></div>
    <div data-viz="f38_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>Onda a.</b> La onda a refleja la contracción de la AD y aparece justo después de la onda P del ECG. Toque un componente o reproduzca el ciclo. [[K1 s. 166]]</p>
    <p class="viz-foot">Trazado esquemático; la escala es aproximada respecto a la figura del libro (0–6 mmHg, 1 s) [[K1 s. 166]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El ciclo empieza a mitad de la diástole. La onda c aparece en la sístole precoz, a la vez que el pulso carotídeo: la contracción del ventrículo derecho (VD) abomba la válvula tricúspide hacia la AD y la PVC sube ligeramente. En el descenso x la aurícula se relaja y la contracción del VD desplaza la AD hacia abajo; el descenso de la presión facilita el llenado rápido de la AD. [[K1 s. 166]]</p>
    <p>La onda v es el llenado de la AD por el retorno venoso que continúa durante la sístole con la válvula tricúspide cerrada. El descenso y es la caída de la PVC cuando la válvula tricúspide se abre y la sangre pasa de la AD al VD. [[K1 s. 166]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-aritmi">
  <h2>La forma de onda permite detectar las arritmias y la insuficiencia tricuspídea</h2>
  <p class="intro">Cuando se altera la sincronía entre la aurícula y el ventrículo, o cuando hay regurgitación tricuspídea, la forma de onda cambia de manera reconocible. [[K1 s. 166]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La PVC en ritmo normal, FA, bloqueo completo e insuficiencia tricuspídea</h3></div>
    <div data-viz="f38_aritmi"></div>
    <p class="viz-cap" aria-live="polite"><b>Ritmo normal.</b> Cada onda P va seguida de una onda a. Seleccione una situación; los trazados del ECG y de la PVC avanzan a la vez. [[K1 s. 166]]</p>
    <p class="viz-foot">Trazados esquemáticos; las alturas de las ondas son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Fibrilación auricular:</b> se pierde la contracción auricular coordinada y no hay onda a. [[K1 s. 166]]</li>
      <li><b>Bloqueo cardiaco de tercer grado:</b> el impulso no atraviesa el nodo AV; la aurícula y el ventrículo se contraen de forma independiente. De vez en cuando la aurícula se contrae a la vez que el ventrículo, contra la válvula tricúspide cerrada, y aparece una onda a grande: la <b>onda a en cañón</b> (cannon a-wave). [[K1 s. 166]]</li>
      <li><b>Insuficiencia tricuspídea:</b> en la sístole la sangre es expulsada del VD a la AD y la PVC sube. Una única onda positiva grande sustituye a la onda c, al descenso x y a la onda v: la <b>onda v gigante</b>. [[K1 s. 166]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-deger">
  <h2>PVC normal y factores que la modifican</h2>
  <p class="intro">La PVC media normal, medida a nivel de la AD, es de 2–8 mmHg; sin embargo, un valor aislado debe interpretarse con cautela. [[K1 s. 167]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Factores que elevan y reducen la PVC</h3></div>
    <div data-viz="f38_deger"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal: 2–8 mmHg.</b> Cambie la altura del transductor o seleccione una causa. [[K1 s. 167]]</p>
    <p class="viz-foot">Esquemático; los valores leídos son representativos y solo los límites de 2 y 8 mmHg proceden del libro [[K1 s. 167]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La PVC no refleja solo el volumen sanguíneo venoso central: también la modifican la distensibilidad (compliancia) venosa, la de la AD y la del VD, y la presión intratorácica. [[K1 s. 167]]</p>
  </div>
  <div class="cols" style="margin-top:12px">
    <div class="card"><h3>PVC alta (&gt; 8 mmHg)</h3><p>Transductor por debajo del nivel de la AD; ventilación con presión positiva / PEEP; insuficiencia cardiaca congestiva; insuficiencia aislada del VD (p. ej., infarto del VD, cor pulmonale); hipervolemia; embolia pulmonar; pericarditis constrictiva. [[K1 s. 167]]</p></div>
    <div class="card"><h3>PVC baja (&lt; 2 mmHg)</h3><p>Transductor por encima del nivel de la AD; hipovolemia aguda (p. ej., anafilaxia, hemorragia aguda). [[K1 s. 167]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-sivi">
  <h2>PVC y manejo de líquidos</h2>
  <p class="intro">Por su facilidad de medición, la PVC se utilizó durante mucho tiempo para orientar la fluidoterapia; los valores aislados sirven de poco, pero la tendencia de la respuesta a un bolo de líquido aporta información. [[K1 s. 167]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cadena de supuestos y respuesta de la PVC a un bolo de líquido</h3></div>
    <div data-viz="f38_starling"></div>
    <p class="viz-cap" aria-live="polite"><b>Rama ascendente.</b> Administre un bolo: la PVC sube de forma transitoria y el volumen sistólico aumenta. Puede necesitarse más líquido; cambie la posición en la curva. [[K1 s. 167]]</p>
    <p class="viz-foot">La curva de Starling y los trazados de la PVC son esquemáticos; los valores objetivo proceden del libro [[K1 s. 167]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Este razonamiento se basa en una serie de supuestos: la PVC se aproxima a la presión de la aurícula derecha (PAD); la PAD se correlaciona de forma aproximada con la presión telediastólica del VD (PTDVD) y con su volumen telediastólico, es decir, con la precarga del VD; y la PTDVD se correlaciona de forma aproximada con la presión telediastólica del VI y con su volumen telediastólico (VTDVI), es decir, con la precarga del VI. Como la precarga del VI es uno de los determinantes del gasto cardiaco (GC), la PVC puede servir de guía para mejorar el GC. Pero incluso en una persona sana hay muchos supuestos: la correlación entre el VTDVI y la PVC es débil. [[K1 s. 167]]</p>
    <p>El aumento transitorio tras un bolo indica que el VD está en la rama ascendente de su curva de Starling y que puede necesitarse más líquido. El aumento sostenido indica la meseta, es decir, la precarga máxima: el VD está en desventaja mecánica y más precarga puede precipitar la insuficiencia del VD (IVD); el GC solo aumenta si se incrementa la contractilidad o la frecuencia cardiaca, o si se reduce la poscarga. Un aumento marcado junto con deterioro clínico indica la rama descendente: el exceso de precarga estira demasiado las fibras y aparece IVD. [[K1 s. 167]]</p>
    <p>Para un llenado venoso adecuado se cita con frecuencia un objetivo de 8–12 mmHg (12–15 mmHg en ventilación mecánica). La guía Surviving Sepsis (2016), en cambio, restó importancia a la PVC frente a otros métodos para valorar la volemia. [[K1 s. 167]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La guía Surviving Sepsis de 2021 recomienda basar la fluidoterapia en mediciones dinámicas (p. ej., elevación pasiva de las piernas, variación del volumen sistólico) y no en mediciones estáticas como la PVC.</div>
</section>

<section class="wrap blk ders-sec" id="d38-p1">
  <h2>En Part I</h2>
  <p class="intro">Temas de las preguntas MTF: la posición de la punta del catéter, el mecanismo de cada componente (a, c, x, v, y) y su relación temporal con el ECG, la ausencia de la onda a en la FA, la onda a en cañón en el bloqueo completo, la onda v gigante en la insuficiencia tricuspídea, la PVC media normal (2–8 mmHg), las causas de PVC alta y baja, la altura del transductor, la respuesta a un bolo de líquido y los valores objetivo. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz38-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz38-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz38-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d38-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Podría dibujar la forma de onda de la presión venosa central y explicar sus componentes? ¿Hasta qué punto es fiable la PVC en el manejo de líquidos?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Medición.</b> Catéter venoso central con la punta en la vena cava superior, justo por encima de la AD; transductor a nivel de la AD. [[K1 s. 166–167]]</li>
    <li><b>Componentes.</b> a: contracción auricular (justo después de la P); c: abombamiento de la válvula tricúspide hacia la AD en la sístole precoz (con el pulso carotídeo); x: relajación auricular y desplazamiento de la AD hacia abajo; v: llenado de la AD con la válvula cerrada; y: vaciado de la AD al abrirse la válvula. [[K1 s. 166]]</li>
    <li><b>Valor diagnóstico.</b> FA: sin onda a. Bloqueo completo: onda a en cañón ocasional. Insuficiencia tricuspídea: onda v gigante que sustituye a c, x y v. [[K1 s. 166]]</li>
    <li><b>Valor normal y limitaciones.</b> Media de 2–8 mmHg; además del volumen, influyen la distensibilidad venosa, la de la AD y la del VD, y la presión intratorácica. [[K1 s. 167]]</li>
    <li><b>Causas.</b> Alta: transductor por debajo, VPP/PEEP, insuficiencia cardiaca congestiva, insuficiencia aislada del VD, hipervolemia, embolia pulmonar, pericarditis constrictiva. Baja: transductor por encima, hipovolemia aguda. [[K1 s. 167]]</li>
    <li><b>Manejo de líquidos.</b> La cadena PVC ≈ PAD ≈ PTDVD ≈ PTDVI es débil; lo importante es la respuesta al bolo, no un valor aislado: aumento transitorio, rama ascendente; aumento sostenido, meseta; aumento marcado con deterioro, rama descendente. Objetivo 8–12 mmHg (12–15 en ventilación); la guía Surviving Sepsis de 2016 restó importancia a la PVC. [[K1 s. 167]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Arriba, el ECG (P, QRS, T); debajo, en el mismo eje temporal, el trazado de la PVC: tras la P la onda a, tras el QRS la onda c, luego el descenso x, y tras la T la onda v y el descenso y. Añada debajo la banda diástole–sístole–diástole. [[K1 s. 166]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la onda c coincide con el pulso carotídeo? ¿Qué onda desaparece en la FA? ¿Cómo se produce la onda a en cañón? ¿Por qué la PEEP eleva la PVC? ¿Cómo interpreta la respuesta de la PVC a un bolo de líquido? [[K1 s. 166–167]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d38-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La PVC se mide con un catéter cuya punta queda en la vena cava superior, justo por encima de la AD. [[K1 s. 166]]</li>
    <li>Ondas positivas: a (contracción auricular), c (abombamiento de la válvula tricúspide hacia la AD), v (llenado de la AD con la válvula cerrada); descensos: x (relajación auricular, desplazamiento de la AD hacia abajo), y (vaciado al abrirse la válvula). [[K1 s. 166]]</li>
    <li>En la FA no hay onda a; en el bloqueo completo, onda a en cañón ocasional; en la insuficiencia tricuspídea, onda v gigante. [[K1 s. 166]]</li>
    <li>La PVC media normal es de 2–8 mmHg; la distensibilidad y la presión intratorácica también la modifican. [[K1 s. 167]]</li>
    <li>Si el transductor está por debajo de la AD, la lectura es alta; si está por encima, baja; la elevan la VPP/PEEP, la insuficiencia cardiaca, la insuficiencia del VD, la hipervolemia, la embolia pulmonar y la pericarditis constrictiva, y la reduce la hipovolemia aguda. [[K1 s. 167]]</li>
    <li>Un único valor de PVC refleja mal la necesidad de líquidos; la respuesta al bolo indica la posición en la curva de Starling. Objetivo 8–12 mmHg (12–15 en ventilación). [[K1 s. 167]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="38"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/ek37">← Lección complementaria · Retorno venoso, presión media de llenado sistémico y su relación con el gasto cardiaco</a>
    <a href="#/dersler/fizyoloji/39">Siguiente: Capítulo 39 · Sistema linfático →</a>
  </nav>
</section>`,
};
