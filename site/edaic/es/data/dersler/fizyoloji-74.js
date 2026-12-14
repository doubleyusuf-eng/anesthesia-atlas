/* Fizyoloji Bölüm 74 · Anemi ve polisitemi (K1 İngilizce baskı s. 356–359).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz74-1'] = {
  no: 1, kok: 'Sobre la eritropoyesis y la definición de anemia:', kagit: 'Paper A · fisiología, Capítulo 74', kaynak: '[[K1 s. 356]]',
  onermeler: [
    { t: 'El reticulocito conserva el núcleo y mantiene la síntesis de Hb gracias al ADN nuclear.', d: false, n: 'Falso. El reticulocito ha perdido el núcleo; mantiene la síntesis de Hb con el ARN ribosómico que persiste en el citoplasma y, tras 1–2 días en la circulación, pierde también el ARN y se convierte en eritrocito maduro. [[K1 s. 356]]' },
    { t: 'En el eritroblasto, las cadenas de globina se sintetizan en el citoplasma y el hemo, que requiere hierro, en la mitocondria.', d: true, n: 'Verdadero. Los eritroblastos empiezan a sintetizar Hb en las fases tempranas de la maduración. [[K1 s. 356]]' },
    { t: 'Aproximadamente el 10% de la EPO se secreta en el hígado, y esta parte cobra importancia en la insuficiencia renal terminal.', d: true, n: 'Verdadero. La EPO es una glucoproteína que se secreta sobre todo en el riñón, en respuesta a la hipoxemia. [[K1 s. 356]]' },
    { t: 'En la anemia de la enfermedad renal terminal los eritrocitos son microcíticos e hipocrómicos.', d: false, n: 'Falso. La EPO es insuficiente y los eritrocitos son normocíticos; el cuadro microcítico hipocrómico es propio de la deficiencia de hierro. [[K1 s. 356]]' },
    { t: 'Según la OMS, el umbral de anemia en la mujer no gestante es una Hb de 120 g/L.', d: true, n: 'Verdadero. En el varón el umbral es de 130 g/L; la definición tiene en cuenta el sexo, la gestación y la altitud. [[K1 s. 356]]' },
  ],
};
VERI.sorular['fiz74-2'] = {
  no: 2, kok: 'Sobre las causas de anemia y la gestión de la sangre del paciente:', kagit: 'Paper A · fisiología, Capítulo 74', kaynak: '[[K1 s. 356–357]]',
  onermeler: [
    { t: 'La hemólisis eritrocitaria ocurre con más frecuencia en el bazo, de forma extravascular, que dentro de los vasos.', d: true, n: 'Verdadero. En la esferocitosis, la drepanocitosis y el déficit de G6PD, el bazo elimina las células anormales. [[K1 s. 356–357]]' },
    { t: 'La transfusión de sangre ABO incompatible produce una hemólisis extravascular en el bazo.', d: false, n: 'Falso. La incompatibilidad ABO es una reacción de hemólisis intravascular mediada por anticuerpos. [[K1 s. 357]]' },
    { t: 'En el déficit de G6PD, el Fe³⁺ de la Hb se reduce a Fe²⁺ y el bazo destruye los eritrocitos.', d: false, n: 'Falso. La dirección es la contraria: parte del Fe²⁺ de la Hb se oxida a Fe³⁺ y se forma MetHb; el bazo hemoliza las células con MetHb. [[K1 s. 357]]' },
    { t: 'El NICE recomienda un umbral de transfusión postoperatoria de 90 g/L en el paciente estable.', d: false, n: 'Falso. El umbral es de 70 g/L, y de 80 g/L en la enfermedad cardiovascular; en el paciente estable sin hemorragia activa se recomienda la estrategia de una sola unidad. [[K1 s. 357]]' },
    { t: 'La causa más frecuente de anemia preoperatoria es la deficiencia de hierro, y la masa eritrocitaria puede optimizarse con hierro intravenoso.', d: true, n: 'Verdadero. Es el primer paso de la gestión de la sangre del paciente. [[K1 s. 357]]' },
  ],
};
VERI.sorular['fiz74-3'] = {
  no: 3, kok: 'Sobre el metabolismo del hierro y la policitemia:', kagit: 'Paper A · fisiología, Capítulo 74', kaynak: '[[K1 s. 357–358]]',
  onermeler: [
    { t: 'La mayor parte del hierro corporal se almacena en el hígado como ferritina y hemosiderina.', d: false, n: 'Falso. El 60–70% del hierro está en la Hb; el 20–30% se almacena en el hígado y el 5–10% se encuentra en la mioglobina y las enzimas. [[K1 s. 357]]' },
    { t: 'Con hepcidina alta, el Fe²⁺ no puede salir del enterocito, queda retenido en la ferritina y se elimina cuando la célula de la mucosa se descama.', d: true, n: 'Verdadero. La hepcidina se une a la ferroportina, el canal basolateral del hierro, y la bloquea. [[K1 s. 358]]' },
    { t: 'Las sales de Fe³⁺ permanecen solubles al pH del duodeno y entran con facilidad en el enterocito.', d: false, n: 'Falso. El Fe³⁺ precipita por encima de pH 3; el enterocito solo capta Fe²⁺. Por eso los preparados de hierro son sales ferrosas. [[K1 s. 358]]' },
    { t: 'La policitemia es un hematocrito persistentemente superior a 0,51 en el varón y a 0,48 en la mujer.', d: true, n: 'Verdadero. El hematocrito refleja la proporción de eritrocitos respecto al plasma. [[K1 s. 358]]' },
    { t: 'La policitemia secundaria conlleva un riesgo de trombosis tan alto como la policitemia primaria.', d: false, n: 'Falso. En la policitemia secundaria la viscosidad aumenta, pero el riesgo de trombosis no parece aumentado; el riesgo es claramente alto en la policitemia primaria (PV). [[K1 s. 358]]' },
  ],
};

const D74_NAV = [
  ['d74-eritro', 'Eritropoyesis y EPO'], ['d74-neden', 'Anemia y sus causas'], ['d74-sonuc', 'Consecuencias de la anemia'],
  ['d74-pbm', 'Gestión de la sangre del paciente'], ['d74-demir', 'Equilibrio del hierro'], ['d74-emilim', 'Absorción y hepcidina'],
  ['d74-poli', 'Policitemia'], ['d74-prv', 'PV y anestesia'],
  ['d74-p1', 'Part I'], ['d74-p2', 'Part II'], ['d74-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/74'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 7 · Capítulo 74', baslik: 'Anemia y policitemia',
  lede: 'La masa eritrocitaria depende del equilibrio entre la producción en la médula ósea y las pérdidas, y del aporte de hierro. Cuando el equilibrio se desplaza, aparece anemia o policitemia; ambas tienen repercusión en anestesia. [[K1 s. 356–359]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D74_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d74-eritro">
  <h2>Producción de eritrocitos y eritropoyetina</h2>
  <p class="intro">La eritropoyesis es una secuencia de diferenciación que, en la médula ósea, va de la célula madre al eritrocito maduro; su ritmo lo fija la eritropoyetina (EPO), que responde a la hipoxemia. [[K1 s. 356]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la célula madre al eritrocito y ciclo de la EPO</h3></div>
    <div data-viz="f74_eritropoez"></div>
    <p class="viz-cap" aria-live="polite"><b>Célula madre.</b> La célula madre hematopoyética pluripotente común se diferencia en precursores mieloides comprometidos con la eritropoyesis. Avance paso a paso. [[K1 s. 356]]</p>
    <p class="viz-foot">Secuencia esquemática; los tamaños celulares y los tiempos no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los precursores se llaman primero <b>BFU-E</b> (unidad formadora de brotes eritroides) y después <b>CFU-E</b> (unidad formadora de colonias eritroides), y pasan a las fases de eritroblasto. Para la síntesis de ADN del eritroblasto se necesitan vitamina B12 y folato. La síntesis de Hb empieza pronto: las cadenas de globina se forman en el citoplasma y el hemo, que requiere hierro, en la mitocondria. [[K1 s. 356]]</p>
    <p>La penúltima célula es el <b>reticulocito</b>: no tiene núcleo, pero sigue fabricando Hb con el ARN ribosómico residual. Tras 1–2 días en la circulación pierde el ARN y, con él, la capacidad de fabricar Hb, y se convierte en eritrocito maduro. [[K1 s. 356]]</p>
    <p>La EPO es una glucoproteína que, ante la hipoxemia, se secreta sobre todo en el riñón; aproximadamente el 10% procede del hígado, y esta parte cobra importancia en la insuficiencia renal terminal. Estimula la diferenciación de BFU-E y CFU-E; el aumento de la capacidad de transporte de O₂ corrige la hipoxemia. Es un circuito de retroalimentación negativa. [[K1 s. 356]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-neden">
  <h2>Anemia: definición y causas</h2>
  <p class="intro">La anemia aparece cuando la pérdida de eritrocitos supera la producción; las causas se agrupan en tres: producción insuficiente, hemólisis y hemorragia. [[K1 s. 356]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Balanza producción–pérdida</h3></div>
    <div data-viz="f74_nedenler"></div>
    <p class="viz-cap" aria-live="polite"><b>Equilibrio.</b> Mientras la producción compensa la pérdida, la Hb se mantiene estable. Seleccione un grupo de causas. [[K1 s. 356]]</p>
    <p class="viz-foot">Esquema cualitativo; la inclinación de la balanza no indica gravedad.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Definición: Hb por debajo de lo esperado, teniendo en cuenta el sexo, la gestación y la altitud. El umbral de la Organización Mundial de la Salud (OMS) es Hb &lt; 130 g/L en el varón y &lt; 120 g/L en la mujer no gestante. En los pacientes quirúrgicos la frecuencia llega al 60%. [[K1 s. 356]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Grupo</th><th>Ejemplo</th><th>¿Qué ocurre?</th></tr></thead>
    <tbody>
      <tr><td rowspan="4"><b>Producción insuficiente</b></td><td>Deficiencia de hierro</td><td>Síntesis de hemo insuficiente: eritrocitos escasos, microcíticos e hipocrómicos</td></tr>
      <tr><td>Deficiencia de folato o B12</td><td>Eritrocitos megaloblásticos</td></tr>
      <tr><td>Enfermedad renal terminal</td><td>EPO insuficiente; eritrocitos normocíticos</td></tr>
      <tr><td>Anemia de la enfermedad crónica</td><td>Las citocinas (sobre todo la IL-6) aumentan la hepcidina en el hígado: se atenúa la respuesta de los precursores a la EPO y disminuye la absorción digestiva de hierro</td></tr>
      <tr><td rowspan="6"><b>Hemólisis</b><br><span class="small muted">intravascular o, más a menudo, extravascular en el bazo</span></td><td>Anomalía hereditaria del eritrocito: esferocitosis hereditaria</td><td>El bazo elimina los eritrocitos de morfología anómala y se acorta su supervivencia</td></tr>
      <tr><td>Anomalía hereditaria de la Hb: drepanocitosis</td><td>El bazo destruye los drepanocitos; la vida media se acorta de forma notable</td></tr>
      <tr><td>Déficit enzimático: G6PD</td><td>Parte del Fe²⁺ de la Hb se oxida a Fe³⁺ y se forma MetHb (Capítulo 8); el bazo destruye estas células</td></tr>
      <tr><td>Reacción transfusional</td><td>Sangre ABO incompatible: hemólisis intravascular mediada por anticuerpos (Capítulo 73)</td></tr>
      <tr><td>Anemia hemolítica autoinmune</td><td>Los eritrocitos se destruyen por un ataque autoinmune</td></tr>
      <tr><td>Traumatismo mecánico</td><td>Circulación extracorpórea, disfunción valvular</td></tr>
      <tr><td rowspan="2"><b>Hemorragia</b></td><td>Aguda / crónica</td><td>Hemorragia posparto / carcinoma de colon, menstruación</td></tr>
      <tr><td>Cuidados intensivos</td><td>El muestreo repetido de sangre arterial contribuye de forma importante</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:6px">[[K1 s. 356–357]]</p>
</section>

<section class="wrap blk ders-sec" id="d74-sonuc">
  <h2>Consecuencias de la anemia</h2>
  <p class="intro">La anemia leve causa pocos problemas por sí misma; el verdadero peligro puede ser la enfermedad subyacente (p. ej., un carcinoma de colon), por lo que, si es posible, se investiga la causa. [[K1 s. 357]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué paciente, qué hallazgo?</h3></div>
    <div data-viz="f74_sonuc"></div>
    <p class="viz-cap" aria-live="polite"><b>Hemorragia aguda.</b> El cuadro es de hipovolemia: taquicardia, hipotensión, oliguria. Seleccione otra situación. [[K1 s. 357]]</p>
    <p class="viz-foot">Cuerpo esquemático; los hallazgos se muestran tal como los enumera el libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En la anemia crónica los hallazgos dependen de la gravedad. Si es leve, hay cansancio y disnea de esfuerzo. Si es grave, como la capacidad de transporte de O₂ disminuye, el gasto cardíaco debe aumentar; el paciente nota palpitaciones. En quienes tienen enfermedad coronaria o arterial periférica aparecen, respectivamente, angina o claudicación; puede desarrollarse insuficiencia cardíaca de gasto elevado. [[K1 s. 357]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-pbm">
  <h2>Importancia clínica: gestión de la sangre del paciente</h2>
  <p class="intro">Tanto la anemia perioperatoria como la transfusión son factores de riesgo independientes de resultados postoperatorios adversos; la gestión de la sangre del paciente (patient blood management) es un enfoque multidisciplinar que reduce las transfusiones innecesarias en tres pasos. [[K1 s. 357]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Antes, durante y después de la operación</h3></div>
    <div data-viz="f74_pbm"></div>
    <p class="viz-cap" aria-live="polite"><b>Preoperatorio.</b> Se optimiza la masa eritrocitaria. Avance paso a paso. [[K1 s. 357]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Antes:</b> la causa más frecuente de anemia preoperatoria es la deficiencia de hierro; se administra hierro intravenoso. <b>Durante:</b> la pérdida de sangre se reduce con cirugía mínimamente invasiva, agentes hemostáticos tópicos, antifibrinolíticos (ácido tranexámico) y recuperación celular (cell salvage); si se necesitan productos sanguíneos, la tromboelastografía orienta su uso. <b>Después:</b> el umbral transfusional del NICE es de 70 g/L, y de 80 g/L en la enfermedad cardiovascular; en el paciente estable sin hemorragia activa se recomienda la estrategia de «una sola unidad». [[K1 s. 357]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> En la guía NICE NG24, el umbral de 80 g/L (objetivo de 80–100 g/L) corresponde al síndrome coronario agudo. En los demás pacientes el umbral restrictivo es de 70 g/L (objetivo de 70–90 g/L).</div>
</section>

<section class="wrap blk ders-sec" id="d74-demir">
  <h2>Hierro: funciones, distribución y ciclo diario</h2>
  <p class="intro">De los 3–5 g de hierro del organismo, la mayor parte circula en la Hb; la pequeña cantidad que se absorbe se completa con el hierro recuperado de los eritrocitos destruidos. [[K1 s. 357–358]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Recorrido diario del hierro</h3></div>
    <div data-viz="f74_dongu"></div>
    <p class="viz-cap" aria-live="polite"><b>Ciclo.</b> De los 15 mg de la dieta solo se absorben 1–2 mg; la médula ósea utiliza 20 mg al día y la diferencia la cubre la recuperación. [[K1 s. 357–358]]</p>
    <p class="viz-foot">Flujo esquemático; el grosor de las flechas refleja de forma aproximada las cantidades. La barra de distribución es representativa (65% / 10% / 25%); las etiquetas son los rangos del libro. No existe una vía regulada de excreción de hierro; el hierro no absorbido se elimina con las heces.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El hierro tiene dos funciones: el transporte y almacenamiento de O₂ (Hb, mioglobina) y la catálisis de reacciones biológicas (citocromos, sitio activo de la catalasa y de la peroxidasa). Distribución: el 60–70% en la Hb, el 5–10% en la mioglobina y las enzimas con hierro, y el 20–30% almacenado en el hígado como ferritina y su producto de degradación, la hemosiderina. [[K1 s. 357]]</p>
    <p>En la gestación y en la deficiencia de hierro la absorción puede duplicarse. Aun así, la cantidad absorbida queda muy por debajo de lo que necesita la eritropoyesis, por lo que la conservación es esencial: el hierro liberado del eritrocito que ha cumplido su vida se transporta con la transferrina a la médula ósea y se reutiliza. [[K1 s. 357–358]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-emilim">
  <h2>Absorción duodenal y hepcidina</h2>
  <p class="intro">El organismo no tiene vía para eliminar hierro; su contenido solo se regula por la absorción, y esta por la hormona hepática hepcidina. [[K1 s. 358]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hierro en el enterocito: ajuste el nivel de hepcidina</h3></div>
    <div data-viz="f74_enterosit"></div>
    <p class="viz-cap" aria-live="polite"><b>Hepcidina baja.</b> Ferroportina abierta: el Fe²⁺ pasa a la circulación y se une a la transferrina como Fe³⁺. [[K1 s. 358]]</p>
    <p class="viz-foot">Célula esquemática; la luz está arriba y la sangre abajo. La relación entre el nivel de hepcidina y el flujo es un modelo cualitativo; el deslizador no tiene unidad. El tiempo de descamación no está a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las dos formas del hierro de la dieta se absorben en el duodeno. El <b>hemo</b> entra directamente en el enterocito mediante una proteína transportadora de hemo y el hierro se libera dentro de la célula. Las <b>sales de hierro</b> existen como Fe²⁺ (ferroso) y Fe³⁺ (férrico), pero el enterocito solo capta Fe²⁺: el Fe³⁺ precipita por encima de pH 3, es decir, en el duodeno. Por eso los preparados de hierro son sales ferrosas (p. ej., fumarato ferroso). [[K1 s. 357–358]]</p>
    <p>El quimo ácido que llega al duodeno facilita la reducción enzimática del Fe³⁺ a Fe²⁺. Los fármacos que reducen el ácido gástrico (p. ej., los inhibidores de la bomba de protones) disminuyen de forma notable el Fe²⁺ duodenal y producen deficiencia de hierro. [[K1 s. 358]]</p>
    <p>Cuando las reservas son bajas pasa más hierro por la membrana basolateral; cuando están llenas, la absorción se frena. Antes se creía que esta regulación residía en la propia mucosa (teoría del bloqueo mucoso); hoy se sabe que la hepcidina se une a la <b>ferroportina</b> (el canal basolateral del hierro) y la bloquea. En el plasma el Fe²⁺ se oxida a Fe³⁺ y, unido a la transferrina, se transporta adonde se necesita, como la médula ósea; el exceso se almacena en la ferritina intracelular. [[K1 s. 358]]</p>
    <p>Como no hay vía de excreción, en el paciente que recibe transfusiones regulares la sobrecarga de hierro puede ser un problema grave. En la hemocromatosis hereditaria la hepcidina es inadecuadamente baja y el hierro corporal aumenta; según el libro, aún no se sabe cómo regula el hepatocito la hepcidina ni qué se altera en esta enfermedad. [[K1 s. 358]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> La causa de la hemocromatosis hereditaria ya se conoce: la mayoría de los casos se debe a mutaciones del gen HFE; las mutaciones en los genes HFE y TFR2 y en los genes de la hemojuvelina y de la hepcidina (HAMP) reducen la producción de hepcidina en el hepatocito.</div>
</section>

<section class="wrap blk ders-sec" id="d74-poli">
  <h2>Policitemia y trombosis</h2>
  <p class="intro">La policitemia es una proporción persistentemente elevada de eritrocitos respecto al plasma (hematocrito): &gt; 0,51 en el varón y &gt; 0,48 en la mujer. [[K1 s. 358]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hematocrito, viscosidad y resistencia al flujo</h3></div>
    <div data-viz="f74_viskozite"></div>
    <p class="viz-cap" aria-live="polite"><b>Hematocrito 0,45.</b> Aumente el hematocrito: la viscosidad y la resistencia al flujo aumentan rápidamente. [[K1 s. 358]]</p>
    <p class="viz-foot">Modelo cualitativo: v(h) = 0,35 × exp(4h); el libro no da cifra ni fórmula de la viscosidad. La resistencia es proporcional a la viscosidad si los demás factores no cambian. La línea discontinua es el umbral de policitemia; los umbrales son de K1 s. 358.</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Primaria</span><p style="margin-top:8px">Debido a una anomalía, la médula ósea produce demasiados eritrocitos. Ejemplo: <b>policitemia vera (PV)</b>, enfermedad mieloproliferativa con eritropoyesis excesiva. [[K1 s. 358]]</p></div>
    <div class="card"><span class="tag clin">Secundaria</span><p style="margin-top:8px">El aumento de la EPO estimula la eritropoyesis. Suele deberse a hipoxemia crónica (gran altitud, tabaquismo, enfermedad respiratoria crónica, cardiopatía congénita) y, en ocasiones, a un tumor secretor de EPO. [[K1 s. 358]]</p></div>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En la policitemia primaria el riesgo de trombosis arterial y venosa es muy alto, por tres causas. <b>Hiperviscosidad:</b> según la ecuación de Hagen–Poiseuille, la viscosidad aumenta la resistencia al flujo; el flujo venoso lento predispone a la trombosis venosa y aumenta el trabajo del corazón. <b>Hipercoagulabilidad:</b> en la PV la cascada de la coagulación es anormal; el riesgo persiste aunque el hematocrito se normalice mediante extracciones de sangre venosa. <b>Trombocitosis:</b> en algunos pacientes con PV la producción de plaquetas es excesiva y aumenta el riesgo de trombosis arterial. [[K1 s. 358]]</p>
    <p>En la policitemia secundaria la viscosidad también aumenta, pero el riesgo de trombosis no parece aumentado. [[K1 s. 358]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-prv">
  <h2>Importancia clínica: anestesia en el paciente con PV</h2>
  <p class="intro">El paciente con PV tiene en el perioperatorio riesgo tanto de trombosis como de hemorragia; la preparación es distinta en la cirugía electiva y en la urgente. [[K1 s. 359]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del riesgo al plan quirúrgico</h3></div>
    <div data-viz="f74_prv"></div>
    <p class="viz-cap" aria-live="polite"><b>Trombosis.</b> Ictus, embolia pulmonar, infarto de miocardio, trombosis de las venas hepáticas y de la porta. Avance paso a paso. [[K1 s. 359]]</p>
    <p class="viz-foot">Flujo esquemático; la barra de hematocrito es una representación cualitativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Paradójicamente, como la función plaquetaria suele estar alterada, el riesgo de hemorragia también es alto. Antes de la cirugía electiva, se reduce la Hb a un nivel «normal» mediante flebotomía o fármacos como la hidroxicarbamida. Antes de la cirugía urgente se extrae sangre venosa y la sangre total retirada se repone con el mismo volumen de cristaloide. Como la coagulación y la función plaquetaria pueden estar alteradas, el bloqueo neuroaxial está relativamente contraindicado. [[K1 s. 359]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: pasos de la eritropoyesis y EPO, umbrales de anemia de la OMS, clasificación de las causas y morfología eritrocitaria, localización de la hemólisis, gestión de la sangre del paciente y umbrales del NICE, distribución y absorción del hierro, hepcidina–ferroportina, umbrales de policitemia, distinción entre primaria y secundaria, anestesia en la PV. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz74-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz74-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz74-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d74-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«A un paciente con resección de colon programada se le encuentra una Hb de 98 g/L. Defina la anemia y clasifique sus causas. ¿Cómo se absorbe y se regula el hierro? ¿Cómo prepararía a este paciente para la operación?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Hb inferior a la esperada según el sexo, la gestación y la altitud; OMS: varón &lt; 130 g/L, mujer no gestante &lt; 120 g/L; hasta el 60% en el paciente quirúrgico. [[K1 s. 356]]</li>
    <li><b>Producción.</b> Célula madre → BFU-E → CFU-E → eritroblasto (B12, folato; globina en el citoplasma, hemo en la mitocondria) → reticulocito → eritrocito; retroalimentación negativa con la EPO renal. [[K1 s. 356]]</li>
    <li><b>Causas.</b> Producción insuficiente (hierro, B12/folato, riñón, enfermedad crónica), hemólisis (sobre todo en el bazo), hemorragia (aguda, crónica; en este paciente, carcinoma de colon). [[K1 s. 356–357]]</li>
    <li><b>Consecuencias.</b> En la pérdida aguda, hipovolemia; en la crónica, cansancio, disnea, palpitaciones, aumento del GC; en el paciente coronario, angina e insuficiencia cardíaca de gasto elevado. [[K1 s. 357]]</li>
    <li><b>Hierro.</b> 3–5 g, el 60–70% en la Hb; de 15 mg se absorben 1–2 mg en el duodeno; solo entra Fe²⁺; la hepcidina bloquea la ferroportina; transferrina en el plasma; la mayor parte de los 20 mg diarios de la eritropoyesis procede de la recuperación. [[K1 s. 357–358]]</li>
    <li><b>Preparación.</b> Gestión de la sangre del paciente: hierro IV si hay deficiencia; reducir la pérdida de sangre (ácido tranexámico, recuperación celular, tromboelastografía); umbral postoperatorio de 70 g/L (80 en la enfermedad cardiovascular), una sola unidad. [[K1 s. 357]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un enterocito: en la luz, hemo y Fe³⁺ → Fe²⁺ (ácido, reducción); en la célula, ferritina; en la membrana basolateral, la ferroportina y la hepcidina (del hígado) que la cierra; en la sangre, transferrina–Fe³⁺ → médula ósea. Añada al lado el ciclo de la EPO: hipoxemia → riñón → EPO → BFU-E/CFU-E → capacidad de transporte de O₂ ↑. [[K1 s. 356–358]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué los preparados de hierro son sales ferrosas? ¿Por qué los IBP producen deficiencia de hierro? ¿Qué ocurre en la anemia de la enfermedad crónica? ¿Por qué se acumula hierro en el paciente dependiente de transfusiones? ¿Qué es la policitemia y cómo se distinguen la primaria y la secundaria? ¿Cómo prepararía a un paciente con PV para una cirugía urgente? Todas las respuestas están en los apartados anteriores. [[K1 s. 356–359]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La eritropoyesis avanza en la médula ósea a través de BFU-E y CFU-E hasta el eritroblasto y el reticulocito; la EPO de origen renal (≈90%) y hepático (≈10%) establece una retroalimentación negativa frente a la hipoxemia. [[K1 s. 356]]</li>
    <li>Anemia: según la OMS, Hb &lt; 130 g/L en el varón y &lt; 120 g/L en la mujer no gestante; aparece cuando la pérdida supera la producción; las causas son producción insuficiente, hemólisis y hemorragia. [[K1 s. 356–357]]</li>
    <li>La deficiencia de hierro da un cuadro microcítico hipocrómico, la de B12/folato uno megaloblástico y la insuficiencia renal uno normocítico; la anemia de la enfermedad crónica la produce la hepcidina elevada por la IL-6. [[K1 s. 356]]</li>
    <li>En la anemia leve lo importante es la causa subyacente; en la anemia grave aumenta el gasto cardíaco y, en el paciente coronario, pueden aparecer angina e insuficiencia cardíaca de gasto elevado. [[K1 s. 357]]</li>
    <li>Gestión de la sangre del paciente: hierro IV preoperatorio, reducción de la pérdida de sangre y tromboelastografía, umbral postoperatorio de 70/80 g/L y una sola unidad. [[K1 s. 357]]</li>
    <li>El hierro corporal es de 3–5 g; no hay vía de excreción y el equilibrio se establece por la absorción duodenal: solo entra Fe²⁺, la hepcidina cierra la ferroportina y la mayor parte de los 20 mg diarios de la eritropoyesis procede de la recuperación. [[K1 s. 357–358]]</li>
    <li>Policitemia: hematocrito &gt; 0,51 en el varón y &gt; 0,48 en la mujer; el riesgo de trombosis es alto en la primaria (PV): hiperviscosidad, hipercoagulabilidad, trombocitosis. [[K1 s. 358]]</li>
    <li>En la PV coexisten los riesgos de trombosis y de hemorragia; en cirugía electiva, flebotomía o hidroxicarbamida; en la urgente, extracción de sangre venosa y reposición del volumen extraído con cristaloide; bloqueo neuroaxial relativamente contraindicado. [[K1 s. 359]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="74"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/73">← Capítulo 73 · Transfusión</a>
    <a href="#/dersler/fizyoloji/75">Siguiente: Capítulo 75 · Sistema inmunitario →</a>
  </nav>
</section>
`,
};
