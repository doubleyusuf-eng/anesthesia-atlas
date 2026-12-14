/* Fizyoloji Bölüm 51 · İstirahat membran potansiyeli (K1 İngilizce baskı s. 221–224).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz51-1'] = {
  no: 1, kok: 'Sobre el potencial de membrana en reposo (PMR) y la distribución de iones:', kagit: 'Paper A · fisiología, capítulo 51', kaynak: '[[K1 s. 221–222]]',
  onermeler: [
    { t: 'El potencial de membrana es la tensión eléctrica del exterior celular respecto al interior.', d: false, n: 'Falso. Es lo contrario: es la tensión del interior celular respecto al exterior. [[K1 s. 221]]' },
    { t: 'El PMR de la célula del músculo esquelético es más negativo que el de la neurona.', d: true, n: 'Verdadero. En la neurona ≈ −70 mV, en el músculo esquelético ≈ −90 mV; en las células no excitables ≈ −30 mV. [[K1 s. 221]]' },
    { t: 'Los iones K⁺ abandonan la célula atravesando directamente la bicapa fosfolipídica.', d: false, n: 'Falso. Al ser polares no atraviesan la bicapa; salen por canales de fuga de K⁺ abiertos (canales de K⁺ de dos dominios de poro). [[K1 s. 221]]' },
    { t: 'La permeabilidad de la membrana en reposo al Na⁺ es aproximadamente el uno por ciento de la del K⁺.', d: true, n: 'Verdadero. Como los canales de fuga de K⁺ no son totalmente específicos, pasa algo de Na⁺; la permeabilidad es ≈ 100 veces menor. [[K1 s. 221]]' },
    { t: 'En la célula muscular, el movimiento de Cl⁻ es el principal determinante del PMR.', d: false, n: 'Falso. En el músculo los canales de Cl⁻ están abiertos, pero el Cl⁻ se distribuye pasivamente según su gradiente electroquímico: el PMR determina la distribución del Cl⁻, no al revés. El Cl⁻ solo actúa como «lastre» que dificulta el cambio del PMR. [[K1 s. 221–222]]' },
  ],
};
VERI.sorular['fiz51-2'] = {
  no: 2, kok: 'Sobre las ecuaciones de Nernst y de Goldman–Hodgkin–Katz (GHK):', kagit: 'Paper A · fisiología, capítulo 51', kaynak: '[[K1 s. 222–223]]',
  onermeler: [
    { t: 'La ecuación de Nernst utiliza la valencia de un ion, sus concentraciones a ambos lados de la membrana y la temperatura.', d: true, n: 'Verdadero. E<sub>X</sub> = (RT/zF) · ln([X]o/[X]i). [[K1 s. 222]]' },
    { t: 'A 37 °C, con K⁺ del LIC de 150 y del LEC de 5 mmol/L, E<sub>K</sub> es de aproximadamente +90 mV.', d: false, n: 'Falso. Como ln(5/150) es negativo, E<sub>K</sub> ≈ −90 mV. [[K1 s. 222]]' },
    { t: 'En la ecuación GHK, las concentraciones de Cl⁻ se escriben invertidas respecto a las de K⁺ y Na⁺ por su valencia negativa.', d: true, n: 'Verdadero. En el numerador figura [Cl⁻]i y en el denominador [Cl⁻]o. [[K1 s. 223]]' },
    { t: 'La ecuación GHK contiene un término de valencia porque también se tiene en cuenta el Ca²⁺.', d: false, n: 'Falso. Solo se consideran iones monovalentes (K⁺, Na⁺, Cl⁻), por lo que no hay término de valencia. [[K1 s. 223]]' },
    { t: 'Si P<sub>Na</sub> y P<sub>Cl</sub> se toman como cero, la ecuación GHK se reduce a la ecuación de Nernst para el K⁺.', d: true, n: 'Verdadero. La membrana pasa a ser permeable solo al K⁺. [[K1 s. 223]]' },
  ],
};
VERI.sorular['fiz51-3'] = {
  no: 3, kok: 'Sobre la Na⁺/K⁺-ATPasa y el efecto de las alteraciones electrolíticas en el PMR:', kagit: 'Paper A · fisiología, capítulo 51', kaynak: '[[K1 s. 223–224]]',
  onermeler: [
    { t: 'En cada ciclo, la Na⁺/K⁺-ATPasa introduce tres K⁺ en la célula y expulsa dos Na⁺.', d: false, n: 'Falso. Salen tres Na⁺ y entran dos K⁺; en cada ciclo la célula pierde una carga positiva. [[K1 s. 223]]' },
    { t: 'El efecto electrogénico de la bomba hace el interior celular unos 3–6 mV más negativo.', d: true, n: 'Verdadero. La magnitud del efecto depende de la resistencia total de la membrana. [[K1 s. 223]]' },
    { t: 'La hipopotasemia hiperpolariza la membrana y produce debilidad en el músculo esquelético.', d: true, n: 'Verdadero. Resulta más difícil generar y propagar un potencial de acción; en el corazón, la inhibición directa de los canales de K⁺ prolonga el QT. [[K1 s. 223]]' },
    { t: 'La hiponatremia hiperpolariza directamente el PMR porque disminuye el Na⁺ del LEC.', d: false, n: 'Falso. En reposo la membrana es relativamente poco permeable al Na⁺, por lo que el efecto directo es escaso; la célula se hincha, el K⁺ intracelular se diluye y la membrana se despolariza hacia el umbral. [[K1 s. 224]]' },
    { t: 'La hipocalcemia acerca el potencial umbral al PMR y predispone a tetania, parestesias y arritmias.', d: true, n: 'Verdadero. En reposo el Ca²⁺ no participa directamente en el PMR; estabiliza la membrana mediante la carga superficial. [[K1 s. 224]]' },
  ],
};

const D51_NAV = [
  ['d51-olusum', '¿Cómo se origina el potencial?'], ['d51-iyon', 'K⁺, Na⁺, Cl⁻'], ['d51-nernst', 'Ecuación de Nernst'], ['d51-ghk', 'PMR y GHK'],
  ['d51-pompa', 'Na⁺/K⁺-ATPasa'], ['d51-kalyum', 'Trastornos del potasio'], ['d51-naca', 'Sodio y calcio'],
  ['d51-p1', 'Part I'], ['d51-p2', 'Part II'], ['d51-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/51'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 51', baslik: 'Potencial de membrana en reposo',
  lede: 'El interior de la célula en reposo es negativo respecto al exterior; esta diferencia de potencial se debe a las diferencias de concentración iónica, la permeabilidad selectiva de la membrana y la Na⁺/K⁺-ATPasa. El potasio es el determinante; por eso las alteraciones electrolíticas modifican la excitabilidad. [[K1 s. 221–224]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D51_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d51-olusum">
  <h2>¿Cómo se origina el potencial de membrana?</h2>
  <p class="intro">El potencial de membrana es la tensión del interior celular respecto al exterior; es distinto de cero cuando los iones cargados no se distribuyen por igual a ambos lados de la membrana. [[K1 s. 221]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Separación de cargas y signo del potencial</h3></div>
    <div data-viz="f51_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Distribución igual.</b> Si las cargas positivas y negativas a ambos lados de la membrana son exactamente iguales, el potencial es de 0 mV. Desplace los cationes o seleccione un tipo celular. [[K1 s. 221]]</p>
    <p class="viz-foot">Esquema: el número de iones es representativo; los valores del PMR proceden del libro [[K1 s. 221]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La distribución depende de tres factores: la distinta composición iónica del LIC y del LEC, la permeabilidad selectiva de la membrana a los iones y las grandes proteínas con carga negativa del interior celular. Las proteínas no atraviesan la membrana; retienen cationes y repelen aniones. Si hay más carga positiva en el exterior, el potencial es negativo; si hay más en el interior, es positivo. [[K1 s. 221]]</p>
    <p>El PMR de la célula en reposo es negativo y es más negativo en las células excitables: −70 mV en la neurona, −90 mV en el músculo esquelético y ≈ −30 mV en las células no excitables. En la célula estimulada aparece el potencial de acción, es decir, un salto transitorio del PMR a un valor positivo (despolarización) (capítulo 52). [[K1 s. 221]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-iyon">
  <h2>Tres iones principales: diferencia de concentración y permeabilidad</h2>
  <p class="intro">El PMR depende sobre todo de las concentraciones de K⁺, Na⁺ y Cl⁻ y de la permeabilidad de la membrana a ellos; en reposo la membrana es más permeable al K⁺. [[K1 s. 221]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Dónde está cada ion y por qué vía pasa?</h3></div>
    <div data-viz="f51_iyon"></div>
    <p class="viz-cap" aria-live="polite"><b>K⁺.</b> 150 mmol/L en el interior y 5 en el exterior. Al ser polar no atraviesa la bicapa; sale a favor de su gradiente por los canales de fuga abiertos. Seleccione un ion. [[K1 s. 221]]</p>
    <p class="viz-foot">Las barras de permeabilidad son logarítmicas y relativas al K⁺; las concentraciones y proporciones proceden del libro [[K1 s. 221]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los canales de fuga de K⁺ también se llaman canales de K⁺ de dos dominios de poro (two-pore-domain). La concentración de Na⁺ es de 140 mmol/L en el exterior y de 20 en el interior; los canales de Na⁺ están cerrados en el PMR. Aun así, la membrana no es totalmente impermeable al Na⁺: como los canales de fuga no son totalmente específicos del K⁺, la permeabilidad al Na⁺ es ≈ el uno por ciento de la del K⁺. [[K1 s. 221]]</p>
    <p>La permeabilidad al Cl⁻ varía según el tipo celular. En la neurona es ≈ una milésima de la del K⁺ y suele ignorarse. El músculo tiene canales de Cl⁻ abiertos: el Cl⁻ se distribuye pasivamente según su gradiente electroquímico; en el PMR la carga negativa del interior lo repele y en la despolarización entra. Es decir, el PMR determina la distribución del Cl⁻; el Cl⁻, a modo de «lastre», dificulta el cambio del PMR y estabiliza la membrana. [[K1 s. 221–222]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-nernst">
  <h2>Ecuación de Nernst: potencial de equilibrio de un solo ion</h2>
  <p class="intro">Un ion que puede atravesar la membrana se mueve hasta que sus gradientes químico y eléctrico se anulan entre sí, es decir, hasta alcanzar el equilibrio electroquímico; la tensión en ese punto es el potencial de Nernst. [[K1 s. 222]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El K⁺ sale, el interior se hace negativo y cesa la corriente</h3></div>
    <div data-viz="f51_nernst"></div>
    <p class="viz-cap" aria-live="polite"><b>Inicio.</b> Solo están abiertos los canales de K⁺; hay 150 mmol/L de K⁺ en el interior y 5 en el exterior. Reproduzca la animación o cambie la concentración de K⁺ en el LEC. [[K1 s. 222]]</p>
    <p class="viz-foot">Modelo: 37 °C (310 K), RT/F ≈ 26,7 mV; los valores calculados se obtienen con la ecuación. El libro da E<sub>K</sub> ≈ −90, E<sub>Na</sub> ≈ +50 y E<sub>Cl</sub> ≈ −70 mV [[K1 s. 222]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <div class="card f51-denk" style="text-align:center;font-size:18px;margin:4px 0 12px"><span class="tag basic">Ecuación básica · Nernst</span><p style="margin-top:8px">E<sub>X</sub> = (RT / zF) · ln ([X]<sub>o</sub> / [X]<sub>i</sub>)</p></div>
    <p>E<sub>X</sub> es el potencial de Nernst en mV; R es la constante universal de los gases (8,314 J K⁻¹ mol⁻¹), T la temperatura absoluta (K), F la constante de Faraday (carga de un mol de electrones, 96 500 C/mol), z la valencia, y [X]<sub>o</sub> y [X]<sub>i</sub> las concentraciones extracelular e intracelular (mmol/L). A 37 °C, para el K⁺ con ln(5/150) se obtiene E<sub>K</sub> ≈ −90 mV; para el Na⁺, +50 mV y para el Cl⁻, −70 mV. [[K1 s. 222]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-ghk">
  <h2>¿Por qué el PMR está cerca de E<sub>K</sub>? Ecuación de Goldman–Hodgkin–Katz</h2>
  <p class="intro">El potencial de membrana tiende hacia el potencial de Nernst del ion al que la membrana es más permeable; en reposo es el K⁺. [[K1 s. 222]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Modifique las permeabilidades: ¿hacia dónde va E<sub>m</sub>?</h3></div>
    <div data-viz="f51_ghk"></div>
    <p class="viz-cap" aria-live="polite"><b>Neurona en reposo.</b> P<sub>K</sub> alta, P<sub>Na</sub> y P<sub>Cl</sub> bajas: E<sub>m</sub> está cerca de E<sub>K</sub>. Seleccione un ajuste predefinido o ajuste las permeabilidades con los deslizadores. [[K1 s. 222–223]]</p>
    <p class="viz-foot">Modelo: 37 °C; las concentraciones de K⁺ y Na⁺ proceden del libro; las de Cl⁻ no figuran en el libro, por lo que se han tomado valores representativos que dan E<sub>Cl</sub> = −70 mV (exterior 110, interior 8 mmol/L). Con las proporciones del libro (P<sub>Na</sub>/P<sub>K</sub> 0,01, P<sub>Cl</sub>/P<sub>K</sub> 0,001) el modelo da ≈ −84 mV; el PMR medido de la neurona es de −70 mV [[K1 s. 221–223]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A medida que el K⁺ sale a favor de su gradiente, el interior se hace negativo y el gradiente eléctrico opuesto que se genera limita una mayor salida; el potencial se aproxima a E<sub>K</sub>. Como la permeabilidad al Na⁺ es muy baja, la contribución de su distribución es escasa. Por eso el PMR medido de la neurona (−70 mV) está cerca de E<sub>K</sub>. [[K1 s. 222]]</p>
    <p>La ecuación de Nernst supone que la membrana es permeable solo a ese ion. Como la membrana es permeable a varios iones en distinto grado, el PMR se obtiene con mayor exactitud con la ecuación GHK, que tiene en cuenta todas las permeabilidades y concentraciones: [[K1 s. 222]]</p>
    <div class="card f51-denk" style="text-align:center;font-size:16px;margin:4px 0 12px;overflow-wrap:anywhere"><span class="tag basic">Ecuación básica · Goldman–Hodgkin–Katz</span><p style="margin-top:8px">E<sub>m</sub> = (RT / F) · ln [(P<sub>K</sub>[K⁺]<sub>o</sub> + P<sub>Na</sub>[Na⁺]<sub>o</sub> + P<sub>Cl</sub>[Cl⁻]<sub>i</sub>) / (P<sub>K</sub>[K⁺]<sub>i</sub> + P<sub>Na</sub>[Na⁺]<sub>i</sub> + P<sub>Cl</sub>[Cl⁻]<sub>o</sub>)]</p></div>
    <p>P<sub>X</sub> es la permeabilidad de la membrana al ion X. Si P<sub>Na</sub> = P<sub>Cl</sub> = 0, la ecuación se reduce a la ecuación de Nernst para el K⁺. Como solo se consideran iones monovalentes, no hay término de valencia; las concentraciones de Cl⁻ se escriben invertidas respecto a las de K⁺ y Na⁺ por su valencia negativa. [[K1 s. 222–223]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-pompa">
  <h2>¿Cómo contribuye la Na⁺/K⁺-ATPasa al PMR?</h2>
  <p class="intro">En cada ciclo la bomba transporta tres Na⁺ hacia el exterior y dos K⁺ hacia el interior; mantiene las diferencias de concentración que realmente generan el PMR y además aporta por sí misma una pequeña negatividad. [[K1 s. 223]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ciclo de la bomba y sus tres consecuencias</h3></div>
    <div data-viz="f51_pompa"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Se unen tres Na⁺.</b> Tres Na⁺ se fijan a la cara interna de la bomba. Avance paso a paso. [[K1 s. 223]]</p>
    <p class="viz-foot">Ciclo esquemático; la forma de la bomba y la división en pasos son representativas. La proporción 3:2 y los −3 a −6 mV proceden del libro [[K1 s. 223]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Gradientes de concentración:</b> la bomba mantiene el Na⁺ alto en el exterior y el K⁺ alto en el interior, y son estas diferencias las que finalmente generan el PMR. <b>Equilibrio osmótico:</b> el efecto osmótico del Na⁺ extracelular, que no puede entrar, compensa el de la elevada concentración intracelular de proteínas con carga negativa. <b>Efecto electrogénico:</b> cada ciclo extrae de la célula una carga positiva neta e hiperpolariza el interior ≈ 3–6 mV, según la resistencia de la membrana. [[K1 s. 223]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-kalyum">
  <h2>Importancia clínica: trastornos del potasio</h2>
  <p class="intro">Como el PMR depende de las concentraciones iónicas, los cambios de iones en el LEC lo desplazan; el efecto más intenso es el del K⁺. [[K1 s. 223]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>PMR, umbral y ECG al cambiar el K⁺ del LEC</h3></div>
    <div data-viz="f51_kalyum"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Hay un margen de seguridad entre el PMR y el potencial umbral. Ajuste la concentración de K⁺ en el LEC con el deslizador. [[K1 s. 223]]</p>
    <p class="viz-foot">Modelo: E<sub>K</sub> se calcula con la ecuación de Nernst (37 °C, K⁺ del LIC 150 mmol/L); las formas del PMR, del umbral y del ECG son esquemáticas (inspiradas en la figura 51.1) [[K1 s. 223]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>hiperpotasemia</b> despolariza el PMR: según el libro, cuando el K⁺ del LEC sube de 4,0 a 7,5 mmol/L, E<sub>K</sub> pasa de −90 a −80 mV. El PMR se acerca al potencial umbral (la tensión a la que se desencadena el potencial de acción) y transitoriamente se facilita la generación espontánea de potenciales de acción. El K⁺ del LEC modifica también la cinética de otros canales, sobre todo en la fase de repolarización cardiaca: pueden aparecer ondas T altas y picudas y arritmias peligrosas como la fibrilación ventricular. [[K1 s. 223]]</p>
    <p>La <b>hipopotasemia</b> hiperpolariza la membrana: resulta más difícil generar y propagar un potencial de acción y el músculo esquelético se debilita. En el corazón, al inhibir directamente los canales de K⁺, prolonga el QT de forma proarrítmica. [[K1 s. 223]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Con la propia ecuación del libro (37 °C, K⁺ del LIC 150 mmol/L), con un K⁺ del LEC de 4,0 mmol/L, E<sub>K</sub> ≈ −97 mV; −90 mV es el valor para 5 mmol/L. Los −80 mV a 7,5 mmol/L son correctos, de modo que el desplazamiento es de ≈ 17 mV.</div>
</section>

<section class="wrap blk ders-sec" id="d51-naca">
  <h2>Importancia clínica: sodio y calcio</h2>
  <p class="intro">Como el Na⁺ y el Ca²⁺ apenas atraviesan la membrana en reposo, no participan directamente en el PMR; sus efectos son indirectos: el Na⁺ a través del agua celular y el Ca²⁺ a través de la carga superficial. [[K1 s. 224]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hiponatremia e hipocalcemia: dos vías indirectas</h3></div>
    <div data-viz="f51_naca"></div>
    <p class="viz-cap" aria-live="polite"><b>Hiponatremia · 1.</b> La osmolaridad del LEC disminuye, el agua entra en la célula y esta se hincha. Avance paso a paso o pase a la hipocalcemia. [[K1 s. 224]]</p>
    <p class="viz-foot">Esquema; el volumen celular y los desplazamientos de tensión son representativos [[K1 s. 223–224]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>hiponatremia</b> modifica la distribución del agua en el organismo (capítulo 69). Una osmolaridad baja del LEC hincha las células; en la hiponatremia grave aparece edema cerebral. El agua que entra en la célula diluye el K⁺ intracelular, la membrana se despolariza hacia el umbral y se facilita la generación espontánea de potenciales de acción. Esto explica en parte la relación del edema cerebral por hiponatremia con las convulsiones. [[K1 s. 224]]</p>
    <p>El <b>Ca²⁺</b> estabiliza la membrana según la «hipótesis de la carga superficial»: se une a las glucoproteínas de la cara externa de la membrana, aumenta la carga positiva adyacente a ella y la hiperpolariza respecto al PMR general. En la <b>hipocalcemia</b> el potencial umbral se acerca al PMR y aumenta la excitabilidad: tetania, parestesias y arritmias. En la hiperpotasemia se administra Ca²⁺ para la cardioprotección y para ganar tiempo mientras se corrige la causa subyacente. [[K1 s. 224]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: la definición del PMR y sus valores según el tipo celular, las concentraciones de K⁺, Na⁺ y Cl⁻ y las proporciones de permeabilidad, los términos de las ecuaciones de Nernst y GHK, E<sub>K</sub>, E<sub>Na</sub>, E<sub>Cl</sub>, la proporción 3:2 de la Na⁺/K⁺-ATPasa y sus tres consecuencias, y el efecto de los trastornos de K⁺, Na⁺ y Ca²⁺ sobre el PMR y el umbral. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz51-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz51-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz51-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d51-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es el potencial de membrana en reposo y cómo se origina? ¿Qué le ocurre al PMR en un paciente con potasio sérico de 7,5 mmol/L y por qué administraría calcio?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Tensión del interior celular respecto al exterior; surge de la distribución desigual de cargas. Neurona −70, músculo esquelético −90, célula no excitable ≈ −30 mV. [[K1 s. 221]]</li>
    <li><b>Tres factores.</b> Diferencia de composición LIC/LEC, permeabilidad selectiva y proteínas negativas intracelulares que no pueden salir. K⁺ 150 en el interior/5 en el exterior, Na⁺ 20/140 mmol/L; P<sub>Na</sub> ≈ P<sub>K</sub>/100, en la neurona P<sub>Cl</sub> ≈ P<sub>K</sub>/1000; en el músculo el Cl⁻ es pasivo, un lastre. [[K1 s. 221–222]]</li>
    <li><b>Nernst.</b> E<sub>X</sub> = (RT/zF) ln([X]o/[X]i); E<sub>K</sub> ≈ −90, E<sub>Na</sub> ≈ +50, E<sub>Cl</sub> ≈ −70 mV. La salida de K⁺ queda limitada por el gradiente eléctrico opuesto; el PMR está cerca de E<sub>K</sub>. [[K1 s. 222]]</li>
    <li><b>GHK.</b> Todas las permeabilidades y concentraciones; sin término de valencia, concentraciones de Cl⁻ invertidas; si P<sub>Na</sub> = P<sub>Cl</sub> = 0, se reduce a Nernst. [[K1 s. 222–223]]</li>
    <li><b>Na⁺/K⁺-ATPasa.</b> 3 Na⁺ al exterior, 2 K⁺ al interior: mantiene los gradientes y el equilibrio osmótico y ejerce un efecto electrogénico de −3 a −6 mV. [[K1 s. 223]]</li>
    <li><b>Hiperpotasemia.</b> E<sub>K</sub> pasa a −80 mV, el PMR se acerca al umbral; T picuda, riesgo de FV. La hipopotasemia, lo contrario: hiperpolarización, debilidad, QT largo. [[K1 s. 223]]</li>
    <li><b>Ca²⁺.</b> Estabiliza la membrana mediante la carga superficial; en la hipocalcemia el umbral se acerca al PMR (tetania, parestesias, arritmias); en la hiperpotasemia protege el corazón y permite ganar tiempo. Hiponatremia: hinchazón celular, dilución del K⁺, convulsiones. [[K1 s. 224]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje una membrana: en el interior K⁺ 150, Na⁺ 20, proteína⁻; en el exterior K⁺ 5, Na⁺ 140 mmol/L. Muestre el canal de fuga de K⁺ abierto, el canal de Na⁺ cerrado y la bomba 3 Na⁺/2 K⁺. Junto a ella trace un eje vertical de tensión de −100 a +60 mV y marque E<sub>K</sub> −90, PMR −70, E<sub>Cl</sub> −70 y E<sub>Na</sub> +50 mV. [[K1 s. 221–223]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el PMR no es igual a E<sub>K</sub>? ¿Por qué no hay término de valencia en la ecuación GHK? ¿Qué le ocurre al PMR si la bomba se detiene? ¿Por qué la hipopotasemia produce debilidad? ¿Por qué la hiponatremia provoca convulsiones? ¿Por qué el Cl⁻ es un «lastre»? Todas las respuestas están en los apartados anteriores. [[K1 s. 221–224]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El PMR es la tensión del interior celular respecto al exterior: neurona −70, músculo esquelético −90, célula no excitable ≈ −30 mV. [[K1 s. 221]]</li>
    <li>En reposo la membrana es más permeable al K⁺ (canales de fuga); P<sub>Na</sub> ≈ P<sub>K</sub>/100, en la neurona P<sub>Cl</sub> ≈ P<sub>K</sub>/1000. [[K1 s. 221]]</li>
    <li>La ecuación de Nernst da el potencial de equilibrio de un solo ion: E<sub>K</sub> ≈ −90, E<sub>Na</sub> ≈ +50, E<sub>Cl</sub> ≈ −70 mV; el PMR está cerca de E<sub>K</sub>. [[K1 s. 222]]</li>
    <li>La ecuación GHK combina todas las permeabilidades; si P<sub>Na</sub> y P<sub>Cl</sub> son cero, se reduce a Nernst. [[K1 s. 222–223]]</li>
    <li>La Na⁺/K⁺-ATPasa (3 Na⁺ al exterior, 2 K⁺ al interior) mantiene los gradientes y el equilibrio osmótico y, por su efecto electrogénico, añade ≈ 3–6 mV de negatividad. [[K1 s. 223]]</li>
    <li>La hiperpotasemia despolariza (T picuda, FV); la hipopotasemia hiperpolariza (debilidad, QT largo). [[K1 s. 223]]</li>
    <li>La hiponatremia despolariza por la hinchazón celular (convulsiones); la hipocalcemia acerca el umbral al PMR (tetania); el Ca²⁺ protege el corazón en la hiperpotasemia. [[K1 s. 224]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="51"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/50">← Capítulo 50 · Médula espinal</a>
    <a href="#/dersler/fizyoloji/52">Siguiente: capítulo 52 · Potencial de acción nervioso y su propagación →</a>
  </nav>
</section>`,
};
