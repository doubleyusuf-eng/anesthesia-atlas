VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22b-1'] = {
  no: 1, kok: 'Nivel del bloqueo y función orgánica', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1801–1804]]',
  onermeler: [
    {t:'El límite superior del bloqueo motor suele ser más craneal que el del bloqueo simpático.', d:false, n:'El bloqueo simpático puede alcanzar el nivel más alto, mientras que el motor suele quedar unos segmentos por debajo del bloqueo sensitivo. [[K7 s. 1801]]'},
    {t:'En un bloqueo alto puede interrumpirse la conducción de las fibras cardioaceleradoras.', d:true, n:'El bloqueo de las fibras simpáticas de T1–T4 puede contribuir a la bradicardia. [[K7 s. 1802]]'},
    {t:'En un bloqueo torácico alto es habitual una reducción marcada del volumen corriente.', d:false, n:'El volumen corriente se conserva, aunque la debilidad de la espiración forzada reduce algo la capacidad vital. [[K7 s. 1803]]'},
    {t:'El control parasimpático de la vejiga puede verse afectado por un bloqueo lumbosacro.', d:true, n:'El bloqueo lumbar y sacro puede interrumpir tanto el control simpático como el parasimpático. [[K7 s. 1804]]'},
    {t:'El efecto directo de la fenilefrina es aumentar la frecuencia cardiaca.', d:false, n:'El efecto alfa directo aumenta la resistencia vascular y la respuesta refleja puede acentuar la bradicardia. [[K7 s. 1803]]'}
  ]
};
VERI.sorular['kl22b-2'] = {
  no:2, kok:'Selección del paciente e interrupción de fármacos', kagit:'Paper B · Clínica', kaynak:'[[K7 s. 1806–1811]]',
  onermeler:[
    {t:'La infección en el sitio de punción es una contraindicación absoluta.', d:true, n:'El libro clasifica la infección en el sitio de punción como contraindicación absoluta y la sepsis como relativa. [[K7 s. 1806]]'},
    {t:'El déficit neurológico preexistente debe documentarse en la exploración preoperatoria.', d:true, n:'El libro pide documentar con detalle los déficits existentes en la exploración neurológica preoperatoria, pues puede ser difícil determinar si un empeoramiento posterior se debe al bloqueo. [[K7 s. 1807]]'},
    {t:'El libro define un umbral seguro de actividad anti-Xa residual para el rivaroxabán.', d:false, n:'Puede considerarse realizar la prueba antes de que transcurra el tiempo de espera recomendado, pero no se ha definido un nivel de actividad aceptable. [[K7 s. 1809]]'},
    {t:'La suspensión del tratamiento antiagregante tras la implantación reciente de un stent coronario puede provocar un infarto agudo.', d:true, n:'La trombosis del stent puede ir seguida de un infarto agudo de miocardio con elevación del ST. [[K7 s. 1811]]'},
    {t:'La duración recomendada de la interrupción del dabigatrán es independiente de la función renal.', d:false, n:'El libro indica una interrupción más larga a medida que disminuye el aclaramiento de creatinina. [[K7 s. 1809–1810]]'}
  ]
};
VERI.sorular['kl22b-3'] = {
  no:3, kok:'Heparina y catéter neuroaxial', kagit:'Paper B · Clínica', kaynak:'[[K7 s. 1811–1813]]',
  onermeler:[
    {t:'Una punción epidural sanguinolenta exige necesariamente cancelar la cirugía.', d:false, n:'Si se planea heparina sistémica, se comenta el riesgo con el cirujano y se requiere una vigilancia estrecha tras la operación. [[K7 s. 1811]]'},
    {t:'Si la HBPM se usa durante más de cuatro días, se solicita el recuento de plaquetas antes del bloqueo.', d:true, n:'La trombocitopenia inducida por heparina también puede aparecer con heparina de bajo peso molecular. [[K7 s. 1812]]'},
    {t:'Si se va a iniciar HBPM dos veces al día, el catéter se retira antes de la primera dosis.', d:true, n:'En esta pauta, para la primera dosis se respetan los intervalos requeridos desde el bloqueo y desde la retirada del catéter. [[K7 s. 1812]]'},
    {t:'En la pauta de HBPM una vez al día se recomienda que pasen al menos 24 horas entre la primera y la segunda dosis.', d:true, n:'La primera dosis se administra al menos 12 horas después de la punción con aguja, y la segunda, al menos 24 horas después de la primera. [[K7 s. 1812]]'},
    {t:'Entre las condiciones del estudio de la profilaxis con fondaparinux figura una única pasada de aguja.', d:true, n:'El libro menciona además un bloqueo atraumático y no dejar el catéter colocado. [[K7 s. 1812–1813]]'}
  ]
};

// Her dalın kısa yolu SVG'de, klinik koşulları canlı açıklamada görünür.
const KL22B_DALLAR = {
  lif: [
    ['Simpático', ['Fibra B pequeña y mielinizada','Sensibilidad térmica','Límite más craneal'], 'El bloqueo simpático, evaluado mediante la sensibilidad térmica, puede alcanzar dos o más segmentos por encima del nivel sensitivo determinado con el dolor y el tacto ligero. [[K7 s. 1801]]'],
    ['Sensitivo', ['Raíz posterior','Aferentes somáticas y viscerales','Interrupción de la conducción del dolor'], 'Al interrumpirse la conducción en las fibras de la raíz posterior, se bloquea la transmisión de estímulos dolorosos procedentes tanto de la pared corporal como de las vísceras. [[K7 s. 1801]]'],
    ['Motor', ['Raíz anterior','Impulsos al músculo esquelético','Pérdida del tono muscular'], 'El bloqueo motor suele quedar unos segmentos por debajo del sensitivo, por lo que las exploraciones del dolor y del movimiento pueden no indicar el mismo límite superior. [[K7 s. 1801]]']
  ],
  dolasim: [
    ['Venas', ['Fibras vasomotoras de T5–L1','Acumulación en vísceras y piernas','Reducción del volumen circulante eficaz'], 'La dilatación de los vasos de capacitancia retiene la sangre en el lecho venoso y el gasto cardiaco suele disminuir. [[K7 s. 1802]]'],
    ['Arterias', ['Dilatación arterial','Reducción de la resistencia sistémica','Compensación por encima del bloqueo'], 'Si el bloqueo sensitivo se limita a los dermatomas torácicos inferiores, la vasoconstricción de los vasos situados por encima puede atenuar el efecto de la dilatación arterial sobre la presión. [[K7 s. 1802]]'],
    ['Bloqueo alto', ['Ascenso del bloqueo simpático','Bloqueo de las fibras aceleradoras de T1–T4','Bradicardia e hipotensión'], 'El bloqueo alto impide la vasoconstricción compensadora; si a la dilatación arterial y a la acumulación venosa se suma bradicardia, la presión puede caer de forma profunda. [[K7 s. 1802]]']
  ],
  organ: [
    ['Respiración', ['Bloqueo de los músculos abdominales','Debilidad de la espiración forzada','Ligero descenso de la capacidad vital'], 'La inervación del diafragma por las fibras C3–C5 a través del nervio frénico explica que el volumen corriente se conserve incluso en niveles torácicos altos. [[K7 s. 1803]]'],
    ['Intestino', ['Reducción del tono simpático','Predominio de la actividad vagal','Peristaltismo activo'], 'El intestino se contrae y se hace más pequeño, el peristaltismo continúa y el bloqueo añadido a la anestesia general puede mejorar las condiciones de trabajo en la cirugía intestinal. [[K7 s. 1804]]'],
    ['Vejiga', ['Bloqueo lumbosacro','Pérdida del control autónomo','Retención urinaria transitoria'], 'Cuando se interrumpe el control simpático y parasimpático de la vejiga, la retención puede persistir hasta que el bloqueo remita. [[K7 s. 1804]]'],
    ['Respuesta al estrés', ['Trauma quirúrgico','Aferentes somáticas y viscerales','Respuesta neuroendocrina sistémica'], 'La respuesta sistémica que acompaña a la inflamación local se suprime más cuando la conducción aferente se bloquea antes de la incisión y el bloqueo se mantiene tras la operación. [[K7 s. 1804–1805]]']
  ],
  secim: [
    ['Absolutas', ['Infección en el sitio de punción','Contraindicación absoluta','No se realiza bloqueo neuroaxial'], 'La falta de consentimiento, la coagulopatía u otra diátesis hemorrágica, la hipovolemia grave y el aumento de la presión intracraneal también pertenecen a este grupo. [[K7 s. 1806]]'],
    ['Relativas', ['Déficit preexistente','Contraindicación relativa','Exploración y valoración individual del riesgo'], 'En pacientes seleccionados, el beneficio perioperatorio puede superar el riesgo neurológico; el registro detallado de los déficits existentes sirve de base para la valoración. [[K7 s. 1807]]'],
    ['Controvertidas', ['Cirugía previa de la espalda en el sitio de punción','Contraindicación controvertida','Valore conjuntamente al paciente y el procedimiento'], 'La cirugía compleja, el procedimiento largo, la gran pérdida de sangre y las maniobras que pueden comprometer la respiración también figuran en el grupo controvertido del libro. [[K7 s. 1807]]']
  ],
  oral: [
    ['Rivaroxabán',['Última dosis → bloqueo','Interrupción de 72 h','Retirada del catéter → primera dosis: 6 h'], 'Si se administró rivaroxabán con el catéter colocado, se recomienda esperar 22–26 h antes de retirarlo o valorar la actividad anti-Xa. [[K7 s. 1809]]'],
    ['Apixabán',['Última dosis → bloqueo','Interrupción de 72 h','Retirada del catéter → primera dosis: 6 h'], 'El libro da recomendaciones similares a las del rivaroxabán, pero indica esperar 26–30 h antes de retirar el catéter si se administra apixabán por error tras la operación. [[K7 s. 1809]]'],
    ['Edoxabán',['Última dosis → bloqueo','Interrupción de 72 h','Retirada del catéter → primera dosis: 6 h'], 'Si se administró edoxabán con el catéter colocado, se recomienda esperar 20–28 h para retirarlo o realizar una prueba anti-Xa. [[K7 s. 1809]]'],
    ['Betrixabán',['Última dosis → bloqueo','Interrupción de 3 días','Retirada del catéter → primera dosis: 5 h'], 'Si se administra betrixabán con el catéter colocado, se recomienda esperar 72 horas antes de retirarlo; con un aclaramiento de creatinina inferior a 30 mL/min no debe hacerse el bloqueo. [[K7 s. 1809]]']
  ],
  klirens: [
    ['>80',['Aclaramiento de creatinina >80 mL/min','Interrumpir el dabigatrán','72 h antes del bloqueo'], 'Si se plantea un procedimiento más temprano, puede valorarse el tiempo de trombina o el tiempo de coagulación con ecarina; no se ha definido una actividad de dabigatrán que se considere segura. [[K7 s. 1809–1810]]'],
    ['50–79',['Aclaramiento de creatinina 50–79 mL/min','Interrumpir el dabigatrán','96 h antes del bloqueo'], 'En este intervalo, el libro amplía de 72 h (en pacientes con mejor función renal) a 96 h el periodo de interrupción. [[K7 s. 1809–1810]]'],
    ['30–49',['Aclaramiento de creatinina 30–49 mL/min','Interrumpir el dabigatrán','120 h antes del bloqueo'], 'Con un aclaramiento de creatinina de 30–49 mL/min, el periodo sin fármaco recomendado antes del bloqueo es de 120 horas. [[K7 s. 1810]]'],
    ['<30',['Aclaramiento de creatinina <30 mL/min','Uso de dabigatrán','No se recomienda la anestesia neuroaxial'], 'En el grupo de menor aclaramiento, el libro recomienda evitar la anestesia neuroaxial en lugar de indicar un tiempo de espera más largo. [[K7 s. 1810]]']
  ],
  trombosit: [
    ['Mantenimiento',['Tienopiridina o ticagrelor','Retirada del catéter','Retorno al tratamiento de mantenimiento'], 'Para ticlopidina, clopidogrel y prasugrel, si no se planea dosis de carga, el tratamiento puede reiniciarse al retirar el catéter; para ticagrelor se da una recomendación similar. [[K7 s. 1811]]'],
    ['Carga',['Tienopiridina o ticagrelor','Retirada del catéter','Esperar 6 h para la carga'], 'Al modificar el tiempo entre la retirada del catéter y la nueva administración del fármaco, distinga si se necesita una dosis de carga. [[K7 s. 1811]]'],
    ['Dipiridamol',['Suspensión del fármaco → bloqueo: 24 h','Retirada del catéter','Reinicio: 6 h después'], 'Para el dipiridamol, el libro define por separado la interrupción previa al bloqueo y la espera tras retirar el catéter. [[K7 s. 1811]]']
  ],
  heparin: [
    ['Dosis baja SC',['5000 U de HNF subcutánea','4–6 h tras la dosis','Bloqueo o retirada del catéter'], 'La profilaxis con heparina estándar subcutánea a dosis bajas no constituye por sí sola una contraindicación para el bloqueo ni para retirar el catéter. [[K7 s. 1811]]'],
    ['Sistémica',['Primero el bloqueo neuroaxial','Al menos 1 h','Heparina durante la cirugía'], 'Si se va a administrar heparina sistémica durante la operación, puede dejarse un intervalo de al menos una hora entre el bloqueo y el fármaco. [[K7 s. 1811]]'],
    ['Infusión',['Heparina con el catéter colocado','Pausar o finalizar la infusión','Evaluar la coagulación'], 'Si se inicia una infusión de heparina tras colocar el catéter epidural, este solo se retira después de interrumpir la heparina y evaluar la coagulación. [[K7 s. 1811]]']
  ],
  dmah: [
    ['Dos dosis al día',['Bloqueo → primera dosis: al menos 12 h','Retirar el catéter antes de la primera dosis','Retirada → dosis: al menos 4 h'], 'En la pauta de dos dosis al día, para la primera dosis postoperatoria se consideran conjuntamente el tiempo transcurrido desde el bloqueo y desde la retirada del catéter. [[K7 s. 1812]]'],
    ['Una dosis al día',['Aguja → primera dosis: al menos 12 h','Primera dosis → segunda dosis: al menos 24 h','¿Hay otros fármacos que afecten a la hemostasia?'], 'Si no hay otros fármacos que afecten a la hemostasia, en la pauta de una dosis al día el catéter puede permanecer colocado. [[K7 s. 1812]]'],
    ['Retirada con dosis diaria única',['Última dosis de HBPM','Retirar el catéter a las 12 h','Esperar 4 h para la siguiente dosis'], 'El inicio de las 12 horas previas a la retirada del catéter es la última dosis del fármaco, y el tiempo de espera de la dosis siguiente comienza con la retirada del catéter. [[K7 s. 1812]]']
  ],
  hedef: [
    ['Warfarina',['Producción de factores','VII, IX, X y protrombina','Producción reducida'], 'La warfarina reduce la producción de varios factores, por lo que en la valoración previa al bloqueo se tienen en cuenta el tiempo de protrombina y el INR. [[K7 s. 1808–1809]]'],
    ['Anti-Xa',['Factor Xa','Formación de trombina a partir de protrombina','Inhibición del factor Xa'], 'La figura sitúa fondaparinux, rivaroxabán y apixabán en el paso Xa; el efecto de los inhibidores del factor Xa puede evaluarse con pruebas de inhibición de Xa. [[K7 s. 1808–1810]]'],
    ['Heparinas',['Heparina estándar o HBPM','Factor Xa y trombina','Inhibición en dos dianas'], 'En el esquema de la coagulación del libro, la heparina estándar y la heparina de bajo peso molecular se conectan tanto con el paso Xa como con el de la trombina. [[K7 s. 1808–1809]]'],
    ['Dabigatrán',['Protrombina → trombina','Inhibición directa de la trombina','Se afecta la formación de fibrina'], 'El dabigatrán actúa sobre la trombina activa; para estudiar su efecto pueden usarse las pruebas de tiempo de trombina. [[K7 s. 1809–1810]]']
  ],
  uyanik: [
    ['Lumbar en adultos',['Bloqueo junto con anestesia general','Riesgo de movimiento ↔ respuesta del paciente','El momento es controvertido'], 'Hay clínicos que realizan la punción epidural o espinal lumbar bajo sedación profunda o anestesia. [[K7 s. 1815]]'],
    ['Torácica / cervical',['Punción torácica o cervical','Salvo situaciones excepcionales','Paciente despierto y que responde'], 'En el paciente despierto y que responde hay un consenso más amplio a favor del procedimiento, aunque las opiniones no son totalmente unánimes. [[K7 s. 1815]]'],
    ['Niño',['Procedimiento neuroaxial pediátrico','Sobre todo caudal o epidural','Por lo general bajo anestesia general'], 'En el niño pequeño, la dificultad de cooperación puede limitar la técnica regional pura; los bloqueos caudales y epidurales pediátricos suelen realizarse bajo anestesia general. [[K7 s. 1807]] [[K7 s. 1815]]']
  ]
};

const KL22B_NAV = [
  ['kok','Raíz y fibra'], ['basinc','Circulación'], ['organ','Respuestas orgánicas'], ['secim','Selección del paciente'],
  ['oral','Anticoagulantes orales'], ['trombosit','Antiagregantes'], ['heparin','Heparina estándar'],
  ['dmah','HBPM'], ['obstetri','Decisión obstétrica'], ['uyanik','Vigilia'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
function kl22bSekil(ad, baslik) {
  const dallar = KL22B_DALLAR[ad] || [];
  const okuma = dallar.map(([etiket, yol, aciklama]) =>
    `<li><b>${etiket}.</b> ${yol.join(' → ')}. ${aciklama.match(/\[\[.*?\]\]$/)[0]} ${aciklama}</li>`).join('');
  const liste = okuma ? '<ul>'+okuma+'</ul>' : '';
  const tasinacak = ['secim','oral','trombosit','heparin','dmah','uyanik'].includes(ad);
  return `${tasinacak ? liste : ''}<div class="viz kl22b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22b_${ad}">${tasinacak ? '' : liste}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}
SAYFALAR['dersler/klinik/22b'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 22 · Lección 22b',
  baslik:'Fisiología del bloqueo neuroaxial, indicaciones y contraindicaciones y guías sobre el uso de anticoagulantes',
  lede:'¿Hasta qué punto el nivel en que desaparece la sensibilidad dolorosa explica la respuesta circulatoria? En el paciente con tratamiento antitrombótico, ¿cómo se programan el bloqueo, la retirada del catéter y el reinicio del fármaco?',
  html: `<nav class="wrap ders-nav" aria-label="En esta lección">${KL22B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl22b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22b-kok"><h2>Una sola inyección, distintos niveles de bloqueo</h2>
<p class="intro">Se piensa que, al menos al comenzar el bloqueo, el sitio de acción principal es la raíz nerviosa, pero en la anestesia espinal y epidural también pueden afectarse estructuras intramedulares. [[K7 s. 1800]]</p>
${kl22bSekil('lif','¿Qué función está explorando?')}
<p class="viz-foot">Las raíces coloreadas muestran el límite típico del bloqueo para la función seleccionada. Los intervalos de segmentos son esquemáticos. [[K7 s. 1801]]</p>
<ul><li><b>Espinal.</b> El anestésico local administrado en el líquido cefalorraquídeo contacta directamente con las raíces del espacio subaracnoideo, y con un volumen pequeño y una dosis baja puede lograrse un bloqueo sensitivo y motor intenso. [[K7 s. 1800–1801]]</li>
<li><b>Epidural y caudal.</b> El fármaco rodea las raíces en el espacio epidural; para el bloqueo neuroaxial se necesitan más volumen y más moléculas de fármaco. [[K7 s. 1800–1801]] El nivel ideal para la inyección epidural es el punto medio de los dermatomas que se desea anestesiar. [[K7 s. 1801]]</li>
<li><b>Condiciones quirúrgicas.</b> Se interrumpen la conducción aferente del dolor somático y visceral en la raíz posterior y la salida motora y autónoma en la raíz anterior. [[K7 s. 1801]] Cuando la supresión del dolor se acompaña de pérdida del tono del músculo esquelético, se crean condiciones favorables para la cirugía. [[K7 s. 1801]]</li></ul>
<p>Las fibras pequeñas y mielinizadas suelen bloquearse con más facilidad que las grandes y no mielinizadas. [[K7 s. 1801]] La disminución de la concentración del anestésico local al alejarse del nivel de inyección, junto con las propiedades de las fibras, explica el bloqueo diferencial. [[K7 s. 1801]] <a href="#/dersler/farmakoloji/11a">Mecanismo de acción de los anestésicos locales</a></p>
<p>La salida simpática es toracolumbar: las fibras B preganglionares, pequeñas y mielinizadas, salen con los nervios espinales en T1–L2 y pueden recorrer varios niveles de la cadena antes de hacer sinapsis en el ganglio. [[K7 s. 1801–1802]] La salida parasimpática es craneosacra, y el nervio vago, el décimo par craneal, queda protegido del bloqueo neuroaxial. [[K7 s. 1802]] La respuesta orgánica depende de la disminución del tono simpático, del tono parasimpático que queda sin oposición o de ambos. [[K7 s. 1802]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-basinc"><h2>¿Por qué cae la presión arterial al ascender el bloqueo?</h2>
<p class="intro">El descenso de la presión arterial es variable y la frecuencia cardiaca también puede disminuir; ambos efectos se acentúan en el bloqueo simpático extenso que se propaga a dermatomas más craneales. [[K7 s. 1802]]</p>
${kl22bSekil('dolasim','Los tres componentes de la respuesta circulatoria')}
<p>Las fibras simpáticas de T5–L1 son el principal determinante del tono vasomotor del músculo liso de arterias y venas. [[K7 s. 1802]] La posición con la cabeza elevada y la compresión de la vena cava por el útero gestante pueden agravar la hipotensión al aumentar la acumulación venosa. [[K7 s. 1802]] La bradicardia brusca, el bloqueo cardiaco completo o la parada cardiaca que a veces se observan en la anestesia espinal pueden explicarse por un tono vagal sin oposición. [[K7 s. 1802]]</p>
<h3>Distinga la prevención del tratamiento</h3>
<p>En el paciente sano sin hipovolemia previa, la carga de 10–20 mL/kg de líquido intravenoso antes del bloqueo no previene de forma fiable la hipotensión. [[K7 s. 1802]] En el tercer trimestre, el desplazamiento del útero hacia la izquierda reduce en algunas gestantes la obstrucción mecánica del retorno venoso. [[K7 s. 1802]] La hipotensión que aparece pese a estas medidas debe tratarse sin demora. [[K7 s. 1803]]</p>
${kl22bSekil('konum','Redistribución de la sangre en la posición de cabeza abajo')}
<ul><li><b>Retorno venoso.</b> La posición de cabeza abajo puede proporcionar autotransfusión; si la función cardiaca y renal permite asumir la carga de líquido al remitir el bloqueo, puede ayudar un bolo intravenoso de 5–10 mL/kg. [[K7 s. 1803]]</li>
<li><b>Frecuencia cardiaca.</b> La bradicardia excesiva o sintomática se trata con atropina y la hipotensión, con un vasopresor. [[K7 s. 1803]] La fenilefrina produce vasoconstricción y aumento de la resistencia sistémica por agonismo alfa directo, y puede acentuar la bradicardia refleja. [[K7 s. 1803]]</li>
<li><b>Elección del fármaco.</b> La efedrina aumenta la frecuencia y la contractilidad mediante efectos beta directos e indirectos y contrae los vasos mediante un efecto alfa indirecto. [[K7 s. 1803]] Para la hipotensión neuroaxial obstétrica, el libro prefiere la fenilefrina; también se ha propuesto la noradrenalina para corregir la presión. [[K7 s. 1803]]</li>
<li><b>Respuesta refleja.</b> La liberación de serotonina que acompaña a la disminución del retorno venoso influye en el reflejo de Bezold–Jarisch; algunos investigadores han sugerido que el ondansetrón, antagonista de 5-HT, podría atenuar este reflejo y aliviar la hipotensión. [[K7 s. 1803]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl22b-organ"><h2>Respiración, aparato digestivo, vejiga y estrés quirúrgico</h2>
<p class="intro">Incluso en el bloqueo torácico alto puede conservarse el volumen corriente, aunque disminuye la contribución de los músculos abdominales a la espiración forzada; esta distinción cobra importancia en el paciente con poca reserva respiratoria. [[K7 s. 1803]]</p>
${kl22bSekil('organ','Seleccione el órgano para seguir el cambio de su función')}
<h3>Si la reserva respiratoria es limitada</h3>
<p>En la enfermedad pulmonar crónica grave, el paciente puede depender de los músculos intercostales y abdominales para la inspiración o la espiración activas. [[K7 s. 1803]] El bloqueo alto afecta a estos músculos y dificulta la tos y la eliminación de secreciones, por lo que se emplea con cautela; en cambio, evitar la manipulación de la vía aérea y la ventilación con presión positiva puede ser beneficioso. [[K7 s. 1803]]</p>
<p>En la cirugía por encima del ombligo, la anestesia regional sola puede no ser adecuada para el paciente con enfermedad pulmonar grave. [[K7 s. 1803]] En el mismo paciente, sobre todo tras cirugía del abdomen superior o del tórax, puede ser útil la analgesia epidural torácica con anestésico local diluido y opioide, o el opioide intratecal. [[K7 s. 1803–1804]] Hay datos que sugieren que, en el grupo de alto riesgo, la analgesia epidural torácica postoperatoria puede reducir la neumonía y la insuficiencia respiratoria, mejorar la oxigenación y acortar la ventilación mecánica. [[K7 s. 1804]]</p>
<h3>Abdomen y aparato urinario</h3>
<ul><li><b>Intestino e hígado.</b> Tras la cirugía abdominal abierta, la analgesia epidural con anestésico local y la reducción al mínimo del opioide sistémico aceleran la recuperación de la función gastrointestinal. [[K7 s. 1804]] Si la presión arterial media desciende, también disminuye el flujo sanguíneo hepático; esta relación no es específica de las técnicas neuroaxiales. [[K7 s. 1804]]</li>
<li><b>Riñón y vejiga.</b> Con presión sistémica normal, la autorregulación preserva el flujo sanguíneo renal y la función renal se afecta muy poco. [[K7 s. 1804]] Si no se va a colocar sonda urinaria, se prefiere el anestésico local de menor duración de acción que cubra toda la cirugía y el menor volumen de líquido intravenoso que sea seguro. [[K7 s. 1804]] Si hay antecedentes de retención, tras el bloqueo se busca distensión vesical. [[K7 s. 1804]] <a href="#/dersler/fizyoloji/71">Fisiología de la micción</a></li></ul>
<h3>Alcance de la respuesta al estrés</h3>
<p>El trauma quirúrgico eleva los niveles de ACTH, cortisol, adrenalina, noradrenalina y vasopresina, y activa el sistema renina–angiotensina–aldosterona. [[K7 s. 1804–1805]] Pueden observarse hipertensión, taquicardia e hiperglucemia intraoperatorias o postoperatorias, catabolismo proteico, supresión de la respuesta inmunitaria y cambios en la función renal. [[K7 s. 1805]]</p>
<p>El bloqueo neuroaxial puede suprimir esta respuesta de forma parcial en la cirugía invasiva mayor del abdomen o del tórax y por completo en la cirugía de las extremidades inferiores. [[K7 s. 1805]] Para lograr la máxima supresión, el bloqueo debe iniciarse antes de la incisión y mantenerse tras la operación. [[K7 s. 1805]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-secim"><h2>¿Qué paciente y qué cirugía?</h2>
<p class="intro">En muchos procedimientos por debajo del cuello, el bloqueo neuroaxial puede usarse solo o junto con anestesia general, pero se requieren idoneidad quirúrgica y consentimiento informado del paciente. [[K7 s. 1805]]</p>
${kl22bSekil('secim','Exploración de la espalda antes del procedimiento')}
<p>El bloqueo neuroaxial como técnica anestésica principal resulta especialmente adecuado en la cirugía del abdomen inferior, la ingle, el aparato urogenital, el recto y las extremidades inferiores; la cirugía de la columna lumbar también puede realizarse con anestesia espinal. [[K7 s. 1805]] En los procedimientos del abdomen superior, como la gastrectomía, es difícil alcanzar con seguridad un nivel sensitivo que deje cómodo al paciente, por lo que estas técnicas se eligen con menor frecuencia. [[K7 s. 1805]]</p>
<p>Al comentar beneficios y riesgos, prepare mentalmente al paciente y explíquele que los movimientos de las piernas pueden reducirse mucho o desaparecer por completo hasta que el bloqueo remita. [[K7 s. 1805]] Las maniobras que afectan a la respiración, como el neumoperitoneo o el neumotórax, y los procedimientos inusualmente largos suelen realizarse con anestesia general, a la que puede añadirse un bloqueo neuroaxial. [[K7 s. 1805]]</p>
<ul><li><b>Absolutas.</b> Pertenecen a este grupo la falta de consentimiento, la infección en el sitio de punción, la coagulopatía o la diátesis hemorrágica, la hipovolemia grave y el aumento de la presión intracraneal, en especial el asociado a una masa intracraneal. [[K7 s. 1806]]</li>
<li><b>Relativas.</b> Se consideran la sepsis, la falta de colaboración, el déficit neurológico existente, la lesión desmielinizante, la valvulopatía estenótica, la obstrucción del tracto de salida del ventrículo izquierdo y la deformidad espinal grave. [[K7 s. 1806–1807]] En la sepsis o la bacteriemia, el arrastre del germen al espacio epidural o subaracnoideo es un riesgo teórico. [[K7 s. 1806]]</li>
<li><b>Propagación en las estenosis.</b> La estenosis aórtica o mitral grave y la miocardiopatía hipertrófica obstructiva figuran entre las contraindicaciones relativas. [[K7 s. 1806]] En la estenosis valvular, con vigilancia estrecha y control del nivel del bloqueo, el bloqueo puede realizarse de forma segura, sobre todo si basta una propagación dermatomal limitada, como en el bloqueo en silla de montar. [[K7 s. 1806]]</li>
<li><b>Controvertidas.</b> La cirugía de espalda previa en el nivel objetivo, la operación compleja o larga, la gran pérdida de sangre y las maniobras que comprometen la respiración se valoran por separado. [[K7 s. 1807]]</li></ul>
<p>En la inspección y la palpación de la espalda, valore las cicatrices, la escoliosis, las lesiones cutáneas y si se distinguen las apófisis espinosas. [[K7 s. 1806]] En el paciente sano no es necesario un cribado sistemático, pero si los antecedentes sugieren un trastorno de la coagulación deben realizarse las pruebas oportunas. [[K7 s. 1806]]</p>
<p>En el déficit existente o en la enfermedad desmielinizante puede ser imposible determinar si el empeoramiento comunicado posteriormente se debe a una complicación del bloqueo o a una exacerbación independiente de la enfermedad. [[K7 s. 1807]] En una revisión retrospectiva de 567 pacientes con neuropatía previa, dos presentaron una neuropatía nueva o agravada, un riesgo relativamente bajo. [[K7 s. 1807]] Los investigadores señalan que un nervio lesionado puede ser vulnerable a un daño adicional; aunque algunos clínicos evitan el bloqueo, el equilibrio individual entre beneficio y riesgo puede respaldar su aplicación. [[K7 s. 1807]]</p>
<p>La demencia, la psicosis o la inestabilidad emocional pueden dificultar la colaboración necesaria, y la decisión se toma de forma individual. [[K7 s. 1807]] En el niño pequeño sin sedación, la técnica regional sola puede no ser adecuada, y en los niños se añade con frecuencia un bloqueo regional a la anestesia general. [[K7 s. 1807]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-oral"><h2>Anticoagulantes orales: tres tiempos distintos</h2>
<p class="intro">En las recomendaciones de la ASRA recogidas en el libro se valoran por separado los tiempos desde la última dosis hasta el bloqueo, desde la retirada del catéter hasta la primera dosis postoperatoria y desde la dosis administrada con el catéter colocado hasta su retirada. [[K7 s. 1808–1810]]</p>
${kl22bSekil('oral','Elija el fármaco entre los inhibidores del factor Xa')}
<details class="kl22b-basvuru"><summary>Si se administra una dosis por error con el catéter colocado</summary><p>En este caso, cuente el tiempo desde la última dosis administrada hasta la retirada del catéter, y no hacia atrás desde la siguiente dosis planificada. [[K7 s. 1809–1810]]</p><ul>
<li>Con rivaroxabán se recomienda esperar 22–26 h o medir la actividad anti-Xa antes de retirar el catéter. [[K7 s. 1809]]</li>
<li>La espera indicada es de 26–30 horas para el apixabán y de 20–28 horas para el edoxabán, y con el edoxabán la medición de la actividad anti-Xa también es una opción. [[K7 s. 1809]]</li>
<li>Con betrixabán se recomienda esperar 72 horas antes de retirar el catéter; este plazo es distinto de las 5 horas indicadas para reanudar el tratamiento tras una retirada programada. [[K7 s. 1809]]</li>
<li>Con dabigatrán se dejan 34–36 horas desde la dosis accidental hasta la retirada, y 6 horas desde la retirada programada hasta el reinicio del tratamiento. [[K7 s. 1810]]</li></ul></details>
<p>La frecuencia del hematoma epidural se ha comunicado en aproximadamente uno de cada 150.000 bloqueos epidurales; a medida que aumenta el uso de fármacos antitrombóticos, crece el número de pacientes expuestos a este riesgo. [[K7 s. 1808]] Como la rareza del suceso dificulta la investigación clínica, la mayoría de las recomendaciones se basan en la opinión de expertos y en series de casos. [[K7 s. 1808]] Los intervalos que figuran aquí son las recomendaciones recogidas en la edición de 2022 del libro, que pide consultar en la práctica la versión más reciente de la guía. [[K7 s. 1808]]</p>
<ul><li><b>Warfarina.</b> Reduce la producción de los factores VII, IX, X y de la protrombina. [[K7 s. 1809]] Salvo que se haya suspendido semanas antes, antes del bloqueo suelen documentarse un tiempo de protrombina normal y una razón normalizada internacional (INR) normal. [[K7 s. 1808]]</li>
<li><b>Diana y prueba.</b> La heparina estándar y la heparina de bajo peso molecular (HBPM) inhiben el factor Xa y la trombina; el efecto del rivaroxabán, el apixabán y el fondaparinux recae sobre el factor Xa. [[K7 s. 1809]] La inhibición de Xa puede evaluarse con la prueba anti-Xa, y el efecto del dabigatrán, inhibidor directo de la trombina, con las pruebas de tiempo de trombina. [[K7 s. 1809–1810]]</li>
<li><b>Procedimiento temprano.</b> Si se plantea el bloqueo sin que hayan transcurrido las 72 horas de interrupción del rivaroxabán, puede medirse la actividad anti-Xa, pero no se ha definido un umbral de actividad aceptable. [[K7 s. 1809]]</li>
<li><b>Interrupción del tratamiento.</b> Antes de suspender un fármaco antiagregante o antitrombótico se consulta con los médicos que tratan al paciente; si el riesgo de trombosis es alto al interrumpir la anticoagulación oral, puede considerarse un puente con heparina. [[K7 s. 1808–1810]]</li></ul>
${kl22bSekil('hedef','Localice el sitio de acción del fármaco durante la coagulación')}
<p>En el esquema del libro, la vía que comienza con el factor XII, la precalicreína y el cininógeno de alto peso molecular y la vía del factor tisular–VII confluyen en el nivel del factor X. [[K7 s. 1808–1809]] En la primera vía se muestran XI, IX y VIII; la vía común incluye la formación de trombina a partir de protrombina y de fibrina a partir de fibrinógeno, la degradación de la fibrina por la plasmina y el dímero D. [[K7 s. 1808]] <a href="#/dersler/fizyoloji/72">Fisiología de la hemostasia</a></p>
<h3>Dabigatrán y función renal</h3>
<p>Como el dabigatrán depende de la función renal, las recomendaciones pueden ajustarse según la situación del paciente (determinación fiable de la función renal, edad no superior a 65 años, ausencia de hipertensión y de uso de antiagregantes). [[K7 s. 1809]]</p>
${kl22bSekil('klirens','Interrupción previa al bloqueo según el aclaramiento de creatinina')}
<p>El catéter se retira 6 horas antes de reiniciar el dabigatrán; si se administró una dosis con el catéter colocado, se espera 34–36 h antes de retirarlo. [[K7 s. 1810]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-trombosit"><h2>Tratamiento antiagregante y riesgo de trombosis del stent</h2>
<p class="intro">En el paciente con un perfil de coagulación normal que no toma otros fármacos que afecten a la coagulación, el ácido acetilsalicílico o los demás AINE por sí solos no aumentan el riesgo de hematoma espinal asociado al bloqueo o a la retirada del catéter epidural. [[K7 s. 1810]]</p>
${kl22bSekil('trombosit','¿A qué tratamiento se vuelve al retirar el catéter?')}
<p>Suele evitarse el procedimiento neuroaxial hasta que pase el efecto de los antiagregantes más potentes y se recupere la función plaquetaria; el tiempo de espera varía según el fármaco. [[K7 s. 1810]]</p>
<table class="kl22b-tablo"><caption>Interrupción previa al bloqueo indicada en el libro</caption><thead><tr><th scope="col">Fármaco</th><th scope="col">Desde la última dosis</th></tr></thead><tbody>
<tr><th scope="row">Ticlopidina</th><td>10 días [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Clopidogrel</th><td>5–7 días [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Prasugrel</th><td>7–10 días [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Ticagrelor</th><td>5–7 días [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Abciximab</th><td>24–48 h [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Eptifibatida</th><td>4–8 h [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Dipiridamol</th><td>24 h [[K7 s. 1811]]</td></tr></tbody></table>
<p>Los metabolitos del clopidogrel y del prasugrel bloquean el receptor P2Y12 e impiden la agregación; el ticagrelor inhibe directamente el mismo receptor. [[K7 s. 1810–1811]] El prasugrel y el ticagrelor inhiben las plaquetas con más potencia que el clopidogrel. [[K7 s. 1811]]</p>
<p>En el paciente con un stent coronario reciente, suspender el fármaco puede acabar en trombosis del stent e infarto agudo de miocardio con elevación del ST. [[K7 s. 1811]] Por ello, el beneficio de la técnica neuroaxial y el riesgo de interrumpir el tratamiento deben sopesarse junto con el paciente y los médicos que lo tratan. [[K7 s. 1811]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-heparin"><h2>Heparina estándar: dosis, vía y catéter</h2>
<p class="intro">En la heparina no fraccionada (HNF), distinga la profilaxis subcutánea, la heparina sistémica que se administrará durante la operación y el tratamiento intravenoso ya iniciado. [[K7 s. 1811]]</p>
${kl22bSekil('heparin','Seleccione la vía de administración de la heparina estándar')}
<ul><li><b>Profilaxis.</b> Se recomienda realizar el bloqueo o retirar el catéter 4–6 h después de 5000 unidades por vía subcutánea; con dosis profilácticas subcutáneas más altas se necesita un retraso adicional. [[K7 s. 1811]]</li>
<li><b>Plan de heparina sistémica.</b> La aparición de sangre al colocar un catéter espinal o epidural no obliga necesariamente a cancelar la cirugía; debe comentarse el riesgo con el cirujano y el paciente debe vigilarse con atención tras la operación. [[K7 s. 1811]] Antes de retirar el catéter se evalúa la coagulación, y el libro sitúa la retirada 1 hora antes de la dosis de heparina sistémica o 2–4 h después de ella. [[K7 s. 1811]]</li>
<li><b>Dosis terapéutica.</b> En el paciente que recibe heparina intravenosa terapéutica y tiene el tiempo de tromboplastina parcial prolongado, debe evitarse la anestesia neuroaxial. [[K7 s. 1811]]</li>
<li><b>Cirugía cardiaca.</b> El riesgo de hematoma espinal con la anticoagulación que exigen estos procedimientos es incierto; los autores limitan la analgesia epidural tras la revascularización coronaria sin bomba a los raros casos en que el beneficio esperado es mayor. [[K7 s. 1811]]</li></ul>
<p>El reconocimiento rápido y el drenaje de un hematoma epidural sintomático aumentan la probabilidad de conservar la función neurológica. [[K7 s. 1811–1812]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-dmah"><h2>HBPM: diferencia entre una y dos dosis al día</h2>
<p class="intro">Al calcular el momento de la primera dosis postoperatoria de HBPM, valore conjuntamente la frecuencia de administración y si el catéter está colocado. [[K7 s. 1812]]</p>
${kl22bSekil('dmah','Siga el plan de dosis postoperatorio')}
<p>Tras comenzar a usarse la enoxaparina en EE. UU. en 1993, se comunicaron hematomas espinales asociados a la anestesia neuroaxial. [[K7 s. 1812]] En la mayoría de los casos el fármaco se había administrado durante la operación o en el postoperatorio temprano, y algunos pacientes recibían antiagregantes de forma simultánea. [[K7 s. 1812]]</p>
<ul><li><b>Antes del bloqueo.</b> Si el uso de HBPM supera los 4 días, se solicita el recuento de plaquetas por la posibilidad de trombocitopenia inducida por heparina. [[K7 s. 1812]] Antes del bloqueo se esperan 12 h tras una dosis habitual y 24 h tras una dosis alta; un ejemplo de dosis alta es 1 mg/kg de enoxaparina cada 12 horas. [[K7 s. 1812]] En el paciente de edad avanzada o con función renal reducida que recibe dosis altas debe comprobarse la actividad anti-Xa. [[K7 s. 1812]]</li>
<li><b>Punción sanguinolenta.</b> Se recomienda, tras consultar al cirujano, retrasar 24 horas el tratamiento con HBPM. [[K7 s. 1812]]</li>
<li><b>Fondaparinux.</b> En la anestesia neuroaxial, la profilaxis con este fármaco anti-Xa solo se recomienda si se cumplen las condiciones de los estudios: la aguja debe avanzar en una sola pasada, el bloqueo debe ser atraumático y no debe dejarse catéter colocado. [[K7 s. 1812–1813]] Si no pueden cumplirse las condiciones, se considera otro método de tromboprofilaxis. [[K7 s. 1813]]</li>
<li><b>Fibrinólisis.</b> No debe realizarse anestesia neuroaxial en el paciente que ha recibido tratamiento fibrinolítico o trombolítico. [[K7 s. 1813]]</li></ul>
<p>Los autores recomiendan emplear la aplicación ASRA Coags Regional en el manejo perioperatorio de los fármacos que afectan a la coagulación y seguir las recomendaciones actualizadas de las instituciones a medida que aumentan las opciones farmacológicas. [[K7 s. 1813–1814]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-obstetri"><h2>Procedimiento urgente o emergente en obstetricia</h2>
<p class="intro">El apoyo a la decisión de la SOAP se utiliza suponiendo en la gestante o puérpera una función renal normal, un peso corporal superior a 40 kg y la ausencia de otras contraindicaciones neuroaxiales. [[K7 s. 1813–1814]]</p>
${kl22bSekil('soap','Decisión según el grupo de dosis, la última dosis y la coagulación')}
<p>En la HNF, el criterio de coagulación es un TTPa dentro del intervalo normal o una actividad anti-Xa no detectable. [[K7 s. 1813]] Los tiempos siguientes se cuentan desde la última dosis subcutánea y corresponden a dos esquemas obstétricos distintos del libro. [[K7 s. 1813–1814]]</p>
<h3>Ramas de la heparina estándar</h3>
<ul><li><b>Dosis baja.</b> En la paciente que recibe 5000 unidades dos o tres veces al día, si han pasado más de 4–6 horas desde la última dosis, el riesgo del procedimiento neuroaxial es probablemente bajo. [[K7 s. 1813]] Si acude antes y se cumple el criterio de coagulación, se llega a la misma conclusión; si no puede demostrarse que se cumple, se comparan los riesgos de la vía aérea difícil, de la anestesia general y del hematoma epidural espinal. [[K7 s. 1813]]</li>
<li><b>Dosis intermedia.</b> Con 7500–10.000 unidades dos veces al día, hasta un máximo diario de 20.000 unidades, el límite de tiempo es de 12 horas. [[K7 s. 1813]] Si han pasado al menos 12 horas y se cumple el criterio de coagulación, el riesgo es probablemente bajo; si no puede demostrarse el criterio, la decisión depende de la urgencia, las comorbilidades y el riesgo de la vía aérea. [[K7 s. 1813]] Si aún no han pasado 12 horas, con una prueba favorable se sopesan los riesgos individuales y, sin una prueba favorable, se considera evitar el procedimiento por la mayor probabilidad de hematoma. [[K7 s. 1813]]</li>
<li><b>Dosis alta.</b> El esquema indica que una sola dosis supera las 10.000 unidades y el total diario, las 20.000 unidades. [[K7 s. 1813]] Si han pasado al menos 24 horas y se cumple el criterio de coagulación, el riesgo es probablemente bajo; si la prueba no cumple el criterio, se considera evitar el procedimiento. [[K7 s. 1813]] Si el tiempo es inferior a 24 horas, hay muy pocos datos que orienten la valoración y se considera la opción de no realizar el procedimiento por el mayor riesgo de hematoma. [[K7 s. 1813]]</li></ul>
<h3>Ramas de la heparina de bajo peso molecular</h3>
<ul><li><b>Ejemplos de dosis baja.</b> Enoxaparina subcutánea hasta 40 mg una vez al día o 30 mg dos veces al día, y dalteparina 5000 unidades una vez al día. [[K7 s. 1814]] Si han pasado al menos 12 horas desde la última dosis, el riesgo del procedimiento es probablemente bajo. [[K7 s. 1814]]</li>
<li><b>Ejemplos de dosis alta.</b> Enoxaparina subcutánea 1 mg/kg dos veces al día o 1,5 mg/kg una vez al día, y dalteparina 120 unidades/kg dos veces al día o 200 unidades/kg una vez al día. [[K7 s. 1814]] Con dosis alta, si han pasado al menos 24 horas, el riesgo es probablemente bajo. [[K7 s. 1814]] Si no ha transcurrido el tiempo correspondiente, con dosis baja o alta se considera evitar el procedimiento y se sopesa el posible riesgo de hematoma frente al de la anestesia general. [[K7 s. 1814]]</li>
<li><b>Dosis intermedia.</b> Como ejemplos, el libro cita la enoxaparina por encima de 40 mg una vez al día y la dalteparina por encima de 5000 unidades una vez al día; en el esquema de dos dosis se mencionan dosis inferiores a 1 mg/kg y a 120 unidades/kg, respectivamente. [[K7 s. 1814]] En este grupo no hay datos publicados suficientes para recomendar un retraso concreto de 12–24 h. [[K7 s. 1814]]</li></ul>
<div class="note"><b>Nota del Atlas.</b> El cuadro de dosis intermedia del libro repite las dosis de enoxaparina de los cuadros de dosis baja y alta (30 mg dos veces al día, 1,5 mg/kg una vez al día) y escribe 2000 unidades/kg en lugar de 200 para la dalteparina. [[K7 s. 1814]] En el original del consenso de la SOAP, la dosis intermedia es el intervalo situado por encima de la dosis baja y por debajo de la dosis alta: enoxaparina >40 mg una vez al día o >30 mg dos veces al día, pero <1 mg/kg dos veces al día o <1,5 mg/kg una vez al día; dalteparina >5000 unidades una vez al día, pero <120 unidades/kg dos veces al día o <200 unidades/kg una vez al día.</div>
<details class="kl22b-basvuru"><summary>¿Cómo se leen los tres resultados del árbol de decisión?</summary>
<ul><li><b>Riesgo probablemente bajo.</b> El tiempo y, si se requiere, el resultado de coagulación cumplen los criterios de la rama correspondiente; la valoración se basa en los supuestos del esquema sobre la selección de pacientes. [[K7 s. 1813–1814]]</li>
<li><b>Sopesar los riesgos.</b> En la HNF a dosis intermedia en particular, puede no bastar con que la prueba sea favorable: el momento de la última dosis cambia la rama que se sigue con el mismo resultado de la prueba. [[K7 s. 1813]]</li>
<li><b>Considerar evitar el procedimiento.</b> El posible aumento del riesgo de hematoma epidural espinal influye en la decisión; en el esquema de la HBPM, este riesgo se considera junto con el de la anestesia general. [[K7 s. 1813–1814]]</li></ul></details>
<p>El consenso de la SOAP no define un estándar legal de atención; lo esencial es la valoración clínica del médico responsable, que tiene en cuenta las circunstancias de cada paciente. [[K7 s. 1814]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-uyanik"><h2>¿Debe estar despierto el paciente durante el bloqueo?</h2>
<p class="intro">Es controvertido si el bloqueo lumbar que se añadirá a la anestesia general debe realizarse antes o después de la inducción. [[K7 s. 1815]]</p>
${kl22bSekil('uyanik','Sitio del procedimiento y respuesta del paciente')}
<p>Los argumentos a favor de dormir al paciente son que, si se ofrece la opción, la mayoría prefiere dormir y que disminuye la posibilidad de un movimiento brusco que pueda causar una lesión. [[K7 s. 1815]] El paciente despierto, en cambio, puede comunicar la parestesia y el dolor a la inyección, dos signos que se han relacionado con déficits neurológicos postoperatorios. [[K7 s. 1815]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Se plantea un procedimiento neuroaxial urgente en una gestante que recibe tromboprofilaxis. ¿Cómo utiliza la información sobre la última dosis? Si tras el bloqueo aparecen hipotensión y bradicardia, ¿cómo cambia su actitud? [[K7 s. 1802–1803]] [[K7 s. 1813–1814]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Valore el consentimiento, el sitio de punción, la volemia, la diátesis hemorrágica y el aumento de la presión intracraneal. [[K7 s. 1806]]</li>
<li>Distinga la HNF de la HBPM, averigüe el grupo de dosis y la hora de la última dosis, y compruebe los supuestos de la SOAP respecto a la función renal, el peso corporal y otras contraindicaciones. [[K7 s. 1813–1814]]</li>
<li>En la rama de la HNF, incorpore a la decisión el resultado del TTPa o del anti-Xa cuando proceda y, ante la incertidumbre, sopese la urgencia, las comorbilidades, la vía aérea difícil y los riesgos de hematoma. [[K7 s. 1813]]</li>
<li>Explique, tras el bloqueo, la acumulación venosa y la dilatación arterial, la afectación de las fibras cardioaceleradoras en el bloqueo alto y el efecto del útero gestante sobre el retorno venoso. [[K7 s. 1802]]</li>
<li>En el tercer trimestre, desplace el útero hacia la izquierda, trate la hipotensión sin demora y justifique la fenilefrina, preferida en el libro para la paciente obstétrica, y la atropina en la bradicardia marcada o sintomática. [[K7 s. 1802–1803]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje la rama de la HNF subcutánea a dosis intermedia y muestre cómo cambia la decisión según el resultado de la coagulación a cada lado del límite de 12 horas. [[K7 s. 1813]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuándo retira el catéter en la paciente que recibe HBPM una vez al día? [[K7 s. 1812]] ¿Cómo influye un stent coronario reciente en la decisión de interrumpir el fármaco? [[K7 s. 1811]] ¿Qué dos síntomas es importante que comunique el paciente despierto durante el procedimiento? [[K7 s. 1815]]</div></section>
<section class="wrap blk ders-sec" id="kl22b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El nivel sensitivo no indica el límite superior del bloqueo simpático, y el bloqueo motor suele quedar más abajo. [[K7 s. 1801]]</li>
<li>A la acumulación venosa y a la disminución de la resistencia vascular puede sumarse bradicardia en el bloqueo alto; la hipotensión grave se trata sin demora. [[K7 s. 1802–1803]]</li>
<li>El consentimiento, la coagulación, el sitio de punción, la volemia y la presión intracraneal son el centro de la selección del paciente. [[K7 s. 1806]]</li>
<li>En el tratamiento antitrombótico importan tanto el fármaco y la dosis como el momento relativo de la última dosis, del procedimiento y de la retirada del catéter. [[K7 s. 1809–1812]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/22a">← Función de los bloqueos neuroaxiales y anatomía del canal vertebral y la médula espinal</a><a href="#/dersler/klinik/22c">Siguiente: Técnicas neuroaxiales y anestesia espinal →</a></nav></section>`
};

