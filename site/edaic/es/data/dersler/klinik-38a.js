VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl38a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['kod', 'Marcapasos y código'],
    ['icd', 'DAI y TRC'],
    ['tani', 'Identificar el dispositivo'],
    ['emi', 'IEM'],
    ['miknatis', 'Imán'],
    ['elektif', 'Plan electivo'],
    ['izlem', 'Monitorización y posoperatorio'],
    ['acil', 'Cirugía urgente'],
    ['ozel', 'Procedimientos especiales'],
    ['yeni', 'Micra y DAI-S'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/38a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 38 · Lección 38a · Suplemento de Miller',
    baslik: 'Generadores de pulsos cardiacos implantables (DCIE): código NASPE, reconocimiento en la radiografía de tórax, IEM y manejo de Micra/DAI-S',
    lede: `Antes de la cirugía se responden cuatro preguntas: ¿qué dispositivo es?, ¿es el paciente dependiente del marcapasos?, ¿dónde está la interferencia electromagnética (IEM)?, ¿qué hace el imán? Estas respuestas determinan si hay que reprogramar el dispositivo. ${K8('1273')} ${K8('1280–1281')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl38a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl38a-kod">
  <h2>¿Qué hace el marcapasos y cómo se lee su código?</h2>
  <p class="intro">El término «dispositivo cardiaco implantable electrónico» (DCIE) engloba tres tipos de dispositivos: el marcapasos permanente, el desfibrilador automático implantable (DAI) y el dispositivo de terapia de resincronización cardiaca (TRC). La edición turca del libro usa las siglas IEEC, IKD y KRT para DCIE, DAI y TRC, respectivamente. ${K8('1274')} El libro señala más de 3 millones de portadores de marcapasos y más de 300.000 de DAI en Estados Unidos, y alrededor de 1 millón de nuevos pacientes con marcapasos o DAI al año en el mundo. ${K8('1274')}</p>
  ${sekil('mod', 'TSV o electrobisturí: ¿qué hace cada modo?', `Las tiras de ritmo son esquemáticas; el comportamiento de los modos se basa en las definiciones del libro. ${K8('1274–1275')}`)}

  <p>El marcapasos es el único tratamiento eficaz de la bradicardia sintomática por enfermedad del nodo sinusal y de los defectos de conducción como el bloqueo completo. ${K8('1274')} El marcapasos estándar tiene uno o dos electrodos. ${K8('1274')} El marcapasos bicameral garantiza la frecuencia auricular mínima y asegura que el ventrículo se contraiga en un intervalo determinado tras cada contracción auricular; la frecuencia ventricular máxima queda limitada por la programación. ${K8('1274')} Estructura del marcapasos, EGM y temporización VOO/VVI/DDD: <a href="#/dersler/fizik/21b">Física 21b</a>.</p>

  <div class="cols">
    <div class="card"><h3>Umbral de captura</h3>
      <p>Es la energía eléctrica mínima que captura el corazón de forma constante fuera del periodo refractario. ${K8('1274')} Lo determinan tres factores: la excitabilidad del miocardio, la densidad de corriente en la interfaz electrodo–tejido y la duración del estímulo. ${K8('1274')}</p></div>
    <div class="card"><h3>Respuesta de frecuencia y función de sueño</h3>
      <p>La función de respuesta de frecuencia aumenta la frecuencia cardiaca durante el esfuerzo; la función de sueño la reduce en reposo. ${K8('1274')} El sensor suele ser de tipo piezoeléctrico, que detecta el movimiento corporal; algunos vigilan la frecuencia y/o el volumen respiratorios mediante bioimpedancia. ${K8('1274')}</p></div>
  </div>

  <div class="tbl-wrap"><table class="tbl"><caption>Código genérico NASPE/BPEG: publicado por primera vez en 1987 y revisado en 2002 ${K8('1274')}</caption>
    <thead><tr><th scope="col">I · Estimulada</th><th scope="col">II · Detectada</th><th scope="col">III · Respuesta a la detección</th><th scope="col">IV · Modulación de frecuencia</th><th scope="col">V · Estimulación multisitio</th></tr></thead>
    <tbody><tr>
      <td>A aurícula<br>V ventrículo<br>D ambas (A+V)<br>O ninguna</td>
      <td>A aurícula<br>V ventrículo<br>D ambas (A+V)<br>O ninguna</td>
      <td>T disparo<br>I inhibición<br>D ambas (T+I)<br>O ninguna</td>
      <td>R presente<br>O ausente</td>
      <td>A aurícula<br>V ventrículo<br>D ambas (A+V)<br>O ninguna</td>
    </tr></tbody></table></div>

  <div class="tbl-wrap"><table class="tbl"><caption>Modos que se encuentran en el quirófano ${K8('1274–1275')}</caption>
    <thead><tr><th scope="col">Modo</th><th scope="col">Comportamiento</th><th scope="col">Uso típico</th></tr></thead>
    <tbody>
      <tr><td><b>AAI</b></td><td>Estimula la aurícula; el latido auricular del paciente inhibe el marcapasos. ${K8('1275')}</td><td>Enfermedad del nodo sinusal con conducción AV intacta ${K8('1275')}</td></tr>
      <tr><td><b>DDDR</b></td><td>El latido propio inhibe la salida; si el latido auricular no es seguido por un latido ventricular, se estimula el ventrículo. ${K8('1275')} Tiene respuesta de frecuencia. ${K8('1275')}</td><td>Bloqueo AV y/o enfermedad del nodo sinusal ${K8('1274–1275')}</td></tr>
      <tr><td><b>DDIR</b></td><td>Estimula y detecta ambas cavidades. ${K8('1275')} Tiene respuesta de frecuencia, pero no transmite al ventrículo el ritmo auricular rápido. ${K8('1275')}</td><td>Paciente con taquiarritmia supraventricular (TSV) ${K8('1275')}</td></tr>
      <tr><td><b>VVIRV</b></td><td>El latido ventricular inhibe el marcapasos; tiene respuesta de frecuencia y el ventrículo se estimula desde varios sitios. ${K8('1275')}</td><td>QRS prolongado e insuficiencia cardiaca ${K8('1275')}</td></tr>
      <tr><td><b>DOO</b></td><td>Asíncrono: no detecta nada y estimula las dos cavidades a frecuencia fija. ${K8('1275')}</td><td>Protección frente a la IEM perioperatoria ${K8('1275')}</td></tr>
    </tbody></table></div>

  <p>En DDD el ventrículo sigue a la aurícula; si comienza una TSV, el ventrículo también puede estimularse a frecuencia rápida. ${K8('1275')} La mayoría de los marcapasos modernos pasan entonces a DDI por sí solos (cambio automático de modo). ${K8('1275')} El modo asíncrono, en cambio, evita que el electrobisturí monopolar se confunda con un latido y que cese la estimulación en el paciente dependiente del marcapasos. ${K8('1275')}</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-icd">
  <h2>DAI y TRC: ¿en qué se diferencian del marcapasos?</h2>
  <p class="intro">El DAI transvenoso tiene cuatro funciones. ${K8('1275')} El dispositivo detecta la actividad auricular o ventricular, la clasifica en zonas de frecuencia programadas, termina la taquicardia ventricular (TV) o la fibrilación ventricular (FV) con un tratamiento escalonado y estimula en la bradicardia. ${K8('1275')}</p>
  ${sekil('atp', '¿Cómo rompe la estimulación antitaquicardia el circuito de la TV?', `El circuito, el ritmo y la temporización son esquemáticos. En K8 el límite de la TV lenta figura como 188–200; la unidad se ha leído por el contexto como /min. ${K8('1275')}`)}

  <div class="cols">
    <div class="card"><h3>¿A quién se le implanta?</h3><ul>
      <li><b>Prevención primaria:</b> paciente de riesgo que no ha tenido arritmia ventricular. ${K8('1275')} K8 señala beneficio en la supervivencia en pacientes de alto riesgo con fracción de eyección del ventrículo izquierdo (FEVI) inferior al 40% a pesar del tratamiento médico óptimo. ${K8('1275')}</li>
      <li><b>Prevención secundaria:</b> paciente que ya ha tenido una arritmia ventricular. ${K8('1275')}</li>
      <li>En la miocardiopatía isquémica y en la no isquémica la mortalidad se reduce alrededor de un 23–55%. ${K8('1275')}</li>
      <li>En algunos grupos con infarto de miocardio o cirugía de revascularización coronaria recientes no se ha demostrado beneficio. ${K8('1275')}</li>
      <li>En los estudios decisivos la edad media/mediana fue de 58–67 años; en la época de publicación del libro, muchos receptores tenían más de 70 años. ${K8('1275')}</li>
    </ul></div>
    <div class="card"><h3>Descarga inapropiada</h3><ul>
      <li>En las series citadas en K8, el 30–50% de todas las descargas son inapropiadas. ${K8('1275')}</li>
      <li>Causas: TSV confundida con TV, detección excesiva de la onda T fisiológica y rotura del electrodo. ${K8('1275')}</li>
      <li>Es proarritmogénica; puede causar ansiedad y depresión y empeora la calidad de vida. ${K8('1275')}</li>
    </ul></div>
  </div>

  <p><b>Orden del tratamiento.</b> La estimulación antitaquicardia (EAT) bloquea el circuito de reentrada y termina la TV lenta (&lt;188–200/min) en aproximadamente el 90% de los casos. ${K8('1275')} La EAT reduce las descargas inapropiadas y prolonga la vida de la batería. ${K8('1275')} En la TV que no responde a la EAT y en la FV se elige la desfibrilación. ${K8('1275')} La energía puede aumentarse en cada descarga o ajustarse desde el principio al máximo. ${K8('1275')}</p>
  <p><b>¿TV o TSV?</b> El DAI monocameral analiza los intervalos ventriculares y la morfología del QRS; el bicameral, los intervalos auriculares y la cavidad en la que empieza la arritmia; el DAI subcutáneo, el ECG de superficie. ${K8('1275')} La sensibilidad y la especificidad del reconocimiento de la TV por la morfología del QRS superan el 90%. ${K8('1275')}</p>

  <h3>TRC: el dispositivo que exige un 100% de estimulación</h3>
  <p>La TRC añade al electrodo del ventrículo derecho un electrodo del ventrículo izquierdo que llega a la pared lateral por el seno coronario, y estimula ambos ventrículos a la vez. ${K8('1276')} Para ver cómo se corrige el retraso de la contracción de la pared lateral, reproduzca la animación de <a href="#/dersler/klinik/03d">03d</a>.</p>
  <ul>
    <li><b>Base:</b> en la insuficiencia cardiaca sistólica, alrededor del 25–40% de los pacientes tiene un QRS &gt;120 ms; el tabique se contrae antes que la pared lateral y disminuyen el llenado y el volumen sistólico. ${K8('1276')}</li>
    <li><b>Indicación estándar en K8:</b> QRS &gt;120 ms, FEVI &lt;35%, ritmo sinusal y NYHA III–IV a pesar del tratamiento médico óptimo. ${K8('1276')} El defecto de conducción más frecuente es el bloqueo de rama izquierda. ${K8('1276')}</li>
    <li><b>Beneficio:</b> aumentan la presión sistólica, el volumen sistólico, el gasto cardiaco y la dP/dt; a diferencia de los inótropos, disminuye la demanda metabólica del miocardio. ${K8('1276')} Con el tiempo disminuye la insuficiencia mitral, mejora la clase NYHA y se reducen los ingresos y la mortalidad. ${K8('1276')}</li>
    <li><b>Falta de respuesta:</b> alrededor del 30% de los pacientes elegibles. ${K8('1276')} Factores de riesgo: miocardiopatía isquémica, TV sostenida, insuficiencia mitral grave y ventrículo izquierdo dilatado. ${K8('1276')}</li>
    <li><b>Qué significa para la anestesia:</b> considere al paciente con TRC dependiente del marcapasos para conservar la sincronización. ${K8('1276')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl38a-tani">
  <h2>Identificación del dispositivo e información preoperatoria</h2>
  <p class="intro">Si no hay tarjeta del paciente, siga los electrodos en la radiografía de tórax (RxT). ${K8('1277')} Si el electrodo ventricular tiene una bobina de descarga gruesa, piense en un DAI; si hay un electrodo en el seno coronario, en una TRC. ${K8('1277')} En el DAI subcutáneo (DAI-S) el generador está en el costado izquierdo del tórax y el electrodo discurre bajo la piel a lo largo del esternón. ${K8('1284')}</p>
  ${sekil('grafi', 'Marcapasos, DAI y TRC-D en la radiografía de tórax', `Dibujo con fines didácticos; no es una radiografía de un paciente. ${K8('1277')}`)}

  <p>El código de letras del generador también puede indicar el fabricante. ${K8('1277')} Busque la información en este orden: nota del equipo de DCIE o tarjeta del paciente, radiografía de tórax y, si no se obtiene resultado, el fabricante. ${K8('1277')} El fabricante informa del tipo de dispositivo, la fecha de implantación y los ajustes iniciales; por lo general no puede informar de la vida útil restante de la batería ni de la dependencia. ${K8('1277')}</p>

  <div class="cols">
    <div class="card"><h3>Información que aporta el equipo de anestesia</h3><ul>
      <li>¿Habrá IEM? ${K8('1276')}</li>
      <li>Posibilidad de cardioversión o desfibrilación ${K8('1276')}</li>
      <li>Posición del paciente ${K8('1276')}</li>
      <li>Campo quirúrgico que pueda dañar los electrodos ${K8('1276')}</li>
      <li>Plan de monitorización posoperatoria ${K8('1276')}</li>
    </ul></div>
    <div class="card"><h3>Información que aporta el equipo de DCIE</h3><ul>
      <li>Fecha de la última interrogación, tipo de dispositivo y motivo del implante ${K8('1276')}</li>
      <li>Vida de la batería, dependencia del marcapasos y respuesta al imán ${K8('1276')}</li>
      <li>Plan específico para el paciente; no se recomienda que lo determine el representante de la industria. ${K8('1276')}</li>
    </ul></div>
  </div>

  <div class="tbl-wrap"><table class="tbl"><caption>Lo que hay que saber antes de la cirugía ${K8('1278')}</caption>
    <thead><tr><th scope="col">Dato</th><th scope="col">Criterio</th></tr></thead>
    <tbody>
      <tr><td>Última interrogación</td><td>Marcapasos: en los últimos 12 meses. ${K8('1276')} DAI y TRC: en los últimos 6 meses. ${K8('1276')} En el grupo DAI/TRC es mayor el riesgo de insuficiencia cardiaca y de descompensación. ${K8('1276')} Si la clínica no ha cambiado, no hace falta una nueva interrogación sistemática antes de la cirugía. ${K8('1276')} ${K8('1278')}</td></tr>
      <tr><td>Tipo de dispositivo</td><td>Marcapasos, DAI, TRC o registrador de bucle ${K8('1278')}</td></tr>
      <tr><td>Fabricante y modelo</td><td>Tarjeta, anamnesis, nota del equipo de DCIE, radiografía o llamada al fabricante ${K8('1278')}</td></tr>
      <tr><td>Vida de la batería</td><td>Tiempo recomendado &gt;3 meses. ${K8('1277–1278')} Los opioides, los β-bloqueantes y los antagonistas del calcio pueden aumentar la necesidad de estimulación, y el ingreso puede prolongarse. ${K8('1277–1278')} Si la batería está baja, se cambia el generador antes de la cirugía programada. ${K8('1277–1278')}</td></tr>
      <tr><td>Dependencia</td><td>Ritmo subyacente; en la TRC la estimulación debe ser del 100% ${K8('1278')}</td></tr>
      <tr><td>Respuesta al imán</td><td>Varía según el fabricante y la vida de la batería. ${K8('1278')}</td></tr>
      <tr><td>Umbral de estimulación</td><td>Por seguridad, la salida se ajusta a varias veces el umbral. ${K8('1278')}</td></tr>
    </tbody></table></div>

  <p>Si se planea cirugía mayor o electrobisturí monopolar a menos de 15 cm del generador y el dispositivo ya se acerca al periodo de recambio, considere cambiar el generador de antemano. ${K8('1273')}</p>

  <div class="card"><h3>¿Es el paciente dependiente del marcapasos?</h3><ul>
    <li><b>Definición:</b> ausencia de un ritmo que garantice la perfusión sin estimulación. ${K8('1277')}</li>
    <li><b>Anamnesis:</b> bradiarritmia que provocó síncope; ablación del nodo AV por TSV resistente (produce bloqueo completo y el paciente es dependiente). ${K8('1277')}</li>
    <li><b>Prueba:</b> el equipo de DCIE reduce la frecuencia de estimulación de forma escalonada. ${K8('1277–1278')} Si el ritmo propio no aparece en torno a 40–45/min o aparecen síntomas, el paciente se considera dependiente. ${K8('1277–1278')}</li>
    <li><b>TRC:</b> puede considerarse dependiente aunque la frecuencia sinusal y la conducción AV sean normales. ${K8('1277')}</li>
    <li>El paciente no dependiente puede pasar a serlo durante la cirugía con fármacos que deprimen los nodos SA y AV. ${K8('1278')}</li>
  </ul></div>

  <p>Antes de empezar el procedimiento deben estar listos el equipo y el apoyo para la <b>estimulación de respaldo</b>. ${K8('1278')} La estimulación transesofágica estimula la aurícula izquierda, requiere conducción AV y no sirve en el bloqueo cardiaco. ${K8('1278')} La estimulación transcutánea exige una colocación correcta de los parches y una salida alta, y resulta muy molesta para el paciente despierto. ${K8('1278')} La estimulación mediante un electrodo transvenoso o catéter de arteria pulmonar lleva tiempo y no es ideal en una urgencia. ${K8('1278')} Ajuste del marcapasos temporal: <a href="#/dersler/klinik/03h">03h</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-emi">
  <h2>Interferencia electromagnética (IEM): ¿qué interpreta mal el dispositivo?</h2>
  <p class="intro">La fuente de IEM más frecuente es el electrobisturí monopolar. ${K8('1278')} Si la señal del electrobisturí se confunde con un latido, puede cesar la estimulación; si se confunde con una arritmia, el DAI puede administrar una descarga inapropiada. ${K8('1278')}</p>
  ${sekil('emi', 'Trayecto de la corriente y la regla de 15 cm', `El campo de corriente y los trazados son esquemáticos; el límite de 15 cm y el nivel del ombligo proceden del libro. ${K8('1278–1279')}`)}

  <p>La corriente monopolar va de la sonda al tejido y de ahí a la placa de retorno; por eso la posición de la placa es tan importante como el campo quirúrgico. ${K8('1278')} La corriente bipolar queda entre las dos puntas. ${K8('1278')} No se espera IEM salvo que se aplique directamente sobre el dispositivo. ${K8('1278')} Física del electrobisturí: <a href="#/dersler/fizik/20">Física 20</a>.</p>

  <div class="cols">
    <div class="card"><h3>¿Qué puede hacer la IEM?</h3><ul>
      <li><b>Detección excesiva:</b> inhibición del marcapasos y colapso hemodinámico en el paciente dependiente; descarga inapropiada en el DAI. ${K8('1278')}</li>
      <li><b>Daño en la interfaz electrodo–tejido:</b> el umbral aumenta; aparecen arritmia o pérdida de captura. ${K8('1278–1279')}</li>
      <li><b>Daño del generador.</b> No es frecuente en los dispositivos modernos. ${K8('1278–1279')}</li>
      <li><b>Reinicio eléctrico:</b> por radiación ionizante o, rara vez, por electrobisturí. ${K8('1279')}</li>
    </ul></div>
    <div class="card"><h3>Dispositivo reiniciado</h3><ul>
      <li>El reinicio activa un modo de seguridad de reserva propio de cada fabricante. ${K8('1279')} El marcapasos suele funcionar en VVI a 65–70/min. ${K8('1279')}</li>
      <li>El DAI también suele estimular en VVI a 65–70/min, pero cambian los límites de detección de la TV. ${K8('1279')}</li>
      <li>Ni el imán ni la reprogramación evitan el reinicio. ${K8('1279')} La mejor protección es mantener la fuente a &gt;15 cm. ${K8('1279')}</li>
      <li>La respuesta al imán puede variar; confirme la función con el equipo de DCIE. ${K8('1279')}</li>
    </ul></div>
  </div>

  <h3>Uso del electrobisturí: qué hablar con el cirujano</h3>
  <ul>
    <li>Bipolar siempre que sea posible, sobre todo cerca del generador. ${K8('1273')} ${K8('1279')}</li>
    <li>Si hace falta monopolar, el modo de «corte» puro es mejor que el de «mezcla» o el de «coagulación». ${K8('1273')}</li>
    <li>Pulsos cortos: &lt;4 segundos, con pausas de al menos 2 segundos. ${K8('1273')}</li>
    <li>La placa se pega donde la corriente no cruce la línea generador–corazón. ${K8('1273')}</li>
    <li>Si durante el uso del electrobisturí la estimulación se interrumpe o se acelera de forma inapropiada: acorte el pulso, cambie la placa de sitio y use el imán en el marcapasos cuya respuesta esté confirmada. ${K8('1273')} En el DAI, el imán no evita la inhibición de la estimulación. ${K8('1279')}</li>
  </ul>

  <p><b>El límite del ombligo.</b> En un paciente con el generador en el tórax, si el campo quirúrgico y la placa de retorno están por debajo del ombligo, no hace falta reprogramar ni usar imán. ${K8('1280')} Lo mismo vale para los procedimientos por encima del ombligo que no producen IEM. ${K8('1278')} Como el plan puede cambiar, el imán está en el quirófano con todo paciente con DCIE. ${K8('1278')} ${K8('1280')}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El texto del libro dice que, en la cirugía por debajo del ombligo, el paciente «no debe pasar» a cirugía sin imán ni programación ${K8('1278')}; lo correcto es que no los necesita. El propio algoritmo del libro lo dice así ${K8('1280')}.</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-miknatis">
  <h2>El imán actúa de forma distinta en el marcapasos y en el DAI</h2>
  <p class="intro">El imán pasa a modo asíncrono la mayoría de los marcapasos. ${K8('1279')} En el DAI solo detiene la detección de taquiarritmias y la descarga; no hace asíncrono el marcapasos subyacente. ${K8('1279')}</p>
  ${sekil('miknatis', 'La frecuencia con imán indica la vida útil restante de la batería', `Las frecuencias proceden del libro; el eje horizontal y la forma del descenso de St. Jude son esquemáticos. ${K8('1279')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Frecuencia con imán en el marcapasos ${K8('1278–1279')}</caption>
    <thead><tr><th scope="col">Fabricante</th><th scope="col">Batería suficiente</th><th scope="col">Periodo de recambio electivo</th><th scope="col">Transición</th></tr></thead>
    <tbody>
      <tr><td>Medtronic (una cavidad en el monocameral, dos en el bicameral)</td><td>85/min, asíncrono</td><td>65/min</td><td>Binaria: 85 o 65 ${K8('1278–1279')}</td></tr>
      <tr><td>St. Jude (si la respuesta al imán está activada)</td><td>100/min, asíncrono</td><td>85/min</td><td>Descenso gradual ${K8('1279')}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> Una frase del libro dice que, al disminuir la carga de la batería, la frecuencia del Medtronic sube de 65 a 85; lo correcto es que baja de 85 a 65. Los valores del mismo párrafo también lo muestran ${K8('1279')}.</div>

  <p>En algunos marcapasos la respuesta al imán está desactivada por programación y el imán no hace nada. ${K8('1279')} Confirme el efecto antes de la cirugía. ${K8('1279')} La frecuencia con imán suele rondar los 90/min: puede ser excesiva en la estenosis aórtica o en el paciente coronario, e insuficiente en el paciente que necesita más aporte tisular de oxígeno. ${K8('1279')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>¿Imán o reprogramación? ${K8('1279')}</caption>
    <thead><tr><th scope="col"></th><th scope="col">Imán</th><th scope="col">Reprogramación</th></tr></thead>
    <tbody>
      <tr><th scope="row">Ventaja</th><td>Es fácil; al retirarlo, el dispositivo vuelve a su ajuste anterior. ${K8('1279')}</td><td>La frecuencia puede elegirse según el paciente y no hace falta mantener el imán en su sitio. ${K8('1279')}</td></tr>
      <tr><th scope="row">Inconveniente</th><td>No se puede elegir la frecuencia. ${K8('1279')} Es difícil mantenerlo en su sitio si el paciente no está en decúbito supino. ${K8('1279')} Si la estimulación quirúrgica aumenta la frecuencia sinusal, el marcapasos compite con el latido del paciente y un estímulo que cae en el periodo refractario puede causar una arritmia grave. ${K8('1279')}</td><td>No se revierte sin programador ni equipo de DCIE. ${K8('1279')} Olvidar activar el tratamiento de las taquiarritmias tras la cirugía puede resultar catastrófico. ${K8('1279')}</td></tr>
      <tr><th scope="row">¿Cuándo?</th><td>Paciente en decúbito supino, marcapasos con función de imán conocida, frecuencia adecuada ${K8('1280')}</td><td>IEM importante en el paciente con DAI dependiente del marcapasos ${K8('1279–1280')}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-elektif">
  <h2>Ruta de decisión en la cirugía no urgente</h2>
  <p class="intro">La primera pregunta es si la IEM queda por encima del ombligo; después viene el tipo de dispositivo y, por último, la dependencia del marcapasos. ${K8('1280')}</p>
  ${sekil('elektif', 'Aplique el algoritmo a su paciente', `El algoritmo supone que la función de imán del dispositivo está activada. ${K8('1280')}`)}

  <div class="cols">
    <div class="card"><h3>Preparación común</h3><ul>
      <li>Imán, estimulación externa y desfibrilación listos. ${K8('1280')}</li>
      <li>Desactive la respuesta de frecuencia ligada a la ventilación minuto. ${K8('1273')} Desactive la respuesta de frecuencia si se prevé usar un imán o reprogramar el dispositivo. ${K8('1280')} El ventilador puede aumentar la frecuencia al activar el sensor de ventilación minuto del dispositivo y el electrobisturí puede hacerlo al activar el sensor de impedancia torácica. ${K8('1280')} Este aumento puede confundirse con una avería y perjudicar al paciente que necesita control de la frecuencia. ${K8('1280')}</li>
      <li>Considere desactivar también las demás funciones de mejora de la frecuencia; el ritmo puede interpretarse mal. ${K8('1273')}</li>
      <li>En procedimientos mayores, considere subir el límite inferior de frecuencia para mejorar el aporte de oxígeno. ${K8('1273')}</li>
    </ul></div>
    <div class="card"><h3>IEM por encima del ombligo y marcapasos</h3><ul>
      <li>Paciente dependiente: imán o programación en modo asíncrono. ${K8('1280')}</li>
      <li>No dependiente: si la fuente está a &lt;15 cm del generador, considere el imán o la programación; tenga el imán preparado. ${K8('1280')}</li>
    </ul></div>
    <div class="card"><h3>DAI</h3><ul>
      <li>Si la IEM o la placa de retorno están por encima del ombligo, el tratamiento de las taquiarritmias se desactiva con imán o con el programador. ${K8('1280')}</li>
      <li>Si el paciente también es dependiente del marcapasos, el imán no basta: se programa el dispositivo en modo asíncrono. ${K8('1280')}</li>
    </ul></div>
    <div class="card"><h3>TRC</h3><ul>
      <li>Con IEM por encima del ombligo, se programa en modo asíncrono, por encima de la frecuencia propia del paciente. ${K8('1280')}</li>
      <li>En la TRC con desfibrilador (TRC-D), desactive también el tratamiento de las taquiarritmias. ${K8('1280')} El imán suspende este tratamiento, pero no hace asíncrona la estimulación. ${K8('1280')}</li>
      <li>Es posible que el QRS no muestre el aspecto ancho típico de la estimulación solo del ventrículo derecho. ${K8('1280')}</li>
      <li>Si no se ha programado, un paciente con frecuencia sinusal y conducción normales puede tolerar un pulso monopolar corto; el uso prolongado rompe la sincronía y empeora la hemodinámica. ${K8('1280')}</li>
    </ul></div>
  </div>

  <p>El objetivo varía según el dispositivo. ${K8('1276–1277')} En un marcapasos bicameral convencional, la estimulación del ventrículo derecho activa el tabique antes que la pared lateral; por eso, si es posible, se conserva la conducción propia del paciente. ${K8('1276–1277')} En la TRC, por el contrario, se busca un 100% de estimulación ventricular. ${K8('1276–1277')} ${K8('1280')}</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-izlem">
  <h2>Monitorización intraoperatoria y posoperatorio</h2>
  <p class="intro">Confirme la respuesta mecánica con la onda de pulso. ${K8('1280–1281')} En la estimulación ventricular, la frecuencia de estimulación y la frecuencia de pulso del oxímetro deben coincidir. ${K8('1280–1281')}</p>
  ${sekil('nabiz', '¿Sigue el pulso a cada estímulo ventricular?', `En los trazados de ejemplo de seis segundos, las frecuencias son representativas y corresponden a los eventos contados. ${K8('1280–1281')}`)}

  <ul>
    <li><b>El ECG engaña.</b> El electrobisturí distorsiona el registro. ${K8('1280–1281')} El monitor puede contar por separado la espícula y el QRS y mostrar el doble de frecuencia. ${K8('1280–1281')} Una espícula de bajo voltaje puede no verse; la función de realce de espículas también puede errar. ${K8('1280–1281')}</li>
    <li><b>La línea arterial</b> permite vigilar la respuesta mecánica, pero no se coloca de forma sistemática solo por el DCIE. ${K8('1281')}</li>
    <li><b>Catéter venoso central o de arteria pulmonar:</b> los electrodos nuevos, implantados 1–2 meses antes de la cirugía, se desplazan con más facilidad. ${K8('1281')} El electrodo del seno coronario no tiene mecanismo de fijación y se mueve con más facilidad que el electrodo de un dispositivo monocameral. ${K8('1281')}</li>
  </ul>

  <h3>¿Cuándo hay que volver a interrogar el dispositivo?</h3>
  <div class="cols">
    <div class="card"><h3>La mayoría de los pacientes</h3><p>No hace falta una interrogación inmediata; es adecuada una evaluación ambulatoria en el plazo de 1 mes tras la cirugía. ${K8('1281')} En la época que recoge K8, la Heart Rhythm Society (HRS) aceptaba esta flexibilidad en los casos de bajo riesgo y la American Society of Anesthesiologists (ASA) no. ${K8('1273')} El DCIE por sí solo no es motivo para una monitorización más larga; la determinan el estado del paciente y la evolución de la cirugía. ${K8('1281')}</p></div>
    <div class="card"><h3>Antes de retirar la monitorización</h3><ul>
      <li>Paciente con el tratamiento de las taquiarritmias desactivado (se monitoriza hasta que se reactive) ${K8('1273')} ${K8('1281')}</li>
      <li>Procedimiento importante con grandes cambios de volumen ${K8('1281')}</li>
      <li>Cardioversión, desfibrilación o radiación terapéutica ${K8('1281')}</li>
      <li>Sobre todo si el dispositivo se reprogramó antes de la cirugía: se reactivan las mejoras de frecuencia y se fijan los ajustes adecuados de frecuencia y estimulación. ${K8('1273')}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl38a-acil">
  <h2>Cirugía urgente: si no se puede contactar con el equipo de DCIE</h2>
  <p class="intro">Inicie la monitorización con pletismografía o línea arterial y coloque los parches de estimulación externa y desfibrilación. ${K8('1282')} Revise el ECG (12 derivaciones) o la tira de ritmo. ${K8('1281')} Si hay una espícula antes de la mayoría de los QRS, considere al paciente dependiente del marcapasos. ${K8('1281')}</p>
  ${sekil('acil', 'Cirugía urgente con IEM esperable por encima del ombligo', `Algoritmo de la HRS y la ASA para IEM por encima del ombligo. ${K8('1282')} Es posible que no se vea la espícula de estimulación de bajo voltaje. ${K8('1280–1281')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Cuatro datos, cuatro fuentes ${K8('1281')}</caption>
    <thead><tr><th scope="col">¿Qué se necesita?</th><th scope="col">¿Dónde se averigua?</th></tr></thead>
    <tbody>
      <tr><td>Tipo de dispositivo</td><td>Tarjeta del paciente, historia clínica, radiografía de tórax, fabricante (Medtronic, St. Jude, Boston Scientific, Biotronik), programador</td></tr>
      <tr><td>Dependencia del marcapasos</td><td>Historia clínica, ECG, registro del ritmo, programador</td></tr>
      <tr><td>Riesgo de IEM</td><td>Conversación con el cirujano: monopolar/bipolar, posición del electrobisturí y de la placa</td></tr>
      <tr><td>Función del imán</td><td>Historia clínica, programador</td></tr>
    </tbody></table></div>

  <ul>
    <li><b>Paciente dependiente portador de marcapasos:</b> con IEM por encima del ombligo, coloque el imán. ${K8('1281')} En unos pocos marcapasos la función de imán está desactivada; compruebe con el pulsioxímetro que la estimulación continúa. ${K8('1281')}</li>
    <li><b>Paciente no dependiente portador de marcapasos:</b> tenga el imán a mano. ${K8('1281')}</li>
    <li><b>DAI:</b> pegue los parches del desfibrilador y, con IEM por encima del ombligo, coloque el imán. ${K8('1281')} Como el imán no hace asíncrono el marcapasos, el cirujano usa el electrobisturí monopolar con pulsos de &lt;5 segundos. ${K8('1281')}</li>
    <li>Evalúe el dispositivo lo antes posible, bajo la supervisión de un médico con experiencia y antes de retirar la telemetría. ${K8('1281–1282')}</li>
  </ul>

  <div class="card"><h3>Consulta de datos en el programador sin modificar los ajustes</h3>
    <p>Aunque no tenga experiencia en reprogramación, la pantalla principal muestra el tipo de dispositivo, el modo, el porcentaje de tiempo estimulado, el estado de la batería y la impedancia de los electrodos. ${K8('1282')} Los valores siguientes corresponden únicamente al dispositivo de ejemplo del libro. ${K8('1283')}</p>
    <ul>
      <li><b>Modo:</b> DDD, 60/min; tratamiento de las taquiarritmias activado. ${K8('1283')}</li>
      <li><b>Batería:</b> 3,1 V; en este dispositivo el límite de recambio (ERI) es de 2,45 V. ${K8('1283')}</li>
      <li><b>Carga de estimulación:</b> aurícula 87%, ventrículo 95%. ${K8('1283')}</li>
      <li><b>Zonas de frecuencia y orden del tratamiento</b> (energías en J) ${K8('1283')}
        <ul>
          <li>TV-1 (140/min) → tres secuencias de EAT → 30 → 36 → 36 × 2. ${K8('1283')}</li>
          <li>TV-2 (160/min) → 17,5 → 30 → 36 → 36 × 2. ${K8('1283')}</li>
          <li>FV (182/min) → 17,5 → 36 → 36 × 4. ${K8('1283')}</li>
        </ul></li>
      <li><b>Frecuencias máximas de seguimiento y del sensor</b> 90 y 110/min; retardos AV tras latido auricular estimulado y detectado, 170 y 150 ms. ${K8('1283')}</li>
      <li><b>Últimos umbrales de captura</b> (aurícula, ventrículo derecho e izquierdo, respectivamente) 1,0 / 1,25 / 1,5 V; impedancias actuales de los electrodos 500 / 415 / 410 Ω. ${K8('1283')}</li>
      <li><b>Señal detectada</b> 2,2 mV en la aurícula y 8,2 mV en el ventrículo derecho. ${K8('1283')}</li>
    </ul></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-ozel">
  <h2>Procedimientos que envían alta energía al dispositivo</h2>
  <p class="intro">La alta energía puede afectar al dispositivo. ${K8('1282–1283')} Según el procedimiento, evalúe el trayecto de la corriente, el campo de radiación o la duración del estímulo. ${K8('1282–1283')}</p>
  ${sekil('enerji', 'Aleje la fuente de energía del dispositivo', `Las distancias son ejemplos esquemáticos medidos desde el centro. El indicador de dosis es representativo; no marca un umbral de lesión. ${K8('1282–1283')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Riesgo y medidas según el procedimiento ${K8('1282–1283')}</caption>
    <thead><tr><th scope="col">Procedimiento</th><th scope="col">Problema</th><th scope="col">¿Qué hacer?</th></tr></thead>
    <tbody>
      <tr><td><b>Cardioversión</b></td><td>En los electrodos unipolares antiguos la corriente circula entre el generador y la punta del electrodo; con parches anterolaterales se han descrito pérdida de captura y reinicio. ${K8('1282')} En el electrodo bipolar es poco frecuente. ${K8('1282')}</td><td>En un estudio de 44 pacientes con parches anteroposteriores y con el parche anterior a &gt;8 cm del generador no se observó ningún fallo. ${K8('1282')}</td></tr>
      <tr><td><b>Ablación por radiofrecuencia</b></td><td>El fallo es raro; reinicio, detección excesiva o insuficiente. ${K8('1282')}</td><td>El catéter no toca el generador ni los electrodos; el trayecto de la corriente desde la punta hasta el parche de retorno se mantiene lejos del dispositivo. ${K8('1282')}</td></tr>
      <tr><td><b>Litotricia por ondas de choque</b></td><td>Al principio el DCIE era una contraindicación; la nueva tecnología transmite menos energía. ${K8('1282')}</td><td>La guía canadiense citada en K8 recomienda una distancia de 15 cm y considera la litotricia contraindicada si hay un DCIE en el abdomen. ${K8('1282–1283')} En otro estudio no hubo complicaciones en la mayoría de los dispositivos; si surge algún problema, el dispositivo se reprograma de inmediato. ${K8('1282–1283')}</td></tr>
      <tr><td><b>Radiación</b></td><td>La dosis diagnóstica no suele tener un efecto importante; el haz terapéutico puede dañar directamente el circuito. ${K8('1283')}</td><td>Según K8, el dispositivo queda fuera del campo y la dosis acumulada se mantiene &lt;5 Gy. ${K8('1283')} A veces el generador se traslada antes mediante cirugía. ${K8('1283')}</td></tr>
      <tr><td><b>Terapia electroconvulsiva (TEC)</b></td><td>No se ha descrito daño directo del dispositivo. ${K8('1283')} La detección excesiva de la corriente o de los miopotenciales puede silenciar la estimulación en el paciente dependiente; puede producirse un tratamiento inapropiado del DAI. ${K8('1283')}</td><td>Si el estímulo dura &lt;5 segundos, no se esperan detección excesiva significativa ni descargas. ${K8('1283')} Si es más largo, modo asíncrono + tratamiento antitaquicardia desactivado. ${K8('1283')} Imán preparado en todos los pacientes. ${K8('1283')}</td></tr>
      <tr><td><b>Endoscopia</b></td><td>En la mayoría no se usa electrobisturí. ${K8('1283')} Con el electrobisturí se ha descrito tratamiento inapropiado del DAI. ${K8('1283')}</td><td>Si se prevé usar el electrobisturí, realice la misma evaluación de la IEM y consulte al equipo de DCIE. ${K8('1283')}</td></tr>
    </tbody></table></div>
  <p>La TEC es un tratamiento repetido; el equipo de DCIE y el psiquiatra elaboran el plan juntos desde el principio. ${K8('1283')} Con independencia del dispositivo, la TEC también puede producir taquicardia sinusal y arritmia ventricular. ${K8('1283')} Anestesia para TEC: <a href="#/dersler/klinik/09c">09c</a>; ablación e implantación de dispositivos: <a href="#/dersler/klinik/38b">38b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-yeni">
  <h2>Micra y DAI subcutáneo: ¿cuándo deja de aplicarse la regla habitual?</h2>
  <p class="intro">Micra no tiene sensor de imán; el imán no hace nada. ${K8('1284')} El DAI-S, en cambio, responde al imán como los demás DAI y lo avisa con un pitido. ${K8('1284')}</p>
  ${sekil('yeni', '¿Dónde se sitúan el marcapasos sin electrodos y el DAI subcutáneo?', `Dibujo con fines didácticos. ${K8('1284')}`)}

  <div class="cols">
    <div class="card"><h3>Micra (marcapasos sin electrodos)</h3><ul>
      <li>Se desarrolló para evitar las complicaciones de los electrodos, como la rotura y la infección. ${K8('1284')}</li>
      <li>El modelo descrito en el libro es monocameral y se coloca en el ventrículo derecho a través de la vena femoral. ${K8('1284')} Sus modos son VVIR, VVI, VOO y OVO. ${K8('1284')}</li>
      <li>K8 recomienda, si se espera IEM, pasar a <b>VOO con el programador</b>. ${K8('1284')} El dispositivo usa el mismo programador que los marcapasos de tamaño completo. ${K8('1284')} En la época de publicación del libro, los datos perioperatorios eran limitados. ${K8('1284')}</li>
    </ul></div>
    <div class="card"><h3>DAI-S</h3><ul>
      <li>Aprobado para la desfibrilación en 2012. ${K8('1284')} Se usa en pacientes que no precisan estimulación permanente por bradicardia ni EAT y que tienen riesgo de arritmia ventricular maligna. ${K8('1284')} Es ventajoso si el acceso vascular es difícil y evita el problema de la extracción de electrodos transvenosos. ${K8('1284')}</li>
      <li>Todo él queda fuera de la caja torácica. ${K8('1284')} El generador está a la izquierda, en el sexto espacio intercostal, entre las líneas axilares anterior y media; el electrodo se tuneliza hasta el xifoides y de ahí hacia arriba por el borde paraesternal izquierdo. ${K8('1284')}</li>
      <li>No puede estimular de forma prolongada. ${K8('1284')} Solo tras una descarga, en la bradicardia profunda, puede estimular a 50/min durante 30 segundos. ${K8('1284')}</li>
      <li>El imán suspende el tratamiento de las taquiarritmias; al retirarlo, se restablece el ajuste anterior. ${K8('1284')} Si no se oye el pitido, desplace el imán hasta oírlo. ${K8('1284')}</li>
      <li>Por su posición axilar, lo mejor en la cirugía es reprogramar; una vez desactivado, pegue los parches del desfibrilador externo. ${K8('1284')}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro considera Micra el único marcapasos sin electrodos aprobado en Estados Unidos ${K8('1284')}; Micra VR y AV no responden al imán, mientras que Aveir VR y DR pueden responder. En el paciente con Micra dependiente del marcapasos en el que se espera IEM por encima del ombligo, planifique la programación asíncrona.</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Tres preguntas sobre el código de estimulación, el imán, la IEM y los dispositivos especiales; marque cada afirmación por separado como verdadera o falsa.</p>
  <div data-viz="mtf" data-q="kl38a-1"></div>
  <div data-viz="mtf" data-q="kl38a-2"></div>
  <div data-viz="mtf" data-q="kl38a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se planea una cirugía electiva por encima del ombligo en un paciente con un dispositivo en el lado izquierdo del tórax. No lleva la tarjeta del dispositivo. En la radiografía de tórax se ve una porción gruesa hacia la punta del electrodo del ventrículo derecho; en el ECG hay una espícula justo antes de casi todos los QRS. El cirujano quiere usar electrobisturí monopolar. ¿Cómo prepara a este paciente para la cirugía?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Identificar el dispositivo:</strong> la porción gruesa es la bobina de descarga; el dispositivo es un DAI. ${K8('1277')} Busco un electrodo en el seno coronario para determinar si es una TRC. ${K8('1277')}</li>
    <li><strong>Determinar la dependencia:</strong> Tomo precauciones asumiendo la dependencia y confirmo con el equipo de DCIE el ritmo subyacente y la dependencia. ${K8('1277–1278')} ${K8('1281')}</li>
    <li><strong>Intercambio de información:</strong> informe de interrogación de los últimos 6 meses, motivo del implante, vida de la batería (&gt;3 meses), umbral y respuesta al imán; a cambio, campo quirúrgico, IEM, posibilidad de cardioversión o desfibrilación, posición y plan posoperatorio. ${K8('1276–1278')}</li>
    <li><strong>Valorar el riesgo de IEM:</strong> En la cirugía por encima del ombligo pido electrobisturí bipolar. ${K8('1278–1280')} Si no es posible, pulsos de corte puro de menos de 4 segundos, con pausas de al menos 2 segundos, y una placa que mantenga la corriente fuera de la línea generador–corazón. ${K8('1273')} ${K8('1278')}</li>
    <li><strong>Plan del dispositivo:</strong> Se desactiva el tratamiento de las taquiarritmias, se programa la estimulación en modo asíncrono y se desactiva la respuesta de frecuencia. ${K8('1279–1280')} El imán por sí solo no basta, porque no hace asíncrono el marcapasos del DAI. ${K8('1279–1280')}</li>
    <li><strong>Monitorización y respaldo:</strong> Parches externos de desfibrilación/estimulación, imán y pletismografía; comparo la frecuencia de estimulación con la frecuencia de pulso. ${K8('1280–1281')}</li>
    <li><strong>Posoperatorio:</strong> Se mantiene la monitorización hasta que se interrogue el dispositivo y se reactive el tratamiento de las taquiarritmias. ${K8('1273')} ${K8('1281')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el algoritmo electivo: ¿IEM por encima del ombligo? → ¿marcapasos o DAI? → ¿dependiente del marcapasos? → acción. ${K8('1280')} En la rama del DAI muestre dos acciones distintas: desactivar el tratamiento de las taquiarritmias y, en el paciente dependiente, programar el modo asíncrono. ${K8('1280')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) Si el mismo paciente llegara para cirugía urgente y no se pudiera contactar con el equipo de DCIE, ¿qué haría? ${K8('1281–1282')} (2) Durante el uso del electrobisturí no se lee el ECG y ha desaparecido la onda de pulso: ¿qué pide primero? ${K8('1273')} ${K8('1280–1281')} (3) Si el dispositivo fuera un marcapasos o un Micra, ¿qué haría el imán? ${K8('1279')} ${K8('1284')} (4) Si durante la cirugía hace falta una cardioversión, ¿dónde coloca los parches? ${K8('1282')}</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Orden del código: estimulada, detectada, respuesta, modulación de frecuencia, estimulación multisitio. ${K8('1274–1275')} DOO no detecta nada; por eso se elige frente a la IEM. ${K8('1274–1275')}</li>
    <li>En la radiografía, la bobina de descarga indica un DAI y el electrodo del seno coronario, una TRC. ${K8('1277–1278')} Interrogación: 12 meses en el marcapasos, 6 en el DAI y la TRC; vida de la batería &gt;3 meses. ${K8('1277–1278')}</li>
    <li>Imán: en la mayoría de los marcapasos, estimulación asíncrona; en el DAI, suspensión del tratamiento de las taquiarritmias sin cambiar el modo de estimulación; en Micra, ningún efecto. ${K8('1279')} ${K8('1284')}</li>
    <li>Con un dispositivo en el tórax, si el electrobisturí y la placa están por debajo del ombligo no hace falta programación ni imán; por encima del ombligo se decide primero según el tipo de dispositivo y después según la dependencia. ${K8('1280')}</li>
    <li>Con IEM por encima del ombligo, reprogramación en modo asíncrono en el paciente con DAI dependiente del marcapasos y en la TRC. ${K8('1280')}</li>
    <li>En urgencias, si hay una espícula antes de la mayoría de los QRS, considere al paciente dependiente y vigile el pulso. ${K8('1281')} Con IEM por encima del ombligo, en el DAI use imán, parches externos y pulsos de &lt;5 segundos. ${K8('1281–1282')}</li>
    <li>Si se ha desactivado el tratamiento de las taquiarritmias, se mantiene la monitorización hasta que se reactive dicho tratamiento. ${K8('1281')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="38a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/37e">← Cirugías cardiacas cerradas (DAP, coartación, cortocircuito de BT), cateterismo, cardiopatía congénita del adulto (ACHD), electrofisiología pediátrica y RM</a>
    <a href="#/dersler/klinik/38b">Siguiente: Anestesia en el laboratorio de electrofisiología: implantación de dispositivos, extracción de electrodos con láser y ablación con catéter (VJAF/ECI) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl38a-1'] = soru(1, '¿Cuáles de las siguientes afirmaciones sobre el código NASPE/BPEG, los modos de estimulación y la función de los dispositivos son verdaderas?', 'K8 C1 B38 · Función básica del dispositivo', [
    { t: 'La segunda letra del código NASPE/BPEG indica la cavidad estimulada.', d: false, n: 'Falso. La primera letra indica la cavidad estimulada y la segunda, aquella en la que se detecta la actividad eléctrica [[K8 C1 s. 1274]].' },
    { t: 'En modo DOO, el marcapasos no detecta la actividad eléctrica propia del corazón.', d: true, n: 'Verdadero. DOO es asíncrono; estimula las dos cavidades a frecuencia fija, con independencia del ritmo subyacente [[K8 C1 s. 1275]].' },
    { t: 'En modo DDI, durante una taquicardia supraventricular el ventrículo se estimula a la misma frecuencia que la aurícula.', d: false, n: 'Falso. Ese riesgo corresponde al modo DDD; DDI no transmite al ventrículo la frecuencia auricular rápida [[K8 C1 s. 1275]].' },
    { t: 'El DAI transvenoso también puede actuar como marcapasos en la bradicardia.', d: true, n: 'Verdadero. El DAI transvenoso estimula en la bradicardia [[K8 C1 s. 1275]]. En el DAI-S este apoyo se limita a un breve periodo tras la descarga [[K8 C1 s. 1284]].' },
    { t: 'En la TRC, el electrodo del ventrículo izquierdo se introduce a través del tabique interauricular hasta la cavidad del ventrículo izquierdo.', d: false, n: 'Falso. La vía habitual es el seno coronario; el electrodo se sitúa junto a la pared lateral [[K8 C1 s. 1276]].' }
  ]);

  VERI.sorular['kl38a-2'] = soru(2, '¿Cuáles de las siguientes afirmaciones sobre la aplicación del imán y la interferencia electromagnética (IEM) son verdaderas?', 'K8 C1 B38 · IEM e imanes', [
    { t: 'Al colocar un imán sobre un DAI con la respuesta al imán activa, se detiene la detección de taquiarritmias, pero el modo de estimulación del dispositivo no pasa a asíncrono.', d: true, n: 'Verdadero. Se evita el tratamiento con descargas y el modo del marcapasos subyacente no cambia [[K8 C1 s. 1279]].' },
    { t: 'En el marcapasos transvenoso Medtronic descrito en K8, con batería suficiente la frecuencia con imán es de 65/min.', d: false, n: 'Falso. Con batería suficiente es de 85/min y, en el periodo de recambio electivo, de 65/min [[K8 C1 s. 1279]].' },
    { t: 'Aplicar un imán evita el reinicio eléctrico causado por la IEM.', d: false, n: 'Falso. Ni el imán ni la reprogramación impiden el reinicio; hay que mantener la fuente alejada del generador [[K8 C1 s. 1279]].' },
    { t: 'Si el generador está en el tórax y tanto el campo quirúrgico como la placa de retorno están por debajo del ombligo, no hace falta reprogramar el dispositivo.', d: true, n: 'Verdadero. Según el algoritmo, si no hay IEM por encima del ombligo no hace falta programar el dispositivo ni aplicar el imán, pero este debe estar en el quirófano [[K8 C1 s. 1280]].' },
    { t: 'El electrobisturí bipolar no produce IEM, salvo que se aplique directamente sobre el dispositivo.', d: true, n: 'Verdadero. El campo de corriente es pequeño y queda limitado a los dos polos de la punta [[K8 C1 s. 1278]].' }
  ]);

  VERI.sorular['kl38a-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre el manejo perioperatorio del paciente con DCIE y los dispositivos nuevos son verdaderas?', 'K8 C1 B38 · Manejo perioperatorio y tecnologías emergentes', [
    { t: 'El marcapasos sin electrodos Micra pasa a modo VOO al colocarle un imán.', d: false, n: 'Falso. Micra no tiene sensor magnético; se pasa a VOO con el programador [[K8 C1 s. 1284]].' },
    { t: 'En el paciente con DAI o TRC debe disponerse de el informe de una interrogación realizada en los 6 meses previos a la cirugía.', d: true, n: 'Verdadero. En el marcapasos aislado, este plazo es de 12 meses [[K8 C1 s. 1276]].' },
    { t: 'El DAI subcutáneo puede estimular a 50/min durante 30 segundos en caso de bradicardia profunda tras una descarga.', d: true, n: 'Verdadero. El dispositivo no puede ofrecer estimulación prolongada; solo existe este breve apoyo tras la descarga [[K8 C1 s. 1284]].' },
    { t: 'La estimulación transesofágica requiere conducción AV intacta.', d: true, n: 'Verdadero. Como estimula la aurícula izquierda, no sirve en el bloqueo AV completo [[K8 C1 s. 1278]].' },
    { t: 'El electrodo del seno coronario puede desplazarse con más facilidad que el de un dispositivo monocameral durante la cateterización central.', d: true, n: 'Verdadero. En el seno coronario no hay ningún mecanismo que fije el electrodo [[K8 C1 s. 1281]].' }
  ]);
})();
