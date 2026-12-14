/* Farmakoloji · Bölüm 24 · Ders 24d: Antifibrinolitikler (K3 s. 385–388, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24d-1'] = {
  no: 1, kok: 'Mecanismo de acción y uso del ácido tranexámico', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 385–386]]',
  onermeler: [
    { t: 'El ácido tranexámico es un derivado sintético de la lisina, descrito en la década de 1960, disponible en comprimidos y en formulación intravenosa.', d: true, n: 'Verdadero. Este derivado de la lisina, descrito en la década de 1960, se presenta tanto en comprimidos como en formulación intravenosa. [[K3 s. 385]]' },
    { t: 'El ácido tranexámico potencia la unión del plasminógeno a la fibrina.', d: false, n: 'Falso. Inhibe de forma competitiva la activación del plasminógeno a plasmina, separa el plasminógeno de la fibrina y, a concentraciones altas, bloquea la plasmina de forma no competitiva. [[K3 s. 385]]' },
    { t: 'La región kringle del plasminógeno es una estructura de grandes bucles estabilizada por tres puentes disulfuro y regula la actividad proteolítica.', d: true, n: 'Verdadero. Tres puentes disulfuro mantienen estables los grandes bucles de la región kringle. Esta región participa en la regulación de la actividad proteolítica. [[K3 s. 385]]' },
    { t: 'Debe administrarse de forma sistemática en la artroplastia, la cirugía cardíaca y las hemorragias obstétricas, incluso en pacientes con factores de riesgo de trombosis.', d: false, n: 'Falso. El libro limita su uso a pacientes sin factores de riesgo de trombosis. [[K3 s. 385]]' },
    { t: 'En quirófano se administra de forma empírica en bolo intravenoso lento de 0,5–1 g y, si es necesario, 1 g adicional durante 8 h.', d: true, n: 'Verdadero. La dosis inicial es un bolo intravenoso lento de 0,5–1 g. La dosis adicional opcional es de 1 g durante 8 h. [[K3 s. 386]]' },
  ],
};
VERI.sorular['far24d-2'] = {
  no: 2, kok: 'Efectos adversos del ácido tranexámico y farmacología de la aprotinina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 386]]',
  onermeler: [
    { t: 'Según el libro, el potencial protrombótico del ácido tranexámico probablemente está infravalorado en quienes no tienen factores de riesgo evidentes.', d: false, n: 'Falso. El libro señala que en quienes no tienen factores de riesgo evidentes el potencial protrombótico probablemente se ha exagerado. [[K3 s. 386]]' },
    { t: 'Las convulsiones tras cirugía cardíaca se han asociado a dosis de ácido tranexámico > 10 mg/kg.', d: true, n: 'Verdadero. Los mecanismos posibles de las convulsiones descritas son la inhibición de los receptores GABA y la isquemia por vasoconstricción cerebral. [[K3 s. 386]]' },
    { t: 'La aprotinina es un inhibidor natural de enzimas proteolíticas que actúa sobre la tripsina, la plasmina y la calicreína tisular, y además suprime la actividad fibrinolítica del complejo estreptocinasa–plasminógeno.', d: true, n: 'Verdadero. Estas tres proteasas, plasmina incluida, son la diana de la aprotinina. La aprotinina reduce además el efecto fibrinolítico del complejo. [[K3 s. 386]]' },
    { t: 'La aprotinina se metaboliza en el hígado.', d: false, n: 'Falso. La aprotinina se metaboliza en el riñón y se elimina por vía renal. [[K3 s. 386]]' },
    { t: 'En 2012, la EMA declaró que, en pacientes sometidos a cirugía de derivación coronaria con alto riesgo de hemorragia, los riesgos de la aprotinina superaban sus beneficios.', d: false, n: 'Falso. Tras su retirada en 2007 por la preocupación que suscitaron la morbilidad y la mortalidad, en 2012 la EMA recomendó levantar la suspensión al considerar que, en pacientes sometidos a CABG con alto riesgo de hemorragia, los beneficios superaban los riesgos. [[K3 s. 386]]' },
  ],
};
VERI.sorular['far24d-3'] = {
  no: 3, kok: 'Efectos de los antifibrinolíticos y monitorización perioperatoria', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 385–386]]',
  onermeler: [
    { t: 'Como la aprotinina prolonga el tiempo de coagulación activado (TCA) de la sangre heparinizada, durante el tratamiento deben adaptarse los protocolos de heparina y protamina.', d: true, n: 'Verdadero. El TCA medido en sangre heparinizada se prolonga con la aprotinina. Este efecto exige modificar los protocolos de heparina y protamina. [[K3 s. 386]]' },
    { t: 'Durante el tratamiento con aprotinina pueden aparecer reacciones de hipersensibilidad, incluida la anafilaxia.', d: true, n: 'Verdadero. El libro cuenta la anafilaxia entre las reacciones de hipersensibilidad que pueden verse con la aprotinina. [[K3 s. 386]]' },
    { t: 'La aprotinina se retiró del uso en todo el mundo en 2007 únicamente por razones comerciales.', d: false, n: 'Falso. El motivo de la retirada fue la preocupación por el aumento de la morbilidad y la mortalidad. [[K3 s. 386]]' },
    { t: 'Tanto el ácido tranexámico como la aprotinina suprimen, de forma directa o indirecta, la lisis del coágulo mediada por la plasmina.', d: true, n: 'Verdadero. El ácido tranexámico inhibe la activación del plasminógeno y, a concentración alta, la plasmina, mientras que la aprotinina inhibe enzimas proteolíticas, plasmina incluida. [[K3 s. 385–386]]' },
    { t: 'A concentración alta, el ácido tranexámico inhibe la plasmina de forma no competitiva.', d: true, n: 'Verdadero. A concentraciones altas bloquea la plasmina de forma no competitiva. [[K3 s. 385]]' },
  ],
};

const A24D_NAV = [
  ['txa', 'Ácido tranexámico'], ['aprotinin', 'Aprotinina'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/24d'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 24 · Lección 24d', baslik: 'Antifibrinolíticos',
  lede: 'En la última lección del capítulo de coagulación (<a href="#/dersler/farmakoloji/24a">24a</a>–<a href="#/dersler/farmakoloji/24c">24c</a>) se estudian el ácido tranexámico y la aprotinina, que previenen la lisis del coágulo. [[K3 s. 385–386]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A24D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24d-txa">
  <h2>Ácido tranexámico</h2>
  <p class="intro">El ácido tranexámico, derivado sintético de la lisina descrito en la década de 1960, se presenta en comprimidos y en formulación intravenosa. [[K3 s. 385]]</p>
  <ul class="ozet">
    <li><b>Mecanismo de acción.</b> Se fija a los cinco sitios de unión a lisina del dominio kringle del plasminógeno (región proteica independiente que forma grandes bucles estabilizados por tres puentes disulfuro y participa en la regulación de la actividad proteolítica), inhibe de forma competitiva la conversión del plasminógeno en plasmina, separa el plasminógeno de la fibrina y, a concentraciones altas, bloquea la plasmina de forma no competitiva, con lo que suprime la lisis del coágulo. [[K3 s. 385]] Se piensa que también interviene en la inflamación. [[K3 s. 385]]</li>
    <li><b>Uso, dosis y efectos adversos.</b> Se utiliza para controlar las hemorragias en atención primaria y especializada. [[K3 s. 385]] El libro limita su uso en la menorragia, el traumatismo mayor, la artroplastia electiva y la cirugía cardíaca y obstétrica a quienes no tienen factores de riesgo de trombosis. [[K3 s. 385]] En quirófano, la dosis empírica es de <b>0,5–1 g en bolo intravenoso lento</b> (± 1 g adicional durante 8 h). [[K3 s. 386]] En quienes no tienen factores de riesgo evidentes, el riesgo protrombótico probablemente está exagerado. [[K3 s. 386]] Tras cirugía cardíaca se han descrito convulsiones con dosis <b>&gt; 10 mg/kg</b>. [[K3 s. 386]] La inhibición de los receptores GABA y la isquemia por vasoconstricción cerebral son explicaciones posibles. [[K3 s. 386]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Dónde detiene el ácido tranexámico la fibrinólisis?</h3></div><div data-viz="a24d_txa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática y cualitativa. Sitio de acción [[K3 s. 385]], dosis y notificación de convulsiones [[K3 s. 386]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24d-aprotinin">
  <h2>Aprotinina</h2>
  <p class="intro">Es un inhibidor natural de proteasas que inhibe la tripsina, la plasmina y la calicreína tisular. [[K3 s. 386]]</p>
  <ul class="ozet">
    <li><b>Mecanismo y trayectoria regulatoria.</b> Suprime la actividad fibrinolítica del complejo estreptocinasa–plasminógeno. [[K3 s. 386]] Se ha propuesto que podría preservar la función plaquetaria y reducir la activación de la cascada de la coagulación. [[K3 s. 386]] Se retiró en 2007 por la preocupación que suscitaron la morbilidad y la mortalidad. En 2012, la EMA recomendó levantar la suspensión al considerar que el beneficio superaba al riesgo en pacientes con alto riesgo de hemorragia sometidos a cirugía de derivación coronaria con injerto (CABG). [[K3 s. 386]]</li>
    <li><b>Efectos adversos y cinética.</b> Puede causar hipersensibilidad, incluida la anafilaxia, y, como prolonga el <b>tiempo de coagulación activado (TCA)</b> de la sangre heparinizada, deben adaptarse los protocolos de heparina y protamina. [[K3 s. 386]] Se metaboliza y se elimina en el riñón. [[K3 s. 386]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo afecta la aprotinina a la degradación de la fibrina por la plasmina?</h3></div><div data-viz="a24d_aprotinin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática y cualitativa. [[K3 s. 386]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24d-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compárela con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24d-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Está planificando la estrategia antifibrinolítica en un paciente con alto riesgo de hemorragia que va a someterse a CABG. Explique el mecanismo de acción del ácido tranexámico en el dominio kringle, los mecanismos propuestos para las convulsiones asociadas a dosis altas y por qué la monitorización del TCA plantearía un problema si se elige aprotinina.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El ácido tranexámico es un derivado sintético de la lisina; se une a los cinco sitios de unión a lisina del dominio kringle, estabilizado por tres puentes disulfuro, e inhibe de forma competitiva la conversión de plasminógeno en plasmina, separa el plasminógeno de la fibrina y, a concentración alta, bloquea la plasmina de forma no competitiva. [[K3 s. 385]]</li>
    <li>Solo se usa en quienes no tienen factores de riesgo de trombosis; en quirófano se administra de forma empírica un bolo intravenoso lento de 0,5–1 g (± 1 g durante 8 h). [[K3 s. 385–386]]</li>
    <li>Tras cirugía cardíaca se han descrito convulsiones con dosis altas, como &gt; 10 mg/kg; los mecanismos propuestos son la inhibición de los receptores GABA y la vasoconstricción cerebral que produce isquemia. [[K3 s. 386]]</li>
    <li>La aprotinina es un inhibidor enzimático natural que inhibe la tripsina, la plasmina y la calicreína tisular (retirada en 2007; recomendación de la EMA en 2012 para CABG con alto riesgo de hemorragia); se metaboliza y se elimina en el riñón. [[K3 s. 386]]</li>
    <li>La aprotinina conlleva riesgo de anafilaxia y prolonga el TCA de la sangre heparinizada; por ello, durante el tratamiento con aprotinina hay que adaptar los protocolos de heparina y protamina. [[K3 s. 386]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Sobre la secuencia plasminógeno (kringle, 5 sitios de unión a la lisina) → plasmina → lisis de la fibrina, muestre los puntos donde el ácido tranexámico ejerce la inhibición competitiva y la no competitiva y la acción de la aprotinina sobre la plasmina. Señale aparte sus otras dianas (tripsina y calicreína tisular). [[K3 s. 385–386]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿A qué pacientes limita el libro el uso del ácido tranexámico por el riesgo de trombosis? ¿Cómo se mantiene estable estructuralmente la región kringle? [[K3 s. 385]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24d-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El ácido tranexámico se une al dominio kringle del plasminógeno (3 puentes disulfuro, 5 sitios de unión a la lisina), inhibe de forma competitiva su activación, lo separa de la fibrina y, a concentración alta, bloquea la plasmina de forma no competitiva. [[K3 s. 385]]</li>
    <li>Dosis empírica de 0,5–1 g por vía intravenosa lenta (± 1 g durante 8 h); solo se usa en quienes no tienen factores de riesgo de trombosis. [[K3 s. 385–386]] Tras cirugía cardíaca se han descrito convulsiones con dosis &gt; 10 mg/kg. [[K3 s. 386]]</li>
    <li>La aprotinina inhibe la tripsina, la plasmina y la calicreína tisular; tras su retirada en 2007, en 2012 la EMA recomendó levantar la suspensión en CABG con alto riesgo de hemorragia. [[K3 s. 386]]</li>
    <li>La aprotinina se metaboliza y se elimina en el riñón, puede causar anafilaxia y, como prolonga el TCA de la sangre heparinizada, exige adaptar los protocolos de heparina y protamina. [[K3 s. 386]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/24c">← 24c · Anticoagulantes orales directos y reversión de sus efectos</a><a href="#/dersler/farmakoloji/25a">Siguiente: 25a · Diabetes e insulinas →</a></nav>
</section>`,
};
