/* Fizyoloji Bölüm 13 · Spirometri (K1 İngilizce baskı s. 56–62).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz13.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz13-1'] = {
  no: 1, kok: 'Espirometría forzada y variables medidas con el espirómetro:', kagit: 'Paper A · fisiología, Capítulo 13', kaynak: '[[K1 s. 56–57]]',
  onermeler: [
    { t: 'El neumotacógrafo es un espirómetro que detecta volumen.', d: false, n: 'Falso. El neumotacógrafo es un espirómetro que detecta flujo y es fácil de transportar; un ejemplo de aparato que detecta volumen es el vitalógrafo, que funciona con un sistema de fuelle. [[K1 s. 56]]' },
    { t: 'El VEF₁ y la CVF se comparan con valores esperados basados en individuos sanos emparejados por edad, sexo, talla y origen étnico.', d: true, n: 'Verdadero. Ambos parámetros se miden y se comparan con los valores «esperados»; el cociente VEF₁/CVF, en cambio, se calcula a partir de ellos. [[K1 s. 56]]' },
    { t: 'La capacidad residual funcional puede medirse directamente con una espirometría simple.', d: false, n: 'Falso. La CRF incluye el volumen residual; el volumen residual es el gas que queda en el pulmón tras una espiración completa y nunca pasa por el espirómetro. Por eso el VR, la CRF y la CPT no pueden medirse con espirometría; la CRF se calcula por dilución de gas, pletismografía corporal o lavado de N₂. [[K1 s. 52, 56]]' },
    { t: 'El flujo espiratorio máximo corresponde a la pendiente inicial de la curva volumen–tiempo de la espiración forzada.', d: true, n: 'Verdadero. El flujo es el volumen por unidad de tiempo; es decir, la pendiente de la curva volumen–tiempo da el flujo, y el flujo más alto es la pendiente de la curva al inicio. En la práctica, el PEF se mide sobre todo con un medidor de flujo máximo aparte. [[K1 s. 56–57]]' },
    { t: 'En un paciente con CVF baja, que el VEF₁ también sea bajo no indica por sí solo una enfermedad obstructiva.', d: true, n: 'Verdadero. Si la CVF es pequeña, también hay poco gas que expulsar y por eso el VEF₁ desciende. El cociente VEF₁/CVF sirve para poner de manifiesto esta diferencia relativa. [[K1 s. 56]]' },
  ],
};
VERI.sorular['fiz13-2'] = {
  no: 2, kok: 'Espirometría forzada en la enfermedad pulmonar obstructiva y restrictiva:', kagit: 'Paper A · fisiología, Capítulo 13', kaynak: '[[K1 s. 57]]',
  onermeler: [
    { t: 'Según los criterios diagnósticos del libro, en la enfermedad obstructiva de la vía aérea el VEF₁ es inferior al 80% del valor esperado y el cociente VEF₁/CVF es inferior a 0,7.', d: true, n: 'Verdadero. Deben cumplirse ambos criterios; la gravedad de la enfermedad se gradúa según la proporción del VEF₁ respecto al valor esperado. [[K1 s. 57]]' },
    { t: 'En la enfermedad pulmonar restrictiva, el cociente VEF₁/CVF suele descender por debajo de 0,7.', d: false, n: 'Falso. En la enfermedad restrictiva el VEF₁ y la CVF disminuyen a la vez y el cociente se mantiene por encima de 0,7: es normal o elevado. El cociente elevado se debe al aumento del retroceso elástico del pulmón rígido (Nota del Atlas). [[K1 s. 57]]' },
    { t: 'Un aumento de 400 mL del VEF₁ a los 15 minutos de administrar un broncodilatador se considera un signo de reversibilidad significativa y sugiere asma.', d: true, n: 'Verdadero. La espirometría forzada se realiza antes del broncodilatador y 15 minutos después; el libro considera una mejoría de 400 mL como reversibilidad significativa y un hallazgo a favor de asma. [[K1 s. 57]]' },
    { t: 'Una variación del PEF superior al 20% a lo largo del día sugiere EPOC.', d: false, n: 'Falso. Una variabilidad diurna superior al 20% sugiere asma. El PEF se usa sobre todo para comparar la función respiratoria basal del paciente con la que presenta durante una exacerbación. [[K1 s. 57]]' },
    { t: 'La distinción entre asma y EPOC se basa únicamente en el cociente VEF₁/CVF.', d: false, n: 'Falso. El cociente está disminuido en ambas enfermedades. La distinción se basa en la anamnesis y en si la obstrucción revierte con broncodilatador; el cuadro con reversibilidad parcial que reúne rasgos de ambas se denomina síndrome de solapamiento asma–EPOC (ACOS). [[K1 s. 57]]' },
  ],
};
VERI.sorular['fiz13-3'] = {
  no: 3, kok: 'Curvas y bucles flujo–volumen:', kagit: 'Paper A · fisiología, Capítulo 13', kaynak: '[[K1 s. 58–61]]',
  onermeler: [
    { t: 'La parte de la curva flujo–volumen espiratoria que va desde el inicio hasta el PEF es independiente del esfuerzo.', d: false, n: 'Falso. Esta parte depende del esfuerzo: cuanto mayor es la presión intrapleural positiva generada por los músculos espiratorios, mayores son el PEF y el VEF₁. Lo independiente del esfuerzo es la parte descendente posterior, limitada por la compresión dinámica de la vía aérea. [[K1 s. 58–59]]' },
    { t: 'La obstrucción de la vía aérea pequeña aplana de forma marcada la parte inspiratoria del bucle flujo–volumen.', d: false, n: 'Falso. En la obstrucción de la vía aérea pequeña la inspiración se afecta relativamente poco; lo que cambia es la parte espiratoria (el PEF disminuye, la parte independiente del esfuerzo se vuelve cóncava y el atrapamiento aéreo puede aumentar el volumen residual). [[K1 s. 60]]' },
    { t: 'En la obstrucción extratorácica variable (p. ej., parálisis de las cuerdas vocales), la curva flujo–volumen inspiratoria se aplana mientras que la espiratoria no se afecta.', d: true, n: 'Verdadero. En la inspiración, la presión subatmosférica en la tráquea atrae la lesión hacia dentro y limita el flujo inspiratorio; en la espiración, la presión positiva de la vía aérea empuja la lesión hacia fuera. [[K1 s. 60–61]]' },
    { t: 'En la obstrucción intratorácica variable, la curva flujo–volumen espiratoria se aplana durante la espiración forzada.', d: true, n: 'Verdadero. En la espiración forzada la presión intrapleural positiva produce compresión dinámica de la vía aérea, que la lesión agrava; el flujo queda limitado y es independiente del esfuerzo. En la inspiración la presión pleural negativa abre la vía aérea, por lo que el flujo inspiratorio no se afecta. [[K1 s. 61]]' },
    { t: 'En el bucle flujo–volumen, el final de la espiración en la respiración tranquila corresponde al volumen residual.', d: false, n: 'Falso. El punto donde termina la espiración corriente es la CRF en el eje x. El volumen residual es el extremo derecho del bucle, alcanzado al final de la espiración forzada. [[K1 s. 60]]' },
  ],
};

const D13_NAV = [
  ['d13-sft', 'PFR y espirometría'], ['d13-zorlu', 'Espirometría forzada'], ['d13-gbs', 'Clínica: SGB'],
  ['d13-akim', 'Curva flujo–volumen'], ['d13-bicim', 'Compresión dinámica'], ['d13-halka', 'Bucle flujo–volumen'],
  ['d13-stridor', 'Clínica: estridor'], ['d13-rezeksiyon', 'Clínica: resección'],
  ['d13-p1', 'Part I'], ['d13-p2', 'Part II'], ['d13-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/13'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 13', baslik: 'Espirometría',
  lede: 'A partir del registro de una espiración forzada se leen el VEF₁, la CVF y el PEF y se distingue el patrón obstructivo del restrictivo; la forma del bucle flujo–volumen indica además el lugar de la obstrucción de la vía aérea. Este capítulo explica también la compresión dinámica de la vía aérea, que explica la forma de la curva, y tres aplicaciones clínicas (síndrome de Guillain–Barré, estridor, resección pulmonar). [[K1 s. 56–62]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D13_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d13-sft">
  <h2>Pruebas de función respiratoria: ¿para qué se realizan, qué aparato se utiliza y qué miden?</h2>
  <p class="intro">Las pruebas de función respiratoria (PFR) expresan en cifras la fisiología respiratoria de cada paciente; sus herramientas básicas son los espirómetros. [[K1 s. 56]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Mapa de las PFR: qué exploran, para qué se hacen y qué miden</h3></div>
    <div data-viz="f13_sft"></div>
    <p class="viz-cap">Léalo de arriba abajo: los cuatro componentes pulmonares explorados, los tres usos clínicos, los dos tipos de espirómetro y los tres grupos de medidas; la parte rayada de la barra de volúmenes estáticos no es visible para el espirómetro. [[K1 s. 52, 56]]</p>
  </div>
  <div class="blk-body">
    <p>Una serie de pruebas y maniobras explora por separado las vías aéreas grandes y pequeñas, los alvéolos, el lecho vascular pulmonar y los músculos respiratorios. Tienen tres usos clínicos: diagnosticar, graduar la gravedad de la enfermedad para orientar el tratamiento farmacológico y estimar el riesgo quirúrgico, sobre todo en cirugía torácica. Los espirómetros se dividen en los que detectan volumen (p. ej., el vitalógrafo con sistema de fuelle) y los que detectan flujo (p. ej., el neumotacógrafo, mucho más fácil de transportar). [[K1 s. 56]]</p>
    <p>Para medir los volúmenes estáticos, el paciente respira a través del espirómetro, primero a volumen corriente y después con maniobras de capacidad vital. Así se miden todos los volúmenes y capacidades salvo el volumen residual (VR), la capacidad residual funcional (CRF) y la capacidad pulmonar total (CPT): el VR nunca se expulsa, y la CRF y la CPT, que lo incluyen, tampoco son visibles para el espirómetro (Capítulo 12). [[K1 s. 52, 56]]</p>
    <p>Las medidas dinámicas dependen de la velocidad del flujo de aire, es decir, del volumen por unidad de tiempo: VEF₁, CVF, PEF, la curva flujo–volumen espiratoria y los bucles flujo–volumen. Las pruebas especiales son métodos distintos: la capacidad de difusión mide la difusión alveolar (Capítulo 10); la dilución de gas y el lavado de N₂ calculan la CRF (Capítulo 12). [[K1 s. 56]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d13-zorlu">
  <h2>Espirometría forzada: VEF₁, CVF, PEF y diagnóstico</h2>
  <p class="intro">El registro volumen–tiempo de una única espiración, hecha tras una inspiración completa, lo más fuerte y rápido posible y hasta vaciar los pulmones, distingue la enfermedad obstructiva de la restrictiva. [[K1 s. 56–57]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Espiración forzada: curva volumen–tiempo e interpretación</h3></div>
    <div data-viz="f13_zorlu"></div>
    <p class="viz-cap"><b>Normal.</b> El pulmón sano expulsa en el primer segundo cerca de cuatro quintas partes de la CVF: CVF ≈ 5 L, VEF₁ ≈ 4 L, VEF₁/CVF = 0,8. La pendiente inicial de la curva es el PEF. Seleccione un ejemplo de paciente y vuelva a trazar el registro con «Soplar». [[K1 s. 56–57]]</p>
    <p class="viz-foot">Los valores normales proceden de la Figura 13.1 del libro [[K1 s. 57]]; los criterios diagnósticos, los grados de gravedad y el umbral de 400 mL proceden del libro [[K1 s. 57]]. Las cifras de los ejemplos de asma, EPOC y enfermedad restrictiva son esquemáticas; la curva se dibuja con un vaciado monoexponencial.</p>
  </div>
  <div class="blk-body">
    <p>La espirometría forzada es una prueba sencilla a pie de cama. Los dos valores medidos, el VEF₁ (volumen expulsado en el primer segundo) y la CVF (volumen total expulsado), se comparan con valores «esperados» procedentes de individuos sanos emparejados por edad, sexo, talla y origen étnico. Un cociente VEF₁/CVF calculado inferior a 0,7 es anormal. El cociente muestra la diferencia relativa: en un paciente con CVF pequeña, el VEF₁ también es bajo solo porque hay poco gas que expulsar; esto por sí solo no significa obstrucción. [[K1 s. 56]]</p>
    <p>Como el flujo es el volumen por unidad de tiempo, la pendiente inicial de la curva es el PEF; pero el PEF suele medirse con un aparato aparte, el medidor de flujo máximo. [[K1 s. 56–57]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Criterio</th><th>Obstructivo<br><span class="small muted">asma, EPOC</span></th><th>Restrictivo<br><span class="small muted">fibrosis pulmonar, cifoescoliosis, debilidad de los músculos respiratorios</span></th></tr></thead>
      <tbody>
        <tr><th>VEF₁</th><td>&lt; 80% del esperado</td><td>&lt; 80% del esperado</td></tr>
        <tr><th>CVF</th><td>no es criterio</td><td>&lt; 80% del esperado</td></tr>
        <tr><th>VEF₁/CVF</th><td>&lt; 0,7</td><td>&gt; 0,7: «normal», incluso «elevado». Según el libro, el VEF₁ aumenta al disminuir la distensibilidad (compliancia) pulmonar [[K1 s. 57]]</td></tr>
        <tr><th>Gravedad (VEF₁)</th><td>leve 50–79% · moderada 30–49% · grave &lt; 30% [[K1 s. 57]]</td><td>–</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>Una variación del PEF superior al 20% a lo largo del día sugiere asma, pero el PEF sirve sobre todo para comparar la función respiratoria basal del paciente con la que presenta durante una exacerbación. La distinción asma–EPOC se basa en la anamnesis y en la reversibilidad: la espirometría se hace antes del broncodilatador y 15 minutos después; una mejoría del VEF₁ de 400 mL indica una reversibilidad significativa y sugiere asma. [[K1 s. 57]]</p>
    <p>En algunos pacientes, la mayoría de más de 40 años, la obstrucción crónica solo parcialmente reversible coexiste con rasgos de asma y de EPOC: es el síndrome de solapamiento asma–EPOC (ACOS). Puede ser un estado intermedio en el espectro que va del asma a la EPOC. [[K1 s. 57]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas · dos expresiones del libro.</b> El libro escribe el primero de los criterios restrictivos como «CVF₁ &lt; 80%»; como la CVF aparece aparte en la fila siguiente, lo que se quiere decir es VEF₁ &lt; 80%. Del mismo modo, «VEF₁ aumentado» no es un valor absoluto, sino la proporción del VEF₁ dentro de una CVF reducida: como el retroceso elástico del pulmón rígido y la tracción radial que mantiene abiertas las vías aéreas son elevados, la mayor parte de la pequeña capacidad vital se expulsa en el primer segundo.</div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas · guías actuales.</b> Los grados de gravedad del libro están anticuados: en la EPOC, la GOLD considera, en pacientes con VEF₁/CVF &lt; 0,7 tras el broncodilatador, un VEF₁ ≥ 80% como leve, 50–79% como moderado, 30–49% como grave y &lt; 30% como muy grave. La ATS/ERS, por su parte, propone el límite inferior de la normalidad (LIN) según la edad en lugar del 0,7 fijo y define la respuesta broncodilatadora significativa por debajo de 400 mL (2005: ≥ 12% y 200 mL; 2022: &gt; 10% del valor esperado).</div>
</section>

<section class="wrap blk ders-sec" id="d13-gbs">
  <h2>Importancia clínica: síndrome de Guillain–Barré</h2>
  <p class="intro">En el síndrome de Guillain–Barré (SGB), la medición seriada de la CVF sirve para identificar al paciente que necesitará soporte respiratorio antes de que aparezca la insuficiencia respiratoria. [[K1 s. 57–58]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Seguimiento seriado de la CVF en el SGB</h3></div>
    <div data-viz="f13_gbs"></div>
    <p class="viz-cap"><b>Medición basal.</b> El seguimiento se hace respecto al primer valor de CVF. Las mediciones se repiten al principio al menos cada 6 h; se vigilan dos umbrales a la vez: 20 mL/kg y una disminución del 30% respecto al valor basal. Avance 6 h con «Siguiente medición». [[K1 s. 58]]</p>
    <p class="viz-foot">Los umbrales y la frecuencia de medición proceden del libro [[K1 s. 58]]. La caída de la CVF con el tiempo es esquemática; la CVF basal predeterminada es la capacidad vital típica de un adulto de 70 kg (4,5 L) [[K1 s. 50]].</p>
  </div>
  <div class="blk-body">
    <p>El SGB es el nombre de un grupo de polineuropatías agudas que causan alteración de la función motora, sensitiva y autónoma. Su variante más frecuente es la polineuropatía desmielinizante inflamatoria aguda (PDIA): un ataque autoinmune contra las células de Schwann, que forman la mielina que rodea el axón del nervio periférico, y se presenta clásicamente con parálisis motora ascendente. [[K1 s. 57]]</p>
    <p>Cerca del 25% de los pacientes necesita soporte respiratorio por debilidad de los músculos respiratorios o por neumonía secundaria a la incapacidad de expulsar las secreciones; se prefiere la ventilación invasiva a la no invasiva porque permite eliminar las secreciones. La debilidad bulbar y la tos débil hacen pensar en la necesidad de intubación. Muchos de los criterios de intubación establecidos se basan en la espirometría; el más usado es el seguimiento seriado de la CVF de la figura: se considera la intubación si la CVF desciende por debajo de 20 mL/kg o cae más del 30% respecto al valor basal. [[K1 s. 57–58]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d13-akim">
  <h2>Curva flujo–volumen espiratoria</h2>
  <p class="intro">Al representar el flujo de la espiración forzada frente al volumen expulsado se obtiene la curva flujo–volumen espiratoria; la curva aporta información diagnóstica adicional al registro volumen–tiempo. [[K1 s. 58]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Curva flujo–volumen: ¿hasta dónde sirve el esfuerzo?</h3></div>
    <div data-viz="f13_akim"></div>
    <p class="viz-cap"><b>Normal, esfuerzo máximo.</b> El flujo sube rápidamente hasta un pico en el PEF (≈ 8 L/s) y después disminuye de forma lineal hasta el volumen residual. Reduzca el esfuerzo: el pico baja y llega más tarde, pero la rama descendente de la curva se sitúa sobre la misma línea. La rama descendente es independiente del esfuerzo. [[K1 s. 58–59]]</p>
    <p class="viz-foot">El PEF normal ≈ 8 L/s y la CV ≈ 5 L proceden de los ejemplos del libro [[K1 s. 57, 59]]; las curvas patológicas y las de esfuerzo son esquemáticas.</p>
  </div>
  <div class="blk-body">
    <p>En la curva normal, la parte hasta el pico depende del esfuerzo; el descenso regular posterior, que dura hasta que se expulsa todo el aire, es independiente del esfuerzo porque está limitado por la compresión dinámica de la vía aérea. [[K1 s. 58]]</p>
    <p>En la enfermedad obstructiva aumenta la resistencia de la vía aérea pequeña y el flujo disminuye: el PEF baja, la parte independiente del esfuerzo deja de ser lineal y se vuelve cóncava, y en la espiración completa el atrapamiento aéreo aumenta el volumen residual. Tanto la concavidad como el atrapamiento aéreo aumentan con la gravedad. [[K1 s. 58–59]]</p>
    <p>En la enfermedad restrictiva la CPT disminuye de forma característica. Como la debilidad de los músculos respiratorios reduce el esfuerzo espiratorio máximo, el PEF puede disminuir; la parte independiente del esfuerzo sigue siendo lineal y el volumen residual se conserva relativamente. [[K1 s. 59]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d13-bicim">
  <h2>¿Por qué tiene la curva esta forma? Compresión dinámica de la vía aérea</h2>
  <p class="intro">La forma de la curva se explica por el cambio del radio de la vía aérea con el volumen pulmonar; el libro señala que esta es una explicación simplificada y que la explicación completa se basa en la hipótesis del «punto de igual presión». [[K1 s. 59]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Compresión dinámica de la vía aérea, paso a paso</h3></div>
    <div data-viz="f13_dinamik"></div>
    <p class="viz-cap"><b>1 · Final de la inspiración.</b> No hay flujo: la presión alveolar es 0 y la presión intrapleural es −10. La vía aérea está abierta porque su interior está a mayor presión que su entorno. [[K1 s. 60]]</p>
    <p class="viz-foot">Las presiones proceden de la Figura 13.4 esquemática del libro; en la figura no se escribe la unidad, aquí se leen en cmH₂O [[K1 s. 60]]. En el tercer paso se toma PA = +35 para mostrar la disminución del retroceso elástico (en el libro, +40); el cuarto paso es un añadido ajeno al libro, véase la nota siguiente.</p>
  </div>
  <div class="blk-body">
    <p>Al comienzo de la espiración forzada el volumen pulmonar es alto: el parénquima está tenso, el radio de la vía aérea alcanza su valor máximo y, según la ecuación de Hagen–Poiseuille (Capítulo 21; en el libro, «Hagan»), una vía aérea ancha permite un flujo mucho mayor. La elevada presión intrapleural (Ppl) generada por los músculos espiratorios eleva la presión alveolar (PA). En esta fase el flujo depende del esfuerzo: cuanto mayor es la Ppl positiva, mayores son el PEF y el VEF₁. [[K1 s. 59]]</p>
    <p>A medida que el volumen disminuye, el parénquima se relaja y el radio se reduce, mientras que la Ppl sigue siendo alta. Las vías aéreas más pequeñas, sin soporte cartilaginoso, quedan aplastadas por esta presión: es la compresión dinámica de la vía aérea. La resistencia aumenta y el flujo cae; el flujo ya es independiente del esfuerzo, depende del volumen pulmonar y disminuye linealmente al acercarse al volumen residual. [[K1 s. 59–60]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas · punto de igual presión.</b> La presión dentro de la vía aérea disminuye por fricción desde el alvéolo (PA = Ppl + Pel, donde Pel es la presión de retroceso elástico) hacia la boca y en un punto se iguala a la Ppl; en el lado bucal de este punto la presión transmural se invierte y la vía aérea se comprime. Como el esfuerzo aumenta la Ppl y la PA en la misma medida, la diferencia que impulsa el flujo sigue siendo la Pel y el flujo no cambia; al disminuir el volumen, la Pel se reduce, el punto se desplaza hacia vías aéreas más pequeñas y el flujo cae.</div>
</section>

<section class="wrap blk ders-sec" id="d13-halka">
  <h2>Bucle flujo–volumen y localización de la obstrucción</h2>
  <p class="intro">El bucle flujo–volumen añade la curva inspiratoria a la espiratoria; la parte inspiratoria aporta información adicional cuando la localización anatómica de la obstrucción de la vía aérea no está clara. [[K1 s. 60]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Atlas del bucle flujo–volumen</h3></div>
    <div data-viz="f13_halka"></div>
    <p class="viz-cap"><b>Bucle normal.</b> El registro avanza en sentido horario: espiración forzada desde la CPT hasta el volumen residual (por encima del eje x), y después inspiración con esfuerzo máximo hasta la CPT (por debajo). El pequeño bucle interior es la respiración corriente; el punto donde termina la espiración corriente es la CRF. [[K1 s. 60]]</p>
    <p class="viz-foot">Las formas de los bucles son dibujos esquemáticos basados en las características de las Figuras 13.5 y 13.6 del libro [[K1 s. 60–62]]; el eje de volumen no lleva cifras. La correspondencia con el estridor es de este atlas [[K1 s. 62]].</p>
  </div>
  <div class="blk-body">
    <p>Es útil, por ejemplo, en el paciente que acude con sibilancias pero cuya anamnesis no encaja con asma ni EPOC. En la obstrucción de la vía aérea pequeña, la parte espiratoria cambia como la curva anterior (PEF bajo, descenso cóncavo, VR que puede estar aumentado por el atrapamiento aéreo); la inspiración se afecta relativamente poco. En la enfermedad restrictiva el PEF disminuye, la rama descendente tiene aspecto normal y la capacidad vital es claramente pequeña; según la gravedad, la CPT disminuye mucho y el VR proporcionalmente menos: el bucle se desplaza a la derecha y la CRF se reduce de forma notable. [[K1 s. 60]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Obstrucción de la vía aérea superior</th><th>En la inspiración</th><th>En la espiración</th><th>Bucle</th></tr></thead>
      <tbody>
        <tr><th>Fija<br><span class="small muted">estrechamiento igual durante todo el ciclo; p. ej., estenosis traqueal, cuerpo extraño</span></th><td>el flujo máximo disminuye</td><td>el flujo máximo disminuye</td><td>ambas partes aplanadas; un mayor esfuerzo no vence la obstrucción y el flujo es independiente del esfuerzo [[K1 s. 60]]</td></tr>
        <tr><th>Variable extratorácica<br><span class="small muted">por encima del sexto anillo traqueal, la lesión se mueve con la presión; p. ej., parálisis de las cuerdas vocales</span></th><td>Paw &lt; PB atrae la lesión hacia dentro: el flujo disminuye</td><td>Paw &gt; PB empuja la lesión hacia fuera: no se afecta</td><td>parte inspiratoria aplanada [[K1 s. 60–61]]</td></tr>
        <tr><th>Variable intratorácica<br><span class="small muted">sexto anillo y por debajo, expuesta a la presión intratorácica; p. ej., tumor</span></th><td>la Ppl negativa abre la vía aérea por tracción radial (Paw &gt; Ppl): no se afecta</td><td>la Ppl positiva produce compresión dinámica, que la lesión agrava (Paw &lt; Ppl): flujo limitado, independiente del esfuerzo</td><td>parte espiratoria aplanada [[K1 s. 61–62]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>En el tipo fijo y en el variable extratorácico los volúmenes pulmonares no cambian. Para recordar el tipo variable extratorácico, piense en el laringoespasmo parcial tras la extubación: el paciente tiene mucha dificultad para tomar aire, pero no para expulsarlo. [[K1 s. 60–61]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d13-stridor">
  <h2>Importancia clínica: estridor</h2>
  <p class="intro">El estridor es el ruido de la vía aérea producido por el flujo turbulento de aire durante la respiración y aumenta el trabajo respiratorio; que sea inspiratorio, espiratorio o bifásico sigue la lógica de los bucles. [[K1 s. 62]]</p>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Estridor</th><th>Mecanismo</th><th>Ejemplos</th><th>Correspondencia en el bucle</th></tr></thead>
      <tbody>
        <tr><th>Inspiratorio</th><td>Generalmente obstrucción dinámica de la vía aérea superior (tráquea extratorácica y por encima): las estructuras blandas se colapsan hacia dentro por la presión negativa de la vía aérea durante la inspiración. [[K1 s. 62]]</td><td>Crup, epiglotitis, traqueomalacia, laringoespasmo parcial [[K1 s. 62]]</td><td>variable extratorácica</td></tr>
        <tr><th>Espiratorio</th><td>Obstrucción dinámica de la vía aérea inferior (tráquea intratorácica y por debajo). [[K1 s. 62]]</td><td>Cuerpo extraño traqueal o bronquial [[K1 s. 62]]</td><td>variable intratorácica</td></tr>
        <tr><th>Bifásico</th><td>Obstrucción fija de la vía aérea superior o inferior; suele ser más marcado en la inspiración en las lesiones de la vía aérea superior y en la espiración en las de la vía aérea inferior. [[K1 s. 62]]</td><td>Estenosis subglótica, traqueítis [[K1 s. 62]]</td><td>fija</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d13-rezeksiyon">
  <h2>Importancia clínica: resección pulmonar y espirometría</h2>
  <p class="intro">La espirometría es una de las exploraciones básicas de la evaluación previa a la resección pulmonar; incluso una espirometría forzada simple puede predecir si el paciente es apto para la resección. [[K1 s. 61]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Espirometría previa a la resección: dos pasos</h3></div>
    <div data-viz="f13_rezeksiyon"></div>
    <p class="viz-cap">Primero se compara el VEF₁ con el umbral aproximado de la operación prevista; en el paciente por debajo del umbral se pasa a los valores posoperatorios previstos (ppo). [[K1 s. 61]]</p>
  </div>
  <div class="blk-body">
    <p>Un VEF₁ &gt; 2,0 L indica aptitud para la neumonectomía y &gt; 1,5 L para la lobectomía. Por debajo de estos umbrales se realizan mediciones adicionales: si el VEF₁ posoperatorio previsto (ppoVEF₁) es inferior al 30% del esperado, la probabilidad de necesitar ventilación posoperatoria y la mortalidad son mayores. El factor de transferencia posoperatorio previsto (ppoTLCO) estima la capacidad de difusión posoperatoria; un valor inferior al 40% del esperado se asocia con mayor morbilidad y mortalidad. [[K1 s. 61]]</p>
  </div>
  <p class="small muted">El cálculo de los valores ppo mediante el recuento de segmentos se explica en el <a href="#/dersler/fizyoloji/10">Capítulo 10 · Difusión alveolar</a>.</p>
</section>

<section class="wrap blk ders-sec" id="d13-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en los umbrales y en la dirección de los cambios: el umbral de 0,7 del VEF₁/CVF, los criterios obstructivo y restrictivo, los grados de gravedad, los 400 mL tras el broncodilatador, el 20% de variabilidad diurna del PEF, el VR, la CRF y la CPT, que la espirometría no puede medir, las partes dependiente e independiente del esfuerzo, el lugar de la CRF en el bucle, los bucles de los tres tipos de obstrucción de la vía aérea superior, los umbrales de 20 mL/kg y 30% en el SGB y los umbrales de la resección. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz13-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz13-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz13-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d13-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje un bucle flujo–volumen forzado normal y explique su forma. ¿Cómo cambia el bucle en la enfermedad pulmonar obstructiva y restrictiva y en la obstrucción de la vía aérea superior?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura del SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Maniobra y ejes.</b> Espiración forzada desde la CPT hasta el volumen residual, seguida de inspiración con esfuerzo máximo hasta la CPT; el registro se sigue en sentido horario. El eje x es el volumen (CPT a la izquierda, volumen residual a la derecha) y el eje y es el flujo (espiración arriba, inspiración abajo). El final de la espiración del bucle corriente interior es la CRF. [[K1 s. 60]]</li>
    <li><b>Forma de la parte espiratoria.</b> Ascenso rápido y pico en el PEF (≈ 8 L/s): depende del esfuerzo. Después, descenso lineal hasta el volumen residual: independiente del esfuerzo, limitado por la compresión dinámica de la vía aérea. [[K1 s. 58–59]]</li>
    <li><b>Mecanismo.</b> A volumen alto el parénquima está tenso y el radio es máximo (Hagen–Poiseuille); los músculos espiratorios elevan la Ppl y la PA, y el PEF aumenta con el esfuerzo. Al disminuir el volumen, el radio se reduce, la Ppl sigue alta y las vías aéreas pequeñas sin cartílago quedan aplastadas; el flujo depende del volumen y disminuye linealmente. Si lo desea, complételo con el punto de igual presión (Nota del Atlas). [[K1 s. 59–60]]</li>
    <li><b>Enfermedad obstructiva.</b> PEF bajo, parte independiente del esfuerzo cóncava (aumenta con la gravedad), volumen residual aumentado por el atrapamiento aéreo; la inspiración se conserva relativamente. En la espirometría, VEF₁ &lt; 80% y VEF₁/CVF &lt; 0,7; el VEF₁ determina la gravedad; una reversibilidad de 400 mL sugiere asma. [[K1 s. 57–60]]</li>
    <li><b>Enfermedad restrictiva.</b> Capacidad vital claramente pequeña; la CPT disminuye mucho y el volumen residual proporcionalmente menos, el bucle se desplaza a la derecha y la CRF se reduce. El PEF puede disminuir, la parte independiente del esfuerzo sigue siendo lineal; VEF₁/CVF &gt; 0,7. [[K1 s. 57, 59–60]]</li>
    <li><b>Obstrucción de la vía aérea superior.</b> Fija (estenosis traqueal): ambas partes aplanadas. Variable extratorácica (parálisis de las cuerdas vocales): parte inspiratoria aplanada, porque Paw &lt; PB atrae la lesión hacia dentro. Variable intratorácica (tumor): parte espiratoria aplanada, porque Ppl &gt; Paw. En el tipo fijo y en el extratorácico los volúmenes pulmonares no cambian. [[K1 s. 60–62]]</li>
    <li><b>Termine con la conexión clínica.</b> El tipo de estridor sigue la misma lógica (inspiratorio, espiratorio, bifásico); el laringoespasmo parcial tras la extubación es una obstrucción extratorácica variable. La CVF seriada en el SGB (20 mL/kg, disminución del 30%) y los umbrales de VEF₁ previos a la resección (2,0 L y 1,5 L) son usos cotidianos de la espirometría. [[K1 s. 58, 61–62]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Nombre los ejes, escriba la CPT a la izquierda y el volumen residual a la derecha; dibuje el bucle normal con flechas en sentido horario y, dentro, el bucle corriente y la CRF. Marque el PEF y separe las partes dependiente e independiente del esfuerzo. Añada en los mismos ejes, con otro color, el bucle obstructivo (pico bajo, descenso cóncavo, extremo del volumen residual desplazado hacia la izquierda por el atrapamiento aéreo) y el restrictivo (estrecho, desplazado a la derecha); muestre los tres patrones de obstrucción de la vía aérea superior con pequeños dibujos al lado. [[K1 s. 59–62]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el espirómetro no puede medir la CRF? ¿Por qué puede estar elevado el VEF₁/CVF en la enfermedad restrictiva? ¿Qué significa «independiente del esfuerzo» y cuál es su causa? ¿Qué flujo se altera en el laringoespasmo tras la extubación y por qué? ¿Dónde está el PEF en la curva volumen–tiempo? ¿Cuándo intubaría a un paciente con SGB? ¿Qué VEF₁ es suficiente para una neumonectomía? Las respuestas están en los apartados anteriores. [[K1 s. 52, 56–62]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d13-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Las PFR se realizan para diagnosticar, graduar la gravedad de la enfermedad, orientar el tratamiento y estimar el riesgo quirúrgico; los espirómetros se dividen en los que detectan volumen (vitalógrafo) y los que detectan flujo (neumotacógrafo). La espirometría no puede medir el VR, la CRF ni la CPT. [[K1 s. 52, 56]]</li>
    <li>En la espirometría forzada se miden el VEF₁ y la CVF y se comparan con los valores esperados; un VEF₁/CVF &lt; 0,7 es anormal. El PEF es la pendiente inicial de la curva volumen–tiempo y se mide sobre todo con el medidor de flujo máximo. Ejemplo normal: CVF ≈ 5 L, VEF₁ ≈ 4 L, cociente 0,8. [[K1 s. 56–57]]</li>
    <li>Obstructivo: VEF₁ &lt; 80% y cociente &lt; 0,7; según el libro, leve 50–79%, moderado 30–49%, grave &lt; 30% (los grados de la GOLD son distintos, Nota del Atlas). Restrictivo: VEF₁ y CVF &lt; 80%, cociente &gt; 0,7. Una variabilidad diurna del PEF &gt; 20% y una mejoría del VEF₁ de 400 mL 15 minutos después del broncodilatador sugieren asma. [[K1 s. 57]]</li>
    <li>Cerca del 25% de los pacientes con SGB necesita soporte respiratorio; la CVF seriada se mide al principio al menos cada 6 h, y una CVF &lt; 20 mL/kg o una disminución &gt; 30% respecto al valor basal hacen pensar en la intubación. [[K1 s. 57–58]]</li>
    <li>La curva flujo–volumen espiratoria depende del esfuerzo hasta el PEF y después es independiente del esfuerzo. En la obstrucción el PEF baja, el descenso se vuelve cóncavo y el VR aumenta por el atrapamiento aéreo; en la restricción la CPT disminuye y el descenso sigue siendo lineal. [[K1 s. 58–59]]</li>
    <li>A volumen alto las vías aéreas son anchas y el flujo aumenta con el esfuerzo; al disminuir el volumen el radio se reduce, la Ppl alta aplasta las vías aéreas pequeñas sin cartílago (compresión dinámica de la vía aérea) y el flujo disminuye linealmente en función del volumen. [[K1 s. 59–60]]</li>
    <li>El bucle se sigue en sentido horario y el final de la espiración corriente es la CRF. La obstrucción de la vía aérea pequeña conserva relativamente la inspiración; el bucle restrictivo es pequeño y está desplazado a la derecha. La obstrucción fija de la vía aérea superior aplana ambas partes, la variable extratorácica aplana la parte inspiratoria y la variable intratorácica la parte espiratoria; el tipo de estridor sigue la misma lógica. [[K1 s. 60–62]]</li>
    <li>Antes de la resección, un VEF₁ &gt; 2,0 L indica aptitud para la neumonectomía y &gt; 1,5 L para la lobectomía; por debajo, un ppoVEF₁ &lt; 30% y un ppoTLCO &lt; 40% significan riesgo alto. [[K1 s. 61]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="13"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/12">← Capítulo 12 · Volúmenes pulmonares estáticos</a>
    <a href="#/dersler/fizyoloji/14">Siguiente: Capítulo 14 · Hipoxia y cortocircuitos →</a>
  </nav>
</section>`,
};
