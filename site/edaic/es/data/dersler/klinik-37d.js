VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37d_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sol', 'Ventrículo izquierdo'],
    ['sag', 'Ventrículo derecho'],
    ['kriz', 'HAP y crisis'],
    ['vent', 'RVP y ventilador'],
    ['ilac', 'Vasodilatador pulmonar'],
    ['heparin', 'Heparina y protamina'],
    ['hemostaz', 'Hemorragia y trombosis'],
    ['ybu', 'UCI y analgesia'],
    ['noro', 'Neuromorbilidad'],
    ['destek', 'ECMO y DAV'],
    ['nakil', 'Trasplante cardiaco'],
    ['izlem', 'Tras el trasplante'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/37d'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 37 · Lección 37d · suplemento de Miller',
    baslik: 'Salida de la CEC pediátrica (crisis de hipertensión arterial pulmonar), hemostasia, morbilidad neurológica, soporte mecánico y trasplante cardiaco',
    lede: `Si el niño no puede separarse de la bomba, se plantean tres preguntas: ¿no se contrae el ventrículo izquierdo, se dilata el ventrículo derecho o aumenta la resistencia vascular pulmonar? La respuesta determina el inotrópico, el ajuste del ventilador y, si hace falta, la asistencia mecánica. ${K8('927–930')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37d-sol">
  <h2>Si el ventrículo izquierdo no se contrae: primero las condiciones, después el inotrópico</h2>
  <p class="intro">Tras la reparación el ventrículo izquierdo puede debilitarse por cuatro causas: isquemia quirúrgica, estado del miocardio antes de la operación, efecto de la parada circulatoria hipotérmica profunda (PCHP) sobre la distensibilidad (compliancia) y condiciones de carga que modifica la reparación. ${K8(927)} El periodo de bomba está en <a href="#/dersler/klinik/37c">37c</a>; la separación en el adulto, en <a href="#/dersler/klinik/04d">04d</a>.</p>
  <p><b>Componentes del tratamiento.</b> Optimice la precarga, aumente la frecuencia cardiaca y la presión de perfusión coronaria, corrija el calcio iónico y añada un inotrópico. ${K8(927)} En el recién nacido el gasto depende de la frecuencia, el miocardio se distiende poco y responde mal al calcio y a las catecolaminas. Esto determina la necesidad de inotrópicos. ${K8(927)}</p>
  ${sekil('inotrop', '¿Qué predomina en el aumento del gasto: la frecuencia o el volumen sistólico?', `Las barras muestran de forma esquemática el efecto predominante. Para la barra gris no se indica dirección. Los rangos de dosis son del libro. ${K8('927–928')}`)}
  ${tablo(['Fármaco', 'Dosis', 'Aspectos clave en pediatría'], [
    ['Adrenalina', `Inicio 0,03–0,05 µg/kg/min ${K8(927)}; en disfunción ventricular izquierda marcada 0,02–0,2 µg/kg/min ${K8(928)}`, `Es útil en el paciente que sigue hipotenso a pesar de una presión elevada de la aurícula izquierda, o en el que la ecocardiografía muestra disminución de la contractilidad o isquemia regional. ${K8(928)}`],
    ['Dopamina', `3–10 µg/kg/min ${K8(927)}`, `Aumenta el gasto sobre todo con la frecuencia en el niño pequeño y con el volumen sistólico en el adulto joven. Aun así, el lactante y el recién nacido responden a la adrenalina y a la dopamina con aumento de la presión arterial, del gasto y de la perfusión. ${K8(927)}`],
    ['Milrinona', `Recién nacido: en la CEC, carga de 25–100 µg/kg; infusión de 0,2 µg/kg/min en los 90 min siguientes a la primera dosis. Lactante mayor y niño: 0,5–1 µg/kg/min ${K8(928)}`, `Disminuyen las resistencias vasculares sistémica y pulmonar (RVS y RVP) y el índice cardiaco aumenta sobre todo por el volumen sistólico. El volumen de distribución y el aclaramiento son mayores que en el adulto; la carga puede subir a 100 µg/kg. ${K8(928)}`],
    ['Dobutamina', 'El libro no da dosis', `Es un inotrópico más débil; aumenta el gasto sobre todo con la frecuencia. Aunque se ha comunicado que su efecto cronotrópico en el recién nacido es más débil que el de la dopamina, puede causar taquiarritmia importante. ${K8(928)}`]
  ])}
  <p>El libro considera que el efecto de la dobutamina basado en la frecuencia es coherente con la escasez de receptores α del recién nacido y con los niveles altos de catecolaminas circulantes; señala que la semejanza estructural de la dobutamina con la isoprenalina podría explicar la arritmia. ${K8(928)} Farmacología de los inhibidores de la PDE-3: <a href="#/dersler/farmakoloji/13c">13c</a>.</p>
  <div class="note"><b>Calcio.</b> La administración de grandes volúmenes de productos ricos en citrato y albúmina (sangre total, plasma fresco congelado [PFC], plaquetas y crioprecipitado) puede reducir el calcio iónico. ${K8('927–928')} A pesar del temor al daño por reperfusión, según el libro la reposición sistemática inmediatamente después de la CEC es beneficiosa, sobre todo si la función del ventrículo izquierdo está disminuida. ${K8('927–928')} Adminístrelo con cuidado en ritmo sinusal o nodal lento: la conducción AV puede enlentecerse de forma notable. ${K8(928)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37d-sag">
  <h2>Ventrículo derecho: llénelo, pero no lo distienda</h2>
  <p class="intro">La disfunción primaria del ventrículo derecho tras la CEC es frecuente en el niño. El objetivo es reducir la RVP sin dilatar el ventrículo derecho y proteger la perfusión coronaria. ${K8(928)}</p>
  <p>El ejemplo es la reparación de la tetralogía de Fallot (TF): se suman la hipertrofia previa, la ventriculotomía y el parche transanular. La insuficiencia pulmonar aguda y la sobrecarga de volumen excesiva fatigan el ventrículo derecho. ${K8(928)}</p>
  ${sekil('rv', '¿Cómo afectan la precarga, la comunicación auricular y el esternón al ventrículo derecho?', `Para la presión venosa central (PVC), 12–14 mm Hg es un rango de referencia. El pico del esquema no es un objetivo terapéutico. ${K8(928)}`)}
  <ul>
    <li><b>Precarga:</b> Manténgala normal o algo elevada. El exceso de volumen causa disfunción diastólica, insuficiencia tricuspídea y descenso del flujo anterógrado. El recién nacido y el lactante suelen tolerar mal una PVC muy superior a 12–14 mm Hg. ${K8(928)}</li>
    <li><b>Inotrópico:</b> La adrenalina a dosis baja (0,01–0,03 µg/kg/min) puede dar inotropismo sin vasoconstricción. ${K8(928)}</li>
    <li><b>Ventilación:</b> Ajústela de modo que ayude al ventrículo derecho y minimice la RVP. ${K8(928)}</li>
    <li><b>Dejar el esternón abierto:</b> En la disfunción grave elimina la barrera de la pared torácica y del ventilador y deja espacio al volumen telediastólico. ${K8(928)}</li>
    <li><b>Cortocircuito (shunt) auricular derecha-izquierda:</b> Suele dejarse abierto en el recién nacido operado de TF y de tronco arterioso. La saturación baja algo; a cambio se mantienen el gasto, el aporte tisular de oxígeno y la perfusión coronaria. A medida que el ventrículo se recupera, disminuyen la presión de la aurícula derecha y el cortocircuito, y la saturación sube. ${K8(928)}</li>
  </ul>
  <h3>El flujo coronario derecho continúa también en sístole</h3>
  <p>El ventrículo derecho normal tiene una presión de cavidad baja. Por eso dos tercios del llenado coronario ocurren en sístole. ${K8(928)} Mantener la presión arterial sistólica normal o algo elevada maximiza este flujo y aumenta la contractilidad; una infusión de vasopresina puede ser ventajosa. ${K8(928)}</p>
  ${sekil('koroner', '¿Qué le pasa al flujo coronario cuando sube la presión del ventrículo derecho?', `Curvas de presión esquemáticas; solo la proporción de «dos tercios» es del libro. ${K8(928)}`)}
  <p>Si la necesidad de inotrópicos continúa pasada la fase precoz, busque de forma insistente otra alteración estructural o funcional. ${K8(928)} Si el gasto sistémico está en peligro, se considera la asistencia mecánica. ${K8(928)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-kriz">
  <h2>Crisis hipertensiva pulmonar: un ciclo que se alimenta a sí mismo</h2>
  <p class="intro">Cuando la RVP sube de forma brusca, aumenta la poscarga del ventrículo derecho, el ventrículo izquierdo no se llena y cae el gasto. La hipotensión añade isquemia coronaria y el ciclo se acelera. ${K8(929)}</p>
  <p><b>La hipertensión arterial pulmonar (HAP), según la definición antigua del libro,</b> es una presión arterial pulmonar media superior a 25 mm Hg en reposo o a 30 mm Hg en el ejercicio. ${K8(929)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> En lugar de los 25/30 mm Hg del libro, la guía ESC/ERS 2022 usa para la hipertensión pulmonar el criterio de presión arterial pulmonar media en reposo > 20 mm Hg. Este valor, por sí solo, no establece el diagnóstico de HAP.</div>
  ${sekil('kriz', 'Desde el inicio de la crisis hasta su tratamiento', `El orden de los tratamientos es didáctico; el libro los enumera sin indicar orden. Las presiones son esquemáticas. ${K8('929–930')}`)}
  <div class="cols">
    <div class="card">
      <h3>Desencadenantes</h3>
      <p>En la hipertensión pulmonar primaria, el aumento sostenido de la RVP puede causar insuficiencia cardiaca derecha y muerte. ${K8(929)} La crisis puede ser desencadenada por hipoxia, hipercapnia, acidosis, hipotermia, dolor y manipulación de la vía aérea. ${K8(929)}</p>
      <h3>Signos de enfermedad grave</h3>
      <p>Disnea en reposo, gasto bajo, acidosis metabólica, hipoxemia, insuficiencia cardiaca derecha; antecedentes de dolor torácico, síncope y mareo. ${K8(929)}</p>
      <h3>¿Quién tiene mayor riesgo?</h3>
      <p>La HAP es un predictor importante de crisis, parada y muerte en el cateterismo y en la cirugía no cardiaca. La presión pulmonar suprasistémica predice una complicación mayor. No se encontró relación de la edad, la causa, el tipo de anestesia ni el manejo de la vía aérea con las complicaciones. ${K8(929)}</p>
    </div>
    <div class="card">
      <h3>Anestesia en el niño con HAP</h3>
      <ul>
        <li>No suspenda los vasodilatadores pulmonares ni los inotrópicos en el periodo perioperatorio. ${K8(929)}</li>
        <li>La evaluación incluye una ecocardiografía completa y, cuando procede, angiografía por TC para tromboembolia. ${K8(929)}</li>
        <li>Tras la premedicación vigile la hipoventilación y la hipoxia, y use pulsioximetría. ${K8(929)}</li>
        <li>La ketamina i.v. titulada con cuidado puede ser la opción más segura para la inducción. Si no hay acceso venoso, empiece con O₂ al 100% y con la menor concentración posible de sevoflurano al final de la espiración, y obtenga acceso venoso con rapidez. ${K8(929)}</li>
        <li>Si se prevé pérdida de sangre, inestabilidad o cambio respiratorio en el procedimiento, es obligatorio monitorizar la presión arterial de forma invasiva. ${K8(929)}</li>
        <li>Evite la hipotensión sistémica y trate la acidosis de inmediato. En la hipotensión con euvolemia, dé un inotrópico y, si hace falta, un agonista α₁. ${K8(929)}</li>
      </ul>
    </div>
  </div>
  <h3>Objetivos de Miller en la crisis y en la hipertensión pulmonar posoperatoria</h3>
  <ul>
    <li>Sedación ${K8(930)}; en la HAP reactiva se ha demostrado que el opioide previene la crisis. ${K8(933)}</li>
    <li>Hiperventilación moderada: PCO₂ 30–35 mm Hg. ${K8(930)}</li>
    <li>Alcalosis moderada: pH &gt; 7,5. ${K8(930)}</li>
    <li>Aumentar el O₂ inspirado y aplicar una PEEP que maximice la capacidad residual funcional (CRF). ${K8(930)}</li>
    <li>Óxido nítrico (NO) inhalado como vasodilatador pulmonar. ${K8(930)} La milrinona también reduce la RVP y aumenta la contractilidad, pero baja además la resistencia sistémica. ${K8(929)}</li>
    <li>Mantener o crear un cortocircuito intracardiaco derecha-izquierda para conservar el gasto. ${K8(930)}</li>
  </ul>
  <p><b>Busque también la causa corregible.</b> El daño endotelial de la CEC favorece la hipertensión. El problema anatómico que obstruye el flujo pulmonar o deja un cortocircuito izquierda-derecha se aborda quirúrgicamente. La enfermedad de la válvula mitral, la disfunción del ventrículo izquierdo, la obstrucción venosa pulmonar, la estenosis de ramas y la pérdida quirúrgica de lecho vascular también pueden aumentar la presión y la carga del ventrículo derecho. ${K8(930)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-vent">
  <h2>¿Cómo afecta la ventilación a la RVP?</h2>
  <p class="intro">En el recién nacido y el lactante pequeño se modifica la resistencia vascular pulmonar con la PaCO₂, el pH, la PaO₂, el oxígeno alveolar y la mecánica ventilatoria. ${K8(929)}</p>
  ${sekil('pvr', 'Ajuste la PEEP: tanto el déficit como el exceso elevan la resistencia', `La curva es esquemática; el rango de 3–5 mm Hg es del libro. ${K8(929)}`)}
  <ul>
    <li><b>CO₂ y pH:</b> En la observación fisiológica citada en el libro, en el lactante con HAP bajar la PaCO₂ a 20 mm Hg y subir el pH a 7,6 reduce la RVP de forma constante. Mantener la PaCO₂ en 40 mm Hg y llevar el pH a 7,5–7,6 con bicarbonato da un beneficio similar. ${K8(929)} En la crisis el objetivo clínico del libro es más moderado: PCO₂ 30–35 mm Hg. ${K8(930)}</li>
    <li><b>Oxígeno:</b> El aumento de la FiO₂ y de la PaO₂ reduce la RVP. Con un cortocircuito intracardiaco, la FiO₂ cambia muy poco la PaO₂; el libro sigue atribuyendo la vasodilatación a la PaO₂. ${K8(929)}</li>
    <li><b>Volumen pulmonar:</b> En el lactante el volumen de cierre está por encima de la CRF. Incluso en la respiración habitual se cierran las vías aéreas y la vasoconstricción hipóxica eleva la RVP. La insuflación cuidadosa lo revierte. ${K8(929)}</li>
    <li><b>PEEP:</b> En el libro la unidad de presión es mm Hg. ${K8(929)} Una PEEP baja (3–5 mm Hg) evita el estrechamiento de los vasos capilares y precapilares. Una PEEP más alta o una presión media de la vía aérea mayor distiende y comprime la red capilar; aumenta la RVP y disminuye el flujo pulmonar. ${K8(929)}</li>
  </ul>
  <h3>Baje la frecuencia y dé tiempo a la espiración</h3>
  <p>El flujo pulmonar ocurre sobre todo en la espiración. El libro describe el uso de un volumen corriente relativamente grande que eleva de forma visible el tórax, con frecuencia baja: 15–25/min en el recién nacido y el lactante. ${K8(929)}</p>
  ${sekil('solunum', 'Cada respiración con presión positiva puede llenar el corazón izquierdo', `Trazados esquemáticos; 15–25/min es del libro. ${K8(929)}`)}
  <p>En la inspiración aumenta la presión intratorácica y aparece un gradiente de presión del pulmón hacia la aurícula izquierda. El gasto sube y en el trazado arterial se ve un aumento con la inspiración. Esto se hace más evidente en la HAP o en la disfunción del ventrículo derecho y se parece a la bomba torácica de la reanimación. Su precio es que el aumento de la presión media de la vía aérea puede elevar la poscarga del ventrículo derecho. ${K8(929)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-ilac">
  <h2>Vasodilatador pulmonar: ¿el efecto se queda en el pulmón?</h2>
  <p class="intro">El fármaco ideal relaja el vaso pulmonar pero pierde su efecto antes de llegar a la circulación sistémica. El NO inhalado es el que más se acerca: la hemoglobina lo inactiva con rapidez. ${K8(930)}</p>
  ${sekil('no', 'Elija el vasodilatador y observe dónde termina su efecto', `Los diámetros de los vasos son esquemáticos y no comparan la potencia de los fármacos. ${K8('929–930')}`)}
  <div class="cols">
    <div class="card">
      <h3>NO inhalado: ¿cuándo y cuánto?</h3>
      <ul>
        <li>Actúa directamente sobre el músculo liso vascular; funciona también en el daño endotelial tras la CEC. Al inhalarse no produce vasodilatación sistémica. ${K8(930)}</li>
        <li>Niños en los que parece eficaz: los que presentan un aumento agudo de la RVP tras cirugía cardiaca abierta y los que tienen hipertensión preoperatoria asociada a drenaje venoso pulmonar anómalo total o estenosis mitral congénita. ${K8(930)}</li>
        <li>En el centro de los autores la dosis estándar es 20 ppm. Algunos centros usan 1–5 ppm tras la intervención de Fontan cuando la diferencia entre la presión venosa central y la presión de la aurícula izquierda supera 10 mm Hg. ${K8(930)}</li>
        <li>La respuesta ayuda a distinguir la vasoconstricción reactiva de la enfermedad vascular oclusiva. Esta distinción influye en la pregunta «¿trasplantar solo el corazón o corazón y pulmón?». ${K8(930)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Regla de suspensión</h3>
      <p><b>No suspenda el NO de golpe.</b> La retirada brusca puede desencadenar hipertensión pulmonar de rebote y crisis. ${K8(930)}</p>
      <h3>Sildenafilo y bosentán</h3>
      <p>El sildenafilo inhibe de forma selectiva la PDE-5, produce una vasodilatación pulmonar relativamente selectiva y es sinérgico con el NO. El bosentán es un bloqueador doble de los receptores de endotelina; en los primeros informes mejora los síntomas, la tolerancia al ejercicio y la hemodinámica. El efecto adverso que indica el libro es el aumento de las enzimas hepáticas dependiente de la dosis. ${K8(930)} Detalle: <a href="#/dersler/farmakoloji/16b">16b</a>.</p>
    </div>
  </div>
  ${tablo(['Otras opciones', 'Efecto', 'Límite'], [
    ['Amrinona, milrinona', `Disminuyen la RVP y la RVS y aumenta la contractilidad ${K8(929)}`, `El efecto no se limita al lecho pulmonar ${K8(929)}`],
    ['Isoprenalina', `Vasodilatación pulmonar leve; en el adulto la RVP disminuye tras el trasplante cardiaco ${K8('929–930')}`, `Hay muy pocos datos de RVP en lactantes y niños pequeños. En animales inmaduros la taquicardia y el aumento del consumo de O₂ pueden causar isquemia relativa ${K8(930)}`],
    ['PGE₁, prostaciclina', `Vasodilatación pulmonar. La prostaciclina i.v. continua mejora la hemodinámica, la tolerancia al ejercicio y la supervivencia ${K8(930)}`, `La hipotensión sistémica limita gravemente su uso ${K8(930)}`],
    ['Iloprost inhalado, epoprostenol i.v.', `Se han utilizado en centros de adultos ${K8(930)}`, `En la época de publicación del libro su uso no era habitual en pediatría ${K8(930)}`],
    ['Adenosina, ATP', `Relajación intensa de segundos de duración al infundirse en el corazón derecho ${K8(930)}`, `El libro lo menciona como opción de futuro ${K8(930)}`]
  ])}
  <p>El libro señala el trasplante de pulmón como única opción quirúrgica en la hipertensión pulmonar primaria. La supervivencia a cinco años notificada es inferior al 50%. La causa de muerte más frecuente es la bronquiolitis obliterante. Antes de incluir al paciente en la lista se evalúa la reversibilidad de la hipertensión pulmonar con O₂ y NO durante el cateterismo. ${K8(930)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-heparin">
  <h2>Heparina y protamina: en el lactante el TCA puede engañar</h2>
  <p class="intro">En el recién nacido, el lactante y el niño pequeño el tiempo de coagulación activado (TCA) no se relaciona con el nivel plasmático de heparina. Con un TCA muy alto puede continuar la producción de trombina. ${K8(931)} La base de la heparina y del TCA está en <a href="#/dersler/klinik/04c">04c</a>.</p>
  ${sekil('heparin', '¿Qué pasa si hay heparina pero su compañera es escasa?', `Los números de moléculas y los indicadores son esquemáticos. El 50%, el objetivo de TCA y la dosis de protamina son del libro. ${K8(931)}`)}
  ${tablo(['Paso', 'Aplicación'], [
    ['Heparina', `Dosis empírica de 400 U/kg; antes de iniciar la CEC, TCA &gt; 480 s ${K8(931)}`],
    ['Cebado', `Si no hay sistema que mida el nivel de heparina, 1–3 U/mL de heparina empírica ${K8(931)}`],
    ['Protamina', `Habitualmente 2–4 mg/kg. En el cálculo puede tomarse como base la heparina total administrada o solo la dosis dada al paciente. En el segundo método se excluye la heparina añadida a la bomba ${K8(931)}`],
    ['Si tras la protamina el TCA sigue prolongado', `Evalúe la disfunción plaquetaria, la hipofibrinogenemia y otros problemas de coagulación. El exceso de protamina también puede contribuir a la hemorragia ${K8(931)}`]
  ])}
  <ul>
    <li><b>¿Por qué el TCA no es fiable?</b> Un resultado correcto exige normotermia, un recuento y una función plaquetarios normales, y antitrombina III y demás proteínas de la coagulación normales. En la cirugía cardiaca infantil estas condiciones se alteran con frecuencia. ${K8(931)}</li>
    <li><b>Antitrombina III:</b> Es baja en el recién nacido; en la cardiopatía congénita (CC) el nivel funcional es de aprox. 50%. Es una causa de la baja sensibilidad a la heparina; su reposición no se ha estudiado en grandes estudios clínicos. El papel de otros cofactores, como la α₂-macroglobulina, tampoco se conoce bien. ${K8(931)}</li>
    <li><b>Nivel de heparina en sangre:</b> Se mide a pie de cama mediante titulación con protamina. En niños se ha comunicado que ajustar la dosis con este método suprime mejor la formación de trombina y reduce el número de transfusiones y la duración de la ventilación y de la estancia en la unidad de cuidados intensivos (UCI). Estos sistemas calculan la heparina del cebado según las características del circuito y ajustan la protamina a la heparina circulante. Los resultados en adultos han sido decepcionantes. ${K8(931)}</li>
    <li><b>¿Por qué el niño pequeño necesita más protamina?</b> La inmadurez de los órganos y la parada hipotérmica retrasan el aclaramiento hepático de heparina; queda más heparina en la circulación. ${K8(931)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-hemostaz">
  <h2>Hemorragia tras la bomba: trate al paciente, no el resultado</h2>
  <p class="intro">Las pruebas de coagulación se alteran de forma parecida en muchos niños que sangran y en los que no. Si no hay hemorragia, no está indicado dar productos sanguíneos de forma sistemática para corregir un valor de laboratorio. ${K8('931–932')}</p>
  ${sekil('pihti', 'Perfil de coagulación en 25 niños: desde antes de la CEC hasta la UCI', `Valores aproximados de la Figura 78.13. En la serie de cuadrados morados, el «tiempo de hemorragia activado» de la traducción se interpretó como TCA según el contexto. Fase I: antes de la CEC; II: después de la CEC, antes de la protamina; III: después de la protamina; IV: justo antes de salir del quirófano; V: 3.ª hora en la UCI. ${K8(931)}`)}
  <h3>¿Por qué sangra más el niño?</h3>
  <ul>
    <li><b>Circuito:</b> El circuito sin endotelio es grande en relación con la superficie corporal. La respuesta inflamatoria aumenta cuanto menor es la edad; se activan juntos el complemento, las plaquetas y el sistema fibrinolítico. ${K8(930)}</li>
    <li><b>Operación:</b> La reconstrucción y la línea de sutura son más amplias; la PCHP, de uso frecuente, puede alterar aún más la hemostasia. ${K8('930–931')}</li>
    <li><b>Inmadurez y dilución:</b> El inicio de la CEC reduce las plaquetas, los factores II, V, VII, VIII, IX y X, la antitrombina III (AT III) y el fibrinógeno. Aun así, antes de la operación no suele haber tendencia hemorrágica funcional. ${K8(931)}</li>
    <li><b>CC cianótica:</b> Coinciden trombocitopenia, pocos multímeros de von Willebrand, déficit de factores y mala función del fibrinógeno. ${K8(931)}</li>
  </ul>
  <p><b>Riesgo de hemorragia tras la CEC:</b> bajo peso, baja temperatura en la bomba, reesternotomía, insuficiencia cardiaca congestiva preoperatoria, CC cianótica. ${K8(932)}</p>
  ${sekil('kanama', 'Árbol de decisión en el niño que sangra', `Los pasos se han reunido a partir del texto del libro; el paso del CCP es propio de la institución de los autores. ${K8('931–932')}`)}
  <p>La causa más frecuente de hemorragia persistente es la disfunción plaquetaria; pueden darse plaquetas de forma empírica. En la mayoría de los pacientes bastan una cirugía meticulosa, una protamina adecuada, una temperatura suficiente y plaquetas. ${K8('931–932')}</p>
  ${tablo(['Herramienta', 'Uso en pediatría'], [
    ['Ácido aminocaproico, ácido tranexámico', `Reducen la hemorragia y la transfusión. Como el aclaramiento es bajo, en el recién nacido la dosis de carga y de infusión es menor; las pautas varían ${K8(932)} (<a href="#/dersler/farmakoloji/24d">24d</a>)`],
    ['Aprotinina', `En un estudio observacional de 22.258 pacientes es similar a los análogos de la lisina en hemorragia que requiere cirugía y en mortalidad. Se retiró del mercado de EE. UU. por temor a anafilaxia potencialmente mortal ${K8(932)}`],
    ['Desmopresina', `Se ha probado para la función plaquetaria; su éxito es variable ${K8(932)}`],
    ['TEG, ROTEM', `En estudios unicéntricos reducen la transfusión y la estancia en la UCI. Se usa una referencia adecuada a la edad; los umbrales no se han validado en grandes estudios prospectivos ${K8(932)}`],
    ['Concentrado de fibrinógeno', `Repone fibrinógeno y puede sustituir al crioprecipitado ${K8(932)}`],
    ['Concentrado de complejo protrombínico (CCP)', `Se obtiene del plasma. Contiene tres o cuatro de los factores II, VII, IX y X dependientes de la vitamina K. Ambas formas han aumentado la formación de trombina en estudios de laboratorio. La seguridad y la eficacia pediátricas no están claras; la evidencia son sobre todo casos y series pequeñas ${K8(932)}`],
    ['rFVIIa', `Puede ser agente de rescate tras reponer plaquetas, fibrinógeno y factores ${K8(932)}`]
  ])}
  <p>Los concentrados de factores permiten administrar menos volumen. El niño pequeño puede no tolerar el volumen de PFC o crioprecipitado necesario. Se utilizan cada vez más, aunque fuera de las indicaciones autorizadas. ${K8(932)} Concentrados y hemorragia masiva: <a href="#/dersler/klinik/34b">34b</a>.</p>
  <h3>¿Cuándo sangre y cuándo líquidos?</h3>
  <ul>
    <li>Transfunda cuando se altere la oxigenación tisular o en una coagulopatía documentada con hemorragia clínicamente importante. Corregir cada alteración con un producto distinto diluye los factores restantes y aumenta el número de donantes. ${K8(932)}</li>
    <li>En la CEC, administre hematíes para mantener el hematocrito tras la dilución como mínimo en 20%; el niño cianótico necesita más. Fije el objetivo según la lesión junto con el cirujano. ${K8(932)}</li>
    <li>En un estudio, la sangre transfundida para mantener el hematocrito objetivo no aumentó la morbilidad; en quienes necesitaron transfusión terapéutica se observaron morbilidad y mortalidad graves. ${K8(932)}</li>
    <li>Las diferencias entre lesiones, procedimientos y centros dificultan desarrollar un algoritmo común. ${K8(932)} Los algoritmos de transfusión pueden reducir la transfusión de hematíes y aumentar la de plaquetas y crioprecipitado. En niños no se ha demostrado un beneficio en los resultados con un gran estudio multicéntrico. ${K8(932)}</li>
    <li>En la UCI la alteración aislada de laboratorio es frecuente en casos simples y se corrige sola el primer día. Para el volumen se puede usar lactato de Ringer o suero fisiológico en lugar de productos sanguíneos. ${K8(933)}</li>
  </ul>
  <h3>El otro extremo: trombosis</h3>
  <p>Aproximadamente el 11% de los niños operados del corazón desarrolla una complicación trombótica. Los factores de riesgo son la edad temprana, la enfermedad cianótica, la PCHP, el catéter central que se deja mucho tiempo y los productos sanguíneos dados sin pruebas de coagulación. ${K8(932)} Las diferencias del desarrollo en la coagulación y la respuesta inflamatoria a la CEC predisponen juntas a la hipercoagulabilidad. ${K8(932)} El sistema fibrinolítico inmaduro puede no degradar bien un coágulo que contiene fibrinógeno adulto. La AT III baja se asocia a trombosis en el adulto; no se ha evaluado en el niño. ${K8(932)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-ybu">
  <h2>Cuidados intensivos: quien conoce la recuperación normal ve la desviación</h2>
  <p class="intro">La recuperación tiene cuatro fases: traslado a la UCI, estabilización, retirada de inotrópicos y del ventilador, y movilización del líquido. ${K8(933)} En la mayoría de los niños el curso es predecible. La velocidad de transición depende de la enfermedad de base, el estado preoperatorio, la duración de la CEC, las secuelas quirúrgicas y las complicaciones. ${K8(933)}</p>
  <p>La anestesia residual, el trauma quirúrgico y la CEC pueden afectar a la circulación, la respiración, las funciones renal y hepática, el equilibrio hidroelectrolítico y la inmunidad. ${K8(933)} <b>Si hay desviación</b>, evalúe en equipo la necesidad de vigilancia estrecha, monitorización invasiva, fármacos y soporte cardiopulmonar. ${K8(933)}</p>
  <ul>
    <li><b>Circulación:</b> hipovolemia, defecto estructural residual, insuficiencia del ventrículo derecho o izquierdo, circulación hiperdinámica, HAP, taponamiento, arritmia, parada. ${K8(933)}</li>
    <li><b>Otros sistemas:</b> insuficiencia pulmonar, oliguria, convulsión, disfunción cerebral, hipercoagulabilidad y trombosis. ${K8(933)}</li>
  </ul>
  <h3>La incisión y el plan de extubación determinan la analgesia</h3>
  ${sekil('kesi', '¿Cómo cambia el lugar de la incisión el plan analgésico?', K8('933–934'))}
  <ul>
    <li><b>Si va a permanecer intubado durante la noche:</b> infusión continua de benzodiazepina y opioide hasta que empiece la retirada del ventilador; en la pauta del libro ambos se suspenden al retirar la ventilación mecánica. En el lactante crítico la infusión de un opioide potente reduce la respuesta al estrés y la morbilidad. ${K8(933)}</li>
    <li><b>Si se prevé una retirada precoz de la ventilación:</b> en la mayoría de los pacientes bastan pequeñas dosis i.v. de morfina o hidromorfona. El niño que no recibió opioide durante la operación necesita analgesia precoz en cuanto desaparece el efecto de la anestesia inhalatoria. ${K8(933)}</li>
    <li><b>Opioide caudal:</b> Con morfina o hidromorfona en dosis única o por catéter se ha comunicado analgesia de 6–12 h sin depresión respiratoria notable. ${K8(933)} Práctica del libro: morfina 0,05–0,075 mg/kg en un total de 1,25 mL/kg de suero fisiológico estéril. ${K8(934)}</li>
  </ul>
  <p>La analgesia regional puede mejorar la oxigenación, acelerar la retirada del ventilador y reducir las complicaciones respiratorias. Las contraindicaciones relativas son la inestabilidad hemodinámica, la coagulación anormal y la hemorragia activa. Si no hay sonda vesical, la retención urinaria es frecuente. ${K8(934)} Técnica: <a href="#/dersler/klinik/36c">36c</a>.</p>
  ${tablo(['Situación', 'Momento de colocación del catéter epidural'], [
    ['Se necesitará heparina sistémica', `Se retrasa hasta que se neutralice el efecto de la heparina ${K8(934)}`],
    ['Reparación de coartación por toracotomía izquierda', `La paraplejía es extremadamente rara en el niño; el equipo de los autores suele colocar el catéter antes de la incisión. Algunos centros lo colocan al terminar la operación, tras la exploración neurológica ${K8(934)}`],
    ['Toracotomía amplia, incisión clamshell', `Se valora con cautela una epidural torácica; reduce la depresión respiratoria por opioides sistémicos ${K8(934)}`],
    ['Trasplante de corazón, de pulmón o de corazón-pulmón', `Se coloca una epidural torácica cerca de la extubación prevista y se mantiene varios días ${K8(934)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37d-noro">
  <h2>Neuromorbilidad: parte del daño existe antes de la operación</h2>
  <p class="intro">Al bajar la mortalidad, el resultado neurológico cobra protagonismo. El ictus y las convulsiones aparecen en un pequeño porcentaje de recién nacidos; las alteraciones leves solo se hacen evidentes en el seguimiento prolongado. ${K8(934)}</p>
  <p>En uno de cada cinco recién nacidos a término operados del corazón la ecografía craneal muestra una anomalía; la mitad ya existía antes de la cirugía. Las lesiones nuevas pueden detectarse clínicamente en más del 10% de los lactantes y, con métodos sensibles como la RM, en más del 50%. ${K8(934)}</p>
  ${sekil('beyin', 'Cuanto más detenidamente se explora, más daño se encuentra', `Cada punto es un lactante. El libro da umbrales («más del 10%», «más del 50%»); la figura muestra el límite inferior. ${K8(934)}`)}
  <div class="cols">
    <div class="card">
      <h3>Hallazgos tardíos</h3>
      <p>Alteración de la motricidad fina y gruesa, retraso del habla y el lenguaje, alteración visuomotora y visuoespacial, déficit de atención, dificultad de aprendizaje y deterioro de las funciones superiores. ${K8(934)}</p>
      <h3>Mecanismos del daño</h3>
      <p>Hipoxia–isquemia, embolia, especies reactivas de oxígeno y microvasculopatía inflamatoria. ${K8(934)}</p>
    </div>
    <div class="card">
      <h3>¿Cuándo interviene el factor?</h3>
      <ul>
        <li><b>Antes:</b> anomalías estructurales cerebrales y cromosómicas, genética y entorno. Evite la hipoxia–isquemia y la tromboembolia. ${K8(934)}</li>
        <li><b>En la operación:</b> manejo del pH, hematocrito, perfusión cerebral regional, PCHP. ${K8(934)}</li>
        <li><b>Después:</b> cambio de la autorregulación, daño hipóxico-isquémico adicional, convulsión, estancia prolongada en la UCI. ${K8(934)}</li>
      </ul>
    </div>
  </div>
  <p>Los factores perioperatorios modificables explican menos que los propios del paciente la diferencia en el resultado a largo plazo. Aun así, como la lesión nueva puede aparecer en distintos momentos del ingreso, es importante reducir los riesgos conocidos. ${K8(934)}</p>
  <h3>Exposición a la anestesia</h3>
  <p>La literatura señala tres factores de riesgo: exposición múltiple, dosis acumulada alta y edad de lactante. La cirugía cardiaca pediátrica reúne los tres. En la época de publicación del libro no había datos prospectivos aleatorizados en este grupo. ${K8(934)} Discusión general: <a href="#/dersler/klinik/19b">19b</a>.</p>
  <p><b>Práctica del equipo de los autores:</b></p>
  <ul>
    <li>Si el acceso venoso es difícil, se pide ayuda pronto; el cirujano espera listo para empezar justo después de la inducción. ${K8(934)}</li>
    <li>En cada caso se evalúan con NIRS el gasto y la necesidad de transfusión. ${K8(934)}</li>
    <li>En lugar de una dosis alta de un solo fármaco, se combinan dosis bajas de varios; se añaden una infusión de dexmedetomidina y, si procede, una técnica regional. También puede ser importante elegir fármacos que no actúen sobre los neurorreceptores en los periodos clave del desarrollo. ${K8(934)}</li>
    <li>Si reduce la duración total, se agrupan los procedimientos necesarios; los no necesarios pueden aplazarse a una edad más segura. ${K8(934)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-destek">
  <h2>¿ECMO o DAV? Lo deciden la urgencia y el pulmón</h2>
  <p class="intro">Menos del 2% de los pacientes tras la CEC necesita asistencia mecánica. La oxigenación por membrana extracorpórea (ECMO) puede iniciarse con rapidez y apoya también el pulmón. El dispositivo de asistencia ventricular (DAV) puede durar meses pero exige un pulmón que funcione. ${K8(935)}</p>
  ${sekil('devre', '¿De qué cámara se toma la sangre y adónde se devuelve?', `Circuitos esquemáticos. ${K8('928, 935')}`)}
  <p><b>¿Cuándo?</b> Imposibilidad de retirar al paciente de la CEC, parada aguda, arritmia maligna e insuficiencia miocárdica por CC o miocardiopatía. El objetivo es esperar la recuperación, hacer de puente al trasplante o apoyar durante un procedimiento al niño con reserva límite (por ejemplo, el síndrome de Williams con estenosis pulmonar o aórtica supravalvular grave). ${K8(935)}</p>
  <p><b>Excluya primero:</b> prematuridad grave, insuficiencia multiorgánica grave e irreversible, neoplasia no tratable, daño neurológico previo. ${K8(935)}</p>
  ${tablo([`Criterio de la Tabla 78.10 ${K8(935)}`, 'ECMO', 'DAV'], [
    ['Hemorragia durante la colocación', '++', '++'],
    ['Esternotomía', 'No necesaria', 'Necesaria'],
    ['Descompresión de la aurícula izquierda (vent)', '±', '−'],
    ['Uso de productos sanguíneos', '+++', '+'],
    ['Número de cánulas en soporte biventricular', '2', '4'],
    ['Soporte pulmonar', '+', '−'],
    ['Anticoagulación i.v.', '+', '±'],
    ['Duración del soporte', 'Semanas', 'Meses'],
    ['Soporte urgente', 'Sí', 'No'],
    ['Movilidad del paciente', '−', '+']
  ])}
  <div class="cols">
    <div class="card">
      <h3>El niño en ECMO</h3>
      <ul>
        <li>Para el soporte circulatorio se elige canulación venoarterial: arteria carótida y vena yugular interna, o directamente el tórax. ${K8(928)}</li>
        <li>Reduce la tensión de pared, aumenta la presión de perfusión coronaria y mantiene la perfusión sistémica con sangre oxigenada. La recuperación depende de que el daño sea transitorio («miocardio aturdido»). ${K8(928)}</li>
        <li>En el soporte total, para evitar la atelectasia, los ajustes de ejemplo del libro son 10 resp/min, presión pico 20 cm H₂O, PEEP 5–10 cm H₂O y FiO₂ de aprox. 40%. El intercambio gaseoso lo determinan el oxigenador de membrana y el flujo del circuito. ${K8(935)}</li>
        <li>El libro da con la anticoagulación i.v. continua un objetivo de TCA de 180–200 s. En la fase precoz puede causar hemorragia importante. ${K8(935)}</li>
        <li>Si hace falta, la aurícula izquierda se descomprime mediante esternotomía o septostomía auricular con balón; esta última puede exigir un traslado arriesgado al laboratorio de cateterismo. ${K8(935)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>El niño con DAV</h3>
      <ul>
        <li>Proceda como en la retirada de la CEC. En el DAV sistémico la insuficiencia del ventrículo que mantiene la circulación pulmonar supone un riesgo serio. Entre las opciones de apoyo están el inhibidor de la PDE, el inotrópico y, si hace falta, el NO inhalado. ${K8(935)}</li>
        <li>Vigile con el perfusionista el volumen y el vaciado del ventrículo. Se requieren limpieza pulmonar, reclutamiento y ventilación adecuada. ${K8(935)}</li>
        <li>Planifique de antemano el manejo de la hemorragia: antifibrinolítico, suficientes productos sanguíneos y, si hace falta, factor VII o CCP. ${K8(935)}</li>
        <li>Pasada la fase precoz, antiagregante (ácido acetilsalicílico o clopidogrel) con warfarina o heparina de bajo peso molecular subcutánea. ${K8(935)}</li>
      </ul>
    </div>
  </div>
  <p>El DAV quirúrgico de la tabla tiene tres límites: no da soporte pulmonar; el soporte biventricular exige cuatro cánulas, algo difícil en el niño pequeño; y no puede colocarse durante una parada ni a pie de cama. La disección amplia y la gran ventriculotomía también dificultan el implante. ${K8(935)} Si predomina el problema del ventrículo derecho y la perfusión pulmonar es suficiente, en el lactante mayor y en el niño puede preferirse el DAV derecho al ECMO. ${K8(928)}</p>
  <h3>¿Cómo leer los resultados?</h3>
  <ul>
    <li>La mortalidad del ECMO era del 47% en la década de 1990 y apenas mejoró a principios de la década de 2000. En las series de DAV hasta el 80% de los niños llegó al trasplante o se separó del soporte. ${K8(935)} La supervivencia en el puente al trasplante es superior al 80% con DAV e inferior al 60% con ECMO. Los datos de la Red de Adquisición y Trasplante de Órganos (OPTN) también muestran una mayor supervivencia hasta el trasplante con el DAV, en especial con el CentriMag. ${K8(936)}</li>
    <li>Los grupos no son comparables: los niños que reciben ECMO son más pequeños, presentan cuadros más complejos y han pasado por una PCHP. El bajo peso y la duración de la PCHP son también factores de riesgo de mal resultado neurológico. En la miocarditis y la miocardiopatía la mortalidad es menor que en el niño pequeño con CC. ${K8(936)}</li>
    <li>El ECMO tiene más éxito en la insuficiencia del ventrículo derecho y en la HAP que en la del ventrículo izquierdo. La mortalidad de quienes entran en ECMO por no poder separarse de la CEC es mayor que la de quienes entran después; la supervivencia más baja es tras la intervención de Fontan. ${K8(928)}</li>
    <li>El predictor común de recuperación es el retorno de la función ventricular en 3–5 días. ${K8(936)} El ECMO iniciado de inmediato puede ser una vía eficaz de reanimación en la parada posoperatoria. ${K8(928)}</li>
    <li>Causas de morbilidad en ambos: ictus hemorrágico o embólico, trombosis del circuito, insuficiencia renal que exige hemofiltración, sepsis, hemorragia persistente e insuficiencia multiorgánica. ${K8(936)}</li>
  </ul>
  <h3>Bombas a la medida del niño</h3>
  ${sekil('pompa', 'Bomba que late fuera del cuerpo', K8(936))}
  ${tablo(['Dispositivo', 'Característica'], [
    ['Berlin Heart', `Pulsátil; volumen de bomba de 10–80 mL, utilizable incluso en el recién nacido. Cuando se redactó el libro era el único DAV aprobado por la FDA para niños. Se han comunicado ictus embólico, hemorragia e infección ${K8(936)}`],
    ['HeartMate II, HeartWare HVAD', `Dispositivos de flujo continuo para adultos; su uso había aumentado en niños en los que se plantea soporte prolongado o alta a domicilio ${K8(936)}`],
    ['Infant Jarvik', `Dispositivo de flujo continuo específico para pediatría; cuando se redactó el libro estaba en fase preclínica ${K8(936)}`],
    ['CentriMag, PediMag, Rotaflow', `Bombas rotatorias o centrífugas de corta duración; entre las opciones a las que pueden añadirse oxigenación, diálisis y recambio plasmático en la insuficiencia multiorgánica ${K8(936)}`],
    ['Impella 2.5', `Catéter axial percutáneo; se ha usado incluso en niños de 22 kg ${K8(936)}`],
    ['Corazón artificial total', `Puente al trasplante en la insuficiencia biventricular; se extrae el miocardio nativo y no queda posibilidad de recuperación sin trasplante. También se ha usado tras el fracaso de la intervención de Fontan ${K8(936)}`]
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> La venta del HeartWare HVAD del libro se interrumpió en 2021. No es una opción para un implante nuevo.</div>
  <p><b>Condiciones de tamaño para el corazón artificial total:</b> superficie corporal ≥ 1,7 m², diámetro telediastólico del ventrículo izquierdo ≥ 70 mm, dimensión anteroposterior ≥ 10 cm a nivel de T10 en la TC, relación cardiotorácica ≥ 0,5. ${K8(936)}</p>
  <p>Los dos métodos se complementan: el ECMO sirve de puente en la fase aguda y, en el niño que se estabiliza pero sigue necesitando soporte, puede colocarse un DAV. ${K8(936)} La fisiología del DAVI en el adulto está en <a href="#/dersler/klinik/04e">04e</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-nakil">
  <h2>Trasplante cardiaco pediátrico: el injerto a menudo se enfrenta a una RVP alta</h2>
  <p class="intro">En los candidatos pediátricos la hipertensión pulmonar es más probable que en el adulto. Por eso el ventrículo derecho del corazón nuevo es especialmente frágil. ${K8('936, 938')} Base de la elección del donante, la colocación del injerto y la denervación: <a href="#/dersler/klinik/04e">04e</a>, <a href="#/dersler/klinik/03h">03h</a>.</p>
  ${sekil('endikasyon', '¿A quién se trasplantó y por qué?', `Las alturas se leyeron de forma aproximada en las Figuras 78.14 y 78.15 (registros 1984–1997). El texto dice que en 1995 más del 70% de los receptores tenía menos de 5 años; la proporción leída en la gráfica es menor. ${K8('936–937')}`)}
  <p>En 1984 más del 60% de los trasplantes infantiles se hacía en pacientes con miocardiopatía, por lo general adolescentes. En la década siguiente pasaron al primer plano los lactantes con CC cuya reconstrucción había fracasado o no se consideraba posible. ${K8(936)}</p>
  <h3>¿Cuándo es la RVP una barrera?</h3>
  <p>En la época que recoge el libro, la mayoría de los programas de adultos no trasplantaba a pacientes con RVP indexada superior a 6 unidades Wood × m². ${K8(936)} En el niño el umbral es discutido: si el lecho vascular responde al O₂, el NO, el antagonista del calcio o la prostaciclina, algunos programas aceptaban hasta 12 unidades Wood × m². ${K8('936–937')} En el primer año la RVP importa menos; quizá el corazón donante, recién salido de la circulación de transición, está más preparado para la carga de presión. ${K8(937)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro escribe la unidad como «unidad Wood/m²». La unidad correcta de la RVP indexada a la superficie corporal es unidad Wood × m².</div>
  <h3>De la inducción a la bomba</h3>
  <ul>
    <li>En el receptor con CC, analice primero las condiciones de carga; en la mayoría de los candidatos el rendimiento ventricular también está alterado. ${K8(937)}</li>
    <li>Titule los fármacos que deprimen poco el miocardio. Incluso la dosis más baja de opioide puede producir un deterioro hemodinámico marcado, probablemente por reducir la catecolamina endógena. ${K8(937)}</li>
    <li>Con RVP alta, maneje con maestría la vía aérea y la ventilación. A pesar de un buen plan, algunos niños se descompensan en la inducción; esté preparado para reanimar. ${K8(937)}</li>
    <li>La colocación del catéter venoso central es un momento crítico: el paciente no tolera el Trendelenburg. Bastan una mesa con inclinación ajustable y la ecografía. ${K8(937)}</li>
    <li>Prepárese para la hemorragia. La reparación vascular extensa y la hipoxemia prolongada causan coagulopatía, sobre todo en el niño mayor. ${K8(937)}</li>
    <li>En una anatomía normal, cambiar el corazón es menos complejo que muchas reconstrucciones. La dificultad está en reparar en la misma sesión la malformación asociada; un injerto con isquemia prolongada no soporta la carga hemodinámica residual. Un injerto bien colocado crece y se adapta con el niño. ${K8(937)}</li>
  </ul>
  <h3>Separación de la CEC: miocardio, denervación, RVP</h3>
  ${tablo(['Problema', 'Abordaje'], [
    ['Isquemia–reperfusión', `La isquemia del injerto es más larga que en la cirugía reconstructiva. Casi todos requieren fármacos y algunos soporte mecánico ${K8('937–938')}`],
    ['Denervación', `Los fármacos que actúan indirectamente a través de la inervación simpática del miocardio son ineficaces. Se dan adrenalina a dosis baja, milrinona, dopamina y/o isoprenalina ${K8(938)}`],
    ['RVP alta y ventrículo derecho', `Cuando el pulmón está completamente expandido, FiO₂ 1,0 y PaCO₂ de aprox. 30 mm Hg. En la fase precoz suele iniciarse NO inhalado ${K8(938)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37d-izlem">
  <h2>Cuando el niño trasplantado vuelve</h2>
  <p class="intro">El niño vuelve para cateterismo, biopsia y otros procedimientos. En el plan hay cuatro preguntas: denervación, efectos adversos de los inmunosupresores, infección, rechazo. ${K8(938)}</p>
  ${sekil('vaskulopati', '¿Por qué no basta el stent en la vasculopatía del aloinjerto?', `Cortes de vaso esquemáticos. ${K8(938)}`)}
  <p><b>La vasculopatía del aloinjerto cardiaco</b> es la causa principal de morbilidad y mortalidad tras el trasplante; produce insuficiencia cardiaca, disritmia y muerte súbita. La revascularización habitual no elimina la proliferación difusa de la íntima. El libro señala el retrasplante como única opción curativa. ${K8(938)}</p>
  <p><b>Circulación:</b> La denervación altera la respuesta autonómica y retrasa la respuesta al estrés y la compensación circulatoria. La presión arterial y las presiones de llenado pueden bajar; al disminuir el gasto se altera la perfusión coronaria y cerebral, sobre todo en el hipertenso. Use fármacos de acción directa sobre el miocardio y el vaso. Los inmunosupresores afectan al hígado y al riñón e interactúan con los anestésicos. ${K8('938–939')}</p>
  ${tablo(['Problema', 'Causa o riesgo', 'Abordaje'], [
    ['Rechazo', `La tasa de rechazo agudo del primer año no ha cambiado de forma notable ${K8(938)}`, `Inhibidor de la calcineurina (ciclosporina, tacrolimus), antimetabolito (azatioprina) y esteroide. Si no hay rechazo, algunos programas, sobre todo en el recién nacido, reducen y suspenden uno o dos fármacos ${K8(938)}`],
    ['Disfunción renal', `Inhibidor de la calcineurina, soporte circulatorio mecánico, soporte inotrópico prolongado, enfermedad renal previa ${K8(938)}`, `El sirolimus permite usar niveles más bajos del inhibidor de la calcineurina ${K8(938)}`],
    ['Hiperlipidemia', `Es frecuente; se agrava con el esteroide y otros inmunosupresores ${K8(938)}`, `Estatina; también podría tener un efecto inmunosupresor intrínseco. Los nuevos fármacos potentes permiten reducir el esteroide en la fase tardía ${K8(938)}`],
    ['Enfermedad linfoproliferativa', `Va de la lesión local precoz a la enfermedad polimórfica y monomórfica; más frecuente en el aparato digestivo y el pulmón ${K8(938)}`, `En la polimórfica, reducir o suspender temporalmente la inmunosupresión; cirugía para el diagnóstico tisular o la obstrucción. Quimioterapia en la enfermedad polimórfica sin respuesta y en la monomórfica ${K8(938)}`]
  ])}
  <h3>Corazón con incompatibilidad ABO: una ventana propia del lactante</h3>
  <p>Hasta los 12–24 meses aproximadamente, el lactante no puede producir anticuerpos eficaces contra células sanguíneas extrañas y su sistema del complemento es débil. Esto permite el trasplante con incompatibilidad ABO y amplía el grupo de donantes. ${K8(938)}</p>
  <div class="note"><b>Regla de transfusión.</b> El candidato a trasplante con incompatibilidad ABO debe recibir antes del trasplante solo productos sanguíneos compatibles con ABO, no sangre total. ${K8(938)}</div>
  <h3>Supervivencia</h3>
  <ul>
    <li>En las series del libro, la mediana de supervivencia es de 18 años en el lactante, 15 años en el grupo de 1–10 años y 11 años en el adolescente. Los principales riesgos son tener menos de 1 año y la CC; como coinciden, no se puede separar el efecto independiente de la edad. ${K8(938)}</li>
    <li>El mayor riesgo de muerte está en el primer año. El lactante que supera el primer año evoluciona a largo plazo mejor que los demás grupos de edad. La reparación simultánea de anomalías aumenta el riesgo de hemorragia, de carga residual y de insuficiencia cardiaca derecha. ${K8(938)}</li>
    <li>El trasplante de pulmón y de corazón-pulmón es la única cirugía viable en la enfermedad vascular pulmonar grave y en algunas enfermedades pulmonares progresivas seleccionadas. La mortalidad operatoria es baja, pero la supervivencia a 5 años se queda en el 53% por la bronquiolitis obliterante. ${K8(938)} Adulto: <a href="#/dersler/klinik/06d">06d</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Tres preguntas sobre la separación de la CEC, crisis hipertensiva pulmonar, hemostasia, asistencia mecánica y trasplante.</p>
  <div data-viz="mtf" data-q="kl37d-1"></div>
  <div data-viz="mtf" data-q="kl37d-2"></div>
  <div data-viz="mtf" data-q="kl37d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37d-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Escenario de examen · Un recién nacido operado de tronco arterioso ya ha salido de la CEC; se ha dejado una pequeña comunicación auricular. Tras la protamina se hace una aspiración traqueal. La presión arterial pulmonar sube a nivel sistémico, la presión arterial cae, la PVC aumenta de forma notable y la saturación desciende. ¿Qué piensa y qué hace en los primeros minutos? ${K8('928–930')}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Diagnóstico:</b> Ante todo, crisis hipertensiva pulmonar desencadenada por la manipulación de la vía aérea e insuficiencia aguda del ventrículo derecho. Como el ventrículo izquierdo no se llena, cae el gasto y la isquemia coronaria acelera el ciclo. ${K8(929)}</li>
    <li><b>De inmediato:</b> Elimine el desencadenante, asegure la sedación y la analgesia y aumente la FiO₂. Corrija la hipotermia y la acidosis. ${K8('929–930')} ${K8(933)} Los objetivos del libro son PCO₂ 30–35 mm Hg y pH &gt; 7,5. ${K8('929–930')}</li>
    <li><b>Ventilador:</b> En el ejemplo del libro, PEEP de 3–5 mm Hg que preserve la CRF, volumen corriente relativamente grande, frecuencia de 15–25/min y espiración larga. Evite una presión media alta de la vía aérea. ${K8(929)}</li>
    <li><b>Fármacos:</b> NO inhalado (20 ppm en el centro de los autores). Adrenalina a dosis baja o milrinona para el ventrículo derecho; mantenga la presión sistémica para la perfusión coronaria; la vasopresina puede ser útil. ${K8('928–930')}</li>
    <li><b>Volumen:</b> Con una PVC muy por encima de 12–14 mm Hg, cargar líquido distiende el ventrículo derecho. El cortocircuito auricular derecha-izquierda puede mantener el gasto a costa de la saturación. ${K8(928)}</li>
    <li><b>Busque la causa:</b> Obstrucción del flujo pulmonar, cortocircuito residual, obstrucción venosa pulmonar, problema del ventrículo izquierdo o valvular. ${K8(930)}</li>
    <li><b>Si no hay respuesta:</b> Plantee a tiempo dejar el esternón abierto y el ECMO venoarterial. ${K8(928)} Al recuperarse, no suspenda el NO de golpe. ${K8(930)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el ciclo de la crisis: RVP ↑ → poscarga del ventrículo derecho ↑ → precarga del ventrículo izquierdo ↓ → gasto y presión arterial ↓ → isquemia coronaria → el ventrículo derecho se debilita más. Marque en qué punto rompe el ciclo cada tratamiento. ${K8('929–930')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) El mismo lactante sangra tras la protamina y el TCA está prolongado: ¿da más protamina? ${K8(931)} (2) ¿Cómo elige entre ECMO y DAV? ${K8('935–936')} (3) ¿Cuáles son los ajustes del ventilador en el niño en ECMO? ${K8(935)} (4) En un candidato a trasplante de dos años con RVP alta, ¿qué prueba solicita? ${K8('930, 936–937')} (5) ¿Qué producto sanguíneo no se da al lactante que espera un corazón con incompatibilidad ABO? ${K8(938)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37d-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el ventrículo izquierdo se abordan juntos la frecuencia, la precarga, la presión coronaria y el calcio iónico, junto al soporte inotrópico. La dopamina aumenta sobre todo la frecuencia cardiaca en el niño pequeño; la milrinona, el volumen sistólico. ${K8('927–928')}</li>
    <li>No distienda el ventrículo derecho: que la PVC no pase mucho de 12–14 mm Hg y que se mantenga la presión sistémica. El cortocircuito auricular y el esternón abierto ganan tiempo. ${K8(928)}</li>
    <li>En el abordaje de la crisis según Miller: sedación, oxígeno, PCO₂ 30–35 mm Hg, pH &gt; 7,5, PEEP adecuada y NO. El exceso de PEEP eleva la RVP; el NO no se suspende de golpe. ${K8('929–930')}</li>
    <li>En el lactante el TCA no refleja el nivel de heparina. Sin hemorragia no se dan productos por un resultado de laboratorio; si la hemorragia persiste, la causa más probable es la disfunción plaquetaria. ${K8('931–932')}</li>
    <li>La RM puede mostrar lesión neurológica nueva en más del 50% de los lactantes. La exposición repetida, la dosis total alta y la edad de lactante pueden asociarse al riesgo de retraso del neurodesarrollo. ${K8(934)}</li>
    <li>El ECMO puede usarse en urgencias, apoya el pulmón y puede durar semanas. El DAV quirúrgico de la tabla exige esternotomía y una función pulmonar suficiente, y puede durar meses. ${K8(935)}</li>
    <li>En el trasplante el punto débil del injerto es el ventrículo derecho: PaCO₂ de aprox. 30 mm Hg, inotrópico de acción directa y NO precoz. Al candidato con incompatibilidad ABO no se le da sangre total. ${K8(938)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/37c">← CEC pediátrica: cálculo del cebado/hematocrito, α-stat vs pH-stat, PCHP, protección de órganos y UFM</a>
    <a href="#/dersler/klinik/37e">Siguiente: Cirugías cardiacas cerradas (DAP, coartación, cortocircuito de BT), cateterismo, CC del adulto (ACHD), electrofisiología pediátrica y RM →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl37d-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la disfunción ventricular durante la separación de la CEC en el niño son correctas?',
    'K8 C2 B78 · Disfunción de los ventrículos izquierdo y derecho',
    [
      {
        t: 'La dopamina eleva el gasto cardiaco en el niño pequeño aumentando el volumen sistólico más que la frecuencia.',
        d: false,
        n: 'Falso. En el niño pequeño el aumento se debe más a la frecuencia cardiaca; el aumento del volumen sistólico es notable en el adulto joven [[K8 C2 s. 927]].'
      },
      {
        t: 'El ventrículo derecho normal recibe en sístole aproximadamente dos tercios de su llenado coronario.',
        d: true,
        n: 'Verdadero. Como la presión de la cavidad es baja, el flujo coronario continúa también en sístole [[K8 C2 s. 928]].'
      },
      {
        t: 'En el recién nacido operado de TF, dejar un cortocircuito derecha-izquierda a nivel auricular puede mantener el gasto cardiaco aunque baje la saturación.',
        d: true,
        n: 'Verdadero. La saturación sistémica disminuye algo, pero se mantienen el gasto efectivo, el aporte tisular de oxígeno y la perfusión coronaria derecha [[K8 C2 s. 928]].'
      },
      {
        t: 'En el recién nacido con disfunción del ventrículo derecho, mantener la PVC muy por encima de 12–14 mm Hg mejora el flujo anterógrado.',
        d: false,
        n: 'Falso. Una PVC muy superior a 12–14 mm Hg se tolera mal; la distensión excesiva causa insuficiencia tricuspídea y reduce el flujo anterógrado [[K8 C2 s. 928]].'
      },
      {
        t: 'En el niño con ritmo nodal lento, el calcio puede enlentecer de forma notable la conducción AV.',
        d: true,
        n: 'Verdadero. Por eso el calcio se administra con cuidado en el ritmo sinusal o nodal lento [[K8 C2 s. 928]].'
      }
    ]
  );

  VERI.sorular['kl37d-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la hipertensión pulmonar y la crisis hipertensiva pulmonar tras la CEC son correctas?',
    'K8 C2 B78 · Hipertensión arterial pulmonar',
    [
      {
        t: 'El dolor, la hipotermia y la manipulación de la vía aérea pueden desencadenar la crisis.',
        d: true,
        n: 'Verdadero. La hipoxia, la hipercapnia y la acidosis figuran en la misma lista [[K8 C2 s. 929]].'
      },
      {
        t: 'A medida que sube la PEEP, la resistencia vascular pulmonar disminuye de forma continua.',
        d: false,
        n: 'Falso. Una PEEP de 3–5 mm Hg reduce la resistencia; una PEEP más alta distiende y comprime la red capilar y eleva la RVP [[K8 C2 s. 929]].'
      },
      {
        t: 'Como la CEC daña el endotelio, el óxido nítrico inhalado es ineficaz en el posoperatorio.',
        d: false,
        n: 'Falso. El NO actúa directamente sobre el músculo liso vascular y es eficaz a pesar del daño endotelial [[K8 C2 s. 930]].'
      },
      {
        t: 'Según Miller, en el tratamiento de la crisis la PCO₂ se mantiene en 30–35 mm Hg.',
        d: true,
        n: 'Verdadero. Se recomienda una hiperventilación moderada junto con un objetivo de pH > 7,5 [[K8 C2 s. 930]].'
      },
      {
        t: 'La suspensión brusca del óxido nítrico inhalado es segura, porque la hemoglobina lo inactiva con rapidez.',
        d: false,
        n: 'Falso. La suspensión brusca puede causar hipertensión pulmonar de rebote y crisis [[K8 C2 s. 930]].'
      }
    ]
  );

  VERI.sorular['kl37d-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la hemostasia, la asistencia mecánica y el trasplante cardiaco en la cirugía cardiaca pediátrica son correctas?',
    'K8 C2 B78 · Hemostasia, ECMO/DAV y trasplante',
    [
      {
        t: 'Un TCA prolongado tras una dosis suficiente de protamina puede deberse a hipofibrinogenemia o a disfunción plaquetaria.',
        d: true,
        n: 'Verdadero. Antes de dar más protamina se evalúan estas causas [[K8 C2 s. 931]].'
      },
      {
        t: 'La diferencia del DAV respecto al ECMO es que no da soporte pulmonar.',
        d: true,
        n: 'Verdadero. Por eso el DAV se limita al paciente con función pulmonar suficiente [[K8 C2 s. 935]].'
      },
      {
        t: 'En el niño sin hemorragia, un TTPa prolongado es indicación rutinaria de plasma fresco congelado.',
        d: false,
        n: 'Falso. Sin hemorragia no está indicado dar productos sanguíneos de forma sistemática para corregir una alteración de laboratorio [[K8 C2 s. 932]].'
      },
      {
        t: 'El lactante candidato a trasplante cardiaco con incompatibilidad ABO no debe recibir sangre total antes del trasplante.',
        d: true,
        n: 'Verdadero. A estos lactantes solo se les dan productos sanguíneos compatibles con ABO [[K8 C2 s. 938]].'
      },
      {
        t: 'Según Miller, en la vasculopatía difusa del aloinjerto cardiaco la única opción curativa es el retrasplante.',
        d: true,
        n: 'Verdadero. La revascularización habitual no elimina la proliferación difusa de la íntima [[K8 C2 s. 938]].'
      }
    ]
  );
})();
