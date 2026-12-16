VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb06a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (...h) => `<tr>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;
  const grup = (ad, n) => `<tr><th scope="colgroup" colspan="${n}">${ad}</th></tr>`;

  const NAV = [
    ['devre', 'Circuito'],
    ['yol', 'VV, VA, V-PA'],
    ['tarih', 'Historia y registro'],
    ['vv', 'ECMO VV'],
    ['nakil', 'Trasplante pulmonar'],
    ['va', 'ECMO VA'],
    ['sonuc', 'Supervivencia y RCPE'],
    ['kopru', 'Puente y ética'],
    ['skor', 'RESP y SAVE'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/yogun/06a'] = {
    grup: 'dersler',
    eyebrow: 'Cuidados intensivos · Capítulo 6 · Lección 06a · suplemento de Miller',
    baslik: 'Principios de la ECMO, indicaciones VV/VA/V-PA, conceptos de puente, ética y escalas de supervivencia (RESP/SAVE)',
    lede: `La ECMO gana tiempo para la recuperación o para un tratamiento avanzado. ${K8('1134')} Esta lección explica qué órgano recibe soporte con cada circuito, en qué pacientes se inicia la ECMO y con qué objetivo. ${K8('1134')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb06a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb06a-devre">
  <h2>Un circuito cerrado diseñado para funcionar durante días</h2>
  <p class="intro">La oxigenación por membrana extracorpórea (ECMO) es una máquina corazón-pulmón especial que, en la insuficiencia respiratoria o cardiaca grave pero reversible, asume la circulación, el intercambio gaseoso o ambos. ${K8('1134')}</p>
  ${sekil('devre', '¿Por dónde pasa la sangre en el circuito?', `En la ECMO, la sangre pasa de la cánula a la bomba, al oxigenador y de nuevo al paciente, sin pasar por un reservorio. ${K8('1134–1135')}`, 'Esquema; la longitud de los tubos y los volúmenes no están a escala.')}
  <p>La bomba centrífuga genera un flujo no pulsátil. ${K8('1134')} En el oxigenador, una membrana separa la sangre de la mezcla de oxígeno y aire llamada «gas de barrido». ${K8('1135')} Así se añade oxígeno a la sangre y se elimina dióxido de carbono. ${K8('1134–1135')} El soporte vital extracorpóreo (ECLS) define mejor el sistema, aunque el nombre habitual sigue siendo ECMO. ${K8('1134')} El soporte circulatorio mecánico (SCM) es otro término usado en el mismo campo. ${K8('1134')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>ECMO y circuito de CEC del quirófano ${K8('1135')}</caption>
    <thead><tr><th scope="col">Característica</th><th scope="col">ECMO</th><th scope="col">Circulación extracorpórea (CEC)</th></tr></thead>
    <tbody>
      ${satir('Sistema', 'Cerrado, sin reservorio', 'Abierto, con reservorio')}
      ${satir('Entrada de sangre', 'Cánula intravascular', 'Cánula venosa y campo quirúrgico')}
      ${satir('Tubos y volumen de cebado del circuito', 'Tubo estrecho y corto, volumen pequeño', 'Tubo ancho y largo, volumen grande')}
      ${satir('Recubrimiento de heparina', 'Parte o toda la superficie', 'Puede haberlo o no')}
      ${satir('Duración prevista', 'Días, semanas', 'Horas')}
    </tbody></table></div>
  ${sekil('yatakbasi', 'Las partes de la ECMO a pie de cama', `Toque los puntos y siga la sangre del paciente a la bomba, al oxigenador y de vuelta. ${K8('1134–1135')}`)}
  <p>El detalle de la CEC está en <a href="#/dersler/klinik/04a">la lección de circulación extracorpórea</a>. En el trasplante pulmonar, la ECMO durante la intervención puede asociarse a una respuesta inflamatoria sistémica menor que la CEC; la evidencia es limitada. ${K8('1135')}</p>
  <div class="card"><h3>Soporte pulmonar extracorpóreo sin bomba, pECLA (Novalung)</h3>
    <ul>
      <li>La propia presión arterial del paciente impulsa la sangre a través del oxigenador, por lo que solo sostiene la respiración. ${K8('1135')}</li>
      <li>Requiere menos anticoagulación que la ECMO. Como el flujo y la superficie de membrana son pequeños, su capacidad, sobre todo de oxigenación, es limitada. ${K8('1135')}</li>
      <li>Se ha usado en pacientes con hipertensión pulmonar en lista de trasplante, colocado entre la arteria pulmonar y la aurícula izquierda. En Norteamérica es menos frecuente que la ECMO. ${K8('1135')}</li>
    </ul></div>
</section>

<section class="wrap blk ders-sec" id="yb06a-yol">
  <h2>El lugar de retorno de la sangre determina qué órgano recibe soporte</h2>
  <p class="intro">En las tres configuraciones la sangre se extrae del sistema venoso. El sitio donde se devuelve determina qué parte del corazón y del pulmón queda excluida. ${K8('1134')}</p>
  ${sekil('yol', 'VV, VA y V-PA: cambie la cánula de retorno', `La ECMO VV devuelve sangre oxigenada al corazón derecho; el propio corazón del paciente mantiene la circulación. ${K8('1134')}`, 'Esquema; los sitios de canulación y la distribución del flujo se tratan en la lección 06b.')}
  <div class="tbl-wrap"><table class="tbl"><caption>¿Qué sostiene cada configuración? ${K8('1134')}</caption>
    <thead><tr><th scope="col">Tipo</th><th scope="col">Lugar de retorno</th><th scope="col">Soporte</th><th scope="col">No sostiene</th></tr></thead>
    <tbody>
      ${satir('<b>VV</b> (venovenosa)', 'Corazón derecho', 'Pulmón', 'Corazón derecho e izquierdo')}
      ${satir('<b>VA</b> (venoarterial)', 'Sistema arterial', 'Pulmón y circulación', '—')}
      ${satir('<b>V-PA</b> (de una vena a la arteria pulmonar)', 'Arteria pulmonar', 'Corazón derecho y pulmón', 'Corazón izquierdo')}
    </tbody></table></div>
  <p>Fuera de la cirugía cardiaca, la forma más rápida de iniciar la ECMO con urgencia es la canulación VA periférica. ${K8('1134')} Una vez estabilizado el paciente, se puede cambiar de forma electiva a otra configuración, como la VV. ${K8('1137')}</p>
  <ul>
    <li><b>Acceso vascular.</b> El sitio de canulación influye en el flujo y el intercambio gaseoso junto con la función cardiaca y pulmonar del propio paciente. ${K8('1134')} Las complicaciones vasculares son frecuentes; las arteriales son más habituales y graves que las venosas. ${K8('1134')}</li>
    <li><b>Anticoagulación.</b> El plan es propio de cada centro; varía según la parte del circuito con recubrimiento de heparina, el flujo y las pruebas disponibles. ${K8('1134')} Un flujo bajo requiere más anticoagulante. ${K8('1134')} Tanto la hemorragia como la trombosis son frecuentes. ${K8('1134')}</li>
    <li><b>Anestesiólogo.</b> Participa en la canulación y la decanulación, en los procedimientos urgentes a pie de cama, en la sedación, en el soporte farmacológico cardiaco y en la anestesia quirúrgica. ${K8('1134')} Con la ecocardiografía valora la posición de la cánula y la función cardiaca. ${K8('1134')} Como especialista en cuidados intensivos, asegura la continuidad de la atención al pasar al tratamiento avanzado. ${K8('1134')}</li>
  </ul>
  <p>La canulación, la anticoagulación y la retirada se tratan en la <a href="#/dersler/yogun/06b">lección 06b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-tarih">
  <h2>El oxigenador de membrana hizo posible el soporte prolongado</h2>
  <p class="intro">En los primeros oxigenadores, el oxígeno se hacía burbujear a través de un reservorio de sangre. La membrana separó el gas respiratorio de la sangre, redujo el daño sanguíneo y abrió el camino al soporte prolongado. ${K8('1135')}</p>
  ${sekil('oksijenator', 'Oxigenador de burbujas y de membrana', `En el tipo de burbujas, el gas contacta directamente con la sangre; se dañan los elementos formes y el uso prolongado se asocia a coagulopatía. ${K8('1135')}`, 'Esquema.')}
  <ul>
    <li><b>1953.</b> Gibbon utilizó por primera vez con éxito la CEC en una persona: reparación de una comunicación interauricular en una persona de 18 años. Al año siguiente, Warden y colaboradores comunicaron una cirugía cardiaca con circulación extracorpórea. ${K8('1135')}</li>
    <li><b>1972.</b> Hill, en un paciente traumatizado de 24 años, y Bartlett, tras cirugía cardiaca neonatal, publicaron los primeros informes exitosos de soporte prolongado fuera del quirófano. ${K8('1135')}</li>
    <li><b>1985 y 1996.</b> Bartlett comunicó éxito en la insuficiencia respiratoria neonatal. El estudio cooperativo británico de 1996 respaldó este beneficio. Ese mismo año Green mostró un beneficio similar en niños mayores. ${K8('1135')}</li>
    <li><b>1989 y 1991.</b> Se fundó en Míchigan la Organización de Soporte Vital Extracorpóreo (ELSO) y, después, el grupo europeo. La ELSO registra el uso de la ECMO en todo el mundo y lidera la formación y la investigación. ${K8('1135')}</li>
  </ul>
  ${sekil('kayit', 'Crecimiento del registro de la ELSO y cambios en el perfil de los pacientes', `Los casos anuales pasaron de 1644 en 1990 a 10.038 en 2017; los centros notificantes, de 83 a 379. ${K8('1135')}`, `La distribución de pacientes se ha estimado a partir del gráfico del libro. ${K8('1138')}`)}
  <p>En las primeras décadas, el uso más frecuente fue la ECMO VV en la insuficiencia respiratoria. ${K8('1135')} En 1990, la mayor parte de los casos eran neonatos con soporte respiratorio; en los últimos años han pasado a predominar los casos respiratorios y cardiacos del adulto. ${K8('1138')}</p>
  <p>La ECMO cardiaca del adulto aumentó lentamente hasta 2006 y después de forma exponencial; en 2015 se comunicaron más de 2000 casos. Entre las causas posibles están el éxito constante en neonatos y niños, mejores bombas y oxigenadores y la experiencia con la ECMO VV del adulto. ${K8('1137')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-vv">
  <h2>ECMO VV: el corazón funciona, el pulmón es insuficiente</h2>
  <p class="intro">La ECMO VV sostiene solo la respiración. ${K8('1136')} Si hay insuficiencia cardiaca derecha o izquierda, se necesita otra configuración. ${K8('1136')}</p>
  ${sekil('esik', 'Umbrales de VV en el paciente ventilado', `La hipoxemia que persiste pese a todos los tratamientos menos invasivos, con FiO₂ >90%, PEEP >15 cmH₂O y decúbito prono, sugiere ECMO VV. ${K8('1136')}`, 'Los valores del cuadro 85.1 son ejemplos. Los intervalos de los deslizadores son esquemáticos. Superar un umbral no basta para tomar la decisión.')}
  <div class="cols">
    <div class="card"><h3>Indicación</h3>
      <ul>
        <li><b>Síndrome de dificultad respiratoria aguda (SDRA) grave:</b> puntuación de Murray (2,5, sin signo de comparación en el cuadro) o definición de Berlín. ${K8('1136')}</li>
        <li><b>Hipoxemia refractaria:</b> pese a aplicar al máximo las medidas menos invasivas; p. ej., FiO₂ >90%, PEEP >15 cmH₂O, ventilación en decúbito prono. ${K8('1136')}</li>
        <li><b>Hipercapnia refractaria:</b> con acidosis, p. ej., PaCO₂ >80 mmHg. ${K8('1136')} ${K8('1140')}</li>
        <li><b>Presión lesiva:</b> pese a un volumen corriente protector, p. ej., presión meseta >30 cmH₂O. ${K8('1136')}</li>
      </ul></div>
    <div class="card"><h3>Cuadros clínicos frecuentes ${K8('1136')}</h3>
      <ul>
        <li>Neumonía viral o bacteriana grave, neumonía por aspiración</li>
        <li>SDRA de cualquier causa, contusión pulmonar, lesión por inhalación</li>
        <li>Estatus asmático, síndrome de fuga aérea grave</li>
        <li>Obstrucción de la vía aérea, p. ej., masa mediastínica</li>
        <li>Antes y después del trasplante pulmonar ${K8('1136')}</li>
      </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> La unidad de la presión meseta en el libro debe corregirse a cmH₂O, y en la definición de Berlín los valores límite están incluidos (PEEP ≥5 cmH₂O, PaO₂/FiO₂ ≤100 mmHg). A diferencia del libro, la guía de la ELSO de 2021 considera una contraindicación absoluta para la VV que no se espere recuperación y que no exista un plan viable para retirar el soporte.</div>
  <p>La indicación más frecuente de ECMO VV es el SDRA, en su mayoría de origen infeccioso; la neumonía por H1N1 es la más estudiada. ${K8('1136')} La puntuación de Murray valora cuatro criterios: PaO₂/FiO₂, PEEP, número de cuadrantes afectados en la radiografía y distensibilidad (compliancia) pulmonar. ${K8('1136')} Los criterios de Berlín de 2012 clasifican el SDRA en leve, moderado y grave según la PaO₂/FiO₂, cuando se cumplen las demás condiciones. ${K8('1136')}</p>
  <p>En el SDRA grave la mortalidad sin ECMO es de aproximadamente el 40%; estos pacientes son candidatos posibles. ${K8('1136')} El detalle de la ventilación protectora está en la <a href="#/dersler/yogun/04a">lección 04a</a>.</p>
  <h3>¿Por qué la evidencia es controvertida?</h3>
  ${sekil('kanit', 'Tres estudios, tres preguntas distintas', `En el EOLIA, la mortalidad a 60 días fue del 35% con ECMO y del 46% con el tratamiento convencional (P = 0,09). ${K8('1136')}`, 'Los puntos muestran los porcentajes de K8. El resultado publicado de CESAR se explica en la nota siguiente.')}
  <ul>
    <li><b>Zapol 1979, 90 adultos.</b> El resultado fue malo y retrasó más de 20 años el uso en adultos. Se había utilizado sobre todo la VA. Otras limitaciones fueron la selección de pacientes, la anticoagulación, la hemorragia y la ventilación de la época, con volumen corriente alto y PEEP baja. ${K8('1136')}</li>
    <li><b>CESAR, 2001–2006.</b> El libro recoge del estudio británico una supervivencia del 63% en el grupo de ECMO y del 43% en el grupo estándar. Tenía limitaciones metodológicas y estadísticas. ${K8('1136')}</li>
    <li><b>ANZ ECMO.</b> El libro comunica una supervivencia a 30 días del 79% en la serie de casos de SDRA asociado a H1N1 de Australia y Nueva Zelanda. ${K8('1136')}</li>
    <li><b>EOLIA, 2018.</b> La diferencia de mortalidad no fue significativa. Sin embargo, el 28% del grupo control pasó a ECMO y la mortalidad de estos pacientes fue del 57%. Los editores de la revista defendieron que los hallazgos respaldan la ECMO precoz en el SDRA grave. ${K8('1136')}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> Aunque el libro indica 85 para el estudio neonatal británico de 1996, se incluyeron 185 recién nacidos. En CESAR, el reclutamiento terminó antes de la pandemia de H1N1 y la supervivencia sin discapacidad grave a los seis meses fue del 63% en el grupo derivado a un centro de ECMO y del 47% en el de atención estándar.</div>
  <p>Si se espera recuperación en una enfermedad aguda o en una reagudización de una enfermedad crónica, se puede considerar la VV. ${K8('1137')} Si el hospital del candidato carece de experiencia en ECMO o en SDRA, la derivación a un centro especializado puede mejorar el resultado aunque no se aplique ECMO. El inicio precoz también se asocia a mejores resultados en muchos informes, pero no se ha probado formalmente. Una causa posible es que permite aplicar ventilación protectora. ${K8('1136')}</p>
  <h3>Cuándo reconsiderar el inicio de la ECMO</h3>
  <p>En la guía antigua de la ELSO recogida en el libro no se indica ninguna contraindicación absoluta para la ECMO VV del adulto. ${K8('1137')} Las situaciones siguientes se asocian a mal resultado o a dificultad técnica. ${K8('1137')}</p>
  <ul>
    <li>Ventilación mecánica lesiva durante 7 días o más ${K8('1137')}</li>
    <li>Inmunosupresión farmacológica intensa ${K8('1137')}</li>
    <li>Hemorragia intracraneal nueva o en expansión ${K8('1137')}</li>
    <li>Edad avanzada: no hay un límite estricto, el riesgo aumenta con la edad ${K8('1137')}</li>
    <li>Si el índice de masa corporal (IMC) supera 40–45, la canulación puede ser difícil y el flujo insuficiente. ${K8('1137')}</li>
  </ul>
  <p>La ECMO VV es un puente a la recuperación o al trasplante pulmonar. Si ninguno de los dos es probable, no se recomienda iniciarla. ${K8('1137')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-nakil">
  <h2>ECMO en el trasplante pulmonar: antes, durante y después</h2>
  <p class="intro">En el paciente con enfermedad pulmonar crónica terminal, la necesidad de oxígeno puede aumentar con los años y después puede sobrevenir un deterioro brusco que ni siquiera la ventilación mecánica logra compensar. La ECMO puede prolongar la vida desde ese punto hasta el trasplante. ${K8('1137')}</p>
  ${sekil('nakil', 'Tres momentos para la ECMO en torno al trasplante', `Antes del trasplante se puede usar VV, VA o V-PA; el soporte a veces dura meses. ${K8('1137')}`, 'Ejemplo esquemático. La curva muestra una evolución posible. No se espera que todo paciente desarrolle disfunción del injerto ni que se retire el soporte al mismo tiempo.')}
  <ul>
    <li><b>Antes.</b> Hacia 2010 preocupaba que la ECMO «redujera la supervivencia a largo plazo». En 2018, ese temor ya había perdido vigencia. En la comparación de 10 estudios realizada por Raleigh, los resultados fueron similares a los de pacientes que no necesitaron ECMO. ${K8('1137')}</li>
    <li><b>Durante.</b> Generalmente se elige la VA. Durante la cirugía, la compresión del corazón, la ventilación unipulmonar y la presión elevada de los vasos pulmonares pueden requerir soporte. ${K8('1137')}</li>
    <li><b>Durante, en comparación con la CEC.</b> Se observaron una menor respuesta inflamatoria y una menor incidencia de disfunción primaria del injerto (DPI). Los resultados a corto y largo plazo fueron incluso mejores que en pacientes sin ningún soporte. ${K8('1137')}</li>
    <li><b>Después.</b> En la DPI se inicia o se mantiene soporte para los pulmones nuevos, el corazón derecho, el izquierdo o una combinación de ellos. El libro comunica resultados muy buenos también en este grupo. ${K8('1137')}</li>
  </ul>
  <p>Para la cirugía y la recuperación del trasplante, consulte la <a href="#/dersler/klinik/06d">lección de trasplante pulmonar</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-va">
  <h2>ECMO VA: los dos ventrículos y el pulmón a la vez</h2>
  <p class="intro">Según la guía de la ELSO de 2013, la indicación más frecuente en el adulto es el shock cardiogénico con hipoperfusión persistente de los órganos diana pese al uso de dos inótropos y al elevado soporte vasopresor requerido. ${K8('1138–1139')}</p>
  ${sekil('karar', '¿Qué soporte? Cuatro preguntas a pie de cama', `Si la circulación se ha colapsado y no hay tiempo, la ECMO VA periférica puede instaurarse a pie de cama sin esperar a las pruebas de imagen. ${K8('1138')}`, `El algoritmo se basa en las indicaciones descritas en el libro. ${K8('1134–1139')}`)}
  <div class="cols">
    <div class="card"><h3>Grupos de indicaciones</h3>
      <ul>
        <li><b>Shock cardiogénico:</b> hipotensión y mala perfusión tisular pese al tratamiento farmacológico más intensivo y, si es necesario, al balón de contrapulsación. ${K8('1137')}</li>
        <li><b>Insuficiencia combinada:</b> shock cardiogénico con edema pulmonar e hipoxemia. ${K8('1137')}</li>
        <li><b>ECMO urgente en la insuficiencia respiratoria:</b> paso temporal antes de la VV. ${K8('1137')}</li>
      </ul></div>
    <div class="card"><h3>Cuadros clínicos frecuentes ${K8('1137')}</h3>
      <ul>
        <li>Shock cardiogénico refractario de cualquier causa</li>
        <li>Imposibilidad de salir de la CEC, puente a un dispositivo de asistencia ventricular (DAV) de larga duración o al trasplante, soporte intraoperatorio durante el trasplante pulmonar</li>
        <li>Arritmias con alteración hemodinámica, anafilaxia, tromboembolia pulmonar masiva</li>
        <li>Parada cardiaca sin retorno de la circulación espontánea ${K8('1137')}</li>
      </ul></div>
  </div>
  <p>La causa del shock puede ser insuficiencia miocárdica, con o sin infarto, miocarditis fulminante, miocardiopatía periparto, insuficiencia cardiaca crónica descompensada, insuficiencia cardiaca derecha, sobredosis de fármacos o tóxicos, o cardiotomía. ${K8('1139')} La ECMO VA también proporciona soporte temporal al paciente con función cardiaca insuficiente que se somete a un procedimiento de cardiología invasiva. ${K8('1137')}</p>
  <h3>¿Dispositivo de asistencia ventricular izquierda (DAVI) percutáneo o ECMO VA?</h3>
  ${sekil('lvad', 'Soporte del ventrículo izquierdo con un DAVI de corta duración', `Si el corazón derecho y el pulmón funcionan adecuadamente, puede ser adecuado un DAVI percutáneo de corta duración, como Impella o TandemHeart. ${K8('1137–1138')}`, 'El esquema muestra el tipo Impella. Para la entrada, la válvula y los sitios de salida, véase Clínica 04g.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Dos soportes de corta duración ${K8('1138')}</caption>
    <thead><tr><th scope="col">Pregunta</th><th scope="col">DAVI percutáneo</th><th scope="col">ECMO VA periférica (femoral)</th></tr></thead>
    <tbody>
      ${satir('¿Qué sostiene?', 'Solo el ventrículo izquierdo', 'Corazón derecho, corazón izquierdo y pulmón')}
      ${satir('¿Descarga el ventrículo izquierdo?', 'Sí; una ventaja importante', 'No')}
      ${satir('¿Con qué rapidez?', 'Más lento', 'Más rápido; a pie de cama, sin pruebas de imagen')}
      ${satir('¿Puede moverse el paciente?', 'En cierta medida, por vía axilar/subclavia', 'Las cánulas femorales lo impiden; si dura de días a semanas, es el problema principal')}
    </tbody></table></div>
  <p>El paciente con insuficiencia cardiaca terminal candidato a un DAVI definitivo o a trasplante siempre necesita soporte del ventrículo izquierdo. Si también falla el corazón derecho o el pulmón, lo más adecuado es la ECMO VA. Los cirujanos cardiacos tienden más a la VA tras una cardiotomía: están habituados a la canulación y a veces las cánulas centrales ya están colocadas. ${K8('1138')}</p>
  <p>Lecciones relacionadas: <a href="#/dersler/klinik/04d">sincronización del balón de contrapulsación</a>, <a href="#/dersler/klinik/04e">DAVI definitivo</a> y <a href="#/dersler/klinik/04g">uso combinado de ECMO e Impella</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Contraindicaciones de la ECMO VA según el libro ${K8('1139')}</caption>
    <thead><tr><th scope="col">Absolutas</th><th scope="col">Relativas (varían según el centro)</th></tr></thead>
    <tbody>${satir(
      '<ul><li>Hemorragia intracraneal aguda o ictus masivo</li><li>Hemorragia activa</li><li>Insuficiencia aórtica grave</li></ul>',
      '<ul><li>Contraindicación para la anticoagulación, disección aórtica</li><li>Edad avanzada, obesidad</li><li>Cáncer activo, hemodiálisis crónica, hepatopatía terminal</li><li>Intento de suicidio, falta de apoyo social</li></ul>')}</tbody></table></div>
  <p>No debe iniciarse la ECMO VA si no hay posibilidad de recuperación, de DAVI definitivo ni de trasplante. ${K8('1139')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-sonuc">
  <h2>La supervivencia la determinan el órgano, la edad y el tiempo</h2>
  <p class="intro">En los datos de adultos que recoge el libro, la supervivencia hasta el alta es de aproximadamente el 60% en la ECMO VV, del 40% en la ECMO VA y del 29% en la reanimación cardiopulmonar extracorpórea (RCPE). ${K8('1134')} ${K8('1136–1138')}</p>
  ${sekil('sagkalim', 'No todos los que salen del circuito reciben el alta', `En el grupo de adultos con soporte cardiaco, el 55% sobrevivió a la retirada de la ECMO y el 42% recibió el alta o fue trasladado. ${K8('1136')}`, `Registro de la ELSO; números acumulados. ${K8('1136')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Registro internacional de la ELSO ${K8('1136')}</caption>
    <thead><tr><th scope="col">Grupo</th><th scope="col">Total</th><th scope="col">Salen vivos de la ECMO</th><th scope="col">Alta / traslado</th></tr></thead>
    <tbody>
      ${grup('Neonato', 4)}
      ${satir('Pulmonar', '30.934', '25.990 (84%)', '22.662 (73%)')}
      ${satir('Cardiaco', '7.794', '5.063 (64%)', '3.281 (42%)')}
      ${satir('RCPE', '1.718', '1.140 (66%)', '708 (41%)')}
      ${grup('Niño', 4)}
      ${satir('Pulmonar', '8.820', '5.953 (67%)', '5.131 (58%)')}
      ${satir('Cardiaco', '10.462', '7.177 (68%)', '5.447 (52%)')}
      ${satir('RCPE', '3.946', '2.262 (57%)', '1.675 (42%)')}
      ${grup('Adulto', 4)}
      ${satir('Pulmonar', '16.337', '10.857 (66%)', '9.649 (59%)')}
      ${satir('Cardiaco', '15.942', '8.865 (55%)', '6.747 (42%)')}
      ${satir('RCPE', '4.952', '1.896 (38%)', '1.443 (29%)')}
      ${satir('<b>Todos</b>', '<b>100.905</b>', '<b>69.203 (68%)</b>', '<b>56.743 (56%)</b>')}
    </tbody></table></div>
  <ul>
    <li>En el periodo de 15 años que recoge el libro, la supervivencia en el soporte respiratorio del adulto se mantuvo relativamente estable. ${K8('1136')} En el soporte cardiaco se observó un ligero aumento en los últimos 10 años analizados. ${K8('1137')}</li>
    <li><b>Miocarditis:</b> aproximadamente el 67%. Los pacientes son más jóvenes y el soporte probablemente se instaura antes del shock o de la parada. ${K8('1138')}</li>
    <li><b>Tras cardiotomía:</b> tasa de alta de aproximadamente el 30%. ${K8('1138')}</li>
    <li><b>Puente a DAVI definitivo, trasplante o recuperación:</b> en los estudios de soporte mecánico de corta duración publicados entre 2006 y 2016, la supervivencia hasta el alta fue del 45–66%. La duración del soporte fue muy variable (la traducción menciona medias superiores a 47 días). ${K8('1138')} En la revisión, la proporción de pacientes que llegaron a un DAVI definitivo o al trasplante y que fueron dados de alta vivos fue mayor con la ECMO central que con la periférica. ${K8('1138')}</li>
  </ul>
  <h3>El tiempo también determina qué centros pueden ofrecer RCPE</h3>
  <p>En la parada intrahospitalaria, uno de los factores importantes que influyen en el resultado es el tiempo que transcurre desde el inicio de la RCP hasta el inicio de la ECMO. ${K8('1138')} Por eso, el método se limita a las instituciones con un equipo preparado que se activa con rapidez. ${K8('1137–1138')}</p>
  <p>En los datos de la ELSO de 2016, la RCPE representó aproximadamente el 15% de la ECMO del adulto; el libro indica un 66% para los centros que comunican un uso similar, pero el grupo de comparación no está claro. Los estudios que la comparan con la RCP estándar son heterogéneos y la calidad de la evidencia es baja. ${K8('1138')} La práctica básica está en la <a href="#/dersler/resus/02a">lección de RCP</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-kopru">
  <h2>¿Tiene el puente otra orilla?</h2>
  <p class="intro">La ECMO no es una solución a largo plazo; lleva a la recuperación o a un tratamiento que sustituye al órgano. El destino debe discutirse al principio o en una fase temprana. ${K8('1134')} ${K8('1139')}</p>
  ${sekil('kopru', 'Tres puentes y un callejón sin salida', `Cuando se inicia la ECMO de urgencia, puede que aún no se sepa si el paciente es candidato: es el «puente a la decisión». ${K8('1139')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>La ECMO como «puente» ${K8('1139')}</caption>
    <thead><tr><th scope="col">Puente</th><th scope="col">¿Cuándo?</th></tr></thead>
    <tbody>
      ${satir('<b>A la decisión</b>', 'Se inicia con urgencia sin valorar la posibilidad de recuperación ni la candidatura a un tratamiento avanzado')}
      ${satir('<b>A la recuperación</b>', 'Se cree que el órgano que falla puede salvarse')}
      ${satir('<b>Al tratamiento avanzado a largo plazo</b>', 'Se inicia una vez aceptada la idoneidad para un dispositivo de asistencia ventricular (DAV) o para trasplante')}
      ${satir('<b>A ninguna parte</b>', 'Tras iniciarse como puente a la decisión, la recuperación y el tratamiento avanzado parecen improbables')}
    </tbody></table></div>
  <p>Un shock por miocardiopatía viral o una insuficiencia respiratoria refractaria por neumonía viral en un paciente joven previamente sano son ejemplos de puente a la recuperación. Un paciente terminal con una orden de no reanimar (ONR) probablemente no sea candidato ante una insuficiencia cardiaca súbita. La mayoría de los pacientes se sitúan entre estos dos extremos. ${K8('1139')}</p>
  <h3>La decisión no se deja a una sola persona</h3>
  <ul>
    <li><b>Equipo.</b> En muchas instituciones, sobre todo en las solicitudes extrahospitalarias, un comité pequeño que conoce la ECMO (p. ej., 3 personas) decide de forma conjunta. ${K8('1139')}</li>
    <li><b>No candidatos.</b> El paciente que no puede recibir anticoagulación (p. ej., hemorragia intracraneal) generalmente no es candidato. La experiencia con circuitos recubiertos con poca o ninguna anticoagulación va en aumento. Si la esperanza de vida por la enfermedad de base es inferior a un tiempo establecido (p. ej., 6 meses–1 año), es poco probable que se acepte al paciente como candidato. ${K8('1139')}</li>
    <li><b>Familia.</b> Desde el principio se explica que el tratamiento es un puente. Ante la incertidumbre, la conversación se desarrolla, como la de la ONR, a partir de los valores y los objetivos del paciente. ${K8('1139')} El marco se encuentra en la <a href="#/dersler/klinik/41b">lección de voluntades anticipadas</a>.</li>
    <li><b>Asesoramiento.</b> La mortalidad global es del 40% en el soporte respiratorio y del 60% en el cardiaco. Es razonable implicar desde el comienzo al equipo de cuidados paliativos y/o al comité de ética. ${K8('1139')}</li>
    <li><b>Finalización.</b> La retirada del soporte puede provocar una muerte rápida. En un paciente con la función neurológica conservada, esta decisión puede resultar devastadora para todos. El asesoramiento a la familia y al personal, incluida la reunión informativa tras el fallecimiento, es valioso. ${K8('1139')}</li>
  </ul>
  <p>La ECMO puede mantener al paciente en cuidados intensivos durante días, semanas e incluso meses; es invasiva, requiere mucho trabajo y tiene complicaciones graves. El coste y el acceso limitado plantean un debate ético aparte. ${K8('1139')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-skor">
  <h2>RESP y SAVE: convierta el cuadro previo a la ECMO en un número</h2>
  <p class="intro">Ambas puntuaciones se desarrollaron a partir del registro de la ELSO, con datos previos al inicio de la ECMO. Se valoran la edad, la duración y el nivel del soporte respiratorio, la función de otros órganos y los datos relacionados con la acidosis. ${K8('1139')} Una puntuación alta se asocia a mayor supervivencia. ${K8('1139–1141')} Antes de empezar, junto con la estimación de supervivencia, se valora también la idoneidad del paciente para un trasplante o para el implante de un dispositivo. ${K8('1134')} La puntuación es una guía general; la decisión depende del contexto clínico del paciente. ${K8('1139')}</p>
  ${sekil('resp', 'Calculadora RESP · ECMO VV', `Seleccione la edad, la duración de la ventilación, el diagnóstico y los hallazgos previos a la ECMO; la puntuación total da la clase de riesgo. ${K8('1140')}`, 'Con fines didácticos; no es una herramienta de decisión para un paciente concreto.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Puntuación RESP (total de −22 a 15) ${K8('1140')}</caption>
    <thead><tr><th scope="col">Variable previa a la ECMO</th><th scope="col">Puntos</th></tr></thead>
    <tbody>
      ${satir('Edad 18–49 / 50–59 / ≥60', '0 / −2 / −3')}
      ${satir('Inmunodeficiencia ¹', '−2')}
      ${satir('Ventilación mecánica <48 h / 48 h–7 días / >7 días', '3 / 1 / 0')}
      ${grup('Diagnóstico respiratorio agudo (solo uno)', 2)}
      ${satir('Asma', '11')}
      ${satir('Neumonía por aspiración', '5')}
      ${satir('Neumonía viral; neumonía bacteriana; traumatismo y quemadura', '3 cada uno')}
      ${satir('Otros diagnósticos respiratorios agudos', '1')}
      ${satir('Diagnósticos no respiratorios y respiratorios crónicos', '0')}
      ${grup('Situación y tratamiento concomitantes', 2)}
      ${satir('Disfunción del sistema nervioso central (SNC) ²', '−7')}
      ${satir('Infección aguda asociada no pulmonar ³', '−3')}
      ${satir('Uso de bloqueante neuromuscular', '1')}
      ${satir('Uso de óxido nítrico', '−1')}
      ${satir('Infusión de bicarbonato', '−2')}
      ${satir('Parada cardiaca', '−2')}
      ${satir('PaCO₂ <75 / ≥75 mmHg', '0 / −1')}
      ${satir('Presión inspiratoria pico <42 / ≥42 cmH₂O', '0 / −1')}
    </tbody></table></div>
  <p>¹ Neoplasia hematológica, tumor sólido, trasplante de órgano sólido, VIH o cirrosis. ² Neurotraumatismo, ictus, encefalopatía, embolia cerebral, convulsión y síndrome epiléptico. ³ Infección bacteriana, viral, parasitaria o fúngica que no afecta al pulmón. ${K8('1140')}</p>
  ${sekil('save', 'Calculadora SAVE · ECMO VA', `A cada cálculo se le suma la constante −6. Se pueden seleccionar varios diagnósticos y fallos de varios órganos. ${K8('1141')}`, 'Con fines didácticos; no es una herramienta de decisión para un paciente concreto.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Puntuación SAVE (total de −35 a 17) ${K8('1141')}</caption>
    <thead><tr><th scope="col">Variable previa a la ECMO</th><th scope="col">Puntos</th></tr></thead>
    <tbody>
      ${grup('Diagnóstico de shock cardiogénico (uno o más)', 2)}
      ${satir('Miocarditis', '3')}
      ${satir('TV/FV refractaria', '2')}
      ${satir('Tras trasplante de corazón o pulmón', '3')}
      ${satir('Cardiopatía congénita', '−3')}
      ${satir('Otros diagnósticos', '0')}
      ${grup('Paciente', 2)}
      ${satir('Edad 18–38 / 39–52 / 53–62 / ≥63', '7 / 4 / 3 / 0')}
      ${satir('Peso <65 / 65–89 / ≥90 kg ¹', '1 / 2 / 0')}
      ${grup('Fallo orgánico previo a la ECMO (uno o más)', 2)}
      ${satir('Insuficiencia hepática ²', '−3')}
      ${satir('Disfunción del SNC ³', '−3')}
      ${satir('Insuficiencia renal aguda ⁴', '−3')}
      ${satir('Insuficiencia renal crónica ⁵', '−6')}
      ${grup('Respiración y circulación', 2)}
      ${satir('Duración de la intubación ≤10 / 11–29 / ≥30 h', '0 / −2 / −4')}
      ${satir('Presión inspiratoria pico ≤20 cmH₂O', '3')}
      ${satir('Parada cardiaca previa a la ECMO', '−2')}
      ${satir('Presión diastólica ≥40 mmHg ⁶', '3')}
      ${satir('Presión de pulso ≤20 mmHg ⁶', '−2')}
      ${satir('HCO₃⁻ ≤15 mmol/L ⁶', '−3')}
      ${satir('<b>Constante, en todo paciente</b>', '<b>−6</b>')}
    </tbody></table></div>
  <p>¹ Para 65 kg, véase la corrección más abajo. ² Bilirrubina ≥33 µmol/L o ALT o AST >70 U/L. ³ Los mismos diagnósticos que en la RESP. ⁴ Con o sin tratamiento renal sustitutivo; p. ej., creatinina >1,5 mg/dL. ⁵ Daño renal durante 3 meses o tasa de filtración glomerular <60 mL/min/1,73 m². ⁶ El peor valor de las 6 h previas a la canulación. ${K8('1141')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>De la puntuación a la supervivencia hospitalaria ${K8('1140–1141')}</caption>
    <thead><tr><th scope="col">Clase de riesgo</th><th scope="col">Puntuación RESP</th><th scope="col">Supervivencia</th><th scope="col">Puntuación SAVE</th><th scope="col">Supervivencia</th></tr></thead>
    <tbody>
      ${satir('I', '≥6', '92%', '>5', '75%')}
      ${satir('II', '3–5', '76%', '1–5', '58%')}
      ${satir('III', '−1 a 2', '57%', '−4 a 0', '42%')}
      ${satir('IV', '−5 a −2', '33%', '−9 a −5', '30%')}
      ${satir('V', '≤−6', '18%', '≤−10', '18%')}
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> Los intervalos de peso del libro se solapan en 65 kg. En la calculadora SAVE de la ELSO, el primer grupo de peso es &lt;65 kg y 65 kg corresponde al segundo grupo, con 2 puntos.</div>
  <p>Aunque el encabezado de ambas tablas indica 30 días, los porcentajes por clase se dan como supervivencia hospitalaria. ${K8('1140–1141')} La última fila de la RESP aparece impresa de nuevo como «IV» en el libro; por orden corresponde a V. ${K8('1140')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-p1">
  <h2>Part I · Verdadero/falso múltiple</h2>
  <p class="intro">Evalúe cada enunciado por separado.</p>
  <div data-viz="mtf" data-q="yb06a-1"></div>
  <div data-viz="mtf" data-q="yb06a-2"></div>
  <div data-viz="mtf" data-q="yb06a-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb06a-p2">
  <h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3>
    <p>Ejemplo de escenario de examen. Un paciente de 34 años, previamente sano, lleva tres días con ventilación mecánica por un SDRA grave debido a una neumonía viral. Recibe un bloqueante neuromuscular y ha sido colocado en decúbito prono. Con FiO₂ del 95% y PEEP de 16 cmH₂O, la PaO₂/FiO₂ es de 62 mmHg; la PaCO₂, de 82 mmHg, y la presión pico, de 38 cmH₂O. Considere que las demás variables de la RESP puntúan 0. El hospital periférico le solicita ECMO. ¿Cómo toma su decisión?</p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Indicación.</b> La hipoxemia persiste pese al decúbito prono y a la FiO₂ y la PEEP altas, y la PaCO₂ es >80 mmHg. Confirmo que la ventilación esté realmente en su nivel óptimo; para el criterio de hipercapnia busco también la acidosis. ${K8('1136')}</li>
    <li><b>Órgano.</b> Valoro el corazón con ecocardiografía. ${K8('1134')} Si la función cardiaca es adecuada, considero la VV; si solo se añade insuficiencia del ventrículo derecho, la V-PA; si la circulación se colapsa, la VA. ${K8('1134')} ${K8('1136')}</li>
    <li><b>Obstáculos.</b> Pregunto por hemorragia intracraneal, inmunosupresión grave, ventilación lesiva de al menos 7 días de duración y por el IMC. ${K8('1137')}</li>
    <li><b>Pronóstico.</b> RESP: edad 0, ventilación 1, neumonía viral 3, bloqueante neuromuscular 1, PaCO₂ −1, presión pico 0. Total 4, clase II, supervivencia hospitalaria esperada del 76%. ${K8('1140')}</li>
    <li><b>Destino.</b> El objetivo es un puente a la recuperación; si no se logra, hablo de la candidatura a trasplante. ${K8('1137')} ${K8('1139')}</li>
    <li><b>Equipo y familia.</b> Tomo la decisión conjuntamente con el equipo de ECMO y explico desde el principio a la familia que se trata de un puente. ${K8('1139')}</li>
    <li><b>Traslado.</b> El traslado a un centro de ECMO probablemente sea beneficioso incluso si no se realiza ECMO. ${K8('1136')}</li>
  </ol>
  <div class="note"><b>Dibuje / Explique.</b> Dibuje en orden el corazón derecho, el pulmón, el corazón izquierdo y la aorta. Para la VV, la VA y la V-PA, muestre con flechas separadas dónde se extrae y dónde se devuelve la sangre; señale los órganos que sostiene cada circuito. ${K8('1134')}</div>
  <h3>Preguntas adicionales</h3>
  <ul>
    <li>El paciente desarrolla hipoperfusión pese a dos inótropos y a una dosis alta de vasopresor. ¿Por qué cambia la configuración? ${K8('1136')} ${K8('1138–1139')}</li>
    <li>Si el corazón derecho y el pulmón funcionan adecuadamente, ¿qué ventaja tiene el DAVI percutáneo sobre la VA? ${K8('1138')}</li>
    <li>¿Por qué no se puede resumir el EOLIA como «la ECMO no sirve»? ${K8('1136')}</li>
    <li>En un paciente con la función neurológica conservada en quien no se espera recuperación ni trasplante, ¿cómo conduce la conversación? ${K8('1139')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La ECMO es un circuito cerrado, sin reservorio y de larga duración; la CEC es abierta y de corta duración. ${K8('1135')}</li>
    <li>La VV sostiene el pulmón, la V-PA el corazón derecho y el pulmón, y la VA los dos ventrículos y el pulmón. ${K8('1134')} ${K8('1138')}</li>
    <li>Si no se espera recuperación ni trasplante pulmonar, no se recomienda la VV. ${K8('1137')} Según el libro, en la VA la hemorragia intracraneal aguda, el ictus masivo, la hemorragia activa y la insuficiencia aórtica grave son contraindicaciones absolutas. ${K8('1139')}</li>
    <li>En las urgencias no cardioquirúrgicas, la VA periférica es la vía más rápida, pero no descarga el ventrículo izquierdo. ${K8('1134')} ${K8('1138')}</li>
    <li>En el adulto, la supervivencia hasta el alta es de aproximadamente el 60% en el soporte respiratorio, del 40% en el cardiaco y del 29% en la RCPE. ${K8('1134')} ${K8('1136')}</li>
    <li>Antes de empezar, defina el objetivo del soporte: decisión, recuperación o tratamiento definitivo. ${K8('1139')}</li>
    <li>La RESP es para la VV y la SAVE para la VA; cuanto mayor es la puntuación, mayor es la supervivencia. ${K8('1140–1141')}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="06a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/yogun/05c">← Mecánica del ventilador, ajustes iniciales, destete y tratamiento con presión positiva en la vía aérea</a>
    <a href="#/dersler/yogun/06b">Siguiente: mecánica de la ECMO, fisiología del intercambio gaseoso (Arlequín, recirculación), canulación, anticoagulación (TIH) y destete →</a>
  </nav>
</section>`.replace(/([>\s(/])<(?=\d)/g, '$1&lt;')
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Cuidados intensivos', onermeler });

  VERI.sorular['yb06a-1'] = soru(1, 'Sobre el circuito de ECMO y sus configuraciones:', 'K8 C2 B85 · Circuito y configuraciones', [
    { t: 'En el circuito de ECMO, la sangre venosa se recoge primero en un reservorio abierto.', d: false, n: 'La ECMO es un sistema cerrado y sin reservorio; el reservorio abierto es característico del circuito de CEC del quirófano. [[K8 C2 s. 1135]]' },
    { t: 'La ECMO V-PA sostiene el corazón derecho y el pulmón, no el corazón izquierdo.', d: true, n: 'Se usa cuando coexisten insuficiencia cardiaca derecha e insuficiencia respiratoria. [[K8 C2 s. 1134]]' },
    { t: 'La ECMO VV sostiene la circulación sistémica en el shock cardiogénico por insuficiencia del ventrículo izquierdo.', d: false, n: 'La VV sostiene solo la respiración; en la insuficiencia cardiaca derecha o izquierda se necesita otra configuración. [[K8 C2 s. 1136]]' },
    { t: 'En el soporte pulmonar extracorpóreo sin bomba (pECLA), la presión arterial del paciente impulsa la sangre a través del oxigenador.', d: true, n: 'No hay bomba; por eso solo sostiene la respiración. [[K8 C2 s. 1135]]' },
    { t: 'En la ECMO, con flujos bajos disminuye la necesidad de anticoagulante.', d: false, n: 'Al contrario, los flujos más bajos requieren más anticoagulante. [[K8 C2 s. 1134]]' }
  ]);

  VERI.sorular['yb06a-2'] = soru(2, 'Sobre las indicaciones, contraindicaciones y resultados de la ECMO en el adulto según la 9.ª edición de Miller:', 'K8 C2 B85 · Indicación y resultado', [
    { t: 'La insuficiencia aórtica grave es una contraindicación absoluta para la ECMO VA.', d: true, n: 'La hemorragia intracraneal aguda, el ictus masivo y la hemorragia activa también son contraindicaciones absolutas. [[K8 C2 s. 1139]]' },
    { t: 'No se recomienda iniciar ECMO VV si no hay posibilidad de recuperación ni de trasplante pulmonar.', d: true, n: 'La ECMO VV es un puente a la recuperación o al trasplante pulmonar. [[K8 C2 s. 1137]]' },
    { t: 'La ECMO VA periférica, a diferencia del DAVI percutáneo, descarga el ventrículo izquierdo.', d: false, n: 'La descompresión del ventrículo izquierdo es la ventaja del DAVI percutáneo; la ECMO VA no tiene esta propiedad. [[K8 C2 s. 1138]]' },
    { t: 'En la miocarditis, la supervivencia con ECMO VA es mayor que en las demás indicaciones cardiacas.', d: true, n: 'Es de aproximadamente el 67%; que los pacientes sean más jóvenes y que el soporte se instaure antes son causas posibles. [[K8 C2 s. 1138]]' },
    { t: 'En el EOLIA ningún paciente del grupo control pasó a ECMO.', d: false, n: 'El 28% del grupo control pasó a ECMO; la mortalidad de estos pacientes fue del 57%. [[K8 C2 s. 1136]]' }
  ]);

  VERI.sorular['yb06a-3'] = soru(3, 'Sobre el concepto de puente, la ética y las escalas de supervivencia:', 'K8 C2 B85 · Puente, RESP y SAVE', [
    { t: 'La puntuación SAVE se desarrolló para la insuficiencia respiratoria antes de la ECMO VV.', d: false, n: 'La SAVE es para la ECMO VA en la insuficiencia cardiaca; para la VV se usa la RESP. [[K8 C2 s. 1140–1141]]' },
    { t: 'En la puntuación RESP, la disfunción del sistema nervioso central aumenta el total en 7 puntos.', d: false, n: 'La puntuación es −7; reduce el total e indica peor supervivencia. [[K8 C2 s. 1140]]' },
    { t: 'Un total SAVE de −10 o menos predice una supervivencia hospitalaria superior al 50%.', d: false, n: 'Este intervalo corresponde a la clase V; la supervivencia hospitalaria es del 18%. [[K8 C2 s. 1141]]' },
    { t: 'La ECMO iniciada con urgencia sin valorar la candidatura a un tratamiento avanzado se denomina «puente a la decisión».', d: true, n: 'La posibilidad de recuperación o la candidatura se valoran durante el soporte. [[K8 C2 s. 1139]]' },
    { t: 'Se recomienda que la decisión de canular la tome solo el cirujano que realizará el procedimiento.', d: false, n: 'La decisión debe tomarse de forma conjunta por un equipo pequeño que conozca la ECMO. [[K8 C2 s. 1139]]' }
  ]);
})();
