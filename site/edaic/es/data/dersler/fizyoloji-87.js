VERI.sorular = VERI.sorular || {};

VERI.sorular['fiz87-1'] = {
  no: 1, kok: 'Gas alveolar y ventilación en altitud', kagit: 'Paper A · fisiología', kaynak: '[[K1 s. 431–432]]',
  onermeler: [
    {t:'Al ascender, disminuye la fracción de O₂ del aire.', d:false, n:'Falso. La fracción de O₂ se mantiene en el 21% mientras desciende la presión barométrica. [[K1 s. 431]]'},
    {t:'A 37 °C, el vapor de agua constituye una parte mayor de la presión total en altitud.', d:true, n:'Verdadero. La presión del vapor de agua saturado permanece en 6,3 kPa mientras disminuye la presión total. [[K1 s. 431]]'},
    {t:'Los quimiorreceptores centrales detectan directamente el descenso de la PaO₂.', d:false, n:'Falso. Los quimiorreceptores periféricos responden al descenso de la presión arterial de O₂. [[K1 s. 431]]'},
    {t:'Cuando la PaCO₂ desciende con la hiperventilación, se reduce el término que se resta en la ecuación del gas alveolar.', d:true, n:'Verdadero. Cuando PaCO₂/R disminuye, aumenta la presión alveolar de O₂. [[K1 s. 431]]'},
    {t:'El freno ventilatorio solo se atenúa una vez que comienza la eliminación renal de bicarbonato.', d:false, n:'Falso. Que el freno se atenúe antes sugiere un mecanismo central más rápido. [[K1 s. 432]]'}
  ]
};
VERI.sorular['fiz87-2'] = {
  no: 2, kok:'Circulación y transporte de oxígeno', kagit:'Paper A · fisiología', kaynak:'[[K1 s. 432]]',
  onermeler:[
    {t:'La disminución del volumen plasmático eleva el hematocrito.', d:true, n:'Verdadero. Cuando el volumen plasmático disminuye un 20%, aumenta la proporción de eritrocitos en el volumen sanguíneo. [[K1 s. 432]]'},
    {t:'El volumen sistólico aumenta cuando disminuye la precarga.', d:false, n:'Falso. El volumen sistólico desciende y el aumento de la frecuencia cardiaca mantiene el gasto cardiaco. [[K1 s. 432]]'},
    {t:'La activación plaquetaria debida a la hipoxemia contribuye al riesgo de trombosis.', d:true, n:'Verdadero. El aumento de la viscosidad sanguínea también contribuye a este riesgo. [[K1 s. 432]]'},
    {t:'El aumento de la producción de 2,3-DPG por los eritrocitos facilita la liberación de O₂ a los tejidos.', d:true, n:'Verdadero. El desplazamiento de la curva hacia la derecha compensa el desplazamiento hacia la izquierda causado por la alcalosis. [[K1 s. 432]]'},
    {t:'La hipoxia generalizada en altitud reduce la resistencia vascular pulmonar.', d:false, n:'Falso. La constricción arteriolar generalizada aumenta la resistencia vascular pulmonar un 50–300%. [[K1 s. 432]]'}
  ]
};
VERI.sorular['fiz87-3'] = {
  no:3, kok:'Enfermedad aguda de altitud y equipo de anestesia', kagit:'Paper A · fisiología', kaynak:'[[K1 s. 433]]',
  onermeler:[
    {t:'El tratamiento definitivo de las enfermedades agudas de altitud es el oxígeno suplementario.', d:false, n:'Falso. El oxígeno suplementario permite ganar tiempo; el tratamiento definitivo es descender a una altitud menor. [[K1 s. 433]]'},
    {t:'La cefalea junto con ataxia sugiere edema cerebral de gran altitud.', d:true, n:'Verdadero. Que la cefalea se acompañe de ataxia o deterioro cognitivo define el cuadro neurológico grave. [[K1 s. 433]]'},
    {t:'En el HAPE, la tos seca persistente es uno de los síntomas iniciales.', d:true, n:'Verdadero. La disnea de esfuerzo también aparece en fases iniciales; la hemoptisis y la ortopnea se desarrollan más tarde. [[K1 s. 433]]'},
    {t:'El porcentaje de O₂ que proporciona una mascarilla Venturi aumenta ligeramente en altitud.', d:true, n:'Verdadero. La misma mascarilla aporta un porcentaje de O₂ algo mayor que a nivel del mar. [[K1 s. 433]]'},
    {t:'El aumento de la presión del manguito durante el transporte aéreo puede causar isquemia de la mucosa.', d:true, n:'Verdadero. La mucosa traqueal o faríngea puede lesionarse con una presión elevada del manguito. [[K1 s. 433]]'}
  ]
};

const D87_OKUMA = {
  basinc: {
    deniz: 'La barra de color completa representa la presión atmosférica y la parte oscura, la presión del vapor de agua saturado a 37 °C. [[K1 s. 431]] Antes de cambiar la altitud, prediga qué parte se acortará.',
    irtifa: 'En la sangre arterial en equilibrio con el gas alveolar disminuye la PaO₂, y se reducen la saturación de hemoglobina y el transporte de O₂. [[K1 s. 431]] Cuando el aporte de O₂ no basta para el metabolismo normal del tejido, se desarrolla hipoxia hipoxémica. [[K1 s. 431]] El límite discontinuo representa la presión total a nivel del mar. [[K1 s. 431]] En altitud, la parte ocupada por el vapor de agua conserva la misma longitud, mientras se acorta la parte que queda para los demás gases. [[K1 s. 431]]',
  },
  solunum: {
    uyari: 'Los quimiorreceptores periféricos detectan la PaO₂ baja y estimulan el centro respiratorio del bulbo. [[K1 s. 431]] La variable que se observa en este paso es la presión de oxígeno en la sangre arterial. [[K1 s. 431]] En el paso siguiente, siga la respuesta del centro respiratorio.',
    yanit: 'Cuando aumenta la ventilación alveolar, la PaCO₂ desciende y, según la ecuación del gas alveolar, aumenta la presión alveolar de O₂. [[K1 s. 431]] Al ascender, el primer término de la ecuación se había reducido; ahora, con la respuesta ventilatoria, se reduce el término de CO₂ que se resta del primero. [[K1 s. 431]]',
    fren: 'Los quimiorreceptores centrales detectan la hipocapnia y los cuerpos carotídeos, el aumento del pH arterial. [[K1 s. 432]] Ambas señales frenan el aumento de la ventilación. [[K1 s. 432]]',
  },
  dolasim: {
    sistem: 'La pérdida de plasma reduce la precarga, pero la respuesta simpática desencadenada por los quimiorreceptores periféricos aumenta la frecuencia cardiaca. [[K1 s. 432]] El corazón envía menos sangre en cada latido, pero, al latir con más frecuencia, mantiene la cantidad total de sangre que envía por minuto. [[K1 s. 432]]',
    akciger: 'Si aumenta la presión hidrostática capilar pulmonar, el líquido puede salir del vaso y desarrollarse un edema pulmonar de gran altitud. [[K1 s. 432]] Siga las flechas hacia atrás. Lo que facilita la salida del líquido del vaso es el aumento de la presión hidrostática capilar, mientras que el primer estímulo que contrae la arteriola es la baja presión alveolar de O₂. [[K1 s. 432]]',
  },
  egri: {
    alkaloz: 'La alcalosis debida a la hiperventilación desplaza la curva hacia la izquierda. [[K1 s. 432]] La P₅₀ desciende: el escaso O₂ disponible en el pulmón se une con mayor facilidad a la hemoglobina, pero se dificulta su liberación en el tejido. [[K1 s. 432]] A la misma presión de oxígeno, compare las dos curvas en sentido vertical: en la curva desplazada hacia la izquierda, la hemoglobina retiene más oxígeno. [[K1 s. 432]]',
    dpg: 'Cuando los eritrocitos producen más 2,3-difosfoglicerato (2,3-DPG), la curva se desplaza hacia la derecha y se facilita la liberación de O₂ a los tejidos. [[K1 s. 432]] En una semana, la P₅₀ vuelve a su posición a nivel del mar. [[K1 s. 432]] Para no confundir el inicio y el final en esta vista, seleccione primero la alcalosis y observe después en qué dirección avanza la marca de P₅₀.',
  },
  hastalik: {
    ams: 'La cefalea puede acompañarse de náuseas, anorexia, mareo e insomnio. [[K1 s. 433]] Si se da tiempo a la persona para aclimatarse a la misma altitud, los síntomas suelen aliviarse en 3–4 días. [[K1 s. 433]]',
    hace: 'La cefalea junto con ataxia o deterioro cognitivo sugiere afectación neurológica grave, y el cuadro puede progresar a convulsiones, coma y muerte. [[K1 s. 433]] Al compararlo con el AMS, tenga en cuenta que la cefalea está presente en ambos cuadros. [[K1 s. 433]]',
    hape: 'Las primeras pistas son la disnea de esfuerzo y la tos seca persistente. [[K1 s. 433]] Más tarde se desarrollan esputo hemoptoico y disnea al acostarse. [[K1 s. 433]]',
  },
  vapor: {
    deniz: 'El porcentaje del dial corresponde a la calibración a nivel del mar. [[K1 s. 433]] Imagine que asciende con el mismo ajuste. Con el dial en el mismo sitio, prediga por separado cómo cambiarán el porcentaje de agente en la mezcla administrada y la presión del agente en el alvéolo.',
    irtifa: 'Con una presión atmosférica menor, el porcentaje de isoflurano administrado supera el ajuste, pero la presión parcial alveolar y, por tanto, el efecto clínico siguen siendo los mismos. [[K1 s. 433]] A gran altitud, un porcentaje mayor corresponde a una fracción mayor de una presión total menor. [[K1 s. 433]]',
  },
};
function D87_aciklamalar(sekil) {
  return Object.values(D87_OKUMA[sekil]).map(metin => `<p>${metin}</p>`).join('');
}

const D87_NAV = [
  ['basinc','Presión y oxígeno'], ['solunum','Ventilación'], ['dolasim','Circulación'],
  ['kan','Sangre y calor'], ['hastalik','Enfermedad aguda'], ['anestezi','Equipo de anestesia'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/fizyoloji/87'] = {
  grup:'dersler', eyebrow:'Fisiología · Parte 11 · Capítulo 87', baslik:'Altitud',
  lede:'En altitud también respiramos aire con un 21% de oxígeno, pero, al descender la presión barométrica, llega menos oxígeno a los tejidos. [[K1 s. 431]]',
  html:`
<nav class="wrap ders-nav" aria-label="En este capítulo">${D87_NAV.map(([id,ad],i) => `<button type="button" data-scroll="d87-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="d87-basinc">
<h2>El mismo porcentaje de oxígeno, una presión de oxígeno menor</h2>
<p class="intro">Al ascender, la presión barométrica (P<sub>B</sub>) desciende de forma exponencial y disminuye la presión que corresponde al oxígeno en el alvéolo. [[K1 s. 431]]</p>
<div class="viz"><div class="viz-head"><h3>Del aire inspirado al tejido</h3></div><div data-viz="f87_basinc"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('basinc')}</div><p class="viz-foot">Comparación esquemática y cualitativa de presiones. [[K1 s. 431]]</p></div>
<p class="f87-denklem">P<sub>A</sub>O₂ = F<sub>i</sub>O₂ × (P<sub>B</sub> − P<sub>H₂O</sub>) − P<sub>a</sub>CO₂/R [[K1 s. 431]]</p>
<p>En la ecuación del gas alveolar, reste primero la presión del vapor de agua. [[K1 s. 431]] A 37 °C, este valor es de 6,3 kPa en ambas altitudes. [[K1 s. 431]] Si multiplica la presión restante por la fracción inspirada de O₂ y resta el cociente entre la presión arterial de CO₂ y R, obtiene la presión alveolar de O₂. [[K1 s. 431]]</p>
<div class="cols"><div class="card"><h3>¿Qué se considera gran altitud?</h3><p>No hay una definición unánime de gran altitud; el criterio más utilizado es superar los 2500 m sobre el nivel del mar. [[K1 s. 431]] En la mayoría de las personas, la aclimatación se hace evidente a esta altura, y unos 100 millones de personas viven por encima de este límite. [[K1 s. 431]]</p><p>La altitud extrema es la que supera los 6000 m (el Everest tiene 8848 m). [[K1 s. 431]] Aquí la aclimatación basta para una estancia breve, pero no para un asentamiento permanente. [[K1 s. 431]]</p></div>
<div class="card"><h3>Cambios que acompañan a la presión</h3><ul><li>Por cada 150 m de ascenso, la temperatura ambiente desciende 1 °C. [[K1 s. 431]]</li><li>Cuando disminuye la humedad relativa, aumenta la pérdida de líquido por evaporación desde la piel y las vías respiratorias. [[K1 s. 431]]</li><li>Al haber menos nubes, aumenta la radiación solar. [[K1 s. 431]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-solunum">
<h2>¿Por qué la respuesta respiratoria primero se acelera y después se frena?</h2>
<p class="intro">La hiperventilación compensa en parte el descenso de la presión arterial de O₂, pero la alcalosis respiratoria que provoca limita el aumento de la ventilación. [[K1 s. 431–432]]</p>
<div class="viz"><div class="viz-head"><h3>Del estímulo del oxígeno al freno ventilatorio</h3></div><div data-viz="f87_solunum"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('solunum')}</div><p class="viz-foot">Retroalimentación esquemática y cualitativa. [[K1 s. 431–432]]</p></div>
<p>Según K1, la ausencia de una respuesta clara de aclimatación en adultos sanos por debajo de 2500 m se debe muy probablemente a que la PaO₂ se mantiene por encima del umbral de los quimiorreceptores periféricos (unos 8 kPa). [[K1 s. 431]] En la aclimatación a la altitud trabajan conjuntamente las respuestas respiratoria, circulatoria, sanguínea y renal. [[K1 s. 431]]</p>
<div class="cols"><div class="card"><h3>¿Cuándo se afloja el freno?</h3><p>En la aclimatación crónica, la corrección del pH por el riñón permite que la ventilación aumente aún más. [[K1 s. 431]] La explicación clásica atribuía la liberación del freno en los días siguientes a que la eliminación de bicarbonato corregía en parte la alcalemia. [[K1 s. 432]]</p><p>Sin embargo, el freno se atenúa antes de que comience la eliminación renal de bicarbonato. [[K1 s. 432]] Podría tratarse de una respuesta central más rápida. [[K1 s. 432]] La disminución de bicarbonato en el líquido cefalorraquídeo es una explicación posible, pero no se conoce bien el mecanismo. [[K1 s. 432]]</p></div>
<div class="card"><h3>Paso del alvéolo a la sangre</h3><p>En altitud, la transferencia de O₂ puede estar limitada por la difusión. [[K1 s. 432]] Durante el ejercicio se acorta el tiempo de tránsito de la sangre por el capilar pulmonar. [[K1 s. 432]] En el edema pulmonar de gran altitud (HAPE), el líquido intersticial engrosa la barrera alvéolo-capilar. [[K1 s. 432]]</p><p>En la figura ha visto cómo la ventilación sostiene la presión de oxígeno en el alvéolo. [[K1 s. 431]] Para el paso del oxígeno a la sangre, piense en dos limitaciones distintas: en el ejercicio disminuye el tiempo disponible para el paso, y en el edema aumenta la distancia que debe recorrerse. [[K1 s. 432]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-dolasim">
<h2>Dos consecuencias distintas en la circulación</h2>
<p class="intro">Mientras el aumento de la frecuencia cardiaca mantiene el gasto sistémico, la constricción arteriolar generalizada en el pulmón eleva la presión pulmonar. [[K1 s. 432]]</p>
<div class="viz"><div class="viz-head"><h3>Del volumen sistólico al gasto cardiaco, de la arteriola al edema</h3></div><div data-viz="f87_dolasim"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('dolasim')}</div><p class="viz-foot">Vías circulatorias esquemáticas y cualitativas. [[K1 s. 432]]</p></div>
<div class="cols"><div class="card"><h3>¿Por qué disminuye un 20% el volumen plasmático? [[K1 s. 432]]</h3><ul><li>K1 explica la diuresis por presión mediante el aumento de la perfusión renal asociado a una mayor actividad simpática. [[K1 s. 432]]</li><li>La hiperventilación y la baja humedad aumentan la pérdida de líquido. [[K1 s. 432]]</li><li>La anorexia reduce la ingesta oral de líquido. [[K1 s. 432]]</li></ul></div>
<div class="card"><h3>Distribución de la hipoxia</h3><p>En la hipoxia regional, como en la neumonía lobar, la vasoconstricción pulmonar hipóxica (VPH) mejora la concordancia entre ventilación y perfusión. [[K1 s. 432]] En altitud, como la baja presión alveolar de O₂ se extiende a todo el pulmón, la misma respuesta puede resultar perjudicial. [[K1 s. 432]] </p><p>En la vía pulmonar de la figura, distinga las dos consecuencias del mismo aumento de presión. El aumento de presión en el capilar puede causar acumulación de líquido en el pulmón, mientras que la consecuencia cardiaca de la hipertensión pulmonar súbita puede ser insuficiencia cardiaca derecha en personas predispuestas. [[K1 s. 432]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-kan">
<h2>¿Dónde retiene la hemoglobina el oxígeno y dónde lo libera?</h2>
<p class="intro">Gracias a la forma sigmoidea de la curva de disociación de la oxihemoglobina, en una persona sana la saturación arterial de O₂ se mantiene por encima del 90% hasta los 3000 m. [[K1 s. 432]]</p>
<div class="viz"><div class="viz-head"><h3>La posición de la curva a mayor altitud</h3></div><div data-viz="f87_egri"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('egri')}</div><p class="viz-foot">Curvas esquemáticas y cualitativas. La línea discontinua es la referencia a nivel del mar. [[K1 s. 432]]</p></div>
<ul class="iskelet"><li><b>Hematocrito y carga de trabajo.</b> Al principio, la disminución del volumen plasmático eleva el hematocrito. [[K1 s. 432]] En la aclimatación crónica, el hematocrito puede alcanzar 0,6. [[K1 s. 432]] A medida que la sangre se espesa, aumenta el trabajo que realiza el ventrículo izquierdo para hacerla circular. [[K1 s. 432]]</li>
<li><b>Masa eritrocitaria.</b> Si la hipoxemia persiste, en las horas siguientes al ascenso el riñón aumenta la secreción de eritropoyetina. [[K1 s. 432]] Se estimula la producción de eritrocitos en la médula ósea y, con el tiempo, la capacidad de transporte de O₂ de la sangre se aproxima a la normal. [[K1 s. 432]] Lo que comienza en horas es la respuesta hormonal del riñón; el aumento de la masa eritrocitaria circulante requiere tiempo. [[K1 s. 432]]</li>
<li><b>Trombosis.</b> La viscosidad aumentada por el hematocrito elevado y la activación plaquetaria desencadenada por la hipoxemia elevan conjuntamente el riesgo de episodios trombóticos. [[K1 s. 432]]</li></ul>
<div class="cols"><div class="card"><h3>Conservar el calor en el frío</h3><p>Con un frío prolongado, los vasos periféricos se contraen, disminuye la sudoración y la persona puede reducir la pérdida de calor vistiéndose con más abrigo. [[K1 s. 432–433]]</p></div><div class="card"><h3>El coste en O₂ de producir calor</h3><p>El aumento de la tasa metabólica basal, los temblores musculares y, en los lactantes, el aumento de la actividad de la grasa parda producen calor. [[K1 s. 433]] Cada una de estas vías aumenta el consumo de O₂ durante la hipoxemia relativa. [[K1 s. 433]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-hastalik">
<h2>Tres cuadros clínicos tras un ascenso rápido</h2>
<p class="intro">La enfermedad aguda de gran altitud se desarrolla cuando una persona no aclimatada asciende demasiado rápido. [[K1 s. 433]]</p>
<div class="viz"><div class="viz-head"><h3>Siga el patrón de síntomas</h3></div><div data-viz="f87_hastalik"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('hastalik')}</div><p class="viz-foot">Comparación clínica esquemática y cualitativa. [[K1 s. 433]]</p></div>
<p>La velocidad de aclimatación varía de una persona a otra, y quienes se aclimatan despacio son más propensos a enfermar. [[K1 s. 433]] El mal agudo de montaña (AMS) es un síndrome neurológico. [[K1 s. 433]] El edema cerebral de gran altitud (HACE) es el extremo grave del mismo espectro, y se desconoce su mecanismo de desarrollo. [[K1 s. 433]]</p>
<p>Se cree que el HAPE se debe a la alteración de las fuerzas de Starling en el alvéolo tras la VPH. [[K1 s. 433]] De los tres cuadros, el HAPE es el más grave y la mayoría de las muertes se deben a él. [[K1 s. 433]]</p>
<div class="card"><h3>Tratamiento definitivo y medidas que ganan tiempo</h3><p>El único tratamiento definitivo de las enfermedades agudas de altitud es descender a una altitud menor. [[K1 s. 433]]</p><ul><li>El O₂ suplementario es la medida que eleva más rápido la presión alveolar de O₂ y contrarresta los efectos más nocivos de la altitud. [[K1 s. 433]] En la ecuación, el término que modifica el oxígeno suplementario es la fracción inspirada de O₂. [[K1 s. 431]]</li><li>La cámara hiperbárica imita el descenso al reducir la altitud efectiva a la que se expone la persona. [[K1 s. 433]] La bolsa de Gamow es un ejemplo portátil. [[K1 s. 433]]</li><li>Entre las opciones farmacológicas se encuentran la acetazolamida, la dexametasona y el nifedipino. [[K1 s. 433]]</li></ul></div>
</section>
<section class="wrap blk ders-sec" id="d87-anestezi">
<h2>Interpretar el equipo de anestesia en altitud</h2>
<p class="intro">En altitud extrema se evita la anestesia general, pero muchos hospitales funcionan a 2000–3000 m y, al riesgo de hipoxemia, se suman cambios relacionados con el equipo. [[K1 s. 433]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué cambia con el isoflurano ajustado al 1%? [[K1 s. 433]]</h3></div><div data-viz="f87_vapor"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('vapor')}</div><p class="viz-foot">Comparación esquemática y cualitativa, con vaporizador de plenum calibrado a nivel del mar. [[K1 s. 433]]</p></div>
<p>Como la presión de vapor saturado del agente volátil es independiente de la presión barométrica, la presión parcial del agente en el vaporizador de plenum no cambia con la altitud. [[K1 s. 433]] Lo que determina el efecto clínico es también la presión parcial del agente en el alvéolo. [[K1 s. 433]]</p>
<ul class="iskelet"><li><b>Caudalímetro.</b> El caudalímetro de orificio variable calibrado a nivel del mar indica un flujo volumétrico menor que el real cuando disminuye la densidad del gas. [[K1 s. 433]] Desde el punto de vista clínico, lo que importa es el número de moléculas administradas (por ejemplo, de O₂), por lo que el caudalímetro puede usarse de forma habitual. [[K1 s. 433]]</li>
<li><b>Mascarilla Venturi.</b> Proporciona en altitud un porcentaje de O₂ algo mayor que a nivel del mar. [[K1 s. 433]]</li>
<li><b>Manguito del dispositivo de vía aérea.</b> Ante cambios rápidos de altitud, como en el transporte aéreo de un paciente crítico, la presión del manguito del tubo endotraqueal o de la mascarilla laríngea puede aumentar de forma notable. [[K1 s. 433]] El aumento no controlado de la presión puede causar lesión isquémica de la mucosa traqueal o faríngea. [[K1 s. 433]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="d87-p1"><h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa y compare después su razonamiento con la explicación.</p>
<div class="viz"><div data-viz="mtf" data-q="fiz87-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fiz87-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fiz87-3"></div></div></section>
<section class="wrap blk ders-sec" id="d87-p2"><h2>Part II · SOE 1</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>¿Cómo cambia el transporte de oxígeno del alvéolo al tejido cuando se asciende a gran altitud? Explique la respuesta aguda y la aclimatación que se desarrolla con el tiempo.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Con la FiO₂ constante, la P<sub>B</sub> desciende y, por ello, disminuyen las presiones alveolar y arterial de O₂. [[K1 s. 431]]</li>
<li>Los quimiorreceptores periféricos aumentan la ventilación, y el descenso de la PaCO₂ corrige en parte la presión alveolar de O₂. [[K1 s. 431]]</li>
<li>La hipocapnia y la alcalosis limitan esta respuesta, pero el freno puede atenuarse antes de la eliminación renal de bicarbonato. [[K1 s. 432]]</li>
<li>La taquicardia compensa la disminución del volumen sistólico, mientras que la VPH generalizada provoca hipertensión pulmonar. [[K1 s. 432]]</li>
<li>La alcalosis facilita la carga de O₂ en el pulmón y, después, el aumento de 2,3-DPG facilita su liberación en el tejido. [[K1 s. 432]]</li>
<li>La masa eritrocitaria, aumentada por el estímulo de la eritropoyetina, aproxima la capacidad de transporte de O₂ a la normal. [[K1 s. 432]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje la curva de la oxihemoglobina y señale el desplazamiento a la izquierda en la alcalosis y el retorno de la P₅₀ a su posición a nivel del mar con el aumento de 2,3-DPG. [[K1 s. 432]]</div><div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el ejercicio puede limitar la difusión? [[K1 s. 432]] ¿Qué hallazgos diferencian el HACE del AMS? [[K1 s. 433]] ¿Cómo se conserva el efecto clínico cuando aumenta el porcentaje administrado con un vaporizador de plenum? [[K1 s. 433]]</div></div></section>
<section class="wrap blk ders-sec" id="d87-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Como la presión del vapor de agua se mantiene constante, a gran altitud representa una proporción mayor de la presión total. [[K1 s. 431]]</li>
<li>El aumento de la ventilación sostiene la PaO₂, y la hipocapnia y la alcalosis limitan ese aumento. [[K1 s. 431–432]]</li>
<li>Aunque el gasto cardiaco puede mantenerse, el aumento de la presión capilar pulmonar puede favorecer la aparición de edema. [[K1 s. 432]]</li>
<li>El 2,3-DPG modifica la posición de la curva y la eritropoyetina, la producción de eritrocitos. [[K1 s. 432]]</li>
<li>En las enfermedades agudas de altitud, el O₂ suplementario y el tratamiento hiperbárico ganan tiempo, y el descenso es el tratamiento definitivo. [[K1 s. 433]]</li>
<li>En el vaporizador de plenum, la presión parcial alveolar determina el efecto clínico. [[K1 s. 433]]</li></ul>
<div data-viz="tamam" data-bolum="87"></div><nav class="ders-gec" aria-label="Entre capítulos"><a href="#/dersler/fizyoloji/86">← Capítulo 86 · Fisiología de la obesidad</a><a href="#/dersler/fizyoloji/88">Siguiente: Capítulo 88 · Buceo →</a></nav></section>`
};
