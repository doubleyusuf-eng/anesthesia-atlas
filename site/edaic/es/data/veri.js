/* Etkileşimli bileşenlerin verisi. Metinlerdeki [[S.. s. ..]] işaretleri data/kaynaklar.js'e bağlanır.
   Bu atlas için yazılmış örnekler (MTF sorusu, şematik grafi, puan senaryoları) öyle etiketlenir. */
window.VERI = {};

/* Giriş: tıp diplomasından EDAIC'e yol */
VERI.yol = [
  { k: 'Título de medicina', s: 'inicio', h: 'El único requisito para la Part I',
    t: 'A la Part I puede presentarse cualquier médico licenciado en una facultad de medicina, sea cual sea su nacionalidad. En la inscripción se sube una copia del título de medicina en su idioma original. Si el título no está en uno de los idiomas del examen, también se pide su traducción jurada al inglés; como el turco es uno de los idiomas del examen, un título en turco no necesita traducción. [[S7 s. 8]] [[S2]]' },
  { k: 'OLA / HOLA', s: 'abril · opcional', h: 'Examen de prueba',
    t: 'Es una evaluación por ordenador con la misma estructura y la misma puntuación que la Part I, y se realiza cada año en abril. Los candidatos de Turquía eligen la HOLA, que se hace desde casa. El informe compara el rendimiento por ejercicio y por área temática con las medias nacionales y generales de los candidatos del mismo año de formación. [[S4]]' },
  { k: 'Part I', s: 'septiembre · escrito', h: 'Dos ejercicios, 120 preguntas, 600 enunciados',
    t: 'Puede realizarse en cualquier etapa de la formación. Para aumentar las posibilidades de éxito, el Comité del Examen recomienda presentarse después del 3.er año de la formación como especialista. El aprobado de la Part I no caduca. [[S6 s. 3]] [[S7 s. 9]]' },
  { k: 'Part II', s: 'febrero–diciembre · oral', h: 'Cuatro exámenes orales en un solo día',
    t: 'Se realiza tras aprobar la Part I. Requisito: un título de especialista en anestesiología que otorgue autorización de ejercicio sin restricciones, o estar en el último año de formación en un país miembro de la Región Europea de la Organización Mundial de la Salud (incluida Turquía) o en Brasil. El Comité recomienda presentarse después del 5.º año. El candidato que no aprueba puede volver a presentarse sin límite de tiempo; el aprobado de la Part I sigue vigente. [[S7 s. 8–9]] [[S6 s. 13]]' },
  { k: 'Título de especialista', s: 'para residentes de último año', h: 'El diploma se expide al recibir el título de especialista',
    t: 'El diploma del candidato que aprueba la Part II siendo residente de último año se concede cuando la ESAIC recibe una copia del título de especialista que otorga autorización de ejercicio sin restricciones. El documento debe enviarse en cuanto se obtenga. [[S7 s. 8]]' },
  { k: 'EDAIC', s: 'Título de DESAIC', h: 'Diploma digital',
    t: 'A los candidatos que aprueban se les envía por correo electrónico un diploma digital verificable mediante cadena de bloques. Los diplomados usan el título de DESAIC (Diplomate of the ESAIC) y pueden asistir con descuento a la ceremonia de diplomas del congreso Euroanaesthesia. [[S1]] [[S7 s. 6]]' },
];

/* Part II: dört SOE */
VERI.soe = [
  { id: 1, grup: 'basic', yari: 'Mañana · ciencias básicas', bas: 'Fisiología y anatomía',
    t: 'Comienza con una pregunta de fisiología entregada 10 minutos antes. Pueden preguntarse todos los temas de fisiología y fisiopatología. Al menos una pregunta trata de anatomía de interés para el anestesista. [[S6 s. 7]]' },
  { id: 2, grup: 'basic', yari: 'Mañana · ciencias básicas', bas: 'Farmacología y medición clínica',
    t: 'Comienza con una pregunta de farmacología entregada 10 minutos antes y abarca la farmacología aplicada de interés para el anestesista. Al menos una pregunta es de medición clínica. [[S6 s. 7]]' },
  { id: 3, grup: 'clin', yari: 'Tarde · clínica', bas: 'Anestesia y manejo de incidentes críticos',
    t: 'Comienza con un escenario de anestesia entregado 10 minutos antes. Después se pasa a temas como la anestesia regional y las subespecialidades de la anestesia. Al menos una pregunta trata del manejo de un incidente crítico relacionado con el paciente. [[S6 s. 7]]' },
  { id: 4, grup: 'clin', yari: 'Tarde · clínica', bas: 'Cuidados intensivos y medicina de urgencias',
    t: 'Comienza con un escenario de cuidados intensivos entregado 10 minutos antes. Siguen un tema de medicina interna que puede estar relacionado con el escenario, la medicina de urgencias y temas generales de interés para el anestesiólogo o el intensivista. En este SOE se evalúa la interpretación de imágenes relacionadas con la anestesia y los cuidados intensivos. [[S6 s. 7]] [[S7 s. 6]]' },
];

/* Part I soru biçimi: bu atlas için yazılmış örnek (resmi soru değildir) */
VERI.mtf = {
  kok: 'Desplaza a la derecha la curva de disociación de la oxihemoglobina:',
  kagit: 'Paper A · ciencias básicas (fisiología)', kaynak: '[[K1 s. 32–33]]',
  onermeler: [
    { t: 'Aumento de la temperatura corporal', d: true, n: 'Verdadero. El aumento de temperatura desplaza la curva a la derecha: la afinidad disminuye y resulta más fácil ceder oxígeno al tejido. [[K1 s. 32]]' },
    { t: 'Aumento del nivel de 2,3-DPG en el eritrocito', d: true, n: 'Verdadero. El 2,3-DPG se une a las cadenas β de la desoxihemoglobina, estabiliza esa estructura y reduce la afinidad: desplazamiento a la derecha. [[K1 s. 32–33]]' },
    { t: 'Aumento del pH arterial a 7,50', d: false, n: 'Falso. La alcalosis desplaza la curva a la izquierda y aumenta la afinidad. Lo que la desplaza a la derecha es la acidosis. [[K1 s. 32–33]]' },
    { t: 'Aumento de la PaCO₂', d: true, n: 'Verdadero. Efecto Bohr: el aumento de la PCO₂ o el descenso del pH desplaza la P50 hacia valores de PO₂ más altos; la curva se desplaza a la derecha. [[K1 s. 32]]' },
    { t: 'Aumento de la proporción de hemoglobina fetal', d: false, n: 'Falso. La HbF desplaza la curva a la izquierda. El 2,3-DPG solo se une a las cadenas β de la globina y no puede unirse a las cadenas γ de la HbF; esto aumenta la afinidad de la HbF por el O₂. [[K1 s. 33]]' },
  ],
};

/* Beklenen bilgi alanları ve sınandıkları yer. 1 = rehberde açıkça; 2 = rehberde dolaylı. [[S6 s. 4–9]] */
VERI.alanlar = [
  { id: 'fizyoloji', ad: 'Fisiología y bioquímica', grup: 'basic', yer: { A: 1, s1: 1 },
    ozet: 'Fisiología y bioquímica normales y patológicas: fisiología respiratoria y cardiovascular, neurofisiología; fisiología renal y hepática, endocrinología; fisiología del embarazo, la infancia y el envejecimiento; coagulación y regulación ácido-base; medición fisiológica (presión arterial, gasto cardíaco, función pulmonar, renal y hepática, análisis de gases en sangre, coagulación). [[S6 s. 4]]',
    p2: 'El SOE 1 comienza con una pregunta de fisiología entregada 10 minutos antes. La fisiología cardiovascular y respiratoria se pregunta con detalle. También debe conocerse bien la aplicación de la neurofisiología y de la fisiología renal y hepática a la anestesia y los cuidados intensivos. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'anatomi', ad: 'Anatomía', grup: 'basic', yer: { A: 1, s1: 1 },
    ozet: 'Anatomía de la cabeza, el cuello, el tórax, la columna y el conducto vertebral; nervios periféricos y sistema vascular; referencias de superficie de las estructuras relacionadas. [[S6 s. 4]]',
    p2: 'En el SOE 1 al menos una pregunta trata de anatomía de interés para el anestesista. Se espera conocer la anatomía básica de las zonas donde se colocan agujas, cánulas, tubos endotraqueales y endobronquiales, así como la anatomía aplicada del corazón y del pulmón. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'farmakoloji', ad: 'Farmacología', grup: 'basic', yer: { A: 1, s2: 1 },
    ozet: 'Principios básicos de la acción de los fármacos; farmacocinética y farmacodinamia; interacción receptor-fármaco; propiedades fisicoquímicas y formulaciones de los fármacos; efectos y toxicidad de los fármacos; farmacología de los fármacos usados en anestesia y en medicina interna. [[S6 s. 4]]',
    p2: 'El SOE 2 comienza con una pregunta de farmacología entregada 10 minutos antes. Los principios de farmacocinética y farmacodinamia se preguntan con detalle. Deben conocerse bien la farmacología y la toxicología de los fármacos anestésicos y de los fármacos de uso frecuente en cuidados intensivos. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'fizik', ad: 'Física y principios de medición', grup: 'basic', yer: { A: 1, s2: 1 },
    ozet: 'Sistema de unidades SI; propiedades de líquidos, gases y vapores; leyes de los gases y los líquidos aplicadas a manómetros, reguladores de presión, caudalímetros, vaporizadores y circuitos respiratorios; aspectos relevantes de la electricidad, la óptica, la espectrofotometría y la medición de la temperatura; principios de funcionamiento de los equipos de anestesia y monitorización de uso común; riesgos eléctricos, de incendio y de explosión en el quirófano. [[S6 s. 4]]',
    p2: 'En el SOE 2 al menos una pregunta es de medición clínica. Principio de funcionamiento, limitaciones, exactitud y fuentes de error de los monitores; física de gases y vapores; seguridad eléctrica; principios de funcionamiento, características de seguridad y causas de fallo de la máquina de anestesia y de los ventiladores. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'istatistik', ad: 'Estadística', grup: 'basic', yer: { A: 1, s2: 2 },
    ozet: 'Principios básicos del procesamiento de datos, teoría de la probabilidad, distribución de la población; aplicación de pruebas de significación paramétricas y no paramétricas. [[S6 s. 4]]',
    p2: 'La guía menciona, en el apartado de farmacología, que para juzgar el valor de los artículos hay que conocer el significado de los protocolos de investigación y de los métodos estadísticos; no vincula la estadística a ningún SOE concreto. [[S6 s. 9]]' },
  { id: 'klinik', ad: 'Anestesia clínica', grup: 'clin', yer: { B: 1, s3: 1 },
    ozet: 'Evaluación preoperatoria y enfermedades concomitantes; interpretación de imágenes como radiografía, ECG, ecografía, PET y RM, de pruebas de función respiratoria, de datos de cateterismo cardíaco y de resultados bioquímicos; sistemas de puntuación como la ASA. Técnicas de anestesia general y regional, agentes, equipos, monitorización, infusiones y complicaciones; anestesia y analgesia obstétricas; reanimación neonatal; necesidades especiales de grupos como los pacientes pediátricos, los de edad avanzada y los sometidos a cirugía cardiotorácica o neurocirugía. Cuidados perioperatorios, urgencias perioperatorias, analgesia postoperatoria; manejo de complicaciones e incidentes. [[S6 s. 5]]',
    p2: 'El SOE 3 comienza con un escenario de anestesia; siguen temas como la anestesia regional y las subespecialidades; al menos una pregunta trata del manejo de incidentes críticos. Se preguntan los principios y la práctica de la anestesia pediátrica, cardíaca y obstétrica y de la neuroanestesia, pero no se espera una amplia experiencia en estas áreas. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'yogun', ad: 'Cuidados intensivos', grup: 'clin', yer: { B: 1, s4: 1 },
    ozet: 'Principios de diagnóstico y manejo de pacientes quirúrgicos y médicos en cuidados intensivos generales, escalas pronósticas; insuficiencia circulatoria y respiratoria, ventilación artificial; infección, sepsis, antimicrobianos; equilibrio hidroelectrolítico, cristaloides y coloides, sangre y hemoderivados, nutrición parenteral y enteral; trastornos ácido-base, cetoacidosis diabética, síndrome hiperosmolar e intoxicaciones agudas; insuficiencia renal, incluidas la diálisis y la hemodiafiltración venovenosa continua; situaciones neuroquirúrgicas y neurológicas agudas; politraumatismo, quemaduras, fallo multiorgánico; principios de toma de decisiones éticas. [[S6 s. 5]]',
    p2: 'El SOE 4 comienza con un escenario de cuidados intensivos; siguen un tema de medicina interna que puede estar relacionado con el escenario, la medicina de urgencias y preguntas de interés general. [[S6 s. 7]]' },
  { id: 'acil', ad: 'Reanimación y urgencias', grup: 'clin', yer: { B: 1, s4: 1 },
    ozet: 'Reanimación cardiopulmonar; técnicas de soporte vital básico y avanzado. Medicina de urgencias: atención prehospitalaria; primera atención en urgencias médicas y quirúrgicas, incluido el trauma. [[S6 s. 5]]',
    p2: 'Se espera que conozca los algoritmos de reanimación y soporte vital para todos los grupos de edad, la atención prehospitalaria y el transporte intrahospitalario e interhospitalario. Abordar las situaciones críticas de forma desordenada y no seguir los protocolos de SVA es una causa frecuente de suspenso: la evaluación debe basarse en el ABCDE y, una vez iniciada la RCP, en las 4H y las 4T; cuando proceda, deben seguirse las guías del ERC. [[S6 s. 10]]' },
  { id: 'agri', ad: 'Dolor', grup: 'clin', yer: { B: 1 },
    ozet: 'Fisiología del dolor; métodos utilizables en el tratamiento del dolor; manejo psicológico del paciente con dolor y concepto de atención multidisciplinar; control del dolor y de los síntomas en la fase terminal. En el Paper B el dolor se incluye en el apartado de «anestesia especial». [[S6 s. 5]] [[S6 s. 6]]',
    p2: 'En la Part II puede preguntarse cualquier aspecto de la medicina del dolor: fisiología del dolor, diferencia entre dolor agudo y crónico, tratamiento farmacológico, otros métodos, manejo psicológico, atención multidisciplinar y fase terminal. La guía no vincula el dolor a ningún SOE concreto. [[S6 s. 10]]' },
  { id: 'goruntu', ad: 'Interpretación de imágenes', grup: 'clin', yer: { B: 1, s4: 1 },
    ozet: 'La interpretación de imágenes médicas como radiografía, ECG, ecografía, PET y RM en la evaluación preoperatoria está comprendida en la anestesiología clínica. [[S6 s. 5]]',
    p2: 'En el SOE 4 se evalúa la interpretación de imágenes relacionadas con el tratamiento anestésico y de cuidados intensivos; en los orales clínicos se usan radiografías, imágenes de TC, RM y ecografía. Puede aparecer cualquier tipo de imagen médica. Debe interpretarla de forma sistemática y saber explicar su método al examinador. [[S6 s. 7]] [[S6 s. 11]] [[S7 s. 6]]' },
];

/* Part II puan senaryoları: her SOE için 5 konu × 2 sınavcı (bu atlas için örnek) */
(function () {
  const all = (v) => Array.from({ length: 10 }, () => v);
  const mix = (twos, ones) => Array.from({ length: 10 }, (_, i) => (i < twos ? 2 : i < twos + ones ? 1 : 0));
  VERI.puanSenaryo = [
    { id: 'ust', ad: 'Todo «aprobado»', p: [all(2), all(2), all(2), all(2)] },
    { id: 'esik', ad: 'Aprobado por el mínimo', p: [mix(5, 5), mix(5, 5), mix(5, 5), mix(5, 5)] },
    { id: 'kotu', ad: 'Un SOE salió mal', p: [all(2), mix(0, 5), all(2), all(2)] },
    { id: 'dengesiz', ad: 'Brillante por la mañana, al límite por la tarde', p: [all(2), all(2), all(1), all(1)] },
    { id: 'sinirda', ad: 'Todo «al límite»', p: [all(1), all(1), all(1), all(1)] },
  ];
})();

/* Hazırlık: klinik senaryo yapısı (rehberdeki örnek üzerinden) [[S6 s. 10]] */
VERI.senaryo = {
  vaka: 'Varón de 67 años, 100 kg y 1,67 m de estatura; se planea la reparación electiva de un aneurisma de aorta abdominal de 10 cm. Tuvo un infarto de miocardio hace seis meses y tiene diabetes no insulinodependiente desde hace más de 10 años. «Discuta el manejo anestésico de este caso».',
  adimlar: [
    { k: 'Identifique los problemas', t: 'El problema primario es el aneurisma y su reparación: ¿qué exigirá la operación? Problemas secundarios: el paciente es obeso (IMC ≈ 35,9 kg/m²), sus problemas cardiovasculares aún no están cuantificados y es diabético.', ex: 'El manejo anestésico comienza en la planta.' },
    { k: 'Anamnesis, exploración, pruebas', t: 'Una historia clínica completa centrada en estos problemas; la exploración y las pruebas adecuadas que revelen las posibles complicaciones.', ex: 'Indique qué pruebas solicita y por qué.' },
    { k: 'Elección de la técnica', t: 'La elección de la técnica anestésica y su justificación.', ex: 'Apóyese en métodos habituales en su propio centro y que conozca bien; no se desvíe hacia vías que no conoce por creer que es lo que el examinador quiere oír.' },
    { k: 'Monitorización', t: 'Monitorización adecuada al caso.', ex: 'El examinador no puede dar por hecho que usted comprueba un monitor: tiene que decirlo.' },
    { k: 'Manejo de complicaciones', t: 'Prevención y manejo de las complicaciones esperadas.', ex: 'El examinador puede cuestionar su respuesta para ver si está seguro de su postura; se acepta una opinión razonada y basada en la evidencia.' },
    { k: 'Analgesia postoperatoria', t: 'Control del dolor tras la operación.', ex: 'Este tema puede ocupar por sí solo la mayor parte del tiempo; el examinador puede cortarlo de golpe y pasar a otro tema. Esto no significa que no esté satisfecho con la respuesta.' },
  ],
};

/* Hazırlık: akciğer grafisi okuma sistemi [[S6 s. 11]]; çizim şematik, gerçek grafi değildir */
VERI.grafi = [
  { k: 'Marcador y proyección', hl: ['hl-mark'], t: 'Lea primero el marcador de lateralidad (R/L) y la proyección (PA, AP, decúbito). El esquema representa una radiografía de UCI tomada en proyección AP en decúbito. En esta proyección, la silueta cardíaca parece mayor de lo que es.' },
  { k: 'Calidad', hl: ['hl-rot', 'hl-pen', 'hl-insp'], t: 'Penetración, rotación e inspiración. Criterios habituales: no hay rotación si los extremos mediales de las clavículas equidistan de la apófisis espinosa; la penetración es suficiente si se distinguen las vértebras tras la silueta cardíaca; la inspiración es suficiente si se ven unas 6 costillas anteriores o 10 posteriores por encima del diafragma.' },
  { k: 'Zonas', hl: ['hl-soft', 'hl-bone', 'hl-lung', 'hl-heart', 'hl-med', 'hl-dia', 'hl-abd'], seq: true, t: 'En orden: tejidos blandos fuera del tórax, huesos, pulmones, corazón, mediastino, diafragma y abdomen visible. Seguir siempre el mismo orden evita que se le pase por alto una zona.' },
  { k: 'Dispositivos y artefactos', hl: ['hl-dev'], t: 'Identifique uno por uno los dispositivos colocados por el cirujano o el anestesista: tubo endotraqueal, catéter venoso central, sonda nasogástrica, electrodos de ECG. Localice la punta de cada uno.' },
  { k: 'Propuesta diagnóstica', hl: ['hl-dx'], t: 'En este esquema la punta del tubo endotraqueal está a nivel de la carina: el tubo está demasiado introducido y hay riesgo de que entre en el bronquio principal derecho. (En el adulto, con la cabeza en posición neutra, suele buscarse que la punta quede unos centímetros por encima de la carina.)' },
  { k: 'Repercusión clínica', hl: ['hl-dx'], t: 'Comente el efecto del hallazgo en el manejo: riesgo de ventilación unipulmonar, atelectasia izquierda e hipoxemia; retirar parcialmente el tubo, reevaluar los ruidos respiratorios bilaterales y la capnografía y, si es necesario, repetir la radiografía.' },
];

/* Hazırlık: çevrim içi Part II için donanım ve oda [[S10 s. 3–5]] [[S6 s. 11]] */
VERI.ekipman = [
  { t: 'Una sala privada en la que nadie entre, con la puerta cerrada, silenciosa y bien iluminada. La fuente de luz principal (por ejemplo, una ventana) no debe estar a su espalda ni a su lado.', r: '[[S10 s. 4]]' },
  { t: 'Un portátil con cámara integrada (no se admiten tabletas ni teléfonos). La cámara debe mostrar su cara y la parte superior del pecho, como en la foto del documento de identidad.', r: '[[S10 s. 4]]' },
  { t: 'Internet por cable o wifi estable. Pruebe la conexión con semanas de antelación; para una videollamada de Zoom fluida se recomienda una velocidad estable de al menos 10–20 Mbps.', r: '[[S10 s. 4]]' },
  { t: 'Unos buenos auriculares con cable y micrófono. No se recomienda el Bluetooth; no pueden usarse el altavoz ni el micrófono integrados del ordenador.', r: '[[S10 s. 4]]' },
  { t: 'La última versión de Zoom debe estar instalada en el ordenador del examen. La cuenta de Zoom debe haberse creado con la misma dirección de correo que utiliza en myESAIC.', r: '[[S10 s. 4]]' },
  { t: 'En la mesa solo el ordenador, el ratón, unas hojas blancas sin usar, unos bolígrafos negros estándar y un vaso de agua. Bolígrafos negros que no escriban demasiado fino, para poder dibujar gráficos.', r: '[[S10 s. 3]] [[S6 s. 11]]' },
  { t: 'El teléfono encendido pero en silencio o en vibración, fuera de su alcance (preferiblemente en otra habitación); se mostrará cuando el supervisor lo pida.', r: '[[S10 s. 3–4]]' },
  { t: 'Cuando el supervisor lo pida, se mostrará la sala con la cámara, se compartirá la pantalla y se cederá el control del ordenador con la función «dar control» de Zoom.', r: '[[S10 s. 4–5]]' },
  { t: 'Antes de cada sesión se mostrarán el papel y el bolígrafo al supervisor; las preguntas y las notas se romperán y se tirarán inmediatamente después de cada sesión.', r: '[[S10 s. 3]] [[S10 s. 5]]' },
  { t: 'Participe en la sesión de prueba (mock-test). El examen suele ser en fin de semana; otras personas también pueden usar el ancho de banda de su casa, y la conexión de su hospital puede ser mejor.', r: '[[S6 s. 11]]' },
];

/* Hazırlık listem (tarayıcıda saklanır) */
VERI.liste = [
  { g: 'Antes de inscribirse', m: [
    { id: 'uygun', t: 'Antes de inscribirse en la Part I, compruebe en la lista de países de la ESAIC que su título de especialista es admisible para la Part II. Comprobar la admisibilidad es responsabilidad del candidato.', r: '[[S11]] [[S2]]' },
    { id: 'hesap', t: 'Compruebe que puede entrar en su cuenta de myESAIC antes de que se abra la inscripción; añada exam@esaic.org e info@esaic.org a los remitentes de confianza.', r: '[[S2]]' },
    { id: 'dil', t: 'Elija bien desde el principio el idioma del examen y el centro: cambiar cualquiera de los dos exige cancelar la inscripción (50 € de gastos de gestión). Una vez cerrado el plazo de inscripción, no se admiten cambios.', r: '[[S2]] [[S3]]' },
    { id: 'erken', t: 'Inscríbase pronto: las plazas de los centros y de los idiomas de la Part II son limitadas y no hay lista de espera para un centro completo.', r: '[[S2]] [[S3]]' },
    { id: 'kural', t: 'Lea y acepte las normas para los candidatos (normas de la Part I, acuerdo del candidato de la Part II, política de cancelación).', r: '[[S2]] [[S10]]' },
    { id: 'vize', t: 'Si va a examinarse en el extranjero, solicite el visado al mismo tiempo que la inscripción; si se deniega el visado, no se reembolsa la tasa.', r: '[[S2]] [[S3]]' },
  ] },
  { g: 'Preparación de la Part I', m: [
    { id: 'plan', t: 'Convierta la lista de conocimientos esperados en un plan de estudio: Paper A ciencias básicas, Paper B temas clínicos.', r: '[[S6 s. 4–6]]' },
    { id: 'hola', t: 'Haga la HOLA de abril y determine sus áreas débiles según el informe por áreas temáticas.', r: '[[S4]]' },
    { id: 'strateji', t: 'Elija una estrategia para las MTF y póngala en práctica con control de tiempo en un examen de prueba.', r: '[[S6 s. 6]]' },
    { id: 'aktar', t: 'En el examen en papel, prevea unos 30 minutos para pasar las respuestas a la hoja de lectura óptica.', r: '[[S6 s. 6]]' },
    { id: 'ornek', t: 'Use las preguntas de ejemplo de la ESAIC (también hay en turco) y la aplicación EDAIC Trainer.', r: '[[S5]] [[S13]]' },
  ] },
  { g: 'Preparación de la Part II', m: [
    { id: 'sunum', t: 'Practique la presentación y la discusión de casos con sus formadores y compañeros. Esto es aún más importante si no se examina en su lengua materna.', r: '[[S6 s. 10]] [[S6 s. 13]]' },
    { id: 'yapi', t: 'Practique la presentación del caso clínico siempre con la misma estructura: problemas, evaluación, técnica, monitorización, complicaciones, analgesia postoperatoria.', r: '[[S6 s. 10]]' },
    { id: 'goruntu', t: 'Practique la lectura sistemática de las imágenes (p. ej., la radiografía de tórax) y la explicación en voz alta de su sistema.', r: '[[S6 s. 11]]' },
    { id: 'cizim', t: 'Practique dibujar con sus valores los gráficos y diagramas de uso frecuente (p. ej., curvas de disociación de la oxihemoglobina, curvas de farmacocinética y farmacodinamia).', r: '[[S6 s. 11]]' },
    { id: 'als', t: 'Manténgase al día sobre los algoritmos de reanimación para todos los grupos de edad y las guías del ERC; aborde la situación crítica con el ABCDE.', r: '[[S6 s. 10]]' },
    { id: 'vivac', t: 'Considere el curso VIVAC y el taller de examen de prueba de la Part II para familiarizarse con el formato del examen.', r: '[[S5]]' },
  ] },
  { g: 'Día del examen', m: [
    { id: 'kimlik', t: 'Lleve la carta de invitación y un documento de identidad válido (preferiblemente el pasaporte); el candidato cuya identidad no pueda verificarse no es admitido al examen.', r: '[[S6 s. 11]] [[S8]]' },
    { id: 'p1saat', t: 'En la Part I, esté preparado 30 minutos antes de cada ejercicio. Quien llegue tarde no podrá realizar ese ejercicio y suspenderá la Part I.', r: '[[S8]]' },
    { id: 'p2saat', t: 'En la Part II esté en su sitio al menos 15 minutos (30 minutos en el examen en línea) antes de cada SOE.', r: '[[S6 s. 12]] [[S10 s. 2–3]]' },
    { id: 'cihaz', t: 'No introduzca ningún dispositivo, reloj incluido, en la sala de preparación ni en la sala de examen; aunque esté apagado o en modo avión, es motivo de descalificación.', r: '[[S10 s. 2]]' },
    { id: 'anonim', t: 'Preséntese solo con su número de candidato; no diga su nombre ni su hospital.', r: '[[S10 s. 2]]' },
  ] },
];

/* Yıllık takvim (2026–2027 döngüsü, 21 Kasım 2026'da ESAIC sayfalarında yazan tarihler) */
VERI.takvim = [
  { ay: 0, c: 'ola kayit', k: 'Se abre la inscripción a la HOLA', t: 'La inscripción individual se abre el 6 de enero de 2027 a las 13:30 CET y se cierra el 10 de marzo de 2027. [[S4]]' },
  { ay: 1, c: 'ola kayit', k: 'Termina la inscripción en grupo a la HOLA', t: 'La inscripción colectiva (en grupo) a cargo de los responsables de formación se cierra el 5 de febrero de 2027 a las 13:30 CET. [[S4]]' },
  { ay: 1, c: 'p2', k: 'Comienza la Part II', t: 'La Part II se realiza en distintos centros entre febrero y diciembre. La primera sesión de 2027 es del 19 al 21 de febrero, en línea (francés/inglés). [[S3]]' },
  { ay: 2, c: 'ola kayit', k: 'Termina la inscripción a la HOLA', t: 'La inscripción individual se cierra el 10 de marzo de 2027. [[S4]]' },
  { ay: 2, c: 'p2', k: 'Part II Ankara', t: 'Del 19 al 21 de marzo de 2027. El candidato está en el centro; los examinadores se conectan por Zoom. [[S3]]' },
  { ay: 3, c: 'ola', k: 'OLA · HOLA', t: 'OLA el 16 de abril de 2027 (solo para Moldavia, Eslovenia y la Bélgica francófona); HOLA del 22 de abril al 4 de mayo de 2027, desde casa. [[S4]]' },
  { ay: 5, c: 'p1 kayit', k: 'Termina la inscripción a la Part I', t: 'En 2026 la inscripción se cerró el 11 de junio a las 23:59. El periodo de inscripción de 2027 aún no se ha anunciado. [[S2]]' },
  { ay: 6, c: 'p2', k: 'Part II Esmirna', t: 'Del 2 al 4 de julio de 2027. El candidato está en el centro; los examinadores se conectan por Zoom. [[S3]]' },
  { ay: 8, c: 'p1', k: 'Part I', t: '11 de septiembre de 2027, sábado. En Europa el Paper A es por la mañana y el Paper B por la tarde. [[S2]] [[S6 s. 6]]' },
  { ay: 9, c: 'p2', k: 'Part II Estambul', t: '9–10 de octubre de 2027. [[S3]]' },
  { ay: 10, c: 'p2 kayit', k: 'Se abre la inscripción a la Part II', t: 'La inscripción para los exámenes de 2027 se abrió el 17 de noviembre de 2026. El 2 de diciembre se abren a todos las plazas restantes; el 15 de diciembre se abre un número limitado de plazas adicionales para inglés, portugués y turco. [[S3]]' },
  { ay: 11, c: 'p2 kayit', k: 'Termina la inscripción a la Part II', t: '21 de diciembre de 2026, 23:59 CET. Después de esta fecha no es posible inscribirse. [[S3]]' },
];
