/* Fizyoloji Bölüm 24 · Oksijen toksisitesi (K1 İngilizce baskı s. 102–103).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz24.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz24-1'] = {
  no: 1, kok: 'Respecto a la toxicidad del oxígeno:', kagit: 'Paper A · fisiología, Capítulo 24', kaynak: '[[K1 s. 102–103]]',
  onermeler: [
    { t: 'La toxicidad del sistema nervioso central se conoce como efecto Lorrain Smith.', d: false, n: 'Falso. La toxicidad del SNC se denomina efecto Paul Bert; el efecto Lorrain Smith es el nombre de la toxicidad pulmonar (en el libro el nombre aparece como «Lorraine», Nota del Atlas). [[K1 s. 102]]' },
    { t: 'En el recién nacido prematuro, la toxicidad pulmonar del O₂ provoca displasia broncopulmonar.', d: true, n: 'Verdadero. En el niño mayor y en el adulto, en cambio, la toxicidad pulmonar se manifiesta como atelectasia por absorción y SDRA. [[K1 s. 102]]' },
    { t: 'La fibroplasia retrolental es otro nombre de la retinopatía del prematuro.', d: true, n: 'Verdadero. El efecto tóxico del O₂ sobre la retina del recién nacido provoca fibroplasia retrolental, es decir, retinopatía del prematuro (ROP). [[K1 s. 102]]' },
    { t: 'Respirar O₂ hiperbárico puede causar convulsiones y pérdida de conciencia.', d: true, n: 'Verdadero. Es la toxicidad del SNC (efecto Paul Bert). Como las consecuencias de perder la conciencia bajo el agua son graves, los buceadores son especialmente sensibles a esta toxicidad. [[K1 s. 102–103]]' },
    { t: 'El riesgo de toxicidad aumenta con la presión del O₂ inspirado y es independiente del tiempo de exposición.', d: false, n: 'Falso. El riesgo aumenta cuanto mayor es la presión parcial del O₂ inspirado y cuanto más se prolonga la exposición; ambos factores lo determinan en conjunto. [[K1 s. 102]]' },
  ],
};
VERI.sorular['fiz24-2'] = {
  no: 2, kok: 'Respecto a la molécula de O₂, las especies reactivas de oxígeno (ERO) y los antioxidantes:', kagit: 'Paper A · fisiología, Capítulo 24', kaynak: '[[K1 s. 102]]',
  onermeler: [
    { t: 'El peróxido de hidrógeno no se considera una especie reactiva de oxígeno porque no tiene electrones desapareados.', d: false, n: 'Falso. El libro incluye el H₂O₂ entre las ERO, junto con el anión superóxido y el radical hidroxilo. El H₂O₂ no es un radical libre, pero sí un producto intermedio reactivo; en presencia de hierro puede convertirse en radical hidroxilo (Nota del Atlas). [[K1 s. 102]]' },
    { t: 'La reducción del O₂ a dos moléculas de agua requiere cuatro electrones, y el O₂ los recibe de uno en uno.', d: true, n: 'Verdadero. Con cada electrón cambia de estado de oxidación; los productos intermedios conocidos son el anión superóxido, el peróxido de hidrógeno y el radical hidroxilo. [[K1 s. 102]]' },
    { t: 'El ácido ascórbico (vitamina C) es uno de los sistemas antioxidantes endógenos más importantes del organismo.', d: false, n: 'Falso. La vitamina C es un antioxidante exógeno que se obtiene con la dieta. Los sistemas endógenos más importantes son los del glutatión, la catalasa y la superóxido dismutasa. [[K1 s. 102]]' },
    { t: 'Se denomina estallido respiratorio al consumo de O₂ de los fagocitos cuando sintetizan ERO y las liberan al fagosoma.', d: true, n: 'Verdadero. Los neutrófilos y los macrófagos matan las bacterias fagocitadas sintetizando ERO y liberándolas dentro del fagosoma; el consumo de O₂ de este proceso es el estallido respiratorio. [[K1 s. 102]]' },
    { t: 'Como los electrones desapareados del O₂ son muy reactivos, el O₂ no necesita iones metálicos para captar electrones.', d: false, n: 'Falso. Los electrones desapareados del O₂ son poco reactivos; para aceptar electrones, el O₂ necesita la ayuda de iones metálicos (como los de las metaloproteínas). En la cadena de transporte de electrones lo hace la citocromo c oxidasa (complejo IV). [[K1 s. 102]]' },
  ],
};
VERI.sorular['fiz24-3'] = {
  no: 3, kok: 'Respecto al límite seguro de O₂, los cuidados intensivos y la bleomicina:', kagit: 'Paper A · fisiología, Capítulo 24', kaynak: '[[K1 s. 102–103]]',
  onermeler: [
    { t: 'Se considera seguro que la presión parcial del O₂ inspirado sea inferior a 50 kPa.', d: true, n: 'Verdadero. A presión atmosférica este límite equivale a una FiO₂ del 50%. El riesgo aumenta cuanto mayor es la presión del O₂ inspirado y cuanto más se prolonga la exposición. [[K1 s. 102]]' },
    { t: 'En voluntarios sanos se ha demostrado una disminución de la función pulmonar tras respirar O₂ al 100% durante 24 horas.', d: true, n: 'Verdadero. Tras 48 horas de exposición a O₂ al 100% pueden aparecer signos precoces de SDRA; sin embargo, el tiempo y la FiO₂ necesarios para que haya toxicidad varían notablemente de un paciente a otro. [[K1 s. 103]]' },
    { t: 'En un paciente hipoxémico no debe superarse una FiO₂ de 0,5 para evitar la toxicidad del O₂.', d: false, n: 'Falso. Las guías recomiendan mantener la FiO₂ por debajo del 50% siempre que sea posible y acortar la exposición si hace falta una FiO₂ mayor; pero en un paciente hipoxémico nunca se escatima el O₂ a alta concentración por miedo a la toxicidad. [[K1 s. 103]]' },
    { t: 'En un paciente tratado con bleomicina, si el O₂ es estrictamente necesario, se titula para una SaO₂ de 88–92%.', d: true, n: 'Verdadero. Estos pacientes llevan una tarjeta de aviso: si es posible no se administra O₂ y, si hace falta, se titula hasta una SaO₂ de 88–92%. [[K1 s. 103]]' },
    { t: 'La bleomicina quela el hierro; el complejo bleomicina–hierro reacciona con el O₂ y genera ERO que fragmentan el ADN.', d: true, n: 'Verdadero. Las ERO formadas son el superóxido y el radical hidroxilo (el libro escribe «hydroxide»; lo correcto es radical hidroxilo, Nota del Atlas). Aun así, la relación entre la bleomicina y la lesión pulmonar asociada al O₂ es controvertida y el mecanismo no está del todo resuelto. [[K1 s. 103]]' },
  ],
};

const D24_NAV = [
  ['d24-tanim', 'Órganos diana'], ['d24-ros', 'O₂ y ERO'], ['d24-antioks', 'Antioxidantes'],
  ['d24-yarar', 'ERO útiles'], ['d24-doz', '¿Cuánto O₂?'], ['d24-bleo', 'Bleomicina'],
  ['d24-p1', 'Part I'], ['d24-p2', 'Part II'], ['d24-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/24'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 24', baslik: 'Toxicidad del oxígeno',
  lede: 'El O₂ respirado a presiones parciales altas puede ser nocivo. Este capítulo trata los órganos diana, el daño causado por las especies reactivas de oxígeno y las defensas frente a ellas, el límite seguro, la práctica en cuidados intensivos y la relación con la bleomicina. [[K1 s. 102–103]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D24_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d24-tanim">
  <h2>¿Qué es la toxicidad del oxígeno?</h2>
  <p class="intro">Respirar O₂ a una presión parcial alta puede dañar muchos órganos; los tres que se afectan con mayor frecuencia son el sistema nervioso central (SNC), los pulmones y la retina. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Tres órganos diana, tres cuadros</h3></div>
    <div data-viz="f24_organlar"></div>
    <p class="viz-cap">Toque un órgano: aparecen el nombre y el cuadro de la toxicidad. [[K1 s. 102]]</p>
    <p class="viz-foot">La silueta es esquemática.</p>
  </div>
  <div class="blk-body">
    <p>La toxicidad del SNC (<b>efecto Paul Bert</b>) causa convulsiones y pérdida de conciencia al respirar O₂ hiperbárico. La toxicidad pulmonar (<b>efecto Lorrain Smith</b>) varía con la edad: displasia broncopulmonar en el recién nacido prematuro y, en el niño mayor y el adulto, atelectasia por absorción y síndrome de distrés respiratorio agudo (SDRA). En la retina del recién nacido se desarrolla la fibroplasia retrolental, es decir, la retinopatía del prematuro (ROP). [[K1 s. 102]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro escribe «Lorraine Smith»; el patólogo escocés que describió la toxicidad pulmonar en 1899 se llamaba James Lorrain Smith.</div>
</section>

<section class="wrap blk ders-sec" id="d24-ros">
  <h2>La molécula de O₂ y las especies reactivas de oxígeno</h2>
  <p class="intro">La toxicidad nace de la estructura particular de la molécula de O₂: al reducirse a agua, el O₂ recibe cuatro electrones de uno en uno y por el camino se forman productos intermedios reactivos. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cuatro electrones para el O₂: pasos intermedios y fuga</h3></div>
    <div data-viz="f24_elektron"></div>
    <p class="viz-cap" aria-live="polite">Con «Siguiente» añada un electrón cada vez al O₂. En la vista «Libre» los productos intermedios escapan hacia las dianas; en la vista «En el complejo IV» los electrones se transfieren en el centro metálico. [[K1 s. 102]]</p>
    <p class="viz-foot">Los balances de protones y la retención de los productos intermedios en el complejo IV son adiciones del atlas. Los dibujos son esquemáticos; el punto es un electrón desapareado.</p>
  </div>
  <div class="blk-body">
    <p>Cada uno de los dos átomos de oxígeno del O₂ tiene un electrón desapareado en su capa externa; eso hace que el O₂ sea <b>paramagnético</b>. Las moléculas con electrones desapareados (<b>radicales libres</b>) suelen ser muy reactivas; los del O₂, en cambio, son poco reactivos, y el O₂ necesita iones metálicos (p. ej., los de las metaloproteínas) para aceptar electrones. Al final de la cadena de transporte de electrones realiza esta transferencia la <b>citocromo c oxidasa (complejo IV)</b>, que contiene cobre, y se forma agua. [[K1 s. 102]]</p>
    <p>En el camino O₂ → 2 H₂O los productos intermedios conocidos son el <b>anión superóxido (O₂•⁻)</b>, el <b>peróxido de hidrógeno (H₂O₂)</b> y el <b>radical libre hidroxilo (OH•)</b>; en conjunto se denominan <b>especies reactivas de oxígeno (ERO)</b>. Las ERO también se forman con la radiación ionizante. Se piensa que la toxicidad se debe al daño que las ERO causan a los ácidos nucleicos, los ácidos grasos, los aminoácidos y las enzimas con grupos sulfhidrilo. [[K1 s. 102]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El H₂O₂ no tiene electrones desapareados, es decir, no es un radical libre. Aun así, atraviesa fácilmente las membranas y, en presencia de Fe²⁺, se convierte en el radical hidroxilo, la ERO más reactiva (reacción de Fenton).</div>
</section>

<section class="wrap blk ders-sec" id="d24-antioks">
  <h2>La defensa antioxidante del organismo</h2>
  <p class="intro">Los sistemas antioxidantes eliminan las ERO; en los periodos de estrés oxidativo las ERO los desbordan y se produce daño celular. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Producción y eliminación: ¿cuándo se rompe el equilibrio?</h3></div>
    <div data-viz="f24_denge"></div>
    <p class="viz-cap" aria-live="polite">Aumente la FiO₂ y las fuentes adicionales, y desactive las defensas: cuando la producción supera la eliminación, el exceso de ERO llega a las dianas y el daño se acumula. [[K1 s. 102]]</p>
    <p class="viz-foot">Modelo esquemático con unidades arbitrarias; las capacidades se eligieron para que el desbordamiento empiece justo por encima del límite de 50 kPa (FiO₂ ≈ 0,6) [[K1 s. 102]]. La SOD convierte el superóxido en H₂O₂, y la catalasa y el glutatión convierten el H₂O₂ en agua (adición del atlas); el modelo dibuja los tres como filtros.</p>
  </div>
  <div class="blk-body">
    <p>Los antioxidantes <b>exógenos</b> se obtienen con la dieta; un ejemplo es el ácido ascórbico (vitamina C). El organismo dispone de varios sistemas <b>endógenos</b> frente al estrés oxidativo; los más importantes son los sistemas del <b>glutatión</b>, la <b>catalasa</b> y la <b>superóxido dismutasa (SOD)</b>. [[K1 s. 102]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-yarar">
  <h2>¿Aprovecha el organismo las ERO?</h2>
  <p class="intro">Sí: pese a su posible toxicidad, las ERO también son necesarias para el funcionamiento normal del organismo. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Dos células, dos tareas</h3></div>
    <div data-viz="f24_yarar"></div>
    <p class="viz-cap">A la izquierda, el fagocito; a la derecha, la célula folicular tiroidea; las flechas muestran el camino que siguen el O₂ y las ERO. [[K1 s. 102]]</p>
    <p class="viz-foot">Los dibujos de las células son esquemáticos.</p>
  </div>
  <div class="blk-body">
    <p>Los neutrófilos y los macrófagos matan las bacterias fagocitadas sintetizando ERO y liberándolas en el fagosoma; el consumo de O₂ de este proceso se denomina <b>estallido respiratorio</b> (respiratory burst). Las células foliculares tiroideas sintetizan H₂O₂ y lo usan para oxidar los aniones yoduro (I⁻) a yodo (I₂) (Capítulo 81). [[K1 s. 102]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-doz">
  <h2>¿Cuánto oxígeno es nocivo?</h2>
  <p class="intro">El riesgo aumenta cuanto mayor es la presión parcial del O₂ inspirado y cuanto más se prolonga la exposición; <b>por debajo de 50 kPa</b> (FiO₂ del 50% a presión atmosférica) se considera seguro. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Presión del O₂ inspirado: FiO₂, presión ambiental y tiempo</h3></div>
    <div data-viz="f24_doz"></div>
    <p class="viz-cap" aria-live="polite">Cambie la FiO₂, el tiempo y, en la vista «Buceo», la profundidad; los ejemplos predefinidos cargan las cifras del libro. [[K1 s. 102–103]]</p>
    <p class="viz-foot">O₂ inspirado = FiO₂ × presión ambiental, sin descontar el vapor de agua [[K1 s. 102]]; nivel del mar 101,3 kPa [[K1 s. 77]]; bajo el agua la presión aumenta 100 kPa cada 10 m [[K1 s. 434]]. La sombra de riesgo y la línea de 101,3 kPa (hiperbárica) son esquemáticas, no umbrales. 13,7 m y 5,5 m son solo las profundidades a las que se superan los 50 kPa; el límite que se usa en el buceo es ≈ 140 kPa (adición del atlas).</p>
  </div>
  <div class="blk-body">
    <p>Los buceadores son especialmente sensibles a la toxicidad del SNC: respiran el gas a presión hiperbárica y las consecuencias de perder la conciencia bajo el agua son graves. Por eso calculan los tiempos máximos de exposición al O₂ según la profundidad de la inmersión y el tiempo total bajo el agua. [[K1 s. 103]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Importancia clínica · cuidados intensivos y oxigenación</span>
    <p style="margin-top:8px">En voluntarios sanos pueden observarse una disminución de la función pulmonar tras 24 horas de O₂ al 100% y signos precoces de SDRA tras 48 horas. Sin embargo, el tiempo y la FiO₂ necesarios para que haya toxicidad varían notablemente de un paciente a otro. [[K1 s. 103]]</p>
    <ul style="margin-top:8px">
      <li>La mayoría de las guías de cuidados intensivos recomiendan mantener la FiO₂ <b>por debajo del 50%</b> siempre que sea posible; si hace falta una FiO₂ mayor, se <b>reduce al mínimo el tiempo</b>. [[K1 s. 103]]</li>
      <li>En un paciente hipoxémico el O₂ a alta concentración <b>nunca se escatima</b> por miedo a la toxicidad. [[K1 s. 103]]</li>
      <li>En anestesia se evita el O₂ al 100%: al eliminarse el N₂ que mantiene abierto el alvéolo, el gas situado tras las vías aéreas pequeñas que se cierran pasa a la sangre y el alvéolo se colapsa (atelectasia por absorción, Capítulo 26). [[K1 s. 108–109]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-bleo">
  <h2>Bleomicina y toxicidad del oxígeno</h2>
  <p class="intro">En un paciente que ha recibido bleomicina y que luego necesita O₂ adicional (p. ej., neumonía, anestesia general) parece aumentar el riesgo de fibrosis pulmonar de rápida evolución y potencialmente mortal; por eso se restringe el O₂. [[K1 s. 103]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Bleomicina, hierro y O₂: paso a paso</h3></div>
    <div data-viz="f24_bleomisin"></div>
    <p class="viz-cap" aria-live="polite">Siga paso a paso cómo el complejo bleomicina–hierro genera ERO; en el último paso mueva el control de SaO₂ para encontrar el intervalo objetivo. [[K1 s. 103]]</p>
    <p class="viz-foot">Los dibujos de la molécula, el ADN y el pulmón son esquemáticos. El vínculo «O₂ adicional → más ERO» del paso 5 es en el libro solo una explicación posible, no un mecanismo demostrado. [[K1 s. 103]]</p>
  </div>
  <div class="blk-body">
    <p>La bleomicina es un fármaco quimioterápico usado en el linfoma de Hodgkin y el carcinoma testicular; su efecto adverso más grave es la fibrosis pulmonar, que suele aparecer en los primeros 6 meses de tratamiento. Los pacientes que lo han recibido llevan una <b>tarjeta de aviso</b>: si es posible no se administra O₂ y, si es estrictamente necesario, se titula hasta una <b>SaO₂ de 88–92%</b>. [[K1 s. 103]]</p>
    <p>La relación entre la bleomicina y la lesión pulmonar asociada al O₂ es controvertida y el mecanismo no está del todo resuelto. Lo que se sabe es que la bleomicina actúa quelando el hierro: el complejo bleomicina–hierro reacciona con el O₂ y produce ERO (superóxido y radical hidroxilo) que cortan el ADN. Es perfectamente posible que el O₂ administrado provoque un exceso de ERO que supere los mecanismos protectores. [[K1 s. 103]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro cita estas ERO como «superoxide and hydroxide»; lo correcto es radical hidroxilo (OH•). El ion hidróxido (OH⁻) no tiene electrones desapareados y no es una ERO.</div>
</section>

<section class="wrap blk ders-sec" id="d24-p1">
  <h2>En la Part I</h2>
  <p class="intro">En este capítulo breve, para las MTF conviene recordar: los efectos Paul Bert y Lorrain Smith, los cuadros pulmonares según la edad, la lista de ERO (incluido el H₂O₂), la regla de los cuatro electrones, los antioxidantes exógenos y endógenos, el estallido respiratorio, el límite de 50 kPa, los datos de 24 y 48 horas, el principio de no escatimar O₂ en la hipoxemia y la SaO₂ de 88–92% con bleomicina. Las preguntas siguientes se escribieron para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz24-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz24-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz24-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d24-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es la toxicidad del oxígeno y cómo se produce? ¿Cómo la tiene en cuenta en su práctica de anestesia y cuidados intensivos?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y órganos diana.</b> Efectos nocivos del O₂ respirado a una presión parcial alta. SNC (Paul Bert; convulsiones y pérdida de conciencia con O₂ hiperbárico), pulmón (Lorrain Smith; displasia broncopulmonar en el prematuro, atelectasia por absorción y SDRA en el niño mayor y el adulto), retina (fibroplasia retrolental, es decir, ROP). [[K1 s. 102]]</li>
    <li><b>Estructura de la molécula.</b> Dos electrones desapareados y paramagnetismo. Los radicales libres son muy reactivos, pero los electrones desapareados del O₂ son poco reactivos: para aceptar electrones hacen falta iones metálicos; en la cadena de transporte de electrones la citocromo c oxidasa (complejo IV) reduce el O₂ a agua. [[K1 s. 102]]</li>
    <li><b>Dibuje cómo se forman las ERO.</b> Para 2 H₂O hacen falta cuatro electrones, de uno en uno: O₂ → O₂•⁻ → H₂O₂ → OH• → 2 H₂O. La radiación ionizante también produce ERO. Dianas: ácidos nucleicos, ácidos grasos, aminoácidos, enzimas con grupos sulfhidrilo. [[K1 s. 102]]</li>
    <li><b>Defensa.</b> Antioxidantes exógenos (vitamina C) y endógenos (glutatión, catalasa, SOD); en el estrés oxidativo se supera la capacidad y se produce daño celular. [[K1 s. 102]]</li>
    <li><b>Dosis: presión y tiempo.</b> O₂ inspirado &lt;50 kPa (FiO₂ 0,5 a 1 atm) es seguro. Con O₂ al 100%, en voluntarios sanos la función pulmonar disminuye a las 24 horas y a las 48 horas aparecen signos precoces de SDRA; la variabilidad individual es grande. Durante la inmersión, la presión ambiental aumenta 100 kPa cada 10 m; el buceador calcula el tiempo máximo de exposición según la profundidad y el tiempo total. [[K1 s. 102–103, 434]]</li>
    <li><b>En la práctica.</b> FiO₂ &lt;0,5 siempre que sea posible y, si es mayor, el menor tiempo posible; en la hipoxemia el O₂ nunca se escatima; en anestesia el O₂ al 100% favorece la atelectasia por absorción. Bleomicina: tarjeta de aviso, si es posible sin O₂ y, si hace falta, SaO₂ de 88–92%; el mecanismo posible es que el complejo bleomicina–hierro genere ERO con el O₂. [[K1 s. 103, 109]]</li>
    <li><b>Para concluir, explique también los efectos beneficiosos.</b> Las ERO no son solo nocivas: estallido respiratorio en los fagocitos y oxidación del yoduro a yodo con H₂O₂ en el tiroides. [[K1 s. 102]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es la escalera de los cuatro electrones: O₂ → O₂•⁻ → H₂O₂ → OH• → 2 H₂O; escriba «+e⁻» sobre cada flecha, «ERO» bajo los productos intermedios y añada al lado dónde intervienen la SOD, la catalasa y el glutatión. Si sobra tiempo, dibuje el gráfico de presión del O₂ inspirado frente al tiempo con el límite de 50 kPa y las marcas de 24 y 48 horas con O₂ al 100%.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué es paramagnético el O₂? ¿Cómo se produce la atelectasia por absorción y cómo se reduce en anestesia? ¿Para qué usa el organismo las ERO? ¿Cómo calcularía la presión del O₂ inspirado en un buceador? ¿Cómo administraría O₂ a un paciente tratado con bleomicina? Todas las respuestas están en las secciones anteriores. [[K1 s. 102–103]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La toxicidad del O₂ afecta con más frecuencia a tres sistemas: SNC (Paul Bert; convulsiones y pérdida de conciencia con O₂ hiperbárico), pulmón (Lorrain Smith; displasia broncopulmonar en el prematuro, atelectasia por absorción y SDRA en el niño mayor y el adulto) y retina (fibroplasia retrolental, es decir, ROP). [[K1 s. 102]]</li>
    <li>Los dos electrones desapareados del O₂ lo hacen paramagnético; estos electrones son poco reactivos y el O₂ necesita iones metálicos para captar electrones (complejo IV en la cadena de transporte de electrones). [[K1 s. 102]]</li>
    <li>Para 2 H₂O se captan cuatro electrones de uno en uno; los productos intermedios son el anión superóxido, el H₂O₂ y el radical hidroxilo (ERO). La radiación ionizante también produce ERO. [[K1 s. 102]]</li>
    <li>Las ERO dañan los ácidos nucleicos, los ácidos grasos, los aminoácidos y las enzimas con –SH. La defensa son los antioxidantes exógenos (vitamina C) y endógenos (glutatión, catalasa, SOD); en el estrés oxidativo se supera su capacidad. [[K1 s. 102]]</li>
    <li>Las ERO también son útiles: estallido respiratorio en los fagocitos y oxidación de I⁻ a I₂ con H₂O₂ en el tiroides. [[K1 s. 102]]</li>
    <li>O₂ inspirado &lt;50 kPa (FiO₂ 0,5 a 1 atm) es seguro; el riesgo aumenta con la presión y el tiempo. Durante la inmersión, la presión ambiental aumenta 100 kPa cada 10 m; el buceador calcula el tiempo máximo de exposición al O₂ según la profundidad y el tiempo total. [[K1 s. 102–103, 434]]</li>
    <li>Con O₂ al 100%, la función pulmonar disminuye a las 24 horas y pueden verse signos precoces de SDRA a las 48 horas. Siempre que sea posible, se mantiene la FiO₂ &lt;0,5 y, si es mayor, se limita la duración de la exposición; en la hipoxemia el O₂ nunca se escatima. [[K1 s. 103]]</li>
    <li>La bleomicina (linfoma de Hodgkin, carcinoma testicular) produce fibrosis pulmonar; el riesgo parece aumentar en quienes reciben después O₂ adicional: tarjeta de aviso, si es posible sin O₂ y, si hace falta, SaO₂ de 88–92%. El complejo bleomicina–hierro reacciona con el O₂ y genera ERO que fragmentan el ADN. [[K1 s. 103]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="24"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/23">← Capítulo 23 · Circulación pulmonar</a>
    <a href="#/dersler/fizyoloji/25">Siguiente: Capítulo 25 · Insuficiencia ventilatoria →</a>
  </nav>
</section>`,
};
