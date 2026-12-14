/* Fizyoloji Ek ders 75 · Transplantasyon immünolojisi ve anestezinin bağışıklık işlevine etkisi
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, s. 320–324).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K2 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek75-1'] = {
  no: 1, kok: 'Sobre el rechazo del injerto y la reacción del aloinjerto:', kagit: 'Paper A · fisiología, lección complementaria 75', kaynak: '[[K2 s. 320]]',
  onermeler: [
    { t: 'El rechazo hiperagudo se desarrolla en los primeros 4 días tras el trasplante en un receptor previamente sensibilizado.', d: false, n: 'Falso. Ese es el rechazo acelerado. El rechazo hiperagudo se produce en minutos, cuando anticuerpos citotóxicos preexistentes en el huésped se unen a los antígenos HLA de clase I del endotelio del injerto. [[K2 s. 320]]' },
    { t: 'En la fase de sensibilización los antígenos HLA de clase II interactúan con los linfocitos T colaboradores y los de clase I con los T citotóxicos.', d: true, n: 'Verdadero. En ese momento los macrófagos liberan IL-1. [[K2 s. 320]]' },
    { t: 'La IL-2 liberada por los linfocitos T colaboradores estimulados por el antígeno y la IL-1 activa a los linfocitos T citotóxicos.', d: true, n: 'Verdadero. En la fase de destrucción, los linfocitos T citotóxicos activados ejercen un efecto tóxico directo sobre las células del injerto. [[K2 s. 320]]' },
    { t: 'La reacción aguda del injerto contra el huésped (GVHR) comienza típicamente a los 100 días del trasplante o después.', d: false, n: 'Falso. La GVHR aguda puede aparecer en las primeras 4 semanas; a partir de los 100 días es GVHR crónica. [[K2 s. 320]]' },
    { t: 'En el rechazo crónico la función del tejido se pierde lentamente a lo largo de meses o años; el estrechamiento arteriolar conduce a isquemia del injerto.', d: true, n: 'Verdadero. Puede deberse a la respuesta celular, a la respuesta de anticuerpos o a ambas. [[K2 s. 320]]' },
  ],
};
VERI.sorular['fizek75-2'] = {
  no: 2, kok: 'Sobre la evaluación de la función inmunitaria:', kagit: 'Paper A · fisiología, lección complementaria 75', kaynak: '[[K2 s. 321–323]]',
  onermeler: [
    { t: 'En la prueba cutánea por punción (prick), una cantidad mínima de alérgeno penetra en la dermis y reacciona con la IgE unida a los mastocitos de la piel.', d: true, n: 'Verdadero. Una prueba positiva produce en minutos una roncha (edema local) y un enrojecimiento (eritema). [[K2 s. 321]]' },
    { t: 'La prueba del parche (patch) demuestra una hipersensibilidad inmediata mediada por IgE.', d: false, n: 'Falso. La prueba del parche detecta una hipersensibilidad mediada por células: el alérgeno reacciona con linfocitos T sensibilizados, en el lugar de contacto se liberan linfocinas y se produce una dermatitis alérgica de contacto. [[K2 s. 321]]' },
    { t: 'El nivel de IgE sérica total suele ser útil para el diagnóstico de la anafilaxia que aparece durante la anestesia.', d: false, n: 'Falso. La IgE total rara vez es útil en este diagnóstico; la IgE específica se mide con RAST. [[K2 s. 321]]' },
    { t: 'La triptasa sérica de los mastocitos permanece elevada 1–5 h tras el comienzo de una reacción anafiláctica.', d: true, n: 'Verdadero. La histamina plasmática, en cambio, es menos útil porque solo aumenta de forma transitoria. [[K2 s. 323]]' },
    { t: 'La función de los linfocitos T se evalúa con la proteína A estafilocócica y el mitógeno pokeweed.', d: false, n: 'Falso. Esos son mitógenos de los linfocitos B; la función de los linfocitos T se evalúa con fitohemaglutinina y concanavalina A, mediante la síntesis de ADN medida con la captación de timidina tritiada. [[K2 s. 322–323]]' },
  ],
};
VERI.sorular['fizek75-3'] = {
  no: 3, kok: 'Sobre el efecto de la anestesia en la función inmunitaria y la alergia a fármacos en anestesia:', kagit: 'Paper A · fisiología, lección complementaria 75', kaynak: '[[K2 s. 323–324]]',
  onermeler: [
    { t: 'La supresión de la función inmunitaria por la anestesia es permanente.', d: false, n: 'Falso. La supresión es reversible. [[K2 s. 323]]' },
    { t: 'La disminución de la inmunidad específica tras la operación se debe a que el cortisol, elevado en la respuesta al estrés, suprime la función linfocitaria.', d: true, n: 'Verdadero. Disminuyen tanto el número como la actividad de los linfocitos T. [[K2 s. 323]]' },
    { t: 'La actividad de las células NK primero aumenta de forma rápida y transitoria y después disminuye tras la operación por la liberación de monocitos supresores.', d: true, n: 'Verdadero. El aumento precoz se debe al reclutamiento de células NK desde el espacio extravascular, los ganglios linfáticos y el bazo. [[K2 s. 323]]' },
    { t: 'Haemaccel induce directamente la liberación de histamina por los mastocitos, sin activación del complemento ni formación de IgE.', d: true, n: 'Verdadero. La frecuencia de reacciones con los productos de gelatina es de aproximadamente 1/1000. [[K2 s. 323]]' },
    { t: 'El anillo β-lactámico de la penicilina se abre espontáneamente; el grupo peniciloilo formado se une a las proteínas plasmáticas y se inicia la formación de IgE.', d: true, n: 'Verdadero. La penicilina es el antibiótico intraoperatorio que con más frecuencia produce reacciones alérgicas (1/2500–1/10 000; mortalidad ≈10% en los afectados). [[K2 s. 323–324]]' },
  ],
};

const DEK75_NAV = [
  ['dek75-ret', 'HLA y rechazo del injerto'], ['dek75-tip', 'Tipos de rechazo y GVHR'], ['dek75-test', 'Pruebas inmunológicas'],
  ['dek75-anes', 'Anestesia e inmunidad'], ['dek75-alerji', 'Alergias a fármacos'],
  ['dek75-p1', 'Part I'], ['dek75-p2', 'Part II'], ['dek75-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek75'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el capítulo 75', baslik: 'Inmunología del trasplante y efecto de la anestesia sobre la función inmunitaria',
  lede: 'El tejido trasplantado es extraño para el sistema inmunitario del receptor; tanto el rechazo del injerto como la alergia a fármacos que se observa en anestesia se deben a la acción de las células efectoras del sistema inmunitario. Esta lección complementaria trata los tipos de rechazo, cómo se mide la inmunidad y el efecto de la anestesia sobre ella. [[K2 s. 320–324]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${DEK75_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek75-ret">
  <h2>HLA y rechazo del injerto: primero la sensibilización, después la destrucción</h2>
  <p class="intro">El principal problema del trasplante es que el sistema inmunitario del receptor reacciona a los antígenos del donante y rechaza el injerto; entre los principales determinantes del rechazo figuran los antígenos mayores de histocompatibilidad (HLA en el ser humano). [[K2 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Rechazo del injerto paso a paso</h3></div>
    <div data-viz="fek75_ret"></div>
    <p class="viz-cap" aria-live="polite"><b>Sensibilización.</b> Los antígenos HLA de clase II de las células del injerto interactúan con los linfocitos T colaboradores y los de clase I con los T citotóxicos; los macrófagos liberan IL-1. Pase al paso siguiente. [[K2 s. 320]]</p>
    <p class="viz-foot">Flujo esquemático; el número de células y las distancias no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los HLA se encuentran en la superficie de las células nucleadas; fijan el antígeno extraño y lo presentan a los linfocitos T citotóxicos y colaboradores. El rechazo puede producirse por cuatro vías: linfocitos citotóxicos, citocinas liberadas por los T colaboradores, activación del complemento y células NK. [[K2 s. 320]]</p>
    <p>La figura sigue dos fases. En la <b>sensibilización</b> los linfocitos del huésped se encuentran con el antígeno extraño y se preparan para atacar. La <b>fase de destrucción</b> avanza por dos ramas, celular y humoral; además aumenta la expresión de HLA de clase II en el injerto. [[K2 s. 320]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-tip">
  <h2>Reacción del aloinjerto: cuatro tipos de rechazo y GVHR</h2>
  <p class="intro">La reacción del aloinjerto comienza con la presencia de las células trasplantadas y tiene dos sentidos: el huésped ataca al injerto (reacción del huésped contra el injerto, HVGR) o las células inmunocompetentes del injerto atacan los tejidos del huésped (reacción del injerto contra el huésped, GVHR). [[K2 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué reacción aparece tras el trasplante y cuándo?</h3></div>
    <div data-viz="fek75_zaman"></div>
    <p class="viz-cap" aria-live="polite"><b>Minutos.</b> Momento del rechazo hiperagudo: los anticuerpos preexistentes se unen al HLA de clase I del endotelio del injerto. Avance el tiempo. [[K2 s. 320]]</p>
    <p class="viz-foot">El eje del tiempo es logarítmico (1 min–3 años). Las bandas no son probabilidades de aparición; el límite de 1 h del rechazo hiperagudo, el mes de 30 días y el inicio a los 2 meses del rechazo crónico son esquemáticos. 4 semanas ≈ 1 mes. La clasificación corresponde a la edición de 2015; no es un criterio diagnóstico actual.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Tipo</th><th>Tiempo</th><th>Mecanismo y consecuencia</th></tr></thead>
    <tbody>
      <tr><td><b>Hiperagudo</b></td><td>minutos</td><td>Anticuerpo citotóxico preformado en el huésped + HLA de clase I del endotelio del injerto → complemento, coagulación, trombosis microvascular, infarto del injerto [[K2 s. 320]]</td></tr>
      <tr><td><b>Acelerado</b></td><td>primeros 4 días</td><td>Receptor previamente sensibilizado al donante; celular + humoral [[K2 s. 320]]</td></tr>
      <tr><td><b>Agudo</b></td><td>primer mes</td><td>Mediado por linfocitos T [[K2 s. 320]]</td></tr>
      <tr><td><b>Crónico</b></td><td>meses–años</td><td>Celular, por anticuerpos o ambos; lesión inmunitaria persistente y estrechamiento arteriolar → isquemia del injerto, pérdida lenta de la función [[K2 s. 320]]</td></tr>
      <tr><td><b>GVHR</b></td><td>aguda ≤4 semanas; crónica ≥100 días</td><td>Los linfocitos activos del donante atacan los antígenos extraños del receptor (p. ej., trasplante de médula ósea). Aguda: dermatitis, ictericia, hepatoesplenomegalia, infección grave. Crónica: hepatitis, pericarditis, miositis, muerte por infección oportunista [[K2 s. 320]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="dek75-test">
  <h2>Evaluación de la función inmunitaria</h2>
  <p class="intro">En la mayoría de los trastornos inmunitarios la información más valiosa la aportan la anamnesis y la exploración física; el hemograma, la velocidad de sedimentación globular y los niveles plasmáticos de inmunoglobulinas son pruebas sencillas pero útiles. [[K2 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cómo funcionan las pruebas?</h3></div>
    <div data-viz="fek75_test"></div>
    <p class="viz-cap" aria-live="polite"><b>Prick cutáneo.</b> Una cantidad mínima de alérgeno penetra en la dermis y reacciona con la IgE unida a los mastocitos de la piel; en minutos aparecen una roncha (edema) y un enrojecimiento (eritema). Pase a las otras pruebas. [[K2 s. 321]]</p>
    <p class="viz-foot">Dibujos esquemáticos; el tamaño de la placa, los pocillos y las células no está a escala. Los picos de proteínas y las curvas de mediadores son representaciones cualitativas; la fuente indica la elevación de la triptasa durante 1–5 h.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Las pruebas cutáneas</b> (in vivo) muestran la respuesta a un alérgeno concreto con una lesión visible y transitoria; son sencillas, baratas y relativamente seguras. Son el método principal en la alergia a relajantes musculares, agentes de inducción intravenosos, anestésicos locales, látex y antibióticos. La prueba intradérmica provoca, con una dosis medida de alérgeno, una reacción mediada por IgE, IgG o linfocitos T; la prueba del parche produce una dermatitis alérgica de contacto cuando los linfocitos T sensibilizados liberan linfocinas. [[K2 s. 321]]</p>
    <p><b>Las pruebas in vitro</b> miden distintos componentes de las reacciones de hipersensibilidad: electroforesis sérica, IgE total (prueba radioinmunosorbente; rara vez útil para diagnosticar anafilaxia en anestesia), IgE específica (RAST), inmunodifusión, ELISA y radioinmunoanálisis. [[K2 s. 321–322]]</p>
    <p><b>El complemento</b> se mide por inmunodifusión radial: suele aumentar en la inflamación aguda; disminuye en el déficit genético primario, cuando los complejos antígeno–anticuerpo consumen el complemento y en la enfermedad hepática o renal. En la alergia descienden C3 o C4 y aumentan C3a, C4a y C5a. Los inmunocomplejos se demuestran en el tejido por inmunohistoquímica y de forma cuantitativa con C1q radiomarcado; en el suero no se miden de rutina. [[K2 s. 322]]</p>
    <p><b>Los linfocitos</b> se cuentan con anticuerpos monoclonales; la relación T colaboradores/citotóxicos orienta el seguimiento, p. ej., en la inmunodeficiencia adquirida. Mitógenos: para T, la fitohemaglutinina y la concanavalina A; para B, la proteína A estafilocócica y el pokeweed; los marcadores de células plasmáticas son PCA1 y PC1. [[K2 s. 322–323]]</p>
    <p><b>Mediadores:</b> la liberación in vitro de histamina por los basófilos del paciente evita el riesgo de desencadenar anafilaxia, pero se limita al laboratorio de investigación y no puede descartar una liberación no inmunitaria. Durante la reacción la histamina plasmática solo aumenta de forma transitoria; la proteasa neutra de los gránulos del mastocito, la <b>triptasa</b>, permanece elevada 1–5 h y es más útil. [[K2 s. 323]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-anes">
  <h2>La anestesia suprime la inmunidad de forma reversible</h2>
  <p class="intro">La anestesia y la cirugía debilitan de forma transitoria tanto la defensa innata como la inmunidad específica; la profundidad de la supresión depende en gran medida del estrés quirúrgico. [[K2 s. 323]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ramas de la defensa a lo largo de la operación</h3></div>
    <div data-viz="fek75_anes"></div>
    <p class="viz-cap" aria-live="polite"><b>Estrés quirúrgico moderado.</b> La función de los linfocitos T disminuye tras la operación; la actividad NK alcanza primero un pico breve y después se suprime. Cambie el nivel de estrés. [[K2 s. 323]]</p>
    <p class="viz-foot">Modelo cualitativo: los porcentajes, las amplitudes de las curvas y las unidades de tiempo son esquemáticos; no son valores clínicos medidos. 100 representa el valor basal preoperatorio.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Durante y después de la anestesia pueden alterarse las barreras fisicoquímicas y disminuye la actividad ciliar traqueal; la depresión de la fagocitosis es proporcional al estrés quirúrgico. Tras la operación disminuye la inmunidad específica: el cortisol, elevado en la respuesta al estrés, suprime la función linfocitaria y se reducen el número y la actividad de los linfocitos T. [[K2 s. 323]]</p>
    <p>Las células NK siguen dos fases: primero aumentan de forma rápida y transitoria por reclutamiento desde el espacio extravascular, los ganglios linfáticos y el bazo; después su actividad cae tras la operación por la liberación de monocitos supresores. [[K2 s. 323]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-alerji">
  <h2>Reacciones alérgicas a fármacos en anestesia</h2>
  <p class="intro">El fármaco o sus metabolitos suelen unirse a proteínas del huésped; el complejo fármaco–proteína resultante inicia la respuesta inmunitaria. La anafilaxia aparece en 1/5000–1/25 000 anestesias, con una mortalidad del 3,4%. [[K2 s. 323]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Frecuencias de reacción notificadas</h3></div>
    <div data-viz="fek75_alerji"></div>
    <p class="viz-cap" aria-live="polite"><b>Relajantes musculares.</b> Causa más frecuente de reacciones potencialmente mortales; hasta 1/1200 exposiciones. La mayoría están mediadas por IgE; el agente más frecuente es la succinilcolina. Toque otra barra. [[K2 s. 323]]</p>
    <p class="viz-foot">En el eje logarítmico la frecuencia disminuye al aumentar N; los intervalos son valores notificados por el libro y varían entre estudios. En los relajantes musculares el punto único es la frecuencia máxima notificada. La propanidida y el Althesin se incluyen como referencia histórica. Toque una fila o un botón de fármaco.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Entre los agentes de inducción, la propanidida (1/540–1/1700) y el Althesin (1/900–1/1100) han producido reacciones mucho más frecuentes que el tiopental (1/14 000). Entre los relajantes musculares, el alcuronio y el atracurio producen reacciones con más frecuencia que el pancuronio y el vecuronio. [[K2 s. 323]]</p>
    <p>La alergia verdadera a los anestésicos locales es rara y está mediada por IgE; también se ha notificado alergia mediada por IgE al conservante metilparabeno. La protamina produce una reacción mediada por IgE, IgG o complemento: anafilaxia clásica o hipertensión pulmonar aguda e insuficiencia ventricular derecha. [[K2 s. 323]]</p>
    <p>Entre los expansores del plasma, la frecuencia es de 1/1000 con las gelatinas y de 1/10 000 con los productos de proteínas plasmáticas; el Haemaccel provoca liberación directa de histamina por los mastocitos, sin complemento ni IgE. El antibiótico responsable más frecuente es la penicilina (1/2500–1/10 000; mortalidad ≈10% en los afectados): el anillo β-lactámico se abre espontáneamente, el grupo peniciloilo se une a las proteínas plasmáticas y se forma IgE. [[K2 s. 323–324]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El libro escribe que la causa más frecuente son los relajantes musculares «no despolarizantes» y da como agente más frecuente la succinilcolina, un despolarizante; la frase debe leerse para el conjunto de los relajantes musculares. [[K2 s. 323]]</div>
  <div class="note plain" style="margin-top:10px"><b>Nota del Atlas.</b> La propanidida y el Althesin dejaron de usarse en la década de 1980 por reacciones anafilactoides; lea sus cifras como comparación histórica. [[K2 s. 323]]</div>
</section>

<section class="wrap blk ders-sec" id="dek75-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: qué subtipos de linfocitos T interactúan con cada clase de HLA, la cadena IL-1/IL-2, el momento y el mecanismo de los cuatro tipos de rechazo, las formas aguda y crónica de la GVHR, los tipos de pruebas cutáneas, la IgE total y específica, la triptasa frente a la histamina, los mitógenos de T y B, el efecto de la anestesia sobre la inmunidad, las dos fases de las células NK y las frecuencias de la alergia a fármacos. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek75-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek75-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek75-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek75-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Por qué y cómo se rechaza un injerto tras un trasplante renal? En el mismo paciente aparecen hipotensión grave y broncoespasmo justo después de la inducción: ¿cómo confirma la alergia y de qué agentes sospecha?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>HLA.</b> En la superficie de las células nucleadas; presenta el antígeno extraño a los linfocitos T. Vías de rechazo: T citotóxico, citocinas del T colaborador, complemento, NK. [[K2 s. 320]]</li>
    <li><b>Sensibilización.</b> HLA II → T colaborador, HLA I → T citotóxico; IL-1 del macrófago; la IL-2 del T colaborador activa al T citotóxico. [[K2 s. 320]]</li>
    <li><b>Destrucción.</b> Celular: T citotóxico, linfocina → macrófago, TNF, IFN-γ, aumento de HLA II. Humoral: antígeno soluble → B → anticuerpo → complemento. [[K2 s. 320]]</li>
    <li><b>Tipos.</b> Hiperagudo (minutos, anticuerpo preformado), acelerado (4 días, sensibilización previa), agudo (primer mes, T), crónico (meses–años, estrechamiento arteriolar); GVHR aguda ≤4 semanas, crónica ≥100 días. [[K2 s. 320]]</li>
    <li><b>Diagnóstico de anafilaxia.</b> Triptasa elevada 1–5 h (la elevación de la histamina es transitoria); después pruebas cutáneas (prick, intradérmica), RAST para la IgE específica; la IgE total rara vez es útil. [[K2 s. 321–323]]</li>
    <li><b>Agentes sospechosos.</b> Relajantes musculares (los más frecuentes; hasta 1/1200 exposiciones, la mayoría por IgE; el agente más frecuente es la succinilcolina), penicilina, gelatina (1/1000), protamina; la alergia a anestésicos locales es rara. Frecuencia global 1/5000–1/25 000, mortalidad 3,4%. [[K2 s. 323–324]]</li>
    <li><b>Inmunidad tras la operación.</b> Se alteran las barreras y la actividad ciliar, la fagocitosis disminuye en proporción al estrés; el cortisol suprime los linfocitos, las NK primero aumentan y luego descienden; todo es reversible. [[K2 s. 323]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. A la izquierda la célula del injerto (HLA I y II), en el centro los T colaboradores y citotóxicos, abajo el macrófago (IL-1) y la célula B (anticuerpo → complemento); con flechas la IL-2 y el TNF/IFN-γ. Debajo, una línea temporal logarítmica: minutos (hiperagudo), 4 días, 1 mes, meses–años; para la GVHR, 4 semanas y 100 días. [[K2 s. 320]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el rechazo hiperagudo es tan rápido? ¿En qué trasplante se espera la GVHR? ¿Por qué se mide la triptasa y no la histamina? ¿Cuál es la diferencia entre el prick y la prueba del parche? ¿Por qué la reacción al Haemaccel no es una alergia? ¿Cómo suprime el estrés quirúrgico la inmunidad? Todas las respuestas están en los apartados anteriores. [[K2 s. 320–323]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El HLA es un determinante importante del rechazo; en la sensibilización el HLA II se empareja con el T colaborador y el HLA I con el T citotóxico, y la cadena IL-1 → IL-2 activa al T citotóxico. [[K2 s. 320]]</li>
    <li>La destrucción es celular (T citotóxico, macrófago, TNF, IFN-γ) y humoral (anticuerpo y complemento). [[K2 s. 320]]</li>
    <li>La HVGR tiene cuatro tipos: hiperagudo en minutos, acelerado en los primeros 4 días, agudo en el primer mes, crónico en meses–años; la GVHR se da en el trasplante de médula ósea, aguda ≤4 semanas, crónica ≥100 días. [[K2 s. 320]]</li>
    <li>Las pruebas cutáneas son el método principal para estudiar la alergia durante la anestesia; la IgE específica se mide con RAST y la activación mastocitaria se demuestra con la triptasa, elevada 1–5 h. [[K2 s. 321–323]]</li>
    <li>La anestesia y la cirugía suprimen la inmunidad de forma reversible: el cortisol suprime la función linfocitaria; las NK primero aumentan y después se suprimen. [[K2 s. 323]]</li>
    <li>Anafilaxia en 1/5000–1/25 000 anestesias (mortalidad 3,4%); la causa más frecuente son los relajantes musculares y el antibiótico más frecuente es la penicilina. [[K2 s. 323–324]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek75"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/75">← Capítulo 75 · Sistema inmunitario</a>
    <a href="#/dersler/fizyoloji/76">Siguiente: Capítulo 76 · Componentes del plasma →</a>
  </nav>
</section>`,
};
