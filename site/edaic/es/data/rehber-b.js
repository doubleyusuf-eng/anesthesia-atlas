/* Kitap rehberi · bölüm bölüm deneme soruları, paket B (Gemini): Part I bölüm 10–15 (Paper B) MTF + Part II bölüm 20–23 SOE.
   Sayfalar: SAYFALAR['rehber/sorular/NN']; sorular: VERI.sorular['htp-NN-k'].
   Bütün sorular bu atlas için yazılmıştır; kitaptaki hiçbir sorunun kökü, senaryosu ya da önermesi kullanılmaz. */
VERI.sorular = VERI.sorular || {};

VERI.sorular['htp-10-1'] = {
  no: 1, kagit: 'Paper B · Anestesia general',
  kok: 'En la valoración preoperatoria, se prevé administrar un opioide en el postoperatorio a una paciente no fumadora con antecedentes de cinetosis. El equipo calcula la puntuación de Apfel simplificada.', kaynak: '[[K4 s. 214]]',
  onermeler: [
    { t: 'La puntuación de Apfel simplificada de esta paciente es 4.', d: true, n: 'El sexo femenino, no fumar, los antecedentes de cinetosis y el uso postoperatorio de opioides suman 1 punto cada uno. [[K4 s. 214]]' },
    { t: 'Si además de la cinetosis se sabe que hubo vómitos en una operación previa, la puntuación pasa a 5.', d: false, n: 'Los dos antecedentes cumplen el mismo criterio. En esta paciente ya se ha contado un punto por el antecedente. [[K4 s. 214]]' },
    { t: 'El riesgo de NVPO previsto para esta puntuación calculada es del 80%.', d: true, n: 'Este valor es una estimación aproximada del riesgo del grupo de cuatro puntos. [[K4 s. 214]]' },
    { t: 'Si en lugar de administrar un opioide en el postoperatorio se planificara una analgesia sin opioides, la puntuación bajaría a 2.', d: false, n: 'Al retirar un solo criterio, la puntuación baja de 4 a 3. [[K4 s. 214]]' },
    { t: 'En un paciente con puntuación cero, se considera que la probabilidad de NVPO es del 0%.', d: false, n: 'Incluso con puntuación cero, el riesgo basal es del 10%. [[K4 s. 214]]' },
  ],
};

VERI.sorular['htp-10-2'] = {
  no: 2, kagit: 'Paper B · Anestesia general',
  kok: 'Se revisa el registro de un episodio de hipertermia maligna en un paciente de 80 kg. El equipo compara las cantidades administradas con la pauta de dosis recogida en K4 y prepara una advertencia para futuras anestesias.', kaynak: '[[K4 s. 204]]',
  onermeler: [
    { t: 'Un bolo inicial total de 80 mg de dantroleno es suficiente para alcanzar el intervalo objetivo.', d: false, n: 'Como la dosis inicial es de 2–3 mg/kg, para 80 kg se necesitan 160–240 mg. [[K4 s. 204]]' },
    { t: 'Si el registro muestra un bolo inicial de 200 mg y después una dosis adicional de 80 mg, ambas cantidades se ajustan a la pauta del libro.', d: true, n: 'Con este peso, la primera cantidad equivale a 2,5 mg/kg y la segunda a 1 mg/kg. K4 indica 2–3 mg/kg para la primera administración y 1 mg/kg para las adicionales. [[K4 s. 204]]' },
    { t: 'El resultado de una muestra muscular tomada en la sexta semana puede interpretarse con independencia de la lesión muscular aguda.', d: false, n: 'La respuesta del músculo lesionado a la prueba puede no ser fiable. K4 indica esperar cuatro meses tras el episodio para la biopsia. [[K4 s. 204]]' },
    { t: 'En una intervención posterior de este mismo paciente también debe evitarse la succinilcolina.', d: true, n: 'Además de los anestésicos volátiles, la succinilcolina es un desencadenante conocido. [[K4 s. 204]]' },
    { t: 'Si no se encuentra ninguna variante asociada a la predisposición, en la historia clínica de este adulto queda abierta la posibilidad de realizar pruebas musculares adicionales.', d: true, n: 'Un estudio genético negativo no descarta por sí solo la predisposición. En el momento adecuado puede valorarse la prueba de contractura muscular. [[K4 s. 204]]' },
  ],
};

VERI.sorular['htp-10-3'] = {
  no: 3, kagit: 'Paper B · Anestesia general',
  kok: 'En un registro docente se comparan imágenes de laringoscopia directa de tres pacientes distintos. En el primer registro se ve la glotis completa; en el segundo solo se distingue el borde posterior de la glotis; en el tercero solo se ve la epiglotis.', kaynak: '[[K4 s. 203]]',
  onermeler: [
    { t: 'En el primer registro la visión se anota como grado 1 aunque se haya usado un introductor traqueal tipo bougie.', d: true, n: 'La clasificación describe la anatomía visible. Si se distingue toda la glotis, el instrumento utilizado no cambia el grado. [[K4 s. 203]]' },
    { t: 'Con la visión del segundo registro puede necesitarse un dispositivo auxiliar, como un introductor traqueal tipo bougie, para la intubación.', d: true, n: 'Cuando queda cubierta la mayor parte de la glotis (grado 2b), suele necesitarse un dispositivo de ayuda para la intubación. [[K4 s. 203]]' },
    { t: 'El tercer registro se codifica como grado 4 en la clasificación modificada.', d: false, n: 'La visión en la que solo se ve la epiglotis es el grado 3; en el grado 4 tampoco se distingue la epiglotis. [[K4 s. 203]]' },
    { t: 'Marcar como 2a el registro en el que solo se ve la epiglotis describiría el mismo hallazgo anatómico.', d: false, n: 'En un registro 2a se ve una parte de la glotis. Como en el tercer registro no se ve la glotis, esa etiqueta no puede usarse. [[K4 s. 203]]' },
    { t: 'La diferencia entre el segundo y el tercer registro se basa en si se llega a ver alguna estructura glótica.', d: true, n: 'En el grado 2b se puede distinguir una parte de la glotis, mientras que en el grado 3 solo se ve la epiglotis. [[K4 s. 203]]' },
  ],
};

VERI.sorular['htp-10-4'] = {
  no: 4, kagit: 'Paper B · Anestesia general',
  kok: 'Se revisan los resultados de laboratorio de tres hermanos con tiempos de recuperación distintos tras succinilcolina. El número de dibucaína es 80 en A, 60 en B y 20 en C.', kaynak: '[[K4 s. 207]]',
  onermeler: [
    { t: 'La enzima de C está inhibida por la dibucaína en mayor proporción que la de A.', d: false, n: 'El número de dibucaína es el porcentaje de inhibición; el 20 indica solo un 20% de inhibición. [[K4 s. 207]]' },
    { t: 'Que el hermano con un bloqueo de varias horas sea C concuerda con el orden de los resultados de laboratorio.', d: true, n: 'De los tres resultados, el de C es el más compatible con el fenotipo homocigoto para la variante atípica de la enzima. K4 describe en este fenotipo una parálisis de 4–8 horas. [[K4 s. 207]]' },
    { t: 'En B, tras añadir dibucaína, queda aproximadamente el 40% de la actividad enzimática inicial.', d: true, n: 'El número 60 indica el porcentaje inhibido. La actividad restante es el 40% del valor inicial. [[K4 s. 207]]' },
    { t: 'En un paciente cuya colinesterasa está reducida por causas adquiridas, el número de dibucaína también debería bajar a 20.', d: false, n: 'Como la estructura de la enzima es normal, en el déficit adquirido se obtiene un número de dibucaína de 80. [[K4 s. 207]]' },
    { t: 'Si en A se midiera además una actividad baja de colinesterasa plasmática, los dos resultados de laboratorio podrían ser compatibles entre sí.', d: true, n: 'La actividad total y la proporción inhibida por la dibucaína son mediciones distintas. En un fenotipo normal puede haber una disminución adquirida de la enzima. [[K4 s. 207]]' },
  ],
};

VERI.sorular['htp-10-5'] = {
  no: 5, kagit: 'Paper B · Anestesia general',
  kok: 'En un paciente de 70 kg con hemorragia grave durante una cirugía mayor, el fibrinógeno plasmático es de 1,2 g/L. El equipo planea una reposición dirigida según la guía europea de 2013 recogida en K4.', kaynak: '[[K4 s. 217]]',
  onermeler: [
    { t: 'Como el fibrinógeno plasmático ha bajado del límite de 1,5 g/L, es adecuado iniciar la administración de concentrado de fibrinógeno.', d: true, n: 'La guía de la ESAIC recomienda una dosis inicial de 20–50 mg/kg con un umbral de <1,5–2 g/L. [[K4 s. 217]]' },
    { t: 'En este paciente de 70 kg, 500 mg de concentrado de fibrinógeno están dentro del intervalo inicial recomendado.', d: false, n: 'El intervalo de 20–50 mg/kg equivale a 1400–3500 mg en un paciente de 70 kg. [[K4 s. 217]]' },
    { t: 'Si no hay concentrado disponible, en este paciente la única opción es aplazar la reposición de fibrinógeno.', d: false, n: 'Según la pauta que recoge K4, en ese caso el crioprecipitado puede usarse como fuente de fibrinógeno. [[K4 s. 217]]' },
    { t: 'Si el fibrinógeno se ha corregido, el coágulo sigue siendo débil y la actividad del factor XIII es inferior al 60%, las 30 UI/kg de la pauta de K4 equivalen a 2100 UI para este paciente.', d: true, n: 'El factor XIII estabiliza la fibrina. Con la dosis del libro el cálculo es 70 × 30 = 2100 UI. [[K4 s. 217]]' },
    { t: 'En un paciente en tratamiento con warfarina que sangra, corregir solo el fibrinógeno también soluciona el déficit de factores dependientes de la vitamina K.', d: false, n: 'Corregir el déficit de fibrinógeno y revertir el efecto de la warfarina son objetivos terapéuticos distintos. Para el segundo, K4 indica combinar vitamina K y concentrado de complejo protrombínico. [[K4 s. 217]]' },
  ],
};

VERI.sorular['htp-11-1'] = {
  no: 1, kagit: 'Paper B · Anestesia regional',
  kok: 'Para cinco fracturas costales unilaterales se planea un bloqueo de nervios intercostales en cinco niveles consecutivos. En cada nivel se administrarán 4 mL de bupivacaína al 0,25%.', kaynak: '[[K4 s. 225]] [[K4 s. 487]]',
  onermeler: [
    { t: 'El volumen total administrado en los cinco niveles es de 20 mL y la masa total de bupivacaína es de 50 mg.', d: true, n: 'Con 4 mL por nivel se usan 20 mL en total; cada mL de la solución al 0,25% contiene 2,5 mg. [[K4 s. 225]] [[K4 s. 487]]' },
    { t: 'Si tras el bloqueo disminuye el dolor cutáneo, también se enmascara necesariamente el dolor visceral de una lesión hepática asociada.', d: false, n: 'La sensibilidad somática de la pared y la sensibilidad visceral de los órganos viajan por vías distintas. [[K4 s. 225]]' },
    { t: 'Debido a la elevada velocidad de absorción desde el espacio intercostal, debe vigilarse estrechamente la toxicidad sistémica del anestésico local.', d: true, n: 'Las inyecciones en varios niveles y la rápida absorción sistémica aumentan el riesgo de toxicidad. [[K4 s. 225]]' },
    { t: 'Si el bloqueo se realiza de forma bilateral, desaparece la posibilidad de neumotórax.', d: false, n: 'En el bloqueo bilateral es alto el riesgo de neumotórax bilateral, que puede tener consecuencias graves. [[K4 s. 225]]' },
    { t: 'Si la analgesia cutánea es insuficiente y se repite el mismo volumen en los mismos cinco niveles, la dosis total de bupivacaína administrada sigue siendo de 50 mg.', d: false, n: 'La serie repetida también contiene 50 mg. Entre las dos series, la cantidad total administrada al paciente es de 100 mg. [[K4 s. 225]] [[K4 s. 487]]' },
  ],
};

VERI.sorular['htp-11-2'] = {
  no: 2, kagit: 'Paper B · Anestesia regional',
  kok: 'En un adulto con obesidad mórbida y escoliosis se realiza una ecografía lumbar con sonda convexa antes de la anestesia espinal. El operador marca la línea media y el espacio objetivo.', kaynak: '[[K4 s. 228–229]]',
  onermeler: [
    { t: 'Presionar con fuerza la sonda sobre la piel hace que se sobreestime la profundidad del ligamento amarillo.', d: false, n: 'La presión excesiva que comprime los tejidos blandos hace que se subestime la profundidad real de la aguja. [[K4 s. 228]]' },
    { t: 'La palpación de la línea de Tuffier por sí sola no garantiza la identificación correcta del espacio L3/4.', d: true, n: 'La línea intercrestal induce a error con frecuencia; puede elegirse un espacio más alto que el previsto. [[K4 s. 229]]' },
    { t: 'En la ecografía del adulto, aunque no se vea el cono medular, pueden usarse las referencias óseas para la punción lumbar baja.', d: true, n: 'Para contar los espacios a partir del sacro no es necesario ver directamente el cono medular. [[K4 s. 228]]' },
    { t: 'Si el punto marcado por palpación como L3/4 resulta estar más arriba en la ecografía, mantener la marca inicial garantiza un nivel seguro.', d: false, n: 'La línea intercrestal puede inducir a error. Sobre todo en anatomía difícil, el nivel de entrada se confirma contando los espacios desde el sacro hacia arriba. [[K4 s. 228–229]]' },
    { t: 'Si hay una estenosis espinal grave, el mismo volumen de anestésico local puede producir un bloqueo más alto de lo esperado.', d: true, n: 'El canal estrecho y el volumen reducido de LCR favorecen que el fármaco se extienda más arriba. [[K4 s. 229]]' },
  ],
};

VERI.sorular['htp-11-3'] = {
  no: 3, kagit: 'Paper B · Anestesia regional',
  kok: 'Un paciente recibió una dosis profiláctica de heparina de bajo peso molecular (HBPM) a las 22.00. Está prevista la colocación de un catéter epidural al día siguiente. Se reiniciará la HBPM tras retirar el catéter en el postoperatorio.', kaynak: '[[K4 s. 227]] [[K4 s. 230]]',
  onermeler: [
    { t: 'A las 08.00 aún no se habría cumplido el tiempo de espera recomendado para la punción epidural.', d: true, n: 'En la pauta recogida en K4 se espera más de 12 horas tras la última dosis profiláctica; a las 08.00 solo han pasado 10. [[K4 s. 230]]' },
    { t: 'Si el catéter epidural se retira a las 14.00, la primera dosis postoperatoria de HBPM puede administrarse con seguridad a las 16.00.', d: false, n: 'No debe administrarse HBPM durante al menos 4 horas después de retirar el catéter. [[K4 s. 230]]' },
    { t: 'Una vez cumplido el tiempo de espera necesario, puede realizarse la epidural aunque el paciente tenga capacidad de decisión y la rechace expresamente.', d: false, n: 'Respetar el intervalo recomendado tras administrar el anticoagulante no sustituye al consentimiento para el procedimiento. [[K4 s. 227]] [[K4 s. 230]]' },
    { t: 'Si además hay aumento de la presión intracraneal por efecto de masa, cumplir el intervalo recomendado tras la administración de HBPM no garantiza que la punción espinal sea segura.', d: true, n: 'Con un gradiente de presión, la punción dural conlleva riesgo de herniación. Este riesgo es independiente de la última dosis de HBPM. [[K4 s. 227]]' },
    { t: 'Al colocar una epidural a nivel torácico medio, el abordaje paramediano puede ofrecer ventaja frente al abordaje en la línea media.', d: true, n: 'En la región torácica media la técnica paramediana se considera más fácil y fiable. [[K4 s. 230]]' },
  ],
};

VERI.sorular['htp-11-4'] = {
  no: 4, kagit: 'Paper B · Anestesia regional',
  kok: 'En dos pacientes obesos, uno con cirugía de antebrazo y otro de tobillo, se planea un bloqueo periférico guiado por ecografía. En el primero se elige el abordaje axilar y en el segundo el ciático poplíteo.', kaynak: '[[K4 s. 233–234]]',
  onermeler: [
    { t: 'En ambos pacientes debe abandonarse la sonda lineal únicamente por el índice de masa corporal, aunque los nervios se vean cerca de la piel.', d: false, n: 'Para elegir la sonda importa la profundidad real del objetivo. En los dos abordajes, los objetivos superficiales pueden visualizarse con sonda lineal. [[K4 s. 233–234]]' },
    { t: 'Si hay un trastorno leve de la coagulación, en el primer paciente el abordaje axilar ofrece una ventaja de compresibilidad frente al infraclavicular.', d: true, n: 'Los vasos axilares pueden comprimirse, a diferencia de los vasos subclavios situados detrás de la clavícula. [[K4 s. 233]]' },
    { t: 'Si el dorso del pie está anestesiado, que se conserve la sensibilidad alrededor del maléolo medial demuestra que el bloqueo ciático ha fracasado.', d: false, n: 'El nervio safeno también proporciona sensibilidad a la cara medial del tobillo. Esta zona, que queda fuera del bloqueo ciático, se valora por separado. [[K4 s. 234]]' },
    { t: 'En el primer paciente, para anestesiar la piel anterolateral del antebrazo hay que dirigirse por separado al nervio musculocutáneo.', d: true, n: 'Aunque se bloqueen las ramas principales dentro de la vaina axilar, el nervio musculocutáneo debe bloquearse por separado. [[K4 s. 233]]' },
    { t: 'Ver dorsiflexión del pie indica que se está estimulando el nervio femoral.', d: false, n: 'Este movimiento es compatible con el componente peroneo común del nervio ciático. La estimulación del nervio femoral produce extensión de la rodilla. [[K4 s. 234]]' },
  ],
};

VERI.sorular['htp-11-5'] = {
  no: 5, kagit: 'Paper B · Anestesia regional',
  kok: 'En consulta se discute la idoneidad de la anestesia regional en cuatro pacientes: una con esclerosis múltiple que va a dar a luz, un paciente con polineuropatía diabética grave, un paciente con lesión medular cervical alta y un paciente candidato a cirugía tiroidea.', kaynak: '[[K4 s. 233]] [[K4 s. 235]]',
  onermeler: [
    { t: 'No hay pruebas de que la epidural de parto aumente las recaídas de la enfermedad en una gestante con esclerosis múltiple.', d: true, n: 'No se ha demostrado un aumento de recaídas en pacientes con esclerosis múltiple que reciben analgesia epidural en el parto. [[K4 s. 235]]' },
    { t: 'En un paciente con lesión cervical, interrumpir el estímulo quirúrgico con un bloqueo neuroaxial puede reducir el riesgo de disreflexia autonómica.', d: true, n: 'Bloquear los estímulos procedentes de zonas situadas por debajo de la lesión contribuye a prevenir la disreflexia intraoperatoria. [[K4 s. 235]]' },
    { t: 'En una persona con neuropatía diabética, añadir un vasoconstrictor es una medida protectora para la irrigación del nervio.', d: false, n: 'La microcirculación endoneural puede estar ya alterada. Por eso K4 recomienda evitar añadir adrenalina. [[K4 s. 235]]' },
    { t: 'Tras la cirugía tiroidea, el bloqueo superficial del plexo cervical conlleva mayor riesgo de complicaciones potencialmente mortales que el bloqueo profundo.', d: false, n: 'En el bloqueo cervical profundo son más probables la punción de la arteria vertebral, la difusión intratecal y las complicaciones graves. [[K4 s. 233]]' },
    { t: 'La aparición de ptosis y miosis unilaterales tras un bloqueo cervical es compatible con la difusión a fibras simpáticas.', d: true, n: 'La afectación del ganglio estrellado puede explicar el síndrome de Horner. [[K4 s. 233]]' },
  ],
};

VERI.sorular['htp-12-1'] = {
  no: 1, kagit: 'Paper B · Anestesia especial',
  kok: 'Una puérpera que desarrolla taquicardia 6 horas después del parto presenta poca hemorragia vaginal visible. En la misma unidad se ha iniciado una perfusión de magnesio a otra gestante con preeclampsia grave.', kaynak: '[[K4 s. 249]] [[K4 s. 251]]',
  onermeler: [
    { t: 'Si la pérdida de sangre de la primera paciente se calcula solo por lo recogido en las compresas, se está teniendo en cuenta también la sangre acumulada dentro del útero.', d: false, n: 'Un útero atónico puede retener sangre en su interior. Si solo se valora el sangrado visible, puede subestimarse la pérdida real que causa la taquicardia. [[K4 s. 251]]' },
    { t: 'La pérdida de sangre uterina que a la sexta hora produce signos de hipovolemia se considera hemorragia posparto primaria.', d: true, n: 'Existe una pérdida clínicamente significativa y además el inicio se sitúa en las primeras 24 horas tras el parto. [[K4 s. 251]]' },
    { t: 'En la preeclampsia, la función plaquetaria puede estar alterada aunque el recuento de plaquetas esté cerca de los límites normales.', d: true, n: 'La preeclampsia puede causar disfunción plaquetaria independientemente del recuento de plaquetas. [[K4 s. 249]]' },
    { t: 'En la segunda paciente, que desarrolla alteración visual, ver edema vasogénico en regiones cerebrales posteriores no es compatible con preeclampsia.', d: false, n: 'La autorregulación en la circulación posterior puede estar alterada. Estos hallazgos son compatibles con PRES. [[K4 s. 249]]' },
    { t: 'En una gestante Rh-D negativa, si se utiliza sangre recuperada (cell salvage), lavada y pasada por un filtro de leucocitos, la aloinmunización puede prevenirse con inmunoglobulina anti-D.', d: true, n: 'El lavado y el filtro de leucocitos eliminan las partículas nocivas; la anti-D protege frente a los hematíes fetales. [[K4 s. 251]]' },
  ],
};

VERI.sorular['htp-12-2'] = {
  no: 2, kagit: 'Paper B · Anestesia especial',
  kok: 'En un niño de 20 kg con taquicardia de complejo estrecho con pulso se prepara una cardioversión sincronizada. El equipo comprueba la elección de energía con la pauta de la AHA 2020 recogida en K4.', kaynak: '[[K4 s. 257]] [[K4 s. 372]]',
  onermeler: [
    { t: 'Es adecuado ajustar 10–20 J para la primera cardioversión sincronizada y 40 J para el segundo intento si falla.', d: true, n: 'En el niño, la energía inicial es de 0,5–1 J/kg (10–20 J) y la segunda dosis de 2 J/kg (40 J). [[K4 s. 257]]' },
    { t: 'Si en el primer intento se usaron 20 J, repetir la misma energía aporta la energía por kilogramo del segundo escalón de la pauta.', d: false, n: 'En este niño, 20 J equivalen a 1 J/kg. Para los 2 J/kg del segundo escalón se necesitan 40 J. [[K4 s. 257]]' },
    { t: 'Si más tarde el ritmo pasa a TV sin pulso resistente a tres descargas, la cantidad de amiodarona calculada según el peso es de 100 mg.', d: true, n: 'En este otro supuesto de parada cardíaca, se multiplican 5 mg/kg por 20 kg. [[K4 s. 257]] [[K4 s. 372]]' },
    { t: 'Cuando desaparece el pulso en una TV polimórfica, debe mantenerse el ajuste de sincronización de la TSV con pulso.', d: false, n: 'La TV polimórfica sin pulso es un ritmo de parada cardíaca desfibrilable y requiere desfibrilación sin esperar la sincronización. [[K4 s. 257]] [[K4 s. 372]]' },
    { t: 'Con un tubo traqueal colocado que garantiza una ventilación eficaz, hay que interrumpir las compresiones para dar cada insuflación.', d: false, n: 'Con la vía aérea avanzada, las insuflaciones pueden darse durante las compresiones continuas. [[K4 s. 257]]' },
  ],
};

VERI.sorular['htp-12-3'] = {
  no: 3, kagit: 'Paper B · Anestesia especial',
  kok: 'En un taller de cirugía torácica y vía aérea difícil se discuten dos mecanismos fisiológicos: la resistencia vascular pulmonar durante la ventilación unipulmonar (VUP) y la oxigenación apneica con la vía aérea abierta.', kaynak: '[[K4 s. 260]] [[K4 s. 264]]',
  onermeler: [
    { t: 'Durante la apnea, cuando se consumen 230 mL de oxígeno por minuto y pasan al alvéolo 20 mL de CO₂, la diferencia neta de 210 mL/min arrastra oxígeno por la tráquea hacia abajo.', d: true, n: 'Como la mayor parte del CO₂ producido se tampona, la disminución neta de gas en los alvéolos genera un gradiente de presión. [[K4 s. 264]]' },
    { t: 'Para limitar la hipoxemia durante la VUP, la RVP debe mantenerse alta en el pulmón no ventilado y baja en el pulmón ventilado.', d: true, n: 'Esta diferencia de resistencia es lo que dirige el flujo sanguíneo hacia el pulmón que realiza el intercambio gaseoso. [[K4 s. 260]]' },
    { t: 'Hiperinsuflar el pulmón ventilado reduce de forma sostenida la resistencia vascular.', d: false, n: 'El estiramiento de los capilares alveolares puede aumentar la resistencia. La resistencia vascular pulmonar es mínima en torno a la capacidad residual funcional. [[K4 s. 260]]' },
    { t: 'Eliminar el nitrógeno con oxígeno al 100% durante la preoxigenación evita la formación de atelectasias.', d: false, n: 'Cuando el nitrógeno, poco soluble, es sustituido por oxígeno que se absorbe rápidamente, se facilita la atelectasia por absorción. [[K4 s. 264]]' },
    { t: 'Cuando se vuelve a abrir el pulmón no ventilado puede producirse una lesión por reperfusión.', d: true, n: 'La perfusión y la ventilación posteriores al período de colapso también pueden dañar el pulmón operado. [[K4 s. 260]]' },
  ],
};

VERI.sorular['htp-12-4'] = {
  no: 4, kagit: 'Paper B · Anestesia especial',
  kok: 'En un paciente monitorizado por traumatismo craneoencefálico grave se miden una presión arterial media (PAM) de 85 mmHg y una presión intracraneal (PIC) de 20 mmHg. El equipo revisa la presión de perfusión cerebral (PPC) y el objetivo de PaCO₂.', kaynak: '[[K4 s. 266]]',
  onermeler: [
    { t: 'Con estos valores, la PPC calculada es de 65 mmHg y está dentro del intervalo objetivo recomendado de 60–70 mmHg.', d: true, n: 'PPC = PAM − PIC = 85 − 20 = 65 mmHg. El objetivo que K4 da para el adulto es de 60–70 mmHg. [[K4 s. 266]]' },
    { t: 'Forzar de forma sistemática la PPC por encima de 70 mmHg con líquidos y vasopresores no conlleva riesgo respiratorio adicional.', d: false, n: 'Los intentos de mantener la PPC de forma agresiva por encima de 70 mmHg conllevan riesgo de insuficiencia respiratoria del adulto. [[K4 s. 266]]' },
    { t: 'En este paciente, sin signos de herniación, la hiperventilación sistemática el primer día puede reducir aún más la perfusión cerebral.', d: true, n: 'En la fase temprana el flujo sanguíneo cerebral puede ser bajo. La hipocapnia profiláctica aumenta este riesgo. [[K4 s. 266]]' },
    { t: 'Para reducir la PIC debería buscarse de forma profiláctica y prolongada una PaCO₂ ≤25 mmHg (3,3 kPa).', d: false, n: 'Se evita la hiperventilación profiláctica prolongada que mantiene la PaCO₂ en ≤25 mmHg (3,3 kPa) para controlar la PIC. [[K4 s. 266]]' },
    { t: 'Si la PIC sube mientras la PAM no cambia, la presión de perfusión calculada disminuye.', d: true, n: 'En el cálculo de la PPC se resta la PIC. El estrechamiento de la diferencia de presión no permite por sí solo diagnosticar una herniación. [[K4 s. 266]]' },
  ],
};

VERI.sorular['htp-12-5'] = {
  no: 5, kagit: 'Paper B · Anestesia especial',
  kok: 'En la entrevista al alta tras una intervención sobre el plexo celíaco, el paciente quiere distinguir dos molestias. Su dolor profundo por un tumor del abdomen superior ha disminuido, mientras que su neuropatía diabética dolorosa, ya diagnosticada, continúa.', kaynak: '[[K4 s. 281]] [[K4 s. 283]]',
  onermeler: [
    { t: 'La diarrea que sigue a esta intervención va en contra de la hipótesis de afectación de las fibras simpáticas.', d: false, n: 'Tras un bloqueo celíaco, la disminución de la actividad simpática puede aumentar los movimientos intestinales. [[K4 s. 281]]' },
    { t: 'Si el mareo posterior a la intervención se acompaña de presión arterial baja, el bloqueo simpático es una de las explicaciones posibles.', d: true, n: 'La intervención sobre el plexo celíaco puede causar hipotensión al reducir el tono simpático. [[K4 s. 281]]' },
    { t: 'Que persista el dolor en el pie indica que la intervención celíaca no ha alcanzado su objetivo en el abdomen superior.', d: false, n: 'El dolor visceral del abdomen superior y el daño nervioso diabético se deben a mecanismos distintos. El bloqueo celíaco no trata la neuropatía del pie. [[K4 s. 281]] [[K4 s. 283]]' },
    { t: 'Para el dolor del pie, la pregabalina o la duloxetina están entre las opciones de primera línea.', d: true, n: 'En la neuropatía diabética dolorosa, la pregabalina y la duloxetina son tratamientos de primera línea. [[K4 s. 283]]' },
    { t: 'Tras la intervención se han descrito, aunque raramente, paraplejía por lesión de la arteria de Adamkiewicz y neumotórax por la proximidad de la pleura.', d: true, n: 'La proximidad de la aguja a la pleura puede causar neumotórax y la lesión de la arteria de Adamkiewicz rara vez puede producir paraplejía. [[K4 s. 281]]' },
  ],
};

VERI.sorular['htp-13-1'] = {
  no: 1, kagit: 'Paper B · Cuidados intensivos',
  kok: 'A un paciente con siete días de ventilación mecánica controlada se le realiza una prueba de respiración espontánea. Se miden una frecuencia respiratoria de 30/min y un volumen corriente medio de 250 mL (0,25 L). Las secreciones de las vías respiratorias son abundantes y la tos es débil.', kaynak: '[[K4 s. 312]]',
  onermeler: [
    { t: 'En esta medición, el índice de respiración rápida y superficial es de 120 resp/min/L, lo que sugiere un posible destete difícil.', d: true, n: '30 dividido entre 0,25 da 120. K4 recoge puntos de corte que varían entre 80 y 105 según los estudios. [[K4 s. 312]]' },
    { t: 'Con la misma frecuencia respiratoria, si el volumen corriente se duplica, f/VT también se duplica.', d: false, n: 'El denominador de la razón aumenta. Si el volumen corriente es de 0,5 L, el índice baja a 60. [[K4 s. 312]]' },
    { t: 'Aunque el índice baje en una prueba posterior, la tos débil y las secreciones abundantes influyen en la decisión de extubar.', d: true, n: 'El patrón respiratorio y la capacidad de limpiar la vía aérea son funciones distintas. La retención de secreciones aumenta el riesgo de fracaso de la extubación. [[K4 s. 312]]' },
    { t: 'Podemos comparar con los puntos de corte del libro el 0,12 obtenido al escribir directamente 250 mL de volumen corriente en el denominador.', d: false, n: 'Estos umbrales son válidos cuando el volumen corriente se usa en litros. Si no se convierte la unidad, el índice parece mil veces menor. [[K4 s. 312]]' },
    { t: 'La exposición prolongada a esteroides, bloqueantes neuromusculares y aminoglucósidos se asocia con la neuromiopatía del paciente crítico.', d: true, n: 'El uso prolongado de estos grupos de fármacos contribuye a la debilidad muscular adquirida en cuidados intensivos. [[K4 s. 312]]' },
  ],
};

VERI.sorular['htp-13-2'] = {
  no: 2, kagit: 'Paper B · Cuidados intensivos',
  kok: 'En un paciente con embolia pulmonar bilateral detectada mediante angio-TC pulmonar, la presión arterial sistólica ha descendido de 135 mmHg a 85 mmHg y no se recupera desde hace 20 minutos. No hay arritmia nueva, sepsis ni hipovolemia asociadas. La presión venosa central (PVC) sigue aumentando.', kaynak: '[[K4 s. 300–301]]',
  onermeler: [
    { t: 'En este paciente puede concluirse que, mientras sube la PVC, también aumenta el gasto cardíaco.', d: false, n: 'La insuficiencia del ventrículo derecho debida a la embolia puede elevar la presión de llenado y reducir el flujo anterógrado. [[K4 s. 300]]' },
    { t: 'Tanto el último valor de 85 mmHg como la caída de 50 mmHg, junto con el tiempo indicado y las exclusiones, cumplen el criterio de hipotensión mantenida.', d: true, n: 'Una vez descartadas otras causas, la hipotensión sistólica de más de 15 minutos sitúa la embolia confirmada en el grupo de alto riesgo. [[K4 s. 300]]' },
    { t: 'Cuando el ventrículo derecho se descompensa, la presión arterial pulmonar puede bajar mientras la PVC sigue subiendo.', d: true, n: 'Cuando la RVP supera el umbral de compensación, el gasto cardíaco y la PAP bajan y la PVC sigue aumentando. [[K4 s. 300]]' },
    { t: 'Si el resultado de la troponina es normal, el paciente se considera de bajo riesgo a pesar de la hipotensión persistente.', d: false, n: 'La imagen ha confirmado el diagnóstico. Con deterioro hemodinámico, un biomarcador normal no cambia la clase de alto riesgo. [[K4 s. 300–301]]' },
    { t: 'Si la caída de presión continuara durante el mismo tiempo pero se debiera a pérdida de sangre, esa observación por sí sola no bastaría para considerar la embolia de alto riesgo.', d: true, n: 'La hipovolemia es una de las causas que deben descartarse para poder atribuir la hipotensión mantenida al TEP. [[K4 s. 300]]' },
  ],
};

VERI.sorular['htp-13-3'] = {
  no: 3, kagit: 'Paper B · Cuidados intensivos',
  kok: 'Una persona con ingesta oral reducida antes de una intervención programada ha omitido la dosis de insulina basal y ha continuado con empagliflozina. La gasometría muestra acidosis metabólica, la cetonemia está elevada y la glucosa es de 180 mg/dL. Al convertir urea y creatinina a la misma unidad molar, la razón es de 130:1.', kaynak: '[[K4 s. 315]] [[K4 s. 317]]',
  onermeler: [
    { t: 'Que la glucemia sea inferior a 250 mg/dL no descarta la cetoacidosis diabética en este paciente.', d: true, n: 'En quienes toman un inhibidor de SGLT-2 puede aparecer CAD euglucémica con glucosa normal o ligeramente elevada. [[K4 s. 317]]' },
    { t: 'El hecho de haber omitido la dosis de insulina al reducir la ingesta oral ayuda a explicar este trastorno ácido-base.', d: true, n: 'Con un inhibidor de SGLT-2, las interrupciones de la administración de insulina y la menor ingesta de alimentos aumentan el riesgo de cetosis. [[K4 s. 317]]' },
    { t: 'Como la glucosa no es muy alta, el aumento de cetonas detectado debe excluirse del diagnóstico diferencial de la acidosis.', d: false, n: 'La pérdida de glucosa por la orina puede limitar la glucemia sérica. El aumento de cetonas y la acidosis deben seguir interpretándose conjuntamente. [[K4 s. 317]]' },
    { t: 'Una razón urea/creatinina alta, de 130:1, es un hallazgo típico de insuficiencia hepática grave.', d: false, n: 'Como la urea se sintetiza en el hígado, en la disfunción hepática grave la razón no sube y puede ser baja. [[K4 s. 315]]' },
    { t: 'La hipoperfusión renal por deshidratación puede aumentar la reabsorción de urea y elevar la razón urea/creatinina.', d: true, n: 'Con ambas concentraciones en la misma unidad molar, la razón de referencia está entre 40:1 y 100:1; en el déficit de volumen la urea sube de forma desproporcionada. [[K4 s. 315]]' },
  ],
};

VERI.sorular['htp-13-4'] = {
  no: 4, kagit: 'Paper B · Cuidados intensivos',
  kok: 'En el relevo de cuidados intensivos se han aplazado dos actuaciones. En un paciente con shock que empeora se había planeado la nutrición gástrica. En otro se había solicitado la exploración para diagnosticar la muerte encefálica tras el enfriamiento y la administración de un relajante muscular.', kaynak: '[[K4 s. 321–322]]',
  onermeler: [
    { t: 'Con shock y acidosis sin controlar, la nutrición enteral debe iniciarse de inmediato sin demora.', d: false, n: 'Las guías europeas de nutrición en cuidados intensivos (ESICM/ESPEN) recomiendan retrasar la nutrición enteral hasta que el shock y la acidosis estén controlados. [[K4 s. 321]]' },
    { t: 'Una vez estabilizado el primer paciente, el beneficio de la eritromicina iniciada por intolerancia gástrica puede disminuir en unos días.', d: true, n: 'K4 señala una disminución marcada de la respuesta procinética pasadas 72 horas. Iniciar la nutrición antes de que se corrija el shock es una decisión distinta. [[K4 s. 321]]' },
    { t: 'Una exploración sin respuesta obtenida mientras continúa el enfriamiento activo puede interpretarse con independencia del efecto de la hipotermia.', d: false, n: 'La hipotermia suprime las respuestas neurológicas. Sin un recalentamiento adecuado y sin cumplir los demás requisitos previos, la exploración no puede usarse para el diagnóstico definitivo. [[K4 s. 322]]' },
    { t: 'Aunque el paciente se haya recalentado, un relajante muscular cuyo efecto persiste impide interpretar la falta de respuesta motora.', d: true, n: 'La parálisis farmacológica puede hacer que el paciente parezca inmóvil. Este efecto se descarta antes de la exploración. [[K4 s. 322]]' },
    { t: 'Medir la presión arterial basta para demostrar que ha pasado el efecto de los sedantes.', d: false, n: 'La hemodinámica y el efecto sedante se valoran por separado. Debe demostrarse que los fármacos no inhiben las respuestas durante la exploración. [[K4 s. 322]]' },
  ],
};

VERI.sorular['htp-13-5'] = {
  no: 5, kagit: 'Paper B · Cuidados intensivos',
  kok: 'Un paciente intubado en cuidados intensivos abre los ojos cuando se le llama y mantiene el contacto visual durante 5 segundos. La puntuación de la herramienta de observación del dolor en cuidados críticos (CPOT) es de 4. El equipo planifica el cribado con el CAM-ICU y la sedación.', kaynak: '[[K4 s. 323]]',
  onermeler: [
    { t: 'Cinco segundos de contacto visual concuerdan con un RASS de −2, y en este paciente puede pasarse al cribado de delirio.', d: true, n: 'El contacto visual breve en respuesta a un estímulo verbal indica sedación ligera. Para determinar el resultado del cribado se aplica además el CAM-ICU. [[K4 s. 323]]' },
    { t: 'Un CPOT de 4 muestra que el resultado del CAM-ICU también es positivo.', d: false, n: 'El CPOT mide conductas de dolor. Esta puntuación indica que se debe tratar el dolor, pero no determina el resultado del cribado de delirio. [[K4 s. 323]]' },
    { t: 'Si el paciente estuviera en un RASS de −4, el delirio podría descartarse con seguridad con el CAM-ICU.', d: false, n: 'Las puntuaciones de −4 y −5 en la escala RASS corresponden a coma o estupor; a esta profundidad no se puede aplicar el CAM-ICU. [[K4 s. 323]]' },
    { t: 'Si al día siguiente el paciente solo abre los ojos a la voz y no establece contacto visual, el registro de RASS indica una sedación más profunda que el día anterior.', d: true, n: 'Esta respuesta corresponde a −3, y el breve contacto visual del primer día correspondía a −2. [[K4 s. 323]]' },
    { t: 'Si el CAM-ICU se vuelve positivo, reevaluar el fármaco elegido para la sedación sistemática permite abordar un factor de riesgo modificable.', d: true, n: 'La exposición a benzodiazepinas es uno de los factores asociados al delirio. Se revisan la necesidad de sedación y sus alternativas. [[K4 s. 323]]' },
  ],
};

VERI.sorular['htp-14-1'] = {
  no: 1, kagit: 'Paper B · Medicina interna',
  kok: 'Se comparan los resultados de las pruebas de función pulmonar preoperatorias de dos pacientes. En el paciente X se registran un FEV₁ de 1,8 L y una FVC de 3,6 L. En el paciente Y (con cifoescoliosis avanzada) se registran un FEV₁ de 1,6 L y una FVC de 2,0 L.', kaynak: '[[K4 s. 338]]',
  onermeler: [
    { t: 'El cociente FEV₁/FVC del paciente X es del 50%, compatible con un patrón obstructivo.', d: true, n: 'El cociente es bajo (1,8 / 3,6 = 0,50, es decir, 50%). En las enfermedades obstructivas disminuye el cociente FEV₁/FVC. [[K4 s. 338]]' },
    { t: 'El cociente del paciente Y, del 80%, concuerda con el patrón restrictivo esperable en la cifoescoliosis.', d: true, n: 'La cifoescoliosis produce un patrón restrictivo; con 1,6 / 2,0 = 80%, el cociente no disminuye. [[K4 s. 338]]' },
    { t: 'En un paciente neumonectomizado sin otra enfermedad pulmonar también se espera un cociente FEV₁/FVC bajo, como en el paciente X.', d: false, n: 'La neumonectomía por sí sola reduce la capacidad pulmonar total y crea un cuadro restrictivo; no disminuye el cociente FEV₁/FVC. [[K4 s. 338]]' },
    { t: 'El cociente del paciente Y, por sí sola, indica que se ha medido la capacidad pulmonar total y se ha encontrado baja.', d: false, n: 'El FEV₁ y la FVC se obtienen mediante una espiración forzada. Aunque un cociente conservado es compatible con un patrón restrictivo, no permite conocer la capacidad pulmonar total. [[K4 s. 338]]' },
    { t: 'El asma y la EPOC están entre las enfermedades que pueden explicar el cociente bajo del paciente X.', d: true, n: 'En ambas enfermedades el cociente FEV₁/FVC disminuye por la limitación del flujo aéreo. [[K4 s. 338]]' },
  ],
};

VERI.sorular['htp-14-2'] = {
  no: 2, kagit: 'Paper B · Medicina interna',
  kok: 'En un paciente en diálisis por enfermedad renal terminal, el potasio sanguíneo es de 6,8 mmol/L. Se valoran el ECG preoperatorio y el riesgo de sangrado.', kaynak: '[[K4 s. 334]] [[K4 s. 345]]',
  onermeler: [
    { t: 'Una onda U marcada en un ECG anterior demuestra que el potasio elevado de hoy ya existía ese día.', d: false, n: 'La onda U se asocia más bien con el potasio bajo. Un solo registro antiguo no indica desde cuándo persiste la alteración electrolítica detectada hoy. [[K4 s. 334]]' },
    { t: 'La prolongación del intervalo PR, el ensanchamiento del QRS y los bloqueos de rama concuerdan con los efectos de la hiperpotasemia sobre la conducción.', d: true, n: 'El exceso de potasio enlentece la conducción auricular y ventricular y puede producir bloqueos de conducción de distinto grado. [[K4 s. 334]]' },
    { t: 'Aunque el recuento de plaquetas sea normal, la disfunción plaquetaria por uremia puede prolongar el tiempo de sangrado.', d: true, n: 'En la insuficiencia renal se alteran la adhesión y la agregación plaquetarias. [[K4 s. 345]]' },
    { t: 'En este paciente, la menor síntesis renal de vitamina D activa suele causar hipercalcemia.', d: false, n: 'La disminución de 1,25-dihidroxicolecalciferol produce hipocalcemia y esta, hiperparatiroidismo secundario. [[K4 s. 345]]' },
    { t: 'Si además hay diabetes, en este paciente la neuropatía autonómica y periférica es más frecuente y más grave.', d: true, n: 'En la enfermedad renal crónica la neuropatía es frecuente y empeora en presencia de diabetes. [[K4 s. 345]]' },
  ],
};

VERI.sorular['htp-14-3'] = {
  no: 3, kagit: 'Paper B · Medicina interna',
  kok: 'En urgencias, en un paciente con fibrilación auricular (FA) de inicio reciente de 72 horas de evolución se discuten la cardioversión y la elección del fármaco. El equipo también analiza cómo cambiaría la estrategia si el ECG mostrara preexcitación.', kaynak: '[[K4 s. 336]]',
  onermeler: [
    { t: 'En este paciente estable, si no se va a descartar el trombo auricular mediante imagen, una vía adecuada es la cardioversión programada tras tres semanas de anticoagulación terapéutica y después anticoagulación durante al menos cuatro semanas.', d: true, n: 'En un episodio de 72 horas, tanto el período previo como el posterior al procedimiento forman parte del plan de prevención de la tromboembolia. La necesidad de un tratamiento más prolongado se valora aparte. [[K4 s. 336]]' },
    { t: 'Si se detecta FA preexcitada, la digoxina o el verapamilo son la primera opción para reducir la frecuencia ventricular.', d: false, n: 'En la FA con WPW, la digoxina, el verapamilo y la adenosina están contraindicados porque pueden acelerar peligrosamente la respuesta ventricular. [[K4 s. 336]]' },
    { t: 'La estenosis mitral y los trastornos de la función tiroidea están entre las causas que deben investigarse en la FA de inicio reciente.', d: true, n: 'Las valvulopatías que dilatan la aurícula, así como el hipotiroidismo y el hipertiroidismo, pueden causar FA. [[K4 s. 336]]' },
    { t: 'En la FA con síndrome de WPW, la procainamida, un agente de clase Ia, no debe usarse nunca.', d: false, n: 'En la FA preexcitada hemodinámicamente estable, la procainamida es una opción. [[K4 s. 336]]' },
    { t: 'Si la cardioversión se realiza de urgencia, después del procedimiento no hace falta anticoagulación.', d: false, n: 'También en la cardioversión urgente se inicia la anticoagulación lo antes posible y se mantiene al menos 4 semanas. [[K4 s. 336]]' },
  ],
};

VERI.sorular['htp-14-4'] = {
  no: 4, kagit: 'Paper B · Medicina interna',
  kok: 'Se solicita una consulta de endocrinología para dos pacientes: uno con enfermedad de Addison recién diagnosticada y otro con diabetes de larga evolución (HbA1c 8,2%).', kaynak: '[[K4 s. 341]] [[K4 s. 343–344]]',
  onermeler: [
    { t: 'En la fase inicial de la enfermedad de Addison, que las pruebas rutinarias de urea y electrolitos salgan normales descarta el diagnóstico.', d: false, n: 'Al inicio de la destrucción progresiva de la glándula suprarrenal, los valores de los electrolitos de rutina pueden seguir siendo normales. Los signos se hacen evidentes cuando se ve afectado más del 90% de la glándula. [[K4 s. 343–344]]' },
    { t: 'Al discutir el efecto del fármaco de inducción sobre la reserva suprarrenal debe tenerse en cuenta que el etomidato suprime la síntesis de cortisol.', d: true, n: 'La supresión transitoria de la síntesis es importante para un paciente con insuficiencia suprarrenal previa. [[K4 s. 344]]' },
    { t: 'El resultado de HbA1c del segundo paciente indica que una isquemia miocárdica de nueva aparición durante la anestesia causará necesariamente dolor torácico.', d: false, n: 'La HbA1c no es un signo de isquemia. Si hay neuropatía autonómica diabética, la isquemia miocárdica puede cursar sin dolor. [[K4 s. 341]]' },
    { t: 'En un paciente diabético, la neuropatía autonómica puede causar tanto isquemia miocárdica silente como riesgo de aspiración por gastroparesia.', d: true, n: 'La disfunción autonómica causa isquemia sin dolor torácico y vaciamiento gástrico retrasado. [[K4 s. 341]]' },
    { t: 'En la enfermedad de Addison no compensada pueden encontrarse hiperpigmentación, hipotensión postural e hipermagnesemia.', d: true, n: 'Los hallazgos descritos son hipovolemia, hipotensión postural, hiperpigmentación, hiponatremia, hiperpotasemia e hipermagnesemia. [[K4 s. 344]]' },
  ],
};

VERI.sorular['htp-14-5'] = {
  no: 5, kagit: 'Paper B · Medicina interna',
  kok: 'A un paciente con porfiria aguda intermitente se le pasa al final del parte quirúrgico. En su crisis anterior, la debilidad del tobillo persistió una vez pasado el dolor abdominal. El equipo revisa el plan de ayuno y la exploración durante la recuperación anestésica.', kaynak: '[[K4 s. 343]]',
  onermeler: [
    { t: 'Como la restricción calórica puede desencadenar una crisis, el tiempo de ayuno preoperatorio debe reducirse al mínimo.', d: true, n: 'El ayuno favorece la crisis de porfiria aguda; son importantes una hidratación adecuada y el aporte de carbohidratos. [[K4 s. 343]]' },
    { t: 'El antecedente de debilidad en la crisis anterior es, esta vez, un motivo para restringir la ingesta de líquidos y carbohidratos.', d: false, n: 'El déficit calórico puede favorecer la crisis. Eliminar los desencadenantes y aportar líquidos y carbohidratos adecuados sirven al mismo fin. [[K4 s. 343]]' },
    { t: 'Durante la recuperación, es adecuado registrar la desaparición del dolor abdominal como prueba de que la exploración motora también ha vuelto a la normalidad.', d: false, n: 'El dolor y la paresia pueden mejorar a velocidades distintas. La fuerza motora debe explorarse por separado. [[K4 s. 343]]' },
    { t: 'Que figure sevoflurano en el registro anestésico no indica por sí solo que se haya elegido un agente inadecuado para la porfiria.', d: true, n: 'K4 cuenta el sevoflurano entre los agentes inhalatorios que pueden usarse en la porfiria aguda. [[K4 s. 343]]' },
    { t: 'Que nadie de su familia haya tenido una crisis de la misma gravedad descarta el diagnóstico hereditario de este paciente.', d: false, n: 'La porfiria aguda intermitente se hereda de forma autosómica dominante. La variabilidad de la expresión clínica puede dar cuadros distintos dentro de una familia. [[K4 s. 343]]' },
  ],
};

VERI.sorular['htp-15-1'] = {
  no: 1, kagit: 'Paper B · Medicina de urgencias',
  kok: 'En urgencias, un paciente con potasio sérico de 5,7 mmol/L presenta ondas T picudas en el ECG. El equipo valora los preparados de gluconato de calcio al 10% (2,3 mmol de Ca²⁺ en 10 mL) y de cloruro de calcio al 10% (6,8 mmol de Ca²⁺ en 10 mL), así como otros tratamientos.', kaynak: '[[K4 s. 371]]',
  onermeler: [
    { t: 'Para obtener una cantidad de calcio elemental similar a la que aportan 10 mL de cloruro de calcio al 10% se necesitan unos 30 mL de gluconato de calcio al 10%.', d: true, n: 'Como 6,8 / 2,3 ≈ 2,96, para aportar la misma cantidad de calcio se necesita aproximadamente el triple de volumen de gluconato de calcio. [[K4 s. 371]]' },
    { t: 'En este paciente, solo porque el valor analítico corresponda a una hiperpotasemia leve, puede pasarse por alto el nuevo cambio del ECG.', d: false, n: 'Las ondas T picudas sugieren afectación cardíaca. La valoración no puede limitarse a un intervalo numérico de potasio. [[K4 s. 371]]' },
    { t: 'Si se extrae el mismo volumen de ambos preparados, la jeringa de cloruro contiene aproximadamente el triple de calcio elemental.', d: true, n: 'A igual volumen, la relación entre las cantidades de calcio elemental es de 6,8/2,3. Que ambas etiquetas indiquen el mismo porcentaje no implica que contengan la misma cantidad de calcio elemental. [[K4 s. 371]]' },
    { t: 'Al convertir el volumen entre estas dos ampollas, también queda calculado cuántos mmol/L bajará el potasio sérico del paciente.', d: false, n: 'La conversión solo compara el calcio administrado. Los tratamientos que introducen el potasio en la célula o lo eliminan del organismo se planifican aparte. [[K4 s. 371]]' },
    { t: 'En la hiperpotasemia grave (potasio ≥6,5 mmol/L), además del salbutamol y del protocolo de insulina-glucosa puede añadirse ciclosilicato de sodio y circonio como captador oral de potasio.', d: true, n: 'Con potasio ≥6,5 mmol/L, entre los captadores orales que se añaden a la insulina-glucosa y al salbutamol se cuentan el ciclosilicato de sodio y circonio y el patiromer. [[K4 s. 371]]' },
  ],
};

VERI.sorular['htp-15-2'] = {
  no: 2, kagit: 'Paper B · Medicina de urgencias',
  kok: 'Un adulto de 60 kg ha tomado un total de 10 g de paracetamol en cuatro tomas separadas a lo largo de 12 horas. 8 horas después de la última dosis, las enzimas hepáticas en urgencias son normales.', kaynak: '[[K4 s. 359]]',
  onermeler: [
    { t: 'Que la ALT y la AST sean normales a las 8 horas descarta una lesión hepática clínicamente significativa.', d: false, n: 'Tras una sobredosis, las enzimas hepáticas habituales pueden permanecer normales durante las primeras 18 horas; en las mediciones posteriores se valora la evolución de ALT, AST e INR. [[K4 s. 359]]' },
    { t: 'Como la dosis total ingerida alcanza los 167 mg/kg, en la ingesta repetida está indicado el tratamiento con acetilcisteína.', d: true, n: '10.000 mg / 60 kg ≈ 167 mg/kg; con una ingesta repetida de ≥150 mg/kg en las últimas 24 horas debe administrarse acetilcisteína. [[K4 s. 359]]' },
    { t: 'En una ingesta repartida en varias dosis, el nomograma de tratamiento de toma única no es fiable.', d: true, n: 'El nomograma solo es válido para la sobredosis aguda en una única toma; no es fiable en ingestas repetidas o de preparados de liberación modificada. [[K4 s. 359]]' },
    { t: 'En la intoxicación por paracetamol, la insuficiencia renal aguda solo aparece cuando se desarrolla una insuficiencia hepática grave.', d: false, n: 'Por toxicidad tubular renal directa puede haber insuficiencia renal aguda aun sin lesión hepática. [[K4 s. 359]]' },
    { t: 'En este paciente, comunicar al laboratorio solo la hora de la última dosis hace utilizable el nomograma de toma única.', d: false, n: 'La hora de la última dosis no representa las dosis anteriores. Como no se cumple la suposición de toma única, situar un nivel en el nomograma puede inducir a error. [[K4 s. 359]]' },
  ],
};

VERI.sorular['htp-15-3'] = {
  no: 3, kagit: 'Paper B · Medicina de urgencias',
  kok: 'En el cambio de guardia se informa de que, en los ECG seriados de un paciente que ha tomado amitriptilina, la duración del QRS ha aumentado de 90 ms a 120 ms. Un segundo paciente presenta acúfenos, respiración rápida y un trastorno ácido-base. ¿Qué deducciones son correctas?', kaynak: '[[K4 s. 370]]',
  onermeler: [
    { t: 'El segundo ECG del primer paciente es más preocupante que el primer registro en cuanto a trastorno tóxico de la conducción.', d: true, n: 'Los tricíclicos inhiben los canales de sodio. Una duración superior a 100 ms señala riesgo de complicaciones neurológicas y cardíacas. [[K4 s. 370]]' },
    { t: 'Que en el segundo ECG del primer paciente se indique una duración de 120 ms demuestra que también se ha medido el QTc.', d: false, n: 'El QRS y el QT corregido son intervalos distintos. En la toxicidad por tricíclicos estas mediciones se valoran por separado. [[K4 s. 370]]' },
    { t: 'En el segundo paciente, la presencia de alcalosis respiratoria descarta la posibilidad de intoxicación por salicilatos si coexiste acidosis metabólica.', d: false, n: 'Los salicilatos también pueden causar acidosis metabólica junto con hiperventilación. Ambos trastornos pueden verse en el mismo cuadro. [[K4 s. 370]]' },
    { t: 'Las molestias auditivas y la taquipnea del segundo paciente pueden explicarse por una causa tóxica común.', d: true, n: 'En la toxicidad por salicilatos pueden aparecer juntos acúfenos e hiperventilación. [[K4 s. 370]]' },
    { t: 'Si en el segundo paciente se añade confusión de nueva aparición, es inadecuado atribuirla únicamente a la inquietud que producen los zumbidos de oídos.', d: true, n: 'En la toxicidad por salicilatos, el empeoramiento neurológico puede ser precursor de edema cerebral. [[K4 s. 370]]' },
  ],
};

VERI.sorular['htp-15-4'] = {
  no: 4, kagit: 'Paper B · Medicina de urgencias',
  kok: 'En un simulacro de parada traumática en embarazo avanzado, el equipo planifica a la vez las compresiones torácicas, la posición del útero y la preparación de la intervención en el lugar donde se encuentra la paciente.', kaynak: '[[K4 s. 376]]',
  onermeler: [
    { t: 'El objetivo de desplazar el útero manualmente a la izquierda es mantener el útero compresor en su sitio y girar únicamente los hombros de la madre.', d: false, n: 'La maniobra aleja el útero de los grandes vasos. Puede mantenerse la posición del tronco adecuada para las compresiones. [[K4 s. 376]]' },
    { t: 'Al planificar el lugar de la intervención torácica debe tenerse en cuenta la proximidad de los órganos abdominales por la elevación del diafragma.', d: true, n: 'En el embarazo cambian las relaciones anatómicas. K4 describe, para la intervención torácica lateral, un lugar más craneal que el habitual. [[K4 s. 376]]' },
    { t: 'Si el equipo de histerotomía está listo, trasladar a la paciente a otra unidad es una parte obligatoria de la preparación.', d: false, n: 'Si hay indicación, el equipo se prepara para intervenir en el lugar de la parada. El tiempo empleado en el traslado retrasa la intervención. [[K4 s. 376]]' },
    { t: 'En el embarazo, después de la semana 20, la compresión aortocava en decúbito supino puede alterar la hemodinámica.', d: true, n: 'A partir de la semana 20, el útero en crecimiento produce compresión aortocava. [[K4 s. 376]]' },
    { t: 'En este simulacro, el desplazamiento uterino va dirigido solo a la circulación del feto y no se espera efecto sobre el retorno venoso de la madre.', d: false, n: 'La menor compresión de los grandes vasos favorece la circulación de la madre. [[K4 s. 376]]' },
  ],
};

VERI.sorular['htp-15-5'] = {
  no: 5, kagit: 'Paper B · Medicina de urgencias',
  kok: 'En una sesión docente de urgencias se revisan dos actuaciones urgentes distintas: el seguimiento de un neumotórax espontáneo estable y la reanimación cardiopulmonar de un niño de 6 años (20 kg).', kaynak: '[[K4 s. 356]] [[K4 s. 372]]',
  onermeler: [
    { t: 'Que la saturación suba tras administrar oxígeno a un paciente hipoxémico con neumotórax no indica que el aire pleural haya desaparecido por completo.', d: true, n: 'La oxigenación puede mejorar mientras todavía hay aire pleural. La respuesta clínica y el tamaño del neumotórax se valoran por separado. [[K4 s. 356]]' },
    { t: 'Si en el tórax del niño de 6 años los parches del DEA para adultos se tocan entre sí, puede elegirse la colocación anteroposterior.', d: true, n: 'En menores de 8 años, como los parches pueden tocarse en la colocación anterolateral estándar, se coloca un parche en la cara anterior del tórax y otro en la espalda. [[K4 s. 372]]' },
    { t: 'Que en la radiografía se describa un neumotórax pequeño demuestra que una disnea intensa tiene necesariamente otra causa.', d: false, n: 'El tamaño radiográfico y la disnea no coinciden de forma exacta. Una radiografía hecha en bipedestación puede mostrar una cantidad de aire menor. [[K4 s. 356]]' },
    { t: 'En un niño con FV resistente a tres descargas, no debe administrarse nunca por vía intraósea amiodarona 100 mg (5 mg/kg).', d: false, n: 'La amiodarona a 5 mg/kg (máximo 300 mg) puede administrarse con seguridad por vía intraósea. [[K4 s. 372]]' },
    { t: 'Tras la recuperación de la circulación espontánea (RCE) en un niño, para evitar la hiperoxia el oxígeno administrado puede ajustarse para lograr una saturación del 94–98%.', d: true, n: 'Un nivel de oxígeno innecesariamente alto puede aumentar los radicales libres de oxígeno y desencadenar daño tisular por reperfusión. [[K4 s. 372]]' },
  ],
};

SAYFALAR['rehber/sorular/10'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 10 · Paper B',
  baslik: 'Anestesia general · preguntas de práctica',
  lede: 'Ponga a prueba sus conocimientos en cinco casos independientes sobre la puntuación de riesgo de NVPO, la dosis de dantroleno, la clasificación de la visión laringoscópica, el número de dibucaína y las decisiones sobre la reposición perioperatoria de factores de coagulación. [[K4 s. 194–217]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-10-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio de Part I</a> · <a href="#/sinav/part1">Formato del examen de Part I</a> · <a href="#/dersler/farmakoloji/12b">Relajantes musculares despolarizantes</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/11">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/11'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 11 · Paper B',
  baslik: 'Anestesia regional · preguntas de práctica',
  lede: 'Evalúe el cálculo de dosis del bloqueo intercostal, la profundidad en la ecografía lumbar, los intervalos de administración de HBPM, los límites de los bloqueos de las extremidades superior e inferior y las decisiones sobre anestesia neuroaxial en pacientes con enfermedades neurológicas. [[K4 s. 218–235]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-11-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio de Part I</a> · <a href="#/dersler/farmakoloji/11a">Anestésicos locales</a> · <a href="#/dersler/farmakoloji/24b">Heparinas y anticoagulantes</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/12">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/12'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 12 · Paper B',
  baslik: 'Anestesia especial · preguntas de práctica',
  lede: 'Tome decisiones en casos de hemorragia obstétrica y preeclampsia, arritmias pediátricas, la ventilación unipulmonar, la presión de perfusión en el traumatismo craneal y el tratamiento del dolor crónico. [[K4 s. 236–283]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-12-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio de Part I</a> · <a href="#/dersler/fizyoloji/82">Fisiología materna en el embarazo</a> · <a href="#/dersler/fizyoloji/84">Fisiología pediátrica</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/13">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/13'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 13 · Paper B',
  baslik: 'Cuidados intensivos · preguntas de práctica',
  lede: 'Repase los indicadores de destete del ventilador, la embolia pulmonar de alto riesgo, la cetoacidosis euglucémica, los requisitos para iniciar la nutrición y para diagnosticar la muerte encefálica y la valoración del delirio. [[K4 s. 284–327]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-13-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio de Part I</a> · <a href="#/sinav/part1">Formato del examen de Part I</a> · <a href="#/dersler/farmakoloji/25b">Atención perioperatoria de la diabetes</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/14">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/14'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 14 · Paper B',
  baslik: 'Medicina interna · preguntas de práctica',
  lede: 'Interprete los cocientes de la espirometría, los hallazgos de la enfermedad renal crónica y la hiperpotasemia, la fibrilación auricular con WPW, la enfermedad de Addison y el manejo de la porfiria aguda. [[K4 s. 328–347]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-14-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio de Part I</a> · <a href="#/dersler/farmakoloji/26a">Corticoesteroides</a> · <a href="#/dersler/fizyoloji/81">Glándulas endocrinas</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/15">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/15'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 15 · Paper B',
  baslik: 'Medicina de urgencias · preguntas de práctica',
  lede: 'Resuelva casos sobre la equivalencia de los preparados para la hiperpotasemia, la dosis de paracetamol en tomas sucesivas, los hallazgos de toxicología de urgencias, el traumatismo en la gestante y las prioridades de la reanimación pediátrica. [[K4 s. 348–378]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-15-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio de Part I</a> · <a href="#/sinav/part1">Formato del examen de Part I</a> · <a href="#/dersler/farmakoloji/10c">Paracetamol y AINE</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/16">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/20'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 20 · SOE',
  baslik: 'Anestesia general · práctica oral',
  lede: 'Justifique la decisión de extubación tras una laparoscopia y el plan anestésico de una paciente con un recuento plaquetario en descenso tras el parto. [[K4 s. 473–487]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-20-1">
<h3>Decisión de extubación en un paciente con mejoría de los parámetros respiratorios</h3>
<p><b>Pregunta inicial.</b> En el relevo tras una laparoscopia se informa de que la PaCO₂ ha vuelto a la normalidad. El paciente ya está en posición horizontal, pero tiene los párpados edematosos y, al desinflar el balón del tubo, no se oye una fuga de aire evidente. ¿Qué peso da a estos hallazgos en la decisión de extubar?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Sobre qué función informa la normalización de la PaCO₂?</li>
<li>¿Por qué en la intervención la oxigenación y la eliminación de CO₂ pueden haber requerido actuaciones distintas?</li>
<li>¿Cómo comunica al equipo que recibe al paciente el hallazgo de la prueba de fuga con el balón desinflado?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>La PaCO₂ refleja la ventilación. Durante la intervención puede haber sido necesario aumentar la ventilación minuto para eliminar el CO₂ absorbido. Una gasometría normalizada no demuestra la permeabilidad de la vía aérea superior. [[K4 s. 479–480]]</li>
<li>En posición de cabeza abajo, la compresión de las zonas basales del pulmón puede aumentar el cortocircuito. Si se piensa en atelectasia, además del oxígeno suplementario se valoran una PEEP adecuada y una maniobra de reclutamiento tolerada. [[K4 s. 479]]</li>
<li>El edema facial puede acompañarse de edema de la vía aérea. Que no se oiga la fuga con el balón desinflado alerta de un posible estrechamiento. Se reevalúan las condiciones para una extubación segura. [[K4 s. 480]]</li>
<li>En el relevo comunico de forma conjunta la posición, la evolución de la gasometría, el edema y la prueba de fuga. Indico un plan de vigilancia estrecha y de reevaluación de la vía aérea. [[K4 s. 479–480]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-20-2">
<h3>Cefalea de nueva aparición posparto y riesgo de sangrado</h3>
<p><b>Pregunta inicial.</b> En una paciente que espera la reparación del periné tras un parto vaginal, la cefalea va en aumento. La presión arterial está en el rango de hipertensión grave y las plaquetas han bajado respecto a la muestra anterior. La orden incluye anestesia espinal y un AINE postoperatorio. ¿Qué hallazgos cambian el plan?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Qué riesgo se pasa por alto si uno se conforma con el recuento previo de plaquetas?</li>
<li>¿Con qué tratamientos distintos aborda la presión arterial elevada y el riesgo de convulsiones?</li>
<li>¿Cómo transmite el plan de control del sangrado y de analgesia tras la reparación?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>La cefalea persistente y la hipertensión grave exigen una valoración urgente por posible preeclampsia posparto. Se monitoriza a la paciente y se canaliza una vía venosa y se controla la presión arterial. [[K4 s. 249]] [[K4 s. 481–483]]</li>
<li>Se valoran conjuntamente la tendencia de las plaquetas, el sangrado clínico, las pruebas hepáticas y la urgencia del procedimiento. Con un recuento en descenso no se pasa a la técnica espinal basándose en el resultado antiguo. [[K4 s. 480–483]]</li>
<li>Para la hipertensión grave se valoran labetalol o hidralazina IV. La finalidad del sulfato de magnesio aquí es prevenir las convulsiones. [[K4 s. 483]]</li>
<li>Como persisten la trombocitopenia y la tendencia al sangrado, se reevalúa la orden de AINE. Si el hígado está afectado, también se revisa la dosis de paracetamol. Se transmite el plan de vigilancia del sangrado y de la tensión arterial. [[K4 s. 483–484]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part2">Preparación del examen oral</a> · <a href="#/sinav/part2">Formato del examen de Part II</a> · <a href="#/dersler/fizyoloji/82">Fisiología materna en el embarazo</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/21">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/21'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 21 · SOE',
  baslik: 'Incidentes críticos · práctica oral',
  lede: 'Describa las medidas urgentes para administrar la emulsión lipídica según el peso en la toxicidad sistémica por anestésicos locales y para abordar el despertar intraoperatorio durante la TIVA con relajación muscular. [[K4 s. 488–511]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-21-1">
<h3>Sabor metálico y arritmia en un bloqueo del plexo braquial</h3>
<p><b>Pregunta inicial.</b> A un paciente de 70 kg se le realiza un bloqueo mientras está despierto, antes de una intervención de hombro. Al finalizar el bloqueo presenta acúfenos, sabor metálico en la boca y, a continuación, pérdida de conciencia con taquicardia regular de QRS ancho. Se palpa el pulso, pero la presión arterial cae con rapidez. ¿Qué intervenciones inicia simultáneamente?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>Para un paciente de 70 kg, ¿cómo calcula el volumen del primer bolo de emulsión lipídica al 20%, la velocidad de perfusión y la dosis máxima? ¿En qué condiciones repetiría el bolo?</li>
<li>Si la taquiarritmia persiste, ¿qué antiarrítmico elige en lugar de lidocaína?</li>
<li>Si se produce una parada cardíaca, ¿qué se espera en cuanto a la duración de la reanimación y a la monitorización en cuidados intensivos?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>Se detiene la inyección, se pide ayuda, se protege la vía aérea y se administra oxígeno, y si hace falta se controla la convulsión con una benzodiazepina. [[K4 s. 498–499]]</li>
<li>En la pauta de K4, la emulsión lipídica al 20% se administra en bolo de 1,5 mL/kg (105 mL) en 1 minuto; si la inestabilidad persiste, se dan como máximo 2 bolos adicionales con 5 minutos de intervalo. La perfusión inicial es de 15 mL/kg/h. Si la inestabilidad continúa a los cinco minutos, puede pasarse a 30 mL/kg/h; no se supera el tope total de 12 mL/kg (840 mL). [[K4 s. 499]]</li>
<li>En la taquicardia regular de complejo ancho con pulso que compromete la hemodinámica no se retrasa la cardioversión sincronizada. Si se necesita un antiarrítmico, se elige amiodarona. [[K4 s. 499]]</li>
<li>En la parada causada por anestésico local, como la recuperación de la circulación puede tardar más de 1 hora, puede ser necesaria una RCP prolongada. Al administrar lípidos se respeta el límite de dosis total; en cuidados intensivos se vigila la aparición de pancreatitis. [[K4 s. 499]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-21-2">
<h3>Sospecha de despertar intraoperatorio durante la TIVA en cirugía urgente por traumatismo</h3>
<p><b>Pregunta inicial.</b> En un paciente intervenido de urgencia por un traumatismo bajo anestesia intravenosa total (TIVA) con un relajante muscular, a mitad de la intervención se observan taquicardia inexplicable, hipertensión, sudoración y lagrimeo. Al día siguiente el paciente refiere haber oído las conversaciones quirúrgicas y no haber podido moverse. ¿Cómo debe ser el manejo, tanto intraoperatorio como postoperatorio?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Por qué la combinación de TIVA, relajante muscular y cirugía urgente por traumatismo aumenta el riesgo de despertar intraoperatorio?</li>
<li>¿Qué comprobaciones de equipos y qué monitorización de la profundidad usa para reducir el riesgo?</li>
<li>¿Cuáles son sus pasos tras la intervención: entrevista con el paciente, registro y derivación?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>Los principales factores de riesgo son la dosis baja de hipnótico por inestabilidad hemodinámica, el enmascaramiento de la respuesta de movimiento por el relajante muscular y las desconexiones de la bomba o de la línea de TIVA. [[K4 s. 505–506]]</li>
<li>Compruebo de inmediato la línea desde la bomba hasta la cánula y la permeabilidad de la vía venosa. Si se ha interrumpido el aporte, restablezco la administración del hipnótico por una vía fiable y ajusto la dosis a la circulación. La monitorización del EEG procesado ayuda en la valoración. [[K4 s. 506]]</li>
<li>Se escucha al paciente con empatía, se revisan el registro anestésico y el momento de administración de los fármacos para explicar los síntomas y se deja una anotación detallada en la historia. [[K4 s. 506–507]]</li>
<li>Se informa al jefe de servicio, al anestesiólogo responsable y al equipo de planta; se deriva al paciente a un seguimiento regular con un psicólogo o psiquiatra. [[K4 s. 507]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part2">Preparación del examen oral</a> · <a href="#/sinav/part2">Formato del examen de Part II</a> · <a href="#/dersler/farmakoloji/11a">Anestésicos locales</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/22">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/22'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 22 · SOE',
  baslik: 'Medicina intensiva · práctica oral',
  lede: 'Discuta el aumento de la presión intraabdominal y la oliguria en la pancreatitis y, a continuación, la elección de la diálisis en la lesión renal aguda de distintos cuadros clínicos. [[K4 s. 512–520]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-22-1">
<h3>Abdomen distendido y balance de líquidos en el relevo tras una pancreatitis</h3>
<p><b>Pregunta inicial.</b> En un paciente que ha recibido abundantes líquidos por una pancreatitis, la distensión abdominal aumenta y la diuresis disminuye. El líquido pleural es igual que en la exploración anterior y la necesidad de oxígeno no ha cambiado. El equipo propone un nuevo bolo de líquidos y un drenaje torácico. ¿Con qué datos reevalúa estas decisiones?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Qué medición solicita para el aumento de presión en el abdomen?</li>
<li>Al valorar la oliguria, ¿qué causa reversible comprueba a pie de cama?</li>
<li>Si en el seguimiento la PCR sigue alta, ¿cómo la usa junto con los hallazgos de la TC?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>Antes de volver a dar líquidos, valoro la circulación y el balance hídrico. La distensión abdominal junto con disfunción de órganos hace pensar en síndrome compartimental abdominal. Mido la presión intraabdominal. [[K4 s. 516–517]]</li>
<li>La obstrucción de la sonda puede causar una oliguria aparente. Compruebo el drenaje y, si hace falta, busco con ecografía una obstrucción en las vías urinarias altas. [[K4 s. 518–519]]</li>
<li>Un derrame pleural sin cambios que no compromete la respiración no es por sí solo motivo de drenaje. Lo vigilo junto con el trabajo respiratorio y la necesidad de oxígeno. [[K4 s. 516–517]]</li>
<li>La inflamación puede mantener alta la PCR. No considero un único resultado como prueba de infección. Junto con la evolución clínica y los valores seriados, si hay empeoramiento busco en la TC necrosis o colecciones. [[K4 s. 517–518]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-22-2">
<h3>Elección del reemplazo renal en dos casos distintos de LRA</h3>
<p><b>Pregunta inicial.</b> En cuidados intensivos, dos pacientes desarrollan lesión renal aguda. El paciente A está en shock séptico, con noradrenalina y una sobrecarga de líquidos marcada; el paciente B es hemodinámicamente estable, pero presenta acidosis metabólica grave por acumulación de metformina y un potasio de 7,1 mmol/L. ¿En qué difieren sus planes de tratamiento renal sustitutivo y de pruebas diagnósticas para ambos pacientes?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>En pacientes críticos con poca masa muscular, ¿por qué la creatinina por sí sola es insuficiente para seguir la gravedad?</li>
<li>¿En qué criterios analíticos y clínicos se basa la decisión de iniciar diálisis?</li>
<li>¿Cómo elige entre la terapia de reemplazo renal continua (TRRC) y la hemodiálisis intermitente (HDI) para cada uno de los pacientes A y B?</li>
<li>Para identificar las causas reversibles, ¿qué estudios de imagen y niveles de fármacos solicita primero?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>En pacientes con pérdida muscular, la creatinina sérica puede mostrar una gravedad menor de la real; orientan más la urea, el potasio y la acidosis metabólica de la gasometría. [[K4 s. 519]]</li>
<li>En la decisión urgente se valoran en conjunto la gravedad de la hiperpotasemia y de la acidosis, la respuesta al tratamiento y la sobrecarga clínica de líquidos. [[K4 s. 518]] [[K4 s. 519]]</li>
<li>En el paciente A es adecuada la TRRC por el manejo continuo de líquidos y el menor riesgo de hipotensión; en el paciente B se prefiere al principio la hemodiálisis intermitente, para corregir con rapidez la hiperpotasemia grave y eliminar la metformina. [[K4 s. 519]]</li>
<li>Para descartar una uropatía obstructiva se solicitan una ecografía renal, si hace falta una TC y, si se usaron, los niveles plasmáticos de vancomicina o aminoglucósidos. [[K4 s. 519]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part2">Preparación del examen oral</a> · <a href="#/sinav/part2">Formato del examen de Part II</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/23">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/23'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 23 · SOE',
  baslik: 'Interpretación de imágenes · práctica oral',
  lede: 'Interprete los hallazgos de la radiografía y la TC en la neumonía y, tras un ictus cerebeloso, la RM seriada y los informes de ecocardiografía antiguos junto con el cambio clínico. [[K4 s. 521–536]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-23-1">
<h3>Opacidad unilateral en la radiografía, líquido tabicado en la TC</h3>
<p><b>Pregunta inicial.</b> En la radiografía portátil de un paciente en tratamiento por neumonía hay una opacidad basal derecha. La primera interpretación es atelectasia. En la TC hecha mientras persiste la fiebre se describe líquido tabicado entre las hojas pleurales derechas. Al combinar los hallazgos, ¿cómo cambia su decisión de seguimiento solo con fisioterapia respiratoria?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Qué hallazgo del mediastino respalda en la radiografía la pérdida de volumen?</li>
<li>¿Cómo confirma la localización y el lado de la colección en la TC?</li>
<li>¿Cómo influye en el tratamiento que el líquido pleural infectado esté tabicado?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>En la radiografía examino por orden la tráquea, el mediastino y los campos pulmonares. Que el mediastino esté desplazado hacia el lado opaco respalda la pérdida de volumen. [[K4 s. 339]] [[K4 s. 526]]</li>
<li>En la TC axial compruebo la marca de lateralidad y comparo los dos hemitórax. Ver líquido entre las hojas pleurales engrosadas sitúa la colección en el espacio pleural. [[K4 s. 530]]</li>
<li>Con fiebre y neumonía, este aspecto hace pensar en empiema. Aunque pueda coexistir atelectasia, esta por sí sola no explica la colección pleural. [[K4 s. 530–532]]</li>
<li>Ajusto el tratamiento antibiótico según la microbiología. Si el líquido infectado está tabicado, planifico la vía de drenaje mediante técnicas de imagen y valoro qué compartimentos se vacían. [[K4 s. 532]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-23-2">
<h3>Límites de dos informes de imagen en el relevo</h3>
<p><b>Pregunta inicial.</b> El paciente transferido a cuidados intensivos ha sufrido recientemente un ictus cerebeloso. En el primer informe de RM el cuarto ventrículo estaba abierto; en el último, está estrechado por el edema adyacente. Ahora su nivel de conciencia empeora. En la nota de relevo se menciona además un pequeño derrame pericárdico en una ecocardiografía previa. ¿Qué cambio investiga con urgencia?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>En la RM seriada, ¿qué espacios de líquido compara?</li>
<li>Al comparar los cortes estándar T1 y T2, ¿cómo usa la señal del LCR?</li>
<li>A partir de una imagen de un ecocardiograma previo, ¿qué conclusión sobre la circulación actual no puede sacar?</li>
</ol>
<details><summary>Puntos de la respuesta esperada</summary>
<ul class="iskelet">
<li>El nuevo estrechamiento del cuarto ventrículo puede obstruir el flujo del LCR. Con el empeoramiento de la conciencia, se requiere una valoración urgente de hidrocefalia obstructiva. [[K4 s. 533]]</li>
<li>Comparo la anchura de los ventrículos con el estudio previo. Si se ha desarrollado hidrocefalia, comento con neurocirugía la necesidad de drenaje ventricular. [[K4 s. 533]]</li>
<li>En el corte T2 estándar el LCR es brillante y en el T1 es oscuro. No interpreto por sí sola la diferencia de brillo entre secuencias distintas como aumento del edema. [[K4 s. 532]]</li>
<li>En el corte apical antiguo puede describirse el líquido y si hay compresión de cavidades. El pequeño derrame de ese registro ni demuestra ni descarta el taponamiento actual. Se necesitan una valoración clínica y una ecocardiografía actualizadas. [[K4 s. 534–535]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el Atlas</h2>
<p><a href="#/hazirlik/part2">Preparación del examen oral</a> · <a href="#/sinav/part2">Formato del examen de Part II</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a></p></section>`,
};
