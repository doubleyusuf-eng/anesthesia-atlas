VERI.sorular = VERI.sorular || {};
VERI.sorular['far10c-1'] = {
  no: 1, kok: 'Ciclooxigenasa y equilibrio vaso–plaqueta', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 154–157]]',
  onermeler: [
    { t: 'La prostaciclina endotelial aumenta la agregación plaquetaria.', d: false, n: 'La prostaciclina suprime la agregación y dilata los vasos. [[K3 s. 154]]' },
    { t: 'El efecto de la aspirina en dosis bajas persiste durante toda la vida de la plaqueta.', d: true, n: 'La inhibición es irreversible y la plaqueta, al carecer de núcleo, no puede sintetizar nueva COX. [[K3 s. 154]] [[K3 s. 157]]' },
    { t: 'La COX-1 participa en la síntesis de las prostaglandinas que regulan el flujo sanguíneo renal.', d: true, n: 'La COX-1 constitutiva contribuye al control del flujo sanguíneo renal y a la protección de la mucosa gástrica. [[K3 s. 156]]' },
    { t: 'Los AINE inhiben directamente la lipooxigenasa.', d: false, n: 'La enzima inhibida por los AINE es la ciclooxigenasa. [[K3 s. 154]]' },
    { t: 'La inhibición de la COX-2 puede desplazar el equilibrio tromboxano–prostaciclina hacia el tromboembolismo.', d: true, n: 'Cuando disminuye la producción endotelial de prostaciclina, pueden predominar la vasoconstricción y la agregación. [[K3 s. 156]]' }
  ]
};
VERI.sorular['far10c-2'] = {
  no: 2, kok: 'Cinética de la aspirina, excreción de urato y sobredosis', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 157–159]]',
  onermeler: [
    { t: 'La cantidad total de aspirina que se absorbe es mayor en el intestino delgado que en el estómago.', d: true, n: 'La gran superficie del intestino delgado es determinante en la absorción total. [[K3 s. 159]]' },
    { t: 'Con dosis bajas de aspirina aumenta la secreción tubular de urato.', d: false, n: 'Por debajo de 2 g al día se suprime la secreción y se retiene urato. [[K3 s. 157]]' },
    { t: 'La excreción urinaria de salicilato aumenta en la orina ácida.', d: false, n: 'La orina alcalina aumenta la excreción de salicilato. [[K3 s. 159]]' },
    { t: 'En caso de sobredosis, la conjugación con glicina puede saturarse.', d: true, n: 'La saturación puede hacer que la eliminación del salicilato siga una cinética de orden cero. [[K3 s. 159]]' },
    { t: 'En el niño, el centro respiratorio se estimula a medida que aumenta el nivel de aspirina.', d: false, n: 'En el niño, el centro respiratorio se deprime y la acidosis mixta es más frecuente. [[K3 s. 158]]' }
  ]
};
VERI.sorular['far10c-3'] = {
  no: 3, kok: 'Absorción, metabolismo y toxicidad del paracetamol', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 160]]',
  onermeler: [
    { t: 'La biodisponibilidad oral del paracetamol es del 80%.', d: true, n: 'El paracetamol se absorbe bien en el intestino delgado y su biodisponibilidad oral alcanza el 80%. [[K3 s. 160]]' },
    { t: 'La proporción de paracetamol unida a las proteínas plasmáticas es del 85%.', d: false, n: 'La unión del paracetamol a las proteínas es del 10%. [[K3 s. 160]]' },
    { t: 'Incluso con dosis terapéuticas se forma una pequeña cantidad de metabolito tóxico.', d: true, n: 'El glutatión hepático conjuga rápidamente la pequeña cantidad de metabolito tóxico formada. [[K3 s. 160]]' },
    { t: 'La hidrólisis de la acetilcisteína aporta cisteína para la síntesis de glutatión.', d: true, n: 'La cisteína es precursora del glutatión. [[K3 s. 160]]' },
    { t: 'Tras una sobredosis, la función hepática y la coagulación alcanzan su peor nivel en los días 3–5.', d: true, n: 'La insuficiencia hepática puede aparecer a las 48 h y la mayor disfunción coincide con los días 3–5. [[K3 s. 160]]' }
  ]
};

(function () {
  const nav = [['cox','COX y selectividad'], ['risk','Riesgo clínico'], ['aspirin','Aspirina'], ['parasetamol','Paracetamol'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']];
  function sekil(id, baslik, sayfa, ekKaynak = '') {
    return '<div class="viz"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="a10c_' + id + '"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. ' + sayfa + ']]' + ekKaynak + '</p></div>';
  }
  // Her ilacın kinetik ve klinik satırları aynı kayıttan okunur.
  const ilaclar = [
    ['Aspirina','4 g','Variable','85','+++','–','–'],
    ['Paracetamol','4 g','2 h','10','0','0','0'],
    ['Ibuprofeno','1.2 g / 2.4 g','2–3 h','99','++/++++','+/+++','+'],
    ['Naproxeno','1 g','12–17 h','99','++++','0','0'],
    ['Ketorolaco','40 mg','5 h','99','++++','?','+'],
    ['Diclofenaco','150 mg','1–2 h','99','++','+++','+'],
    ['Tenoxicam','20 mg','72 h','99','+','?','0'],
    ['Meloxicam','15 mg','20 h','99','+','?','0'],
    ['Celecoxib','400 mg','11 h','97','+','+++','0'],
    ['Etoricoxib','120 mg','22 h','92','+','+++','0'],
    ['Parecoxib','80 mg','22 min','98','+','+++','0']
  ];
  function tablo(ad, basliklar, ilk) {
    return '<table class="tbl"><caption>' + ad + ' [[K3 s. 155]]</caption><thead><tr><th scope="col">Fármaco</th>' +
      basliklar.map(b => '<th scope="col">' + b + '</th>').join('') + '</tr></thead><tbody>' +
      ilaclar.map(r => '<tr><th scope="row">' + r[0] + '</th>' + r.slice(ilk, ilk + 3).map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  }

  SAYFALAR['dersler/farmakoloji/10c'] = {
    grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 10 · Lección 10c',
    baslik: 'AINE: mecanismo de acción, inhibidores no selectivos de la COX y paracetamol',
    lede: 'Los antiinflamatorios no esteroideos (AINE) se usan ampliamente en el dolor leve y moderado y reducen la necesidad perioperatoria de opioides. [[K3 s. 153]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad]) => '<button type="button" data-scroll="a10c-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="a10c-cox">
<h2>¿Cómo afecta la inhibición de la COX al vaso y a la plaqueta?</h2>
<p class="intro">La inhibición de la ciclooxigenasa (COX) impide la síntesis de prostaglandinas (incluida la prostaciclina) y de tromboxanos a partir de los fosfolípidos de membrana. [[K3 s. 154]]</p>
${sekil('denge','El mismo vaso, dos señales que se oponen','154–158')}
<p>La aspirina en dosis bajas modifica este equilibrio de forma que ayuda a prevenir el tromboembolismo arterial. [[K3 s. 154]] Con los demás AINE la inhibición es reversible y la COX vuelve a actuar cuando desciende el nivel plasmático. [[K3 s. 154]]</p>
<div class="cols"><div class="card"><h3>COX-1 · siempre activa</h3><p>Media en la producción de las prostaglandinas que regulan el flujo sanguíneo renal y protegen la mucosa gástrica, y también en la síntesis de tromboxano. [[K3 s. 156]]</p></div>
<div class="card"><h3>COX-2 · inducible</h3><p>Su producción aumenta con la lesión tisular y facilita la inflamación. [[K3 s. 156]] Si se suprime la síntesis de PGI₂ en el endotelio, el equilibrio puede desplazarse hacia la agregación, la vasoconstricción y el tromboembolismo. [[K3 s. 156]]</p></div></div>
<p>La diferencia valina–isoleucina entre las isoenzimas modifica el acceso del fármaco a la bolsa lateral hidrófoba a la que puede unirse. [[K3 s. 156]] La selectividad por la COX es relativa. [[K3 s. 156]]</p>
<ul><li><b>Inflamación y fiebre.</b> La menor síntesis de PGE₂ y PGF₂α explica el efecto antiinflamatorio, y la disminución de las prostaglandinas centrales que producen fiebre explica la antipiresis. [[K3 s. 154]]</li>
<li><b>Hemostasia y mucosa.</b> Al disminuir el tromboxano, se reducen la adhesión y la agregación plaquetarias. [[K3 s. 154]] La pérdida de prostaglandinas en la mucosa gástrica puede causar ulceración. [[K3 s. 154]]</li>
<li><b>Otra vía de síntesis.</b> La lipooxigenasa no se inhibe y, en el mecanismo general, la producción de leucotrienos no cambia. [[K3 s. 154]]</li></ul>
<h3>Clasifique los fármacos según su selectividad</h3>
<div class="cols"><div class="card"><h3>Inhibidores no selectivos de la COX</h3><ul>
<li>Salicilato: aspirina. [[K3 s. 154]]</li>
<li>Derivados del ácido acético: diclofenaco, ketorolaco, indometacina. [[K3 s. 154]]</li>
<li>Ácido antranílico: ácido mefenámico. [[K3 s. 154]]</li>
<li>Pirazolona: fenilbutazona. [[K3 s. 154]]</li>
<li>Derivados del ácido propiónico: ibuprofeno, naproxeno. [[K3 s. 154]]</li>
<li>Para-aminofenol: paracetamol. [[K3 s. 154]]</li>
<li>Oxicams: tenoxicam, piroxicam. [[K3 s. 154]]</li></ul></div>
<div class="card"><h3>Inhibidores dirigidos a la COX-2</h3><ul>
<li><b>Preferentes:</b> meloxicam (oxicam). [[K3 s. 154]]</li>
<li><b>Específicos:</b> parecoxib, celecoxib y rofecoxib, que el libro cita entre paréntesis (pirazoles). [[K3 s. 154]]</li>
<li><b>Específicos:</b> etoricoxib (metilsulfona) y lumiracoxib (derivado del ácido fenilacético). [[K3 s. 154]]</li></ul></div></div>
<h3>Administración y distribución en el organismo</h3>
<ul><li>Se administran por lo general por vía oral o rectal, aunque el diclofenaco, el ketorolaco y el parecoxib también pueden darse por vía intravenosa. [[K3 s. 153]]</li>
<li>Se absorben con rapidez en el intestino delgado, suelen unirse en alto grado a las proteínas plasmáticas y tienen un volumen de distribución pequeño. [[K3 s. 153]]</li>
<li>Lo habitual es el metabolismo hepático, seguido de la eliminación de los productos inactivos por la orina y la bilis. [[K3 s. 153]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a10c-risk">
<h2>Beneficio y riesgo según el órgano</h2>
<p class="intro">La consecuencia de la pérdida de prostaglandinas depende del tejido: en el riñón puede fallar la perfusión y en el intestino, la defensa de la mucosa. [[K3 s. 156–157]]</p>
${sekil('bobrek','¿Cómo se protege el riñón frente a la vasoconstricción?','157')}
<p>Al valorar el efecto renal, tenga en cuenta también la retención de líquidos y la insuficiencia cardiaca que esta puede desencadenar. [[K3 s. 157]]</p>
<div class="cols"><div class="card"><h3>Aparato digestivo</h3><ul>
<li>El moco, el bicarbonato, la rápida renovación celular y la abundante irrigación protegen la mucosa del ácido y de las enzimas. [[K3 s. 156]]</li>
<li>Las prostaglandinas sustentan la mayoría de estas defensas. [[K3 s. 156]] Con el uso prolongado, las erosiones, frecuentes también fuera del estómago, pueden causar dolor leve, anemia ferropénica o hemorragia mortal. [[K3 s. 156]]</li>
<li>En el caso de la aspirina, los iones acetilsalicilato y salicilato quedan atrapados en la célula alcalina de la mucosa, y la alteración de la función plaquetaria también aumenta la probabilidad de hemorragia. [[K3 s. 156]]</li>
<li>El riesgo de efectos adversos gastrointestinales (GI) graves es más alto con ketorolaco y piroxicam, intermedio con diclofenaco y naproxeno, y más bajo con ibuprofeno (&lt; 1,2 g/día). [[K3 s. 156–157]]</li>
<li>El riesgo GI de los inhibidores de la COX-2 es menor que el de los fármacos no selectivos. [[K3 s. 157]]</li></ul></div>
<div class="card"><h3>Corazón y vasos</h3><ul>
<li>Entre los eventos mayores figuran el infarto de miocardio, el ictus, la fibrilación auricular y la insuficiencia cardiaca. [[K3 s. 157]]</li>
<li>El diclofenaco (150 mg/día) y el ibuprofeno (2,4 g/día) conllevan un riesgo similar al de los inhibidores de la COX-2 en cuanto a eventos coronarios mayores. [[K3 s. 157]]</li>
<li>En 1000 pacientes tratados durante un año cabe esperar tres eventos coronarios adicionales, uno de ellos mortal. [[K3 s. 157]] Según las advertencias que recoge el libro, no existe una duración de uso exenta de aumento del riesgo. [[K3 s. 157]]</li>
<li>El riesgo de ictus parece mayor en los varones más jóvenes y en quienes tienen antecedentes de ictus o de accidente isquémico transitorio (AIT). [[K3 s. 157]]</li></ul></div>
<div class="card"><h3>Vías respiratorias</h3><ul>
<li>Puede desencadenarse una crisis asmática aguda grave hasta en el 20% de los pacientes con asma. [[K3 s. 157]] Pueden coexistir rinitis crónica o pólipos nasales; los afectados suelen ser de mediana edad y los niños están relativamente protegidos. [[K3 s. 157]]</li>
<li>En el paciente sensible, al suprimirse la COX, más ácido araquidónico se desvía hacia los leucotrienos, que provocan broncoespasmo. [[K3 s. 157]] La aspirina también provoca en las plaquetas de estos pacientes una respuesta anómala con liberación de mediadores citotóxicos. [[K3 s. 157]]</li></ul></div>
<div class="card"><h3>Hemostasia e interacciones</h3><ul>
<li>Al disminuir los endoperóxidos cíclicos y el TXA₂, se suprimen la agregación y la vasoconstricción, y puede aumentar la pérdida de sangre perioperatoria. [[K3 s. 157]]</li>
<li>Incluso en dosis altas, la inhibición de la COX-2 no afecta a la función plaquetaria. [[K3 s. 157]]</li>
<li>El uso conjunto con heparina o warfarina exige precaución. [[K3 s. 157]] Los fármacos que se unen firmemente a las proteínas, como la warfarina, pueden potenciar su efecto si son desplazados de sus lugares de unión. [[K3 s. 153]] [[K3 s. 157]]</li>
<li>Como puede elevarse el litio sérico, se vigila su nivel. [[K3 s. 157]]</li></ul></div></div>
<p><b>Hígado.</b> La hepatotoxicidad suele aparecer con el uso prolongado o excesivo, pero incluso en tratamientos cortos las transaminasas pueden elevarse hasta en el 15% de los pacientes. [[K3 s. 157]]</p>
<h3>Compare la cinética y el perfil clínico de un mismo fármaco</h3>
<p>En el ibuprofeno, la barra oblicua empareja, en el mismo orden, los datos de dosis baja y alta. [[K3 s. 155]] Las columnas clínicas conservan los signos cualitativos del libro: el número de signos + indica el grado de aumento, – indica disminución, 0 indica que no hay cambio y ? indica incertidumbre. [[K3 s. 155]]</p>
<div class="a10c-veriler">${tablo('Dosis y cinética',['Dosis diaria máxima','Semivida de eliminación','Unión a proteínas (%)'],1)}${tablo('Perfil clínico',['Erosión GI alta','Evento coronario','Ictus'],4)}</div>
</section>
<section class="wrap blk ders-sec" id="a10c-aspirin">
<h2>Aspirina: de la plaqueta al equilibrio ácido–base</h2>
<p class="intro">La aspirina (ácido acetilsalicílico) se usa en el dolor y la inflamación, y sus efectos metabólicos cobran importancia sobre todo en la sobredosis. [[K3 s. 158]]</p>
${sekil('solunum','¿Cómo cambia con la edad la respuesta a la carga creciente de CO₂?','158–159')}
<p>Al interpretar el patrón respiratorio, piense tanto en la producción de CO₂ como en la respuesta del centro respiratorio. [[K3 s. 158]]</p>
<div class="cols"><div class="card"><h3>¿Por qué se prolonga el efecto plaquetario?</h3><p>La aspirina inhibe de forma irreversible la COX en la plaqueta, que carece de núcleo, y esta no puede renovar la enzima. [[K3 s. 154]] [[K3 s. 157]] Para la formación de nuevas plaquetas, el libro da un plazo de hasta 14 días. [[K3 s. 157]] Este efecto antiagregante se aprovecha en el infarto agudo de miocardio y en la prevención del ictus. [[K3 s. 158]]</p></div>
<div class="card"><h3>¿Cómo modifica la dosis la excreción de urato?</h3><ul>
<li><b>&lt; 2 g/día:</b> disminuye la secreción tubular y se retiene urato. [[K3 s. 157]]</li>
<li><b>&gt; 5 g/día:</b> predomina la supresión de la reabsorción y aparece uricosuria. [[K3 s. 157]] Por los efectos adversos de la dosis alta, rara vez se usa con este fin. [[K3 s. 157]]</li>
<li>Tras el uso prolongado puede aparecer nefropatía por analgésicos, con necrosis papilar y fibrosis intersticial. [[K3 s. 157]]</li></ul></div></div>
<h3>De la absorción a la eliminación</h3>
<ol><li>La aspirina es un ácido débil (pKa 3). [[K3 s. 159]] Puede absorberse en el estómago porque predomina la forma no ionizada, pero el salicilato atrapado en la célula alcalina de la mucosa puede no llegar a la circulación sistémica. [[K3 s. 159]] Gracias a su gran superficie, el intestino delgado absorbe en total más fármaco. [[K3 s. 159]]</li>
<li>El 85% de la aspirina circulante está unida, sobre todo, a la albúmina. [[K3 s. 159]] Las esterasas intestinales y hepáticas hidrolizan rápidamente la aspirina a salicilato y, a continuación, en el hígado se forman ácido salicilúrico y derivados glucurónidos. [[K3 s. 159]]</li>
<li>Con cinética de primer orden, la semivida de la aspirina es de 15–30 min. [[K3 s. 155]] En la sobredosis puede saturarse la conjugación con glicina, que convierte el salicilato en ácido salicilúrico; la eliminación puede pasar a orden cero y la semivida se prolonga de forma notable. [[K3 s. 155]] [[K3 s. 159]]</li>
<li>El salicilato y sus metabolitos se excretan por la orina, y la alcalinización de la orina aumenta la excreción. [[K3 s. 159]]</li></ol>
<h3>Reconocer la sobredosis</h3>
<div class="cols"><div class="card"><h3>Hallazgos frecuentes</h3><ul>
<li>La conciencia suele estar conservada; su pérdida sugiere una sobredosis masiva. [[K3 s. 158]]</li>
<li>Sudoración, acúfenos, visión borrosa y taquicardia. [[K3 s. 158]]</li>
<li>Fiebre, hiperventilación y alcalosis respiratoria acompañada más tarde de acidosis metabólica. [[K3 s. 159]]</li></ul></div>
<div class="card"><h3>Hallazgos poco frecuentes</h3><ul>
<li>Náuseas, vómitos, dolor epigástrico, hemorragia GI u oliguria. [[K3 s. 159]]</li>
<li>Edema pulmonar por aumento de la permeabilidad capilar, coagulopatía o hipopotasemia. [[K3 s. 159]]</li>
<li>Hipoglucemia o hiperglucemia, encefalopatía y pérdida de conciencia. [[K3 s. 159]]</li></ul></div></div>
<p><b>Tratamiento.</b> El libro menciona el carbón activado, la diuresis alcalina forzada y la hemofiltración o hemodiálisis. [[K3 s. 159]]</p>
<p><b>Síndrome de Reye.</b> Este síndrome poco frecuente, asociado a la aspirina, afecta sobre todo a los niños. [[K3 s. 159]] Se observan daño mitocondrial generalizado, hígado graso que evoluciona a insuficiencia y encefalopatía con edema cerebral; la mortalidad puede llegar al 40%. [[K3 s. 159]] El libro reserva el uso de aspirina por debajo de los 12 años a indicaciones especiales como la artritis juvenil (enfermedad de Still). [[K3 s. 159]]</p>
</section>
<section class="wrap blk ders-sec" id="a10c-parasetamol">
<h2>Paracetamol: de la conjugación a la lesión hepática</h2>
<p class="intro">Una pequeña parte del paracetamol se transforma en un metabolito muy tóxico, y la reserva hepática de glutatión determina su destino. [[K3 s. 160]]</p>
${sekil('glutatyon','¿Qué le ocurre al metabolito cuando cambia la dosis o el tratamiento?','160',' Estructura del paracetamol [[K3 s. 158]].')}
<p>El producto tóxico de la figura es la N-acetil-p-benzoquinona imina. [[K3 s. 160]] En condiciones normales, el hígado convierte la mayor parte del paracetamol en su glucurónido y conjuga parte del resto con sulfato y cisteína. [[K3 s. 160]] Los conjugados se excretan activamente por la orina y solo una pequeña fracción del fármaco se excreta sin cambios. [[K3 s. 160]]</p>
<div class="cols"><div class="card"><h3>Efecto y cinética</h3><ul>
<li>El efecto sobre la COX in vitro es casi nulo, pero por sus efectos analgésico y antipirético moderados el libro incluye el paracetamol en la clase de los AINE. [[K3 s. 159]]</li>
<li>La menor síntesis de prostaglandinas por inhibición de la COX-3, una variante central de la COX-1, es un mecanismo propuesto para los efectos sobre el dolor y la fiebre. [[K3 s. 156]] [[K3 s. 159]]</li>
<li>Se absorbe bien en el intestino delgado y la biodisponibilidad oral es del 80%. [[K3 s. 160]] En comparación con los demás AINE, la unión a proteínas es baja (10%), el volumen de distribución es grande y no produce irritación gástrica. [[K3 s. 160]]</li></ul></div>
<div class="card"><h3>Presentaciones</h3><ul>
<li>El paracetamol se presenta en comprimidos de 500 mg, solo o combinado con un opioide débil. [[K3 s. 160]]</li>
<li>El supositorio contiene 125 mg o 1 g, y el elixir pediátrico, 120 mg por 5 ml. [[K3 s. 160]]</li>
<li>La presentación que combina 500 mg de paracetamol con 100 mg de metionina es más cara. [[K3 s. 160]]</li>
<li>Las soluciones intravenosas contienen 1 g o 500 mg por 100 ml. [[K3 s. 160]]</li></ul></div></div>
<h3>Pautas de dosificación del libro</h3><ul>
<li><b>Por debajo de 50 kg:</b> dosis intravenosa de 15 mg/kg, con un máximo diario de 60 mg/kg/día. [[K3 s. 160]]</li>
<li><b>Pediátrica:</b> al inicio 15–30 mg/kg y después 10–15 mg/kg cada 4 h, con un máximo de 60 mg/kg/día. [[K3 s. 160]]</li></ul>
<h3>Curso clínico de la sobredosis</h3><ul>
<li><b>Hallazgos al ingreso.</b> La conciencia suele estar conservada y pueden aparecer náuseas, vómitos, dolor epigástrico y sudoración. [[K3 s. 160]]</li>
<li><b>Piel, sangre y circulación.</b> Pueden aparecer eritema, urticaria, lesiones mucosas y anemia hemolítica aguda. [[K3 s. 160]] Con dosis muy altas pueden desarrollarse vasodilatación periférica y shock. [[K3 s. 160]]</li>
<li><b>Hallazgos metabólicos y hepáticos.</b> Pueden aparecer hiperglucemia tardía y colestasis. [[K3 s. 160]]</li>
<li><b>Cronología.</b> La insuficiencia hepática puede aparecer a las 48 h, y la función hepática y la coagulación alcanzan su peor nivel en los días 3–5. [[K3 s. 160]] La insuficiencia hepática fulminante puede desarrollarse en los días 3–7. [[K3 s. 160]]</li></ul>
<p><b>Tratamiento.</b> El libro indica carbón activado en el plazo de 1 h tras la ingestión, acetilcisteína intravenosa precoz, líquidos y antieméticos, y la derivación precoz a un centro especializado. [[K3 s. 161]]</p>
</section>
<section class="wrap blk ders-sec" id="a10c-p1"><h2>Part I · MTF</h2><p>Marque cada enunciado como verdadero o falso.</p>
<div class="viz"><div data-viz="mtf" data-q="far10c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10c-3"></div></div></section>
<section class="wrap blk ders-sec" id="a10c-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>¿Por qué es permanente el efecto de la aspirina sobre la plaqueta? Compare la sobredosis de aspirina y la de paracetamol en cuanto a mecanismo, curso clínico y tratamiento.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La aspirina en dosis bajas preserva la prostaciclina endotelial y suprime la producción plaquetaria de TXA₂. [[K3 s. 154]] La inhibición es irreversible y la plaqueta, al carecer de núcleo, no puede producir nueva enzima. [[K3 s. 154]] [[K3 s. 157]]</li>
<li>Con la aspirina se desacopla la fosforilación oxidativa y aumenta la carga de CO₂. [[K3 s. 158]] En el adulto, la estimulación del centro respiratorio provoca alcalosis, a la que después se suma acidosis metabólica. [[K3 s. 158–159]]</li>
<li>Los acúfenos y la hiperventilación sugieren sobredosis de aspirina. [[K3 s. 158–159]] Las opciones terapéuticas del libro son el carbón activado, la diuresis alcalina forzada y la hemofiltración o hemodiálisis. [[K3 s. 159]]</li>
<li>Con el paracetamol se satura la conjugación, el metabolito tóxico agota el glutatión y puede desarrollarse necrosis centrolobulillar. [[K3 s. 160]] La conciencia suele permanecer conservada y la insuficiencia hepática puede retrasarse. [[K3 s. 160]]</li>
<li>La metionina aumenta la síntesis de glutatión y la acetilcisteína aporta cisteína. [[K3 s. 160]] El libro indica carbón activado en la primera hora, acetilcisteína IV precoz, líquidos, antieméticos y derivación precoz a un centro especializado. [[K3 s. 161]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Trace dos flechas opuestas para el TXA₂ plaquetario y la PGI₂ endotelial y señale la diana de la aspirina en dosis bajas. [[K3 s. 154]] Debajo, muestre por vías separadas el cambio de la ventilación con la aspirina y el agotamiento del glutatión con el paracetamol. [[K3 s. 158]] [[K3 s. 160]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo cambia el equilibrio ácido–base en el niño con sobredosis de aspirina? [[K3 s. 158]] ¿Cómo influye el pH urinario en la excreción de salicilato? [[K3 s. 159]] ¿Por qué se prefiere la vía IV de la acetilcisteína en la sobredosis de paracetamol? [[K3 s. 160]]</div></div></section>
<section class="wrap blk ders-sec" id="a10c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El TXA₂ plaquetario favorece la agregación y la PGI₂ endotelial la limita. [[K3 s. 154]]</li>
<li>La supresión de la síntesis de prostaglandinas puede alterar la protección de la mucosa intestinal y la perfusión renal. [[K3 s. 156–157]]</li>
<li>El efecto de la aspirina sobre la plaqueta es permanente; la inhibición de la COX por los demás AINE cede cuando desciende el nivel plasmático. [[K3 s. 154]]</li>
<li>En la toxicidad por salicilato, la acidosis mixta es más frecuente en el niño. [[K3 s. 158]]</li>
<li>En la sobredosis de paracetamol, el metabolito tóxico acumulado agota el glutatión, y la acetilcisteína ayuda a reponerlo al aportar cisteína. [[K3 s. 160]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="10c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/10b">← 10b · Otros opioides y antagonistas de los opioides</a><a href="#/dersler/farmakoloji/10d">Siguiente: 10d · AINE individuales e inhibidores de la COX-2 →</a></nav></section>`
  };
})();
