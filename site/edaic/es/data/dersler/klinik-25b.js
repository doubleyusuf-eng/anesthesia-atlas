VERI.sorular = VERI.sorular || {};
VERI.sorular['kl25b-1'] = {
  no: 1, kok: '¿Qué hematíes se enfrentan al suero del receptor?', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 2262–2264]]',
  onermeler: [
    {t: 'La tipificación inversa ABO utiliza los hematíes del receptor.', d: false, n: 'El suero del receptor se enfrenta a hematíes con antígenos ABO conocidos. [[K7 s. 2263]]'},
    {t: 'Tras una sola exposición al antígeno D, la probabilidad de desarrollar anti-D es del 50–70%.', d: true, n: 'Una persona D negativa puede sensibilizarse con esa probabilidad tras una sola exposición. [[K7 s. 2263]]'},
    {t: 'En la prueba de Coombs indirecta, la adición de antiglobulina aglutina los hematíes recubiertos de anticuerpos.', d: true, n: 'Así se hacen visibles los anticuerpos del suero unidos a los hematíes de cribado. [[K7 s. 2263]]'},
    {t: 'En la prueba cruzada se mezclan el suero del donante y los hematíes del receptor.', d: false, n: 'Se emplean los hematíes de la unidad elegida y el suero del receptor. [[K7 s. 2263]]'},
    {t: 'Los anticuerpos ABO son en su mayoría de clase IgG.', d: false, n: 'La mayoría de los anticuerpos naturales frente a los antígenos ABO ausentes son IgM. [[K7 s. 2262]]'}
  ]
};
VERI.sorular['kl25b-2'] = {
  no: 2, kok: 'Del banco de sangre al quirófano', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 2264–2266]]',
  onermeler: [
    {t: 'El citrato del CPDA-1 se une al calcio.', d: true, n: 'El efecto anticoagulante del citrato se debe a su unión al calcio. [[K7 s. 2264–2265]]'},
    {t: 'Los concentrados de plaquetas se conservan de forma rutinaria a 1–6 °C.', d: false, n: 'Este intervalo corresponde a los hematíes. [[K7 s. 2265]] Las plaquetas pueden conservarse a 20–24 °C. [[K7 s. 2265]]'},
    {t: 'La congelación rápida del plasma ayuda a conservar los factores V y VIII.', d: true, n: 'La congelación rápida limita la inactivación de estos dos factores lábiles. [[K7 s. 2265]]'},
    {t: 'Al descongelar lentamente el plasma fresco congelado se obtiene un precipitado rico en fibrinógeno.', d: true, n: 'El fibrinógeno y el factor VIII se concentran en el crioprecipitado. [[K7 s. 2265]]'},
    {t: 'El filtro de 170 µm del equipo de transfusión retiene coágulos y residuos.', d: true, n: 'En la transfusión de hematíes, el equipo debe incluir un filtro con este fin. [[K7 s. 2266]]'}
  ]
};
VERI.sorular['kl25b-3'] = {
  no: 3, kok: 'Elección de componentes en el paciente que sangra', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 2266–2268]]',
  onermeler: [
    {t: 'Una unidad de plasma suele elevar los niveles de factores al 30% de lo normal en el adulto.', d: false, n: 'El aumento esperado es del 2–3% por unidad. [[K7 s. 2266]] El 30% de lo normal es el objetivo terapéutico. [[K7 s. 2266]]'},
    {t: 'Los hematíes de una unidad de plaquetas Rh positiva pueden sensibilizar a un receptor Rh negativo.', d: true, n: 'Incluso una pequeña cantidad de hematíes puede causar exposición al antígeno D. [[K7 s. 2267]]'},
    {t: 'La irradiación de una unidad de granulocitos puede alterar la función de estas células.', d: true, n: 'La irradiación reduce algunos problemas de la transfusión, pero puede alterar la función celular. [[K7 s. 2267]]'},
    {t: 'En la reanimación equilibrada del paciente traumatizado se administran dos unidades de hematíes por una de plasma.', d: false, n: 'El libro indica una unidad de hematíes, una de plasma y una de plaquetas. [[K7 s. 2268]]'},
    {t: 'Al elegir concentrados de factores en la hemorragia perioperatoria se tiene en cuenta el riesgo de trombosis.', d: true, n: 'El beneficio esperado debe superar el posible aumento del riesgo trombótico. [[K7 s. 2268]]'}
  ]
};

// Etkileşimli şekillerin açıklamaları, çizim yüklenirken de okunabilir.
const KL25B_OKUMA = {
  grup: [
    'En el grupo A, el hematíe porta el antígeno A y el suero suele contener anti-B. [[K7 s. 2262]]',
    'En el grupo B, el hematíe porta el antígeno B y el suero suele contener anti-A. [[K7 s. 2262]]',
    'En el grupo AB, el hematíe presenta ambos antígenos y no se esperan anticuerpos naturales contra ellos en el suero. [[K7 s. 2262]]',
    'En el grupo O, el hematíe no porta antígeno A ni B y el suero suele contener tanto anti-A como anti-B. [[K7 s. 2262]]'
  ],
  test: [
    'En la tipificación directa, enfrente por separado los hematíes del paciente con un reactivo anti-A y otro anti-B para determinar qué antígenos hay en la superficie. [[K7 s. 2263]]',
    'En la tipificación inversa, enfrente el suero del paciente con hematíes de grupo conocido. [[K7 s. 2263]] Como casi todas las personas tienen anticuerpos ABO naturales, así se confirma el resultado de la tipificación directa. [[K7 s. 2263]]',
    'Para determinar el grupo Rh, analice los hematíes del paciente con anti-D. [[K7 s. 2263]] Si el paciente es Rh negativo, busque anti-D mezclando su suero con hematíes Rh positivos. [[K7 s. 2263]]',
    'En el cribado de anticuerpos se mezcla el suero del receptor con hematíes de prueba de composición antigénica conocida. [[K7 s. 2263]] Si hay un anticuerpo específico, recubre la célula y la antiglobulina añadida después aglutina los hematíes. [[K7 s. 2263]]',
    'La prueba cruzada imita la transfusión en el tubo: esta vez el suero del receptor se encuentra con los hematíes de la unidad que se va a administrar. [[K7 s. 2263]]'
  ],
  karar: [
    'Si el cribado es negativo, se produce menos de una reacción hemolítica grave por cada 10.000 transfusiones de hematíes compatibles en los sistemas ABO y Rh sin prueba cruzada. [[K7 s. 2264]]',
    'Si el cribado es positivo, si la probabilidad de transfusión es alta o si el paciente tiene riesgo de aloinmunización, es habitual realizar la prueba cruzada completa antes de que surja la necesidad. [[K7 s. 2264]]',
    'En el paciente que pierde sangre con rapidez y cuyo grupo se conoce, la prueba cruzada abreviada confirma la compatibilidad ABO en menos de cinco minutos. [[K7 s. 2264]]',
    'Si no se conocen con certeza el grupo ABO y el factor Rh y no es posible esperar el resultado, pueden usarse hematíes O Rh negativo. [[K7 s. 2264]]'
  ],
  banka: [
    'La centrifugación de una unidad de sangre total proporciona un concentrado de hematíes (CH) de unos 250 mL con un hematocrito del 70%. [[K7 s. 2265]] Al añadir solución salina conservante, el volumen de la unidad llega con frecuencia a 350 mL. [[K7 s. 2265]]',
    'Tras separar los hematíes, una nueva centrifugación del sobrenadante separa las plaquetas del plasma. [[K7 s. 2265]] Una unidad de plaquetas preparada así suele contener 50–70 mL de plasma. [[K7 s. 2265]]',
    'De una unidad de sangre total se obtienen unos 200 mL de plasma. [[K7 s. 2265]] Procesar y congelar con rapidez el plasma restante ayuda a conservar la actividad de los factores lábiles V y VIII. [[K7 s. 2265]]',
    'Al descongelar lentamente el plasma fresco congelado se forma un precipitado de consistencia gelatinosa, rico en factor VIII y fibrinógeno. [[K7 s. 2265]] El crioprecipitado separado puede volver a congelarse para su almacenamiento. [[K7 s. 2265]]'
  ],
  set: [
    'Antes de conectar cada unidad de hematíes, compare los datos de la bolsa tanto con el documento del banco de sangre como con la pulsera identificativa del receptor. [[K7 s. 2266]]',
    'El equipo de transfusión debe tener un filtro de 170 µm que retenga coágulos y residuos celulares. [[K7 s. 2266]]'
  ],
  plazma: [
    'La dosis terapéutica inicial suele ser de 10–15 mL de plasma fresco congelado por kilogramo. [[K7 s. 2266]]',
    'En el adulto, cada unidad administrada suele aumentar un 2–3% el nivel de cada factor de coagulación. [[K7 s. 2266]]',
    'El objetivo del tratamiento es alcanzar una concentración de factores de coagulación del 30% del valor normal. [[K7 s. 2266]]'
  ],
  hucre: [
    'Si la trombocitopenia o la disfunción plaquetaria acompañan a la hemorragia, se requiere transfusión de plaquetas. [[K7 s. 2267]]',
    'Si el recuento plaquetario es muy bajo, la decisión de administrar profilaxis depende del riesgo de hemorragia espontánea. Antes de una cirugía o de un procedimiento, depende de la pérdida adicional de sangre que pueda ocasionar la intervención. [[K7 s. 2267]]',
    'En el paciente neutropénico cuya infección bacteriana no responde a los antibióticos, puede considerarse la transfusión de granulocitos obtenidos por leucoaféresis. [[K7 s. 2267]]'
  ],
  travma: [
    'Los grandes centros de traumatología civiles suelen administrar los componentes en proporciones iguales al inicio de la reanimación para prevenir o corregir la coagulopatía del traumatismo grave. [[K7 s. 2268]]',
    'Un algoritmo que utilice pruebas de laboratorio adecuadas para guiar las decisiones, sobre todo en el caso del plasma, las plaquetas y el crioprecipitado, reduce las transfusiones innecesarias. [[K7 s. 2268]]',
    'En la coagulopatía y la hemorragia perioperatorias, el concentrado de complejo protrombínico o el factor VIIa recombinante pueden añadirse al tratamiento cuando el beneficio supera el posible riesgo de trombosis. [[K7 s. 2268]]'
  ]
};

const kl25bSekil = (id, baslik) => `<div class="viz kl25b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl25b_${id}">${KL25B_OKUMA[id].map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const KL25B_NAV = [
  ['grup','Grupos sanguíneos'], ['test','Pruebas de compatibilidad'], ['karar','Selección urgente'], ['banka','Banco de sangre'],
  ['set','Hematíes'], ['plazma','Plasma'], ['hucre','Productos celulares'], ['travma','Algoritmo de hemorragia'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];

SAYFALAR['dersler/klinik/25b'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 25 · Lección 25b',
  baslik: 'Grupos sanguíneos, pruebas de compatibilidad y uso intraoperatorio de componentes sanguíneos',
  lede: '¿Con qué hematíes enfrenta el suero del receptor? Si la hemorragia es demasiado rápida para esperar el resultado de la prueba, ¿qué unidad elige?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL25B_NAV.map(([id,ad],i) => '<button type="button" data-scroll="kl25b-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl25b-grup"><h2>Del antígeno del hematíe al anticuerpo del suero</h2>
<p class="intro">Se calcula que la membrana del hematíe presenta al menos 300 determinantes antigénicos y se han descrito al menos 20 sistemas de grupos sanguíneos. [[K7 s. 2262]] En la mayoría de las transfusiones, la decisión depende del grupo ABO y del factor Rh. [[K7 s. 2262]]</p>
${kl25bSekil('grup','Seleccione un grupo e indique qué anticuerpo espera en el suero')}
<p>Los aloanticuerpos que una persona desarrolla contra antígenos ausentes en sus propios hematíes son responsables de las reacciones transfusionales más graves. [[K7 s. 2262]] Pueden aparecer de forma espontánea o por sensibilización tras una transfusión previa o un embarazo. [[K7 s. 2262]]</p>
<ul><li><b>ABO.</b> El grupo se determina por la presencia o ausencia de los antígenos A y B en el hematíe: el grupo A tiene A, el grupo B tiene B, el grupo AB tiene ambos y el grupo O no tiene ninguno. [[K7 s. 2262]] En casi todas las personas a las que falta el antígeno A o B, durante el primer año de vida se desarrollan anticuerpos predominantemente de clase IgM contra el antígeno ausente. [[K7 s. 2262]]</li>
<li><b>Rh.</b> El D es uno de los aproximadamente 46 antígenos del sistema Rh. Quien lo presenta es Rh positivo y quien carece de él es Rh negativo. [[K7 s. 2262]] El libro indica una positividad D de alrededor del 85% en la población blanca y del 92% en la población negra. [[K7 s. 2262]]</li>
<li><b>Sensibilización.</b> A diferencia de lo que ocurre en el sistema ABO, el anti-D suele aparecer en personas Rh negativas tras recibir sangre Rh positiva o en madres Rh negativas tras dar a luz a un hijo Rh positivo. [[K7 s. 2262]] Tras una sola exposición al antígeno D, la probabilidad es del 50–70%. [[K7 s. 2263]]</li>
<li><b>Otros sistemas.</b> Lewis, P, Ii, MNS, Kidd, Kell, Duffy, Lutheran, Xg, Sid, Cartright, YK, Ss y Chido Rodgers son también sistemas antigénicos eritrocitarios. [[K7 s. 2262]] Kell, Kidd, Duffy y Ss son excepciones importantes; los aloanticuerpos contra los demás rara vez causan hemólisis grave. [[K7 s. 2262]]</li></ul>
<p><a href="#/dersler/fizyoloji/73">Fundamento fisiológico de la transfusión →</a></p></section>
<section class="wrap blk ders-sec" id="kl25b-test"><h2>¿Qué muestras se enfrentan en la prueba de compatibilidad?</h2>
<p class="intro">El objetivo es detectar y prevenir de antemano la reacción entre el antígeno de los hematíes que se van a administrar y el anticuerpo del receptor. [[K7 s. 2263]] Las reacciones más graves se producen en la incompatibilidad ABO: el anticuerpo natural se une al antígeno extraño, activa el complemento y puede producirse hemólisis intravascular. [[K7 s. 2263]]</p>
${kl25bSekil('test','Identifique a quién pertenecen los hematíes y el suero')}
<p><b>Prueba ABO–Rh.</b> El grupo se determina enfrentando los hematíes del paciente con los sueros anti-A y anti-B por separado. [[K7 s. 2263]] Como casi todas las personas tienen anticuerpos ABO naturales, el grupo se confirma enfrentando el suero del paciente con hematíes de antígeno conocido. [[K7 s. 2263]] El estado Rh se determina con anti-D y, en el paciente Rh negativo, se busca anti-D en el suero. [[K7 s. 2263]]</p>
<p><b>El cribado de anticuerpos (prueba de Coombs indirecta)</b> busca los anticuerpos séricos que con más frecuencia causan reacciones hemolíticas por incompatibilidad en sistemas distintos del ABO y dura 45 min. [[K7 s. 2263]] Se aplica de forma rutinaria a toda la sangre de los donantes y, en los posibles receptores, a menudo se solicita en lugar de la prueba cruzada. [[K7 s. 2263]]</p>
<p>La prueba cruzada imita la transfusión: los hematíes del donante se mezclan con el suero del receptor. [[K7 s. 2263]] Sus <b>tres funciones</b> son confirmar el grupo ABO y Rh, reconocer anticuerpos contra otros sistemas de grupos sanguíneos y detectar anticuerpos de título bajo o que aglutinan con dificultad. [[K7 s. 2263–2264]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-karar"><h2>¿Basta con el cribado o se necesita la unidad ahora?</h2>
<p class="intro">En la cirugía programada, la probabilidad de necesitar una unidad influye en la elección de la prueba, mientras que en el paciente que pierde sangre con rapidez puede ser necesaria la transfusión incluso antes de completar la tipificación. [[K7 s. 2264]]</p>
${kl25bSekil('karar','Seleccione una situación clínica y vea qué garantía de compatibilidad ofrece')}
<p><b>¿Grupo y cribado o grupo y prueba cruzada?</b> Si el cribado es negativo, se produce menos de una reacción hemolítica grave por cada 10.000 transfusiones de hematíes compatibles en los sistemas ABO y Rh sin prueba cruzada. [[K7 s. 2264]] Por ello, la prueba cruzada previa suele reservarse para cuando el cribado es positivo, la probabilidad de transfusión es alta o existe riesgo de aloinmunización. [[K7 s. 2264]]</p>
<p><b>Interprete el tiempo.</b> El cribado de anticuerpos y la prueba cruzada completa requieren aproximadamente el mismo tiempo, pero difieren en los anticuerpos que se buscan y en la muestra de hematíes que se utiliza. [[K7 s. 2263–2264]] La prueba cruzada completa requiere 45 min y un coste adicional. [[K7 s. 2264]] Ofrece la máxima seguridad porque puede detectar también anticuerpos infrecuentes que quedan fuera del alcance habitual del panel de cribado. [[K7 s. 2264]]</p>
<p>En la selección urgente, la expresión «donante universal» designa los <b>hematíes</b> O Rh negativo, que pueden usarse cuando el grupo del receptor es incierto. [[K7 s. 2264]] En los protocolos de transfusión masiva y en la reanimación del paciente traumatizado, los hematíes, el plasma fresco congelado y las plaquetas se usan con frecuencia en proporciones equilibradas (1:1:1). [[K7 s. 2264]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-banka"><h2>¿Qué productos se obtienen de una unidad de sangre total?</h2>
<p class="intro">Como casi todas las unidades recogidas se separan en hematíes, plaquetas y plasma, en la práctica civil rara vez se dispone de sangre total lista para transfundir. [[K7 s. 2265]]</p>
${kl25bSekil('banka','Seleccione el paso de separación para seguir el origen del producto')}
<div class="viz kl25b-sekil"><div class="viz-head"><h3>Cuatro componentes básicos del banco de sangre</h3></div><div data-viz="kl25b_bilesenler"></div><p class="viz-cap" aria-live="polite">Hematíes (1–6 °C), plasma fresco congelado, plaquetas (20–24 °C) y crioprecipitado. [[K7 s. 2265]]</p></div>
<p><b>Cribado del donante y de la unidad.</b> Primero se descartan las afecciones médicas que puedan perjudicar al donante o al receptor. [[K7 s. 2264]] Se determina el grupo de la sangre extraída, se realiza el cribado de anticuerpos y se realizan pruebas de detección de la hepatitis B, la hepatitis C, la sífilis y el virus de la inmunodeficiencia humana. [[K7 s. 2264]]</p>
<p><b>Solución conservante.</b> En el CPDA-1, el más utilizado, el citrato impide la coagulación al unirse al calcio y el fosfato actúa como tampón. [[K7 s. 2264–2265]] La dextrosa aporta energía al hematíe y la adenosina es precursora de la síntesis de trifosfato de adenosina (ATP). [[K7 s. 2265]]</p>
<div class="kl25b-kartlar">
<div class="card"><h3>Hematíes</h3><p>Con CPDA-1 pueden conservarse 35 días; después la viabilidad celular disminuye con rapidez. [[K7 s. 2265]] El AS-1 (Adsol) o el AS-3 (Nutrice) prolongan la vida útil hasta 6 semanas. [[K7 s. 2265]]</p><p>La temperatura habitual de conservación es de 1–6 °C. [[K7 s. 2265]] Para los fenotipos raros suele elegirse la congelación en glicerol hipertónico, y el tiempo de conservación puede alcanzar los 10 años. [[K7 s. 2265]]</p></div>
<div class="card"><h3>Plaquetas</h3><p>Pueden conservarse 5 días a 20–24 °C. [[K7 s. 2265]] Hoy la mayoría de las plaquetas se recogen por aféresis, y una unidad de aféresis equivale al número de plaquetas de 6–8 unidades preparadas a partir de sangre total. [[K7 s. 2265]]</p></div>
<div class="card"><h3>Plasma</h3><p>Se congela para su conservación y debe transfundirse en las 24 h siguientes a su descongelación. [[K7 s. 2265]]</p></div></div>
<p><b>Reducción de leucocitos.</b> Muchos países, entre ellos Estados Unidos, han adoptado con rapidez los productos leucorreducidos para disminuir el riesgo de reacción febril asociada a la transfusión, de infección y de inmunosupresión. [[K7 s. 2265]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-set"><h2>Antes de conectar la unidad de hematíes al paciente</h2>
<p class="intro">Para aprovechar bien los recursos del banco de sangre, suelen transfundirse concentrados de hematíes (CH). [[K7 s. 2266]] Si el paciente quirúrgico necesita además volumen, puede administrarse simultáneamente cristaloide o coloide por una segunda vía venosa. [[K7 s. 2266]]</p>
${kl25bSekil('set','Localice en la imagen la unidad, el filtro y la línea que se debe calentar')}
<p>En la transfusión intraoperatoria de hematíes, la sangre debe calentarse a 37 °C durante la infusión. [[K7 s. 2266]] Omitir el calentamiento, sobre todo si se van a administrar más de 2–3 unidades, puede causar hipotermia profunda. [[K7 s. 2266]]</p>
<p>En la sangre almacenada, el nivel de 2,3-difosfoglicerato (2,3-DPG) suele ser bajo. [[K7 s. 2266]] Si además hay hipotermia, la curva de disociación hemoglobina–oxígeno puede desplazarse de forma marcada hacia la izquierda y, en teoría, favorecer la hipoxia tisular. [[K7 s. 2266]] <a href="#/dersler/fizyoloji/08">Transporte de oxígeno y curva de disociación →</a></p></section>
<section class="wrap blk ders-sec" id="kl25b-plazma"><h2>¿Qué déficit corrige el plasma fresco congelado?</h2>
<p class="intro">El plasma fresco congelado (PFC) contiene todas las proteínas plasmáticas, incluida la mayoría de los factores de coagulación. [[K7 s. 2266]]</p>
${kl25bSekil('plazma','Distinga la dosis inicial, la respuesta por unidad y el objetivo terapéutico')}
<ul><li><b>Reposición de factores.</b> El déficit aislado de un factor, la reversión del efecto de la warfarina y la corrección de la coagulopatía por hepatopatía son indicaciones citadas por el libro. [[K7 s. 2266]]</li>
<li><b>Hemorragia persistente.</b> Puede usarse PFC si la hemorragia persiste tras administrar plaquetas en el paciente con transfusión masiva. [[K7 s. 2266]] También se benefician los pacientes con déficit de antitrombina III o con púrpura trombótica trombocitopénica. [[K7 s. 2266]]</li>
<li><b>Seguimiento.</b> Los autores recomiendan guiar la administración de PFC y plaquetas en la coagulopatía con pruebas a pie de cama, como la tromboelastografía (TEG), la tromboelastometría rotacional (ROTEM) o el Sonoclot. [[K7 s. 2266]]</li>
<li><b>Compatibilidad y seguridad.</b> El riesgo de infección de cada unidad de PFC es el mismo que el de una unidad de sangre total, y algunos receptores pueden sensibilizarse a las proteínas plasmáticas. [[K7 s. 2266]] Según el libro, en general se elige una unidad compatible en el sistema ABO, aunque no es obligatorio. [[K7 s. 2266]] El PFC también debe calentarse por lo general a 37 °C antes de la transfusión. [[K7 s. 2266]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl25b-hucre"><h2>¿Cuándo se eligen plaquetas y granulocitos?</h2>
<p class="intro">Al elegir plaquetas se valoran conjuntamente la hemorragia, el recuento celular y su función. [[K7 s. 2267]] Para los granulocitos, la situación determinante es la infección bacteriana que acompaña a la neutropenia y no responde a los antibióticos. [[K7 s. 2267]]</p>
${kl25bSekil('hucre','Modifique el recuento inicial y el tipo de unidad')}
<div class="note"><b>Nota del Atlas · Unidad de los recuentos de plaquetas.</b> El libro imprime cifras como 10.000–20.000 junto con ×10⁹/L. [[K7 s. 2267]] La unidad correcta de estas cifras es /µL (10.000/µL = 10 × 10⁹/L).</div>
<dl class="kl25b-degerler"><dt>Hemorragia espontánea</dt><dd>Si el recuento es inferior a 10.000–20.000/µL, aumenta el riesgo de hemorragia espontánea y está indicada la profilaxis con plaquetas. [[K7 s. 2267]]</dd>
<dt>Cirugía o procedimiento invasivo</dt><dd>Por debajo de 50.000/µL aumenta la pérdida de sangre en la operación y con frecuencia se administran plaquetas profilácticas antes del procedimiento. [[K7 s. 2267]] Si el recuento supera 50.000/µL y la función plaquetaria es normal, pueden realizarse un parto vaginal o procedimientos quirúrgicos menores. [[K7 s. 2267]]</dd>
<dt>Aumento numérico esperado</dt><dd>Con una unidad preparada a partir de sangre total cabe esperar un aumento de 5.000–10.000/µL y con una unidad de aféresis, de 30.000–60.000/µL. [[K7 s. 2267]]</dd></dl>
<p><b>ABO y supervivencia.</b> Las plaquetas administradas suelen sobrevivir 1–7 días. [[K7 s. 2267]] Se prefiere la compatibilidad ABO, que puede prolongar la supervivencia, pero no es obligatoria. [[K7 s. 2267]] Si se administran muchas unidades incompatibles en el sistema ABO, los anticuerpos anti-A o anti-B de los 70 mL de plasma de cada unidad pueden causar hemólisis de los hematíes del receptor. [[K7 s. 2267]]</p>
<p><b>Rh y sensibilización.</b> Los pocos hematíes que quedan en una unidad de plaquetas Rh positiva pueden sensibilizar a un receptor Rh negativo. [[K7 s. 2267]] La inmunoglobulina Rh puede proteger frente a la sensibilización tras esta exposición. [[K7 s. 2267]]</p>
<p><b>Soporte con granulocitos.</b> Como su vida en la circulación es muy corta, suelen necesitarse 10¹⁰ granulocitos al día. [[K7 s. 2267]] La irradiación de la unidad reduce la reacción del injerto contra el huésped, la lesión endotelial pulmonar y otros problemas de la transfusión de leucocitos, pero puede alterar la función de los granulocitos. [[K7 s. 2267]]</p>
<p>La disponibilidad del factor estimulante de colonias de granulocitos (G-CSF) y del factor estimulante de colonias de granulocitos y macrófagos (GM-CSF) ha reducido en gran medida la necesidad de transfusión de granulocitos. [[K7 s. 2267]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-travma"><h2>En el traumatismo grave, inicio equilibrado; en la coagulopatía, tratamiento dirigido</h2>
<p class="intro">En la reanimación de control de daños, incorporada a la atención civil a partir de la experiencia militar en el tratamiento de traumatismos, cada unidad de hematíes se acompaña de una unidad de PFC y otra de plaquetas (1:1:1). [[K7 s. 2268]] Este enfoque precoz de proporciones iguales pretende prevenir o corregir la coagulopatía asociada al traumatismo. [[K7 s. 2268]]</p>
${kl25bSekil('travma','Compare la reposición temprana con las opciones de tratamiento guiadas por pruebas')}
<p>En cirugía, el uso innecesario de hemoderivados conlleva riesgos y además consume recursos caros y limitados. [[K7 s. 2268]] Un algoritmo de transfusión guiado por pruebas de laboratorio adecuadas, sobre todo para plasma, plaquetas y crioprecipitado, reduce el uso innecesario. [[K7 s. 2268]] A partir de estudios sobre traumatismos en el ámbito militar y sobre cirugía electiva cardiaca y ortopédica, se suele administrar ácido tranexámico o ácido épsilon-aminocaproico como profilaxis para reducir la pérdida de sangre. [[K7 s. 2268]] Los concentrados de factores, como el concentrado de complejo protrombínico o el factor VIIa recombinante, se añaden al tratamiento de la coagulopatía y la hemorragia perioperatorias cuando el beneficio supera el posible riesgo de trombosis. [[K7 s. 2268]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl25b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl25b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un traumatismo grave, el paciente pierde sangre con rapidez y su grupo sanguíneo aún no está confirmado. [[K7 s. 2264–2268]] ¿Con qué hematíes empieza, qué comprueba al conectar la unidad y cómo orienta la elección de componentes mientras continúa la hemorragia?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Si no se puede esperar el resultado, pueden usarse hematíes O Rh negativo; si se conoce el grupo, la prueba cruzada abreviada confirma la compatibilidad ABO en menos de cinco minutos. [[K7 s. 2264]]</li>
<li>Cotejo cada unidad con el documento del banco de sangre y la pulsera identificativa, uso un equipo con filtro de 170 µm y caliento la sangre a 37 °C durante la infusión. [[K7 s. 2266]]</li>
<li>En la reanimación precoz del traumatismo grave, el enfoque equilibrado consiste en añadir a cada unidad de hematíes una unidad de PFC y otra de plaquetas. [[K7 s. 2268]]</li>
<li>Mientras persisten la hemorragia y la coagulopatía, elijo el componente según los datos de laboratorio adecuados y me apoyo en el análisis de coagulación a pie de cama para decidir sobre el PFC y las plaquetas. [[K7 s. 2266–2268]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> En un esquema de dos ramas que parta de la pérdida rápida de sangre, muestre el camino que se sigue según se conozcan o no el grupo ABO y el factor Rh. [[K7 s. 2264]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo se distinguen los hematíes empleados en el cribado de los de la prueba cruzada? [[K7 s. 2263]] ¿Qué riesgos distintos tienen para el receptor el plasma de una unidad de plaquetas y los pocos hematíes que contiene? [[K7 s. 2267]]</div></section>
<section class="wrap blk ders-sec" id="kl25b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El cribado de anticuerpos busca los anticuerpos no ABO más frecuentes, y la prueba cruzada enfrenta los hematíes de la unidad elegida con el suero del receptor. [[K7 s. 2263–2264]]</li>
<li>En cada unidad de hematíes, la comprobación de identidad, el filtro y el calentamiento son pasos de seguridad independientes. [[K7 s. 2266]]</li>
<li>En la fase inicial del traumatismo grave destaca el soporte con componentes en proporciones iguales y, en la coagulopatía perioperatoria, la elección de componentes guiada por el laboratorio. [[K7 s. 2268]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="25b"></div>
<div class="ders-gec"><a href="#/dersler/klinik/25a">← Valoración del volumen intravascular, cristaloides/coloides y fluidos perioperatorios</a><a href="#/dersler/klinik/25c">Siguiente: Complicaciones de la transfusión, transfusión masiva, ahorro de sangre y drepanocitosis →</a></div></section>`
};
