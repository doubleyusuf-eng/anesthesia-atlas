/* Fizyoloji Bölüm 62 · Tükürük, özofagus ve yutma (K1 İngilizce baskı s. 279–282).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz62-1'] = {
  no: 1, kok: 'La saliva y su producción:', kagit: 'Paper A · fisiología, Capítulo 62', kaynak: '[[K1 s. 279]]',
  onermeler: [
    { t: 'Un adulto secreta 500–1000 mL de saliva al día.', d: true, n: 'Verdadero. Las glándulas parótida, submandibular y sublingual la producen; el 98% de la saliva es agua. [[K1 s. 279]]' },
    { t: 'La saliva es hipertónica respecto al plasma y su concentración de Na⁺ es mayor que la plasmática.', d: false, n: 'Falso. La saliva es hipotónica: su concentración de Na⁺ es menor que la plasmática y la de K⁺ es mayor. [[K1 s. 279]]' },
    { t: 'La α-amilasa salival actúa mejor a pH 7 y puede digerir hasta el 75% del almidón antes de desnaturalizarse por el ácido gástrico.', d: true, n: 'Verdadero. Es la misma enzima que la amilasa pancreática. [[K1 s. 279]]' },
    { t: 'Con un flujo alto, aumenta la proporción de K⁺ y Cl⁻ en la saliva.', d: false, n: 'Falso. Con flujo alto la saliva es rica en Na⁺ y HCO₃⁻; la proporción de K⁺ y Cl⁻ aumenta con flujo bajo. [[K1 s. 279]]' },
    { t: 'La aldosterona aumenta la reabsorción de Na⁺ y la secreción de K⁺ en los conductos salivales.', d: true, n: 'Verdadero. Su efecto es similar al que tiene en el riñón. [[K1 s. 279]]' },
  ],
};
VERI.sorular['fiz62-2'] = {
  no: 2, kok: 'Inervación de las glándulas salivales y deglución:', kagit: 'Paper A · fisiología, Capítulo 62', kaynak: '[[K1 s. 279–280]]',
  onermeler: [
    { t: 'Las fibras parasimpáticas de la parótida proceden del nervio facial (VII) y hacen sinapsis en el ganglio submandibular.', d: false, n: 'Falso. Las fibras parasimpáticas de la parótida proceden del nervio glosofaríngeo (IX) y hacen sinapsis en el ganglio ótico; el VII y el ganglio submandibular son la vía de las glándulas submandibular y sublingual. [[K1 s. 280]]' },
    { t: 'La estimulación simpática produce un aumento breve de saliva, sobre todo mucosa y rica en amilasa, seguido de una disminución de la secreción.', d: true, n: 'Verdadero. Se debe a la vasoconstricción y a la contracción de las células mioepiteliales. [[K1 s. 280]]' },
    { t: 'La fase oral es la única fase voluntaria de la deglución.', d: true, n: 'Verdadero. Las fases faríngea y esofágica son involuntarias. [[K1 s. 280]]' },
    { t: 'Los músculos laríngeos que aducen las cuerdas vocales durante la deglución están inervados por el nervio laríngeo superior.', d: false, n: 'Falso. Los músculos cricoaritenoideo lateral, aritenoideo oblicuo y transverso y ariepiglótico están inervados por el nervio laríngeo recurrente. [[K1 s. 280]]' },
    { t: 'La onda peristáltica primaria comienza cuando el bolo distiende la pared esofágica.', d: false, n: 'Falso. La onda primaria la inicia el centro de la deglución del bulbo raquídeo durante la deglución y avanza hasta el EEI sea cual sea la posición del bolo; la onda que comienza por distensión es la secundaria. [[K1 s. 280]]' },
  ],
};
VERI.sorular['fiz62-3'] = {
  no: 3, kok: 'Esfínter esofágico inferior (EEI) y aspiración:', kagit: 'Paper A · fisiología, Capítulo 62', kaynak: '[[K1 s. 281]]',
  onermeler: [
    { t: 'La presión de barrera es la diferencia entre la presión del EEI y la presión intragástrica.', d: true, n: 'Verdadero. La presión del EEI es normalmente de 20–30 mmHg y la intragástrica de 5–10 mmHg. [[K1 s. 281]]' },
    { t: 'La succinilcolina reduce el tono del EEI.', d: false, n: 'Falso. La succinilcolina, la metoclopramida y los anticolinesterásicos (neostigmina, edrofonio) aumentan el tono del EEI. [[K1 s. 281]]' },
    { t: 'Los relajantes musculares no despolarizantes no tienen un efecto significativo sobre el tono del EEI.', d: true, n: 'Verdadero. [[K1 s. 281]]' },
    { t: 'La aspiración de más de 25 mL de líquido gástrico con pH inferior a 2,5 se considera suficiente para causar una neumonitis grave.', d: true, n: 'Verdadero. Esta neumonitis asociada a la anestesia general es el síndrome de Mendelson. [[K1 s. 281]]' },
    { t: 'La hernia de hiato reduce la presión de barrera en parte porque se pierde el ángulo agudo que forma el esófago al atravesar el diafragma.', d: true, n: 'Verdadero. El otro mecanismo: como el EEI ya no está a la altura del hiato diafragmático, el diafragma deja de ayudar a su contracción. [[K1 s. 281]]' },
  ],
};

const D62_NAV = [
  ['d62-tukuruk', 'Funciones de la saliva'], ['d62-uretim', 'Producción de saliva'], ['d62-sinir', 'Inervación de las glándulas'],
  ['d62-yutma', 'Fases oral y faríngea'], ['d62-ozofagus', 'Esófago y peristaltismo'], ['d62-bariyer', 'Presión de barrera y reflujo'],
  ['d62-aspirasyon', 'Aspiración'],
  ['d62-p1', 'Part I'], ['d62-p2', 'Part II'], ['d62-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/62'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 5 · Capítulo 62', baslik: 'Saliva, esófago y deglución',
  lede: 'La saliva lubrica el bolo e inicia la digestión; la deglución lo conduce al esófago cerrando la vía aérea; y el esfínter esofágico inferior impide que el contenido gástrico refluya. En anestesia, la alteración de estos tres mecanismos supone aspiración. [[K1 s. 279–281]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D62_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d62-tukuruk">
  <h2>Composición y funciones de la saliva</h2>
  <p class="intro">Se secretan 500–1000 mL de saliva al día; el 98% es agua y cada componente del 2% restante cumple una función. [[K1 s. 279]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del componente a la función</h3></div>
    <div data-viz="f62_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Mucina → lubricación.</b> La propiedad lubricante de la saliva se debe sobre todo a la mucina; protege la mucosa de la faringe y del esófago durante el paso del bolo. Toque un componente. [[K1 s. 279]]</p>
    <p class="viz-foot">Mapa esquemático de correspondencias.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La secreción la producen las glándulas parótida, submandibular y sublingual; el estímulo es pensar en comida, su olor, su sabor y su presencia en la boca o en el estómago. La saliva es <b>hipotónica</b>: la concentración de Na⁺ es menor que en el plasma y la de K⁺ es mayor. El pH en reposo es 7,0 y sube a 8,0 cuando aumenta la secreción de HCO₃⁻. [[K1 s. 279]]</p>
    <p><b>Digestión.</b> La α-amilasa es la misma enzima que la amilasa pancreática: degrada polímeros de carbohidratos, actúa mejor a pH 7, el de la saliva, y digiere hasta el 75% del almidón antes de desnaturalizarse en el ácido gástrico. La lipasa lingual inicia la digestión de los triglicéridos; la lipasa pancreática es inmadura en el recién nacido, que digiere mal la grasa de la leche, y por eso la lipasa lingual es importante en él. La haptocorrina se une a la vitamina B₁₂ y la protege del pH bajo del estómago. [[K1 s. 279]]</p>
    <p><b>Neutralización del ácido.</b> La saliva rica en HCO₃⁻ diluye y neutraliza el ácido gástrico que refluye al esófago o llega a la boca con el vómito; justo antes de vomitar la secreción aumenta de forma notable y protege el esmalte dental. <b>Acción antibacteriana:</b> a pesar del tiocianato, la lisozima, la lactoferrina y la IgA, hay poca evidencia de un efecto bacteriostático significativo en el ser humano. [[K1 s. 279]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-uretim">
  <h2>Producción de saliva: ácino y conducto</h2>
  <p class="intro">La saliva se forma en dos fases: el ácino produce una secreción primaria isotónica, próxima al plasma; el conducto la convierte en una secreción secundaria hipotónica. [[K1 s. 279]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Intercambio de iones a lo largo del conducto y flujo salival</h3></div>
    <div data-viz="f62_kanal"></div>
    <p class="viz-cap" aria-live="polite"><b>Flujo bajo.</b> El conducto reabsorbe Na⁺ y Cl⁻ y secreta K⁺ y HCO₃⁻; en la saliva que llega a la boca la proporción de K⁺ y Cl⁻ es alta. Aumente el flujo o active la aldosterona. [[K1 s. 279]]</p>
    <p class="viz-foot">Modelo: los niveles de iones son cualitativos; el libro no da concentraciones para la saliva.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las glándulas constan de ácinos y conductos rodeados de células mioepiteliales contráctiles. Las células acinares transportan electrolitos de forma activa y el agua los sigue de forma pasiva. En el conducto la reabsorción es más rápida que la secreción, por lo que la saliva se vuelve hipotónica a medida que avanza. Cuando el flujo aumenta, la saliva se enriquece en Na⁺ y HCO₃⁻. La aldosterona, igual que en el riñón, aumenta la reabsorción de Na⁺ y la secreción de K⁺. [[K1 s. 279]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-sinir">
  <h2>Inervación de las glándulas salivales</h2>
  <p class="intro">La unidad secretora básica es el ácino; los ácinos de las tres glándulas reciben fibras parasimpáticas y simpáticas, y cada sistema induce la secreción de un tipo distinto de saliva. [[K1 s. 279–280]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vías parasimpáticas y secreción salival inducida por cada sistema</h3></div>
    <div data-viz="f62_sinir"></div>
    <p class="viz-cap" aria-live="polite"><b>Parasimpático · parótida.</b> Nervio glosofaríngeo (IX); las fibras preganglionares hacen sinapsis en el ganglio ótico. Seleccione una glándula o la estimulación simpática. [[K1 s. 280]]</p>
    <p class="viz-foot">Mapa esquemático de las vías; las posiciones anatómicas y la curva de secreción son representativas.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Estimulación parasimpática</th><th>Estimulación simpática</th></tr></thead>
    <tbody>
      <tr><td><b>Vasos del ácino</b></td><td>Vasodilatación</td><td>Vasoconstricción</td></tr>
      <tr><td><b>Mioepitelio</b></td><td colspan="2">Contracción (en ambas)</td></tr>
      <tr><td><b>Saliva</b></td><td>Sobre todo serosa, rica en electrolitos</td><td>Secreción breve, sobre todo mucosa y rica en amilasa; después la secreción disminuye</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 280]]</p>
</section>

<section class="wrap blk ders-sec" id="d62-yutma">
  <h2>Deglución: fases oral y faríngea</h2>
  <p class="intro">El reflejo de la deglución lo controla el centro de la deglución del bulbo raquídeo: mientras el bolo pasa de la boca al esófago por la faringe, la laringe se cierra y se evita la aspiración pulmonar. [[K1 s. 280]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El recorrido del bolo, paso a paso</h3></div>
    <div data-viz="f62_yutma"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Fase oral (voluntaria).</b> La lengua empuja el bolo contra el paladar duro; la sensibilidad del paladar se transmite al bulbo e inicia las fases involuntarias (el libro habla del nervio glosofaríngeo; vea la nota más abajo). Pulse «Siguiente». [[K1 s. 280]]</p>
    <p class="viz-foot">Corte sagital esquemático; la barra de apnea muestra el intervalo de 1–2 s y la duración de los pasos es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La deglución tiene tres fases y solo la oral es voluntaria. En la fase faríngea, el bulbo primero cierra la nasofaringe con el paladar blando, aduce las cuerdas vocales (músculos cricoaritenoideo lateral, aritenoideo oblicuo y transverso) y después los pliegues ariepiglóticos (músculos ariepiglóticos); todos estos músculos laríngeos están inervados por el <b>nervio laríngeo recurrente</b>. Los músculos digástrico y estilohioideo elevan el hioides, la laringe se desplaza hacia arriba y adelante, y la epiglotis desciende y desvía el bolo de la laringe hacia la faringe posterior. [[K1 s. 280]]</p>
    <p>Los constrictores faríngeos superior y medio empujan el bolo hacia abajo; el constrictor inferior, normalmente cerrado (<b>cricofaríngeo</b>, esfínter esofágico superior), se relaja y deja paso. La laringe se cierra con las cuerdas vocales verdaderas y falsas y queda cubierta por la epiglotis, y no se abre hasta que pasa el bolo: durante esta fase no se puede respirar y el centro respiratorio induce una <b>apnea</b> de 1–2 s. [[K1 s. 280]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La sensibilidad general del paladar duro no la transporta el nervio glosofaríngeo, sino la rama maxilar del trigémino (V2; nervios palatino mayor y nasopalatino). La fase faríngea la inicia sobre todo el contacto del bolo con la orofaringe y la base de la lengua; la sensibilidad de esta zona la transporta el nervio glosofaríngeo.</div>
</section>

<section class="wrap blk ders-sec" id="d62-ozofagus">
  <h2>Esófago y fase esofágica</h2>
  <p class="intro">El esófago es un tubo muscular que lleva el alimento de la faringe al estómago: cuando entra el bolo, el esfínter superior se cierra, el EEI se relaja en parte y el peristaltismo empuja el bolo hacia abajo. [[K1 s. 280–281]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Onda peristáltica primaria y secundaria</h3></div>
    <div data-viz="f62_peristalsis"></div>
    <p class="viz-cap" aria-live="polite"><b>Onda primaria.</b> La inicia el centro de la deglución; la onda avanza desde el comienzo del esófago hasta el EEI, esté donde esté el bolo. Pulse «Tragar» o seleccione la onda secundaria. [[K1 s. 280]]</p>
    <p class="viz-foot">Esquemático; la velocidad de la onda y las proporciones del tubo son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La fase esofágica también es involuntaria. El sistema nervioso entérico propaga ambos tipos de onda; la <b>onda secundaria</b> la inicia la distensión de la pared esofágica por el bolo. Cuando la onda llega al EEI, el esfínter ya está completamente relajado; al pasar el bolo, el músculo liso del EEI se contrae y evita el reflujo. [[K1 s. 280]]</p>
    <p>El tercio superior tiene músculo esquelético (estriado) y los dos tercios inferiores, músculo liso; aun así, el peristaltismo avanza sin interrupción a lo largo de todo el esófago. La presión en reposo del esfínter esofágico superior es alta (hasta 100 mmHg). [[K1 s. 281]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La transición muscular no es brusca: el tercio medio es una mezcla de músculo estriado y liso, y el músculo liso puro solo está en el tercio inferior.</div>
</section>

<section class="wrap blk ders-sec" id="d62-bariyer">
  <h2>Presión de barrera y reflujo gastroesofágico</h2>
  <p class="intro">La principal barrera contra el reflujo es la <b>presión de barrera</b>: la presión del EEI (normalmente 20–30 mmHg) menos la presión intragástrica (normalmente 5–10 mmHg). [[K1 s. 281]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué reduce la presión de barrera?</h3></div>
    <div data-viz="f62_bariyer"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> El EEI se forma por la contracción tónica del músculo liso de los 2–4 cm distales del esófago a su paso por el hiato diafragmático. La contracción del diafragma refuerza la del EEI y el ángulo de entrada agudo también reduce el reflujo. Seleccione una situación o un fármaco. [[K1 s. 281]]</p>
    <p class="viz-foot">Modelo: los intervalos normales proceden del libro; el efecto de cada situación sobre la presión es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La presión de barrera disminuye en cuatro situaciones. <b>Deglución:</b> el EEI se relaja al llegar la onda. <b>Embarazo:</b> la progesterona reduce el tono del EEI y el útero gestante aumenta la presión intraabdominal. <b>Hernia de hiato:</b> el EEI deja de estar a la altura de la abertura diafragmática, se pierde la ayuda del diafragma y desaparece el ángulo agudo. <b>Fármacos:</b> véase la tabla. [[K1 s. 281]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Reducen el tono del EEI</th><th>Lo aumentan</th><th>Sin efecto significativo</th></tr></thead>
    <tbody><tr><td>Alcohol, anestésicos volátiles, propofol, tiopental, opioides, atropina, glicopirrolato</td><td>Metoclopramida, succinilcolina, anticolinesterásicos (neostigmina, edrofonio)</td><td>Relajantes musculares no despolarizantes</td></tr></tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p><b>Importancia clínica: enfermedad por reflujo gastroesofágico.</b> El ácido gástrico entra en el esófago, daña la mucosa y produce dolor retroesternal. Sus causas son el aumento de la presión intraabdominal (obesidad, útero gestante, abdomen agudo), la presión de barrera baja y la hernia de hiato. [[K1 s. 281]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-aspirasyon">
  <h2>Importancia clínica: neumonía por aspiración y síndrome de Mendelson</h2>
  <p class="intro">La neumonía por aspiración es la entrada de material extraño (con frecuencia vómito, alimento, líquido o secreciones orales y nasales) en el árbol traqueobronquial, con infección e inflamación pulmonar. [[K1 s. 280–281]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Umbral de Mendelson y medidas preventivas</h3></div>
    <div data-viz="f62_aspirasyon"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin medidas.</b> Si el líquido gástrico aspirado supera los 25 mL y su pH es inferior a 2,5, se considera suficiente para una neumonitis grave. Active las medidas una a una. [[K1 s. 281]]</p>
    <p class="viz-foot">Modelo: solo los umbrales de 25 mL y pH 2,5 proceden del libro; cuánto desplaza cada medida el punto es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Causas.</b> Disminución del nivel de conciencia que suprime el reflejo tusígeno (intoxicación alcohólica, sobredosis de fármacos, anestesia general); enfermedades del esófago (reflujo gastroesofágico, estenosis, fístula traqueoesofágica); trastornos de la deglución: debilidad generalizada de los músculos faríngeos (miastenia grave, enfermedad de la motoneurona, síndrome de Guillain–Barré, polineuropatía del enfermo crítico) o lesión del centro de la deglución o de sus conexiones (esclerosis múltiple, ictus). [[K1 s. 280–281]]</p>
    <p>El <b>síndrome de Mendelson</b> es la neumonitis causada por la aspiración de contenido gástrico asociada a la anestesia general. En el paciente de alto riesgo la prevención es multifactorial: ayuno preoperatorio; sonda nasogástrica con drenaje libre en la obstrucción intestinal, aspirada antes de la inducción; neutralización del ácido con un antagonista de los receptores H₂ (p. ej., ranitidina) o con un antiácido sin partículas (p. ej., citrato de sodio); inducción de secuencia rápida con presión cricoidea; inducción en posición semisentada. [[K1 s. 281]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La ranitidina se retiró del mercado en muchos países en 2020 por la presencia de NDMA como impureza; hoy se usa en su lugar otro antagonista H₂, como la famotidina.</div>
</section>

<section class="wrap blk ders-sec" id="d62-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: el volumen, la composición y la tonicidad de la saliva, la función de las enzimas, el efecto del flujo sobre la composición, las vías parasimpáticas de las glándulas, las fases de la deglución y el nervio de los músculos laríngeos, el peristaltismo primario y secundario, la presión de barrera y los fármacos que modifican el tono del EEI, y el umbral de Mendelson. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz62-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz62-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz62-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d62-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué impide normalmente que el contenido gástrico pase al esófago y al pulmón? ¿Cómo altera la anestesia esta protección y cómo evitaría usted el reflujo y la aspiración?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>EEI.</b> Contracción tónica de los 2–4 cm distales de músculo liso, en el hiato diafragmático; ayuda del diafragma y ángulo de entrada agudo. [[K1 s. 281]]</li>
    <li><b>Presión de barrera.</b> EEI (20–30 mmHg) − intragástrica (5–10 mmHg). La reducen: deglución, embarazo, hernia de hiato, fármacos. [[K1 s. 281]]</li>
    <li><b>Fármacos.</b> Reducen: alcohol, volátiles, propofol, tiopental, opioides, atropina, glicopirrolato. Aumentan: metoclopramida, succinilcolina, neostigmina. Los no despolarizantes no tienen efecto. [[K1 s. 281]]</li>
    <li><b>Protección de la vía aérea.</b> En la fase faríngea, aducción de las cuerdas vocales y de los pliegues ariepiglóticos (nervio laríngeo recurrente), epiglotis, apnea de 1–2 s; al disminuir la conciencia se suprime el reflejo tusígeno. [[K1 s. 280–281]]</li>
    <li><b>Síndrome de Mendelson.</b> Aspiración de contenido gástrico asociada a la anestesia general; > 25 mL, pH < 2,5: neumonitis grave. [[K1 s. 281]]</li>
    <li><b>Prevención.</b> Ayuno; sonda nasogástrica en la obstrucción y aspiración antes de la inducción; antagonista H₂, citrato de sodio; inducción de secuencia rápida con presión cricoidea; posición semisentada. [[K1 s. 281]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje el estómago y el esófago a su paso por el diafragma; escriba «20–30 mmHg» en el EEI y «5–10 mmHg» en el estómago, y señale la diferencia como «presión de barrera». Al lado, dibuje la hernia de hiato mostrando que el EEI asciende por encima del diafragma y que desaparece el ángulo agudo. [[K1 s. 281]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué aumenta el reflujo en la gestante? ¿La succinilcolina aumenta el reflujo? ¿Por qué no podemos respirar mientras tragamos? ¿Por qué es hipotónica la saliva? ¿Por qué es importante la lipasa lingual en el recién nacido? Todas las respuestas están en los apartados anteriores. [[K1 s. 279–281]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Saliva: 500–1000 mL al día, 98% agua, hipotónica (Na⁺ bajo, K⁺ alto), pH 7,0–8,0; funciones: lubricación, digestión, neutralización del ácido. [[K1 s. 279]]</li>
    <li>El ácino produce una secreción primaria isotónica; el conducto absorbe Na⁺/Cl⁻ y aporta K⁺/HCO₃⁻. Con flujo alto, la saliva es rica en Na⁺ y HCO₃⁻ y con flujo bajo, en K⁺ y Cl⁻; la aldosterona retiene Na⁺ y elimina K⁺. [[K1 s. 279]]</li>
    <li>Parasimpático: saliva serosa abundante; parótida IX → ganglio ótico, submandibular y sublingual VII → ganglio submandibular → nervio lingual. Simpático: aumento breve de saliva mucosa con amilasa, después disminución. [[K1 s. 280]]</li>
    <li>Deglución: oral (voluntaria), faríngea y esofágica (involuntarias); la laringe se cierra, apnea de 1–2 s; el nervio laríngeo recurrente inerva los aductores laríngeos. [[K1 s. 280]]</li>
    <li>La onda primaria parte del centro de la deglución y la secundaria de la distensión de la pared; esfínter superior hasta 100 mmHg, EEI en los 2–4 cm distales. [[K1 s. 280–281]]</li>
    <li>Presión de barrera = EEI (20–30) − intragástrica (5–10 mmHg); la reducen la deglución, el embarazo, la hernia de hiato y muchos anestésicos; la aumentan succinilcolina, metoclopramida y neostigmina. [[K1 s. 281]]</li>
    <li>Mendelson: líquido gástrico > 25 mL y pH < 2,5; prevención con ayuno, sonda nasogástrica, antagonista H₂ y citrato de sodio, inducción de secuencia rápida con presión cricoidea y posición semisentada. [[K1 s. 281]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="62"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/61">← Capítulo 61 · Ojo y presión intraocular</a>
    <a href="#/dersler/fizyoloji/63">Siguiente: Capítulo 63 · Estómago y vómito →</a>
  </nav>
</section>`,
};
