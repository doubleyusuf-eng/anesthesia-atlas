VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02d-1'] = {
  no:1, kok:'Hallazgos del monitor tras la intubación', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 618–624]]',
  onermeler:[
    {t:'En la ventilación jet, una oxigenación adecuada descarta la posibilidad de hipercapnia.',d:false,n:'Aunque la oxigenación sea adecuada, el dióxido de carbono puede acumularse. [[K7 s. 618]]'},
    {t:'Una caída brusca del dióxido de carbono al final de la espiración puede deberse a una fuga del circuito.',d:true,n:'Se consideran conjuntamente la fuga, la embolia pulmonar y la caída brusca del gasto cardiaco. [[K7 s. 620]]'},
    {t:'Con la flexión del cuello, la punta del tubo suele alejarse de la carina.',d:false,n:'La flexión suele acercar la punta del tubo a la carina. [[K7 s. 624]]'},
    {t:'El balón de un tubo colocado de forma superficial puede palparse sobre el cartílago tiroides.',d:true,n:'Un balón que se nota a nivel laríngeo sugiere una profundidad insuficiente. [[K7 s. 624]]'},
    {t:'El descenso de la presión en la vía aérea es un hallazgo típico de la acodadura del tubo.',d:false,n:'La acodadura puede elevar la presión, mientras que un descenso sugiere una fuga o una extubación accidental. [[K7 s. 620]]'}
  ]
};
VERI.sorular['kl02d-2'] = {
  no:2, kok:'Extubación y reflejos laríngeos', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 620–625]]',
  onermeler:[
    {t:'Que el paciente contenga la respiración al aspirarle la faringe sugiere una anestesia superficial.',d:true,n:'La tos o la contención de la respiración indican que la respuesta al estímulo persiste. [[K7 s. 620]]'},
    {t:'En la extubación con el paciente despierto, la tos contra el tubo puede aumentar la presión intraocular.',d:true,n:'El aumento de presión que acompaña a la tos también eleva la presión intraocular. [[K7 s. 620]]'},
    {t:'La disfonía tras la extubación puede deberse a una lesión del nervio laríngeo recurrente.',d:true,n:'La parálisis de la cuerda vocal afecta tanto a la voz como a la protección frente a la aspiración. [[K7 s. 623]]'},
    {t:'Aplicar gel de anestésico local en el tubo traqueal reduce el dolor de garganta posoperatorio.',d:false,n:'Los estudios no han mostrado una reducción y en algunos las molestias aumentaron. [[K7 s. 623]]'},
    {t:'Durante el laringoespasmo, un esfuerzo inspiratorio intenso puede provocar edema pulmonar.',d:true,n:'La gran presión intratorácica negativa generada contra una vía aérea cerrada puede causar edema. [[K7 s. 625]]'}
  ]
};
VERI.sorular['kl02d-3'] = {
  no:3, kok:'Absceso submandibular e intubación con el paciente despierto', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 628–634]]',
  onermeler:[
    {t:'Una infección limitada al suelo de la boca suele impedir la intubación nasal.',d:false,n:'La vía nasal suele poder utilizarse, mientras que la afectación de la hipofaringe que se extiende hasta el nivel del hioides dificulta el paso translaríngeo. [[K7 s. 628]]'},
    {t:'El glicopirrolato reduce las secreciones de la vía aérea superior sin atravesar la barrera hematoencefálica.',d:true,n:'Esta propiedad respalda su elección como premedicación en el caso. [[K7 s. 630]]'},
    {t:'La inyección transtraqueal de lidocaína se realiza al final de la inspiración.',d:false,n:'La fuente describe la inyección al final de la espiración, una vez confirmada la posición intratraqueal. [[K7 s. 631]]'},
    {t:'El espray de benzocaína puede causar metahemoglobinemia.',d:true,n:'Por este riesgo, los autores prefieren la lidocaína. [[K7 s. 632]]'},
    {t:'Tras el paso del fibroscopio por una mascarilla laríngea de intubación, la posición puede confirmarse viendo la carina.',d:true,n:'Si la ventilación es adecuada, el broncoscopio cargado con el tubo se pasa por la mascarilla y se ve la carina. [[K7 s. 634]]'}
  ]
};

const KL02D_RESIMLER = (() => {
  const nokta = (x,y,ad,metin)=>({x,y,ad,metin});
  return {
    tel_res:{
      baslik:'Catéter, guía y tubo en la técnica de Seldinger',
      giris:'Siga el mismo punto de entrada cricotiroideo en tres vistas. [[K7 s. 616–618]]',
      gorunumler:[
        {ad:'Catéter',resim:'../img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[0,0,336,342],noktalar:[
          nokta(222,49,'Hioides','En el bloqueo laríngeo superior se palpa el asta mayor. [[K7 s. 631]]'),
          nokta(220,121,'Cartílago tiroides','La membrana cricotiroidea se sitúa por debajo de este cartílago. [[K7 s. 616]]'),
          nokta(221,169,'Membrana cricotiroidea','El catéter atraviesa esta membrana. [[K7 s. 616]]'),
          nokta(220,213,'Cartílago cricoides','La membrana se encuentra entre este cartílago y el cartílago tiroides. [[K7 s. 616]]'),
          nokta(224,270,'Anillos traqueales','El catéter atraviesa la membrana y entra en la luz de la tráquea. [[K7 s. 616]]'),
          nokta(261,200,'Catéter','La aspiración de aire con la jeringa indica que se ha entrado en la tráquea. [[K7 s. 616]]')
        ]},
        {ad:'Guía metálica',resim:'../img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[340,0,338,342],noktalar:[
          nokta(418,178,'Guía metálica','La guía se avanza hasta la tráquea a través del catéter. [[K7 s. 616]]')
        ]},
        {ad:'Dilatador y tubo',resim:'../img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[680,0,344,342],noktalar:[
          nokta(974,286,'Dilatador','La punta cónica avanza sobre la guía y ensancha la vía de entrada. [[K7 s. 616]]'),
          nokta(809,187,'Tubo respiratorio','Una vez pasado el dilatador sobre la guía, se coloca el tubo respiratorio. [[K7 s. 616]]')
        ]}
      ]
    },
    blok_res:{
      baslik:'Tres lugares de bloqueo en la intubación con el paciente despierto',
      giris:'Seleccione las tres dianas en la boca y el cuello. [[K7 s. 630–631]]',
      gorunumler:[{ad:'Vista lateral',resim:'../img/klinik/02d-blok.webp',en:1024,boy:936,noktalar:[
        nokta(598,312,'Base del arco palatogloso','La inyección bilateral en la base del pliegue amigdalino anterior bloquea las ramas del nervio glosofaríngeo. [[K7 s. 630–631]]'),
        nokta(669,436,'Membrana tirohioidea','La rama interna del nervio laríngeo superior se aborda 1 cm por debajo del asta mayor del hioides. [[K7 s. 631]]'),
        nokta(498,729,'Membrana cricotiroidea','En el bloqueo transtraqueal se atraviesa esta membrana y se confirma la posición intraluminal aspirando aire. [[K7 s. 631]]')
      ]}]
    },
    boyun:{baslik:'Dos membranas distintas en la parte anterior del cuello',giris:'En el acceso frontal del cuello se atraviesa la membrana cricotiroidea. [[K7 s. 616]] La rama interna del nervio laríngeo superior perfora la membrana tirohioidea. [[K7 s. 631]]',
    gorunumler:[{ad:'Frontal',resim:'../img/klinik/02d-boyun.webp',en:1024,boy:683,noktalar:[
      nokta(510,113,'Hioides','En la descripción del bloqueo laríngeo superior, lo primero que se localiza es el hueso hioides. [[K7 s. 631]]'),
      nokta(489,169,'Membrana tirohioidea','La rama interna del nervio laríngeo superior atraviesa esta membrana. [[K7 s. 631]]'),
      nokta(507,302,'Cartílago tiroides','Palpar el balón a este nivel sugiere una profundidad insuficiente del tubo. [[K7 s. 624]]'),
      nokta(508,431,'Membrana cricotiroidea','Esta es la membrana que se abre con una incisión horizontal en la cricotirotomía quirúrgica y por la que se coloca el tubo respiratorio. [[K7 s. 616]]')
    ]}]},
    stabilizasyon:{baslik:'Sostén de la cabeza en la estabilización en línea',giris:'En el ejemplo del libro sobre laringoscopia con sospecha de lesión cervical, un miembro del equipo mantiene inmóviles la cabeza y el cuello. [[K7 s. 629]]',
    gorunumler:[{ad:'Apoyo cefálico',resim:'../img/klinik/02d-stabilizasyon.webp',en:1024,boy:1086,noktalar:[
      nokta(320,300,'Sostén manual','Una persona sujeta la cabeza para evitar el movimiento de la cabeza y el cuello durante la laringoscopia. [[K7 s. 629]]'),
      nokta(666,681,'Collarín cervical','En la práctica que describe el libro, el collarín cervical colocado se deja en su sitio. [[K7 s. 629]]'),
      nokta(169,566,'Tabla espinal','Durante la laringoscopia el paciente se apoya sobre una tabla espinal. [[K7 s. 629]]')
    ]}]},
    maske:{baslik:'Mascarilla laríngea de intubación',giris:'El canal de la mascarilla permite, si la ventilación es adecuada, hacer avanzar hasta la tráquea un broncoscopio cargado con el tubo. [[K7 s. 634]]',
    gorunumler:[{ad:'Aspecto externo del dispositivo',resim:'../img/klinik/02d-laringeal-maske.webp',en:1024,boy:683,noktalar:[
      nokta(71,101,'Abertura proximal','Por aquí entra en el canal de la mascarilla, con ventilación adecuada, el fibrobroncoscopio cargado con el TET. [[K7 s. 634]]'),
      nokta(282,408,'Canal de intubación','El broncoscopio y el TET cargado sobre él pueden avanzar por el canal de la mascarilla. [[K7 s. 634]]'),
      nokta(800,576,'Mascarilla laríngea','Cuando fracasa la intubación con videolaringoscopio e introductor de intubación, el libro recomienda probar la mascarilla laríngea de intubación. [[K7 s. 634]]')
    ]}]}
  };
})();

// Şekil kurulunca bu metinlerden yalnız seçilen yol görünür.
const KL02D_SEMALAR = {
  tel:[
    ['Entrada','Membrana cricotiroidea','Catéter traqueal','El catéter conectado a la jeringa se avanza a través de la membrana cricotiroidea. [[K7 s. 616]] Poder aspirar aire con la jeringa antes de pasar la guía indica que se está dentro de la tráquea. [[K7 s. 616]]'],
    ['Guía','Luz del catéter','Guía traqueal','La guía metálica se avanza hasta la tráquea a través del catéter. [[K7 s. 616]] Al retirar el catéter, la guía mantiene la vía de entrada y se hace una incisión en la piel en el punto por donde entra la guía. [[K7 s. 617]]'],
    ['Dilatación','Dilatador sobre la guía','Tubo respiratorio','El dilatador se avanza sobre la guía metálica. [[K7 s. 616]] El tubo y el introductor se pasan juntos sobre la guía y se colocan en la tráquea. [[K7 s. 618]]']
  ],
  monitor:[
    ['Saturación ↓','Oxígeno y ventilación','Auscultar ambos pulmones','Al revisar el circuito, compare los ruidos de ambos hemitórax. [[K7 s. 619]] Hay que pensar especialmente en la progresión del tubo hacia un bronquio en el niño y en la baja capacidad residual funcional y la atelectasia en el obeso. [[K7 s. 619]]'],
    ['ETCO₂ ↓','Circulación o circuito','Embolia · fuga','En una caída brusca, el diagnóstico diferencial incluye la tromboembolia pulmonar y la embolia aérea venosa. [[K7 s. 620]] Otro suceso que reduzca bruscamente el gasto cardiaco o una fuga del circuito pueden producir la misma señal. [[K7 s. 620]]'],
    ['ETCO₂ ↑','Eliminación o producción','Absorbente y circuito','En la hipoventilación, la eliminación puede ser insuficiente. [[K7 s. 620]] Busque un aumento de la producción en la sepsis y la hipertermia maligna y, en el circuito, un absorbente agotado o una avería. [[K7 s. 620]]'],
    ['Presión ↑','Permeabilidad del tubo','Distensibilidad pulmonar','Compruebe la permeabilidad aspirando el tubo. [[K7 s. 620]] La auscultación puede ayudar a distinguir broncoespasmo, edema, tubo en un bronquio o neumotórax. [[K7 s. 620]]'],
    ['Presión ↓','Integridad del circuito','¿Sigue el tubo en su sitio?','Si en el mismo circuito se observa una presión de la vía aérea más baja, se busca una fuga. [[K7 s. 620]] Una extubación accidental también puede causar este cambio. [[K7 s. 620]]']
  ],
  derinlik:[
    ['Esófago','Paso entre cuerdas','CO₂ en la espiración','Compruebe que el tubo pasa entre las cuerdas y busque CO₂ en el gas espirado. [[K7 s. 623]] El gorgoteo sobre el estómago y la ausencia de ruidos respiratorios bilaterales son signos de alarma de colocación esofágica. [[K7 s. 623]]'],
    ['Muy profunda','Bronquio principal','Ruidos unilaterales','Aunque la colocación traqueal se haya confirmado antes, que los ruidos pasen a ser unilaterales sugiere intubación bronquial. [[K7 s. 623–624]] No notar el balón en la escotadura esternal al inflarlo, la mayor rigidez de la bolsa reservorio y una presión pico elevada apoyan esta posibilidad. [[K7 s. 624]]'],
    ['Muy superficial','Balón en la laringe','Paso a la hipofaringe','Si el balón se nota sobre el cartílago tiroides al inflarlo, puede que el tubo no haya avanzado lo suficiente. [[K7 s. 624]] El balón puede lesionar la laringe y la punta del tubo puede deslizarse hacia arriba, a la hipofaringe. [[K7 s. 624]]']
  ],
  duzey:[
    ['Tos','Anestesia superficial','Posponer la extubación','El riesgo de laringoespasmo es alto en el paciente que tose o contiene la respiración en respuesta a la aspiración faríngea. [[K7 s. 620]] Se evita este periodo de transición entre la anestesia profunda y la vigilia. [[K7 s. 620]]'],
    ['Sin respuesta','Anestesia profunda','Sopesar el riesgo de aspiración','La ausencia de respuesta al estímulo sugiere una anestesia profunda. [[K7 s. 620]] Si los efectos de la tos son inconvenientes, puede considerarse esta opción, pero hay que tener en cuenta el riesgo de aspiración y la capacidad de proteger después la vía aérea. [[K7 s. 620–621]]'],
    ['Movimiento dirigido','Paciente despierto','Prepararse para la tos','La apertura ocular o un movimiento dirigido indican que el paciente está suficientemente despierto. [[K7 s. 620]] Se tienen en cuenta los aumentos de presión por la tos con el tubo colocado y, sobre todo en el paciente asmático, el broncoespasmo. [[K7 s. 620]]']
  ],
  cikis:[
    ['Preparación','Fuerza y plano anestésico','Aspirar la faringe','Demuestre que el efecto del bloqueante neuromuscular ha desaparecido lo suficiente. [[K7 s. 620]] Tanto si se extuba al paciente bajo anestesia profunda como si se hace cuando está despierto se limpia la faringe para reducir el riesgo de aspirar sangre y secreciones. [[K7 s. 621]]'],
    ['Oxígeno','Con el tubo colocado','100% oksijen','Tras retirar el tubo puede que no se pueda restablecer la vía aérea. [[K7 s. 621]] Por ello se ventila al paciente con oxígeno al 100% mientras el tubo sigue en la tráquea. [[K7 s. 621]]'],
    ['Retirada del tubo','Soltar cinta · desinflar balón','Un solo movimiento suave','Suelte la cinta o la fijación del tubo inmediatamente antes de la extubación y desinfle el balón. [[K7 s. 621]] Tras retirar el tubo en un solo movimiento suave, coloque una mascarilla de oxígeno sobre la cara. [[K7 s. 621]]'],
    ['Traslado','Mascarilla facial','Traslado a recuperación','Tras retirar el tubo cambia la vía por la que se administra el oxígeno. [[K7 s. 621]] La administración de oxígeno con mascarilla facial continúa también durante el traslado a la unidad de cuidados posanestésicos. [[K7 s. 621]]']
  ],
  perfuzyon:[
    ['La fuga cesa','Generalmente ≥20 mmHg','El flujo local cae un 75%','En la ventilación con presión positiva de rutina, incluso un balón inflado solo lo justo para sellar reduce el flujo sanguíneo en la zona de contacto. [[K7 s. 623]] El libro cifra en un 75% la reducción del flujo sanguíneo traqueal en esta situación. [[K7 s. 623]]'],
    ['Compresión capilar','Unos 30 mmHg','Lesión isquémica','Una compresión mantenida sobre tejidos sensibles puede causar isquemia cuando supera la presión capilar-arteriolar, de unos 30 mmHg. [[K7 s. 622–623]] A la inflamación pueden seguir ulceración, granulación y estenosis. [[K7 s. 623]]'],
    ['La perfusión disminuye','Hipotensión o presión añadida','El flujo de la mucosa puede cesar','El inflado adicional del balón o la hipotensión inducida pueden interrumpir por completo el flujo sanguíneo de la mucosa. [[K7 s. 623]] Al valorar la presión en la misma zona también importa el estado circulatorio del paciente. [[K7 s. 623]]']
  ],
  zaman:[
    ['Intubación','Paso de la hoja y del tubo','Traumatismo · respuesta refleja','En el momento de la intubación, además del traumatismo dental y de partes blandas, se debe descartar la colocación errónea. [[K7 s. 621]] La perforación del balón y el laringoespasmo también pueden aparecer en esta fase. [[K7 s. 622]]'],
    ['Tubo colocado','Presión y desplazamiento','Mucosa · permeabilidad del tubo','Aunque el tubo parezca fijo, el balón puede desplazarse a nivel laríngeo o producirse una intubación bronquial. [[K7 s. 622]] La ulceración en las superficies de contacto y la obstrucción del tubo son problemas distintos del mismo periodo. [[K7 s. 622]]'],
    ['Tubo retirado','Voz y vía aérea','Edema · aspiración','La disfonía puede deberse a parálisis de la cuerda vocal o a un granuloma. [[K7 s. 622]] Además del edema y la estenosis, que afectan a la permeabilidad de la vía aérea, evalúe la disfunción laríngea que afecta a la seguridad de la deglución. [[K7 s. 622]]']
  ],
  spazm:[
    ['Desencadenante','Secreciones o tubo','Cierre de la glotis','La estimulación sensitiva del nervio laríngeo superior puede provocar una contracción intensa e involuntaria de los músculos laríngeos. [[K7 s. 625]] En la extubación, el paso del tubo o las secreciones en la faringe pueden desencadenar este reflejo. [[K7 s. 625]]'],
    ['Primera respuesta','Mascarilla y bolsa','Presión positiva suave','Las opciones del libro son la ventilación con presión positiva suave con oxígeno al 100% o lidocaína intravenosa a 1–1,5 mg/kg. [[K7 s. 625]] Una inspiración intensa contra una vía aérea cerrada puede provocar edema pulmonar por presión negativa. [[K7 s. 625]]'],
    ['Espasmo e hipoxia','Succinilcolina','Ventilación controlada','Si el espasmo persiste y aparece hipoxia, puede ser necesaria succinilcolina a 0,25–0,5 mg/kg. [[K7 s. 625]] El objetivo es relajar los músculos laríngeos para poder pasar a la ventilación controlada. [[K7 s. 625]]']
  ],
  vaka:[
    ['Trismo','Apertura bucal limitada','Planificar intubación en vigilia','En el caso del absceso, el trismo limita la apertura bucal y la tomografía computarizada muestra la vía aérea desplazada a la izquierda. [[K7 s. 629]] Aunque la mascarilla parezca encajar, son motivos para aplazar la inducción. [[K7 s. 629]]'],
    ['Riesgo de aspirar pus','Riesgo de aspiración','Preservar los reflejos','Que el absceso drene hacia la boca aumenta la posibilidad de neumonía por aspiración. [[K7 s. 628]] En el paciente con este riesgo puede ser más adecuado limitar la anestesia local a las fosas nasales. [[K7 s. 632]]'],
    ['Tumefacción del cuello','Anatomía alterada','Equipo quirúrgico experimentado','En teoría, se podría introducir una guía o un catéter por vía retrógrada, pero la tumefacción y la alteración anatómica de este caso dificultan su aplicación. [[K7 s. 632–633]] Es importante disponer de inmediato de ayuda experimentada. [[K7 s. 633]]']
  ],
  blok:[
    ['Orofaringe','Arco palatogloso','Ramas glosofaríngeas','Las ramas que llevan la sensibilidad del tercio posterior de la lengua y de la orofaringe se abordan en ambos lados. [[K7 s. 630]] En la base del pliegue amigdalino anterior se inyectan 2 mL de anestésico local a cada lado. [[K7 s. 630]]'],
    ['Laríngeo superior','Asta mayor del hioides','Membrana tirohioidea','Localice el punto donde la rama interna perfora la membrana tirohioidea tomando como referencia el asta mayor del hioides. [[K7 s. 631]] El libro describe 3 mL de lidocaína al 2% a 1 cm por debajo del asta, a cada lado. [[K7 s. 631]]'],
    ['Tráquea','Membrana cricotiroidea','Final de la espiración','Que entre aire en la jeringa al atravesar la membrana confirma la posición traqueal. [[K7 s. 631]] Los 4 mL de lidocaína al 4% administrados al final de la espiración se distribuyen con la inspiración y la tos siguientes. [[K7 s. 631]]']
  ],
  kurtarma:[
    ['Fallo de VL con introductor','Mascarilla de intubación','Evaluar la ventilación','Si en una dificultad inesperada fracasa la intubación con videolaringoscopio e introductor de intubación, se prueba la mascarilla laríngea de intubación. [[K7 s. 634]] Para el paso posterior del fibroscopio, la ventilación a través de la mascarilla debe ser adecuada. [[K7 s. 634]]'],
    ['Ventilación adecuada','FBC y tubo por la ML','Ver la carina','Primero se carga el TET en el fibrobroncoscopio y este se dirige a la tráquea a través de la mascarilla laríngea. [[K7 s. 634]] Para confirmar la posición se ve la carina al final de la tráquea. [[K7 s. 634]]'],
    ['Imposible oxigenar','Tampoco se puede intubar','Acceso frontal del cuello','En la rama en la que la ventilación resulta insuficiente, si fracasan tanto la intubación como la oxigenación, se necesita un acceso frontal del cuello. [[K7 s. 616]] El libro recomienda que el equipo local practique en simulación su método preferido antes de la urgencia. [[K7 s. 619]]']
  ]
};

(() => {
  // Her metin parçası tek bir kaynak sayfasına veya sayfa aralığına bağlıdır.
  const bilgi = (sayfa, metin) => metin.split(/(?<=\.)\s+/u)
    .map(cumle => cumle + ' [[K7 s. ' + sayfa + ']]').join(' ');
  const kart = (ad, sayfa, metin) => '<div class="card"><h3>'+ad+'</h3><p>'+bilgi(sayfa,metin)+'</p></div>';
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head">'+ad+'</div><div data-viz="kl02d_'+id+'">'+(KL02D_RESIMLER[id] ? KL02D_RESIMLER[id].gorunumler[0].noktalar.map(n=>'<p><b>'+n.ad+'</b> '+n.metin+'</p>').join('') : '')+(KL02D_SEMALAR[id] || []).map(([ad,,,metin])=>'<p><b>'+ad+'</b> '+metin+'</p>').join('')+'</div><p class="viz-cap"></p></div>';
  const nav = [['fona','Acceso frontal del cuello'],['izlem','Hallazgos del monitor'],['konum','Posición del tubo'],['ekstubasyon','Extubación'],['hasar','Complicaciones'],['refleks','Respuestas reflejas'],['vaka','Caso de absceso'],['blok','Intubación con el paciente despierto'],['kurtarma','Plan de rescate'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  SAYFALAR['dersler/klinik/02d'] = {
    grup:'dersler', eyebrow:'Clínica · Capítulo 2 · Lección 02d', baslik:'Vía aérea quirúrgica, extubación, complicaciones y manejo de la vía aérea difícil',
    lede:'Si la saturación cae tras colocar el tubo, ¿qué comprueba primero? En un paciente con trismo, ¿cómo pasa a la inducción sin perder la vía aérea?',
    html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad],i)=>'<button type="button" data-scroll="kl02d-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl02d-fona"><h2>¿Cuándo se necesita un acceso frontal del cuello?</h2>
<p class="intro">${bilgi(616,'Cuando fracasan a la vez la intubación y la oxigenación, se necesita un acceso frontal del cuello (FONA). En pacientes seleccionados, también puede establecerse de antemano si se prevé esta situación.')}</p>
${sekil('boyun','Distinga las membranas')}
${sekil('tel','Función de la guía en el equipo de Seldinger')}
${sekil('tel_res','Catéter, guía y tubo en la técnica de Seldinger')}
<p>${bilgi(616,'La traqueostomía suele ser una intervención quirúrgica electiva. Entre las opciones de urgencia están la cricotirotomía quirúrgica, la cricotirotomía con catéter o aguja, la ventilación jet transtraqueal y la intubación retrógrada.')}</p>
<div class="kl02d-kartlar">
${kart('Acceso con bisturí', '616–619','En la cricotirotomía quirúrgica, la membrana cricotiroidea se abre con una incisión horizontal y se coloca el tubo respiratorio. El enfoque de la Difficult Airway Society que recoge el libro prefiere para el acceso frontal del cuello el bisturí, el introductor de intubación y un tubo endotraqueal (TET) pequeño.')}
${kart('Acceso sobre guía','616–618','En el equipo de Seldinger, el catéter conectado a una jeringa se pasa a través de la membrana hasta la tráquea. Al aspirar aire se avanza la guía metálica, se retira el catéter y se hace una incisión en el punto de entrada de la guía. El dilatador se avanza sobre la guía y después se coloca en la tráquea el tubo junto con su introductor.')}
${kart('Oxígeno por catéter',618,'Una cánula intravenosa de 16 G o 14 G unida a una jeringa se avanza a través de la membrana en dirección a la carina y se aspira aire. Si hay un sistema jet, se conecta, se fija la cánula y se administra oxígeno en pulsos breves de un segundo. La presión puede expulsar la cánula, y la administración de oxígeno bajo la piel puede causar un enfisema grave.')}
${kart('Vía espiratoria',618,'Es necesario que el gas administrado pueda salir para evitar el barotrauma. Puede aparecer enfisema subcutáneo o mediastínico, y el dióxido de carbono puede acumularse aunque la oxigenación parezca adecuada. Tras la ventilación jet transitoria suele hacer falta una vía aérea quirúrgica o la intubación traqueal. El libro señala que, en el rescate, se prefiere cada vez más la cricotirotomía con bisturí a la técnica jet.')}
${kart('Si no hay sistema jet',618,'El libro describe cómo conectar al catéter una jeringa de 3 mL, retirar el émbolo y encajar en el cuerpo de la jeringa el conector de un TET de 7,0 mm de diámetro interno. A partir de ahí puede conectarse el circuito respiratorio o una bolsa autohinchable. Este montaje también requiere una salida suficiente para la espiración.')}
${kart('Vía retrógrada','618–619','La guía situada dentro del catéter que atraviesa la membrana se dirige hacia la cabeza y se saca por la boca o la nariz. El extremo en el cuello se sujeta con una pinza para que no desaparezca por la membrana. La guía se pasa por un fibrobroncoscopio (FBC) cargado con el tubo para ayudar en la colocación y la confirmación. Como alternativa, se avanza un TET pequeño sobre la guía y, cuando la posición es correcta, se retira la guía. Una aguja epidural y un catéter pasados por la membrana también pueden sustituir a la guía.')}
</div><p>${bilgi(619,'Se recomienda especialmente practicar en simulación los métodos preferidos localmente, para que el equipo pueda usar una técnica que conozca en una urgencia.')}</p>
<a href="#/dersler/anatomi/01c">Repase la anatomía de la laringe →</a></section>

<section class="wrap blk ders-sec" id="kl02d-izlem"><h2>¿Qué señal ha cambiado tras colocar el tubo?</h2>
<p class="intro">${bilgi(619,'Al colocar el tubo se auscultan de inmediato los ruidos respiratorios en ambos pulmones. La medición del dióxido de carbono al final de la espiración (ETCO₂) mediante capnografía con onda es el método de referencia, pero la producción de CO₂ requiere que haya gasto cardiaco.')}</p>
${sekil('monitor','Seleccione el cambio en el monitor')}
<div class="kl02d-kartlar">
${kart('La saturación está cayendo',619,'Sobre todo en el lactante y el niño pequeño, el avance del tubo hacia un bronquio es una causa frecuente. Se comprueba si la fuente de oxígeno está abierta, si se ventila al paciente y si el circuito está íntegro. Casi cualquier enfermedad pulmonar puede causar un desajuste entre ventilación y perfusión.')}
${kart('Compare los pulmones',619,'Al buscar ruidos respiratorios bilaterales se escuchan sibilancias, roncus y crepitantes. Si la causa no está clara, durante la operación puede hacer falta una radiografía de tórax o una ecografía a pie de cama. La broncoscopia con fibra óptica muestra la posición del tubo y permite además limpiar los tapones de moco.')}
${kart('Medidas para la oxigenación',619,'En el broncoespasmo se administra un broncodilatador y se profundiza la anestesia inhalatoria. En el paciente obeso, la capacidad residual funcional reducida y la atelectasia pueden contribuir a la desaturación. Aplicar presión positiva al final de la espiración puede mejorar la oxigenación.')}
${kart('El ETCO₂ está cayendo',620,'Ante una caída brusca se piensa en tromboembolia pulmonar y embolia aérea venosa. También se investigan otras causas que reducen bruscamente el gasto cardiaco y una fuga del circuito.')}
${kart('El ETCO₂ está subiendo',620,'La hipoventilación, el aumento de la producción de CO₂ en la hipertermia maligna o la sepsis, el absorbente de CO₂ agotado y una avería del circuito respiratorio son posibilidades distintas.')}
${kart('La presión de la vía aérea cambia',620,'Una subida sugiere obstrucción o acodadura del tubo, o una disminución de la distensibilidad (compliancia) pulmonar. La permeabilidad del tubo se comprueba mediante aspiración. En la auscultación se buscan signos de broncoespasmo, edema pulmonar, intubación bronquial y neumotórax. Ante un descenso de la presión se investiga una fuga del circuito o una extubación accidental.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-konum"><h2>¿Está a la profundidad correcta el tubo que se ve en la tráquea?</h2>
<p class="intro">${bilgi('623–624','Ver el tubo pasar entre las cuerdas vocales ayuda a descartar la intubación esofágica. Un tubo que ha entrado en la tráquea aún puede haber avanzado hasta un bronquio principal o tener el balón a nivel laríngeo.')}</p>
${sekil('derinlik','Relacione la posición con los hallazgos')}
<div class="kl02d-kartlar">
${kart('Esófago',623,'Una intubación esofágica no detectada puede tener consecuencias devastadoras. Observe el paso del tubo entre las cuerdas, ausculte ambos hemitórax y compruebe si se oye un gorgoteo sobre el estómago durante la ventilación. El CO₂ espirado es el indicador automático más fiable. La radiografía de tórax, la ecografía de la vía aérea o el FBC pueden ayudar a confirmar la posición del tubo.')}
${kart('Bronquio principal','623–624','Un tubo que se avanza demasiado suele entrar en el bronquio principal derecho, porque el ángulo que forma este con la tráquea es menos agudo que el del izquierdo. Son indicios los ruidos respiratorios unilaterales, la hipoxia inesperada, no notar el balón en la escotadura esternal al inflarlo y la mayor rigidez de la bolsa reservorio. La presión inspiratoria máxima puede aumentar. Con concentraciones altas de oxígeno inspirado, la pulsioximetría no revela este error de forma fiable.')}
${kart('Movimiento de la laringe y del cuello',624,'Un balón que se nota sobre el cartílago tiroides sugiere que el tubo está colocado de forma superficial. Son posibles el traumatismo laríngeo y el deslizamiento de la punta del tubo hacia la hipofaringe. La evaluación mínima incluye la auscultación pulmonar, la capnografía de rutina y, si es necesario, la palpación del balón. La posición se vuelve a confirmar cuando cambia la postura. La extensión del cuello o la rotación lateral suelen alejar la punta de la carina, y la flexión la acerca.')}
</div>
${sekil('hareket','¿Hacia dónde desplaza la punta del tubo el movimiento del cuello?')}
<p class="viz-foot">Representación esquemática · La posición del tubo se comprueba cuando se recoloca al paciente. [[K7 s. 624]]</p>
<div class="kl02d-kartlar">
${kart('Reconozca la perforación',624,'Se evitan los intentos forzados. La intubación esofágica puede provocar rotura y mediastinitis. Son signos de alarma el dolor de garganta intenso, la fiebre, la sepsis y el enfisema subcutáneo detectado por crepitación. Para evitar la muerte se requiere una actuación precoz. Ante la sospecha de perforación esofágica se recomienda consultar con otorrinolaringología o cirugía torácica. Los intentos forzados repetidos o la presión excesiva del balón sobre la cara inferior de las cuerdas pueden lesionarlas.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-ekstubasyon"><h2>Elegir el momento adecuado para la extubación</h2>
<p class="intro">${bilgi(620,'Por lo general, el paciente se extuba con anestesia profunda o cuando despierta. En ambas opciones hay que demostrar antes una recuperación suficiente del bloqueo neuromuscular.')}</p>
${sekil('duzey','¿Cómo influye la respuesta a la aspiración faríngea en la decisión?')}
<div class="kl02d-kartlar">
${kart('Anestesia superficial',620,'Contener la respiración o toser durante la aspiración de la faringe sugiere un nivel superficial. Como en este periodo de transición entre la anestesia profunda y la vigilia aumenta el riesgo de laringoespasmo, se evita retirar el tubo. La ausencia total de respuesta al estímulo es compatible con anestesia profunda. La apertura ocular o un movimiento dirigido sugieren que el paciente está suficientemente despierto para la extubación.')}
${kart('La carga de la extubación con el paciente despierto',620,'Que el paciente despierto tosa contra el tubo aumenta la frecuencia cardiaca y la presión venosa central y arterial. También suben las presiones intracraneal, intraabdominal e intraocular. Puede producirse dehiscencia de la herida o aumentar el sangrado. En el paciente asmático, la presencia del tubo estando despierto puede desencadenar broncoespasmo.')}
${kart('Reducir la respuesta','620–621','Algunos profesionales administran 1,5 mg/kg de lidocaína intravenosa 1–2 min antes de la aspiración y la extubación para limitar los efectos de la tos. En el paciente que no tolere esos efectos puede preferirse la extubación profunda. Para esta elección, el riesgo de aspiración debe ser bajo y no debe esperarse dificultad para mantener la permeabilidad de la vía aérea tras retirar el tubo.')}
</div>
${sekil('cikis','Orden de la extubación y del traslado')}
<div class="kl02d-kartlar">
${kart('Antes de retirar el tubo',621,'Se aspira bien la faringe para reducir el riesgo de aspirar sangre y secreciones. Como tras retirar el tubo puede resultar difícil restablecer la vía aérea, se ventila al paciente con oxígeno al 100%. Inmediatamente antes se suelta la cinta o la fijación del tubo y se desinfla el balón.')}
${kart('Durante la retirada y el traslado',621,'El tubo se retira en un solo movimiento suave. Se administra oxígeno con mascarilla facial y se mantiene durante todo el traslado a la zona de cuidados posanestésicos.')}
</div></section>
<section class="wrap blk ders-sec" id="kl02d-hasar"><h2>Buscar la complicación según el momento</h2>
<p class="intro">${bilgi('621–622','Las complicaciones de la laringoscopia y la intubación pueden aparecer en el momento del procedimiento, con el tubo colocado o tras la extubación. Además de la hipoxia y la hipercapnia, se evalúan los errores de colocación, el traumatismo dental y de la vía aérea, las respuestas reflejas y los fallos del equipo.')}</p>
${sekil('zaman','Cronología de las complicaciones')}
<div class="kl02d-kartlar">
${kart('Laringoscopia y paso del tubo','621–622','El tubo puede entrar en el esófago o en un bronquio, y el balón puede quedar en la laringe o perforarse. La hoja metálica y el tubo rígido pueden asociarse a daño dental, desgarros de labio, lengua o mucosa, dolor de garganta, luxación de la mandíbula o disección retrofaríngea. En este periodo pueden verse hipoxia, hipercapnia, hipertensión, taquicardia, aumento de la presión intracraneal e intraocular y laringoespasmo. Las lesiones dentales son un motivo frecuente de reclamación de indemnizaciones, por lo general de escasa cuantía.')}
${kart('Con el tubo colocado',622,'El tubo puede salirse accidentalmente o avanzar hacia un bronquio, y el balón puede desplazarse hasta la laringe. La inflamación y la ulceración de la mucosa, las erosiones nasales, la obstrucción del tubo y el incendio o la explosión son complicaciones de este periodo.')}
${kart('Después de retirar el tubo',622,'Pueden aparecer edema y estenosis en la glotis, la subglotis o la tráquea. La disfonía puede deberse a un granuloma o una parálisis de la cuerda vocal. Además de la disfunción laríngea y la aspiración, pueden verse laringoespasmo y edema pulmonar por presión negativa.')}
</div>
${sekil('perfuzyon','Efecto de la presión sobre el flujo sanguíneo de la mucosa')}
<div class="kl02d-kartlar">
${kart('Presión del balón y perfusión','622–623','Si la presión externa supera la presión capilar-arteriolar (unos 30 mmHg), pueden aparecer isquemia, inflamación, ulceración, granulación y, por último, estenosis. Incluso la presión de balón más baja que evita la fuga en la ventilación con presión positiva (generalmente al menos 20 mmHg) reduce un 75% el flujo sanguíneo traqueal en la zona de contacto. Inflar más el balón o la hipotensión inducida pueden interrumpir por completo el flujo de la mucosa.')}
${kart('Crup en el niño',623,'El crup causado por edema glótico, laríngeo o traqueal tras la intubación puede ser grave, sobre todo en el niño. Es discutible el beneficio de los corticoides para prevenir el edema tras la extubación. Un ejemplo frecuente es la dexametasona a 0,2 mg/kg, con un máximo de 12 mg.')}
${kart('Molestias de voz y garganta',623,'Si el nervio laríngeo recurrente se lesiona por la presión del balón o por otro traumatismo, existe riesgo de parálisis de las cuerdas vocales, disfonía y aspiración. La obesidad, los intentos múltiples de intubación y la larga duración de la anestesia parecen asociarse a la disfonía. Aplicar en la punta o el balón del tubo un lubricante hidrosoluble o un gel de anestésico local no redujo las molestias y en algunos estudios las aumentó. En las mujeres, con tubos del número 6,5 y, en los varones, del 7,0, se ha notificado menos dolor de garganta.')}
${kart('Antes de volver a intentarlo',623,'En la intubación difícil, la laringoscopia repetida puede producir edema periglótico. En el paciente que al principio se podía ventilar con mascarilla, la ventilación con mascarilla puede dejar de ser posible.')}
${kart('Evalúe el equipo',625,'El daño de la válvula y del balón no es raro, por lo que se inspeccionan con atención antes de colocar el tubo. La acodadura, un cuerpo extraño aspirado o secreciones espesadas y secas en la luz pueden obstruir el tubo. En un ambiente rico en oxígeno u óxido nitroso, el electrocauterio o el láser pueden incendiar un tubo de policloruro de vinilo.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-refleks"><h2>Respuesta al estímulo de la vía aérea</h2>
<p class="intro">${bilgi('624–625','Con anestesia general superficial, la laringoscopia y la intubación provocan hipertensión y taquicardia. Al colocar una mascarilla laríngea, los cambios hemodinámicos suelen ser menores.')}</p>
${sekil('spazm','Del estímulo a la ventilación en el laringoespasmo')}
<div class="kl02d-kartlar">
${kart('Respuesta hemodinámica','624–625','Poco antes de la laringoscopia, se puede atenuar la respuesta mediante la administración intravenosa de propofol, lidocaína, un opioide o un betabloqueante, o bien profundizando la anestesia inhalatoria. Entre los fármacos que pueden limitar la hipertensión transitoria están el nitroprusiato sódico, la nitroglicerina, el esmolol, el nicardipino y el clevidipino. Sobre todo las extrasístoles ventriculares pueden indicar anestesia superficial. También pueden subir las presiones intracraneal e intraocular.')}
${kart('Cierre de la glotis',625,'La estimulación sensitiva del nervio laríngeo superior puede causar una contracción intensa e involuntaria de los músculos laríngeos. Las secreciones faríngeas y el paso del tubo por la laringe en la extubación son desencadenantes. La extubación con anestesia profunda o con el paciente bien despierto suele ser protectora, pero también en el paciente despierto puede aparecer espasmo en raras ocasiones.')}
${kart('Restablecer la ventilación',625,'Se aplica ventilación con presión positiva suave con oxígeno al 100% mediante mascarilla y bolsa de anestesia, o se administra lidocaína intravenosa (1–1,5 mg/kg). Si el espasmo persiste y aparece hipoxia, puede necesitarse succinilcolina (0,25–0,5 mg/kg) para relajar los músculos laríngeos y permitir la ventilación controlada. A esto puede añadirse una dosis pequeña de propofol u otro anestésico.')}
${kart('Respirar contra una glotis cerrada',625,'En el paciente que se esfuerza por tomar aire, la gran presión intratorácica negativa puede provocar edema pulmonar. Esta complicación se observa sobre todo en pacientes sanos y físicamente fuertes. Por otra parte, tras una intubación prolongada y anestesia general, la depresión de los reflejos laríngeos facilita la aspiración.')}
${kart('Broncoespasmo',625,'Otra respuesta refleja que la intubación puede desencadenar es el broncoespasmo. Se observa sobre todo en pacientes asmáticos y a veces es un indicio de intubación endobronquial.')}
${kart('COVID-19 y protección del equipo',626,'La intubación genera aerosoles y expone al riesgo de infección al personal cercano. Ponerse y quitarse el equipo de protección individual debe ensayarse antes del procedimiento real. En la época en que se escribió el libro, el enfoque de intubación precoz estaba cediendo paso a más oxígeno suplementario y al decúbito prono con el paciente despierto, lo que puede reducir la necesidad de intubar. Las primeras recomendaciones incluían usar la videolaringoscopia, evitar en lo posible la intubación con el paciente despierto y realizar una inducción de secuencia rápida para evitar la ventilación con bolsa y mascarilla. Los autores subrayan que las recomendaciones pueden cambiar y piden consultar las recomendaciones nacionales vigentes de control de la infección.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-vaka"><h2>Caso · Absceso submandibular derecho</h2>
<p class="intro">${bilgi(626,'Un varón de 47 años, consumidor desde hace mucho tiempo de tabaco y alcohol, llega para el drenaje urgente de un absceso submandibular derecho.')}</p>
${sekil('vaka','Vea cómo el hallazgo de la exploración cambia el plan')}
<div class="card"><h3>Exploración y diagnóstico por imagen</h3><p>${bilgi(629,'Hay tumefacción bajo la mandíbula y trismo que limita la apertura bucal. La mascarilla parece poder encajar en la cara. En la TC de cabeza y cuello, la infección se ha extendido por los planos tisulares y ha desplazado la vía aérea a la izquierda.')}</p></div>
<p>${bilgi('626–627','En una vía aérea anormal, la laringoscopia directa y la intubación oral tras la inducción de anestesia general pueden ser peligrosas o incluso imposibles. Se evalúan conjuntamente la anamnesis, la exploración de cabeza y cuello y los registros anestésicos previos. Una deformidad facial grave puede romper el sellado de la mascarilla. En la enfermedad de la hipofaringe, la permeabilidad puede depender del tono muscular durante la vigilia. En estos dos grupos se evita en general provocar apnea con inducción, sedación o parálisis hasta asegurar la vía aérea.')}</p>
<h3>Situaciones asociadas a intubación difícil</h3>
<div class="kl02d-kartlar">
${kart('Masa e infección','627–628','El higroma quístico, el hemangioma y el hematoma son ejemplos que pueden producir efecto de masa. El hematoma también puede aparecer tras una cirugía del cuello. El absceso submandibular o periamigdalino y la epiglotitis son ejemplos de infección.')}
${kart('Afecciones congénitas y anatomía','627–628','Pueden causar dificultad los síndromes de Pierre Robin, Treacher Collins y Goldenhar, la atresia laríngea y la disostosis craneofacial. La micrognatia, el prognatismo, la lengua grande, el paladar ojival, el cuello corto y los incisivos superiores prominentes son indicios anatómicos.')}
${kart('Traumatismo y limitación del movimiento','627–628','La fractura de laringe, mandíbula o maxilar, la quemadura por inhalación y la lesión de la columna cervical se asocian a dificultad. La obesidad y el cuerpo extraño también figuran en la lista. La artritis reumatoide, la espondilitis anquilosante y la tracción con halo pueden limitar la extensión del cuello. La artritis reumatoide también puede inmovilizar los aritenoides.')}
${kart('Medición y observación',628,'Una extensión del cuello inferior a 35° y una distancia entre el mentón y el hioides inferior a 7 cm apuntan a una laringoscopia difícil. También es un indicio una distancia esternomentoniana inferior a 12,5 cm con la cabeza en extensión completa y la boca cerrada. Es importante que no se vea bien la úvula al sacar la lengua voluntariamente. Ninguna técnica de exploración es definitiva y los signos de dificultad pueden ser sutiles.')}
${kart('Extensión de la infección',628,'Si hay una limitación de la articulación temporomandibular que no se espera que mejore con la parálisis, se considera la vía nasal con fibroscopio. Una infección limitada al suelo de la boca generalmente no impide el paso nasal. Si la hipofaringe está afectada hasta el nivel del hioides, cualquier intento translaríngeo resulta más difícil.')}
${kart('Obstrucción y aspiración',628,'La retracción torácica y el estridor sugieren obstrucción, y la agitación, la inquietud, la ansiedad o el letargo sugieren hipoxia. Haber comido hace poco o el drenaje de pus del absceso a la boca aumenta la posibilidad de neumonía por aspiración. En estas condiciones se evitan técnicas que suprimen los reflejos laríngeos, como la anestesia tópica.')}
</div>
${sekil('stabilizasyon','Sostén de la cabeza en la estabilización en línea')}
<div class="kl02d-kartlar">
${kart('Columna cervical','628–629','La artritis cervical o una fusión previa pueden dificultar la posición de olfateo. En estos pacientes, y en el traumatizado con inestabilidad cervical o en quien aún no se ha confirmado la estabilidad cervical, puede considerarse la intubación con fibroscopio. La alternativa es la laringoscopia con estabilización manual en línea. En el ejemplo del libro, una persona sujeta sin moverlos la cabeza y el cuello del paciente sobre una tabla espinal, y el collarín colocado se deja en su sitio. Una segunda persona aplica presión cricoidea y una tercera hace la laringoscopia y la intubación.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-blok"><h2>Planificar la intubación con el paciente despierto</h2>
<p class="intro">${bilgi(629,'En este caso la apertura bucal es escasa y la posición y la forma de la glotis han cambiado. La inducción se aplaza hasta asegurar la vía aérea.')}</p>
${sekil('blok','Opciones de anestesia local según el territorio sensitivo')}
${sekil('blok_res','Tres lugares de bloqueo en la intubación con el paciente despierto')}
<p>${bilgi(629,'La intubación oral o nasal puede hacerse con el paciente despierto o anestesiado, con visión directa, con fibroscopio o con ayuda de vídeo. En este caso, con el paciente despierto, se puede optar por la intubación con fibroscopio, la videolaringoscopia o el uso de un estilete óptico. La elección depende del material disponible y de la experiencia y las preferencias del equipo.')} <a href="#/dersler/klinik/02c">Repase las técnicas de intubación →</a></p>
<div class="kl02d-kartlar">
${kart('Preparación y comunicación','629–630','Puede hacer falta una vía aérea quirúrgica de urgencia. El equipo experimentado, incluido el cirujano, está presente en el quirófano y el material se deja abierto y preparado. El cuello puede prepararse y cubrirse con paños. Explicar al paciente cada paso planificado suele aumentar su colaboración.')}
${kart('Premedicación',630,'La pérdida de conciencia o la alteración de los reflejos de la vía aérea puede acabar en obstrucción o aspiración. El glicopirrolato es una opción adecuada porque reduce las secreciones de la vía aérea superior sin atravesar la barrera hematoencefálica. Los sedantes parenterales se titulan con mucho cuidado. La dexmedetomidina y la ketamina son opciones que pueden conservar el esfuerzo respiratorio.')}
${kart('Bloqueo glosofaríngeo','630–631','Para la sensibilidad del tercio posterior de la lengua y de la orofaringe se abordan las ramas linguales y algunas faríngeas del nervio glosofaríngeo. Con un depresor se aparta la lengua hacia un lado y, con una aguja espinal de 25 G, se inyectan 2 mL de anestésico local a cada lado en la base del arco palatogloso (pliegue amigdalino anterior). Estas ramas linguales son distintas del nervio lingual, rama del trigémino.')}
${kart('Bloqueo del nervio laríngeo superior',631,'Para anestesiar la vía aérea por debajo de la epiglotis pueden usarse conjuntamente el bloqueo laríngeo superior bilateral y el bloqueo transtraqueal. Se infiltran 3 mL de lidocaína al 2% a 1 cm por debajo de cada asta mayor del hioides. Este punto es la zona donde la rama interna del nervio laríngeo superior atraviesa la membrana tirohioidea.')}
${kart('Bloqueo transtraqueal',631,'Con el cuello en extensión se reconoce y se atraviesa la membrana cricotiroidea. Una vez confirmada la posición intratraqueal por la aspiración de aire, se inyectan en la tráquea, al final de la espiración, 4 mL de lidocaína al 4%. La inspiración profunda y la tos siguientes distribuyen el fármaco por la tráquea.')}
${kart('Tolerancia y pérdida de reflejos','631–632','Los bloqueos pueden facilitar que el paciente despierto tolere el tubo. La supresión de los reflejos protectores de la tos y la deglución aumenta el riesgo de aspiración. La anestesia tópica de la faringe rara vez altera el control reflejo del diámetro de la glotis y produce una obstrucción transitoria. Una opción más sencilla, como en la broncoscopia ambulatoria, es que el paciente inhale lidocaína atomizada durante unos minutos antes del procedimiento.')}
${kart('Preparación nasal en el caso',632,'Por el riesgo de aspiración puede ser más adecuado limitar la anestesia local a las fosas nasales. La cocaína al 4% no supera a la mezcla de lidocaína al 4% con fenilefrina al 0,25% y puede causar efectos adversos cardiovasculares. La dosis máxima segura de anestésico local se calcula de antemano y no se supera. La aplicación sobre la mucosa nasal con aplicadores de punta de algodón continúa hasta que se pueda colocar una cánula nasofaríngea lubricada con gel de lidocaína con mínimas molestias. Como el espray de benzocaína puede causar metahemoglobinemia, los autores prefieren la lidocaína.')}
</div></section>
<section class="wrap blk ders-sec" id="kl02d-kurtarma"><h2>Si falla la primera técnica</h2>
<p class="intro">${bilgi(634,'La vía aérea difícil inesperada puede aparecer tanto en la cirugía electiva como en la intubación urgente en cuidados intensivos, urgencias o planta.')}</p>
${sekil('kurtarma','Siga la decisión sobre la ventilación en la vía de rescate')}
${sekil('maske','Examine la mascarilla laríngea de intubación')}
<p>${bilgi(634,'Si fracasa la videolaringoscopia a pesar de intentarlo con un introductor de intubación, se prueba la mascarilla laríngea de intubación. Si la mascarilla permite una ventilación adecuada, el FBC con el TET cargado puede avanzarse por ella hasta la tráquea. Ver la carina confirma la posición.')}</p>
<div class="kl02d-kartlar">
${kart('Peligro propio del caso',632,'En el paciente sin parálisis puede aparecer laringoespasmo incluso despierto, y la ventilación con mascarilla con presión positiva puede resultar imposible. Aunque el espasmo se resuelva con succinilcolina, la relajación de los músculos faríngeos puede cerrar la vía aérea superior. Si aun así el paciente no puede ventilarse, la cricotirotomía de urgencia puede salvar la vida.')}
${kart('Límite de la técnica retrógrada','632–633','La guía retrógrada o el catéter epidural pueden dirigirse hacia la cabeza y sacarse por la boca o la nariz. El TET pasado sobre ellos entra en la laringe y entonces se retira la guía. Pasar la guía por el canal de aspiración del FBC o por la luz de un estilete de reintubación sobre el que se ha cargado el TET puede facilitar, gracias a su grueso cuerpo, el giro del tubo en la entrada de la laringe. En este paciente, la tumefacción del cuello y la alteración de la anatomía dificultan los intentos retrógrados. Si se prevé una dificultad inusual, debe haber ayuda experimentada disponible de inmediato.')}
</div>
<h3>¿Qué debe incluir un carro portátil de vía aérea difícil?</h3>
<ul>
<li>${bilgi(633,'Para la visualización se recomiendan hojas rígidas de diseño y tamaño distintos a los habituales, equipo de intubación con fibroscopio y diversos videolaringoscopios y laringoscopios indirectos.')}</li>
<li>${bilgi(633,'Se tienen a mano TET y mascarillas laríngeas de distintos tamaños y dispositivos que guían el tubo. Son ejemplos el estilete semirrígido, el estilete hueco que permite la ventilación jet, el estilete luminoso y las pinzas que dirigen el extremo distal del tubo.')}</li>
<li>${bilgi(633,'Se recomienda un equipo de intubación retrógrada y al menos un dispositivo adecuado para la ventilación de urgencia no quirúrgica. El ventilador jet transtraqueal, el estilete hueco para jet o el Combitube son ejemplos de este segundo grupo.')}</li>
<li>${bilgi(633,'El material de cricotirotomía para el acceso quirúrgico de urgencia y un detector del CO₂ espirado también figuran en la lista. El contenido del carro se adapta a las necesidades, la experiencia y las preferencias del profesional y de la institución.')}</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl02d-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02d-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02d-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente de 47 años con un absceso submandibular derecho presenta trismo y la TC muestra la vía aérea desplazada a la izquierda. [[K7 s. 626–629]] La mascarilla parece poder encajar. [[K7 s. 629]] ¿Cómo asegura la vía aérea antes del drenaje?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Pregunto por los registros anestésicos previos, la apertura bucal, los signos de obstrucción e hipoxia, el drenaje de pus a la boca y los antecedentes de ingesta reciente. [[K7 s. 626–628]]</li>
<li>Por el desplazamiento de la glotis y el trismo, aplazo la inducción y elijo, según la experiencia y el equipo, una técnica con el paciente despierto: fibroscopio, vídeo o estilete óptico. [[K7 s. 629]]</li>
<li>Explico el plan al paciente, considero el glicopirrolato para las secreciones y titulo con cuidado la sedación parenteral. [[K7 s. 630]] Por el riesgo de aspiración, valoro limitar la anestesia local a la nariz. [[K7 s. 632]]</li>
<li>Llamo al cirujano al quirófano y preparo el cuello y el equipo ya abierto para el acceso quirúrgico a la vía aérea. [[K7 s. 629–630]] La tumefacción del cuello también puede dificultar el paso retrógrado de la guía. [[K7 s. 633]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> En el intento con el paciente despierto, empiece por el cierre de la glotis. [[K7 s. 632]] Muestre por qué, tras la succinilcolina y la pérdida del tono faríngeo, la ventilación aún puede no lograrse y en qué punto se requiere el acceso quirúrgico. [[K7 s. 632]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>Si nota el balón en el cartílago tiroides, ¿qué posición del tubo sospecha? [[K7 s. 624]]</li><li>Si aparece hipoxia mientras persiste el laringoespasmo en la extubación, ¿qué hace? [[K7 s. 625]]</li><li>¿En qué condiciones avanza con el FBC por la mascarilla laríngea de intubación? [[K7 s. 634]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl02d-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Si fracasan a la vez la intubación y la oxigenación, se necesita el acceso frontal del cuello. [[K7 s. 616]]</li>
<li>La capnografía con onda y la auscultación bilateral se complementan para evaluar la posición del tubo. [[K7 s. 619]] Cuando cambie de posición al paciente, vuelva a comprobar la profundidad del tubo. [[K7 s. 624]]</li>
<li>Antes de la extubación, evalúe conjuntamente la recuperación de la fuerza muscular, el nivel de anestesia, el riesgo de aspiración y la posibilidad de proteger la vía aérea tras retirar el tubo. [[K7 s. 620–621]]</li>
<li>En el absceso submandibular y el trismo, planifique asegurar la vía aérea antes de la inducción y el rescate quirúrgico con un equipo experimentado. [[K7 s. 629–630]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02d"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/02c">← Intubación directa, nasotraqueal y con fibroscopio flexible</a><a href="#/dersler/klinik/03a">Siguiente: Evaluación del riesgo cardiaco preoperatorio en cirugía no cardiaca →</a></nav></section>`
  };
})();
