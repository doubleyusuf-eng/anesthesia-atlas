VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, foot = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl35b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

  const NAV = [
    ['kurtarma', 'Cinco imágenes'],
    ['ventrikul', '¿Hay alteración de la contracción?'],
    ['hipovolemi', '¿Está vacía la cavidad?'],
    ['lvot', 'Tracto de salida y SAM'],
    ['tamponad', 'Taponamiento'],
    ['pe', 'Embolia pulmonar'],
    ['iskemi', 'Isquemia y pinzamiento aórtico'],
    ['nakil', 'Trasplante de órganos'],
    ['focus', 'FoCUS perioperatorio'],
    ['sivi', 'Respuesta a líquidos'],
    ['ybu', 'Cuidados intensivos y trauma'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/35b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 35 · Lección 35b · suplemento de Miller',
    baslik: 'Ecocardiografía urgente (eco de rescate: hipovolemia, SAM, taponamiento, TEP), FoCUS perioperatorio y respuesta a líquidos (ΔVCI/ΔVCS)',
    lede: `La tensión arterial ha caído y el inotrópico no ha servido. ¿Está vacío el ventrículo, no se contrae o se obstruye el tracto de salida? La sonda puede responder a esta pregunta en menos de 5 minutos. ${K8('1255, 1259')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl35b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl35b-kurtarma">
  <h2>Ecocardiografía de rescate: la causa del shock en cinco imágenes</h2>
  <p class="intro">La ecocardiografía transesofágica (ETE) realizada ante una inestabilidad hemodinámica inesperada o una parada cardiorrespiratoria se denomina <strong>ETE de rescate</strong>. ${K8(1259)} La información puede obtenerse en menos de 5 minutos y cambiar la decisión de inmediato. ${K8(1259)}</p>
  ${sekil('protokol', 'Secuencia de rescate de cinco imágenes', `Seleccione una imagen y examine la posición de la sonda y el corte. ${K8(1259)}`, `Los abanicos son esquemáticos y no muestran los ángulos reales de la sonda. El orden y las imágenes pueden variar según el profesional. ${K8(1259)}`)}
  <p>La secuencia recomendada incluye los cortes medioesofágicos de cuatro cámaras, de eje largo de la válvula aórtica y bicava, además de los cortes de eje corto transgástrico y de aorta descendente. ${K8(1259)} Para las imágenes estándar, véase la <a href="#/dersler/klinik/04b">Lección 04b</a>.</p>
  <p>Las cinco causas que se buscan: <strong>disfunción ventricular, hipovolemia grave, obstrucción del tracto de salida del ventrículo izquierdo (TSVI), taponamiento y tromboembolia pulmonar (TEP).</strong> ${K8(1259)} También hay que tener presentes las embolias propias del quirófano: <a href="#/dersler/klinik/32b">gaseosa</a> en neurocirugía con la cabeza elevada, <a href="#/dersler/klinik/17a">de grasa o de cemento</a> en cirugía ortopédica y de columna. ${K8(1259)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>364 exploraciones ecocardiográficas de rescate perioperatorias (55% intraoperatorias, 96% con ETE) ${K8(1259)}</caption>
    <thead><tr><th scope="col">Momento o resultado</th><th scope="col">Hallazgo</th></tr></thead>
    <tbody>
      <tr><td>Durante la cirugía</td><td>Hipovolemia 32%, disfunción del ventrículo izquierdo (VI) 11% ${K8(1259)}</td></tr>
      <tr><td>Tras la cirugía</td><td>Destacó la disfunción sistólica del ventrículo derecho (VD) y del VI. ${K8(1259)} Para el VI la proporción fue del 22%. ${K8(1259)}</td></tr>
      <tr><td>Influencia en el manejo</td><td>59% de los casos ${K8(1259)}</td></tr>
    </tbody></table></div>
  <p>La hipovolemia y la disfunción del VI son frecuentes, pero no tanto como para predecirlas sin explorar al paciente. ${K8(1259)} En otra serie, el resultado más habitual fue una exploración normal o una patología conocida (48%). ${K8(1259)} Incluso estas exploraciones «negativas» influyeron en el manejo en más de la mitad de los casos. ${K8(1259)}</p>
  <p>En la cirugía no cardiaca, la ETE tiene dos funciones: monitor y herramienta de rescate. ${K8(1258)} El efecto tiende a ser mayor en la función de rescate. ${K8(1258)} Los cambios descritos son iniciar tratamiento farmacológico, administrar líquidos o modificar el plan anestésico o la cirugía. ${K8(1258)} Mantener un plan adecuado también puede considerarse un efecto. ${K8(1258)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-ventrikul">
  <h2>¿Se contrae el ventrículo? Global, regional y takotsubo</h2>
  <p class="intro">En el shock, la primera pregunta es si ambos ventrículos se contraen razonablemente bien. ${K8(1255)} La estimación visual de la fracción de eyección del VI (FEVI) por un profesional con experiencia concuerda con los métodos cuantitativos y se aprende con facilidad mediante retroalimentación. ${K8(1255)}</p>
  ${sekil('takotsubo', 'Cuatro patrones de contracción del mismo ventrículo', `En la contracción normal todas las paredes se mueven hacia dentro. ${K8(1255)} En el takotsubo clásico el ápex se balonea y los segmentos basales se contraen en exceso. ${K8(1255)}`, 'La silueta del eje largo del ventrículo izquierdo es esquemática; las amplitudes de movimiento no son mediciones.')}
  <p>Si la alteración es segmentaria o de inicio agudo, se piensa en aturdimiento miocárdico o en isquemia. ${K8(1255)} Hay una trampa: <strong>una caída brusca de la precarga puede producir una nueva alteración regional de la motilidad parietal (AMR) incluso sin isquemia.</strong> ${K8(1255)}</p>
  <div class="card">
    <h3>Miocardiopatía de takotsubo</h3>
    <ul>
      <li>Es una miocardiopatía de estrés que se atribuye a una estimulación catecolaminérgica excesiva. ${K8(1255)} La incidencia perioperatoria puede ser de 1 de cada 6700. ${K8(1255)}</li>
      <li>Descripción clásica: balonamiento apical e hipercinesia basal sin enfermedad coronaria obstructiva. ${K8(1255)} Recibe su nombre de una trampa japonesa para pulpos de forma parecida. ${K8(1255)}</li>
      <li>Otras presentaciones: medioventricular, basal, localizada o global. ${K8(1255)}</li>
      <li>Se valoran la forma del VI y el movimiento segmentario de la pared. ${K8(1255)} También se buscan afectación del VD, insuficiencia mitral, obstrucción del TSVI, trombo intracardiaco y rotura cardiaca. ${K8(1255)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl35b-hipovolemi">
  <h2>Hipovolemia grave: ¿qué indican las paredes que se tocan?</h2>
  <p class="intro">En la hipovolemia, tanto el área telediastólica (ATD) como el área telesistólica (ATS) del VI disminuyen. ${K8(1255)} En el shock distributivo, en cambio, el ATS disminuye y el ATD es normal. ${K8(1255)}</p>
  ${sekil('alan', 'ATD y ATS en el eje corto', `Mire primero la diástole: en la hipovolemia la cavidad es pequeña desde el principio. ${K8(1255)} En el shock distributivo se llena con normalidad y disminuye en la sístole. ${K8(1255)}`, `Las áreas son esquemáticas. Los valores basales varían mucho incluso dentro del rango normal; el seguimiento seriado aporta más información que una sola medición. ${K8(1255)}`)}
  <p>La desaparición de la cavidad al final de la sístole se denomina <strong>«paredes que se tocan»</strong>. ${K8(1255)} Suele acompañar a un área telediastólica reducida y a la hipovolemia; sin embargo, también se observa con dosis altas de inotrópicos o vasodilatadores. ${K8(1255)}</p>
  <div class="card">
    <h3>Si el paciente respira espontáneamente: colapsabilidad (cVCI)</h3>
    <ul>
      <li>El diámetro de la vena cava inferior (VCI) y el índice de colapsabilidad (cVCI) sirven para estimar la presión de la aurícula derecha (<a href="#/dersler/klinik/35a">Lección 35a</a>). ${K8(1255)} La presión venosa central, en cambio, es un mal predictor de la respuesta a líquidos. ${K8(1255)}</li>
      <li>La mayoría de los pacientes con un cVCI superior al 40–50% responde a líquidos; este hallazgo no es uniforme entre los estudios. ${K8(1255)}</li>
      <li>Un cVCI bajo no identifica al paciente que no responderá. ${K8(1255)} El método sigue siendo controvertido en ventilación espontánea; se debe consultar la bibliografía primaria antes de usarlo. ${K8(1255)}</li>
    </ul>
  </div>
  <p>Los índices del paciente ventilado de forma pasiva son distintos; se tratan más abajo, en «Respuesta a líquidos». ${K8('1255, 1267')}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-lvot">
  <h2>Obstrucción del TSVI y SAM: un shock que empeora a medida que se administran inotrópicos</h2>
  <p class="intro">Si el cuadro empeora a pesar de una reanimación inotrópica agresiva, observe el tracto de salida. ${K8(1255)} En un corazón predispuesto, el aumento de la contracción puede estrechar de forma dinámica el tracto de salida. ${K8(1255)} El movimiento de la valva mitral anterior hacia delante en la sístole se denomina SAM (movimiento sistólico anterior). ${K8(1255)}</p>
  ${sekil('sam', 'La valva mitral anterior es arrastrada hacia el tracto de salida', `En la sístole, en lugar de permanecer en la línea de coaptación, la valva es traccionada hacia el TSVI y el tracto de salida efectivo se estrecha. ${K8('1256–1257')} La insuficiencia mitral asociada es de grado variable. ${K8('1256–1257')}`, 'Corte esquemático respecto al plano del eje largo medioesofágico; la escala de 0–4 solo ajusta la animación y no es una puntuación clínica.')}
  <div class="cols">
    <div class="card">
      <h3>Predisposición anatómica</h3>
      <ul>
        <li>Cavidad del VI pequeña ${K8(1255)}</li>
        <li>Hipertrofia septal basal ${K8(1255)}</li>
        <li>Exceso de tejido valvular y zona de coaptación mitral desplazada hacia delante ${K8(1255)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Hemodinámica desencadenante</h3>
      <ul>
        <li>Hipovolemia ${K8(1255)}</li>
        <li>Hipercinesia ${K8(1255)}</li>
        <li>Inotrópicos ${K8(1255)}</li>
      </ul>
    </div>
  </div>
  <p>La obstrucción del TSVI y el SAM se asocian clásicamente a la <a href="#/dersler/klinik/03d">miocardiopatía hipertrófica</a>. ${K8(1255)} En el periodo perioperatorio aparecen con frecuencia tras la reparación de la válvula mitral. ${K8(1255)} En otros pacientes predispuestos la obstrucción puede pasar inadvertida. ${K8(1255)} En una serie, más del 20% de los pacientes con shock séptico presentaba obstrucción del TSVI, asociada a mayor mortalidad. ${K8(1255)} El SAM se observó solo en dos tercios de estos casos. ${K8(1255)} En una serie de ecocardiografías de rescate perioperatorias, la frecuencia de obstrucción del TSVI fue del 3,6%. ${K8(1255)}</p>
  ${sekil('hancer', '¿Cómo cambian el Doppler y el trazado en modo M?', `En la obstrucción, la velocidad alcanza su pico entre la mitad y el final de la sístole y el trazado se parece a una daga. ${K8('1255–1256')} La válvula aórtica se abre con normalidad y se cierra precozmente a mitad de la sístole. ${K8('1255–1256')}`, `Los trazados son esquemáticos. La obstrucción es dinámica; en un paciente predispuesto puede manifestarse con un desencadenante. ${K8(1256)}`)}
  <p>Examine en cuatro pasos (<a href="#/dersler/fizik/23">ecografía</a> y <a href="#/dersler/fizik/05b">física del Doppler</a>): ${K8(1255)}</p>
  <ol>
    <li><strong>Doppler color:</strong> busque aceleración del flujo y turbulencia en el TSVI. ${K8(1255)}</li>
    <li><strong>Localización:</strong> aproveche la imagen en color. ${K8(1255)} Desplace gradualmente el volumen de muestra del Doppler pulsado (DP) desde la cavidad del VI hasta el TSVI para estimar el nivel de la obstrucción. ${K8(1255)}</li>
    <li><strong>Velocidad:</strong> la velocidad del flujo supera el límite de Nyquist del DP; para medirla se necesita Doppler continuo (DC). ${K8(1255)}</li>
    <li><strong>Modo M:</strong> una válvula aórtica normal traza un patrón rectangular; en la obstrucción, las valvas se cierran precozmente. ${K8(1256)}</li>
  </ol>
</section>

<section class="wrap blk ders-sec" id="kl35b-tamponad">
  <h2>Taponamiento: importa tanto la velocidad de acumulación como el volumen</h2>
  <p class="intro">El líquido pericárdico se ve como una zona sin ecos adyacente al corazón. ${K8(1256)} Cuando la presión aumenta, las cavidades se comprimen, el llenado se altera y el gasto cardiaco puede disminuir. ${K8(1256)} Un derrame grande de acumulación lenta puede dar pocos síntomas; un derrame pequeño de acumulación rápida puede causar un deterioro hemodinámico profundo. ${K8(1256)}</p>
  ${sekil('tamponad', '¿Qué cavidad colapsa y en qué momento del ciclo cardiaco?', `Cuando la presión intrapericárdica supera la presión de la cavidad, esta colapsa en su propia fase de relajación. ${K8('1256–1257')} Primero la aurícula derecha, de pared fina, en la sístole ventricular y después el ventrículo derecho en la diástole. ${K8('1256–1257')}`, `El corte, el derrame y las presiones son esquemáticos. El efecto del taponamiento forma un continuo de leve a grave. ${K8(1256)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>¿Cuánto peso hay que dar a cada hallazgo?</caption>
    <thead><tr><th scope="col">Hallazgo</th><th scope="col">Valor y límite</th></tr></thead>
    <tbody>
      <tr><td>Colapso de la aurícula derecha</td><td>La aurícula derecha, de pared fina, suele tener la presión más baja. ${K8(1256)} Por eso el colapso suele verse primero aquí, pero no es específico; puede ser transitorio incluso sin taponamiento. ${K8(1256)} Que se prolongue aumenta la especificidad. ${K8(1256)}</td></tr>
      <tr><td>Colapso diastólico del VD</td><td>Aparece más tarde y es más específico. ${K8(1256)}</td></tr>
      <tr><td>Ausencia de colapso de las cavidades derechas</td><td>En un derrame moderado a grande, tiene un valor predictivo negativo alto para taponamiento clínico. ${K8(1256)} Excepción: presiones derechas previamente elevadas (p. ej., hipertensión pulmonar). ${K8(1256)}</td></tr>
      <tr><td>VCI dilatada, con reducción del diámetro &lt;50% en la inspiración profunda</td><td>Sensible en respiración espontánea, pero poco específico: solo refleja una presión venosa central elevada. ${K8(1256)}</td></tr>
      <tr><td>Flujo anormal en la vena cava superior (VCS) y en las venas hepáticas</td><td>Apoya el diagnóstico. ${K8(1257)} En al menos un tercio de los pacientes puede no ser valorable por insuficiencia tricuspídea, fibrilación auricular, ritmo de marcapasos o limitaciones técnicas. ${K8(1257)}</td></tr>
    </tbody></table></div>
  <p>Tras la cirugía cardiaca el aspecto puede ser atípico: compresión localizada de una cavidad o acumulación de coágulos. ${K8(1256)} Interprete siempre los hallazgos junto con la clínica. ${K8(1256)}</p>
  ${sekil('solunum', '¿Cómo cambian con la respiración los flujos valvulares?', `En la inspiración espontánea la velocidad de entrada tricuspídea aumenta y la mitral disminuye. ${K8('1256–1257')} En el taponamiento esta oscilación normal se exagera. ${K8('1256–1257')}`, `Los trazados de velocidad son esquemáticos. ${K8(1257)} El cambio se calcula como porcentaje respecto a la velocidad del flujo durante la espiración. ${K8(1257)}`)}
  <ul>
    <li><strong>Umbrales:</strong> variación (absoluta) superior al 30% en la velocidad de entrada mitral y superior al 60% en la tricuspídea. ${K8(1257)}</li>
    <li><strong>No basta por sí solo:</strong> una oscilación exagerada no respalda el diagnóstico por sí sola. ${K8(1257)}</li>
    <li><strong>En el paciente ventilado, no se base en este criterio:</strong> no está validado en la ventilación con presión positiva. ${K8(1257)} En un modelo animal, la variación de la velocidad de entrada mitral disminuyó en el taponamiento y el mayor cambio se observó en la fase de control. ${K8(1257)}</li>
  </ul>
  <p>La ecocardiografía también guía con frecuencia la pericardiocentesis. ${K8(1257)} La clínica, el drenaje y la anestesia del taponamiento están en la <a href="#/dersler/klinik/04e">Lección 04e</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-pe">
  <h2>Tromboembolia pulmonar: eco en el shock, angio-TC en el paciente estable</h2>
  <p class="intro">En K8, la TEP aguda se clasifica en riesgo alto (masiva), intermedio (submasiva) y bajo. ${K8(1257)} La hipotensión sostenida o el shock no explicados por otra causa definen la TEP masiva; los otros dos grupos son normotensos. ${K8(1257)} La disfunción del VD, la lesión miocárdica y las características clínicas completan la clasificación. ${K8(1258)}</p>
  ${sekil('pe', 'Ventrículo derecho bajo sobrecarga de presión', `El ventrículo derecho se dilata y el septo se aplana en la sístole. ${K8(1258)} En el signo de McConnell la pared libre del VD es hipocinética o acinética y el ápex se contrae con normalidad. ${K8(1258)}`, `Los cortes y el trazado Doppler son esquemáticos. ${K8(1258)}`)}
  <ul>
    <li><strong>Sospecha con paciente estable:</strong> la primera prueba de imagen es la angio-TC. ${K8(1258)} No se recomienda la eco en la evaluación diagnóstica inicial. ${K8(1258)}</li>
    <li><strong>Sospecha con paciente en shock:</strong> puede que la TC no sea adecuada. ${K8(1258)} La eco contribuye al diagnóstico y a la decisión terapéutica. ${K8(1258)}</li>
    <li><strong>Diagnóstico establecido:</strong> la eco es útil para la estratificación del riesgo, el pronóstico y la respuesta al tratamiento. ${K8(1258)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Hallazgos ecocardiográficos en la TEP</caption>
    <thead><tr><th scope="col">Hallazgo</th><th scope="col">Definición y límite</th></tr></thead>
    <tbody>
      <tr><td>Trombo intracardiaco libre</td><td>En menos del 4% de los casos; 22% en la TEP de riesgo alto. ${K8(1258)} Se asocia a mal pronóstico. ${K8(1258)}</td></tr>
      <tr><td>Signo 60/60</td><td>Tiempo de aceleración de la eyección pulmonar inferior a 60 ms, muesca mesosistólica y gradiente máximo de la insuficiencia tricuspídea de 30–60 mmHg. ${K8(1258)}</td></tr>
      <tr><td>Signo de McConnell</td><td>Aunque en el primer estudio se comunicaron sensibilidad y especificidad altas, en estudios posteriores la sensibilidad fue baja. ${K8(1258)} La especificidad varía según el grupo de pacientes. ${K8(1258)} <strong>La ausencia del signo no descarta la TEP.</strong> ${K8(1258)} Puede verse sin TEP en el infarto del VD y en la hipertensión pulmonar. ${K8(1258)}</td></tr>
      <tr><td>Dilatación del VD</td><td>Cociente de diámetros VD/VI al final de la diástole ≥0,9 o ≥1,0. ${K8(1258)}</td></tr>
      <tr><td>Sobrecarga de presión y función</td><td>El aplanamiento septal en la sístole sugiere sobrecarga de presión. ${K8(1258)} Para la función del VD puede valorarse la excursión sistólica del plano del anillo tricuspídeo (TAPSE). ${K8(1258)} K8 presenta la deformación miocárdica como tema de investigación en la valoración de la función del VD. ${K8(1258)}</td></tr>
    </tbody></table></div>
  <p>De 511 pacientes con TEP confirmada, 16 eran de riesgo alto. ${K8(1258)} Todos ellos presentaban dilatación e hipocinesia del VD junto con al menos uno de estos signos: McConnell, 60/60 o trombo en las cavidades derechas. ${K8(1258)} En más de un tercio de los pacientes <em>sin</em> riesgo alto, el VD era completamente normal. ${K8(1258)}</p>
  <p>El aplanamiento septal, la hipocinesia de la pared libre del VD, un cociente VD/VI superior a 0,9, el signo de McConnell y el trombo en las cavidades derechas fueron significativamente más frecuentes en el grupo de riesgo alto. ${K8(1258)}</p>
  <p>En un metanálisis que incluyó ecocardiografía transtorácica (ETT) estándar y a pie de cama, los hallazgos de sobrecarga de las cavidades derechas, con definición variable entre estudios, mostraron una sensibilidad del 53% y una especificidad del 83% para la TEP. ${K8(1258)} Por eso una ETT normal no descarta la TEP. ${K8(1258)} La clínica y el tratamiento de la TEP están en la <a href="#/dersler/klinik/05c">Lección 05c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-iskemi">
  <h2>ETE como monitor: isquemia y pinzamiento aórtico</h2>
  <p class="intro">En la isquemia, el movimiento de la pared puede alterarse antes que el ECG. ${K8(1258)} La ETE se usa de forma selectiva si hay factores de riesgo o un procedimiento de alto riesgo. ${K8(1258)} Aun así, si no hay riesgo ligado al paciente o al procedimiento, no se recomienda la ETE sistemática solo para vigilar la isquemia en la cirugía no cardiaca. ${K8(1258)}</p>
  ${sekil('klemp', 'Ventrículo izquierdo al aplicar el pinzamiento', `Al pinzar la aorta, la poscarga y la tensión parietal aumentan. ${K8(1259)} La FEVI cae de forma notable y los volúmenes telediastólico y telesistólico aumentan. ${K8(1259)}`, `Las curvas de volumen son esquemáticas; la fuente no proporciona volúmenes numéricos. ${K8(1259)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>¿Qué indica una nueva alteración de la motilidad parietal?</caption>
    <thead><tr><th scope="col">Dato</th><th scope="col">Conclusión</th></tr></thead>
    <tbody>
      <tr><td>Primeros estudios, pacientes de alto riesgo</td><td>AMR nueva o que empeora en el 20%; rara vez asociada a infarto de miocardio (IM) posoperatorio. ${K8(1258)} La tasa global de complicaciones es baja. ${K8(1258)}</td></tr>
      <tr><td>Década de 1990</td><td>Escaso valor predictivo adicional respecto a los datos preoperatorios y al ECG de dos derivaciones (muerte, IM no mortal, angina inestable). ${K8(1258)} Como la calidad de imagen mejoró después, los resultados de los estudios antiguos no pueden generalizarse directamente a los equipos más recientes. ${K8(1258)}</td></tr>
      <tr><td>54 pacientes de cirugía vascular de alto riesgo</td><td>AMR 43%, IM posoperatorio 11%. ${K8(1258)} Todos los que sufrieron IM tenían AMR: sensible, pero con muchos falsos positivos. ${K8(1258)}</td></tr>
      <tr><td>Reparación abierta de la aorta abdominal</td><td>Una tercera parte presentó AMR nueva o que empeoraba; más frecuente con el pinzamiento suprarrenal que con el infrarrenal. ${K8(1259)} La AMR que persiste tras unas horas se asocia a IM posoperatorio. ${K8(1259)}</td></tr>
    </tbody></table></div>
  <p>En la cirugía vascular el riesgo de complicaciones cardiovasculares perioperatorias y de muerte es alto. ${K8(1259)} La ETE vigila la isquemia, la función sistólica y diastólica y la reanimación con líquidos; también ayuda ante la inestabilidad que aparece al liberar el pinzamiento. ${K8(1259)} En la reparación endovascular, al disminuir la inestabilidad grave, también ha disminuido su valor como monitor hemodinámico. ${K8(1259)} Aun así, define la patología aórtica, determina el lugar de implante y valora la fuga. ${K8(1259)} Cirugía aórtica: <a href="#/dersler/klinik/04f">Lección 04f</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-nakil">
  <h2>¿Qué busca la eco en el trasplante hepático y pulmonar?</h2>
  <p class="intro">En el trasplante hepático la precarga cambia de una fase a otra. ${K8('1258–1259')} Con la ETE se vigilan en tiempo real el llenado y la contracción, y ante una hipotensión refractaria se investiga si hay obstrucción del TSVI. ${K8('1258–1259')}</p>
  ${sekil('kaval', '¿Cuánto se cierra la cava?', `En la interposición terminoterminal la VCI se ocluye por completo y la precarga cae; puede usarse una derivación venosa para mejorar la precarga y reducir la congestión venosa. ${K8(1259)} En la técnica piggyback la oclusión es parcial y el retorno suele bastar sin derivación. ${K8(1259)}`, 'La anatomía vascular está simplificada; los volúmenes de flujo son esquemáticos.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Hemodinámica y ETE en las fases del trasplante hepático</caption>
    <thead><tr><th scope="col">Fase</th><th scope="col">Problema esperado</th></tr></thead>
    <tbody>
      <tr><td>Inicial</td><td>Comorbilidades importantes, gasto cardiaco alto, resistencia vascular sistémica baja ${K8('1258–1259')}</td></tr>
      <tr><td>Preanhepática (desde la incisión hasta que se interrumpe el flujo sanguíneo hepático)</td><td>Cambio brusco de la precarga por evacuación de ascitis, hemorragia o compresión de la cava. ${K8(1259)} Se hace una valoración basal de ambos ventrículos y de las válvulas. ${K8(1259)}</td></tr>
      <tr><td>Anhepática (se pinza la vena porta)</td><td>La precarga disminuye. ${K8(1259)}</td></tr>
      <tr><td>Reperfusión (se libera el pinzamiento portal)</td><td>Llega al corazón sangre fría, hiperpotasémica y acidótica; puede producirse una gran inestabilidad e incluso parada cardiaca. ${K8(1259)}</td></tr>
    </tbody></table></div>
  <ul>
    <li>Con cualquier técnica pueden verse disfunción ventricular, gasto bajo, hipovolemia y trombo intracardiaco. ${K8(1259)}</li>
    <li>En más del 40% de los pacientes con trasplante hepático, la ecocardiografía preoperatoria de estrés con dobutamina revela obstrucción del TSVI. <strong>Descártela siempre ante una hipotensión refractaria.</strong> ${K8(1259)}</li>
    <li>La ETE también muestra flujo de alta velocidad o turbulento en la VCI. ${K8(1259)}</li>
    <li>Las varices esofágicas son una contraindicación relativa, pero incluso con antecedente de varices o de hemorragia digestiva alta, la tasa de complicaciones comunicada es baja. ${K8(1259)} Según una revisión, la ETE puede ser segura si se han descartado tanto las varices de grado 3 como la hemorragia digestiva activa. ${K8(1259)} Para reducir el riesgo, mueva poco la sonda en la fase anhepática y evite las imágenes transgástricas y transgástricas profundas. ${K8(1259)}</li>
  </ul>
  <p>La anestesia de las fases quirúrgicas está en la <a href="#/dersler/klinik/13c">Lección 13c</a>.</p>
  <div class="card">
    <h3>Trasplante pulmonar: la atención en el ventrículo derecho</h3>
    <ul>
      <li><strong>Inicio:</strong> dilatación, hipertrofia y disfunción del VD por hipertensión pulmonar prolongada. ${K8(1259)} Si la presión de la aurícula derecha supera la de la aurícula izquierda, un foramen oval permeable puede cambiar el plan quirúrgico. ${K8(1259)}</li>
      <li><strong>Ventilación unipulmonar e implantación:</strong> la hipoxemia, la hipercapnia y la resistencia vascular pulmonar alta pueden precipitar una insuficiencia aguda del VD. ${K8(1259)} La detección de un deterioro de la función del VD puede llevar a iniciar un inotrópico o un vasodilatador pulmonar. ${K8(1259)}</li>
      <li><strong>Inestabilidad grave:</strong> ayuda a decidir si se inicia la circulación extracorpórea (CEC) y a colocar la cánula de ECMO. ${K8(1259)}</li>
      <li><strong>Tras la reperfusión:</strong> se vigila continuamente la función de ambos ventrículos; se buscan acodamiento, trombo y estenosis en la anastomosis de la arteria pulmonar y en las venas pulmonares. ${K8(1259)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl35b-focus">
  <h2>ETT y FoCUS perioperatorios: ¿cuándo sirven?</h2>
  <p class="intro">Las ventanas de la ecocardiografía transtorácica (ETT) y de la ecografía cardiaca focalizada (FoCUS) se explicaron en la <a href="#/dersler/klinik/35a">Lección 35a</a>. Aquí la pregunta es si mirar desde el tórax cambia la decisión antes de la cirugía, durante ella y en la sala de partos. ${K8('1265–1266')}</p>
  ${sekil('focus', 'Inclinación lateral izquierda en la gestante y dos ventanas', `La inclinación a la izquierda, que se aplica para evitar la compresión aortocava, y el desplazamiento del corazón a la izquierda hacen que las ventanas paraesternal y apical sean idóneas para obtener imágenes. ${K8(1266)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Estudios de ETT y FoCUS perioperatorios</caption>
    <thead><tr><th scope="col">Contexto</th><th scope="col">¿Qué se demostró y qué no?</th></tr></thead>
    <tbody>
      <tr><td>Antes de la cirugía, ETT realizada por un anestesiólogo con experiencia</td><td>El manejo cambió en el 54–84% de los casos (consulta adicional, monitorización intraoperatoria, plan anestésico). ${K8(1265)} Los hallazgos principales se confirmaron en su mayoría con una exploración formal o la interpretación de un cardiólogo. ${K8(1265)}</td></tr>
      <tr><td>Eco estándar antes de una cirugía mayor</td><td>No se pudo demostrar que mejore el pronóstico; también hacen falta más datos sobre la ETT realizada por el anestesiólogo. ${K8(1265)}</td></tr>
      <tr><td>FoCUS antes de una cirugía urgente</td><td>Fue factible en estudios pequeños; modificó la técnica o el plan anestésico. ${K8(1265)}</td></tr>
      <tr><td>Fractura de cadera</td><td>El retraso quirúrgico se asocia a mayor mortalidad, y la eco preoperatoria estándar, a retraso quirúrgico. ${K8(1265)} Se completó un estudio <em>piloto</em> aleatorizado multicéntrico. ${K8(1265)}</td></tr>
      <tr><td>Durante la cirugía</td><td>A pesar del campo estéril y del acceso limitado, en una serie que abarcó cirugía ortopédica, de trauma, abdominal, vascular, urológica, ginecológica y de cabeza y cuello pudo realizarse en más del 90% de los casos estables e inestables. ${K8(1266)} En pacientes con EPOC sometidos a cirugía abdominal, la imagen fue claramente peor. ${K8(1266)}</td></tr>
      <tr><td>Cirugía torácica</td><td>Factible; influyó en el tratamiento en el 22–66% de los pacientes. ${K8(1266)}</td></tr>
      <tr><td>Periparto</td><td>Puede detectar el trastorno hemodinámico de la hemorragia posparto, la preeclampsia y la miocardiopatía. ${K8(1266)}</td></tr>
    </tbody></table></div>
  <h3>Formación y certificación · época de publicación de K8</h3>
  <p>En una encuesta, el 81% de los anestesiólogos cardiotorácicos conocía el FoCUS y el 47% lo usaba; la tasa de respuesta fue baja. ${K8(1266)} El mayor obstáculo fue la falta de formación, seguido del temor a un diagnóstico erróneo, la falta de equipo y la ausencia de un proceso de certificación. ${K8(1266)} La mayoría de los participantes ya había recibido formación en eco. ${K8(1266)} En otros anestesiólogos los obstáculos pueden ser mayores. ${K8(1266)}</p>
  <ul>
    <li><strong>Conozca el límite:</strong> el FoCUS tiene un alcance limitado; saber cuándo se requiere la consulta de un especialista forma parte de la formación. ${K8(1269)}</li>
    <li><strong>Formación mixta:</strong> en algunos programas la formación inicial en ecografía enseña anatomía y función, y más tarde respalda la exploración física. ${K8(1269)} Los métodos incluyen clases, práctica, módulos en línea, simulación y rotación por ecocardiografía. ${K8(1269)} La simulación en línea enseña los cortes estándar y las relaciones espaciales. ${K8(1269)} La simulación con maniquí es especialmente eficaz al principio; no sustituye la práctica clínica supervisada. ${K8(1269)}</li>
    <li><strong>Mantener la destreza:</strong> las habilidades cognitivas y técnicas que no se usan durante más de un año se deterioran de forma notable. ${K8(1269)}</li>
    <li><strong>¿Quién obtuvo los datos?</strong> La mayoría de los ejemplos de factibilidad proceden de ecocardiografistas con experiencia; su aplicabilidad a profesionales con menos experiencia debe estudiarse aparte. ${K8(1269)}</li>
    <li><strong>Europa:</strong> la Asociación Europea de Imagen Cardiovascular publicó un currículo de referencia para el FoCUS; la certificación de ETE del adulto se concede conjuntamente con la Asociación Europea de Anestesiología Cardiotorácica. ${K8(1269)}</li>
    <li><strong>EE. UU.:</strong> el Consejo Nacional de Ecocardiografía ofrece exámenes de ETE perioperatoria básico (Basic PTEeXAM) y avanzado (Advanced PTEeXAM); en 2019 se añadió el examen de ecocardiografía de cuidados críticos (CCEeXAM). ${K8(1269)} Se accede a la certificación básica mediante formación supervisada, experiencia práctica o formación médica continuada ampliada. ${K8(1269)} Para la certificación avanzada, la vía estándar es la formación acreditada en anestesiología cardiotorácica; la vía por experiencia práctica solo está abierta a quienes terminaron su formación antes de 2009. ${K8(1269)} No existe una certificación específica de ETT perioperatoria; los candidatos aptos pueden presentarse al examen de ecocardiografía completa del adulto (ASCeXAM). ${K8(1269)}</li>
    <li><strong>Residencia:</strong> en EE. UU., el conocimiento básico de ETE se mide en el examen escrito y en el examen clínico estructurado de la certificación de especialista; se exige competencia para obtener imágenes estándar de ETE y ETT. ${K8(1269)} En encuestas de EE. UU. y Canadá se apoyó la incorporación del FoCUS a la formación, pero en EE. UU. solo una pequeña parte de los programas lo incluye y en Canadá solo una minoría ofrecía una rotación obligatoria. ${K8(1269)}</li>
    <li><strong>Cuidados intensivos:</strong> en EE. UU., los programas acreditados de cuidados intensivos de anestesiología exigen competencia en los principios de la ecografía, la ETE y la ETT. ${K8(1269)} La ecografía básica de cuidados críticos entra en el ámbito del intensivista; la avanzada exige formación adicional. ${K8(1269)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35b-sivi">
  <h2>Respuesta a líquidos: el ventilador cambia la precarga por usted</h2>
  <p class="intro">La decisión de iniciar, mantener o suspender los líquidos en el shock puede ser difícil. ${K8(1267)} La respuesta a líquidos es el aumento del volumen sistólico o del gasto cardiaco con la carga. ${K8(1267)} Los índices dinámicos lo ponen a prueba de antemano: el ciclo del ventilador o la elevación pasiva de las piernas cambian la precarga durante un breve periodo. ${K8(1267)}</p>
  ${sekil('kava', 'La misma respiración, dos venas cavas', `En la inspiración con presión positiva la presión intratorácica aumenta: el retorno venoso disminuye y la VCI se dilata; la VCS, intratorácica, en cambio, colapsa. ${K8(1267)} Cambie los diámetros y calcule el índice. ${K8(1267)}`, `Los diámetros son un ejemplo. En ventilación pasiva la VCI es más ancha en la inspiración y más estrecha en la espiración. ${K8(1267)} En la VCS esta relación se invierte. ${K8(1267)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Índices ecográficos en el paciente ventilado de forma pasiva</caption>
    <thead><tr><th scope="col">Índice</th><th scope="col">Cálculo</th><th scope="col">Umbral y rendimiento</th></tr></thead>
    <tbody>
      <tr><td>ΔVCI (distensibilidad de la VCI, fórmula más habitual)</td><td>(Dmax − Dmin) / Dmin × 100</td><td><strong>≥18%</strong> ${K8(1267)}</td></tr>
      <tr><td>ΔVCI (respecto a la media)</td><td>(Dmax − Dmin) / [(Dmax + Dmin)/2] × 100</td><td><strong>≥12%</strong> ${K8(1267)}</td></tr>
      <tr><td>ΔVCS (colapsabilidad de la VCS, requiere ETE)</td><td>(Dmax − Dmin) / Dmax × 100</td><td>En el shock séptico <strong>&gt;36%</strong>: sensibilidad 90%, especificidad 100%. ${K8(1267)} En el grupo grande con distintos tipos de shock, <strong>≥21%</strong>: sensibilidad 61%, especificidad 84% ${K8(1267)}</td></tr>
      <tr><td>ΔVmaxAo (valores máximo y mínimo de la velocidad pico durante el ciclo respiratorio, medidos con DP en la válvula aórtica o en el TSVI)</td><td>(Vmax − Vmin) / [(Vmax + Vmin)/2] × 100</td><td>En los primeros estudios <strong>≥12%</strong> ${K8(1267)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro imprime el denominador de la segunda fórmula de la ΔVCI como (Dmin + Dmin)/2; lo correcto es (Dmax + Dmin)/2, la media de los dos diámetros. ${K8(1267)}</div>
  ${sekil('kosul', '¿Es fiable la ΔVCI en este paciente?', `Cambie el volumen corriente y la PEEP. Con 8–10 mL/kg y PEEP ≤5 cmH₂O la predicción es correcta; por debajo de 8 mL/kg o con PEEP superior a 5 cmH₂O empeora. ${K8(1267)}`, `Las zonas son los límites que da la fuente, no una curva continua de probabilidad. ${K8(1267)}`)}
  <p><strong>Cuatro condiciones para la ΔVCI:</strong> ${K8(1267)}</p>
  <ul>
    <li>sin esfuerzo respiratorio espontáneo ${K8(1267)}</li>
    <li>volumen corriente de 8–12 mL/kg (para que la presión pleural sea suficiente para cambiar el diámetro de la VCI) ${K8(1267)}</li>
    <li>sin cor pulmonale ${K8(1267)}</li>
    <li>sin hipertensión intraabdominal ${K8(1267)}</li>
  </ul>
  <p><strong>¿Cuál es mejor?</strong> En grupos más heterogéneos, la ΔVCI y la ΔVmaxAo no alcanzaron la exactitud de los primeros estudios. ${K8(1267)} Para la ΔVCI, en dos estudios el área bajo la curva ROC fue de 0,43 y 0,635; en general su especificidad es mayor que su sensibilidad. ${K8(1267)} En los mismos pacientes, la exactitud diagnóstica de la ΔVCS fue mayor que la de la ΔVCI. ${K8(1267)} Al comparar las tres, la más sensible es la ΔVmaxAo y la más específica, la ΔVCS. ${K8(1267)}</p>
  <p>La oclusión al final de la espiración, sola o combinada con la oclusión al final de la inspiración, se ha evaluado mediante la variación de la integral velocidad-tiempo del VI o de la velocidad aórtica máxima. ${K8(1267)} Aún no está generalizada y requiere validación. ${K8(1267)} No interprete ningún índice al margen del estado general del paciente. ${K8(1267)} Variabilidad del volumen sistólico (VVS): <a href="#/dersler/klinik/25a">Lección 25a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-ybu">
  <h2>Eco en cuidados intensivos y en trauma</h2>
  <p class="intro">La eco a pie de cama influye en el diagnóstico y el tratamiento del shock y aporta información pronóstica. ${K8(1266)} En la UCI la ETT se usa con más frecuencia que la ETE; en varios estudios proporcionó imágenes suficientes para una exploración focalizada en la mayoría de los pacientes ventilados. ${K8(1266)} Los intensivistas europeos y australianos usan la ETE más ampliamente que los norteamericanos. ${K8(1266)}</p>
  ${sekil('efuzyon', '¿El líquido está delante o detrás de la aorta?', `La aorta descendente es la referencia. ${K8(1268)} En el eje largo paraesternal, el espacio anecoico detrás de la aorta es un derrame pleural izquierdo; el derrame pericárdico queda delante de la aorta. ${K8(1268)}`, 'El corte paraesternal de eje largo es esquemático.')}
  <div class="cols">
    <div class="card">
      <h3>Exploración básica</h3>
      <ul>
        <li>Tamaño y función global de ambos ventrículos ${K8(1266)}</li>
        <li>Líquido pericárdico o taponamiento ${K8('1266–1267')}</li>
        <li>Insuficiencia valvular grave ${K8(1267)}</li>
        <li>Reanimación durante y después de la parada ${K8(1267)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Exploración avanzada</h3>
      <ul>
        <li>Medición de la función y de las presiones de llenado ${K8(1267)}</li>
        <li>Respuesta a líquidos ${K8(1267)}</li>
        <li>Fuente de embolia, endocarditis, patología o lesión aórtica aguda ${K8(1267)}</li>
        <li>Cortocircuito intracardiaco (shunt), complicaciones del IM ${K8(1267)}</li>
      </ul>
    </div>
  </div>
  <p>La sospecha de endocarditis, la patología o lesión de los grandes vasos y la TEP pueden considerarse práctica básica o avanzada. ${K8(1267)} <strong>Donde la ETE es superior</strong> es en la endocarditis o masa intracardiaca, la patología de los grandes vasos y la disfunción valvular. ${K8(1266)} En el paciente ventilado su exactitud diagnóstica es mayor. ${K8(1266)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Evidencia a pie de cama</caption>
    <thead><tr><th scope="col">Situación</th><th scope="col">Hallazgo</th></tr></thead>
    <tbody>
      <tr><td>Shock de causa aún no determinada (110 pacientes, 110 controles históricos)</td><td>En la reanimación precoz guiada por eco: menos líquidos, más inotrópicos y mejor supervivencia. ${K8(1266)} No es prueba de causalidad; sin embargo, es importante si se tiene en cuenta la asociación entre el balance positivo de líquidos y la mortalidad. ${K8(1266)}</td></tr>
      <tr><td>Tras la cirugía cardiaca</td><td>En una revisión de 2016 con 15 estudios, tanto principiantes como expertos pudieron realizar ETT y ETE. ${K8(1268)} Los hallazgos modificaron con frecuencia el manejo. ${K8(1268)} En pacientes hemodinámicamente inestables, los diagnósticos establecidos con ETE continua difieren significativamente de los obtenidos mediante monitorización hemodinámica invasiva y muestran mayor concordancia entre observadores. ${K8(1268)}</td></tr>
      <tr><td>Trauma</td><td>La ventana cardiaca subcostal forma parte de la <a href="#/dersler/resus/01a">FAST</a>. ${K8(1268)} En un estudio aleatorizado, el grupo FoCUS recibió menos líquidos, tardó menos en llegar al quirófano y tuvo una mayor tasa de ingreso en la UCI. ${K8(1268)}</td></tr>
      <tr><td>Traumatismo torácico cerrado o penetrante</td><td>Rotura cardiaca, disfunción por contusión, lesión valvular, hemopericardio, lesión aórtica ${K8(1268)}</td></tr>
      <tr><td>Hipoxia</td><td>Puede mostrar un cortocircuito intracardiaco de derecha a izquierda o un derrame pleural; a menudo se combina con ${(window.YB_HAZIR || []).includes('09') ? '<a href="#/dersler/yogun/09">la ecografía pulmonar</a>' : 'la ecografía pulmonar'}. ${K8(1268)}</td></tr>
    </tbody></table></div>
  <p><strong>Dispositivos de mano:</strong> médicos con formación limitada estimaron la función sistólica del VI con una exactitud razonable respecto a la ETT formal. ${K8(1268)} En manos de intensivistas experimentados, en pacientes ventilados, el poder diagnóstico es similar al de la ETT de 2 dimensiones con un equipo convencional completo; la ausencia de Doppler espectral lo limita. ${K8(1268)}</p>
  <p><strong>Sondas de ETE miniaturizadas:</strong> se toleran bien en el paciente crítico ventilado y pueden mostrar la causa de la insuficiencia. ${K8(1268)} Como la calidad de imagen es menor, se hacen menos mediciones hemodinámicas; las realizadas concuerdan con la ETE estándar. ${K8(1268)} Para un uso generalizado se necesitan estudios grandes. ${K8(1268)} La deformación miocárdica en la sepsis y la eco en el paciente que no se puede desconectar del ventilador son áreas de investigación. ${K8(1268)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-p1">
  <h2>Part I · práctica de MTF</h2>
  <p class="intro">Valore cada afirmación por separado: ¿verdadero o falso?</p>
  <div data-viz="mtf" data-q="kl35b-1"></div>
  <div data-viz="mtf" data-q="kl35b-2"></div>
  <div data-viz="mtf" data-q="kl35b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl35b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta de apertura</h3>
    <p>Durante la cirugía aparece una hipotensión inesperada. ${K8(1259)} A pesar de la reanimación inotrópica, la hemodinámica empeora. ${K8(1255)} Tiene la sonda de ETE en la mano. ¿Cómo procede?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Exploración focalizada:</strong> enumere los cinco cortes recomendados: ME 4 cámaras, ME eje largo de la válvula aórtica, ME bicava, TG eje corto y aorta descendente eje corto. ${K8(1259)} La información puede obtenerse en menos de 5 minutos. ${K8(1259)}</li>
    <li><strong>Explore las cinco causas:</strong> disfunción ventricular, hipovolemia, obstrucción del TSVI, taponamiento, TEP. ${K8(1259)} Añada la embolia según la cirugía. ${K8(1259)}</li>
    <li><strong>Valore el llenado:</strong> si ambas áreas (ATD y ATS) son pequeñas, hipovolemia; si el área telesistólica es pequeña y la telediastólica normal, shock distributivo. ${K8(1255)} Las paredes también pueden tocarse al administrar inotrópicos. ${K8(1255)}</li>
    <li><strong>Explique el empeoramiento con inotrópicos:</strong> obstrucción del TSVI. ${K8('1255–1256')} Busque SAM, turbulencia en el Doppler color, el trazado en forma de daga en el DC y el cierre precoz de la válvula aórtica. ${K8('1255–1256')} La ausencia de SAM no descarta el diagnóstico. ${K8('1255–1256')}</li>
    <li><strong>Evalúe los desencadenantes:</strong> la hipovolemia, la hipercinesia y el uso de inotrópicos pueden desencadenar una obstrucción dinámica. ${K8(1255)}</li>
    <li><strong>Ponga a prueba la decisión sobre líquidos:</strong> en ventilación pasiva, para la ΔVCI descarte esfuerzo espontáneo, cor pulmonale e hipertensión intraabdominal. ${K8(1267)} Tenga en cuenta el volumen corriente y la PEEP. ${K8(1267)} Para la ΔVCS se necesita ETE. ${K8(1267)}</li>
    <li><strong>Reevalúe:</strong> realice controles seriados del tamaño ventricular; interprete el hallazgo junto con la clínica. ${K8('1255, 1267')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje dos trazados de velocidad uno al lado del otro: el flujo normal del TSVI y un trazado en forma de daga con un pico entre la mitad y el final de la sístole. Añada debajo el trazado en modo M de la válvula aórtica: rectangular en condiciones normales y con cierre precoz en la obstrucción. ${K8('1255–1256')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) En el taponamiento, ¿por qué colapsa primero la aurícula derecha y qué hallazgo es más específico? ${K8(1256)} (2) En el paciente ventilado, ¿indica taponamiento la variación respiratoria del flujo mitral? ${K8(1257)} (3) Si no hay signo de McConnell, ¿se descarta la TEP? ${K8(1258)} (4) ¿Usaría la ΔVCI en un paciente con PEEP de 10 cmH₂O? ${K8(1267)} (5) En el trasplante hepático, ¿cómo reduciría el riesgo de la ETE en un paciente con varices? ${K8(1259)}</div>
</section>

<section class="wrap blk ders-sec" id="kl35b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La ETE de rescate busca cinco causas con cinco imágenes; en la serie de 364 exploraciones, el hallazgo más frecuente durante la cirugía fue la hipovolemia y, en el posoperatorio, la disfunción del VD y del VI. ${K8(1259)}</li>
    <li>Si ambas áreas (ATD y ATS) son pequeñas, piense en hipovolemia; si solo es pequeña la telesistólica, en shock distributivo. ${K8(1255)}</li>
    <li>En el paciente que empeora con inotrópicos, busque SAM y el trazado en daga del DC. ${K8('1255–1256')}</li>
    <li>En el taponamiento, la aurícula derecha colapsa pronto y el ventrículo derecho más tarde, pero con mayor especificidad. La variación respiratoria del 30%/60% no está validada en el paciente ventilado. ${K8('1256–1257')}</li>
    <li>En la sospecha de TEP, angio-TC si el paciente está estable y eco si está en shock. ${K8(1258)} La ausencia de McConnell o de 60/60 no descarta la TEP. ${K8(1258)}</li>
    <li>En ventilación pasiva se han comunicado ≥18% para la ΔVCI con Dmin en el denominador, &gt;36% para la ΔVCS en la serie de shock séptico y ≥12% para la ΔVmaxAo en los primeros estudios. ${K8(1267)} Si el volumen corriente es &lt;8 mL/kg o la PEEP &gt;5 cmH₂O, disminuye la capacidad predictiva de la ΔVCI. ${K8(1267)}</li>
    <li>El FoCUS es una exploración de alcance limitado; si no se usa durante más de un año, la destreza se deteriora de forma notable. ${K8(1269)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="35b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/35a">← Indicaciones de la ETE perioperatoria, mediciones cuantitativas de ventrículos y válvulas y ventanas de ecografía cardiaca focalizada (ETT / FoCUS)</a>
    <a href="#/dersler/klinik/36a">Siguiente: Anatomía regional pediátrica, farmacocinética de los anestésicos locales (AGP, hematíes, CYP), aditivos e indicaciones →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl35b-1'] = soru(1, 'Respecto a los hallazgos de la ecocardiografía de rescate en un adulto con hipotensión súbita:', K8('1255–1256, 1259'), [
    { t: 'En el shock distributivo, el hallazgo típico es la disminución del área telediastólica con área telesistólica normal.', d: false, n: `Falso. En el shock distributivo el área telediastólica es normal y la telesistólica está disminuida; en la hipovolemia disminuyen ambas. ${K8(1255)}` },
    { t: 'La administración de dosis altas de inotrópicos puede producir la desaparición de la cavidad del ventrículo izquierdo al final de la sístole.', d: true, n: `Verdadero. El contacto entre las paredes no es específico de la hipovolemia; también puede observarse con dosis altas de inotrópicos o vasodilatadores. ${K8(1255)}` },
    { t: 'En la serie de shock séptico, se detectó SAM en un tercio de los pacientes con obstrucción del TSVI.', d: false, n: `Falso. En la serie de shock séptico, solo dos tercios de los pacientes con obstrucción del TSVI presentaban SAM. ${K8(1255)}` },
    { t: 'En la obstrucción dinámica del TSVI, el trazado Doppler continuo tiene forma de daga con pico entre la mitad y el final de la sístole.', d: true, n: `Verdadero. El trazado en modo M de la válvula aórtica también muestra cierre precoz. ${K8('1255–1256')}` },
    { t: 'Una caída brusca de la precarga puede producir una nueva alteración regional de la motilidad parietal sin isquemia miocárdica.', d: true, n: `Verdadero. Por eso una nueva alteración de la motilidad parietal no es por sí sola prueba de isquemia. ${K8(1255)}` }
  ]);

  VERI.sorular['kl35b-2'] = soru(2, 'Respecto a la ecocardiografía en el taponamiento cardiaco y la tromboembolia pulmonar aguda:', K8('1256–1258'), [
    { t: 'El colapso de la aurícula derecha es un hallazgo de taponamiento más específico que el colapso diastólico del ventrículo derecho.', d: false, n: `Falso. El colapso de la aurícula derecha es un hallazgo precoz pero poco específico; el colapso diastólico del VD es más tardío y más específico. ${K8(1256)}` },
    { t: 'Una variación respiratoria superior al 30% en la velocidad de entrada mitral es un criterio validado de taponamiento en el paciente ventilado con presión positiva.', d: false, n: `Falso. Estos hallazgos no están validados en la ventilación con presión positiva y por sí solos tampoco bastan. ${K8(1257)}` },
    { t: 'En un paciente con hipertensión pulmonar previa, las cavidades derechas pueden no colapsar a pesar del taponamiento.', d: true, n: `Verdadero. Unas presiones derechas basales elevadas pueden impedir el colapso. ${K8(1256)}` },
    { t: 'La ausencia del signo de McConnell descarta la tromboembolia pulmonar aguda.', d: false, n: `Falso. La sensibilidad del signo es baja; su ausencia no descarta la TEP aguda. ${K8(1258)}` },
    { t: 'En un paciente hemodinámicamente estable con sospecha de TEP, la primera prueba de imagen recomendada es la angio-TC.', d: true, n: `Verdadero. La ecocardiografía no se recomienda en la evaluación diagnóstica inicial; tiene un papel en el shock si la TC no es adecuada. ${K8(1258)}` }
  ]);

  VERI.sorular['kl35b-3'] = soru(3, 'Respecto a la predicción de la respuesta a líquidos mediante ecocardiografía en el paciente con ventilación mecánica pasiva:', K8(1267), [
    { t: 'En la inspiración con presión positiva, la vena cava inferior se dilata mientras que la vena cava superior se estrecha.', d: true, n: `Verdadero. El aumento de la presión intratorácica reduce el retorno venoso y dilata la VCI, mientras que colapsa la VCS. ${K8(1267)}` },
    { t: 'Cuando la diferencia entre los diámetros máximo y mínimo se divide por el diámetro mínimo, el umbral comunicado para el índice de distensibilidad de la VCI es del 18%.', d: true, n: `Verdadero. Cuando la diferencia se divide por la media de los dos diámetros, el umbral es del 12%. ${K8(1267)}` },
    { t: 'El índice de distensibilidad de la VCI predice bien la respuesta a líquidos en un paciente ventilado con volumen corriente de 6 mL/kg y PEEP de 12 cmH₂O.', d: false, n: `Falso. Con volumen corriente inferior a 8 mL/kg o PEEP superior a 5 cmH₂O la predicción es deficiente. ${K8(1267)}` },
    { t: 'Para medir el índice de colapsabilidad de la vena cava superior se requiere imagen transesofágica.', d: true, n: `Verdadero. La ΔVCS mostró mayor exactitud diagnóstica que la ΔVCI en los mismos pacientes. ${K8(1267)}` },
    { t: 'La hipertensión intraabdominal limita la utilidad del índice de distensibilidad de la VCI.', d: true, n: `Verdadero. Para el índice no debe haber hipertensión intraabdominal, cor pulmonale ni esfuerzo respiratorio espontáneo. ${K8(1267)}` }
  ]);
})();
