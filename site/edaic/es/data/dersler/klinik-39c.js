VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['tanim', 'Diagnóstico de IHA'],
    ['ikb', 'Edema cerebral'],
    ['karar', 'Decisión de trasplante'],
    ['hemostaz', 'Hemostasia y circulación'],
    ['paylasim', 'Compatibilidad, MELD'],
    ['nakilli', 'Paciente trasplantado'],
    ['bagirsak', 'Trasplante intestinal'],
    ['cerrahi', 'Cirugía'],
    ['preop', 'Preparación'],
    ['intraop', 'Intraoperatorio'],
    ['postop', 'Vigilancia del injerto'],
    ['erken', 'Complicaciones'],
    ['immun', 'Inmunosupresión'],
    ['kanser', 'Cáncer, TLPT'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/39c'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 39 · Lección 39c · suplemento de Miller',
    baslik: 'Insuficiencia hepática aguda, trasplante hepático de donante vivo y trasplante hepático pediátrico, trasplante intestinal/multivisceral y complicaciones postrasplante (TLPT)',
    lede: `En la insuficiencia hepática aguda, lo que más amenaza al paciente es el edema cerebral; en el trasplante intestinal y multivisceral destacan los problemas de acceso vascular, la hemorragia y la reperfusión de un injerto grande. ${K8('424–428')} Tras el trasplante el riesgo se extiende durante años: primero infección y rechazo, después cáncer. ${K8('423–430')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39c-tanim">
  <h2>¿Cómo se reconoce la insuficiencia hepática aguda?</h2>
  <p class="intro">La insuficiencia hepática aguda (IHA; antes llamada insuficiencia fulminante) es la aparición conjunta de <strong>encefalopatía y coagulopatía (INR ≥ 1,5)</strong> en una persona sin hepatopatía previa y con una enfermedad de menos de 26 semanas. ${K8(423)}</p>
  ${sekil('tanim', 'IHA, cirrosis y descompensación aguda de la enfermedad crónica', `Los cortes de hígado son esquemáticos. ${K8('423–424')}`)}
  <p>La IHA es poco frecuente: unos 2000 casos al año en EE. UU. y 1–8 por millón en el Reino Unido. ${K8(423)} La descompensación aguda de una hepatopatía crónica (hepatopatía aguda sobre crónica) es una entidad distinta, con sus propias causas, tratamiento e indicadores pronósticos. ${K8(424)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>La causa determina el pronóstico sin trasplante ${K8('423–424')}</caption><thead><tr><th>Mejor pronóstico</th><th>Mal pronóstico si no se trasplanta</th></tr></thead><tbody>
    <tr><td>Toxicidad por paracetamol (acetaminofén)</td><td>Daño por fármacos distintos del paracetamol</td></tr>
    <tr><td>Daño isquémico</td><td>Hepatitis B aguda</td></tr>
    <tr><td>Hepatitis A</td><td>Enfermedad de Wilson, hepatitis autoinmune</td></tr>
  </tbody></table></div>
  <ul>
    <li><b>Geografía:</b> en EE. UU. y Europa la mayoría de los casos se deben a toxicidad farmacológica, sobre todo por paracetamol. ${K8(423)} En muchos países asiáticos y en los países en desarrollo predomina la infección vírica. ${K8(423)}</li>
    <li><b>Otras causas:</b> idiopática, autoinmune, isquémica. ${K8(423)}</li>
    <li><b>Cuadro común:</b> en la necrosis hepática masiva, el edema cerebral agudo y la hipertensión intracraneal son lo más grave y letal. ${K8(424)} Se acompañan de coagulopatía, alteración circulatoria e hipotensión, lesión renal aguda y trastorno metabólico. ${K8(424)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La N-acetilcisteína (NAC), que K8 no menciona en este capítulo, es el antídoto que debe iniciarse sin demora en la IHA por paracetamol (véase <a href="#/dersler/yogun/04c">cuidados intensivos 04c</a>). También puede considerarse en la IHA no debida a paracetamol, sobre todo en adultos con encefalopatía en fase temprana.</div>
</section>

<section class="wrap blk ders-sec" id="kl39c-ikb">
  <h2>Proteja primero el cerebro: PPC 50–80 mmHg</h2>
  <p class="intro">El objetivo es reducir la presión intracraneal (PIC) y mantener la presión arterial media (PAM). ${K8(424)} La presión de perfusión cerebral (PPC = PAM − PIC) se mantiene en el intervalo de 50–80 mmHg. ${K8(424)}</p>
  ${sekil('ikb', 'Modifique la PAM y la PIC y vigile la perfusión', `Las flechas de las medidas solo indican la dirección; la fuente no da la magnitud del efecto. ${K8(424)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Medidas contra el edema cerebral en la IHA ${K8(424)}</caption><thead><tr><th>Medida</th><th>Cómo / por qué</th><th>Límite</th></tr></thead><tbody>
    <tr><td>Posición</td><td>Cabeza elevada 30° y en posición neutra; no se obstruye el retorno venoso</td><td>—</td></tr>
    <tr><td>Intubación, ventilación</td><td>Se protege la vía aérea. Normocapnia; hiperventilación solo en el aumento agudo de la PIC</td><td>—</td></tr>
    <tr><td>Sedación y relajante muscular</td><td>Atenúan el aumento de la PIC por tos y escalofríos</td><td>—</td></tr>
    <tr><td>Suero salino hipertónico</td><td>Objetivo de sodio sérico 145–155 mEq/L</td><td>—</td></tr>
    <tr><td>Manitol</td><td>Diuresis osmótica</td><td>Beneficio limitado si la función renal está alterada</td></tr>
    <tr><td>Terapia de reemplazo renal temprana</td><td>Control de amoníaco, electrolitos y equilibrio ácido-base</td><td>—</td></tr>
    <tr><td>Barbitúrico</td><td>Reduce el metabolismo cerebral</td><td>Hipotensión</td></tr>
  </tbody></table></div>
  <p>La normovolemia, el vasopresor cuando haga falta y la prevención de la sepsis completan el tratamiento de soporte. ${K8(424)} Fisiología de la PIC y tratamiento general: <a href="#/dersler/klinik/08a">08a</a>.</p>
  <h3>¿Debe colocarse un monitor de PIC?</h3><div class="note plain"><b>Nota del Atlas.</b> K8 describe centros que usan monitorización invasiva en el coma de grado III–IV. ${K8(424)} La SCCM 2023 recomienda de forma condicional no realizar monitorización invasiva de la PIC en adultos críticos con IHA y encefalopatía avanzada.</div>
  <ul>
    <li><b>Beneficio:</b> permite calcular la PPC, orientar el tratamiento agudo y reconocer al paciente que ya no es apto para el trasplante. ${K8(424)}</li>
    <li><b>Coste:</b> a menudo exige corregir de forma agresiva la coagulopatía y trasladar al paciente crítico al quirófano. ${K8(424)}</li>
    <li><b>Evidencia:</b> muchos centros lo colocan en el coma de grado III–IV, pero no hay ningún estudio aleatorizado que lo respalde. ${K8(424)} En un protocolo definido para la encefalopatía de grado III–IV, alrededor del 95% de los episodios de PIC por encima de 20 mmHg respondieron al tratamiento. ${K8(424)}</li>
    <li>En un estudio prospectivo en el que se monitorizó a todos los pacientes no hubo muertes por edema cerebral aislado. ${K8(424)} Antes de colocarlo se usó un protocolo con rFVIIa y no se observó hemorragia importante. ${K8(424)}</li>
    <li><b>La TC seriada</b> no es sensible al aumento de la PIC; muestra problemas estructurales como la hemorragia intracraneal. ${K8(424)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-karar">
  <h2>La pregunta más difícil: ¿se recuperará o necesitará un trasplante?</h2>
  <p class="intro">En el periodo que recoge el libro, con 40 años de avances en el tratamiento y el trasplante, la supervivencia en la IHA superó el 70%. ${K8(424)} Lo difícil es saber de antemano quién se recuperará por sí solo y quién se beneficiará del trasplante. ${K8(424)}</p>
  ${sekil('sonuc', 'Resultados del estudio de 13 años en EE. UU.', `La tasa de trasplante del estudio no puede generalizarse a todos los pacientes con IHA. ${K8(424)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Dos modelos pronósticos ${K8(424)}</caption><thead><tr><th>Modelo</th><th>¿Qué valora?</th><th>Punto débil</th></tr></thead><tbody>
    <tr><td>Clichy (Hospital Paul Brousse)</td><td>Edad y nivel de factor V en el coma de grado III–IV</td><td>No distingue la etiología</td></tr>
    <tr><td>Hospital King's College</td><td>Predice mejor el resultado en la toxicidad por paracetamol</td><td>En la IHA de otras causas, el valor predictivo negativo es inferior al 50%</td></tr>
  </tbody></table></div>
  <p>El significado práctico de un valor predictivo negativo bajo es este: no cumplir los criterios no es una garantía. ${K8(424)} Muchos pacientes de este grupo fallecen antes de que se pueda valorar el trasplante. ${K8(424)} En los últimos años también se usan modelos dinámicos. ${K8(424)}</p>
  <ul>
    <li><b>Proporción de trasplantes por IHA:</b> la IHA es una indicación poco frecuente; en Europa, alrededor del 7% de los trasplantes hepáticos anuales. ${K8(424)} En los 12 años estudiados en EE. UU., las inscripciones de adultos en lista y la tasa de trasplante descendieron ligeramente. ${K8(424)}</li>
    <li><b>La supervivencia a 1 año tras el trasplante</b> es del 74–84%; los resultados tempranos y tardíos suelen ser peores que en la insuficiencia crónica. ${K8(424)}</li>
    <li><b>Factores pronósticos:</b> el pronóstico es mejor en la IHA por paracetamol o por hepatitis vírica aguda. ${K8(424)} Tanto la afectación neurológica como la gravedad del fallo multiorgánico previo al trasplante influyen en el resultado. ${K8(424)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-hemostaz">
  <h2>Hemostasia y perfusión cerebral antes de un procedimiento</h2>
  <p class="intro">La coagulopatía es un criterio de definición de la IHA. ${K8(423)} La corrección se plantea cuando se prevé un procedimiento invasivo o cuando los valores están muy alterados. ${K8('423–424')}</p>
  ${sekil('prob', '¿Se cumplen los objetivos de laboratorio de K8 para el sensor de PIC?', `Los umbrales son para procedimientos invasivos en la IHA. ${K8(424)} El esquema por sí solo no decide el procedimiento. ${K8(424)}`)}
  <ul>
    <li><b>Según K8, antes de un procedimiento invasivo:</b> plaquetas ≥ 50.000/mm³ e INR ≤ 1,5. ${K8(424)}</li>
    <li><b>Puede iniciarse profilaxis aunque no haya procedimiento:</b> alteración grave, p. ej., plaquetas ≤ 10.000/mm³, INR &gt; 7 y fibrinógeno &lt; 100 mg/dL. ${K8(424)}</li>
    <li><b>Las pruebas viscoelásticas</b> pueden orientar el tratamiento. ${K8(424)} El concentrado de complejo protrombínico (CCP) también puede tener un papel. ${K8(424)}</li>
    <li><b>rFVIIa:</b> es una opción rápida en el paciente que no tolera un gran volumen de plasma. ${K8(424)} Conlleva riesgo de trombosis y está contraindicado en la hipercoagulabilidad. ${K8(424)} Si no hay procedimiento previsto, en general no se recomienda como profilaxis. ${K8(424)}</li>
  </ul>
  <h3>Paciente con IHA e hipotensión</h3>
  <p>Antes de un inotrópico o un vasopresor, valore el volumen intravascular y la función cardiaca. ${K8(424)} Después, eleve la PAM hasta un nivel que asegure una PPC adecuada. ${K8(424)} En el paciente séptico se recomienda noradrenalina. ${K8('424–425')} El uso de vasopresina es controvertido por la evidencia de que aumenta la PIC. ${K8(425)} En un estudio con terlipresina no se observó un aumento similar. ${K8(425)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-paylasim">
  <h2>¿A quién se da el injerto? ABO, tamaño y MELD</h2>
  <p class="intro">En la asignación se tienen en cuenta el grupo ABO y el tamaño del injerto. ${K8(425)} En el sistema estadounidense que describe el libro, la UNOS reparte los hígados de cadáver según la gravedad de la enfermedad y no según el tiempo de espera. ${K8(425)}</p>
  ${sekil('meld', 'Probabilidad de muerte a tres meses según aumenta el MELD', `La curva se ha leído de forma aproximada de la Figura 60.11 de K8, que corresponde a pacientes cirróticos hospitalizados. ${K8(425)} <b>Atención:</b> K7 da un riesgo mucho menor para las mismas puntuaciones: con MELD 20 esta curva indica alrededor del 64% y K7 alrededor del 20%. [[K7 s. 1392]] No la use para el cálculo del riesgo individual; véase la <a href="#/dersler/klinik/13c">Lección 13c</a>.`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Puntuación de Child-Turcotte-Pugh (CTP) ${K8(425)}</caption><thead><tr><th>Variable</th><th>1 punto</th><th>2 puntos</th><th>3 puntos</th></tr></thead><tbody>
    <tr><td>Encefalopatía (grado)</td><td>Ausente</td><td>1–2</td><td>3–4</td></tr>
    <tr><td>Ascitis</td><td>Ausente</td><td>Leve</td><td>Moderada</td></tr>
    <tr><td>Prolongación del tiempo de protrombina (s)</td><td>&lt; 4</td><td>4–6</td><td>&gt; 6</td></tr>
    <tr><td>Albúmina (g/dL)</td><td>&gt; 3,5</td><td>2,8–3,5</td><td>&lt; 2,8</td></tr>
    <tr><td>Bilirrubina (mg/dL)</td><td>&lt; 2</td><td>2–3</td><td>&gt; 3</td></tr>
  </tbody></table></div>
  <p>Con una puntuación total de 5–6 es clase A, con 7–9 es B y con 10–15 es C. ${K8(425)} En 2002 el MELD sustituyó a la CTP en la asignación. ${K8(425)}</p>
  <div class="cols">
    <div class="card"><h3>¿Por qué es mejor el MELD?</h3><ul>
      <li>Se calcula a partir de bilirrubina, creatinina e INR; no incluye valoraciones subjetivas como la ascitis y la encefalopatía. ${K8(425)}</li>
      <li>Es continuo, no categórico, y tiene mayor poder de discriminación. ${K8(425)}</li>
      <li>La creatinina refleja el efecto de la disfunción renal sobre el pronóstico. ${K8(425)}</li>
      <li>Predice muy bien la mortalidad a 90 días en lista de espera. ${K8(425)}</li>
    </ul></div>
    <div class="card"><h3>¿Qué se le escapa al MELD?</h3><ul>
      <li><b>Hiponatremia:</b> es un indicador de mortalidad; en 2016 se añadió el sodio (MELD-Na). ${K8(425)}</li>
      <li><b>Carcinoma hepatocelular:</b> puede volverse inoperable sin que cambie el MELD, por lo que desde 2002 recibe puntos adicionales. ${K8(425)}</li>
      <li><b>Otros grupos con puntos adicionales:</b> hipertensión portopulmonar (HPP), síndrome hepatopulmonar (SHP), amiloidosis, colangiocarcinoma hiliar. ${K8(425)}</li>
    </ul></div>
  </div>
  <ul>
    <li><b>MELD &lt; 15:</b> en el estudio citado en K8, la supervivencia sin trasplante fue mejor. ${K8(425)} También se beneficia el candidato con MELD 12–14 y un injerto con índice de riesgo del donante bajo. ${K8(425)}</li>
    <li><b>Diferencias regionales:</b> en EE. UU. se abordaron con la política histórica de Reparto Regional 35/Reparto Nacional 15. ${K8(425)} En Europa hay numerosos sistemas regionales y nacionales con criterios distintos. ${K8(425)}</li>
    <li><b>El trasplante ABO incompatible</b> en K8 se reserva por lo general para urgencias. ${K8(425)} En los primeros informes aproximadamente la mitad de los adultos necesitó un retrasplante; informes posteriores describieron grupos de pacientes con mejores resultados. ${K8(425)} K8 indica que los receptores del grupo O y los niños toleran mejor este trasplante. ${K8(425)}</li>
  </ul>
  <p>La fórmula del MELD, la seguridad del donante vivo y el trasplante hepático en niños se explican en <a href="#/dersler/klinik/13c">13c</a>; K8 remite al capítulo 61 para el donante vivo y a los capítulos 77 y 78 para el trasplante pediátrico. ${K8(425)}</p>
  <p>Para la nueva versión del MELD, véase la nota de <a href="#/dersler/klinik/39b">39b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-nakilli">
  <h2>Un paciente con trasplante hepático acude para otra cirugía</h2>
  <p class="intro">Si el injerto funciona bien, los fármacos se metabolizan con normalidad. ${K8(425)} Lo primero es evaluar la función del injerto; el tiempo de protrombina (TP) o el INR es un excelente indicador de la función de síntesis. ${K8(425)}</p>
  ${sekil('nakilli', '¿El injerto aclara el fármaco?', `El flujo y el aclaramiento son relativos. ${K8('425–426')}`)}
  <p>Los receptores de trasplante hepático pueden presentarse para cualquier tipo de cirugía no relacionada con el trasplante. ${K8(425)}</p>
  <div class="cols">
    <div class="card"><h3>Si la función del injerto está alterada</h3><ul>
      <li><b>Coagulación:</b> vitamina K o plasma fresco congelado. ${K8(426)}</li>
      <li><b>Ascitis:</b> diurético, albúmina o paracentesis. ${K8(426)}</li>
      <li><b>Riesgo de encefalopatía:</b> lactulosa; administre el sedante con cautela. ${K8(426)}</li>
    </ul></div>
    <div class="card"><h3>En todo paciente trasplantado</h3><ul>
      <li>Asepsia estricta; en quien toma esteroides de forma crónica, corticoide en dosis de estrés. ${K8(426)}</li>
      <li>No agrave la insuficiencia renal causada por el inmunosupresor. ${K8(426)}</li>
      <li>Con inhibidores de la calcineurina como la ciclosporina, la hipertensión es frecuente. ${K8(426)}</li>
      <li>Evite los fármacos que reducen el flujo sanguíneo hepático (p. ej., propranolol). ${K8(426)}</li>
      <li>Si la coagulación es aceptable, la anestesia regional es una opción. ${K8(426)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39c-bagirsak">
  <h2>Trasplante intestinal: indicaciones y tipos de injerto</h2>
  <p class="intro">El trasplante se realiza en la insuficiencia intestinal por las complicaciones potencialmente mortales de la nutrición parenteral (NP) o por el alto riesgo de muerte de la enfermedad de base. ${K8(426)}</p>
  ${sekil('greft', '¿Qué órganos hay en los cuatro tipos de injerto?', `Las definiciones son discutidas; aquí se muestra el uso más extendido. ${K8(426)}`)}
  <p>El páncreas se incorpora al injerto compuesto para facilitar la intervención y, a veces, para tratar la insuficiencia pancreática; también puede añadirse un segmento de colon. ${K8(426)}</p>
  <div class="cols">
    <div class="card"><h3>¿Qué enfermedades?</h3><ul>
      <li><b>Niño:</b> intestino corto por gastrosquisis, enterocolitis necrosante y vólvulo; enfermedad por inclusión de microvellosidades. ${K8(426)}</li>
      <li><b>Adulto:</b> infarto intestinal trombótico o traumático, tumor desmoide, intestino corto por enfermedad de Crohn, trastornos de motilidad. ${K8(426)}</li>
    </ul></div>
    <div class="card"><h3>¿En qué momento se trasplanta?</h3><ul>
      <li><b>Complicación de la NP:</b> colestasis progresiva e insuficiencia hepática; pérdida de dos sitios de acceso central por trombosis venosa; sepsis recurrente por catéter. ${K8(426)}</li>
      <li><b>Riesgo de la propia enfermedad:</b> trastorno mucoso congénito, tumor desmoide, intestino ultracorto. ${K8(426)}</li>
      <li><b>En algunos pacientes:</b> ingresos hospitalarios frecuentes por deshidratación debida a la pérdida de líquido por el estoma. ${K8(426)}</li>
    </ul></div>
  </div>
  <p>Las nuevas formulaciones lipídicas han reducido de forma notable la hepatopatía asociada a la NP. ${K8(426)} Entre las nuevas indicaciones que se plantean están: trombosis portomesentérica en la hepatopatía terminal, fístula abdominal crónica y sepsis, y rechazo a la NP de por vida. ${K8(426)} En la época en que se escribió el libro todavía no se habían comunicado los resultados de estas indicaciones. ${K8(426)}</p>
  ${sekil('sagkalim', 'Registro de trasplante intestinal: supervivencia de los pacientes', `82 programas, 1985–2013, 2699 pacientes. ${K8(426)} Solo los tres puntos marcados representan datos; la línea se limita a unirlos. ${K8(426)}`)}
  <p>Estos trasplantes se practican desde mediados de la década de 1980. ${K8(426)} Los resultados mejoraron en la década de 1990, cuando el rechazo se controló con tacrolimus y anticuerpos monoclonales antilinfocitarios. ${K8(426)} A pesar de los avances en la compatibilidad, la cirugía, la inmunosupresión y la atención perioperatoria, la supervivencia fue menor y la relación coste-efectividad menos favorable que en otros trasplantes de órganos. ${K8(426)} El seguimiento a largo plazo requiere un equipo especializado. ${K8(426)} Son importantes la derivación temprana y la colaboración de centros regionales o nacionales con experiencia. ${K8(429)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-cerrahi">
  <h2>¿Dónde se conecta el injerto? Entrada, salida y estoma</h2>
  <p class="intro">Los órganos que se trasplantan dependen de la indicación, de la función del hígado del receptor y de las cirugías previas. ${K8(426)}</p>
  ${sekil('cerrahi', 'Anastomosis en el injerto intestinal aislado', `Dibujo representativo; los puntos de conexión se basan en la descripción de la fuente. ${K8('426–427')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Conexiones vasculares ${K8(426)}</caption><thead><tr><th></th><th>Injerto intestinal sin hígado (± estómago y duodeno)</th><th>Injerto con hígado</th></tr></thead><tbody>
    <tr><td>¿En quién?</td><td>Intestino corto, trastorno de motilidad, tumor desmoide</td><td>Hepatopatía asociada a la NP</td></tr>
    <tr><td>Entrada arterial</td><td>Anastomosis de una arteria del receptor con la arteria mesentérica superior (AMS) del donante</td><td>Anastomosis directa de la aorta con la AMS o mediante un conducto vascular</td></tr>
    <tr><td>Salida venosa</td><td>Vena porta del donante → vena cava inferior o vena porta del receptor</td><td>Venas hepáticas del donante → vena cava inferior, o anastomosis laterolateral de las venas cavas inferiores retrohepáticas (piggyback)</td></tr>
  </tbody></table></div>
  <ul>
    <li><b>¿Por qué se conserva el páncreas?</b> Dejar el páncreas en el injerto evita la lesión del hilio que puede ocurrir al extirparlo y reduce el riesgo de acodamiento de los vasos (vasos mesentéricos superiores, vena porta, arteria cólica media); no hace falta drenaje biliar con asa en Y de Roux y beneficia al receptor diabético. ${K8(426)}</li>
    <li><b>También puede añadirse el riñón:</b> si la uropatía obstructiva, la trombosis de la vena renal o la deshidratación grave recurrente han alterado la función renal. ${K8(426)}</li>
    <li><b>La continuidad intestinal se establece tras la reperfusión:</b> primero la anastomosis intestinal proximal, gástrica o gastroesofágica; después el colon del receptor puede unirse al íleon del donante mediante una anastomosis terminolateral. ${K8(426)}</li>
    <li><b>Ileostomía:</b> el extremo distal del injerto se convierte en un estoma temporal, protege el injerto de la tensión y permite vigilar el rechazo mediante endoscopia. ${K8(426)} Para conservar la válvula ileocecal, el íleon del donante también puede unirse al íleon distal del receptor. ${K8(426)}</li>
    <li><b>El colon</b> no es obligatorio, pero aumenta la absorción de líquidos y electrolitos. ${K8(426)}</li>
    <li><b>Puede que el abdomen no se cierre:</b> puede hacer falta cierre primario diferido, malla reforzada, colgajo muscular o incluso un injerto de pared abdominal del donante. ${K8(426)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-preop">
  <h2>Trace el mapa vascular antes de incluir al paciente en la lista de espera</h2>
  <p class="intro">La infección o la trombosis por catéteres previos puede dificultar el acceso venoso central. ${K8(427)} El plan de acceso no se deja para la mañana de la cirugía. ${K8(427)}</p>
  ${sekil('damar', '¿Para qué debe estar permeable cada vena?', `Anatomía representativa. ${K8('427–428')}`)}
  <ul>
    <li><b>Imagen:</b> todas las venas centrales se evalúan con ecografía y, si hay sospecha, con angiorresonancia magnética. ${K8(427)}</li>
    <li><b>Una obstrucción oculta de la vena cava superior</b> puede hacerse evidente con la sobrecarga de líquidos o el ejercicio. ${K8(427)} Puede ser una contraindicación para injertos que incluyen el hígado. ${K8(427)}</li>
    <li><b>Injerto con hígado:</b> como la vena cava inferior puede cerrarse parcial o totalmente, es imprescindible un acceso por encima del diafragma. ${K8(427)}</li>
    <li><b>Solo intestino:</b> esto no es obligatorio, pero se comprueba la permeabilidad de las dos venas femorales. ${K8(427)} Si hace falta, antes de la inscripción en lista interviene el radiólogo intervencionista. ${K8(427)}</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Coagulación y dolor</h3><ul>
      <li>La evaluación incluye tromboelastometría rotacional y cribado de trombofilia. ${K8(427)}</li>
      <li>La mayoría de los candidatos a trasplante multivisceral son <strong>protrombóticos</strong> en la prueba viscoelástica, incluso con la función hepática alterada. ${K8(427)}</li>
      <li>El dolor abdominal crónico y el uso de opioides son frecuentes; un especialista en dolor debe valorar previamente al paciente. ${K8(427)}</li>
    </ul></div>
    <div class="card"><h3>Factores que pueden excluir al candidato</h3><ul>
      <li><b>HPP y SHP:</b> se buscan de forma sistemática en el candidato con hepatopatía. ${K8(428)} Como la carga es mayor, ambos pueden ser una contraindicación del trasplante multivisceral (<a href="#/dersler/klinik/39b">39b</a>). ${K8(428)}</li>
      <li><b>Sobre todo por encima de los 60 años:</b> sarcopenia, cardiopatía isquémica, diabetes; el riesgo puede llegar a ser prohibitivo. ${K8(428)}</li>
      <li>Deben ser suficientes la reserva nutricional y el estado cardiorrespiratorio; en la cirugía se esperan hemorragia mayor, inestabilidad, alteraciones electrolíticas y acidosis metabólica. ${K8('426–427')}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39c-intraop">
  <h2>Trasplante hígado-intestino que puede superar las 24 h: hemorragia, trombosis, injerto grande</h2>
  <p class="intro">La técnica, el acceso vascular y los monitores son, en lo esencial, los del trasplante hepático (<a href="#/dersler/klinik/39b">39b</a>). ${K8(428)} La literatura, en cambio, es en gran parte anecdótica. ${K8(428)}</p>
  ${sekil('devre', '¿A qué se conecta cada línea?', `El circuito es esquemático. ${K8(428)}`)}
  <ul>
    <li><b>Equipo:</b> la mayoría de los procedimientos requiere dos anestesiólogos con mucha experiencia y personal auxiliar para la hemofiltración, el baipás venovenoso (BVV), la recuperación de sangre, la infusión rápida y las pruebas a pie de cama. ${K8(428)}</li>
    <li><b>Momento:</b> los equipos del donante y del receptor trabajan de forma coordinada para acortar la isquemia. ${K8(428)} En cuanto el órgano se considera apto, a veces incluso antes de la cirugía del donante, comienza la anestesia del receptor. ${K8(428)}</li>
    <li><b>Líneas separadas:</b> cánulas de infusión rápida, catéter de arteria pulmonar en el adulto, catéter multilumen para vasoactivos; como en la transfusión masiva la acidosis y la hiperpotasemia son frecuentes, en algunos centros un catéter de diálisis de doble luz en otra vena central para hemofiltración preventiva. ${K8(428)}</li>
    <li>En la vena yugular interna derecha pueden colocarse, por separado o en paralelo, la cánula de retorno del baipás y un catéter de cuatro luces. ${K8(428)} La ecografía es imprescindible; si esta vena está ocluida, se planifica de antemano una vía supradiafragmática mediante radiología intervencionista o cirugía. ${K8(428)}</li>
  </ul>
  <h3>Disección: se espera pérdida de sangre</h3>
  <p>Las adherencias por cirugías previas y la hipertensión portal (trombosis portomesentérica o hepatopatía asociada a la NP) prolongan la disección y aumentan el sangrado. ${K8(428)} Una disección difícil prolonga la isquemia y puede dañar el injerto. ${K8(428)} Es esencial un protocolo de transfusión acordado con el banco de sangre. ${K8(428)}</p>
  <ul>
    <li><b>Reducir la hemorragia:</b> en algunos casos multiviscerales, angiografía y embolización de la AMS o del tronco celíaco en la propia mesa justo antes; si hay espacio suficiente, evitar la disección del cuadrante superior izquierdo y la esplenectomía. ${K8(428)}</li>
    <li><b>BVV:</b> algunos centros lo usan desde el inicio de la disección en adultos con hipertensión portal y previsión de hemorragia mayor; baja la presión portal y ayuda a mantener el gasto cardiaco. ${K8(428)} La salida es femoral y/o portal; el retorno, por la vena yugular interna, subclavia o braquial. ${K8(428)}</li>
    <li><b>La recuperación de sangre</b> puede usarse hasta que se abra el intestino o la fístula y se contamine el campo; este periodo es corto. ${K8(428)} Si no se dispone de hemofiltración, lavar la sangre del banco con el recuperador reduce el riesgo de hiperpotasemia. ${K8(428)}</li>
  </ul>
  <h3>Coagulación: riesgo en ambos sentidos</h3>
  <p>El riesgo de tromboembolia espontánea parece mayor que el del trasplante hepático solo. ${K8(428)} La hipercoagulabilidad y el efecto impredecible de la transfusión de grandes volúmenes se observan en el TEG. ${K8(428)} La ecocardiografía transesofágica muestra al instante el aire y los trombos en el corazón; esto es especialmente valioso en el BVV. ${K8(428)}</p>
  <p>El campo quirúrgico y el TEG guían el tratamiento. ${K8(428)} Si hay antecedente de trombosis o hipercoagulabilidad en el TEG, <strong>evite el ácido tranexámico</strong>; puede considerarse si hay coagulopatía clínica con hemorragia mayor y fibrinólisis en el TEG. ${K8(428)} La comunicación abierta con el especialista en transfusión permite disponer a tiempo de concentrados de protrombina y de fibrinógeno. ${K8(428)}</p>
  ${sekil('reper', 'Se retira la pinza: ¿injerto intestinal aislado o compuesto con hígado?', `Las curvas son esquemáticas; la fuente no da magnitudes numéricas. ${K8(428)}`)}
  <p>En el injerto con hígado, se restablece el flujo de forma secuencial por la arteria hepática y la vena porta. ${K8(428)} La PAM se mantiene con líquidos y vasopresor administrado con cuidado. ${K8(428)} A pesar del BVV con intercambiador de calor, la temperatura puede descender y recuperarse con lentitud. ${K8(428)}</p><p>La hemodiafiltración venovenosa continua puede ayudar a prevenir la hiperpotasemia y la acidosis grave, pero su beneficio no está demostrado. ${K8(428)} Los coágulos en el filtro o en el calentador interrumpen el tratamiento con frecuencia. ${K8(428)} Algunos profesionales consideran el BVV una distracción en un entorno complejo. ${K8(428)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-postop">
  <h2>El estoma es la ventana del injerto</h2>
  <p class="intro">La perfusión del injerto intestinal se vigila con ecografía Doppler y endoscopia del estoma. ${K8(428)}</p>
  ${sekil('stoma', 'Vigile la perfusión del injerto por dos vías', `Las imágenes de la mucosa son esquemáticas. ${K8('426–428')}`)}
  <ul>
    <li><b>Primeros días:</b> la duración de la ventilación mecánica varía. ${K8(428)} El volumen intravascular se mantiene hasta que disminuye el paso de líquido a los tejidos (1–3 días). ${K8(428)}</li>
    <li><b>Al mismo tiempo:</b> antimicrobianos profilácticos e inducción de inmunosupresión intensa con varios fármacos. ${K8(428)}</li>
    <li><b>Analgesia:</b> las infusiones en la vaina del recto y en el plano del músculo transverso del abdomen por vía subcostal (<a href="#/dersler/klinik/23h">23h</a>) ayudan tras la extubación. ${K8(428)} A pesar de la analgesia controlada por el paciente en dosis altas, la necesidad de opioides puede persistir tras el alta; puede hacer falta apoyo psicológico prolongado. ${K8('428–429')}</li>
    <li><b>Resultado:</b> las complicaciones quirúrgicas son frecuentes; la pérdida del injerto es hoy poco habitual. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-erken">
  <h2>Tras un trasplante abdominal: problemas quirúrgicos e infección</h2>
  <p class="intro">Pasado el periodo posoperatorio temprano, la infección es la primera causa de muerte; los fármacos que previenen el rechazo son responsables de gran parte de este riesgo. ${K8(429)}</p>
  ${sekil('zaman', '¿Cuándo aparece cada problema tras el trasplante?', `Las bandas indican periodos aproximados. No muestran el riesgo ni la frecuencia en un día concreto. ${K8('429–430')}`)}
  <h3>Complicaciones quirúrgicas</h3>
  <ul>
    <li><b>Tempranas:</b> hemorragia, fuga (bilis, orina, secreción pancreática), trombosis vascular. ${K8(429)}</li>
    <li><b>Equilibrio:</b> cuando los procoagulantes y los anticoagulantes (proteínas C y S, antitrombina) están equilibrados, disminuye el riesgo tanto de hemorragia como de trombosis. ${K8(429)} Las pruebas estándar no muestran este equilibrio; sin una prueba viscoelástica de sangre total es difícil valorarlo. ${K8(429)}</li>
    <li><b>¿En qué pacientes es más frecuente cada complicación?</b> La trombosis de la arteria hepática, en el niño, por el pequeño calibre de los vasos; la fuga biliar, en el injerto de donante tras muerte cardiaca. ${K8(429)}</li>
  </ul>
  <h3>Infección</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Agente y periodo ${K8(429)}</caption><thead><tr><th></th><th>Bacteriana</th><th>Vírica y fúngica</th></tr></thead><tbody>
    <tr><td>Periodo</td><td>Predomina en la fase temprana</td><td>Más probable después de la primera semana</td></tr>
    <tr><td>Cuadro típico</td><td>Infección del sitio quirúrgico, absceso intraabdominal, hematoma infectado; son frecuentes los agentes multirresistentes</td><td>Infección fúngica oral, esofágica, pulmonar o intracerebral</td></tr>
    <tr><td>En el receptor hepático</td><td>Translocación o fuga biliar → peritonitis, colangitis, absceso perihepático</td><td>Riesgo fúngico: hepatitis vírica previa, diabetes, disfunción multiorgánica, NP prolongada, ventilación prolongada, antibioterapia intensiva</td></tr>
  </tbody></table></div>
  <ul>
    <li>En un estudio con receptores hepáticos se detectó infección del torrente sanguíneo en el 47% de los pacientes de cuidados intensivos, absceso intraabdominal en el 35% y neumonía asociada a la ventilación mecánica en el 17%. ${K8(429)}</li>
    <li><b>En el absceso intraabdominal:</b> diagnóstico rápido y drenaje mínimamente invasivo; laparotomía si fracasa. ${K8(429)}</li>
    <li><b>Control del foco:</b> el tubo endotraqueal, la vía venosa central y la sonda urinaria se retiran lo antes posible; mientras permanezcan, asepsia estricta. ${K8(429)}</li>
    <li>La diabetes y la disfunción renal pueden aumentar el riesgo. ${K8(429)} La infección fúngica invasiva tiene mal pronóstico a pesar del tratamiento prolongado con anfotericina o itraconazol. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-immun">
  <h2>Efectos de los inhibidores de la calcineurina y toxicidad renal</h2>
  <p class="intro">La ciclosporina y el tacrolimus (antes FK506) son la base de la mayoría de los regímenes de inducción y mantenimiento; suprimen la transcripción de la interleucina-2 y de otras citocinas en el linfocito T colaborador. ${K8(429)}</p>
  ${sekil('cni', 'Al aumentar la dosis: linfocito T y glomérulo', `La dosis y la filtración son relativas. ${K8(429)}`)}
  <div class="cols">
    <div class="card"><h3>Efectos adversos</h3><ul>
      <li><b>Riñón:</b> se contrae la arteriola aferente y desciende la tasa de filtración glomerular (TFG). ${K8(429)} La azoemia puede revertir al reducir la dosis. ${K8(429)}</li>
      <li><b>Hipertensión:</b> vasoconstricción y retención de sodio; típicamente en las primeras semanas. ${K8(429)}</li>
      <li><b>Neurotoxicidad:</b> temblor, cefalea, convulsiones, incluso signos focales. ${K8(429)}</li>
    </ul></div>
    <div class="card"><h3>Otros fármacos</h3><ul>
      <li><b>Micofenolato de mofetilo:</b> permite reducir la dosis del inhibidor de la calcineurina. ${K8(429)}</li>
      <li><b>Sirolimus (inhibidor de mTOR):</b> cuando el inhibidor de la calcineurina causa efectos indeseados y para reducir la recidiva del carcinoma hepatocelular. ${K8(429)}</li>
      <li><b>Basiliximab (anti-CD25):</b> alternativa a los esteroides en la inducción del trasplante hepático. ${K8(429)}</li>
    </ul></div>
  </div>
  <p>El fármaco más utilizado es el tacrolimus. ${K8(429)} Los nuevos inmunosupresores suelen usarse primero en el trasplante renal y después en el hepático. ${K8(429)}</p><h3>Rechazo</h3>
  <ul>
    <li><b>El rechazo celular agudo</b> es una causa importante de disfunción del injerto en el primer año: 15–25% en el receptor hepático y menos del 10% en el renal. ${K8(429)} Por lo general responde bien al tratamiento. ${K8(429)}</li>
    <li><b>El rechazo crónico</b> es una causa importante de pérdida del injerto en todos los órganos. ${K8(429)}</li>
    <li><b>El diagnóstico requiere biopsia</b> y el umbral para biopsiar es bajo. ${K8(429)} Lo que induce a error: en el riñón, la infiltración linfocítica difusa también puede ser un trastorno linfoproliferativo; en el hígado, la hepatitis C recurrente imita el rechazo. ${K8(429)}</li>
    <li><b>El hígado es privilegiado:</b> requiere menos inmunosupresión y protege los demás órganos trasplantados del mismo donante. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-kanser">
  <h2>Consecuencias tardías de la inmunosupresión: cáncer y TLPT</h2>
  <p class="intro">El riesgo de cáncer depende sobre todo del grado de inmunosupresión; la producción del factor de crecimiento transformante β también puede contribuir. ${K8('429–430')} El espectro de tumores es similar al de la infección por el VIH. ${K8('429–430')}</p>
  ${sekil('sio', '¿Cuántas veces más que en la población general?', `En más de 10.000 de 175.000 personas, en su mayoría receptores de riñón o de hígado, se detectó una neoplasia maligna. ${K8(430)} Al considerar todos los cánceres juntos, la razón de incidencia estandarizada (RIE) fue superior a 2. ${K8(430)}`)}
  <p>Los cánceres aparecen por término medio 3–5 años después del trasplante; el plazo varía según el tipo de cáncer. ${K8(430)} En el receptor renal aumenta el riesgo de carcinoma en su propio riñón. ${K8(430)} El largo periodo de diálisis previo al trasplante puede contribuir a ello. ${K8(430)}</p>
  <h3>Trastorno linfoproliferativo postrasplante (TLPT, PTLD)</h3>
  ${sekil('tslb', 'Equilibrio entre VEB, célula B e inmunosupresión', `El número de células es relativo. ${K8(430)}`)}
  <ul>
    <li><b>Mecanismo:</b> en el TLPT asociado al virus de Epstein-Barr (VEB), las células B proliferan en respuesta al virus. ${K8(430)}</li>
    <li><b>Clínica:</b> varía desde un cuadro similar a la mononucleosis hasta el linfoma maligno. ${K8(430)}</li>
    <li><b>Riesgo alto:</b> niño (baja probabilidad de contacto previo con el VEB), receptor seronegativo para VEB, injerto de donante seropositivo. ${K8(430)}</li>
    <li><b>Diagnóstico:</b> biopsia de la zona afectada, que puede incluir el injerto. ${K8(430)}</li>
    <li><b>Tratamiento:</b> se reduce la inmunosupresión. ${K8(430)} Si el fármaco inmunosupresor se retira pronto, el linfoma puede remitir. ${K8(430)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> K8 destaca la profilaxis antivírica y el ganciclovir en el tratamiento. ${K8(430)} En el TLPT la profilaxis y el tratamiento antivíricos no son sistemáticos; en la enfermedad CD20 positiva puede usarse rituximab si reducir la inmunosupresión no basta.</div>
  <div class="tbl-wrap"><table class="tbl"><caption>La elección del fármaco modifica el riesgo de cáncer ${K8(430)}</caption><thead><tr><th>Fármaco</th><th>Efecto</th></tr></thead><tbody>
    <tr><td>OKT3 (anticuerpo contra el linfocito T)</td><td>Aumenta la incidencia de TLPT</td></tr>
    <tr><td>Rituximab (anticuerpo contra el linfocito B)</td><td>Puede reducir la incidencia de TLPT</td></tr>
    <tr><td>Sirolimus</td><td>No se asocia con riesgo de cáncer; puede tener efecto antitumoral</td></tr>
  </tbody></table></div>
  <p>En el linfoma de Hodgkin, los datos de más de 250.000 receptores muestran tres factores de riesgo: sexo masculino, edad joven y seronegatividad para VEB en el momento del trasplante. ${K8(430)}</p>
  <p>A largo plazo, la hipertensión, la hiperlipidemia y la diabetes influyen en la supervivencia. ${K8(430)} Las principales causas de muerte tardía tras el trasplante hepático son los procesos hepáticos (recidiva de la enfermedad, rechazo), el cáncer y la enfermedad cardiovascular. ${K8(430)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-p1">
  <h2>Part I · Práctica de MTF (verdadero o falso múltiple)</h2>
  <p class="intro">Tres preguntas con cinco afirmaciones cada una sobre insuficiencia hepática aguda, trasplante intestinal y multivisceral y complicaciones postrasplante. Valore cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl39c-1"></div>
  <div data-viz="mtf" data-q="kl39c-2"></div>
  <div data-viz="mtf" data-q="kl39c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>En un paciente sin hepatopatía previa, tras una intoxicación por paracetamol se desarrollan en menos de 26 semanas encefalopatía de grado III, INR ≥ 1,5, trombocitopenia e hipotensión. ${K8('423–424')} Se plantea colocar un monitor de PIC. ¿Cuál es su diagnóstico? ¿Cómo protege el cerebro, cómo prepara al paciente para su colocación y cómo contribuye a la decisión de trasplante?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Diagnóstico:</strong> sin hepatopatía previa, con encefalopatía, INR ≥ 1,5 y duración inferior a 26 semanas. ${K8(423)} El diagnóstico es IHA. ${K8(424)} La amenaza más letal es el edema cerebral; no se espera hipertensión portal. ${K8('423–424')}</li>
    <li><strong>De inmediato:</strong> ante la intoxicación por paracetamol, administraría NAC sin demora (véase la nota sobre la NAC). Intubación para proteger la vía aérea, normocapnia, cabeza elevada 30° y neutra, sedación y, si hace falta, relajante muscular. ${K8(424)}</li>
    <li><strong>Circulación:</strong> primero volumen y función cardiaca, después vasopresor. ${K8(424)} El objetivo de PPC, calculada como PAM − PIC, es 50–80 mmHg. ${K8(424)} Si hay sepsis, noradrenalina; el uso de vasopresina es controvertido. ${K8('424–425')}</li>
    <li><strong>Tratamiento de la PIC:</strong> suero salino hipertónico con objetivo de sodio 145–155 mEq/L, manitol si la función renal lo permite, terapia de reemplazo renal temprana, hiperventilación en el aumento agudo y barbitúrico vigilando la hipotensión. ${K8(424)}</li>
    <li><strong>Decisión sobre el monitor:</strong> no recomendaría la monitorización invasiva sistemática (véase la nota sobre la PIC). Si se planifica el procedimiento, según K8 el objetivo es plaquetas ≥ 50.000/mm³ e INR ≤ 1,5. ${K8(424)} La prueba viscoelástica puede orientar; si no se tolera el volumen y no hay hipercoagulabilidad, puede considerarse el rFVIIa teniendo en cuenta el riesgo de trombosis. ${K8(424)} Señalaría la falta de datos de ensayos aleatorizados y el riesgo del traslado. ${K8(424)}</li>
    <li><strong>Decisión de trasplante:</strong> en la IHA por paracetamol, el pronóstico es relativamente bueno y los criterios del King's College tienen mayor capacidad predictiva en este grupo. ${K8(424)} Clichy valora la edad y el factor V en el coma de grado III–IV. ${K8('423–424')}</li>
    <li><strong>Tras el trasplante:</strong> vigilaría la función del injerto con TP/INR, la infección, la toxicidad del inhibidor de la calcineurina y el riesgo de TLPT según el estado serológico frente al VEB. ${K8('425–430')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> (1) Dibuje PAM, PIC y PPC en el mismo eje; muestre la banda de 50–80 mmHg y qué presión modifica cada medida. ${K8(424)} (2) Dibuje el injerto intestinal aislado: entrada por la AMS, salida por la vena porta, anastomosis proximal, anastomosis ileocólica e ileostomía. ${K8('426–427')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cómo planifica el acceso vascular en un candidato a trasplante multivisceral? ${K8('427–428')} (2) ¿Por qué la reperfusión de un injerto compuesto es más peligrosa que la del intestino solo? ${K8(428)} (3) En el trasplante multivisceral, ¿cuándo da ácido tranexámico y cuándo no? ${K8(428)} (4) ¿Por qué el MELD es superior a la CTP? ${K8(425)} (5) Un paciente con trasplante hepático acude para una cirugía de hernia; ¿qué valora? ${K8('425–426')} (6) ¿Por qué el TLPT es más frecuente en el niño y cómo se trata? ${K8(430)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>IHA = hígado previamente sano + encefalopatía + INR ≥ 1,5 + duración inferior a 26 semanas. ${K8(423)} Lo letal es el edema cerebral. ${K8('423–424')}</li>
    <li>PPC 50–80 mmHg, sodio 145–155 mEq/L, cabeza 30° y neutra, normocapnia. ${K8(424)}</li>
    <li>Según K8, para un procedimiento invasivo: plaquetas ≥ 50.000/mm³ e INR ≤ 1,5. ${K8(424)} Los criterios del King's College tienen gran valor predictivo en la IHA por paracetamol; en las demás causas, no cumplir el criterio no es una garantía. ${K8(424)}</li>
    <li>El MELD original es una puntuación objetiva y continua calculada a partir de bilirrubina, creatinina e INR. ${K8(425)} La supervivencia del candidato con MELD &lt; 15 es mejor sin trasplante; con un injerto adecuado, 12–14 es la excepción. ${K8(425)}</li>
    <li>En el trasplante intestinal primero se traza el mapa de las venas centrales. ${K8(427)} La mayoría de los candidatos a trasplante multivisceral son protrombóticos. ${K8(427)} Si hay antecedente de trombosis o hipercoagulabilidad en el TEG, se evita el ácido tranexámico. ${K8(428)} Puede considerarse si coinciden coagulopatía clínica, hemorragia mayor y fibrinólisis en el TEG. ${K8('427–428')}</li>
    <li>La reperfusión del injerto intestinal aislado suele transcurrir sin problemas. ${K8(428)} El injerto con hígado puede causar hiperpotasemia, hipotensión y descenso de la temperatura. ${K8(428)}</li>
    <li>En la fase temprana predominan las bacterias. ${K8(429)} Después de la primera semana son más probables las infecciones víricas y fúngicas. ${K8(429)} El diagnóstico de rechazo requiere biopsia. ${K8(429)}</li>
    <li>El riesgo de TLPT asociado al VEB es alto en los niños y en los receptores seronegativos para VEB. ${K8(430)} El diagnóstico se hace por biopsia y el tratamiento consiste en reducir la inmunosupresión. ${K8(430)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/39b">← Trasplante hepático: SHP e HPP, piggyback y BVV, y hemostasia guiada por TEG/ROTEM</a>
    <a href="#/dersler/klinik/40a">Siguiente: Principios de la cirugía fetal, procedimientos mínimamente invasivos (FIGS-IT) y cirugía fetoscópica (STFF, FETO, mielomeningocele) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl39c-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la insuficiencia hepática aguda (IHA) son verdaderas?',
    'K8 C2 B60 · Insuficiencia hepática aguda',
    [
      {
        t: 'Para el diagnóstico, el paciente debe tener una cirrosis y una hipertensión portal conocidas de antemano.',
        d: false,
        n: 'Falso. La IHA se define en una persona sin hepatopatía previa [[K8 C2 s. 423]]. Por su rápida evolución, no hay signos de hipertensión portal ni de cirrosis [[K8 C2 s. 424]].'
      },
      {
        t: 'La IHA por intoxicación por paracetamol tiene mejor pronóstico que la causada por la enfermedad de Wilson.',
        d: true,
        n: 'Verdadero. Los casos de IHA por paracetamol, isquemia o hepatitis A son los de mejor pronóstico; en la enfermedad de Wilson el pronóstico es malo si no se trasplanta [[K8 C2 s. 423–424]].'
      },
      {
        t: 'La tomografía computarizada seriada es un método sensible para mostrar el aumento de la presión intracraneal.',
        d: false,
        n: 'Falso. La tomografía seriada no es sensible al aumento de la PIC; muestra alteraciones estructurales como la hemorragia intracraneal [[K8 C2 s. 424]].'
      },
      {
        t: 'Para reducir el edema cerebral se administra suero salino hipertónico con el objetivo de alcanzar una natremia de 145–155 mEq/L.',
        d: true,
        n: 'Verdadero. La fuente da como intervalo ideal 145–155 mEq/L [[K8 C2 s. 424]].'
      },
      {
        t: 'Según K8, antes de un procedimiento invasivo en la IHA se recomienda un recuento de plaquetas de al menos 50.000/mm³ y un INR de como máximo 1,5.',
        d: true,
        n: 'Verdadero. Estos son los umbrales recomendados para procedimientos invasivos como la colocación de un monitor de PIC [[K8 C2 s. 424]].'
      }
    ]
  );

  VERI.sorular['kl39c-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre el trasplante intestinal, hígado-intestino y multivisceral son verdaderas?',
    'K8 C2 B60 · Trasplante intestinal y multivisceral',
    [
      {
        t: 'El injerto multivisceral modificado incluye el estómago y el intestino, pero no el hígado.',
        d: true,
        n: 'Verdadero. Cuando se añade también el hígado, el injerto recibe el nombre de trasplante multivisceral [[K8 C2 s. 426]].'
      },
      {
        t: 'Las pruebas viscoelásticas muestran hipocoagulabilidad en la mayoría de los candidatos a trasplante multivisceral con disfunción hepática.',
        d: false,
        n: 'Falso. Las pruebas viscoelásticas muestran un perfil protrombótico en la mayoría de los candidatos, incluso con la función hepática alterada [[K8 C2 s. 427]].'
      },
      {
        t: 'La reperfusión del injerto intestinal aislado causa una hiperpotasemia más grave que la del injerto compuesto con hígado.',
        d: false,
        n: 'Falso. La reperfusión del injerto intestinal aislado suele transcurrir sin problemas; la hiperpotasemia y la hipotensión transitoria se esperan en el injerto compuesto con gran masa de tejido [[K8 C2 s. 428]].'
      },
      {
        t: 'En el receptor de un injerto que incluye el hígado debe asegurarse un acceso venoso por encima del diafragma.',
        d: true,
        n: 'Verdadero. En la cirugía la vena cava inferior puede cerrarse parcial o totalmente [[K8 C2 s. 427]].'
      },
      {
        t: 'La recuperación de sangre puede continuar con seguridad después de que se abra el intestino y se contamine el campo quirúrgico.',
        d: false,
        n: 'Falso. Solo puede usarse en la disección si no se han abierto ni el intestino ni la fístula y el campo sigue sin contaminarse [[K8 C2 s. 428]].'
      }
    ]
  );

  VERI.sorular['kl39c-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre las complicaciones tras un trasplante de órgano abdominal son verdaderas?',
    'K8 C2 B60 · Complicaciones postrasplante',
    [
      {
        t: 'La trombosis de la arteria hepática es más frecuente en los receptores pediátricos que en los adultos.',
        d: true,
        n: 'Verdadero. La causa es el pequeño calibre de los vasos [[K8 C2 s. 429]].'
      },
      {
        t: 'El tacrolimus puede reducir la tasa de filtración glomerular por vasoconstricción de la arteriola aferente.',
        d: true,
        n: 'Verdadero. La toxicidad renal de la ciclosporina y del tacrolimus se desarrolla por esta vía; la azoemia puede revertir al reducir la dosis [[K8 C2 s. 429]].'
      },
      {
        t: 'Los receptores hepáticos requieren una inmunosupresión más intensa que los receptores de otros órganos.',
        d: false,
        n: 'Falso. El hígado es inmunológicamente privilegiado; requiere menos inmunosupresión y protege también los demás órganos del mismo donante [[K8 C2 s. 429]].'
      },
      {
        t: 'En el tratamiento del TLPT se reduce el nivel de inmunosupresión.',
        d: true,
        n: 'Verdadero. Reducir la inmunosupresión es uno de los pasos básicos del tratamiento [[K8 C2 s. 430]].'
      },
      {
        t: 'En el estudio de 175.000 receptores citado en K8, el cáncer con la razón de incidencia estandarizada más alta es el sarcoma de Kaposi.',
        d: true,
        n: 'Verdadero. La razón de incidencia estandarizada es de 61; en el cáncer de labio, en segundo lugar, es de 17 [[K8 C2 s. 430]].'
      }
    ]
  );
})();
