/* Kitap rehberi (K4: How to Pass the EDAIC, OUP 2023). Metinler bu atlas için kendi cümlelerimizle yazılır;
   kitabın metni, soruları ve model yanıtları aktarılmaz. Sayfa numaraları kitabın PDF sürümünün fiziksel sayfalarıdır.
   Deneme soruları (VERI.sorular['htp-…']) bu atlas için yazılmıştır; kitaptaki hiçbir sorunun kökü ya da önermesi kullanılmaz. */
VERI.sorular = VERI.sorular || {};
VERI.rehber = {
  bolumler: [
    { no: 1, ad: 'Introducción', kisim: 1, kagit: 'Introducción', s: 23, son: 25, rota: 'sinav/genel',
      ozet: 'Presenta la necesidad formativa de la que nace el diploma y las herramientas que los candidatos pueden usar al preparar el examen escrito. [[K4 s. 23–25]]',
      odak: ['Un objetivo formativo común en Europa [[K4 s. 23–24]]', 'Objetivos del diploma [[K4 s. 25]]', 'Evaluación en línea (OLA) [[K4 s. 25]]'] },
    { no: 2, ad: 'Estructura del examen EDAIC (Part I y II)', kisim: 1, kagit: 'Introducción', s: 26, son: 30, rota: 'sinav/part1',
      ozet: 'Parte de la distribución de temas de las sesiones escritas y pasa al funcionamiento del examen oral y a la forma de evaluar. [[K4 s. 26–30]]',
      odak: ['Alcance de las ciencias básicas [[K4 s. 26–27]]', 'Distribución de los temas clínicos [[K4 s. 27–28]]', 'Puntuación en el oral [[K4 s. 30]]'] },
    { no: 3, ad: '¿Cómo se responden las preguntas de opción múltiple (MCQ)?', kisim: 1, kagit: 'Part I', s: 31, son: 40, rota: 'hazirlik/part1',
      ozet: 'Compara los distintos formatos de prueba. Con ejemplos, aborda cómo leer el enunciado de una MTF y cómo completar las respuestas en varias rondas. [[K4 s. 31–40]]',
      odak: ['Afirmaciones independientes [[K4 s. 32]]', 'Supuestos de la pregunta [[K4 s. 34]]', 'Segunda lectura [[K4 s. 37–38]]'] },
    { no: 4, ad: '¿Cómo se supera el Part II?', kisim: 1, kagit: 'Part II', s: 41, son: 51, rota: 'hazirlik/part2',
      ozet: 'Explica qué se espera del candidato en cada una de las sesiones orales. Propone cómo ensayar cada etapa, desde la toma de notas durante la preparación hasta el final del examen oral. [[K4 s. 41–51]]',
      odak: ['Preparación del gráfico [[K4 s. 43]]', 'Ensayo en pareja [[K4 s. 46–47]]', 'Actitud imparcial del examinador [[K4 s. 50]]'] },
    { no: 5, ad: 'Fisiología', kisim: 2, kagit: 'Paper A', s: 54, son: 103, rota: 'dersler/fizyoloji',
      ozet: 'Las 45 preguntas MTF van desde la función individual de los órganos hasta la adaptación en el embarazo. Tras las preguntas se incluyen las justificaciones. [[K4 s. 54–103]]',
      odak: ['Control de la respiración [[K4 s. 54–55]]', 'Ciclo cardíaco [[K4 s. 58–59]]', 'Fisiología del embarazo [[K4 s. 64]]'] },
    { no: 6, ad: 'Farmacología', kisim: 2, kagit: 'Paper A', s: 104, son: 137, rota: 'dersler/farmakoloji',
      ozet: 'Las 45 preguntas MTF abordan los anestésicos, los fármacos cardiovasculares y los utilizados para tratar enfermedades concomitantes. [[K4 s. 104–137]]',
      odak: ['Agentes vasoactivos [[K4 s. 104–106]]', 'Bloqueo neuromuscular y reversión [[K4 s. 108–109]]', 'Diuréticos [[K4 s. 112]]'] },
    { no: 7, ad: 'Anatomía', kisim: 2, kagit: 'Paper A', s: 138, son: 151, rota: null,
      ozet: 'Las 10 preguntas MTF evalúan las vías nerviosas, las relaciones de vecindad de las regiones corporales y la vascularización de los órganos. [[K4 s. 138–151]]',
      odak: ['Transmisión del dolor en la médula espinal [[K4 s. 138]]', 'Nervios de la laringe [[K4 s. 139]]', 'Vasos y nervios del muslo [[K4 s. 140–141]]'] },
    { no: 8, ad: 'Física', kisim: 2, kagit: 'Paper A', s: 152, son: 181, rota: null,
      ozet: 'Las 25 preguntas MTF pasan del comportamiento de los gases al equipamiento del quirófano. También se incluyen los instrumentos de medida y la seguridad eléctrica. [[K4 s. 152–181]]',
      odak: ['Flujo en un tubo [[K4 s. 153]]', 'Vaporizadores [[K4 s. 155]]', 'Protección eléctrica [[K4 s. 156–157]]'] },
    { no: 9, ad: 'Estadística', kisim: 2, kagit: 'Paper A', s: 182, son: 191, rota: null,
      ozet: 'Las 10 preguntas MTF relacionan la descripción de los datos, el diseño de la investigación y la inferencia estadística. [[K4 s. 182–191]]',
      odak: ['Medidas de dispersión [[K4 s. 182]]', 'Enmascaramiento [[K4 s. 183]]', 'Interpretación de los resultados de las pruebas [[K4 s. 184–185]]'] },
    { no: 10, ad: 'Anestesia general', kisim: 3, kagit: 'Paper B', s: 194, son: 217, rota: null,
      ozet: 'Las 25 preguntas MTF abordan conjuntamente la valoración preoperatoria, la monitorización anestésica y las complicaciones perioperatorias. [[K4 s. 194–217]]',
      odak: ['Valoración de la vía aérea [[K4 s. 194]]', 'Capnografía [[K4 s. 198]]', 'Manejo de la hemorragia perioperatoria [[K4 s. 201]]'] },
    { no: 11, ad: 'Anestesia regional', kisim: 3, kagit: 'Paper B', s: 218, son: 235, rota: null,
      ozet: 'Las 15 preguntas MTF tratan las técnicas periféricas y neuroaxiales, la anatomía de la zona de intervención y los riesgos propios de cada paciente. [[K4 s. 218–235]]',
      odak: ['Analgesia en cirugía articular [[K4 s. 218]]', 'Ecografía lumbar [[K4 s. 220]]', 'Bloqueos del miembro superior [[K4 s. 222]]'] },
    { no: 12, ad: 'Anestesia especial', kisim: 3, kagit: 'Paper B', s: 236, son: 283, rota: null,
      ozet: 'Las 30 preguntas MTF abarcan distintas especialidades quirúrgicas, la anestesia obstétrica y pediátrica, y el dolor crónico. [[K4 s. 236–283]]',
      odak: ['Problemas periparto [[K4 s. 236–237]]', 'Aislamiento pulmonar [[K4 s. 239–240]]', 'Dolor neuropático [[K4 s. 244–245]]'] },
    { no: 13, ad: 'Cuidados intensivos', kisim: 3, kagit: 'Paper B', s: 284, son: 327, rota: null,
      ozet: 'Las 22 preguntas MTF discuten la valoración del paciente crítico, desde el deterioro postoperatorio hasta los problemas multiorgánicos. [[K4 s. 284–327]]',
      odak: ['Tipos de shock [[K4 s. 285–286]]', 'Destete del ventilador [[K4 s. 289]]', 'Nutrición y delirium [[K4 s. 291–292]]'] },
    { no: 14, ad: 'Medicina interna', kisim: 3, kagit: 'Paper B', s: 328, son: 347, rota: null,
      ozet: 'Las 15 preguntas MTF relacionan las enfermedades concomitantes con la anamnesis, el laboratorio, el ECG y las pruebas respiratorias. [[K4 s. 328–347]]',
      odak: ['Electrolitos y ECG [[K4 s. 328]]', 'Pruebas de función respiratoria [[K4 s. 329]]', 'Enfermedades suprarrenales y renales [[K4 s. 331]]'] },
    { no: 15, ad: 'Medicina de urgencias', kisim: 3, kagit: 'Paper B', s: 348, son: 378, rota: null,
      ozet: 'Las 20 preguntas MTF tratan el diagnóstico y la atención inicial de los pacientes con cuadros agudos. También hay grupos de preguntas sobre traumatismos e intoxicaciones. [[K4 s. 348–378]]',
      odak: ['Dolor torácico [[K4 s. 348–349]]', 'Urgencias toxicológicas [[K4 s. 351–352]]', 'Trauma en la gestante [[K4 s. 354]]'] },
    { no: 16, ad: 'Fisiología aplicada', kisim: 4, kagit: 'SOE', s: 381, son: 397, rota: 'dersler/fizyoloji',
      ozet: 'Cinco series de preguntas orales giran en torno al transporte de oxígeno, el cerebro, el pulmón, el riñón y el equilibrio del calcio. [[K4 s. 381–397]]',
      odak: ['Curvas de la hemoglobina [[K4 s. 381]]', 'Intercambio gaseoso [[K4 s. 382]]', 'Equilibrio del calcio [[K4 s. 383]]'] },
    { no: 17, ad: 'Farmacología aplicada', kisim: 4, kagit: 'SOE', s: 398, son: 423, rota: 'dersler/farmakoloji',
      ozet: 'Cinco series SOE relacionan la acción molecular de los fármacos con su uso clínico. El comportamiento de los receptores y la elección del anestésico se tratan en series separadas. [[K4 s. 398–423]]',
      odak: ['Propiedades de los anestésicos locales [[K4 s. 398]]', 'Gráficos dosis-respuesta [[K4 s. 399]]', 'Relajantes musculares [[K4 s. 401]]'] },
    { no: 18, ad: 'Anatomía aplicada', kisim: 4, kagit: 'SOE', s: 424, son: 449, rota: null,
      ozet: 'En cinco series orales se practica cómo describir la estructura anatómica y explicar las relaciones de vecindad que se encuentran durante la intervención. [[K4 s. 424–449]]',
      odak: ['Laringe [[K4 s. 424]]', 'Pared abdominal [[K4 s. 425]]', 'Plexo lumbar [[K4 s. 426]]'] },
    { no: 19, ad: 'Mediciones clínicas', kisim: 4, kagit: 'SOE', s: 450, son: 472, rota: null,
      ozet: 'Cinco series SOE invitan a analizar qué señal detecta el monitor y en qué casos el resultado puede inducir a error. También abordan los métodos de imagen. [[K4 s. 450–472]]',
      odak: ['Oximetría [[K4 s. 450]]', 'Medición de la presión arterial [[K4 s. 451]]', 'Monitorización del bloqueo neuromuscular [[K4 s. 452]]'] },
    { no: 20, ad: 'Anestesia general', kisim: 4, kagit: 'SOE', s: 473, son: 487, rota: null,
      ozet: 'Cada una de las tres historias clínicas se aborda en dos fases. Seis series de preguntas orales piden al candidato que primero valore al paciente y después defienda el plan anestésico y de monitorización. [[K4 s. 473–487]]',
      odak: ['Monitorización en cirugía robótica [[K4 s. 474]]', 'Valoración obstétrica [[K4 s. 475]]', 'Cirugía urgente en el niño [[K4 s. 476]]'] },
    { no: 21, ad: 'Incidentes críticos', kisim: 4, kagit: 'SOE', s: 488, son: 511, rota: null,
      ozet: 'Las series de preguntas orales sobre cinco incidentes abordan cómo redefinir las prioridades a medida que llega nueva información y cómo tomar decisiones en equipo. [[K4 s. 488–511]]',
      odak: ['Problema respiratorio durante la cirugía [[K4 s. 489]]', 'Alteración del nivel de conciencia [[K4 s. 490]]', 'Despertar intraoperatorio [[K4 s. 492]]'] },
    { no: 22, ad: 'Medicina intensiva', kisim: 4, kagit: 'SOE', s: 512, son: 520, rota: null,
      ozet: 'Las cinco series orales se reparten en tres temas clínicos. La insuficiencia respiratoria y la pancreatitis se abordan en dos fases. La última serie se centra en el soporte renal. [[K4 s. 512–520]]',
      odak: ['Ventilación en el SDRA [[K4 s. 512]]', 'Evolución de la pancreatitis [[K4 s. 513]]', 'Reemplazo renal [[K4 s. 513]]'] },
    { no: 23, ad: 'Interpretación de imágenes', kisim: 4, kagit: 'SOE', s: 521, son: 536, rota: null,
      ozet: 'En las series de preguntas orales basadas en cinco imágenes se pasa de describir los hallazgos a discutir su significado clínico. [[K4 s. 521–536]]',
      odak: ['Radiografía de tórax [[K4 s. 521–522]]', 'Imagen seccional [[K4 s. 523–524]]', 'Ecocardiografía [[K4 s. 524–525]]'] },
  ],
};

VERI.sorular['htp-1'] = {
  no: 1, kagit: 'Paper A · Fisiología',
  kok: 'En una hora se recogen 90 mL de orina. La concentración de la sustancia X en la orina es de 40 mg/L y, durante el mismo tiempo, su concentración en el plasma es de 2 mg/L.', kaynak: '[[K4 s. 393–394]]',
  onermeler: [
    { t: 'La tasa de excreción urinaria de X es de 3,6 mg/h.', d: true, n: 'La masa excretada en una hora se obtiene con 0,09 L × 40 mg/L. [[K4 s. 393]]' },
    { t: 'Para calcular el aclaramiento debe usarse un flujo urinario de 90 mL/min.', d: false, n: 'El tiempo de recogida es de 60 minutos. El volumen por minuto es de 1,5 mL. [[K4 s. 393]]' },
    { t: 'Estas mediciones dan para X un aclaramiento de 30 mL/min.', d: true, n: 'El volumen urinario por minuto se multiplica por 20, el cociente de concentraciones orina/plasma. [[K4 s. 393]]' },
    { t: 'No es necesario medir la concentración plasmática.', d: false, n: 'Para pasar de la masa excretada al volumen de plasma depurado se necesita la concentración en el plasma. [[K4 s. 393]]' },
    { t: 'Este resultado, por sí solo, da la tasa de filtración glomerular del paciente.', d: false, n: 'Se desconoce el transporte de X en los túbulos. La reabsorción y la secreción pueden hacer que el aclaramiento difiera de la filtración. [[K4 s. 393–394]]' },
  ],
};

VERI.sorular['htp-2'] = {
  no: 2, kagit: 'Paper A · Farmacología',
  kok: 'En el mismo tejido, X e Y estimulan el mismo receptor. Con ocupación completa de los receptores, la respuesta es de 80 unidades con X y de 32 con Y. La respuesta máxima alcanzable en este sistema es de 80 unidades.', kaynak: '[[K4 s. 405–408]]',
  onermeler: [
    { t: 'El efecto máximo de Y en este experimento es el 60% del de X.', d: false, n: 'El cociente 32/80 es 0,40. [[K4 s. 405–406]]' },
    { t: 'En este tejido, Y se comporta como un agonista parcial.', d: true, n: 'Incluso con todos los receptores ocupados, Y solo produce una parte de la respuesta que el tejido puede dar. [[K4 s. 405–406]]' },
    { t: 'De los dos valores máximos se deduce que X se une al receptor con más fuerza.', d: false, n: 'Para medir la afinidad, que indica la fuerza de unión, no basta con la magnitud del efecto. [[K4 s. 405]]' },
    { t: 'No cabe esperar llegar a 80 unidades aumentando la concentración de Y.', d: true, n: 'Cuando la ocupación del receptor ya es completa, el límite lo marca el efecto máximo que Y puede producir. [[K4 s. 408]]' },
    { t: 'El efecto de Y equivale a la respuesta que produciría por sí solo un antagonista neutro.', d: false, n: 'Y estimula el receptor. El antagonista neutro no tiene efecto estimulante propio. [[K4 s. 405]]' },
  ],
};

VERI.sorular['htp-3'] = {
  no: 3, kagit: 'Paper A · Anatomía',
  kok: 'Una pantalla de formación muestra un corte transversal de la ingle. El corte se sitúa justo por debajo del ligamento inguinal. El borde izquierdo de la pantalla corresponde al lado medial del paciente. En la anatomía típica, la marca central señala la arteria femoral.', kaynak: '[[K4 s. 150]]',
  onermeler: [
    { t: 'El vaso contiguo a la izquierda de la arteria concuerda con la vena femoral.', d: true, n: 'A este nivel la vena queda medial, por lo que aparece a la izquierda de la pantalla. [[K4 s. 150]]' },
    { t: 'Para localizar el nervio femoral se avanza desde la arteria hacia la izquierda.', d: false, n: 'El nervio queda lateral a la arteria. En la orientación de pantalla dada, ese lado es la derecha. [[K4 s. 150]]' },
    { t: 'Si se traza el límite externo de la vaina femoral, el nervio también queda dentro de la línea.', d: false, n: 'La vaina rodea los vasos proximales. El nervio discurre por fuera de la vaina. [[K4 s. 150]]' },
    { t: 'Si la imagen se refleja horizontalmente, el nervio femoral aparece a la izquierda de la arteria.', d: true, n: 'El reflejo intercambia la derecha y la izquierda de la pantalla, pero se conserva la relación lateral del nervio. [[K4 s. 150]]' },
    { t: 'En un corte tomado más distalmente en el muslo, buscar la vena en las mismas coordenadas de pantalla puede inducir a error.', d: true, n: 'Hacia el vértice del triángulo cambia la relación de la vena con la arteria y la vena pasa a situarse detrás. [[K4 s. 150]]' },
  ],
};

VERI.sorular['htp-4'] = {
  no: 4, kagit: 'Paper A · Física',
  kok: 'En un banco de pruebas, el mismo líquido circula en régimen laminar estacionario por dos tubos cilíndricos rígidos. El tubo P mide 12 cm y el tubo R, 36 cm. Los radios internos son iguales. Al principio, la diferencia de presión entre los extremos es la misma en ambos.', kaynak: '[[K4 s. 163]]',
  onermeler: [
    { t: 'El caudal en R es el triple que en P.', d: false, n: 'Cuando la longitud se triplica, la misma diferencia de presión solo genera un tercio del caudal. [[K4 s. 163]]' },
    { t: 'Si por P pasan 9 mL/s, por R pasan 3 mL/s.', d: true, n: 'Con el mismo radio y la misma viscosidad, el cociente de caudales es inverso al cociente de longitudes. [[K4 s. 163]]' },
    { t: 'Triplicar la diferencia de presión en R iguala los dos caudales.', d: true, n: 'El aumento de la diferencia de presión compensa la resistencia triple del tubo largo. [[K4 s. 163]]' },
    { t: 'Si se mantiene la longitud de R y se aumenta su radio un 10%, su resistencia también aumenta un 10%.', d: false, n: 'La resistencia varía en sentido inverso a la cuarta potencia del radio. [[K4 s. 163]]' },
    { t: 'Si se conectan los tubos P y R originales en serie, con la misma diferencia total de presión el caudal es la cuarta parte del medido con P solo.', d: true, n: 'La longitud total de la línea en serie, de diámetro uniforme, es de 48 cm. Es cuatro veces la longitud de P. [[K4 s. 163]]' },
  ],
};

VERI.sorular['htp-5'] = {
  no: 5, kagit: 'Paper A · Estadística',
  kok: 'En un estudio, la media de 36 mediciones independientes entre sí es de 70 ms y la desviación estándar muestral es de 12 ms. El equipo mostrará en el gráfico un error estándar de la media.', kaynak: '[[K4 s. 187]]',
  onermeler: [
    { t: 'La barra de error se extiende 2 ms a cada lado de la media.', d: true, n: '12 ms se dividen entre 6, la raíz cuadrada de 36. [[K4 s. 187]]' },
    { t: 'El intervalo de 68–72 ms abarca aproximadamente el 95% de las mediciones individuales.', d: false, n: 'Esta barra expresa la incertidumbre de la media. No indica qué proporción de las mediciones individuales queda abarcada. [[K4 s. 187]]' },
    { t: 'Si el número de mediciones independientes aumenta a 144 y la desviación estándar no cambia, el nuevo error estándar es de 1 ms.', d: true, n: 'La raíz cuadrada del tamaño de la muestra, que figura en el denominador, aumenta a 12. [[K4 s. 187]]' },
    { t: 'Sumar 5 ms a todas las mediciones ensancha la primera barra de error.', d: false, n: 'Sumar una constante desplaza la media. La dispersión y el tamaño muestral no cambian. [[K4 s. 187]]' },
    { t: 'Si se hubiera elegido la desviación estándar en el gráfico, la primera barra se habría extendido 6 ms a cada lado de la media.', d: false, n: 'Si se usa directamente la desviación estándar, se muestran 12 ms a cada lado de la media. [[K4 s. 187]]' },
  ],
};

VERI.sorular['htp-6'] = {
  no: 6, kagit: 'Paper B · Anestesia general',
  kok: 'Con motivo de un cambio de equipos, se prueban dos capnógrafos. K aspira el gas por una línea fina hasta un analizador distante. El cabezal de medición de L está en el circuito respiratorio. A ambos se conecta el mismo pulmón de prueba, al que se suministra CO₂.', kaynak: '[[K4 s. 465]]',
  onermeler: [
    { t: 'En K, si la línea de muestreo se acoda, la curva de CO₂ puede desaparecer mientras se ventila el pulmón de prueba.', d: true, n: 'Si el gas no llega al analizador, se interrumpe el flujo de la muestra. [[K4 s. 465]]' },
    { t: 'En K, el tiempo de transporte de la muestra es independiente de la velocidad a la que se aspira el gas desde el origen.', d: false, n: 'Para un volumen dado de la línea de muestreo, el tiempo de transporte depende del caudal de la muestra. [[K4 s. 465]]' },
    { t: 'Para generar señal en L hay que aspirar el gas por una manguera aparte, como en K.', d: false, n: 'L mide el CO₂ en la corriente principal. El cabezal óptico analiza el gas dentro del circuito. [[K4 s. 465]]' },
    { t: 'La desaparición de la curva en K no basta por sí sola para concluir que el circuito respiratorio principal se haya desconectado.', d: true, n: 'El agua o una obstrucción en la línea de muestreo también pueden alterar la señal. [[K4 s. 465]]' },
    { t: 'La suciedad en la ventana óptica de L puede explicar la diferencia entre los resultados de los dos equipos.', d: true, n: 'La suciedad en la ventana afecta a la detección de la luz que atraviesa el gas. [[K4 s. 465]]' },
  ],
};

VERI.sorular['htp-7'] = {
  no: 7, kagit: 'Paper B · Anestesia regional',
  kok: 'En una sesión de formación sobre bloqueos se preparan dos jeringas sin la participación de pacientes. La A contiene 8 mL de bupivacaína al 0,25% y la B, 3 mL al 0,5%. Las etiquetas indican el porcentaje masa/volumen.', kaynak: '[[K4 s. 487]]',
  onermeler: [
    { t: 'A contiene 2 mg de fármaco.', d: false, n: 'Cada mL contiene 2,5 mg. Ocho mL contienen 20 mg en total. [[K4 s. 487]]' },
    { t: 'B, pese a tener una concentración más alta que A, contiene menos fármaco.', d: true, n: 'B contiene 3 × 5 = 15 mg y A, 20 mg. [[K4 s. 487]]' },
    { t: 'Si se reúnen en un recipiente, la masa total es de 35 mg.', d: true, n: 'La mezcla contiene juntos los 20 mg y los 15 mg iniciales. [[K4 s. 487]]' },
    { t: 'Al añadir a A 8 mL de diluyente sin fármaco, el fármaco total que contiene baja a 10 mg.', d: false, n: 'El diluyente aumenta el volumen. Si no hay pérdidas, la masa de fármaco sigue siendo de 20 mg. [[K4 s. 487]]' },
    { t: '1 mL tomado de B y 2 mL tomados de A contienen la misma masa de fármaco.', d: true, n: 'En ambas muestras, el producto de la concentración por el volumen es de 5 mg. [[K4 s. 487]]' },
  ],
};

VERI.sorular['htp-8'] = {
  no: 8, kagit: 'Paper B · Anestesia especial',
  kok: 'En un ensayo de cirugía torácica se demuestra con un modelo la ventilación unipulmonar. No llega gas al pulmón derecho. Al principio, el 30% del flujo sanguíneo pulmonar total va al lado derecho y el intercambio gaseoso en el pulmón izquierdo es normal.', kaynak: '[[K4 s. 390–392]]',
  onermeler: [
    { t: 'En el modelo, la sangre procedente del pulmón derecho se incorpora a la mezcla arterial sin oxigenarse.', d: true, n: 'Si en una región con ventilación nula persiste la perfusión, la sangre no puede tomar oxígeno del gas alveolar. [[K4 s. 390–391]]' },
    { t: 'Es adecuado denominar espacio muerto alveolar a esta situación del pulmón derecho.', d: false, n: 'En el espacio muerto, a la zona a la que llega el gas no llega suficiente sangre. Aquí lo interrumpido es el flujo de aire. [[K4 s. 391]]' },
    { t: 'Si la proporción que va al lado derecho baja al 10%, la fracción de shunt del modelo disminuye 20 puntos porcentuales.', d: true, n: 'El flujo del lado no ventilado ha bajado del 30% al 10% del total. [[K4 s. 391]]' },
    { t: 'La vasoconstricción hipóxica en el lado derecho dirige la sangre sobre todo hacia el lado no ventilado.', d: false, n: 'El aumento de la resistencia local dirige el flujo hacia el lado que recibe gas. [[K4 s. 392]]' },
    { t: 'Conocer la proporción de sangre que va al lado derecho basta por sí solo para calcular el contenido de oxígeno de la mezcla.', d: false, n: 'Para calcular la mezcla también se necesita el contenido de oxígeno de la sangre de ambos lados. [[K4 s. 391]]' },
  ],
};

VERI.sorular['htp-9'] = {
  no: 9, kagit: 'Paper B · Cuidados intensivos',
  kok: 'En la monitorización del ventilador, la PEEP es de 8 cmH₂O en ambas mediciones. Por la mañana, PaO₂ 72 mmHg y FiO₂ 40%; al mediodía, PaO₂ 84 mmHg y FiO₂ 60%. Compare el cociente P/F.', kaynak: '[[K4 s. 514]]',
  onermeler: [
    { t: 'En el cálculo de la mañana se toma 40 como denominador.', d: false, n: 'La FiO₂ se introduce como fracción. Para el 40%, el denominador es 0,40. [[K4 s. 514]]' },
    { t: 'El valor P/F de la mañana es de 180 mmHg.', d: true, n: 'La operación 72/0,40 da 180. [[K4 s. 514]]' },
    { t: 'Como la PaO₂ ha aumentado al mediodía, el cociente P/F también ha subido.', d: false, n: 'Al mediodía, con más soporte de oxígeno, se obtiene 84/0,60 = 140 mmHg. [[K4 s. 514]]' },
    { t: 'Si el diagnóstico de SDRA está confirmado con los demás criterios, ambas mediciones corresponden en la definición de Berlín a una alteración moderada de la oxigenación.', d: true, n: 'Ambos cocientes son superiores a 100 e inferiores a 200. También se cumple la condición de PEEP. [[K4 s. 514]]' },
    { t: 'Estas dos gasometrías, por sí solas, demuestran que ha comenzado un SDRA.', d: false, n: 'También se valoran el momento de aparición, las imágenes y el posible origen del edema. [[K4 s. 514]]' },
  ],
};

VERI.sorular['htp-10'] = {
  no: 10, kagit: 'Paper B · Medicina de urgencias',
  kok: 'En urgencias, el primer resultado de troponina de dos pacientes es el triple del límite superior de referencia del laboratorio. Uno tiene opresión torácica con el esfuerzo y el otro, fiebre y disnea de reciente aparición.', kaynak: '[[K4 s. 348]] [[K4 s. 357–358]]',
  onermeler: [
    { t: 'Valores iguales indican la misma lesión coronaria en los dos pacientes.', d: false, n: 'La troponina indica daño miocárdico. Esta cifra no permite determinar la localización ni la causa del daño. [[K4 s. 357]]' },
    { t: 'La posibilidad de miocarditis en el segundo paciente es compatible con este resultado de laboratorio.', d: true, n: 'La inflamación del músculo cardíaco también puede provocar liberación de troponina. [[K4 s. 358]]' },
    { t: 'Los síntomas isquémicos del primer paciente no influyen en la interpretación del resultado de troponina.', d: false, n: 'Para explicar el daño cardíaco se valoran conjuntamente el carácter de la molestia y el ECG. [[K4 s. 357]]' },
    { t: 'Una sola muestra indica que en ambos pacientes la troponina ha subido en las últimas horas.', d: false, n: 'La troponina puede mantenerse elevada hasta dos semanas tras un episodio agudo. Una sola medición no indica si el valor aumenta o disminuye. Para saberlo se comparan mediciones sucesivas. [[K4 s. 348]] [[K4 s. 357]]' },
    { t: 'La embolia pulmonar figura entre los diagnósticos que podrían explicar la elevación en el segundo paciente.', d: true, n: 'En la embolia pulmonar puede aumentar la carga del corazón y desarrollarse daño miocárdico. [[K4 s. 358]]' },
  ],
};

SAYFALAR['rehber/genel'] = {
  grup: 'rehber', eyebrow: 'Guía de libros · How to Pass the EDAIC', baslik: '¿Cómo superar el examen EDAIC?',
  lede: 'How to Pass the EDAIC (Oxford University Press, 2023) ofrece preparación a través de los formatos de pregunta que el candidato encontrará en el examen escrito y en el oral. Sus editores, Andrey Varvinskiy, Mario Zerafa y Sue Hill, son médicos que han participado en los exámenes EDAIC y han presidido sus comités. [[K4 s. 4]] [[K4 s. 6–7]]',
  html: `
<section class="wrap blk"><h2>Las cuatro partes del libro</h2>
<p class="intro">La primera parte explica la lógica del examen. En la segunda se trabajan las ciencias básicas con las preguntas del Paper A y, en la tercera, las decisiones clínicas con las del Paper B. En la cuarta se usa el mismo conocimiento en el examen oral estructurado (SOE). [[K4 s. 23]] [[K4 s. 11–12]]</p>
<div data-viz="bolumharita" data-kisim="1"></div></section>
<section class="wrap blk"><h2>¿Cómo trabajar con el atlas?</h2>
<p>En el capítulo de introducción destacan dos recursos de preparación. Con la OLA puede probar de antemano el formato de las preguntas del examen escrito y, con el curso de ciencias básicas y clínicas, reforzar los temas que menos domina. Los editores recomiendan combinar la lectura con ensayos orales y con los materiales formativos de la ESAIC. [[K4 s. 25]] [[K4 s. 6]]</p>
<ol><li>Elija un tema básico. Tras la lección de <a href="#/dersler/fizyoloji">fisiología</a> o de <a href="#/dersler/farmakoloji">farmacología</a>, resuelva el grupo de preguntas correspondiente del libro.</li>
<li>Elija una afirmación sobre la que dude. Escriba su justificación y compárela con la explicación del libro. Vuelva a intentarlo cronometrándose con la <a href="#/hazirlik/part1">preparación del Part I</a>.</li>
<li>Explique el mismo tema en voz alta a un colega. Ajuste su respuesta con la <a href="#/hazirlik/part2">preparación del Part II</a> y, después, ensaye con las <a href="#/rehber/sorular">preguntas originales del atlas</a>.</li></ol></section>
<section class="wrap blk"><div data-viz="yerelkitap"></div></section>`,
};

SAYFALAR['rehber/part1'] = {
  grup: 'rehber', eyebrow: 'Guía de libros · How to Pass the EDAIC', baslik: 'Capítulos del Part I',
  lede: 'El capítulo 2 del libro muestra qué se mide en las dos sesiones y el capítulo 3, qué detalles cambian la decisión al leer una afirmación. [[K4 s. 26–40]]',
  html: `
<section class="wrap blk"><h2>Al resolver una serie MTF</h2><div class="cols">
<article class="card"><h3>Evalúe las dos sesiones por separado</h3><p>Tras el simulacro, calcule por separado las puntuaciones de ciencias básicas y clínicas. En la puntuación que describe el libro, cada sesión se evalúa según su propio umbral de aprobado. [[K4 s. 29]]</p></article>
<article class="card"><h3>Relea el enunciado con cada afirmación</h3><p>Traslade la condición del enunciado a las cinco afirmaciones. La respuesta anterior no da ninguna pista sobre la probabilidad de que la siguiente afirmación sea verdadera. [[K4 s. 32–33]]</p></article>
<article class="card"><h3>¿De qué paciente se habla?</h3><p>En una pregunta de fisiología, compruebe si se indica edad, enfermedad o anestesia. Si no se da ninguna condición especial, el supuesto de partida del libro es un adulto sano y despierto. [[K4 s. 34]]</p></article>
<article class="card"><h3>Reserve tiempo para volver a las dudas</h3><p>En la primera pasada, anote aquello de lo que esté seguro. En la segunda, vuelva a las que requieren cálculo o razonamiento. En la última ronda, revise las que haya dejado en blanco. En el ejemplo de puntuación del libro, una elección errónea no resta puntos. [[K4 s. 37–40]]</p></article>
</div></section>
<section class="wrap blk"><h2>Ciencias básicas y capítulos clínicos</h2><div data-viz="bolumharita" data-kisim="2,3"></div></section>`,
};

SAYFALAR['rehber/part2'] = {
  grup: 'rehber', eyebrow: 'Guía de libros · How to Pass the EDAIC', baslik: 'Capítulos del Part II',
  lede: 'Si cree que sabe la respuesta a una pregunta, cierre el libro e intente explicarla. El cuarto capítulo trata cómo pasar de la repetición silenciosa al ensayo oral en pareja. [[K4 s. 42–47]]',
  html: `
<section class="wrap blk"><h2>Pruébelo en el ensayo oral</h2><div class="cols">
<article class="card"><h3>Prepare el dibujo antes de hablar</h3><p>Durante la preparación, elija el gráfico que le facilite la explicación. Escriba los nombres de los ejes y use el papel a una escala que la persona de enfrente pueda leer con comodidad. [[K4 s. 43]]</p></article>
<article class="card"><h3>Abra el caso con una decisión</h3><p>En su primera frase, diga el hallazgo que cambia su plan. Después indique qué posibilidad va a investigar y cómo influirá el resultado en su manejo. [[K4 s. 43–44]]</p></article>
<article class="card"><h3>Dé una tarea a quien le escucha</h3><p>Elija el tema de antemano con un colega. En un ensayo de cinco minutos, pídale que anote dónde se atasca. Tras escuchar sus comentarios, repita la misma explicación en el idioma del examen. [[K4 s. 46–47]]</p></article>
<article class="card"><h3>Pase de una pregunta a otra</h3><p>Indique con franqueza qué detalle no recuerda. Intentar descifrar la reacción imparcial del examinador para deducir la puntuación distrae la atención que debe dedicar a la siguiente pregunta. [[K4 s. 48–50]]</p></article>
</div></section>
<section class="wrap blk"><h2>Temas para el ensayo oral</h2><div data-viz="bolumharita" data-kisim="4"></div></section>`,
};

SAYFALAR['rehber/sorular'] = {
  grup: 'rehber', eyebrow: 'Guía de libros · How to Pass the EDAIC', baslik: 'Preguntas de práctica',
  lede: 'Las preguntas de esta página se han escrito para este atlas; no son las del libro. En cada MTF, marque por separado las cinco afirmaciones. Tras puntuar, revise las justificaciones y las páginas de K4 correspondientes.',
  html: `
<section class="wrap blk"><h2>Preguntas capítulo a capítulo</h2><p class="intro">Preguntas escritas para este atlas según los temas de cada capítulo del libro. Cada capítulo de Part I incluye cinco preguntas MTF y cada capítulo de Part II, dos ensayos orales.</p>
<h3>Part I · Paper A</h3><div class="modul"><a class="card" href="#/rehber/sorular/05"><span class="no">Capítulo 5 · Paper A</span><h3>Fisiología</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/06"><span class="no">Capítulo 6 · Paper A</span><h3>Farmacología</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/07"><span class="no">Capítulo 7 · Paper A</span><h3>Anatomía</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/08"><span class="no">Capítulo 8 · Paper A</span><h3>Física</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/09"><span class="no">Capítulo 9 · Paper A</span><h3>Estadística</h3><p class="small muted">5 MTF</p></a></div>
<h3 style="margin-top:18px">Part I · Paper B</h3><div class="modul"><a class="card" href="#/rehber/sorular/10"><span class="no">Capítulo 10 · Paper B</span><h3>Anestesia general</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/11"><span class="no">Capítulo 11 · Paper B</span><h3>Anestesia regional</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/12"><span class="no">Capítulo 12 · Paper B</span><h3>Anestesia especial</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/13"><span class="no">Capítulo 13 · Paper B</span><h3>Cuidados intensivos</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/14"><span class="no">Capítulo 14 · Paper B</span><h3>Medicina interna</h3><p class="small muted">5 MTF</p></a><a class="card" href="#/rehber/sorular/15"><span class="no">Capítulo 15 · Paper B</span><h3>Medicina de urgencias</h3><p class="small muted">5 MTF</p></a></div>
<h3 style="margin-top:18px">Part II · SOE</h3><div class="modul"><a class="card" href="#/rehber/sorular/16"><span class="no">Capítulo 16 · SOE</span><h3>Fisiología aplicada</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/17"><span class="no">Capítulo 17 · SOE</span><h3>Farmacología aplicada</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/18"><span class="no">Capítulo 18 · SOE</span><h3>Anatomía aplicada</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/19"><span class="no">Capítulo 19 · SOE</span><h3>Mediciones clínicas</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/20"><span class="no">Capítulo 20 · SOE</span><h3>Anestesia general</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/21"><span class="no">Capítulo 21 · SOE</span><h3>Incidentes críticos</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/22"><span class="no">Capítulo 22 · SOE</span><h3>Medicina intensiva</h3><p class="small muted">2 ensayos orales</p></a><a class="card" href="#/rehber/sorular/23"><span class="no">Capítulo 23 · SOE</span><h3>Interpretación de imágenes</h3><p class="small muted">2 ensayos orales</p></a></div></section>
<section class="wrap blk"><h2>Simulacro mixto</h2><p class="intro">Diez MTF y dos ensayos orales mezclados de distintos capítulos.</p></section>

<section class="wrap blk"><h2>Paper A · Ciencias básicas</h2>
<div class="viz" data-viz="mtf" data-q="htp-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-5"></div></section>
<section class="wrap blk"><h2>Paper B · Práctica clínica</h2>
<div class="viz" data-viz="mtf" data-q="htp-6"></div>
<div class="viz" data-viz="mtf" data-q="htp-7"></div>
<div class="viz" data-viz="mtf" data-q="htp-8"></div>
<div class="viz" data-viz="mtf" data-q="htp-9"></div>
<div class="viz" data-viz="mtf" data-q="htp-10"></div></section>
<section class="wrap blk"><h2>Dos ensayos orales</h2><p class="intro">Responda en voz alta a la pregunta inicial. Pida a un compañero que le haga las preguntas adicionales por orden. Al final, abran juntos los apartados de la respuesta.</p>
<div class="cols"><article class="card soe-soru"><h3>Incidente crítico · Alarma de oxígeno durante el traslado</h3>
<p><b>Pregunta inicial.</b> Mientras lleva a un paciente intubado a la tomografía, el ventilador de transporte da una alarma de presión de suministro de oxígeno. La SpO₂ es del 98%. ¿Cómo reparte las tareas del equipo durante el primer minuto?</p>
<h4>Preguntas adicionales</h4><ol><li>¿Cómo valora la persona a la cabecera que la ventilación continúa?</li><li>Si el manómetro de la bala indica presión, ¿qué conexiones pueden explicar que no llegue gas al ventilador?</li><li>¿Qué comprueba antes de reanudar el traslado?</li></ol>
<details><summary>Apartados de la respuesta esperada</summary><ul class="iskelet"><li>Detener el traslado, pedir ayuda y repartir tareas a la cabecera del paciente.</li><li>Comprobar conjuntamente el movimiento torácico, la permeabilidad de la vía aérea, el capnograma y la oxigenación. [[K4 s. 493–494]]</li><li>Si es necesario, ventilar con una bolsa autoinflable y una fuente de oxígeno independiente. Comprobar la válvula de la bala, el regulador y la línea de suministro. [[K4 s. 27]] [[K4 s. 493]] [[K4 s. 500–501]]</li><li>Reanudar el traslado con reserva de oxígeno suficiente, ventilador en funcionamiento y paciente estable. [[K4 s. 166]] [[K4 s. 493–494]]</li></ul></details></article>
<article class="card soe-soru"><h3>Medición clínica · La presión que cambia al subir la mesa</h3>
<p><b>Pregunta inicial.</b> Se eleva la mesa de operaciones 20 cm. El transductor arterial permanece fijo en la pared. La presión media en la línea arterial sube de pronto, mientras que la medición del manguito a la altura del corazón no cambia. ¿Cómo comprueba esta diferencia?</p>
<h4>Preguntas adicionales</h4><ol><li>¿En qué sentido y en cuántos mmHg aproximadamente influye por sí solo el movimiento de la cama?</li><li>¿Basta con abrir el transductor a la atmósfera y ponerlo a cero?</li><li>Si, tras corregir el nivel, el pico de la onda sigue aplanado, ¿qué busca en la línea?</li></ol>
<details><summary>Apartados de la respuesta esperada</summary><ul class="iskelet"><li>Valorar conjuntamente la circulación del paciente y una medición independiente.</li><li>Lectura aproximadamente 15 mmHg mayor con el transductor situado por debajo del corazón. [[K4 s. 460]]</li><li>Llevar el transductor al nivel de referencia, verificar el cero y repetir las mediciones. [[K4 s. 460]]</li><li>Comprobar si hay burbujas de aire, coágulos o acodamientos que puedan causar un amortiguamiento excesivo. [[K4 s. 461]]</li></ul></details></article></div></section>`,
};
