/* Fizyoloji Bölüm 61 · Göz ve göz içi basınç (K1 İngilizce baskı s. 276–278).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz61-1'] = {
  no: 1, kok: 'Sobre la estructura del globo ocular y la retina:', kagit: 'Paper A · fisiología, Capítulo 61', kaynak: '[[K1 s. 276–277]]',
  onermeler: [
    { t: 'La coroides es la capa externa fibrosa y densa del globo ocular.', d: false, n: 'Falso. La capa externa fibrosa es la esclera; la coroides es la capa vascular media que nutre la esclera y la retina. [[K1 s. 276]]' },
    { t: 'Los bastones son los fotorreceptores más numerosos y no distinguen las distintas longitudes de onda de la luz.', d: true, n: 'Verdadero. Los bastones son muy sensibles a la luz y actúan sobre todo con poca luz; el color lo perciben los conos. [[K1 s. 276]]' },
    { t: 'La cámara posterior es el espacio situado detrás del cristalino y contiene humor vítreo.', d: false, n: 'Falso. La cámara posterior es el espacio triangular entre el iris, el cristalino y el cuerpo ciliar y contiene humor acuoso; detrás del cristalino está la cámara vítrea. [[K1 s. 276]]' },
    { t: 'La fóvea es una pequeña depresión con alta densidad de conos y proporciona la agudeza visual necesaria para tareas como la lectura.', d: true, n: 'Verdadero. [[K1 s. 276]]' },
    { t: 'Sobre el disco óptico solo hay conos; por eso el disco óptico es el punto de mayor agudeza visual.', d: false, n: 'Falso. En el disco óptico no hay ni bastones ni conos; esto forma el punto ciego fisiológico. [[K1 s. 277]]' },
  ],
};
VERI.sorular['fiz61-2'] = {
  no: 2, kok: 'Sobre la irrigación y la inervación del ojo:', kagit: 'Paper A · fisiología, Capítulo 61', kaynak: '[[K1 s. 276–277]]',
  onermeler: [
    { t: 'La sangre arterial del globo ocular procede de una única fuente, la arteria oftálmica.', d: true, n: 'Verdadero. Sus ramas son la arteria central de la retina, las arterias ciliares anteriores y la arteria ciliar posterior. [[K1 s. 276–277]]' },
    { t: 'La sensibilidad corneal se transmite por la rama lagrimal de la división oftálmica del trigémino.', d: false, n: 'Falso. La rama lagrimal inerva la conjuntiva; la córnea, la esclera, el iris y el cuerpo ciliar los inerva la rama nasociliar. [[K1 s. 277]]' },
    { t: 'Las fibras parasimpáticas posganglionares van desde el ganglio ciliar, por el nervio ciliar corto, hasta el esfínter de la pupila y el músculo ciliar.', d: true, n: 'Verdadero. El resultado es miosis y acomodación; las neuronas preganglionares salen del núcleo de Edinger–Westphal. [[K1 s. 277]]' },
    { t: 'Las neuronas simpáticas preganglionares hacen sinapsis en el ganglio ciliar.', d: false, n: 'Falso. Salen de la raíz T1 y hacen sinapsis en el ganglio cervical superior; las fibras posganglionares ascienden sobre la arteria carótida interna. [[K1 s. 277]]' },
    { t: 'El músculo oblicuo superior está inervado por el nervio troclear y el músculo recto lateral por el nervio abducens.', d: true, n: 'Verdadero. Los demás músculos extraoculares (rectos superior, inferior y medial, y oblicuo inferior) están inervados por el nervio oculomotor. [[K1 s. 277]]' },
  ],
};
VERI.sorular['fiz61-3'] = {
  no: 3, kok: 'Sobre la presión intraocular (PIO) y la anestesia:', kagit: 'Paper A · fisiología, Capítulo 61', kaynak: '[[K1 s. 277–278]]',
  onermeler: [
    { t: 'Alrededor del 80% del humor acuoso se forma por ultrafiltración del plasma y el 20% por transporte activo de Na⁺.', d: false, n: 'Falso. Las proporciones son inversas: 80% por transporte activo de Na⁺ dependiente de la Na⁺/K⁺-ATPasa y 20% por ultrafiltración. [[K1 s. 277]]' },
    { t: 'La reabsorción del humor acuoso se relaciona directamente con la diferencia entre la PIO y la presión venosa epiescleral.', d: true, n: 'Verdadero. El canal de Schlemm desemboca directamente en las venas epiesclerales. [[K1 s. 278]]' },
    { t: 'La tos, el pujo y el vómito pueden aumentar la PIO en 30–40 mmHg.', d: true, n: 'Verdadero. El aumento de la presión venosa reduce el drenaje del humor acuoso; la extubación profunda o el cambio del TET por una ML pueden reducir el riesgo de tos. [[K1 s. 278]]' },
    { t: 'La hipercapnia reduce la PIO mediante vasoconstricción coroidea.', d: false, n: 'Falso. La hipercapnia produce vasodilatación coroidea y aumenta ligeramente la PIO. [[K1 s. 278]]' },
    { t: 'La succinilcolina puede aumentar la PIO en un máximo de 10 mmHg durante 5–10 min.', d: true, n: 'Verdadero. Se desconoce el mecanismo; en un paciente que no ha guardado ayuno y presenta una lesión ocular penetrante, el rocuronio puede ser la mejor opción para la inducción de secuencia rápida. [[K1 s. 278]]' },
  ],
};

const D61_NAV = [
  ['d61-kure', 'Globo ocular'], ['d61-retina', 'Retina y disco óptico'], ['d61-sinir', 'Irrigación y nervios'], ['d61-horner', 'Bloqueo del ganglio estrellado y Horner'],
  ['d61-gib', 'PIO y humor acuoso'], ['d61-penetran', 'Lesión ocular penetrante'],
  ['d61-p1', 'Part I'], ['d61-p2', 'Part II'], ['d61-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/61'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Capítulo 61', baslik: 'El ojo y la presión intraocular',
  lede: 'El globo ocular es una esfera con tres capas y tres cámaras; la presión en su interior depende sobre todo del equilibrio entre producción y drenaje del humor acuoso. La tarea del anestesista, ante una lesión ocular abierta, es evitar que esa presión aumente bruscamente. [[K1 s. 276–278]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D61_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d61-kure">
  <h2>El globo ocular: tres capas, tres cámaras, dos líquidos</h2>
  <p class="intro">El globo ocular es aproximadamente esférico: por fuera la esclera, en medio la coroides y por dentro la retina; su interior se divide en tres cámaras que contienen dos líquidos distintos. [[K1 s. 276]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corte del globo ocular</h3></div>
    <div data-viz="f61_kure"></div>
    <p class="viz-cap" aria-live="polite"><b>Esclera.</b> Capa externa fibrosa y densa; da estructura y protección al ojo. Tiene dos aberturas: delante para la córnea y detrás para el nervio óptico. Toque una parte. [[K1 s. 276]]</p>
    <p class="viz-foot">Corte esquemático; las proporciones son representativas.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Cámara</th><th>Límites</th><th>Contenido</th></tr></thead>
    <tbody>
      <tr><td><b>Cámara anterior</b></td><td>Entre la córnea y el iris</td><td rowspan="2"><b>Humor acuoso:</b> solución acuosa, ópticamente transparente, formada por agua y electrolitos y semejante al líquido extracelular</td></tr>
      <tr><td><b>Cámara posterior</b></td><td>Espacio triangular entre el iris, el cristalino y el cuerpo ciliar</td></tr>
      <tr><td><b>Cámara vítrea</b></td><td>Detrás del cristalino</td><td><b>Humor vítreo:</b> gel transparente formado por una red tridimensional de colágeno, ácido hialurónico y agua</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 276]]</p>
</section>

<section class="wrap blk ders-sec" id="d61-retina">
  <h2>Retina, fóvea y disco óptico</h2>
  <p class="intro">La retina tiene dos tipos de fotorreceptores: los bastones permiten ver con poca luz y los conos permiten ver con luz intensa y distinguir los colores; las células ganglionares llevan la señal al cerebro. [[K1 s. 276]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Nivel de luz: ¿qué receptor actúa?</h3></div>
    <div data-viz="f61_retina"></div>
    <p class="viz-cap" aria-live="polite"><b>Luz intensa.</b> Actúan los conos: los conos rojos, verdes y azules forman juntos la percepción del color. Reduzca el nivel de luz. [[K1 s. 276]]</p>
    <p class="viz-foot">Modelo: los niveles de actividad son cualitativos; el libro no da cifras.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los bastones son los fotorreceptores más numerosos y extremadamente sensibles a la luz, pero no distinguen longitudes de onda. Los axones de las células ganglionares forman el nervio óptico (II par craneal); tras la sinapsis en el núcleo geniculado lateral, la información visual llega al lóbulo occipital. [[K1 s. 276]]</p>
    <p>La <b>fóvea</b> es una pequeña depresión rica en conos y da la agudeza necesaria para tareas como la lectura. El <b>disco óptico</b> es la cabeza del nervio óptico: los axones ganglionares abandonan aquí la retina; en la fundoscopia se ve como un disco naranja pálido. Como no tiene bastones ni conos, en el campo visual de cada ojo hay un pequeño hueco, el <b>punto ciego</b> fisiológico; no lo notamos porque el cerebro «rellena» el hueco con los colores y patrones circundantes. [[K1 s. 276–277]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-sinir">
  <h2>Irrigación y nervios</h2>
  <p class="intro">La sangre del globo ocular procede de una sola fuente, la arteria oftálmica; además del nervio óptico, que transmite la información visual, hay otras cuatro vías nerviosas: sensitiva, parasimpática, simpática y motora. [[K1 s. 276–277]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vías nerviosas del ojo</h3></div>
    <div data-viz="f61_sinir"></div>
    <p class="viz-cap" aria-live="polite"><b>Sensitiva.</b> Rama oftálmica del nervio trigémino (V1): la rama lagrimal inerva la conjuntiva; la rama nasociliar, la córnea, la esclera, el iris y el cuerpo ciliar. Elija una vía. [[K1 s. 277]]</p>
    <p class="viz-foot">Mapa esquemático de las vías; las posiciones anatómicas son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Sangre.</b> Las ramas de la arteria oftálmica son la arteria central de la retina, las arterias ciliares anteriores y la arteria ciliar posterior; la sangre venosa drena por la vena central de la retina y las venas vorticosas. [[K1 s. 276–277]]</p>
    <p><b>La pupila se regula con dos músculos:</b> las fibras parasimpáticas contraen el esfínter de la pupila y producen miosis; las fibras simpáticas contraen el dilatador de la pupila y producen midriasis. Las fibras parasimpáticas también cambian la forma del cristalino mediante el músculo ciliar (acomodación); las fibras simpáticas llegan además al músculo tarsal superior del párpado superior. [[K1 s. 277]]</p>
    <p><b>Músculos extraoculares:</b> el recto lateral (abducción) funciona con el nervio abducens (VI), el oblicuo superior (intorsión) con el troclear (IV) y los demás (rectos superior, inferior y medial, y oblicuo inferior) con el oculomotor (III). Según el libro, el músculo elevador del párpado superior, principal responsable de elevarlo, está inervado por el nervio facial (VII). [[K1 s. 277]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Esto es un error del libro: el elevador del párpado superior está inervado por el nervio oculomotor (III, rama superior); el nervio facial inerva el orbicular de los ojos, que cierra el párpado. Que la ptosis sea parcial en el síndrome de Horner se debe también a que el elevador permanece intacto gracias al III par.</div>
</section>

<section class="wrap blk ders-sec" id="d61-horner">
  <h2>Importancia clínica: bloqueo del ganglio estrellado y síndrome de Horner</h2>
  <p class="intro">Cuando se bloquea la vía simpática hacia el ojo aparece el síndrome de Horner; en el bloqueo del ganglio estrellado, es el signo que confirma que el bloqueo ha actuado. [[K1 s. 277]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Antes y después del bloqueo</h3></div>
    <div data-viz="f61_horner"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin bloqueo.</b> El tono simpático activa el dilatador de la pupila, el músculo tarsal superior y las glándulas sudoríparas. Pulse «Aplicar bloqueo». [[K1 s. 277]]</p>
    <p class="viz-foot">Media cara esquemática; la magnitud de los signos es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El ganglio estrellado es el conjunto nervioso simpático formado por la unión del ganglio cervical inferior y el primer ganglio torácico; se sitúa justo delante del cuerpo de la vértebra C7. El bloqueo con anestésico local se realiza en el dolor crónico de mediación simpática originado en el brazo, el cuello, la cara y el corazón, o para aliviar los síntomas del síndrome de Raynaud. [[K1 s. 277]]</p>
    <p>Tríada de Horner: <b>miosis</b> (bloqueo del dilatador de la pupila), <b>ptosis parcial</b> (bloqueo del músculo tarsal superior; parcial porque actúa el elevador principal) y <b>anhidrosis</b> (se interrumpe la estimulación simpática de las glándulas sudoríparas). [[K1 s. 277]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-gib">
  <h2>Presión intraocular y humor acuoso</h2>
  <p class="intro">La presión intraocular (PIO) es la presión tisular del contenido del ojo y normalmente mide 10–20 mmHg; como el volumen del vítreo es relativamente constante, la PIO la determina sobre todo el equilibrio entre producción y drenaje del humor acuoso. [[K1 s. 277]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Recorrido del humor acuoso y equilibrio de presión</h3></div>
    <div data-viz="f61_akoz"></div>
    <p class="viz-cap" aria-live="polite"><b>Producción.</b> El cuerpo ciliar secreta el humor acuoso a la cámara posterior: 80% por transporte activo de Na⁺ dependiente de la Na⁺/K⁺-ATPasa, 20% por ultrafiltración del plasma. Modifique la producción y la presión venosa epiescleral. [[K1 s. 277]]</p>
    <p class="viz-foot">Modelo: la PIO se calcula a partir del equilibrio entre la producción y el drenaje, que depende de la diferencia de presión; las cifras son representativas, solo el rango normal de 10–20 mmHg procede del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El humor acuoso pasa de la cámara posterior por el estrecho espacio entre el cristalino y el iris, entra por la pupila en la cámara anterior, circula allí y se filtra por la malla trabecular hacia el canal de Schlemm. El canal desemboca directamente en las venas epiesclerales: la reabsorción es directamente proporcional a la diferencia entre la PIO y la presión venosa. Por eso, cuando sube la presión venosa, disminuye el drenaje y aumenta la PIO. [[K1 s. 277–278]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-penetran">
  <h2>Importancia clínica: lesión ocular penetrante</h2>
  <p class="intro">Un aumento agudo de la PIO puede expulsar el contenido ocular por la abertura traumática; en anestesia, el objetivo es evitar estos aumentos bruscos. [[K1 s. 278]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Qué aumenta la PIO en anestesia y cómo evitarlo</h3></div>
    <div data-viz="f61_artis"></div>
    <p class="viz-cap" aria-live="polite"><b>Laringoscopia.</b> La respuesta simpática puede aumentar la PIO en 10–20 mmHg. Medida: añadir un opioide potente o usar una ML en lugar de la intubación. Elija un evento y una medida. [[K1 s. 278]]</p>
    <p class="viz-foot">Las magnitudes del aumento proceden del libro; la forma de la curva y su duración (salvo en el caso de la succinilcolina) son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La tos, el pujo y el vómito aumentan la presión venosa epiescleral y reducen el drenaje, por lo que pueden elevar la PIO en 30–40 mmHg; durante el despertar, la extubación profunda o el cambio del TET por una ML reducen este riesgo. La cinta de sujeción puede comprimir las venas yugulares; el TET o la ML deben fijarse con esparadrapo, y la posición con la cabeza elevada reduce aún más la presión venosa epiescleral. [[K1 s. 278]]</p>
    <p>La succinilcolina aumenta la PIO, por un mecanismo desconocido, en un máximo de 10 mmHg durante 5–10 min. Estos pacientes a menudo no están en ayunas; en la inducción de secuencia rápida, el rocuronio puede ser la mejor opción. La hipercapnia aumenta ligeramente la PIO por vasodilatación coroidea. Salvo la succinilcolina, lo que aumenta la PIO es lo mismo que aumenta la presión intracraneal (<a href="#/dersler/fizyoloji/49">Capítulo 49</a>). [[K1 s. 278]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: las capas y las cámaras del globo ocular, la diferencia entre bastones y conos, la fóvea y el disco óptico, las ramas de la arteria oftálmica, los nervios sensitivos, autónomos y motores del ojo, la tríada de Horner, el valor normal de la PIO, las proporciones de producción del humor acuoso y su drenaje, y los eventos anestésicos que aumentan la PIO. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz61-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz61-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz61-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d61-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es la presión intraocular y cómo se origina? ¿Qué tendría en cuenta al anestesiar a un paciente que no ha guardado ayuno y presenta una lesión ocular penetrante?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, parecida a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Presión tisular del contenido del ojo; normal 10–20 mmHg. El volumen del vítreo es relativamente constante; la PIO la determina el equilibrio producción–drenaje del humor acuoso. [[K1 s. 277]]</li>
    <li><b>Anatomía.</b> Esclera, coroides, retina; humor acuoso en las cámaras anterior y posterior, gel vítreo en la cámara vítrea. [[K1 s. 276]]</li>
    <li><b>Producción.</b> Cuerpo ciliar: 80% por transporte activo de Na⁺ dependiente de la Na⁺/K⁺-ATPasa, 20% por ultrafiltración; hacia la cámara posterior. [[K1 s. 277]]</li>
    <li><b>Drenaje.</b> Espacio cristalino–iris → pupila → cámara anterior → malla trabecular → canal de Schlemm → venas epiesclerales; la reabsorción es proporcional a la diferencia PIO − presión venosa. [[K1 s. 277–278]]</li>
    <li><b>Aumentos agudos.</b> Laringoscopia +10–20 mmHg; tos, pujo, vómito +30–40 mmHg; succinilcolina ≤ 10 mmHg, 5–10 min; hipercapnia aumento leve. [[K1 s. 278]]</li>
    <li><b>Medidas.</b> Opioide potente o ML; extubación profunda o cambio TET→ML; fijar el tubo con esparadrapo en lugar de cinta; cabeza elevada; rocuronio en la inducción de secuencia rápida. [[K1 s. 278]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje la mitad anterior del globo ocular: córnea, iris, cristalino, cuerpo ciliar; trace las flechas que van de la cámara posterior, por la pupila, a la cámara anterior y de allí a la malla trabecular del ángulo y al canal de Schlemm, y muestre que el canal desemboca en la vena epiescleral. En la producción escriba «80% activo / 20% ultrafiltración». [[K1 s. 276–278]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la presión venosa aumenta la PIO? ¿Succinilcolina o rocuronio? ¿Por qué la ptosis es parcial en el síndrome de Horner? ¿Por qué existe el punto ciego y por qué no se nota? ¿En qué se parece lo que aumenta la PIO a lo que aumenta la presión intracraneal? Todas las respuestas están en las secciones anteriores. [[K1 s. 277–278]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Capas: esclera (estructura, protección), coroides (nutrición), retina (bastones, conos, células ganglionares); cámaras: anterior y posterior (humor acuoso), vítrea (gel). [[K1 s. 276]]</li>
    <li>Los bastones son numerosos y sensibles, funcionan con poca luz y no distinguen los colores; los tres tipos de conos permiten ver con luz intensa y distinguir los colores; la fóvea es rica en conos, el disco óptico carece de receptores (punto ciego). [[K1 s. 276–277]]</li>
    <li>La única fuente de sangre arterial es la arteria oftálmica; las venas son la central de la retina y las vorticosas. [[K1 s. 276–277]]</li>
    <li>V1 sensitivo; Edinger–Westphal → III → ganglio ciliar → miosis y acomodación; T1 → ganglio cervical superior → midriasis y músculo tarsal superior; VI recto lateral, IV oblicuo superior, el resto III. [[K1 s. 277]]</li>
    <li>El signo que confirma el bloqueo del ganglio estrellado es la tríada de Horner: miosis, ptosis parcial, anhidrosis. [[K1 s. 277]]</li>
    <li>PIO 10–20 mmHg; el 80% del humor acuoso se forma por transporte activo de Na⁺ y el 20% por ultrafiltración. El humor acuoso drena por el canal de Schlemm a las venas epiesclerales. [[K1 s. 277–278]]</li>
    <li>Laringoscopia +10–20, tos/vómito +30–40, succinilcolina ≤ +10 mmHg (5–10 min), hipercapnia aumento leve; en la lesión ocular abierta se evitan estos aumentos. [[K1 s. 278]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="61"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/ek60">← Lección complementaria · Mecanismos periféricos del dolor</a>
    <a href="#/dersler/fizyoloji/62">Siguiente: Capítulo 62 · Saliva, esófago y deglución →</a>
  </nav>
</section>
`,
};
