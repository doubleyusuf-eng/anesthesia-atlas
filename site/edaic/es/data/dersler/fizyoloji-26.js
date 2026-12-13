/* Fizyoloji Bölüm 26 · Anestezi ve akciğer (K1 İngilizce baskı s. 107–110).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz26-1'] = {
  no: 1, kok: 'Efectos de los fármacos usados en anestesia sobre el sistema respiratorio:', kagit: 'Paper A · fisiología, Capítulo 26', kaynak: '[[K1 s. 107–108]]',
  onermeler: [
    { t: 'Entre los agentes volátiles, el halotano es el que más atenúa la respuesta ventilatoria a la hipercapnia.', d: false, n: 'Falso. Según la clasificación del libro, el halotano es el que menos la atenúa: enflurano > desflurano > isoflurano > sevoflurano > halotano. El N₂O no influye en esta respuesta y el éter puede aumentar la V̇E. [[K1 s. 107]]' },
    { t: 'El propofol deprime los reflejos laríngeos, lo que permite colocar la mascarilla laríngea.', d: true, n: 'Verdadero. El anestesiólogo aprovecha este efecto. Por la misma razón, el laringoespasmo es menos frecuente en la inducción con propofol que en la inducción inhalatoria. [[K1 s. 107–108]]' },
    { t: 'La ketamina, como los demás agentes intravenosos, deprime los reflejos de la vía aérea y la ventilación espontánea.', d: false, n: 'Falso. La ketamina se diferencia en esto de los demás agentes intravenosos: además de la estabilidad cardiovascular, conserva los reflejos de la vía aérea y la ventilación espontánea. Nota del Atlas: la conservación de los reflejos es relativa y no garantiza protección frente a la aspiración. [[K1 s. 107]]' },
    { t: 'Los opioides deprimen el centro respiratorio, pero no afectan al reflejo tusígeno.', d: false, n: 'Falso. Los opioides tienen efecto antitusígeno: deprimen el reflejo tusígeno. Además reducen la frecuencia respiratoria y atenúan la respuesta a la hipercapnia; la morfina puede desencadenar broncoespasmo por liberación de histamina. [[K1 s. 107]]' },
    { t: 'En la anestesia espinal, aunque el anestésico local intratecal ascienda lo bastante como para debilitar los músculos intercostales, el diafragma no se afecta salvo que el bloqueo sea excepcionalmente alto.', d: true, n: 'Verdadero. El diafragma está inervado por las raíces C3–5. La debilidad intercostal se observa con más frecuencia en la anestesia obstétrica, donde los niveles sensitivos típicos son T2–T4. [[K1 s. 108]]' },
  ],
};
VERI.sorular['fiz26-2'] = {
  no: 2, kok: 'Efectos de la anestesia general sobre los pulmones:', kagit: 'Paper A · fisiología, Capítulo 26', kaynak: '[[K1 s. 108–109]]',
  onermeler: [
    { t: 'Como el tubo endotraqueal excluye funcionalmente la laringe, desaparece la PEEP fisiológica y el paciente se vuelve propenso a la atelectasia.', d: true, n: 'Verdadero. Las cuerdas vocales, ligeramente aducidas en la espiración, generan una PEEP fisiológica de 3–5 cmH₂O; el tubo la elimina. Por eso se aplica PEEP extrínseca a nivel fisiológico tras la intubación. [[K1 s. 108]] [[K1 s. 24]]' },
    { t: 'El broncoespasmo es más frecuente en los niños, sobre todo durante la inducción inhalatoria.', d: false, n: 'Falso. Esta es la definición del laringoespasmo. El broncoespasmo es más frecuente en pacientes con hiperreactividad bronquial previa (asmáticos, fumadores). [[K1 s. 108]]' },
    { t: 'Según la ecuación de Hagen–Poiseuille, si el radio interno del tubo se reduce a la mitad, la resistencia al flujo laminar de gas aumenta 16 veces.', d: true, n: 'Verdadero. La resistencia es inversamente proporcional a r⁴: (1/2)⁴ = 1/16. Por eso un TET estrecho aumenta el trabajo respiratorio; el gran radio de la ML la hace adecuada para la ventilación espontánea. [[K1 s. 89, 108]]' },
    { t: 'La anestesia general reduce la CRF por debajo de la capacidad de cierre en pacientes de mediana edad por lo demás sanos.', d: true, n: 'Verdadero. Las vías aéreas pequeñas se cierran durante la respiración corriente y se producen desajuste V̇/Q̇ e hipoxemia. La CC aumenta con la edad y alcanza la CRF a los 45 años en decúbito supino. [[K1 s. 108]] [[K1 s. 55]]' },
    { t: 'Los anestésicos volátiles contribuyen al desajuste V̇/Q̇ al alterar la vasoconstricción pulmonar hipóxica.', d: true, n: 'Verdadero. La VPH aleja la sangre de los alvéolos mal ventilados; cuando se altera, esos alvéolos siguen perfundiéndose. Según el capítulo 23, la inhibición notable se observa por encima de 1 CAM; los agentes intravenosos no afectan a la VPH. [[K1 s. 109]] [[K1 s. 100]]' },
  ],
};
VERI.sorular['fiz26-3'] = {
  no: 3, kok: 'Complicaciones pulmonares postoperatorias y formas de reducirlas:', kagit: 'Paper A · fisiología, Capítulo 26', kaynak: '[[K1 s. 109–110]]',
  onermeler: [
    { t: 'La cirugía laparoscópica aumenta la frecuencia de complicaciones pulmonares postoperatorias respecto a la cirugía abierta.', d: false, n: 'Falso. Aunque el neumoperitoneo aumenta la atelectasia por compresión intraoperatoria, según el libro la cirugía laparoscópica reduce la frecuencia de complicaciones pulmonares postoperatorias. [[K1 s. 109]]' },
    { t: 'Los bloqueantes neuromusculares de acción prolongada (p. ej., pancuronio) causan insuficiencia respiratoria postoperatoria con más frecuencia que los de acción corta e intermedia.', d: true, n: 'Verdadero. Por eso la monitorización neuromuscular y la reversión del bloqueo forman parte de las medidas de prevención. [[K1 s. 109–110]]' },
    { t: 'Se recomienda usar O₂ al 100% en el mantenimiento anestésico para evitar la atelectasia por absorción.', d: false, n: 'Falso. El O₂ al 100% se evita porque causa atelectasia por absorción. Incluso añadir un 20% de nitrógeno al flujo de gas fresco ayuda a mantener abiertos los alvéolos. [[K1 s. 109]]' },
    { t: 'El temblor postoperatorio aumenta la demanda metabólica cuando la respuesta del centro respiratorio a la hipercapnia y a la hipoxemia está atenuada por el efecto residual de los anestésicos y los opioides.', d: true, n: 'Verdadero. Como consecuencia puede desarrollarse insuficiencia respiratoria de tipo 1 o de tipo 2; la normotermia intraoperatoria minimiza el riesgo de temblor. [[K1 s. 109]]' },
    { t: 'La hipopotasemia y la hipocalcemia pueden agravar la debilidad de los músculos respiratorios causada por un bloqueo neuromuscular insuficientemente revertido.', d: true, n: 'Verdadero. Estas alteraciones electrolíticas pueden deberse al desplazamiento de líquido entre los compartimentos corporales y al aumento de la actividad mineralocorticoide como parte de la respuesta al estrés. [[K1 s. 109]]' },
  ],
};

const D26_NAV = [
  ['d26-ilac', 'Fármacos'], ['d26-arac', 'Dispositivos de vía aérea'], ['d26-frc', 'CRF y cierre'],
  ['d26-atelektazi', 'Atelectasia'], ['d26-vq', 'Ventilación–perfusión'], ['d26-postop', 'Posoperatorio'],
  ['d26-p1', 'Part I'], ['d26-p2', 'Part II'], ['d26-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/26'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 26', baslik: 'Anestesia y pulmón',
  lede: 'Los fármacos usados en anestesia actúan sobre el centro respiratorio, los quimiorreceptores y las vías aéreas; los dispositivos de vía aérea y la disminución de la CRF producen atelectasia y desajuste V̇/Q̇; los efectos persisten después de la cirugía. [[K1 s. 107–110]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D26_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d26-ilac">
  <h2>¿Cómo afectan los anestésicos al sistema respiratorio?</h2>
  <p class="intro">La mayoría de los fármacos usados en anestesia actúan sobre el centro respiratorio del bulbo raquídeo, los quimiorreceptores periféricos o las vías aéreas; lo más fácil es ordenar sus efectos por clase de fármaco. [[K1 s. 107]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Dónde actúan los fármacos sobre el sistema respiratorio?</h3></div>
    <div data-viz="f26_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Despierto.</b> V<sub>T</sub> 500 mL × FR 15/min = V̇<sub>E</sub> 7500 mL/min; 150 mL de cada respiración quedan en el espacio muerto, V̇<sub>A</sub> 5250 mL/min. Seleccione una clase de fármaco: ¿qué diana se afecta y cómo cambia la respiración? [[K1 s. 47]]</p>
    <p class="viz-foot">Esquemático. Los puntos de acción proceden del libro [[K1 s. 91, 96, 100, 107–108]]; los valores de FR y V<sub>T</sub> solo indican la dirección. V̇<sub>A</sub> = FR × (V<sub>T</sub> − 150 mL) [[K1 s. 47]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Clase de fármaco</th><th>Efecto sobre el sistema respiratorio</th></tr></thead>
      <tbody>
        <tr><td><b>Agentes volátiles</b> (efecto dependiente de la dosis)</td><td>Aumenta la FR y disminuye el V<sub>T</sub>. Se atenúa la respuesta ventilatoria a la hipercapnia: enflurano &gt; desflurano &gt; isoflurano &gt; sevoflurano &gt; halotano. Excepciones: el N₂O no tiene efecto y el éter puede aumentar la V̇<sub>E</sub>. [[K1 s. 107]]</td></tr>
        <tr><td><b>Agentes intravenosos</b></td><td>En la inducción, una breve estimulación seguida de una depresión brusca del centro respiratorio: el V<sub>T</sub> cae y, sobre todo con propofol, puede haber apnea. El propofol deprime los reflejos laríngeos (permite colocar la ML) y se cree que suprime la respuesta de los quimiorreceptores periféricos a la hipoxemia. La ketamina conserva, además de la estabilidad cardiovascular, los reflejos de la vía aérea y la ventilación espontánea. [[K1 s. 107]]</td></tr>
        <tr><td><b>Opioides</b></td><td>Depresión del centro respiratorio (disminuye la FR, se atenúa la respuesta a la hipercapnia); efecto antitusígeno; con la morfina, liberación de histamina y broncoespasmo en el paciente sensible; rara vez, tras la inyección IV rápida de un opioide potente, rigidez de la pared torácica que dificulta la ventilación (síndrome del tórax leñoso). [[K1 s. 107]]</td></tr>
        <tr><td><b>Benzodiazepinas</b></td><td>Depresión del centro respiratorio: disminuye la FR y se atenúa la respuesta a la hipercapnia. [[K1 s. 107]]</td></tr>
        <tr><td><b>Relajantes musculares</b> (despolarizantes, no despolarizantes)</td><td>Parálisis de los músculos respiratorios: se requiere ventilación mecánica; el bloqueo debe revertirse lo suficiente para evitar la insuficiencia respiratoria postoperatoria. El atracurio puede causar broncoespasmo por liberación de histamina. La succinilcolina y el mivacurio producen debilidad prolongada de los músculos respiratorios en pacientes con colinesterasa plasmática baja (apnea por succinilcolina). [[K1 s. 107]]</td></tr>
        <tr><td><b>AINE</b></td><td>Broncoespasmo en el asmático sensible. [[K1 s. 108]]</td></tr>
        <tr><td><b>Anestésico local neuroaxial</b></td><td>En la anestesia espinal, el fármaco intratecal puede ascender hasta debilitar los intercostales. Esto ocurre con mayor frecuencia en la anestesia obstétrica, donde el nivel sensitivo típico es T2–T4. El diafragma (C3–5) no se afecta salvo que el bloqueo sea excepcionalmente alto. [[K1 s. 108]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La causa clásica de la apnea por succinilcolina que dura horas es una variante hereditaria disfuncional de la colinesterasa plasmática (atípica). La disminución adquirida de la enzima en el embarazo o en la hepatopatía suele prolongar el bloqueo solo de forma moderada.</div>
</section>

<section class="wrap blk ders-sec" id="d26-arac">
  <h2>¿Cómo afectan los dispositivos de vía aérea al pulmón?</h2>
  <p class="intro">El tubo o la mascarilla estimulan la vía aérea, anulan las funciones de la vía aérea superior y la laringe, hacen pasar el gas por un conducto estrecho y añaden volumen al espacio muerto. [[K1 s. 108]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué diámetro tiene el tubo y cuál es el volumen del espacio muerto?</h3></div>
    <div data-viz="f26_tup"></div>
    <p class="viz-cap" aria-live="polite"><b>TET de adulto, 8,0 mm (×1).</b> Reduzca el diámetro interno: en flujo laminar la resistencia es inversamente proporcional a la cuarta potencia del radio; si el diámetro se reduce a la mitad, aumenta 16 veces. [[K1 s. 89, 108]]</p>
    <p class="viz-foot">Modelo: R = 8ηl/πr⁴, misma longitud y flujo laminar; solo se muestran las proporciones [[K1 s. 89]]. Diámetro del TET pediátrico: sin balón (edad/4) + 4, con balón (edad/4) + 3,5 [[K1 s. 418–419]]. Los valores del adulto proceden del libro [[K1 s. 47]]; los del niño de 16 kg son esquemáticos (V<sub>T</sub> 7 mL/kg [[K1 s. 419]]).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Laringoespasmo, broncoespasmo.</b> La laringoscopia, la intubación o la colocación de una ML pueden desencadenar ambos. El broncoespasmo es frecuente en la vía aérea reactiva (asmático, fumador) y el laringoespasmo en los niños, sobre todo en la inducción inhalatoria; el propofol es útil porque deprime los reflejos laríngeos. [[K1 s. 108]]</li>
      <li><b>Humidificación.</b> El TET y la ML anulan las funciones de la vía aérea superior. Un intercambiador de calor y humedad (HME) suele encargarse de calentar, humidificar y filtrar el gas. Si no basta, se forman secreciones secas y adherentes y tapones de moco. [[K1 s. 108]]</li>
      <li><b>Pérdida de la PEEP fisiológica.</b> El TET también excluye funcionalmente la laringe: desaparece la PEEP fisiológica de 3–5 cmH₂O y el paciente se vuelve propenso a la atelectasia. [[K1 s. 108]]</li>
      <li><b>Trabajo respiratorio.</b> La resistencia depende del radio interno del dispositivo (Hagen–Poiseuille). Una ML ancha es adecuada para la respiración espontánea, mientras que un TET estrecho aumenta el trabajo respiratorio; esto es importante en el niño pequeño con un tubo muy fino y en el paciente de cuidados intensivos durante el destete del ventilador. [[K1 s. 108]]</li>
      <li><b>Espacio muerto.</b> Todo dispositivo de vía aérea aumenta el espacio muerto mecánico: para mantener la V̇<sub>A</sub> debe aumentar la V̇<sub>E</sub>, a veces de forma notable. [[K1 s. 108]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-frc">
  <h2>Volumen pulmonar: ¿por qué disminuye la CRF y por qué importa?</h2>
  <p class="intro">En la inducción de la anestesia general, la capacidad residual funcional (CRF), que es la reserva básica de O₂ del cuerpo durante la apnea, disminuye de forma inevitable. [[K1 s. 108]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CRF y capacidad de cierre: de la bipedestación a la mesa quirúrgica</h3></div>
    <div data-viz="f26_frc"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · De pie, despierto.</b> La CRF es de unos 3000 mL y la respiración corriente (500 mL) transcurre por encima de ella. En un paciente de 45 años, la capacidad de cierre (CC) está por debajo de la CRF: las vías aéreas pequeñas están abiertas. Siga los pasos y cambie de paciente. [[K1 s. 50, 55]]</p>
    <p class="viz-foot">Modelo esquemático. Del libro: CRF de pie 3000 mL, en decúbito supino −1000 mL [[K1 s. 50–51]]; con preoxigenación, el O₂ en la CRF ≈ 0,9 × CRF [[K1 s. 52]]; la CC alcanza la CRF a los 45 años en decúbito supino y a los 60 de pie [[K1 s. 55]]. Las demás magnitudes y los valores de CC son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La disminución tiene cuatro causas: la posición en decúbito supino, la relajación de los músculos de la pared torácica durante la anestesia general, la enfermedad concomitante (abdomen agudo, obesidad) y el grupo al que pertenece el paciente (pediátrico u obstétrico). En quirófano, la litotomía y el Trendelenburg aumentan la presión del contenido abdominal sobre el diafragma y reducen aún más la CRF. [[K1 s. 108]]</p>
    <p>La CC es el volumen al que las vías aéreas pequeñas empiezan a cerrarse en la espiración y aumenta con la edad. [[K1 s. 55]] La anestesia hace descender la CRF por debajo de la CC en un paciente de mediana edad por lo demás sano, y se desarrolla hipoxemia. El bajo volumen reduce además el radio de las vías aéreas (aumentan la resistencia y el trabajo respiratorio) y eleva la resistencia vascular pulmonar. [[K1 s. 108]]</p>
    <p>La posición semisentada durante la inducción puede ayudar a maximizar la CRF y, con ella, el volumen de O₂ pulmonar. Algunos pacientes, como los obesos, son especialmente propensos a la hipoxemia en la inducción pese a una preoxigenación adecuada. [[K1 s. 108]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-atelektazi">
  <h2>Atelectasia: absorción y compresión</h2>
  <p class="intro">La atelectasia tiene tres causas: la absorción de los gases tras una vía aérea cerrada, la compresión de los alvéolos y la pérdida de surfactante pulmonar; en la anestesia general son frecuentes las dos primeras. [[K1 s. 108]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Alvéolo tras una vía aérea cerrada: ¿qué gas queda?</h3></div>
    <div data-viz="f26_atelektazi"></div>
    <p class="viz-cap" aria-live="polite"><b>Aire ambiente.</b> La mayor parte del gas alveolar es N₂. Cuando se cierra la vía aérea pequeña, el O₂ pasa a la sangre, pero el N₂ difunde muy poco a través de la barrera alvéolo-capilar: permanece en el alvéolo y lo mantiene abierto. Cambie el gas inspirado y pulse «Reproducir». [[K1 s. 108]]</p>
    <p class="viz-foot">Modelo esquemático: el O₂ y el N₂O se absorben rápido y el N₂ muy lentamente; los tiempos y volúmenes son representativos, no se muestran el CO₂ ni el vapor de agua [[K1 s. 108–109]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Absorción.</b> Durante la anestesia coinciden gases que difunden con facilidad (O₂, N₂O) y cierre de la vía aérea pequeña (la CC alcanza la CRF disminuida): todo el contenido del alvéolo cerrado puede pasar a la sangre y el alvéolo colapsa. Por eso el O₂ al 100% es un compromiso: aumenta la reserva de O₂ en la CRF, pero favorece la atelectasia por absorción. [[K1 s. 108–109]]</p>
    <p><b>Compresión.</b> La disminución del tono del diafragma y la presión del contenido abdominal producen juntas atelectasia basal; la pérdida de PEEP fisiológica y el aumento de la presión intraabdominal (p. ej., neumoperitoneo) la agravan. [[K1 s. 109]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-vq">
  <h2>Desajuste ventilación–perfusión en anestesia</h2>
  <p class="intro">La pérdida de volumen, la atelectasia, la ventilación con presión positiva y la alteración de la VPH se combinan y producen desajuste V̇/Q̇ e hipoxemia. [[K1 s. 109]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Pulmón en decúbito supino: despierto y bajo anestesia general</h3></div>
    <div data-viz="f26_vq"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Despierto, respiración espontánea.</b> En el paciente en decúbito supino, las zonas posteriores (declives) están más perfundidas y también más ventiladas; ventilación y perfusión coinciden en gran medida. Siga los pasos. [[K1 s. 68–69]]</p>
    <p class="viz-foot">Esquemático; las magnitudes solo indican la dirección [[K1 s. 64–65, 72, 99–100, 108–109]]. El desplazamiento de la ventilación hacia delante no figura en el libro (véase la nota inferior).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Bajo volumen pulmonar:</b> la CC alcanza la CRF disminuida y las vías aéreas pequeñas se cierran. [[K1 s. 109]]</li>
      <li><b>Mayor tendencia a la atelectasia.</b> [[K1 s. 109]]</li>
      <li><b>La ventilación con presión positiva</b> modifica la presión intratorácica: disminuye la precarga del ventrículo derecho, cambia la dinámica capilar pulmonar y aparece la zona 1 de West en el vértice pulmonar. En la zona 1 la presión alveolar supera la presión arterial pulmonar: el alvéolo se ventila, pero no se perfunde. [[K1 s. 109]] [[K1 s. 71–72]]</li>
      <li><b>Alteración de la vasoconstricción pulmonar hipóxica (VPH)</b> por los agentes volátiles: la sangre no puede desviarse de los alvéolos mal ventilados. [[K1 s. 109]] [[K1 s. 99]]</li>
    </ul>
    <p>Esta hipoxemia suele manejarse de forma sencilla: se aumenta la FiO₂ y se añade PEEP extrínseca para reducir la atelectasia y aumentar el volumen pulmonar. [[K1 s. 109]] El aumento de la FiO₂ mejora la oxigenación en los alvéolos con V̇/Q̇ bajo; el cortocircuito (shunt) que se produce al pasar la sangre por un alvéolo atelectásico sin ventilación alguna responde poco al O₂ adicional, y es la PEEP la que abre el alvéolo. [[K1 s. 65]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En el paciente en decúbito supino, el «vértice» del libro es la zona anterior, la más alta respecto a la gravedad. La porción posterior del diafragma, pasivizada por el relajante muscular y la presión positiva, se mueve poco: la ventilación se desplaza hacia delante mientras la perfusión permanece atrás, con cortocircuito posterior y V̇/Q̇ alto anterior.</div>
</section>

<section class="wrap blk ders-sec" id="d26-postop">
  <h2>Después de la cirugía: complicaciones pulmonares y prevención</h2>
  <p class="intro">Las complicaciones pulmonares postoperatorias (CPP: atelectasia, broncoespasmo, neumonía, edema pulmonar, insuficiencia ventilatoria) son frecuentes en la semana siguiente a la cirugía; las enfermedades pulmonares y cardíacas subyacentes predisponen a estas complicaciones y las técnicas quirúrgicas y anestésicas también contribuyen. [[K1 s. 109]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cadena de las CPP: factores, mecanismos, medidas</h3></div>
    <div data-viz="f26_ppc"></div>
    <p class="viz-cap" aria-live="polite"><b>Todas las vías abiertas.</b> Los factores de la izquierda dan lugar a las complicaciones de la derecha a través de los mecanismos del centro del esquema. Pulse un factor y luego active las medidas: ¿qué eslabón corta cada una? [[K1 s. 109–110]]</p>
    <p class="viz-foot">Mapa esquemático: las conexiones siguen las relaciones causales del libro, no indican magnitud [[K1 s. 108–110]].</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Factores</span>
      <ul style="margin-top:8px">
        <li><b>Cirugía abdominal alta y torácica:</b> riesgo máximo. La disminución de la CRF, la atelectasia basal y el desajuste V̇/Q̇ son inevitables y suelen durar días; el desajuste V̇/Q̇ produce hipoxemia, y la atelectasia y el bajo volumen aumentan el trabajo respiratorio. [[K1 s. 109]]</li>
        <li><b>Analgesia insuficiente</b> (laparotomía, esternotomía, toracotomía): la tos es ineficaz y la inspiración limitada; se agrava la atelectasia y se facilitan la retención de secreciones y la neumonía. [[K1 s. 109]]</li>
        <li><b>Temblor al despertar:</b> aumenta la demanda metabólica cuando la respuesta del centro a la hipercapnia y a la hipoxemia está atenuada por el efecto residual del anestésico y los opioides; puede desarrollarse insuficiencia respiratoria de tipo 1 o de tipo 2. [[K1 s. 109]]</li>
        <li><b>Bloqueo insuficientemente revertido:</b> debilidad de los músculos respiratorios en el posoperatorio precoz; la hipopotasemia o la hipocalcemia, debidas al desplazamiento de líquido entre compartimentos corporales y al aumento de la actividad mineralocorticoide en la respuesta al estrés, la agravan. [[K1 s. 109]]</li>
      </ul>
    </div>
    <div class="card clin"><span class="tag clin">Importancia clínica · prevención multimodal</span>
      <ul style="margin-top:8px">
        <li><b>Evaluación preoperatoria:</b> clasificación del riesgo según el tipo de cirugía y la enfermedad pulmonar. [[K1 s. 109]]</li>
        <li><b>Anestesia regional:</b> si la cirugía lo permite, se evitan la mayoría de los efectos pulmonares de la anestesia general. [[K1 s. 109]]</li>
        <li><b>La laparoscopia</b> reduce la frecuencia de CPP. [[K1 s. 109]]</li>
        <li><b>Un V<sub>T</sub> bajo</b> (&lt; 8 mL/kg) reduce notablemente las CPP; el nivel de PEEP más eficaz y el papel de las maniobras de reclutamiento aún no se han determinado. [[K1 s. 109]]</li>
        <li><b>Evitar el O₂ al 100%:</b> previene la atelectasia por absorción; incluso añadir un 20% de nitrógeno al gas fresco mantiene abiertos los alvéolos. [[K1 s. 109]]</li>
        <li><b>Normotermia:</b> minimiza el riesgo de temblor postoperatorio. [[K1 s. 109]]</li>
        <li><b>Monitorización neuromuscular y reversión:</b> los agentes de acción prolongada (p. ej., pancuronio) causan insuficiencia respiratoria con más frecuencia que los de acción corta e intermedia. [[K1 s. 109–110]]</li>
        <li><b>Analgesia adecuada:</b> sobre todo en cirugía abdominal alta y torácica; a menudo con infusión continua de anestésico local por catéter epidural torácico o paravertebral. [[K1 s. 110]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El juicio del libro sobre la PEEP sigue vigente: en los estudios PROVHILO (2014) y PROBESE (2019), la PEEP alta y las maniobras de reclutamiento no redujeron las CPP y aumentaron la hipotensión. El bloqueo residual solo se descarta con una relación TOF ≥ 0,9 en monitorización cuantitativa.</div>
</section>

<section class="wrap blk ders-sec" id="d26-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en los detalles de los efectos farmacológicos: cómo modifican los agentes volátiles el patrón respiratorio y en qué orden atenúan la respuesta al CO₂, las excepciones del N₂O y el éter, la depresión de los reflejos laríngeos por el propofol, la diferencia de la ketamina, los cuatro efectos de los opioides, la relación de los relajantes musculares con la histamina y la colinesterasa, los AINE y la preservación del diafragma en el bloqueo neuroaxial. Después vienen el pulmón bajo anestesia (pérdida de la PEEP fisiológica, Hagen–Poiseuille, distinción entre laringoespasmo y broncoespasmo, CRF y CC, atelectasia por absorción y por compresión, VPH) y las medidas postoperatorias. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz26-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz26-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz26-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d26-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo afecta la anestesia general a la función pulmonar? ¿Por qué disminuye la CRF en la inducción y cuáles son sus consecuencias? ¿Qué haría para reducir las complicaciones pulmonares postoperatorias?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Establezca un orden.</b> Los efectos se reparten en tres apartados: fármacos, pulmón bajo anestesia (dispositivos de vía aérea, volúmenes pulmonares, atelectasia, V̇/Q̇) y posoperatorio. [[K1 s. 107–109]]</li>
    <li><b>Fármacos.</b> Agentes volátiles: aumenta la FR, disminuye el V<sub>T</sub>, se atenúa la respuesta al CO₂ (más el enflurano, menos el halotano; el N₂O no influye). Agentes intravenosos: breve estimulación y luego depresión y apnea; el propofol deprime los reflejos laríngeos, la ketamina los conserva. Opioides: disminuye la FR, efecto antitusígeno, histamina con la morfina, rigidez de la pared torácica. Relajantes musculares: parálisis, histamina con el atracurio, apnea por succinilcolina. [[K1 s. 107]]</li>
    <li><b>Dispositivos de vía aérea.</b> Laringoespasmo (niño, inducción inhalatoria) y broncoespasmo (vía aérea reactiva); pérdida de la humidificación y HME; pérdida de la PEEP fisiológica de 3–5 cmH₂O; trabajo respiratorio de un TET estrecho según Hagen–Poiseuille (niño pequeño, destete); espacio muerto mecánico y aumento de la V̇<sub>E</sub>. [[K1 s. 108]]</li>
    <li><b>CRF y CC.</b> Decúbito supino (−1000 mL), relajación de los músculos de la pared torácica, abdomen agudo, obesidad, pacientes pediátricos y pacientes obstétricas. En la mediana edad la CRF desciende por debajo de la CC: cierre de la vía aérea, desajuste V̇/Q̇, hipoxemia. La CRF es la reserva de O₂ en la apnea: inducción en posición semisentada, preoxigenación; la litotomía y el Trendelenburg reducen aún más la CRF. [[K1 s. 108]] [[K1 s. 51–52, 55]]</li>
    <li><b>Atelectasia y V̇/Q̇.</b> Absorción (pérdida del soporte del N₂, O₂ y N₂O, vía aérea cerrada) y compresión (tono del diafragma, contenido abdominal, neumoperitoneo). V̇/Q̇: bajo volumen, atelectasia, presión positiva (zona 1 de West), alteración de la VPH por los volátiles. Tratamiento: FiO₂ y PEEP extrínseca. [[K1 s. 108–109]]</li>
    <li><b>Posoperatorio.</b> CPP: atelectasia, broncoespasmo, neumonía, edema pulmonar, insuficiencia ventilatoria. Factores: cirugía abdominal alta y torácica, analgesia insuficiente, temblor, bloqueo residual y alteraciones electrolíticas. [[K1 s. 109]]</li>
    <li><b>Termine con las medidas.</b> Evaluación del riesgo preoperatorio, técnica regional, laparoscopia, V<sub>T</sub> bajo, evitar el O₂ al 100%, normotermia, monitorización neuromuscular y reversión, analgesia epidural torácica o paravertebral. El nivel de PEEP más eficaz y el papel de las maniobras de reclutamiento aún no se han determinado. [[K1 s. 109–110]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí lo más útil es representar la CRF y la CC sobre el eje del volumen pulmonar: tres columnas de CRF (de pie, en decúbito supino y bajo anestesia), una banda de 500 mL que representa el volumen corriente sobre cada columna y una línea discontinua de CC que asciende con la edad. Marque el punto en que la CC entra en la banda del volumen corriente y escriba al lado «cierre de la vía aérea → desajuste V̇/Q̇, atelectasia por absorción».</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el O₂ al 100% causa atelectasia y por qué ayuda añadir nitrógeno al gas fresco? ¿Cómo resuelve este compromiso en la preoxigenación? ¿Por qué el TET aumenta el trabajo respiratorio durante la ventilación espontánea y por qué es más importante en el niño? ¿Qué agentes anestésicos alteran la VPH? Si aparece hipoxemia bajo anestesia, ¿a qué alvéolos se dirigen la FiO₂ y la PEEP? ¿Cómo descarta un bloqueo residual? ¿Por qué el temblor puede llevar a insuficiencia respiratoria? Todas las respuestas están en los apartados anteriores. [[K1 s. 65, 100, 107–110]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Los agentes volátiles aumentan la FR, reducen el V<sub>T</sub> y atenúan la respuesta al CO₂ de forma dependiente de la dosis (enflurano &gt; desflurano &gt; isoflurano &gt; sevoflurano &gt; halotano); el N₂O no tiene efecto y el éter puede aumentar la V̇<sub>E</sub>. [[K1 s. 107]]</li>
    <li>Los agentes intravenosos deprimen el centro respiratorio tras una breve estimulación, y puede aparecer apnea, sobre todo con propofol; el propofol deprime los reflejos laríngeos (ML) y la ketamina conserva los reflejos de la vía aérea y la respiración espontánea. [[K1 s. 107]]</li>
    <li>Los opioides reducen la FR, atenúan la respuesta al CO₂, suprimen la tos y rara vez causan rigidez de la pared torácica. La morfina induce la liberación de histamina; las benzodiazepinas deprimen el centro; los relajantes musculares producen parálisis, el atracurio induce la liberación de histamina y la succinilcolina y el mivacurio producen un bloqueo prolongado si la actividad de la colinesterasa es baja; los AINE causan broncoespasmo en el asmático sensible; el bloqueo espinal alto debilita los intercostales y se preserva el diafragma (C3–5). [[K1 s. 107–108]]</li>
    <li>Los dispositivos de vía aérea pueden desencadenar laringoespasmo y broncoespasmo, eliminan la humidificación y la PEEP fisiológica de 3–5 cmH₂O, aumentan el trabajo respiratorio con un radio estrecho (r⁴) y la V̇<sub>E</sub> necesaria con el espacio muerto mecánico. [[K1 s. 108]]</li>
    <li>En la inducción disminuye la CRF (decúbito supino, relajación muscular, enfermedad, grupo de pacientes); en la mediana edad la CRF desciende por debajo de la CC. El bajo volumen aumenta la resistencia de la vía aérea y la RVP; la litotomía y el Trendelenburg reducen aún más la CRF. [[K1 s. 108]]</li>
    <li>Atelectasia: absorción (O₂ y N₂O, vía aérea cerrada, pérdida del soporte del N₂) y compresión (tono del diafragma, contenido abdominal, neumoperitoneo). Desajuste V̇/Q̇: bajo volumen, atelectasia, presión positiva y zona 1 de West, alteración de la VPH por los volátiles; el tratamiento es la FiO₂ y la PEEP. [[K1 s. 108–109]]</li>
    <li>Las CPP son frecuentes en la semana siguiente a la cirugía; el mayor riesgo corresponde a la cirugía abdominal alta y torácica. Contribuyen la analgesia insuficiente, el temblor, el bloqueo residual y las alteraciones electrolíticas. [[K1 s. 109]]</li>
    <li>Medidas: evaluación del riesgo, anestesia regional, laparoscopia, V<sub>T</sub> bajo (&lt; 8 mL/kg), evitar el O₂ al 100%, normotermia, monitorización neuromuscular y reversión, analgesia eficaz. [[K1 s. 109–110]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="26"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/25">← Capítulo 25 · Insuficiencia ventilatoria</a>
    <a href="#/dersler/fizyoloji/27">Siguiente: Capítulo 27 · Anatomía y función del corazón →</a>
  </nav>
</section>`,
};
