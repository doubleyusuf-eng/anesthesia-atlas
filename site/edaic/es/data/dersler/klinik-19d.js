(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19d'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 19 · Lección 19d',
    baslik: 'Urgencias quirúrgicas neonatales y situaciones pediátricas especiales',
    lede: 'Prematuridad, ROP y umbrales de apnea según la EPC, malrotación/vólvulo, estrategias de vía aérea en HDC y FTE, criterios de silo en onfalocele/gastrosquisis, estenosis pilórica, crup–epiglotitis–cuerpo extraño, hemorragia tras amigdalectomía, trisomía 21, fibrosis quística y escoliosis.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-prematurite">Prematuridad y vólvulo</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-cdh-tef">HDC y FTE</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-karin">Gastrosquisis, onfalocele y píloro</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-havayolu-kbb">Crup, epiglotitis y ORL</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-sendrom">Down, FQ y escoliosis</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-p1">Part I</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-p2">Part II</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl19d-prematurite">
  <h2>Prematuridad, retinopatía (ROP), apnea posoperatoria y malrotación/vólvulo</h2>
  <p class="intro">En los prematuros nacidos antes de la semana 37 de gestación, la inmadurez de órganos exige umbrales estrictos en la vía aérea, los líquidos, la titulación de oxígeno, la temperatura y la vigilancia de la apnea posoperatoria; el vólvulo del intestino medio, por su parte, es una verdadera urgencia quirúrgica de alta mortalidad.</p>

  <p>La <strong>prematuridad</strong> se define como el nacimiento antes de la <code>semana 37 de gestación</code>. En cambio, el recién nacido a término o prematuro cuyo peso para su edad gestacional es inferior al <code>percentil 5</code> se considera <strong>pequeño para la edad gestacional (PEG)</strong> [[K7 s. 1710]]. En los prematuros, con frecuencia de peso <code>&lt;1000 g</code>, aparecen enfermedad de membrana hialina/SDR (que se trata con eficacia con surfactante exógeno), episodios de apnea, displasia broncopulmonar (DBP), ductus arterioso persistente (DAP), que puede causar edema pulmonar e insuficiencia cardiaca por el cortocircuito (shunt), enterocolitis necrosante (ECN) secundaria a shock/hipoxia, infección, hipotermia, hemorragia intracraneal, kernicterus y una mayor frecuencia de anomalías congénitas [[K7 s. 1710]].</p>

  <p>Respecto a la <strong>retinopatía del prematuro (ROP)</strong>, que causa pérdida visual progresiva por proliferación fibrovascular de la retina, las pruebas actuales sugieren que los <strong>niveles fluctuantes de oxígeno</strong> pueden ser más perjudiciales que la presión alta de oxígeno por sí sola [[K7 s. 1710]]. Además, para la ROP deben coexistir otros factores de riesgo mayores como dificultad respiratoria, apnea, ventilación mecánica, hipoxia, hipercapnia, acidosis, cardiopatía, bradicardia, infección, NPT, anemia y transfusiones sanguíneas múltiples [[K7 s. 1710]]. En especial en los lactantes con edad posconcepcional (EPC) inferior a <code>44 semanas</code> se debe vigilar la oxigenación de forma continua y mezclar el oxígeno con aire para no superar el intervalo normal de <code>PaO2 de 60–80 mm Hg</code> del recién nacido; una concentración excesiva de oxígeno inspirado predispone además a enfermedad pulmonar crónica [[K7 s. 1710–1711]]. En los prematuros la necesidad de anestésicos está disminuida y, como se considera que las técnicas volátiles puras causan depresión miocárdica, con frecuencia se prefieren las <strong>anestesias basadas en opioides</strong> [[K7 s. 1711]]. Asimismo, en los prematuros inmunodeprimidos que reciben transfusiones frecuentes, para prevenir la infección por CMV transmitida por transfusión solo se deben administrar <strong>concentrados de hematíes leucorreducidos</strong> [[K7 s. 1711]].</p>

  <p><strong>Vigilancia de la apnea tras la anestesia:</strong> Los prematuros con <strong>EPC <code>&lt;50 semanas</code></strong> en el momento de la cirugía (según algunas autoridades <code>&lt;60 semanas</code>) son propensos a episodios de apnea obstructiva y central hasta <code>24 h</code> después de la operación; incluso en lactantes a término en raras ocasiones puede aparecer apnea tras la anestesia general [[K7 s. 1711]]. Los factores de riesgo de apnea son la baja edad gestacional al nacer, la <strong>anemia (<code>&lt;30%</code>)</strong>, la hipotermia, la sepsis y las anomalías neurológicas; la <strong>cafeína IV (<code>10 mg/kg</code>)</strong> o la aminofilina pueden reducir el riesgo [[K7 s. 1711]]. Por ello, los procedimientos electivos (en especial los ambulatorios) deben aplazarse hasta que la EPC alcance <strong>como mínimo <code>50 semanas</code></strong> (con antecedente de apnea o DBP, un periodo asintomático de <code>6 meses</code>); si la cirugía es ineludible antes, en los lactantes con EPC <code>&lt;50 semanas</code> es <strong>obligatoria la monitorización con pulsioximetría durante <code>12–24 h</code> en el posoperatorio</strong>, y los lactantes con EPC de <code>50–60 semanas</code> deben observarse de cerca en la URPA <strong>al menos <code>2 h</code></strong> [[K7 s. 1711]].</p>

  <p><strong>Malrotación intestinal y vólvulo del intestino medio:</strong> La malrotación, que permite una rotación anómala del intestino alrededor de la arteria mesentérica superior (AMS), aparece en aproximadamente <code>1:500</code> nacidos vivos y la mayoría se presenta en la lactancia con obstrucción intestinal; el enredo del duodeno con el colon ascendente causa obstrucción duodenal completa o parcial [[K7 s. 1711–1712]]. El <strong>vólvulo del intestino medio</strong>, que altera con rapidez la irrigación intestinal y progresa a infarto, es una verdadera urgencia quirúrgica con una mortalidad que puede alcanzar el <code>25%</code>; es más frecuente en la lactancia y hasta un tercio de los casos ocurre en la primera semana de vida; típicamente cursa con vómitos biliosos, distensión abdominal progresiva y dolor a la palpación, acidosis metabólica, inestabilidad hemodinámica y diarrea sanguinolenta que indica infarto intestinal (el diagnóstico se confirma con estudios de imagen del tubo digestivo superior) [[K7 s. 1712]]. El único tratamiento definitivo es la cirugía (reducción del vólvulo, alivio de la obstrucción, resección del intestino necrótico). En la obstrucción simple detectada antes de que se desarrolle un vólvulo se puede descomprimir el tubo digestivo con SNG/SOG, administrar antibióticos de amplio espectro y corregir las alteraciones hidroelectrolíticas, mientras que en el vólvulo la cirugía no se retrasa [[K7 s. 1712]]. En estos lactantes, con alto riesgo de aspiración, hipovolémicos y acidóticos, resultan útiles la <strong>inducción de secuencia rápida (ISR) o la intubación despierto</strong> según el tamaño del paciente, la anestesia basada en opioides (la mayoría necesita ventilación posoperatoria), la reposición de volumen con líquidos y hemoderivados y la corrección de la acidosis, y los catéteres arteriales/centrales [[K7 s. 1712]]. Como el edema intestinal puede causar un <strong>síndrome compartimental abdominal</strong> que, tras un cierre primario, altera la ventilación, dificulta el retorno venoso y produce lesión renal aguda, puede ser necesario un cierre fascial diferido y, a las <code>24–48 h</code>, una laparotomía de revisión (<em>segunda exploración</em>) para valorar la viabilidad del intestino restante [[K7 s. 1712]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Tema clínico</th>
        <th>Definición o umbral crítico</th>
        <th>Decisión anestésica y posoperatoria</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>ROP y titulación de O2</td>
        <td>EPC <code>&lt;44 semanas</code> monitorización continua de SpO2; <code>PaO2 de 60–80 mm Hg</code> normal en el neonato [[K7 s. 1710–1711]]</td>
        <td>Los niveles fluctuantes de O2 pueden ser más dañinos que una presión excesiva; el exceso de FiO2 se evita mezclando aire/O2 y así se reduce el riesgo de enfermedad pulmonar crónica [[K7 s. 1710–1711]]</td>
      </tr>
      <tr>
        <td>Apnea tras la anestesia</td>
        <td>EPC <code>&lt;50 semanas</code> (según algunos <code>60 semanas</code>) apnea obstructiva/central durante las primeras <code>24 h</code> [[K7 s. 1711]]</td>
        <td>La cirugía electiva se aplaza hasta EPC <code>≥50 semanas</code> (si hay antecedentes de DBP o apnea, <code>6 meses</code> sin síntomas); en la cirugía precoz, SpO2 durante <code>12–24 h</code> (con <code>50–60 sem</code>, <code>≥2 h</code> en la URPA) y cafeína IV <code>10 mg/kg</code> [[K7 s. 1711]]</td>
      </tr>
      <tr>
        <td>Malrotación y vólvulo</td>
        <td><code>1:500</code> nacidos vivos; <code>1/3</code> en la primera semana; mortalidad de hasta el <code>25%</code> (vómitos biliosos, diarrea sanguinolenta, shock) [[K7 s. 1711–1712]]</td>
        <td>ISR/intubación despierto urgente + anestesia con opioides + corrección de la acidosis y reposición de volumen con sangre + vía arterial/central; si hay edema, cierre fascial tardío y, a las <code>24–48 h</code>, <em>laparotomía de revisión</em> [[K7 s. 1712]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_prem_volv', 'Prematuridad, umbrales de apnea posoperatoria y manejo de la malrotación/vólvulo', [
    'En la prematuridad (<37 sem) las fluctuaciones del O2 pueden ser más perjudiciales por el riesgo de ROP (vigilar con EPC <44 sem, PaO2 normal 60–80 mm Hg); solo se transfunde sangre leucorreducida.',
    'Con EPC <50 sem se aplaza la cirugía electiva; si la cirugía precoz es ineludible, es obligatorio monitorizar la SpO2 durante 12–24 h (con 50–60 sem, ≥2 h en la URPA); la cafeína IV 10 mg/kg reduce el riesgo de apnea.',
    'El vólvulo del intestino medio (25% de mortalidad) es una verdadera urgencia quirúrgica: ISR/intubación despierto, corrección de la acidosis, anestesia con opioides y cierre fascial diferido + laparotomía de revisión a las 24–48 h.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-cdh-tef">
  <h2>Hernia diafragmática congénita (HDC) y fístula traqueoesofágica (FTE)</h2>
  <p class="intro">En la HDC el problema central no es tanto el efecto de masa de los órganos herniados como la hipoplasia pulmonar y la hipertensión pulmonar; en la FTE, el éxito de la anestesia depende de colocar la punta del tubo endotraqueal distal a la fístula pero proximal a la carina.</p>

  <p>La <strong>hernia diafragmática congénita (HDC)</strong> aparece en <code>1:3000–5000</code> nacidos vivos; el intestino fetal pasa al tórax con frecuencia por el agujero posterolateral izquierdo o derecho de <strong>Bochdalek</strong> o por el agujero anterior de Morgagni, y el <strong><code>90%</code> de los casos es del lado izquierdo</strong> [[K7 s. 1713]]. Con frecuencia se reconoce mediante ecografía obstétrica antenatal; al nacer son típicas la hipoxemia, el <strong>abdomen excavado (<em>abdomen escafoide</em>)</strong> y los hallazgos intestinales en el tórax; casi siempre se acompaña de <strong>hipoplasia pulmonar</strong> (escasez de alvéolos/bronquiolos, sobre todo ipsilateral, aunque con retraso de la maduración en ambos pulmones) y de malrotación intestinal [[K7 s. 1713]]. Con hipertensión pulmonar grave la mortalidad es del <code>40–50%</code>, y el deterioro cardiopulmonar se debe sobre todo a la hipoplasia pulmonar y a la hipertensión pulmonar, no a la compresión por los órganos herniados [[K7 s. 1713]].</p>

  <p>El tratamiento persigue estabilizar antes de la cirugía con sedación, parálisis, hiperventilación moderada y ventilación limitada por presión; para reducir el barotrauma, algunos centros aceptan la <strong>hipercapnia permisiva (<code>PaCO2 &lt;65 mm Hg</code> posductal)</strong> y una hipoxemia leve (<code>SpO2 &gt;85%</code> preductal), mientras que la ventilación de alta frecuencia oscilatoria (VAFO) puede reducir el barotrauma y el óxido nítrico inhalado puede disminuir la presión pulmonar (no se ha demostrado aumento de la supervivencia) [[K7 s. 1713]]. Si la hipertensión pulmonar se estabiliza y el cortocircuito derecha-izquierda es escaso, puede hacerse una reparación precoz; en los casos que no logran estabilizarse puede aplicarse <strong>ECMO venoarterial</strong>; la cirugía intrauterina prenatal no ha mejorado los resultados [[K7 s. 1713]]. En el quirófano se debe vaciar el estómago con sonda nasogástrica y evitar la ventilación con presión positiva alta; tras la preoxigenación, el recién nacido suele intubarse sin relajante muscular, y el mantenimiento se hace con un volátil a baja concentración u opioide + relajante muscular y aire enriquecido con O2 [[K7 s. 1713–1714]]. Como expande el gas intestinal y profundiza la hipoxia, el <strong>óxido nitroso (N2O) está contraindicado</strong>; la presión inspiratoria máxima debe mantenerse, si es posible, <strong><code>&lt;30 cm H2O</code></strong> [[K7 s. 1714]]. Un descenso brusco de la distensibilidad (compliancia) pulmonar, de la presión arterial o de la oxigenación durante la operación es signo de <strong>neumotórax contralateral (con más frecuencia derecho)</strong> y exige un tubo torácico urgente [[K7 s. 1714]]. Si no hay catéter de arteria umbilical, la muestra para la gasometría se extrae de una arteria preductal; tras la reparación mediante incisión subcostal del lado afectado, <strong>intentar insuflar de forma agresiva el pulmón hipoplásico ipsilateral es perjudicial</strong> [[K7 s. 1714]].</p>

  <p><strong>Fístula traqueoesofágica (FTE):</strong> De los cinco tipos anatómicos, el <strong>tipo IIIB, que representa el <code>90%</code> de los casos</strong>, es la combinación de un esófago superior que termina en fondo de saco ciego y un esófago inferior conectado a la tráquea [[K7 s. 1714–1715]]. Con la respiración el aire pasa por la fístula al estómago y lo distiende, mientras que la alimentación provoca atragantamiento, tos y cianosis (las <strong>tres C</strong> <em>por sus iniciales en inglés</em>); la sonda nasogástrica que no pasa al estómago y se enrolla en el saco superior confirma el diagnóstico [[K7 s. 1714]]. Se buscan anomalías asociadas, sobre todo cardiacas, del tipo <strong>VATER</strong> (anomalías vertebrales, atresia anal, FTE/AE, displasia radial) o <strong>VACTERL</strong> (con anomalías cardiacas y de las extremidades); antes de la operación se previene la neumonía por aspiración con la cabeza elevada, aspiración del saco superior, sonda oroesofágica, ayuno y, si es necesario, gastrostomía con anestesia local; la cirugía definitiva suele aplazarse hasta que la neumonía mejore con antibióticos [[K7 s. 1714]].</p>

  <p>Las abundantes secreciones faríngeas deben aspirarse con frecuencia, y como la distensión gástrica compromete la expansión pulmonar, <strong>debe evitarse la ventilación con presión positiva antes de la intubación</strong>, que con frecuencia se realiza <strong>con el paciente despierto y sin relajante muscular</strong>; estos lactantes suelen estar deshidratados y desnutridos [[K7 s. 1715]]. La clave de un buen manejo es situar la punta del TET <strong>distal a la fístula y proximal a la carina</strong>; si la fístula desemboca directamente en la carina o en un bronquio principal, para evitar una distensión gástrica excesiva se abre de forma intermitente la sonda de gastrostomía para dejar salir el aire; la aspiración por la sonda de gastrostomía y por la del saco superior previene la neumonía por aspiración [[K7 s. 1715]]. La sección de la fístula y la anastomosis esofágica se realizan mediante toracotomía extrapleural derecha en decúbito lateral izquierdo; como la retracción quirúrgica puede ocluir el bronquio principal izquierdo, el <strong>estetoscopio precordial se coloca en la axila declive (izquierda)</strong> (si la SpO2 cae, se vuelve a insuflar el pulmón retraído), y se monitoriza de forma continua la presión arterial frente a la compresión de grandes vasos/tráquea/corazón/vago, con <code>O2 al 100%</code> y sangre disponible [[K7 s. 1715–1716]]. En el posoperatorio inmediato la mayoría de los lactantes permanece intubada; como pueden aparecer ERGE, aspiración, compresión traqueal y fuga de la anastomosis, <strong>deben evitarse de forma estricta la extensión del cuello y la instrumentación/aspiración del esófago</strong>, que podrían dañar la reparación quirúrgica [[K7 s. 1716]].</p>

  <div class="card">
    <p><strong>Lista de comprobación de seguridad en quirófano para HDC y FTE:</strong></p>
    <ul>
      <li><strong>Límites de ventilación en la HDC:</strong> Se vacía el estómago con SNG, no se da VPP alta y, tras la preoxigenación, se prefiere intubar sin relajante muscular; <strong>no se usa N2O en ningún caso</strong> para evitar la expansión del gas intestinal y la hipoxia, y la PIP se mantiene <code>&lt;30 cm H2O</code> [[K7 s. 1713–1714]].</li>
      <li><strong>Colapso súbito y cuidados tras la reparación de la HDC:</strong> Un descenso brusco de la distensibilidad, la presión arterial o la oxigenación señala un neumotórax contralateral (en general derecho) y exige un tubo torácico urgente; tras la reparación subcostal, los intentos de expandir a la fuerza el pulmón ipsilateral hipoplásico son perjudiciales [[K7 s. 1714]].</li>
      <li><strong>Tubo y vigilancia de la retracción en la FTE tipo IIIB:</strong> El saco ciego superior se aspira de forma continua/frecuente, se evita la VPP antes de la intubación; la punta del TET se sitúa <strong>distal a la fístula y proximal a la carina</strong> (si la fístula está en la carina/bronquio principal, se abre la gastrostomía de forma intermitente) y en la toracotomía extrapleural derecha se coloca el <strong>estetoscopio precordial en la axila izquierda</strong> en posición declive [[K7 s. 1714–1715]].</li>
    </ul>
  </div>

  ${sekil('kl19d_cdh_tef', 'Manejo de la hernia diafragmática congénita (HDC) y de la fístula traqueoesofágica (FTE)', [
    'HDC (90% Bochdalek izquierda): hipoplasia pulmonar + HTP (40–50% de mortalidad); N2O contraindicado, PIP <30 cm H2O, colapso súbito = neumotórax contralateral (tubo torácico); ¡no insuflar a la fuerza el pulmón tras la reparación!',
    'FTE tipo IIIB (90%): signos de las 3 C + cribado VATER/VACTERL; sin VPP antes de la intubación, intubación despierto sin relajante; punta del TET distal a la fístula / proximal a la carina.',
    'En la toracotomía derecha (decúbito lateral izquierdo), estetoscopio precordial en la axila izquierda + vía arterial; en el posoperatorio, la extensión del cuello y la aspiración esofágica dañan la anastomosis.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-karin">
  <h2>Gastrosquisis, onfalocele y estenosis hipertrófica del píloro</h2>
  <p class="intro">En los defectos de la pared abdominal el cierre primario puede causar síndrome compartimental abdominal; en la estenosis hipertrófica del píloro nunca se debe acudir a cirugía urgente sin corregir antes la alcalosis metabólica hipoclorémica y la aciduria paradójica.</p>

  <p>La <strong>gastrosquisis y el onfalocele</strong> son defectos congénitos de la pared abdominal que provocan la herniación de las vísceras al exterior [[K7 s. 1716]]. El <strong>onfalocele</strong> se sitúa en la base del ombligo, tiene un <strong>saco herniario</strong> protector y con frecuencia se asocia a <strong>trisomía 21, hernia diafragmática y malformaciones cardiacas y vesicales</strong> [[K7 s. 1716]]. La <strong>gastrosquisis</strong>, en cambio, se forma por lo general lateral al ombligo, <strong>no tiene saco herniario</strong> y suele ser un hallazgo aislado; pero, por la ausencia del saco protector, <strong>la hipotermia, la infección y la deshidratación suelen ser más graves en la gastrosquisis</strong> [[K7 s. 1716]]. Tras el diagnóstico por ecografía antenatal puede realizarse una cesárea electiva en la <code>semana 38</code> y reparación quirúrgica inmediata; antes de la inducción se vacía el estómago con sonda nasogástrica, la intubación se hace despierto o bajo anestesia, <strong>se evita el N2O</strong> y se logra <strong>relajación muscular</strong> para introducir el intestino en el abdomen [[K7 s. 1716]].</p>

  <p>Como el cierre primario en un solo tiempo puede producir un <strong>síndrome compartimental abdominal</strong>, a menudo no se recomienda; puede ser necesario un cierre por etapas con un <strong>«silo» de Silastic</strong> temporal y el cierre completo unos días después [[K7 s. 1716]]. Los valores límite recomendados para el cierre por etapas son: <strong>presión intragástrica o intravesical <code>&gt;20 cm H2O</code>, presión inspiratoria máxima (PIP) <code>&gt;35 cm H2O</code> o CO2 al final de la espiración <code>&gt;50 mm Hg</code></strong>; el recién nacido se deja intubado tras el procedimiento y se desteta en la UCI en <code>1–2 días</code> [[K7 s. 1716]].</p>

  <p>La <strong>estenosis hipertrófica del píloro</strong> causa obstrucción de la salida gástrica y, por los vómitos continuos con pérdida de K+, Cl-, H+ y Na+, provoca <strong>alcalosis metabólica hipoclorémica</strong> [[K7 s. 1717]]. Aunque al principio el riñón intenta compensar la alcalosis eliminando <code>NaHCO3</code> por la orina, a medida que avanzan la hiponatremia y la deshidratación el riñón empieza a eliminar H+ para retener sodio y aparece <strong>aciduria paradójica</strong> [[K7 s. 1717]]. Para corregir los déficits de líquidos e iones y la alcalosis es imprescindible hidratar con una <strong>solución de cloruro sódico con cloruro potásico añadido</strong> en lugar de lactato de Ringer [[K7 s. 1717]]. <strong>La cirugía de la estenosis pilórica nunca es urgente</strong>; debe aplazarse hasta corregir por completo las alteraciones de líquidos y electrolitos [[K7 s. 1717]]. Antes de la inducción se aspira el estómago con SNG/SOG en posición <strong>tanto supina como lateral</strong>, y si se ha hecho una radiografía con contraste se debe evacuar todo el medio de contraste [[K7 s. 1717]]. Con el alto riesgo de aspiración puede aplicarse intubación despierto, ISR IV o, en pacientes seleccionados, inducción inhalatoria cuidadosa; la piloromiotomía, de corta duración, puede requerir relajación muscular, y estos recién nacidos, aunque el pH arterial haya vuelto a la normalidad, tienen mayor riesgo de <strong>depresión respiratoria con hipoventilación</strong> en la sala de recuperación por la <strong>alcalosis del LCR</strong> o metabólica persistente [[K7 s. 1717]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Situación del recién nacido</th>
        <th>Fisiopatología distintiva</th>
        <th>Umbral/regla anestésica crítica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Onfalocele vs gastrosquisis</td>
        <td>Onfalocele: línea media, con saco, trisomía 21/CC frecuentes · Gastrosquisis: lateral, sin saco, pérdida grave de calor/líquidos [[K7 s. 1716]]</td>
        <td>Umbrales del silo: intragástrica/vesical <code>&gt;20 cm H2O</code>, PIP <code>&gt;35 cm H2O</code>, EtCO2 <code>&gt;50 mm Hg</code>; sin N2O [[K7 s. 1716]]</td>
      </tr>
      <tr>
        <td>Estenosis hipertrófica del píloro</td>
        <td>Pérdida de H+, Cl-, K+, Na+ por los vómitos → alcalosis hipoclorémica + aciduria paradójica en fase tardía [[K7 s. 1717]]</td>
        <td>¡La cirugía no es urgente! Corregir el déficit hidroelectrolítico con NaCl y KCl y aspirar el contenido gástrico por SNG en decúbito supino y lateral; la alcalosis del LCR posoperatoria causa hipoventilación [[K7 s. 1717]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_karin', 'Manejo de los defectos de la pared abdominal (onfalocele/gastrosquisis) y de la estenosis pilórica', [
    'El onfalocele tiene saco herniario y anomalías asociadas frecuentes, mientras que la gastrosquisis no tiene saco, por lo que la hipotermia, la infección y la deshidratación son más graves.',
    'Si en el cierre primario la presión intragástrica/vesical es >20 cm H2O, la PIP >35 cm H2O o el EtCO2 >50 mm Hg, se hace un cierre por etapas con silo de Silastic.',
    'La estenosis pilórica no es una urgencia quirúrgica: se corrige el déficit hidroelectrolítico con NaCl y KCl y se aspira el estómago en decúbito supino y lateral; la alcalosis del LCR posoperatoria puede causar hipoventilación.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-havayolu-kbb">
  <h2>Crup infeccioso, cuerpo extraño, epiglotitis y procedimientos de ORL</h2>
  <p class="intro">En las urgencias de la vía aérea superior, incluso una manipulación leve puede convertir una obstrucción parcial en completa; en la hemorragia posamigdalectomía, si la vía aérea no está obstruida, primero se repone el volumen intravascular y después se aplica una inducción de secuencia rápida.</p>

  <p>El <strong>crup infeccioso</strong> es un cuadro que suele aparecer en niños de <code>3 meses–3 años</code> tras una IVRS viral, afecta a la región subglótica (laringotraqueobronquitis), cursa con tos perruna, evoluciona despacio y rara vez requiere intubación [[K7 s. 1718]]. En el tratamiento se emplean oxígeno, aire humidificado, <strong>adrenalina racémica nebulizada</strong> y <strong>dexametasona IV (<code>0,25–0,5 mg/kg</code>)</strong>; el tiraje intercostal progresivo, la marcada fatiga respiratoria o la cianosis central son indicaciones de intubación [[K7 s. 1718]]. La <strong>aspiración de cuerpo extraño</strong> es más frecuente entre los <code>6 meses y los 5 años</code>, de inicio agudo (cacahuete, moneda, pila pequeña, tornillo, clavo, chincheta, pieza de juguete; puede no haber una historia clara): en la localización supraglótica/glótica predomina el <strong>estridor</strong> y en la subglótica las <strong>sibilancias</strong> [[K7 s. 1718]]. En particular, las <strong>pilas de botón</strong> de litio, por su gran diámetro y su elevado voltaje/corriente, causan rápidamente quemaduras graves en los tejidos, por lo que su aspiración o ingestión exige <strong>extracción urgente</strong> [[K7 s. 1718]]. Ante un cuerpo extraño supraglótico se aplica inducción inhalatoria cuidadosa + endoscopia suave de la vía aérea superior, y ante uno subglótico, broncoscopia rígida o flexible tras ISR o inducción inhalatoria; la estrecha colaboración cirujano–anestesista es imprescindible [[K7 s. 1718–1719]].</p>

  <p>La <strong>epiglotitis aguda (supraglotitis)</strong> es una urgencia bacteriana clásica de los <code>2–6 años</code> que, gracias a la vacuna contra <em>H. influenzae</em> tipo B, se ha ido convirtiendo en una enfermedad del adulto; la intubación endotraqueal y los antibióticos salvan la vida [[K7 s. 1718]]. El estridor de progresión rápida, la sialorrea, la disfonía, la disfagia, la taquipnea, el tiraje y la <strong>preferencia por permanecer sentado erguido</strong> anuncian una obstrucción completa inminente (aunque el «signo del pulgar» en la radiografía lateral de cuello es específico, con frecuencia está ausente) [[K7 s. 1718–1719]]. Antes de la inducción se debe preparar una posible <strong>traqueostomía</strong> y, para no desencadenar laringoespasmo, <strong>se debe evitar de forma estricta la laringoscopia antes de la anestesia</strong> [[K7 s. 1719]]. Con el paciente sentado se hace una inducción inhalatoria con volátil + O2 y se coloca un <strong>TET oral <code>0,5–1 tallas</code> más pequeño</strong> de lo habitual (después puede cambiarse por un tubo nasal, mejor tolerado en el posoperatorio; si la intubación es imposible, se requiere broncoscopia rígida urgente o una vía aérea quirúrgica) [[K7 s. 1719]].</p>

  <p><strong>Amigdalectomía, adenoidectomía y miringotomía:</strong> La hiperplasia linfoide puede causar obstrucción de la vía aérea superior, respiración bucal obligada y, rara vez, hipertensión pulmonar con cor pulmonale; se considera que todo niño tiene un mayor riesgo de problemas perioperatorios de la vía aérea [[K7 s. 1719]]. Ante sospecha de infección aguda o coagulopatía se aplaza la cirugía; el anticolinérgico reduce las secreciones; con antecedente de obstrucción/apnea se elige inducción inhalatoria sin paralizantes hasta confirmar que se puede ventilar con presión positiva, y un tubo blindado o <strong>tubo RAE</strong> resistente al abrebocas [[K7 s. 1720]]. Rara vez se necesita transfusión, pero se vigila la pérdida oculta de sangre; como los vómitos posoperatorios son frecuentes, se aspiran el estómago y la faringe; aunque la extubación profunda disminuye el laringoespasmo, por el riesgo de aspiración suele preferirse la <strong>extubación con el paciente despierto</strong>; <code>&lt;3 años</code>, la apnea del sueño o una infección reciente pueden requerir ingreso posoperatorio [[K7 s. 1720]]. En la URPA, la inquietud, la palidez, la taquicardia o la hipotensión son señales de alarma de hemorragia: en la reintervención por sangrado, si no hay obstrucción urgente de la vía aérea, <strong>primero debe corregirse el volumen intravascular</strong> y después vaciar el estómago con SNG y aplicar una <strong>ISR</strong> [[K7 s. 1720]]. En un procedimiento ambulatorio muy corto (<code>10–15 min</code>) como la <strong>miringotomía y la colocación de tubos de timpanostomía</strong>, el tiempo hasta que se airea el oído medio es tan breve que, a diferencia de la timpanoplastia, <strong>la difusión del N2O no supone un problema</strong>; si no hay pérdida de sangre, a menudo ni siquiera hace falta una vía IV (los agentes suelen ser bacterianos: neumococo, <em>H. influenzae</em>, estreptococo, <em>Mycoplasma pneumoniae</em>) y la mascarilla facial/ML evita el laringoespasmo asociado a la intubación [[K7 s. 1720–1721]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Urgencia de vía aérea / ORL</th>
        <th>Edad típica y clínica distintiva</th>
        <th>Manejo anestésico y quirúrgico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Crup infeccioso (laringotraqueobronquitis)</td>
        <td><code>3 meses–3 años</code>; tos perruna de curso lento tras IVRS viral (afectación subglótica) [[K7 s. 1718]]</td>
        <td>O2 + humedad + adrenalina racémica nebulizada + dexametasona IV <code>0,25–0,5 mg/kg</code>; se intuba si hay tiraje progresivo/fatiga/cianosis central [[K7 s. 1718]]</td>
      </tr>
      <tr>
        <td>Cuerpo extraño y pila de botón</td>
        <td><code>6 meses–5 años</code>; <strong>estridor</strong> supraglótico/glótico, <strong>sibilancias</strong> subglóticas; la pila de botón de litio causa quemaduras graves en los tejidos [[K7 s. 1718]]</td>
        <td>La pila de botón se extrae de urgencia; arriba, inducción inhalatoria cuidadosa + endoscopia suave; abajo, ISR/inhalatoria + broncoscopia rígida o flexible [[K7 s. 1718–1719]]</td>
      </tr>
      <tr>
        <td>Epiglotitis aguda (supraglotitis)</td>
        <td>Clásicamente <code>2–6 años</code> (aumentó en el adulto tras la vacuna Hib); sialorrea de aparición rápida, disfagia, disfonía, postura sentada erguida [[K7 s. 1718–1719]]</td>
        <td>Laringoscopia prohibida antes de la inducción; con la traqueostomía preparada, inducción inhalatoria con el paciente sentado → TET oral <code>0,5–1</code> tallas más pequeño (después puede cambiarse a tubo nasal) [[K7 s. 1719]]</td>
      </tr>
      <tr>
        <td>Hemorragia posamigdalectomía</td>
        <td>Inquietud, palidez, taquicardia, hipotensión (pérdida oculta de sangre); <code>&lt;3 años</code> y SAOS requieren ingreso [[K7 s. 1720]]</td>
        <td>Si no hay obstrucción activa, <strong>primero se repone el volumen intravascular</strong>, después se vacía el estómago con SNG y se intuba con ISR [[K7 s. 1720]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_usthavayolu', 'Urgencias agudas de la vía aérea superior en niños, amigdalectomía y miringotomía', [
    'En la epiglotitis la laringoscopia antes de la inducción está prohibida; se prepara la traqueostomía, se induce la anestesia por inhalación con el paciente sentado y se coloca un TET oral 0,5–1 tallas más pequeño (después nasal).',
    'Si se aspira o ingiere una pila de botón de litio, debe extraerse de inmediato porque causa quemaduras tisulares rápidamente; en la hemorragia tras amigdalectomía, primero volumen y luego SNG + ISR.',
    'En la miringotomía, por su corta duración, la difusión del N2O no es problema y se prefiere mascarilla/ML; la IVRS el día de la cirugía es frecuente en niños.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-sendrom">
  <h2>Trisomía 21 (síndrome de Down), fibrosis quística y escoliosis</h2>
  <p class="intro">Las patologías cromosómicas, exocrinas y de la columna generan en la anestesia pediátrica riesgos específicos como inestabilidad cervical, cortocircuitos ocultos, secreciones viscosas, hipertensión pulmonar restrictiva e hiperpotasemia neuromuscular.</p>

  <p><strong>Trisomía 21 (síndrome de Down):</strong> El cuello corto, la lengua grande, la dentición irregular, la hipotonía, la discapacidad intelectual y la <strong>inestabilidad atlantooccipital</strong> son las principales características anatómicas para el anestesiólogo [[K7 s. 1721]]. En el <strong><code>40%</code> de los pacientes hay cardiopatía congénita</strong> (sobre todo defecto del cojín endocárdico y CIV), además de estenosis subglótica, FTE, infecciones pulmonares crónicas y convulsiones; los recién nacidos con frecuencia son prematuros y PEG [[K7 s. 1721]]. Por la vía aérea anatómicamente difícil suele necesitarse <strong>un TET más pequeño de lo previsto para la edad</strong>, durante la laringoscopia <strong>debe evitarse la flexión del cuello (¡luxación atlantooccipital!)</strong> por la laxitud ligamentosa congénita, no se deben dejar burbujas en la vía IV para prevenir la embolia aérea paradójica por cortocircuitos derecha-izquierda, y se debe mantener una vigilancia estrecha por el estridor/apnea posoperatorios, que son frecuentes [[K7 s. 1721–1722]].</p>

  <p><strong>Fibrosis quística:</strong> Esta enfermedad genética de las glándulas exocrinas produce secreciones espesas y viscosas y una actividad ciliar reducida, con neumonía, sibilancias y bronquiectasias; en las PFR el volumen residual y la resistencia de las vías aéreas están aumentados, la capacidad vital y el flujo espiratorio disminuidos, y la malabsorción puede causar deshidratación/alteración de electrolitos [[K7 s. 1722]]. Se ha señalado que usar o no un anticolinérgico no marca una diferencia notable; en la afectación pulmonar grave, <strong>la inducción inhalatoria puede prolongarse</strong> [[K7 s. 1722]]. Para no estimular la tos ni las secreciones mucosas, <strong>no debe intubarse sin que el paciente esté en anestesia profunda</strong>, y durante la anestesia general y antes de la extubación se deben aspirar siempre los pulmones [[K7 s. 1722]]. El tratamiento respiratorio pre/posoperatorio, formado por broncodilatadores, espirometría incentivada, drenaje postural y antibióticos específicos del patógeno, mejora los resultados [[K7 s. 1722]].</p>

  <p><strong>Escoliosis y advertencias neuromusculares:</strong> En la escoliosis idiopática, congénita, neuromuscular o traumática, la deformidad de la caja torácica reduce los volúmenes pulmonares y la distensibilidad de la pared torácica; el aumento de la RVP por hipoxia crónica conduce a <strong>hipertensión pulmonar e hipertrofia del ventrículo derecho</strong>; el desajuste V/Q disminuye la PaO2, mientras que una <strong>PaCO2 elevada indica enfermedad grave</strong> [[K7 s. 1722–1723]]. Pueden valorarse preoperatoriamente las PFR, la GSA y el ECG; en la cirugía correctora, la posición en decúbito prono, la pérdida masiva de sangre y el riesgo de paraplejía dificultan el manejo [[K7 s. 1723]]. La función medular se vigila con monitorización neurofisiológica (<strong>PESS y PEM</strong>) o con una <strong>prueba de despertar intraoperatoria</strong> para evaluar la fuerza de los miembros inferiores; los pacientes con enfermedad respiratoria grave pueden dejarse intubados en el posoperatorio [[K7 s. 1723]]. En la <strong>escoliosis por distrofia muscular</strong>, los pacientes son propensos a arritmias cardiacas, hipertermia maligna y a los <strong>efectos graves de la succinilcolina (hiperpotasemia, mioglobinuria, contracturas musculares persistentes)</strong> [[K7 s. 1723]].</p>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> El libro enumera la distrofia muscular junto con la predisposición a la hipertermia maligna; según la opinión actual, la rabdomiólisis y la parada hiperpotasémica que se observan en la distrofia de Duchenne/Becker con agentes volátiles o succinilcolina no son verdadera HM. Aun así, en estos pacientes se sigue evitando la succinilcolina.</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Situación especial</th>
        <th>Principal patología de órganos y vía aérea</th>
        <th>Prioridades perioperatorias</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Trisomía 21 (síndrome de Down)</td>
        <td>Cuello corto, lengua grande, <strong>inestabilidad atlantooccipital</strong>, estenosis subglótica, <code>40%</code> CC (cojín endocárdico/CIV), FTE [[K7 s. 1721]]</td>
        <td>Se elige un TET más pequeño de lo previsto para la edad, se evita por completo la flexión del cuello, se eliminan las burbujas de aire de la vía IV por el cortocircuito derecha-izquierda, se vigilan el estridor/apnea posoperatorios [[K7 s. 1721–1722]]</td>
      </tr>
      <tr>
        <td>Fibrosis quística</td>
        <td>Secreciones viscosas espesas, bronquiectasias, ↑ VR/resistencia, ↓ CV/flujo, deshidratación por malabsorción [[K7 s. 1722]]</td>
        <td>La inducción inhalatoria puede prolongarse; no se intuba sin anestesia profunda, se aspiran los pulmones durante/antes del procedimiento, se aplican fisioterapia torácica y antibióticos [[K7 s. 1722]]</td>
      </tr>
      <tr>
        <td>Escoliosis y distrofia muscular</td>
        <td>↓ Volumen pulmonar/distensibilidad, desajuste V/Q (↓ PaO2, ↑ PaCO2 en casos graves), hipoxia crónica → HTP/HVD [[K7 s. 1722–1723]]</td>
        <td>PFR/GSA/ECG preoperatorios; frente a la hemorragia en prono y la paraplejía, <strong>PESS/PEM</strong> o prueba de despertar; en la distrofia muscular, succinilcolina y riesgo de arritmia/HM [[K7 s. 1723]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_ozel', 'Principios anestésicos en el síndrome de Down, la fibrosis quística y la escoliosis', [
    'Trisomía 21 (Down): 40% de CC (cojín endocárdico/CIV), estenosis subglótica (TET pequeño), inestabilidad atlantooccipital (prohibida la flexión del cuello) y vía IV sin burbujas por los cortocircuitos.',
    'Fibrosis quística: en la enfermedad grave la inducción inhalatoria se prolonga; no se intuba sin anestesia profunda, y se aspiran los pulmones durante/antes de la anestesia + fisioterapia.',
    'Escoliosis: hipoxia crónica → HTP/HVD (↑ PaCO2 = enfermedad grave); hemorragia en prono y PESS/PEM/prueba de despertar; en la distrofia muscular se evita de forma estricta la succinilcolina.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-p1">
  <h2>Part I · Práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">3 preguntas V/F de cinco ítems sobre prematuridad/apnea, HDC/FTE/defectos abdominales/píloro y urgencias de la vía aérea superior y síndromes del capítulo 42 de K7.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19d-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> En un recién nacido con un peso al nacer de 3.200 g y hernia diafragmática congénita (HDC) izquierda diagnosticada antenatalmente, en la primera hora tras el parto se detectan hipoxemia, abdomen excavado y ruidos intestinales en el hemitórax izquierdo. Tras la estabilización pasa a quirófano para la reparación quirúrgica. Durante la reparación, aumenta de repente la presión inspiratoria máxima y caen bruscamente la distensibilidad, la presión arterial y la SpO2.</p>
    <p><strong>Pregunta.</strong> Explique en este recién nacido las causas fisiopatológicas básicas de la HDC, las estrategias de ventilación preoperatorias, las normas de anestesia y uso de gases durante la intervención, y la causa más probable y el tratamiento urgente del colapso hemodinámico–respiratorio súbito durante la reparación.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Fisiopatología (90% Bochdalek izquierda):</strong> El intestino fetal pasa al tórax por el agujero de Bochdalek posterolateral izquierdo (hipoxemia + abdomen excavado + casi siempre malrotación intestinal) [[K7 s. 1713]]. Sin embargo, el deterioro cardiopulmonar (mortalidad del 40–50%) se debe no tanto al efecto de masa de los órganos herniados como a la <strong>hipoplasia pulmonar</strong> bilateral y a la <strong>hipertensión pulmonar</strong> grave asociada [[K7 s. 1713]].</li>
    <li><strong>Estabilización antes de la cirugía:</strong> Se aplican sedación, parálisis e hiperventilación moderada limitada por presión; para reducir el barotrauma se puede aceptar hipercapnia permisiva (PaCO2 posductal &lt;65 mm Hg) e hipoxemia leve (SpO2 preductal &gt;85%) y, si es necesario, se usan VAFO, NO inhalado y, si no se logra estabilizar, ECMO venoarterial [[K7 s. 1713]].</li>
    <li><strong>Anestesia y uso de gases durante la intervención:</strong> Debe vaciarse el estómago con SNG, evitar la ventilación con presión positiva alta e intubar sin relajante muscular tras la preoxigenación [[K7 s. 1713]]. Como expande el gas intestinal y aumenta la hipoxia, el <strong>N2O está contraindicado</strong>; se mantiene la PIP &lt;30 cm H2O y la gasometría se monitoriza desde una arteria preductal (si no hay CAU) [[K7 s. 1714]].</li>
    <li><strong>Causa del colapso súbito y regla tras la cirugía:</strong> El descenso brusco de la distensibilidad, la presión arterial y la SpO2 indica <strong>neumotórax contralateral (con más frecuencia derecho)</strong> y exige colocar un tubo torácico urgente [[K7 s. 1714]]. Tras bajar el intestino al abdomen, intentar insuflar de forma agresiva el pulmón hipoplásico ipsilateral es perjudicial [[K7 s. 1714]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen oral, subraye con claridad los puntos «en la HDC predominan la hipoplasia pulmonar y la HTP sobre el efecto de masa», «prohibición del N2O + PIP &lt;30 cm H2O» y «descenso súbito = neumotórax contralateral → tubo torácico».</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> En su lugar, el examinador podría preguntar por la posición ideal del TET (distal a la fístula, proximal a la carina) en un recién nacido con fístula traqueoesofágica tipo IIIB y dónde colocar el estetoscopio precordial (axila izquierda en posición declive).</div>
</section>

<section class="wrap blk ders-sec" id="kl19d-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En los prematuros (<code>&lt;37 sem</code>) se evita el O2 fluctuante por la ROP (<code>PaO2 de 60–80 mm Hg</code>, vigilancia con EPC <code>&lt;44 sem</code>, sangre leucorreducida); con EPC <code>&lt;50 sem</code> es obligatoria la vigilancia de SpO2 durante <code>12–24 h</code> (<code>50–60 sem</code> <code>≥2 h</code> en la URPA; cafeína IV <code>10 mg/kg</code>) [[K7 s. 1710–1711]].</li>
    <li>El vólvulo (25% de mortalidad) es una urgencia quirúrgica que requiere ISR/intubación despierto y corrección de la acidosis; en la HDC (<code>90%</code> Bochdalek izquierda) el N2O está prohibido, la PIP debe mantenerse <code>&lt;30 cm H2O</code> y el colapso súbito es <strong>neumotórax contralateral</strong>; en la FTE tipo IIIB (<code>90%</code>) el TET se coloca distal a la fístula/proximal a la carina y el estetoscopio en la axila izquierda [[K7 s. 1712–1716]].</li>
    <li>La gastrosquisis, al no tener saco, causa una pérdida grave de calor/líquidos; si la presión intragástrica/vesical es <code>&gt;20 cm H2O</code>, la PIP <code>&gt;35 cm H2O</code> o el EtCO2 <code>&gt;50 mm Hg</code>, se elige el silo de Silastic; en la estenosis pilórica se corrige el déficit hidroelectrolítico con NaCl y KCl y la cirugía no es urgente (¡hipoventilación por alcalosis del LCR posoperatoria!) [[K7 s. 1716–1717]].</li>
    <li>En la epiglotitis la laringoscopia antes de la inducción está prohibida (inducción inhalatoria en sedestación + traqueostomía preparada + TET <code>0,5–1</code> tallas más pequeño); la pila de botón de litio se extrae de urgencia; en la hemorragia posamigdalectomía, si no hay obstrucción, <strong>primero volumen</strong>, luego SNG + ISR; en la miringotomía el N2O no es problema [[K7 s. 1718–1721]].</li>
    <li>En el síndrome de Down (<code>40%</code> CC, TET pequeño) se evita la flexión del cuello en la intubación (¡inestabilidad atlantooccipital!); en la fibrosis quística se intuba en anestesia profunda + aspiración; en la escoliosis, la ↑ PaCO2 indica enfermedad grave, se monitorizan PESS/PEM y en la distrofia muscular se evita la succinilcolina [[K7 s. 1721–1723]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/19c">← Anterior: Fluidoterapia pediátrica, anestesia regional, recuperación y laringoespasmo</a>
    <a href="#/dersler/klinik/20a">Siguiente: Valoración preoperatoria geriátrica, fragilidad y cambios orgánicos →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl19d-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre el manejo del oxígeno en recién nacidos prematuros, la apnea tras la anestesia, la malrotación intestinal/vólvulo y la hernia diafragmática congénita son verdaderas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'En la retinopatía del prematuro (ROP), las pruebas actuales sugieren que los niveles fluctuantes de oxígeno pueden ser más perjudiciales que una presión de oxígeno elevada y constante.',
        d: true,
        n: 'Verdadero. Los niveles fluctuantes de O2 pueden ser más dañinos; en lactantes con EPC <44 semanas la SpO2 debe monitorizarse de forma continua y, mezclando aire/O2, se debe buscar una PaO2 normal (60–80 mm Hg) [[K7 s. 1710–1711]].'
      },
      {
        t: 'Los prematuros con una edad posconcepcional inferior a 50 semanas tienen riesgo de apnea obstructiva y central hasta 24 h después de la anestesia general; este riesgo puede reducirse con cafeína IV (10 mg/kg).',
        d: true,
        n: 'Verdadero. Si la cirugía precoz es ineludible con EPC <50 semanas, es imprescindible monitorizar la SpO2 durante 12–24 h; la cafeína IV (10 mg/kg) o la aminofilina pueden reducir el riesgo de apnea posoperatoria [[K7 s. 1711]].'
      },
      {
        t: 'En los prematuros inmunodeprimidos, para protegerse de la infección por CMV transmitida por transfusión solo debe usarse sangre total no lavada con plasma fresco congelado.',
        d: false,
        n: 'Falso. En los recién nacidos prematuros inmunodeprimidos, para prevenir la infección por CMV tras la transfusión solo deben usarse concentrados de hematíes con reducción de leucocitos (leucorreducidos) [[K7 s. 1711]].'
      },
      {
        t: 'El vólvulo del intestino medio es en la lactancia una verdadera urgencia quirúrgica con una mortalidad de hasta el 25%, y por el edema intestinal puede ser necesario un cierre fascial diferido y una laparotomía de revisión.',
        d: true,
        n: 'Verdadero. Como en la malrotación/vólvulo el cierre primario puede causar síndrome compartimental abdominal, puede ser necesario un cierre diferido y una laparotomía de revisión a las 24–48 h [[K7 s. 1712]].'
      },
      {
        t: 'En la hernia diafragmática congénita, el óxido nitroso es la primera opción rutinaria para el mantenimiento inhalatorio porque facilita la expansión del gas intestinal.',
        d: false,
        n: 'Falso. En la HDC el óxido nitroso está contraindicado tanto porque aumenta la hipoxia como porque expande el volumen de aire en el intestino dentro del tórax [[K7 s. 1714]].'
      }
    ]
  );

  VERI.sorular['kl19d-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la hernia diafragmática congénita, la fístula traqueoesofágica, los defectos de la pared abdominal y la estenosis hipertrófica del píloro son verdaderas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'La estenosis hipertrófica del píloro es una urgencia quirúrgica equivalente a una perforación gástrica y debe operarse de inmediato con infusión de lactato de Ringer, sin esperar a la corrección de electrolitos.',
        d: false,
        n: 'Falso. La estenosis pilórica nunca es una urgencia quirúrgica; la cirugía debe aplazarse hasta corregir las alteraciones hidroelectrolíticas y la alcalosis con cloruro sódico con KCl añadido (no RL) [[K7 s. 1717]].'
      },
      {
        t: 'Un descenso brusco de la distensibilidad pulmonar, la presión arterial y la oxigenación durante la operación de una hernia diafragmática congénita debe hacer pensar en un neumotórax contralateral.',
        d: true,
        n: 'Verdadero. El descenso brusco de la distensibilidad, la presión arterial y la SpO2 es un signo de neumotórax contralateral (por lo general derecho) y exige colocar un tubo torácico urgente [[K7 s. 1714]].'
      },
      {
        t: 'En la reparación del tipo IIIB, el tipo de FTE más frecuente, con abordaje extrapleural izquierdo el estetoscopio precordial se coloca en la axila derecha para vigilar la oclusión del bronquio principal por retracción.',
        d: false,
        n: 'Falso. La sección de la fístula se hace mediante toracotomía extrapleural derecha en decúbito lateral izquierdo; por ello el estetoscopio precordial se coloca en la axila declive (izquierda) para vigilar el bronquio principal izquierdo, que puede ocluirse durante la retracción [[K7 s. 1715]].'
      },
      {
        t: 'La gastrosquisis se sitúa lateral al ombligo, no tiene saco herniario protector y por ello la hipotermia y la deshidratación suelen ser más graves que en el onfalocele.',
        d: true,
        n: 'Verdadero. El onfalocele, en la base del ombligo, tiene saco y se asocia con frecuencia a anomalías añadidas, mientras que la gastrosquisis no tiene saco y el riesgo de infección y de pérdida de calor y líquidos es mayor [[K7 s. 1716]].'
      },
      {
        t: 'Si al cerrar un onfalocele o una gastrosquisis la presión intragástrica supera 20 cm H2O o la presión inspiratoria máxima supera 35 cm H2O, esto indica que el cierre primario en un solo tiempo puede completarse con seguridad.',
        d: false,
        n: 'Falso. Una presión intragástrica/intravesical >20 cm H2O, una PIP >35 cm H2O o un EtCO2 >50 mm Hg son los criterios recomendados para el cierre por etapas con silo de Silastic; el cierre primario puede causar síndrome compartimental abdominal [[K7 s. 1716]].'
      }
    ]
  );

  VERI.sorular['kl19d-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre las urgencias agudas de la vía aérea superior en niños, los procedimientos de ORL y la trisomía 21, la fibrosis quística y la escoliosis son verdaderas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'Durante la miringotomía y la colocación de tubos de timpanostomía, la difusión del óxido nitroso al oído medio causa el mismo grado de desprendimiento del injerto y de aumento de presión que en la timpanoplastia.',
        d: false,
        n: 'Falso. A diferencia de la timpanoplastia, en la miringotomía la exposición anestésica antes de que se airee el oído medio es muy corta (procedimiento de 10–15 min), por lo que la difusión del N2O no es problema [[K7 s. 1721]].'
      },
      {
        t: 'En la epiglotitis aguda no debe hacerse laringoscopia antes de la inducción anestésica porque puede desencadenar laringoespasmo; en la mayoría de los casos la inducción se hace por inhalación en posición sentada.',
        d: true,
        n: 'Verdadero. En la epiglotitis se prepara de antemano la traqueostomía, no se hace laringoscopia con el paciente despierto y, tras la inducción inhalatoria con el paciente sentado, se coloca un TET oral 0,5–1 tallas más pequeño de lo habitual [[K7 s. 1719]].'
      },
      {
        t: 'En los pacientes con trisomía 21 (síndrome de Down), durante la laringoscopia debe evitarse la flexión del cuello para prevenir la luxación atlantooccipital por laxitud ligamentosa congénita.',
        d: true,
        n: 'Verdadero. En el síndrome de Down la flexión del cuello es peligrosa por la inestabilidad atlantooccipital; además, el TET suele ser más pequeño de lo previsto para la edad [[K7 s. 1721–1722]].'
      },
      {
        t: 'En los niños con escoliosis por distrofia muscular, la succinilcolina es una opción segura de inducción de secuencia rápida y solo está contraindicada en la escoliosis idiopática.',
        d: false,
        n: 'Falso. Los pacientes con escoliosis por distrofia muscular son propensos a los efectos graves de la succinilcolina (hiperpotasemia, mioglobinuria, contracturas persistentes), a arritmias y a episodios similares a la HM, por lo que se evita de forma estricta la succinilcolina [[K7 s. 1723]].'
      },
      {
        t: 'En un niño reintervenido por hemorragia tras una amigdalectomía, si no hay obstrucción activa de la vía aérea, primero debe reponerse el volumen intravascular y después aspirar el estómago por SNG y aplicar una inducción de secuencia rápida.',
        d: true,
        n: 'Verdadero. Si no hay obstrucción de la vía aérea actual ni inminente, primero se restablece el volumen, se aspira por SNG la sangre deglutida y se aplica ISR [[K7 s. 1720]].'
      }
    ]
  );
})();
