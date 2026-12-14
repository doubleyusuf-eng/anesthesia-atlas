/* Fizyoloji Ek ders (Bölüm 60 ardından) · Ağrının periferik mekanizmaları
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 399;
   bağlam için K1 = Chambers, Bölüm 60, s. 273–275).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek60.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek60-1'] = {
  no: 1, kok: 'En relación con los receptores opioides periféricos en la inflamación:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 60', kaynak: '[[K2 s. 399]]',
  onermeler: [
    { t: 'La inflamación periférica provoca la síntesis de receptores opioides en el ganglio de la raíz dorsal.', d: true, n: 'Verdadero. La inflamación pone en marcha la síntesis de receptores en los somas celulares del ganglio. [[K2 s. 399]]' },
    { t: 'Los receptores opioides sintetizados en el ganglio de la raíz dorsal solo se transportan hacia la médula espinal; no llegan al extremo periférico.', d: false, n: 'Falso. Los receptores se transportan a lo largo del axón hacia el extremo periférico y se sitúan en la terminación nerviosa del tejido inflamado. [[K2 s. 399]]' },
    { t: 'Los péptidos opioides endógenos que estimulan los receptores opioides periféricos son liberados por monocitos, macrófagos y linfocitos T y B.', d: true, n: 'Verdadero. Estas células inmunitarias que llegan a la zona inflamada liberan péptidos opioides endógenos. [[K2 s. 399]]' },
    { t: 'Los receptores opioides periféricos solo se estimulan con péptidos endógenos; la morfina exógena no actúa sobre ellos.', d: false, n: 'Falso. La morfina exógena también activa los receptores opioides periféricos. [[K2 s. 399]]' },
    { t: 'Los receptores opioides son canales iónicos activados por ligando.', d: false, n: 'Falso. Los receptores opioides están acoplados a proteínas G y se clasifican en tres tipos: μ, κ y δ. [[K1 s. 273]]' },
  ],
};
VERI.sorular['fizek60-2'] = {
  no: 2, kok: 'En relación con los receptores de glutamato en la transmisión nociceptiva:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 60', kaynak: '[[K2 s. 399]]',
  onermeler: [
    { t: 'Una única liberación breve de glutamato basta para que el receptor NMDA quede listo para activarse.', d: false, n: 'Falso. La preparación es un proceso secundario que depende de la liberación prolongada de glutamato o de la activación prolongada de los receptores de neurocininas. [[K2 s. 399]]' },
    { t: 'En el procesamiento habitual (fisiológico) de la información sensitiva, las respuestas pueden estar mediadas por receptores no NMDA, como AMPA.', d: true, n: 'Verdadero. Los receptores no NMDA median la respuesta a un estímulo breve. [[K2 s. 399]]' },
    { t: 'La activación prolongada de los receptores de neurocininas puede preparar el receptor NMDA para su activación.', d: true, n: 'Verdadero. La actividad prolongada de los receptores no NMDA o de los receptores de neurocininas prepara el receptor NMDA. [[K2 s. 399]]' },
    { t: 'El wind-up es la disminución progresiva de la respuesta al repetirse el mismo estímulo.', d: false, n: 'Falso. El wind-up es el aumento progresivo de la respuesta con la estimulación repetida. [[K2 s. 399]]' },
    { t: 'La potenciación a largo plazo se relaciona con los cambios de la actividad sináptica durante la formación de la memoria.', d: true, n: 'Verdadero. Por eso se piensa que podría intervenir en la formación de una «memoria» celular del dolor. [[K2 s. 399]]' },
  ],
};
VERI.sorular['fizek60-3'] = {
  no: 3, kok: 'En relación con los procesos dependientes del receptor NMDA y los enfoques del tratamiento del dolor:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 60', kaynak: '[[K2 s. 399]]',
  onermeler: [
    { t: 'La activación del receptor NMDA desencadena acontecimientos secundarios intracelulares que reducen la capacidad de respuesta del sistema nociceptivo.', d: false, n: 'Falso. La cadena de acontecimientos secundarios que se inicia aumenta la capacidad de respuesta del sistema nociceptivo. [[K2 s. 399]]' },
    { t: 'El tratamiento convencional del dolor se basa en modificar la expresión génica de los receptores que transmiten el mensaje nociceptivo.', d: false, n: 'Falso. El enfoque convencional es el bloqueo clásico ligando–receptor; el uso de fármacos que regulan la expresión génica es una posible alternativa nueva. [[K2 s. 399]]' },
    { t: 'La inducción de genes de respuesta temprana (immediate early genes) es uno de los procesos en los que intervienen los receptores NMDA.', d: true, n: 'Verdadero. Entre estos procesos también se incluyen el wind-up, la facilitación, la sensibilización central, los cambios en los campos receptivos periféricos y la potenciación a largo plazo. [[K2 s. 399]]' },
    { t: 'En los procesos dependientes del receptor NMDA los campos receptivos periféricos no cambian; los cambios se limitan a las respuestas centrales.', d: false, n: 'Falso. Los cambios en los campos receptivos periféricos también figuran entre los procesos a los que contribuyen los receptores NMDA. [[K2 s. 399]]' },
    { t: 'Que los antagonistas de NMDA puedan atenuar estas respuestas sugiere que podrían intervenir en la prevención del dolor crónico.', d: true, n: 'Verdadero. El libro lo presenta no como un efecto demostrado, sino como una posibilidad que se deduce del mecanismo. [[K2 s. 399]]' },
  ],
};

const DEK60_NAV = [
  ['dek60-opioid', 'Opioides periféricos'], ['dek60-yaklasim', 'Enfoque terapéutico'], ['dek60-nmda', 'Receptor NMDA'],
  ['dek60-p1', 'Part I'], ['dek60-p2', 'Part II'], ['dek60-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek60'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el capítulo 60', baslik: 'Mecanismos periféricos del dolor',
  lede: 'Los opioides no actúan solo en el cerebro y la médula espinal, sino también en la terminación nerviosa del tejido inflamado; el dolor prolongado aumenta la sensibilidad del sistema nervioso a través del receptor NMDA. [[K2 s. 399]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${DEK60_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek60-opioid">
  <h2>Receptores opioides periféricos en la inflamación</h2>
  <p class="intro">La inflamación lleva receptores opioides a la terminación nerviosa que transmite la señal de dolor; así, tanto los opioides del propio organismo como la morfina exógena pueden aliviar el dolor ya en la periferia, en el propio tejido. [[K2 s. 399]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Del ganglio a la terminación nerviosa: el recorrido del receptor opioide</h3></div>
    <div data-viz="fek60_opioid"></div>
    <p class="viz-cap" aria-live="polite">Pulse «Reproducir»: comienza la inflamación, el ganglio de la raíz dorsal sintetiza receptores, estos se transportan hasta la terminación nerviosa y los péptidos opioides de las células inmunitarias y la morfina los activan. [[K2 s. 399]]</p>
    <p class="viz-foot">Dibujo esquemático; el número de células, la velocidad de transporte y la intensidad de la señal no están a escala.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Los receptores se sintetizan en el soma de la neurona nociceptiva, en el ganglio de la raíz dorsal, y se transportan a lo largo del axón hasta el extremo periférico. El receptor de la terminación lo activan dos tipos de ligando: la <b>morfina</b> exógena y los <b>péptidos opioides endógenos</b> que secretan los <b>monocitos, macrófagos y linfocitos T y B</b> de la zona inflamada. El resultado es una disminución de la señal de dolor que va desde la terminación hasta la médula espinal. [[K2 s. 399]]</p>
    <p>En el capítulo 60 los receptores opioides se describen en el sistema nervioso central: son receptores de las clases μ, κ y δ, acoplados a proteínas G; abundan sobre todo en la sustancia gris periacueductal, el bulbo ventral y la médula espinal, y sus ligandos endógenos son las encefalinas, las endorfinas y la dinorfina. [[K1 s. 273]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-yaklasim">
  <h2>¿Bloquear el receptor o evitar que se sintetice?</h2>
  <p class="intro">El tratamiento del dolor se ha basado tradicionalmente en impedir que el ligando se una al receptor; comprender los mecanismos moleculares y genéticos de la nocicepción sugiere una posible nueva vía: modificar la síntesis del receptor. [[K2 s. 399]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Los dos enfoques, lado a lado</h3></div>
    <div data-viz="fek60_yaklasim"></div>
    <p class="viz-cap" aria-live="polite">Toque un panel: a la izquierda el receptor sigue en su sitio, pero el ligando no puede unirse a él; a la derecha, al regularse la expresión génica, hay menos receptores en la membrana. [[K2 s. 399]]</p>
    <p class="viz-foot">Dibujo esquemático; el libro presenta el enfoque de la derecha como una «posibilidad» de desarrollo de nuevos fármacos; no es un tratamiento clínico.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Con el bloqueo clásico ligando–receptor se intenta reducir la entrada nociceptiva o neuropática. En el nuevo enfoque, el fármaco regula la expresión génica y modifica de forma selectiva la expresión de determinados receptores que participan en la transmisión del mensaje nociceptivo o neuropático. [[K2 s. 399]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-nmda">
  <h2>Receptor NMDA: del estímulo breve a la «memoria» del dolor</h2>
  <p class="intro">Los receptores no NMDA median la respuesta a un estímulo habitual; si la estimulación se prolonga, entra en juego el receptor NMDA y aumenta de forma duradera la sensibilidad del sistema nociceptivo. [[K2 s. 399]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Cambie la duración del estímulo y añada el antagonista de NMDA</h3></div>
    <div data-viz="fek60_nmda"></div>
    <p class="viz-cap" aria-live="polite">Compare «Estímulo breve» y «Estímulo prolongado / repetido»; después active el antagonista de NMDA y observe cómo se atenúa el aumento de la respuesta. [[K2 s. 399]]</p>
    <p class="viz-foot">Modelo esquemático; las barras de respuesta no están a escala. El bloqueo por Mg²⁺ y la entrada de Ca²⁺ son un añadido del Atlas (véase la nota inferior).</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>En el procesamiento fisiológico de la información sensitiva, la respuesta puede estar mediada por receptores no NMDA, como <b>AMPA</b>. La liberación prolongada de glutamato o la activación de los <b>receptores de neurocininas</b> pone en marcha un proceso secundario: la actividad prolongada de estos receptores prepara el receptor NMDA para su activación. Este proceso parece crítico en el desarrollo de respuestas anómalas a estímulos sensitivos posteriores. [[K2 s. 399]]</p>
    <p>El receptor NMDA interviene en los siguientes procesos, que contribuyen a los cambios a medio o largo plazo del dolor crónico: el <b>wind-up</b> (aumento progresivo de la respuesta con la estimulación repetida), la facilitación, la sensibilización central, los cambios en los campos receptivos periféricos, la inducción de genes de respuesta temprana (immediate early genes) y la <b>potenciación a largo plazo</b>. La potenciación a largo plazo se relaciona con los cambios sinápticos de la formación de la memoria; puede generar una «memoria» celular del dolor o una mayor sensibilidad a los estímulos nociceptivos. [[K2 s. 399]]</p>
    <p>La activación del receptor desencadena en la célula una cadena de acontecimientos secundarios que aumentan la capacidad de respuesta del sistema nociceptivo. Los antagonistas de NMDA pueden atenuar estas respuestas, lo que sugiere que podrían intervenir en la prevención del dolor crónico. En el plano central, se piensa que la hiperalgesia secundaria del capítulo 60 también se explica por la liberación de glutamato, sustancia P y CGRP desde las neuronas de segundo orden. [[K2 s. 399]] [[K1 s. 275]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="note plain"><b>Nota del Atlas.</b> En el potencial de reposo, el canal NMDA está bloqueado por Mg²⁺; cuando los receptores AMPA o de neurocininas despolarizan la membrana de forma prolongada, el bloqueo desaparece: eso es la «preparación». El canal abierto deja pasar Ca²⁺, y esta entrada de Ca²⁺ pone en marcha la cadena de acontecimientos intracelulares.</div>
    <div class="note plain"><b>Nota del Atlas.</b> La ketamina y el magnesio son antagonistas de NMDA de uso clínico. Su efecto preventivo sobre el dolor crónico es, como en el libro, una posibilidad, no algo confirmado.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-p1">
  <h2>En Part I</h2>
  <p class="intro">En las preguntas MTF pueden abordarse los siguientes puntos de esta lección complementaria: dónde se sintetizan y cómo se transportan los receptores opioides periféricos, las células inmunitarias que los estimulan y la morfina, la clase de los receptores opioides, las diferencias funcionales entre los receptores AMPA y NMDA, la preparación del receptor NMDA, el wind-up y la potenciación a largo plazo, los procesos dependientes de NMDA, los antagonistas de NMDA y, en el tratamiento, el bloqueo del receptor frente a la regulación de la expresión génica. Las preguntas siguientes se han escrito para este Atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek60-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek60-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek60-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek60-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo actúan los opioides en el tejido inflamado? ¿Por qué la estimulación nociceptiva prolongada aumenta la sensibilidad del sistema nervioso?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este Atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Comience por los receptores opioides.</b> Receptores de las clases μ, κ y δ acoplados a proteínas G; en el plano central abundan en la sustancia gris periacueductal, el bulbo ventral y la médula espinal; ligandos endógenos: encefalinas, endorfinas, dinorfina. [[K1 s. 273]]</li>
    <li><b>Explique qué ocurre en la periferia.</b> La inflamación pone en marcha la síntesis de receptores en el ganglio de la raíz dorsal; los receptores se transportan a lo largo del axón hasta el extremo periférico. [[K2 s. 399]]</li>
    <li><b>Enumere los ligandos.</b> Péptidos opioides endógenos liberados por monocitos, macrófagos y linfocitos T y B, y morfina exógena; resultado: disminución de la señal de dolor. [[K2 s. 399]]</li>
    <li><b>Distinga los receptores de glutamato.</b> En el procesamiento sensitivo habitual, receptores no NMDA como AMPA; la liberación prolongada de glutamato o la actividad del receptor de neurocininas prepara el receptor NMDA para su activación. [[K2 s. 399]]</li>
    <li><b>Enumere los efectos de la activación del receptor NMDA.</b> Wind-up, facilitación, sensibilización central, cambios en los campos receptivos periféricos, genes de respuesta temprana, potenciación a largo plazo (la «memoria» del dolor); los acontecimientos secundarios intracelulares aumentan la capacidad de respuesta. [[K2 s. 399]]</li>
    <li><b>Termine con el tratamiento.</b> Los antagonistas de NMDA pueden atenuar estas respuestas, con un posible papel en la prevención del dolor crónico; junto al bloqueo convencional ligando–receptor, los fármacos que regulan la expresión génica son un posible enfoque nuevo. [[K2 s. 399]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí sirven dos dibujos: a la izquierda, el ganglio de la raíz dorsal, una flecha que indique el transporte de los receptores desde el ganglio hasta el extremo periférico y, en la terminación, la morfina y las células inmunitarias que liberan péptidos opioides; a la derecha, la sinapsis del asta posterior, con glutamato desde la terminación presináptica, los receptores AMPA, de neurocininas y NMDA en la membrana postsináptica y, debajo, barras de respuesta que crecen con los estímulos repetidos (wind-up).</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Dónde se sintetizan los receptores opioides periféricos? ¿Qué células liberan opioides endógenos? ¿Qué receptor media la respuesta ante un estímulo breve? ¿Cómo se prepara el receptor NMDA? ¿Qué es el wind-up? ¿Qué relación tiene la potenciación a largo plazo con el dolor? ¿Qué cabe esperar de los antagonistas de NMDA? Todas las respuestas están en las secciones anteriores. [[K2 s. 399]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En la inflamación, el ganglio de la raíz dorsal sintetiza receptores opioides, que se transportan a lo largo del axón hasta el extremo periférico. [[K2 s. 399]]</li>
    <li>Los receptores periféricos los activan los péptidos opioides endógenos de monocitos, macrófagos y linfocitos T y B, y la morfina exógena; la señal de dolor disminuye. [[K2 s. 399]]</li>
    <li>El tratamiento convencional es el bloqueo ligando–receptor; los fármacos que modifican de forma selectiva la expresión génica de los receptores de la transmisión nociceptiva y neuropática son una posible vía nueva. [[K2 s. 399]]</li>
    <li>En el procesamiento sensitivo habitual intervienen receptores no NMDA como los AMPA. La acción prolongada del glutamato o de las neurocininas prepara el receptor NMDA. [[K2 s. 399]]</li>
    <li>El receptor NMDA, mediante el wind-up, la facilitación, la sensibilización central, los cambios en los campos receptivos periféricos, los genes de respuesta temprana y la potenciación a largo plazo, puede dotar al dolor de una «memoria» celular. [[K2 s. 399]]</li>
    <li>La activación del receptor NMDA aumenta la capacidad de respuesta mediante acontecimientos secundarios intracelulares; los antagonistas de NMDA pueden atenuarla y podrían intervenir en la prevención del dolor crónico. [[K2 s. 399]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek60"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/60">← Capítulo 60 · Fisiología del dolor</a>
    <a href="#/dersler/fizyoloji/61">Siguiente: Capítulo 61 · Ojo y presión intraocular →</a>
  </nav>
</section>`,
};
