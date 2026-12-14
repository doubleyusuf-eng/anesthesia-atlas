/* Fizyoloji Bölüm 48 · Serebral kan akımı (K1 İngilizce baskı s. 202–205).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz48-1'] = {
  no: 1, kok: 'Sobre el flujo sanguíneo cerebral (FSC) y la autorregulación:', kagit: 'Paper A · fisiología, Capítulo 48', kaynak: '[[K1 s. 202]]',
  onermeler: [
    { t: 'En el adulto, el FSC es aproximadamente el 25% del gasto cardiaco en reposo.', d: false, n: 'Falso. El FSC es aproximadamente el 15% del gasto cardiaco en reposo (≈ 750 mL/min). [[K1 s. 202]]' },
    { t: 'La presión de perfusión cerebral se obtiene restando la presión intracraneal a la presión arterial media.', d: true, n: 'Verdadero. PPC = PAM − PIC; además, PPC = FSC × RVC. [[K1 s. 202]]' },
    { t: 'Con una PPC de 50–150 mmHg, el FSC se mantiene constante en torno a 50 mL/100 g/min.', d: true, n: 'Verdadero. Esta propiedad se denomina autorregulación. [[K1 s. 202]]' },
    { t: 'En el mecanismo miogénico, las arteriolas cerebrales se dilatan cuando aumenta la tensión de la pared.', d: false, n: 'Falso. Cuando aumenta la tensión de la pared, las arteriolas se contraen y la RVC aumenta; cuando disminuye, se dilatan. [[K1 s. 202]]' },
    { t: 'En un paciente con hipertensión crónica, la curva de autorregulación se desplaza hacia la izquierda.', d: false, n: 'Falso. En la hipertensión crónica la curva se desplaza hacia la derecha y en el recién nacido hacia la izquierda. [[K1 s. 202]]' },
  ],
};
VERI.sorular['fiz48-2'] = {
  no: 2, kok: 'Sobre la isquemia cerebral, el acoplamiento flujo–metabolismo y los gases sanguíneos:', kagit: 'Paper A · fisiología, Capítulo 48', kaynak: '[[K1 s. 203–204]]',
  onermeler: [
    { t: 'Cuando el FSC desciende por debajo de 20 mL/100 g/min, las bombas iónicas de la membrana celular fallan y se pierden los gradientes electroquímicos transmembrana.', d: true, n: 'Verdadero. La muerte celular aparece por debajo de 10 mL/100 g/min. [[K1 s. 203]]' },
    { t: 'El FSC de la sustancia gris es menor que el de la sustancia blanca.', d: false, n: 'Falso. En la sustancia gris el FSC es 70 y en la blanca solo 20 mL/100 g/min. [[K1 s. 203]]' },
    { t: 'El estado epiléptico y la fiebre aumentan el FSC global.', d: true, n: 'Verdadero. Ambos aumentan la TMC total; el FSC global se acopla al metabolismo total. [[K1 s. 203]]' },
    { t: 'Con una PaCO₂ superior a 8 kPa, cualquier aumento adicional de la PaCO₂ sigue aumentando el FSC.', d: false, n: 'Falso. Por encima de 8 kPa las arterias ya están en su máxima dilatación; un aumento adicional no modifica la RVC ni el FSC. [[K1 s. 203]]' },
    { t: 'Cuando la PaO₂ cae por debajo de 8 kPa, las arteriolas cerebrales se dilatan y el FSC aumenta de forma notable.', d: true, n: 'Verdadero. Con valores normales de PaO₂, el efecto del O₂ sobre las arteriolas es escaso. [[K1 s. 204]]' },
  ],
};
VERI.sorular['fiz48-3'] = {
  no: 3, kok: 'Sobre el efecto de los fármacos en el FSC y su medición:', kagit: 'Paper A · fisiología, Capítulo 48', kaynak: '[[K1 s. 204–205]]',
  onermeler: [
    { t: 'El N₂O es un vasoconstrictor cerebral que reduce la TMC.', d: false, n: 'Falso. El N₂O es un potente vasodilatador cerebral y además aumenta la TMC; el FSC aumenta de forma notable. [[K1 s. 204]]' },
    { t: 'El propofol, el tiopental y el etomidato reducen la TMC y, con ella, también el FSC.', d: true, n: 'Verdadero. Se conserva el acoplamiento flujo–metabolismo; en cambio, la ketamina aumenta la TMC y puede aumentar el FSC. [[K1 s. 204]]' },
    { t: 'La cateterización del bulbo yugular informa sobre el flujo sanguíneo regional dentro del cerebro.', d: false, n: 'Falso. Estima la adecuación global del FSC en el hemisferio ipsilateral; no aporta información regional. [[K1 s. 204]]' },
    { t: 'Por encima de aproximadamente 1 CAM, los anestésicos volátiles aumentan el FSC mediante vasodilatación arteriolar cerebral.', d: true, n: 'Verdadero. A ese nivel la reducción de la TMC ya es máxima; por debajo de 1 CAM los dos efectos se compensan y el FSC no cambia. [[K1 s. 204]]' },
    { t: 'La técnica de Kety–Schmidt utiliza el principio de Fick y mide únicamente el FSC global.', d: true, n: 'Verdadero. Se calcula a partir de las concentraciones de N₂O arterial y venosa yugular; es básicamente un método de investigación. [[K1 s. 205]]' },
  ],
};

const D48_NAV = [
  ['d48-temel', 'PPC y RVC'], ['d48-oto', 'Autorregulación'], ['d48-iskemi', 'Umbrales de isquemia'], ['d48-esles', 'Flujo–metabolismo'],
  ['d48-gaz', 'CO₂ y O₂'], ['d48-hct', 'Hematocrito y SNA'], ['d48-ilac', 'Fármacos'], ['d48-olcum', 'Medición'],
  ['d48-p1', 'Part I'], ['d48-p2', 'Part II'], ['d48-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/48'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 48', baslik: 'Flujo sanguíneo cerebral',
  lede: 'El cerebro recibe aproximadamente el 15% del gasto cardiaco y mantiene este flujo constante en un amplio rango de presiones; el metabolismo, los gases sanguíneos y los fármacos anestésicos, en cambio, lo modifican. [[K1 s. 202–204]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D48_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d48-temel">
  <h2>¿Qué determina el FSC? PPC y RVC</h2>
  <p class="intro">El flujo sanguíneo cerebral (FSC) es el cociente entre la presión de perfusión cerebral (PPC) y la resistencia vascular cerebral (RVC). [[K1 s. 202]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la PAM y la PIC a la PPC, y de la PPC y la RVC al FSC</h3></div>
    <div data-viz="f48_cpp"></div>
    <p class="viz-cap" aria-live="polite"><b>PAM 90, PIC 10 mmHg.</b> PPC = 90 − 10 = 80 mmHg. Modifique la PAM, la PIC o la resistencia. [[K1 s. 202]]</p>
    <p class="viz-foot">Las ecuaciones proceden del libro; los valores de PAM, PIC y resistencia son representativos. En este panel la autorregulación está desactivada (véase el apartado siguiente).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el adulto, el FSC es aproximadamente el 15% del gasto cardiaco en reposo (≈ 750 mL/min). Se expresa según el peso del tejido cerebral: el valor normal es 50 mL/100 g/min. [[K1 s. 202]]</p>
    <p>La PPC es el gradiente de presión neto que impulsa la sangre en la circulación cerebral y depende tanto de la presión arterial media (PAM) como de la presión intracraneal (PIC): <b>PPC = PAM − PIC</b>. Su relación con la resistencia es: <b>PPC = FSC × RVC</b>. [[K1 s. 202]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-oto">
  <h2>Autorregulación</h2>
  <p class="intro">Con una PPC entre 50 y 150 mmHg, el FSC se mantiene constante en torno a 50 mL/100 g/min; esta propiedad del cerebro se denomina autorregulación. [[K1 s. 202]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Curva de autorregulación y calibre de la arteriola</h3></div>
    <div data-viz="f48_oto"></div>
    <p class="viz-cap" aria-live="polite"><b>PPC 80 mmHg, normotenso.</b> Se encuentra en la meseta: calibre arteriolar intermedio, FSC ≈ 50 mL/100 g/min. Ajuste la PPC con el deslizador o cambie el grupo de pacientes. [[K1 s. 202]]</p>
    <p class="viz-foot">Curva esquemática; los límites de 50 y 150 mmHg y el valor de la meseta de 50 mL/100 g/min proceden del libro, mientras que la magnitud del desplazamiento es representativa [[K1 s. 202]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El mecanismo es, con toda probabilidad, miogénico: cuando aumenta la tensión de la pared, las arteriolas se contraen y, cuando disminuye, se dilatan; así la RVC aumenta o disminuye y se protege el flujo (Capítulo 34). [[K1 s. 202]]</p>
    <p>Fuera del rango la protección desaparece. Cuando la PPC supera 150 mmHg, el FSC aumenta en proporción directa a la PPC; por debajo de 50 mmHg, el FSC cae por debajo de lo normal y se desarrolla isquemia cerebral. La curva se desplaza hacia la derecha en la hipertensión crónica y hacia la izquierda en el recién nacido. [[K1 s. 202]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Según los estudios actuales, el límite inferior varía mucho de una persona a otra y en la mayoría de los adultos es superior a 50 mmHg (≈ 60–70 mmHg); además, la meseta no es del todo plana. Para el examen, 50–150 mmHg son los valores clásicos.</div>
</section>

<section class="wrap blk ders-sec" id="d48-iskemi">
  <h2>¿Qué les ocurre a las neuronas cuando cae el FSC?</h2>
  <p class="intro">El cerebro es más sensible incluso a una isquemia breve que cualquier otro órgano del cuerpo: al descender el FSC disminuye el aporte de O₂ y la célula se lesiona paso a paso. [[K1 s. 203]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Umbrales de FSC: de la acidosis a la muerte celular</h3></div>
    <div data-viz="f48_esik"></div>
    <p class="viz-cap" aria-live="polite"><b>FSC 50 mL/100 g/min.</b> Flujo normal; neuronas intactas. Reduzca el flujo. [[K1 s. 203]]</p>
    <p class="viz-foot">Los umbrales proceden del libro [[K1 s. 203]]; el dibujo de la neurona es esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Ejemplo: como en un episodio vasovagal, un descenso del FSC a 30 mL/100 g/min durante solo 5 segundos provoca pérdida de conciencia. Umbrales: &lt; 50, acidosis celular; &lt; 40, alteración de la síntesis de proteínas; &lt; 30, edema celular; &lt; 20, fallo de las bombas iónicas de la membrana y pérdida de los gradientes electroquímicos transmembrana; &lt; 10 mL/100 g/min, muerte celular. [[K1 s. 203]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-esles">
  <h2>Acoplamiento flujo–metabolismo</h2>
  <p class="intro">Aunque el FSC total se mantiene en ≈ 50 mL/100 g/min, la sangre se dirige hacia las regiones metabólicamente más activas; además, el FSC total se acopla al metabolismo total. [[K1 s. 203]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Acoplamiento local y global</h3></div>
    <div data-viz="f48_esles"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> La sustancia gris recibe 70 y la blanca 20 mL/100 g/min. Active una región o seleccione un estado global. [[K1 s. 203]]</p>
    <p class="viz-foot">Esquemático; 70, 20 y 50 mL/100 g/min proceden del libro, mientras que la magnitud del cambio es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En la región activa se acumulan metabolitos vasodilatadores (CO₂, H⁺, K⁺, adenosina); aumentan el flujo local y el aporte de O₂. El estado epiléptico y la fiebre, que aumentan la tasa metabólica cerebral (TMC), incrementan el FSC; la anestesia general y la hipotermia, que reducen la TMC, lo disminuyen. [[K1 s. 203]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-gaz">
  <h2>CO₂ y O₂</h2>
  <p class="intro">Además de los metabolitos locales, los parámetros sanguíneos modifican el tono vascular y, por tanto, la RVC: la PaCO₂, la PaO₂ y el hematocrito. [[K1 s. 203]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Efecto de la PaCO₂ y la PaO₂ sobre el FSC</h3></div>
    <div data-viz="f48_gaz"></div>
    <p class="viz-cap" aria-live="polite"><b>PaCO₂ 5,3 kPa, PaO₂ 13 kPa.</b> FSC normal. Modifique la PaCO₂ o la PaO₂. [[K1 s. 203–204]]</p>
    <p class="viz-foot">Curvas esquemáticas; los puntos de inflexión de 3,5 y 8 kPa (CO₂) y de 8 kPa (O₂) proceden del libro, mientras que la pendiente es representativa [[K1 s. 203–204]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>CO₂:</b> la hipercapnia dilata las arteriolas, la RVC disminuye y el FSC aumenta; la hipocapnia hace lo contrario. La relación es aproximadamente lineal entre 3,5 y 8 kPa. Por encima de 8 kPa las arterias ya están en su máxima dilatación y, por debajo de 3,5 kPa, en su máxima constricción; un cambio adicional no modifica el calibre del vaso. Con una PaCO₂ muy baja, la alcalosis puede desplazar la curva de la oxihemoglobina hacia la izquierda y reducir la liberación de O₂ al cerebro; la hipoxia tisular dilata las arterias y el FSC aumenta. En la hipercapnia crónica la curva se desplaza hacia la derecha. [[K1 s. 203–204]]</p>
    <p><b>O₂:</b> con una PaO₂ normal su efecto sobre las arteriolas es escaso; cuando la PaO₂ cae por debajo de 8 kPa, la vasodilatación precoz aumenta el FSC de forma notable. [[K1 s. 204]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-hct">
  <h2>Hematocrito y sistema nervioso autónomo</h2>
  <p class="intro">Un hematocrito bajo aumenta el flujo, pero cada mililitro de sangre transporta menos O₂; el mejor equilibrio se alcanza con un hematocrito de 0,3. [[K1 s. 204]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hematocrito: viscosidad, FSC y aporte de O₂</h3></div>
    <div data-viz="f48_hct"></div>
    <p class="viz-cap" aria-live="polite"><b>Hematocrito 0,45.</b> Viscosidad alta, FSC normal. Reduzca el hematocrito. [[K1 s. 204]]</p>
    <p class="viz-foot">Modelo; las curvas son esquemáticas y solo el valor óptimo de 0,3 procede del libro [[K1 s. 204]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Según la ecuación de Hagen–Poiseuille, el flujo aumenta cuando disminuye la viscosidad (Capítulo 34); un descenso marcado del hematocrito reduce la viscosidad y puede aumentar el FSC, pero menos hemoglobina (Hb) significa menos O₂. [[K1 s. 204]]</p>
    <p><b>Sistema nervioso autónomo:</b> en condiciones normales, el efecto del control neurógeno sobre la autorregulación es escaso en comparación con los mecanismos vasomotores, químicos y metabólicos. [[K1 s. 204]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-ilac">
  <h2>Importancia clínica: efecto de los fármacos sobre el FSC</h2>
  <p class="intro">Los fármacos anestésicos modifican el FSC por dos vías: a través de la TMC (acoplamiento) y directamente, a través del tono arteriolar. [[K1 s. 204]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Seleccione un fármaco: TMC, tono vascular y FSC neto</h3></div>
    <div data-viz="f48_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Propofol.</b> La TMC disminuye; por el acoplamiento, el FSC también disminuye. Seleccione un fármaco. [[K1 s. 204]]</p>
    <p class="viz-foot">La longitud de las flechas indica solo la dirección; el umbral de CAM es aproximado [[K1 s. 204]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El propofol, el tiopental y el etomidato reducen la TMC y, por tanto, el FSC; la ketamina aumenta la TMC y puede aumentar el FSC. Los anestésicos volátiles son el único grupo que altera el acoplamiento entre la TMC y el FSC: reducen la TMC y a la vez dilatan las arteriolas. Por debajo de aproximadamente 1 CAM los dos efectos se compensan y el FSC no cambia; por encima, la reducción de la TMC es máxima y el FSC aumenta por la vasodilatación. El sevoflurano es el que tiene menor tendencia vasodilatadora. [[K1 s. 204]]</p>
    <p>El N₂O es un potente vasodilatador y además aumenta la TMC; el FSC aumenta de forma notable. Los opioides no tienen un efecto significativo sobre la TMC ni sobre el FSC. [[K1 s. 204]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-olcum">
  <h2>¿Cómo se mide el FSC?</h2>
  <p class="intro">En la clínica se utilizan sobre todo dos métodos: el Doppler transcraneal y la cateterización del bulbo yugular; el resto son métodos de imagen o de investigación. [[K1 s. 204–205]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cinco métodos: ¿qué miden y qué no pueden decir?</h3></div>
    <div data-viz="f48_olcum"></div>
    <p class="viz-cap" aria-live="polite"><b>Doppler transcraneal.</b> La sonda colocada en la sien mide, según el principio Doppler, la velocidad de la sangre en la arteria cerebral media; a partir de ella se estima el FSC de un hemisferio. Seleccione un método. [[K1 s. 204]]</p>
    <p class="viz-foot">Corte esquemático de la cabeza.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Doppler transcraneal:</b> con diferencia, el método clínico más frecuente; también se usa para detectar émbolos en la endarterectomía carotídea y para reconocer el vasoespasmo tras una hemorragia subaracnoidea. [[K1 s. 204]]</li>
      <li><b>Cateterización del bulbo yugular:</b> el bulbo es la dilatación de la vena yugular interna justo por debajo de la base del cráneo. Se accede con la técnica de Seldinger, como al colocar un catéter central, dirigiendo la aguja hacia la cabeza; se miden la presión de O₂, la saturación de O₂ de la Hb y el lactato. Indica la adecuación global del FSC en el hemisferio ipsilateral, pero no aporta información regional. [[K1 s. 204]]</li>
      <li><b>RMf y PET:</b> localizan las regiones activas mediante el acoplamiento flujo–metabolismo; la RMf distingue la sangre rica y pobre en O₂, y la PET emplea un análogo radiactivo de la glucosa. [[K1 s. 204–205]]</li>
      <li><b>Métodos de investigación:</b> la técnica de Kety–Schmidt aplica el principio de Fick con las concentraciones de N₂O arterial y venosa yugular y mide solo el FSC global. La desintegración del xenón-133 radiactivo inyectado se sigue con una gammacámara y proporciona el FSC regional. [[K1 s. 205]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: 15% y 50 mL/100 g/min, PPC = PAM − PIC, el rango de autorregulación de 50–150 mmHg y el desplazamiento de la curva, el mecanismo miogénico, los umbrales de isquemia, el flujo de la sustancia gris y blanca, los efectos de la PaCO₂ (3,5–8 kPa) y de la PaO₂ (8 kPa), el hematocrito de 0,3, los efectos de los fármacos y los límites de los métodos de medición. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz48-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz48-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz48-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d48-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué factores regulan el flujo sanguíneo cerebral? ¿Podría dibujar la curva de autorregulación y explicar el efecto de los fármacos anestésicos sobre este flujo?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Cifras y ecuaciones.</b> FSC = 15% del gasto cardiaco (≈ 750 mL/min), 50 mL/100 g/min; PPC = PAM − PIC = FSC × RVC. [[K1 s. 202]]</li>
    <li><b>Autorregulación.</b> FSC constante con PPC de 50–150 mmHg; mecanismo miogénico; por encima de 150, dependiente de la presión; por debajo de 50, isquemia; desplazamiento hacia la derecha en la hipertensión crónica y hacia la izquierda en el recién nacido. [[K1 s. 202]]</li>
    <li><b>Umbrales de isquemia.</b> &lt; 50 acidosis, &lt; 40 alteración de la síntesis de proteínas, &lt; 30 edema, &lt; 20 fallo de la bomba iónica, &lt; 10 muerte celular; pérdida de conciencia si el FSC se mantiene en 30 durante 5 segundos. [[K1 s. 203]]</li>
    <li><b>Acoplamiento flujo–metabolismo.</b> Sustancia gris 70, blanca 20 mL/100 g/min; CO₂, H⁺, K⁺, adenosina; el estado epiléptico y la fiebre aumentan el FSC, y lo reducen la anestesia general y la hipotermia. [[K1 s. 203]]</li>
    <li><b>Gases sanguíneos, hematocrito, sistema autónomo.</b> Relación lineal entre el FSC y la PaCO₂ en el intervalo de 3,5–8 kPa; vasodilatación con PaO₂ &lt; 8 kPa; hematocrito óptimo de 0,3; el control neurógeno influye poco. [[K1 s. 203–204]]</li>
    <li><b>Fármacos.</b> El propofol, el tiopental y el etomidato reducen el FSC; la ketamina puede aumentarlo; los volátiles alteran el acoplamiento (&lt; 1 CAM sin cambios, &gt; 1 CAM aumento; el sevoflurano, el que menos); el N₂O lo aumenta de forma notable; los opioides, sin efecto. [[K1 s. 204]]</li>
    <li><b>Medición.</b> Doppler transcraneal, bulbo yugular; RMf, PET; Kety–Schmidt, xenón-133. [[K1 s. 204–205]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Sitúe la PPC en el eje horizontal (0–200 mmHg) y el FSC en el vertical; trace una meseta plana a 50 mL/100 g/min entre 50 y 150 mmHg y desplace hacia la derecha la curva de la hipertensión crónica. Añada al lado las curvas PaCO₂–FSC (lineal entre 3,5 y 8 kPa) y PaO₂–FSC (ascendente por debajo de 8 kPa). [[K1 s. 202–203]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la hiperventilación reduce el FSC y por qué es perjudicial en exceso? ¿Por qué la hipotensión es más peligrosa en un paciente con hipertensión crónica? ¿Qué anestésico volátil elegiría en neuroanestesia? ¿Qué información no aporta una muestra del bulbo yugular? Todas las respuestas están en los apartados anteriores. [[K1 s. 202–204]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El cerebro recibe ≈ 15% del gasto cardiaco; el FSC normal es 50 mL/100 g/min y viene dado por el cociente PPC/RVC (PPC = PAM − PIC). [[K1 s. 202]]</li>
    <li>La autorregulación mantiene constante el FSC por vía miogénica con una PPC de 50–150 mmHg; la curva se desplaza hacia la derecha en la hipertensión crónica y hacia la izquierda en el recién nacido. [[K1 s. 202]]</li>
    <li>El cerebro es el órgano más sensible a la isquemia: al bajar el flujo de 50 a 10 mL/100 g/min aparecen acidosis, alteración de la síntesis de proteínas, edema, fallo de las bombas y muerte celular. [[K1 s. 203]]</li>
    <li>El flujo se acopla al metabolismo tanto a nivel regional como global; los mediadores del acoplamiento local son los metabolitos vasodilatadores. [[K1 s. 203]]</li>
    <li>El FSC varía de forma lineal con la PaCO₂ entre 3,5 y 8 kPa; aumenta de forma notable con una PaO₂ inferior a 8 kPa; el mejor hematocrito es 0,3. [[K1 s. 203–204]]</li>
    <li>Los inductores IV (salvo la ketamina) reducen el FSC; los volátiles alteran el acoplamiento y lo aumentan por encima de 1 CAM, el N₂O lo aumenta de forma notable y los opioides no lo afectan. [[K1 s. 204]]</li>
    <li>En la clínica se usan el Doppler transcraneal (un hemisferio, émbolos, vasoespasmo) y el bulbo yugular (adecuación global); Kety–Schmidt mide el FSC global y el xenón-133 el regional. [[K1 s. 204–205]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="48"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/47">← Capítulo 47 · Barrera hematoencefálica</a>
    <a href="#/dersler/fizyoloji/49">Siguiente: Capítulo 49 · Presión intracraneal y traumatismo craneoencefálico →</a>
  </nav>
</section>`,
};
