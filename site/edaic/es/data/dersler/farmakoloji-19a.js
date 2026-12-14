/* Farmakoloji · Bölüm 19 · Ders 19a: Bulantı-kusma fizyolojisi ve dopamin antagonistleri (K3 s. 295–300, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far19a-1'] = {
  no: 1, kok: 'Fisiología de las náuseas y los vómitos y fenotiazinas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 295–298]]',
  onermeler: [
    { t: 'La zona gatillo quimiorreceptora (ZGQ) se sitúa funcionalmente fuera de la barrera hematoencefálica.', d: true, n: 'Verdadero. Se encuentra en el área postrema, en el suelo del cuarto ventrículo, y es rica en receptores D₂ y 5-HT. [[K3 s. 295]]' },
    { t: 'El centro del vómito es un núcleo anatómico único, independiente y de límites precisos en el bulbo raquídeo.', d: false, n: 'Falso. No tiene una localización anatómica propia; puede considerarse un conjunto de neuronas efectoras del bulbo raquídeo. [[K3 s. 295]]' },
    { t: 'La proclorperazina pertenece al subgrupo de las propilaminas de las fenotiazinas.', d: false, n: 'Falso. La clorpromazina pertenece al grupo de las propilaminas, la proclorperazina y la perfenazina al de las piperazinas y la tioridazina al de las piperidinas. [[K3 s. 296]]' },
    { t: 'La clorpromazina aumenta la liberación de prolactina por bloqueo dopaminérgico en el hipotálamo.', d: true, n: 'Verdadero. La dopamina es el factor inhibidor de la liberación de prolactina; la clorpromazina aumenta la prolactina y disminuye la GH. [[K3 s. 297]]' },
    { t: 'La clorpromazina tiene una biodisponibilidad oral de aproximadamente el 30% debido a su intenso metabolismo hepático de primer paso.', d: true, n: 'Verdadero. Se absorbe bien en el tubo digestivo, pero suele administrarse por vía parenteral debido al intenso metabolismo de primer paso. [[K3 s. 297]]' },
  ],
};
VERI.sorular['far19a-2'] = {
  no: 2, kok: 'Droperidol y domperidona', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 298–299]]',
  onermeler: [
    { t: 'El droperidol no causa efectos adversos extrapiramidales porque no atraviesa la barrera hematoencefálica.', d: false, n: 'Falso. Sus efectos extrapiramidales aumentan con dosis altas y pueden aparecer >12 h después de la administración; la que no atraviesa la BHE es la domperidona. [[K3 s. 298–299]]' },
    { t: 'El droperidol puede provocar hipotensión como consecuencia del bloqueo de los adrenoceptores α periféricos.', d: true, n: 'Verdadero. Además, se retiró temporalmente por el riesgo de prolongación del QT y de TV. En el Reino Unido se ha vuelto a autorizar su uso a dosis bajas (0,625–1,25 mg) para las NVPO. [[K3 s. 298–299]]' },
    { t: 'La domperidona solo existe en comprimidos o supositorios; su preparado intravenoso se ha retirado del mercado.', d: true, n: 'Verdadero. El preparado IV se retiró del mercado tras las arritmias graves que aparecieron durante la administración de dosis altas. [[K3 s. 299]]' },
    { t: 'La domperidona está autorizada sin restricciones para el tratamiento habitual de las NVPO en niños tras la cirugía.', d: false, n: 'Falso. En niños su uso se limita a las náuseas y los vómitos tras quimioterapia o radioterapia. [[K3 s. 299]]' },
    { t: 'El droperidol se elimina en gran parte sin cambios por la orina.', d: false, n: 'Falso. Se metaboliza ampliamente en el hígado; solo el 1% se elimina por la orina como fármaco sin cambios. [[K3 s. 299]]' },
  ],
};
VERI.sorular['far19a-3'] = {
  no: 3, kok: 'Comparación de la metoclopramida y los antagonistas de la dopamina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 298–300]]',
  onermeler: [
    { t: 'La metoclopramida ejerce su efecto antiemético únicamente por antagonismo D₂ en la ZGQ y no actúa sobre los receptores 5-HT₃.', d: false, n: 'Falso. Su acción principal es el antagonismo de los receptores D₂ en la ZGQ. También bloquea los receptores 5-HT₃, lo que puede explicar parte del efecto antiemético. [[K3 s. 299]]' },
    { t: 'La metoclopramida parece alcanzar su máxima eficacia cuando se administran 20 mg al final de la anestesia en lugar de administrarlos durante la inducción.', d: true, n: 'Verdadero. En alrededor de la mitad de los estudios clínicos el placebo resultó tan eficaz como la metoclopramida. [[K3 s. 299]]' },
    { t: 'Los efectos extrapiramidales de la metoclopramida son mucho más frecuentes en varones ancianos que en mujeres jóvenes.', d: false, n: 'Falso. Los efectos extrapiramidales son más frecuentes en mujeres jóvenes (1 de cada 5000) y pueden aparecer hasta 72 h después. [[K3 s. 299]]' },
    { t: 'Tras la administración intravenosa rápida de metoclopramida se han descrito hipotensión, taquicardia y bradicardia.', d: true, n: 'Verdadero. También se observa agitación ocasional tras la premedicación IM (10–20 mg). [[K3 s. 299]]' },
    { t: 'La biodisponibilidad oral de la metoclopramida es del 30–90% debido a la variabilidad del metabolismo de primer paso.', d: true, n: 'Verdadero. Se conjuga en el hígado y se elimina por la orina junto con el fármaco sin cambios. [[K3 s. 299–300]]' },
  ],
};

const A19A_NAV = [
  ['fizyoloji', 'Fisiología del vómito'], ['fenotiyazin', 'Fenotiazinas'],
  ['butirofenon', 'Droperidol y domperidona'], ['metoklopramid', 'Metoclopramida'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/19a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 19 · Lección 19a', baslik: 'Fisiología de las náuseas y los vómitos y antagonistas de la dopamina',
  lede: 'Las náuseas y los vómitos postoperatorios (NVPO) no se han podido eliminar por completo pese a los nuevos fármacos; el tratamiento busca reducir las señales aferentes que llegan al centro del vómito. Los antagonistas de la dopamina constituyen el primer grupo de fármacos utilizados. [[K3 s. 295]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A19A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a19a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a19a-fizyoloji">
  <h2>Fisiología de las náuseas y los vómitos y principios de las NVPO</h2>
  <p class="intro">Los fármacos, la cinetosis, el miedo, el embarazo, la enfermedad vestibular y la migraña provocan vómitos; con los anestésicos nuevos y un tratamiento más agresivo la incidencia ha disminuido. [[K3 s. 295]]</p>
  <div class="viz"><div class="viz-head"><h3>Aferencias y eferencias nerviosas del reflejo del vómito</h3></div><div data-viz="a19a_refleks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La vía aferente seleccionada se dibuja en color y la otra con trazo discontinuo. Interpretación cualitativa de la Figura 19.1. [[K3 s. 295–296]]</p></div>
  <ul class="ozet">
    <li><b>Organización central.</b> El centro del vómito (CV) no tiene una localización anatómica propia: es un conjunto de neuronas efectoras del bulbo raquídeo que se proyectan al nervio vago, a los nervios frénicos y a las motoneuronas espinales que inervan los músculos abdominales, y así forman el reflejo del vómito. [[K3 s. 295]]</li>
    <li><b>ZGQ y aferencias vestibulares.</b> La zona gatillo quimiorreceptora (ZGQ), situada en el área postrema del suelo del cuarto ventrículo y funcionalmente fuera de la BHE, es rica en receptores D₂ y 5-HT. La ACh es importante en la transmisión desde el aparato vestibular. [[K3 s. 295]]</li>
    <li><b>Principios anestésicos.</b> El objetivo es reducir las señales aferentes que llegan al CV. Se debe reducir al mínimo el uso de opioides mediante AINE y evitar los anticolinesterásicos innecesarios. En cirugía menor con uso limitado de opioides, el mantenimiento con propofol puede reducir la incidencia de NVPO. [[K3 s. 295]]</li>
    <li><b>Seis clases de antieméticos.</b> Se utilizan los antagonistas de la dopamina, los anticolinérgicos, los antihistamínicos, los antagonistas 5-HT₃, los antagonistas de la neurocinina (NK) y otros (los cinco grupos siguientes se tratan en <a href="#/dersler/farmakoloji/19b">19b</a>). [[K3 s. 295]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19a-fenotiyazin">
  <h2>Fenotiazinas: clorpromazina, proclorperazina y perfenazina</h2>
  <p class="intro">Las fenotiazinas son el grupo principal de los fármacos antipsicóticos (neurolépticos); tienen un papel limitado en el vómito y, según su estructura química, se dividen en tres grupos: propilamina (clorpromazina), piperidina (tioridazina) y piperazina (proclorperazina, perfenazina). [[K3 s. 296]]</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Grados de efectos adversos · Tabla 19.2 [[K3 s. 298]]</caption><thead><tr><th>Fármaco</th><th>Sedación</th><th>Anticolinérgico</th><th>Extrapiramidal</th></tr></thead><tbody>
    <tr><th scope="row">Clorpromazina</th><td>+++</td><td>++</td><td>++</td></tr>
    <tr><th scope="row">Proclorperazina</th><td>+</td><td>+</td><td>+++</td></tr>
    <tr><th scope="row">Droperidol</th><td>+</td><td>0</td><td>++</td></tr>
    <tr><th scope="row">Domperidona</th><td>+</td><td>0</td><td>0</td></tr>
    <tr><th scope="row">Metoclopramida</th><td>+</td><td>0</td><td>++</td></tr>
  </tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>¿Cómo dilata la clorpromazina los vasos periféricos?</h3></div><div data-viz="a19a_etkiler"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Sección transversal del vaso. El cambio del calibre de la luz se muestra de forma cualitativa. [[K3 s. 297]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Clorpromazina («Largactil»)</span><ul class="ozet" style="margin-top:8px">
      <li><b>Uso.</b> Se utiliza en la esquizofrenia (se cree que, al aislar el sistema reticular activador de las aferencias, produce sedación, indiferencia a los estímulos externos y disminución de la actividad motora = neurolepsia), en los vómitos o el dolor refractarios al tratamiento en pacientes terminales, en la prevención de las NVPO y, de forma ocasional, en el hipo. [[K3 s. 296–297]]</li>
      <li><b>Mecanismo.</b> Antagoniza los receptores D₂, muscarínicos, α₁, α₂, H₁ y 5-HT; estabiliza la membrana y bloquea la recaptación de noradrenalina en las terminaciones simpáticas (captación 1). [[K3 s. 297]]</li>
      <li><b>Efectos.</b> Con el bloqueo D₂ central pueden aparecer efectos extrapiramidales y, raramente, SNM; en el hipotálamo disminuye la GH, aumenta la prolactina y se altera la regulación de la temperatura, con posible hipotermia. Con el bloqueo α se producen vasodilatación, hipotensión y mayor pérdida de calor. También se observan un efecto anticolinérgico moderado y un aumento del apetito y del peso que se acentúa con la inmovilidad. Aunque es un antiemético adecuado, sus otros efectos han limitado este papel. [[K3 s. 297]]</li>
      <li><b>Otros efectos y cinética.</b> Por la sensibilización por contacto debe evitarse el contacto directo; se han descrito ictericia colestásica, agranulocitosis, leucopenia, leucocitosis y anemia hemolítica. Se absorbe bien en el tubo digestivo, pero el intenso metabolismo hepático de primer paso reduce su biodisponibilidad oral a cerca del 30%, por lo que con frecuencia se administra por vía parenteral; sus numerosos metabolitos se eliminan por la orina y la bilis, y una pequeña fracción variable se elimina sin cambios por la orina. [[K3 s. 297]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Proclorperazina y perfenazina</span><ul class="ozet" style="margin-top:8px">
      <li><b>Uso de la proclorperazina.</b> Es eficaz en la prevención y el tratamiento de las NVPO y del vértigo, y en la esquizofrenia y otras psicosis. [[K3 s. 297]]</li>
      <li><b>Efectos de la proclorperazina.</b> En esta clase los efectos extrapiramidales son más frecuentes (los más habituales son las distonías agudas y la acatisia; los más afectados son los niños y los adultos jóvenes). En el perioperatorio solo produce una sedación leve y puede prolongar la recuperación, aunque no de forma notable. [[K3 s. 297]] Como ocurre con otros fármacos del grupo, pueden aparecer ictericia colestásica, alteraciones hematológicas, sensibilización cutánea, hiperprolactinemia y, raramente, SNM. [[K3 s. 298]]</li>
      <li><b>Cinética de la proclorperazina.</b> La absorción oral es irregular y, debido al intenso metabolismo de primer paso, la biodisponibilidad oral es muy baja; puede administrarse en supositorio, por vía IV o IM. [[K3 s. 298]]</li>
      <li><b>Perfenazina.</b> Sus indicaciones y su cinética son similares a las de la proclorperazina y es eficaz en las NVPO; se asocia con mayor incidencia de efectos extrapiramidales y con más sedación postoperatoria. [[K3 s. 298]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a19a-butirofenon">
  <h2>Butirofenonas: droperidol y domperidona</h2>
  <p class="intro">El droperidol es la única butirofenona usada en anestesia y tiene efectos extrapiramidales; la domperidona, también antagonista D₂, no atraviesa la BHE, por lo que su riesgo de efectos extrapiramidales es menor. [[K3 s. 298–299]]</p>
  <div class="viz"><div class="viz-head"><h3>Paso de la barrera hematoencefálica y riesgo extrapiramidal</h3></div><div data-viz="a19a_kbb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los puntos muestran el recorrido del fármaco seleccionado. El paso es esquemático. [[K3 s. 298–299]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Droperidol</span><ul class="ozet" style="margin-top:8px">
      <li><b>Uso y mecanismo.</b> Se utiliza a dosis de 0,25–5 mg en la prevención y el tratamiento de las NVPO (la incidencia de efectos adversos aumenta con la dosis), en la neuroleptoanalgesia y en el control de la manía; actúa como antagonista D₂ central en la ZGQ. [[K3 s. 298]]</li>
      <li><b>Efectos.</b> Son similares a los de las fenotiazinas; la sedación es más marcada que con ellas, una dosis suficiente produce neurolepsia y puede haber hiperprolactinemia. Se desconoce la incidencia real de los efectos extrapiramidales. Estos son más frecuentes con dosis altas y pueden aparecer &gt;12 h después de la administración; hasta el 25% de los pacientes pueden experimentar ansiedad durante hasta 48 h. Con el bloqueo α periférico puede haber hipotensión; tras las dudas sobre el riesgo de prolongación del QT y de TV, el Reino Unido ha vuelto a autorizar el uso de droperidol a dosis bajas (0,625–1,25 mg) para las NVPO. [[K3 s. 298–299]]</li>
      <li><b>Cinética.</b> Aunque se absorbe fácilmente por vía IM, suele administrarse por vía IV; se une a proteínas en ~90%, se metaboliza en el hígado y se elimina por la orina (el 1% sin cambios). [[K3 s. 299]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Domperidona</span><ul class="ozet" style="margin-top:8px">
      <li><b>BHE y uso.</b> Al no atravesar la BHE, es menos probable que cause efectos extrapiramidales; en los niños su uso se limita a las náuseas y los vómitos tras quimioterapia o radioterapia. [[K3 s. 299]]</li>
      <li><b>Efectos y preparado.</b> Al aumentar las concentraciones de prolactina puede causar galactorrea y ginecomastia. El preparado IV se retiró del mercado tras arritmias graves con dosis altas; solo existe en comprimidos o supositorios. [[K3 s. 299]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a19a-metoklopramid">
  <h2>Benzamidas: metoclopramida</h2>
  <p class="intro">La metoclopramida se utiliza como antiemético y procinético; parece alcanzar su máxima eficacia cuando se administran 20 mg al final de la anestesia y no durante la inducción. [[K3 s. 299]]</p>
  <ul class="ozet">
    <li>La eficacia parece máxima con 20 mg al final de la anestesia. En alrededor de la mitad de los estudios el placebo mostró un efecto similar. [[K3 s. 299]]</li>
    <li>La principal diana antiemética es el receptor D₂ de la ZGQ. El bloqueo 5-HT₃ también puede contribuir. Tiene un efecto procinético en el estómago. [[K3 s. 299]]</li>
    <li>Con la administración IV rápida se han descrito hipotensión, taquicardia o bradicardia. Con 10–20 mg IM en la premedicación se observa agitación ocasional. [[K3 s. 299]]</li>
    <li>Los efectos extrapiramidales pueden aparecer hasta 72 h después. En mujeres jóvenes la frecuencia es de 1 de cada 5000. [[K3 s. 299]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Metoclopramida oral y primer paso</h3></div><div data-viz="a19a_meto"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La barra completa representa la dosis oral y la parte coloreada, la fracción que llega a la circulación sistémica. [[K3 s. 299–300]]</p></div>
  <ul class="ozet">
    <li><b>Eficacia y mecanismo.</b> Alrededor de la mitad de los estudios mostraron que el placebo es tan eficaz como la metoclopramida. Además de sus efectos procinéticos en el estómago (véase el Capítulo 20), actúa principalmente por antagonismo D₂ en la ZGQ y también bloquea los receptores 5-HT₃. [[K3 s. 299]]</li>
    <li><b>Efectos en el SNC y el sistema cardiovascular.</b> Atraviesa la BHE y puede desencadenar efectos extrapiramidales hasta 72 h después (1 de cada 5000 en mujeres jóvenes) y, raramente, SNM; con el uso prolongado la sedación es más frecuente y tras 10–20 mg IM en la premedicación se observa agitación ocasional. Tras la administración IV rápida se han descrito hipotensión, taquicardia y bradicardia. [[K3 s. 299]]</li>
    <li><b>Cinética.</b> Se absorbe bien en el tubo digestivo. Su biodisponibilidad oral es del 30–90% debido a la variabilidad del metabolismo de primer paso; puede administrarse por vía IV, se conjuga en el hígado y se elimina por la orina junto con el fármaco sin cambios. [[K3 s. 299–300]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Fármaco</th><th>Biodisponibilidad oral / vía</th><th>Sedación</th><th>Anticolinérgico</th><th>Extrapiramidal</th></tr></thead>
    <tbody>
      <tr><td><b>Clorpromazina</b></td><td>~30% [[K3 s. 297]]</td><td>+++</td><td>++</td><td>++ [[K3 s. 298]]</td></tr>
      <tr><td><b>Proclorperazina</b></td><td>Muy baja [[K3 s. 298]]</td><td>+</td><td>+</td><td>+++ [[K3 s. 298]]</td></tr>
      <tr><td><b>Droperidol</b></td><td>Generalmente IV (absorción IM fácil) [[K3 s. 299]]</td><td>+</td><td>0</td><td>++ [[K3 s. 298]]</td></tr>
      <tr><td><b>Domperidona</b></td><td>Comprimido / supositorio [[K3 s. 299]]</td><td>+</td><td>0</td><td>0 [[K3 s. 298]]</td></tr>
      <tr><td><b>Metoclopramida</b></td><td>30–90% [[K3 s. 299]]</td><td>+</td><td>0</td><td>++ [[K3 s. 298]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a19a-p1">
  <h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación de forma independiente y, después, compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far19a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a19a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Quiere utilizar antagonistas de la dopamina para prevenir las náuseas y los vómitos postoperatorios. Explique la fisiología del reflejo del vómito y las principales diferencias entre droperidol, domperidona, proclorperazina y metoclopramida.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El CV, un conjunto de neuronas efectoras del bulbo raquídeo, forma el reflejo del vómito con el nervio vago, los nervios frénicos y las motoneuronas espinales de los músculos abdominales; la ZGQ (fuera de la BHE, D₂/5-HT) y el aparato vestibular (ACh) envían señales aferentes al CV. [[K3 s. 295]]</li>
    <li>El planteamiento general consiste en minimizar los opioides con AINE, evitar los anticolinesterásicos innecesarios y utilizar propofol en cirugía menor cuando proceda. [[K3 s. 295]]</li>
    <li>En las fenotiazinas piperazínicas los efectos extrapiramidales son más frecuentes: proclorperazina +++ (distonía aguda, acatisia; sobre todo niños y adultos jóvenes) y en la perfenazina la incidencia es aún mayor. [[K3 s. 297–298]]</li>
    <li>El droperidol es un antagonista D₂ de la ZGQ (dosis baja para las NVPO: 0,625–1,25 mg); puede causar efectos extrapiramidales incluso &gt;12 h después de la administración y ansiedad de hasta 48 h de duración. También preocupa la posible prolongación del QT; la domperidona, al no atravesar la BHE, tiene menos probabilidad de efectos extrapiramidales y su forma IV se retiró por arritmias. [[K3 s. 298–299]]</li>
    <li>La metoclopramida bloquea D₂ + 5-HT₃ y parece alcanzar su máxima eficacia con 20 mg al final de la anestesia; puede causar efectos extrapiramidales hasta 72 h después de la administración (1 de cada 5000 en mujeres jóvenes) y efectos hemodinámicos adversos si se administra rápidamente por vía IV. [[K3 s. 299]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje el esquema del reflejo del vómito: ZGQ en el área postrema (fuera de la BHE, D₂ y 5-HT) y aparato vestibular (ACh) → centro del vómito en el bulbo raquídeo → salidas por el vago, los frénicos y las motoneuronas espinales de los músculos abdominales. [[K3 s. 295]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuáles son los efectos de la clorpromazina sobre la prolactina, la temperatura y los receptores alfa? ¿En qué se diferencia la perfenazina de la proclorperazina? [[K3 s. 297–298]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a19a-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El centro del vómito, situado en el bulbo raquídeo, envía proyecciones al nervio vago, a los nervios frénicos y a las motoneuronas espinales; la ZGQ, fuera de la BHE (D₂, 5-HT), y el aparato vestibular (ACh) son las entradas principales. [[K3 s. 295]]</li>
    <li>La clorpromazina, por su bloqueo de múltiples receptores, puede producir sedación, hipotensión, hipotermia e hiperprolactinemia (biodisponibilidad oral de ~30%). [[K3 s. 297]]</li>
    <li>La proclorperazina y la perfenazina conllevan un riesgo elevado de efectos adversos extrapiramidales; en niños y adultos jóvenes son frecuentes la distonía y la acatisia. [[K3 s. 297–298]]</li>
    <li>El droperidol (dosis baja para las NVPO: 0,625–1,25 mg) atraviesa la BHE, mientras que la domperidona no la atraviesa y su forma IV se retiró por las arritmias. [[K3 s. 298–299]]</li>
    <li>La metoclopramida (D₂ + 5-HT₃ + procinético) parece alcanzar su máxima eficacia con 20 mg al final de la anestesia; puede producir efectos extrapiramidales hasta 72 h después de la administración y efectos cardiovasculares tras la administración IV rápida. [[K3 s. 299]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="19a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/18c">← 18c · Anticonvulsivantes</a><a href="#/dersler/farmakoloji/19b">Siguiente: 19b · Anticolinérgicos, antihistamínicos y otros antieméticos →</a></nav>
</section>`,
};
