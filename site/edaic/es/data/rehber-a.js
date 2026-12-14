/* Kitap rehberi · bölüm bölüm deneme soruları, paket A (Codex): Part I bölüm 5–9 (Paper A) MTF + Part II bölüm 16–19 SOE.
   Sayfalar: SAYFALAR['rehber/sorular/NN']; sorular: VERI.sorular['htp-NN-k'].
   Bütün sorular bu atlas için yazılmıştır; kitaptaki hiçbir sorunun kökü, senaryosu ya da önermesi kullanılmaz. */
VERI.sorular = VERI.sorular || {};

VERI.sorular['htp-05-1'] = {
  no: 1, kagit: 'Paper A · Fisiología',
  kok: 'En un modelo pulmonar entra gas en ambos compartimentos. Se cierra la entrada de sangre a uno de ellos. El volumen corriente, la frecuencia y las mangueras de conexión se mantienen constantes.', kaynak: '[[K4 s. 72]]',
  onermeler: [
    { t: 'Todo el gas administrado al compartimento sin entrada de sangre participa en la ventilación del espacio muerto.', d: true, n: 'El compartimento se ventila, pero no llega sangre que participe en el intercambio gaseoso. [[K4 s. 72]]' },
    { t: 'Este cambio aumenta el volumen interno de las vías aéreas de conducción.', d: false, n: 'La parte modificada es el lecho vascular. La geometría de la vía aérea se conserva. [[K4 s. 72]]' },
    { t: 'Sin que cambie la ventilación minuto del modelo, puede disminuir la ventilación que participa en el intercambio gaseoso.', d: true, n: 'Una parte mayor del gas suministrado por minuto va a la zona no perfundida. [[K4 s. 72]]' },
    { t: 'Medir el espacio muerto anatómico indica por sí solo la magnitud de este cambio.', d: false, n: 'El cambio buscado está en el componente alveolar. [[K4 s. 72]]' },
    { t: 'El compartimento no perfundido debe excluirse del cálculo del espacio muerto fisiológico.', d: false, n: 'El cálculo incluye tanto las vías de conducción como los alvéolos que no participan en la perfusión. [[K4 s. 72]]' },
  ],
};

VERI.sorular['htp-05-2'] = {
  no: 2, kagit: 'Paper A · Fisiología',
  kok: 'En dos muestras de la misma sangre, la PO₂ se mantiene igual en la parte inclinada de la curva de disociación del oxígeno. Solo se calienta la segunda muestra. El pH y la concentración de 2,3-DPG tienen los mismos valores iniciales en ambas muestras y permanecen constantes durante todo el experimento.', kaynak: '[[K4 s. 75]]',
  onermeler: [
    { t: 'En la segunda muestra, la hemoglobina retiene el oxígeno con más fuerza.', d: false, n: 'El calentamiento reduce la afinidad de la hemoglobina por el oxígeno. [[K4 s. 75]]' },
    { t: 'La saturación de la segunda muestra es menor que la de la primera.', d: true, n: 'En una curva desplazada hacia la derecha, la misma PO₂ corresponde a una saturación menor. [[K4 s. 75]]' },
    { t: 'Para llevar las dos muestras a la misma saturación hay que reducir la PO₂ de la muestra caliente.', d: false, n: 'En la muestra caliente se necesita una presión de oxígeno mayor para alcanzar la misma saturación. [[K4 s. 75]]' },
    { t: 'Si en la muestra calentada también se hubiera reducido el pH, ambos efectos irían en el mismo sentido.', d: true, n: 'Tanto el calentamiento como la acidificación facilitan la liberación del oxígeno. [[K4 s. 75]]' },
    { t: 'Enfriar la muestra caliente hasta la temperatura inicial revierte el desplazamiento dependiente de la temperatura, si se mantienen las demás condiciones.', d: true, n: 'Al desaparecer la diferencia de temperatura, desaparece también la diferencia entre estas dos curvas. [[K4 s. 75]]' },
  ],
};

VERI.sorular['htp-05-3'] = {
  no: 3, kagit: 'Paper A · Fisiología',
  kok: 'En el registro de un corazón con válvulas mitral y aórtica sanas, el flujo anterógrado aórtico acaba de terminar. Durante un breve intervalo, la presión ventricular cae mientras la curva de volumen se mantiene plana.', kaynak: '[[K4 s. 82]] [[K4 s. 84]]',
  onermeler: [
    { t: 'Hay un intervalo entre el final del flujo anterógrado y el inicio del flujo mitral.', d: true, n: 'La fase de relajación que sigue al cierre de la válvula aórtica dura hasta que se abre la válvula mitral. [[K4 s. 82]]' },
    { t: 'Que el volumen se mantenga constante en este intervalo es compatible con una relajación en curso.', d: true, n: 'Mientras el músculo se relaja, las válvulas cerradas impiden la entrada y la salida neta de sangre del ventrículo. [[K4 s. 82]]' },
    { t: 'El tramo plano marca la fase en la que la aurícula transfiere sangre activamente al ventrículo.', d: false, n: 'La contracción de la aurícula contribuye al final del llenado, con la válvula mitral abierta. [[K4 s. 82]]' },
    { t: 'Para que se produzca la fase de llenado precoz que sigue a este intervalo, la presión ventricular debe superar la presión auricular.', d: false, n: 'La sangre pasa de la aurícula al ventrículo, del lado de mayor presión al de menor presión. [[K4 s. 82]]' },
    { t: 'Si el ventrículo se vuelve rígido, la aparición de fibrilación auricular en el mismo paciente puede alterar más el llenado.', d: true, n: 'Con baja distensibilidad, cobra importancia la contribución de la aurícula en la diástole tardía. [[K4 s. 82]]' },
  ],
};

VERI.sorular['htp-05-4'] = {
  no: 4, kagit: 'Paper A · Fisiología',
  kok: 'En un modelo circulatorio, el mismo caudal pasa por dos lechos vasculares. La diferencia entre las presiones de entrada y salida del lecho X es el doble que la del lecho Y.', kaynak: '[[K4 s. 86]] [[K4 s. 163]]',
  onermeler: [
    { t: 'La resistencia del lecho X es el doble que la del lecho Y.', d: true, n: 'La resistencia es la diferencia de presión dividida por el caudal. El denominador es el mismo para los dos lechos. [[K4 s. 163]]' },
    { t: 'Como el flujo es igual, la resistencia de los dos lechos es igual.', d: false, n: 'La vía que necesita una diferencia de presión mayor para el mismo caudal es la más resistente. [[K4 s. 163]]' },
    { t: 'Comparar solo las presiones de entrada sin conocer las de salida da el mismo cálculo.', d: false, n: 'Lo que determina el flujo es la diferencia entre los dos extremos. [[K4 s. 163]]' },
    { t: 'Si la resistencia del lecho Y es constante y la diferencia de presión se duplica, su caudal también se duplica.', d: true, n: 'Con la misma resistencia, el flujo es proporcional a la diferencia de presión aplicada. [[K4 s. 163]]' },
    { t: 'La circulación pulmonar normal corresponde, frente a la sistémica, al lecho de alta resistencia del modelo.', d: false, n: 'La circulación pulmonar transporta el gasto cardiaco con una diferencia de presión menor. [[K4 s. 86]]' },
  ],
};

VERI.sorular['htp-05-5'] = {
  no: 5, kagit: 'Paper A · Fisiología',
  kok: 'En un voluntario que respira rápido, el pH sube mientras comienzan los espasmos en las manos. El laboratorio informa al principio solo del calcio plasmático total.', kaynak: '[[K4 s. 96]] [[K4 s. 395–396]]',
  onermeler: [
    { t: 'Que el calcio total no baje descarta el espasmo relacionado con el calcio.', d: false, n: 'El valor total no muestra por separado las fracciones ligada y libre. [[K4 s. 395]]' },
    { t: 'La medición del calcio ionizado se relaciona más directamente con los síntomas.', d: true, n: 'El calcio libre es la fracción activa en los tejidos excitables. [[K4 s. 395–396]]' },
    { t: 'Cuando sube el pH, aumentan las cargas negativas de las proteínas capaces de ligar calcio.', d: true, n: 'La salida de protones de las proteínas deja más sitio para la unión. [[K4 s. 96]]' },
    { t: 'Para que este mecanismo actúe, primero deben reducirse las reservas corporales de calcio.', d: false, n: 'Basta con que el calcio se redistribuya entre la fracción libre y la ligada. [[K4 s. 96]]' },
    { t: 'La disminución del calcio ionizado provoca espasmos al dificultar la excitación de los nervios y los músculos.', d: false, n: 'Cuando baja el calcio libre aumenta la excitabilidad y puede desarrollarse tetania. [[K4 s. 96]]' },
  ],
};

VERI.sorular['htp-06-1'] = {
  no: 1, kagit: 'Paper A · Farmacología',
  kok: 'Se cambia la jeringa de una bomba de infusión que funciona en estado estacionario. La nueva solución contiene el mismo fármaco al doble de concentración. El objetivo es mantener la cantidad de fármaco administrada por unidad de tiempo.', kaynak: '[[K4 s. 128]]',
  onermeler: [
    { t: 'Basta con mantener el caudal volumétrico de la bomba.', d: false, n: 'Como cada mililitro lleva ahora el doble de fármaco, aumenta la masa de fármaco administrada por unidad de tiempo. [[K4 s. 128]]' },
    { t: 'Reducir el caudal volumétrico a la mitad permite administrar la misma masa de fármaco por unidad de tiempo que antes.', d: true, n: 'El producto del doble de la concentración por la mitad del caudal volumétrico no cambia. [[K4 s. 128]]' },
    { t: 'El indicador de mL/h de la bomba informa por sí solo de la masa administrada.', d: false, n: 'Para calcular la masa también se necesitan la concentración de la solución y el tiempo de administración. [[K4 s. 128]]' },
    { t: 'Justo antes del cambio, la tasa de eliminación es igual a la tasa de entrada del fármaco.', d: true, n: 'En estado estacionario, la cantidad total en el organismo no aumenta con el tiempo. [[K4 s. 128]]' },
    { t: 'Para administrar la misma masa en el mismo tiempo, de la jeringa nueva debe gastarse el mismo volumen que de la antigua.', d: false, n: 'Cuando la concentración se duplica, la misma masa está contenida en la mitad del volumen. [[K4 s. 128]]' },
  ],
};

VERI.sorular['htp-06-2'] = {
  no: 2, kagit: 'Paper A · Farmacología',
  kok: 'En un experimento se aplica el mismo anestésico local a dos fibras nerviosas idénticas. Con la concentración del fármaco y el pH del medio constantes, una fibra se estimula con frecuencia y la otra de forma espaciada.', kaynak: '[[K4 s. 129]] [[K4 s. 403]]',
  onermeler: [
    { t: 'Se espera que el bloqueo se desarrolle más rápido en la fibra estimulada con frecuencia.', d: true, n: 'Las aperturas repetidas del canal facilitan el acceso del fármaco a su sitio de unión. [[K4 s. 129]]' },
    { t: 'Para explicar esta diferencia habría que suponer que la frecuencia de estimulación modifica el pKa del fármaco.', d: false, n: 'El bloqueo dependiente del uso se produce incluso con la misma constante de disociación ácida del fármaco. [[K4 s. 129]]' },
    { t: 'Una vez que el fármaco llega al interior de la célula, su forma cargada puede actuar desde la cara interna del canal.', d: true, n: 'El paso por la membrana y la unión dentro del canal son pasos distintos. [[K4 s. 129]]' },
    { t: 'Si el experimento se repite en un medio ácido, en ambas fibras disminuye la fracción del fármaco capaz de atravesar la membrana.', d: true, n: 'La protonación de una base débil reduce la fracción sin carga. [[K4 s. 403]]' },
    { t: 'Estimular las fibras con la misma frecuencia elimina el efecto del pH del medio sobre la distribución del fármaco.', d: false, n: 'El equilibrio de ionización lo determinan el pH y el pKa. [[K4 s. 403]]' },
  ],
};

VERI.sorular['htp-06-3'] = {
  no: 3, kagit: 'Paper A · Farmacología',
  kok: 'En una persona que toma clopidogrel, el metabolito activo del fármaco disminuye tras empezar omeprazol. El equipo relaciona el hallazgo de laboratorio con las dianas de la plaqueta.', kaynak: '[[K4 s. 131]]',
  onermeler: [
    { t: 'El primer paso que explica el hallazgo es que el omeprazol ocupa el receptor plaquetario P2Y₁₂.', d: false, n: 'El omeprazol inhibe la enzima CYP2C19, que participa en la activación del clopidogrel. [[K4 s. 131]]' },
    { t: 'Administrar la misma cantidad de clopidogrel no garantiza que la cantidad de metabolito activo se mantenga.', d: true, n: 'Si se ralentiza la conversión del profármaco, puede disminuir la exposición al producto activo. [[K4 s. 131]]' },
    { t: 'Esta interacción afecta a un paso anterior a la formación de la molécula activa.', d: true, n: 'La interacción se produce durante la transformación metabólica, antes de que el metabolito activo actúe sobre el receptor plaquetario. [[K4 s. 131]]' },
    { t: 'Para mostrar la diana de la aspirina en la plaqueta, debe marcarse el receptor P2Y₁₂.', d: false, n: 'La aspirina inactiva de forma permanente la ciclooxigenasa plaquetaria. [[K4 s. 131]]' },
    { t: 'Si se clasifican según su diana, ticagrelor y prasugrel quedan bajo el mismo epígrafe.', d: true, n: 'Ambos bloquean la señalización de P2Y₁₂ mediada por ADP. [[K4 s. 131]]' },
  ],
};

VERI.sorular['htp-06-4'] = {
  no: 4, kagit: 'Paper A · Farmacología',
  kok: 'En el seguimiento de un paciente que ha iniciado el tratamiento con una tiazida, el potasio plasmático desciende mientras el ácido úrico sube. Se prepara un esquema de una nefrona para estos dos cambios.', kaynak: '[[K4 s. 134]]',
  onermeler: [
    { t: 'El primer cambio en la reabsorción de sodio y cloruro debe señalarse en el segmento inicial del túbulo contorneado distal.', d: true, n: 'El transporte sobre el que actúa directamente la tiazida está en este segmento. [[K4 s. 134]]' },
    { t: 'La reabsorción del sodio que llega más distalmente ayuda a explicar la pérdida de potasio.', d: true, n: 'El transporte distal de sodio puede ir acompañado de una mayor secreción de potasio. [[K4 s. 134]]' },
    { t: 'Que el urato se secrete con más facilidad a la luz tubular explica la elevación en el plasma.', d: false, n: 'El urato, que compite con la tiazida por la secreción, se elimina menos por vía renal. [[K4 s. 134]]' },
    { t: 'En este paciente, el aumento del ácido úrico reduce la predisposición a la gota.', d: false, n: 'La acumulación de urato predispone a una crisis de gota. [[K4 s. 134]]' },
    { t: 'El aumento de la glucosa también puede ser compatible con los efectos metabólicos del mismo fármaco.', d: true, n: 'Las tiazidas pueden reducir la liberación de insulina. [[K4 s. 134]]' },
  ],
};

VERI.sorular['htp-06-5'] = {
  no: 5, kagit: 'Paper A · Farmacología',
  kok: 'En una preparación cardiaca, la fuerza de contracción aumenta tras administrar dobutamina. En el informe del experimento se valoran por separado la observación en el corazón y la respuesta vascular esperada en el organismo completo.', kaynak: '[[K4 s. 119]]',
  onermeler: [
    { t: 'La observación en el corazón puede explicarse por estimulación directa de los receptores adrenérgicos.', d: true, n: 'En el efecto inotrópico positivo de la dobutamina predomina la estimulación β₁. [[K4 s. 119]]' },
    { t: 'Una contracción más fuerte predice una menor necesidad de oxígeno del miocardio.', d: false, n: 'El aumento de la contractilidad eleva el consumo de oxígeno del corazón. [[K4 s. 119]]' },
    { t: 'El aumento de la fuerza en el corazón aislado indica también que ha aumentado la resistencia vascular sistémica.', d: false, n: 'Este montaje no mide el lecho vascular sistémico. El efecto β₂ de la dobutamina puede reducir la resistencia vascular. [[K4 s. 119]]' },
    { t: 'La respuesta β₂ en el músculo liso vascular puede observarse al mismo tiempo que el efecto inotrópico cardiaco.', d: true, n: 'Que la misma molécula estimule receptores de distintos tejidos explica esta coexistencia. [[K4 s. 119]]' },
    { t: 'Basta con atribuir el fin del efecto del fármaco únicamente a su eliminación inalterada en la orina.', d: false, n: 'La dobutamina es una catecolamina y la COMT la metaboliza rápidamente. [[K4 s. 119]]' },
  ],
};

VERI.sorular['htp-07-1'] = {
  no: 1, kagit: 'Paper A · Anatomía',
  kok: 'En un modelo de órbita se alarga el globo ocular hacia atrás. El reborde orbitario y el canal óptico permanecen en su sitio. El equipo marca también en el mismo modelo la sensibilidad y el movimiento del párpado.', kaynak: '[[K4 s. 142]]',
  onermeler: [
    { t: 'Las mismas medidas óseas externas no indican que el globo ocular tenga la misma longitud axial.', d: true, n: 'En la miopía el globo puede alargarse. El límite óseo y la cara posterior del globo son referencias distintas. [[K4 s. 142]]' },
    { t: 'Elegir una aguja más corta reduce a cero la probabilidad de perforación en un globo ocular alargado.', d: false, n: 'Elegir una aguja más corta puede disminuir el riesgo. La forma y la posición del globo siguen siendo importantes. [[K4 s. 142]]' },
    { t: 'La vaina del nervio óptico ofrece una vía anatómica para los efectos centrales de una inyección intraorbitaria.', d: true, n: 'Las meninges que rodean el nervio óptico son continuas con las cubiertas intracraneales. [[K4 s. 142]]' },
    { t: 'El nervio supraorbitario, que lleva la sensibilidad del párpado superior, también asegura el cierre activo del párpado.', d: false, n: 'El nervio motor del músculo que produce el cierre es el facial. [[K4 s. 142]]' },
    { t: 'Quien avanza en el modelo hacia el canal óptico se acerca a la base de la pirámide.', d: false, n: 'La base ancha de la órbita está delante y su vértice, detrás. [[K4 s. 142]]' },
  ],
};

VERI.sorular['htp-07-2'] = {
  no: 2, kagit: 'Paper A · Anatomía',
  kok: 'En una angiografía coronaria se ve que la rama interventricular posterior nace de la arteria circunfleja. El residente dibuja también el retorno venoso sobre el mapa arterial.', kaynak: '[[K4 s. 147]]',
  onermeler: [
    { t: 'Este hallazgo indica dominancia coronaria derecha.', d: false, n: 'Como la rama interventricular posterior nace del sistema coronario izquierdo, este corazón es de dominancia izquierda. [[K4 s. 147]]' },
    { t: 'Para determinar la dominancia no es obligatorio medir el calibre de los vasos.', d: true, n: 'Lo determinante es el origen de la rama correspondiente. [[K4 s. 147]]' },
    { t: 'Ver las conexiones entre las arterias demuestra que una oclusión aguda no producirá isquemia.', d: false, n: 'Las colaterales pueden desarrollarse en una estenosis crónica. En una oclusión brusca, la protección puede ser insuficiente. [[K4 s. 147]]' },
    { t: 'El seno coronario debe situarse en el lado venoso del mapa.', d: true, n: 'Aquí se recoge la mayor parte de la sangre venosa que vuelve del miocardio. [[K4 s. 147]]' },
    { t: 'En el mapa pueden dibujarse flechas desde algunas venas cardiacas pequeñas directamente hacia las cavidades cardiacas.', d: true, n: 'Las venas de Tebesio pueden desembocar sin pasar por el seno coronario. [[K4 s. 147]]' },
  ],
};

VERI.sorular['htp-07-3'] = {
  no: 3, kagit: 'Paper A · Anatomía',
  kok: 'Tras un trasplante hepático, persiste el flujo portal y desaparece el flujo de la arteria hepática. Se valoran conjuntamente los hallazgos ecográficos y el daño posterior de las vías biliares.', kaynak: '[[K4 s. 148]]',
  onermeler: [
    { t: 'Ver flujo en la vena porta no confirma la irrigación arterial de las vías biliares.', d: true, n: 'Las vías biliares reciben su sangre de las ramas de la arteria hepática. [[K4 s. 148]]' },
    { t: 'La sangre que lleva la vena porta contribuye a cubrir las necesidades de oxígeno del hígado.', d: true, n: 'La fuente de oxígeno del parénquima la forman conjuntamente el flujo portal y la arteria hepática. [[K4 s. 148]]' },
    { t: 'El extremo de una derivación portosistémica situado en la vena hepática aporta sangre arterial al hígado.', d: false, n: 'La vena hepática es la vía de salida hacia el retorno venoso sistémico. [[K4 s. 148]]' },
    { t: 'Si la presión portal aumenta, la dilatación venosa del esófago inferior no guarda relación con esta circulación.', d: false, n: 'Las conexiones portosistémicas de aquí pueden dilatarse con presión portal alta. [[K4 s. 148]]' },
    { t: 'Las venas dilatadas alrededor del ombligo y en el esófago inferior pueden tener una explicación hemodinámica común.', d: true, n: 'En ambas regiones existen vías de paso entre las venas portales y las sistémicas. [[K4 s. 148]]' },
  ],
};

VERI.sorular['htp-07-4'] = {
  no: 4, kagit: 'Paper A · Anatomía',
  kok: 'En un paciente con alteración de los movimientos oculares tras una infección periorbitaria, se examina el seno cavernoso. El radiólogo señala también la luz de una arteria en el mismo corte.', kaynak: '[[K4 s. 149]]',
  onermeler: [
    { t: 'Ver la luz de una arteria demuestra que se ha identificado mal el seno cavernoso.', d: false, n: 'La arteria carótida interna discurre por el interior de esta estructura venosa. [[K4 s. 149]]' },
    { t: 'Las venas orbitarias forman una vía por la que la infección puede llegar a esta región.', d: true, n: 'Las conexiones de las venas oftálmicas permiten que la sangre y la infección lleguen al seno cavernoso. [[K4 s. 149]]' },
    { t: 'La alteración de los movimientos oculares puede acompañarse de pérdida de sensibilidad en la frente.', d: true, n: 'En la vecindad del seno cavernoso pueden verse afectados tanto los nervios de los movimientos oculares como las ramas del trigémino. [[K4 s. 149]]' },
    { t: 'La arteria que está dentro del seno cavernoso debe rotularse como arteria basilar.', d: false, n: 'Esta relación de vecindad corresponde a la carótida interna. La arteria basilar forma parte de la circulación posterior. [[K4 s. 149]]' },
    { t: 'La vía principal de salida del cráneo de la sangre de los senos durales es la arteria carótida interna.', d: false, n: 'La sangre venosa regresa por la vía yugular. La carótida proporciona la entrada arterial. [[K4 s. 149]]' },
  ],
};

VERI.sorular['htp-07-5'] = {
  no: 5, kagit: 'Paper A · Anatomía',
  kok: 'En la ingle se obtiene un corte ecográfico transversal justo por debajo del ligamento inguinal. Después se desliza la sonda hacia el vértice del triángulo femoral. Las direcciones de la imagen se definen respecto al paciente.', kaynak: '[[K4 s. 150–151]]',
  onermeler: [
    { t: 'En el primer corte, el vaso grande situado justo medial a la arteria femoral concuerda con la vena femoral.', d: true, n: 'En la parte superior del triángulo, la vena está en el lado interno de la arteria. [[K4 s. 150]]' },
    { t: 'En el corte superior, el nervio femoral que se ve lateral a la arteria está dentro de la misma vaina femoral que los vasos.', d: false, n: 'Dentro de la vaina están los vasos proximales. El nervio femoral discurre por fuera. [[K4 s. 150]]' },
    { t: 'En el vértice del triángulo, la posición de la vena respecto a la arteria debe seguir siendo la misma que en el primer corte.', d: false, n: 'Hacia el vértice, la vena pasa por detrás de la arteria. [[K4 s. 150]]' },
    { t: 'Hay una conexión anatómica entre el nervio femoral del primer corte y la sensibilidad del borde medial del pie.', d: true, n: 'El nervio safeno es la rama sensitiva del nervio femoral y llega a la región medial del pie. [[K4 s. 151]]' },
    { t: 'La compresión nerviosa en el cuello del peroné supone una compresión directa sobre el tronco del nervio femoral de este corte.', d: false, n: 'El nervio que rodea el cuello del peroné es el nervio peroneo común. [[K4 s. 151]]' },
  ],
};

VERI.sorular['htp-08-1'] = {
  no: 1, kagit: 'Paper A · Física',
  kok: 'En un experimento con una bomba, el mismo líquido pasa por dos tubos rectos y rígidos. El flujo es laminar. El segundo tubo tiene el doble de longitud que el primero y también el doble de radio interno. Las diferencias de presión entre los extremos son iguales.', kaynak: '[[K4 s. 163–164]]',
  onermeler: [
    { t: 'Cabe esperar en el segundo tubo un caudal ocho veces mayor que en el primero.', d: true, n: 'El cambio de radio multiplica el caudal por 16. El cambio de longitud divide esta ganancia entre dos. [[K4 s. 163–164]]' },
    { t: 'Los dos cambios geométricos se compensan exactamente.', d: false, n: 'La longitud entra en la ecuación a la primera potencia y el radio, a la cuarta. [[K4 s. 163–164]]' },
    { t: 'La resistencia del segundo tubo pasa a ser ocho veces la del primero.', d: false, n: 'Que el caudal se multiplique por ocho con la misma diferencia de presión significa que la resistencia se reduce a un octavo. [[K4 s. 163–164]]' },
    { t: 'Para obtener en el segundo tubo el caudal del primero basta una diferencia de presión menor.', d: true, n: 'La diferencia de presión necesaria para el mismo caudal es proporcional a la resistencia. [[K4 s. 163–164]]' },
    { t: 'Si la viscosidad se aumenta en la misma proporción en ambos tubos, se conserva el cociente entre los caudales.', d: true, n: 'La viscosidad reduce ambos caudales con el mismo factor. [[K4 s. 163–164]]' },
  ],
};

VERI.sorular['htp-08-2'] = {
  no: 2, kagit: 'Paper A · Física',
  kok: 'En un laboratorio que estudia la pérdida de calor se usa un modelo metálico caliente. El modelo se coloca primero sobre una superficie fría y después se cuelga. La temperatura de la superficie se mantiene igual.', kaynak: '[[K4 s. 165]]',
  onermeler: [
    { t: 'Mientras el modelo está colgado, no puede transferir energía a la superficie fría que lo rodea.', d: false, n: 'Aunque no haya contacto entre ellos, la transferencia de energía por radiación continúa. [[K4 s. 165]]' },
    { t: 'Al colgar el modelo se interrumpe la transferencia de calor por contacto desde el modelo al soporte frío.', d: true, n: 'La conducción requiere el contacto físico de las dos superficies. [[K4 s. 165]]' },
    { t: 'Hacer pasar aire fresco más rápido sobre el modelo puede aumentar la pérdida de calor por convección.', d: true, n: 'El aire en movimiento se lleva la energía que toma del modelo. [[K4 s. 165]]' },
    { t: 'La evaporación del agua sobre el modelo le aporta calor.', d: false, n: 'La energía necesaria para el cambio de fase se toma de la superficie caliente. [[K4 s. 165]]' },
    { t: 'Al estudiar la radiación tiene sentido mantener constante la temperatura de las superficies circundantes.', d: true, n: 'El intercambio neto de energía por radiación depende de las temperaturas de las superficies enfrentadas. [[K4 s. 165]]' },
  ],
};

VERI.sorular['htp-08-3'] = {
  no: 3, kagit: 'Paper A · Física',
  kok: 'En un recipiente de experimentación cerrado, el aire no está inicialmente saturado de vapor de agua. El volumen del recipiente es constante. Durante el enfriamiento no se añade agua desde fuera hasta que se ve la primera gota.', kaynak: '[[K4 s. 167]]',
  onermeler: [
    { t: 'Hasta la primera condensación, la masa de vapor del recipiente permanece igual.', d: true, n: 'En un recipiente cerrado, antes de que empiece el cambio de fase, el vapor de agua ni se añade ni se retira. [[K4 s. 167]]' },
    { t: 'Para hallar la humedad relativa basta con conocer la masa de vapor de agua del recipiente.', d: false, n: 'También se necesita la capacidad de saturación del mismo volumen a esa temperatura. [[K4 s. 167]]' },
    { t: 'La temperatura a la que aparece la primera gota puede usarse para determinar el punto de rocío.', d: true, n: 'El inicio de la condensación en la superficie enfriada es la base del método del punto de rocío. [[K4 s. 167]]' },
    { t: 'Cuando se forma la primera gota, el aire contiguo tiene una humedad relativa menor que al principio.', d: false, n: 'En la superficie donde empieza la condensación, el aire ha alcanzado la saturación. [[K4 s. 167]]' },
    { t: 'El aumento de la humedad relativa demuestra que ha entrado agua al recipiente desde fuera.', d: false, n: 'El descenso de la temperatura, por sí solo, hace que el aire se aproxime a la saturación. [[K4 s. 167]]' },
  ],
};

VERI.sorular['htp-08-4'] = {
  no: 4, kagit: 'Paper A · Física',
  kok: 'Un técnico examina un flujómetro con un flotador en forma de bobina dentro de un tubo cónico. El nombre del gas en el tubo se ha borrado, pero la escala se lee.', kaynak: '[[K4 s. 168]]',
  onermeler: [
    { t: 'Que la escala se pueda leer demuestra que el aparato dará el valor correcto para el oxígeno.', d: false, n: 'La calibración se hace según las características de flujo de un gas determinado. [[K4 s. 168]]' },
    { t: 'A medida que sube el flotador, aumenta la sección por la que el gas puede pasar a su alrededor.', d: true, n: 'El tubo se ensancha hacia arriba. [[K4 s. 168]]' },
    { t: 'Si la escala aumenta hacia arriba, anotar la altura del borde inferior de la bobina da una lectura superior a la real.', d: false, n: 'La referencia es la parte superior de la bobina. Si se toma como referencia el borde inferior, se registra un valor menor. [[K4 s. 168]]' },
    { t: 'Al examinar la calibración no debe suponerse el mismo régimen de flujo con caudales bajos y altos.', d: true, n: 'Con caudal bajo predomina el comportamiento laminar y con caudal alto cobra importancia la turbulencia. [[K4 s. 168]]' },
    { t: 'Si la bobina está pegada al cristal, que se mantenga en la misma línea es una prueba fiable de que el caudal es constante.', d: false, n: 'El indicador solo sigue el flujo si la bobina se mueve libremente. El revestimiento conductor del tubo limita la carga estática. [[K4 s. 168]]' },
  ],
};

VERI.sorular['htp-08-5'] = {
  no: 5, kagit: 'Paper A · Física',
  kok: 'En un montaje de formación se usa primero una pinza bipolar y después un electrodo activo monopolar con una placa de retorno grande. El equipo dibuja por qué contactos pasa la corriente en cada configuración.', kaynak: '[[K4 s. 174]] [[K4 s. 177]]',
  onermeler: [
    { t: 'En la configuración bipolar, el tejido diana completa el circuito entre las dos puntas de la pinza.', d: true, n: 'Las puntas proporcionan tanto el contacto de ida como el de retorno. [[K4 s. 174]]' },
    { t: 'En el dibujo monopolar debe mostrarse una vía a través del paciente desde la punta activa hasta la placa de retorno.', d: true, n: 'La corriente llega por el cuerpo al electrodo de retorno, alejado del punto de entrada. [[K4 s. 174]]' },
    { t: 'El desprendimiento parcial de la placa monopolar no supone riesgo térmico si el aparato sigue funcionando.', d: false, n: 'La reducción del contacto concentra la corriente en un área menor y puede provocar una quemadura. [[K4 s. 174]] [[K4 s. 177]]' },
    { t: 'Para la pinza bipolar es obligatoria una placa de retorno remota.', d: false, n: 'La vía de retorno está en la otra punta de la pinza. [[K4 s. 174]]' },
    { t: 'En el circuito monopolar, valorar el contacto de la placa con la piel forma parte de la investigación de la causa de una quemadura producida lejos de la punta activa.', d: true, n: 'Un contacto de retorno insuficiente puede explicar el daño tisular en la zona de la placa. [[K4 s. 174]]' },
  ],
};

VERI.sorular['htp-09-1'] = {
  no: 1, kagit: 'Paper A · Estadística',
  kok: 'En el formulario de datos de una unidad de recuperación se registran en columnas separadas el modelo de mascarilla utilizado, la intensidad de los escalofríos (ausente, leve, intensa), el número de episodios de escalofríos y la temperatura corporal.', kaynak: '[[K4 s. 189]]',
  onermeler: [
    { t: 'Los códigos numéricos asignados al modelo de mascarilla no dan por sí mismos un orden a las categorías.', d: true, n: 'Los códigos son solo etiquetas que distinguen unos modelos de otros. [[K4 s. 189]]' },
    { t: 'Ordenar la intensidad de ausente a intensa define numéricamente la diferencia entre leve e intensa.', d: false, n: 'Las categorías ordinales indican un orden de magnitud. La distancia entre ellas no está definida. [[K4 s. 189]]' },
    { t: 'El número de episodios es una variable discreta.', d: true, n: 'Los episodios completos se cuentan como números enteros. [[K4 s. 189]]' },
    { t: 'Que el termómetro registre la temperatura redondeada no cambia el carácter continuo de la variable de temperatura subyacente.', d: true, n: 'La resolución del instrumento de medida limita los decimales que se registran. [[K4 s. 189]]' },
    { t: 'La media aritmética de los códigos de escalofríos leves e intensos es necesariamente una categoría clínica definida.', d: false, n: 'Los números asignados a códigos ordinales no forman una medición con intervalos iguales. [[K4 s. 189]]' },
  ],
};

VERI.sorular['htp-09-2'] = {
  no: 2, kagit: 'Paper A · Estadística',
  kok: 'En un gráfico que muestra dos muestras independientes se indica que las barras de error son el error estándar de la media. La segunda muestra es cuatro veces mayor. Las desviaciones estándar muestrales son iguales en los dos grupos.', kaynak: '[[K4 s. 186–187]] [[K4 s. 189]]',
  onermeler: [
    { t: 'La barra de error del segundo grupo debe tener la misma longitud que la del primero.', d: false, n: 'El error estándar se obtiene dividiendo la desviación estándar entre la raíz cuadrada del tamaño de la muestra. [[K4 s. 187]]' },
    { t: 'El error estándar del segundo grupo es la mitad del error estándar del primero.', d: true, n: 'Multiplicar por cuatro el tamaño de la muestra duplica el denominador de la fórmula. [[K4 s. 187]]' },
    { t: 'La barra más corta indica que los individuos del segundo grupo se parecen más entre sí.', d: false, n: 'Las desviaciones estándar, que muestran la dispersión individual, son iguales en este ejemplo. [[K4 s. 187]]' },
    { t: 'Si en los dos grupos se hubiera dibujado la desviación estándar en lugar del error estándar, las longitudes de las barras serían iguales.', d: true, n: 'Las mediciones individuales de los grupos tienen la misma desviación estándar. [[K4 s. 187]]' },
    { t: 'Estas barras de error están diseñadas para abarcar el 95% de las observaciones individuales alrededor de la media.', d: false, n: 'El error estándar mide la variabilidad de la estimación de la media. [[K4 s. 186–187]]' },
  ],
};

VERI.sorular['htp-09-3'] = {
  no: 3, kagit: 'Paper A · Estadística',
  kok: 'En un estudio que compara dos métodos activos, los participantes no saben qué método reciben. En cambio, quien determina la puntuación de síntomas mediante entrevista ve la asignación.', kaynak: '[[K4 s. 188]] [[K4 s. 191]]',
  onermeler: [
    { t: 'Que el evaluador conozca la asignación puede ser una fuente de sesgo en la medición del resultado.', d: true, n: 'La expectativa del evaluador puede influir en la entrevista o en la puntuación. [[K4 s. 188]]' },
    { t: 'Usar un método activo en el grupo de comparación es compatible con el enmascaramiento.', d: true, n: 'El tratamiento estándar puede constituir el brazo de control. El enmascaramiento depende de a quién se le oculta la asignación. [[K4 s. 188]]' },
    { t: 'Que el participante esté enmascarado indica que el evaluador también lo está.', d: false, n: 'El acceso de cada una de las dos personas a la asignación se valora por separado. [[K4 s. 188]]' },
    { t: 'Decidir qué análisis será el principal después de ver los resultados equivale a haberlo planificado de antemano.', d: false, n: 'Un análisis elegido tras ver los resultados no puede interpretarse como una prueba predefinida. [[K4 s. 191]]' },
    { t: 'En un estudio pequeño, asignar con bloques equilibrados completos puede limitar la divergencia entre los tamaños de los grupos.', d: true, n: 'La distribución dentro de cada bloque se fija de antemano. Los lanzamientos independientes de una moneda no garantizan ese equilibrio. [[K4 s. 191]]' },
  ],
};

VERI.sorular['htp-09-4'] = {
  no: 4, kagit: 'Paper A · Estadística',
  kok: 'Un equipo repite en el ordenador el mismo diseño de investigación en dos condiciones. En la primera no hay diferencia real de tratamiento. En la segunda existe realmente la diferencia prevista en el diseño.', kaynak: '[[K4 s. 190]]',
  onermeler: [
    { t: 'Comunicar que se ha detectado una diferencia en la primera condición es un error de tipo II.', d: false, n: 'Rechazar una hipótesis nula verdadera es un error de tipo I. [[K4 s. 190]]' },
    { t: 'La proporción de repeticiones que detectan la diferencia en la segunda condición estima la potencia de la prueba.', d: true, n: 'La potencia es la probabilidad de rechazar la hipótesis nula cuando existe el efecto real especificado. [[K4 s. 190]]' },
    { t: 'Las repeticiones que pasan por alto la diferencia en la segunda condición contribuyen a la estimación de β.', d: true, n: 'No rechazar la hipótesis nula cuando existe una diferencia real es un error de tipo II. [[K4 s. 190]]' },
    { t: 'La proporción de repeticiones que no rechazan la hipótesis nula en la primera condición es la potencia de la prueba.', d: false, n: 'La potencia se evalúa cuando existe un efecto real. Aquí la hipótesis nula es verdadera. [[K4 s. 190]]' },
    { t: 'Si β aumenta en la segunda condición, la potencia también aumenta.', d: false, n: 'La suma de la potencia y β es uno. [[K4 s. 190]]' },
  ],
};

VERI.sorular['htp-09-5'] = {
  no: 5, kagit: 'Paper A · Estadística',
  kok: 'El software de calibración de un sensor de presión suma la misma constante positiva a todas las mediciones. No se elimina ninguna observación y no se redondea.', kaynak: '[[K4 s. 186–187]] [[K4 s. 189]]',
  onermeler: [
    { t: 'La media corregida aumenta en la misma constante.', d: true, n: 'Sumar la misma cantidad a cada término incrementa la suma en una cuantía igual al producto de esa cantidad por el número de observaciones. [[K4 s. 187]]' },
    { t: 'Aumenta la diferencia de cada observación respecto a la media de su grupo.', d: false, n: 'Como la medición y la media se desplazan juntas, se conservan las diferencias. [[K4 s. 189]]' },
    { t: 'Con esta corrección, la unidad de la varianza pasa a ser la unidad de presión.', d: false, n: 'La varianza se calcula a partir de desviaciones al cuadrado. Como la unidad de las mediciones no cambia, tampoco cambia la unidad de su cuadrado. [[K4 s. 189]]' },
    { t: 'La mediana también aumenta en una cantidad igual a la constante añadida.', d: true, n: 'El orden no cambia y los valores centrales se desplazan en la misma cantidad. [[K4 s. 189]]' },
    { t: 'Si la distribución inicial es simétrica, también lo es tras la traslación.', d: true, n: 'Se conservan las distancias a ambos lados del centro. [[K4 s. 186–187]]' },
  ],
};

SAYFALAR['rehber/sorular/05'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 5 · Paper A',
  baslik: 'Fisiología · preguntas de práctica',
  lede: 'Interprete el espacio muerto, el transporte de oxígeno y el ciclo cardiaco a partir de registros experimentales. Calcule la resistencia vascular y relacione el cambio de pH con la excitabilidad muscular. [[K4 s. 54–103]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-05-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/dersler/fizyoloji/11">Ventilación y espacio muerto</a> · <a href="#/dersler/fizyoloji/08">Transporte de oxígeno</a> · <a href="#/dersler/fizyoloji/28">Ciclo cardiaco</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/06">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/06'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 6 · Paper A',
  baslik: 'Farmacología · preguntas de práctica',
  lede: 'Calcule la cantidad de fármaco administrada en una infusión. En los ejemplos de bloqueo nervioso, inhibición plaquetaria, diuresis y efectos inotrópicos, empareje la observación con el lugar de acción del fármaco. [[K4 s. 104–137]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-06-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/dersler/farmakoloji/06b">Modelos compartimentales</a> · <a href="#/dersler/farmakoloji/11a">Anestésicos locales</a> · <a href="#/dersler/farmakoloji/22">Diuréticos</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/07">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/07'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 7 · Paper A',
  baslik: 'Anatomía · preguntas de práctica',
  lede: 'Siga las relaciones de vecindad de vasos y nervios en cinco casos, desde la órbita hasta el triángulo femoral. A partir de la ubicación en la imagen, decida qué función puede verse afectada. [[K4 s. 138–151]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-07-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio del Part I</a> · <a href="#/sinav/part1">Formato del examen Part I</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/08">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/08'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 8 · Paper A',
  baslik: 'Física · preguntas de práctica',
  lede: 'Prediga los cambios en experimentos de flujo, calor y humedad. Después interprete la escala del flujómetro y los puntos de contacto del circuito de electrocirugía. [[K4 s. 152–181]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-08-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio del Part I</a> · <a href="#/sinav/part1">Formato del examen Part I</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/09">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/09'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 9 · Paper A',
  baslik: 'Estadística · preguntas de práctica',
  lede: 'Examine un formulario de datos, barras de error y el diseño de un estudio clínico. Distinga la dispersión de las mediciones de la incertidumbre de la estimación de la media. [[K4 s. 182–191]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-09-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-5"></div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/hazirlik/part1">Plan de estudio del Part I</a> · <a href="#/sinav/part1">Formato del examen Part I</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/10">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/16'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 16 · SOE',
  baslik: 'Fisiología aplicada · ensayo oral',
  lede: 'Dibuje la evolución de la presión intracraneal al crecer una masa. En el segundo ensayo, explique por qué la sangre que sale de dos regiones del pulmón se oxigena de forma distinta. [[K4 s. 381–397]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-16-1">
<h3>Mismo aumento de volumen, distinta respuesta de presión</h3>
<p><b>Pregunta inicial.</b> Se vigila una masa que crece lentamente en un cráneo cerrado. En dos exploraciones sucesivas, el volumen de la masa aumenta en la misma cantidad. En el primer intervalo la presión intracraneal apenas cambia, mientras que en el segundo sube rápidamente. ¿Cómo lo explicaría dibujando una curva?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Qué escribe en los ejes del dibujo?</li>
<li>¿Qué contenidos se desplazan al principio para dejar sitio a la masa?</li>
<li>Si la presión arterial media a nivel del cerebro es constante, ¿cómo cambia la presión de perfusión en el segundo intervalo?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>El eje horizontal muestra el volumen añadido y el vertical, la presión intracraneal. El tramo inicial de escasa pendiente corresponde a la reserva de volumen conservada. [[K4 s. 388–389]]</li>
<li>En un cráneo rígido, el espacio que ocupa la masa puede compensarse al principio con una disminución del LCR y del volumen sanguíneo intracraneal. [[K4 s. 388]]</li>
<li>A medida que se agota la reserva, la curva se hace más empinada. El mismo aumento de volumen produce ahora un aumento de presión mayor. [[K4 s. 389]]</li>
<li>A la presión arterial media a nivel del cerebro se le resta la presión intracraneal. Con la presión arterial constante, la diferencia disminuye. [[K4 s. 389]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-16-2">
<h3>Distinto intercambio gaseoso en dos regiones pulmonares</h3>
<p><b>Pregunta inicial.</b> En un experimento, la entrada de aire de la primera región pulmonar se cierra por completo, mientras continúa el flujo sanguíneo. En la segunda región se mantienen tanto el flujo de aire como el flujo sanguíneo, pero se engrosa el tejido entre el alvéolo y el capilar. ¿Qué mecanismos limitan la oxigenación de la sangre que sale de ambas regiones?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Qué ocurre cuando la sangre que va a la primera región se mezcla con la sangre arterial?</li>
<li>¿Qué respuesta local puede reducir el flujo sanguíneo a la primera región?</li>
<li>En la segunda región, ¿cómo influyen el grosor de la membrana y la solubilidad del gas en la rapidez con que se alcanza el equilibrio?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>En la primera región, la ventilación es nula mientras persiste la perfusión. Esta sangre sale sin encontrar un alvéolo ventilado y forma un shunt. [[K4 s. 390–391]]</li>
<li>La mezcla a la salida de la sangre que no se ha oxigenado con el resto de la sangre reduce la PO₂ arterial. [[K4 s. 391]]</li>
<li>La hipoxia alveolar contrae las arterias pulmonares pequeñas. Parte del flujo se dirige hacia las regiones ventiladas. [[K4 s. 392]]</li>
<li>En la segunda región se ha alargado la distancia que el gas debe recorrer. Con la misma diferencia de presión, el CO₂, de mayor solubilidad, se equilibra más rápido que el oxígeno. [[K4 s. 391]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/dersler/fizyoloji/49">Presión intracraneal</a> · <a href="#/dersler/fizyoloji/14">Hipoxia y shunts</a> · <a href="#/dersler/fizyoloji/10">Difusión alveolar</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/17">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/17'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 17 · SOE',
  baslik: 'Farmacología aplicada · ensayo oral',
  lede: 'Distinga la rapidez de inicio de acción de un agente volátil de su potencia. En un bloqueo neuromuscular prolongado, explique cómo cambian su interpretación el registro de fármacos y la vía de degradación. [[K4 s. 398–423]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-17-1">
<h3>Curvas de dos agentes cuyas etiquetas se han borrado</h3>
<p><b>Pregunta inicial.</b> En un simulador se administran dos agentes volátiles a la misma presión parcial inspirada. Con ventilación y gasto cardiaco iguales, la presión alveolar de X se acerca antes al objetivo. Un residente deduce de esta observación que X es más potente. ¿Cómo valora esta deducción?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Cómo pasa del alvéolo a la sangre un agente con mayor solubilidad en sangre?</li>
<li>En un segundo experimento para comparar la potencia, ¿qué criterio de valoración elegiría?</li>
<li>¿Cómo afectaría a esta comparación que solo el grupo X incluyera pacientes que reciben opioides?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>El experimento cinético muestra la rapidez para alcanzar la presión parcial objetivo. La rapidez, por sí sola, no mide la potencia. [[K4 s. 411–412]]</li>
<li>El agente más soluble se acumula más en la sangre a la misma presión parcial. La captación de agente por la sangre hace más lenta la subida de la presión alveolar. [[K4 s. 411]]</li>
<li>En las mismas condiciones se aplica un estímulo quirúrgico estándar. Para cada agente se determina la concentración alveolar con la que la mitad de los pacientes permanece inmóvil. Una CAM menor corresponde a una potencia mayor. [[K4 s. 412]]</li>
<li>Los opioides reducen el requerimiento de CAM. Parte de la diferencia entre grupos puede deberse al fármaco concomitante. [[K4 s. 412]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-17-2">
<h3>Importancia del registro de fármacos en un bloqueo prolongado</h3>
<p><b>Pregunta inicial.</b> Al final de una intervención larga, el paciente tiene la temperatura baja y acidosis en la gasometría. Tras la última dosis del relajante muscular no se observa la recuperación esperada. En la nota de relevo se han confundido los nombres de atracurio y rocuronio. ¿Por qué es importante aclarar cuál de los dos se administró?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>Si se administró atracurio, ¿qué explica el registro de temperatura y pH?</li>
<li>Si se administró rocuronio, ¿cómo reduce el sugammadex el fármaco libre?</li>
<li>Cuando se usa neostigmina, ¿qué mecanismo puede afectar a la frecuencia cardiaca?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>La hipotermia y la acidosis enlentecen la degradación espontánea de Hofmann del atracurio. El bloqueo puede durar más. [[K4 s. 420]] [[K4 s. 422]]</li>
<li>El atracurio es un bencilisoquinolinio y el rocuronio, un aminoesteroide. Para determinar a qué fármaco se unirá el sugammadex, se verifica el registro de administración. [[K4 s. 419–421]]</li>
<li>El sugammadex retiene el rocuronio en su cavidad. Así disminuye el rocuronio libre. [[K4 s. 421]]</li>
<li>La neostigmina reduce la degradación de la acetilcolina. Como la estimulación muscarínica puede provocar bradicardia, se asocia un antimuscarínico. [[K4 s. 420–421]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/dersler/farmakoloji/09d">Cinética de los agentes inhalatorios</a> · <a href="#/dersler/farmakoloji/12c">Relajantes musculares no despolarizantes</a> · <a href="#/dersler/farmakoloji/12d">Agentes de reversión</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/18">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/18'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 18 · SOE',
  baslik: 'Anatomía aplicada · ensayo oral',
  lede: 'Describa en voz alta la localización anatómica, desde el movimiento del hemidiafragma hasta la lesión nerviosa y desde el corte de la pared abdominal hasta la distribución sensitiva. [[K4 s. 424–449]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-18-1">
<h3>Lesión en el cuello y hemidiafragma</h3>
<p><b>Pregunta inicial.</b> Tras una lesión en el lado derecho del cuello, la ecografía muestra que el hemidiafragma derecho no se mueve lo suficiente en la inspiración. El paciente describe además un dolor del mismo lado que podría proceder de la periferia del diafragma. ¿Cómo diferencia anatómicamente el hallazgo motor del sensitivo?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Con qué nervio y raíces relaciona la pérdida motora?</li>
<li>Si la lesión es unilateral, ¿por qué puede conservarse el movimiento de la cúpula contraria?</li>
<li>¿Supondría que el mismo nervio transmite el dolor procedente del borde del diafragma?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>Las fibras motoras del nervio frénico derecho llegan a la cúpula derecha. Una lesión cervical puede manifestarse con un signo motor en el tórax. [[K4 s. 438]]</li>
<li>El nervio frénico recibe fibras de las raíces C3–C5. La fuente principal de estas fibras es la raíz C4. [[K4 s. 438]]</li>
<li>La inervación motora de cada cúpula procede de su propio lado. Una lesión aislada del frénico derecho no interrumpe la vía motora del lado izquierdo. [[K4 s. 438]]</li>
<li>La sensibilidad de las cubiertas centrales del diafragma la transporta el frénico. En la sensibilidad de la parte periférica participan los nervios intercostales inferiores y subcostales. [[K4 s. 438–439]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-18-2">
<h3>Dos cortes distintos de la pared abdominal</h3>
<p><b>Pregunta inicial.</b> Un residente confunde los cortes ecográficos transversales de la pared abdominal anterior. En uno, los dos músculos rectos están contiguos en la línea media; en el otro, las capas musculares laterales están superpuestas. ¿Cómo rotula las imágenes usando el trayecto de los nervios?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Con qué nombres señala la línea que separa los dos rectos y el borde lateral del recto?</li>
<li>En el corte lateral, ¿entre qué dos músculos busca los nervios toracoabdominales?</li>
<li>El cambio de sensibilidad en la piel suprapúbica, ¿con qué rama de L1 es compatible?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>Entre los dos rectos está la línea alba, donde se unen las aponeurosis. El borde lateral del recto se sigue con la línea semilunar. [[K4 s. 441]]</li>
<li>En el corte lateral, el músculo más superficial es el oblicuo externo y el más profundo, el transverso del abdomen. Entre ellos se sitúa el oblicuo interno. [[K4 s. 440–442]]</li>
<li>El trayecto lateral de los nervios toracoabdominales discurre entre el oblicuo interno y el transverso. Las ramas que avanzan más medialmente llegan a la vaina del recto. [[K4 s. 442–443]]</li>
<li>La zona suprapúbica se relaciona con el nervio iliohipogástrico. La rama ilioinguinal, de origen L1, da sensibilidad a una parte de la región genital externa y al muslo contiguo. [[K4 s. 443]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/hazirlik/part2">Preparación del examen oral</a> · <a href="#/sinav/part2">Formato del examen Part II</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/19">Capítulo siguiente →</a></p></section>`,
};

SAYFALAR['rehber/sorular/19'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Guía de libros · Capítulo 19 · SOE',
  baslik: 'Mediciones clínicas · ensayo oral',
  lede: 'Interprete los registros del pulsioxímetro y del estimulador nervioso. Explique qué magnitud mide cada aparato y qué conclusión puede extraer del valor que aparece en pantalla. [[K4 s. 450–472]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-19-1">
<h3>Gasometría que cambia con saturación constante</h3>
<p><b>Pregunta inicial.</b> En la monitorización de un paciente anémico que recibe oxígeno, la sonda del dedo muestra una onda regular y una SpO₂ alta. En la gasometría arterial, en cambio, el CO₂ sube progresivamente. Explique cómo pueden coexistir estos tres hallazgos.</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Qué magnitud estima el porcentaje que da la sonda?</li>
<li>¿Qué información no da este porcentaje sobre la capacidad de transporte de oxígeno?</li>
<li>Si, al enfriarse el dedo, la onda se debilita, ¿cómo cambia su confianza en la nueva lectura?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>La sonda estima la fracción de hemoglobina oxigenada a partir de la absorción diferente de la luz roja e infrarroja. [[K4 s. 453–455]]</li>
<li>Una saturación alta no indica que la cantidad de hemoglobina sea suficiente. En la anemia, con la misma saturación, el contenido de oxígeno de la sangre es menor. [[K4 s. 384]] [[K4 s. 456]]</li>
<li>Con aporte de oxígeno, la saturación puede mantenerse mientras la ventilación es insuficiente. La gasometría aporta información adicional sobre la acumulación de CO₂. [[K4 s. 456]]</li>
<li>La vasoconstricción periférica reduce la señal pulsátil. Con la onda débil, resulta más difícil considerar el porcentaje en pantalla como una medición arterial fiable. [[K4 s. 456]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-19-2">
<h3>Mismo número de contracciones, distinta recuperación</h3>
<p><b>Pregunta inicial.</b> Un simulador muestra los registros del tren de cuatro de dos pacientes que se recuperan del bloqueo inducido por rocuronio. En ambos registros hay cuatro contracciones. En el primero, la última contracción es la mitad de la primera; en el otro, las cuatro contracciones tienen la misma amplitud. Pese al mismo número de respuestas, ¿por qué interpreta los registros de forma distinta?</p>
<h4>Preguntas adicionales</h4>
<ol>
<li>¿Cómo calcula el cociente del tren de cuatro en cada registro?</li>
<li>¿En qué registro se observa una disminución progresiva de la amplitud de las respuestas?</li>
<li>Para esta comparación, ¿hace falta una medición de contracción única previa al fármaco?</li>
</ol>
<details><summary>Apartados de la respuesta esperada</summary>
<ul class="iskelet">
<li>El número indica cuántas respuestas se ven. Para el cociente, la amplitud de la última respuesta de la misma serie se divide entre la amplitud de la primera. [[K4 s. 470]]</li>
<li>En el primer registro el cociente es 0,5. La disminución progresiva de la amplitud de las respuestas sucesivas es compatible con un bloqueo no despolarizante residual, aunque hayan vuelto las cuatro respuestas. [[K4 s. 470–471]]</li>
<li>En el segundo registro el cociente es 1. En esta serie no disminuye la amplitud de las respuestas. Este registro muestra una recuperación neuromuscular más avanzada que el primero. [[K4 s. 470–471]]</li>
<li>En el tren de cuatro, la primera contracción es la referencia para las demás. En cambio, con el estímulo único, para interpretar la amplitud se necesita un control previo al bloqueo. [[K4 s. 470]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Trabaje en el atlas</h2>
<p><a href="#/hazirlik/part2">Preparación del examen oral</a> · <a href="#/sinav/part2">Formato del examen Part II</a></p>
<p class="small"><a href="#/rehber/sorular">← Todos los capítulos</a> · <a href="#/rehber/sorular/20">Capítulo siguiente →</a></p></section>`,
};
