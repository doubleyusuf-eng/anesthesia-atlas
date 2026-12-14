/* Fizyoloji Bölüm 73 · Transfüzyon (K1 İngilizce baskı s. 350–355).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz73-1'] = {
  no: 1, kok: 'Sobre los sistemas de grupos sanguíneos ABO y Rh:', kagit: 'Paper A · fisiología, Capítulo 73', kaynak: '[[K1 s. 350–351]]',
  onermeler: [
    { t: 'Los antígenos ABO son de naturaleza polipeptídica.', d: false, n: 'Falso. Los antígenos ABO son hidratos de carbono; se forman añadiendo azúcares al antígeno H, el disacárido central presente en todos los hematíes. [[K1 s. 350]]' },
    { t: 'El antígeno A es un trisacárido formado al añadir N-acetilgalactosamina al antígeno H.', d: true, n: 'Verdadero. En el antígeno B, el azúcar añadido al antígeno H es la D-galactosa. [[K1 s. 350]]' },
    { t: 'Los anticuerpos anti-A y anti-B no existen al nacer; aparecen en el plasma a partir del 6.º mes aproximadamente.', d: true, n: 'Verdadero. Se cree que se desarrollan en respuesta a antígenos ambientales químicamente similares a los antígenos ABO. [[K1 s. 350–351]]' },
    { t: 'Los anticuerpos anti-A y anti-B son de tipo IgG y atraviesan la placenta.', d: false, n: 'Falso. Son de tipo IgM y no atraviesan la placenta; si pudieran hacerlo, los hematíes de todo feto con un grupo ABO distinto del de la madre serían atacados. [[K1 s. 351]]' },
    { t: 'Las personas RhD negativas solo producen anticuerpos anti-D tras el contacto con hematíes RhD positivos.', d: true, n: 'Verdadero. A diferencia de los anticuerpos ABO, el anti-D no se forma espontáneamente; se adquiere por una transfusión incompatible o por hemorragia fetomaterna y suele ser IgG. [[K1 s. 351]]' },
  ],
};
VERI.sorular['fiz73-2'] = {
  no: 2, kok: 'Sobre las reacciones transfusionales, las pruebas cruzadas y los componentes sanguíneos:', kagit: 'Paper A · fisiología, Capítulo 73', kaynak: '[[K1 s. 351–353]]',
  onermeler: [
    { t: 'La reacción transfusional hemolítica tardía aparece a los 7–21 días después de la transfusión.', d: true, n: 'Verdadero. Un anticuerpo residual de un contacto previo, a un título bajo no detectable en el laboratorio, desencadena una respuesta secundaria; la síntesis de nueva IgG requiere tiempo. [[K1 s. 351–352]]' },
    { t: 'En la prueba cruzada mayor se mezclan los hematíes del receptor con el plasma del donante.', d: false, n: 'Falso. Esa es la prueba cruzada menor. En la mayor se mezcla el suero del receptor con los hematíes del donante; la aglutinación indica incompatibilidad. [[K1 s. 352]]' },
    { t: 'Las plaquetas se conservan a 4 °C para evitar la proliferación bacteriana.', d: false, n: 'Falso. A 4 °C pierden rápidamente su función, por lo que se conservan a temperatura ambiente (caducidad de 5 días); por ello, su transfusión conlleva un alto riesgo de septicemia. [[K1 s. 353]]' },
    { t: 'El crioprecipitado es rico en factor VIII, factor XIII, fibrinógeno y factor de von Willebrand.', d: true, n: 'Verdadero. Se usa en los déficits de factores de la coagulación y en la hipofibrinogenemia. [[K1 s. 352]]' },
    { t: 'Los concentrados de hematíes tienen una caducidad de 1 año a 4 °C.', d: false, n: 'Falso. La caducidad del concentrado de hematíes es de 42 días; 1 año es la del PFC conservado a –30 °C. [[K1 s. 352]]' },
  ],
};
VERI.sorular['fiz73-3'] = {
  no: 3, kok: 'Sobre las complicaciones de la transfusión y la transfusión masiva:', kagit: 'Paper A · fisiología, Capítulo 73', kaynak: '[[K1 s. 353–354]]',
  onermeler: [
    { t: 'La reacción febril no hemolítica se produce cuando los anticuerpos del plasma del donante se unen a los leucocitos del receptor.', d: false, n: 'Falso. Los anticuerpos del receptor reaccionan con los antígenos de los pocos leucocitos presentes en la sangre del donante; es poco frecuente desde la leucorreducción universal. [[K1 s. 353]]' },
    { t: 'En la transfusión masiva, el citrato quela el Ca²⁺ y puede causar hipotensión y prolongación del QT.', d: true, n: 'Verdadero. El citrato abunda sobre todo en el PFC y en el concentrado de plaquetas; el tratamiento consiste en administrar 10 mL de cloruro de calcio al 10%. [[K1 s. 354]]' },
    { t: 'El pH de una unidad de concentrado de hematíes es más alto que el del plasma.', d: false, n: 'Falso. El pH es de ≈ 6,8; durante el almacenamiento, se acumula lactato por el metabolismo anaerobio de los hematíes. [[K1 s. 354]]' },
    { t: 'La acidosis y la hipotermia favorecen la hiperpotasemia al impedir que el K⁺ vuelva a entrar en los hematíes tras la transfusión.', d: true, n: 'Verdadero. El K⁺ que sale del hematíe durante el almacenamiento vuelve a la célula tras la transfusión; este retorno se ve dificultado en la acidosis y la hipotermia. [[K1 s. 354]]' },
    { t: 'La hipotermia desplaza a la izquierda la curva de disociación de la oxihemoglobina y reduce la oxigenación tisular.', d: true, n: 'Verdadero. Además, la hipotermia se asocia a coagulopatía, arritmias y peor evolución; hay que calentar toda la sangre y los fluidos y calentar activamente al paciente. [[K1 s. 354]]' },
  ],
};

const D73_NAV = [
  ['d73-abo', 'Antígenos y ABO'], ['d73-rh', 'Rh y enfermedad por Rh'], ['d73-uyum', 'Compatibilidad y prueba cruzada'],
  ['d73-urun', 'Componentes sanguíneos'], ['d73-komp', 'Otras complicaciones'], ['d73-salvage', 'Autóloga y recuperación celular'],
  ['d73-masif', 'Transfusión masiva'], ['d73-ikame', 'Sustitutos de la sangre'],
  ['d73-p1', 'Part I'], ['d73-p2', 'Part II'], ['d73-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/73'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 7 · Capítulo 73', baslik: 'Transfusión',
  lede: 'La transfusión consiste en comprobar la compatibilidad entre los antígenos de la superficie de los hematíes y los anticuerpos del receptor. Aunque haya compatibilidad, la sangre almacenada, los riesgos no inmunológicos y los grandes volúmenes plantean sus propios problemas. [[K1 s. 350–355]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D73_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d73-abo">
  <h2>Antígenos eritrocitarios y sistema ABO</h2>
  <p class="intro">El hematíe es una «bolsa de hemoglobina», pero la superficie de la bolsa varía de una persona a otra: antígenos determinados genéticamente presentan la célula al sistema inmunitario. [[K1 s. 350]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro grupos: azúcares en la membrana, anticuerpos en el plasma</h3></div>
    <div data-viz="f73_abo"></div>
    <p class="viz-cap" aria-live="polite"><b>Grupo O (44%).</b> El hematíe solo porta el antígeno H central; el plasma contiene IgM anti-A y anti-B. Seleccione otro grupo. [[K1 s. 350–351]]</p>
    <p class="viz-foot">Esquemático; las cadenas de azúcares y el número de anticuerpos son ilustrativos. Las frecuencias corresponden a la población del Reino Unido.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los antígenos de superficie del hematíe pueden ser polipéptidos, polisacáridos o glucoproteínas. Entre al menos 30 sistemas, los más importantes son el <b>ABO</b> y el <b>Rhesus (Rh)</b>; entre los sistemas menores figuran Kell, MNS, Lewis, P y Duffy. [[K1 s. 350]]</p>
    <p>El ABO fue el primero en descubrirse y sigue siendo el más importante para la transfusión; sus antígenos son hidratos de carbono. Todo hematíe tiene un núcleo disacárido, el <b>antígeno H</b>. En el grupo A se le añade N-acetilgalactosamina y en el B, D-galactosa, con lo que se forman dos trisacáridos distintos; el grupo O no tiene azúcar adicional y el AB porta ambos. [[K1 s. 350]]</p>
    <p>El sistema inmunitario produce anticuerpos contra fragmentos extraños presentados por las células presentadoras de antígeno (Capítulo 75). Hay dos vías para que aparezca un anticuerpo contra un antígeno eritrocitario: el contacto con hematíes extraños (transfusión, desprendimiento placentario) o antígenos ambientales (alimentos, bacterias) químicamente similares al antígeno eritrocitario extraño, es decir, la reacción cruzada. [[K1 s. 350]]</p>
    <p>Los anticuerpos ABO se forman por la segunda vía: no existen al nacer, aparecen en el plasma a partir del 6.º mes aproximadamente y cada persona produce anticuerpos contra el antígeno que no porta. Son <b>IgM</b> y no atraviesan la placenta; si pudieran hacerlo, los hematíes de todo feto con un grupo ABO distinto del de la madre serían atacados. [[K1 s. 350–351]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-rh">
  <h2>Sistema Rh y enfermedad por Rh</h2>
  <p class="intro">El Rh es el segundo sistema más importante en la transfusión; se diferencia del ABO en que el anti-D solo se forma tras el contacto con sangre RhD positiva y es una IgG que atraviesa la placenta. [[K1 s. 350–351]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Madre RhD negativa, feto RhD positivo: paso a paso</h3></div>
    <div data-viz="f73_rh"></div>
    <p class="viz-cap" aria-live="polite"><b>1/5 · Primer embarazo.</b> La madre es RhD negativa y el feto RhD positivo; la madre no tiene anti-D. Pulse el botón Siguiente. [[K1 s. 351]]</p>
    <p class="viz-foot">Esquemático; el número de células y de anticuerpos es ilustrativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Su nombre procede del mono rhesus, cuya sangre se utilizó en el descubrimiento. Hasta hoy se han hallado 50 antígenos Rh; los más importantes son D, C, c, E y e. Cuando se habla de «Rh positivo», «factor Rh positivo» o «RhD positivo», se alude al <b>antígeno D</b>: una gran proteína de membrana de 30 kDa que se considera una posible subunidad de un transportador de amoníaco. En el Reino Unido, aproximadamente el 85% de la población es RhD positiva. [[K1 s. 350]]</p>
    <p>El 15% RhD negativo no produce el anticuerpo espontáneamente. El anti-D se adquiere por dos vías: la administración de sangre RhD positiva a un paciente RhD negativo o la <b>hemorragia fetomaterna</b> (parto, aborto, traumatismo, desprendimiento placentario). Estos anticuerpos suelen ser IgG y atraviesan la placenta. [[K1 s. 351]]</p>
    <p><b>Importancia clínica.</b> La IgG anti-D ataca los hematíes del feto RhD positivo en el mismo embarazo o en los siguientes: el feto desarrolla anemia grave y, si llega a nacer, aparece la enfermedad hemolítica del recién nacido (enfermedad por Rh). A la madre RhD negativa se le administra inmunoglobulina anti-RhD por vía parenteral una o dos veces durante el embarazo y en el parto; esta IgG se une a los hematíes fetales que han pasado a la circulación materna y evita la sensibilización. [[K1 s. 351]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-uyum">
  <h2>Reacción hemolítica, donante universal y prueba cruzada</h2>
  <p class="intro">La reacción transfusional hemolítica se produce cuando el plasma del receptor contiene anticuerpos contra antígenos eritrocitarios del donante. [[K1 s. 351]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Empareje donante y receptor</h3></div>
    <div data-viz="f73_uyum"></div>
    <p class="viz-cap" aria-live="polite"><b>O RhD negativo → A RhD positivo.</b> El hematíe del donante solo tiene antígeno H; el anti-B del receptor no encuentra diana a la que unirse: compatible. Cambie el donante y el receptor. [[K1 s. 351–352]]</p>
    <p class="viz-foot">Esquemático; solo se muestran ABO y RhD. Las incompatibilidades de grupos menores no están en este modelo; en la realidad se necesita la prueba cruzada completa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En las primeras transfusiones muchos pacientes murieron por sangre incompatible; la causa se comprendió al descubrirse el sistema ABO. Los anticuerpos del receptor recubren los hematíes del donante, el complejo antígeno–anticuerpo activa el complemento y los hematíes del donante se hemolizan. [[K1 s. 351]]</p>
    <p><b>Reacción hemolítica precoz (inmediata):</b> la incompatibilidad ABO produce una hemólisis <b>intravascular</b> rápida; su gravedad depende del título de anticuerpos. Pueden aparecer urticaria, rubefacción, dolor torácico, disnea, ictericia, taquicardia, shock, hemoglobinuria y CID. La sangre RhD incompatible suele producir una hemólisis más leve, <b>extravascular</b>. [[K1 s. 351]]</p>
    <p><b>Reacción hemolítica tardía:</b> la producen los antígenos RhD menores y los sistemas menores, aparece a los 7–21 días después de la transfusión y es difícil de prevenir. El contacto previo deja anticuerpos a un título tan bajo que el laboratorio no los detecta; al administrarse sangre incompatible se inicia la respuesta secundaria y, como la síntesis de nueva IgG requiere tiempo, la hemólisis se retrasa. [[K1 s. 351–352]]</p>
    <p><b>El donante universal es O RhD negativo:</b> su hematíe solo porta antígeno H, por lo que es seguro para un receptor con anti-A/anti-B; al ser RhD negativo, también lo es para un receptor con anti-D. En urgencias en las que no hay tiempo para determinar el grupo (traumatismo, aneurisma de aorta roto, hemorragia obstétrica), la sangre O negativa se considera segura; aun así pueden darse reacciones por grupos menores y, para una compatibilidad completa, se necesita la prueba cruzada completa. <b>El receptor universal es AB RhD positivo</b> y es más un asunto de interés académico que clínico: su hematíe porta A, B y D, de modo que su plasma no tiene anti-A, anti-B ni anti-D. Los antígenos menores aún pueden ser incompatibles, por lo que se necesita la prueba cruzada. [[K1 s. 352]]</p>
    <p><b>La prueba cruzada (crossmatch)</b> es la prueba de compatibilidad entre la sangre del donante y la del receptor. <b>Mayor</b>: se mezcla el suero del receptor con los hematíes del donante y se ponen a prueba los anticuerpos del receptor frente a los antígenos del donante; si los hematíes se aglutinan, la sangre es incompatible. <b>Menor</b>: se mezclan los hematíes del receptor con el plasma del donante; no se hace de forma rutinaria porque los hematíes se administran ahora como concentrado, con una cantidad insignificante de plasma. [[K1 s. 352]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-urun">
  <h2>Componentes sanguíneos y conservación</h2>
  <p class="intro">Los tres productos principales son el concentrado de hematíes, el plasma fresco congelado (PFC; FFP) y las plaquetas; cada uno tiene una temperatura de conservación y una caducidad distintas. [[K1 s. 352–353]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El hematíe en la nevera: a medida que avanzan los días de conservación</h3></div>
    <div data-viz="f73_saklama"></div>
    <p class="viz-cap" aria-live="polite"><b>Día 28.</b> El K⁺ de la bolsa ha alcanzado 30 mmol/L; el ATP y el 2,3-DPG han descendido y algunos hematíes se han vuelto esféricos. Cambie el día. [[K1 s. 352]]</p>
    <p class="viz-foot">Las curvas, el valor inicial de K⁺ y la proporción de esferocitos son esquemáticos; el libro no da valores para la prolongación discontinua del K⁺. Datos del libro: 4 °C, caducidad de 42 días, K⁺ de 30 mmol/L en el día 28, normalización del 2,3-DPG a las 24 h de la transfusión.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el concentrado de hematíes, el 2,3-DPG es bajo, por lo que la afinidad por el O₂ es mayor que en la sangre no almacenada y la cesión de O₂ a los tejidos se ve alterada (Capítulo 8); su importancia clínica es discutida. Los hematíes que se vuelven esféricos tienen una vida más corta. [[K1 s. 352]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Producto</th><th>Preparación</th><th>Conservación · caducidad</th><th>Uso y nota</th></tr></thead>
    <tbody>
      <tr><td><b>Concentrado de hematíes</b></td><td>Se centrifuga la sangre total, se separa el plasma y los hematíes se suspenden en el mínimo de líquido (Hto &gt;75%); se añaden citrato, adenina y glucosa</td><td>4 °C · 42 días</td><td>Como el plasma es insignificante, no se necesita prueba cruzada menor</td></tr>
      <tr><td><b>PFC</b></td><td>El plasma separado se enfría a –30 °C en las 8 h siguientes a la donación</td><td>–30 °C · 1 año</td><td>Repone factores de la coagulación; debe ser compatible con el grupo sanguíneo</td></tr>
      <tr><td><b>Crioprecipitado</b></td><td>El PFC se congela a –70 °C, se descongela, se centrifuga y se recoge el precipitado</td><td>—</td><td>Rico en F VIII, F XIII, fibrinógeno y FvW; déficits de factores, hipofibrinogenemia</td></tr>
      <tr><td><b>Concentrado de F VIII</b></td><td>A partir del PFC, liofilizado; contiene también algo de fibrinógeno</td><td>—</td><td>Hemofilia A</td></tr>
      <tr><td><b>Concentrado de F IX</b></td><td>A partir del PFC, liofilizado; contiene también algo de F II, VII y X</td><td>—</td><td>Déficit de F IX (enfermedad de Christmas)</td></tr>
      <tr><td><b>Concentrado de plaquetas</b></td><td>Se obtiene agrupando plaquetas de sangre total de varios donantes o por aféresis de un solo donante; se irradia con luz ultravioleta para reducir la transmisión de infecciones</td><td>Temperatura ambiente · 5 días (pierden la función rápidamente a 4 °C)</td><td>Pueden administrarse sin prueba cruzada; el recuento aumenta más si se administran plaquetas del mismo grupo ABO que el receptor</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d73-komp">
  <h2>Otras complicaciones graves de la transfusión</h2>
  <p class="intro">Las complicaciones van de leves a mortales y se dividen en dos grupos: las inmunológicas y las no inmunológicas (infecciosas o no infecciosas). [[K1 s. 353]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Mapa de complicaciones: ¿quién ataca a quién?</h3></div>
    <div data-viz="f73_komp"></div>
    <p class="viz-cap" aria-live="polite"><b>Seleccione una complicación en la parte superior.</b> Los recuadros muestran el mecanismo y la diana. [[K1 s. 353]]</p>
    <p class="viz-foot">Esquema de clasificación; el grosor de las flechas no indica la frecuencia.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Inmunológicas.</b> Además de las reacciones hemolíticas: la <b>reacción febril no hemolítica</b> es la reacción de los anticuerpos del receptor con los pocos leucocitos de la sangre del donante; se activa el complemento y se liberan citocinas. Es poco frecuente y suele ser leve desde la leucorreducción universal, pero la fiebre también es un signo precoz de una reacción hemolítica inmediata potencialmente mortal. En la <b>reacción alérgica</b>, una proteína extraña de la sangre del donante reacciona con la IgE del receptor; suele ser leve (urticaria, prurito). [[K1 s. 353]]</p>
    <p>La <b>TRALI</b> (lesión pulmonar aguda asociada a transfusión) es la causa más frecuente de muerte tras la transfusión. En la TRALI inmune, los anticuerpos de la sangre del donante atacan los tejidos del receptor; en la no inmune, los lípidos reactivos liberados de la membrana de los hematíes del donante activan los neutrófilos. El resultado es un espectro de enfermedad pulmonar indistinguible del SDRA. En la <b>enfermedad injerto contra huésped</b>, los linfocitos T del donante atacan los tejidos de un receptor inmunodeprimido; es poco frecuente desde la leucorreducción pero muy grave, y los pacientes de alto riesgo requieren sangre irradiada. [[K1 s. 353]]</p>
    <p><b>No inmunológicas.</b> <b>Septicemia:</b> contaminación bacteriana; el riesgo es máximo en las plaquetas conservadas a temperatura ambiente porque las bacterias pueden proliferar. <b>Transmisión de infecciones:</b> hepatitis B y C, VIH, CMV, paludismo, enfermedad por priones. Los donantes se examinan mediante cuestionario y serología; en la fase precoz de la infección, cuando aún no se han formado anticuerpos, la serología es negativa y, aunque sea rara, puede producirse la transmisión. No hay prueba serológica para los priones y el cribado se basa solo en el cuestionario; el riesgo ha disminuido con la leucorreducción. [[K1 s. 353]]</p>
    <p><b>TACO</b> (sobrecarga circulatoria asociada a transfusión): una transfusión rápida en un paciente predispuesto (insuficiencia cardíaca o renal, edad avanzada, hipoalbuminemia) provoca insuficiencia ventricular izquierda; en estos pacientes la transfusión suele acompañarse de furosemida. La disnea puede confundirse con la TRALI. <b>Sobrecarga de hierro:</b> el organismo no tiene vía para eliminar el exceso de hierro, solo se regula la absorción. En el paciente que recibe transfusiones frecuentes (talasemia, drepanocitosis) se desarrolla hemosiderosis; el hierro se acumula en el hígado, el corazón y los órganos endocrinos y los daña. [[K1 s. 353]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> En los informes de hemovigilancia del Reino Unido (SHOT), en los últimos años la TACO se señala como la principal causa de muerte relacionada con la transfusión. En el examen también puede esperarse la formulación del libro (TRALI); conozca ambas.</div>
</section>

<section class="wrap blk ders-sec" id="d73-salvage">
  <h2>Transfusión alogénica y autóloga: recuperación celular</h2>
  <p class="intro">En la transfusión alogénica, la sangre del donante (generalmente concentrado de hematíes) se administra por vía IV al receptor; en la autóloga, la sangre extraída al paciente se le devuelve cuando es necesario. [[K1 s. 351]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del campo quirúrgico al vaso: el ciclo de recuperación celular</h3></div>
    <div data-viz="f73_salvage"></div>
    <p class="viz-cap" aria-live="polite"><b>1/5 · Recogida.</b> La sangre derramada en el campo quirúrgico se aspira y se acumula en el reservorio. Pulse el botón Siguiente. [[K1 s. 353–354]]</p>
    <p class="viz-foot">Esquemático; los pasos del proceso varían según el dispositivo. Aquí se muestran la secuencia de ejemplo del libro (centrifugación, lavado, suero fisiológico) y el filtro de leucorreducción que el libro recomienda para la cirugía obstétrica y oncológica.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Métodos autólogos: recuperación celular intraoperatoria, donación autóloga preoperatoria de sangre y hemodilución normovolémica aguda. La <b>recuperación celular</b> (cell salvage) recoge, procesa, almacena y devuelve la sangre del paciente; reduce la necesidad de transfusión alogénica y todos sus riesgos. Suele hacerse durante la operación. [[K1 s. 351, 353–354]]</p>
    <p><b>Ventajas:</b> es coste-efectiva; no conlleva riesgos infecciosos ni inmunitarios; algunos Testigos de Jehová la aceptan. <b>Inconvenientes:</b> alteraciones electrolíticas, en especial en la transfusión masiva; en el procesamiento se pierden factores de la coagulación y puede aparecer una coagulopatía dilucional. En la hemorragia obstétrica, el líquido amniótico que el lavado no elimina por completo puede devolverse y desencadenar una embolia de líquido amniótico; en la cirugía oncológica pueden reinfundirse células tumorales aspiradas. En ambos casos, el filtro de leucorreducción reduce notablemente el riesgo; en obstetricia, su uso con este filtro se considera ya seguro. [[K1 s. 354]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas (error del libro).</b> El libro indica que la recuperación celular es más coste-efectiva que la «transfusión autóloga» y que no conlleva los riesgos de la «transfusión autóloga». La propia recuperación celular es autóloga; la comparación se hace con la transfusión <b>alogénica</b>.</div>
</section>

<section class="wrap blk ders-sec" id="d73-masif">
  <h2>Transfusión masiva y sus complicaciones adicionales</h2>
  <p class="intro">La transfusión masiva consiste en administrar sangre almacenada en una cantidad que supera el volumen sanguíneo circulante en 24 h o la mitad de ese volumen en 4 h (existen también otras definiciones similares). [[K1 s. 354]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>A medida que aumenta el volumen administrado: cinco problemas añadidos</h3></div>
    <div data-viz="f73_masif"></div>
    <p class="viz-cap" aria-live="polite"><b>1 volumen circulante, sin calentamiento ni Ca²⁺.</b> La temperatura central desciende, los factores y las plaquetas se diluyen, el Ca²⁺ ionizado disminuye y el K⁺ y el lactato aumentan. Cambie el volumen y las medidas. [[K1 s. 354]]</p>
    <p class="viz-foot">Modelo cualitativo; los niveles de los indicadores y el trazado del ECG son ilustrativos. Para clasificar una transfusión como masiva hay que conocer tanto el volumen como el tiempo de administración. Cifras del libro: pH de la unidad ≈ 6,8, tratamiento con 10 mL de CaCl₂ al 10%, hematíes conservados a 4 °C.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Persisten todos los riesgos de una sola unidad y se añaden cinco problemas. <b>Hipotermia:</b> muchas unidades frías reducen la temperatura central por conducción; provoca coagulopatía, arritmias, menor oxigenación tisular por el desplazamiento a la izquierda de la curva de disociación y peor evolución. Calentar toda la sangre y los fluidos y calentar activamente al paciente (p. ej., con una manta de aire caliente) reduce el riesgo. [[K1 s. 354]]</p>
    <p><b>Coagulopatía dilucional:</b> los hematíes y los cristaloides diluyen los componentes del plasma, sobre todo los factores de la coagulación y las plaquetas; la hemostasia se vuelve imposible y aumentan la hemorragia y la necesidad de productos. Hace falta una reposición agresiva y preventiva con PFC, crioprecipitado y plaquetas. [[K1 s. 354]]</p>
    <p><b>Hipocalcemia:</b> el anticoagulante citrato evita la coagulación del producto almacenado quelando el Ca²⁺; hay poco en el concentrado de hematíes y mucho más en el PFC y las plaquetas. En la transfusión masiva, el citrato en el interior de los vasos causa una hipocalcemia grave: hipotensión, bradicardia, ST aplanado y QT prolongado. El tratamiento consiste en administrar 10 mL de cloruro de calcio al 10%. <b>Hiperpotasemia:</b> el K⁺ que sale del hematíe durante el almacenamiento vuelve a la célula tras la transfusión; este retorno se ve dificultado en la acidosis o la hipotermia. <b>Acidosis:</b> el pH de la unidad es de ≈ 6,8 por el lactato del metabolismo anaerobio durante el almacenamiento; el hígado suele eliminar rápidamente el lactato adicional. [[K1 s. 354]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-ikame">
  <h2>Alternativa a la sangre en el transporte de oxígeno: sustitutos de la sangre</h2>
  <p class="intro">Las soluciones transportadoras de O₂ en ensayo clínico son de dos clases: transportadores basados en hemoglobina y basados en perfluorocarbonos. [[K1 s. 355]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Las dos clases de sustitutos y su modo de cargar O₂</h3></div>
    <div data-viz="f73_ikame"></div>
    <p class="viz-cap" aria-live="polite"><b>Transportador basado en Hb.</b> La Hb pura daña los túbulos renales; por eso se entrecruza, se polimeriza o se encapsula. Seleccione la otra clase. [[K1 s. 355]]</p>
    <p class="viz-foot">Las partículas y las curvas son esquemáticas; los transportadores no se muestran con capacidad igual y no se afirma que los sustitutos carezcan de riesgos o de costes. Información del Atlas: el O₂ disuelto en el perfluorocarbono aumenta linealmente con la PO₂; no tiene la curva de disociación sigmoidea de la Hb.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los perfluorocarbonos son sustancias artificiales que disuelven grandes cantidades de gases, entre ellos O₂ y CO₂; al ser hidrófobos, se preparan como emulsión para mezclarse con la sangre y no tienen la compleja cinética de disociación de la Hb. Ventajas de los sustitutos: la sangre es cara y tiene complicaciones inmunes y no inmunes; la sangre humana debe refrigerarse, mientras que los sustitutos se conservan mucho más tiempo y pueden mantenerse a temperatura ambiente (una ventaja en la atención al trauma militar); es probable que los Testigos de Jehová los acepten. [[K1 s. 355]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas (incoherencia del libro).</b> En esta página el libro dice que la sangre humana solo puede conservarse 30 días; en el mismo capítulo se da una caducidad de 42 días para el concentrado de hematíes. Para el examen, tome como base 42 días. [[K1 s. 352, 355]]</div>
</section>

<section class="wrap blk ders-sec" id="d73-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: estructura y frecuencias de los antígenos ABO, tipo (IgM / IgG) y desarrollo de los anticuerpos, enfermedad por Rh y su prevención, reacción hemolítica precoz y tardía, donante y receptor universales, pruebas cruzadas mayor y menor, condiciones de conservación de los productos, otras complicaciones y problemas adicionales de la transfusión masiva. Las preguntas siguientes se han redactado para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz73-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz73-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz73-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d73-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Está transfundiendo sangre O RhD negativa a un paciente con traumatismo y hemorragia cuyo grupo sanguíneo se desconoce. ¿Por qué es segura y qué riesgos persisten? Tras ocho unidades, el paciente presenta hipotensión y bradicardia. ¿Qué sospecha?»</b></p><p class="small muted" style="margin-top:6px">Pregunta redactada para este atlas, similar a la apertura del SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Antígenos.</b> ≥30 sistemas; ABO (hidrato de carbono, núcleo H + A: N-acetilgalactosamina, B: D-galactosa) y Rh (D, proteína de membrana de 30 kDa). [[K1 s. 350]]</li>
    <li><b>Anticuerpos.</b> Anti-A/anti-B IgM, a partir del 6.º mes, por antígenos ambientales; el anti-D solo tras el contacto, IgG, atraviesa la placenta. [[K1 s. 350–351]]</li>
    <li><b>Hemólisis.</b> Anticuerpo del receptor + antígeno del donante → complemento → hemólisis. ABO: intravascular inmediata; RhD: extravascular más leve; sistemas menores: tardía, a los 7–21 días. [[K1 s. 351–352]]</li>
    <li><b>Donante universal.</b> O RhD negativo: solo antígeno H, sin D; seguro en urgencias, para la incompatibilidad menor se necesita la prueba cruzada completa. Mayor = suero del receptor + hematíes del donante. [[K1 s. 352]]</li>
    <li><b>Conservación.</b> 4 °C, 42 días, Hto &gt;75%; K⁺ 30 mmol/L en el día 28, 2,3-DPG bajo (afinidad ↑, se normaliza en 24 h), pH ≈ 6,8. [[K1 s. 352, 354]]</li>
    <li><b>Transfusión masiva.</b> Definición (un volumen de sangre en 24 h o la mitad en 4 h); hipotermia, coagulopatía dilucional, hipocalcemia, hiperpotasemia, acidosis. [[K1 s. 354]]</li>
    <li><b>Caso.</b> Hipotensión + bradicardia: hipocalcemia por citrato (ST plano, QT largo) → 10 mL de CaCl₂ al 10%; además, revise el K⁺, la temperatura y la coagulación, y administre PFC/crioprecipitado/plaquetas de forma preventiva. [[K1 s. 354]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje cuatro hematíes (O, A, B, AB), marque en sus membranas los azúcares H, A y B y escriba debajo de cada uno el anticuerpo del plasma. Añada al lado el tubo de la prueba cruzada mayor (suero del receptor + hematíes del donante → aglutinación sí/no). Debajo, muestre con un diagrama de flechas los cinco problemas adicionales de la transfusión masiva. [[K1 s. 350–354]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el anti-A no atraviesa la placenta? ¿Cómo se previene la enfermedad por Rh? ¿Quién es el receptor universal? ¿Por qué no se hace la prueba cruzada menor? ¿Por qué se conservan las plaquetas a temperatura ambiente? ¿Cómo se distinguen la TRALI y la TACO? ¿Cuáles son los inconvenientes de la recuperación celular? Todas las respuestas están en las secciones anteriores. [[K1 s. 350–355]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El ABO tiene antígenos de hidratos de carbono (núcleo H; en el Reino Unido O 44%, A 42%, B 10%, AB 4%); los anti-A/anti-B IgM se forman espontáneamente a partir del 6.º mes y no atraviesan la placenta. [[K1 s. 350–351]]</li>
    <li>El 85% de la población es RhD positiva. El anticuerpo anti-D es de tipo IgG y solo se forma tras la exposición al antígeno D; la inmunoglobulina anti-RhD administrada durante el embarazo y en el parto previene la enfermedad por Rh. [[K1 s. 350–351]]</li>
    <li>La incompatibilidad ABO produce hemólisis intravascular inmediata y la RhD, una hemólisis extravascular más leve; los sistemas menores provocan una reacción tardía a los 7–21 días. [[K1 s. 351–352]]</li>
    <li>O RhD negativo es el donante universal y AB RhD positivo el receptor universal; en ambos se necesita la prueba cruzada por los antígenos menores. En la prueba cruzada mayor se enfrenta el suero del receptor con los hematíes del donante. [[K1 s. 352]]</li>
    <li>Hematíes 4 °C / 42 días (K⁺ ↑, 2,3-DPG ↓), PFC –30 °C / 1 año, plaquetas a temperatura ambiente / 5 días (mayor riesgo de septicemia). [[K1 s. 352–353]]</li>
    <li>La reacción febril, la alergia, la TRALI y la EICH son inmunológicas; la septicemia, la transmisión de infecciones, la TACO y la sobrecarga de hierro no lo son. [[K1 s. 353]]</li>
    <li>La recuperación celular es autóloga y reduce los riesgos alogénicos; los problemas adicionales de la transfusión masiva son hipotermia, coagulopatía dilucional, hipocalcemia por citrato, hiperpotasemia y acidosis. [[K1 s. 353–354]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="73"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/72">← Capítulo 72 · Hemostasia</a>
    <a href="#/dersler/fizyoloji/74">Siguiente: Capítulo 74 · Anemia y policitemia →</a>
  </nav>
</section>`,
};
