/* Fizyoloji Bölüm 78 · Açlık (K1 İngilizce baskı s. 384–386).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz78-1'] = {
  no: 1, kok: 'Sobre los cambios bioquímicos de los primeros días de ayuno:', kagit: 'Paper A · fisiología, Capítulo 78', kaynak: '[[K1 s. 384]]',
  onermeler: [
    { t: 'En las primeras 24–48 h, el descenso de la glucosa plasmática aumenta la insulina y reduce el glucagón.', d: false, n: 'Falso. Cuando baja la glucosa, la insulina disminuye y el glucagón aumenta; este equilibrio gobierna todos los cambios metabólicos del ayuno. [[K1 s. 384]]' },
    { t: 'La reserva de glucógeno hepático se agota en unas 48 h.', d: true, n: 'Verdadero. La glucogenólisis estimulada por el glucagón aporta glucosa durante los dos primeros días; después se agota la reserva. [[K1 s. 384]]' },
    { t: 'En la fase temprana del ayuno, la mayor parte de la energía procede de la β-oxidación de los ácidos grasos.', d: true, n: 'Verdadero. La insulina baja favorece la β-oxidación; el acetil-CoA que se acumula en la mitocondria se convierte en cuerpos cetónicos. [[K1 s. 384]]' },
    { t: 'Los sustratos de la gluconeogénesis son el glicerol, el lactato y los aminoácidos.', d: true, n: 'Verdadero. La gluconeogénesis aumenta en los días siguientes; el glicerol sigue siendo el sustrato principal. [[K1 s. 384]]' },
    { t: 'La lipólisis se estimula con insulina alta y glucagón bajo.', d: false, n: 'Falso. El glucagón alto y la insulina baja estimulan la lipólisis; del triglicérido se liberan ácidos grasos libres y glicerol. [[K1 s. 384]]' },
  ],
};
VERI.sorular['fiz78-2'] = {
  no: 2, kok: 'Sobre el ayuno prolongado y el síndrome de realimentación:', kagit: 'Paper A · fisiología, Capítulo 78', kaynak: '[[K1 s. 384–385]]',
  onermeler: [
    { t: 'En un ayuno de semanas, la concentración plasmática de cetonas puede subir hasta 7 mmol/L.', d: true, n: 'Verdadero. A medida que los tejidos se adaptan a las cetonas, la gluconeogénesis disminuye lentamente y baja la tasa metabólica basal. [[K1 s. 384]]' },
    { t: 'La reserva de triglicéridos de un varón de 70 kg basta para unos 10–15 días de ayuno.', d: false, n: 'Falso. Los triglicéridos de un varón típico de 70 kg bastan para unos 40–60 días de ayuno. [[K1 s. 384–385]]' },
    { t: 'La causa habitual de muerte en el ayuno es la neumonía, que aparece cuando se ha degradado la mitad de la masa muscular.', d: true, n: 'Verdadero. Los músculos respiratorios no bastan para eliminar las secreciones. [[K1 s. 385]]' },
    { t: 'En el síndrome de realimentación se observan hiperfosfatemia e hiperpotasemia.', d: false, n: 'Falso. Como la insulina aumenta la captación celular, se producen hipofosfatemia, hipopotasemia e hipomagnesemia; aumenta el líquido extracelular. [[K1 s. 385]]' },
    { t: 'El riesgo de síndrome de realimentación existe en pacientes que han ayunado 5 días o más.', d: true, n: 'Verdadero. Por eso puede encontrarse en pacientes de cirugía urgente y de cuidados intensivos. [[K1 s. 385]]' },
  ],
};
VERI.sorular['fiz78-3'] = {
  no: 3, kok: 'Sobre la anorexia nerviosa y la anestesia:', kagit: 'Paper A · fisiología, Capítulo 78', kaynak: '[[K1 s. 385–386]]',
  onermeler: [
    { t: 'Las purgas por vómito producen acidosis metabólica y el centro respiratorio la compensa con taquipnea.', d: false, n: 'Falso. La purga produce alcalosis metabólica; el centro respiratorio la compensa parcialmente con bradipnea. [[K1 s. 385]]' },
    { t: 'Por la menor actividad simpática eferente, los pacientes suelen presentar hipotensión y bradicardia.', d: true, n: 'Verdadero. La contractilidad miocárdica puede estar alterada; el exceso de líquidos puede provocar insuficiencia cardíaca franca. [[K1 s. 385]]' },
    { t: 'El riesgo de aspiración es bajo porque el vaciamiento gástrico está acelerado.', d: false, n: 'Falso. El vaciamiento gástrico se prolonga; todo paciente se considera con «estómago lleno» y requiere inducción de secuencia rápida. [[K1 s. 385]]' },
    { t: 'Al disminuir las proteínas plasmáticas, aumenta la fracción libre (no unida) del fármaco.', d: true, n: 'Verdadero. Las dosis se ajustan en función de la fracción libre y del peso del paciente; además, el aclaramiento puede disminuir por la disminución de la TMB y el deterioro de la función renal. [[K1 s. 386]]' },
    { t: 'La hipopotasemia y la hipocalcemia pueden prolongar la duración del bloqueo neuromuscular.', d: true, n: 'Verdadero. Pueden aparecer alteraciones electrolíticas (sobre todo de K⁺, Mg²⁺, Ca²⁺ y Cl⁻) en quienes abusan de diuréticos y laxantes. [[K1 s. 385–386]]' },
  ],
};

const D78_NAV = [
  ['d78-tanim', 'Definición y hormonas'], ['d78-evre', 'Fases bioquímicas'], ['d78-sure', 'Reservas, conducta, muerte'],
  ['d78-eras', 'Recuperación mejorada'], ['d78-yeniden', 'Síndrome de realimentación'], ['d78-anoreksi', 'Anorexia nerviosa'],
  ['d78-p1', 'Part I'], ['d78-p2', 'Part II'], ['d78-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/78'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 8 · Capítulo 78', baslik: 'Ayuno',
  lede: 'En el ayuno el organismo vive de sus reservas internas y su prioridad es mantener la glucosa plasmática. El descenso de la insulina y el aumento del glucagón regulan todo el proceso. La realimentación también conlleva riesgos. [[K1 s. 384–385]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D78_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d78-tanim">
  <h2>¿Qué es el ayuno y qué lo regula?</h2>
  <p class="intro">El ayuno es la imposibilidad de ingerir o absorber las calorías necesarias para mantener la función corporal normal; produce cambios conductuales, físicos y metabólicos. [[K1 s. 384]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Equilibrio insulina–glucagón y tejidos</h3></div>
    <div data-viz="f78_hormon"></div>
    <p class="viz-cap" aria-live="polite"><b>Alimentado.</b> Insulina alta, glucagón bajo: la glucosa entra en las células y se conservan las reservas. Seleccione el estado de ayuno. [[K1 s. 384]]</p>
    <p class="viz-foot">Esquemático; los niveles hormonales se muestran de forma cualitativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El organismo vive total o parcialmente de sus reservas internas. A medida que avanza el ayuno, la insulina desciende a niveles muy bajos y el glucagón aumenta; este cambio en el equilibrio hormonal explica las principales alteraciones metabólicas. La prioridad es la glucosa plasmática, porque el cerebro y los eritrocitos dependen de la glucosa para su metabolismo. [[K1 s. 384]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-evre">
  <h2>Cambios bioquímicos: de horas a semanas</h2>
  <p class="intro">Las fuentes de energía cambian por etapas: primero el glucógeno, después la grasa y la gluconeogénesis y, por último, la adaptación a los cuerpos cetónicos. [[K1 s. 384]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Las tres fases del ayuno</h3></div>
    <div data-viz="f78_evre"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Primeras 24–48 h.</b> El glucagón estimula la glucogenólisis en el hígado; la reserva se agota en 48 h. Pulse el botón Siguiente. [[K1 s. 384]]</p>
    <p class="viz-foot">Flujo esquemático; el grosor de las flechas es cualitativo. Los dos primeros pasos describen la misma fase de 24–48 h. El valor de 100–120 g/día del cerebro procede del libro; léalo junto con la Nota del Atlas de más abajo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Primeras 24–48 h:</b> el glucagón alto y la insulina baja activan la lipólisis; del triglicérido se liberan ácidos grasos libres y glicerol. La insulina baja favorece la β-oxidación, de la que procede la mayor parte de la energía en la fase temprana. El acetil-CoA que se acumula en la mitocondria se convierte en cuerpos cetónicos. [[K1 s. 384]]</p>
    <p><b>Días siguientes:</b> aumenta la gluconeogénesis (sustratos: glicerol, lactato, aminoácidos); la insulina muy baja incrementa la producción de cetonas. <b>Semanas siguientes:</b> a medida que los tejidos se acostumbran a usar cetonas, la gluconeogénesis disminuye lentamente, la concentración plasmática de cetonas llega hasta 7 mmol/L y baja la tasa metabólica basal (TMB). [[K1 s. 384]]</p>
    <p>Aun así, el cerebro requiere 100–120 g de glucosa al día, y solo la gluconeogénesis cubre esta necesidad. El glicerol sigue siendo el sustrato principal, pero aumenta la contribución de los aminoácidos: el glucagón alto estimula la liberación de aminoácidos del músculo esquelético. [[K1 s. 384]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> En el ayuno prolongado, el cerebro obtiene la mayor parte de su energía (alrededor de dos tercios) de los cuerpos cetónicos y su necesidad de glucosa baja a unos 40 g al día. Los 100–120 g que indica el libro corresponden a las necesidades cerebrales tras la ingesta o durante un ayuno breve.</div>
</section>

<section class="wrap blk ders-sec" id="d78-sure">
  <h2>¿Cuánto duran las reservas y qué ocurre al final?</h2>
  <p class="intro">Los triglicéridos de un varón típico de 70 kg bastan para unos 40–60 días de ayuno; después se utilizan las proteínas musculares como fuente de energía. [[K1 s. 384–385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Reservas de combustible día a día</h3></div>
    <div data-viz="f78_sure"></div>
    <p class="viz-cap" aria-live="polite"><b>Día 1.</b> El glucógeno hepático disminuye, la reserva de grasa está llena y las cetonas están bajas. Avance los días. [[K1 s. 384]]</p>
    <p class="viz-foot">Las curvas son esquemáticas; no son una estimación de supervivencia individual. La curva discontinua de cetonas es solo una tendencia cualitativa y no se lee en el eje de porcentaje. Que la grasa se agote el día 50 y la forma de la curva muscular son elecciones del modelo. Del libro: glucógeno 48 h, cetonas hasta 7 mmol/L, grasa 40–60 días en un varón de 70 kg, neumonía cuando se degrada la mitad del músculo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La reserva total de grasa varía de una persona a otra. Cuando se acaban los triglicéridos, los aminoácidos del músculo esquelético se liberan para la gluconeogénesis. Cuando se ha degradado la mitad de la masa muscular, la musculatura respiratoria restante no puede eliminar las secreciones y se desarrolla <b>neumonía</b>: es la forma habitual de muerte en el ayuno. [[K1 s. 385]]</p>
    <p><b>Conducta:</b> primero se ahorra energía reduciendo el movimiento innecesario; en el ayuno grave cesan todos los movimientos salvo los imprescindibles para sobrevivir. <b>Fisiología:</b> en el ayuno grave disminuye la actividad simpática; se dificulta el control de la temperatura corporal y de la presión arterial. [[K1 s. 384]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-eras">
  <h2>Importancia clínica: recuperación mejorada</h2>
  <p class="intro">El ayuno preoperatorio prolongado empeora aún más el metabolismo ya alterado por la cirugía; la carga de hidratos de carbono lo atenúa. [[K1 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Ayuno tradicional o bebida de hidratos de carbono?</h3></div>
    <div data-viz="f78_eras"></div>
    <p class="viz-cap" aria-live="polite"><b>Tradicional.</b> Ayuno de al menos 6 h, a menudo mucho más largo: al aumento de la resistencia a la insulina y del catabolismo proteico de la cirugía se suma el ayuno. Seleccione la otra vía. [[K1 s. 385]]</p>
    <p class="viz-foot">Comparación esquemática y cualitativa; la longitud de las barras no es un porcentaje de riesgo. El libro no indica la diferencia en hiperglucemia que produce la carga. Los tiempos indicados proceden del libro y no constituyen una pauta individual de ayuno.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Tradicionalmente, el paciente ayuna al menos 6 h antes de la inducción para prevenir la neumonía por aspiración. Las consecuencias metabólicas de la cirugía mayor (Capítulo 79) son resistencia a la insulina, hiperglucemia y catabolismo proteico, y todas empeoran el resultado. [[K1 s. 385]]</p>
    <p>El <b>programa de recuperación mejorada</b> es un conjunto estructurado de cuidados perioperatorios basados en protocolos para la cirugía mayor (incluye elementos como el bloqueo neuroaxial y la movilización temprana); reduce la estancia hospitalaria y las complicaciones. En la <b>carga preoperatoria de hidratos de carbono</b> del programa, el paciente toma una bebida con hidratos de carbono hasta 2 h antes de la cirugía: disminuyen la resistencia a la insulina y la pérdida muscular, y no aumenta el riesgo de aspiración. Se piensa que el efecto ahorrador de proteínas de la glucosa se debe a que la insulina impide la degradación proteica. [[K1 s. 385]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-yeniden">
  <h2>Síndrome de realimentación</h2>
  <p class="intro">Cuando se reinicia la nutrición en un paciente que ha ayunado o con desnutrición grave, puede aparecer una alteración metabólica grave. [[K1 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué arrastra la oleada de insulina hacia la célula?</h3></div>
    <div data-viz="f78_yeniden"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · En el ayuno.</b> La insulina está muy baja. Pulse el botón Siguiente para iniciar la alimentación. [[K1 s. 385]]</p>
    <p class="viz-foot">Célula esquemática; las flechas de iones son cualitativas y el libro no da la magnitud de los descensos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Se describió por primera vez en los supervivientes de los campos de concentración japoneses durante la Segunda Guerra Mundial. El riesgo está en quienes han ayunado <b>5 días o más</b>; por eso puede verse en pacientes de cirugía urgente y de cuidados intensivos. Suele comenzar a los pocos días de reiniciar la alimentación: <b>hipofosfatemia, hipopotasemia, hipomagnesemia</b> y aumento del líquido extracelular. [[K1 s. 385]]</p>
    <p>Cuando la glucosa sube con la alimentación, las células β del páncreas secretan grandes cantidades de insulina; las células captan glucosa, Mg²⁺, fosfato y K⁺, y los niveles plasmáticos caen rápidamente. La retención excesiva de Na⁺ y agua, de mecanismo desconocido, puede desencadenar una insuficiencia ventricular izquierda. Los hidratos de carbono aumentan el cociente respiratorio (CR): el sistema respiratorio, ya debilitado por la degradación muscular, debe aumentar la ventilación alveolar (V̇A) para eliminar el CO₂ adicional producido. <b>Tratamiento:</b> iniciar la nutrición lentamente y corregir los electrolitos de forma agresiva. [[K1 s. 385]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-anoreksi">
  <h2>Importancia clínica: anorexia nerviosa</h2>
  <p class="intro">La anorexia nerviosa es un trastorno psiquiátrico en el que, por motivos psicológicos, se sigue un régimen estricto para perder peso mediante restricción dietética, ejercicio excesivo y purgas (vómito autoprovocado, laxantes); tiene consecuencias anestésicas en todos los sistemas. [[K1 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Riesgos anestésicos sistema por sistema</h3></div>
    <div data-viz="f78_anoreksi"></div>
    <p class="viz-cap" aria-live="polite"><b>Respiratorio.</b> La purga puede producir alcalosis metabólica; el centro respiratorio la compensa parcialmente con bradipnea. Toque otro sistema. [[K1 s. 385]]</p>
    <p class="viz-foot">Mapa corporal esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los dos puntos prácticos más importantes: como el vaciamiento gástrico se prolonga, todo paciente se considera con <b>estómago lleno</b> y requiere inducción de secuencia rápida; el síndrome de realimentación se observa en casi todos los pacientes. [[K1 s. 385]]</p>
    <p><b>Cardiovascular:</b> por la menor actividad simpática eferente, hipotensión y bradicardia; cambios del ECG por alteraciones electrolíticas, arritmias perioperatorias frecuentes, contractilidad alterada; el exceso de líquidos puede causar insuficiencia cardíaca franca. <b>Digestivo:</b> el vómito repetido produce hiperplasia de las glándulas salivales, caries, estenosis esofágica y desgarro de Mallory–Weiss. <b>Renal:</b> alteraciones de K⁺, Mg²⁺, Ca²⁺ y Cl⁻, sobre todo en quienes abusan de diuréticos y laxantes; la filtración glomerular suele estar alterada. [[K1 s. 385–386]]</p>
    <p><b>Temperatura:</b> la poca grasa subcutánea y el escalofrío insuficiente predisponen a la hipotermia; además del calentamiento habitual, puede aumentarse la temperatura del quirófano. <b>Posición:</b> al faltar el panículo adiposo, existe predisposición a la lesión de nervios periféricos; se debe colocar al paciente con cuidado y acolchar los puntos de apoyo. <b>Fármacos:</b> la concentración de proteínas plasmáticas es baja y la fracción libre del fármaco es mayor; la dosis se ajusta en función de esta fracción y del peso. La disminución de la TMB y el deterioro de la función renal pueden reducir el aclaramiento; la hipopotasemia y la hipocalcemia pueden prolongar el bloqueo neuromuscular. [[K1 s. 386]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: el cambio en el equilibrio entre insulina y glucagón, el agotamiento del glucógeno en 48 h, la β-oxidación y la producción de cetonas, los sustratos de la gluconeogénesis, la concentración de cetonas de 7 mmol/L, la reserva de grasa de 40–60 días, la muerte por neumonía, la carga de hidratos de carbono, las alteraciones electrolíticas del síndrome de realimentación y el umbral de 5 días, los problemas anestésicos de la anorexia. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz78-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz78-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz78-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d78-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique los cambios metabólicos que se producen en el ayuno. En un paciente que lleva una semana sin poder alimentarse por vía oral se va a iniciar la nutrición enteral tras una laparotomía urgente: ¿a qué debe prestar atención?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Imposibilidad de ingerir o absorber las calorías que mantienen la función normal; vida a expensas de las reservas internas. [[K1 s. 384]]</li>
    <li><b>Hormonas.</b> Insulina muy baja, glucagón alto; prioridad a la glucosa (cerebro, eritrocito). [[K1 s. 384]]</li>
    <li><b>Primeras 24–48 h.</b> Glucogenólisis (la reserva se agota en 48 h), lipólisis, β-oxidación (la mayor parte de la energía), acetil-CoA → cetonas. [[K1 s. 384]]</li>
    <li><b>Días y semanas.</b> La gluconeogénesis (glicerol, lactato, aminoácidos) aumenta y después disminuye con la adaptación a las cetonas; cetonas hasta 7 mmol/L, baja la TMB; el cerebro necesita 100–120 g/día de glucosa (libro; disminuye en el ayuno prolongado, Nota del Atlas). [[K1 s. 384]]</li>
    <li><b>Final.</b> Grasa 40–60 días; después, degradación muscular; neumonía cuando se ha perdido la mitad de la masa muscular. [[K1 s. 384–385]]</li>
    <li><b>Caso.</b> Ayuno ≥5 días: riesgo de síndrome de realimentación. Oleada de insulina → bajan fosfato, K⁺, Mg²⁺; retención de Na⁺ y agua → insuficiencia ventricular izquierda; aumento del CR → debe aumentar la V̇A. [[K1 s. 385]]</li>
    <li><b>Tratamiento.</b> Iniciar la nutrición lentamente, corregir los electrolitos de forma agresiva. [[K1 s. 385]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda comenzar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un eje horizontal de tiempo (horas → días → semanas); sobre él trace las curvas de glucógeno (cero a las 48 h), gluconeogénesis (sube y baja), cetonas (hasta 7 mmol/L) y reserva de grasa (se agota a los 40–60 días). Debajo escriba insulina ↓ / glucagón ↑. [[K1 s. 384–385]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué dependen el cerebro y el eritrocito de la glucosa? ¿Por qué aumentan las cetonas? ¿Por qué se muere de neumonía en el ayuno? ¿Por qué la carga de hidratos de carbono no aumenta la aspiración? ¿Por qué se produce insuficiencia respiratoria en la realimentación? ¿Cómo realiza la inducción en un paciente anoréxico? Todas las respuestas están en los apartados anteriores. [[K1 s. 384–386]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el ayuno la concentración de insulina desciende de forma marcada y el glucagón aumenta; el objetivo es mantener la glucosa plasmática para el cerebro y los eritrocitos. [[K1 s. 384]]</li>
    <li>En las primeras 48 h se agota el glucógeno; la lipólisis y la β-oxidación aportan la mayor parte de la energía y el acetil-CoA se convierte en cuerpos cetónicos. [[K1 s. 384]]</li>
    <li>Durante días aumenta la gluconeogénesis (glicerol, lactato, aminoácidos); durante semanas, adaptación a las cetonas, cetonas ≤7 mmol/L, baja la TMB. [[K1 s. 384]]</li>
    <li>En un varón de 70 kg la grasa dura 40–60 días; después se degrada el músculo y, cuando se ha perdido la mitad de la masa muscular, la neumonía causa la muerte. En el ayuno grave disminuyen el movimiento y la actividad simpática. [[K1 s. 384–385]]</li>
    <li>Una bebida de hidratos de carbono hasta 2 h antes de la cirugía reduce la resistencia a la insulina y la pérdida muscular, y no aumenta la aspiración. [[K1 s. 385]]</li>
    <li>Síndrome de realimentación (ayuno ≥5 días): oleada de insulina → hipofosfatemia, hipopotasemia, hipomagnesemia, retención de líquidos, CR alto; alimentar despacio, corregir los electrolitos. [[K1 s. 385]]</li>
    <li>Anorexia: alcalosis, hipotensión–bradicardia, arritmia, estómago lleno, hipotermia, lesión nerviosa, aumento de la fracción libre del fármaco, bloqueo neuromuscular prolongado. [[K1 s. 385–386]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="78"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/77">← Capítulo 77 · Metabolismo</a>
    <a href="#/dersler/fizyoloji/79">Siguiente: Capítulo 79 · Respuesta al estrés →</a>
  </nav>
</section>`,
};
