VERI.sorular = VERI.sorular || {};
VERI.sorular['far16a-1'] = {
  no: 1, kok: 'Nitroprusiato sódico y sus metabolitos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 257–259]]',
  onermeler: [
    { t: 'El NPS mantiene el gasto cardiaco mediante un efecto inotrópico positivo directo.', d: false, n: 'El gasto lo mantiene la taquicardia refleja. [[K3 s. 257]] El NPS no actúa directamente sobre la contractilidad. [[K3 s. 257]]' },
    { t: 'En la toxicidad por cianuro, la saturación venosa mixta de oxígeno puede aumentar.', d: true, n: 'El cianuro que se une a la citocromo oxidasa altera el uso de oxígeno por los tejidos. [[K3 s. 258]]' },
    { t: 'La mayor parte del tiocianato se convierte de nuevo en cianuro en los eritrocitos.', d: false, n: 'La reconversión en el eritrocito es posible, pero la mayor parte del SCN se elimina por la orina. [[K3 s. 258]]' },
    { t: 'El edetato de dicobalto quela los iones cianuro.', d: true, n: 'La diana del edetato de dicobalto es el ion CN⁻. [[K3 s. 258]]' },
    { t: 'La acción principal del tiosulfato sódico es formar metahemoglobina.', d: false, n: 'El tiosulfato aporta el grupo sulfhidrilo para la producción de tiocianato. [[K3 s. 259]]' },
  ],
};
VERI.sorular['far16a-2'] = {
  no: 2, kok: 'Nitroglicerina y nitratos de isosorbida', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 259–261]]',
  onermeler: [
    { t: 'La NTG dilata predominantemente los vasos venosos de capacitancia.', d: true, n: 'El efecto venoso predomina y la precarga disminuye. [[K3 s. 259]]' },
    { t: 'Para la perfusión de NTG se prefieren los equipos de policloruro de vinilo.', d: false, n: 'Como el policloruro de vinilo absorbe la NTG, se prefieren los equipos de polietileno. [[K3 s. 259]]' },
    { t: 'El efecto de la NTG sublingual dura 30–60 minutos.', d: true, n: 'El efecto comienza en un plazo máximo de 3 minutos y dura 30–60 minutos. [[K3 s. 260]]' },
    { t: 'El dinitrato de isosorbida escapa al primer paso hepático.', d: false, n: 'El ISDN sufre un intenso metabolismo de primer paso que da lugar a dos mononitratos. [[K3 s. 260]]' },
    { t: 'La biodisponibilidad oral del 5-mononitrato de isosorbida es del 100%.', d: true, n: 'El ISMN no sufre metabolismo hepático de primer paso. [[K3 s. 261]]' },
  ],
};
VERI.sorular['far16a-3'] = {
  no: 3, kok: 'Efectos y eliminación del nicorandil', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 261–262]]',
  onermeler: [
    { t: 'El nicorandil cierra los canales de potasio sensibles al ATP en las arteriolas.', d: false, n: 'El nicorandil abre estos canales tanto en las arteriolas como en el corazón. [[K3 s. 261]]' },
    { t: 'El grupo nitrato del nicorandil aumenta el GMPc en el músculo liso venoso.', d: true, n: 'El grupo nitrato estimula la guanilato ciclasa y produce relajación venosa. [[K3 s. 261]]' },
    { t: 'La administración prolongada de nicorandil no se asocia a tolerancia.', d: true, n: 'A diferencia de los nitratos, la administración prolongada no se asocia a tolerancia. [[K3 s. 261]]' },
    { t: 'La semivida de eliminación del nicorandil es de 1 hora.', d: true, n: 'Aunque la semivida es de 1 hora, el efecto puede durar hasta 12 horas. [[K3 s. 262]]' },
    { t: 'La disfunción renal no prolonga el efecto del nicorandil.', d: true, n: 'La disfunción renal no prolonga la duración del efecto ni la semivida. [[K3 s. 262]]' },
  ],
};

const A16A_NAV = [['damar', 'Respuesta vascular'], ['siyanur', 'Metabolismo del NPS'], ['nitrat', 'Nitratos'], ['kanal', 'Nicorandil'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']];
SAYFALAR['dersler/farmakoloji/16a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 16 · Lección 16a',
  baslik: 'Nitrovasodilatadores y activadores de los canales de potasio',
  lede: 'El nitroprusiato sódico dilata arterias y venas, mientras que el efecto de la nitroglicerina predomina en las venas. [[K3 s. 257]] [[K3 s. 259]] El nicorandil añade la activación de los canales de potasio al efecto del grupo nitrato. [[K3 s. 261]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A16A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a16a-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a16a-damar">
  <h2>Nitroprusiato sódico y respuesta vascular</h2>
  <p class="intro">El nitroprusiato sódico (NPS) es un complejo inorgánico y un profármaco. [[K3 s. 257]] La nitroglicerina (NTG), en cambio, es un nitrato orgánico. [[K3 s. 259]]</p>
  <div class="viz"><div class="viz-head"><h3>La misma vía celular, distinta respuesta vascular</h3></div><div data-viz="a16a_damar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La línea discontinua indica el límite inicial de la luz. Los cambios de calibre se dibujan de forma cualitativa. [[K3 s. 257]] [[K3 s. 259]]</p></div>
  <p>La dilatación conjunta de arterias y venas con el NPS reduce tanto la poscarga como la precarga en la insuficiencia cardiaca. [[K3 s. 257]]</p>
  <ul class="ozet">
    <li><b>Gasto cardiaco.</b> La taquicardia refleja mantiene el gasto, pero en la insuficiencia cardiaca, al disminuir las cargas, el gasto aumenta sin que suba la frecuencia cardiaca. [[K3 s. 257]]</li>
    <li><b>Miocardio.</b> La tensión de la pared ventricular y el consumo de oxígeno disminuyen; la contractilidad no se ve afectada directamente. [[K3 s. 257]] En algunos pacientes se desarrolla taquifilaxia de mecanismo incierto. [[K3 s. 257]]</li>
    <li><b>Pulmón.</b> La supresión de la vasoconstricción pulmonar hipóxica puede aumentar el cortocircuito (shunt); el oxígeno adicional puede ser útil. [[K3 s. 257]]</li>
    <li><b>Cerebro.</b> La vasodilatación cerebral y el aumento del flujo sanguíneo elevan la presión intracraneal. [[K3 s. 257]] Durante la perfusión, la autorregulación se mantiene incluso muy por debajo de los límites normales de presión. [[K3 s. 257]]</li>
    <li><b>Administración.</b> No hay absorción oral. [[K3 s. 257]] Se suele usar en perfusión intravenosa al 0,005–0,02% (50–200 μg/ml) y la dosis de 0,5–6 μg.kg−1.min−1 se ajusta según el efecto. [[K3 s. 257]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a16a-siyanur">
  <h2>Metabolismo del NPS y toxicidad</h2>
  <p class="intro">La semivida del NPS es corta y su efecto dura menos de 10 minutos. [[K3 s. 257]] El tiocianato también es tóxico, pero el principal peligro es el cianuro libre. [[K3 s. 258]]</p>
  <div class="viz"><div class="viz-head"><h3>Destino del cianuro formado en el eritrocito</h3></div><div data-viz="a16a_siyanur"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vías metabólicas esquemáticas y cualitativas. [[K3 s. 257–258]]</p></div>
  <p>La mayor parte del SCN, producto de la vía de la rodanasa, se elimina por la orina, mientras que la tiocianato oxidasa del eritrocito puede reconvertir el SCN en CN⁻. [[K3 s. 258]] La semivida de eliminación del SCN es de 2 días y puede llegar a 7 días en la disfunción renal. [[K3 s. 258]]</p>
  <h3>Abordaje de la toxicidad por cianuro</h3>
  <p>Se suspende la perfusión de NPS y se optimiza el aporte de oxígeno a los tejidos. [[K3 s. 258]]</p>
  <ul class="ozet">
    <li><b>El edetato de dicobalto</b> quela los iones CN⁻. [[K3 s. 258]]</li>
    <li><b>El tiosulfato sódico</b> aporta grupos sulfhidrilo adicionales, facilita la conversión de CN⁻ en SCN y a veces se usa en profilaxis. [[K3 s. 259]]</li>
    <li><b>El nitrito sódico o el nitrito de amilo</b> convierten la oxihemoglobina en metahemoglobina. [[K3 s. 259]] La afinidad de la metahemoglobina por el CN⁻ es mayor que la de la citocromo oxidasa. [[K3 s. 259]]</li>
  </ul>
  <p>La vitamina B₁₂ es necesaria para formar cianocobalamina, pero su valor en el cuadro agudo es limitado y a veces se usa en profilaxis. [[K3 s. 259]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica que la vitamina B₁₂ tiene poca utilidad en la fase aguda; en la práctica actual, la hidroxocobalamina es uno de los antídotos de primera elección en la intoxicación aguda por cianuro.</div>
</section>
<section class="wrap blk ders-sec" id="a16a-nitrat">
  <h2>NTG y nitratos de isosorbida</h2>
  <p class="intro">La NTG se absorbe con rapidez tanto por vía sublingual como en el intestino, pero el primer paso hepático reduce la biodisponibilidad de la dosis oral. [[K3 s. 260]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare la vía de administración y el nitrato</h3></div><div data-viz="a16a_nitrat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las vías se representan de forma esquemática y cualitativa. Las duraciones y proporciones proceden de la traducción. [[K3 s. 260–261]]</p></div>
  <p>El dinitrato de isosorbida (ISDN) y el 5-mononitrato de isosorbida (ISMN) se usan en la profilaxis de la angina. [[K3 s. 261]] La semivida del ISMN (4,5 horas) es mucho más larga que la del ISDN. [[K3 s. 260]] Al preparado de ISDN se le añaden lactosa y manitol para reducir el riesgo de explosión. [[K3 s. 260]]</p>
  <h3>Preparados de NTG</h3>
  <div class="tbl-wrap a16a-tablo"><table class="tbl"><thead><tr><th scope="col">Vía</th><th scope="col">Preparado y administración</th></tr></thead><tbody>
    <tr><th scope="row">Sublingual</th><td>Aerosol dosificador a demanda (400 μg/dosis) o comprimido de 300–600 μg. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Bucal</th><td>Comprimido de liberación modificada de 1–5 mg, que se coloca entre el labio superior y la encía; se administran como máximo 5 mg tres veces al día. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Oral</th><td>Se traga un comprimido de liberación modificada de 2,6–10 mg; se administran como máximo 12,8 mg tres veces al día. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Transdérmica</th><td>El parche libera 5–15 mg/24 h y se adhiere en una zona distinta del tórax en cada aplicación. [[K3 s. 259]] Como la NTG explota al calentarse, el parche se retira antes de la cardioversión con corriente continua. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Intravenosa</th><td>La solución transparente e incolora de 1–5 mg.ml−1 se diluye al 0,01% (100 μg/ml) y se administra con bomba a 10–200 μg.min−1. [[K3 s. 259]] Como el policloruro de vinilo absorbe la NTG, se prefiere un equipo especial de polietileno. [[K3 s. 259]]</td></tr>
  </tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Indicaciones</h3><ul>
      <li>Tratamiento y profilaxis de la angina. [[K3 s. 259]]</li>
      <li>Insuficiencia ventricular izquierda asociada al infarto de miocardio y uso tras cirugía cardiaca. [[K3 s. 259]]</li>
      <li>También se ha usado en el control intraoperatorio de la presión arterial y en el espasmo esofágico. [[K3 s. 259]]</li></ul></div>
    <div class="card"><h3>Cuando disminuye el retorno venoso</h3><p>La tensión de la pared ventricular y las necesidades de oxígeno disminuyen, y el flujo subendocárdico aumenta. [[K3 s. 259–260]] Estos efectos explican su uso en la cardiopatía isquémica y la insuficiencia cardiaca. [[K3 s. 259–260]]</p><p>Al disminuir la precarga, el gasto puede caer, aunque en la insuficiencia cardiaca puede aumentar. [[K3 s. 260]] Puede aparecer hipotensión postural. [[K3 s. 260]]</p></div>
  </div>
  <ul class="ozet">
    <li><b>Dosis altas.</b> Cuando desciende la resistencia sistémica, la presión baja aún más y disminuyen el trabajo del miocardio y la presión de perfusión coronaria. [[K3 s. 260]] La taquicardia acorta el tiempo de perfusión, pero la vasodilatación coronaria puede aumentar directamente el flujo. [[K3 s. 260]]</li>
    <li><b>Tolerancia.</b> Se desarrolla en las primeras 48 horas y puede deberse al agotamiento de los grupos sulfhidrilo del músculo liso vascular. [[K3 s. 260]] Pasar unas horas al día sin el fármaco evita la tolerancia. [[K3 s. 260]] Se ha propuesto que una perfusión de acetilcisteína podría evitarla al aportar grupos sulfhidrilo. [[K3 s. 260]]</li>
    <li><b>Cerebro y aparato digestivo.</b> La vasodilatación cerebral puede provocar aumento de la presión intracraneal y cefalea, que suelen ser un problema al inicio del tratamiento. [[K3 s. 260]] La NTG relaja los esfínteres gastrointestinales, incluido el esfínter de Oddi. [[K3 s. 260]]</li>
    <li><b>Metabolismo y sangre.</b> En el hígado, la nitrato reductasa, con ayuda de tioles tisulares (R-SH), produce a partir de la NTG dinitrato de glicerol y nitrito (NO₂⁻). [[K3 s. 260]] Del nitrito se forma el NO, mediador activo. [[K3 s. 260]] En ciertas condiciones, el nitrito oxida el Fe²⁺ a Fe³⁺ y puede convertir la oxihemoglobina en metahemoglobina; la NTG rara vez causa metahemoglobinemia. [[K3 s. 260]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a16a-kanal">
  <h2>Nicorandil</h2>
  <p class="intro">Lo que distingue al nicorandil (nitrato de nicotinamidoetilo) de otros activadores de los canales de potasio es que posee un grupo nitrato. [[K3 s. 261]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cuándo se abre el canal y dónde actúa el grupo nitrato?</h3></div><div data-viz="a16a_kanal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Respuestas esquemáticas y cualitativas del canal y del vaso. [[K3 s. 261]]</p></div>
  <p>La dilatación arterial y venosa reduce la poscarga, la precarga, la presión arterial y la presión telediastólica del ventrículo izquierdo. [[K3 s. 261]]</p>
  <div class="cols"><div class="card"><h3>Administración</h3><ul>
    <li>Se usa en Japón desde 1984 y se comercializó en el Reino Unido en 1994. [[K3 s. 261]]</li>
    <li>La dosis habitual en comprimidos es de 10–30 mg dos veces al día. [[K3 s. 261]] Se ha usado de forma experimental por vía intravenosa. [[K3 s. 261]]</li>
    <li>Tratamiento y profilaxis de la angina y tratamiento de la insuficiencia cardiaca congestiva y de la hipertensión. [[K3 s. 261]]</li></ul></div>
    <div class="card"><h3>Cinética</h3><ul>
    <li>La absorción gastrointestinal es buena; el primer paso y la unión a proteínas plasmáticas son insignificantes. [[K3 s. 262]]</li>
    <li>La vía principal es la desnitración; el 20% se elimina por la orina en forma de metabolitos. [[K3 s. 262]]</li>
    <li>La semivida de eliminación es de 1 hora y la duración del efecto, de hasta 12 horas. [[K3 s. 262]] En la disfunción renal estos tiempos no se prolongan. [[K3 s. 262]]</li></ul></div></div>
  <ul class="ozet">
    <li><b>Circulación coronaria.</b> Mejora el flujo coronario normal y colateral, a lo que contribuye una vasodilatación coronaria que no produce fenómeno de robo. [[K3 s. 261]] En la cardiopatía isquémica y la insuficiencia cardiaca, el gasto aumenta. [[K3 s. 261]]</li>
    <li><b>Ritmo y conducción.</b> Suprime las torsades de pointes asociadas a QT prolongado. [[K3 s. 261]] In vitro, a concentraciones altas acelera la repolarización y acorta el potencial de acción. [[K3 s. 261]] La contractilidad y la conducción auriculoventricular no cambian. [[K3 s. 261]]</li>
    <li><b>Isquemia experimental.</b> Se reduce la extensión de la isquemia, pero el mecanismo es incierto y se ha propuesto otra vía cardioprotectora aún no definida. [[K3 s. 261]]</li>
    <li><b>Uso prolongado.</b> No se observa relación con la tolerancia y la cefalea suele remitir al continuar el tratamiento. [[K3 s. 261]] Se han descrito úlceras aftosas orales gigantes. [[K3 s. 261]]</li>
    <li><b>Metabolismo y plaquetas.</b> A diferencia de otros antihipertensivos, el nicorandil no altera el perfil lipídico ni el control de la glucemia. [[K3 s. 261]] Como los nitratos, el nicorandil suprime in vitro la agregación inducida por ADP, efecto relacionado con el aumento del GMPc intraplaquetario. [[K3 s. 261]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a16a-p1">
  <h2>Part I · Preguntas de verdadero o falso con varios enunciados</h2><p>Evalúe cada afirmación por separado y compruebe su razonamiento.</p>
  <div class="viz"><div data-viz="mtf" data-q="far16a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far16a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far16a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a16a-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Compare los efectos vasculares del NPS, la NTG y el nicorandil. ¿Cómo explicaría y trataría el aumento de la saturación venosa mixta de oxígeno junto con acidosis metabólica durante una perfusión de NPS?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>En el NPS y la NTG, el NO reduce el Ca²⁺ citoplasmático a través de la guanilato ciclasa y el GMPc. [[K3 s. 257]] [[K3 s. 259]]</li>
    <li>El NPS dilata arterias y venas; en la NTG predominan el efecto venoso y la reducción de la precarga. [[K3 s. 257]] [[K3 s. 259]]</li>
    <li>El nicorandil abre los canales de K⁺ en el corazón y las arteriolas, y produce relajación venosa a través del grupo nitrato. [[K3 s. 261]]</li>
    <li>El CN⁻ liberado del NPS puede unirse a la citocromo oxidasa. [[K3 s. 257–258]] Al alterarse el metabolismo aerobio se desarrolla acidosis y, mientras los tejidos no puedan usar el oxígeno, la saturación venosa mixta aumenta. [[K3 s. 258]]</li>
    <li>Se suspende la perfusión y se optimiza el aporte de oxígeno a los tejidos. [[K3 s. 258]] El edetato de dicobalto quela el CN⁻. [[K3 s. 258]] El tiosulfato favorece la formación de SCN y los nitritos generan metahemoglobina, capaz de unir CN⁻. [[K3 s. 259]]</li>
  </ol>
  <div class="note"><b>Dibuje.</b> Represente la vía NO–GMPc para el NPS y la NTG, y las ramas del canal de K⁺ y del nitrato para el nicorandil. [[K3 s. 257]] [[K3 s. 259]] [[K3 s. 261]] Añada las vías de la rodanasa y de la citocromo oxidasa para el CN⁻ procedente del NPS. [[K3 s. 257–258]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo se previene la tolerancia a la NTG? [[K3 s. 260]] ¿En qué difiere el metabolismo de primer paso entre el ISDN y el ISMN? [[K3 s. 260–261]] ¿Cómo afecta la disfunción renal a las semividas del SCN y del nicorandil? [[K3 s. 258]] [[K3 s. 262]]</div>
</section>
<section class="wrap blk ders-sec" id="a16a-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Con el NPS en la insuficiencia cardiaca disminuyen la precarga y la poscarga, y el gasto aumenta sin taquicardia. [[K3 s. 257]]</li>
    <li>El cianuro altera el uso de oxígeno por el tejido; la semivida del SCN puede pasar de 2 a 7 días en la disfunción renal. [[K3 s. 258]]</li>
    <li>El efecto venoso de la NTG reduce la tensión de la pared y las necesidades de oxígeno. [[K3 s. 259–260]]</li>
    <li>En el primer paso del ISDN se forman mononitratos activos; la biodisponibilidad oral del ISMN es del 100%. [[K3 s. 260–261]]</li>
    <li>El nicorandil reduce la carga por dos vías: el canal de K⁺ en la arteriola y el grupo nitrato en la vena. [[K3 s. 261]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="16a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/15b">← 15b · Antiarrítmicos ventriculares y de acción mixta</a><a href="#/dersler/farmakoloji/16b">Siguiente: 16b · Antagonistas de los canales de calcio y otros vasodilatadores →</a></nav>
</section>`,
};
