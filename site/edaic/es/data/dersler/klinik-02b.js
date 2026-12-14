VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02b-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Colocación y función de los dispositivos supraglóticos', kaynak: '[[K7 s. 580–587]]',
  onermeler: [
    {t:'La ML clásica ofrece, ante la regurgitación gástrica, una protección equivalente a la de un tubo traqueal con manguito.', d:false, n:'La ML ofrece una protección parcial frente a las secreciones faríngeas, pero el contenido gástrico regurgitado puede alcanzar la laringe. [[K7 s. 580–581]]'},
    {t:'Antes de colocar la ML clásica solo se lubrica la cara posterior del manguito.', d:true, n:'El borde anterior del manguito se aplana y el lubricante se limita a la cara posterior. [[K7 s. 583]]'},
    {t:'Por la ProSeal puede pasarse una sonda gástrica.', d:true, n:'La ProSeal permite introducir una sonda gástrica para descomprimir el estómago. [[K7 s. 585]]'},
    {t:'Con el Combitube colocado en el esófago, la ventilación se realiza por la luz corta y transparente.', d:false, n:'En esta posición, los orificios laterales de la luz azul larga dirigen el gas hacia la laringe. [[K7 s. 586]]'},
    {t:'El tubo King tiene dos líneas independientes para inflar los balones.', d:false, n:'La misma línea de inflado se abre tanto al balón hipofaríngeo como al esofágico. [[K7 s. 587]]'}
  ]
};
VERI.sorular['kl02b-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Tubo endotraqueal y manguito', kaynak: '[[K7 s. 588–590]]',
  onermeler: [
    {t:'El valor French es el triple del diámetro externo en milímetros.', d:true, n:'La escala French usa el diámetro externo, mientras que el número habitual del tubo, en milímetros, corresponde al diámetro interno. [[K7 s. 588]]'},
    {t:'El ojo de Murphy ofrece una vía alternativa para el gas cuando la abertura principal del tubo se apoya en la pared traqueal.', d:true, n:'El orificio adicional de la punta reduce la posibilidad de obstrucción total cuando la abertura principal se apoya en la pared o en la carina. [[K7 s. 588]]'},
    {t:'Un manguito de bajo volumen y alta presión reduce el riesgo de isquemia de la mucosa en intubaciones prolongadas.', d:false, n:'Con un manguito de alta presión, el daño isquémico de la mucosa es más frecuente. [[K7 s. 589]]'},
    {t:'La difusión de óxido nitroso puede aumentar la presión del manguito durante la anestesia.', d:true, n:'El óxido nitroso puede pasar de la mucosa traqueal al interior del manguito. [[K7 s. 589]]'},
    {t:'La luz de un tubo espiralado aplastado por una mordedura puede quedar cerrada de forma permanente.', d:true, n:'Un tubo espiralado deformado por una fuerza excesiva puede no recuperar la permeabilidad de su luz y debe sustituirse. [[K7 s. 589–590]]'}
  ]
};
VERI.sorular['kl02b-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Visualización indirecta de la glotis', kaynak: '[[K7 s. 592–598]]',
  onermeler: [
    {t:'La pala GlideScope de 60° descrita en el libro es adecuada para la laringoscopia directa.', d:false, n:'Esta angulación impide la visión directa y exige un estilete adaptado a la curva de la pala. [[K7 s. 595]]'},
    {t:'El Airtraq tiene un canal que dirige el tubo hacia la glotis.', d:true, n:'El tubo avanza por el canal guía del dispositivo bajo visión óptica. [[K7 s. 596]]'},
    {t:'En la videolaringoscopia, ver con claridad la glotis garantiza que el tubo pase con facilidad a la tráquea.', d:false, n:'Dirigir la punta del tubo hacia la glotis puede ser difícil aunque la abertura se vea por completo. [[K7 s. 593]]'},
    {t:'Para angular la punta del fibrobroncoscopio flexible se utilizan cables.', d:true, n:'Los cables de angulación cambian la dirección del tubo de inserción. [[K7 s. 598]]'},
    {t:'Con las palas adecuadas del sistema Storz DCI pueden lograrse tanto la visión directa como la indirecta.', d:true, n:'Las palas de videolaringoscopio que conservan su forma convencional permiten ambos métodos de visión. [[K7 s. 593]]'}
  ]
};

const KL02B_OKUMA = {
  lma: [
    'El conector estándar de 15 mm del extremo proximal del tubo de vía aérea de gran calibre une la mascarilla al circuito respiratorio. [[K7 s. 581]]',
    'El anillo que rodea la abertura de la mascarilla en la imagen es el manguito elíptico del extremo distal. [[K7 s. 581]] Cuando se infla en la hipofaringe, el manguito crea un sellado de baja presión alrededor de la entrada de la laringe. [[K7 s. 581]]',
    'El aire llega al manguito por una línea piloto independiente. [[K7 s. 581]]',
    'El gas pasa por el tubo de luz ancha hasta la abertura de la mascarilla y, desde allí, a la glotis y, por la tráquea, a los pulmones. [[K7 s. 580–581]]'
  ],
  yerlestir: [
    'Elija el tamaño según el paciente, compruebe que no haya fugas y desinfle el manguito por completo. [[K7 s. 582–583]] El borde anterior debe quedar orientado en sentido opuesto a la abertura, sin pliegues en la punta, y el lubricante se aplica solo en la cara posterior. [[K7 s. 582–583]]',
    'Asegure una anestesia suficiente y coloque al paciente en posición de olfateo: cuello en flexión y cabeza en extensión. [[K7 s. 582–583]] Mientras la otra mano sujeta el occipucio, el dedo medio puede empujar la mandíbula hacia abajo. [[K7 s. 582]]',
    'Presione la punta contra el paladar duro bajo visión directa y hágala avanzar hacia la hipofaringe siguiendo el paladar con el dedo índice. [[K7 s. 582–583]] La presión hacia delante mantiene la punta plana y evita que se enganche en la lengua. [[K7 s. 582]] No mantenga la boca abierta con la mascarilla ya dentro y oriente la línea negra longitudinal hacia el labio superior. [[K7 s. 582–583]]',
    'Retire los demás dedos y, con el antebrazo en ligera pronación, avance la mascarilla en un solo movimiento. [[K7 s. 582]] Sujete el tubo con la otra mano, retire el dedo índice y presione despacio hacia abajo hasta notar resistencia. [[K7 s. 582–583]]',
    'Infle el manguito con el volumen adecuado al tamaño elegido y fije el tubo a la piel de la cara con cinta adhesiva. [[K7 s. 581–583]] Mantenga la profundidad anestésica mientras posiciona al paciente. [[K7 s. 583]]',
    'La tos y la apertura de la boca a la orden pueden indicar la recuperación de los reflejos de la vía aérea. [[K7 s. 581]] Posponga la aspiración faríngea, el desinflado del manguito y la retirada de la mascarilla hasta que el paciente despierte. [[K7 s. 583]]'
  ],
  combi: [
    'El extremo distal se encuentra en el esófago con una probabilidad aproximada del 95%. [[K7 s. 586]] El gas administrado por el tubo azul largo sale por los orificios laterales hacia la laringe y el tubo transparente corto puede utilizarse para vaciar el estómago. [[K7 s. 586]]',
    'Si el extremo distal ha entrado en la tráquea, el extremo abierto del tubo transparente corto forma la vía hacia los pulmones. [[K7 s. 586]] En esta colocación, utilice la luz transparente para ventilar. [[K7 s. 586]]',
    'En el tubo King, el balón pequeño se sitúa en el esófago y el grande en la hipofaringe, y ambos se inflan por una sola línea. [[K7 s. 587]] El gas hacia los pulmones sale entre los dos balones, y el puerto de aspiración distal al balón esofágico permite vaciar el estómago. [[K7 s. 587]]',
    'Si, una vez inflados los balones, la ventilación es difícil, lo más probable es que el tubo haya avanzado demasiado. [[K7 s. 587]] Retire el dispositivo despacio hasta que mejore la distensibilidad. [[K7 s. 587]]'
  ],
  ett: [
    'La válvula impide que el aire se escape una vez inflado el manguito. [[K7 s. 589]]',
    'Observando el balón piloto solo se obtiene una valoración aproximada del inflado del manguito. [[K7 s. 589]]',
    'La línea fina discurre por la pared del tubo y une la válvula con el manguito. [[K7 s. 589]]',
    'El contacto del manguito con la tráquea limita la fuga del gas administrado a presión positiva y reduce la posibilidad de aspiración. [[K7 s. 589]]',
    'Aunque la abertura principal se apoye en la carina o en la tráquea, el ojo de Murphy ofrece una segunda abertura por la que puede pasar el gas. [[K7 s. 588]]',
    'El corte en bisel del extremo distal ayuda a ver las cuerdas vocales y a avanzar el tubo entre ellas. [[K7 s. 588]]'
  ],
  secim: [
    'Determine primero el resultado que se desea: cuando fracasan la ventilación con bolsa-mascarilla y la intubación traqueal, el objetivo es volver a llevar gas a los pulmones. [[K7 s. 580]] [[K7 s. 584]] Una vez colocada la ML, el manguito alrededor de la glotis puede lograrlo, y el interior del tubo puede usarse como vía de paso para un nuevo intento de intubación. [[K7 s. 581]] [[K7 s. 584]]',
    'Si el problema es que la mascarilla facial no se adapta a la cara, con la ML el sellado se logra en la entrada de la laringe y no en la cara. [[K7 s. 580–581]] Esta distinción importa en el paciente en el que la ventilación con mascarilla se dificulta por motivos como la barba. [[K7 s. 580]]',
    'Si el problema es el riesgo de regurgitación del contenido gástrico, distinga dos cuestiones: ¿es posible vaciar el estómago? y ¿hasta qué punto está la tráquea protegida de la aspiración? [[K7 s. 580–581]] Por la ProSeal puede pasarse una sonda gástrica, pero este canal no ofrece la protección frente a la aspiración que da un tubo traqueal con manguito. [[K7 s. 580]] [[K7 s. 585]]',
    'Si el problema es la presión necesaria para administrar gas a los pulmones, considere el efecto de una distensibilidad baja. [[K7 s. 584]] K7 cuenta entre las contraindicaciones relativas la distensibilidad baja que exige una presión inspiratoria pico superior a 30 cmH₂O. [[K7 s. 584]] Este valor es una magnitud distinta del volumen de aire que se introduce en el manguito de la ML. [[K7 s. 584]]'
  ],
  olcu: [
    'Para el recién nacido a término, el tubo oral recomendado en la tabla tiene un diámetro interno de 3,5 mm y una longitud de corte de 12 cm. [[K7 s. 589]] En las filas de adultos y de lactantes los valores se leen directamente, mientras que en la fila de niños ambas medidas se calculan con la edad. [[K7 s. 589]]',
    'En la fila de niños, para el diámetro interno se suma a 4 la cuarta parte de la edad y, para la longitud de corte, se suma a 12 la mitad de la edad. [[K7 s. 589]] Por ejemplo, con cinco años las ecuaciones dan 4 + 5/4 = 5,25 mm y 12 + 5/2 = 14,5 cm, respectivamente. [[K7 s. 589]] Son resultados matemáticos de las relaciones de la tabla. [[K7 s. 589]]',
    'Para la mujer adulta, la recomendación es un intervalo de 7,0–7,5 mm en lugar de un único diámetro interno, y la longitud de corte se da como 24 cm. [[K7 s. 589]] Al elegir dentro del intervalo se consideran a la vez la ventaja para el flujo de gas y la posibilidad de traumatismo de la vía aérea. [[K7 s. 588–589]]',
    'En la fila del varón adulto el intervalo del diámetro interno sube a 7,5–9,0 mm, pero la longitud de corte recomendada es la misma que en la mujer adulta. [[K7 s. 589]] Los 24 cm de las dos filas de adultos son la longitud de corte que el libro indica para el tubo oral. [[K7 s. 589]]'
  ],
  kaf: [
    'Un manguito que genera alta presión con un volumen pequeño se asocia a más daño isquémico en la mucosa traqueal. [[K7 s. 589]] Esta característica limita su uso en la intubación prolongada. [[K7 s. 589]]',
    'Con un manguito de alto volumen y baja presión el daño de la mucosa es menos frecuente y este es el tipo que más se utiliza. [[K7 s. 589]] El hecho de que el manguito contacte con una zona más amplia de mucosa puede aumentar el dolor de garganta, y su laxitud puede dificultar la colocación del tubo. [[K7 s. 589]] También puede aumentar el riesgo de aspiración y de extubación espontánea. [[K7 s. 589]]',
    'La presión del manguito depende del volumen de aire administrado, de la relación entre el diámetro del manguito y el de la tráquea, de la distensibilidad de la tráquea y del manguito y de la presión intratorácica. [[K7 s. 589]] Con la tos, la presión del manguito se eleva. [[K7 s. 589]]',
    'Durante la anestesia general, el óxido nitroso puede pasar de la mucosa traqueal al manguito y aumentar su presión. [[K7 s. 589]] Aunque no se añada más aire al manguito, la presión puede subir a lo largo de la anestesia. [[K7 s. 589]]'
  ],
  bleyd: [
    'La Macintosh es el diseño de pala curva más habitual en Norteamérica. [[K7 s. 590]]',
    'La Miller es el diseño de pala recta más habitual en Norteamérica. [[K7 s. 590]]'
  ],
  video: [
    'El sistema Storz DCI incluye palas Macintosh y Miller para videolaringoscopia en tamaños pediátrico y de adulto, y un estilete óptico de intubación opcional. [[K7 s. 593–594]] La forma convencional de la pala permite también la visión directa. [[K7 s. 593]]',
    'En el modelo portátil McGrath, la longitud de la pala puede ajustarse desde la de un niño de cinco años hasta la de un adulto. [[K7 s. 594]] Cuando la distancia entre la cabeza y la parte superior del tórax se acorta en la obesidad mórbida, separar la pala del mango puede facilitar la colocación. [[K7 s. 594]] Se entra por la línea media y las estructuras laríngeas se observan desde algo más lejos. [[K7 s. 594]]',
    'Las palas desechables pediátricas y de adulto del GlideScope se avanzan por la línea media hasta ver la glotis. [[K7 s. 595]] El ángulo de 60° del modelo del libro impide la visión directa. [[K7 s. 595]] Una vez reconocida la glotis en la pantalla, como el tubo también debe seguir una trayectoria curva, se utiliza un estilete adaptado a la forma de la pala. [[K7 s. 595]]',
    'El Airtraq es un dispositivo óptico desechable disponible en tamaños pediátrico y de adulto. [[K7 s. 596]] Con la pala avanzada por la línea media, el canal dirige el tubo hacia la glotis, y no acercar demasiado la punta a la glotis aumenta las posibilidades de éxito. [[K7 s. 596]]',
    'El estilete de intubación con vídeo se avanza con su propia luz y su propio sistema de imagen y, a continuación, se reconoce la glotis. [[K7 s. 597]] Frente a otras técnicas, puede generar menos movimiento en la columna cervical. [[K7 s. 597]]'
  ],
  bronkoskop: [
    'El haz incoherente de fibras lleva distalmente la luz procedente de una fuente externa o de la fuente del mango. [[K7 s. 597–598]]',
    'Una vez que la fuente de luz ha iluminado el campo distal, la vía que transporta al operador la imagen de ese campo es el haz coherente. [[K7 s. 597–598]] Este haz proporciona una imagen de alta resolución. [[K7 s. 598]] Cada uno de los dos haces del tubo de inserción contiene 10.000–15.000 fibras. [[K7 s. 597]]',
    'El canal independiente se utiliza para aspirar secreciones, administrar oxígeno y aplicar anestésico local. [[K7 s. 598]] Es difícil de limpiar, y una limpieza o esterilización insuficientes pueden favorecer la infección. [[K7 s. 598]]'
  ]
};
const kl02bSekil = (id, ad, not) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl02b_${id}">${KL02B_OKUMA[id].map(m=>'<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${not ? `<p class="viz-foot">${not}</p>` : ''}</div>`;
const KL02B_NAV = [['lma','Mascarilla laríngea'],['yer','Colocación y selección'],['combi','Combitube y King'],['ett','Tubos traqueales'],['bleyd','Visión directa'],['video','Videolaringoscopia'],['fob','Fibrobroncoscopio'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/klinik/02b'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 2 · Lección 02b',
  baslik:'Dispositivos supraglóticos, laringoscopios y videolaringoscopia',
  lede:'¿A través de qué luz administrará el aire? ¿Por qué puede que el tubo no avance aunque vea la glotis en la pantalla?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL02B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl02b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl02b-lma">
<h2>¿Dónde logra el sellado la mascarilla laríngea?</h2>
<p class="intro">El dispositivo supraglótico de vía aérea conecta el circuito respiratorio o la bolsa con un tubo que termina en la hipofaringe y dirige el gas hacia la glotis. [[K7 s. 580]]</p>
${kl02bSekil('lma','Del circuito a la entrada de la laringe')}
<p>Estos dispositivos pueden utilizarse durante la anestesia tanto en pacientes que respiran espontáneamente como en pacientes ventilados. [[K7 s. 580]] Cuando fracasan la ventilación con bolsa-mascarilla y la intubación, algunos pueden además proporcionar una vía de paso para el tubo endotraqueal (TET). [[K7 s. 580]]</p>
<p>Los mecanismos que limitan la fuga de gas por la boca varían según el modelo. [[K7 s. 580]] El hecho de que ocluyan el esófago en distinto grado reduce la distensión gástrica por gas, y en algunos modelos el contenido gástrico puede aspirarse por un puerto independiente. [[K7 s. 580]] Ninguno ofrece frente a la neumonitis por aspiración una protección equivalente a la de un TET con manguito correctamente colocado. [[K7 s. 580]]</p>
<h3>Las tres estructuras vecinas del manguito</h3>
<p>En la posición ideal, el límite superior de la mascarilla laríngea (ML) contacta con la base de la lengua, a ambos lados se sitúan los senos piriformes y en el límite inferior se halla el esfínter esofágico superior. [[K7 s. 581]] Si la abertura del esófago queda dentro del anillo del manguito, el estómago puede distenderse y puede producirse regurgitación. [[K7 s. 581]] La mascarilla impide en parte que las secreciones faríngeas alcancen la laringe. [[K7 s. 581]]</p>
<h3>¿Qué cambia según el modelo?</h3>
<ul><li>Por la <b>ProSeal</b> puede pasarse una sonda gástrica para descomprimir el estómago. [[K7 s. 585]]</li>
<li>La <b>i-gel</b> logra el sellado con una estructura de gel en lugar de un manguito inflable. [[K7 s. 585]]</li>
<li>La <b>Fastrach</b> está diseñada para facilitar el paso de un tubo endotraqueal a través de la mascarilla. [[K7 s. 585]]</li>
<li>La <b>CTrach</b> incorpora una cámara para facilitar el paso del tubo. [[K7 s. 585]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-yer">
<h2>Elección, colocación y retirada de la ML</h2>
<p class="intro">La ML se avanza a ciegas hacia la hipofaringe, pero al colocar la punta contra el paladar duro, en la entrada de la boca, es posible verla directamente. [[K7 s. 581–582]] Requiere una anestesia algo más profunda y mayor relajación muscular que la colocación de una cánula orofaríngea. [[K7 s. 581]]</p>
${kl02bSekil('yerlestir','De la preparación a la recuperación de los reflejos de la vía aérea','Corte sagital medio, con la parte anterior a la izquierda. Los pasos siguen el orden de la Tabla 19–2 y la Figura 19–14. [[K7 s. 582–583]]')}
<div class="viz"><div class="viz-head"><h3>Orientación de la punta de la ML hacia el paladar duro</h3></div><div data-viz="kl02b_yerlestir_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Tamaño del paciente y volumen del manguito</h3>
<table class="tbl kl02b-tablo"><thead><tr><th>Paciente y peso</th><th>Tamaño de la ML</th><th>Aire en el manguito</th></tr></thead><tbody>
${[['Lactante, &lt;6,5 kg','1','2–4 mL'],['Niño, 6,5–20 kg','2','Hasta 10 mL'],['Niño, 20–30 kg','2,5','Hasta 15 mL'],['Adulto pequeño, &gt;30 kg','3','Hasta 20 mL'],['Adulto de complexión media, &lt;70 kg','4','Hasta 30 mL'],['Adulto corpulento, &gt;70 kg','5','Hasta 30 mL']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c} [[K7 s. 584]]</td></tr>`).join('')}
</tbody></table>
<p>Tenga en cuenta primero tanto la complexión como el peso del paciente y, después, consulte el volumen del manguito del tamaño elegido. [[K7 s. 584]] Por ejemplo, para un adulto pequeño el volumen máximo del número 3 es de 20 mL, mientras que en los números 4 y 5 el volumen máximo es de 30 mL en ambos. [[K7 s. 584]]</p>
<p>Tras la colocación, las causas frecuentes de obstrucción son el plegamiento de la epiglotis hacia abajo y el laringoespasmo transitorio. [[K7 s. 583]] Las diferencias anatómicas pueden impedir que la mascarilla se asiente. [[K7 s. 581]] Cuando los intentos de corregir la posición no tienen éxito, la mayoría de los operadores prueban un tamaño mayor o menor. [[K7 s. 581]]</p>
<h3>Comparación con la mascarilla facial y con el tubo traqueal</h3>
<div class="cols"><div class="card"><h4>Al pasar de la mascarilla facial a la ML</h4>
<ul><li>Las manos quedan libres, a menudo resulta más fácil mantener abierta la vía aérea y se logra un mejor sellado en el paciente con barba. [[K7 s. 585]]</li>
<li>En la cirugía otorrinolaringológica obstaculiza menos el campo quirúrgico, y disminuyen los traumatismos del nervio facial y del ojo y la contaminación del quirófano por gases. [[K7 s. 585]]</li>
<li>Se gana protección frente a las secreciones, pero el procedimiento es más invasivo y aumenta la posibilidad de traumatismo de la vía aérea. [[K7 s. 585]]</li>
<li>Su uso exige una habilidad específica, una anestesia más profunda y cierto movimiento de la articulación temporomandibular. [[K7 s. 585]] El óxido nitroso puede pasar al manguito y en la selección de pacientes se tienen en cuenta las contraindicaciones. [[K7 s. 585]]</li></ul></div>
<div class="card"><h4>Frente a la intubación traqueal</h4>
<ul><li>La ML es menos invasiva, no requiere movimiento del cuello ni relajante muscular y puede ser útil en la intubación difícil. [[K7 s. 584–585]]</li>
<li>El traumatismo dental y laríngeo, el laringoespasmo y el broncoespasmo pueden ser menos frecuentes. [[K7 s. 584–585]] Desaparece el riesgo de intubación esofágica o endobronquial. [[K7 s. 585]]</li>
<li>La vía aérea está menos asegurada, la seguridad disminuye en decúbito prono y en posición de navaja, y se limita la presión positiva que puede aplicarse durante la ventilación. [[K7 s. 585]]</li>
<li>Pueden aumentar la fuga de gas y la contaminación ambiental, el estómago puede distenderse y aumenta el riesgo de aspiración de contenido gastrointestinal. [[K7 s. 585]]</li></ul></div></div>
<h3>Contraindicaciones relativas</h3>
<ul><li>Una patología faríngea, como un absceso, o una obstrucción faríngea. [[K7 s. 584]]</li>
<li>Situaciones que aumentan el riesgo de aspiración del contenido gástrico, como el embarazo y la hernia de hiato. [[K7 s. 584]]</li>
<li>Una distensibilidad (compliancia) pulmonar baja, como en la enfermedad restrictiva, que obligue a una presión inspiratoria pico superior a 30 cmH₂O. [[K7 s. 584]]</li></ul>

${kl02bSekil('secim','¿Qué problema clínico cambia la elección del dispositivo?','El único valor del libro en el manómetro es el umbral de 30 cmH₂O; la oscilación de la aguja es esquemática. [[K7 s. 584]]')}
<h3>Rescate y complicaciones</h3>
<p>Si no se puede ventilar al paciente con mascarilla o no se le puede intubar, su fácil colocación y la tasa de éxito comunicada del 95–99% hacen de la ML una opción temporal que puede salvar la vida. [[K7 s. 584]] Una vez que la mascarilla está colocada y el gas llega a los pulmones, utilizarla para la intubación constituye un paso aparte. [[K7 s. 580]] [[K7 s. 584]]</p>
<p>A través de la ML pueden pasarse un introductor elástico, un estilete de ventilación jet, un fibrobroncoscopio flexible o un TET de pequeño calibre (6,0 mm). [[K7 s. 584]] Algunos modelos admiten el paso de un tubo mayor, con o sin broncoscopio. [[K7 s. 584]] Si la vía aérea debe asegurarse con el paciente despierto, la ML puede colocarse con anestesia tópica y bloqueo bilateral del nervio laríngeo superior. [[K7 s. 584]]</p>
<ul><li><b>Una molestia frecuente</b> tras el uso de un dispositivo supraglótico es el dolor de garganta. [[K7 s. 585]]</li>
<li><b>Las lesiones nerviosas comunicadas</b> afectan a los nervios lingual, hipogloso y laríngeo recurrente. [[K7 s. 585]]</li>
<li><b>Las medidas que pueden reducir el riesgo</b> son elegir el tamaño adecuado, no sobreinflar el manguito, lubricar lo suficiente y mover la mandíbula con suavidad durante la colocación. [[K7 s. 585]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-combi">
<h2>La vía del gas en el Combitube y en el tubo King</h2>
<p class="intro">En el Combitube, la luz que debe elegirse para ventilar depende de si el extremo distal ha entrado en el esófago o en la tráquea. [[K7 s. 586]]</p>
${kl02bSekil('combi','Combitube y tubo King: ¿por qué orificio sale el gas?','Los dispositivos de las Figuras 19–15 y 19–16 están colocados en un corte sagital. [[K7 s. 585–587]]')}
<div class="viz"><div class="viz-head"><h3>Manguitos y salidas de gas del Combitube y del tubo King</h3></div><div data-viz="kl02b_combi_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El Combitube consta de dos tubos adyacentes, cada uno con su propio conector de 15 mm en el extremo proximal. [[K7 s. 585]] El extremo del tubo azul largo está cerrado, por lo que el gas sale por sus orificios laterales. [[K7 s. 585]] El extremo del tubo transparente corto está abierto y no tiene orificios laterales. [[K7 s. 585]]</p>
<p>El dispositivo suele avanzarse a ciegas por la boca y se detiene cuando los dos anillos negros de su cuerpo quedan entre los dientes superiores e inferiores. [[K7 s. 585–586]] Una vez colocado, se inflan por completo los dos manguitos: el volumen del manguito proximal es de 100 mL y el del distal, de 15 mL. [[K7 s. 586]]</p>
<h3>Tubo laríngeo King: dos balones, una sola línea de inflado</h3>
<p>El balón pequeño se sitúa en el esófago y el grande en la hipofaringe, y ambos se inflan por la misma línea. [[K7 s. 587]] El gas hacia los pulmones sale entre los dos balones, mientras que el puerto de aspiración que sirve para vaciar el estómago se encuentra distal al balón esofágico. [[K7 s. 587]]</p>
<p class="note">Si, una vez inflados los balones, la ventilación es difícil, puede que el tubo King haya avanzado demasiado. [[K7 s. 587]] Retire el tubo despacio hasta que mejore la distensibilidad. [[K7 s. 587]]</p>
<details class="card"><summary>¿Por qué la misma pregunta tiene respuestas distintas en los dos dispositivos?</summary><p>En el Combitube, la pregunta debe ser «¿Dónde está el extremo distal?», porque una luz comunica con los orificios laterales y la otra, con la abertura del extremo. [[K7 s. 585–586]] En el tubo King, en cambio, la salida que lleva el gas a los pulmones está entre los dos balones. [[K7 s. 587]] Cuando la ventilación se dificulta tras la colocación, la corrección que el libro describe para este dispositivo es retirar el tubo despacio y vigilar el cambio de la distensibilidad. [[K7 s. 587]]</p></details>
</section>
<section class="wrap blk ders-sec" id="kl02b-ett">
<h2>Diámetro, manguito y finalidad del tubo endotraqueal</h2>
<p class="intro">La intubación endotraqueal se utiliza tanto en la anestesia general como en la ventilación mecánica del paciente crítico. [[K7 s. 587]] El manguito, que cierra el espacio entre la tráquea y el tubo, permite la ventilación con presión positiva y reduce la posibilidad de aspiración. [[K7 s. 589]]</p>
${kl02bSekil('ett','Vía aérea y línea de inflado del manguito en el tubo de Murphy')}
<p>La fabricación de los TET está sujeta a normas; el libro cita la ANSI Z–79 para EE. UU. [[K7 s. 588]] El material más utilizado es el cloruro de polivinilo, y colocar un estilete en la luz modifica la forma y la rigidez del tubo. [[K7 s. 588]]</p>
<p>El corte en bisel del lado del paciente facilita ver las cuerdas vocales y pasar el tubo entre ellas. [[K7 s. 588]] El orificio lateral adicional del tubo de Murphy reduce la posibilidad de obstrucción total cuando el extremo principal se apoya en la carina o en la pared traqueal. [[K7 s. 588]]</p>
<h3>Lea por separado el diámetro interno y la longitud de corte</h3>
<p>El diámetro es lo que más determina la resistencia al flujo, aunque también influyen la longitud y la curvatura del tubo. [[K7 s. 588]] Un tubo más ancho favorece el flujo, mientras que un diámetro menor puede limitar el traumatismo de la vía aérea. [[K7 s. 588]] El número suele indicar en milímetros el diámetro interno, y el valor French, de uso menos frecuente, es el triple del diámetro externo en milímetros. [[K7 s. 588]]</p>
<table class="tbl kl02b-tablo"><thead><tr><th>TET oral</th><th>Diámetro interno (mm)</th><th>Longitud de corte (cm)</th></tr></thead><tbody>
${[['Recién nacido a término','3,5','12'],['Niño (edad, años)','4 + edad/4','12 + edad/2'],['Mujer adulta','7,0–7,5','24'],['Varón adulto','7,5–9,0','24']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c} [[K7 s. 589]]</td></tr>`).join('')}
</tbody></table>
${kl02bSekil('olcu','Consulte la tabla de tubos orales por edad','Tabla 19–5. El libro no da un límite de edad para la ecuación infantil; la línea se ha trazado para el intervalo de 1–12 años. [[K7 s. 589]]')}
<h3>Sistema de inflado del manguito</h3>
${kl02bSekil('kaf','¿Cómo cambia el diseño del manguito el contacto con la mucosa?','La presión y el contacto se muestran de forma relativa; el libro no da una presión numérica del manguito. [[K7 s. 589]]')}
<p>En la mayoría de los tubos de adulto, la válvula impide que el aire retroceda y el balón piloto da una idea aproximada de que el manguito está inflado. [[K7 s. 589]] Una línea fina incluida en la pared del tubo conecta la válvula con el manguito. [[K7 s. 589]] En lactantes y niños pequeños es frecuente usar tubos sin manguito, aunque cada vez se prefieren más los tubos pediátricos con manguito. [[K7 s. 589]]</p>
<p>La presión del manguito depende del volumen de aire administrado, de la relación entre el diámetro del manguito y el de la tráquea, de la distensibilidad de ambas estructuras y de la presión intratorácica. [[K7 s. 589]] La tos aumenta la presión, y durante la anestesia el paso del óxido nitroso desde la mucosa traqueal al manguito también puede elevarla. [[K7 s. 589]]</p>
<h3>Tubos para fines especiales</h3>
<ul><li><b>Cirugía de cabeza y cuello y decúbito prono.</b> El tubo flexible reforzado con espiral metálica resiste el acodamiento. [[K7 s. 589]] Una presión excesiva, como la mordedura del paciente que despierta, puede cerrar la luz de forma permanente; en ese caso se sustituye el tubo. [[K7 s. 589–590]]</li>
<li><b>Acceso quirúrgico.</b> Existen tubos microlaríngeos y tubos orales y nasales preformados para la cirugía de cabeza y cuello. [[K7 s. 590]]</li>
<li><b>Aislamiento pulmonar.</b> El tubo de doble luz o el TET con bloqueador bronquial permiten la ventilación unipulmonar. [[K7 s. 590]] La cámara integrada ayuda a colocar el tubo de doble luz en el VivaSight-DL y el bloqueador endobronquial en el VivaSight-SL. [[K7 s. 590]]</li>
<li><b>Cirugía con láser.</b> Se han diseñado tubos metálicos para reducir el riesgo de incendio cuando se usa láser en la vía aérea. [[K7 s. 590]]</li>
<li><b>Cirugía tiroidea.</b> Los tubos con monitorización de la integridad nerviosa (NIM) permiten vigilar la función del nervio laríngeo recurrente. [[K7 s. 590]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-bleyd">
<h2>La línea de visión en la laringoscopia directa</h2>
<p class="intro">Para ver la glotis con la laringoscopia directa es necesario alinear de forma adecuada las estructuras de la boca, la faringe y la laringe. [[K7 s. 592]]</p>
${kl02bSekil('bleyd','Reconozca de perfil las palas Macintosh y Miller')}
<p>El laringoscopio se utiliza para examinar la laringe y facilitar la intubación traqueal. [[K7 s. 590]] Por lo general, las pilas del mango alimentan una bombilla situada en el extremo de la pala, o bien una bombilla ilumina el haz de fibra óptica que lleva la luz hasta la punta. [[K7 s. 590]] Los laringoscopios con un haz de fibras ópticas en la pala pueden fabricarse de modo que sean compatibles con la resonancia magnética. [[K7 s. 590]]</p>
<p>La elección de la pala depende de la anatomía del paciente y de la preferencia del operador, por lo que es necesario tener experiencia con diferentes diseños. [[K7 s. 590]] La posición de olfateo y la manipulación externa de la laringe, incluida la presión sobre el cricoides, durante la laringoscopia directa son ejemplos de maniobras que el libro ofrece para mejorar la visión. [[K7 s. 592]]</p>
</section>
<section class="wrap blk ders-sec" id="kl02b-video">
<h2>Visión y trayectoria del tubo en la videolaringoscopia</h2>
<p class="intro">En la vía aérea difícil, la laringoscopia indirecta suele mejorar la visión de la laringe, pero dirigir el tubo hacia la tráquea puede ser difícil aunque la glotis se vea con claridad. [[K7 s. 593]]</p>
${kl02bSekil('video','Imagen y guía del tubo según el dispositivo','Esquema de perfil de los dispositivos de las Figuras 19–20 – 19–23; las proporciones son aproximadas. [[K7 s. 593–597]]')}
<div class="viz"><div class="viz-head"><h3>Imagen y trayectoria del tubo en cuatro laringoscopios indirectos</h3></div><div data-viz="kl02b_video_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Dispositivos como el DCI, el GlideScope, el McGrath y el Airway transmiten la imagen al operador mediante un chip de vídeo situado en el extremo de la pala, mientras que el Airtraq lo hace con un sistema de lentes y espejo. [[K7 s. 592]] Al elegir el dispositivo importan la angulación de la pala, la presencia de un canal que guíe el tubo y que el dispositivo sea de un solo uso o reutilizable. [[K7 s. 592]]</p>
<div class="cols"><div class="card"><h3>Compartir la imagen</h3>
<p>En opinión de los autores, para el operador experimentado que intuba una vía aérea normal el beneficio adicional de la visión indirecta es limitado. [[K7 s. 592–593]] En la formación, en cambio, el instructor sigue lo que ve el alumno y el ayudante puede modificar su maniobra según la misma imagen. [[K7 s. 592–593]]</p>
<p>Su uso en vías aéreas fáciles permite familiarizarse con el dispositivo para las situaciones en que no se logra la visión directa. [[K7 s. 593]] Puede que no haya un operador experimentado disponible para todo paciente que requiera una intubación urgente. [[K7 s. 593]]</p></div>
<div class="card"><h3>Guiar el tubo</h3>
<p>En la videolaringoscopia se recomienda un estilete para el TET, y algunos dispositivos tienen estiletes propios. [[K7 s. 593]] Dar al tubo y al estilete una forma similar a la curva de la pala suele facilitar el paso del tubo por la glotis. [[K7 s. 593]]</p>
<p>La laringoscopia indirecta puede mover menos la columna cervical. [[K7 s. 593]] Ante una posible fractura cervical se mantienen todas las precauciones de la manipulación de la vía aérea. [[K7 s. 593]] Como no existe un único dispositivo que logre el éxito en todas las circunstancias, es necesario dominar más de una opción. [[K7 s. 597]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="kl02b-fob">
<h2>Tres vías distintas en el fibrobroncoscopio flexible</h2>
<p class="intro">La inestabilidad cervical, la limitación del movimiento de la articulación temporomandibular o las anomalías congénitas o adquiridas de la vía aérea superior pueden hacer que tanto la laringoscopia directa como la indirecta resulten desaconsejables o imposibles. [[K7 s. 597]]</p>
${kl02bSekil('bronkoskop','Siga la luz, la imagen y el canal de trabajo','La sección muestra las estructuras de la Figura 19–24A; el número de cables es esquemático. [[K7 s. 597–598]] El libro no dice que el patrón se mezcle en el haz incoherente; se ha dibujado así de forma esquemática para separar la función de los dos haces. [[K7 s. 598]]')}
<div class="viz"><div class="viz-head"><h3>Mandos del broncoscopio flexible y sección del tubo</h3></div><div data-viz="kl02b_bronkoskop_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En estas situaciones, o cuando se planea una intubación con el paciente despierto, el fibrobroncoscopio flexible permite ver la laringe de forma indirecta. [[K7 s. 597]] En la fibra de vidrio revestida, la luz avanza por reflexión interna y sale por el extremo opuesto. [[K7 s. 597]] Para la base óptica de este principio, consulte la lección <a href="#/dersler/fizik/15a">Refracción, fibras ópticas y endoscopios de fibra óptica</a>.</p>
<p>El operador cambia la dirección distal del tubo de inserción con los cables de angulación. [[K7 s. 598]] Los pasos prácticos de la intubación se tratan en <a href="#/dersler/klinik/02c">la lección siguiente</a>.</p>
</section>
<section class="wrap blk ders-sec" id="kl02b-p1"><h2>Part I · Verdadero / falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div data-viz="mtf" data-q="kl02b-1"></div><div data-viz="mtf" data-q="kl02b-2"></div><div data-viz="mtf" data-q="kl02b-3"></div></section>
<section class="wrap blk ders-sec" id="kl02b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Fracaso de la ventilación con mascarilla y de la intubación</h3><p>En este caso, ¿cómo explicaría el papel temporal de la ML? [[K7 s. 584]] Una vez asegurada la permeabilidad de la vía aérea, ¿qué opciones consideraría para el paso del tubo?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Dé prioridad a la ventilación y explique que la ML puede proporcionar una vía aérea temporal gracias al sellado que crea alrededor de la glotis. [[K7 s. 580–581]] [[K7 s. 584]]</li>
<li>Sopese el riesgo de aspiración y la necesidad de una presión inspiratoria elevada. [[K7 s. 584]]</li>
<li>Elija el tamaño adecuado, compruebe el manguito y desínflelo, lubrique la cara posterior y avance bajo anestesia suficiente siguiendo el paladar duro. [[K7 s. 582–583]]</li>
<li>Si la ventilación es insuficiente, valore el plegamiento de la epiglotis, el laringoespasmo y el ajuste de la mascarilla. [[K7 s. 581–583]]</li>
<li>Explique que, para la intubación, puede pasarse a través de la mascarilla un introductor, un fibrobroncoscopio o un TET de pequeño calibre (6,0 mm). [[K7 s. 584]]</li></ol>
<p class="note"><b>Dibuje / Explique.</b> Señale alrededor del manguito de la ML la base de la lengua, los senos piriformes y el esfínter esofágico superior. [[K7 s. 581]] Explique adónde puede ir el gas si la abertura del esófago queda dentro del anillo. [[K7 s. 581]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>Ha colocado el tubo King e inflado los balones, pero la ventilación es difícil. ¿En qué error de posición pensaría? [[K7 s. 587]]</li><li>Pese a ver con claridad la glotis con el GlideScope, el tubo no avanza. ¿Cómo influye la forma del estilete en su elección? [[K7 s. 595]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl02b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La ML rodea la entrada de la laringe y su protección frente al contenido gástrico es menor que la de un tubo traqueal con manguito. [[K7 s. 580–581]]</li>
<li>En el Combitube se ventila por la luz azul si el extremo está en el esófago y por la transparente si está en la tráquea. [[K7 s. 586]]</li>
<li>El diámetro del TET se elige buscando el equilibrio entre el flujo y la lesión tisular. [[K7 s. 588]]</li>
<li>En la videolaringoscopia, ver la glotis y llevar la punta del tubo hasta ella son habilidades distintas. [[K7 s. 593]]</li>
<li>En el broncoscopio flexible, la luz y la imagen se transportan por haces diferentes, y el canal de trabajo se reserva para aspiración, oxígeno y anestésico local. [[K7 s. 597–598]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02b"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/02a">← Anatomía de la vía aérea, evaluación, preoxigenación y ventilación con mascarilla</a><a href="#/dersler/klinik/02c">Siguiente: Intubación directa, nasotraqueal y con fibrobroncoscopio flexible →</a></nav></section>`
};
