VERI.sorular = VERI.sorular || {};
VERI.sorular['kl10a-1'] = {
  no:1, kok:'Afectación y clase clínica', kagit:'Paper B · Clínica', kaynak:'[[K7 s. 1179–1182]]',
  onermeler:[
    {t:'En la miastenia ocular, la fuerza al cerrar los ojos debe conservarse.',d:false,n:'En un paciente de clase I también puede debilitarse el cierre ocular. [[K7 s. 1179]]'},
    {t:'La intubación es un criterio de la clase V de la MGFA, salvo cuando forma parte de los cuidados postoperatorios habituales.',d:true,n:'Basta la intubación; no se exige además ventilación mecánica. [[K7 s. 1180]]'},
    {t:'En la miastenia generalizada, la diana principal de los anticuerpos es la terminal nerviosa presináptica.',d:false,n:'La IgG antirreceptor se dirige al receptor nicotínico de acetilcolina postsináptico del músculo. [[K7 s. 1180]]'},
    {t:'La debilidad bulbar puede dificultar la eliminación de secreciones.',d:true,n:'La debilidad de los músculos faríngeos y laríngeos puede provocar aspiración. [[K7 s. 1182]]'},
    {t:'La fuerza del músculo miasténico suele disminuir en reposo.',d:false,n:'La fuerza se recupera con el reposo y disminuye rápidamente con el esfuerzo. [[K7 s. 1182]]'}
  ]};
VERI.sorular['kl10a-2'] = {
  no:2,kok:'Tratamiento e interacciones farmacológicas',kagit:'Paper B · Clínica',kaynak:'[[K7 s. 1184–1187]]',
  onermeler:[
    {t:'El efecto de la piridostigmina oral dura 2–4 h.',d:true,n:'El libro indica esta duración del efecto para la piridostigmina oral. [[K7 s. 1185]]'},
    {t:'En la crisis colinérgica pueden verse miosis y bradicardia.',d:true,n:'La debilidad se acompaña de signos muscarínicos por exceso de anticolinesterásicos. [[K7 s. 1185]]'},
    {t:'El aumento de la fuerza tras el edrofonio respalda el diagnóstico de crisis colinérgica.',d:false,n:'El aumento de la fuerza apunta a una crisis miasténica. [[K7 s. 1185]]'},
    {t:'El magnesio puede empeorar la debilidad miasténica.',d:true,n:'El magnesio figura entre los agentes que pueden aumentar la debilidad. [[K7 s. 1185]]'},
    {t:'El beneficio clínico de la timectomía solo se observa en pacientes con timoma.',d:false,n:'Puede haber mejoría clínica aunque no haya tumor. [[K7 s. 1185]]'}
  ]};
VERI.sorular['kl10a-3'] = {
  no:3,kok:'Anestesia y recuperación',kagit:'Paper B · Clínica',kaynak:'[[K7 s. 1187–1188]]',
  onermeler:[
    {t:'La resistencia relativa a la succinilcolina descarta que la parálisis pueda prolongarse.',d:false,n:'La respuesta es variable y, si se aumenta la dosis para vencer la resistencia, la duración también puede prolongarse. [[K7 s. 1187–1188]]'},
    {t:'La dosis de desfasciculación puede producir parálisis casi completa en algunos pacientes.',d:true,n:'La sensibilidad a los bloqueantes no despolarizantes puede ser muy marcada. [[K7 s. 1188]]'},
    {t:'Antes de la extubación debe evaluarse la función ventilatoria.',d:true,n:'Además de monitorizar el bloqueo, se evalúa si el paciente ventila adecuadamente. [[K7 s. 1188]]'},
    {t:'Un bloqueo motor epidural muy alto puede causar hipoventilación.',d:true,n:'Aunque en la gestante suele preferirse la epidural, se tiene en cuenta el efecto de un bloqueo motor alto sobre la respiración. [[K7 s. 1188]]'},
    {t:'Los anticuerpos transferidos por la madre pueden causar miastenia transitoria en el neonato.',d:true,n:'El efecto de los anticuerpos contra el receptor de acetilcolina que atraviesan la placenta puede durar 1–3 semanas tras el parto. [[K7 s. 1188]]'}
  ]};

// Her seçim için klinik bulgu, karşılığı ve kaynaklı açıklama.
const KL10A_DALLAR = {
  sinif:[
    ['I','Afectación solo ocular','Demás músculos normales','Se afectan los músculos oculares y también puede costar cerrar los ojos. [[K7 s. 1179]]'],
    ['II','Debilidad leve','Músculos no oculares','La debilidad no ocular es leve; la gravedad de la debilidad ocular concomitante no determina la clase. [[K7 s. 1179]]'],
    ['III','Debilidad moderada','Músculos no oculares','La afectación ocular puede ser de cualquier gravedad; la debilidad moderada de los músculos no oculares determina la clase. [[K7 s. 1179]]'],
    ['IV','Debilidad grave','Músculos no oculares','Hay pérdida grave de fuerza en los músculos no oculares, que puede acompañarse de signos oculares de cualquier gravedad. [[K7 s. 1180]]'],
    ['V','Intubación','Salvo cuidados posop. de rutina','La intubación con o sin ventilación mecánica determina la clase V, salvo si forma parte de los cuidados postoperatorios habituales. [[K7 s. 1180]] El paciente que necesita sonda de alimentación sin ser intubado se considera IVb. [[K7 s. 1180]]']
  ],
  solunum:[
    ['Vía aérea superior','Tono muscular bajo','Obstrucción / apnea del sueño','Ante obstrucción de la vía aérea superior o apnea obstructiva del sueño pueden considerarse ventilación no invasiva, amigdalectomía, adenoidectomía o ambas intervenciones. [[K7 s. 1183]]'],
    ['Pared torácica','Distensibilidad alterada','Restricción / atelectasia / escoliosis','Las maniobras que aumentan el volumen pulmonar y la cirugía de la escoliosis son las opciones descritas para el problema de la pared torácica. [[K7 s. 1183]]'],
    ['Inspiración','Músculos inspiratorios débiles','Eliminación insuficiente de secreciones','También pueden aparecer restricción y atelectasia. [[K7 s. 1183]] Pueden emplearse el entrenamiento de los músculos respiratorios, las maniobras de expansión pulmonar y las técnicas de eliminación de secreciones de la vía aérea. [[K7 s. 1183]]'],
    ['Deglución','Disfagia','Aspiración / infección recurrente','Pueden aparecer bronquiectasias, fibrosis y alteración de la oxigenación. [[K7 s. 1183]] Se consideran la terapia nutricional, la nutrición enteral por sonda y las técnicas de eliminación de secreciones de la vía aérea. [[K7 s. 1183]]'],
    ['Ventilación','Insuficiencia respiratoria','Insuficiencia respiratoria aguda o crónica','Se valoran la ventilación no invasiva o la ventilación invasiva mediante una cánula de traqueostomía. [[K7 s. 1183]]']
  ],
  kriz:[
    ['Fuerza ↑','Aumento de fuerza tras el edrofonio','Sugiere crisis miasténica','En la prueba que describe el libro, el aumento de la fuerza tras administrar hasta 10 mg de edrofonio por vía intravenosa sugiere una crisis miasténica. [[K7 s. 1185]]'],
    ['Fuerza ↓','Empeoramiento tras el edrofonio','Sugiere crisis colinérgica','En la misma prueba, el aumento de la debilidad respalda el diagnóstico de crisis colinérgica. [[K7 s. 1185]] Si hubo ingesta excesiva de anticolinesterásicos, se buscan aumento de la salivación, diarrea, miosis y bradicardia. [[K7 s. 1185]]'],
    ['Respuesta dudosa','Prueba dudosa o signos colinérgicos marcados','Suspender el anticolinesterásico y vigilar estrechamente','Si el resultado es dudoso o el exceso colinérgico es evidente, se suspenden todos los inhibidores de la colinesterasa y el paciente se vigila en cuidados intensivos o en una unidad de observación estrecha. [[K7 s. 1185]]']
  ],
  blok:[
    ['Volátil','Anestesia volátil profunda','Posible relajación suficiente','La anestesia volátil profunda por sí sola puede proporcionar relajación suficiente para la intubación traqueal y para la mayoría de las intervenciones. [[K7 s. 1187]] Los autores informan de que en la timectomía con anestesia volátil no necesitan un bloqueante no despolarizante. [[K7 s. 1188]]'],
    ['Succinilcolina','Resistencia relativa o efecto prolongado','Si aumenta la dosis, la duración puede prolongarse','El libro indica que, si hay resistencia, la dosis puede aumentarse a 2 mg/kg y que la parálisis puede prolongarse 5–10 min. [[K7 s. 1187–1188]]'],
    ['No despolarizante','Sensibilidad muy marcada','Dosis pequeña si es necesario y vigilancia estrecha','Incluso la dosis empleada para la desfasciculación puede producir parálisis casi completa en algunos pacientes. [[K7 s. 1188]] Si se necesita un bloqueante, se prefiere un agente no despolarizante de acción relativamente corta en dosis pequeñas. [[K7 s. 1188]]']
  ],
  derlenme:[
    ['Timectomía','Antes de la extubación','¿Es adecuada la ventilación?','El bloqueo se vigila estrechamente con el neuroestimulador y, antes de la extubación, se evalúa con cuidado la función ventilatoria. [[K7 s. 1188]]'],
    ['Madre','Último trimestre y puerperio temprano','La debilidad puede aumentar','La anestesia epidural suele preferirse porque evita la depresión respiratoria y los problemas con los relajantes musculares asociados a la anestesia general. [[K7 s. 1188]] Un bloqueo motor muy alto también puede causar hipoventilación. [[K7 s. 1188]]'],
    ['Neonato','Anticuerpos contra el receptor que atraviesan la placenta','Miastenia neonatal transitoria','Tras el parto puede aparecer una miastenia transitoria que dure 1–3 semanas y el recién nacido puede necesitar intubación y ventilación mecánica. [[K7 s. 1188]]']
  ]
};
const KL10A_PLAK = [
  {x:502,y:264,ad:'Terminación nerviosa motora',metin:'En la miastenia, el daño que explica la debilidad se produce en la membrana muscular situada frente a esta terminación nerviosa. [[K7 s. 1180]]'},
  {x:644,y:421,ad:'Receptor nicotínico de acetilcolina',metin:'Los autoanticuerpos pueden destruir los receptores postsinápticos o dejarlos sin función. [[K7 s. 1180]]'},
  {x:251,y:567,ad:'Membrana de la placa motora',metin:'Además de la pérdida de receptores, el daño mediado por el complemento afecta a la membrana postsináptica. [[K7 s. 1180]]'}
];
const kl10aViz = (id,ad,foot) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl10a_${id}">${(id === 'plak' ? KL10A_PLAK.map(n=>n.metin) : (KL10A_DALLAR[id] || []).map(d=>d[3])).map(m=>'<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${foot ? '<p class="viz-foot">'+foot+'</p>' : ''}</div>`;
const kl10aListe = satirlar => '<dl class="kl10a-liste">'+satirlar.map(([ad,metin])=>'<div><dt>'+ad+'</dt><dd>'+metin+'</dd></div>').join('')+'</dl>';
SAYFALAR['dersler/klinik/10a'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 10 · Lección 10a', baslik:'Miastenia gravis: fisiopatología, interacciones farmacológicas y manejo anestésico',
  lede:'¿Cómo cambia el plan anestésico entre un paciente que consulta por visión doble y otro que no puede tragar sus secreciones? Tras la timectomía, ¿quién puede necesitar soporte ventilatorio?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${[['kavsak','Placa motora terminal'],['klinik','Clase clínica'],['solunum','Respiración'],['tedavi','Tratamiento y crisis'],['ameliyat','Anestesia'],['derlenme','Recuperación y gestación'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']].map(([id,ad])=>'<button type="button" data-scroll="kl10a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl10a-kavsak"><h2>¿Por qué se fatiga rápido el músculo?</h2>
<p class="intro">En la miastenia gravis, la diana del daño autoinmune es el lado muscular de la unión neuromuscular. [[K7 s. 1176]]</p>
${kl10aViz('plak','Localice la diana en la placa motora terminal')}
<p>Los anticuerpos destruyen los receptores postsinápticos de acetilcolina o los dejan sin función, y el complemento también lesiona la membrana de la placa motora. [[K7 s. 1180]] Así disminuyen tanto el número de receptores como la función de los restantes, y aparecen debilidad y fatigabilidad en el músculo esquelético. [[K7 s. 1179–1180]]</p>
<p><a href="#/dersler/fizyoloji/53">Repase la transmisión normal · Sinapsis y unión neuromuscular</a></p>
${kl10aListe([
['¿A quién afecta?','La prevalencia estimada es de 50–200 por millón. [[K7 s. 1179]] La incidencia alcanza su máximo en las mujeres en la tercera década de la vida y en los varones en la tercera y la sexta. [[K7 s. 1179]]'],
['Anticuerpos y timo','La IgG contra el receptor nicotínico se detecta en el 85–90% de los pacientes con enfermedad generalizada, y en la forma ocular la proporción comunicada llega al 50–70%. [[K7 s. 1180]] El 10–15% de los pacientes desarrolla timoma y en cerca del 70% el estudio histológico muestra hiperplasia folicular linfoide en el timo. [[K7 s. 1180]]'],
['Enfermedades asociadas','Hasta en el 10% de los pacientes hay otras enfermedades autoinmunes, como hipotiroidismo, hipertiroidismo, artritis reumatoide o lupus eritematoso sistémico. [[K7 s. 1180–1181]]'],
['Antecedentes oncológicos','Las infusiones de inhibidores de puntos de control inmunitario como nivolumab, pembrolizumab e ipilimumab se han asociado a miastenia seronegativa aguda. [[K7 s. 1181]]']
])}</section>
<section class="wrap blk ders-sec" id="kl10a-klinik"><h2>Del signo ocular a la clase clínica</h2>
<p class="intro">La clasificación MGFA define conjuntamente la gravedad de la pérdida de fuerza y los músculos afectados. [[K7 s. 1179–1180]]</p>
${kl10aViz('sinif','Clase MGFA: ¿qué grupo muscular presenta debilidad y en qué grado?','Los segmentos de fibra muscular indican debilidad leve/moderada/grave; los subtipos a y b de II–IV aparecen lado a lado. Clasificación MGFA (Tabla 29–2). [[K7 s. 1179–1180]]')}
<p><b>Subtipo para II, III y IV.</b> Si predomina la afectación de la musculatura de las extremidades o de la musculatura axial y la orofaringe está menos afectada, se elige el subtipo «a». [[K7 s. 1179–1180]] Si predomina la afectación de los músculos orofaríngeos o respiratorios, se elige «b», y la afectación de los músculos de las extremidades y axiales puede ser menor o igual. [[K7 s. 1179–1180]]</p>
<p>La debilidad puede ser asimétrica, limitarse a un grupo muscular o generalizarse. [[K7 s. 1182]] Se manifiesta rápidamente con el esfuerzo y disminuye con el reposo. [[K7 s. 1182]] Las exacerbaciones pueden ir seguidas de remisiones parciales o completas. [[K7 s. 1182]] El efecto de la infección, el estrés, la cirugía y el embarazo es impredecible, pero con frecuencia se produce una exacerbación. [[K7 s. 1182]]</p>
${kl10aListe([
['Ocular','Los músculos oculares son los que se afectan con mayor frecuencia, con ptosis variable y diplopía. [[K7 s. 1182]]'],
['Bulbar','La debilidad laríngea y faríngea puede alterar el habla, la masticación, la deglución y la eliminación de secreciones, y puede causar aspiración pulmonar. [[K7 s. 1182]]'],
['Enfermedad grave','Se debilitan los músculos proximales, sobre todo los del cuello y los hombros, y con frecuencia también los respiratorios. [[K7 s. 1182]]']
])}
<h3>¿Qué enfermedades simulan una miastenia?</h3>
${kl10aListe([
['Unión','El diagnóstico diferencial incluye los síndromes miasténicos congénitos, el síndrome de Lambert–Eaton y el botulismo. [[K7 s. 1181]]'],
['Signos de los pares craneales','Se consideran la diabetes, el aneurisma intracraneal, los traumatismos como las fracturas orbitarias y el síndrome de Duane congénito. [[K7 s. 1181]] La meningitis basal, los síndromes del seno cavernoso, el meningioma basal y el síndrome de Horner también pueden dar signos similares. [[K7 s. 1181]]'],
['Sistemas muscular y nervioso','Se evalúan las distrofias musculares miotónica y oculofaríngea, las miopatías mitocondriales como la oftalmoplejía externa progresiva crónica, el ictus y las enfermedades desmielinizantes. [[K7 s. 1181]] También figuran en el diagnóstico diferencial la enfermedad de la neurona motora y causas metabólicas como las enfermedades tiroideas. [[K7 s. 1182]]']
])}</section>
<section class="wrap blk ders-sec" id="kl10a-solunum"><h2>Cuando falla la respiración, ¿qué función se altera?</h2>
<p class="intro">Ante una insuficiencia respiratoria aguda de causa desconocida, se piensa en una enfermedad neuromuscular hereditaria o adquirida. [[K7 s. 1178]]</p>
${kl10aViz('solunum','¿Qué eslabón de la bomba respiratoria está alterado?','Vista frontal esquemática; el trazado de volumen es esquemático. Complicaciones respiratorias y su tratamiento (Tabla 29–4). [[K7 s. 1182–1183]]')}
${kl10aViz('solunum_res','Eslabones anatómicos de la bomba respiratoria y riesgo de aspiración')}
<p>Puede enfermar el propio músculo, el nervio que lo estimula o la unión neuromuscular. [[K7 s. 1177]] Estos pacientes pueden verse en el quirófano o fuera de él para diagnóstico, tratamiento de complicaciones u otras intervenciones. [[K7 s. 1177]] En urgencias, en planta o en cuidados intensivos, el motivo de consulta puede ser una alteración respiratoria de progresión rápida y con riesgo vital. [[K7 s. 1177–1178]]</p>
<p>La debilidad general, la debilidad de los músculos respiratorios y la sensibilidad a los bloqueantes predisponen a insuficiencia ventilatoria postoperatoria, aspiración y neumonía. [[K7 s. 1178]] Las dificultades para caminar y las caídas pueden retrasar la recuperación, y la afectación cardiaca puede manifestarse como miocardiopatía o trastorno del ritmo. [[K7 s. 1178]]</p>
<h3>Diagnóstico diferencial de la insuficiencia respiratoria neuromuscular aguda</h3>
${kl10aListe([
['Nervio, unión y músculo','Se consideran el síndrome de Guillain–Barré, la miastenia gravis, la mielopatía del Nilo Occidental, la neuropatía paraneoplásica, la enfermedad de la neurona motora, las miopatías endocrinas y mitocondriales y el déficit de maltasa ácida. [[K7 s. 1178]]'],
['Metabólico y sistémico','Las causas posibles son hipofosfatemia, hipopotasemia o hiperpotasemia, hipermagnesemia, vasculitis y porfiria aguda. [[K7 s. 1178]]'],
['Exposición','Se investigan la intoxicación por organofosforados o sarín, la parálisis por garrapatas, el botulismo, la intoxicación por consumo de pescado (por tetrodotoxina o por ciguatera) y la mordedura de serpiente. [[K7 s. 1178]]']
])}
<p>El espectro de las enfermedades neuromusculares incluye también la ELA, cuadros infecciosos como la parálisis flácida aguda, el tétanos y el botulismo, la enfermedad de Charcot–Marie–Tooth y la polimiositis. [[K7 s. 1177]]</p>
<details><summary>Pistas perioperatorias en otras enfermedades</summary><p>En el síndrome de Lambert–Eaton y otros síndromes paraneoplásicos puede haber una sensibilidad marcada tanto a los bloqueantes despolarizantes como a los no despolarizantes. [[K7 s. 1176]] Las distrofias de Becker, de Duchenne, facioescapulohumeral y miotónica figuran entre las enfermedades musculares. [[K7 s. 1177]] La degeneración de los músculos respiratorios debilita la tos y provoca acumulación de secreciones e infecciones frecuentes. [[K7 s. 1177]] Aunque la degeneración del músculo cardiaco es frecuente, la miocardiopatía dilatada o hipertrófica aparece solo en el 10% de los pacientes. [[K7 s. 1177]]</p><p>El libro indica evitar la succinilcolina en las distrofias de Duchenne y de Becker por la respuesta impredecible, la hiperpotasemia grave y el riesgo de desencadenar hipertermia maligna. [[K7 s. 1177]] En la parálisis periódica el objetivo es prevenir el ataque: se mide con frecuencia el potasio plasmático, se corrige y se vigila el ECG por posibles arritmias. [[K7 s. 1177]] Como la respuesta a los bloqueantes es variable, se monitoriza la función neuromuscular, y en el tipo hipopotasémico puede aumentar la sensibilidad a los no despolarizantes. [[K7 s. 1177]] <a href="#/dersler/klinik/10b">Estudie estos cuadros en la lección 10b.</a></p></details></section>
<section class="wrap blk ders-sec" id="kl10a-tedavi"><h2>Cuando aumenta la debilidad, ¿es responsable la enfermedad o el tratamiento?</h2>
<p class="intro">La crisis miasténica es una exacerbación que requiere ventilación mecánica y debe considerarse ante una insuficiencia respiratoria aguda de causa incierta. [[K7 s. 1181]]</p>
${kl10aViz('kriz','Prueba del edrofonio: ¿qué ocurre en la unión y cómo cambia la fuerza?','El trazado de la fuerza muscular es esquemático; la dosis (≤ 10 mg IV) y los signos muscarínicos proceden del libro. [[K7 s. 1185]]')}
<p>Los anticolinesterásicos inhiben la acetilcolinesterasa en la placa motora terminal y aumentan la acetilcolina en la unión. [[K7 s. 1185]] La piridostigmina es el anticolinesterásico más utilizado y su efecto por vía oral dura 2–4 h. [[K7 s. 1185]] En la enfermedad leve puede bastar un anticolinesterásico en monoterapia, mientras que en la moderada y la grave se añade un tratamiento inmunomodulador. [[K7 s. 1185]] Por lo general se prueba primero un corticoesteroide y después se valoran otros agentes. [[K7 s. 1185]]</p>
<h3>Busque en los antecedentes los fármacos que pueden aumentar la debilidad</h3>
${kl10aListe([
['Cardiovascular','Betabloqueantes, lidocaína, procainamida, quinidina y verapamilo. [[K7 s. 1184]]'],
['Antibióticos','Ampicilina, azitromicina, ciprofloxacino, claritromicina, eritromicina, gentamicina, neomicina, estreptomicina, sulfonamidas, tetraciclina y tobramicina. [[K7 s. 1184]]'],
['Sistema nervioso central','Clorpromazina, litio, fenitoína y trihexifenidilo. [[K7 s. 1184]]'],
['Inmunológicos y reumatológicos','Corticoesteroides, interferón alfa, cloroquina y D-penicilamina. [[K7 s. 1184–1185]]'],
['Otros','Contrastes radiológicos yodados, magnesio y bloqueantes neuromusculares no despolarizantes. [[K7 s. 1185]]']
])}
<h3>Al elegir el tratamiento, ¿qué efectos y riesgos se consideran?</h3>
${kl10aListe([
['Piridostigmina','La inhibición de la acetilcolinesterasa reduce los síntomas, pero pueden aparecer efectos colinérgicos autonómicos y un efecto excesivo puede desencadenar una crisis colinérgica. [[K7 s. 1185–1186]]'],
['Prednisona o prednisolona','Produce inmunomodulación; los efectos de los glucocorticoides dependen de la dosis y son frecuentes. [[K7 s. 1186]] Hay riesgo de hemorragia gastrointestinal y de aspecto cushingoide. [[K7 s. 1186]]'],
['Azatioprina','Suprime las células B y T; pueden aparecer náuseas, vómitos, fatiga, infección y sudoración nocturna. [[K7 s. 1186]] Se vigilan la leucopenia y la toxicidad hepática. [[K7 s. 1186]]'],
['Micofenolato mofetilo','La supresión de las células B y T puede acompañarse de náuseas, vómitos, diarrea, dolor articular, infección y fatiga. [[K7 s. 1186]] Conlleva riesgo de leucopenia y de leucoencefalopatía multifocal progresiva, y está contraindicado en el embarazo. [[K7 s. 1186]]'],
['Rituximab','Suprime las células B; pueden aparecer náuseas, infección y problemas relacionados con la infusión. [[K7 s. 1186]] Hay riesgo de leucoencefalopatía multifocal progresiva. [[K7 s. 1186]]'],
['Metotrexato','Suprime el metabolismo del folato y puede causar náuseas, infección y enfermedad pulmonar. [[K7 s. 1186]] Conlleva riesgo de leucopenia y hepatotoxicidad, y está contraindicado en el embarazo. [[K7 s. 1186]]'],
['Ciclosporina','Suprime las células T y las células citolíticas naturales; pueden aparecer náuseas, hipertensión, infección e hipertricosis. [[K7 s. 1186]] Se vigila la toxicidad renal. [[K7 s. 1186]]'],
['Tacrolimus','Suprime las células T y las células citolíticas naturales; pueden aparecer náuseas, infección, enfermedad pulmonar, hipertensión y problemas neuropsiquiátricos. [[K7 s. 1186]] Hay riesgo de toxicidad tanto hepática como renal. [[K7 s. 1186]]'],
['Ciclofosfamida','Suprime las células B y T; pueden aparecer náuseas, vómitos, alopecia, cambios de color en uñas y piel, infección y leucopenia. [[K7 s. 1186]]'],
['Inmunoglobulina intravenosa','Suprime las células B y T y neutraliza los autoanticuerpos. [[K7 s. 1186]] Pueden aparecer náuseas, cefalea, fiebre, hipotensión o hipertensión y reacciones cutáneas locales. [[K7 s. 1186]] El libro cita entre los riesgos el déficit de IgA y las reacciones alérgicas. [[K7 s. 1186]]']
])}
<p>La plasmaféresis se usa en quienes desarrollan disfagia o insuficiencia respiratoria y antes de la cirugía, incluida la timectomía, para normalizar la fuerza muscular. [[K7 s. 1185]] Incluso sin tumor, hasta el 85% de los pacientes menores de 55 años presenta mejoría clínica tras la timectomía, aunque este beneficio puede tardar varios años. [[K7 s. 1185]]</p></section>
<section class="wrap blk ders-sec" id="kl10a-ameliyat"><h2>Preparación para la cirugía y elección del relajante muscular</h2>
<p class="intro">Comience el plan anestésico evaluando la evolución reciente de la enfermedad, los grupos musculares afectados, el tratamiento farmacológico y las enfermedades concomitantes. [[K7 s. 1187]]</p>
${kl10aViz('blok','Respuesta al relajante muscular: curva contracción–tiempo y TOF','Las curvas son esquemáticas; 2 mg/kg y +5–10 min proceden del libro. El eje de tiempo no está a escala; las barras del TOF son solo un esquema, y el libro no describe el decremento progresivo de las respuestas al TOF. [[K7 s. 1187–1188]]')}
<p>El paciente puede acudir a una timectomía, a otra cirugía no relacionada con la enfermedad o a una intervención obstétrica; antes del procedimiento se optimiza el tratamiento de la enfermedad. [[K7 s. 1186]] En quien va a someterse a timectomía la fuerza puede ir disminuyendo, mientras que en quien acude a otra cirugía electiva la enfermedad puede estar bien controlada o en remisión. [[K7 s. 1187]]</p>
${kl10aListe([
['Músculos respiratorios y orofaríngeos','Al paciente con debilidad de los músculos respiratorios y orofaríngeos debe aplicársele inmunoglobulina intravenosa o plasmaféresis antes de la operación. [[K7 s. 1186]] Si la fuerza se normaliza, se espera que la frecuencia de complicaciones respiratorias postoperatorias se acerque a la de pacientes sin miastenia sometidos a la misma intervención. [[K7 s. 1186–1187]]'],
['Aspiración y premedicación','Con afectación bulbar o de los músculos respiratorios aumenta el riesgo de aspiración y neumonía. [[K7 s. 1187]] La premedicación con un antagonista H₂ o un inhibidor de la bomba de protones y el cuidado de la higiene pulmonar pueden reducir el riesgo. [[K7 s. 1187]] Como suele haber sensibilidad al efecto depresor respiratorio de opioides y benzodiazepinas, en la premedicación pueden evitarse o usarse con mucha cautela. [[K7 s. 1187]]'],
['Tratamiento en curso','Los tratamientos con anticolinesterásicos, inmunosupresores y esteroides pueden requerir ajuste en el periodo perioperatorio. [[K7 s. 1187]] Sobre todo en la enfermedad generalizada avanzada, suspender el anticolinesterásico puede reducir notablemente la fuerza. [[K7 s. 1187]]'],
['Anestesia general','Salvo los bloqueantes, pueden usarse los anestésicos habituales, pero incluso dosis moderadas de propofol u opioides pueden producir una depresión respiratoria marcada. [[K7 s. 1187]] La anestesia general basada en agentes volátiles es frecuente y muchos clínicos prescinden por completo del bloqueante neuromuscular. [[K7 s. 1187]]']
])}
<p><a href="#/dersler/farmakoloji/12a">Unión neuromuscular y monitorización del bloqueo</a></p></section>
<section class="wrap blk ders-sec" id="kl10a-derlenme"><h2>Plan ventilatorio, reinicio de los fármacos y gestación</h2>
<p class="intro">Para predecir la necesidad de ventilación tras la timectomía importan tanto las mediciones preoperatorias de la fuerza muscular como la duración de la enfermedad y la dosis del fármaco. [[K7 s. 1188]]</p>
${kl10aViz('derlenme','Umbrales ventilatorios tras la timectomía y cronología de la gestación y del periodo neonatal','Los umbrales del indicador proceden del libro (la aguja muestra el ejemplo de −20 cmH₂O); la curva de debilidad es esquemática. [[K7 s. 1188]]')}
${kl10aViz('timus','Anatomía del mediastino anterior y del timo (campo de la timectomía)')}
<h3>Hallazgos que predicen la necesidad de ventilación tras la timectomía</h3>
${kl10aListe([
['Antecedentes','Una enfermedad de más de 6 años y la enfermedad pulmonar concomitante son, por separado, hallazgos predictores. [[K7 s. 1188]]'],
['Fuerza inspiratoria','El ejemplo del libro es −20 cmH₂O; es decir, la presión inspiratoria pico no es tan negativa como −25 cmH₂O. [[K7 s. 1188]]'],
['Capacidad vital','El umbral que da el libro para la timectomía es inferior a 4 mL/kg. [[K7 s. 1188]]'],
['Carga farmacológica','Una dosis diaria de piridostigmina superior a 750 mg se asocia a la necesidad de ventilación. [[K7 s. 1188]]']
])}
<p>Cuando se reanuda la ingesta oral, el anticolinesterásico se administra sin demora; si es necesario por vía parenteral, puede usarse 1/30 de la dosis oral. [[K7 s. 1187]] Tras la operación puede variar la dosis necesaria, los reflejos vagales pueden aumentar y la hiperperistalsis puede poner en peligro la anastomosis intestinal. [[K7 s. 1187]] La inhibición de la colinesterasa plasmática también puede, en teoría, prolongar el efecto de los anestésicos locales tipo éster y de la succinilcolina. [[K7 s. 1187]]</p>
<p class="note plain"><b>Nota del Atlas.</b> El libro da un umbral de capacidad vital de 4 mL/kg; este valor es incluso inferior al volumen corriente normal. En los criterios de Leventhal, en los que se basan estos predictores, el umbral de capacidad vital es &lt; 2,9 L.</p></section>
<section class="wrap blk ders-sec" id="kl10a-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="kl10a-1"></div><div data-viz="mtf" data-q="kl10a-2"></div><div data-viz="mtf" data-q="kl10a-3"></div></section>
<section class="wrap blk ders-sec" id="kl10a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Entrevista previa a la timectomía</h3><p>En un paciente con miastenia gravis programado para timectomía, ¿cómo evaluaría la fuerza de los músculos de la deglución y de la respiración? ¿Cómo modificarían sus hallazgos la elección de fármacos y el plan de extubación?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Interrogo sobre la evolución reciente de la enfermedad, los grupos musculares, el tratamiento actual y la enfermedad pulmonar, y señalo el riesgo de aspiración y neumonía si hay afectación bulbar. [[K7 s. 1187]]</li>
<li>Si hay debilidad de los músculos respiratorios y orofaríngeos, antes de la intervención intento que el paciente recupere la fuerza con inmunoglobulina intravenosa o plasmaféresis. [[K7 s. 1186]]</li>
<li>Valoro con cuidado la premedicación con opioides y benzodiazepinas, y sopeso la posibilidad de intubar y operar bajo anestesia volátil sin bloqueante. [[K7 s. 1187]]</li>
<li>Si es necesario, administro una dosis pequeña de un bloqueante no despolarizante de acción corta y monitorizo estrechamente el bloqueo con un neuroestimulador. [[K7 s. 1188]]</li>
<li>Antes de la extubación evalúo la ventilación y considero conjuntamente la duración de la enfermedad, la enfermedad pulmonar, la presión inspiratoria, la capacidad vital y la dosis de piridostigmina. [[K7 s. 1188]]</li>
<li>En cuanto se reanuda la ingesta oral, reinicio el anticolinesterásico y vigilo los cambios en la dosis necesaria y los efectos vagales. [[K7 s. 1187]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Escriba succinilcolina en una rama y un bloqueante no despolarizante en la otra. En cada rama, explique la respuesta esperada y qué función comprobaría antes de la extubación.</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo influyen la necesidad de una sonda de alimentación y la intubación en la clasificación MGFA?</li><li>Si a la debilidad se suman miosis y bradicardia, ¿en qué crisis pensaría?</li><li>¿Qué ocurre si el bloqueo motor epidural asciende mucho y qué vigilaría en el neonato tras el parto?</li></ul></section>
<section class="wrap blk ders-sec" id="kl10a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>A la disminución del número y de la función de los receptores postsinápticos se suma el daño de la placa motora mediado por el complemento. [[K7 s. 1180]]</li>
<li>Los signos oculares fluctuantes son frecuentes; la alteración de la voz, la deglución y la eliminación de secreciones sugiere afectación bulbar. [[K7 s. 1182]]</li>
<li>El exceso de anticolinesterásico puede disminuir la fuerza muscular y provocar una crisis colinérgica con signos muscarínicos. [[K7 s. 1185]]</li>
<li>Para la relajación puede bastar la anestesia volátil; incluso dosis pequeñas de no despolarizantes pueden producir parálisis marcada. [[K7 s. 1187–1188]]</li>
<li>El plan ventilatorio tras la timectomía se define por la historia clínica, la fuerza inspiratoria, la capacidad vital y la dosis diaria de piridostigmina. [[K7 s. 1188]]</li>
<li>Tras el parto, importan para el soporte respiratorio tanto la debilidad creciente en la madre como la miastenia transitoria en el bebé. [[K7 s. 1188]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="10a"></div><nav class="ders-gec"><a href="#/dersler/klinik/09c">← Enfermedades psiquiátricas, síndrome neuroléptico maligno, consumo de sustancias y TEC</a><a href="#/dersler/klinik/10b">Siguiente: Síndromes neuromusculares paraneoplásicos, distrofias musculares, miotonías y parálisis periódica →</a></nav></section>`
};
