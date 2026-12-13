/* Fizyoloji Bölüm 3 · Genetik (K1 s. 9–12). Ders metni, sorular ve bileşenler bu atlas için yazılmıştır;
   kitaptan metin ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile İngilizce özgün sayfaya bağlanır;
   kitapta olmayan kısa açıklamalar "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz03-1'] = {
  no: 1, kok: 'Sobre cromosomas, ADN y ARN:', kagit: 'Paper A · fisiología, Capítulo 3', kaynak: '[[K1 s. 9–11]]',
  onermeler: [
    { t: 'La adenina y la guanina son bases púricas; la timina y la citosina son bases pirimidínicas.', d: true, n: 'Verdadero. Las nucleobases se dividen en dos grupos según su estructura química: A y G son purinas; T y C, pirimidinas. [[K1 s. 9]]' },
    { t: 'Las dos cadenas de ADN que forman la doble hélice discurren en el mismo sentido (paralelas).', d: false, n: 'Falso. Las dos cadenas son antiparalelas, es decir, discurren en sentidos opuestos: frente al extremo 5′ de una se encuentra el extremo 3′ de la otra. [[K1 s. 9–10]]' },
    { t: 'Una célula somática contiene 22 pares de autosomas y un par de cromosomas sexuales (alosomas).', d: true, n: 'Verdadero. En total hay 46 cromosomas (23 pares): 22 pares de autosomas y un par de alosomas (XX o XY). [[K1 s. 9]]' },
    { t: 'El ARN contiene uracilo en lugar de timina.', d: true, n: 'Verdadero. Es una de las tres diferencias que el libro enumera entre el ARN y el ADN; las otras dos son el grupo hidroxilo adicional del azúcar y que el ARN suele ser monocatenario. [[K1 s. 10]]' },
    { t: 'Las células gaméticas (espermatozoide y óvulo) contienen 46 cromosomas.', d: false, n: 'Falso. Los gametos son haploides: portan 23 cromosomas no emparejados. Al fusionarse dos gametos se forma una célula diploide con 23 pares de cromosomas. [[K1 s. 9]] [[K1 s. 11]]' },
  ],
};
VERI.sorular['fiz03-2'] = {
  no: 2, kok: 'Sobre la síntesis de proteínas y las mutaciones génicas:', kagit: 'Paper A · fisiología, Capítulo 3', kaynak: '[[K1 s. 10–11]]',
  onermeler: [
    { t: 'El codón GCA codifica glutamina.', d: false, n: 'Falso. En el ejemplo del libro, GCA codifica alanina. La glutamina la codifica CAG, el codón que se repite en la enfermedad de Huntington. [[K1 s. 10–11]]' },
    { t: 'La transcripción ocurre en el núcleo; el ARNm formado va a los ribosomas del citoplasma para la síntesis de proteínas.', d: true, n: 'Verdadero. El ARNm se forma en el núcleo como copia de un segmento concreto del ADN y luego sale del núcleo hacia los ribosomas del citoplasma. El libro lo explica a través de los ribosomas del RE rugoso; para los ribosomas libres, véase la Nota del Atlas en la sección de ARN. [[K1 s. 10]]' },
    { t: 'La inserción o la deleción de un solo nucleótido en la secuencia codificante desplaza el marco de lectura a partir de ese punto.', d: true, n: 'Verdadero. Como los nucleótidos se leen en grupos de tres para formar codones, la inserción o la deleción de un nucleótido desplaza todos los tripletes siguientes; por eso estas mutaciones pueden ser mucho más graves que las mutaciones puntuales. [[K1 s. 11]]' },
    { t: 'ΔF508, la mutación más frecuente de la fibrosis quística, es una mutación puntual en la que se copia mal un solo nucleótido.', d: false, n: 'Falso. ΔF508 es una deleción: se eliminan tres nucleótidos y a la proteína le falta la fenilalanina (F) de la posición 508. [[K1 s. 11]]' },
    { t: 'En la drepanocitosis, en el gen de la cadena β de la hemoglobina el codón del sexto aminoácido se lee GTG en lugar de GAG; la valina sustituye al ácido glutámico.', d: true, n: 'Verdadero. Es una mutación puntual en el gen de la cadena β de la hemoglobina, en el cromosoma 11 (GUG en lugar de GAG en el ARNm); la valina apolar sustituye al ácido glutámico polar y, con baja presión de O₂, la Hb se agrega. [[K1 s. 11]]' },
  ],
};
VERI.sorular['fiz03-3'] = {
  no: 3, kok: 'Sobre la herencia mendeliana y la penetrancia:', kagit: 'Paper A · fisiología, Capítulo 3', kaynak: '[[K1 s. 11–12]]',
  onermeler: [
    { t: 'La fibrosis quística y la enfermedad de Wilson se heredan de forma autosómica dominante.', d: false, n: 'Falso. En el libro ambas, junto con la drepanocitosis, son ejemplos de enfermedad autosómica recesiva. Los ejemplos autosómicos dominantes son la miocardiopatía hipertrófica, la enfermedad renal poliquística y la distrofia miotónica. [[K1 s. 11–12]]' },
    { t: 'Si ambos progenitores son heterocigotos (Aa), la probabilidad de que cada hijo padezca una enfermedad autosómica recesiva es del 25%.', d: true, n: 'Verdadero. En el cruce Aa × Aa las probabilidades son 25% AA (sano), 50% Aa (portador) y 25% aa (enfermo, homocigoto). [[K1 s. 12]]' },
    { t: 'En una enfermedad recesiva ligada al X, todos los hijos varones de una madre portadora y un padre sano están enfermos.', d: false, n: 'Falso. La mitad de los hijos varones están enfermos y la otra mitad sanos; la mitad de las hijas son portadoras y la otra mitad sanas. Sobre el total de hijos, cada grupo es del 25%. [[K1 s. 12]]' },
    { t: 'La miocardiopatía hipertrófica se hereda de forma autosómica dominante y su penetrancia es de aproximadamente el 70%.', d: true, n: 'Verdadero. De cada 100 personas que heredan la mutación, aproximadamente 70 desarrollan la enfermedad: penetrancia incompleta. La neurofibromatosis, en cambio, es un ejemplo de penetrancia completa. [[K1 s. 11–12]] Nota del Atlas: el 70% es el valor aproximado que da el libro; en la miocardiopatía hipertrófica la penetrancia aumenta con la edad y varía según el gen.' },
    { t: 'En la enfermedad de Huntington, el aumento del número de repeticiones CAG de una generación a otra puede hacer que la enfermedad aparezca a edades más tempranas o con mayor gravedad en las generaciones siguientes.', d: true, n: 'Verdadero. La región repetida es inestable y tiende a alargarse en cada generación; esto se denomina anticipación. [[K1 s. 11]]' },
  ],
};

const D03_NAV = [['d03-kromozom', 'Cromosoma'], ['d03-dna', 'ADN y ARN'], ['d03-sentez', 'Del gen a la proteína'], ['d03-mutasyon', 'Mutaciones génicas'], ['d03-mayoz', 'Diploide, haploide, meiosis'], ['d03-kalitim', 'Herencia mendeliana'], ['d03-penetrans', 'Penetrancia'], ['d03-p1', 'Part I'], ['d03-p2', 'Part II'], ['d03-ozet', 'Resumen']];

SAYFALAR['dersler/fizyoloji/03'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 1 · Conocimientos básicos · Capítulo 3', baslik: 'Genética',
  lede: '¿Dónde y cómo se almacena el código genético en la célula, cómo se lee y se traduce a proteína, qué enfermedades causan los errores de copia y cómo se transmiten los rasgos de una generación a otra? [[K1 s. 9–12]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D03_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d03-kromozom">
  <h2>Cromosoma: ADN empaquetado</h2>
  <p class="intro">El código genético se almacena como ADN empaquetado en el núcleo de cada célula; cuando la célula se prepara para dividirse, este paquete se convierte en cromosomas. [[K1 s. 9]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Del núcleo al cromosoma</h3></div>
    <div data-viz="f03_kromozom"></div>
    <p class="viz-cap" aria-live="polite">La cromatina densa del núcleo se organiza, antes de la división, en cromosomas filamentosos; cada cromosoma es una única molécula de ADN enrollada. La célula tiene 46 cromosomas (23 pares): 22 pares de autosomas y 1 par de alosomas (XX o XY); el gameto, 23. [[K1 s. 9]]</p>
    <p class="viz-foot">Dibujo esquemático; las longitudes de los cromosomas guardan aproximadamente sus proporciones reales.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Ambos tipos de cromosomas portan ADN; solo los alosomas (cromosomas sexuales) determinan el sexo del individuo. [[K1 s. 9]]</p>
    <p>El Proyecto Genoma Humano secuenció en 2003 todos los genes humanos e inauguró la «era del genoma». La genética cambió radicalmente la medicina, pero todavía se conoce mal la importancia de la mayoría de los genes en el fenotipo; este será uno de los principales temas de la investigación fisiológica en el futuro. [[K1 s. 9]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-dna">
  <h2>ADN y ARN: cadenas de cuatro letras</h2>
  <p class="intro">El ADN es un polímero formado por una sucesión de cuatro tipos de nucleótidos; por lo general se une a una segunda cadena complementaria y se enrolla formando una doble hélice. [[K1 s. 9]]</p>
  <div class="viz"><div data-viz="f03_dna"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cada cadena tiene dos componentes. El <b>esqueleto de azúcar–fosfato</b> es la alternancia de desoxirribosa y fosfato; los azúcares son pentosas de cinco carbonos producidas en la vía de las pentosas fosfato (Capítulo 77). Las cuatro <b>nucleobases</b>, cuya secuencia constituye el código genético, son guanina (G), adenina (A), timina (T) y citosina (C); A y G son <b>purinas</b>; T y C, <b>pirimidinas</b>. [[K1 s. 9]]</p>
    <p>Las cadenas son <b>antiparalelas</b>: discurren en sentidos opuestos [[K1 s. 9–10]]. Encajan como un rompecabezas: C forma un <b>par complementario</b> solo con G y A solo con T; una A no puede situarse frente a otra A, de modo que las secuencias de las dos cadenas deben corresponderse por completo. Los <b>enlaces de hidrógeno</b> mantienen unidas las bases emparejadas. [[K1 s. 9]]</p>
    <p>El ARN también está formado por bases dispuestas sobre un esqueleto de azúcar–fosfato, pero tiene tres diferencias: su azúcar posee un grupo hidroxilo que el azúcar del ADN no tiene (de ahí el nombre «desoxi»), lleva uracilo (U) en lugar de timina y suele ser monocatenario, sin una pareja antiparalela con la que formar una doble hélice. El botón «Si fuera ARN» de la figura muestra estas diferencias. [[K1 s. 10]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro considera el enlace de hidrógeno «un tipo especialmente fuerte de interacción de van der Waals»; en bioquímica, el enlace de hidrógeno es una interacción no covalente distinta de las fuerzas de van der Waals y más fuerte. La unidad de la cadena que el libro llama «nucleósido» al describir los codones y las mutaciones es el nucleótido (base + azúcar + fosfato; el nucleósido no tiene fosfato).</div>
</section>

<section class="wrap blk ders-sec" id="d03-sentez">
  <h2>Del gen a la proteína: tipos de ARN y codón</h2>
  <p class="intro">El código permanece fijo en el núcleo, mientras que la maquinaria que fabrica la proteína (retículo endoplásmico y aparato de Golgi, Capítulo 2) está en el citoplasma; el ARN resuelve este problema: se forma en el núcleo como copia del código y se transporta al citoplasma. [[K1 s. 9–10]]</p>
  <div class="viz"><div data-viz="f03_sentez"></div></div>
  <div class="tbl-wrap" style="margin-top:16px">
    <table class="tbl">
      <thead><tr><th>Tipo de ARN</th><th>¿Dónde se encuentra y qué función cumple?</th></tr></thead>
      <tbody>
        <tr><th>ARNm · mensajero</th><td>Se forma en el núcleo como copia de un segmento concreto del ADN (<b>transcripción</b>); sale del núcleo y va a los ribosomas del RE rugoso, la fábrica de proteínas de la célula. [[K1 s. 10]]</td></tr>
        <tr><th>ARNt · de transferencia</th><td>Recoge en el citoplasma los 20 aminoácidos y los lleva al ribosoma; según el libro, existen 20 tipos de ARNt. [[K1 s. 10]]</td></tr>
        <tr><th>ARNr · ribosómico</th><td>En el ribosoma coloca los ARNt cargados con aminoácidos en los lugares correctos a lo largo de la secuencia del ARNm; los aminoácidos se unen y la proteína terminada queda libre. [[K1 s. 10]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>codón</b> es una secuencia de tres nucleótidos del ARNm que codifica un único aminoácido: GCA codifica alanina. El triplete del ARNt que se une al ARNm es la pieza complementaria del codón (<b>anticodón</b>): la pareja de GCA es CGU, es decir, el ARNt con anticodón CGU transporta alanina. [[K1 s. 10]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Como el código genético es degenerado (61 codones con sentido, 20 aminoácidos), muchos aminoácidos son transportados por más de un tipo de ARNt; hay más de 20 tipos de ARNt. No todas las proteínas se fabrican en el RE rugoso: las proteínas que permanecerán en el citosol se sintetizan en ribosomas libres.</div>
</section>

<section class="wrap blk ders-sec" id="d03-mutasyon">
  <h2>Importancia clínica: mutaciones génicas</h2>
  <p class="intro">Un error producido durante la copia (replicación) o la reparación del ADN se transporta con el ARNm hasta el ribosoma y se traduce en una proteína anómala con consecuencias clínicas. [[K1 s. 11]]</p>
  <div class="viz"><div data-viz="f03_mutasyon"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Hay tres tipos frecuentes de error: la <b>mutación puntual</b> (copia errónea de un solo nucleótido), la <b>deleción</b> (eliminación de uno o más nucleótidos) y la <b>inserción</b> (intercalación de una secuencia corta de ADN). La deleción y la inserción pueden ser mucho más graves que la mutación puntual: si el marco de lectura se desplaza, el ADN codifica una proteína claramente alterada. [[K1 s. 11]]</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card clin"><span class="tag clin">Mutación puntual</span><h3>Drepanocitosis</h3><p>En el gen de la cadena β de la hemoglobina, en el cromosoma 11, el codón del sexto aminoácido se lee GTG (valina) en lugar de GAG (ácido glutámico). La valina apolar sustituye al ácido glutámico polar; con baja presión de O₂, la Hb se agrega y cambia la forma del eritrocito. [[K1 s. 11]]</p></div>
    <div class="card clin"><span class="tag clin">Deleción</span><h3>Fibrosis quística</h3><p>Mutación en el gen CFTR, que codifica el canal transmembrana de Cl⁻: disminuye la permeabilidad de la membrana al Cl⁻ y, con ella, la salida de agua de la célula. El epitelio ciliado no puede eliminar la secreción espesada; se obstruyen las vías aéreas pequeñas (neumonía), los conductos pancreáticos (se bloquea el flujo de enzimas digestivas) y el conducto deferente (desarrollo incompleto en el varón, infertilidad). Se han descrito más de 1000 mutaciones; en la más frecuente, ΔF508, se eliminan tres nucleótidos y a la proteína le falta la fenilalanina (F) de la posición 508. [[K1 s. 11]]</p></div>
    <div class="card clin"><span class="tag clin">Repetición de trinucleótidos</span><h3>Enfermedad de Huntington</h3><p>Enfermedad neurodegenerativa; su causa es la intercalación de fragmentos repetidos de ADN: en el gen de Huntington, en el cromosoma 4, el codón de glutamina CAG se repite muchas veces seguidas (enfermedad por repetición de trinucleótidos). La región se vuelve inestable y el número de repeticiones tiende a aumentar en cada generación; la enfermedad puede aparecer a edades más tempranas o con mayor gravedad en las generaciones siguientes: <b>anticipación</b>. [[K1 s. 11]]</p></div>
  </div>
  <div class="viz" style="margin-top:16px"><div data-viz="f03_tekrar"></div></div>
</section>

<section class="wrap blk ders-sec" id="d03-mayoz">
  <h2>Células diploides y haploides: meiosis</h2>
  <p class="intro">Casi todas las células humanas son <b>diploides</b>, con 46 cromosomas (23 pares); los gametos (espermatozoide, óvulo) son <b>haploides</b>, con 23 cromosomas no emparejados. [[K1 s. 11]]</p>
  <div class="viz"><div data-viz="f03_gamet"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cuando los gametos se fusionan, sus cromosomas se emparejan y se forma una nueva célula con 23 pares. En la <b>meiosis</b>, en la que se forman los gametos, el azar determina cuál de los dos miembros de cada par pasa al gameto; por eso una persona puede producir, en teoría, 2²³ (≈ 8,4 millones) de gametos distintos, y una pareja, 2⁴⁶ hijos distintos. [[K1 s. 11]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-kalitim">
  <h2>Herencia mendeliana</h2>
  <p class="intro">Para cada carácter existen al menos dos alelos, uno de la madre y otro del padre; la interacción entre ellos determina si la persona manifestará ese rasgo. [[K1 s. 11]]</p>
  <div class="viz"><div data-viz="f03_kalitim"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>carácter</b> (rasgo) es la característica que codifica un gen (fenotipo): puede ser visible, como el color de los ojos, o no visible, como una proteína plasmática. Cada forma distinta de un gen es un <b>alelo</b> (p. ej., los alelos de ojos azules y de ojos marrones). Los alelos <b>dominantes</b> (letra mayúscula) enmascaran el efecto de los alelos <b>recesivos</b> (letra minúscula). [[K1 s. 11]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px">
    <table class="tbl">
      <thead><tr><th>Modo de herencia</th><th>¿Cuándo aparece el fenotipo?</th><th>Cruce del libro</th><th>Ejemplos</th></tr></thead>
      <tbody>
        <tr><th>Autosómica dominante</th><td>Basta un solo alelo de la enfermedad (<b>A</b>a; la A en negrita es el alelo de la enfermedad); según el libro, uno de los progenitores también está enfermo. [[K1 s. 11]]</td><td>Enfermo (<b>A</b>a) × sano (aa): 50% enfermos, 50% sanos [[K1 s. 11–12]]</td><td>Miocardiopatía hipertrófica, enfermedad renal poliquística, distrofia miotónica [[K1 s. 11]]</td></tr>
        <tr><th>Autosómica recesiva</th><td>Solo si ambos alelos son recesivos (aa, homocigoto); los progenitores suelen ser portadores sin manifestar la enfermedad (heterocigotos, Aa). [[K1 s. 11–12]]</td><td>Aa × Aa: 25% AA (sano), 50% Aa (portador), 25% aa (enfermo) [[K1 s. 12]]</td><td>Drepanocitosis, enfermedad de Wilson, fibrosis quística [[K1 s. 12]]</td></tr>
        <tr><th>Recesiva ligada al X</th><td>El gen está en el cromosoma X; por lo general solo enferma el varón (XY), mientras que en la mujer (XX) el alelo normal del otro X protege. [[K1 s. 12]]</td><td>Madre portadora × padre sano: 25% hijas portadoras, 25% hijas sanas, 25% hijos sanos, 25% hijos enfermos [[K1 s. 12]]</td><td>Hemofilia A, distrofia muscular de Duchenne, daltonismo rojo–verde [[K1 s. 12]]</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin:12px 0 0;max-width:80ch">Las enfermedades recesivas suelen dar síntomas a edades más tempranas, a menudo desde el nacimiento; las dominantes aparecen con frecuencia en la edad adulta joven. [[K1 s. 12]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Una enfermedad autosómica dominante también puede aparecer sin un progenitor enfermo: por una mutación nueva (de novo; p. ej., la mayoría de los casos de acondroplasia) o a partir de un progenitor que no manifiesta la enfermedad por penetrancia incompleta. En el varón, los genes del X tienen una sola copia (hemicigoto); la regla de «al menos dos alelos» no se aplica a estos genes, y ese es el motivo por el que la enfermedad recesiva ligada al X se manifiesta en el varón.</div>
</section>

<section class="wrap blk ders-sec" id="d03-penetrans">
  <h2>Penetrancia y herencia compleja</h2>
  <p class="intro">La herencia mendeliana describe la transmisión del genotipo, pero heredar el genotipo no siempre significa manifestar el fenotipo; la proporción en que el genotipo se expresa en el fenotipo se denomina <b>penetrancia</b>. [[K1 s. 12]]</p>
  <div class="viz"><div data-viz="f03_penetrans"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>La penetrancia de la miocardiopatía hipertrófica es de aproximadamente el 70%: de cada 100 personas que heredan la mutación, unas 70 desarrollan la enfermedad (<b>penetrancia incompleta</b>). En la neurofibromatosis la penetrancia es del 100% (<b>penetrancia completa</b>). La penetrancia incompleta afecta sobre todo a enfermedades autosómicas dominantes y, a veces, a las autosómicas recesivas. [[K1 s. 12]]</p>
    <p>La mayoría de los rasgos hereditarios no siguen las reglas mendelianas de un solo gen: la diabetes y la cardiopatía isquémica pueden darse en la familia, pero su herencia es mucho más compleja; con frecuencia es poligénica, se asocia a la edad e incluye factores ambientales además de los genéticos. [[K1 s. 12]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en definiciones, cifras y asociaciones: qué base es púrica y cuál pirimidínica; cómo se distinguen el ADN y el ARN; qué hace cada tipo de ARN; qué aminoácido codifica cada codón; qué mutación causa qué enfermedad; los modos de herencia, sus probabilidades y la penetrancia. Las preguntas siguientes se han redactado para este Atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz03-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz03-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz03-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d03-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la estructura del ADN. ¿Cómo se convierte la información de un gen en proteína y cómo puede causar una enfermedad el cambio de una sola base?»</b></p><p class="small muted" style="margin-top:6px">Pregunta redactada para este Atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>¿Dónde se almacena?</b> En el núcleo, como cromatina; al prepararse para la división se organiza en cromosomas. 46 cromosomas (23 pares): 22 pares de autosomas y un par de alosomas; en los gametos, 23. [[K1 s. 9]]</li>
    <li><b>Dibuje la estructura del ADN.</b> Esqueleto de desoxirribosa–fosfato y cuatro bases (A y G purinas; T y C pirimidinas). Dos cadenas antiparalelas, pares complementarios A–T y C–G, enlaces de hidrógeno entre las bases emparejadas. [[K1 s. 9–10]]</li>
    <li><b>Diferencias del ARN.</b> Grupo hidroxilo adicional en el azúcar, U en lugar de T, generalmente monocatenario. Tres tipos: ARNm, ARNt, ARNr. [[K1 s. 10]]</li>
    <li><b>Del gen a la proteína.</b> Por transcripción se forma ARNm en el núcleo y va al ribosoma. Cada codón codifica un aminoácido (salvo los codones de parada); el anticodón del ARNt se empareja con el codón (GCA–CGU, alanina); el ARNr coloca los ARNt y los aminoácidos se unen entre sí. [[K1 s. 10]]</li>
    <li><b>Tipos de mutación.</b> Mutación puntual, deleción, inserción. ¿Por qué es más grave el desplazamiento del marco de lectura? Cambian todos los codones siguientes. [[K1 s. 11]]</li>
    <li><b>Termine con un ejemplo clínico.</b> Drepanocitosis: cromosoma 11, cadena β, sexto aminoácido GAG → GTG (Glu → Val); con baja presión de O₂, la Hb se agrega y cambia la forma del eritrocito. Autosómica recesiva: cada hijo de dos progenitores portadores tiene un 25% de probabilidad de padecer la enfermedad y un 50% de ser portador. [[K1 s. 11–12]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es la «escalera» del ADN: dos esqueletos, extremos 5′ y 3′, peldaños A–T y C–G. Como segundo dibujo, el cuadro 2 × 2 del cruce autosómico recesivo.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué mutación se asocia a la fibrosis quística, a qué órganos afecta la enfermedad y cómo se manifiesta en ellos? ¿Qué es la anticipación en la enfermedad de Huntington? ¿Cuáles son las probabilidades de enfermedad recesiva ligada al X en los hijos de una madre portadora? ¿Qué es la penetrancia? Ponga un ejemplo. Todas las respuestas están más arriba. [[K1 s. 11–12]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d03-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>46 cromosomas (23 pares): 22 pares de autosomas y un par de alosomas (XX o XY); los alosomas determinan el sexo. Los gametos portan 23 cromosomas. [[K1 s. 9]]</li>
    <li>ADN: esqueleto de desoxirribosa–fosfato y cuatro bases; A y G son purinas, T y C pirimidinas. Doble hélice antiparalela, pares A–T y C–G, enlaces de hidrógeno. [[K1 s. 9]]</li>
    <li>ARN: hidroxilo adicional en el azúcar, U en lugar de T, generalmente monocatenario. El ARNm transporta el código (transcripción), el ARNt aporta los aminoácidos y el ARNr los coloca y los une. [[K1 s. 10]]</li>
    <li>Un codón es una secuencia de tres bases del ARNm que codifican un aminoácido (GCA = alanina); el anticodón es su pareja en el ARNt (CGU). [[K1 s. 10]]</li>
    <li>Mutaciones: puntual, deleción, inserción; si el marco de lectura se desplaza, el resultado puede ser mucho más grave que el de una mutación puntual. Drepanocitosis GAG → GTG (Glu → Val); fibrosis quística, ΔF508 en CFTR; en Huntington, repetición CAG y anticipación. [[K1 s. 11]]</li>
    <li>En la meiosis los pares se separan al azar: en teoría, 2²³ gametos distintos y, para una pareja, 2⁴⁶ hijos distintos. [[K1 s. 11]]</li>
    <li>Autosómica dominante Aa × aa: 50% enfermos. Autosómica recesiva Aa × Aa: 25% enfermos, 50% portadores. Recesiva ligada al X, madre portadora: la mitad de los hijos varones enfermos y la mitad de las hijas portadoras. [[K1 s. 11–12]]</li>
    <li>Penetrancia: aproximadamente 70% en la miocardiopatía hipertrófica y 100% en la neurofibromatosis. La mayoría de los rasgos hereditarios son poligénicos e interactúan con el ambiente. [[K1 s. 12]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="3"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/02">← Capítulo 2 · Componentes y función de la célula</a>
    <a href="#/dersler/fizyoloji/04">Siguiente: Capítulo 4 · Membrana celular →</a>
  </nav>
</section>`,
};
