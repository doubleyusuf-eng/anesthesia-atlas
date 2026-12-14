VERI.sorular = VERI.sorular || {};
VERI.sorular['fk17-1'] = {
  "no": 1,
  "kok": 'Avería de dispositivos y límites de seguridad',
  "kagit": 'Paper A · Física, Capítulo 17',
  "kaynak": "[[K6 s. 291–294]]",
  "onermeler": [
    {
      "t": 'Un dispositivo cuya fecha de revisión ya ha pasado puede usarse hasta el siguiente mantenimiento si funciona.',
      "d": false,
      "n": 'El dispositivo se retira de uso hasta que se complete el mantenimiento. [[K6 s. 291]]'
    },
    {
      "t": 'Un colector de botellas de oxígeno situado en otro lugar ofrece respaldo ante un fallo de la fuente principal.',
      "d": true,
      "n": 'El propio evaporador aislado al vacío es un punto único de fallo; por eso la mayoría de los hospitales disponen de un colector de botellas en otra ubicación. [[K6 s. 293]]'
    },
    {
      "t": 'El límite duro de flujo de la bomba puede superarse confirmando el aviso.',
      "d": false,
      "n": 'El límite duro restringe el flujo máximo permitido según los datos de la biblioteca de fármacos. [[K6 s. 294]]'
    },
    {
      "t": 'Para que el ingeniero clínico pueda evaluar la avería, se comunican las circunstancias en que apareció.',
      "d": true,
      "n": 'Los detalles de la avería se transmiten a ingeniería clínica mediante el formulario o el sistema de notificación adecuado. [[K6 s. 291]]'
    },
    {
      "t": 'Impartir formación sobre el uso de un dispositivo sustituye a la evaluación de la competencia.',
      "d": false,
      "n": 'Tras formar al personal, un instructor competente evalúa si el personal sabe utilizar el dispositivo correctamente. [[K6 s. 292]]'
    }
  ]
};
VERI.sorular['fk17-2'] = {
  "no": 2,
  "kok": 'Interpretación de los resultados de medición',
  "kagit": 'Paper A · Física, Capítulo 17',
  "kaynak": "[[K6 s. 295–296]]",
  "onermeler": [
    {
      "t": 'Cuando las mediciones repetidas están próximas entre sí, su media puede estar lejos del valor de referencia.',
      "d": true,
      "n": 'Una dispersión pequeña indica alta precisión, que puede ir acompañada de un error sistemático. [[K6 s. 295]]'
    },
    {
      "t": 'Un fotodetector que percibe la luz ambiental puede mostrar deriva del cero.',
      "d": true,
      "n": 'La luz ambiental puede producir una diferencia constante en la salida, independiente de la entrada. [[K6 s. 296]]'
    },
    {
      "t": 'En la deriva de sensibilidad, el error absoluto es independiente de la magnitud de la entrada.',
      "d": false,
      "n": 'El error que produce la deriva de sensibilidad es proporcional a la magnitud de la entrada. [[K6 s. 296]]'
    },
    {
      "t": 'Para calibrar un sensor de gas puede usarse una mezcla de concentración de CO₂ conocida.',
      "d": true,
      "n": 'La mezcla de referencia del libro contiene exactamente un 5% de CO₂. [[K6 s. 296]]'
    },
    {
      "t": 'No se espera que en un mismo sensor coincidan la deriva del cero y la deriva de sensibilidad.',
      "d": false,
      "n": 'Las dos derivas aparecen con frecuencia juntas. [[K6 s. 296]]'
    }
  ]
};
VERI.sorular['fk17-3'] = {
  "no": 3,
  "kok": 'Descontaminación y reutilización',
  "kagit": 'Paper A · Física, Capítulo 17',
  "kaynak": "[[K6 s. 297–300]]",
  "onermeler": [
    {
      "t": 'La limpieza por sí sola satisface los requisitos mínimos de reprocesamiento de un endoscopio que entra en contacto con la mucosa.',
      "d": false,
      "n": 'Para un endoscopio semicrítico se necesita, tras la limpieza, al menos una desinfección de alto nivel. [[K6 s. 297]]'
    },
    {
      "t": 'La ebullición no garantiza la destrucción de todos los microorganismos.',
      "d": true,
      "n": 'Por ello el libro no considera la ebullición un método de esterilización. [[K6 s. 298]]'
    },
    {
      "t": 'Una jeringa esterilizada con rayos gamma no se vuelve radiactiva.',
      "d": true,
      "n": 'El material irradiado no se vuelve radiactivo; la necesidad de protección surge de la fuente, que emite radiación de forma continua. [[K6 s. 299]]'
    },
    {
      "t": 'La marca de uso múltiple en un solo paciente permite varios procedimientos en el mismo paciente.',
      "d": true,
      "n": 'Esta marca limita la reutilización al mismo paciente. [[K6 s. 300]]'
    },
    {
      "t": 'Los priones son resistentes a la mayoría de los procesos de esterilización.',
      "d": true,
      "n": 'El libro considera que los priones resisten la mayoría de los procesos de esterilización; además, su pequeño tamaño les permite alojarse en las microcavidades del acero inoxidable. [[K6 s. 299]]'
    }
  ]
};

SAYFALAR['dersler/fizik/17'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 17',
  baslik: 'Gestión de equipos: calibración, limpieza y esterilización',
  lede: 'El uso seguro de un dispositivo, desde la decisión de compra hasta el último uso, depende del mantenimiento, de la fiabilidad de las mediciones y del control de la infección. [[K6 s. 290–292]] [[K6 s. 296–300]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección"><button type="button" data-scroll="fk17-yonetim">Vida útil de un dispositivo</button>
<button type="button" data-scroll="fk17-guvenlik">¿Cómo llega un solo fallo al paciente?</button>
<button type="button" data-scroll="fk17-kalibrasyon">Calibración y error de medición</button>
<button type="button" data-scroll="fk17-temizlik">Descontaminación según el lugar de contacto</button>
<button type="button" data-scroll="fk17-sterilizasyon">Elegir el método de esterilización</button>
<button type="button" data-scroll="fk17-ambalaj">Reutilización y marcas del envase</button>
<button type="button" data-scroll="fk17-p1">Part I</button>
<button type="button" data-scroll="fk17-p2">Part II</button>
<button type="button" data-scroll="fk17-ozet">Resumen</button></nav>
<section class="wrap blk ders-sec" id="fk17-yonetim">
<h2>Vida útil de un dispositivo</h2><p class="intro">La buena gestión de los equipos garantiza un uso seguro y fiable del dispositivo durante todo su ciclo de vida, desde la compra hasta la baja. [[K6 s. 290]]</p>
<div class="viz"><div class="viz-head"><h3>De la avería a la reutilización</h3></div><div data-viz="fk17_ariza"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Antes, los anestesiólogos probaban los montajes nuevos en la sala de anestesia o en el quirófano. [[K6 s. 290]] Algunos de los sistemas respiratorios que se usan hoy surgieron así. [[K6 s. 290]] Con el peso creciente de los protocolos y de las responsabilidades legales, el desarrollo pasó en gran medida a los departamentos de investigación de la industria. [[K6 s. 290]]</p>
<h3>De la compra al servicio</h3><ul>
<li><b>Estandarización.</b> A medida que aumenta el uso de dispositivos en anestesia y otras áreas, los hospitales grandes pueden convocar un concurso para adquirir, por ejemplo, bombas de jeringa de un único tipo. [[K6 s. 290]] Trabajar con el mismo tipo de dispositivo puede facilitar la formación y el mantenimiento, y aportar ventajas de seguridad y de coste. [[K6 s. 290]]</li>
<li><b>Pliego de condiciones y prueba.</b> Defina las características deseadas, solicite a los fabricantes los dispositivos candidatos y pruebe los dispositivos preseleccionados con criterios fijados de antemano. [[K6 s. 292]] Compare la frecuencia y la naturaleza del mantenimiento, las revisiones técnicas y la calibración. [[K6 s. 292]]</li>
<li><b>Coste real.</b> Valore el precio junto con el rendimiento. [[K6 s. 292]] Tenga en cuenta la vida útil, los gastos de funcionamiento, los consumibles propios del dispositivo, la disponibilidad de repuestos, equipos de sustitución y consumibles. [[K6 s. 292]] El objetivo es obtener el mejor dispositivo clínico en condiciones económicas adecuadas para la institución. [[K6 s. 292]]</li>
<li><b>Autorización y competencia.</b> Las normas locales deben ajustarse a los protocolos nacionales o internacionales. [[K6 s. 290]] El protocolo establece quién puede usar el dispositivo, cuándo y cómo. [[K6 s. 291]] Un instructor competente enseña y evalúa la práctica. [[K6 s. 292]] Se registra quién recibe la formación, esta se documenta y se actualiza y revisa a intervalos adecuados. [[K6 s. 292]]</li></ul>
<h3>Seguimiento durante el servicio</h3><ul>
<li><b>Mantenimiento preventivo.</b> Ingeniería clínica o, en los dispositivos complejos o críticos, el fabricante realiza revisiones periódicas. [[K6 s. 291]] Se asigna al dispositivo un número de identificación, se registran las revisiones y, si ha pasado la fecha de mantenimiento, se retira el dispositivo del servicio hasta completar la revisión. [[K6 s. 291]] Un mantenimiento deficiente aumenta el riesgo de avería, de que el dispositivo no esté disponible cuando se necesita y de daño al paciente o al personal. [[K6 s. 291]]</li>
<li><b>Seguridad eléctrica.</b> Durante la revisión rutinaria, el servicio de ingeniería clínica o el fabricante comprueba la seguridad eléctrica. [[K6 s. 291]] El libro pone como ejemplo en el Reino Unido la normativa sobre suministro y uso de equipos de trabajo (1988) y la Ley de Salud y Seguridad en el Trabajo (1974). [[K6 s. 291]] Este ámbito incluye también los aparatos eléctricos no clínicos, como el hervidor de la sala del personal. [[K6 s. 291]]</li>
<li><b>Calibración.</b> En algunos dispositivos basta con calibrarlos durante la revisión rutinaria; en otros, el personal clínico puede tener que calibrar a diario o antes de cada uso. [[K6 s. 291]] La frecuencia la determinan las instrucciones del fabricante y el protocolo local. [[K6 s. 300]]</li>
<li><b>Seguridad de los datos.</b> De cada dispositivo se evalúa cómo se gestionan los datos que genera, cómo se protege el acceso y cómo se garantiza la integridad de los datos. [[K6 s. 292]] Debe protegerse la confidencialidad del paciente. [[K6 s. 292]]</li>
<li><b>Alertas y retiradas.</b> El responsable de seguridad de productos sanitarios de la institución (MDSO, por sus siglas en inglés) apoya el uso seguro y mantiene el contacto con los organismos reguladores. [[K6 s. 292]] Organismos como la MHRA (agencia reguladora de medicamentos y productos sanitarios) y el MIMS (índice mensual de especialidades médicas) comunican a clínicos e ingenieros los posibles problemas y los dispositivos retirados. [[K6 s. 292]]</li></ul>
<p><b>Al final de la vida útil</b>, como la probabilidad de avería puede aumentar y la fiabilidad disminuir, es preferible retirar definitivamente del servicio los dispositivos que hayan superado la vida útil prevista en el diseño. [[K6 s. 292]] En la eliminación se cumplen las normas medioambientales y de descontaminación. [[K6 s. 292]] Puede ser posible el reciclaje o la reutilización en otro país. [[K6 s. 292]] Si el dispositivo se va a reutilizar, deben tomarse las medidas adecuadas para los datos almacenados en él. [[K6 s. 292]]</p>
<h3>Distinga los dos registros</h3><p><b>El registro del dispositivo</b> sirve para seguir su historial de revisiones y averías. [[K6 s. 291]] <b>El registro de formación</b>, en cambio, muestra qué personas han recibido formación sobre ese dispositivo. [[K6 s. 292]] El primero informa sobre el estado técnico del dispositivo y el segundo sobre la preparación del personal que va a utilizarlo. [[K6 s. 291–292]] Aunque se estandarice el tipo de dispositivo, hace falta que un instructor competente enseñe el uso y evalúe al personal. [[K6 s. 290–292]]</p>
<h3>Tres decisiones a partir del historial de mantenimiento</h3><dl class="fk17-vaka">
<dt>Se lee el número de identificación de la bomba y la fecha de mantenimiento está vencida. ¿Basta con probar que funciona?</dt>
<dd>La decisión no depende de que el dispositivo funcione en ese momento. [[K6 s. 291]] Ingeniería clínica o el fabricante correspondiente debe completar el mantenimiento programado. [[K6 s. 291]] El número de identificación del dispositivo y el registro de mantenimiento permiten saber qué bomba ha pasado el mantenimiento. [[K6 s. 291]]</dd>
<dt>La enfermera notificó la avería solo como «la bomba no funcionó». ¿Qué debe añadirse al aviso?</dt>
<dd>Para que el ingeniero pueda evaluar el problema, deben registrarse las circunstancias en que apareció la avería y los detalles pertinentes. [[K6 s. 291]] La notificación no sustituye a la retirada del dispositivo del servicio. [[K6 s. 291]] El envío al fabricante y la baja también son desenlaces posibles. [[K6 s. 291]]</dd>
<dt>Un proveedor propuso un precio de compra bajo. ¿Con qué criterio compara las ofertas?</dt>
<dd>Pruebe con los mismos criterios las características clínicas deseadas de los dispositivos preseleccionados. [[K6 s. 292]] En cada oferta valore no solo el precio de compra, sino también los costes de consumibles y mantenimiento durante toda la vida útil del dispositivo. [[K6 s. 292]] La disponibilidad de la pieza o del dispositivo sustitutivo también forma parte de la elección. [[K6 s. 292]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-guvenlik">
<h2>¿Cómo llega un solo fallo al paciente?</h2><p class="intro">Si se estropea el sensor de presión de una bomba de infusión, que la infusión continúe puede causar una lesión por extravasación, y que se detenga puede provocar consciencia intraoperatoria si el anestesiólogo no lo advierte. [[K6 s. 293]]</p>
<div class="viz"><div class="viz-head"><h3>Intente superar el límite de flujo de la bomba</h3></div><div data-viz="fk17_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Un sistema cuya avería puede causar lesiones o la muerte es crítico para la seguridad. [[K6 s. 293]] A este grupo pertenece la mayoría de los dispositivos hospitalarios, sobre todo los de anestesia y cuidados intensivos. [[K6 s. 293]] El diseño persigue tanto evitar el fallo grave como, cuando se produce, llevar el sistema a un estado que minimice el daño. [[K6 s. 293]]</p>
<h3>Dos preguntas distintas sobre la fuente de oxígeno</h3><ol>
<li><b>Si el depósito se vacía, ¿quién lo advierte?</b> El oxígeno hospitalario suele proceder de un evaporador aislado al vacío (VIE, por sus siglas en inglés). [[K6 s. 293]] Si falla el dispositivo que pesa el oxígeno restante, puede pasar inadvertido un depósito vacío y poner en peligro la vida de los pacientes. [[K6 s. 293]] Vigilar la cantidad con dos dispositivos independientes es un ejemplo de redundancia múltiple que protege un sistema crítico. [[K6 s. 293]]</li>
<li><b>Si el evaporador no funciona, ¿de dónde viene el gas?</b> Aunque los dos medidores estén intactos, la fuente misma sigue siendo un punto único de fallo. [[K6 s. 293]] La mayoría de los hospitales disponen, en otra ubicación física, de un colector independiente conectado a botellas de oxígeno. [[K6 s. 293]]</li></ol>
<p>Tener dos laringoscopios en el carro de vía aérea y que un avión despegue con dos pilotos son ejemplos del mismo principio de redundancia. [[K6 s. 293]] Los aviones, los automóviles, los ascensores y los semáforos también son sistemas cuya avería puede poner en peligro vidas humanas. [[K6 s. 293–294]] Entre los ejemplos clínicos figuran el desfibrilador, la bomba de infusión, el aparato de anestesia, la válvula cardiaca y el ventilador. [[K6 s. 294]]</p>
<p><b>Al evaluar un diseño o un uso</b>, pregúntese cuál es la consecuencia de la avería, qué forma de fallo causaría el menor daño y cuál es el margen de seguridad. [[K6 s. 293]] Al evaluar la fiabilidad, considere conjuntamente la función, el material, la calidad de fabricación y los consumibles. [[K6 s. 293]]</p>
<div class="viz"><div class="viz-head"><h3>Elija la avería en la fuente de oxígeno</h3></div><div data-viz="fk17_oksijen"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>¿Qué daño es más probable en una avería?</b> En el ejemplo del sensor de presión, que la bomba siga funcionando o que se detenga por sí sola tiene consecuencias clínicas distintas. [[K6 s. 293]] El diseñador debe pensar qué desenlace sería menos perjudicial para el paciente, y el usuario, cómo le afectaría una avería del dispositivo. [[K6 s. 293]] Aquí el riesgo de consciencia intraoperatoria depende de que el anestesiólogo no advierta que la infusión se ha detenido. [[K6 s. 293]]</p>
<h3>¿Qué errores cubren la redundancia y los límites?</h3><dl class="fk17-vaka">
<dt>Independencia del equipo de respaldo</dt><dd>Un fallo en el dispositivo que pesa el depósito puede llevar a evaluar mal la cantidad restante y a que el oxígeno se agote sin aviso. [[K6 s. 293]] La función del segundo medidor es evitar que esta información dependa de un único dispositivo. [[K6 s. 293]] Pero si el peligro procede del propio evaporador, el medidor de respaldo no puede suministrar oxígeno. [[K6 s. 293]] Entonces la seguridad se apoya en el colector de botellas situado en otro lugar. [[K6 s. 293]]</dd>
<dt>Qué decisión deja al usuario el software de la bomba</dt><dd>La biblioteca de fármacos de la bomba define la velocidad de flujo máxima para el límite duro, y el software impide superar ese valor. [[K6 s. 294]] En el límite blando, en cambio, el usuario puede confirmar el aviso y continuar para elegir un flujo por encima del límite. [[K6 s. 294]] Estos dos límites ayudan a definir el intervalo de funcionamiento de la bomba. [[K6 s. 294]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-kalibrasyon">
<h2>Calibración y error de medición</h2><p class="intro">Al medir repetidamente una misma magnitud respondemos a dos preguntas distintas. [[K6 s. 295]] ¿Cuán cerca de la referencia está la media y cuán cerca están las mediciones entre sí? [[K6 s. 295]]</p>
<div class="viz"><div class="viz-head"><h3>Exactitud y precisión en la diana del arquero</h3></div><div data-viz="fk17_hedef"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>La exactitud</b> refleja el error sistemático. [[K6 s. 295]] Si la media de las mediciones repetidas está cerca del valor real, la medición es exacta aunque las mediciones individuales se repartan por un intervalo amplio. [[K6 s. 295]] El valor real se conoce de antemano o se determina con un método de referencia. [[K6 s. 295]] <b>La precisión</b> refleja el error aleatorio. [[K6 s. 295]] Que las flechas se agrupen muy juntas pero lejos del centro de la diana corresponde a una medición de precisión alta y exactitud baja. [[K6 s. 295]]</p>
<h3>¿Cómo se comporta el error cuando cambia la entrada?</h3><div class="viz fk17-kayma"><div data-viz="fk17_kayma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La línea discontinua muestra la respuesta de referencia y la continua, la respuesta desplazada. [[K6 s. 296]] Los ejes y el control deslizante sirven para una comparación cualitativa.</p></div>
<ul><li><b>Deriva de sensibilidad.</b> A medida que la entrada aumenta, el error crece en proporción a ella. [[K6 s. 296]] Por ejemplo, puede cambiar la tensión de alimentación de un circuito en puente que contiene un termistor. [[K6 s. 296]] El libro señala que esta deriva reduce la exactitud y la precisión a lo largo del intervalo de medición. [[K6 s. 296]]</li>
<li><b>Deriva del cero.</b> Si, por ejemplo, un fotodetector capta la luz ambiental, la salida puede desplazarse en la misma cantidad para todos los valores de entrada. [[K6 s. 296]] En este caso solo disminuye la exactitud. [[K6 s. 296]] Las derivas del cero y de sensibilidad aparecen con frecuencia juntas. [[K6 s. 296]]</li></ul>
<p><b>Ajuste con una referencia.</b> La calibración ajusta el sistema de medición a estos cambios. [[K6 s. 296]] Por ejemplo, se expone el sensor de gas a una mezcla que contiene exactamente un 5% de CO₂. [[K6 s. 296]] En la mayoría de los dispositivos, esta medición hecha en modo de calibración corrige el procesamiento de señal que luego se usa para calcular los valores desconocidos. [[K6 s. 296]]</p>
<p>En algunos sensores, la medición no se ve afectada por cambios físicos durante su vida útil y puede bastar una única calibración en fabricación. [[K6 s. 296]] El libro cita como ejemplos la sonda del pulsioxímetro y el transductor de presión de un solo uso. [[K6 s. 296]] Lo más frecuente es que las propiedades del sensor cambien con el tiempo. [[K6 s. 296]]</p>
<h3>Lea la medición</h3><dl class="fk17-vaka">
<dt>Las lecturas de una misma mezcla de gas están muy próximas entre sí. ¿Qué indica por sí sola esta observación?</dt>
<dd>Unos resultados próximos sugieren que el error aleatorio de las mediciones repetidas es pequeño. [[K6 s. 295]] Para evaluar la exactitud hay que comparar la media con el valor de la mezcla de concentración conocida. [[K6 s. 295–296]] Incluso con lecturas muy próximas entre sí, la media puede quedar lejos del valor de referencia. [[K6 s. 295]]</dd>
<dt>Cuando la entrada medida aumenta, el error también aumenta. ¿Qué mira en el gráfico?</dt>
<dd>Observe la distancia vertical entre las respuestas de referencia y del sensor para una misma entrada. [[K6 s. 296]] En la deriva de sensibilidad cambia la pendiente de la respuesta y la diferencia depende de la magnitud de la entrada. [[K6 s. 296]] En la deriva del cero hay una diferencia desde el origen y aumentar la entrada no la modifica. [[K6 s. 296]] Cuando se ven ambos cambios a la vez, a la desviación inicial se suma un cambio de pendiente. [[K6 s. 296]]</dd>
<dt>¿Qué cambia después de medir la referencia en modo de calibración?</dt>
<dd>La medición de la concentración conocida proporciona un valor de referencia al dispositivo. [[K6 s. 296]] Al informar de la concentración desconocida en las mediciones posteriores, el dispositivo procesa la señal teniendo en cuenta esa calibración. [[K6 s. 296]] Que baste o no el ajuste hecho en fabricación depende de si las propiedades del sensor cambian durante su vida útil. [[K6 s. 296]]</dd></dl>
<div class="note plain"><b>Nota del Atlas.</b> El libro afirma que la deriva de sensibilidad reduce también la precisión. [[K6 s. 296]] En rigor, un error de pendiente que permanece constante con una entrada fija no tiene por qué aumentar por sí solo la dispersión de las lecturas repetidas.</div>
</section>
<section class="wrap blk ders-sec" id="fk17-temizlik">
<h2>Descontaminación según el lugar de contacto</h2><p class="intro">En 1939, en Filadelfia, Earl Spaulding propuso clasificar el material reutilizable según su lugar de contacto. [[K6 s. 296]] La FDA también utiliza estos criterios, que él desarrolló más tarde. [[K6 s. 296]]</p>
<table class="tbl"><thead><tr><th scope="col">Contacto y clase</th><th scope="col">Procesamiento mínimo</th><th scope="col">Si es necesario</th></tr></thead><tbody><tr><td>Piel íntegra · no crítico</td><td>Limpieza</td><td>Desinfección de bajo nivel [[K6 s. 297]]</td></tr><tr><td>Mucosa · semicrítico</td><td>Limpieza, seguida de desinfección de alto nivel</td><td>Esterilización [[K6 s. 297]]</td></tr><tr><td>Cavidad estéril · crítico</td><td>Limpieza, seguida de esterilización [[K6 s. 297]]</td><td>—</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>¿Dónde contacta el instrumento con el paciente?</h3></div><div data-viz="fk17_temas"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Material no crítico.</b> Contacta con piel íntegra y no con mucosa. [[K6 s. 297]] Como la piel constituye una barrera eficaz frente a la mayoría de los microorganismos, la esterilidad no es imprescindible. [[K6 s. 297]] En este grupo están el manguito de tensión arterial, la ayuda para caminar y la bomba de analgesia controlada por el paciente que se usan en la atención al paciente. [[K6 s. 297]] Las superficies ambientales, como las barandillas de la cama, el suelo y la carcasa de los dispositivos, pueden ser un eslabón en la cadena de transmisión secundaria. [[K6 s. 297]]</li>
<li><b>Material semicrítico.</b> Los instrumentos que contactan con la mucosa, como el endoscopio, se limpian y a continuación se someten a desinfección de alto nivel. [[K6 s. 297]] En algunos casos también puede hacer falta esterilización. [[K6 s. 297]]</li>
<li><b>Material crítico.</b> En los instrumentos quirúrgicos y los implantes que perforan la piel o entran en una cavidad corporal estéril, cualquier microorganismo supone un riesgo elevado de transmisión. [[K6 s. 297]] El instrumento crítico que se vaya a reutilizar se limpia y se esteriliza entre un uso y otro. [[K6 s. 297]]</li></ul>
<h3>¿Qué elimina la limpieza y qué mata la desinfección?</h3>
<p><b>La limpieza</b> es la eliminación de toda materia extraña. [[K6 s. 297]] Suelen usarse conjuntamente agua, detergente y acción mecánica. [[K6 s. 297]] Puede emplearse una lavadora de uso médico o un baño de ultrasonidos. [[K6 s. 297]] Para los instrumentos delicados o cuando no se dispone de lavado mecánico, se prefiere la limpieza manual. [[K6 s. 297–298]]</p>
<p><b>La desinfección</b> pretende destruir los patógenos y mata la mayoría de los microorganismos. [[K6 s. 297–298]] El alcance de su acción depende del nivel utilizado. [[K6 s. 298]]</p>
<ul><li><b>Bajo nivel.</b> Es eficaz frente a las bacterias vegetativas, excepto el agente de la tuberculosis, y frente a algunos hongos y virus; no mata las endosporas. [[K6 s. 298]] Los ejemplos del libro son la clorhexidina, el alcohol al 70% y el hipoclorito de sodio. [[K6 s. 298]]</li>
<li><b>Alto nivel.</b> Mata las bacterias vegetativas, los hongos y los virus, pero no elimina todas las endosporas. [[K6 s. 298]] Un contacto suficientemente largo puede lograr la esterilización. [[K6 s. 298]] El glutaraldehído y el ácido peracético son ejemplos de este grupo. [[K6 s. 298]]</li></ul>
<h3>Prepare tres materiales para reutilizarlos</h3><dl class="fk17-vaka">
<dt>¿Pueden el manguito de tensión arterial y la barandilla de la cama estar en el mismo grupo?</dt><dd>El manguito toca la piel íntegra del paciente y es material de atención al paciente. [[K6 s. 297]] La barandilla, en cambio, es una superficie ambiental y puede mediar en la transmisión secundaria. [[K6 s. 297]] Ambos pertenecen al grupo no crítico, deben limpiarse y, según el caso, puede añadirse desinfección de bajo nivel. [[K6 s. 297]]</dd>
<dt>Se lavó el endoscopio que toca la mucosa en la exploración. ¿Está completo el procesamiento mínimo?</dt><dd>El lavado elimina la materia extraña. [[K6 s. 297]] Como el endoscopio contacta con la mucosa, tras la limpieza hace falta desinfección de alto nivel. [[K6 s. 297]] En este nivel se destruyen hongos y virus, pero algunas endosporas pueden seguir vivas. [[K6 s. 298]]</dd>
<dt>El instrumento quirúrgico entrará en una cavidad estéril en el siguiente procedimiento. ¿Qué paso cambia?</dt><dd>La limpieza sigue siendo el primer paso. [[K6 s. 297]] A continuación hace falta esterilización, porque en el material crítico incluso un solo microorganismo que permanezca supone un riesgo elevado de transmitir una infección. [[K6 s. 297]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-sterilizasyon">
<h2>Elegir el método de esterilización</h2><p class="intro">La esterilización destruye todas las formas de vida microbiana, incluidas bacterias, virus, esporas y hongos. [[K6 s. 298]] La ebullición y el paso por la llama no cumplen esta definición porque no matan todos los microorganismos. [[K6 s. 298]]</p>
<div class="viz"><div class="viz-head"><h3>Localice el agua, el vapor y la cámara cerrada en el corte del autoclave</h3></div><div data-viz="fk17_otoklav"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Vapor a presión.</b> En el autoclave, el agua que hierve en un sistema cerrado produce vapor a unos 137 °C con una presión de unos 35 psi (241 kPa). [[K6 s. 298]] Este método, eficaz, barato y no tóxico, no es adecuado para polvos, pomadas, aceites ni dispositivos sensibles al calor o a la humedad. [[K6 s. 298]]</li>
<li><b>Aire caliente seco.</b> En el horno se alcanzan 140–180 °C y el proceso puede durar hasta 3 h. [[K6 s. 298]] Puede usarse para polvos, aceites y vidrio, y no acelera la oxidación ni la corrosión. [[K6 s. 298]] El proceso es largo y la alta temperatura puede dañar algunos dispositivos. [[K6 s. 298]]</li>
<li><b>Gas.</b> El libro enumera bajo este epígrafe el óxido de etileno (OE) y el plasma de gas de peróxido de hidrógeno. [[K6 s. 298]] El OE, muy usado en la industria, puede aplicarse a 50–60 °C sin dañar el caucho ni los plásticos. [[K6 s. 298]] Como el OE es muy tóxico y explosivo, tras el proceso debe realizarse la desgasificación. [[K6 s. 298]] Completar el proceso puede llevar días. [[K6 s. 298]]</li>
<li><b>Rayos gamma.</b> Las jeringas, agujas y equipos intravenosos de un solo uso se esterilizan con frecuencia con rayos gamma. [[K6 s. 299]] El material no se vuelve radiactivo, pero se necesita un blindaje potente para proteger al personal. [[K6 s. 299]] El radioisótopo que hay que almacenar, generalmente cobalto-60, emite rayos gamma de forma continua y no puede apagarse. [[K6 s. 299]]</li></ul>
<h3>¿Por qué se tratan aparte los priones?</h3><p>Los priones son pequeñas proteínas que causan encefalopatías espongiformes transmisibles. [[K6 s. 299]] Dentro de este grupo, la variante de la enfermedad de Creutzfeldt–Jakob (vECJ) ha despertado especial preocupación. [[K6 s. 299]] Los priones son resistentes a la mayoría de los procesos de esterilización y, por su pequeño tamaño, pueden alojarse en las microcavidades de la superficie del acero inoxidable. [[K6 s. 299]]</p>
<p>Requieren especial atención los instrumentos reutilizables que contactan con el cerebro, la médula espinal y la parte posterior del ojo, donde la concentración de priones es máxima. [[K6 s. 299]] En las autopsias de pacientes fallecidos por vECJ también se han hallado niveles altos en las amígdalas, el apéndice, el bazo y los ganglios linfáticos gastrointestinales. [[K6 s. 299]] En cambio, que un estudio transversal de 63.007 muestras anónimas de amígdalas no detectara priones de vECJ sugiere que la enfermedad puede ser extremadamente rara en la población. [[K6 s. 299]]</p>
<p><b>Distinga el hallazgo en el tejido de la frecuencia en la población.</b> El hallazgo de autopsia muestra en qué tejidos de las personas fallecidas por la enfermedad puede haber niveles altos de priones. [[K6 s. 299]] El examen de muestras anónimas de amígdalas, en cambio, responde a la pregunta de con qué frecuencia podría encontrarse este hallazgo en la población. [[K6 s. 299]] Que una muestra amplia no dé resultados positivos se considera junto con la necesidad de prestar especial atención a los instrumentos reutilizables que contactan con tejidos de riesgo. [[K6 s. 299]]</p>
<h3>Empareje material y método</h3><dl class="fk17-vaka">
<dt>¿Qué método de calor puede plantearse para polvos o aceites?</dt><dd>El libro ofrece el aire caliente seco como opción para ambos materiales. [[K6 s. 298]] Aunque el vapor a presión es un método eficaz, no permite esterilizar con él polvos, aceites ni pomadas. [[K6 s. 298]] Cuando se elige el calor seco, hay que tener en cuenta la larga duración del proceso y que el equipo puede dañarse por el calor. [[K6 s. 298]]</dd>
<dt>Si se elige el OE para plástico y caucho, ¿por qué puede alargarse el proceso?</dt><dd>El OE puede esterilizar estos materiales sin deteriorarlos, pero al terminar la esterilización hace falta tiempo adicional para que el gas se disipe. [[K6 s. 298]] Desde el punto de vista de la seguridad, lo determinante es la elevada toxicidad y explosividad del gas. [[K6 s. 298]]</dd>
<dt>¿De qué debe protegerse el personal, del equipo intravenoso irradiado o de la fuente de radiación?</dt><dd>El equipo en sí no se vuelve radiactivo. [[K6 s. 299]] La necesidad de protección surge de que quienes realizan el proceso pueden quedar expuestos a los rayos gamma que emite la fuente. [[K6 s. 299]] Como la fuente no puede apagarse, se consideran conjuntamente el blindaje y el almacenamiento del radioisótopo. [[K6 s. 299]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-ambalaj">
<h2>Reutilización y marcas del envase</h2><p class="intro">Las precauciones universales parten de la premisa de que todo paciente puede ser fuente de infección. [[K6 s. 299]] El objetivo es evitar el contacto sin protección con sangre, otros líquidos corporales, piel no íntegra y mucosas, tanto entre el trabajador y el paciente como de un paciente a otro. [[K6 s. 299]]</p>
<table class="tbl"><thead><tr><th scope="col">Texto del envase</th><th scope="col">Significado</th></tr></thead><tbody><tr><td>Un solo paciente, uso múltiple</td><td>Varios procedimientos en el mismo paciente. [[K6 s. 300]]</td></tr><tr><td>No reutilizar</td><td>Un solo procedimiento en un paciente. [[K6 s. 300]]</td></tr><tr><td>Estéril</td><td>El dispositivo se ha sometido a esterilización. [[K6 s. 300]]</td></tr><tr><td>Fecha de caducidad</td><td>No se utiliza después de la fecha indicada. [[K6 s. 300]]</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Lea la etiqueta del envase</h3></div><div data-viz="fk17_ambalaj"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Este planteamiento ha aumentado la tendencia hacia el equipamiento de un solo uso. [[K6 s. 299]] Cuando hay que reutilizar instrumentos caros, como los endoscopios de fibra óptica y el instrumental quirúrgico especial, se presta especial atención al reprocesamiento. [[K6 s. 299]]</p>
<p><b>Distinga las dos fechas.</b> Debe indicarse cuándo se limpió, desinfectó o esterilizó el dispositivo. [[K6 s. 299]] También debe figurar una fecha de caducidad que señale hasta cuándo es válida la esterilización. [[K6 s. 299]]</p>
<h3>Cuatro decisiones distintas al leer el envase</h3><ul>
<li><b>Un nuevo procedimiento en el mismo paciente.</b> La expresión «un solo paciente, uso múltiple» permite usar el dispositivo en más de una intervención en el mismo paciente. [[K6 s. 300]] Esta autorización no es válida al pasar a otro paciente. [[K6 s. 300]]</li>
<li><b>Un solo procedimiento.</b> La marca «No reutilizar» indica un uso o un único procedimiento en un solo paciente. [[K6 s. 300]] Que vaya a hacerse una segunda intervención en el mismo paciente no convierte esta marca en autorización de uso múltiple. [[K6 s. 300]]</li>
<li><b>Esterilización realizada.</b> La marca «Estéril» indica que el dispositivo se ha sometido a un proceso de esterilización. [[K6 s. 300]] La autorización de reutilización tiene otro significado en el envase. [[K6 s. 300]]</li>
<li><b>Plazo de uso.</b> La marca de caducidad indica que el dispositivo no debe usarse después de la fecha señalada. [[K6 s. 300]] En el material reprocesado, lea juntas la fecha del proceso y la fecha que indica el plazo de validez de la esterilización. [[K6 s. 299]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk17-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="fk17-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk17-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk17-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk17-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Duda de la fiabilidad de la medición de CO₂ del analizador de gases del quirófano. ¿Con qué referencia comprobaría el dispositivo? ¿Cómo interpretaría las diferencias entre las mediciones y qué haría si sospechara una avería?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Empiece con una concentración conocida. [[K6 s. 296]] En el ejemplo del libro, el gas de referencia contiene exactamente un 5% de CO₂. [[K6 s. 296]]</li><li>Compare la media de las mediciones repetidas con la referencia, y las mediciones individuales entre sí. [[K6 s. 295]]</li><li>Un error que permanece constante cuando cambia la entrada sugiere deriva del cero; un error que varía en proporción a la entrada, deriva de sensibilidad. [[K6 s. 296]]</li><li>Retire de inmediato el dispositivo averiado, registre las circunstancias y comuníquelas a ingeniería clínica. [[K6 s. 291]] Sin completar la reparación y la revisión de ingeniería, el dispositivo no puede volver a utilizarse. [[K6 s. 291]]</li></ol>
<div class="note plain"><b>Dibuje.</b> Dibuje la respuesta de referencia con la entrada en el eje horizontal y la salida en el vertical. Muestre la deriva del cero con un desplazamiento paralelo y la deriva de sensibilidad con un cambio de pendiente. [[K6 s. 296]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>En un depósito de oxígeno con dos medidores de cantidad independientes, ¿qué punto único de fallo queda?</li><li>¿En qué se distingue el límite blando del límite duro en una bomba de infusión?</li><li>Para un endoscopio que contacta con la mucosa, ¿cuál es el procesamiento mínimo tras la limpieza?</li></ul></section>
<section class="wrap blk ders-sec" id="fk17-ozet"><h2>Resumen</h2><ul class="ozet"><li>La fecha de revisión, las circunstancias de la avería y la competencia del personal deben poder rastrearse. [[K6 s. 291–292]]</li><li>Al buscar el punto único de fallo, piense en que pueden fallar tanto la medición como la fuente. [[K6 s. 293]]</li><li>En la calibración se usa una entrada conocida; las derivas del cero y de sensibilidad pueden coexistir. [[K6 s. 296]]</li><li>El contacto con piel íntegra, mucosa y cavidad estéril determina el nivel mínimo de reprocesamiento. [[K6 s. 297]]</li><li>El vapor a presión, el OE y los rayos gamma son opciones de esterilización para materiales distintos. [[K6 s. 298–299]] [[K6 s. 301]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="17"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/16">← Medición del flujo sanguíneo: dilución de indicador, termodilución y Doppler</a><a href="#/dersler/fizik/18">Siguiente: fundamentos de la electricidad y puente de Wheatstone →</a></nav></section>`
};
