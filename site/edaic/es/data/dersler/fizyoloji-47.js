/* Fizyoloji Bölüm 47 · Kan–beyin bariyeri (K1 İngilizce baskı s. 200–201).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz47-1'] = {
  no: 1, kok: 'Sobre la estructura y las funciones de la barrera hematoencefálica (BHE):', kagit: 'Paper A · fisiología, Capítulo 47', kaynak: '[[K1 s. 200]]',
  onermeler: [
    { t: 'La función más importante de la BHE es mantener constante la composición del líquido extracelular cerebral, con independencia de las variaciones en la composición de la sangre.', d: true, n: 'Verdadero. Por ejemplo, si los cambios en el pH y la concentración de K⁺ del plasma durante el ejercicio se reflejaran en el SNC, podrían suprimir la actividad neuronal. [[K1 s. 200]]' },
    { t: 'La BHE también impide la liberación de los neurotransmisores del SNC a la circulación sistémica.', d: true, n: 'Verdadero. Es una de las tres funciones de la BHE; las otras son mantener un entorno constante y proteger el cerebro de sustancias nocivas o neuroactivas. [[K1 s. 200]]' },
    { t: 'La densidad de mitocondrias en los capilares de la BHE es menor que en los capilares extracerebrales.', d: false, n: 'Falso. La alta densidad de mitocondrias distingue los capilares de la BHE y refleja la elevada actividad metabólica del transporte activo de iones. [[K1 s. 200]]' },
    { t: 'Los pies astrocitarios secretan sustancias que aumentan la permeabilidad del endotelio capilar.', d: false, n: 'Falso. Los astrocitos secretan sustancias químicas que reducen la permeabilidad del endotelio. [[K1 s. 200]]' },
    { t: 'El endotelio del plexo coroideo no está rodeado de astrocitos, por lo que su permeabilidad es alta.', d: true, n: 'Verdadero. Las tres capas de la BHE son el endotelio, la membrana basal gruesa y los pies astrocitarios; el plexo coroideo carece de la tercera. [[K1 s. 200]]' },
  ],
};
VERI.sorular['fiz47-2'] = {
  no: 2, kok: 'Sobre el paso de sustancias a través de la BHE:', kagit: 'Paper A · fisiología, Capítulo 47', kaynak: '[[K1 s. 200–201]]',
  onermeler: [
    { t: 'La glucosa se transporta mediante GLUT1, contra el gradiente de concentración y con gasto de ATP.', d: false, n: 'Falso. GLUT1 transporta la glucosa por difusión facilitada, a favor del gradiente y sin necesidad de ATP. [[K1 s. 200]]' },
    { t: 'Como el transporte de iones está controlado por la membrana, el pH y las concentraciones de iones de la sangre y del LCR pueden diferir.', d: true, n: 'Verdadero. Na⁺, K⁺, Mg²⁺, Ca²⁺, Cl⁻, HCO₃⁻ y H⁺ pasan mediante procesos de membrana, incluido el transporte activo. [[K1 s. 200]]' },
    { t: 'La dopamina no atraviesa la BHE; su precursor, la L-DOPA, se transporta por difusión facilitada.', d: true, n: 'Verdadero. Por eso en la enfermedad de Parkinson se administra L-DOPA y no dopamina. [[K1 s. 201]]' },
    { t: 'Como el amoníaco es pequeño y lipófilo, normalmente llega a las neuronas en concentraciones importantes.', d: false, n: 'Falso. El NH₃ se metaboliza rápidamente a glutamina en los astrocitos y normalmente no llega a las neuronas en cantidad significativa. [[K1 s. 201]]' },
    { t: 'Se cree que la insulina atraviesa la BHE por pinocitosis.', d: true, n: 'Verdadero. El agua, en cambio, pasa por los poros de acuaporina. [[K1 s. 200]]' },
  ],
};
VERI.sorular['fiz47-3'] = {
  no: 3, kok: 'Sobre el paso de los fármacos a través de la BHE y sobre los órganos circunventriculares:', kagit: 'Paper A · fisiología, Capítulo 47', kaynak: '[[K1 s. 201]]',
  onermeler: [
    { t: 'La diamorfina, al ser más lipófila que la morfina, atraviesa la BHE unas 100 veces más fácilmente.', d: true, n: 'Verdadero. Aumentar la lipofilia es una de las vías para llevar fármacos al cerebro. [[K1 s. 201]]' },
    { t: 'En la meningitis la BHE se refuerza y disminuye el paso de antibióticos al cerebro.', d: false, n: 'Falso. La inflamación debilita la BHE; antibióticos que normalmente no pasan pueden ser eficaces en la meningitis. [[K1 s. 201]]' },
    { t: 'Los capilares de los órganos circunventriculares son fenestrados.', d: true, n: 'Verdadero. Por eso aquí la BHE es una barrera «permeable», y se dice que estas estructuras quedan fuera de la BHE. [[K1 s. 201]]' },
    { t: 'En los órganos circunventriculares la barrera sangre-LCR también está alterada; las sustancias que escapan de los capilares llegan a las neuronas a través del LCR.', d: false, n: 'Falso. La barrera sangre-LCR permanece intacta; las sustancias se filtran al órgano, pero no pueden entrar en el LCR ni llegar a las neuronas. [[K1 s. 201]]' },
    { t: 'La hipófisis posterior libera seis hormonas directamente a la circulación sistémica.', d: false, n: 'Falso. La hipófisis secreta ocho hormonas: seis del lóbulo anterior y dos del posterior. [[K1 s. 201]]' },
  ],
};

const D47_NAV = [
  ['d47-yapi', 'Función y capas'], ['d47-gecis', 'Vías de paso'], ['d47-ilac', 'Clínica: fármacos'],
  ['d47-cvo', 'Estructuras fuera de la BHE'], ['d47-p1', 'Part I'], ['d47-p2', 'Part II'], ['d47-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/47'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 47', baslik: 'Barrera hematoencefálica',
  lede: 'La barrera hematoencefálica (BHE) es una barrera fisiológica, celular y metabólica a nivel de los capilares cerebrales; restringe el paso libre de sustancias entre los capilares y el líquido extracelular (LEC) del cerebro. [[K1 s. 200]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D47_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d47-yapi">
  <h2>¿Para qué sirve la BHE y de qué se compone?</h2>
  <p class="intro">Tres capas forman un muro que aísla el cerebro de las variaciones en la composición de la sangre y casi no deja pasar las moléculas lipófobas. [[K1 s. 200]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corte de un capilar cerebral: tres capas</h3></div>
    <div data-viz="f47_katman"></div>
    <p class="viz-cap" aria-live="polite"><b>Células endoteliales.</b> Se unen entre sí mediante uniones estrechas y contienen numerosas mitocondrias. Toque una capa o compárela con el plexo coroideo. [[K1 s. 200]]</p>
    <p class="viz-foot">Corte esquemático; las dimensiones no están a escala. Los huecos del plexo coroideo solo representan su alta permeabilidad.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La BHE tiene tres funciones. La más importante es mantener un entorno extracelular constante en el SNC: las concentraciones de solutos en la sangre varían mucho y, si las neuronas estuvieran expuestas directamente a ellas, su función podría alterarse; por ejemplo, los cambios del pH plasmático y del K⁺ provocados por el ejercicio podrían suprimir la actividad neuronal. Además, protege el cerebro de las sustancias nocivas o neuroactivas que llegan con la sangre e impide que los neurotransmisores del SNC escapen a la circulación sistémica. [[K1 s. 200]]</p>
    <p>Capas: (1) endotelio con uniones estrechas; se distingue del endotelio de los capilares extracerebrales por su alta densidad de mitocondrias. (2) Membrana basal gruesa bajo el endotelio. (3) Pies astrocitarios: los astrocitos, células gliales de sostén, rodean el capilar y se adhieren a él con sus prolongaciones; secretan sustancias químicas que reducen la permeabilidad del endotelio. El plexo coroideo no está rodeado de astrocitos, por lo que su endotelio es muy permeable. [[K1 s. 200]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro describe este muro como «semejante a un capilar continuo»; sin embargo, en los capilares continuos habituales las hendiduras entre células endoteliales dejan pasar pequeñas sustancias hidrosolubles. La BHE es mucho más hermética que ellos gracias a las uniones estrechas.</div>
</section>

<section class="wrap blk ders-sec" id="d47-gecis">
  <h2>¿Cómo pasan las sustancias y cuáles quedan fuera?</h2>
  <p class="intro">Algunas moléculas de señalización y algunos nutrientes entran en el LEC cerebral por cuatro vías; otras sustancias, como las catecolaminas, no pueden pasar o su paso está estrechamente controlado. [[K1 s. 200–201]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Seleccione una molécula: ¿por qué vía atraviesa la BHE?</h3></div>
    <div data-viz="f47_gecis"></div>
    <p class="viz-cap" aria-live="polite"><b>O₂ · difusión simple.</b> La molécula pequeña y liposoluble atraviesa directamente la bicapa fosfolipídica del endotelio. Seleccione otra molécula. [[K1 s. 200]]</p>
    <p class="viz-foot">Esquemático; los símbolos de transportadores y poros son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Vía</th><th>Ejemplos</th><th>Nota</th></tr></thead>
      <tbody>
        <tr><td>Difusión simple</td><td>O₂, CO₂, etanol, hormonas esteroideas</td><td>Moléculas pequeñas y liposolubles; como en otras barreras celulares [[K1 s. 200]]</td></tr>
        <tr><td>Transporte activo</td><td>Na⁺, K⁺, Mg²⁺, Ca²⁺, Cl⁻, HCO₃⁻, H⁺</td><td>La membrana lo controla; el pH y las concentraciones iónicas pueden diferir entre la sangre y el LCR. Las abundantes mitocondrias cubren este gasto [[K1 s. 200]]</td></tr>
        <tr><td>Difusión facilitada</td><td>Glucosa (GLUT1), agua (acuaporina), L-DOPA</td><td>A favor del gradiente; GLUT1 no requiere ATP [[K1 s. 200–201]]</td></tr>
        <tr><td>Pinocitosis</td><td>Insulina (posible)</td><td>Capítulo 4 [[K1 s. 200]]</td></tr>
      </tbody>
    </table></div>
    <p>No pasan: las catecolaminas, como la noradrenalina y la dopamina. La dopamina no pasa, pero su precursor, la L-DOPA, entra por difusión facilitada; por eso se administra L-DOPA al paciente con enfermedad de Parkinson que tiene un déficit de dopamina en la sustancia negra. El transporte de aminoácidos neurotransmisores, como la glicina y el ácido glutámico, está estrechamente regulado. El amoníaco (NH₃) es pequeño y lipófilo, por lo que se esperaría que pasara; pero en los astrocitos se convierte rápidamente en glutamina y normalmente no llega a las neuronas en cantidad significativa. [[K1 s. 201]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d47-ilac">
  <h2>Importancia clínica: ¿cómo atraviesan los fármacos la BHE?</h2>
  <p class="intro">Las uniones estrechas también detienen las moléculas que llegan del exterior; la BHE es el principal obstáculo para llevar fármacos al SNC. [[K1 s. 201]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro vías e inflamación</h3></div>
    <div data-viz="f47_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Fármaco liposoluble.</b> El propofol, el tiopental, los anestésicos volátiles, las benzodiacepinas y la fenitoína pasan por difusión simple. Seleccione una vía o active la inflamación. [[K1 s. 201]]</p>
    <p class="viz-foot">Esquemático; las barras de paso solo indican la dirección y no son valores medidos (la proporción de 100 veces procede del libro).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La segunda vía es sortear la barrera: metotrexato intratecal o implante intracerebral de agentes quimioterápicos unidos a un polímero. La tercera es un transportador transmembrana: la L-DOPA entra a través del transportador de aminoácidos neutros y se convierte en dopamina en el cerebro. La cuarta es aumentar la lipofilia: la diamorfina atraviesa la barrera 100 veces más fácilmente que su compuesto original, la morfina. La inflamación también debilita la barrera; antibióticos que normalmente no pasan pueden ser eficaces en la meningitis. [[K1 s. 201]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d47-cvo">
  <h2>¿Qué estructuras quedan fuera de la BHE?</h2>
  <p class="intro">El cerebro conserva un contacto directo con la circulación para detectar la composición de la sangre y secretar hormonas: los capilares de los órganos circunventriculares son fenestrados y la BHE aquí «permite el paso». [[K1 s. 201]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Órganos circunventriculares y barrera sangre-LCR intacta</h3></div>
    <div data-viz="f47_cvo"></div>
    <p class="viz-cap" aria-live="polite"><b>Área postrema.</b> Zona gatillo quimiorreceptora: cuando hay una sustancia nociva en la sangre, envía una señal aferente al centro del vómito y desencadena el vómito. Toque una estructura o reproduzca la filtración. [[K1 s. 201]]</p>
    <p class="viz-foot">Corte esquemático de la línea media; las posiciones son aproximadas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El libro enumera estas estructuras alrededor del tercer ventrículo: el área postrema, el hipotálamo con sus osmorreceptores que vigilan la osmolaridad, la hipófisis, que vierte ocho hormonas directamente a la sangre (seis del lóbulo anterior y dos del posterior), la glándula pineal, que secreta melatonina, y el plexo coroideo, que produce LCR a partir del plasma. Aunque en estos órganos falta la BHE, la barrera sangre-LCR permanece intacta: las sustancias se filtran al órgano, pero no pueden pasar al LCR ni llegar a las neuronas cerebrales. [[K1 s. 201]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El área postrema se sitúa en el suelo del cuarto ventrículo, no del tercero, junto al óbex (así aparece también en el Capítulo 63 del libro, K1 s. 287). Las demás estructuras rodean el tercer ventrículo.</div>
</section>

<section class="wrap blk ders-sec" id="d47-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: las tres funciones y las tres capas de la BHE, la densidad de mitocondrias, el efecto de los astrocitos, la permeabilidad del plexo coroideo, las cuatro vías de paso con sus ejemplos, que GLUT1 no requiere ATP, dopamina y L-DOPA, la conversión del amoníaco en glutamina, las vías de paso de los fármacos (diamorfina 100 veces, meningitis), los órganos circunventriculares y la barrera sangre-LCR intacta. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz47-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz47-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz47-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d47-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la barrera hematoencefálica. ¿Qué sustancias pasan, cuáles no y qué importancia tiene esto para los anestesiólogos?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y función.</b> Barrera fisiológica, celular y metabólica a nivel de los capilares cerebrales; mantenimiento de una composición constante del LEC (función principal; p. ej., pH y K⁺ durante el ejercicio), protección frente a sustancias nocivas o neuroactivas, prevención de la fuga de neurotransmisores a la sangre. [[K1 s. 200]]</li>
    <li><b>Capas.</b> Endotelio con uniones estrechas y abundantes mitocondrias; membrana basal gruesa; pies astrocitarios que reducen la permeabilidad. En el plexo coroideo no hay astrocitos y el endotelio es permeable. [[K1 s. 200]]</li>
    <li><b>Vías de paso.</b> Difusión simple (O₂, CO₂, etanol, esteroides); transporte activo de iones (la sangre y el LCR pueden diferir); difusión facilitada (GLUT1, sin ATP; agua por acuaporinas); pinocitosis (insulina). [[K1 s. 200]]</li>
    <li><b>Sustancias excluidas.</b> Catecolaminas (la dopamina no pasa, la L-DOPA sí: tratamiento de la enfermedad de Parkinson); aminoácidos neurotransmisores con control estricto; el NH₃ se convierte en glutamina en el astrocito. [[K1 s. 201]]</li>
    <li><b>Fármacos.</b> Liposolubles (propofol, tiopental, volátiles, benzodiacepinas, fenitoína); sortear la barrera (metotrexato intratecal, implante intracerebral); transportador (L-DOPA); lipofilia (la diamorfina atraviesa la BHE 100 veces más fácilmente que la morfina); en la meningitis aumenta el paso de antibióticos. [[K1 s. 201]]</li>
    <li><b>Órganos circunventriculares.</b> Capilares fenestrados: área postrema, hipotálamo, hipófisis (8 hormonas: 6 del lóbulo anterior y 2 del posterior), glándula pineal, plexo coroideo; barrera sangre-LCR intacta. [[K1 s. 201]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un corte transversal de un capilar cerebral: luz, endotelio con uniones estrechas (con mitocondrias en su interior), membrana basal gruesa y, por fuera, pies astrocitarios. Junto a la pared escriba las vías de paso con cuatro flechas y sus ejemplos. [[K1 s. 200]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué en la enfermedad de Parkinson se administra L-DOPA y no dopamina? ¿Por qué la diamorfina atraviesa la BHE más fácilmente que la morfina? ¿Por qué se plantea de otro modo la elección de antibióticos en la meningitis? ¿Por qué la zona gatillo quimiorreceptora puede detectar toxinas en la sangre? Todas las respuestas están en los apartados anteriores. [[K1 s. 201]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d47-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La BHE proporciona un LEC cerebral constante, protege el cerebro de sustancias nocivas e impide la fuga de neurotransmisores a la sangre. [[K1 s. 200]]</li>
    <li>Tres capas: endotelio con uniones estrechas y abundantes mitocondrias, membrana basal gruesa y pies astrocitarios; en el plexo coroideo no hay astrocitos. [[K1 s. 200]]</li>
    <li>Las moléculas pequeñas liposolubles pasan por difusión, los iones por transporte activo, la glucosa por GLUT1, el agua por acuaporinas y la insulina por pinocitosis. [[K1 s. 200]]</li>
    <li>Las catecolaminas no pasan, la L-DOPA sí; el amoníaco se convierte en glutamina en el astrocito. [[K1 s. 201]]</li>
    <li>Los fármacos pueden entrar por su liposolubilidad, al sortear la barrera, mediante un transportador o si se aumenta su lipofilia; la inflamación debilita la barrera. [[K1 s. 201]]</li>
    <li>Los capilares fenestrados de los órganos circunventriculares permiten detectar la composición de la sangre y secretar hormonas; la barrera sangre-LCR sigue intacta. [[K1 s. 201]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="47"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/46">← Capítulo 46 · Líquido cefalorraquídeo</a>
    <a href="#/dersler/fizyoloji/48">Siguiente: Capítulo 48 · Flujo sanguíneo cerebral →</a>
  </nav>
</section>`,
};
