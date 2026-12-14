VERI.sorular = VERI.sorular || {};
(function () {
  const kagit = 'Paper A · Farmacología';
  VERI.sorular['far09b-1'] = {
    no: 1, kagit, kok: 'Preparación y distribución del tiopental', kaynak: '[[K3 s. 109–112]]',
    onermeler: [
      {t:'Un medio alcalino favorece la forma ceto del tiopental.', d:false, n:'El pH alcalino favorece la forma enol, más soluble en agua. [[K3 s. 110]]'},
      {t:'El 12% del tiopental plasmático total está libre y no ionizado.', d:true, n:'La fracción libre representa el 20% del total. De ella, el 60% no está ionizado. [[K3 s. 111–112]]'},
      {t:'El despertar precoz tras un único bolo se debe principalmente a la oxidación hepática.', d:false, n:'La redistribución a los tejidos explica el despertar precoz. [[K3 s. 112]]'},
      {t:'Los antiinflamatorios no esteroideos pueden aumentar la fracción libre de tiopental.', d:true, n:'Puede haber menos sitios de unión a proteínas disponibles. [[K3 s. 112]]'},
      {t:'Todos los metabolitos del tiopental son inactivos.', d:false, n:'La mayoría de los metabolitos son inactivos, pero el pentobarbital es un metabolito activo. [[K3 s. 112]] [[K3 s. 115]]'}
    ]
  };
  VERI.sorular['far09b-2'] = {
    no: 2, kagit, kok: 'Efectos clínicos y cinética del propofol', kaynak: '[[K3 s. 113–114]]',
    onermeler: [
      {t:'La tos y el laringoespasmo son poco frecuentes con propofol.', d:true, n:'Esta característica facilita la colocación de un dispositivo supraglótico. [[K3 s. 113]]'},
      {t:'Puede aparecer bradicardia cuando se administra junto con un opioide.', d:true, n:'El propofol se asocia a bradicardia, sobre todo junto con un opioide. [[K3 s. 113]]'},
      {t:'Los movimientos distónicos suelen indicar actividad convulsiva cortical.', d:false, n:'Como posible explicación, el libro propone un desequilibrio entre la excitación y la inhibición subcorticales. [[K3 s. 113]]'},
      {t:'El aclaramiento del propofol supera el flujo sanguíneo hepático.', d:true, n:'Un aclaramiento de unos 2,2 l.min⁻¹ indica metabolismo extrahepático. [[K3 s. 114]]'},
      {t:'Con una infusión prolongada, la semivida sensible al contexto se acorta.', d:false, n:'Este tiempo se alarga, pero con una titulación cuidadosa el despertar puede ser relativamente rápido. [[K3 s. 114]]'}
    ]
  };
  VERI.sorular['far09b-3'] = {
    no: 3, kagit, kok: 'Síndrome de infusión de propofol y seguridad de la administración', kaynak: '[[K3 s. 115–116]]',
    onermeler: [
      {t:'El síndrome de infusión de propofol solo se ha descrito en niños.', d:false, n:'También se ha descrito en adultos durante la sedación en cuidados intensivos. [[K3 s. 115]]'},
      {t:'Los cambios del ECG de tipo Brugada pueden verse antes de la disfunción cardiaca.', d:true, n:'Los cambios del ECG pueden preceder a la acidosis de nueva aparición y al deterioro cardiaco. [[K3 s. 115]]'},
      {t:'La sepsis y las quemaduras se asocian a un riesgo elevado.', d:true, n:'El libro incluye ambas situaciones entre las de alto riesgo. [[K3 s. 116]]'},
      {t:'Una inyección subcutánea profunda puede pasar inadvertida hasta que fracasa la inducción.', d:true, n:'Al principio, la inyección puede no causar dolor marcado. [[K3 s. 116]]'},
      {t:'El propofol no utilizado se reserva para su incineración.', d:true, n:'Para evitar la contaminación ambiental, el residuo se recoge en un recipiente aparte. [[K3 s. 116]]'}
    ]
  };

  const nav = [['ajan','Elección del agente'],['flakon','Vial de tiopental'],['etki','Efectos clínicos'],['kinetik','Distribución y aclaramiento'],['risk','Seguridad del propofol'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const sekil = (id, ad, dip) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="a09b_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;
  SAYFALAR['dersler/farmakoloji/09b'] = {
    grup:'dersler', eyebrow:'Farmacología · Parte 2 · Capítulo 9 · Lección 09b', baslik:'Anestésicos intravenosos: barbitúricos y propofol',
    lede:'La pérdida de conciencia en un tiempo de circulación brazo–cerebro es la definición común de los anestésicos intravenosos. [[K3 s. 108]]',
    html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad])=>`<button type="button" data-scroll="a09b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09b-ajan"><h2>¿Qué esperamos del agente ideal?</h2>
<p class="intro">El agente ideal debe actuar con rapidez y permitir una recuperación rápida sin acumularse durante una infusión prolongada. [[K3 s. 109]]</p>
<ul class="a09b-liste">
<li><b>Preparación y administración.</b> Solubilidad en agua, larga vida útil a temperatura ambiente, inyección indolora, ausencia de interacción con otros agentes y seguridad incluso si se administra por error en una arteria. [[K3 s. 109]]</li>
<li><b>Inducción.</b> No estar ionizado en su mayor parte a pH fisiológico, alta liposolubilidad, inicio rápido, analgesia a nivel subanestésico y la menor depresión posible de la circulación y la respiración. [[K3 s. 109]]</li>
<li><b>Recuperación y seguridad.</b> Despertar rápido sin acumulación en una infusión prolongada. No se esperan excitación, fenómenos del despertar, emesis, toxicidad, liberación de histamina ni hipersensibilidad. El efecto ambiental debe ser mínimo. [[K3 s. 109]]</li></ul>
${sekil('ideal','¿Cómo se atraviesa la barrera lipídica para un inicio rápido?','Esquemático/cualitativo · Propiedades del agente ideal. [[K3 s. 109]]')}
<p>El libro clasifica los agentes actuales en barbitúricos (tiopental) y no barbitúricos (propofol, ketamina, etomidato). [[K3 s. 109]] Para conocer la acción de los barbitúricos y del propofol en el sitio de unión de los anestésicos generales del receptor GABA<sub>A</sub>, consulte la <a href="#/dersler/farmakoloji/09a">lección 09a</a>. [[K3 s. 108]]</p>
<ul class="a09b-liste">
<li><b>Barbitúricos.</b> En la década de 1930 destacaron por su inicio rápido y su efecto relativamente breve. [[K3 s. 108]] Primero se introdujo el hexobarbital, después el tiopental y por último el metohexital. [[K3 s. 108]]</li>
<li><b>Otras opciones.</b> Las reacciones psicotomiméticas graves pusieron fin al uso de la fenciclidina (polvo de ángel), mientras que la ketamina, químicamente afín a ella, siguió utilizándose. [[K3 s. 108]] El etomidato, un éster de imidazol, aporta estabilidad circulatoria, pero sus efectos adversos limitan su uso. [[K3 s. 108]]</li>
<li><b>Propofol y esteroides.</b> Su preparado listo para usar, su perfil de recuperación y su idoneidad para la infusión controlada por concentración objetivo (TCI) han convertido al propofol, un fenol, en el agente más habitual. [[K3 s. 108]] La baja solubilidad de la pregnanolona y la anafilaxia asociada al Cremophor EL, el disolvente de Althesin, llevaron al abandono de los agentes esteroideos. [[K3 s. 108]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-flakon"><h2>¿Por qué se prepara el tiopental en medio alcalino?</h2>
<p class="intro">Los barbitúricos son poco solubles en agua a pH neutro, mientras que el medio alcalino desplaza el equilibrio ceto–enol hacia la forma enol, soluble en agua. [[K3 s. 109–110]]</p>
${sekil('ortam','¿Qué cambia cuando el tiopental pasa del vial a un vaso sanguíneo?','Esquemático/cualitativo · Concentraciones y valores de pH tomados de la traducción. [[K3 s. 110]] [[K3 s. 112]]')}
<p>El polvo amarillo pálido del vial es la sal sódica del tiopental. [[K3 s. 109]] El carbonato sódico al 6% en peso reacciona con el agua: Na₂CO₃ + H₂O → NaHCO₃ + Na⁺ + OH⁻. [[K3 s. 109–110]]</p>
<ul class="a09b-liste"><li><b>¿Por qué nitrógeno?</b> El CO₂ del aire puede formar bicarbonato y H⁺ con el agua, reducir la alcalinidad y aumentar la forma ceto. [[K3 s. 110]] En el vial se utiliza nitrógeno en lugar de aire. [[K3 s. 109–110]] La solución al 2,5% es estable durante días y, por su pH alcalino, se espera que sea bacteriostática. [[K3 s. 110]]</li>
<li><b>Estructura.</b> La condensación de urea con ácido malónico da ácido barbitúrico y agua. [[K3 s. 109–110]] Cuando el azufre sustituye al oxígeno en C2, el oxibarbitúrico pasa a ser un tiobarbitúrico. [[K3 s. 109]] El tiopental es el análogo azufrado del pentobarbital. [[K3 s. 109]]</li>
<li><b>Consecuencia de la estructura.</b> Los tiobarbitúricos suelen ser muy liposolubles, se unen con fuerza a las proteínas y se metabolizan por completo en el hígado. [[K3 s. 109]] En los oxibarbitúricos la liposolubilidad y la unión son menores, y algunos pasan a la orina casi sin cambios. [[K3 s. 109]]</li>
<li><b>Inyección arterial.</b> Según el libro, el tratamiento se inicia de inmediato y puede incluir papaverina o procaína intraarteriales, analgesia, bloqueo simpático de la extremidad y anticoagulación. [[K3 s. 112]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-etki"><h2>¿Qué cambia después de la inducción?</h2>
<p class="intro">Ambos fármacos reducen la resistencia vascular sistémica, pero la respuesta de la frecuencia cardiaca puede ser distinta. [[K3 s. 111]] [[K3 s. 113]]</p>
${sekil('dolasim','Cambie el fármaco y observe la respuesta de la frecuencia cardiaca','Esquemático/cualitativo · El intervalo entre pulsos muestra el cambio de la frecuencia cardiaca. [[K3 s. 111]] [[K3 s. 113]]')}
<h3>Tiopental</h3><ul class="a09b-liste">
<li><b>Uso.</b> Con 3–7 mg.kg⁻¹ por vía intravenosa la inducción es rápida y el efecto de una dosis única dura unos 5–10 min. [[K3 s. 111]] Por vía rectal, utilizada antiguamente, el inicio es lento. [[K3 s. 111]]</li>
<li><b>Circulación.</b> Estas disminuciones son más frecuentes en pacientes hipovolémicos, acidóticos y con menor unión a proteínas plasmáticas. [[K3 s. 111]]</li>
<li><b>Cerebro.</b> Disminuyen el consumo cerebral de oxígeno, el flujo sanguíneo, el volumen sanguíneo y la presión del líquido cefalorraquídeo. [[K3 s. 111]] A dosis muy bajas es antianalgésico. [[K3 s. 111]] A veces se utiliza en el estado epiléptico. [[K3 s. 111]] Un EEG isoeléctrico con una concentración plasmática adecuada, que se mantiene con más facilidad mediante infusión continua, indica que la demanda cerebral de oxígeno ha descendido al mínimo. [[K3 s. 111]] A estas dosis puede ser necesario un apoyo inotrópico para mantener una perfusión cerebral adecuada. [[K3 s. 111]]</li>
<li><b>Respiración y riñón.</b> La depresión respiratoria depende de la dosis y pueden aparecer laringoespasmo y broncoespasmo. [[K3 s. 111]] El gasto cardiaco bajo y el aumento de la liberación de hormona antidiurética por la depresión central pueden reducir la diuresis. [[K3 s. 111]]</li>
<li><b>Anafilaxia y porfiria.</b> La anafilaxia grave se observa aproximadamente en 1 de cada 20000 administraciones. [[K3 s. 111]] Como puede desencadenar una crisis aguda, el tiopental está absolutamente contraindicado en la porfiria. [[K3 s. 111]] Entre otros posibles desencadenantes, el libro cita otros barbitúricos, etomidato, halotano, cocaína, lidocaína, prilocaína, clonidina, metoclopramida, escopolamina, diclofenaco y ranitidina, y considera segura la bupivacaína. [[K3 s. 111]]</li></ul>
<h3>Propofol</h3><ul class="a09b-liste">
<li><b>Emulsión.</b> El 2,6-diisopropilfenol es muy soluble en lípidos y poco soluble en agua, por lo que se presenta como emulsión lipídica en agua al 1% o al 2%. [[K3 s. 112]] Aunque los excipientes de los genéricos varían, el aceite de soja, la lecitina de huevo y el glicerol son comunes. [[K3 s. 112–113]] La adición de triglicéridos de cadena media tiene por objeto reducir el propofol libre y el dolor de la inyección. [[K3 s. 113]] Es un ácido orgánico débil (pKa 11) y a pH 7,4 casi todo está sin ionizar. [[K3 s. 113]]</li>
<li><b>Uso.</b> La dosis de inducción de la anestesia general es de 1–2 mg.kg⁻¹ y la concentración plasmática de mantenimiento, de 4–8 µg.ml⁻¹. [[K3 s. 113]] También se utiliza para la sedación de pacientes ventilados en cuidados intensivos. [[K3 s. 113]]</li>
<li><b>Circulación.</b> La resistencia vascular sistémica desciende y la presión arterial disminuye; también disminuyen la actividad simpática y la contractilidad miocárdica. [[K3 s. 113]]</li>
<li><b>Vía aérea.</b> La depresión respiratoria es frecuente y puede llegar a la apnea. [[K3 s. 113]] Como la tos y el laringoespasmo son poco frecuentes, a menudo se elige para colocar un dispositivo supraglótico. [[K3 s. 113]]</li>
<li><b>Movimientos.</b> En hasta el 10% de los pacientes pueden verse efectos excitadores como distonía con componente coreiforme y opistótonos. [[K3 s. 113]] Una posible explicación es un desequilibrio entre los centros excitadores e inhibidores subcorticales, más que una convulsión cortical. [[K3 s. 113]] El propofol también se ha utilizado para controlar el estado epiléptico. [[K3 s. 113]]</li>
<li><b>Náuseas y dolor.</b> La evidencia de un efecto antiemético durante la inducción, durante el mantenimiento o a dosis subhipnóticas en el postoperatorio es limitada; el posible mecanismo es el antagonismo dopaminérgico D₂. [[K3 s. 113]] El dolor de la inyección en una vena pequeña puede reducirse mezclando lidocaína con el propofol o elevando la extremidad para facilitar el drenaje venoso. [[K3 s. 114]]</li>
<li><b>Otros efectos.</b> Tras una infusión prolongada puede aparecer una sobrecarga de grasa, con hiperlipidemia e infiltración grasa de corazón, hígado, riñón y pulmón. [[K3 s. 114]] La orina y el cabello pueden teñirse de verde. [[K3 s. 114]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-kinetik"><h2>Inicio, despertar y eliminación</h2>
<p class="intro">Para comprender el despertar precoz tras un único bolo, observe a qué tejido llega primero el fármaco y a cuáles se distribuye después. [[K3 s. 112]] [[K3 s. 114]]</p>
${sekil('fraksiyon','¿Qué proporción del tiopental está disponible de inmediato?','El círculo completo representa el tiopental plasmático total. [[K3 s. 111–112]]')}
<p>El tiopental unido a proteínas y el libre están en equilibrio dinámico. [[K3 s. 111]] La liposolubilidad y la gran proporción del gasto cardiaco que recibe el cerebro aceleran el inicio a pesar de que la fracción disponible es pequeña. [[K3 s. 111]]</p>
<ul class="a09b-liste"><li><b>Si cambia la unión.</b> En el paciente crítico, la acidosis aumenta la fracción no ionizada. Este aumento y la menor unión a proteínas reducen la dosis necesaria para la inducción. [[K3 s. 111–112]] Los antiinflamatorios no esteroideos pueden reducir los sitios de unión y aumentar la fracción libre. [[K3 s. 112]]</li>
<li><b>Descenso triexponencial del tiopental.</b> Primero se distribuye al cerebro y al hígado, bien perfundidos, y después al músculo y a la piel. [[K3 s. 112]] El despertar precoz se explica por la redistribución y la última fase de descenso por la oxidación hepática. [[K3 s. 112]] La mayoría de los metabolitos son inactivos; el pentobarbital es la excepción activa. [[K3 s. 112]] [[K3 s. 115]] Si las enzimas hepáticas se saturan durante la infusión, el metabolismo puede seguir una cinética de orden cero, y hasta una dosis única induce el sistema de oxidasas de función mixta (citocromo P450). [[K3 s. 112]]</li>
<li><b>Inicio del propofol.</b> Se une con fuerza sobre todo a la albúmina y también a los eritrocitos; en el plasma está libre el 1–2%. [[K3 s. 114]] Como atraviesa con facilidad la barrera hematoencefálica, la velocidad de inducción depende sobre todo del gasto cardiaco y de la velocidad de administración. [[K3 s. 114]] La distribución a los tejidos bien perfundidos reduce con rapidez la concentración plasmática tras el bolo y acorta el efecto. [[K3 s. 114]]</li></ul>
<h3>Valores cinéticos de los agentes de inducción</h3>
<div class="tbl-wrap a09b-tablo"><table class="tbl"><thead><tr><th scope="col">Característica</th><th scope="col">Tiopental</th><th scope="col">Propofol</th><th scope="col">Ketamina</th><th scope="col">Etomidato</th></tr></thead><tbody>
<tr><th>Dosis (mg.kg⁻¹) [[K3 s. 114]]</th><td>3–7</td><td>1–2</td><td>1–2</td><td>0,3</td></tr>
<tr><th>Volumen de distribución (l.kg⁻¹) [[K3 s. 114]]</th><td>2,5</td><td>4,0</td><td>3,0</td><td>3,0</td></tr>
<tr><th>Aclaramiento (ml.kg⁻¹.min⁻¹) [[K3 s. 114]]</th><td>3,5</td><td>30–60</td><td>17</td><td>10–20</td></tr>
<tr><th>Semivida de eliminación (h) [[K3 s. 115]]</th><td>6–15</td><td>5–12</td><td>2</td><td>1–4</td></tr>
<tr><th>Unión a proteínas (%) [[K3 s. 115]]</th><td>80</td><td>98</td><td>25</td><td>75</td></tr>
<tr><th>Metabolito [[K3 s. 115]]</th><td>Hay uno activo</td><td>Inactivo</td><td>Activo</td><td>Inactivo</td></tr>
</tbody></table></div>
<h3>¿Cómo se elimina el propofol del plasma?</h3>
<ul class="a09b-liste"><li><b>Depósitos.</b> Su elevada liposolubilidad da al propofol el mayor volumen de distribución entre los agentes de inducción. [[K3 s. 114]] Como el retorno desde la grasa es lento en comparación con el metabolismo y la excreción, el efecto termina con relativa rapidez incluso tras una administración prolongada. [[K3 s. 114]]</li>
<li><b>Dos vías de metabolismo.</b> Aproximadamente el 70% se conjuga directamente para formar glucurónido de propofol, principalmente en el hígado. [[K3 s. 114–115]] El 30% se transforma en la fase 1 en 4-hidroxipropofol mediante CYP2B6 y CYP2C9. [[K3 s. 114]] A continuación se forman sulfato de 4-hidroxipropofol, glucurónido de 4-hidroxipropofol y glucurónido de 1-hidroxipropofol. [[K3 s. 114–115]] Los principales metabolitos no son hipnóticos, los conjugados pasan a la orina y se excreta sin cambios menos del 1% del propofol. [[K3 s. 114]]</li>
<li><b>Extracción y aclaramiento.</b> La extracción hepática es del 90% y, si disminuye el flujo sanguíneo hepático, el metabolismo se enlentece. [[K3 s. 114]] Un aclaramiento de unos 2,2 l.min⁻¹ supera el flujo sanguíneo hepático, y el metabolismo extrahepático puede llegar al 40%. [[K3 s. 114]] La contribución de los riñones al metabolismo puede alcanzar el 30%. [[K3 s. 114]] Por el elevado aclaramiento, tras la distribución inicial la concentración plasmática desciende más rápido que la del tiopental. [[K3 s. 114]]</li>
<li><b>Tiempo de muestreo.</b> La semivida terminal es de 5–12 h, pero se ha propuesto que con un muestreo de más de 24 h puede acercarse a 60 h. [[K3 s. 114]] Esto puede reflejar la liberación lenta desde la grasa. [[K3 s. 114]] Aunque en una infusión prolongada aumenta la semivida sensible al contexto, con una titulación cuidadosa el despertar puede ser relativamente rápido. [[K3 s. 114]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-risk"><h2>¿Cómo reconocemos el síndrome de infusión de propofol?</h2>
<p class="intro">El síndrome de infusión de propofol (PRIS) se describió por primera vez en niños y después también en adultos que recibían sedación en cuidados intensivos. [[K3 s. 115]]</p>
${sekil('pris','De la producción de energía al daño muscular','Esquemático/cualitativo · Mecanismo descrito en modelos animales y humanos. [[K3 s. 115]]')}
<ul class="a09b-liste"><li><b>Patrón clínico.</b> Suele aparecer después del día 3 de sedación y se asocia a una mortalidad mayor que la de otros sedantes. [[K3 s. 115]] Lo más frecuente es que se presente con acidosis metabólica de nueva aparición y disfunción cardiaca, precedidas de cambios del ECG de tipo Brugada (aunque no limitados a este). [[K3 s. 115]] En la necrosis muscular la CK puede ser > 10000 U.l⁻¹. [[K3 s. 115]]</li>
<li><b>Definición del libro.</b> A una bradicardia aguda refractaria que progresa a asistolia se suma al menos uno de los siguientes hallazgos: acidosis metabólica (en el libro, EB > −10 mmol.l⁻¹), rabdomiólisis o mioglobinuria, plasma lipémico, hígado aumentado de tamaño o graso. [[K3 s. 115]]</li></ul>
<aside class="note plain"><b>Nota del Atlas</b><p>El libro escribe EB &gt; −10 mmol.l⁻¹ para la acidosis metabólica. En la acidosis metabólica grave lo correcto debe ser EB &lt; −10 mmol.l⁻¹ (déficit de bases &gt; 10 mmol.l⁻¹).</p></aside>
<ul class="a09b-liste"><li><b>Seguimiento.</b> El libro indica no superar la dosis de 4 mg.kg⁻¹.h⁻¹ en sedaciones de más de 48 h y vigilar con regularidad la CK (creatina cinasa), el lactato y los triglicéridos. [[K3 s. 116]] La sepsis, las quemaduras, el traumatismo, la pancreatitis y la lesión neurológica se asocian a un riesgo elevado. [[K3 s. 116]] Está contraindicado para la sedación en cuidados intensivos en pacientes de 16 años o menos. [[K3 s. 116]]</li></ul>
<h3>Otras cuestiones de seguridad</h3>
<ul class="a09b-liste"><li><b>Alergia alimentaria.</b> Un caso de prurito en una persona con alergia al huevo y dos notificaciones de broncoespasmo tras propofol hicieron sospechar del aceite de soja y de la lecitina de yema de huevo. [[K3 s. 116]] En un niño alérgico al huevo y al cacahuete, pero no a la soja, se notificaron hipotensión y broncoespasmo. [[K3 s. 116]] En estos informes no constan pruebas de alergia. [[K3 s. 116]]</li>
<li><b>Límite de la evidencia.</b> En el análisis de cohortes más grandes de alérgicos al huevo, a la soja o al cacahuete, el propofol resultó seguro. [[K3 s. 116]] No hay evidencia convincente de que no sea seguro en niños con alergia a la soja y al cacahuete, mientras que en la alergia al huevo hacen falta más datos para valorar su seguridad. [[K3 s. 116]]</li>
<li><b>Posición de la cánula.</b> La administración intraarterial de propofol retrasa el inicio de la acción y no parece haber otros efectos adversos. [[K3 s. 116]] Si la punta de la cánula periférica no está en una vena superficial, la inyección subcutánea profunda puede causar poco o ningún dolor y pasar inadvertida hasta que fracasa la inducción. [[K3 s. 116]] En las 24 h siguientes, el eritema, el dolor y la hinchazón parecen depender de la dosis. [[K3 s. 116]]</li>
<li><b>Medio ambiente.</b> El propofol no tiene un potencial directo de calentamiento global. [[K3 s. 116]] Al tener en cuenta la producción, el transporte y la electricidad de la bomba, su potencial de calentamiento es cuatro órdenes de magnitud inferior al de los agentes inhalatorios. [[K3 s. 116]] Es tóxico para los organismos acuáticos y moderadamente persistente en el medio ambiente, pero el riesgo global es bajo. [[K3 s. 116]] El propofol no utilizado no se vierte por el fregadero, sino que se recoge en un recipiente aparte para su incineración. [[K3 s. 116]]</li></ul></section>
<section class="wrap blk ders-sec" id="a09b-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Marque cada afirmación como verdadera o falsa de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far09b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a09b-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Compare la inducción con tiopental y con propofol. ¿Por qué el paciente despierta pronto tras un único bolo y cómo cambia la respuesta cuando la infusión se prolonga?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li><b>Preparado y dosis.</b> El tiopental se administra como sal sódica alcalina por vía intravenosa a 3–7 mg.kg⁻¹ y el propofol como emulsión lipídica a 1–2 mg.kg⁻¹. [[K3 s. 109–113]]</li>
<li><b>Inicio.</b> Explique la liposolubilidad y la perfusión cerebral en el tiopental, y el gasto cardiaco y la velocidad de administración en el propofol. [[K3 s. 111]] [[K3 s. 114]]</li>
<li><b>Respuesta circulatoria.</b> El tiopental puede causar taquicardia compensadora y con el propofol, sobre todo junto con un opioide, puede aparecer bradicardia. [[K3 s. 111]] [[K3 s. 113]]</li>
<li><b>Bolo.</b> Muestre cómo la distribución a los tejidos explica el descenso inicial de la concentración plasmática de ambos agentes. [[K3 s. 112]] [[K3 s. 114]]</li>
<li><b>Infusión.</b> Con el tiopental las enzimas pueden saturarse; con el propofol, aunque aumente la semivida sensible al contexto, el despertar puede ser relativamente rápido gracias al aclaramiento elevado y a una titulación cuidadosa. [[K3 s. 112]] [[K3 s. 114]]</li></ol>
<p class="note"><b>Dibuje.</b> Para el tiopental, muestre el orden de distribución desde el cerebro y el hígado hasta el músculo y la piel. [[K3 s. 112]] Para el propofol, añada el retorno lento desde el depósito graso y el metabolismo hepático y extrahepático. [[K3 s. 114]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo explicaría el dolor y la isquemia si se administrara tiopental en una arteria?</li><li>¿Qué hallazgos asociados a la bradicardia durante la administración de propofol le harían sospechar un PRIS?</li><li>¿Cómo distingue la semivida terminal de la duración del efecto tras el bolo?</li></ul></section>
<section class="wrap blk ders-sec" id="a09b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el vial alcalino de tiopental predomina la forma enol y en la sangre arterial la forma ceto, que puede cristalizar. [[K3 s. 110]] [[K3 s. 112]]</li>
<li>En la inducción con propofol, el gasto cardiaco y la velocidad de administración determinan el inicio del efecto. [[K3 s. 114]]</li>
<li>Solo el 12% del tiopental plasmático está disponible de inmediato, pero su acceso al cerebro es rápido. [[K3 s. 111–112]]</li>
<li>En la recuperación precoz tras el bolo es determinante la distribución, y en el descenso plasmático posterior del propofol, el aclaramiento elevado. [[K3 s. 112]] [[K3 s. 114]]</li>
<li>Durante la sedación con propofol, una acidosis de nueva aparición y el deterioro cardiaco son signos que hacen sospechar un PRIS. [[K3 s. 115]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="09b"></div>
<nav class="ders-gec a09b-gecis" aria-label="Tránsito entre lecciones"><a href="#/dersler/farmakoloji/09a">← 09a · Mecanismos de la acción anestésica general</a><a href="#/dersler/farmakoloji/09c">Siguiente: 09c · Ketamina y etomidato →</a></nav></section>`
  };
})();
