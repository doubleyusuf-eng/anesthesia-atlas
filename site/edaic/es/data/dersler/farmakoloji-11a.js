VERI.sorular = VERI.sorular || {};

VERI.sorular['far11a-1'] = {
  no: 1, kok: 'En relación con la conducción nerviosa y el bloqueo de la fibra con un anestésico local:', kagit: 'Paper A · farmacología', kaynak: '[[K3 s. 170–172]]',
  onermeler: [
    {t:'La hipopotasemia hace que el potencial de membrana en reposo sea menos negativo.', d:false, n:'En la hipopotasemia aumenta la relación K⁺ intracelular/extracelular y el interior se vuelve más negativo. [[K3 s. 170]]'},
    {t:'La inactivación de los canales de Na⁺ evita en condiciones normales la conducción retrógrada.', d:true, n:'En la zona por la que acaba de pasar un potencial de acción, los canales de Na⁺ están inactivos. [[K3 s. 170]]'},
    {t:'La forma que atraviesa la membrana fosfolipídica es el anestésico local protonado.', d:false, n:'La forma sin carga atraviesa la membrana y se protona en el axoplasma. [[K3 s. 171]]'},
    {t:'In vitro, el bloqueo se profundiza al aumentar la frecuencia de estimulación.', d:true, n:'Por la afinidad del fármaco por los canales de Na⁺ abiertos, el grado de bloqueo es proporcional a la frecuencia de estimulación. [[K3 s. 171]]'},
    {t:'A igual pH, un pKa más alto acelera el inicio de acción.', d:false, n:'Cuando sube el pKa, disminuye la fracción sin carga capaz de atravesar la membrana y el inicio se hace más lento. [[K3 s. 172]]'}
  ]
};
VERI.sorular['far11a-2'] = {
  no: 2, kok:'En relación con los efectos sistémicos y la distribución:', kagit:'Paper A · farmacología', kaynak:'[[K3 s. 174–175]]',
  onermeler:[
    {t:'La bupivacaína se disocia del canal de Na⁺ cardiaco más lentamente que la lidocaína.', d:true, n:'La disociación de la bupivacaína es diez veces más lenta y la depresión miocárdica persiste. [[K3 s. 174]]'},
    {t:'La ropivacaína se prepara como un único enantiómero S.', d:true, n:'La ropivacaína es un único enantiómero S y lleva un grupo propilo en lugar del butilo de la bupivacaína. [[K3 s. 174]]'},
    {t:'La fase excitadora de la toxicidad en el SNC se explica por el bloqueo de las interneuronas inhibidoras.', d:true, n:'Las primeras en afectarse son las interneuronas inhibidoras y este bloqueo produce síntomas excitadores. [[K3 s. 174–175]]'},
    {t:'Con la inyección subcutánea, la concentración sistémica es mayor que con la inyección intercostal.', d:false, n:'En el orden indicado, la vía intercostal corresponde al nivel más alto y la subcutánea al más bajo. [[K3 s. 175]]'},
    {t:'La acidosis fetal reduce la acumulación del anestésico local en el feto.', d:false, n:'Con la acidosis aumenta la fracción ionizada y el fármaco se acumula en el feto por atrapamiento iónico. [[K3 s. 175]]'}
  ]
};
VERI.sorular['far11a-3'] = {
  no:3, kok:'En relación con el metabolismo, la toxicidad y la anestesia regional intravenosa:', kagit:'Paper A · farmacología', kaynak:'[[K3 s. 175–177]]',
  onermeler:[
    {t:'El plasma es el principal lugar de hidrólisis de la cocaína.', d:false, n:'La cocaína es una excepción entre los ésteres y se hidroliza en el hígado. [[K3 s. 175]]'},
    {t:'La disminución del flujo sanguíneo hepático puede enlentecer el metabolismo de las amidas.', d:true, n:'El metabolismo de las amidas por las amidasas hepáticas puede verse afectado por la reducción del flujo sanguíneo o por la disfunción hepática. [[K3 s. 175]]'},
    {t:'La emulsión lipídica se une al anestésico local y lo aleja del órgano diana.', d:true, n:'El reservorio lipídico que forma la emulsión se une a los fármacos muy liposolubles. [[K3 s. 176]]'},
    {t:'Los efectos adversos de la infusión lipídica aguda parecen relacionarse con la dosis total.', d:true, n:'El libro señala una relación tanto con la velocidad de infusión como con la dosis total. [[K3 s. 177]]'},
    {t:'La prilocaína se usa al 0,5% en la anestesia regional intravenosa.', d:true, n:'En esta técnica, la opción habitual es la prilocaína al 0,5%; también puede usarse lidocaína. [[K3 s. 177]]'}
  ]
};

(function () {
  const nav = [
    ['lif','Fibra nerviosa'], ['blok','Preparado y bloqueo'], ['ph','Estructura y pH'], ['organ','Corazón y cerebro'],
    ['kinetik','Cinética'], ['toksisite','Toxicidad'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
  ];
  function figure(id, title, foot) {
    return `<div class="viz"><div class="viz-head"><h3>${title}</h3></div><div data-viz="a11a_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${foot}</p></div>`;
  }
  // İkişerli sütunlar dar ekranda ajanları yan yana tutar.
  const drugs = [
    ['Tetracaína','8','lento','larga','—','8,5','7','75','200','80'],
    ['Cocaína','—','intermedio','corta','0,5','8,6','5','95','—','100'],
    ['Lidocaína','2','rápido','intermedia','>5','7,9','25','70','150','100'],
    ['Prilocaína','2','rápido','intermedia','>5','7,7','33','55','50','100'],
    ['Bupivacaína','8','intermedio','larga','>1,5','8,1','15','95','1000','160'],
    ['Ropivacaína','8','intermedio','larga','>4','8,1','15','94','300','120']
  ];
  const labels = ['Potencia relativa','Inicio','Duración del efecto','Nivel plasmático tóxico (µg/mL)','pKa','Sin carga a pH 7,4 (%)','Unión a proteínas (%)','Solubilidad lipídica relativa','Semivida de eliminación (min)'];
  SAYFALAR['dersler/farmakoloji/11a'] = {
    grup:'dersler', eyebrow:'Farmacología · Parte 2 · Capítulo 11 · Lección 11a',
    baslik:'Fisiología, acción y toxicidad de los anestésicos locales',
    lede:'El canal de Na⁺ que transmite el impulso en la fibra nerviosa es también la diana del anestésico local. [[K3 s. 170–171]] Que el fármaco llegue al corazón y al cerebro explica el paso del bloqueo a la toxicidad sistémica. [[K3 s. 174–176]]',
    html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="a11a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a11a-lif"><h2>¿Cómo pasa la fibra nerviosa del reposo a la excitación?</h2>
<p>En reposo, el potencial de membrana depende sobre todo del K⁺, mientras que el potencial de acción lo inicia un cambio rápido de la permeabilidad al Na⁺. [[K3 s. 170]]</p>
${figure('lif','Del umbral a la repolarización','Los dos paneles comparten el eje de tiempo. Los potenciales se muestran con los valores de la fuente y el curso de las conductancias de forma esquemática. [[K3 s. 170–171]]')}
<p>En la rama ascendente de la curva de potencial, primero aumenta la conductancia al Na⁺. [[K3 s. 170–171]] El aumento de la conductancia al K⁺ aparece más tarde y acompaña el regreso del potencial al valor de reposo. [[K3 s. 170–171]] El dibujo del libro usa una ventana de 0–5 ms; el propio potencial de acción dura 1–2 ms. [[K3 s. 170–171]]</p>
<ul><li><b>Estructura de la fibra.</b> Algunas proteínas integrales de la membrana fosfolipídica que rodea el axoplasma son canales iónicos. [[K3 s. 170]]</li>
<li><b>Gradiente.</b> La Na⁺/K⁺ ATPasa mantiene la concentración de K⁺ en el interior 30 veces mayor que en el exterior y la de Na⁺ en el exterior 10 veces mayor que en el interior. [[K3 s. 170]]</li>
<li><b>Reposo.</b> La permeabilidad selectiva permite la salida de K⁺, las proteínas aniónicas intracelulares se oponen a ella y el equilibrio se establece en −80 mV. [[K3 s. 170]] La hipopotasemia aumenta la relación K⁺ interno/externo y hace el interior más negativo. [[K3 s. 170]] En reposo la permeabilidad al Na⁺ es muy baja, de modo que el efecto de su concentración es pequeño. [[K3 s. 170]]</li>
<li><b>Conducción.</b> La fibra amielínica conduce lentamente, mientras que en la fibra mielínica la corriente salta entre los nódulos de Ranvier y alcanza una velocidad de 120 m/s. [[K3 s. 170]] La inactivación de los canales de Na⁺ situados detrás evita normalmente la conducción retrógrada. [[K3 s. 170]]</li></ul></section>

<section class="wrap blk ders-sec" id="a11a-blok"><h2>Del preparado al bloqueo del canal</h2>
<p>El anestésico local atraviesa la membrana en forma sin carga y se une a la cara interna del canal en forma ionizada. [[K3 s. 171–172]]</p>
${figure('blok','Siga las dos formas del fármaco','Esquemático/cualitativo. [[K3 s. 171–172]]')}
<p>La afinidad por los canales de Na⁺ abiertos explica que el grado de bloqueo in vitro sea proporcional a la frecuencia de estimulación. [[K3 s. 171]] Como mecanismo adicional, el fármaco sin carga puede disolverse en la membrana, hinchar la matriz lipoproteica del canal e inactivarlo. [[K3 s. 171]]</p>
<div class="cols"><div class="card"><h3>Solubilidad y conservantes</h3><p>En forma de clorhidrato, el fármaco es soluble en agua. [[K3 s. 171]] Los preparados contienen con frecuencia metabisulfito sódico y un fungicida; los viales multidosis llevan además 1 mg/mL de metilparabeno. [[K3 s. 171]]</p></div>
<div class="card"><h3>Uso subaracnoideo</h3><p>Por el riesgo de aracnoiditis que suponen los conservantes, solo son adecuadas las ampollas monodosis sin aditivos. [[K3 s. 171]] La glucosa (80 mg/mL) de la bupivacaína «hiperbárica» es la excepción. [[K3 s. 171]]</p></div>
<div class="card"><h3>Permanencia en el sitio de inyección</h3><p>A algunas soluciones se añade adrenalina o felipresina para retrasar la absorción y prolongar el efecto. [[K3 s. 171]] La felipresina es un derivado sintético de la vasopresina sin efecto antidiurético. [[K3 s. 171]]</p></div>
<div class="card"><h3>Anestesia de mucosas</h3><p>La lidocaína se presenta en concentraciones de 0,5%–10% y las más altas se usan en espray sobre la mucosa. [[K3 s. 171]] Una solución al 1% contiene 10 mg/mL. [[K3 s. 171]]</p></div></div></section>

<section class="wrap blk ders-sec" id="a11a-ph"><h2>Estructura, pH y efecto clínico</h2>
<p>Los anestésicos locales son bases débiles con valores de pKa superiores a 7,4 y, a pH normal, la mayoría de las moléculas están ionizadas. [[K3 s. 171–172]]</p>
${figure('ph','¿Qué parte de la lidocaína puede pasar al nervio?','Las curvas se calculan con el pKa de la lidocaína (7,9). Los puntos señalan el pH elegido. [[K3 s. 174]]')}
<p><b>Lea el cálculo.</b> En la ecuación pH = pKa + log₁₀([B]/[BH⁺]), B representa la base sin carga y BH⁺ la forma protonada. [[K3 s. 174]] Como el pKa de la lidocaína es 7,9, a pH 7,4 el logaritmo es −0,5 y [B]/[BH⁺] es aproximadamente 0,3. [[K3 s. 174]] A pH 7,1 la relación desciende a 0,16. [[K3 s. 174]]</p>
<p>En el tejido infectado, la acidez reduce la fracción capaz de entrar en el nervio y la anestesia local suele fracasar. [[K3 s. 173]] La vascularización de la zona también puede estar aumentada, de modo que el fármaco se elimina más rápido. [[K3 s. 173]]</p>
<ul><li><b>Enlace químico.</b> El enlace éster (−CO.O−) entre el extremo aromático lipófilo y el extremo hidrófilo se encuentra en la procaína, la tetracaína y la cocaína. [[K3 s. 171–172]] El enlace amida (−NH.CO−) se encuentra en la lidocaína, la prilocaína, la bupivacaína, la ropivacaína y la cincocaína. [[K3 s. 172]] En solución, los ésteres son relativamente inestables, mientras que la vida útil de las amidas puede alcanzar dos años. [[K3 s. 172]] En la comparación de estructuras también se muestra la mepivacaína y el asterisco indica el centro quiral. [[K3 s. 173]]</li>
<li><b>Potencia.</b> La relación con la solubilidad lipídica es fuerte in vitro y más débil in vivo, porque la vasodilatación y la distribución tisular modifican la cantidad que llega al nervio. [[K3 s. 172]]</li>
<li><b>Duración e inicio.</b> Una escasa unión a proteínas se asocia con un efecto breve y una unión intensa, con un efecto prolongado. [[K3 s. 172]] A igual pH, cuanto más alto es el pKa, mayor es la parte ionizada que no puede atravesar la membrana y más lento es el inicio; un pKa más bajo lo acelera. [[K3 s. 172]]</li>
<li><b>Respuesta vascular.</b> La vasodilatación intrínseca influye en la potencia y la duración. [[K3 s. 172]] El libro ordena la vasodilatación a baja concentración como prilocaína &gt; lidocaína &gt; bupivacaína &gt; ropivacaína e indica vasoconstricción a concentraciones altas. [[K3 s. 172]] La cocaína produce solo vasoconstricción e inhibe la recaptación neuronal de catecolaminas (captación 1) y las monoaminooxidasas. [[K3 s. 172]]</li>
<li><b>Bloqueo clínico.</b> Además de las propiedades de la molécula, la dosis total y la concentración administradas influyen de forma notable en el resultado. [[K3 s. 172–173]]</li></ul></section>

<section class="wrap blk ders-sec" id="a11a-organ"><h2>Bloqueo en el corazón y en el cerebro</h2>
<p>El bloqueo del canal de Na⁺ enlentece el ascenso de la fase 0 en el corazón; en el cerebro, como las primeras afectadas son las interneuronas inhibidoras, al principio se observa excitación. [[K3 s. 174–175]]</p>
<ul><li>Los primeros síntomas son hormigueo perioral, alteraciones visuales, temblor y mareo. [[K3 s. 174–175]]</li><li>A la excitación le siguen convulsiones. [[K3 s. 175]]</li><li>En la depresión generalizada pueden aparecer coma y apnea. [[K3 s. 175]]</li></ul>
${figure('sss','¿Cómo cambia la actividad neuronal al perderse la inhibición?','Esquemático/cualitativo. [[K3 s. 174–175]]')}
<div class="cols"><div class="card"><h3>Lidocaína y bupivacaína</h3><p>Ambas reducen la velocidad máxima de ascenso de la fase 0 y prolongan el PR, el QRS y el periodo refractario. [[K3 s. 174]] En las arritmias ventriculares puede usarse lidocaína; la bupivacaína no se usa con este fin. [[K3 s. 174]]</p></div>
<div class="card"><h3>¿Por qué es más tóxica la bupivacaína?</h3><p>Su depresión miocárdica directa es más intensa que la de la lidocaína y su disociación del canal, diez veces más lenta, mantiene la depresión. [[K3 s. 174]] Pueden aparecer arritmia por reentrada y fibrilación ventricular. [[K3 s. 174]] La taquicardia puede aumentar el bloqueo dependiente de la frecuencia, y las alteraciones de los canales de Ca²⁺ y K⁺ también pueden contribuir a las arritmias potencialmente mortales. [[K3 s. 174]]</p></div>
<div class="card"><h3>¿En qué se diferencia la ropivacaína de la bupivacaína?</h3><p>Lleva un grupo propilo en lugar de butilo y se prepara como un único enantiómero S. [[K3 s. 174]] Se disocia del canal de Na⁺ cardiaco más rápido que la bupivacaína, deprime menos el miocardio y su toxicidad es menor. [[K3 s. 174]] Como su efecto es algo más corto y su potencia algo menor, para un bloqueo equivalente se necesita una dosis algo mayor. [[K3 s. 174]]</p></div></div></section>

<section class="wrap blk ders-sec" id="a11a-kinetik"><h2>Del sitio de inyección a la eliminación</h2>
<p>La absorción sistémica depende conjuntamente de las propiedades del agente, del vasoconstrictor añadido y de la zona de inyección. [[K3 s. 175]]</p>
<ul><li>Según el lugar de inyección, la concentración sistémica sigue este orden decreciente: intercostal, caudal, epidural, en el plexo braquial y subcutánea. [[K3 s. 175]]</li></ul>
${figure('emilim','Paso del depósito tisular a la circulación','Esquemático/cualitativo. Los puntos representan el anestésico local absorbido. [[K3 s. 171]] [[K3 s. 175]]')}
<p>La inyección accidental en una vena o arteria puede causar toxicidad en el SNC o cardiovascular por niveles sistémicos muy altos. [[K3 s. 175]] En el ejemplo del libro, incluso menos de 10 mg de lidocaína administrados por error en la arteria carótida o vertebral elevan rápidamente el nivel en el SNC y provocan coma, y probablemente apnea y parada. [[K3 s. 175]]</p>
<ul><li><b>Plasma.</b> Los ésteres, como grupo, se unen poco; el orden de unión de las amidas es bupivacaína &gt; ropivacaína &gt; lidocaína &gt; prilocaína. [[K3 s. 175]] La α₁-glucoproteína ácida tiene una afinidad alta, mientras que la albúmina, más abundante, se une a una mayor cantidad de fármaco. [[K3 s. 175]]</li>
<li><b>Fracción libre.</b> Cuando aumenta la unión, disminuye la parte libre. [[K3 s. 175]] Como ejemplos, el libro cita el embarazo, el infarto de miocardio, la insuficiencia renal, el periodo postoperatorio y la etapa de lactante. [[K3 s. 175]]</li></ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro afirma que la unión a proteínas aumenta durante el embarazo y en los lactantes. En estas dos situaciones los niveles de proteínas transportadoras pueden estar disminuidos y la fracción libre puede aumentar.</aside>
<ul><li><b>Placenta.</b> La bupivacaína, al unirse más a proteínas que la lidocaína, atraviesa menos la placenta. [[K3 s. 175]] La acidosis fetal aumenta la fracción ionizada y provoca acumulación en el feto por atrapamiento iónico. [[K3 s. 175]] El paso placentario de los ésteres, que se metabolizan rápidamente, no alcanza un nivel significativo. [[K3 s. 175]]</li>
<li><b>Ésteres.</b> Las colinesterasas plasmáticas y otras esterasas los hidrolizan rápidamente a productos inactivos, por lo que su semivida de eliminación es corta. [[K3 s. 175]] Entre los metabolitos principales, el paraaminobenzoato se asocia con hipersensibilidad, especialmente en pacientes atópicos. [[K3 s. 175]] La cocaína, que es la excepción, se hidroliza en el hígado y sus metabolitos hidrosolubles se eliminan por la orina. [[K3 s. 175]]</li>
<li><b>Amidas.</b> Como el metabolismo por amidasas en el hígado es más lento que la hidrólisis en el plasma, es más probable la acumulación en la infusión continua. [[K3 s. 175]] Si el flujo sanguíneo hepático disminuye o la función hepática se altera, el metabolismo puede enlentecerse. [[K3 s. 175]]</li></ul></section>

<section class="wrap blk ders-sec" id="a11a-toksisite"><h2>Toxicidad sistémica y emulsión lipídica</h2>
<p>A medida que aumenta el nivel sanguíneo, aparece primero la toxicidad en el SNC y después la cardiovascular. [[K3 s. 176]]</p>
${figure('lipit','¿Cómo afecta el reservorio lipídico al fármaco en el órgano diana?','Esquemático/cualitativo. [[K3 s. 176]]')}
<p>Como el sitio de aplicación y el vasoconstrictor modifican la absorción, la dosis administrada por sí sola no define la toxicidad. [[K3 s. 176]] Los valores de toxicidad que se muestran a continuación son concentraciones plasmáticas. [[K3 s. 176]]</p>
<h3>Compare los agentes</h3><p>El guion indica que la tabla del libro no da ningún valor. [[K3 s. 176]]</p>
<div class="a11a-profiles">${[0,2,4].map(index=>{
  const [left,right] = drugs.slice(index,index+2);
  return `<table><caption>${left[0]} y ${right[0]} [[K3 s. 176]]</caption><thead><tr><th scope="col">Característica</th><th scope="col">${left[0]}</th><th scope="col">${right[0]}</th></tr></thead><tbody>${labels.map((label,i)=>`<tr><th scope="row">${label}</th><td>${left[i+1]}</td><td>${right[i+1]}</td></tr>`).join('')}</tbody></table>`;
}).join('')}</div>
<p>Lea la tabla en horizontal. La lidocaína y la prilocaína tienen la misma potencia relativa y la misma clase de inicio, pero la fracción sin carga a pH 7,4 es mayor en la prilocaína. [[K3 s. 176]] Aunque la bupivacaína y la ropivacaína pertenecen a las mismas clases de inicio y duración, difieren en solubilidad lipídica, semivida de eliminación y niveles plasmáticos tóxicos. [[K3 s. 176]]</p>
<h3>Tratamiento lipídico intravenoso</h3>
<p>El libro afirma que la emulsión lipídica intravenosa ha sustituido al tratamiento de soporte en la toxicidad y cita como ejemplo Intralipid, que también se usa en la nutrición parenteral. [[K3 s. 176]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro presenta la emulsión lipídica como sustituto del tratamiento de soporte. La emulsión lipídica se usa junto con el soporte respiratorio y circulatorio.</aside>
<p>Los lípidos aportan un sustrato energético alternativo, que puede compensar la supresión del metabolismo de los ácidos grasos por el anestésico local y prevenir la inhibición del canal de Na⁺. [[K3 s. 176]]</p>
<h3>Pauta de dosis del libro</h3>
<aside class="note plain"><b>Nota del Atlas.</b> El libro indica un bolo de 1,5 mg/kg de emulsión lipídica al 20%. La unidad correcta es mL y el bolo es de 1,5 mL/kg.</aside>
<ul><li><b>Inicio.</b> El texto indica para Intralipid al 20% un bolo de «1,5 mg/kg» en 1 min (error de unidad; véase la corrección anterior). [[K3 s. 176]]</li>
<li><b>Infusión.</b> La velocidad que da el libro es de 0,25 mL/kg/min. [[K3 s. 176]] En los casos resistentes puede repetirse el bolo y duplicarse la velocidad de infusión. [[K3 s. 176]]</li>
<li><b>Total.</b> Según el libro, el límite máximo es de 10 mL/kg en los primeros 30 min. [[K3 s. 176]]</li></ul>
<h3>Efectos adversos de la infusión aguda</h3><p>El riesgo parece relacionarse tanto con la velocidad de infusión como con la dosis total. [[K3 s. 177]]</p>
<ul><li>Lesión renal aguda, parada cardiaca, desajuste ventilación-perfusión y lesión pulmonar aguda. [[K3 s. 177]]</li>
<li>Tromboembolia venosa, embolia grasa y síndrome de sobrecarga grasa. [[K3 s. 177]]</li>
<li>Hipersensibilidad, reacción alérgica, pancreatitis y mayor predisposición a la infección. [[K3 s. 177]]</li></ul>
<h3>Anestesia regional intravenosa</h3><p>En esta técnica se abandonó el uso de bupivacaína tras las muertes atribuidas a toxicidad cardiaca. [[K3 s. 177]] La opción habitual es la prilocaína al 0,5%; también puede usarse lidocaína. [[K3 s. 177]]</p></section>

<section class="wrap blk ders-sec" id="a11a-p1"><h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa de forma independiente.</p>
<div data-viz="mtf" data-q="far11a-1"></div><div data-viz="mtf" data-q="far11a-2"></div><div data-viz="mtf" data-q="far11a-3"></div></section>
<section class="wrap blk ders-sec" id="a11a-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>¿Cómo produce un anestésico local el bloqueo en el nervio? Explique la menor eficacia en el tejido infectado y los hallazgos que espera cuando aumenta el nivel sistémico.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Los canales de Na⁺ dependientes de voltaje, que se abren en torno a −50 mV, generan el ascenso del potencial de acción. [[K3 s. 170]]</li>
<li>El fármaco sin carga atraviesa la membrana, se protona en el axoplasma y se une desde el interior, manteniendo el canal en estado inactivo. [[K3 s. 171]]</li>
<li>En la infección, la acidez reduce la fracción sin carga. El posible aumento de la vascularización favorece la salida del fármaco de la zona. [[K3 s. 173]]</li>
<li>El nivel sistémico depende de las propiedades del agente, de la zona de inyección y del vasoconstrictor. [[K3 s. 175]]</li>
<li>El bloqueo de las interneuronas inhibidoras provoca primero excitación, seguida de convulsiones y después de depresión generalizada, coma y apnea. [[K3 s. 174–175]]</li>
<li>Aparecen depresión cardiaca y enlentecimiento de la conducción, y la disociación lenta de la bupivacaína puede favorecer la arritmia por reentrada y la fibrilación. [[K3 s. 174]]</li></ol>
<div class="note"><b>Dibuje.</b> Sitúe el canal de Na⁺, la B que atraviesa la membrana y la BH⁺ que se une en el interior. [[K3 s. 171–172]] Al lado, añada la fracción sin carga de la lidocaína a pH 7,4 y 7,1 y, después, la secuencia de los hallazgos en el SNC y el corazón. [[K3 s. 174–176]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo se produce el atrapamiento iónico en la acidosis fetal?</li><li>¿En qué se diferencian los efectos cardiacos de la ropivacaína y la bupivacaína?</li><li>¿Qué papel desempeña el reservorio lipídico en la toxicidad?</li></ul></section>
<section class="wrap blk ders-sec" id="a11a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El potencial de reposo depende del equilibrio del K⁺ y el ascenso rápido, de la apertura de los canales de Na⁺ dependientes de voltaje. [[K3 s. 170]]</li>
<li>El fármaco sin carga atraviesa la membrana y la forma protonada bloquea el canal de Na⁺ desde el interior. [[K3 s. 171]]</li>
<li>El pKa predice el inicio de acción, la unión a proteínas predice la duración y la liposolubilidad predice la potencia in vitro. [[K3 s. 172]]</li>
<li>La disociación lenta de la bupivacaína del canal de Na⁺ cardiaco prolonga la depresión. [[K3 s. 174]]</li>
<li>El sitio de inyección influye en el nivel sistémico y la unión a proteínas en el paso placentario. [[K3 s. 175]]</li>
<li>La toxicidad en el SNC precede a la cardiovascular y la emulsión lipídica aleja el fármaco del órgano diana. [[K3 s. 176]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="11a"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/10d">← 10d · AINE individuales e inhibidores de la COX-2</a><a href="#/dersler/farmakoloji/11b">Siguiente: 11b · Anestésicos locales individuales →</a></nav></section>`
  };
})();
