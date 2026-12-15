VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl30a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['sinif', 'Clasificación y riesgo'],
    ['eslik', 'Enfermedades asociadas'],
    ['metsend', 'Síndrome metabólico'],
    ['inflam', 'Tejido adiposo e inflamación'],
    ['oua', 'Apnea del sueño'],
    ['tibbi', 'Tratamiento no quirúrgico'],
    ['cocuk', 'Niños y adolescentes'],
    ['cerrahi', 'Cirugía bariátrica'],
    ['cihaz', 'Balón, sonda, estimulador'],
    ['fayda', 'Beneficio de la cirugía'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/30a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 30 · Lección 30a · suplemento de Miller',
    baslik: 'Clasificación de la obesidad, síndrome metabólico, apnea del sueño y técnicas de cirugía bariátrica',
    lede: `El índice de masa corporal (IMC) clasifica el peso según la talla. ${K8('351–353')} El perímetro de cintura refleja mejor la adiposidad central. ${K8('351–353')} El síndrome metabólico y la apnea del sueño comparten el mismo sustrato inflamatorio; la cirugía bariátrica, además de reducir el estómago, modifica el equilibrio hormonal. ${K8('353–355')}${K8('358–360')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl30a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl30a-sinif">
  <h2>Obesidad: clasificación y riesgo</h2>
  <p class="intro">La causa más frecuente de obesidad es ingerir durante mucho tiempo más calorías de las que se gastan. ${K8(351)} Se define como enfermedad porque es una disfunción de origen ambiental, genético y endocrino. ${K8(351)}</p>
  ${sekil('vki', 'Del peso y la talla a la clase de IMC', `Ajuste la talla y el peso. Las curvas de IMC constante entre las que se sitúa el punto delimitan la clase del paciente. ${K8(352)}`, `Las curvas se calculan con la relación IMC = peso (kg) / talla² (m²); los límites de clase y las denominaciones de los niveles de riesgo proceden de la Tabla 58.1 ${K8(352)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Clase</th><th>IMC (kg/m²)</th><th>Riesgo de problemas de salud</th></tr></thead>
    <tbody>
      <tr><td>Bajo peso</td><td>&lt;18,5</td><td>Aumentado (malnutrición y desnutrición) ${K8(352)}</td></tr>
      <tr><td>Peso normal</td><td>18,5–24,9</td><td>Mínimo ${K8(352)}</td></tr>
      <tr><td>Sobrepeso</td><td>25,0–29,9</td><td>Aumentado ${K8(352)}</td></tr>
      <tr><td>Obesidad clase 1</td><td>30,0–34,9</td><td>Alto ${K8(352)}</td></tr>
      <tr><td>Obesidad clase 2</td><td>35,0–39,9</td><td>Muy alto ${K8(352)}</td></tr>
      <tr><td>Obesidad clase 3</td><td>40,0–49,9</td><td>Extremadamente alto ${K8(352)}</td></tr>
      <tr><td><b>Superobesidad</b></td><td>≥50</td><td>Sumamente alto ${K8(352)}</td></tr>
    </tbody></table></div>

  <h3>Riesgo según el perímetro de cintura con el mismo IMC (tabla del libro)</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Perímetro de cintura</th><th>Peso normal</th><th>Sobrepeso</th><th>Obesidad clase 1</th></tr></thead>
    <tbody>
      <tr><td>Varón &lt;102 cm, mujer &lt;88 cm</td><td>Mínimo ${K8(353)}</td><td>Aumentado ${K8(353)}</td><td>Alto ${K8(353)}</td></tr>
      <tr><td>Varón ≥102 cm, mujer ≥88 cm</td><td>Alto* ${K8(353)}</td><td>Muy alto* ${K8(353)}</td><td>Aumentado* ${K8(353)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> * En la Tabla 58.2 del libro la fila de cintura ancha se imprime como «alto, muy alto, aumentado» ${K8(353)}. La última celda contradice el texto, que dice que el riesgo crece con el IMC; de esta fila no puede deducirse el riesgo individual. ${K8('352–353')}</div>

  <div class="cols">
    <div class="card">
      <h3>Frecuencias que recoge el libro</h3>
      <ul>
        <li>En el mundo, más de 1,9 mil millones de adultos tienen sobrepeso y más de 650 millones son obesos. ${K8(351)} El número de obesos ha superado al de desnutridos. ${K8(351)}</li>
        <li>En 2016, más de 340 millones de niños y adolescentes de 5–19 años tenían sobrepeso u obesidad. ${K8(351)}</li>
        <li>Más de dos tercios de los adultos de EE. UU. tienen sobrepeso u obesidad, un tercio son obesos; uno de cada 13 adultos tiene un IMC superior a 40. ${K8(351)}</li>
        <li>En EE. UU., aproximadamente un sexto del grupo de 2–19 años es obeso y uno de cada 17 tiene obesidad extrema. ${K8(351)}</li>
        <li>En EE. UU. se atribuyen a la obesidad más de 300.000 muertes al año y un gasto sanitario de unos 270 mil millones de dólares. ${K8(351)} Es la segunda causa de muerte evitable, tras el tabaco. ${K8(351)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿Qué altera el equilibrio energético?</h3>
      <ul>
        <li>Los factores genéticos, conductuales, culturales y socioeconómicos modifican la ingesta o el gasto de energía. ${K8(351)}</li>
        <li>Entre los síndromes asociados a la obesidad figuran el déficit de leptina y los síndromes de Prader-Willi y de Lawrence-Moon-Biedl. ${K8(351)}</li>
        <li>Los mediadores neurales, hormonas y péptidos procedentes del intestino, el hígado, el cerebro y los adipocitos, así como los alimentos, también influyen en el uso de energía; se conoce poco el mecanismo de acción de la mayoría. ${K8(351)}</li>
      </ul>
    </div>
  </div>
  <p>Los efectos de la obesidad sobre la respiración, la circulación y la farmacocinética de los fármacos se tratan en <a href="#/dersler/fizyoloji/86">Fisiología 86 · Fisiología de la obesidad</a> y <a href="#/dersler/klinik/14c">Anestesia clínica 14c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-eslik">
  <h2>Enfermedades asociadas a la obesidad</h2>
  <p class="intro">El paciente obeso suele tener no una, sino varias enfermedades, y casi todos los órganos y sistemas se ven afectados. ${K8('352–353')} La obesidad también se asocia a mortalidad precoz. ${K8('352–353')}</p>
  ${sekil('organ', '¿Dónde se acumula el riesgo en el cuerpo?', `Toque un órgano; se muestran la enfermedad de ese sistema y la magnitud del riesgo que da el libro. ${K8(353)}`, `El tronco es esquemático; las cifras proceden de la Tabla 58.3 ${K8(353)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Ámbito</th><th>Relación que da el libro</th></tr></thead>
    <tbody>
      <tr><td>Síndrome metabólico</td><td>En los países desarrollados, el 30% de las personas de mediana edad presenta rasgos del síndrome. ${K8(353)}</td></tr>
      <tr><td>Diabetes tipo 2</td><td>En el 90% de los pacientes el IMC es &gt;23 kg/m². ${K8(353)}</td></tr>
      <tr><td>Hipertensión</td><td>El riesgo es 5 veces mayor en la obesidad. ${K8(353)} El 66% de los casos se relaciona con el sobrepeso y el 85% con un IMC &gt;25 kg/m². ${K8(353)}</td></tr>
      <tr><td>Enfermedad arterial coronaria (EAC)</td><td>La Tabla 58.3 indica «×3,6» por unidad de IMC. ${K8(353)} Como no se especifica el grupo de comparación, con este multiplicador no puede calcularse el riesgo. ${K8(353)}</td></tr>
      <tr><td>Corazón e ictus</td><td>Al superar un IMC de 21 kg/m², aumentan las LDL de partículas pequeñas y progresa la dislipemia. ${K8(353)} El 70% de las mujeres obesas hipertensas presenta aumento de tamaño del ventrículo izquierdo. ${K8(353)} La obesidad contribuye a la insuficiencia cardiaca en más del 10% de los pacientes. ${K8(353)} Junto con la hipertensión aumenta el riesgo de ictus isquémico. ${K8(353)}</td></tr>
      <tr><td>Respiración</td><td>Un perímetro de cuello &gt;43 cm en el varón y &gt;40,5 cm en la mujer se asocia a apnea obstructiva del sueño, somnolencia diurna e hipertensión pulmonar. ${K8('352–353')} El asma, la EPOC y la hipoventilación también son frecuentes. ${K8('352–353')}</td></tr>
      <tr><td>Cáncer</td><td>En no fumadores, el 20% de las muertes por cáncer y el 30% de los cánceres de endometrio se relacionan con la obesidad. ${K8(353)}</td></tr>
      <tr><td>Reproducción</td><td>El 6% de la infertilidad primaria en la mujer puede atribuirse a la obesidad; en el varón son frecuentes la impotencia y la infertilidad. ${K8(353)}</td></tr>
      <tr><td>Osteoartritis</td><td>En el anciano, el riesgo de discapacidad atribuido al peso y a la osteoartritis es igual al de la cardiopatía y mayor que el de otros trastornos médicos. ${K8(353)}</td></tr>
      <tr><td>Hígado</td><td>Se observan hígado graso no alcohólico y esteatohepatitis no alcohólica (EHNA). ${K8(353)} El 40% de los pacientes con EHNA son obesos y el 20% tiene dislipemia. ${K8(353)}</td></tr>
      <tr><td>Vesícula biliar</td><td>En la mujer, el riesgo de enfermedad es ×3 con un IMC &gt;32 kg/m² y ×7 con un IMC &gt;45 kg/m². ${K8(353)}</td></tr>
    </tbody></table></div>
  <p>Dos de ellas plantean problemas especiales para el anestesiólogo, el síndrome metabólico y la apnea obstructiva del sueño (AOS), y se tratan por separado en los apartados siguientes. ${K8(353)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-metsend">
  <h2>Síndrome metabólico: criterios diagnósticos y consecuencias</h2>
  <p class="intro">El síndrome metabólico es la agrupación de dislipemia, hipertensión y alteración del metabolismo de la glucosa en torno a la obesidad abdominal. ${K8(353)} Para el diagnóstico se necesitan al menos tres de cinco criterios. ${K8(353)}</p>
  ${sekil('olcut', '¿Su paciente cumple los criterios?', `Seleccione el sexo, las mediciones y los antecedentes de tratamiento. El contador muestra el resultado de las dos definiciones. ${K8('353–354')}`, `Los umbrales proceden de la Tabla 58.4; la tabla exige la obesidad central y le suma dos criterios, mientras que el texto considera suficientes tres cualesquiera de los cinco ${K8('353–354')}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Criterio</th><th>Umbral</th><th>Si recibe tratamiento</th></tr></thead>
    <tbody>
      <tr><td><b>Obesidad central</b></td><td>Perímetro de cintura &gt;102 cm en el varón y &gt;88 cm en la mujer ${K8(354)}</td><td>–</td></tr>
      <tr><td>Triglicéridos</td><td>150 mg/dL (1,7 mmol/L) o más ${K8(354)}</td><td>El tratamiento específico de esta alteración cumple el criterio ${K8(354)}</td></tr>
      <tr><td>Colesterol HDL</td><td>Varón &lt;40 mg/dL (1,03 mmol/L), mujer &lt;50 mg/dL (1,29 mmol/L) ${K8(354)}</td><td>El tratamiento específico de esta alteración cumple el criterio ${K8(354)}</td></tr>
      <tr><td>Presión arterial</td><td>Sistólica &gt;130 o diastólica &gt;85 mmHg ${K8(354)}</td><td>El tratamiento de una hipertensión previamente diagnosticada cumple el criterio ${K8(354)}</td></tr>
      <tr><td>Glucosa en ayunas</td><td>5,6 mmol/L o más (para el equivalente en mg/dL, véase la nota) ${K8(354)}</td><td>La diabetes tipo 2 previamente diagnosticada cumple el criterio ${K8(354)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> Para la glucosa en ayunas el libro escribe «110 mg/dL (5,6 mmol/L)» ${K8(354)}; 5,6 mmol/L equivale aproximadamente a 100 mg/dL. El Cuadro 58.1 muestra el fibrinógeno disminuido en el estado protrombótico ${K8(353)}; en el síndrome metabólico lo esperable es que el fibrinógeno aumente.</div>

  <div class="cols">
    <div class="card">
      <h3>Rasgos que acompañan al cuadro</h3>
      <ul>
        <li><b>Dislipemia aterogénica:</b> aumentan los triglicéridos, la ApoB y las partículas LDL pequeñas, y disminuye la HDL. ${K8(353)}</li>
        <li>Pueden observarse <b>resistencia a la insulina</b> e hiperinsulinemia, y puede coexistir intolerancia a la glucosa. ${K8(353)}</li>
        <li><b>Estado proinflamatorio:</b> aumenta la PCR-us. ${K8(353)} <b>Estado protrombótico:</b> aumenta el PAI-1. ${K8(353)}</li>
        <li><b>Otros:</b> disfunción endotelial, microalbuminuria, síndrome de ovario poliquístico, hipoandrogenismo, hígado graso no alcohólico, hiperuricemia. ${K8(353)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿En quién aparece?</h3>
      <ul>
        <li>Está presente en aproximadamente el 34% de los adultos de EE. UU.; más del 83% de ellos cumple el criterio de obesidad abdominal. ${K8(353)}</li>
        <li>Aumenta con la edad y supera el 40% a partir de los 60 años. ${K8(353)}</li>
        <li>Es más frecuente en varones, hispanos y surasiáticos; es menos frecuente en varones afroamericanos que en blancos. ${K8(353)}</li>
        <li><b>Fármacos:</b> los corticoides, antidepresivos y antipsicóticos pueden provocarlo. ${K8(353)} Los inhibidores de la proteasa del tratamiento del VIH pueden desencadenar un síndrome secundario a través de la resistencia a la insulina. ${K8(353)}</li>
      </ul>
    </div>
  </div>
  <h3>¿Por qué el perímetro de cintura y no el IMC?</h3>
  <p>El IMC muestra el riesgo metabólico y cardiovascular con relativamente poca sensibilidad. ${K8(353)} El perímetro de cintura, en cambio, refleja tanto la grasa abdominal subcutánea como la visceral; por eso es una mejor medida de la grasa troncal. ${K8(353)} El aumento de peso con adiposidad visceral es un factor predictivo importante del síndrome. ${K8(353)}</p>
  <h3>Consecuencias</h3>
  <ul>
    <li>Aumenta el riesgo de muerte por enfermedad cardiovascular y por otras causas. ${K8(353)}</li>
    <li>Aumenta el riesgo de diabetes tipo 2, que puede considerarse equivalente a la enfermedad coronaria. ${K8(353)}</li>
    <li>Se asocia a litiasis biliar, trastornos del sueño y disfunción eréctil, así como a cánceres de mama, endometrio, páncreas, colon e hígado. ${K8('353–354')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30a-inflam">
  <h2>¿Cómo genera resistencia a la insulina el tejido adiposo?</h2>
  <p class="intro">El tejido adiposo almacena y libera ácidos grasos y produce proteínas con efecto tanto endocrino como autocrino. ${K8(354)} En la obesidad aumentan el TNF-α y la IL-6 en el suero y en el tejido adiposo, y la señal de la insulina puede debilitarse. ${K8(354)}</p>
  ${sekil('inflam', 'De la grasa visceral al interior de la célula: la vía NFκB', `Aumente la masa grasa: los ácidos grasos libres y el TNF-α activan la cascada inflamatoria en la célula diana y la señal de la insulina se debilita. El botón de hipoxia añade la contribución de la apnea del sueño. ${K8(354)}`, `El mecanismo es esquemático; el grosor de las flechas no indica valores medidos ${K8(354)}.`)}
  <ul>
    <li><b>Liberación de ácidos grasos libres:</b> aumenta con las catecolaminas, los glucocorticoides y el efecto creciente de los agonistas beta; también aumenta cuando disminuye el almacenamiento de grasa que facilita la insulina. ${K8(354)}</li>
    <li><b>TNF-α e IL-6:</b> pueden bloquear la señal de la insulina y suprimir PPAR-γ, regulador de la diferenciación de los adipocitos. ${K8(354)} En la diabetes tipo 2 o en la intolerancia a la glucosa, la IL-6 circulante está siempre elevada. ${K8(354)}</li>
    <li><b>NFκB:</b> permanece en el citoplasma y, al pasar al núcleo, activa la respuesta inflamatoria. ${K8(354)} La hipoxia también lo activa; aumenta la producción de TNF-α e IL-6, que con frecuencia están elevados en la AOS. ${K8(354)}</li>
    <li><b>Círculo vicioso:</b> la resistencia a la insulina reduce el efecto antiinflamatorio de la insulina. ${K8(354)} La ingesta excesiva de alimentos y el metabolismo acelerado aumentan el estrés oxidativo. ${K8(354)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Adipocina</th><th>Nivel en la obesidad y la diabetes</th><th>Efecto</th></tr></thead>
    <tbody>
      <tr><td><b>Leptina</b></td><td>El nivel alto es proinflamatorio. ${K8(354)}</td><td>Regula el apetito; protege a los linfocitos T de la apoptosis y regula su activación y proliferación. ${K8(354)} El nivel alto probablemente participa en la progresión de la cardiopatía y la diabetes. ${K8(354)} El nivel bajo puede aumentar el apetito, ralentizar el metabolismo y aumentar la sensibilidad a la endotoxina y al TNF-α. ${K8(354)}</td></tr>
      <tr><td><b>Adiponectina</b></td><td>No aumenta en la obesidad; es claramente baja en la diabetes tipo 2. ${K8(354)}</td><td>Se relaciona con la sensibilidad a la insulina; es antiinflamatoria. ${K8(354)} Reduce la producción y el efecto del TNF-α y bloquea la producción de IL-6. ${K8(354)}</td></tr>
      <tr><td><b>Resistina</b></td><td>Su nivel parece independiente del IMC y se relaciona con marcadores inflamatorios. ${K8(354)}</td><td>La endotoxina y las citocinas inducen su producción e inicia la resistencia a la insulina; probablemente aumenta la producción de citocinas a través de NFκB. ${K8(354)}</td></tr>
    </tbody></table></div>
  <p><b>La inmunidad innata también cambia.</b> La actividad citotóxica de las células citolíticas naturales (NK) y los niveles de IL-12, IL-18 e interferón-γ se suprimen en la obesidad. ${K8(354)} La resistencia a la leptina se explica en la lección <a href="#/dersler/fizyoloji/86">Fisiología 86</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-oua">
  <h2>Síndrome de apnea-hipopnea obstructiva del sueño</h2>
  <p class="intro">La AOS es el cierre parcial o completo repetido de la vía aérea superior durante el sueño. ${K8('354–355')} El factor de riesgo más importante es la obesidad; aproximadamente el 70% de los pacientes son obesos (con proporciones de hasta el 80% en el varón y el 50% en la mujer). ${K8('354–355')}</p>
  ${sekil('apne', '¿Apnea, hipopnea o RERA?', `Seleccione el evento y examine los trazados de flujo, esfuerzo respiratorio, SpO₂ y despertar. En la hipopnea compare los criterios de los CMS y de la AASM. ${K8(355)}`, `Los trazados son esquemáticos; los umbrales de los CMS y los criterios finales alternativos de la AASM proceden del libro. La duración fija del RERA es solo un ejemplo ${K8(355)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Evento</th><th>Definición</th></tr></thead>
    <tbody>
      <tr><td><b>Apnea obstructiva</b></td><td>Cese completo del flujo de aire durante ≥10 s mientras persiste el esfuerzo respiratorio. ${K8('354–355')}</td></tr>
      <tr><td><b>Hipopnea, CMS</b></td><td>Reducción del flujo ≥30% y descenso de la SpO₂ de al menos 4%, con una duración de al menos 10 s. ${K8(355)}</td></tr>
      <tr><td><b>Hipopnea, AASM</b></td><td>Reducción parcial del flujo ≥30% de al menos 10 s, acompañada de un descenso de la SpO₂ ≥3% o de un despertar cortical al final del evento. ${K8(355)}</td></tr>
      <tr><td><b>RERA</b></td><td>Despertar relacionado con el esfuerzo respiratorio. ${K8(355)} La limitación del flujo se acompaña de un despertar cortical. ${K8(355)} La AASM recomienda puntuarlo como un tercer tipo de evento. ${K8(355)}</td></tr>
    </tbody></table></div>

  <h3>Diagnóstico y gravedad</h3>
  <p>El diagnóstico solo se establece mediante polisomnografía o una prueba del sueño domiciliaria. ${K8(355)} El índice de apnea-hipopnea (IAH) es el número de apneas e hipopneas por hora; si se suman los RERA se obtiene el índice de alteración respiratoria (RDI, por sus siglas en inglés). ${K8(355)} El límite de la normalidad no es exacto; la mayoría de los centros del sueño utilizan 5–10 eventos por hora. ${K8(355)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Clasificación propuesta por gravedad</th><th>IAH (eventos/h)</th></tr></thead>
    <tbody>
      <tr><td>Leve</td><td>5–15 ${K8(355)}</td></tr>
      <tr><td>Moderada</td><td>15–30 ${K8(355)}</td></tr>
      <tr><td>Grave</td><td>&gt;30 ${K8(355)}</td></tr>
    </tbody></table></div>
  <p>El libro sitúa el IAH de 15 en ambos intervalos. ${K8(355)} A medida que aumenta el IAH, la SpO₂ mínima desciende de forma marcada. ${K8(355)} La enfermedad grave es más frecuente en varones que en mujeres premenopáusicas. ${K8(355)} Las preguntas de STOP-Bang, los umbrales de 3 y 5 puntos y los distintos límites de IAH de la ASA se encuentran en la lección <a href="#/dersler/klinik/21a">Anestesia clínica 21a</a>.</p>
  <div class="note"><b>Paciente sin diagnosticar.</b> De 170 pacientes que acudieron a cirugía, solo el 15% tenía una apnea del sueño conocida; las pruebas mostraron el síndrome en el 76%. ${K8(355)} Los autores del libro consideran importante la polisomnografía antes de la cirugía bariátrica. ${K8(355)}</div>

  <h3>¿Por qué se cierra la vía aérea?</h3>
  ${sekil('farinks', 'La acumulación de grasa cambia la sección de la orofaringe', `Aumente la grasa de la pared lateral: el eje horizontal se acorta y la sección se convierte en una elipse de eje mayor anteroposterior. ${K8(355)}`, `La sección es esquemática; el libro no da la medida del área ${K8(355)}.`)}
  <ul>
    <li>La grasa se acumula en la úvula, las amígdalas, los pilares amigdalinos, la lengua, los pliegues aritenoepiglóticos y las paredes laterales de la faringe. ${K8(355)} A medida que aumenta la obesidad, el espacio faríngeo se reduce. ${K8(355)}</li>
    <li>Esta configuración hace pensar que la ventilación con mascarilla y la laringoscopia directa también serán difíciles. ${K8(355)}</li>
    <li>El bloqueo neuromuscular debe revertirse por completo antes de la extubación y debe aplicarse una ventilación protectora pulmonar con volumen corriente bajo. ${K8(355)}</li>
    <li>Los opioides y sedantes reducen el tono de los músculos dilatadores de la faringe; tras la extubación puede producirse obstrucción. ${K8(355)}</li>
  </ul>

  <h3>Tratamiento y efecto sistémico</h3>
  <p>La enfermedad moderada y grave se trata por el riesgo de hipertensión sistémica y pulmonar, aumento de tamaño del ventrículo izquierdo, arritmia, deterioro cognitivo y somnolencia diurna. ${K8(355)} En estos pacientes hay consenso en usar CPAP durante el sueño. ${K8(355)} La pérdida de peso, evitar el alcohol antes de acostarse y dormir de lado son otras recomendaciones. ${K8(355)}</p>
  <p>El diagnóstico y el tratamiento adecuado antes de la cirugía pueden reducir el riesgo relacionado con el sueño tras la operación y mejorar la respuesta a los analgésicos y anestésicos y el estado cardiovascular. ${K8(355)}</p>
  <p>En el paciente sin tratamiento, la hipoxia y la reoxigenación repetidas estimulan el sistema simpático y generan estrés oxidativo en el endotelio vascular. ${K8('355–356')} Aumentan la IL-6, la PCR-us, la leptina, el TNF-α, la IL-1, las especies reactivas de oxígeno, ICAM-1 y VCAM-1; el riesgo cardiovascular crece. ${K8('355–356')} La fisiología del ciclo de la apnea se explica en la lección <a href="#/dersler/fizyoloji/06">Fisiología 6</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-tibbi">
  <h2>Tratamiento no quirúrgico</h2>
  <p class="intro">El primer paso es el cambio del estilo de vida: alimentación, pérdida de peso, actividad física y abandono del tabaco. ${K8(356)} El libro considera limitado el éxito del tratamiento médico por sí solo. ${K8(351)} El objetivo es tratar conjuntamente los trastornos metabólicos y prevenir la diabetes tipo 2 y los eventos cardiovasculares. ${K8(356)}</p>
  ${sekil('tibbi', '¿Dónde actúan los fármacos para perder peso?', `Seleccione el fármaco: la fentermina y la lorcaserina actúan en el cerebro para reducir la ingesta de alimentos; el orlistat reduce la digestión de grasa en el intestino. La grelina lleva la señal de hambre del estómago al cerebro. ${K8('356–357')}`, `Las vías son esquemáticas ${K8('356–357')}.`)}
  <h3>Objetivo: no el peso ideal, sino la salud</h3>
  <ul>
    <li>Incluso una pérdida del 5–10% del peso actual reduce el colesterol total, los triglicéridos, la presión arterial, la resistencia a la insulina y la glucemia, y aumenta la HDL. ${K8(356)}</li>
    <li>El componente más importante para perder peso es reducir las calorías; para mantener la pérdida de peso, la actividad física. ${K8(356)} Se recomiendan al menos 30 minutos diarios de actividad física de intensidad moderada. ${K8(356)}</li>
    <li>El éxito se mide por la menor necesidad de tratamiento de las enfermedades asociadas. ${K8(356)}</li>
    <li>Los objetivos de mayor pérdida de peso son adecuados para el paciente superobeso en quien se plantea la cirugía. ${K8(356)} Ni siquiera con la cirugía se alcanza casi nunca el peso ideal; tras una meseta de unos años, el peso se recupera con frecuencia. ${K8(356)}</li>
    <li>En el paciente con enfermedad grave, el objetivo más razonable puede ser evitar nuevas ganancias de peso. ${K8(356)}</li>
  </ul>
  <p>Cambiar el equilibrio energético es difícil porque un potente eje cerebro-intestino controla el hambre y la saciedad. ${K8(356)} La grelina, liberada en la parte anterior superior del estómago, estimula el apetito. ${K8(356)}</p>
  <p><b>La terapia conductual</b> es necesaria incluso si se elige la cirugía: automonitorización, fijación de objetivos, educación sobre alimentación y ejercicio, control de estímulos, resolución de problemas, reestructuración cognitiva, prevención de recaídas. ${K8(357)} Un programa multidisciplinar que combine dieta, actividad y conducta da el mejor resultado sin fármacos ni cirugía. ${K8(357)} Los trastornos de la conducta alimentaria o la enfermedad psiquiátrica mayor se identifican y tratan de antemano. ${K8(357)}</p>

  <h3>Fármacos para perder peso</h3>
  <p>En el paciente que no alcanza el objetivo con el estilo de vida, se añaden a la dieta y el ejercicio si el IMC es ≥30 kg/m², o ≥27 kg/m² si hay un factor de riesgo o una enfermedad asociada. ${K8(357)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Fármaco</th><th>Efecto</th><th>Precauciones</th></tr></thead>
    <tbody>
      <tr><td><b>Fentermina</b></td><td>Inhibidor de la recaptación adrenérgica; reduce el apetito y acelera el metabolismo en reposo. ${K8(357)}</td><td>Taquicardia, hipertensión. ${K8(357)}</td></tr>
      <tr><td><b>Lorcaserina</b></td><td>Agonista selectivo de 5-HT₂C; reduce la ingesta de alimentos activando la proopiomelanocortina. ${K8(357)}</td><td>No se usa con ISRS ni con IMAO (síndrome serotoninérgico). Los antiguos agonistas de la serotonina se retiraron del mercado de EE. UU. por el riesgo de ictus y síndrome coronario agudo. ${K8(357)}</td></tr>
      <tr><td><b>Orlistat</b></td><td>Se une de forma reversible a la lipasa; reduce la digestión y la absorción de grasa. ${K8(357)}</td><td>Se suplementan las vitaminas A, D, E y K. ${K8(357)} Diarrea, esteatorrea, distensión, gases, incontinencia fecal, secreción oleosa. ${K8(357)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro cuenta la lorcaserina entre los fármacos en uso ${K8(357)}; en 2020 la FDA solicitó su retirada del mercado de EE. UU. por riesgo de cáncer. Las directrices de la ASMBS y la IFSO de 2022 recomiendan la cirugía si el IMC es ≥35 kg/m², sin exigir comorbilidades, y aconsejan valorarla si el IMC es de 30–34,9 kg/m² y hay enfermedad metabólica.</div>
  <p><b>Suplementos alimentarios.</b> El quitosano, el picolinato de cromo, el ácido linoleico conjugado, <em>Garcinia cambogia</em> y la efedra (ma huang) son los suplementos revisados en el libro. ${K8(357)} La mayoría de los estudios son de baja calidad. ${K8(357)} En la revisión, solo la combinación de efedrina y cafeína produjo una pérdida de peso constante. ${K8(357)} La efedrina suprime el apetito y produce calor; se han notificado hipertensión, ictus, convulsiones y muerte, posiblemente relacionados con dosis variables y uso sin supervisión. ${K8(357)}</p>

  <h3>Fármacos para los trastornos asociados</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Problema</th><th>Tratamiento</th></tr></thead>
    <tbody>
      <tr><td>Dislipemia (lo más frecuente, triglicéridos altos y HDL baja)</td><td>
        <b>Estatina:</b> de elección si la LDL es muy alta; reduce el riesgo cardiovascular en la diabetes y el síndrome metabólico. ${K8(356)} <b>Ezetimiba:</b> bloquea la absorción intestinal de colesterol; añadida a la estatina reduce la LDL un 15–20% más. ${K8(356)} <b>Fibratos:</b> aumentan la HDL, reducen los triglicéridos y disminuyen levemente la LDL; con estatina aumenta el riesgo de miopatía. ${K8(356)} <b>Omega-3:</b> reduce los triglicéridos y mejora la resistencia a la insulina. ${K8(356)} <b>Ácido nicotínico:</b> aumenta la HDL y reduce la LDL pequeña y densa y la lipoproteína (a). ${K8(356)}</td></tr>
      <tr><td>Hipertensión</td><td>Primero se recomienda restringir la sal y modificar el estilo de vida. ${K8(356)} Según la guía ACC/AHA 2017, por encima de 130/80 mmHg puede necesitarse medicación; no hay una primera opción específica y con frecuencia se necesitan varios fármacos. ${K8(356)}</td></tr>
      <tr><td>Hiperglucemia</td><td>Inhibidor de la α-glucosidasa, sulfonilurea, meglitinida, derivado de la D-fenilalanina, biguanida, tiazolidinediona. ${K8(356)} En el paciente que no puede tomar el fármaco oral, se usa con cuidado insulina perioperatoria, y se vigila y corrige la glucemia. ${K8(356)}</td></tr>
      <tr><td>Prevención primaria</td><td>En una antigua recomendación de la AHA que recoge el libro, en el síndrome metabólico se aconsejaba ácido acetilsalicílico a dosis bajas si el riesgo cardiovascular a 10 años según Framingham era ≥10%. ${K8(357)}</td></tr>
    </tbody></table></div>
  <div class="note"><b>¿Hay que suspender la metformina?</b> Por temor a la acidosis láctica, algunos médicos posponen la cirugía del paciente que ha tomado el fármaco en las últimas 48 horas; otros mantienen la metformina sin interrupción. ${K8('356–357')} El libro señala que el enfoque más adecuado es incierto. ${K8('356–357')} Los estudios que cita sugieren que el riesgo de complicaciones disminuye y que el fármaco puede usarse con seguridad en el periodo perioperatorio. ${K8('356–357')} Mecanismo: <a href="#/dersler/farmakoloji/25b">Farmacología 25b</a>.</div>
</section>

<section class="wrap blk ders-sec" id="kl30a-cocuk">
  <h2>Obesidad en niños y adolescentes</h2>
  <p class="intro">La obesidad del adulto puede comenzar en la infancia. ${K8(358)} Como el IMC no cambia de forma lineal durante el crecimiento, en el niño se utilizan percentiles específicos para la edad y el sexo en lugar de un umbral fijo (CDC, 2–20 años). ${K8(358)}</p>
  ${sekil('cocuk', 'Percentil y frecuencia por edad', `Desplace el percentil y cambiará la clase; en la vista «Frecuencia» compare los tres grupos de edad de EE. UU. ${K8(358)}`, `La curva de campana es esquemática. La clasificación sigue la terminología de los CDC recogida en el libro; las frecuencias reflejan la encuesta de EE. UU. de 2011–14 ${K8(358)}.`)}
  <ul>
    <li><b>Del percentil 5 al 85:</b> peso saludable. ${K8(358)} <b>85–95:</b> en el libro, «en riesgo de sobrepeso». ${K8(358)} <b>&gt;95:</b> en el libro, «con sobrepeso». ${K8(358)} <b>&gt;99:</b> obesidad pediátrica extrema. ${K8(358)}</li>
    <li>Para los percentiles 85–95 y &gt;95 también se han usado los nombres «con sobrepeso» y «obeso»; los términos todavía generan confusión. ${K8(358)} Fíjese en el percentil de la clase que encuentre. ${K8(358)}</li>
    <li>En EE. UU., la obesidad es del 9,4% a los 2–5 años, del 17,4% a los 6–11 años y del 20,6% a los 12–19 años. ${K8(358)} Por encima de los 6 años, el sexo no influye en la frecuencia. ${K8(358)} Desde 1988 hay un aumento en niños mayores y adolescentes, y un leve descenso reciente a los 2–5 años. ${K8(358)} En algunos países en desarrollo la frecuencia es mayor que en EE. UU. ${K8(358)}</li>
  </ul>
  <p><b>Tratamiento.</b> El primer paso es modificar el estilo de vida: mejor alimentación, más movimiento, menos sedentarismo. ${K8(358)} El mayor éxito se logra con la participación de la familia; se emplean la fijación de objetivos, la automonitorización, el refuerzo y el control de estímulos. ${K8(358)} El libro valora el orlistat en segunda línea. ${K8(358)}</p>
  <p><b>Cirugía.</b> Los adolescentes que no pierden peso o cuyas enfermedades asociadas no mejoran pese a la vigilancia médica y el apoyo farmacológico pueden recurrir a la cirugía. ${K8(358)}</p>
  <p>En 2000, menos del 1% de los pacientes bariátricos de EE. UU. tenía menos de 20 años; la cifra va en aumento. ${K8(358)} Como los adolescentes llevan menos tiempo con obesidad y tienen menos enfermedades asociadas, la estancia hospitalaria y la mortalidad del adolescente son inferiores a las del adulto. ${K8(358)} Los programas para adultos pueden no estar preparados para las necesidades metabólicas y psicológicas del adolescente. ${K8(358)} Que el niño comprenda el riesgo de muerte en un procedimiento semielectivo y relativamente arriesgado, y que el consentimiento de los padres sea suficiente, es una cuestión ética aparte. ${K8(358)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-cerrahi">
  <h2>Cirugía bariátrica: restricción y reducción de la absorción</h2>
  <p class="intro">Las operaciones o bien restringen solo el volumen gástrico o añaden a la restricción una malabsorción. ${K8(358)} La indicación del libro es un IMC de 40 kg/m², o un IMC &gt;30 kg/m² con una enfermedad que se espera que mejore con la pérdida de peso, como hipertensión, diabetes o hipercolesterolemia. ${K8(351)}</p>
  ${sekil('ameliyat', '¿Por dónde pasan el alimento y la bilis en las cuatro operaciones?', `Seleccione la operación e inicie el flujo. Compare el tramo que evita el alimento y el punto donde se encuentra con la bilis. ${K8('358–359')}`, `La anatomía es esquemática; el diámetro de la bujía y la distancia de 50 cm proceden del libro ${K8(359)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Operación</th><th>Técnica</th><th>¿Cómo se pierde peso y qué hay que vigilar?</th></tr></thead>
    <tbody>
      <tr><td><b>Banda gástrica laparoscópica</b> (restrictiva)</td><td>Reduce el volumen del reservorio gástrico. ${K8(358)} Ha sustituido a la antigua gastroplastia vertical con banda. ${K8(358)}</td><td>Debido a la pérdida de peso moderada y a la necesidad de revisar y ajustar la banda con frecuencia, la proporción de estas intervenciones pasó del 35% en 2011 a cerca del 3% en 2016. ${K8('358–359')}</td></tr>
      <tr><td><b>Gastrectomía en manga</b> (restrictiva)</td><td>Se extirpan el fundus y la curvatura mayor sobre una bujía de 32–40F, y queda un estómago tubular. ${K8(359)}</td><td>Además de la restricción, la grelina desciende. ${K8(359)} El libro describe la manga como la intervención más frecuente y comunica una pérdida de cerca del 65%, pero no indica el denominador de esa cifra. ${K8(359)} Tras la manga y el bypass, la pérdida es del 52–68% del exceso de peso. ${K8(360)}</td></tr>
      <tr><td><b>Bypass gástrico en Y de Roux</b> (BGYR; restricción + malabsorción)</td><td>Con una grapadora o con una banda se separa una pequeña bolsa gástrica y se conecta directamente con la parte media del yeyuno. ${K8(359)} El alimento evita el estómago restante y la parte superior del duodeno. ${K8(359)}</td><td>Se considera más seguro que la derivación biliopancreática y se realiza con más frecuencia. ${K8(359)} La mortalidad perioperatoria es mayor que la de las operaciones restrictivas. ${K8(359)}</td></tr>
      <tr><td><b>Derivación biliopancreática</b> (DBP; restricción + malabsorción)</td><td>Se extirpa el antro para prevenir la úlcera péptica. ${K8(359)} El intestino delgado se divide aproximadamente por la mitad y el extremo distal se une al amplio remanente gástrico. ${K8(359)} El asa biliopancreática se anastomosa al asa alimentaria a unos 50 cm de la válvula ileocecal. ${K8(359)}</td><td>La ingesta de alimentos se restringe poco. ${K8(359)} El tramo excluido incluye el duodeno, donde entran la bilis y las secreciones pancreáticas. ${K8(359)}</td></tr>
    </tbody></table></div>
  <p>El antiguo bypass yeyunoileal producía una pérdida de peso marcada, pero con una frecuencia inaceptable de malabsorción grave de vitaminas y proteínas, osteoporosis e insuficiencia hepática. ${K8(359)} En el bypass en Y de Roux, la bilis y las enzimas pancreáticas se encuentran con el alimento más abajo; esto permite la absorción de vitaminas y minerales y reduce el riesgo de deficiencias nutricionales. ${K8(359)}</p>
  <div class="cols">
    <div class="card">
      <h3>Problemas a largo plazo del bypass</h3>
      <ul>
        <li>Déficit de B₁₂ y anemia ${K8(359)}</li>
        <li>Hernia incisional ${K8(359)}</li>
        <li>Colelitiasis; el libro indica que se realiza colecistectomía simultánea como medida preventiva ${K8(359)}</li>
        <li>Dehiscencia relativamente frecuente de la línea de grapado ${K8(359)}</li>
        <li>Seguimiento de por vida tras el BGYR y la DBP y, si es necesario, soporte prolongado de micronutrientes ${K8(359)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Enfoque</h3>
      <ul>
        <li>Según el cálculo del libro, en EE. UU. se realizan más de 216.000 operaciones bariátricas al año; el 90% de los casos quirúrgicos son laparoscópicos. ${K8(358)}</li>
        <li>El abordaje mínimamente invasivo (laparoscópico, robótico) se prefiere a la cirugía abierta porque reduce las complicaciones, la morbilidad y la estancia hospitalaria. ${K8(358)}</li>
        <li>Para la posición en rampa, <a href="#/dersler/klinik/02a">Anestesia clínica 02a</a>; para los efectos del neumoperitoneo, <a href="#/dersler/klinik/05c">Anestesia clínica 05c</a>.</li>
      </ul>
    </div>
  </div>

  <h3>Instrumentos quirúrgicos que pasan por la boca: bujía y OrVil</h3>
  ${sekil('buji', '¿Cómo llega el yunque OrVil al estómago?', `Siga los pasos: la parte orogástrica se pasa por la orofaringe, se extrae por la gastrostomía y el yunque se une a la grapadora. ${K8(359)}`, `Las longitudes y diámetros de los instrumentos son esquemáticos; la bujía cónica de 32F y la no cónica de 40F son ejemplos del libro ${K8(359)}.`)}
  <p>En la gastrectomía en manga, la bujía define el límite del estómago que se extirpará. ${K8(359)} En el bypass, la parte orogástrica del dispositivo OrVil se avanza por la orofaringe; cuando el yunque llega al estómago, el cirujano tira del tubo a través de la gastrostomía y realiza la anastomosis conectando el yunque a la grapadora. ${K8(359)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-cihaz">
  <h2>Balón, gastrostomía de aspiración y estimulador gástrico</h2>
  <p class="intro">De tres dispositivos menos invasivos, dos se colocan por endoscopia: uno llena el estómago y el otro lo vacía. ${K8(360)} El tercero estimula el estómago con un generador similar a un marcapasos. ${K8(357)}</p>
  ${sekil('cihaz', '¿Qué hacen los tres dispositivos en el estómago?', `Seleccione el dispositivo y póngalo en marcha: el balón que se llena con suero salino, la sonda que drena el alimento ingerido, el electrodo que estimula la curvatura menor. ${K8(357)}${K8(360)}`, `Los dispositivos son esquemáticos; las duraciones y los porcentajes de pérdida de peso proceden del libro ${K8(360)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Dispositivo</th><th>¿Cómo funciona y qué aporta?</th><th>Complicación</th></tr></thead>
    <tbody>
      <tr><td><b>Balón intragástrico</b></td><td>Se coloca por endoscopia y se llena con suero salino; produce saciedad. ${K8(360)} Permanece como máximo 6 meses y logra una pérdida media de peso del 6,8%. ${K8(360)}</td><td>Náuseas, vómitos, mal aliento, reflujo, molestias abdominales. ${K8(360)} Complicaciones graves: rotura, migración, obstrucción intestinal. ${K8(360)}</td></tr>
      <tr><td><b>Sonda de gastrostomía percutánea</b></td><td>Se coloca por endoscopia; drena el alimento ingerido. ${K8(360)} En estudios preliminares redujo el peso corporal total aproximadamente un 12%. ${K8(360)}</td><td>Molestias abdominales, irritación alrededor del estoma; rara vez dolor abdominal y peritonitis que requieren ingreso. ${K8(360)}</td></tr>
      <tr><td><b>Estimulador gástrico implantado</b></td><td>Un generador subcutáneo estimula el estómago a lo largo de la curvatura menor. ${K8(357)} Se prueba desde principios de la década de 2000; en un estudio se perdió el 25% del exceso de peso, mejoraron la respuesta glucémica, la presión arterial y los síntomas de reflujo, y aumentó la actividad parasimpática. ${K8(357)} La grelina puede participar. ${K8(357)}</td><td>No se observaron efectos adversos graves en los primeros 65 pacientes de un estudio ni en los 20 pacientes de otro. ${K8(357)} En la mayoría de los estudios el seguimiento no supera 1 año. ${K8(357)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl30a-fayda">
  <h2>¿Qué corrige la cirugía bariátrica?</h2>
  <p class="intro">Los dos criterios de éxito son la pérdida de peso y la mejoría de las enfermedades asociadas. ${K8(360)} Que el síndrome metabólico se corrija en más del 95% de los pacientes con una pérdida de peso suficiente muestra que la operación es una intervención metabólica. ${K8(354)}</p>
  ${sekil('fayda', 'Resultados del tratamiento quirúrgico y médico', `Seleccione el resultado: diabetes, hipertensión o lípidos. Compare las barras del mismo resultado y tiempo de seguimiento. ${K8(360)}`, `Las tasas de estudios distintos no pueden compararse directamente entre sí ${K8(360)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Resultado (seguimiento)</th><th>Cirugía</th><th>Tratamiento médico</th></tr></thead>
    <tbody>
      <tr><td>Remisión de la diabetes tipo 2 (1 año)</td><td>≈40% ${K8(360)}</td><td>12% ${K8(360)}</td></tr>
      <tr><td>Remisión de la diabetes tipo 2 (2 años, otro estudio)</td><td>≈85% ${K8(360)}</td><td>0% ${K8(360)}</td></tr>
      <tr><td>Remisión de la diabetes tipo 2 (año 6)</td><td>62% ${K8(360)}</td><td>–</td></tr>
      <tr><td>Remisión de la hipertensión (6,5 años, ≈1900 pacientes)</td><td>32% ${K8(360)}</td><td>12,5% ${K8(360)}</td></tr>
      <tr><td>Reducción de los triglicéridos (5 años)</td><td>≈30–40% ${K8(360)}</td><td>8% ${K8(360)}</td></tr>
      <tr><td>Aumento de la HDL (5 años)</td><td>30% ${K8(360)}</td><td>7% ${K8(360)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Peso:</b> tras la manga o el bypass se pierde el 52–68% del exceso de peso, y esta pérdida puede mantenerse más de 10 años. ${K8(360)} En estudios que abarcan unos 1900 pacientes, la mayoría de las enfermedades relacionadas con la obesidad mórbida mejoraron en el plazo de un año. ${K8(354)}</li>
    <li><b>Supervivencia:</b> a largo plazo es mayor en quienes se operan que en quienes reciben tratamiento médico. ${K8(351)}</li>
    <li><b>Diabetes:</b> la remisión es más probable si la duración de la enfermedad antes de la operación es corta y el paciente toma antidiabéticos orales. ${K8(360)} En los datos de pérdida de peso no quirúrgica que recoge el libro, la diabetes reaparece en aproximadamente el 100% de los pacientes en 5 años. ${K8(360)}</li>
    <li><b>Apnea del sueño:</b> mejora en el 85,7% de los pacientes; el resultado parece independiente del tipo de operación. ${K8(360)}</li>
    <li><b>Otros:</b> mejoran el hígado graso, el reflujo, la función respiratoria, el asma, el dolor articular y la movilidad; la miocardiopatía de la obesidad puede remitir. ${K8(360)} El beneficio se mantiene en el seguimiento a 5 años. ${K8(360)}</li>
    <li><b>Inflamación:</b> la adiponectina puede aumentar de forma duradera, y la IL-6 y la PCR-us disminuyen; mejora la función de las células NK y aumentan la IL-12, la IL-18 y el interferón-γ. ${K8(356)}</li>
  </ul>
  <p>Con un tratamiento conservador exitoso las enfermedades asociadas y los factores de riesgo también mejoran de forma similar; la superioridad de la cirugía es que logra una mayor pérdida de peso. ${K8(360)} La anestesia de estos pacientes se trata en la lección siguiente, <a href="#/dersler/klinik/30b">Anestesia clínica 30b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-p1">
  <h2>Part I: preguntas MTF</h2>
  <p class="intro">Marque cada afirmación por separado como verdadera o falsa. Las preguntas se han redactado para este atlas.</p>
  <div data-viz="mtf" data-q="kl30a-1"></div>
  <div data-viz="mtf" data-q="kl30a-2"></div>
  <div data-viz="mtf" data-q="kl30a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl30a-p2">
  <h2>Part II: SOE 3 (anestesia clínica)</h2>
  <div class="card soe-soru">
    <p><b>Inicio del caso (práctica de examen).</b> «Un varón de 46 años, 170 cm de talla y 130 kg de peso acude a su consulta para valoración de una gastrectomía en manga. Tiene hipertensión y diabetes tipo 2. Su cónyuge dice que ronca por la noche y que deja de respirar. ¿Cómo clasifica a este paciente, qué enfermedades asociadas busca y cómo describe la operación prevista?»</p>
  </div>
  <ol class="iskelet">
    <li><b>Clasifique.</b> IMC = 130 / 1,70² ≈ 45 kg/m²: obesidad clase 3. Mida también el perímetro de cintura; refleja el riesgo metabólico mejor que el IMC. ${K8('352–353')}</li>
    <li><b>Busque el síndrome metabólico.</b> La diabetes tipo 2 es un criterio. ${K8('353–354')} Si confirma el tratamiento de la hipertensión o una presión sistólica superior a 130 mmHg o diastólica superior a 85 mmHg, se cumple el segundo criterio. ${K8('353–354')} Si el perímetro de cintura es &gt;102 cm, también se cumple el tercero. ${K8('353–354')} Revise los triglicéridos y la HDL. ${K8('353–354')}</li>
    <li><b>Investigue la apnea del sueño.</b> La apnea observada, la hipertensión, un IMC &gt;35 kg/m² y el sexo masculino suman al menos 4 puntos en STOP-Bang. ${K8(355)} Si hay ronquidos audibles a través de una puerta cerrada, con al menos 5 puntos hay riesgo de AOS moderada o grave. ${K8(355)} Evalúe con polisomnografía y, en la AOS moderada o grave, recomiende CPAP durante el sueño. ${K8(355)}</li>
    <li><b>Relacione los mecanismos.</b> El tejido adiposo visceral libera TNF-α e IL-6 y la apnea provoca hipoxia. Ambas vías confluyen en NFκB y aumentan la resistencia a la insulina y el riesgo cardiovascular. ${K8('354–355')}</li>
    <li><b>Prevea posibles dificultades en el manejo de la vía aérea.</b> La grasa de la pared lateral estrecha la orofaringe; la ventilación con mascarilla y la laringoscopia pueden ser difíciles. ${K8(355)} Revierta por completo el bloqueo neuromuscular antes de la extubación. ${K8(355)} Los opioides y sedantes pueden facilitar el cierre de la vía aérea superior. ${K8(355)}</li>
    <li><b>Describa la operación.</b> Se extirpan el fundus y la curvatura mayor sobre una bujía de 32–40F; a la restricción se suma el descenso de la grelina. ${K8(359)}</li>
    <li><b>Indique lo que cabe esperar.</b> Puede perderse el 52–68% del exceso de peso. ${K8(360)} La diabetes, la hipertensión y la apnea del sueño pueden mejorar. ${K8(360)} El cambio de conducta sigue siendo necesario. ${K8(357)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje una gastrectomía en manga y un bypass en Y de Roux uno al lado del otro. ${K8(359)} En el bypass, rotule la bolsa gástrica, el asa de Roux (alimentaria), el asa biliopancreática y el punto donde se unen ambas; muestre el alimento con una flecha continua y la bilis con una discontinua. ${K8(359)}</div>
  <div class="note"><b>Posibles preguntas adicionales.</b> (1) ¿En qué se diferencian los CMS y la AASM al definir la hipopnea? ${K8(355)} (2) ¿Qué problemas a largo plazo cabe esperar tras el bypass? ${K8(359)} (3) ¿Qué hace con un paciente que ha tomado metformina en las últimas 48 horas? ${K8('356–357')} (4) ¿En qué se distingue la derivación biliopancreática del bypass? ${K8(359)} (5) ¿Qué determina la remisión de la diabetes tras la cirugía bariátrica? ${K8(360)}</div>
</section>

<section class="wrap blk ders-sec" id="kl30a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Los valores de IMC de 30, 35, 40 y 50 kg/m² marcan, respectivamente, el inicio de las clases 1, 2 y 3 y de la superobesidad. ${K8('352–353')} En la tabla de riesgo, el límite de cintura ancha es ≥102 cm en el varón y ≥88 cm en la mujer. ${K8('352–353')}</li>
    <li>Según el texto, para el síndrome metabólico se necesitan al menos tres de cinco criterios. ${K8('353–354')} La Tabla 58.4, en cambio, exige el criterio de cintura. ${K8('353–354')} Se evalúan el perímetro de cintura, los triglicéridos, la HDL, la presión arterial y la glucosa en ayunas. ${K8('353–354')}</li>
    <li>La grasa visceral y la hipoxia por apnea alimentan la resistencia a la insulina y la inflamación a través de NFκB; la adiponectina actúa en sentido contrario. ${K8('354–355')}</li>
    <li>En la clasificación que propone el libro, un IAH de 5–15 indica enfermedad leve, de 15–30 indica enfermedad moderada y &gt;30 indica enfermedad grave. Se recomienda CPAP en los casos moderados y graves. ${K8(355)}</li>
    <li>Una pérdida de peso del 5–10% mediante cambios en el estilo de vida aporta beneficios metabólicos; el umbral de IMC del libro para los fármacos para perder peso es 30 kg/m², o 27 kg/m² si hay un factor de riesgo. ${K8('356–357')}</li>
    <li>La manga convierte el estómago en un tubo y reduce la grelina; el bypass y la derivación biliopancreática añaden malabsorción a la restricción y exigen seguimiento de por vida. ${K8(359)}</li>
    <li>La cirugía ha dado mejores resultados que el tratamiento médico en la diabetes, la hipertensión y los lípidos; la apnea del sueño mejora en el 85,7%. ${K8(360)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="30a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/29">← Seguridad del paciente, calidad y mejora del rendimiento</a>
    <a href="#/dersler/klinik/30b">Siguiente: Manejo anestésico en la obesidad y la cirugía bariátrica, dosificación de fármacos y complicaciones →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl30a-1'] = soru(
    1,
    'Sobre la clasificación de la obesidad, el síndrome metabólico y el tejido adiposo:',
    'K8 C2 B58 · Clasificación y síndrome metabólico',
    [
      { t: 'Según la Tabla 58.1, un paciente con un IMC de 52 kg/m² presenta obesidad de clase 3.', d: false, n: 'Falso. La clase 3 abarca 40–49,9 kg/m²; un IMC de 50 kg/m² o más corresponde a superobesidad. [[K8 C2 s. 352]]' },
      { t: 'El perímetro de cintura refleja mejor que el IMC la masa grasa central que contribuye al síndrome metabólico.', d: true, n: 'Verdadero. El perímetro de cintura refleja conjuntamente la grasa abdominal subcutánea y visceral; el IMC es relativamente poco sensible para el riesgo metabólico. [[K8 C2 s. 353]]' },
      { t: 'La adiponectina inicia la resistencia a la insulina aumentando la producción de TNF-α en el tejido adiposo.', d: false, n: 'Falso. La adiponectina reduce la producción y el efecto del TNF-α y bloquea la producción de IL-6; su nivel es bajo en la diabetes tipo 2. [[K8 C2 s. 354]]' },
      { t: 'Los inhibidores de la proteasa utilizados en el tratamiento del VIH pueden provocar un síndrome metabólico secundario.', d: true, n: 'Verdadero. El mecanismo es la resistencia a la insulina; los corticoides, antidepresivos y antipsicóticos también pueden provocar el síndrome. [[K8 C2 s. 353]]' },
      { t: 'En un varón con un perímetro de cintura de 110 cm se diagnostica síndrome metabólico sin exigir otros criterios.', d: false, n: 'Falso. La obesidad central es un solo criterio; se necesitan al menos tres criterios en total. [[K8 C2 s. 353–354]]' }
    ]
  );

  VERI.sorular['kl30a-2'] = soru(
    2,
    'Sobre el síndrome de apnea-hipopnea obstructiva del sueño:',
    'K8 C2 B58 · Apnea del sueño',
    [
      { t: 'Con los criterios de la AASM, si se cumplen las condiciones de duración y flujo, puede aceptarse una hipopnea aunque la SpO₂ no descienda un 4% si el evento termina con un despertar cortical.', d: true, n: 'Verdadero. La AASM acepta el descenso del 3% o el despertar cortical; los CMS exigen un descenso de al menos el 4%. [[K8 C2 s. 355]]' },
      { t: 'En un paciente con un IAH de 22 por hora, la enfermedad se clasifica como grave.', d: false, n: 'Falso. Un IAH de 15–30 eventos por hora indica enfermedad moderada. En la enfermedad grave, el IAH es superior a 30. [[K8 C2 s. 355]]' },
      { t: 'La grasa de las paredes laterales de la faringe transforma la sección de la orofaringe en una elipse de eje mayor anteroposterior.', d: true, n: 'Verdadero. El eje horizontal se acorta; esta forma puede contribuir al desarrollo y la gravedad de la obstrucción. [[K8 C2 s. 355]]' },
      { t: 'La hipoxia activa NFκB y aumenta la producción de TNF-α e IL-6.', d: true, n: 'Verdadero. Esta vía conecta la obesidad, el síndrome metabólico y la apnea del sueño. [[K8 C2 s. 354]]' },
      { t: 'En el estudio de 170 pacientes quirúrgicos que recoge el libro, la mayoría de los que tenían apnea del sueño habían sido diagnosticados antes de la cirugía.', d: false, n: 'Falso. Solo el 15% de los pacientes estaba diagnosticado; las pruebas mostraron el síndrome en el 76%. [[K8 C2 s. 355]]' }
    ]
  );

  VERI.sorular['kl30a-3'] = soru(
    3,
    'Sobre el tratamiento farmacológico y quirúrgico de la obesidad:',
    'K8 C2 B58 · Tratamiento y técnicas bariátricas',
    [
      { t: 'En la gastrectomía en manga, la pérdida de peso depende únicamente de la restricción del volumen gástrico.', d: false, n: 'Falso. La reducción de la grelina, que estimula el apetito, también contribuye a la pérdida de peso. [[K8 C2 s. 359]]' },
      { t: 'En el bypass gástrico en Y de Roux, la mortalidad perioperatoria es mayor que en las operaciones restrictivas.', d: true, n: 'Verdadero. Aunque el procedimiento se considera seguro, la mortalidad es mayor que la de las operaciones restrictivas. [[K8 C2 s. 359]]' },
      { t: 'En la derivación biliopancreática se extirpa el antro para prevenir la ulceración péptica.', d: true, n: 'Verdadero. El amplio remanente gástrico se conecta con el intestino distal y la ingesta de alimentos se restringe poco. [[K8 C2 s. 359]]' },
      { t: 'Tras la cirugía bariátrica, la probabilidad de remisión de la diabetes disminuye cuanto más tiempo lleva el paciente con la enfermedad antes de la operación.', d: true, n: 'Verdadero. La remisión es inversamente proporcional a la duración preoperatoria y es más frecuente en quienes toman antidiabéticos orales. [[K8 C2 s. 360]]' },
      { t: 'En el paciente que toma orlistat deben suplementarse las vitaminas A, D, E y K.', d: true, n: 'Verdadero. La inhibición de la lipasa reduce también la absorción de las vitaminas liposolubles junto con la grasa. [[K8 C2 s. 357]]' }
    ]
  );
})();
