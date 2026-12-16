VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb06b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['pompa', 'Bomba y flujo'],
    ['oksijenator', 'Oxigenador'],
    ['vv', 'Fisiología VV'],
    ['va', 'Fisiología VA'],
    ['kanulvv', 'Canulación VV'],
    ['kanulva', 'Canulación VA'],
    ['donusum', 'V-PA y conversión'],
    ['izlem', 'Vigilancia'],
    ['antikoag', 'Anticoagulación'],
    ['weaning', 'Destete'],
    ['komplikasyon', 'Complicaciones'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/yogun/06b'] = {
    grup: 'dersler',
    eyebrow: 'Cuidados intensivos · Capítulo 6 · Lección 06b · Suplemento de Miller',
    baslik: 'Mecánica de la ECMO, fisiología del intercambio gaseoso (síndrome de arlequín, recirculación), canulación, anticoagulación (TIH) y destete',
    lede: `La gasometría del paciente refleja la mezcla de la sangre procedente del circuito con la que pasa por su propio corazón y sus pulmones. ${K8(1143)} La recirculación en la VV y el síndrome de arlequín en la VA son dos situaciones en las que esa mezcla se altera. ${K8('1143–1144')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb06b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb06b-pompa">
  <h2>En la bomba solo se ajusta la velocidad; el flujo depende del llenado y de la resistencia</h2>
  <p class="intro">El circuito de oxigenación por membrana extracorpórea (ECMO) consta de una bomba centrífuga y un oxigenador de membrana conectados en serie al paciente mediante tubos. ${K8(1142)} Las cánulas se denominan según el sentido del flujo respecto a la bomba: la cánula de <strong>drenaje (entrada)</strong> extrae la sangre venosa del paciente y la cánula de <strong>retorno (salida)</strong> devuelve al paciente la sangre arterializada. ${K8(1142)} Las indicaciones y la elección del modo están en la <a href="#/dersler/yogun/06a">Lección 06a</a>.</p>
  ${sekil('pompa', '¿Por qué cambia el flujo a la misma velocidad?', `Los controles deslizantes muestran ajustes relativos de bajo a alto. Relación entre precarga, poscarga y velocidad ${K8(1142)}`)}
  <p>La única variable que se ajusta en la consola es el número de revoluciones por minuto (rpm). El flujo que se obtiene a una velocidad determinada depende del llenado (precarga) y de la impedancia a la eyección (poscarga). ${K8(1142)}</p>
  <ul>
    <li><strong>Principales determinantes:</strong> el volumen de la circulación venosa y el diámetro interno de la cánula. ${K8(1142)}</li>
    <li><strong>Presión arterial media (PAM) en la ECMO VA:</strong> la hipertensión reduce el flujo de la bomba. ${K8(1142)}</li>
    <li><strong>Hemólisis:</strong> la bomba daña relativamente poco los eritrocitos, pero a velocidades altas puede producirse hemólisis. ${K8(1142)} Mantenga la precarga y reduzca la poscarga para lograr el máximo flujo con una velocidad baja. ${K8(1142)} La cánula arterial más grande que admita el vaso también reduce la hemólisis. ${K8(1142)}</li>
    <li><strong>Control analítico:</strong> lactato deshidrogenasa, haptoglobina, bilirrubina y hemoglobina libre. ${K8(1143)}</li>
  </ul>
  <p><strong>¿Cuánto flujo se necesita?</strong> La respuesta varía según la función cardiaca nativa, la temperatura corporal, la sepsis y la isquemia. La mayoría de los centros empieza con <strong>2,2–2,4 L/min/m²</strong>; en un paciente grande, el tamaño de la cánula puede no permitirlo. ${K8(1142)} Después el objetivo se corrige según el estado de conciencia, el lactato, la saturación venosa mixta de oxígeno, las pruebas hepáticas y la creatinina. ${K8('1142–1143')} El circuito no tiene por qué asumir todo el gasto cardiaco del propio paciente. ${K8(1143)}</p>
  <div class="cols">
    <div class="card"><h3>Dos sistemas habituales</h3><p>En el Maquet Cardiohelp, el cabezal de la bomba y el oxigenador forman una única unidad desechable. En el Thoratec CentriMag, ambos pueden usarse por separado. En los dos, el rotor tiene accionamiento magnético. ${K8(1142)} El oxigenador de membrana más habitual en Norteamérica, el Quadrox, se ve en ambos. ${K8(1143)}</p></div>
    <div class="card"><h3>El precio del flujo continuo</h3><p>Las bombas de flujo continuo han reemplazado a las pulsátiles porque son sencillas y duraderas y dañan menos las células sanguíneas. El libro señala la falta de datos sobre los efectos en los órganos de una ECMO que dura días o semanas. ${K8(1143)} Con el dispositivo de asistencia ventricular izquierda (DAVI) permanente aparecen insuficiencia aórtica (si la válvula no se abre), aumento de la rigidez aórtica, cambios en la mucosa gastrointestinal asociados a malformaciones arteriovenosas, aumento de las hemorragias y enfermedad de von Willebrand adquirida. ${K8(1143)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="yb06b-oksijenator">
  <h2>Oxigenador: FiO₂ para el O₂ y gas de barrido para el CO₂</h2>
  <p class="intro">La membrana separa el gas de los microtúbulos de la sangre que pasa a su alrededor; un circuito adicional permite el intercambio de calor. En el lenguaje de la ECMO, el «flujo» es el flujo sanguíneo, y la mezcla de aire y oxígeno que pasa por el oxigenador se denomina <strong>gas de barrido</strong>. ${K8(1143)}</p>
  ${sekil('oksijenator', 'Dos mandos de ajuste distintos en la membrana', `Esquema; los puntos representan moléculas de gas. Valores ${K8(1143)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Objetivo</th><th>Ajuste principal</th><th>Qué debe saberse</th></tr></thead>
    <tbody>
      <tr><td>Oxigenar la sangre</td><td>FiO₂ del gas de barrido ${K8(1143)}</td><td>Con O₂ al 100%, la PO₂ tras el oxigenador suele ser &gt;300 mmHg ${K8(1143)}</td></tr>
      <tr><td>Eliminar CO₂</td><td>Flujo del gas de barrido, rango habitual 1–5 L/min ${K8(1143)}</td><td>También influyen el estado metabólico, el tamaño corporal, el pulmón nativo y los ajustes del ventilador ${K8(1143)}</td></tr>
    </tbody>
  </table></div>
  <p>En días o semanas se acumulan fibrina y trombos y disminuye el rendimiento de la membrana. Si aumentan las necesidades de FiO₂ o de gas de barrido, revise la caída de presión a través de la membrana y la gasometría postoxigenador. ${K8(1143)} Si la PO₂ postoxigenador desciende o la PCO₂ sube, hay que cambiar el oxigenador. ${K8('1147–1148')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-vv">
  <h2>ECMO VV: dos causas de hipoxemia, el cortocircuito (shunt) y la recirculación</h2>
  <p class="intro">El circuito VV oxigena solo una parte del retorno venoso total; el resto atraviesa los pulmones mal oxigenado. ${K8(1143)} Por eso el paciente puede seguir hipoxémico aunque la bomba y el oxigenador funcionen a la perfección. ${K8(1143)}</p>
  ${sekil('vv', 'El flujo efectivo de ECMO compite con el gasto cardiaco', `Los controles deslizantes son ejemplos. La sangre bombeada por encima del gasto vuelve a entrar en el circuito en el modelo. VCS y VCI indican las venas cavas superior e inferior, respectivamente. ${K8(1146)} Posición de las dos cánulas y mezcla ${K8('1143–1146')}`)}
  <div class="cols">
    <div class="card"><h3>1. Gasto cardiaco nativo alto</h3><p>Si el gasto es igual o superior al flujo de ECMO, la sangre insuficientemente oxigenada que atraviesa los pulmones puede formar un gran cortocircuito funcional. ${K8(1143)}</p></div>
    <div class="card"><h3>2. Recirculación</h3><p>Los extremos de drenaje y de retorno pueden estar muy próximos en torno a la aurícula derecha. ${K8(1143)} Parte de la sangre oxigenada se reaspira hacia la cánula de drenaje sin atravesar la válvula tricúspide y el intercambio de gases empeora. ${K8(1143)}</p></div>
  </div>
  <p><strong>Si la oxigenación no basta</strong>, se puede valorar aumentar la PEEP, colocar al paciente en decúbito prono o transfundir para elevar la hemoglobina; también es posible un segundo circuito de ECMO. ${K8(1143)}</p>
  <p>En la VV el ventrículo izquierdo se llena con normalidad y la pulsatilidad arterial no se altera. La mejora del intercambio de gases puede aliviar en parte la hipertensión pulmonar y hacer innecesario el soporte V-PA o VA para el ventrículo derecho. ${K8(1143)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-va">
  <h2>ECMO VA: en la aorta se encuentran dos flujos</h2>
  <p class="intro">El flujo retrógrado de la ECMO procedente de la arteria femoral compite con la sangre eyectada por el ventrículo izquierdo y aumenta la poscarga del ventrículo izquierdo (VI) insuficiente. ${K8(1143)} Esta competencia tiene dos consecuencias: el síndrome de arlequín y la distensión del ventrículo izquierdo. ${K8('1144, 1147')}</p>
  ${sekil('harlequin', '¿Dónde está la nube de mezcla? Síndrome de arlequín (norte–sur)', `Esquema; el color indica solo la dirección de la oxigenación. ${K8(1144)}`)}
  <p>El lugar donde se encuentran los dos flujos en la aorta se denomina <strong>nube de mezcla</strong>; lo ideal es que esté lo más cerca posible del corazón. Si la función pulmonar es deficiente y la eyección del ventrículo izquierdo es potente, la sangre de la ECMO puede no llegar al arco. Mientras la parte inferior del cuerpo está bien oxigenada, las arterias coronarias y cerebrales quedan hipóxicas. ${K8(1144)} El nombre procede de un cuadro autonómico que cursa con sudoración y enrojecimiento asimétricos de la parte superior del cuerpo. ${K8(1144)}</p>
  <ul>
    <li><strong>Para la gasometría arterial (GSA) se prefiere la arteria radial derecha.</strong> Refleja el flujo aórtico más próximo al corazón y al cerebro. ${K8(1144)} Una muestra de la extremidad superior izquierda puede no reflejar la sangre coronaria y cerebral, según la posición de la nube. ${K8(1148)}</li>
    <li><strong>Solución 1, canulación central:</strong> la cánula arterial se coloca en la aorta ascendente; requiere esternotomía o toracotomía. ${K8(1144)}</li>
    <li><strong>Solución 2, ECMO VAV:</strong> una parte del flujo de retorno se dirige a la aurícula derecha con una cánula adicional. Puede haber recirculación en la aurícula. Como la resistencia pulmonar es baja, la mayor parte del flujo puede desviarse a esta rama; pinzar parcialmente la cánula adicional devuelve el flujo a la cánula sistémica. ${K8(1144)}</li>
  </ul>
  ${sekil('lv', 'Distensión del ventrículo izquierdo y su descarga', `Esquema; no se dan cifras de presión–volumen. ${K8('1144, 1147–1148')}`)}
  <p>En la insuficiencia cardiaca el objetivo es reducir el estrés de la pared, el consumo de oxígeno del miocardio y las presiones pulmonares; la ECMO VA puede dificultar que se alcance ese objetivo. Si los inotrópicos y la presión sistémica baja no bastan, el ventrículo se descarga con <strong>Impella</strong> o con un <strong>drenaje quirúrgico del ventrículo izquierdo</strong>. ${K8(1144)} El drenaje suele colocarse en la aurícula izquierda o en una vena pulmonar. ${K8(1147)}</p>
  <p><strong>¿Qué indica la pulsatilidad?</strong> En la ECMO VA el circuito lo llena la sangre venosa, de modo que la pulsatilidad del trazado arterial procede por completo de la eyección del ventrículo izquierdo. Al principio es muy escasa y aumenta a medida que el ventrículo mejora. ${K8(1143)} Con el DAVI permanente la situación es distinta: como la contracción ventricular aumenta el llenado del dispositivo, puede haber pulsatilidad aunque la válvula aórtica no se abra. ${K8(1143)}</p>
  <p>En la insuficiencia cardiaca grave el circuito puede aportar la mayor parte del flujo sanguíneo. A medida que el corazón mejora, el flujo nativo pasa a ser una parte importante del total y la sangre que atraviesa el pulmón enfermo atenúa la mejora del intercambio gaseoso que aporta la ECMO. ${K8(1143)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-kanulvv">
  <h2>Canulación VV: dos cánulas o una sola de doble luz</h2>
  <p class="intro">El lugar y la técnica se eligen según el tipo de soporte, la edad, el tamaño y el estado clínico del paciente y la necesidad de imagen. ${K8(1145)} La cánula Avalon ELITE es la primera opción de muchos centros, siempre que sea posible. ${K8(1146)}</p>
  ${sekil('avalon', 'Cánula de doble luz en la vena yugular interna derecha', `Posición de los orificios y dirección del chorro de retorno ${K8('1144, 1146')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Vía</th><th>Drenaje</th><th>Retorno</th><th>Característica</th></tr></thead>
    <tbody>
      <tr><td>Dos cánulas clásicas</td><td>Desde la vena femoral derecha hasta la unión de la vena cava inferior con la aurícula derecha ${K8(1146)}</td><td>Desde la vena yugular interna derecha (VYI derecha) hasta la aurícula derecha por la vena cava superior ${K8(1146)}</td><td>Las cánulas más grandes posibles; la recirculación es un inconveniente importante ${K8(1146)}</td></tr>
      <tr><td>Femoral bilateral</td><td>Punta en la vena cava inferior ${K8(1146)}</td><td>Punta en la aurícula derecha ${K8(1146)}</td><td>Cuando no puede usarse la vena yugular interna; la recirculación también se produce ${K8(1146)}</td></tr>
      <tr><td>Avalon ELITE (VYI derecha)</td><td>Orificios en las venas cavas superior e inferior, no en la aurícula derecha ${K8(1146)}</td><td>En la aurícula derecha, con el chorro dirigido a la válvula tricúspide ${K8(1146)}</td><td>Un único acceso, menor recirculación, comodidad y movilización y rehabilitación más fáciles; puede reducirse el riesgo de infección inguinal ${K8(1146)}</td></tr>
    </tbody>
  </table></div>
  <p>El principal límite de la cánula Avalon es el mayor diámetro interno alcanzable de la luz de drenaje, que determina el flujo. ${K8(1146)}</p>
  <h3>Puntos comunes a toda canulación</h3>
  <ul>
    <li><strong>Técnica:</strong> punción percutánea, guía, dilatadores seriados y cánula (Seldinger). Alternativas: apertura quirúrgica de un vaso periférico o, mediante esternotomía/toracotomía, la aurícula derecha, la arteria pulmonar y la aorta ascendente. ${K8(1145)}</li>
    <li>La <strong>ecografía</strong> es muy valiosa en el acceso percutáneo; hay poca evidencia específica de ECMO, pero la de otros ámbitos es convincente. ${K8(1145)}</li>
    <li>La <strong>ecocardiografía transesofágica (ETE)</strong> confirma la posición de la cánula venosa en la aurícula derecha o en la unión cavoauricular y la de la guía en la aorta. ${K8('1145–1146')} Con la cánula Avalon, la guía puede dirigirse con imagen radiográfica; la posición de los orificios y el chorro hacia la válvula tricúspide se confirman con ETE. ${K8(1146)}</li>
    <li><strong>Dos operadores y heparina:</strong> se administra heparina, sobre todo al colocar la cánula arterial; se necesita una segunda persona para la guía, el dilatador y la oclusión intermitente del vaso. ${K8(1146)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-kanulva">
  <h2>Canulación VA: vía femoral y protección de la pierna</h2>
  <p class="intro">La primera opción suele ser la arteria femoral. ${K8(1146)} La cánula venosa se avanza desde la vena femoral hasta la unión de la vena cava inferior con la aurícula derecha y la punta de la cánula arterial hasta la arteria ilíaca común. ${K8(1146)} La cánula de la arteria femoral puede colocarse con la técnica de Seldinger o por vía quirúrgica. ${K8(1146)} El flujo máximo alcanzable lo determinan sobre todo el diámetro interno y la longitud de la cánula venosa. ${K8(1146)}</p>
  ${sekil('distal', 'Cánula de perfusión distal: la segunda vía de la sangre hacia la pierna', `En el dibujo, la punta de la cánula venosa aparece por debajo de su objetivo real. El objetivo es la unión de la vena cava inferior con la aurícula derecha. ${K8(1146)}`)}
  <p>Según la descripción del libro, la canulación femoral en la ECMO VA no requiere guía por imagen. ${K8(1146)} La cánula venosa se coloca estimando la posición de la unión y, si es necesario, se corrige después. ${K8(1146)}</p>
  <p><strong>Formas de reducir la isquemia distal:</strong></p>
  <ul>
    <li>Un pequeño <strong>catéter de perfusión distal</strong> colocado más allá de la cánula de ECMO y dirigido hacia la parte inferior de la pierna. Lo más habitual es usar la arteria femoral; también se han descrito la femoral superficial y la tibial posterior. ${K8(1146)}</li>
    <li>Colocar la cánula en un <strong>injerto sintético</strong> suturado a la arteria femoral, y no directamente en el vaso. ${K8(1146)}</li>
    <li>Colocar las cánulas arterial y venosa en <strong>piernas distintas</strong>: evita que la reducción de la perfusión arterial y la congestión venosa coincidan en la misma pierna. Algunos centros usan igualmente el mismo lado. ${K8(1146)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Opción</th><th>Cuándo</th><th>Ventaja</th><th>Inconveniente</th></tr></thead>
    <tbody>
      <tr><td>Arteria subclavia/axilar</td><td>Quemaduras, heridas abiertas, enfermedad vascular periférica importante ${K8(1146)}</td><td>La aterosclerosis es rara, hay abundante circulación colateral y la contaminación es menos probable; flujo anterógrado hacia el arco distal ${K8('1146–1147')} Si la cánula venosa se coloca en la VYI derecha, el paciente tiene mayor movilidad ${K8(1147)}</td><td>Requiere abordaje quirúrgico y siempre un injerto ${K8(1146)} En la obesidad y el edema de la pared torácica la disección es difícil; el vaso es pequeño y hay riesgo de hiperperfusión. Como lleva tiempo, no se usa en la canulación urgente (shock cardiogénico inestable, parada) ${K8(1147)}</td></tr>
      <tr><td>Central (aurícula derecha → aorta ascendente)</td><td>Por lo general, paciente que no puede salir de la circulación extracorpórea (CEC) en quirófano, con las cánulas de la CEC; flujo periférico u oxigenación de la parte superior del tronco insuficientes, complicación vascular periférica ${K8(1147)}</td><td>Excelente drenaje con una cánula venosa corta y ancha, menos preocupación por la hipoxemia de la parte superior del cuerpo; si la pared torácica es estable, la movilización puede resultar más fácil ${K8(1147)}</td><td>Acceso quirúrgico: esternotomía/toracotomía ${K8(1145)}</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Nota del Atlas.</b> En el texto y en la descripción de la Figura 85.10 aparece la arteria ilíaca interna. ${K8('1143, 1146')} Aquí se tomó como base la descripción de la sección de canulación VA. Por la vía femoral se llega a la arteria ilíaca común a través de la arteria ilíaca externa. ${K8(1146)}</div>
</section>

<section class="wrap blk ders-sec" id="yb06b-donusum">
  <h2>Soporte del corazón derecho (V-PA) y cambio de modo</h2>
  <p class="intro">El modo inicial no es definitivo. Si la perfusión es insuficiente, no se alcanzan los objetivos o aparece una complicación relacionada con la canulación, considere la conversión. ${K8(1147)}</p>
  ${sekil('donusum', '¿Cuál es el problema y qué cánula se añade?', `Opciones de conversión ${K8('1143–1145, 1147')}`)}
  <ul>
    <li><strong>Si la hemodinámica empeora en la VV</strong> (insuficiencia derecha, izquierda o biventricular): se añade una cánula arterial femoral o subclavia; este modo híbrido se denomina ECMO venoarteriovenosa (VAV). ${K8(1147)}</li>
    <li><strong>Si la parte superior del cuerpo está hipóxica en la VA femoral:</strong> cánula de retorno adicional desde la VYI derecha a la aurícula derecha (VAV) o canulación central. ${K8(1147)}</li>
    <li><strong>En la distensión del ventrículo izquierdo sin respuesta a inotrópicos en la VA:</strong> drenaje o Impella en el lado izquierdo. ${K8(1147)}</li>
    <li>Cuando cambian las necesidades, puede pasarse de VV a VA o de VA a VV. ${K8(1147)}</li>
  </ul>
  <p>Es menos frecuente que solo el corazón derecho necesite soporte. Dos ejemplos: la insuficiencia del ventrículo derecho por hipertensión pulmonar antes de un trasplante de pulmón y la insuficiencia del ventrículo derecho tras la colocación urgente de un DAVI permanente. ${K8(1145)} Si el ventrículo izquierdo está conservado, lo ideal es evitar la canulación arterial periférica. ${K8(1147)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Pulmón</th><th>Soporte del ventrículo derecho</th></tr></thead>
    <tbody>
      <tr><td>Suficiente</td><td>Puede no hacer falta oxigenador: dispositivo percutáneo temporal (TandemHeart, Impella) o circuito de DAVD quirúrgico ${K8('1145, 1147')}</td></tr>
      <tr><td>Insuficiente</td><td><strong>ECMO V-PA:</strong> cánula venosa en la aurícula derecha y retorno mediante injerto quirúrgico en la arteria pulmonar ${K8(1145)}</td></tr>
      <tr><td>Insuficiente, segunda opción</td><td><strong>Protek Duo:</strong> cánula de doble luz colocada por la VYI derecha; orificio de drenaje en la aurícula derecha y de retorno en la arteria pulmonar. No requiere cánula arterial sistémica; la experiencia es menor que con la cánula Avalon ${K8(1147)}</td></tr>
    </tbody>
  </table></div>
  <p>El dispositivo de asistencia ventricular derecha (DAVD) con oxigenador añadido, usado junto con un DAVI, permite manejar de forma relativamente independiente el ventrículo derecho, el pulmón y el ventrículo izquierdo. ${K8(1145)}</p>
  <p>Cada cánula adicional puede aumentar el riesgo de hemorragia y de coagulación; tome la decisión con cuidado y vigile el flujo de la cánula. ${K8(1147)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-izlem">
  <h2>Vigilancia: presiones del circuito, catéter radial derecho y pierna</h2>
  <p class="intro">El Cardiohelp mide la presión en tres puntos: antes de la bomba (venosa), entre la bomba y el oxigenador y después del oxigenador (retorno). La cánula de retorno lleva una sonda de flujo y la de drenaje una detector de aire. ${K8(1147)}</p>
  ${sekil('basinc', '¿Dónde está el fallo? Lea juntas las tres presiones', `Los indicadores señalan la dirección, no dan cifras. ${K8('1147–1148')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Hallazgo</th><th>Considere</th></tr></thead>
    <tbody>
      <tr><td>Presión venosa más negativa</td><td>Hipovolemia, obstrucción de la cánula o mala posición; una cánula pequeña exige una presión más negativa para el mismo flujo ${K8(1147)}</td></tr>
      <tr><td>Vibración de la línea venosa con disminución o interrupción del flujo</td><td>Volumen escaso: los orificios de drenaje aspiran la pared de la vena ${K8(1147)}</td></tr>
      <tr><td>Aumento de la diferencia de presión a través del oxigenador</td><td>Obstrucción por fibrina o coágulo ${K8('1143, 1147')}</td></tr>
      <tr><td>Presión de retorno alta</td><td>Obstrucción de la cánula o presión arterial alta; una cánula pequeña requiere una presión más alta ${K8(1147)}</td></tr>
      <tr><td>El flujo cae bruscamente en una rama lateral (cánula de perfusión distal, drenaje del ventrículo izquierdo)</td><td>La rama probablemente se obstruyó con fibrina/trombo; en estas ramas puede colocarse una sonda de flujo independiente ${K8(1148)}</td></tr>
    </tbody>
  </table></div>
  <p>El Cardiohelp descrito en el libro tiene un puerto de toma de muestras para gasometría tras el oxigenador. ${K8(1147)} En el lado venoso no hay puerto de muestreo. ${K8(1148)} Una muestra obtenida antes de la bomba es útil ante la sospecha de recirculación en la VV, pero este punto de acceso es una posible fuente de entrada de aire. ${K8(1148)}</p>
  <h3>Monitores en el paciente</h3>
  <ul>
    <li><strong>Catéter arterial:</strong> permite vigilar de forma continua la presión y obtener muestras para gasometría; en la VA muestra en tiempo real la contribución del corazón nativo (pulsátil) y de la bomba (no pulsátil). Si no hay pulsatilidad, el manguito puede no medir la presión en absoluto. El libro menciona el balón de contrapulsación intraaórtico como distinto de los sistemas de flujo continuo. ${K8(1148)}</li>
    <li><strong>Catéter venoso central:</strong> es la vía para fármacos vasoactivos e inotrópicos. La gran cánula de la aurícula derecha puede afectar a la medición; la tendencia es útil mientras se interrumpe el flujo. ${K8(1148)}</li>
    <li><strong>Catéter de arteria pulmonar (VA):</strong> una presión de la arteria pulmonar alta o creciente puede ser el primer signo de distensión del ventrículo izquierdo; puede aparecer edema pulmonar e incluso hemorragia pulmonar. Orienta la decisión sobre inotrópicos o Impella, vigila el efecto del tratamiento y evalúa ambos ventrículos en el destete. ${K8(1148)}</li>
    <li><strong>Oxímetro tisular (espectroscopia de infrarrojo cercano, NIRS):</strong> en el paciente sedado vigila la oxigenación cerebral y la diferencia entre la pierna canulada y la otra. Junto con la exploración clínica y las sondas de flujo, ayuda a decidir si se debe cambiar la posición de la cánula o modificar el flujo. En el edema o el síndrome compartimental por hiperperfusión también puede ser necesario reducir la perfusión de la pierna canulada. ${K8('1148, 1151')} El principio de medición está en <a href="#/dersler/fizik/15b">Física 15b</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-antikoag">
  <h2>Anticoagulación: que no se coagule el circuito ni sangre el paciente</h2>
  <p class="intro">La superficie extraña es trombogénica; el coágulo reduce el rendimiento de la bomba y es fuente de émbolos. El recubrimiento de heparina o de heparina–albúmina resuelve el problema solo en parte. El oxigenador de membrana y la línea de perfusión distal femoral son lugares donde se notifican coágulos con frecuencia. ${K8(1148)} En Norteamérica el objetivo habitual queda por debajo del nivel de la circulación extracorpórea. ${K8(1148)}</p>
  ${sekil('antikoag', '¿Qué factores pueden alterar los resultados de cada prueba de control de la heparina?', `Esquema; los indicadores muestran solo si hay o no afectación. ${K8('1148–1149')}`)}
  <p>La <strong>heparina no fraccionada (HNF)</strong> es el fármaco más utilizado: forma un complejo con la antitrombina III (AT3) e inhibe la trombina y el factor Xa. En la canulación suele administrarse un bolo de <strong>50–100 U/kg</strong>; la dosis posterior y el objetivo dependen de cada centro. ${K8(1148)}</p>
  <ul>
    <li><strong>Factores que modifican el objetivo:</strong> coágulo en el circuito, velocidad del flujo (objetivo más alto con flujo bajo), trombocitopenia y otros trastornos de la coagulación. ${K8(1148)}</li>
    <li><strong>Problemas de la HNF:</strong> biodisponibilidad impredecible, necesidad de AT3 y trombocitopenia inducida por heparina con trombosis (TIHT). ${K8(1148)}</li>
    <li><strong>Si se necesitan dosis mayores de heparina, compruebe el nivel de AT3.</strong> Si la AT3 es baja, pueden formarse coágulos incluso con dosis altas de heparina. El tratamiento es plasma fresco congelado o AT3 recombinante. ${K8(1148)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Prueba</th><th>Lugar en la ECMO</th><th>Límite</th></tr></thead>
    <tbody>
      <tr><td><strong>Tiempo de coagulación activado (TCA)</strong></td><td>La prueba más habitual, en sangre total a la cabecera del paciente, con resultado inmediato ${K8('1148–1149')} El objetivo suele ser 1,5 veces lo normal: <strong>180–220 s</strong> ${K8(1149)}</td><td>Se ve afectado por la anemia, la hipofibrinogenemia, la trombocitopenia, el déficit de factores, la hipotermia y la hemodilución ${K8(1149)}</td></tr>
      <tr><td><strong>Tiempo de tromboplastina parcial activado (TTPa)</strong></td><td>Prueba de laboratorio estándar con dosis medias de HNF; en cuidados intensivos parece reflejar con mayor exactitud el efecto de la heparina ${K8(1149)}</td><td>El resultado se retrasa; los dispositivos de sangre total a la cabecera del paciente pueden no ser tan fiables como el laboratorio. El déficit de factores o los inhibidores lo afectan. Con plaquetas/leucocitos elevados o hipercoagulabilidad puede necesitarse mucha heparina; si hay trombocitopenia, insuficiencia renal o presencia de productos de degradación de la fibrina, el objetivo puede reducirse ${K8(1149)}</td></tr>
      <tr><td><strong>Anti-Xa</strong></td><td>En algunas instituciones es el patrón de referencia. No mide el nivel de heparina, sino la capacidad del complejo HNF–AT3 de inhibir el Xa ${K8(1149)}</td><td>Según el libro, es específica del efecto de la HNF y no se ve afectada por la coagulopatía, la trombocitopenia ni la dilución. Su correlación con el TCA es débil; en muchos casos es más exacta y reproducible que el TTPa ${K8(1149)}</td></tr>
    </tbody>
  </table></div>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Opciones de anticoagulación ${K8(1149)}</caption>
    <thead><tr><th>Estrategia</th><th>Lugar</th><th>Contraindicación absoluta/relativa o restricción</th></tr></thead>
    <tbody>
      <tr><td>Sin anticoagulante</td><td>En riesgo alto, como ictus hemorrágico o hemorragia posoperatoria ${K8(1149)} Es posible trabajar sin anticoagulación o con un nivel bajo, pero está poco estudiado ${K8(1148)}</td><td>Riesgo alto de trombo, embolia y vida corta del circuito ${K8(1149)}</td></tr>
      <tr><td>HNF</td><td>La más habitual ${K8(1149)}</td><td>TIHT ${K8(1149)}</td></tr>
      <tr><td>Heparina de bajo peso molecular</td><td>Poco frecuente ${K8(1149)}</td><td>Muy dependiente de la función renal y del peso; TIHT ${K8(1149)}</td></tr>
      <tr><td>Argatrobán</td><td>Sin preocupación por la TIHT ${K8(1149)}</td><td>Se elimina por vía hepática ${K8(1149)}</td></tr>
      <tr><td>Bivalirudina</td><td>Sin preocupación por la TIHT, semivida corta ${K8(1149)}</td><td>El riñón también participa en su eliminación ${K8(1149)}</td></tr>
      <tr><td>Circuito recubierto de heparina</td><td>Reduce la acumulación de fibrina ${K8(1149)}</td><td>TIHT ${K8(1149)}</td></tr>
    </tbody>
  </table></div>
  <h3>Trombocitopenia inducida por heparina (TIH) en la ECMO</h3>
  <p>Es rara pero grave. Su diagnóstico es difícil, porque otras causas de trombocitopenia son frecuentes: fallo multiorgánico, sepsis, activación y consumo en el circuito, hemorragia, hemodilución. ${K8(1149)} El mecanismo del PF4 y las pruebas diagnósticas están en la <a href="#/dersler/klinik/34b">Lección 34b</a> y la farmacología de la heparina en <a href="#/dersler/farmakoloji/24b">Farmacología 24b</a>.</p>
  <div class="cols">
    <div class="card"><h3>Tipo I</h3><p>No inmune, de inicio precoz y relativamente benigna. No produce trombosis y suele resolverse espontáneamente mientras continúa la heparina. ${K8(1149)}</p></div>
    <div class="card"><h3>Tipo II (TIH inmune)</h3><p>Inmune, de inicio tardío y potencialmente mortal; puede causar trombosis venosa o arterial. ${K8(1149)} Cuando se acompaña de trombosis se denomina TIHT. ${K8(1149)}</p></div>
  </div>
  <ul>
    <li>Suspenda la infusión de HNF y todo contacto con heparina en cualquiera de sus formas. ${K8(1149)}</li>
    <li>Evite la transfusión sistemática de plaquetas. ${K8(1149)}</li>
    <li>Inicie argatrobán o bivalirudina como inhibidor directo de la trombina; ajuste la dosis con cuidado y vigílela. ${K8(1149)}</li>
    <li><strong>No olvide el circuito:</strong> el libro es contradictorio respecto al recubrimiento. En la sección de la TIHT se citan como ejemplo el Maquet recubierto de heparina y el CentriMag sin recubrimiento. ${K8('1148–1149')} Como se desconoce el efecto en la TIHT, intente cambiar a un circuito del que se haya comprobado que carece de recubrimiento de heparina. ${K8(1149)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-weaning">
  <h2>Destete: reducir el flujo sanguíneo en la VA y el gas de barrido en la VV</h2>
  <p class="intro">En la VA se pone a prueba el corazón y, si es necesario, también el pulmón. En la VV, como la bomba no apoya al corazón, solo se modifica el gas que llega a la membrana. ${K8('1149–1150')} La mayoría de los principios de la separación de la circulación extracorpórea también se aplican a la VA (<a href="#/dersler/klinik/04d">Lección 04d</a>). ${K8(1149)}</p>
  ${sekil('rampa', 'Prueba de rampa: reduzca el soporte y vigile la respuesta', `Los trazados y el valor inicial de 4 L/min son ejemplos. Límites que indica el libro para el flujo sanguíneo en la prueba de VA a pie de cama y para el flujo de gas en la de VV ${K8(1150)}`)}
  <h3>Prueba de rampa VA</h3>
  <ol>
    <li><strong>Antes</strong> debe haberse resuelto la congestión o el edema pulmonar. ${K8(1149)} Asegure una anticoagulación adecuada; suele administrarse un pequeño bolo de heparina (p. ej., <strong>1000 U</strong>). ${K8(1150)}</li>
    <li><strong>Reduzca el flujo de forma gradual.</strong> ${K8(1149)} Según la regla general del libro para las pruebas a la cabecera del paciente en cuidados intensivos, <strong>no se baja de 2 L/min</strong>. ${K8(1150)} Durante este tiempo vigile la presión arterial, las presiones de llenado, la oxigenación, el trazado arterial y, por lo general, la ecocardiografía continua. ${K8(1149)}</li>
    <li><strong>Respuesta deseada:</strong> presión arterial y pulsatilidad estables con la mínima dosis de inotrópico y vasopresor, ausencia de aumento significativo de las presiones de llenado y función ventricular conservada. ${K8(1149)}</li>
    <li><strong>Ponga a prueba también el pulmón:</strong> en el paciente preparado la pulsatilidad es buena, la aorta ascendente recibe el gasto nativo y la gasometría radial derecha refleja el propio pulmón del paciente. Si es necesario, reduzca la FiO₂ y el flujo del gas de barrido y repita la gasometría. ${K8(1150)}</li>
    <li><strong>Vigile las ramas laterales:</strong> el flujo de la cánula de perfusión distal y del drenaje del ventrículo izquierdo también disminuye; tenga cuidado en la pierna de riesgo. ${K8(1150)}</li>
    <li><strong>Decanulación:</strong> suele repetirse la prueba en quirófano con ETE. Algunas instituciones realizan la reparación arterial a la cabecera del paciente con una disposición similar a la del quirófano. ${K8(1150)}</li>
  </ol>
  <p><strong>En la V-PA</strong> el método es similar; se evalúa el corazón derecho en lugar del izquierdo y se da al menos la misma importancia al intercambio gaseoso pulmonar. ${K8(1150)}</p>
  <h3>Prueba de rampa VV</h3>
  <ul>
    <li>El flujo sanguíneo no cambia. Se reduce la FiO₂ del gas de barrido para el soporte de oxigenación y el flujo del gas de barrido para la eliminación de CO₂. ${K8(1150)}</li>
    <li>En el último paso el gas puede cortarse por completo; esta prueba, en la que se coloca un tapón en la entrada de gas, se denomina <strong>prueba del «tapón»</strong>. Puede dañar el oxigenador; si la prueba fracasa, puede ser necesario cambiarlo. ${K8(1150)}</li>
    <li>El libro recomienda no mantener el gas de barrido <strong>por debajo de 0,8 L/min</strong> más de unos minutos. ${K8(1150)}</li>
    <li>Las cánulas venosas suelen retirarse en cuidados intensivos sin necesidad de reparación del vaso. ${K8(1150)}</li>
  </ul>
  <p><strong>DAVI + DAVD + oxigenador:</strong> en la insuficiencia biventricular y el edema pulmonar se ponen a prueba por separado el pulmón, el corazón derecho y el corazón izquierdo. Para el pulmón se reducen la FiO₂ y el flujo del gas de barrido sin modificar los flujos de las bombas y, con la gasometría, se comprueba si puede retirarse el oxigenador. El soporte del DAVD y el del DAVI se reducen por separado según la función de cada ventrículo. ${K8(1150)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> Las advertencias del libro de 2 L/min para la VA y de 0,8 L/min para la VV pertenecen a su propio método de prueba. ${K8(1150)} En la práctica actual el límite de flujo en la VA varía según el protocolo y la ELSO describe también una prueba más larga, con el gas cortado por completo, en el paciente VV adecuado.</div>
</section>

<section class="wrap blk ders-sec" id="yb06b-komplikasyon">
  <h2>Complicaciones y papel del anestesiólogo</h2>
  <p class="intro">En todos los modos hay cuatro problemas principales: la lesión vascular relacionada con la canulación, la hemorragia o la coagulación, el daño neurológico (p. ej., hemorragia intracerebral) y la infección. ${K8(1150)} Las complicaciones totales son más frecuentes en la VA que en la VV; con la V-PA y la VAV hay menos experiencia. ${K8(1150)}</p>
  ${sekil('oranlar', 'Tasas de complicaciones notificadas en la ECMO VV y VA', `Las series proceden de grupos de pacientes distintos; las barras no sirven para una comparación directa. ${K8('1150–1151')}`)}
  <ul>
    <li><strong>VV en el SDRA</strong> (Vaquer, 12 estudios, 1042 pacientes, 2000–2015): mortalidad hospitalaria media del 38% y mortalidad relacionada con complicaciones del 7%. Complicación médica 40%, hemorragia 29%, hemorragia intracerebral 5%, infección 17%. ${K8(1150)}</li>
    <li><strong>ELSO 2016, respiratoria:</strong> tasa de hemorragia similar, infección de la cánula 10%. El libro recoge una mortalidad global del 38% y una mortalidad hospitalaria del 42%. Los denominadores y los tiempos de seguimiento no están claros. ${K8(1150)}</li>
    <li><strong>ELSO 2016, cardiaca:</strong> hemorragia 42% (32% en la VV). La infección es similar; la insuficiencia renal y la hiperbilirrubinemia son más frecuentes. ${K8(1150)}</li>
    <li><strong>VA en parada o shock cardiogénico</strong> (Cheng, 1866 pacientes, 2005–2012): hemorragia mayor 40%; la tasa de retoracotomía en la ECMO central tras cardiotomía es similar. ${K8('1150–1151')} Infección significativa 30%, lesión renal aguda 55%, diálisis 46%. Isquemia de extremidad inferior 17%, síndrome compartimental que requiere fasciotomía 10%, amputación 5%. ${K8(1151)}</li>
    <li><strong>Factores asociados a la mortalidad hospitalaria</strong> (Kaushal, un solo centro): edad avanzada, ECMO en presencia de parada cardiaca, duración prolongada de la ECMO, diálisis previa a la ECMO (no la iniciada durante la ECMO) e isquemia de extremidad. ${K8(1151)} La lesión renal que se desarrolla antes o durante la ECMO también se asocia a un mal resultado. ${K8(1150)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El texto turco podría dar a entender que el 46% de los pacientes que desarrollaron lesión renal aguda necesitó diálisis. ${K8(1151)} El metanálisis notifica dos tasas distintas para la lesión renal y para el tratamiento renal sustitutivo.</div>
  <p>La mayoría de las complicaciones vasculares de la VA son arteriales. En la VV, sobre todo con la cánula Avalon de doble luz, las complicaciones vasculares son menos frecuentes. ${K8(1150)}</p>
  <h3>Extremidad canulada: tanto el flujo insuficiente como el excesivo son perjudiciales</h3>
  <div class="cols">
    <div class="card"><h3>Isquemia</h3><p>Elija con cuidado el tamaño de la cánula, aplique una técnica meticulosa y utilice una cánula de perfusión distal o un injerto. ${K8(1151)} Estas medidas reducen la isquemia, pero no la eliminan. Vigile el pulso, el edema, el dolor, la tensión de los tejidos y la temperatura; ante una isquemia, cambie pronto la estrategia. ${K8(1151)}</p></div>
    <div class="card"><h3>Hiperperfusión</h3><p>Es menos frecuente y suele asociarse a un injerto en la arteria femoral o axilar; puede causar hiperemia, molestias y síndrome compartimental. En una serie axilar en la que la cánula quedaba en el injerto suturado a la arteria se desarrolló en el 20% de los pacientes y, de ellos, el 20% presentó síndrome compartimental; es una de las razones por las que la arteria axilar no es la primera opción. También se ha visto en una persona de complexión pequeña con cánula en la vena femoral del mismo lado e injerto en la arteria. ${K8(1151)}</p></div>
  </div>
  <p>La discordancia entre la entrada arterial y la salida venosa también produce síndrome compartimental; colocar las cánulas en piernas distintas puede evitarlo. ${K8(1151)}</p>
  <h3>¿Qué papel desempeña el anestesiólogo?</h3>
  <ul>
    <li>En muchas instituciones todo el proceso lo llevan los cirujanos cardiacos o torácicos y en algunas la ECMO respiratoria la dirige el equipo de cuidados intensivos médicos. También forman parte del equipo el cardiólogo, el neumólogo y el intensivista. ${K8(1151)}</li>
    <li>Muchos aspectos de la ECMO son comunes con la circulación extracorpórea (<a href="#/dersler/klinik/04a">Lección 04a</a>). Por ello el anestesista de cuidados intensivos con formación cardiaca es un miembro ideal del equipo; se ha comunicado que los resultados pueden mejorar con una participación activa de los anestesistas. ${K8(1151)}</li>
    <li>Con la ETE evalúa la función cardiaca, guía el avance y la colocación de la cánula y, en la ECMO cardiaca, valora el corazón durante y después de la decanulación. ${K8(1151)}</li>
    <li>El equipo de traslado de ECMO puede iniciar el soporte en el hospital de origen y manejarlo durante el trayecto. En Europa el papel de los anestesiólogos en este proceso es más destacado que en EE. UU. ${K8(1151)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-p1">
  <h2>Part I · Práctica de MTF (múltiples afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre el circuito y el intercambio de gases, la canulación y la vigilancia, y la anticoagulación y el destete. Evalúe cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="yb06b-1"></div>
  <div data-viz="mtf" data-q="yb06b-2"></div>
  <div data-viz="mtf" data-q="yb06b-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb06b-p2">
  <h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3><p>En una ECMO VA femoral la eyección del ventrículo izquierdo aumenta mientras la función pulmonar sigue siendo mala. La parte inferior del cuerpo está bien oxigenada, pero la oxigenación de la sangre radial derecha es baja. ${K8('1143–1144')} ¿Cómo explica, confirma y maneja esta diferencia?</p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Diga el diagnóstico:</strong> síndrome de arlequín (norte–sur). El ventrículo izquierdo eyecta al arco la sangre insuficientemente oxigenada en el pulmón; la sangre de la ECMO queda en la parte inferior del cuerpo. ${K8('1143–1144')}</li>
    <li><strong>Diga el peligro:</strong> la circulación coronaria y cerebral puede quedar hipóxica. ${K8(1144)}</li>
    <li><strong>Confirme:</strong> obtenga una gasometría de la arteria radial derecha; una muestra del brazo izquierdo puede inducir a error. ${K8('1144, 1148')} El oxímetro tisular cerebral ayuda. ${K8(1148)}</li>
    <li><strong>Descarte un fallo del circuito:</strong> gasometría postoxigenador, diferencia de presión a través del oxigenador, flujo y presión venosa. ${K8('1143, 1147')}</li>
    <li><strong>Busque la distensión del ventrículo izquierdo:</strong> presión de la arteria pulmonar creciente, edema pulmonar. Si no bastan los inotrópicos y la reducción de la presión sistémica, Impella o drenaje ventricular. ${K8('1144, 1148')}</li>
    <li><strong>Corrija el síndrome de arlequín:</strong> pase a VAV con una cánula de retorno adicional desde la VYI derecha a la aurícula derecha o lleve la cánula arterial a la posición central (aorta ascendente). ${K8('1144, 1147')} En la VAV limite con un pinzamiento parcial la desviación del flujo hacia la rama pulmonar. ${K8(1144)}</li>
    <li><strong>Planifique el futuro:</strong> cuando el pulmón mejore y la congestión se resuelva, prueba de rampa VA; si el corazón es suficiente pero el pulmón no, conversión a VV. ${K8('1147, 1149')}</li>
  </ol>
  <p class="note"><b>Dibuje/Explique.</b> Dibuje la aorta con el corazón, el arco y la cánula de la arteria femoral. Sitúe la nube de mezcla primero en la aorta ascendente y luego en la descendente; señale qué sangre indica la muestra radial derecha, la radial izquierda y la femoral. ${K8('1144, 1148')}</p>
  <p class="note plain"><b>Preguntas adicionales.</b> (1) ¿Por qué persiste la hipoxemia en la ECMO VV con la bomba y el oxigenador normales y qué hace? ${K8(1143)} (2) Las necesidades de heparina aumentan progresivamente y hay coágulos en el circuito; ¿qué revisa? ${K8(1148)} (3) ¿Qué circuito y qué fármaco elige ante un diagnóstico de TIHT? ${K8(1149)} (4) La línea venosa vibra; ¿cuál es su primera idea? ${K8(1147)} (5) ¿Cómo se distinguen las pruebas de destete VV y VA? ${K8('1149–1150')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En la bomba solo se ajusta la velocidad; el flujo lo determinan la precarga, la poscarga y el diámetro de la cánula. Objetivo inicial 2,2–2,4 L/min/m². ${K8(1142)}</li>
    <li>El O₂ se maneja en el oxigenador con la FiO₂ del gas de barrido y el CO₂ con el flujo del gas de barrido (1–5 L/min). ${K8(1143)}</li>
    <li>Hipoxemia en la VV: flujo sanguíneo insuficiente respecto al gasto cardiaco o recirculación. La cánula Avalon reduce la recirculación. ${K8('1143, 1146')}</li>
    <li>En la VA femoral, vigile la parte superior del cuerpo con la arteria radial derecha. En el síndrome de arlequín, VAV o canulación central; en la distensión, Impella o drenaje ventricular. ${K8('1144, 1147')}</li>
    <li>En la descripción del libro, bolo de HNF de 50–100 U/kg y TCA habitualmente de 180–220 s; el anti-Xa no se ve afectado por la coagulopatía, la trombocitopenia ni la dilución. ${K8('1148–1149')}</li>
    <li>En la TIHT se suspende la heparina en todas sus formas, se inicia argatrobán o bivalirudina y se intenta pasar a un circuito sin recubrimiento. ${K8(1149)}</li>
    <li>En la prueba de la VA a la cabecera del paciente descrita en el libro, el flujo sanguíneo se mantiene ≥2 L/min. En la VV el flujo sanguíneo se mantiene constante y se reduce el gas de barrido. ${K8(1150)}</li>
    <li>Las complicaciones graves de la ECMO VA son la hemorragia, la lesión renal y la isquemia de la pierna; la cánula de perfusión distal reduce el riesgo de isquemia, pero no lo anula. ${K8('1150–1151')}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="06b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/yogun/06a">← Principios de la ECMO, indicaciones VV/VA/V-PA, conceptos de puente, ética y escalas de supervivencia (RESP/SAVE)</a>
    <a href="#/dersler/yogun/07a">Siguiente: Cuidados intensivos neurológicos: PIC/PPC, traumatismo craneoencefálico grave y neuromonitorización avanzada (PbtO₂, SjvO₂, microdiálisis, NIRS) →</a>
  </nav>
</section>`
  };

  VERI.sorular['yb06b-1'] = {
    no: 1, kok: '¿Cuáles de las siguientes afirmaciones sobre el circuito de ECMO y el intercambio de gases son verdaderas?', kagit: 'Paper B · Cuidados intensivos', kaynak: K8('1142–1144'),
    onermeler: [
      { t: 'En la bomba centrífuga, el flujo sanguíneo deseado se ajusta directamente desde la consola y permanece constante con independencia de la volemia del paciente.', d: false, n: `Falso. La única variable que se ajusta es el número de revoluciones; el flujo cambia según la precarga y la poscarga. ${K8(1142)}` },
      { t: 'En la ECMO VA, la hipertensión sistémica puede reducir el flujo de la bomba sin cambiar la velocidad.', d: true, n: `Verdadero. El flujo de la bomba centrífuga depende de la poscarga. ${K8(1142)}` },
      { t: 'En la ECMO VV, si el gasto cardiaco del paciente es igual o superior al flujo de ECMO, la hipoxemia puede persistir aunque el oxigenador funcione con normalidad.', d: true, n: `Verdadero. La sangre venosa que no pasa por el circuito atraviesa los pulmones como un gran cortocircuito funcional. ${K8(1143)}` },
      { t: 'La recirculación es el retorno a la cánula femoral de la sangre eyectada por el ventrículo izquierdo en la ECMO VA.', d: false, n: `Falso. En la VV es la reaspiración hacia la cánula de drenaje de la sangre oxigenada que vuelve a la aurícula derecha, sin atravesar la válvula tricúspide. ${K8(1143)}` },
      { t: 'El flujo del gas de barrido determina sobre todo la eliminación de CO₂ y la FiO₂ del gas de barrido la oxigenación de la sangre.', d: true, n: `Verdadero. El flujo del gas de barrido suele situarse en el rango de 1–5 L/min. ${K8(1143)}` }
    ]
  };

  VERI.sorular['yb06b-2'] = {
    no: 2, kok: '¿Cuáles de las siguientes afirmaciones sobre la canulación y la vigilancia de la ECMO son verdaderas?', kagit: 'Paper B · Cuidados intensivos', kaynak: K8('1143–1148'),
    onermeler: [
      { t: 'En la ECMO VA femoral, la muestra arterial que mejor refleja la sangre que va a la circulación coronaria y cerebral se obtiene de la arteria radial derecha.', d: true, n: `Verdadero. La arteria radial derecha refleja el flujo aórtico más próximo al corazón y al cerebro. ${K8(1144)}` },
      { t: 'Los orificios de drenaje de la cánula Avalon de doble luz deben estar en medio de la aurícula derecha y el orificio de retorno en la vena cava inferior.', d: false, n: `Falso. Los orificios de drenaje están en las venas cavas superior e inferior y el orificio de retorno en la aurícula derecha, dirigido a la válvula tricúspide. ${K8(1146)}` },
      { t: 'En la ECMO VA, el aumento de la pulsatilidad arterial indica que ha subido la velocidad de la bomba.', d: false, n: `Falso. En la ECMO VA la pulsatilidad depende por completo de la eyección del ventrículo izquierdo. ${K8(1143)}` },
      { t: 'La canulación de la arteria axilar se prefiere a la vía femoral porque puede realizarse con rapidez en la parada cardiaca.', d: false, n: `Falso. Como la apertura quirúrgica del vaso y la colocación del injerto llevan tiempo, no se usa en la canulación urgente. ${K8('1146–1147')}` },
      { t: 'En la ECMO VA, el aumento de la presión de la arteria pulmonar puede ser el primer indicador de distensión del ventrículo izquierdo.', d: true, n: `Verdadero. El estrés de poscarga distiende el ventrículo; puede aparecer edema pulmonar e incluso hemorragia pulmonar. ${K8(1148)}` }
    ]
  };

  VERI.sorular['yb06b-3'] = {
    no: 3, kok: '¿Cuáles de las siguientes afirmaciones sobre la anticoagulación y el destete en la ECMO son verdaderas?', kagit: 'Paper B · Cuidados intensivos', kaynak: K8('1148–1150'),
    onermeler: [
      { t: 'Si el nivel de antitrombina III es bajo, pueden formarse coágulos incluso al administrar dosis altas de heparina no fraccionada.', d: true, n: `Verdadero. La heparina actúa a través de la AT3; el déficit puede tratarse con plasma fresco congelado o AT3 recombinante. ${K8(1148)}` },
      { t: 'Según Miller, a diferencia del TCA, la prueba de anti-Xa no se ve afectada por la trombocitopenia ni por la hemodilución.', d: true, n: `Verdadero. La prueba de anti-Xa es específica del efecto anticoagulante de la heparina. ${K8(1149)}` },
      { t: 'En la ECMO VV, el primer paso de la prueba de destete es reducir el flujo de la bomba a 2 L/min.', d: false, n: `Falso. En la VV se reducen la FiO₂ y el flujo del gas de barrido sin cambiar el flujo sanguíneo; el límite de 2 L/min corresponde a la prueba de ECMO VA a pie de cama descrita en el libro. ${K8(1150)}` },
      { t: 'Según Miller, en un paciente con diagnóstico de TIHT debe intentarse pasar a un circuito no recubierto de heparina.', d: true, n: `Verdadero. No se comprende bien el efecto del recubrimiento en el desarrollo o la persistencia de la TIHT. ${K8(1149)}` },
      { t: 'Según Miller, antes de una prueba de rampa VA debe haberse resuelto la congestión o el edema pulmonar.', d: true, n: `Verdadero. Además se asegura una anticoagulación adecuada; suele administrarse un pequeño bolo de heparina. ${K8('1149–1150')}` }
    ]
  };
})();
