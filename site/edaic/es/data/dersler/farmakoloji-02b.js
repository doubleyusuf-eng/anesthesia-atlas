VERI.sorular = VERI.sorular || {};
VERI.sorular['far02b-1'] = {
  no: 1, kok: 'Distribución a los tejidos y barrera hematoencefálica', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 15–16]]',
  onermeler: [
    { t: 'El dextrano 70 permanece en el plasma por su tamaño molecular.', d: true, n: 'Es demasiado grande para atravesar el endotelio vascular. [[K3 s. 15]]' },
    { t: 'Los relajantes musculares no despolarizantes necesitan entrar en la célula muscular para actuar.', d: false, n: 'Salen de los capilares musculares al tejido y actúan en el medio extracelular. [[K3 s. 15]]' },
    { t: 'En el modelo de distribución basado en la perfusión, el fármaco llega a la grasa antes que al músculo.', d: false, n: 'El flujo sanguíneo de la grasa es menor que el del músculo y el tejido adiposo es el último en recibir el fármaco. [[K3 s. 15–16]]' },
    { t: 'En la meningitis aumenta el paso de la penicilina al cerebro.', d: true, n: 'La inflamación aumenta la permeabilidad de la barrera y facilita el paso de la penicilina para tratar la meningitis. [[K3 s. 16]]' },
    { t: 'El glicopirrolato atraviesa fácilmente la barrera hematoencefálica.', d: false, n: 'La carga del nitrógeno cuaternario dificulta el paso. [[K3 s. 16]]' },
  ],
};
VERI.sorular['far02b-2'] = {
  no: 2, kok: 'Paso placentario y niveles del fármaco en el feto', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 16–18]]',
  onermeler: [
    { t: 'El aumento de la unión a proteínas en la madre acelera el paso placentario.', d: false, n: 'Cuando disminuye el fármaco libre en la sangre materna, el paso se enlentece. [[K3 s. 16]]' },
    { t: 'Cuando desciende el pH fetal, aumenta la fracción ionizada de bupivacaína en el feto.', d: true, n: 'La forma cargada vuelve con dificultad a la circulación materna y la concentración fetal puede aumentar. [[K3 s. 17]]' },
    { t: 'La semivida de la petidina y la norpetidina puede prolongarse hasta tres veces en el feto.', d: true, n: 'En el feto el aclaramiento de ambos compuestos está reducido. [[K3 s. 17]]' },
    { t: 'El tiopental se detectó en la arteria umbilical en los primeros 30 s.', d: false, n: 'Esta primera detección corresponde a la vena umbilical. [[K3 s. 17]] El nivel máximo en la arteria se alcanza en los 3 min siguientes a la inyección materna. [[K3 s. 17]]' },
    { t: 'Que la madre no pueda metabolizar la succinilcolina puede aumentar la cantidad que pasa al feto.', d: true, n: 'Un déficit enzimático hereditario puede mantener elevado el nivel del fármaco en la madre. [[K3 s. 18]]' },
  ],
};
VERI.sorular['far02b-3'] = {
  no: 3, kok: 'Vías metabólicas, diferencias hereditarias e interacciones', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 18–21]]',
  onermeler: [
    { t: 'La hidrólisis es una reacción de fase II.', d: false, n: 'La hidrólisis forma parte de la fase I, junto con la oxidación y la reducción. [[K3 s. 18]]' },
    { t: 'Varias copias funcionales del gen CYP2D6 pueden acelerar la conversión de codeína en morfina.', d: true, n: 'Cuando se expresan todas las copias, la morfina se forma con rapidez y predominan los efectos adversos. [[K3 s. 19]]' },
    { t: 'La velocidad de acetilación de la isoniazida depende de la isoenzima NAT2.', d: true, n: 'Las diferencias hereditarias de NAT2 originan los fenotipos de acetiladores rápidos y lentos. [[K3 s. 20]]' },
    { t: 'La degradación de Hofmann del cisatracurio depende de la temperatura y del pH.', d: true, n: 'Esta degradación en el plasma se produce de forma espontánea. [[K3 s. 19]]' },
    { t: 'La cimetidina inhibe las enzimas microsomales hepáticas.', d: true, n: 'La cimetidina, de estructura imidazólica, puede elevar los niveles de otros fármacos por inhibición. [[K3 s. 20–21]]' },
  ],
};

(function () {
  const nav = [['dagilim','Distribución'],['beyin','Barrera hematoencefálica'],['fetus','Paso al feto'],['faz1','Fase I'],['faz2','Fase II y herencia'],['enzim','Interacciones enzimáticas'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  function sekil(ad, baslik, kaynak) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="a02b_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática y cualitativa. ${kaynak}</p></div>`;
  }
  function tablo(basliklar, satirlar) {
    return `<div class="tbl-wrap"><table class="tbl a02b-tablo"><thead><tr>${basliklar.map(b => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map(([ad, metin]) => `<tr><th scope="row">${ad}</th><td>${metin}</td></tr>`).join('')}</tbody></table></div>`;
  }
  SAYFALAR['dersler/farmakoloji/02b'] = {
    grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 2 · Lección 02b', baslik: 'Distribución y metabolismo',
    lede: 'El nivel plasmático de un fármaco puede descender a medida que se distribuye a los tejidos. [[K3 s. 15–16]] Si el metabolito es tan activo como el fármaco original, el nivel plasmático del fármaco original no indica cuánto durará el efecto. [[K3 s. 18]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="a02b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a02b-dagilim">
  <h2>¿A qué tejido llega primero el fármaco?</h2>
  <p class="intro">La distribución depende del flujo sanguíneo regional y de los factores que determinan el paso del fármaco a través de la membrana: tamaño molecular, liposolubilidad, ionización y unión a proteínas. [[K3 s. 15]]</p>
  <ul>
    <li>Flujo sanguíneo alto: cerebro, pulmón, riñón, tiroides y glándula suprarrenal. [[K3 s. 15]]</li>
    <li>Flujo sanguíneo intermedio: músculo. [[K3 s. 15]]</li>
    <li>Flujo sanguíneo muy bajo: tejido adiposo. [[K3 s. 15]]</li>
  </ul>
  ${sekil('perfuzyon','Orden de distribución según el flujo sanguíneo','[[K3 s. 15–16]]')}
  <p>Los tres grupos de tejidos de la figura son un modelo que explica por qué los niveles plasmáticos de los fármacos que pueden salir del plasma descienden tras su administración. [[K3 s. 15–16]]</p>
  ${tablo(['Distribución','¿Qué determina el límite?'],[
    ['Limitado al plasma','El dextrano 70 es demasiado grande para atravesar el endotelio vascular. [[K3 s. 15]] La fracción de warfarina unida a proteínas es tan grande que la cantidad libre que puede salir de la circulación es demasiado pequeña para medirse. [[K3 s. 15]]'],
    ['Distribución limitada','Los relajantes musculares no despolarizantes, voluminosos, polares y poco liposolubles, salen por los capilares fenestrados del músculo. [[K3 s. 15]] Actúan en el medio extracelular sin atravesar la membrana celular. [[K3 s. 15]]'],
    ['Amplia','Suele tener una liposolubilidad alta. [[K3 s. 15]] Si la molécula es pequeña, las interacciones débiles fármaco-proteína no limitan la distribución. [[K3 s. 15]] El tejido adiposo retiene la amiodarona, la tiroides, el yodo y el hueso, las tetraciclinas, retirándolos de la circulación. [[K3 s. 15]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-beyin">
  <h2>¿Qué atraviesa la barrera hematoencefálica?</h2>
  <p class="intro">La barrera hematoencefálica separa la circulación del sistema nervioso central tanto anatómica como funcionalmente. [[K3 s. 16]]</p>
  ${sekil('bariyer','Tres patrones de paso en una misma barrera','[[K3 s. 16]]')}
  <p>En la barrera sana, las principales vías de paso son el transporte activo y la difusión facilitada. [[K3 s. 16]] El libro cita la glucosa y la insulina como ejemplos de paso activo mediado por transportadores. [[K3 s. 16]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro dice que la glucosa se transporta de forma activa. La glucosa atraviesa la barrera hematoencefálica por difusión facilitada a través de GLUT1.</div>
  <ul>
    <li><b>Carga.</b> El nitrógeno cuaternario cargado del glicopirrolato dificulta su paso. [[K3 s. 16]] La atropina, en cambio, es una amina terciaria y puede causar confusión o bradicardia paradójica por vía central. [[K3 s. 16]]</li>
    <li><b>Transportador y enzima.</b> Los transportadores ABC protegen el cerebro de toxinas, de algunos antibióticos y de citotóxicos. [[K3 s. 16]] La monoaminooxidasa de la barrera convierte las monoaminas en metabolitos inactivos durante su paso. [[K3 s. 16]]</li>
    <li><b>Daño físico.</b> Si la barrera se altera, los neurotransmisores centrales pueden pasar a la sangre. [[K3 s. 16]] Esto puede explicar en parte la marcada alteración circulatoria del traumatismo craneoencefálico y de la hemorragia subaracnoidea. [[K3 s. 16]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a02b-fetus">
  <h2>Paso al feto a través de la placenta</h2>
  <p class="intro">La diferencia entre las concentraciones maternas y fetales de fármaco libre y el flujo sanguíneo placentario determinan la rapidez con que se equilibran ambas circulaciones. [[K3 s. 16]]</p>
  ${sekil('plasenta','¿En qué lado aumenta la unión a proteínas?','[[K3 s. 16]]')}
  <p>Al principio, las membranas vecinas del sincitiotrofoblasto y del capilar fetal separan la sangre materna de la fetal. Después, estas membranas se fusionan. [[K3 s. 16]] La membrana fosfolipídica deja pasar con más facilidad las moléculas liposolubles que las polares. [[K3 s. 16]]</p>
  <p>La placenta es menos selectiva que la barrera hematoencefálica. [[K3 s. 16]] Incluso los fármacos moderadamente liposolubles parecen atravesarla con facilidad y pueden encontrarse en cantidad apreciable en la sangre del cordón. [[K3 s. 16]] El pH fetal es más bajo, por lo que la unión a proteínas puede ser distinta. [[K3 s. 16]] El feto metaboliza algunos fármacos y la velocidad del metabolismo aumenta con la maduración. [[K3 s. 16]]</p>
  <h3>¿A qué periodo del embarazo corresponde el riesgo?</h3>
  <ul>
    <li><b>Organogénesis.</b> Distinga los efectos del primer trimestre, sobre todo de su fase temprana, de los efectos durante el parto. [[K3 s. 17]] Por las diferencias entre especies, los estudios en animales pueden no descartar la posibilidad de teratogenicidad grave en el ser humano. [[K3 s. 17]]</li>
    <li><b>Efecto tardío.</b> El efecto teratógeno puede no manifestarse durante años. [[K3 s. 17]] El libro cita el uso de dietilestilbestrol en el embarazo como ejemplo de predisposición al cáncer de ovario en las hijas en la pubertad. [[K3 s. 17]]</li>
    <li><b>Decisión terapéutica.</b> El libro recomienda evaluar la seguridad de cada fármaco, evitar los fármacos durante el embarazo si es posible y, cuando sean necesarios, elegir uno con un largo historial de uso seguro. [[K3 s. 17]] En la epilepsia, el riesgo de daño hipóxico fetal por las convulsiones exige mantener el tratamiento antiepiléptico. En las pacientes con prótesis valvular cardiaca es necesario mantener la anticoagulación pese a sus riesgos. [[K3 s. 17]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> En el ejemplo del dietilestilbestrol, el libro menciona el cáncer de ovario. La asociación clásica con la exposición intrauterina es el adenocarcinoma de células claras de vagina o cuello uterino en las hijas.</div>
  <h3>Compare los fármacos en el parto</h3>
  <p>Los fármacos presentes en la circulación del recién nacido dependen del tipo de analgesia y de si el parto es operatorio. [[K3 s. 17]] Los fármacos pequeños y liposolubles alcanzan concentraciones más altas que las moléculas polares grandes. [[K3 s. 17]]</p>
  ${tablo(['Fármaco','Paso y significado clínico'],[
    ['Bupivacaína','Es el anestésico local más habitual en la analgesia epidural. [[K3 s. 17]] Su pKa es mayor que el de la lidocaína, por lo que se ioniza más al pH fisiológico y atraviesa peor la placenta. [[K3 s. 17]] Si en la insuficiencia placentaria el pH fetal desciende aún más, la fracción cargada aumenta y no puede volver. [[K3 s. 17]] Este atrapamiento iónico puede elevar la concentración fetal hasta valores próximos al umbral de toxicidad durante el parto. [[K3 s. 17]]'],
    ['Petidina','La petidina, muy usada en la analgesia del parto, es muy liposoluble y pasa en cantidad importante al feto. [[K3 s. 17]] Su metabolito menos lipófilo, la norpetidina, puede acumularse en el feto y los niveles alcanzan el máximo unas 4 h después de la primera dosis intramuscular materna. [[K3 s. 17]] El bajo aclaramiento fetal prolonga la semivida de ambos compuestos hasta tres veces. [[K3 s. 17]]'],
    ['Tiopental','En la medición experimental, se detectó en la vena umbilical en los 30 s siguientes a la inyección materna. [[K3 s. 17]] En muestras seriadas, el nivel máximo en la arteria umbilical, y por tanto en el feto, se alcanzó en los 3 min siguientes a la inyección materna. [[K3 s. 17]] No hay evidencia de que el resultado fetal se vea afectado cuando el intervalo entre la dosis que induce sueño en la madre y el parto es de hasta 20 min. [[K3 s. 17]]'],
    ['No despolarizantes','Por ser grandes y polares, básicamente no atraviesan la placenta ni afectan a la unión neuromuscular fetal. [[K3 s. 18]]'],
    ['Succinilcolina','Pasa muy poca y su efecto suele ser pequeño. [[K3 s. 18]] Si un déficit enzimático hereditario de la madre impide el metabolismo, el nivel en la sangre materna puede mantenerse alto y el paso hacerse notable. [[K3 s. 18]] Si el feto también presenta el defecto, puede desarrollarse cierto bloqueo despolarizante en la unión. [[K3 s. 18]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-faz1">
  <h2>Metabolismo y fase I</h2>
  <p class="intro">El metabolismo suele reducir la actividad y transforma el fármaco en un producto más polar e hidrosoluble, que puede pasar a las principales vías de excreción, la bilis o la orina. [[K3 s. 18]]</p>
  ${sekil('etkinlik','Actividad tras la transformación','[[K3 s. 18]]')}
  <p>En un profármaco, la transformación forma parte del tratamiento previsto. [[K3 s. 18]] Del enalapril se forma enalaprilato, de la diamorfina 6-monoacetilmorfina y del parecoxib valdecoxib. [[K3 s. 18]]</p>
  <h3>Cómo interpretar los nombres de las enzimas de fase I</h3>
  <p>La fase I no sintética, también llamada funcionalización, comprende oxidación, reducción e hidrólisis. [[K3 s. 18]] En la oxidación, en particular, intervienen las oxidasas inespecíficas de función mixta del retículo endoplásmico hepático. [[K3 s. 18]] Cuando la enzima reducida se une al monóxido de carbono, absorbe la luz con máxima intensidad a una longitud de onda de 450 nm. [[K3 s. 18]] El nombre P450 procede de esa longitud de onda. [[K3 s. 18]]</p>
  <p>La secuencia común de aminoácidos es del 40% en la familia y del 55% en la subfamilia. [[K3 s. 18]] El primer número indica la familia (CYP1, CYP2), la letra la subfamilia (CYP1A, CYP1B) y el último número la isoforma (CYP1A1, CYP1A2). [[K3 s. 18]]</p>
  <p>Las enzimas P450 se encuentran también en la mucosa intestinal, el pulmón, el cerebro y el riñón. [[K3 s. 18]] La elevada concentración local de fluoruro que forma la CYP2E1 renal a partir del metoxiflurano explica la insuficiencia renal asociada a este fármaco. [[K3 s. 18]]</p>
  ${tablo(['Isoenzima','Fármacos que metaboliza'],[
    ['CYP2B6','Propofol [[K3 s. 19]]'],
    ['CYP2C9','S-warfarina, losartán, parecoxib, propofol [[K3 s. 19]]'],
    ['CYP2C19','Clopidogrel, omeprazol, fenitoína, diazepam, losartán [[K3 s. 19]]'],
    ['CYP2D6','Metoprolol, flecainida, codeína [[K3 s. 19]]'],
    ['CYP2E1','Paracetamol, isoflurano, halotano, sevoflurano [[K3 s. 19]]'],
    ['CYP3A4','Vecuronio, lidocaína, alfentanilo, fentanilo, midazolam, temazepam, diazepam [[K3 s. 19]]'],
    ['CYP3A5','Diazepam [[K3 s. 19]] y midazolam [[K3 s. 18]]']
  ])}
  <p>Varias isoenzimas pueden metabolizar un mismo fármaco. [[K3 s. 18]] Para el midazolam, vea las filas de CYP3A4 y CYP3A5. [[K3 s. 18]]</p>
  <h3>Vías distintas del P450</h3>
  ${tablo(['Lugar y vía','Sustrato, producto o resultado'],[
    ['Mitocondria · monoaminooxidasa','Degrada adrenalina, noradrenalina y dopamina. [[K3 s. 19]] Las diferencias genéticas o los inhibidores exógenos pueden elevar las monoaminas circulantes y causar efectos cardiovasculares graves. [[K3 s. 19]]'],
    ['Citoplasma · alcohol deshidrogenasa','El etanol se transforma en acetaldehído y después el acetaldehído se oxida a ácido acético. [[K3 s. 19]] La alcohol deshidrogenasa se satura con facilidad, por lo que, si continúa la ingesta, el etanol plasmático aumenta con rapidez. [[K3 s. 19]]'],
    ['Citoplasma tisular · esterasas','En diversos tejidos, entre ellos el hígado y el músculo, metabolizan ésteres como etomidato, ácido acetilsalicílico, atracurio y remifentanilo. [[K3 s. 19]]'],
    ['Pulmón · enzima convertidora de angiotensina','Convierte la angiotensina I en angiotensina II y también puede degradar la bradicinina. [[K3 s. 19]]'],
    ['Plasma','El cisatracurio experimenta una degradación espontánea de Hofmann que depende del pH y de la temperatura. [[K3 s. 19]] La colinesterasa plasmática hidroliza la succinilcolina. [[K3 s. 19]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-faz2">
  <h2>Fase II y diferencias hereditarias</h2>
  <p class="intro">La fase II (conjugación o fase sintética) aumenta la hidrosolubilidad del fármaco o del metabolito y facilita su excreción por la bilis o la orina. [[K3 s. 19–20]]</p>
  ${sekil('konjugasyon','¿Qué molécula participa en la conjugación?','[[K3 s. 19–20]]')}
  <p>Las reacciones se producen sobre todo en el retículo endoplásmico hepático, aunque el pulmón también puede contribuir. [[K3 s. 20]] La acetilación, en particular, se observa también en el pulmón y el bazo. [[K3 s. 20]] En la insuficiencia hepática suele afectarse primero la fase I, por lo que el metabolismo del lorazepam, que tiene lugar principalmente en la fase II, se altera menos. [[K3 s. 20]]</p>
  ${tablo(['Conjugación','Ejemplo'],[
    ['Glucuronidación','Morfina y propofol [[K3 s. 19]]'],
    ['Sulfatación','Metabolito quinol del propofol [[K3 s. 19]]'],
    ['Acetilación','Isoniazida y sulfonamidas [[K3 s. 19]]'],
    ['Metilación','Compuestos catecólicos como la noradrenalina [[K3 s. 19]]']
  ])}
  <h3>¿Por qué varía la respuesta al mismo fármaco?</h3>
  <p>Las diferencias hereditarias en la estructura de las enzimas modifican el metabolismo. [[K3 s. 20]] En anestesia son importantes sobre todo las diferencias en CYP2D6, la colinesterasa plasmática y la acetilación. [[K3 s. 20]]</p>
  <ul>
    <li><b>Codeína.</b> Otros citocromos también tienen variantes, pero los polimorfismos de CYP2D6, CYP2C9 y CYP2C19 destacan desde el punto de vista clínico. [[K3 s. 18–19]] En algunas variantes de CYP2D6 el metabolismo de la codeína es defectuoso. [[K3 s. 19]] Si se expresan todas las copias de un mismo gen, el metabolizador ultrarrápido convierte con rapidez la codeína en morfina y, en lugar de la analgesia esperada, puede sufrir los efectos adversos de la morfina. [[K3 s. 19]]</li>
    <li><b>Succinilcolina (suxametonio).</b> La colinesterasa plasmática es relativamente poco específica. [[K3 s. 20]] En algunas variantes autosómicas recesivas la hidrólisis es lenta y la parálisis muscular puede prolongarse. [[K3 s. 20]] Para distinguir las variantes se compara in vitro el grado de inhibición con fluoruro o con el anestésico local dibucaína. [[K3 s. 20]]</li>
    <li><b>Hidralazina e isoniazida.</b> En el hígado, la N-acetiltransferasa de tipo 2 (NAT2) acetila estos fármacos. [[K3 s. 20]] Las diferencias hereditarias de la isoenzima producen una acetilación rápida o lenta y, así, determinan tanto el perfil farmacocinético como el farmacodinámico. [[K3 s. 20]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a02b-enzim">
  <h2>Inducción e inhibición enzimática</h2>
  <p class="intro">Cuando cambia la actividad de las enzimas microsomales del hígado, también pueden cambiar los niveles plasmáticos de los fármacos. [[K3 s. 20]]</p>
  ${sekil('etkilesim','Cambie el patrón de consumo de alcohol','[[K3 s. 20–21]]')}
  <p>La inducción acelera el metabolismo del propio fármaco inductor y de otros fármacos. [[K3 s. 20]] La inhibición se observa sobre todo con fármacos de estructura imidazólica, como la cimetidina. [[K3 s. 20]]</p>
  ${tablo(['Grupo de fármacos o agente','Efecto sobre las enzimas microsomales'],[
    ['Antibióticos','La rifampicina induce. [[K3 s. 21]] El metronidazol, la isoniazida y el cloranfenicol inhiben. [[K3 s. 21]]'],
    ['Alcohol','El abuso crónico induce y el consumo agudo inhibe. [[K3 s. 21]]'],
    ['Anestésicos inhalatorios','El enflurano y el halotano inducen. [[K3 s. 21]]'],
    ['Barbitúricos','El fenobarbital y el tiopental inducen. [[K3 s. 21]]'],
    ['Anticonvulsivos','La fenitoína y la carbamazepina inducen. [[K3 s. 21]]'],
    ['Hormonas','Los glucocorticoides inducen. [[K3 s. 21]]'],
    ['IMAO','La fenelzina y la tranilcipromina inhiben. [[K3 s. 21]]'],
    ['Antagonistas H₂','La cimetidina inhibe. [[K3 s. 21]]'],
    ['Otros agentes','El tabaquismo induce. [[K3 s. 21]] La amiodarona y el zumo de pomelo inhiben. [[K3 s. 21]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado y compruebe su razonamiento.</p>
  <div class="viz"><div data-viz="mtf" data-q="far02b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a02b-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Partiendo de la succinilcolina administrada a la madre, explique cómo influyen la unión a proteínas, el paso placentario y las diferencias hereditarias del metabolismo en el riesgo de bloqueo fetal.</b></p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li>Establezca el principio general del paso. El flujo placentario y el gradiente de fármaco libre entre ambos lados determinan la rapidez con que se alcanza el equilibrio. [[K3 s. 16]]</li>
    <li>Indique en qué lado se produce la unión. Una unión elevada en la madre enlentece el paso; una unión elevada en el feto lo aumenta. [[K3 s. 16]]</li>
    <li>Vuelva al fármaco. La succinilcolina se hidroliza por la colinesterasa plasmática y en condiciones normales pasa muy poco al feto. [[K3 s. 18–19]]</li>
    <li>Si la enzima materna es defectuosa, la hidrólisis puede enlentecerse y el nivel que persiste alto en la sangre materna puede aumentar el paso placentario. [[K3 s. 18]] [[K3 s. 20]]</li>
    <li>Si el feto también ha heredado el defecto, puede desarrollarse un bloqueo despolarizante en la unión neuromuscular fetal. [[K3 s. 18]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje la sangre materna, la placenta y la sangre fetal. Indique con una flecha el paso del fármaco libre. Añada en el extremo correspondiente de la flecha las consecuencias del defecto enzimático hereditario en ambos lados. [[K3 s. 16]] [[K3 s. 18]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué diferencia enzimática permite detectar la dibucaína? [[K3 s. 20]] ¿Cómo varía el retorno de la bupivacaína a la circulación materna cuando desciende el pH fetal? [[K3 s. 17]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a02b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El fármaco que puede salir del plasma se distribuye primero a los órganos de flujo sanguíneo alto, después al músculo y por último a la grasa. [[K3 s. 15–16]]</li>
    <li>En la barrera hematoencefálica, el tamaño de la molécula, la liposolubilidad y la integridad de la barrera influyen en el paso. [[K3 s. 16]]</li>
    <li>El gradiente de concentración de fármaco libre determina la dirección del paso placentario. La acidosis fetal puede mantener la bupivacaína en forma ionizada. [[K3 s. 16–17]]</li>
    <li>El metabolismo puede activar un profármaco. [[K3 s. 18]] En algunos fármacos la conjugación se produce sin fase I. [[K3 s. 19–20]]</li>
    <li>Una diferencia enzimática hereditaria puede acelerar la formación de morfina a partir de codeína o enlentecer la hidrólisis de la succinilcolina. [[K3 s. 19–20]]</li>
    <li>La inducción puede reducir el nivel plasmático del fármaco y la inhibición puede elevarlo. [[K3 s. 20]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/02a">← 02a · Absorción y vías de administración</a><a href="#/dersler/farmakoloji/02c">Siguiente: 02c · Excreción, enfermedad y extremos de la vida →</a></nav>
</section>`
  };
})();
