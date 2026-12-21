VERI.sorular = VERI.sorular || {};
VERI.sorular['far10b-1'] = {
  no: 1, kok: 'Codeína y dihidrocodeína', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 146–147]]',
  onermeler: [
    {t:'El principal metabolito de la codeína es la morfina.', d:false, n:'El producto principal es el codeína-6-glucurónido. [[K3 s. 146]]'},
    {t:'La conversión de la codeína en morfina depende de CYP2D6.', d:true, n:'CYP2D6 realiza la O-desmetilación de la codeína. [[K3 s. 146]]'},
    {t:'La codeína intravenosa tiende a producir hipotensión.', d:true, n:'La causa probable es la liberación de histamina y por ello no se usa esta vía. [[K3 s. 146]]'},
    {t:'La biodisponibilidad oral de la dihidrocodeína es mayor que la de la codeína.', d:false, n:'La biodisponibilidad oral es de aproximadamente el 20% en la dihidrocodeína y del 50% en la codeína. [[K3 s. 146–147]]'},
    {t:'Los metabolizadores lentos forman más morfina a partir de la codeína.', d:false, n:'La formación de morfina aumenta en los metabolizadores rápidos y la analgesia es débil en los lentos. [[K3 s. 146]]'}
  ]
};
VERI.sorular['far10b-2'] = {
  no: 2, kok: 'Fentanilo, alfentanilo y remifentanilo', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 147–149]]',
  onermeler: [
    {t:'La distribución explica la corta duración del efecto de una dosis intravenosa baja de fentanilo.', d:true, n:'Cuando la dosis intravenosa es inferior a 3 µg/kg, la distribución determina la corta duración del efecto. [[K3 s. 147]]'},
    {t:'El alfentanilo es más liposoluble que el fentanilo.', d:false, n:'La liposolubilidad del alfentanilo es menor, pero su fracción no ionizada a pH fisiológico es mayor. [[K3 s. 148]]'},
    {t:'Cuando se administran midazolam y alfentanilo juntos, se prolonga la semivida de eliminación de ambos fármacos.', d:true, n:'Ambos fármacos se metabolizan por las mismas enzimas hepáticas. [[K3 s. 148]]'},
    {t:'El déficit de colinesterasa prolonga el efecto del remifentanilo.', d:false, n:'El remifentanilo es un sustrato débil de la colinesterasa plasmática y este déficit no lo afecta. [[K3 s. 149]]'},
    {t:'Tras suspender la perfusión de remifentanilo, no se espera que este contribuya a la analgesia posoperatoria.', d:true, n:'El efecto dura muy poco porque las esterasas inespecíficas degradan rápidamente el fármaco. [[K3 s. 149]]'}
  ]
};
VERI.sorular['far10b-3'] = {
  no: 3, kok: 'Metabolitos y antagonismo de los opioides', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 149–153]]',
  onermeler: [
    {t:'La naloxona asociada a la oxicodona oral antagoniza la analgesia de forma sistémica.', d:false, n:'Debido al marcado metabolismo de primer paso, la naloxona no tiene efecto sistémico en esta combinación. [[K3 s. 149]]'},
    {t:'La norpetidina puede acumularse en la insuficiencia renal.', d:true, n:'La semivida de la norpetidina es de 14–21 horas y la insuficiencia renal conduce a su acumulación. [[K3 s. 150]]'},
    {t:'El O-desmetiltramadol presenta actividad analgésica.', d:true, n:'Es el único metabolito del tramadol con efecto analgésico demostrado. [[K3 s. 151–152]]'},
    {t:'Entre los receptores opioides, la naloxona tiene la mayor afinidad por el receptor µ.', d:true, n:'El antagonista puro revierte los efectos en los receptores κ y δ además de en el µ. [[K3 s. 152]]'},
    {t:'Al aumentar la dosis de buprenorfina, los efectos NOP pasan a predominar.', d:true, n:'A la analgesia mediada por el receptor µ a bajas concentraciones le sigue, a dosis altas, la antianalgesia mediada por el receptor NOP. [[K3 s. 153]]'}
  ]
};

const A10B_NAV = [
  ['kodein','Codeína y dihidrocodeína'], ['anestezi','Fentanilo y derivados'], ['oksikodon','Oxicodona'],
  ['petidin','Petidina y metadona'], ['tramadol','Tramadol y tapentadol'], ['antagonist','Antagonismo y agonismo parcial'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/farmakoloji/10b'] = {
  grup:'dersler', eyebrow:'Farmacología · Parte 2 · Capítulo 10 · Lección 10b', baslik:'Otros opioides y antagonistas opioides',
  lede:'La acción analgésica de la codeína parece depender de su conversión en morfina, mientras que la degradación del remifentanilo por esterasas determina la duración de su efecto. [[K3 s. 146]] [[K3 s. 149]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${A10B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a10b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a10b-kodein">
<h2>Codeína y dihidrocodeína</h2>
<p class="intro">La misma dosis de codeína puede proporcionar poca analgesia o aumentar los efectos adversos atribuibles a la morfina, según la actividad de CYP2D6. [[K3 s. 146]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cuánta morfina se forma a partir de la codeína?</h3></div><div data-viz="a10b_kodein"></div><p class="viz-cap" aria-live="polite">CYP2D6 no es inducible y presenta polimorfismo genético. [[K3 s. 146]] Se estima que la proporción de metabolizadores lentos es del 9% en el Reino Unido y del 30% en la población china de Hong Kong. [[K3 s. 146]]</p><p class="viz-foot">Rama de la codeína de la Figura 10.3. El flujo es cualitativo. Los porcentajes indican las proporciones correspondientes al metabolismo y a la excreción. [[K3 s. 146]]</p></div>
<p>La morfina es el único de los metabolitos identificados de la codeína con actividad significativa en el receptor µ. [[K3 s. 146]] Por ello se ha propuesto que la codeína sería solo un profármaco. [[K3 s. 146]]</p>
<ul class="ozet">
<li><b>Codeína (3-metilmorfina).</b> Su potencia es una décima parte de la de la morfina y no es adecuada para el dolor intenso. [[K3 s. 146]] Además de como analgésico, se utiliza en la tos, la diarrea y la ansiedad, y como hipnótico. [[K3 s. 146]]</li>
<li><b>Administración.</b> La dosis oral o intramuscular en el adulto es de 30–60 mg. [[K3 s. 146]] No se emplea la vía intravenosa por la tendencia a la hipotensión, probablemente debida a la liberación de histamina. [[K3 s. 146]] Las notificaciones de toxicidad por morfina han restringido su uso por debajo de los 12 años. [[K3 s. 146]]</li>
<li><b>Metabolismo.</b> El grupo metilo reduce el primer paso hepático y la biodisponibilidad oral (50%) supera algo la de la morfina. [[K3 s. 146]] El 5–15% de la codeína se elimina sin cambios por la orina y el resto se metaboliza en el hígado. [[K3 s. 146]] La vía principal es la glucuronidación del grupo hidroxilo en posición 6, que da lugar al codeína-6-glucurónido. [[K3 s. 146]] La N-desmetilación forma un 10–20% de norcodeína y la O-desmetilación hasta un 15% de morfina. [[K3 s. 146]] Entre otros productos se encuentran la normorfina y la hidrocodona. [[K3 s. 146]]</li>
<li><b>Dihidrocodeína.</b> Este opioide sintético, de estructura similar a la codeína, tiene aproximadamente el doble de potencia y se metaboliza por vías parecidas. [[K3 s. 147]] Su biodisponibilidad oral es de aproximadamente el 20%. [[K3 s. 147]] Según la limitada investigación disponible, su actividad µ parece mayor, por lo que la respuesta depende menos de CYP2D6 y es más predecible. [[K3 s. 147]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="a10b-anestezi">
<h2>Fentanilo, alfentanilo y remifentanilo</h2>
<p class="intro">Estas tres fenilpiperidinas sintéticas son agonistas µ, pero la duración de su efecto varía de forma distinta en cada caso al prolongar la perfusión. [[K3 s. 147–149]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué determina el efecto tras un bolo y tras una perfusión?</h3></div><div data-viz="a10b_infuzyon"></div><p class="viz-cap" aria-live="polite">Tras una dosis intravenosa pequeña de fentanilo, solo la distribución determina la corta duración del efecto. [[K3 s. 147]]</p><p class="viz-foot">Comparación esquemática. Las marcas dentro del vaso representan el fármaco; las células de abajo, el tejido. [[K3 s. 147–149]]</p></div>
<p>Al comparar la rapidez de inicio del efecto, tenga en cuenta, junto con la liposolubilidad, la fracción no ionizada capaz de atravesar la membrana. [[K3 s. 148]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Comparación de fentanilo y alfentanilo a dosis equipotentes</caption><thead><tr><th scope="col">Característica</th><th scope="col">Fentanilo</th><th scope="col">Alfentanilo</th></tr></thead><tbody>
<tr><th scope="row">pKa [[K3 s. 148]]</th><td>8,4</td><td>6,5</td></tr>
<tr><th scope="row">Fracción no ionizada a pH 7,4 [[K3 s. 148]]</th><td>9%</td><td>89%</td></tr>
<tr><th scope="row">Liposolubilidad [[K3 s. 148]]</th><td>Mayor</td><td>Menor</td></tr>
<tr><th scope="row">Inicio del efecto [[K3 s. 147–148]]</th><td>Rápido</td><td>Más rápido</td></tr>
</tbody></table></div>
<h3>Fentanilo</h3>
<ul class="ozet">
<li><b>Presentación.</b> La solución inyectable incolora contiene 50 µg/ml, el parche transdérmico libera 25–100 µg/h durante 72 horas y la pastilla para chupar aporta 200 µg–1,6 mg en 15 minutos. [[K3 s. 147]] Con el parche se alcanza el equilibrio plasmático en 12 horas. [[K3 s. 147]]</li>
<li><b>Cirugía.</b> La dosis varía en un amplio intervalo según el tiempo de analgesia y sedación necesario. [[K3 s. 147]] En procedimientos menores, 1–2 µg/kg por vía intravenosa son eficaces durante unos 30 minutos; el estímulo de la laringoscopia suele requerir una dosis mayor. [[K3 s. 147]] En la anestesia basada en opioides, 50–100 µg/kg producen un efecto de unas 6 horas y además se necesita un hipnótico. [[K3 s. 147]]</li>
<li><b>Efectos sistémicos.</b> Sus efectos son similares a los de la morfina, con menor probabilidad de liberación de histamina. [[K3 s. 147]] Con 50–150 µg/kg puede reducir de forma marcada, o abolir, la respuesta metabólica al estrés quirúrgico, pero se asocia a bradicardia y rigidez de la pared torácica. [[K3 s. 147]]</li>
<li><b>Uso neuroaxial.</b> Para potenciar la anestesia local se han usado 10–25 µg por vía espinal y 25–100 µg por vía epidural. [[K3 s. 147]] Su liposolubilidad es unas 600 veces la de la morfina y el efecto intravenoso se inicia con rapidez. [[K3 s. 147]] La dosis intratecal habitual pasa con rapidez del LCR a la médula espinal, por lo que no produce depresión respiratoria tardía. [[K3 s. 147]] La morfina entra más despacio y parte de ella alcanza el mesencéfalo con el flujo del LCR. [[K3 s. 147]] Con fentanilo epidural continuo o bolos repetidos se observa depresión respiratoria. [[K3 s. 147]]</li>
<li><b>Eliminación.</b> En consonancia con su gran volumen de distribución y su elevada liposolubilidad, el aclaramiento es similar al de la morfina, mientras que la semivida de eliminación es más larga. [[K3 s. 147–148]] En el estómago ácido puede quedar atrapado en forma ionizada (&gt;99,9%) y en el intestino delgado alcalino pasa a forma no ionizada y puede absorberse. [[K3 s. 148]] Por el rápido primer paso hepático no se espera un aumento relevante de la concentración sistémica. [[K3 s. 148]] La N-desmetilación forma norfentanilo; tanto el fentanilo como el norfentanilo se hidroxilan y los productos inactivos se eliminan por la orina. [[K3 s. 148]]</li>
</ul>
<h3>Alfentanilo</h3>
<ul class="ozet">
<li><b>Administración.</b> La solución incolora contiene 500 µg/ml o 5 mg/ml. [[K3 s. 148]] Para una analgesia breve se emplea un bolo de 5–25 µg/kg y para la sedación, una perfusión. [[K3 s. 148]]</li>
<li><b>Eliminación.</b> El volumen de distribución inicial es mucho menor que el del fentanilo, por lo que, pese a un aclaramiento menor, la semivida de eliminación es más corta. [[K3 s. 148]] El noralfentanilo, formado en el hígado por N-desmetilación, y otros metabolitos se eliminan por la orina tras la conjugación. [[K3 s. 148]]</li>
<li><b>Interacción.</b> El midazolam también se metaboliza por CYP3A3/4 y su administración conjunta prolonga de forma marcada ambas semividas. [[K3 s. 148]] La eritromicina puede prolongar el efecto del alfentanilo al inhibir el CYP450 hepático. [[K3 s. 148]]</li>
</ul>
<h3>Remifentanilo</h3>
<ul class="ozet">
<li><b>Presentación.</b> Es un agonista µ puro de potencia similar a la del fentanilo. [[K3 s. 148]] Se presenta en viales de vidrio con 1, 2 o 5 mg de la sal clorhidrato, como polvo cristalino blanco que contiene glicina. [[K3 s. 148]] No está autorizado para uso espinal ni epidural. [[K3 s. 148]] Para la perfusión intravenosa, diluido en la mayoría de los cristaloides o en agua estéril, es estable durante 24 horas. [[K3 s. 148]]</li>
<li><b>Coinducción.</b> Se usa con más frecuencia con propofol; a partir de los 12 años se prefiere la perfusión controlada por concentración objetivo (TCI) de 3–6 ng/ml. [[K3 s. 149]] En la administración manual o por debajo de los 12 años, a un bolo de 0,5–1 µg/kg en al menos 45 segundos puede seguir una perfusión de hasta 0,25 µg/kg/min. [[K3 s. 149]]</li>
<li><b>Analgesia.</b> Si el objetivo plasmático es &gt;5 ng/ml o la velocidad es &gt;0,2 µg/kg/min, puede aparecer hiperalgesia y la necesidad posoperatoria de opioides puede ser mayor de lo esperado. [[K3 s. 149]] Por su corta duración, el remifentanilo no proporciona analgesia posoperatoria. [[K3 s. 149]]</li>
<li><b>Otros efectos.</b> Como la morfina, produce depresión respiratoria y rigidez de la pared torácica; por su efecto ultracorto, las náuseas y los vómitos parecen menos frecuentes. [[K3 s. 149]] El glicopirrolato revierte el descenso de la frecuencia cardiaca y de la presión arterial, y la naloxona revierte la analgesia. [[K3 s. 149]]</li>
<li><b>Degradación.</b> Es un sustrato débil de la colinesterasa plasmática; el déficit de colinesterasa y los anticolinesterásicos no modifican su metabolismo. [[K3 s. 149]] La disfunción hepática o renal no prolonga sus efectos. [[K3 s. 149]] El metabolito ácido carboxílico, que se elimina por la orina, es casi inactivo (potencia 1/4600) y tiene una semivida de 2 horas en el adulto sano. [[K3 s. 149]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="a10b-oksikodon">
<h2>Oxicodona y naloxona oral</h2>
<p class="intro">Los perfiles de la oxicodona y de la morfina son similares, pero la diferencia individual de tolerancia puede convertir a la oxicodona en una alternativa. [[K3 s. 149]]</p>
<div class="viz"><div class="viz-head"><h3>Agonista y antagonista en el mismo comprimido</h3></div><div data-viz="a10b_ilkgecis"></div><p class="viz-cap" aria-live="polite">La oxicodona se absorbe en el intestino y el 85% de la dosis oral alcanza la circulación sistémica. [[K3 s. 149]]</p><p class="viz-foot">Vías de los fármacos, esquemáticas y cualitativas. [[K3 s. 149–150]]</p></div>
<p>La acción en el intestino explica el uso de la combinación en el dolor intenso con estreñimiento resistente. [[K3 s. 149–150]]</p>
<ul class="ozet"><li><b>Targinact.</b> Las dosis fijas de oxicodona/naloxona en el comprimido de liberación prolongada son 5 mg/2,5 mg, 10 mg/5 mg, 20 mg/10 mg o 40 mg/20 mg. [[K3 s. 149]]</li>
<li><b>Uso posoperatorio.</b> Pese a su formulación de liberación prolongada, la combinación puede ser útil tras una hemorroidectomía o una reparación del suelo pélvico, cuando el estreñimiento puede suponer un problema. [[K3 s. 150]]</li></ul></section>

<section class="wrap blk ders-sec" id="a10b-petidin">
<h2>Petidina y metadona</h2>
<p class="intro">El efecto de la petidina dura 120–150 minutos, mientras que la semivida de eliminación de su metabolito activo, la norpetidina, es de 14–21 horas. [[K3 s. 150–151]]</p>
<div class="viz"><div class="viz-head"><h3>¿Dónde se acumula la norpetidina?</h3></div><div data-viz="a10b_birikim"></div><p class="viz-cap" aria-live="polite">La petidina, lipofílica y de uso frecuente en el parto, pasa al feto en cantidad importante. [[K3 s. 150]] La norpetidina fetal alcanza su pico unas 4 horas después de la primera dosis intramuscular de la madre. [[K3 s. 150]] El bajo aclaramiento fetal triplica la semivida de ambos fármacos. [[K3 s. 150]]</p><p class="viz-foot">Corte esquemático. La marca redondeada representa la petidina y la forma de rombo, la norpetidina. [[K3 s. 150]]</p></div>
<p>En la metadona, en cambio, la larga semivida plasmática corresponde al fármaco original; los metabolitos formados en el hígado son inactivos. [[K3 s. 151]]</p>
<div class="cols"><article class="card"><h3>Petidina</h3><ul>
<li>Esta fenilpiperidina sintética se diseñó en un principio con fines anticolinérgicos y su efecto analgésico se demostró después. [[K3 s. 150]]</li>
<li>Se dispone de comprimidos y de solución inyectable de 10–50 mg/ml. [[K3 s. 150]] Como con todos los opioides, la dosis se ajusta según el efecto. [[K3 s. 150]] La dosis intravenosa o intramuscular es de 0,5–1,0 mg/kg y puede repetirse cada 2–3 horas. [[K3 s. 150]]</li>
<li>Es más lipofílica que la morfina y actúa más rápido; su biodisponibilidad oral es del 50%. [[K3 s. 150]]</li>
<li>La hidrólisis hepática del enlace éster forma ácido petidínico inactivo y la N-desmetilación forma norpetidina, con la mitad de potencia analgésica. [[K3 s. 150]] Ambos metabolitos y una pequeña cantidad de petidina inalterada se eliminan por la orina. [[K3 s. 151]]</li>
<li>Además de los efectos comunes con la morfina, se observan efectos anticolinérgicos como sequedad de boca, a veces taquicardia, miosis más leve y posible midriasis. [[K3 s. 150]] Se dice que produce menos espasmo de las vías biliares, pero su relevancia clínica es incierta. [[K3 s. 150]]</li>
<li>Los inhibidores de la monoaminooxidasa (IMAO) reducen la degradación de aminas y la petidina bloquea la recaptación de serotonina. [[K3 s. 150]] Su uso conjunto puede causar hiperactividad serotoninérgica central, con coma, inestabilidad circulatoria, convulsiones e hiperpirexia. [[K3 s. 150]]</li>
</ul></article><article class="card"><h3>Metadona</h3><ul>
<li>Un primer paso relativamente bajo permite una biodisponibilidad oral del 75%. [[K3 s. 151]] Su semivida plasmática es de 18–36 horas y se une un 90% a proteínas. [[K3 s. 151]]</li>
<li>Se utiliza en programas de reducción lenta de la dosis en la dependencia de opioides y produce menos sedación que la morfina. [[K3 s. 151]]</li>
<li>Puede actuar como antagonista de los receptores NMDA, lo que se cree que podría ser útil en algunos dolores neuropáticos resistentes a los opioides habituales. [[K3 s. 151]]</li>
<li>Hasta el 40% pasa inalterado a la orina y las condiciones ácidas aumentan esta eliminación. [[K3 s. 151]]</li>
</ul></article></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro considera seguros con IMAO los opioides distintos de la petidina. Como en el mismo capítulo figura una advertencia de 14 días con IMAO para el tapentadol y el tramadol también está contraindicado con IMAO, esta generalización no es válida.</div>
</section>

<section class="wrap blk ders-sec" id="a10b-tramadol">
<h2>Tramadol y tapentadol</h2>
<p class="intro">Ambos fármacos combinan el agonismo µ con la inhibición de la recaptación de noradrenalina; sus efectos sobre la serotonina son distintos. [[K3 s. 151–152]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Efectos opioides y monoaminérgicos</caption><thead><tr><th scope="col">Fármaco</th><th scope="col">Efecto opioide</th><th scope="col">Efecto monoaminérgico</th></tr></thead><tbody><tr><th scope="row">Tramadol</th><td>Agonista en todos los receptores opioides, especialmente en µ</td><td>Disminuye la recaptación de noradrenalina y de 5-HT y aumenta la liberación de 5-HT. [[K3 s. 151]]</td></tr><tr><th scope="row">Tapentadol</th><td>Agonista µ</td><td>Disminuye la recaptación de noradrenalina. Su efecto sobre la recaptación de 5-HT es débil. [[K3 s. 152]]</td></tr></tbody></table></div>
<div class="viz"><div class="viz-head"><h3>¿Qué vías participan en la analgesia?</h3></div><div data-viz="a10b_ikiliyol"></div><p class="viz-cap" aria-live="polite">El tramadol estimula los receptores opioides, disminuye la recaptación de noradrenalina y de 5-HT y aumenta la liberación presináptica de 5-HT. [[K3 s. 151]]</p><p class="viz-foot">Sinapsis esquemática. La flecha hacia arriba indica la recaptación, la línea transversal la inhibición y la flecha hacia abajo el aumento de la liberación de 5-HT. [[K3 s. 151–152]]</p></div>
<p>En el tramadol, las vías inhibidoras descendentes de la médula espinal también participan en la analgesia. [[K3 s. 151]] Se han notificado casos de síndrome serotoninérgico con el uso conjunto de tapentadol y antidepresivos serotoninérgicos. [[K3 s. 152]]</p>
<div class="a10b-karsilastir"><article class="card"><h3>Tramadol</h3><ul>
<li><b>Estructura y potencia.</b> Los enantiómeros de este derivado racémico del ciclohexanol muestran efectos específicos y su potencia analgésica equivale a 1/5–1/10 de la de la morfina. [[K3 s. 151]]</li>
<li><b>Presentación.</b> Se dispone de comprimidos, cápsulas o sobres (liberación modificada, 50–400 mg) y de solución intravenosa/intramuscular (100 mg en 2 ml). [[K3 s. 151]]</li>
<li><b>Efectos.</b> A dosis equianalgésicas produce menos estreñimiento y depresión respiratoria que la morfina; los demás efectos son similares. [[K3 s. 151]] La naloxona revierte la analgesia y la depresión respiratoria. [[K3 s. 151]]</li>
<li><b>Convulsiones.</b> Pueden aparecer al combinar el tramadol con antidepresivos tricíclicos e inhibidores selectivos de la recaptación de serotonina (ISRS), que bloquean la recaptación central de serotonina o de noradrenalina. [[K3 s. 151]] No debe usarse en la epilepsia. [[K3 s. 151]]</li>
<li><b>Cinética.</b> Se absorbe bien en el intestino; la biodisponibilidad oral es del 70% y supera el 90% con dosis repetidas. [[K3 s. 151]] Tras el metabolismo hepático por CYP2D6, CYP3A4 y CYP2B6 sigue la glucuronidación. [[K3 s. 151–152]] Los productos se eliminan por la orina y solo se ha demostrado la actividad analgésica del O-desmetiltramadol. [[K3 s. 151–152]] El volumen de distribución es de 4 l/kg y la semivida de eliminación, de 5–6 horas. [[K3 s. 152]]</li>
</ul></article><article class="card"><h3>Tapentadol</h3><ul>
<li><b>Estructura y uso.</b> De los cuatro estereoisómeros de estructura alquilbencénica, solo el R,R se utiliza en medicina. [[K3 s. 152]] En el dolor agudo o crónico, moderado o intenso, la dosis inicial es de 50 mg cada 4–6 horas. [[K3 s. 152]]</li>
<li><b>Presentación.</b> Se dispone de comprimidos de liberación rápida de 50–75 mg, solución oral de 20 mg/ml y preparados de liberación sostenida de 50–250 mg. [[K3 s. 152]]</li>
<li><b>Interacción.</b> Puede desencadenar convulsiones; se requiere precaución en la epilepsia o con antecedentes de convulsiones. [[K3 s. 152]] Fármacos que reducen el umbral convulsivo, como los ISRS, los antidepresivos tricíclicos y los antipsicóticos, pueden aumentar el riesgo. [[K3 s. 152]] Por la inhibición de la recaptación de noradrenalina, el fabricante recomienda dejar 14 días entre su uso y el de un IMAO. [[K3 s. 152]]</li>
<li><b>Cinética.</b> El intenso primer paso hepático reduce la biodisponibilidad al 30%. [[K3 s. 152]] La vía principal es la glucuronidación; una parte limitada se oxida por CYP2C9, CYP2C19 y CYP2D6 antes de una glucuronidación posterior. [[K3 s. 152]] Los metabolitos son inactivos y la eliminación es principalmente renal. [[K3 s. 152]] La unión a proteínas es del 20%, el volumen de distribución es de unos 550 litros y la semivida de eliminación, de 4 horas. [[K3 s. 152]]</li>
</ul></article></div></section>

<section class="wrap blk ders-sec" id="a10b-antagonist">
<h2>Naloxona y agonistas parciales</h2>
<p class="intro">La naloxona, antagonista puro, revierte los efectos opioides en los receptores µ, κ y δ y tiene la mayor afinidad por el receptor µ. [[K3 s. 152]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Perfiles de receptores de los fármacos</caption><thead><tr><th scope="col">Fármaco</th><th scope="col">Efecto agonista</th><th scope="col">Efecto antagonista</th></tr></thead><tbody><tr><th scope="row">Naloxona</th><td>Ninguno</td><td>µ, κ, δ [[K3 s. 152]]</td></tr><tr><th scope="row">Nalorfina</th><td>κ</td><td>µ [[K3 s. 153]]</td></tr><tr><th scope="row">Pentazocina</th><td>κ y δ parcial</td><td>µ [[K3 s. 153]]</td></tr><tr><th scope="row">Buprenorfina</th><td>µ parcial, NOP parcial muy débil</td><td>κ y δ [[K3 s. 153]]</td></tr><tr><th scope="row">Nalbufina</th><td>κ parcial</td><td>µ parcial [[K3 s. 153]]</td></tr></tbody></table></div>
<div class="viz"><div class="viz-head"><h3>¿En qué receptor es agonista y en cuál antagonista?</h3></div><div data-viz="a10b_reseptor"></div><p class="viz-cap" aria-live="polite">La naloxona es un antagonista puro y tiene la mayor afinidad por el receptor µ. [[K3 s. 152]]</p><p class="viz-foot">Respuesta esquemática. La onda indica agonismo y la línea recta, antagonismo. Una onda pequeña o una línea discontinua indica un efecto parcial. El guion indica que la fuente no señala ningún efecto en ese receptor. [[K3 s. 152–153]]</p></div>
<p>Los agonistas parciales han tenido un éxito variable en el control del dolor y en el tratamiento de la depresión respiratoria inducida por opioides, y su uso no es habitual. [[K3 s. 152]]</p>
<ul class="ozet">
<li><b>Naloxona.</b> En la sobredosis de opioides, la dosis intravenosa preferida es de 1–4 µg/kg. [[K3 s. 152]] Su efecto dura 30–40 minutos y, como el de la morfina o el de dosis altas de fentanilo es más prolongado, pueden necesitarse una dosis adicional o una perfusión. [[K3 s. 152]] A veces se observan hipertensión, edema pulmonar, arritmia cardiaca y, en personas que no habían recibido opioides, antianalgesia. [[K3 s. 152]]</li>
<li><b>Pentazocina.</b> Proporciona analgesia con muy poca depresión respiratoria, pero rara vez se usa por las náuseas, los vómitos, las alucinaciones y la disforia. [[K3 s. 153]]</li>
<li><b>Buprenorfina.</b> Su estructura es similar a la de la morfina, su potencia es mayor y su unión al receptor prolonga el efecto hasta 10 horas. [[K3 s. 153]] Se presenta en comprimidos sublinguales y en parches transdérmicos. [[K3 s. 153]] A baja concentración se observa analgesia µ y, al aumentar la dosis, predomina el efecto NOP y aparece antianalgesia. [[K3 s. 153]] Tras el metabolismo por CYP3A4 sigue la conjugación; el 70% pasa a la bilis y el resto, a la orina. [[K3 s. 153]] Las náuseas y los vómitos son intensos y prolongados. [[K3 s. 153]]</li>
<li><b>Nalbufina.</b> Es equipotente con la morfina y parece mostrar un efecto techo tanto en la depresión respiratoria como en la analgesia. [[K3 s. 153]] La naloxona puede revertir sus efectos. [[K3 s. 153]]</li></ul></section>

<section class="wrap blk ders-sec" id="a10b-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Responda cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far10b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a10b-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Compare el inicio del efecto del fentanilo y del alfentanilo. ¿Cómo cambia la duración del efecto de estos dos fármacos y del remifentanilo cuando la perfusión se prolonga? ¿Qué consecuencias tiene esto para la analgesia posoperatoria y el antagonismo?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>El fentanilo actúa con rapidez por su elevada lipofilia y la distribución pone fin al efecto de una dosis intravenosa pequeña. [[K3 s. 147]]</li>
<li>La elevada fracción no ionizada del alfentanilo a pH 7,4 explica su inicio más rápido que el del fentanilo a dosis equipotentes. [[K3 s. 148]]</li>
<li>La saturación tisular en el caso del fentanilo y la perfusión con fines de sedación en el del alfentanilo prolongan la duración del efecto. [[K3 s. 147–148]]</li>
<li>El remifentanilo se usa en la coinducción con propofol y, como las esterasas inespecíficas lo degradan con rapidez, una perfusión prolongada no modifica de forma significativa la semivida sensible al contexto. [[K3 s. 149]]</li>
<li>Al suspender el remifentanilo no se espera que siga contribuyendo a la analgesia y, si se ha desarrollado hiperalgesia, la necesidad posoperatoria de opioides puede aumentar. [[K3 s. 149]]</li>
<li>El efecto de una dosis alta de fentanilo puede durar más que el de la naloxona y, para el antagonismo, pueden requerirse una dosis adicional o una perfusión. [[K3 s. 152]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje tres vías paralelas. Marque la distribución y la saturación tisular en el fentanilo, la fracción no ionizada y el efecto de la perfusión en el alfentanilo, y la degradación por esterasas en el remifentanilo. [[K3 s. 147–149]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo modifica el midazolam la eliminación del alfentanilo? [[K3 s. 148]] ¿Cómo se revierte el efecto del remifentanilo sobre la frecuencia cardiaca y la presión arterial? [[K3 s. 149]]</div></div></section>
<section class="wrap blk ders-sec" id="a10b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La conversión de la codeína en morfina por CYP2D6 explica la variabilidad de la analgesia y de la toxicidad. [[K3 s. 146]]</li>
<li>En el fentanilo, la saturación tisular prolonga el efecto; en el remifentanilo, las esterasas mantienen una degradación rápida aunque la perfusión se prolongue. [[K3 s. 147]] [[K3 s. 149]]</li>
<li>El metabolismo de primer paso separa la analgesia sistémica del antagonismo intestinal en la combinación oral de oxicodona/naloxona. [[K3 s. 149–150]]</li>
<li>La norpetidina se acumula en la insuficiencia renal y se asocia a convulsiones. [[K3 s. 150]]</li>
<li>Para el tramadol y el tapentadol son importantes los antecedentes de convulsiones y los antidepresivos concomitantes. [[K3 s. 151–152]]</li>
<li>La duración del efecto de la naloxona puede ser menor que la del opioide al que antagoniza. [[K3 s. 152]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="10b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/10a">← 10a · Opioides: fisiología, receptores y morfina</a><a href="#/dersler/farmakoloji/10c">Siguiente: 10c · AINE: mecanismo de acción, inhibidores inespecíficos de la COX y paracetamol →</a></nav></section>`
};
