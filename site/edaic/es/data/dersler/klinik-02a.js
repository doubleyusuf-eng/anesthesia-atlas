VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02a-1'] = {
  no: 1, kok: 'Cambio de voz y vía aérea', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 566–568]]',
  onermeler: [
    {t:'El nervio motor del músculo cricotiroideo es el nervio laríngeo recurrente.', d:false, n:'El músculo cricotiroideo está inervado por la rama externa del nervio laríngeo superior. [[K7 s. 567]]'},
    {t:'El músculo cricoaritenoideo posterior abre las cuerdas vocales.', d:true, n:'El músculo posterior produce la abducción y el lateral, principalmente la aducción. [[K7 s. 567]]'},
    {t:'La parálisis bilateral aguda del nervio recurrente puede causar estridor.', d:true, n:'Si las ramas superiores están intactas, la tensión no compensada de los cricotiroideos puede dificultar la respiración. [[K7 s. 568]]'},
    {t:'En la lesión vagal bilateral las cuerdas vocales permanecen tensas.', d:false, n:'Con la pérdida de ambas vías motoras, las cuerdas quedan laxas y en posición intermedia. [[K7 s. 568]]'},
    {t:'La sensibilidad general del tercio posterior de la lengua se transmite por el nervio lingual.', d:false, n:'En esta zona, el nervio craneal IX transmite tanto la sensibilidad general como el gusto. [[K7 s. 566]]'}
  ]
};
VERI.sorular['kl02a-2'] = {
  no: 2, kok: 'Exploración y reserva de oxígeno', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 570–571]] [[K7 s. 577]]',
  onermeler: [
    {t:'En el adulto se desea una apertura de al menos 3 cm entre los incisivos.', d:true, n:'La distancia deseada para la apertura bucal es de 3 cm o más. [[K7 s. 570]]'},
    {t:'En la clase IV de Mallampati se distingue el paladar blando.', d:false, n:'En la clase IV solo se ve el paladar duro. [[K7 s. 571]]'},
    {t:'No poder morder el labio superior con los incisivos inferiores sugiere una intubación difícil.', d:true, n:'Poder sobrepasar el borde inferior del labio superior sugiere, en cambio, una intubación más fácil. [[K7 s. 571]]'},
    {t:'El embarazo puede reducir la tolerancia a la apnea al modificar tanto las necesidades como las reservas de oxígeno.', d:true, n:'En el embarazo aumenta el consumo y disminuye la capacidad residual funcional. [[K7 s. 577]]'},
    {t:'La oxigenación apneica requiere una vía abierta por la que el gas pueda llegar al pulmón.', d:true, n:'Cuando disminuye la presión alveolar, el oxígeno puede ser aspirado por la vía aérea abierta. [[K7 s. 577]]'}
  ]
};
VERI.sorular['kl02a-3'] = {
  no: 3, kok: 'Bolsa, mascarilla y dispositivos auxiliares', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 574–580]]',
  onermeler: [
    {t:'Una presión alta en el circuito con tórax inmóvil sugiere, en primer lugar, una fuga en el borde de la mascarilla.', d:false, n:'Ante esta combinación, busque una obstrucción en la vía aérea o en la tubuladura. [[K7 s. 578]]'},
    {t:'La cánula de Guedel n.º 4 del adulto suele medir 90 mm.', d:true, n:'Las tallas pequeña, mediana y grande del adulto miden 80, 90 y 100 mm, respectivamente. [[K7 s. 574]]'},
    {t:'Al elevar el mentón, la presión se aplica sobre los tejidos blandos situados bajo la mandíbula.', d:false, n:'Los dedos se apoyan en la parte ósea de la mandíbula. [[K7 s. 578]]'},
    {t:'La obstrucción en válvula durante la espiración puede resolverse si se interrumpe la tracción mandibular en esa fase.', d:true, n:'Relajar la maniobra durante la espiración puede facilitar la salida del gas. [[K7 s. 579]]'},
    {t:'En la aplicación prolongada de la mascarilla pueden comprimirse ramas del nervio trigémino.', d:true, n:'La compresión prolongada puede lesionar ramas trigeminales o faciales. [[K7 s. 579–580]]'}
  ]
};

// Her seçimin açıklaması [ad, metin]; şekil kurulmadan önce de okunabilir.
const KL02A_SECIM = {
  rutin: [
    ['Evaluación','Antes de cualquier procedimiento anestésico se evalúa la vía aérea; el objetivo es una ventilación eficaz, con o sin tubo. [[K7 s. 570]] Si se prevé una intubación difícil, el fibrobroncoscopio flexible debe estar inmediatamente disponible; no es necesario que esté en la sala en cada intubación de rutina. [[K7 s. 574]]'],
    ['Comprobación del material','Para la anestesia general, el siguiente paso de la preparación es asegurar que el material que se utilizará en el procedimiento esté a mano y funcione. [[K7 s. 569]] El material de la bandeja (salvo el fibrobroncoscopio, rodeado por una línea discontinua) se prepara de forma rutinaria. [[K7 s. 573–574]]'],
    ['Posición y O₂','En la secuencia de rutina, la posición va seguida de la desnitrogenación. [[K7 s. 569]] Con unos minutos de oxígeno por mascarilla se elimina el nitrógeno de la CRF. [[K7 s. 577]]'],
    ['Bolsa y mascarilla','En la mayoría de los casos, el primer método de ventilación es la bolsa con mascarilla; en la intubación de secuencia rápida o en la intubación programada con el paciente despierto, el abordaje es distinto. [[K7 s. 577]] La cánula oral o nasal ayuda a mantener abierta la vía aérea. [[K7 s. 579]]'],
    ['Tubo o ML','Si es necesario, se intuba la tráquea o se coloca una mascarilla laríngea. [[K7 s. 569]] Los laringoscopios, los tubos de distintos tamaños, el fiador y el introductor traqueal, junto con los dispositivos de vía aérea sin tubo, son el material de este paso. [[K7 s. 573–574]]'],
    ['Confirmación','Confirmar la colocación es un paso aparte, y la extubación cierra la secuencia de rutina. [[K7 s. 569]] La detección continua de CO₂ mediante capnografía es el mejor modo de confirmar la colocación traqueal, pero no descarta la intubación bronquial. [[K7 s. 563]]']
  ],
  sinir: [
    ['Intacto','El cricoaritenoideo posterior abre las cuerdas; el cierre lo produce sobre todo el cricoaritenoideo lateral. [[K7 s. 567]] El músculo cricotiroideo está inervado por la rama externa del nervio laríngeo superior, y los demás músculos intrínsecos, por el nervio laríngeo recurrente. [[K7 s. 567]] En la figura, las cuerdas se abren en la inspiración.'],
    ['Recurrente unilateral','Cuando el nervio laríngeo recurrente se lesiona en un lado, la cuerda vocal de ese lado se paraliza y cambia la calidad de la voz. [[K7 s. 568]]'],
    ['Recurrente bilateral','Si los nervios laríngeos superiores funcionan, desaparece la actividad muscular que equilibra la tensión de los cricotiroideos; la parálisis bilateral aguda puede causar estridor y dificultad respiratoria. [[K7 s. 568]] En la pérdida bilateral crónica, mecanismos de adaptación como la atrofia de los músculos laríngeos hacen menos frecuentes los problemas de vía aérea. [[K7 s. 568]]'],
    ['Superior bilateral','La denervación de un solo músculo cricotiroideo da hallazgos muy sutiles. [[K7 s. 567]] En la parálisis laríngea superior bilateral la voz puede ser ronca o fatigarse pronto, pero se conserva el control de la vía aérea. [[K7 s. 567–568]]'],
    ['Ambos vagos','Cuando las ramas superior y recurrente están inactivadas a la vez, las cuerdas quedan laxas y en posición intermedia, como tras la succinilcolina. [[K7 s. 568]] Aunque el habla se altere gravemente, el control de la vía aérea rara vez es un problema. [[K7 s. 568]]']
  ],
  damak: [
    ['I','En la clase I se distinguen el arco palatino completo y los pilares de las fauces de ambos lados hasta sus bases. [[K7 s. 571]]'],
    ['II','En la clase II solo se distingue la parte superior de los pilares, y la mayor parte de la úvula está a la vista. [[K7 s. 571]]'],
    ['III','En la clase III, las estructuras visibles se limitan al paladar duro y al paladar blando. [[K7 s. 571]]'],
    ['IV','En la clase IV solo se distingue el paladar duro. [[K7 s. 571]] Una visión de clase III o IV en el paciente sentado sugiere que en la laringoscopia puede encontrarse una visión de grado III o IV. [[K7 s. 570–571]]']
  ],
  ultrason: [
    ['Anillo','Si tiene delante un corte transversal de la tráquea, localice primero el cartílago y mire después el área anecoica situada detrás. [[K7 s. 572]] El área negra es la sombra que se produce porque el haz de ultrasonidos se atenúa al atravesar el cartílago denso del anillo traqueal. [[K7 s. 572]]'],
    ['Paso traqueal','Mientras avanza el tubo, más que en un único corte estático, fíjese en qué zona se mueve bajo la sonda. [[K7 s. 572–573]] El movimiento en tiempo real se distingue con más frecuencia en el área ligeramente brillante justo por debajo del cartílago traqueal. [[K7 s. 572–573]]'],
    ['Paso esofágico','El esófago se ve detrás y a un lado de la tráquea. [[K7 s. 573]] En el esófago proximal, las dos líneas ecogénicas paralelas son las paredes interna y externa del tubo que atraviesa la luz. [[K7 s. 573]]']
  ],
  kanul: [
    ['Pérdida de tono','Bajo anestesia, cuando disminuye el tono de músculos como el geniogloso, la lengua y la epiglotis caen sobre la pared posterior de la faringe, y el gas que llega por la vía nasal no puede avanzar. [[K7 s. 574]]'],
    ['Tracción mandibular','Reposicionar la cabeza, elevar el mentón o adelantar la mandíbula son los métodos preferidos para abrir la vía aérea. [[K7 s. 574]]'],
    ['Cánula oral','La parte curva de la cánula oral sigue la lengua; aleja la lengua y la epiglotis de la pared posterior de la faringe y deja un paso para el aire. [[K7 s. 575]] Las tallas del adulto son de 80, 90 y 100 mm (Guedel n.º 3, 4, 5). [[K7 s. 574]]'],
    ['Cánula nasal','La cánula lubricada avanza por el suelo de la fosa nasal; una vez colocada, su extremo distal queda justo por encima de la epiglotis. [[K7 s. 575]] Su longitud se estima por la distancia entre la narina y el orificio del conducto auditivo; es unos 2–4 cm más larga que la cánula oral. [[K7 s. 575]]']
  ],
  rampa: [
    ['Olfateo','La posición de olfateo alinea de forma relativa los ejes oral y faríngeo; dar desde el principio la posición correcta facilita mucho la manipulación de la vía aérea. [[K7 s. 576]]'],
    ['Sospecha cervical','Si se sospecha patología de la columna cervical, la cabeza se mantiene neutra y el cuello se estabiliza en el eje hasta que el especialista adecuado evalúe las radiografías pertinentes y considere segura la columna cervical. [[K7 s. 576–577]]'],
    ['Obeso: rampa de 30°','El paciente con obesidad mórbida se coloca en una rampa inclinada hacia arriba de 30°. [[K7 s. 577]]'],
    ['Obeso: decúbito plano','En el paciente con obesidad mórbida, el decúbito supino reduce la capacidad residual funcional (CRF); si la ventilación falla, el oxígeno desciende más deprisa. [[K7 s. 577]]']
  ],
  rezerv: [
    ['Sin flujo de O₂','Si se considera una CRF normal de 2 L, con la preoxigenación hasta el 90% de ese volumen puede llenarse de oxígeno; como el consumo normal es de 200–250 mL/min, el libro da una reserva adicional de unos 5–8 minutos; si la ventilación se retrasa tras la inducción, poder tolerar la apnea durante más tiempo aumenta la seguridad. [[K7 s. 577]] La sepsis y el embarazo aumentan el consumo; la obesidad mórbida, el embarazo y la ascitis reducen la CRF, y se acorta el tiempo hasta la desaturación. [[K7 s. 577]]'],
    ['Flujo de O₂ al 100%','Pasa más oxígeno de la CRF a la sangre que dióxido de carbono de la sangre al alvéolo; la presión negativa que se forma en el alvéolo aspira el oxígeno hacia el pulmón. [[K7 s. 577]] Con una vía aérea abierta y un flujo de oxígeno al 100%, la saturación arterial puede mantenerse más tiempo incluso sin ventilación. [[K7 s. 577]]']
  ],
  maske: [
    ['Trayecto del gas','El oxígeno o el gas anestésico procedente del circuito llega a la mascarilla por la conexión en ángulo recto y el orificio de 22 mm, y de ahí al paciente. [[K7 s. 575]] En el cuerpo transparente se ve de inmediato el vaho del gas húmedo en la espiración y el vómito, si lo hay. [[K7 s. 575]] En los ganchos alrededor del orificio puede colocarse una cinta para sujetar la mascarilla a la cabeza. [[K7 s. 575]]'],
    ['Fuga','El contorno del borde acolchado se adapta a distintas formas de cara. [[K7 s. 575]] Cuando hay una fuga evidente por el borde, la bolsa reservorio puede seguir vaciándose aunque la válvula limitadora de presión esté cerrada. [[K7 s. 578]]'],
    ['Espacio muerto','El gas contenido entre el cuerpo de la mascarilla y la cara es el espacio muerto del dispositivo. El cuerpo poco profundo de la mascarilla pediátrica de Rendell-Baker-Soucek reduce al mínimo este espacio muerto. [[K7 s. 575–576]]']
  ],
  tutus: [
    ['Una mano','El pulgar y el índice izquierdos presionan la mascarilla contra la cara, y la mano derecha comprime la bolsa. [[K7 s. 578]] Los dedos medio y anular sujetan la mandíbula ósea, una sujeción que facilita la extensión de la articulación atlantooccipital; el movimiento más importante para abrir la vía aérea es elevar y adelantar la mandíbula con el meñique bajo el ángulo mandibular. [[K7 s. 578]]'],
    ['Dos manos','Los pulgares mantienen la mascarilla hacia abajo mientras las yemas de los dedos o los nudillos llevan la mandíbula hacia delante; un ayudante comprime la bolsa o se usa el ventilador del equipo. [[K7 s. 579]]'],
    ['Lugar incorrecto','La presión de los dedos debe aplicarse sobre la mandíbula ósea y no sobre los tejidos blandos vecinos. [[K7 s. 578]] En la figura, la presión sobre los tejidos blandos empuja la lengua hacia atrás y obstruye la vía aérea.']
  ],
  sorun: [
    ['Habitual','Si la vía aérea está abierta, el tórax se eleva al comprimir la bolsa. [[K7 s. 580]] En una ventilación eficaz se detecta CO₂ al final de la espiración y se observa vaho en la mascarilla transparente. [[K7 s. 580]] Con mascarilla, la presión positiva se limita habitualmente a 20 cmH₂O. [[K7 s. 579]]'],
    ['La bolsa se vacía','Que la bolsa reservorio siga vaciándose con la válvula limitadora de presión ajustable (APL) cerrada indica, por lo general, una fuga importante de gas alrededor de la mascarilla. [[K7 s. 563]] [[K7 s. 578]]'],
    ['Presión alta','Si, pese al aumento de presión, el tórax se eleva muy poco y los ruidos respiratorios apenas se oyen, la obstrucción puede estar en la vía aérea o en la tubuladura del circuito. [[K7 s. 578]]'],
    ['No sale el aire','La obstrucción en la espiración puede deberse a una presión excesiva de la mascarilla o al efecto de válvula unidireccional de la tracción mandibular. [[K7 s. 579]] En el primer caso, reduzca la presión de la mascarilla; en el segundo, suelte la tracción mandibular durante la espiración. [[K7 s. 579]]']
  ]
};
const KL02A_DERECE = [
  'En la laringoscopia de grado I, las cuerdas vocales y la abertura entre ellas se ven ampliamente. [[K7 s. 570]]',
  'En el grado II solo se distingue una parte de la glotis. [[K7 s. 570]]',
  'En el grado III se ve la epiglotis, pero no las cuerdas vocales. [[K7 s. 570]]',
  'En el grado IV tampoco se distingue la epiglotis. [[K7 s. 570]]'
];
const KL02A_BASLIK = {
  tutus:'Fuerzas sobre la mascarilla y la mandíbula', ultrason:'Tráquea y esófago en corte transversal',
  rutin:'¿Qué material interviene en la secuencia de rutina?', sinir:'¿Qué nervio, qué posición de la cuerda vocal?', damak:'Exploración bucal y visión laringoscópica',
  kanul:'Caída de la lengua: tracción mandibular y cánulas oral y nasal', maske:'Trayecto del gas en la mascarilla', rampa:'Olfateo, cabeza neutra y rampa de 30°',
  rezerv:'¿Cuánto dura la reserva de oxígeno de la CRF durante la apnea?', sorun:'De la bolsa, la presión y el movimiento torácico a la causa'
};
const KL02A_DIP = {
  rutin:'Dibujos esquemáticos del material; lista en K7 s. 573–574. Marco discontinuo: solo cuando se prevé una intubación difícil. [[K7 s. 574]]',
  sinir:'Vista laringoscópica esquemática; las posiciones de las cuerdas son cualitativas. [[K7 s. 567–568]]',
  damak:'Vista esquemática de la boca y la laringe; clases de Mallampati y grados laringoscópicos en K7 s. 570–571.',
  ultrason:'Imagen cervical transversal esquemática; el esófago está detrás y a un lado de la tráquea. El tiroides y los músculos infrahioideos se han añadido de forma esquemática como referencia. [[K7 s. 572–573]]',
  kanul:'Corte sagital medio esquemático; la parte anterior queda a la izquierda. [[K7 s. 574–575]]',
  rampa:'Corte esquemático e indicador de CRF; el único valor numérico es la rampa de 30°; la almohada es esquemática. [[K7 s. 576–577]]',
  rezerv:'Cálculo aproximado: CRF × fracción de O₂ ÷ consumo, suponiendo un consumo lineal. La banda verde es la reserva adicional de 5–8 min que da el libro para un paciente normal; la línea discontinua del aire ambiente (21%) es solo para comparar y no figura en el libro. [[K7 s. 577]]',
  maske:'Corte esquemático de la mascarilla; el orificio de 22 mm y las piezas en K7 s. 575–576.',
  tutus:'Flechas de fuerza esquemáticas; sujeción con una y con dos manos en K7 s. 578–579.',
  sorun:'Circuito esquemático; los valores de la aguja son cualitativos y solo el límite de 20 cmH₂O procede del libro. [[K7 s. 578–580]]'
};
const KL02A_RESIM = {
  kanul: ['Compare la cánula oral y la nasal. [[K7 s. 574–575]]',
    'La parte curva sigue la lengua; aleja la lengua y la epiglotis de la pared posterior de la faringe y deja un paso para el aire. [[K7 s. 575]] Las tallas del adulto son de 80, 90 y 100 mm. [[K7 s. 574]]',
    'Su longitud se estima por la distancia entre la narina y el orificio del conducto auditivo; es unos 2–4 cm más larga que la cánula oral. [[K7 s. 575]]',
    'Avanza por el suelo de la fosa nasal; una vez colocada, su extremo distal queda justo por encima de la epiglotis. [[K7 s. 575]]'],
  maske: ['Distinga el orificio, el cuerpo y el borde. [[K7 s. 575]]',
    'En el orificio de 22 mm se acopla una conexión en ángulo recto; el gas del circuito llega a la mascarilla por esta vía. [[K7 s. 575]]',
    'En el cuerpo transparente se ven el gas húmedo en la espiración y el vómito. [[K7 s. 575]] La ausencia de vaho en la mascarilla es un signo de ventilación ineficaz. [[K7 s. 580]]',
    'El contorno del borde se adapta a la forma de la cara. [[K7 s. 575]] Con una fuga evidente, la bolsa se vacía incluso con la APL cerrada. [[K7 s. 578]]'],
  rampa: ['Examine la orientación de la cabeza y del tronco respecto a la mesa en el paciente con obesidad mórbida. [[K7 s. 577]]',
    'El soporte se eleva hacia la cabeza; para el paciente con obesidad mórbida, el libro recomienda una rampa inclinada hacia arriba de 30°. [[K7 s. 577]]',
    'El decúbito supino reduce la CRF; si se interrumpe la ventilación, el oxígeno desciende más deprisa. [[K7 s. 577]]']
};
const kl02aResim = (id) => `<div class="viz"><div class="viz-head"><h3>${KL02A_BASLIK[id]}${typeof document !== 'undefined' && document.documentElement.lang === 'en' ? ' · image' : ' · imagen'}</h3></div><div data-viz="kl02a_${id}_res">${KL02A_RESIM[id].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${KL02A_RESIM[id][0]}</p></div>`;
const kl02aSekil = (id) => `<div class="viz"><div class="viz-head"><h3>${KL02A_BASLIK[id]}</h3></div><div data-viz="kl02a_${id}">${KL02A_SECIM[id].map(s => '<p><b>'+s[0]+'</b> · '+s[1]+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${KL02A_DIP[id]}</p></div>`;
const KL02A_NAV = [['plan','Preparación'],['anatomi','Anatomía'],['muayene','Evaluación'],['kanul','Cánulas'],['pozisyon','Posición'],['oksijen','Reserva de oxígeno'],['maske','Técnica con mascarilla'],['sorun','Resolución de problemas'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/klinik/02a'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 2 · Lección 02a', baslik:'Anatomía de la vía aérea, valoración, preoxigenación y ventilación con mascarilla',
  lede:'La mascarilla cubre la cara, pero el tórax no se eleva. ¿Cómo influyen el comportamiento de la bolsa, la presión del circuito y los ruidos respiratorios en su próxima decisión?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL02A_NAV.map(([id,ad],i)=>'<button type="button" data-scroll="kl02a-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl02a-plan"><h2>Antes de abrir la vía aérea</h2>
<p class="intro">Al intentar predecir la dificultad de la intubación en la primera exploración, mantenga presente el objetivo principal: debe ser posible ventilar al paciente de forma eficaz, con tubo o sin él. [[K7 s. 570]]</p>
<ol class="kl02a-dizi"><li>Evaluación</li><li>Preparación y comprobación del material</li><li>Posición</li><li>Preoxigenación (desnitrogenación)</li><li>Ventilación con bolsa y mascarilla</li><li>Si es necesario, intubación traqueal o mascarilla laríngea</li><li>Confirmación de la colocación</li><li>Extubación [[K7 s. 569]]</li></ol>
${kl02aSekil('rutin')}
<h3>¿Qué material debe tener a mano?</h3>
<ul><li><b>Oxígeno y ventilación.</b> Debe haber una fuente de oxígeno, una bolsa con mascarilla facial y un equipo de aspiración para retirar las secreciones cuando sea necesario. [[K7 s. 573–574]]</li>
<li><b>Opciones de intervención.</b> Además del laringoscopio directo y del videolaringoscopio, deben estar disponibles tubos endotraqueales (TET) de distintos tamaños, un fiador y un introductor traqueal. [[K7 s. 573–574]] Las alternativas al tubo son las cánulas orofaríngeas y nasofaríngeas y los dispositivos supraglóticos. [[K7 s. 574]]</li>
<li><b>Monitorización y acceso venoso.</b> Se necesitan pulsioxímetro, detector de CO₂ (preferiblemente un capnómetro que muestre la onda), estetoscopio, monitores de presión arterial y ECG, cinta de fijación y acceso intravenoso. [[K7 s. 574]]</li>
<li><b>Intubación difícil prevista.</b> El fibrobroncoscopio flexible debe estar inmediatamente disponible; no es necesario que esté en la sala en cada intubación de rutina. [[K7 s. 574]]</li></ul>
<details class="kl02a-detay"><summary>Tras la colocación, ¿qué hallazgos son importantes para la seguridad?</summary>
<p>La mascarilla laríngea protege parcialmente la laringe frente a las secreciones faríngeas, pero no protege frente a la regurgitación del contenido gástrico. [[K7 s. 563]] Inflar el neumotaponamiento del TET con la mínima cantidad de aire que evite la fuga durante la ventilación con presión positiva limita la presión transmitida a la mucosa traqueal. [[K7 s. 563]]</p>
<p>El neumotaponamiento no debe palparse por encima del cricoides; si permanece mucho tiempo dentro de la laringe, aumenta el riesgo de ronquera posoperatoria y de extubación accidental. [[K7 s. 563]]</p>
<p><b>¿Está en el esófago?</b> La intubación esofágica no detectada puede tener consecuencias graves. [[K7 s. 564]] Compruebe visualmente que la punta del tubo atraviesa las cuerdas, ausculte ambos pulmones durante la ventilación y verifique que no hay ruidos de burbujeo en el estómago. [[K7 s. 564]] El análisis del CO₂ espirado es el método automático más fiable; la radiografía de tórax, la ecografía de la vía aérea o la fibrobroncoscopia también pueden usarse para evaluar la colocación. [[K7 s. 564]]</p>
<p><b>¿Está en el bronquio principal?</b> La detección continua de CO₂ mediante capnografía es el hallazgo que mejor confirma la entrada traqueal, pero el tubo puede haber avanzado hasta un bronquio. [[K7 s. 563]] La primera pista suele ser el aumento de la presión inspiratoria máxima. [[K7 s. 563]] También son señales de alarma la presencia de ruidos respiratorios en un solo lado, la disminución de la distensibilidad (compliancia) de la bolsa y la imposibilidad de palpar el neumotaponamiento en la escotadura supraesternal al inflarlo. [[K7 s. 564]] Puede aparecer hipoxia inesperada; con una concentración alta de oxígeno inspirado, el oxímetro no es fiable para este fin. [[K7 s. 564]]</p>
<p>En el laringoespasmo, el paciente que intenta respirar contra una vía aérea cerrada puede generar una presión intratorácica muy negativa; sobre todo en el paciente sano puede aparecer edema pulmonar por presión negativa. [[K7 s. 564]]</p></details></section>

<section class="wrap blk ders-sec" id="kl02a-anatomi"><h2>Sensibilidad y movimiento a lo largo de la vía aérea</h2>
<p class="intro">La epiglotis cubre la glotis, la abertura de la laringe, durante la deglución; los efectos sobre la voz y la respiración varían según cuál de los nervios que activan los músculos de las cuerdas vocales se lesione. [[K7 s. 565–568]]</p>
${kl02aSekil('sinir')}
<details class="kl02a-detay"><summary>Compare las lesiones nerviosas una al lado de otra</summary>
<table><caption>Lateralidad y duración de la lesión de los nervios motores de la laringe [[K7 s. 567–568]]</caption><thead><tr><th>Lesión</th><th>Hallazgo esperado</th></tr></thead><tbody>
<tr><th>Laríngeo superior unilateral</th><td>La pérdida unilateral de la función del músculo cricotiroideo da muy pocos síntomas. [[K7 s. 567–568]]</td></tr>
<tr><th>Laríngeo superior bilateral</th><td>Puede haber ronquera o fatiga rápida al hablar; el control de la vía aérea se mantiene. [[K7 s. 568]]</td></tr>
<tr><th>Laríngeo recurrente unilateral</th><td>La parálisis de la cuerda del mismo lado se manifiesta como ronquera. [[K7 s. 568]]</td></tr>
<tr><th>Recurrente bilateral, aguda</th><td>Si las ramas laríngeas superiores están intactas, pueden aparecer estridor y dificultad respiratoria. [[K7 s. 568]]</td></tr>
<tr><th>Recurrente bilateral, crónica</th><td>Puede haber pérdida de la voz (afonía); por la adaptación que se desarrolla con el tiempo, los problemas de vía aérea son menos frecuentes que en la parálisis aguda. [[K7 s. 568]]</td></tr>
<tr><th>Vago unilateral</th><td>El signo vocal de la lesión vagal unilateral es la ronquera. [[K7 s. 568]]</td></tr>
<tr><th>Ambos vagos</th><td>Puede aparecer afonía; como las cuerdas laxas quedan en posición intermedia, el control de la vía aérea suele conservarse. [[K7 s. 568]]</td></tr>
</tbody></table></details>
<h3>De la nariz a la carina</h3>
<p>La vía aérea superior consta de nariz, boca, faringe, laringe, tráquea y bronquios principales. [[K7 s. 564]] La nariz se abre a la nasofaringe y la boca, a la orofaringe; estas dos vías, separadas por delante por el paladar, confluyen por detrás en la faringe. [[K7 s. 564]] La boca y la faringe forman también parte del tubo digestivo; las estructuras de la laringe contribuyen a evitar la aspiración hacia la tráquea. [[K7 s. 564]]</p>
<p>La faringe fibromuscular, en forma de U, se extiende desde la base del cráneo hasta el cricoides, a la entrada del esófago. [[K7 s. 564]] La nasofaringe, la orofaringe y la laringofaringe se relacionan por delante con la cavidad nasal, la boca y la laringe, respectivamente. [[K7 s. 564–565]] La epiglotis, en la base de la lengua, es el límite funcional entre la orofaringe y la hipofaringe. [[K7 s. 565]]</p>
<p>De los nueve cartílagos de la laringe, unidos por ligamentos y músculos, el tiroides, el cricoides y la epiglotis son impares; los cartílagos aritenoides, corniculados y cuneiformes son pares. [[K7 s. 565]] El cartílago tiroides protege el cono elástico, que participa en la formación de las cuerdas vocales. [[K7 s. 565]]</p>
<p>La sangre llega a la laringe por ramas de las arterias tiroideas. [[K7 s. 568]] La arteria tiroidea superior, primera rama de la carótida externa, discurre por el borde lateral de la membrana entre el tiroides y el cricoides; la arteria cricotiroidea, una de sus ramas, cruza la parte superior de la membrana. [[K7 s. 568–569]]</p>
<p>La tráquea, que comienza bajo el cricoides, tiene anillos cartilaginosos en la pared anterior y membrana en la posterior. [[K7 s. 569]] La carina, donde se separan los bronquios principales derecho e izquierdo, es el final de este trayecto. [[K7 s. 569]]</p>
<h3>¿Qué nervio aporta la sensibilidad de cada superficie?</h3>
<ul><li><b>Nariz.</b> La sensibilidad general de la mucosa anterior la transmite la rama etmoidal anterior de V1, y la de la mucosa posterior, las ramas esfenopalatinas de V2. [[K7 s. 566]] El olfato lo transmite el nervio craneal I. [[K7 s. 566]]</li>
<li><b>Paladar y faringe.</b> Los nervios palatinos, procedentes de V2, dan fibras sensitivas a las caras superior e inferior de los paladares duro y blando. [[K7 s. 566]] El nervio IX inerva además el techo de la faringe, las amígdalas y la cara inferior del paladar blando. [[K7 s. 566]]</li>
<li><b>Lengua.</b> En los dos tercios anteriores, la sensibilidad general se transmite por la rama lingual de V3 y el gusto, por ramas del nervio VII. [[K7 s. 566]] En el tercio posterior, el nervio glosofaríngeo asume ambas funciones. [[K7 s. 566]]</li>
<li><b>De la epiglotis a la tráquea.</b> Por debajo de la epiglotis, la sensibilidad la aporta el vago; la rama interna del nervio laríngeo superior transmite la sensibilidad entre la epiglotis y las cuerdas vocales, y su rama externa es motora. [[K7 s. 567]] La inervación de la laringe por debajo de las cuerdas y de la tráquea procede del nervio laríngeo recurrente. [[K7 s. 567]]</li></ul>
<p>El nervio motor de los músculos de la laringe es el nervio laríngeo recurrente; la única excepción es el músculo cricotiroideo, inervado por la rama externa del nervio laríngeo superior. [[K7 s. 567]] El cricoaritenoideo posterior abre las cuerdas; el cierre lo produce sobre todo el cricoaritenoideo lateral; durante la fonación trabajan juntos varios músculos. [[K7 s. 567]]</p>
<p>Examine los cortes anatómicos · <a href="#/dersler/anatomi/01a">Boca, paladar y nariz</a> · <a href="#/dersler/anatomi/01b">Faringe y deglución</a> · <a href="#/dersler/anatomi/01c">Laringe</a> · <a href="#/dersler/anatomi/01d">Tráquea y bronquios principales</a></p></section>

<section class="wrap blk ders-sec" id="kl02a-muayene"><h2>Predicción de la dificultad a pie de cama</h2>
<p class="intro">En la exploración de Mallampati se valora el tamaño de la lengua en relación con la cavidad bucal del paciente sentado; cuanto más cubre la lengua las estructuras faríngeas, más difícil puede ser la intubación. [[K7 s. 570–571]]</p>
${kl02aSekil('damak')}
<ul><li><b>Apertura bucal.</b> En el adulto se desea una distancia de 3 cm o más entre los incisivos superiores e inferiores. [[K7 s. 570]]</li>
<li><b>Distancia tiromentoniana.</b> Evalúe la distancia entre la punta del mentón y la escotadura superior del cartílago tiroides; se desea que sea mayor de tres dedos de ancho. [[K7 s. 571]]</li>
<li><b>Perímetro del cuello.</b> Un perímetro mayor de 17 pulgadas se asocia con dificultad para ver la abertura glótica. [[K7 s. 571]]</li>
<li><b>Prueba de mordida del labio superior.</b> Pida al paciente que se muerda el labio superior con los incisivos inferiores. [[K7 s. 571]] No poder hacerlo sugiere una intubación difícil, y poder morder más allá del borde inferior del labio superior sugiere una intubación más fácil. [[K7 s. 571]]</li></ul>
<details class="kl02a-detay"><summary>Distinga la clase de la exploración bucal del grado de la laringoscopia</summary>
<p>En la primera observación el paciente está sentado y lo que se mira son las estructuras faríngeas visibles desde la boca. [[K7 s. 570–571]] En la segunda se evalúan las estructuras laríngeas visibles durante la laringoscopia. [[K7 s. 570]]</p>
<ul><li><b>Grados I y II.</b> En el dibujo de laringoscopia del libro, en el grado I se ven ampliamente las cuerdas vocales y la abertura entre ellas; en el grado II solo se distingue una parte de la glotis. [[K7 s. 570]]</li>
<li><b>Grados III y IV.</b> En el dibujo del grado III se ve la epiglotis, pero no las cuerdas vocales; en el grado IV tampoco se distingue la epiglotis. [[K7 s. 570]]</li></ul>
<p>Encontrar la clase III o IV en la exploración bucal preoperatoria crea la expectativa de dificultad; la visión laringoscópica definitiva solo se valora durante el procedimiento. [[K7 s. 570–571]]</p></details>
<p>La sensibilidad de estos hallazgos para detectar la intubación difícil puede ser limitada; la ausencia de hallazgos desfavorables sugiere una intubación relativamente fácil. [[K7 s. 571]] Aunque la exploración dé confianza, continúe la preparación, ya que puede aparecer una dificultad inesperada. [[K7 s. 571]]</p>
<p>El libro señala que cada vez se atiende con más frecuencia a pacientes con un índice de masa corporal de 30 kg/m² o más. [[K7 s. 571]] En la obesidad mórbida, la anatomía de cabeza y cuello puede ser relativamente normal; en algunos pacientes, en cambio, el exceso de tejido faríngeo y el cuello ancho dificultan tanto la intubación como la ventilación con mascarilla. [[K7 s. 571]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro menciona la obesidad mórbida junto con un IMC ≥30 kg/m²; un IMC ≥30 define la obesidad, y el umbral de la obesidad mórbida (clase III) es un IMC ≥40 kg/m².</aside>
<h3>¿Qué pregunta se intenta responder con la ecografía?</h3>
${kl02aSekil('ultrason')}
<ul><li><b>¿Dónde está la tráquea?</b> En el corte transversal, el cartílago denso de los anillos atenúa el haz de ultrasonidos; el área anecoica situada detrás es la sombra acústica. [[K7 s. 572]]</li>
<li><b>¿Por dónde pasa el tubo?</b> Durante el paso traqueal, el movimiento en tiempo real suele distinguirse en el área de ecogenicidad ligeramente aumentada justo por debajo del cartílago. [[K7 s. 572–573]] En el ejemplo de intubación esofágica, las dos líneas ecogénicas paralelas que se ven en el esófago proximal, por detrás y a un lado de la tráquea, corresponden a las paredes interna y externa del tubo. [[K7 s. 573]]</li>
<li><b>¿Dónde está el punto de entrada?</b> La ecografía ayuda a confirmar la posición del tubo; también puede usarse para localizar la membrana cricotiroidea en la cricotiroidotomía de urgencia. [[K7 s. 571–572]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl02a-kanul"><h2>Un paso entre la lengua y la pared posterior de la faringe</h2>
<p class="intro">Bajo anestesia, cuando disminuye el tono muscular de la vía aérea superior, por ejemplo al debilitarse el geniogloso, la lengua y la epiglotis pueden caer hacia atrás y apoyarse en la pared posterior de la faringe. [[K7 s. 574]]</p>
${kl02aSekil('kanul')}
<div class="viz"><div class="viz-head"><h3>Colocación de las cánulas en el corte sagital</h3></div><div data-viz="kl02a_kanul_yerinde_res"><p>La cánula oral sigue la lengua. El extremo de la cánula nasal queda justo por encima de la epiglotis. [[K7 s. 575]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
${kl02aResim('kanul')}
<p>Primero corrija la posición de la cabeza, eleve el mentón o adelante la mandíbula. [[K7 s. 574]] Para mantener el paso abierto, una cánula colocada por la boca o por la nariz crea un canal por el que el gas puede pasar entre la lengua y la pared posterior. [[K7 s. 574]]</p>
<h3>Al elegir la vía oral</h3>
<p>La cánula orofaríngea sigue la curvatura de la lengua y mantiene la lengua y la epiglotis alejadas de la pared posterior. [[K7 s. 575]] En el paciente despierto o bajo anestesia superficial, si los reflejos laríngeos se conservan, durante la colocación pueden aparecer tos e incluso laringoespasmo. [[K7 s. 574]] Suprimir los reflejos y deprimir la lengua con un depresor a veces facilita la colocación de la cánula oral. [[K7 s. 574]]</p>
<ul class="kl02a-boy"><li>Pequeña · Guedel n.º 3 · 80 mm [[K7 s. 574]]</li><li>Mediana · Guedel n.º 4 · 90 mm [[K7 s. 574]]</li><li>Grande · Guedel n.º 5 · 100 mm [[K7 s. 574]]</li></ul>
<h3>Al elegir la vía nasal</h3>
<p>Estime la longitud necesaria por la distancia entre la narina y el orificio del conducto auditivo externo; la cánula nasal debe ser unos 2–4 cm más larga que la oral. [[K7 s. 575]] Su extremo llega justo por encima de la epiglotis. [[K7 s. 575]]</p>
<ul><li><b>Riesgo de sangrado.</b> En el paciente que toma anticoagulantes o con trombocitopenia, puede ser necesario evitar la cánula nasal por el riesgo de epistaxis; si se usa, se avanza con cuidado. [[K7 s. 575]] Aplicar antes un aerosol nasal vasoconstrictor con fenilefrina o clorhidrato de oximetazolina puede reducir el riesgo. [[K7 s. 575]]</li>
<li><b>Fractura de la base del cráneo.</b> Se ha descrito que una sonda nasogástrica penetró en la cavidad craneal; en estos pacientes, tanto la cánula nasofaríngea como la sonda nasogástrica exigen precaución. [[K7 s. 575]]</li>
<li><b>Vía de avance.</b> La cánula nasal, la sonda nasogástrica o el tubo nasotraqueal que se introducen por la nariz se lubrican y se hacen avanzar por el suelo de la fosa nasal. [[K7 s. 575]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02a-pozisyon"><h2>Colocar la cabeza y el tronco</h2>
<p class="intro">La posición de olfateo acerca los ejes oral y faríngeo; la sospecha de patología cervical y la obesidad mórbida modifican la elección de la posición. [[K7 s. 576–577]]</p>
${kl02aSekil('rampa')}${kl02aResim('rampa')}
<figure class="kl02a-aci"><svg viewBox="0 0 300 155" role="img" aria-label="Ángulo entre la mesa horizontal y el soporte elevado 30 grados"><path d="M32 20 L240 140 H32 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><path d="M185 140 A55 55 0 0 1 192.37 112.5" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="140" y="131" fill="var(--ink)" font-size="20">30°</text></svg><figcaption>En la imagen, observe cómo se apoyan la cabeza y el tronco; en este corte, el ángulo de 30° recomendado respecto a la horizontal. [[K7 s. 577]]</figcaption></figure>
<ul><li><b>Procedimiento habitual.</b> Dé al paciente desde el principio la posición que facilite la manipulación de la vía aérea; en la posición de olfateo, el objetivo es la alineación relativa de los ejes oral y faríngeo. [[K7 s. 576]]</li>
<li><b>Sospecha de lesión de la columna cervical.</b> La cabeza se mantiene neutra y el cuello se estabiliza en el eje hasta que el especialista adecuado evalúe las radiografías pertinentes y considere segura la columna cervical. [[K7 s. 576–577]]</li>
<li><b>Obesidad mórbida.</b> En decúbito supino disminuye la CRF; si la ventilación se altera, el nivel de oxígeno desciende más deprisa. [[K7 s. 577]] El ángulo de rampa ascendente recomendado para la cabeza y el tronco es de 30°. [[K7 s. 577]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02a-oksijen"><h2>Si la ventilación se retrasa, ¿cuánto dura la reserva?</h2>
<p class="intro">Siempre que sea posible, se administra oxígeno con mascarilla antes de cualquier manipulación de la vía aérea; el objetivo es aumentar el contenido de oxígeno del gas que queda en el pulmón antes de la inducción. [[K7 s. 577]]</p>
${kl02aSekil('rezerv')}
<p><b>Antes de la inducción.</b> Cuando el paciente respira oxígeno por mascarilla durante unos minutos, se elimina el nitrógeno de la CRF. [[K7 s. 577]] Así, si tras la inducción no puede ventilarse de inmediato, el consumo de oxígeno puede cubrirse durante un tiempo con la reserva pulmonar. [[K7 s. 577]]</p>
<details class="kl02a-detay"><summary>Al calcular la reserva, ¿qué supuestos se hacen?</summary>
<p>Primero mire el depósito: si la fracción de oxígeno dentro de una CRF de 2 L ha alcanzado el 90%, en ese volumen hay aproximadamente 1,8 L de oxígeno (2 L × 0,90). [[K7 s. 577]] Pregúntese después cuánto oxígeno se consume por minuto de ese depósito; el intervalo de consumo normal que da el libro es de 200–250 mL/min. [[K7 s. 577]]</p>
<p>Por ejemplo, en el embarazo no puede suponerse el mismo volumen ni el mismo consumo; mientras la reserva inicial del pulmón se reduce, la necesidad por minuto aumenta. [[K7 s. 577]] En la sepsis, el cambio que destaca el libro es el aumento del consumo, y en la ascitis, la disminución de la CRF. [[K7 s. 577]] En estas situaciones no extrapole directamente al paciente la reserva adicional de 5–8 minutos dada para el paciente normal. [[K7 s. 577]]</p>
<p><a href="#/dersler/fizyoloji/12">Examine la CRF en el esquema de volúmenes · Volúmenes pulmonares estáticos</a></p></details>
<p><b>Durante la apnea.</b> Si hay una vía aérea abierta, el oxígeno administrado en la faringe puede ser aspirado hacia el pulmón incluso sin movimientos respiratorios. [[K7 s. 577]] Con el flujo de oxígeno al 100% descrito en el libro, este mecanismo puede dar tiempo adicional para los intentos repetidos en la vía aérea difícil. [[K7 s. 577]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-maske"><h2>Una mano en la mascarilla y la otra en la bolsa</h2>
<p class="intro">La ventilación con mascarilla tiene dos condiciones: el borde de la mascarilla debe hacer un contacto hermético con la cara y la vía aérea por la que pasará el gas al pulmón debe estar abierta. [[K7 s. 578]]</p>
${kl02aSekil('maske')}${kl02aResim('maske')}
<p>El borde, que se adapta a la forma de la cara, permite que el oxígeno o el gas anestésico procedente del circuito llegue al paciente. [[K7 s. 575]] El orificio de 22 mm de la mascarilla se une al circuito anestésico mediante una conexión en ángulo recto. [[K7 s. 575]] El cuerpo transparente permite ver la condensación de la humedad espirada y, si lo hay, el vómito de inmediato. [[K7 s. 575]]</p>
<p>En algunas mascarillas, en los ganchos alrededor de la abertura se coloca una cinta para la cabeza, con lo que se reduce la necesidad de sujetarla constantemente con la mano. [[K7 s. 575]] El cuerpo poco profundo de la mascarilla pediátrica de Rendell-Baker-Soucek reduce al mínimo el espacio muerto del dispositivo. [[K7 s. 575–576]]</p>
<h3>¿Cuándo usar bolsa y mascarilla?</h3>
<p>En la mayoría de los casos, el primer método de ventilación es la bolsa con mascarilla; la intubación de secuencia rápida y la intubación programada con el paciente despierto son excepciones a este orden. [[K7 s. 577]] En la inducción de secuencia rápida, sobre todo en el paciente con el estómago lleno o con vaciamiento gástrico retrasado, se evita la ventilación con mascarilla para no insuflar el estómago y reducir la probabilidad de aspiración. [[K7 s. 577]] En urgencias, para oxigenar al paciente puede aplicarse ventilación con mascarilla antes del intento de intubación, teniendo en cuenta el riesgo de aspiración. [[K7 s. 577–578]]</p>
<h3>Distinga la función de los dedos</h3>
${kl02aSekil('tutus')}
<div class="viz"><div class="viz-head"><h3>Puntos de contacto de la mano que sujeta la mascarilla</h3></div><div data-viz="kl02a_tutus_res"><p>Compare los puntos de contacto con la mascarilla y la mandíbula en la sujeción con una y con dos manos. [[K7 s. 578–579]]</p></div><p class="viz-cap" aria-live="polite"></p></div>

<ol><li>El pulgar y el índice izquierdos presionan la mascarilla contra la cara, mientras la mano derecha comprime la bolsa reservorio y crea presión positiva. [[K7 s. 578]]</li>
<li>Los dedos medio y anular sujetan la mandíbula ósea; esta sujeción facilita la extensión de la articulación atlantooccipital. [[K7 s. 578]] No aplique presión con los dedos sobre los tejidos blandos vecinos. [[K7 s. 578]]</li>
<li>Coloque el meñique bajo el ángulo mandibular y eleve y adelante la mandíbula; en la sujeción con una mano, este es el movimiento más importante para abrir la vía aérea. [[K7 s. 578]] El libro señala que esta colocación de la mano se enseña con más facilidad si se muestra en un maniquí o en un paciente. [[K7 s. 578]]</li></ol>
<p><b>Si se necesitan dos manos.</b> Mientras los pulgares sujetan la mascarilla, adelante la mandíbula con las yemas de los dedos o los nudillos; así se pueden lograr a la vez la tracción mandibular y el sellado. [[K7 s. 579]] Entonces un ayudante puede comprimir la bolsa o puede utilizarse el ventilador del equipo de anestesia. [[K7 s. 579]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-sorun"><h2>Si el tórax no se eleva</h2>
<p class="intro">En una vía aérea abierta, el tórax se eleva al comprimir la bolsa; si desaparece el movimiento, valore conjuntamente la presión del circuito, el retorno del gas insuflado y el contacto de la mascarilla. [[K7 s. 578–580]]</p>
${kl02aSekil('sorun')}
<p><b>Compruebe la eficacia.</b> Que el tórax no se eleve, que no se detecte CO₂ al final de la espiración y que no se vea vaho en la mascarilla transparente son signos de ventilación ineficaz. [[K7 s. 580]] En la obstrucción causada por laxitud de la vía aérea superior o por exceso de tejido faríngeo, puede usarse una cánula orofaríngea o nasofaríngea. [[K7 s. 580]]</p>
<ul><li><b>Contacto entre el paciente y la mascarilla.</b> La obesidad mórbida, la barba o una deformidad craneofacial pueden dificultar la ventilación con bolsa y mascarilla. [[K7 s. 580]] En el paciente sin dientes, puede ser difícil lograr que el borde de la mascarilla selle bien, sobre todo en las mejillas. [[K7 s. 580]]</li>
<li><b>No insuflar el estómago.</b> Con mascarilla, la presión positiva se limita habitualmente a 20 cmH₂O. [[K7 s. 579]] Aunque se consiga ventilar, una cánula oral o nasofaríngea puede reducir la presión de vía aérea necesaria y la cantidad de gas que pasa al estómago. [[K7 s. 579]]</li>
<li><b>Proteger los nervios.</b> La presión prolongada de la mascarilla puede lesionar ramas de los nervios trigémino o facial. [[K7 s. 579–580]] En la respiración espontánea no hay presión positiva en la vía aérea, por lo que basta una presión leve para el sellado. [[K7 s. 580]] En el uso prolongado, cambie con regularidad la posición de la mascarilla y de las correas. [[K7 s. 580]]</li>
<li><b>Proteger la córnea.</b> Evite que la mascarilla y los dedos toquen el ojo; para reducir el riesgo de abrasión corneal, cierre los párpados con cinta lo antes posible. [[K7 s. 580]]</li></ul>
<details class="kl02a-detay"><summary>¿Ante qué hallazgo conviene mejorar el ajuste de la mascarilla?</summary>
<p>Si la bolsa sigue vaciándose a pesar de la APL cerrada, examine la línea por la que la mascarilla se apoya en la cara; lograr un contacto hermético es difícil sobre todo en las mejillas del paciente sin dientes. [[K7 s. 578–580]] La sujeción con dos manos permite mantener la mascarilla en su sitio y elevar y adelantar la mandíbula al mismo tiempo. [[K7 s. 579]]</p>
<p>Si entra gas pero se impide la espiración, la propia presión excesiva de la mascarilla puede ser el problema. [[K7 s. 579]] En ese caso, en lugar de presionar más, reduzca la fuerza aplicada sobre la mascarilla; si el problema es el efecto de válvula de la tracción mandibular, haga el cambio en la fase espiratoria. [[K7 s. 579]]</p></details>
<p>En la mayoría de los pacientes, la mascarilla y una cánula oral o nasal bastan para mantener abierta la vía aérea. [[K7 s. 579]] En el pasado, la anestesia se mantenía a menudo solo con mascarilla o con TET, mientras que los dispositivos supraglóticos han proporcionado un recurso de rescate cuando la ventilación con mascarilla es inadecuada y una opción de manejo de rutina en el paciente que no requiere intubación. [[K7 s. 580]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="note plain"><b>Escenario.</b> En un paciente con obesidad mórbida, tras la inducción, al comprimir la bolsa la presión del circuito aumenta, el tórax se eleva muy poco y los ruidos respiratorios son débiles. [[K7 s. 571]] [[K7 s. 578]] Empezando por la preparación, ¿cómo interpreta el hallazgo?</div>
<h3>Esquema de respuesta</h3><ol><li>Evalúo la vía aérea mediante la apertura bucal, la clase de Mallampati, la distancia tiromentoniana, el perímetro del cuello y la prueba de mordida del labio superior; incluso con una exploración tranquilizadora, me preparo para la dificultad. [[K7 s. 570–571]]</li>
<li>Compruebo el oxígeno, la ventilación, la aspiración y los dispositivos alternativos de vía aérea; en la obesidad mórbida uso una rampa de 30° y aplico preoxigenación antes de la inducción. [[K7 s. 573–574]] [[K7 s. 577]]</li>
<li>Ante esta combinación de presión y movimiento torácico, evalúo la vía aérea y la tubuladura del circuito en busca de obstrucción. [[K7 s. 578]] Elevo la mandíbula apoyándome en su parte ósea y, si es necesario, sujeto la mascarilla con ambas manos mientras un ayudante comprime la bolsa o utilizo una cánula adecuada. [[K7 s. 578–580]]</li>
<li>Valoro el movimiento torácico, el CO₂ espirado y la condensación en la mascarilla; limito la presión positiva habitualmente a 20 cmH₂O. [[K7 s. 579–580]] Si no se consigue una ventilación adecuada, un dispositivo supraglótico es una opción de rescate. [[K7 s. 580]]</li></ol>
<p><b>Dibuje/Explique.</b> Partiendo de la bolsa, dibuje dos ramas: la bolsa que se vacía a pesar de la APL cerrada y el tórax que no se eleva a pesar de la presión alta. En cada rama, indique el primer punto que comprobaría. [[K7 s. 578]]</p>
<p><b>Preguntas adicionales.</b> ¿Mediante qué dos mecanismos reduce el embarazo la reserva de oxígeno durante la apnea? [[K7 s. 577]] Si se impide la espiración, ¿cómo modifica la sujeción con dos manos? [[K7 s. 579]] ¿Qué colocación errónea del tubo no descarta la detección continua de CO₂ mediante capnografía? [[K7 s. 563]]</p></section>
<section class="wrap blk ders-sec" id="kl02a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La pérdida bilateral aguda del nervio recurrente puede causar estridor; en la pérdida bilateral del nervio laríngeo superior, en cambio, la voz puede fatigarse y la vía aérea se conserva. [[K7 s. 568]]</li>
<li>Incluso si la vía aérea parece fácil de manejar, hay que prepararse para una dificultad inesperada. [[K7 s. 571]]</li>
<li>La preoxigenación elimina el nitrógeno de la CRF; una reserva pequeña o un consumo alto acortan el tiempo ganado en la apnea. [[K7 s. 577]]</li>
<li>Ante una bolsa que se vacía con la APL cerrada, busque una fuga; ante poco movimiento torácico con presión alta, busque una obstrucción de la vía aérea o del circuito. [[K7 s. 578]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/01b">← Premedicación, documentación perioperatoria y discusión de casos</a><a href="#/dersler/klinik/02b">Siguiente: Dispositivos supraglóticos de vía aérea, laringoscopios y videolaringoscopia →</a></nav></section>`
};
