VERI.sorular = VERI.sorular || {};
VERI.sorular['kl34c-1'] = {
  no: 1, kok: 'Interpretación de las pruebas de coagulación', kagit: 'Paper B · Anestesia clínica', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'La corrección del TP con plasma normal apoya la presencia de un inhibidor.', d: false, n: 'La corrección sugiere un déficit de un factor de coagulación. [[K8 C1 s. 1630]]' },
    { t: 'La hipotermia puede hacer que el ACT parezca falsamente elevado.', d: true, n: 'La hipotermia y la hemodilución pueden prolongar el tiempo. [[K8 C1 s. 1631]]' },
    { t: 'Un defecto de la función plaquetaria puede reducir la MA.', d: true, n: 'La MA refleja la fuerza y depende de la calidad de las plaquetas. [[K8 C1 s. 1632]]' },
    { t: 'En la Figura 50.5, el tiempo K de la muestra con fibrinógeno bajo es más corto que el normal.', d: false, n: 'K pasa de 1,9 min a 9,1 min. [[K8 C1 s. 1633]]' },
    { t: 'Multiplate mide la transmisión de luz.', d: false, n: 'Mide el aumento de la impedancia a medida que las plaquetas se adhieren a los electrodos. [[K8 C1 s. 1632]]' },
  ],
};
VERI.sorular['kl34c-2'] = {
  no: 2, kok: 'Antifibrinolíticos y reposición', kagit: 'Paper B · Anestesia clínica', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'El ATX limita la unión del plasminógeno a la fibrina.', d: true, n: 'Los análogos de la lisina se unen al plasminógeno de forma competitiva. [[K8 C1 s. 1638]]' },
    { t: 'En CRASH-2, la mortalidad por hemorragia disminuyó en el subgrupo tratado después de las 3 h.', d: false, n: 'En el grupo tardío el RR es 1,44. [[K8 C1 s. 1638]]' },
    { t: 'Se ha descrito una asociación entre dosis altas de ATX y convulsiones en cirugía cardiaca.', d: true, n: 'Una posible explicación es el bloqueo de la inhibición central mediada por el receptor GABA-A. [[K8 C1 s. 1638]]' },
    { t: 'El FEIBA contiene factor VII activado.', d: true, n: 'El FEIBA es un concentrado de complejo protrombínico que contiene factor VII activado. [[K8 C1 s. 1639]]' },
    { t: 'Con el rFVIIa fuera de indicación se ha descrito un aumento de eventos arteriales.', d: true, n: 'En el estudio, las tasas son 5,5% con rFVIIa y 3,2% con placebo. [[K8 C1 s. 1638]]' },
  ],
};
VERI.sorular['kl34c-3'] = {
  no: 3, kok: 'Reversión del efecto anticoagulante', kagit: 'Paper B · Anestesia clínica', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'La protamina neutraliza por completo el fondaparinux.', d: false, n: 'Una cadena de cinco sacáridos es demasiado corta para que actúe la protamina. [[K8 C1 s. 1636]]' },
    { t: 'Al corregir el efecto de los AVK, añadir vitamina K al CCP prolonga la respuesta.', d: true, n: 'Los factores administrados tienen una vida más corta que la warfarina. [[K8 C1 s. 1641]]' },
    { t: 'El tiempo de trombina cuantifica de forma fiable el dabigatrán.', d: false, n: 'La prueba es sensible a la presencia de dabigatrán, pero no permite cuantificarlo. [[K8 C1 s. 1637]]' },
    { t: 'El idarucizumab puede revertir el efecto del dabigatrán en minutos.', d: true, n: 'Se une al dabigatrán con alta afinidad. [[K8 C1 s. 1641]]' },
    { t: 'La indicación del andexanet en Miller no incluye el edoxabán.', d: true, n: 'El libro menciona la hemorragia aguda con apixabán y rivaroxabán. [[K8 C1 s. 1641]]' },
  ],
};
SAYFALAR['dersler/klinik/34c'] = {
  grup: 'dersler',
  eyebrow: 'Anestesia clínica · Capítulo 34 · Lección 34c · suplemento de Miller',
  baslik: 'Pruebas viscoelásticas de coagulación (algoritmo TEG/ROTEM), ATX, concentrados de factores (CCP-4F, rFVIIa) y reversión urgente del efecto anticoagulante',
  lede: 'En el paciente que sangra, puede evaluar en un mismo trazado el inicio de la formación del coágulo, su firmeza y su degradación. [[K8 C1 s. 1632]] En la reversión urgente, la prueba y el tratamiento dependen del fármaco que toma el paciente. [[K8 C1 s. 1641]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección"><button type="button" data-scroll="kl34c-lab"><span>01</span>Pruebas plasmáticas</button>
<button type="button" data-scroll="kl34c-act"><span>02</span>ACT y protamina</button>
<button type="button" data-scroll="kl34c-cihaz"><span>03</span>Montaje del TEG</button>
<button type="button" data-scroll="kl34c-iz"><span>04</span>TEG y ROTEM</button>
<button type="button" data-scroll="kl34c-trombosit"><span>05</span>Medición plaquetaria</button>
<button type="button" data-scroll="kl34c-anti"><span>06</span>Antiagregantes</button>
<button type="button" data-scroll="kl34c-hep"><span>07</span>Anticoagulantes</button>
<button type="button" data-scroll="kl34c-lizis"><span>08</span>Trombólisis</button>
<button type="button" data-scroll="kl34c-txa"><span>09</span>ATX</button>
<button type="button" data-scroll="kl34c-faktor"><span>10</span>Reposición de factores</button>
<button type="button" data-scroll="kl34c-kopru"><span>11</span>Terapia puente</button>
<button type="button" data-scroll="kl34c-nor"><span>12</span>Intervalos neuroaxiales</button>
<button type="button" data-scroll="kl34c-acil"><span>13</span>Reversión urgente</button>
<button type="button" data-scroll="kl34c-p1"><span>14</span>Part I</button>
<button type="button" data-scroll="kl34c-p2"><span>15</span>Part II</button>
<button type="button" data-scroll="kl34c-ozet"><span>16</span>Resumen</button></nav>
<section class="wrap blk ders-sec" id="kl34c-lab">
<h2>¿Qué indica un tiempo de coagulación prolongado?</h2>
<p class="intro">Cuando el tiempo de protrombina (TP) se prolonga, añadir plasma normal ayuda a distinguir entre un déficit de un factor de coagulación y la presencia de un inhibidor. [[K8 C1 s. 1630]]</p>
<div class="viz"><div class="viz-head"><h3>Prueba de mezcla · ¿Déficit de factor o inhibidor?</h3></div>
<div data-viz="kl34c_lab"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1630]]</p></div>
<h3>TP y razón normalizada internacional (INR)</h3>
<p>El laboratorio añade factor tisular (tromboplastina) y calcio al plasma del paciente y mide en s el tiempo hasta que se forma el coágulo. [[K8 C1 s. 1630]] La prueba es sensible al déficit de fibrinógeno y de los factores II, V, VII y X. [[K8 C1 s. 1630]] Como la síntesis de II, VII y X depende de la vitamina K, el TP sirve para vigilar los antagonistas de la vitamina K (AVK), como la warfarina. [[K8 C1 s. 1630]]</p>
<p>Las tromboplastinas animales o recombinantes se unen al factor VII con distinta eficacia e inician la coagulación a distinta velocidad. [[K8 C1 s. 1630]] Para reducir las diferencias entre laboratorios, cada reactivo se calibra con un patrón recombinante internacional y recibe un índice de sensibilidad internacional (ISI). [[K8 C1 s. 1630]]</p>
<div class="note plain"><b>INR = (TP del paciente / TP estándar)<sup>ISI</sup></b>: el TP estándar de esta expresión es la media geométrica de varias muestras normales del mismo laboratorio. [[K8 C1 s. 1630]]</div>
<p>El TP es más sensible a la disminución de VII y X que a la de fibrinógeno, II y V. [[K8 C1 s. 1630]] Aun así, según el reactivo, incluso una reducción de los factores del 40–50% puede no prolongar el tiempo. [[K8 C1 s. 1630]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Tras la mezcla</th><th scope="col">Interpretación del TP prolongado</th></tr></thead><tbody>
<tr><td data-ad="Tras la mezcla">El tiempo se normaliza</td><td data-ad="Interpretación del TP prolongado">El plasma normal del donante aporta el factor que falta al paciente. [[K8 C1 s. 1630]]</td></tr>
<tr><td data-ad="Tras la mezcla">La prolongación persiste</td><td data-ad="Interpretación del TP prolongado">Se piensa en un inhibidor, como un anticuerpo antifosfolípido o productos de degradación de la fibrina. [[K8 C1 s. 1630]]</td></tr>
</tbody></table>
<h3>Tiempo de tromboplastina parcial activado (TTPa)</h3>
<p>El tiempo hasta el coágulo en un plasma al que se añaden fosfolípido, calcio y un activador de contacto (celita, caolín, sílice o ácido elágico) refleja las vías intrínseca y común. [[K8 C1 s. 1630]] Es especialmente sensible al déficit de VIII y IX. [[K8 C1 s. 1630]]</p>
<p>Por lo general se detecta una reducción del 30–40%, aunque con algunos reactivos puede que el tiempo no se prolongue hasta que el nivel del factor baja del 15%. [[K8 C1 s. 1630]] No existe un estándar equivalente al INR: cada centro fija sus propias referencias y los resultados no son directamente comparables. [[K8 C1 s. 1630]]</p>
<h3>¿Qué prueba en el paciente que recibe heparina?</h3>
<p>En cirugía cardiaca y vascular, la respuesta a la misma dosis varía con la edad, el peso, el volumen intravascular, la antitrombina (AT), el cofactor II de la heparina, el factor plaquetario 4 (PF4) y otras proteínas de unión. [[K8 C1 s. 1630]] Si el TTPa basal es largo por un anticoagulante lúpico o un inhibidor de factores, se evalúan la actividad anti-Xa o el nivel de heparina. [[K8 C1 s. 1630]]</p>
<p>En la prueba anti-Xa se añaden al plasma Xa y un sustrato artificial que da color al escindirse. [[K8 C1 s. 1630]] Esta prueba funcional, que mide el efecto de la AT mediado por la heparina, no se ve afectada por los déficits de factores, los inhibidores ni el anticoagulante lúpico que alteran el TTPa. [[K8 C1 s. 1630]] También pueden evaluarse la heparina de bajo peso molecular (HBPM), el fondaparinux y los inhibidores del Xa. [[K8 C1 s. 1630]]</p>
<p>La prueba anti-Xa no está suficientemente estandarizada y el resultado depende del método y del grupo de pacientes. [[K8 C1 s. 1630]] En los pacientes hospitalizados que reciben heparina, las dos pruebas pueden discrepar de forma notable. [[K8 C1 s. 1630]] Como la evidencia de superioridad es limitada, puede ser útil combinar el anti-Xa para el efecto de la heparina y el TTPa para la coagulación global. [[K8 C1 s. 1630]]</p>
<details class="kl34c-okuma"><summary>Si el TP y el TTPa usan la misma unidad, ¿por qué se interpretan juntos?</summary>
<p>En ambos tubos, lo que se mide es el tiempo hasta que se forma el coágulo. [[K8 C1 s. 1630]] La diferencia hay que buscarla en el iniciador. [[K8 C1 s. 1630]] En el TP se evalúa la respuesta que se inicia con el VII a través del factor tisular; en el TTPa, la vía intrínseca que se inicia por contacto. [[K8 C1 s. 1630]]</p>
<p>De un resultado de TP relativamente sensible a la disminución del VII no puede esperarse la misma sensibilidad para el VIII y el IX. [[K8 C1 s. 1630]] A la inversa, cuando el VIII y el IX disminuyen, la prueba especialmente sensible es el TTPa. [[K8 C1 s. 1630]] La sensibilidad de ambas pruebas varía con el reactivo utilizado. [[K8 C1 s. 1630]]</p>
<p>¿Por qué no basta con mirar los segundos para comparar el TP de un paciente con warfarina medido en distintos laboratorios? [[K8 C1 s. 1630]] Hay que tener en cuenta la diferencia en la capacidad de la tromboplastina para unirse al VII. [[K8 C1 s. 1630]] Por eso el cálculo del INR usa a la vez el cociente entre el TP del paciente y el TP normal local y el ISI propio del reactivo. [[K8 C1 s. 1630]]</p>
<p>En el paciente cuyo TTPa basal ya es largo surge un segundo problema. [[K8 C1 s. 1630]] Un inhibidor presente antes de la heparina puede modificar el tiempo de coagulación también mientras se vigila el efecto del fármaco. [[K8 C1 s. 1630]] La ventaja del anti-Xa es que puede separar el efecto funcional debido a la heparina de esta confusión. [[K8 C1 s. 1630]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-act">
<h2>¿Cómo se separan la cantidad de heparina y su efecto?</h2>
<p class="intro">A pie de cama pueden estudiarse por separado la coagulación funcional, la concentración de heparina, las propiedades viscoelásticas del coágulo y la función plaquetaria. [[K8 C1 s. 1631]] Así se puede monitorizar la respuesta a los componentes sanguíneos y a los fármacos hemostáticos sin el retraso del laboratorio. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>Tiempo de coagulación activado · ¿Cuándo se detiene el sensor?</h3></div>
<div data-viz="kl34c_act"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1631]]</p></div>
<p>El tiempo de coagulación activado (ACT), desarrollado por Hattersley en 1966 a partir del método de sangre total de Lee–White, acelera la activación por contacto con celita (tierra de diatomeas) o caolín. [[K8 C1 s. 1631]] El aparato detecta el coágulo de forma automática. [[K8 C1 s. 1631]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Sistema</th><th scope="col">Evento que finaliza la medición</th></tr></thead><tbody>
<tr><td data-ad="Sistema">Hemochron Response</td><td data-ad="Evento que finaliza la medición">Un tubo de vidrio con un pequeño imán en su interior gira lentamente a 37 °C. [[K8 C1 s. 1631]] La alarma suena cuando la fibrina atrapa el imán y lo aleja del sensor de proximidad. [[K8 C1 s. 1631]]</td></tr>
<tr><td data-ad="Sistema">Hepcon HMS Plus</td><td data-ad="Evento que finaliza la medición">El descenso de un émbolo que se sube y se baja de forma continua en la sangre y el activador se frena con el coágulo. [[K8 C1 s. 1631]] Un sensor óptico dispara la alarma. [[K8 C1 s. 1631]]</td></tr>
<tr><td data-ad="Sistema">i-STAT</td><td data-ad="Evento que finaliza la medición">En el ACT electroquímico, una sola medición puede ser suficientemente precisa. [[K8 C1 s. 1631]] En la medición convencional, repetirla aumenta la precisión. [[K8 C1 s. 1631]]</td></tr>
</tbody></table>
<p>El libro da como ACT normal 107 ± 13 s. [[K8 C1 s. 1631]] La heparina y otros anticoagulantes prolongan esta prueba, que mide la vía intrínseca y la común. [[K8 C1 s. 1631]] El libro señala que un defecto de la función plaquetaria y la trombocitopenia no afectan al ACT. [[K8 C1 s. 1631]]</p>
<p>El ACT, sencillo y barato, responde de forma lineal a concentraciones altas de heparina, pero por encima de 600 s sobrepasa este intervalo. [[K8 C1 s. 1631]] A concentraciones bajas la sensibilidad es escasa y, en general, la reproducibilidad es mala. [[K8 C1 s. 1631]] La hemodilución o la hipotermia pueden dar un resultado falsamente elevado. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>Titulación de protamina · ¿Qué muestra coagula primero?</h3></div>
<div data-viz="kl34c_titre"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1631]]</p></div>
<p>1 mg de protamina, un policatión fuertemente básico, inhibe 1 mg de heparina, que equivale a unas 100 unidades. [[K8 C1 s. 1631]] Esta relación es la base del método más usado a pie de cama para medir la concentración de heparina. [[K8 C1 s. 1631]]</p>
<p>A muestras de la misma sangre se les añade cada vez más protamina. [[K8 C1 s. 1631]] El tiempo de coagulación se acorta hasta que se supera la cantidad de heparina, y coagula primero el tubo en que las cantidades son más próximas. [[K8 C1 s. 1631]] El Hepcon puede hacer esta comparación de forma automática. [[K8 C1 s. 1631]]</p>
<p>Si la curva de titulación del paciente se mantiene estable durante la operación, pueden calcularse la heparina necesaria para la concentración objetivo o la protamina necesaria para la reversión. [[K8 C1 s. 1631]] El método es sensible a las concentraciones bajas y no se ve afectado por la hipotermia ni por la hemodilución. [[K8 C1 s. 1631]] En un defecto homocigoto de AT, un nivel suficiente de heparina puede enmascarar una respuesta anticoagulante insuficiente. [[K8 C1 s. 1631]]</p>
<details class="kl34c-okuma"><summary>Si el ACT es largo, ¿por qué puede medirse además la concentración de heparina?</summary>
<p>El ACT da el tiempo hasta el momento en que se detecta el coágulo. [[K8 C1 s. 1631]] Por ejemplo, en el Hemochron el punto final es que el imán quede atrapado en la fibrina. [[K8 C1 s. 1631]] En cambio, la titulación de protamina en la misma muestra busca la cantidad de protamina que mejor equilibra la heparina. [[K8 C1 s. 1631]]</p>
<p>Con hipotermia o hemodilución el ACT puede salir elevado, mientras que la concentración medida con titulación de protamina es independiente de ambos factores. [[K8 C1 s. 1631]] También a concentraciones bajas de heparina se conserva la sensibilidad de la titulación. [[K8 C1 s. 1631]] Esto distingue los dos métodos sobre todo en el intervalo en que el ACT es menos sensible. [[K8 C1 s. 1631]]</p>
<p>También es posible una discordancia en sentido contrario. [[K8 C1 s. 1631]] Aunque haya heparina en la sangre, la función de AT del paciente puede estar gravemente alterada de forma congénita. [[K8 C1 s. 1631]] La cantidad medida por titulación no puede confirmar por sí sola que se haya logrado la anticoagulación esperada. [[K8 C1 s. 1631]]</p>
<p>Esta distinción cobra importancia al evaluar una respuesta insuficiente a la heparina durante la circulación extracorpórea (CEC). [[K8 C1 s. 1636]] Si la causa de la resistencia es el déficit de AT, reponer lo que falta puede corregir la respuesta; aumentar solo la dosis de heparina suele no bastar. [[K8 C1 s. 1636]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-cihaz">
<h2>De la muestra de sangre a la señal eléctrica</h2>
<p class="intro">Desde la primera hebra de fibrina hasta la retracción del coágulo y la fibrinólisis, los cambios mecánicos pueden seguirse en el mismo registro. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>TEG 5000 · Siga el movimiento desde la cubeta hasta el registrador</h3></div>
<div data-viz="kl34c_cihaz"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1631–1632]]</p></div>
<p>Del tromboelastógrafo de Hartert de 1948, método desarrollado en la década de 1940, nacieron el TEG moderno y la tromboelastometría rotacional (ROTEM). [[K8 C1 s. 1631]] En el TEG 5000 se colocan 0,35 mL de sangre en una cubeta desechable. [[K8 C1 s. 1631]] La cubeta gira unos 5° a 37 °C. [[K8 C1 s. 1631]]</p>
<p>El caolín o la celita inician la coagulación. [[K8 C1 s. 1631]] A medida que la fibrina y las plaquetas sujetan el pistón sumergido en la sangre, el movimiento de la cubeta llega al registrador electrónico a través del hilo de torsión. [[K8 C1 s. 1631]]</p>
<p>El ROTEM mide con distintos activadores el cambio viscoelástico en sangre total. [[K8 C1 s. 1632]] El Sonoclot, por su parte, sumerge una sonda que vibra a alta frecuencia en 0,4 mL de sangre. [[K8 C1 s. 1632]] A medida que se forma el coágulo, aumenta la resistencia al movimiento y se genera un trazado eléctrico característico. [[K8 C1 s. 1632]] Este trazado permite calcular el ACT y evaluar la fuerza del coágulo y la fibrinólisis. [[K8 C1 s. 1632]]</p>
<details class="kl34c-okuma"><summary>Compare la señal mecánica de los tres aparatos</summary>
<p>En la imagen, de arriba abajo, localice primero el registrador electrónico y luego el hilo fino y el pistón en su extremo. [[K8 C1 s. 1631]] Ahora siga el recorrido en sentido inverso. [[K8 C1 s. 1631]] El movimiento mecánico que inicia la medición procede de la cubeta; el pistón y el hilo llevan ese movimiento hasta el registrador. [[K8 C1 s. 1631]]</p>
<p>La muestra de sangre es la que enlaza el giro de la cubeta con el registro de ese movimiento. [[K8 C1 s. 1631]] Al principio, el pistón solo está sumergido en la sangre. [[K8 C1 s. 1631]] Cuando el tapón de fibrina y plaquetas que se forma atrapa el pistón, puede transmitir el movimiento de la cubeta al hilo. [[K8 C1 s. 1631]]</p>
<p>En el Sonoclot, plantee la misma pregunta a través de la sonda. [[K8 C1 s. 1632]] Aquí la vibración ya existe y la formación del coágulo dificulta cada vez más el movimiento de la sonda. [[K8 C1 s. 1632]] El trazado eléctrico que dibuja el aparato describe el cambio en la resistencia que la muestra opone a este movimiento. [[K8 C1 s. 1632]]</p>
<p>En el ROTEM, la elección del activador es distinta. [[K8 C1 s. 1632]] Por ello, al comparar los métodos, busque la fase fisiológica común y distinga el tiempo, el ángulo y la firmeza expresada en milímetros. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-iz">
<h2>¿El coágulo tarda en formarse, es débil o se disuelve pronto?</h2>
<p class="intro">En tres muestras de TEG 5000 activadas con caolín, fíjese en la primera separación, en la máxima apertura y en si el trazado se estrecha después. [[K8 C1 s. 1633]]</p>
<div class="viz"><div class="viz-head"><h3>Figura 50.5 · Compare los tres registros en la misma escala</h3></div>
<div data-viz="kl34c_iz"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Las curvas son esquemáticas. El ángulo α se muestra aparte. Las mediciones corresponden a registros de ejemplo. [[K8 C1 s. 1633]]</p></div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Medición del TEG</th><th scope="col">Referencia</th><th scope="col">Normal</th><th scope="col">Hipofibrinogenemia</th><th scope="col">Hiperfibrinólisis</th></tr></thead><tbody>
<tr><td data-ad="Medición del TEG">SP (min)</td><td data-ad="Referencia">—</td><td data-ad="Normal">5,3</td><td data-ad="Hipofibrinogenemia">8,3</td><td data-ad="Hiperfibrinólisis">4,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">R (min)</td><td data-ad="Referencia">5–10</td><td data-ad="Normal">5,8</td><td data-ad="Hipofibrinogenemia">9,2</td><td data-ad="Hiperfibrinólisis">5,9 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">K (min)</td><td data-ad="Referencia">1–3</td><td data-ad="Normal">1,9</td><td data-ad="Hipofibrinogenemia">9,1</td><td data-ad="Hiperfibrinólisis">No medible [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">α (°)</td><td data-ad="Referencia">53–72</td><td data-ad="Normal">65,2</td><td data-ad="Hipofibrinogenemia">31,1</td><td data-ad="Hiperfibrinólisis">24,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">MA (mm)</td><td data-ad="Referencia">50–70</td><td data-ad="Normal">55,9</td><td data-ad="Hipofibrinogenemia">30,9</td><td data-ad="Hiperfibrinólisis">7,7 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">G (K d/sc)</td><td data-ad="Referencia">4,5–11,0</td><td data-ad="Normal">6,3</td><td data-ad="Hipofibrinogenemia">2,2</td><td data-ad="Hiperfibrinólisis">0,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">EPL (%)</td><td data-ad="Referencia">0–15</td><td data-ad="Normal">0</td><td data-ad="Hipofibrinogenemia">0</td><td data-ad="Hiperfibrinólisis">89,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">LY30 (%)</td><td data-ad="Referencia">0–8</td><td data-ad="Normal">0</td><td data-ad="Hipofibrinogenemia">0</td><td data-ad="Hiperfibrinólisis">89,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">CI</td><td data-ad="Referencia">−3–3</td><td data-ad="Normal">−0,5</td><td data-ad="Hipofibrinogenemia">−11,1</td><td data-ad="Hiperfibrinólisis">— [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="Medición del TEG">A (mm)</td><td data-ad="Referencia">—</td><td data-ad="Normal">56,5</td><td data-ad="Hipofibrinogenemia">33,3</td><td data-ad="Hiperfibrinólisis">0,4 [[K8 C1 s. 1633]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>Del trazado a la decisión · ¿Qué hallazgo plantea qué pregunta?</h3></div>
<div data-viz="kl34c_yorum"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1631–1633]] [[K8 C1 s. 1636]] [[K8 C1 s. 1638–1639]]</p></div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Fase</th><th scope="col">Lectura en el TEG y el ROTEM</th></tr></thead><tbody>
<tr><td data-ad="Fase">Inicio</td><td data-ad="Lectura en el TEG y el ROTEM">El tiempo de reacción R del TEG es el tiempo hasta el primer coágulo. [[K8 C1 s. 1631]] Su prolongación puede deberse al déficit de uno o más factores o a un inhibidor como la heparina. [[K8 C1 s. 1632]] En el ROTEM, el tiempo de coagulación (CT) se expresa en s. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Fase">Crecimiento</td><td data-ad="Lectura en el TEG y el ROTEM">En el TEG, K y el ángulo α reflejan la velocidad de formación del coágulo. [[K8 C1 s. 1632]] El déficit de factores o la heparina pueden enlentecer su desarrollo. [[K8 C1 s. 1632]] En el ROTEM, esta fase se describe con el tiempo de formación del coágulo (CFT), medido en s, y el ángulo α, medido en grados. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Fase">Solidez</td><td data-ad="Lectura en el TEG y el ROTEM">La amplitud máxima (MA) del TEG indica la fuerza del coágulo. [[K8 C1 s. 1632]] El fibrinógeno bajo y la disminución del recuento o de la función de las plaquetas pueden reducir la MA. [[K8 C1 s. 1632]] En el ROTEM, la firmeza máxima del coágulo (MCF) se mide en mm. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Fase">Degradación</td><td data-ad="Lectura en el TEG y el ROTEM">En el ROTEM, el tiempo de lisis (LT) se expresa en s. [[K8 C1 s. 1632]] En el ejemplo del TEG, con la hiperfibrinólisis el LY30 sube a 89,4%, mientras que en el registro normal es 0%. [[K8 C1 s. 1633]]</td></tr>
</tbody></table>
<p>Cambiando los activadores puede separarse la contribución de la fibrina y de las plaquetas a la fuerza. [[K8 C1 s. 1632]] Los resultados del TEG no pueden traducirse uno a uno a las pruebas estándar de laboratorio. [[K8 C1 s. 1631]]</p>
<p>En el trasplante hepático o la cirugía cardiaca, la fibrinólisis excesiva puede verse en tiempo real. [[K8 C1 s. 1632]] El trazado ayuda a distinguir la hemorragia quirúrgica de la coagulopatía y, si se integra en un algoritmo diagnóstico, ambos métodos pueden reducir la necesidad de transfusión. [[K8 C1 s. 1632]]</p>
<p>Su uso se limita porque los patrones anormales no son específicos y es difícil la interpretación cualitativa. [[K8 C1 s. 1632]] La automatización facilita la interpretación y mejora la reproducibilidad. [[K8 C1 s. 1632]]</p>
<div class="note plain"><b>Límite de decisión</b> · En la hipofibrinogenemia, algunos centros usan el concentrado de fibrinógeno según la medición viscoelástica. [[K8 C1 s. 1639]] Si se confirma un efecto de la HNF, la protamina puede revertirlo. [[K8 C1 s. 1636]] Si se pretende suprimir la fibrinólisis, la diana del ácido tranexámico es el plasminógeno. [[K8 C1 s. 1638]] Las cifras de la Figura 50.5 son registros de ejemplo. [[K8 C1 s. 1633]]</div>
<details class="kl34c-okuma"><summary>¿Cómo distinguir los tres registros ocultando sus nombres?</summary>
<p>Lea primero solo la fila R. [[K8 C1 s. 1633]] En los tres registros el valor está en el intervalo de 5–10 min. [[K8 C1 s. 1633]] Los 5,8 min de la muestra normal y los 5,9 min de la hiperfibrinólisis son casi iguales. [[K8 C1 s. 1633]] La diferencia notable entre ambas aparece después de formarse el primer coágulo. [[K8 C1 s. 1633]]</p>
<p>En la muestra normal, K es 1,9 min, dentro de la referencia. [[K8 C1 s. 1633]] En cambio, en la muestra con hipofibrinogenemia K sube a 9,1 min y el ángulo pasa de 65,2° a 31,1°. [[K8 C1 s. 1633]] En el dibujo puede ver el mismo cambio como un alejamiento más lento entre el límite superior y el inferior. [[K8 C1 s. 1633]]</p>
<p>A continuación compare la zona más ancha. [[K8 C1 s. 1633]] En el registro normal la MA es 55,9 mm; en la muestra con fibrinógeno bajo, 30,9 mm. [[K8 C1 s. 1633]] El segundo trazado se queda más estrecho, pero en ambos el LY30 es cero. [[K8 C1 s. 1633]] Estos dos registros muestran que una anchura máxima baja y una degradación rápida no son el mismo hallazgo. [[K8 C1 s. 1633]]</p>
<p>En la última muestra, la apertura máxima es de solo 7,7 mm. [[K8 C1 s. 1633]] No hay resultado numérico para K. [[K8 C1 s. 1633]] Si se leen juntos los 0,4 mm de la fila A del aparato y el 89,4% de la fila LY30, se entiende por qué desaparece la apertura que solo se vio un breve tiempo. [[K8 C1 s. 1633]]</p>
<p>Ahora retroceda del resultado a la posible causa. [[K8 C1 s. 1632]] Si solo conociera la MA, además del fibrinógeno bajo serían posibles un recuento plaquetario disminuido o una función plaquetaria alterada. [[K8 C1 s. 1632]] El valor clínico de medir con distintos activadores es que permite explorar por separado estas dos contribuciones. [[K8 C1 s. 1632]]</p>
<p>En la cirugía cardiaca o el trasplante hepático puede investigarse si una hemorragia en curso procede de una fuente quirúrgica o de una coagulopatía. [[K8 C1 s. 1632]] El hallazgo de degradación en tiempo real es útil para esta distinción. [[K8 C1 s. 1632]] Como una forma anormal puede tener más de una causa, es importante interpretarla dentro de un algoritmo diagnóstico. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-trombosit">
<h2>¿El recuento de plaquetas indica su función?</h2>
<p class="intro">El recuento automático se basa en métodos ópticos o de impedancia. [[K8 C1 s. 1630]] Aunque no se ha fijado un número óptimo exacto, un recuento ≥100.000/µL suele coincidir con una hemostasia normal. [[K8 C1 s. 1630]]</p>
<div class="viz"><div class="viz-head"><h3>Agregación y cierre · ¿Cómo cambia la señal medida?</h3></div>
<div data-viz="kl34c_trombosit"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1632]]</p></div>
<p>Ante un valor bajo inesperado, hay que confirmarlo con un frotis de sangre. [[K8 C1 s. 1630]] La dilución de la muestra o la formación de agregados plaquetarios pueden dar una falsa disminución. [[K8 C1 s. 1630]]</p>
<p>La medición del tiempo de hemorragia lleva tiempo, es poco reproducible y puede dejar cicatriz. [[K8 C1 s. 1630–1631]] La temperatura y el grosor de la piel, la edad, el origen étnico y el lugar de medición influyen en el resultado. [[K8 C1 s. 1631]] Como predice mal la hemorragia, no se recomienda en el cribado preoperatorio. [[K8 C1 s. 1631]]</p>
<p>El defecto, hereditario o adquirido, puede estar en los receptores de adhesión y de agregación, en los gránulos, en las vías de activación intracelulares o en la membrana fosfolipídica. [[K8 C1 s. 1632]] Sin un control de calidad estándar, para fijar el intervalo normal se necesita sangre de donantes locales. [[K8 C1 s. 1632]] Durante la obtención, el transporte, el almacenamiento y el procesamiento, las plaquetas pueden activarse o desensibilizarse con facilidad. [[K8 C1 s. 1632]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Método</th><th scope="col">Muestra, señal e interpretación</th></tr></thead><tbody>
<tr><td data-ad="Método">Agregometría óptica</td><td data-ad="Muestra, señal e interpretación">En el patrón de referencia, desarrollado en la década de 1960, el plasma rico en plaquetas separado por centrifugación se sitúa a 37 °C entre una fuente de luz y una fotocélula. [[K8 C1 s. 1632]] Con adrenalina, ADP, colágeno o ristocetina, la agregación reduce la turbidez y aumenta la transmisión de luz. [[K8 C1 s. 1632]] La velocidad y la amplitud de las respuestas permiten distinguir determinados defectos. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Método">Agregometría en sangre total</td><td data-ad="Muestra, señal e interpretación">Evita preparar el plasma e incluye el efecto de los eritrocitos y de las proteínas plasmáticas. [[K8 C1 s. 1632]] Con un agonista, la impedancia aumenta a medida que las plaquetas se adhieren a los electrodos de platino. [[K8 C1 s. 1632]] El Multiplate, de varios canales, vigila los defectos y el tratamiento antiagregante. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Método">Citometría de flujo</td><td data-ad="Muestra, señal e interpretación">Con anticuerpos marcados con fluorescencia se evalúan con sensibilidad la activación, la respuesta y los receptores de superficie. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Método">Mapeo plaquetario con TEG</td><td data-ad="Muestra, señal e interpretación">La sensibilidad y la especificidad del TEG y del ROTEM por sí solos son limitadas. [[K8 C1 s. 1632]] El mapeo mide de forma viscoelástica la inhibición por fármacos y muestra una concordancia aceptable con la agregometría óptica. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Método">PFA-100</td><td data-ad="Muestra, señal e interpretación">Simula una lesión en un vaso pequeño con ADP o adrenalina bajo una fuerza de cizallamiento alta. [[K8 C1 s. 1632]] Mide el tiempo en que el tapón cierra la apertura. [[K8 C1 s. 1632]] Puede reconocer los defectos relacionados con el factor de von Willebrand (FvW) y la pérdida de función por aspirina. [[K8 C1 s. 1632]] La trombocitopenia y la hemodilución afectan al resultado. [[K8 C1 s. 1632]]</td></tr>
</tbody></table>
<p>Aunque los métodos de laboratorio se consideran el estándar asistencial, son caros y lentos. [[K8 C1 s. 1632]] Si el PFA-100, que ha sustituido al tiempo de hemorragia en la evaluación de la hemostasia primaria, se incorpora al cribado estándar, puede acelerar el diagnóstico y la clasificación. [[K8 C1 s. 1632]]</p>
<p>Distintos aparatos pueden clasificar la misma muestra desde un defecto grave hasta una función normal. [[K8 C1 s. 1632]] Compruebe el método, sus puntos fuertes y débiles, los requisitos de calidad y si se usa sangre total, plasma o plaquetas procesadas. [[K8 C1 s. 1632]] Por ello, los resultados a pie de cama pueden no coincidir con los del laboratorio. [[K8 C1 s. 1632–1634]] La sensibilidad del reactivo puede variar según el fabricante y el producto. [[K8 C1 s. 1634]]</p>
<details class="kl34c-okuma"><summary>¿Por qué la misma agregación aumenta la luz en un método y la resistencia en otro?</summary>
<p>En el método óptico, imagine la fotocélula situada frente a la fuente. [[K8 C1 s. 1632]] Al principio, las plaquetas dispersas en el plasma enturbian la muestra. [[K8 C1 s. 1632]] Cuando se añade un agonista, a medida que aumenta la agregación la turbidez disminuye y llega más luz al otro lado. [[K8 C1 s. 1632]]</p>
<p>Con distintos agonistas se obtienen varias respuestas. [[K8 C1 s. 1632]] Se evalúan juntas la rapidez con que se desarrolla la respuesta a distintos estímulos y la magnitud que alcanza. [[K8 C1 s. 1632]] Así pueden aparecer patrones de respuesta asociados a determinados defectos de función. [[K8 C1 s. 1632]]</p>
<p>En el Multiplate, el mismo proceso ocurre sobre los electrodos. [[K8 C1 s. 1632]] Las plaquetas de la sangre total se activan con el agonista y se adhieren más a la superficie de platino. [[K8 C1 s. 1632]] La impedancia medida aumenta con el tiempo y, además, se conservan los efectos de los eritrocitos y de las proteínas plasmáticas. [[K8 C1 s. 1632]]</p>
<p>En el PFA-100 cambia el punto final. [[K8 C1 s. 1632]] Como se mide el tiempo necesario para que se cierre una pequeña apertura, también pueden influir en el resultado el recuento de plaquetas de la muestra y el grado de dilución. [[K8 C1 s. 1632]] Por eso, al elegir el método hay que saber qué componente se mide. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-anti">
<h2>¿Dónde se corta el puente entre las plaquetas?</h2>
<p class="intro">En la aterosclerosis coronaria o cerebral y en la trombosis vascular, los antitrombóticos reducen la formación del coágulo. [[K8 C1 s. 1634]] Los antiagregantes pueden suprimir, de forma reversible o permanente, la adhesión al endotelio dañado o al coágulo y la agregación. [[K8 C1 s. 1634]]</p>
<div class="viz"><div class="viz-head"><h3>COX, P2Y12 y GPIIb/IIIa · Cambie la conexión</h3></div>
<div data-viz="kl34c_anti"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1634–1635]]</p></div>
<p>Las tres dianas principales son la ciclooxigenasa (COX), el P2Y12 y la glucoproteína IIb/IIIa. [[K8 C1 s. 1634]] La fosfodiesterasa, el receptor 1 activado por proteasas, la recaptación de adenosina y el tromboxano son también dianas de otros fármacos. [[K8 C1 s. 1634]]</p>
<h3>Mapa de fármacos · Tabla 50.1</h3>
<p>El libro agrupa los fármacos en los que modifican la respuesta plaquetaria, los que suprimen la coagulación, los que disuelven el coágulo y los que ayudan a controlar la hemorragia. [[K8 C1 s. 1634]] A continuación figuran ejemplos que se encuentran en el periodo perioperatorio. [[K8 C1 s. 1634]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Diana o clase</th><th scope="col">Ejemplos</th></tr></thead><tbody>
<tr><td data-ad="Diana o clase">COX</td><td data-ad="Ejemplos">Aspirina y otros AINE [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">P2Y12</td><td data-ad="Ejemplos">Ticlopidina, clopidogrel, prasugrel, cangrelor y ticagrelor [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">GPIIb/IIIa</td><td data-ad="Ejemplos">Abciximab, eptifibatida y tirofibán [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Antagonismo de la vitamina K</td><td data-ad="Ejemplos">Warfarina [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Grupo de la heparina</td><td data-ad="Ejemplos">HNF, HBPM y fondaparinux [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Inhibición directa de la trombina</td><td data-ad="Ejemplos">Argatrobán y bivalirudina por vía intravenosa, desirudina subcutánea, dabigatrán oral [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Inhibición del Xa</td><td data-ad="Ejemplos">Rivaroxabán, apixabán y edoxabán [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Trombólisis específica de fibrina</td><td data-ad="Ejemplos">Alteplasa, reteplasa y tenecteplasa [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Trombólisis no específica de fibrina</td><td data-ad="Ejemplos">Estreptocinasa [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Antifibrinolíticos análogos de la lisina</td><td data-ad="Ejemplos">Ácido tranexámico y ácido épsilon-aminocaproico [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Diana o clase">Reposición de factores</td><td data-ad="Ejemplos">VIIa recombinante, VIII–FvW, CCP de tres o cuatro factores, CCP activado (FEIBA) y concentrados de fibrinógeno [[K8 C1 s. 1634]]</td></tr>
</tbody></table>
<h3>Aspirina y otros antiinflamatorios no esteroideos (AINE)</h3>
<p>La COX-1 protege la mucosa gástrica y el flujo renal e inicia la producción de tromboxano A₂ (TXA₂) para la agregación. [[K8 C1 s. 1634]] La COX-2 produce las prostaglandinas implicadas en el dolor y la inflamación. [[K8 C1 s. 1634]]</p>
<p>La aspirina no es selectiva: une un grupo acetilo a la serina de la COX-1 y detiene de forma irreversible la síntesis de TXA₂. [[K8 C1 s. 1634]] Según el libro, la COX-2 es unas 170 veces menos sensible, y las dos isoenzimas solo se suprimen a la vez con dosis altas. [[K8 C1 s. 1634]]</p>
<p>La plaqueta, que carece de núcleo, no puede volver a sintetizar la COX-1. [[K8 C1 s. 1634]] Aunque la semivida de la aspirina es de 15–20 min, el efecto dura toda la vida de la plaqueta, 7–10 días. [[K8 C1 s. 1634]] Los megacariocitos renuevan cada día el 10–12% del conjunto y, con un ciclo normal, la hemostasia puede recuperarse 2–3 días después de la última dosis. [[K8 C1 s. 1634]]</p>
<p>En la trombocitemia esencial, si se acelera la producción, y en la inflamación, si se acelera el consumo, puede necesitarse aspirina con más frecuencia. [[K8 C1 s. 1634]] El libro enumera la transfusión de plaquetas como una posible opción para revertir el efecto de la aspirina en una urgencia. [[K8 C1 s. 1634]]</p>
<p>La mayoría de los AINE inhiben de forma reversible ambas COX y reducen la fiebre, el dolor y la agregación. [[K8 C1 s. 1634]] Tras suspenderlos, la función suele recuperarse en 3 días. [[K8 C1 s. 1634]] Los inhibidores selectivos de la COX-2, como el celecoxib, se introdujeron en la década de 1990 para reducir las complicaciones gastrointestinales. [[K8 C1 s. 1634]]</p>
<p>Como la plaqueta no sintetiza COX-2, los inhibidores selectivos no alteran su función. [[K8 C1 s. 1635]] La supresión de la prostaciclina (PGI₂) mientras se conserva el TXA₂ puede explicar la trombosis y el riesgo cardiovascular observados. [[K8 C1 s. 1635]] El libro recomienda la dosis eficaz más baja, solo para el dolor y tras sopesar el beneficio y el riesgo. [[K8 C1 s. 1635]]</p>
<h3>Señal del ADP y último paso de unión</h3>
<p>El antagonismo de P2Y12 limita la adhesión y la agregación mediadas por GPIIb/IIIa en la superficie de la plaqueta activada. [[K8 C1 s. 1635]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Fármaco</th><th scope="col">Diferencia clínica</th></tr></thead><tbody>
<tr><td data-ad="Fármaco">Ticlopidina, clopidogrel, prasugrel</td><td data-ad="Diferencia clínica">Estas tienopiridinas son profármacos que se activan en el hígado. [[K8 C1 s. 1635]] El metabolito activo bloquea de forma irreversible el sitio de unión del ADP. [[K8 C1 s. 1635]] La función se recupera 7 días después de suspender el clopidogrel y 14–21 días después de la ticlopidina. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="Fármaco">Clopidogrel</td><td data-ad="Diferencia clínica">Es el fármaco más prescrito del grupo. [[K8 C1 s. 1635]] La respuesta al ADP varía por las diferencias en la activación mediada por CYP2C19 y en la permeabilidad intestinal y la biodisponibilidad moduladas por ABCB1. [[K8 C1 s. 1635]] La baja actividad de la enzima y del transportador se asocia a una mayor frecuencia de eventos cardiovasculares mayores. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="Fármaco">Ticagrelor</td><td data-ad="Diferencia clínica">Se une a un sitio distinto y modifica de manera reversible la conformación del receptor. [[K8 C1 s. 1635]] Son activos tanto el fármaco como su metabolito. [[K8 C1 s. 1635]] El libro señala que el polimorfismo genético no afecta al ticagrelor. [[K8 C1 s. 1635]] Por su acción corta, tomarlo dos veces al día puede ser una ventaja antes de la cirugía. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="Fármaco">Cangrelor</td><td data-ad="Diferencia clínica">Único miembro del grupo que puede administrarse por vía intravenosa (i.v.); modifica de manera reversible la conformación del receptor y bloquea la respuesta al ADP. [[K8 C1 s. 1635]] Se aprobó en 2015 para la intervención coronaria percutánea (ICP) en adultos. [[K8 C1 s. 1635]] Actúa en segundos y la función se recupera 60 min después de suspenderlo. [[K8 C1 s. 1635]] Puede ser útil como terapia puente en pacientes con un stent farmacoactivo. [[K8 C1 s. 1635]]</td></tr>
</tbody></table>
<p>La FDA ha llamado la atención sobre el riesgo de fracaso del clopidogrel en el grupo, de alrededor del 14%, con baja actividad de la CYP2C19 y sobre el posible beneficio del genotipado previo al tratamiento. [[K8 C1 s. 1635]]</p>
<h3>Antagonistas de GPIIb/IIIa</h3>
<p>El abciximab, la eptifibatida y el tirofibán impiden la unión del FvW y del fibrinógeno a la plaqueta activada. [[K8 C1 s. 1635]] Los objetivos del uso i.v. son detener una trombosis arterial presente y, reduciendo la activación excesiva en el vaso enfermo, prevenir el trombo oclusivo y la reestenosis. [[K8 C1 s. 1635]]</p>
<p>Se usaban con frecuencia por el temor a una oclusión aguda tras la angioplastia con balón. [[K8 C1 s. 1635]] Los stents, los antagonistas de P2Y12 y el riesgo de hemorragia han reducido su uso sistemático. [[K8 C1 s. 1635]] El libro destaca su uso con riesgo angiográfico alto o cuando la dosis de carga del tratamiento doble aún no ha hecho efecto. [[K8 C1 s. 1635]]</p>
<p>Aunque la semivida plasmática del abciximab es de unos 10 min, el efecto se prolonga tras la infusión. [[K8 C1 s. 1635]] En raras ocasiones puede aparecer una trombocitopenia grave justo después de la administración. [[K8 C1 s. 1635]] La frecuencia de trombocitopenia leve (&lt;100 × 10⁹/L) fue 4,2% con el fármaco y 2,0% en el control (p&lt;0,001). [[K8 C1 s. 1635]]</p>
<details class="kl34c-okuma"><summary>¿Por qué la función plaquetaria no se recupera de inmediato al suspender el fármaco?</summary>
<p>En el caso de la aspirina hay tres tiempos distintos. [[K8 C1 s. 1634]] La semivida del fármaco en el plasma se mide en minutos y la vida de la plaqueta afectada, en días. [[K8 C1 s. 1634]] La recuperación de la hemostasia depende de la rapidez con que se incorporan a la circulación plaquetas nuevas que funcionan. [[K8 C1 s. 1634]]</p>
<p>Que la hemostasia pueda normalizarse en 2–3 días con una producción normal no significa que en ese tiempo se renueven todas las plaquetas circulantes. [[K8 C1 s. 1634]] La plaqueta que ha estado expuesta a la aspirina no puede volver a producir su COX-1 y permanece afectada durante toda su vida. [[K8 C1 s. 1634]]</p>
<p>En el grupo de P2Y12, pregunte primero si la unión es reversible. [[K8 C1 s. 1635]] En las tienopiridinas, el metabolito activo afecta de forma permanente al sitio de ADP del receptor. [[K8 C1 s. 1635]] El ticagrelor y el cangrelor, en cambio, se unen de otra manera y modifican de forma reversible la estructura del receptor. [[K8 C1 s. 1635]]</p>
<p>La segunda pregunta es qué necesita el fármaco para activarse. [[K8 C1 s. 1635]] A la variabilidad en el paso intestinal del clopidogrel se suma la diferencia de activación en el hígado. [[K8 C1 s. 1635]] Como en el ticagrelor también la molécula original es activa, el libro subraya que la misma variabilidad genética no determina el efecto. [[K8 C1 s. 1635]]</p>
<p>En el grupo de GPIIb/IIIa la diana es otra. [[K8 C1 s. 1635]] Se bloquea el lugar de la superficie de la plaqueta activada al que pueden unirse el fibrinógeno y el FvW. [[K8 C1 s. 1635]] En el abciximab, que la semivida plasmática sea corta no indica que la función plaquetaria vuelva de inmediato al terminar la infusión. [[K8 C1 s. 1635]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-hep">
<h2>¿Qué fármaco necesita la AT?</h2>
<p class="intro">La heparina actúa a través de la AT, mientras que los inhibidores directos de la trombina (ITD) inhiben sin cofactor la trombina libre y la unida a fibrina. [[K8 C1 s. 1636]]</p>
<div class="viz"><div class="viz-head"><h3>Longitud de la cadena, trombina y Xa · ¿Qué revierte la protamina?</h3></div>
<div data-viz="kl34c_hep"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1636]]</p></div>
<h3>¿Por qué la warfarina actúa tarde?</h3>
<p>La warfarina, un AVK oral de uso habitual en EE. UU., suprime la carboxilación dependiente de la vitamina K de los factores II, VII y IX y de las proteínas C y S. [[K8 C1 s. 1635]] La síntesis del factor X también depende de la vitamina K. [[K8 C1 s. 1630]] La warfarina reduce la tromboembolia venosa y arterial y, en el libro, destaca sobre todo en la fibrilación auricular (FA) valvular y en la válvula mecánica. [[K8 C1 s. 1635]]</p>
<p>Como la semivida de la warfarina es de 40 h y la del factor II, el de vida más larga, de unas 60 h, el efecto completo tarda 3–4 días. [[K8 C1 s. 1635]] Si el riesgo trombótico es alto suele necesitarse una terapia puente con heparina no fraccionada (HNF) o HBPM hasta alcanzar el INR objetivo. [[K8 C1 s. 1635]]</p>
<p>Cuando la proteína C disminuye pronto, al principio pueden aparecer hipercoagulabilidad transitoria, trombosis o necrosis cutánea. [[K8 C1 s. 1635]] El libro da una semivida de la proteína C de 3–6 h. [[K8 C1 s. 1635]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Control</th><th scope="col">Interpretación</th></tr></thead><tbody>
<tr><td data-ad="Control">INR</td><td data-ad="Interpretación">El objetivo general es 2,0–3,0; en la válvula mecánica, el intervalo que da el libro es 2,5–3,5. [[K8 C1 s. 1635]] El INR no está calibrado para la insuficiencia por hepatopatía y no es adecuado para vigilar otros anticoagulantes. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="Control">Intervalo terapéutico</td><td data-ad="Interpretación">La ventana estrecha, las interacciones farmacológicas, las diferencias individuales y las mediciones frecuentes dificultan el cumplimiento. [[K8 C1 s. 1635]] En la FA, se ha descrito un tiempo en rango terapéutico del 65% ± 20%. [[K8 C1 s. 1635]]</td></tr>
</tbody></table>
<p>Los cambios genéticos en la CYP2C9 afectan al metabolismo de la warfarina. [[K8 C1 s. 1635]] Los de la VKORC1, en cambio, afectan a la producción de la epóxido reductasa que reduce la vitamina K oxidada. [[K8 C1 s. 1636]] En los metaanálisis, la prueba farmacogenética no redujo la hemorragia ni la tromboembolia. [[K8 C1 s. 1636]] El libro limita la prueba a los casos de INR persistentemente fuera de objetivo o de efecto no deseado con el tratamiento. [[K8 C1 s. 1636]]</p>
<h3>HNF y resistencia</h3>
<p>La HNF, obtenida de intestino porcino o bovino, consta de polisacáridos de longitud variable (media de 15.000 daltons, 35–45 unidades). [[K8 C1 s. 1636]] Inhibe la trombina (IIa) y el Xa a través de la AT. [[K8 C1 s. 1636]] Tiene una semivida corta, se revierte por completo con protamina y no disuelve el coágulo ya formado. [[K8 C1 s. 1636]]</p>
<p>En cirugía cardiaca, el libro da como dosis completa un bolo i.v. de 300–400 UI/kg. [[K8 C1 s. 1636]] El libro da el umbral de ACT que debe superarse para iniciar la CEC en el intervalo de 400–480 s. [[K8 C1 s. 1636]] Se ha descrito una frecuencia de resistencia a la heparina en la CEC del 21%. [[K8 C1 s. 1636]]</p>
<p>Cuando la AT disminuye por un déficit genético o por el uso prolongado de heparina, aumentar la heparina suele ser ineficaz. [[K8 C1 s. 1636]] El plasma fresco congelado (PFC) o el concentrado de AT pueden corregir el nivel y la respuesta. [[K8 C1 s. 1636]] El aumento del aclaramiento de heparina, las proteínas de unión, el fibrinógeno y el VIII también pueden contribuir a la resistencia. [[K8 C1 s. 1636]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Característica</th><th scope="col">HBPM</th><th scope="col">Fondaparinux</th></tr></thead><tbody>
<tr><td data-ad="Característica">Estructura</td><td data-ad="HBPM">Fragmentos de HNF, de media 4.000 daltons y 15 sacáridos</td><td data-ad="Fondaparinux">Pentasacárido sintético del sitio de unión de la AT, 1.700 daltons [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Característica">Administración</td><td data-ad="HBPM">Por su semivida más larga que la de la HNF, puede administrarse por vía subcutánea una o dos veces al día. [[K8 C1 s. 1636]] Por su eliminación renal, la semivida se alarga en la insuficiencia renal. [[K8 C1 s. 1636]]</td><td data-ad="Fondaparinux">Con una semivida de 17–21 h, puede darse una vez al día. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Característica">Protamina</td><td data-ad="HBPM">Para unirse se necesitan más de 14 sacáridos. [[K8 C1 s. 1636]] Neutraliza los fragmentos grandes, pero no elimina por completo el efecto anti-Xa. [[K8 C1 s. 1636]]</td><td data-ad="Fondaparinux">Es ineficaz por sus cinco unidades. [[K8 C1 s. 1636]]</td></tr>
</tbody></table>
<p>Alrededor del 25–50% de las moléculas de HBPM, con al menos 18 sacáridos, pueden inhibir tanto el Xa como la trombina. [[K8 C1 s. 1636]] El 50–75% restante es más corto e inhibe solo el Xa. [[K8 C1 s. 1636]]</p>
<p>Con ambos fármacos se produce una inhibición del Xa más selectiva a través de la AT. [[K8 C1 s. 1636]] Según el libro, el TTPa no cambia y en general no se necesita una prueba de coagulación sistemática. [[K8 C1 s. 1636]] Cuando no puede predecirse el nivel, como en la insuficiencia renal, el embarazo o un peso &lt;50 kg o &gt;80 kg, puede necesitarse el anti-Xa. [[K8 C1 s. 1636]]</p>
<p>Como el antígeno PF4–heparina requiere al menos 8–10 unidades, no se espera trombocitopenia inducida por heparina (TIH) con el fondaparinux, aunque el libro cita ocho posibles casos. [[K8 C1 s. 1636]] Aunque no cuenta con aprobación de la FDA para la TIH, se han referido experiencias favorables, como una menor hemorragia en comparación con los ITD. [[K8 C1 s. 1636]]</p>
<h3>Inhibidores directos de la trombina parenterales</h3>
<p>La heparina solo es eficaz sobre la trombina libre. [[K8 C1 s. 1636]] Como los ITD se unen menos a otras proteínas plasmáticas, su efecto es más predecible y no producen trombocitopenia inmunitaria. [[K8 C1 s. 1636]] La hirudina existe de forma natural en la sanguijuela; el argatrobán y la bivalirudina son sintéticos. [[K8 C1 s. 1636]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Fármaco</th><th scope="col">Elección y control</th></tr></thead><tbody>
<tr><td data-ad="Fármaco">Argatrobán</td><td data-ad="Elección y control">Se une de forma reversible al sitio activo de la trombina y su semivida es de 45 min. [[K8 C1 s. 1636]] La eliminación hepática puede ser una ventaja en la insuficiencia renal. [[K8 C1 s. 1636]] En pacientes con TIH, está aprobado para la profilaxis y el tratamiento de la trombosis y para la anticoagulación durante la ICP. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Fármaco">Control del argatrobán</td><td data-ad="Elección y control">En la cirugía se vigilan el ACT o el TTPa; el TTPa objetivo es 1,5–3 veces el basal. [[K8 C1 s. 1636]] Como también prolonga el TP y eleva el INR, dificulta el paso a la warfarina. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Fármaco">Bivalirudina</td><td data-ad="Elección y control">Es un análogo de la hirudina de 20 aminoácidos y se une de forma reversible a la trombina. [[K8 C1 s. 1636]] Se degrada por proteólisis y tiene la semivida más corta de los ITD i.v. tratados en el libro. [[K8 C1 s. 1636]] En la disfunción renal puede necesitarse un ajuste de la dosis. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Fármaco">Elección de la bivalirudina</td><td data-ad="Elección y control">En la angioplastia coronaria por angina inestable o posinfarto se ha descrito menos hemorragia que con la HNF. [[K8 C1 s. 1636]] En el paciente con TIH puede ser una alternativa a la heparina al planificar una ICP. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Fármaco">Desirudina</td><td data-ad="Elección y control">Agente aprobado en 2010 que el libro cita como el único ITD que puede administrarse por vía subcutánea. [[K8 C1 s. 1636]] En un estudio abierto de 16 pacientes con posible TIH se vio que podía ser una alternativa económica al argatrobán. [[K8 C1 s. 1636]] Por su cinética predecible, con un aclaramiento de creatinina ≥30 mL/min el libro no prevé un cambio de dosis ni el control del TTPa. [[K8 C1 s. 1636]]</td></tr>
</tbody></table>
<h3>Anticoagulantes orales directos (ACOD)</h3>
<p>Gracias a una respuesta farmacológica predecible y a menos interacciones, a menudo no se necesita una vigilancia diaria de laboratorio. [[K8 C1 s. 1636–1637]] El libro refiere una semivida más corta y una eficacia similar a la de la warfarina. [[K8 C1 s. 1637]] La limitación de los reversores específicos es una desventaja. [[K8 C1 s. 1637]]</p>
<p>Muchos ACOD están aprobados para prevenir y tratar la tromboembolia venosa tras la sustitución de rodilla o cadera, para la prevención secundaria y para prevenir el ictus en la FA no valvular. [[K8 C1 s. 1637]] El libro cita como áreas de investigación la prevención secundaria tras un síndrome coronario agudo, la ICP electiva y la prevención del trombo en la válvula mecánica. [[K8 C1 s. 1637]] Los primeros hallazgos favorables se basan en estudios preclínicos. [[K8 C1 s. 1637]]</p>
<p>En un metaanálisis de estudios de fase II y III en la FA, el riesgo relativo (RR) frente a los AVK es 0,86 (intervalo de confianza [IC] 95% 0,72–1,02) para la hemorragia mayor y 0,46 (IC 95% 0,39–0,56) para la hemorragia intracraneal. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Diana</th><th scope="col">Eficacia y laboratorio</th></tr></thead><tbody>
<tr><td data-ad="Diana">Trombina · Dabigatrán</td><td data-ad="Eficacia y laboratorio">Es el primer nuevo agente oral aprobado para prevenir el ictus en la FA no valvular tras la warfarina. [[K8 C1 s. 1637]] El libro compara 150 mg de dabigatrán dos veces al día con warfarina con un INR objetivo de 2,0–3,0. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Diana">Hemorragia y eliminación</td><td data-ad="Eficacia y laboratorio">Según el libro, el riesgo de hemorragia fue similar, con más hemorragia gastrointestinal mayor y menos hemorragia intracraneal. [[K8 C1 s. 1637]] Por la eliminación renal, el libro menciona reducir la dosis con un aclaramiento de creatinina ≤30 mL/min. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Diana">Medición del dabigatrán</td><td data-ad="Eficacia y laboratorio">Como señala el libro, no existe una prueba de control ideal. [[K8 C1 s. 1637]] La cuantificación con el TTPa no es fiable; en el texto, &gt;200 ng/mL figura como un nivel muy alto. [[K8 C1 s. 1637]] El tiempo de trombina es sensible a la presencia de dabigatrán, pero no permite cuantificarlo. [[K8 C1 s. 1637]] El tiempo de trombina diluido y el tiempo de coagulación con ecarina dan una respuesta lineal a niveles clínicos. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Diana">Sitio activo del Xa · Rivaroxabán, apixabán, edoxabán</td><td data-ad="Eficacia y laboratorio">Se han asociado, frente a la warfarina, con menos ictus, embolia, hemorragia intracraneal y muerte por cualquier causa. [[K8 C1 s. 1637]] En la FA, con el apixabán hay menos hemorragia mayor e ictus. [[K8 C1 s. 1637]] La medición de anti-Xa debe calibrarse por separado para cada fármaco. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<div class="note plain"><b>Nota del Atlas</b> · Miller menciona la reducción de la dosis del dabigatrán. [[K8 C1 s. 1637]] Según la ficha técnica europea, el dabigatrán está contraindicado en el adulto con un aclaramiento de creatinina &lt;30 mL/min o con una prótesis valvular cardiaca que requiera anticoagulación.</div>
<details class="kl34c-okuma"><summary>Al medir el efecto anticoagulante, ¿en qué resultado puede confiar?</summary>
<p>Determine primero si el fármaco suprime la trombina de forma directa o a través de la AT. [[K8 C1 s. 1636]] Para el efecto de la HNF se necesita la AT. [[K8 C1 s. 1636]] El argatrobán y la bivalirudina se unen por sí mismos a la trombina, por lo que además de la trombina libre pueden inhibir la unida a fibrina. [[K8 C1 s. 1636]]</p>
<p>A continuación, distinga qué fenómenos explica la longitud de la cadena. [[K8 C1 s. 1636]] Para la parte de la HBPM que también puede inhibir la trombina, el límite es de al menos 18 sacáridos. [[K8 C1 s. 1636]] La condición dada para interactuar con la protamina es, en cambio, que haya más de 14 sacáridos. [[K8 C1 s. 1636]] Estas cifras describen interacciones distintas. [[K8 C1 s. 1636]]</p>
<p>Que el fondaparinux conste de solo cinco unidades explica dos observaciones a la vez. [[K8 C1 s. 1636]] No puede interactuar lo bastante con la protamina. [[K8 C1 s. 1636]] Además, su cadena no alcanza la longitud mínima necesaria para formar el complejo antigénico con el PF4, de modo que se considera baja la probabilidad de TIH. [[K8 C1 s. 1636]]</p>
<p>Al pasar del argatrobán a la warfarina se hace difícil interpretar el aumento del INR. [[K8 C1 s. 1636]] El argatrobán, que prolonga la coagulación mediada por trombina, puede prolongar tanto el TTPa o el ACT que se monitorizan durante el tratamiento como el TP y, en consecuencia, elevar el INR. [[K8 C1 s. 1636]]</p>
<p>Si se trata del dabigatrán, plantee dos preguntas distintas. [[K8 C1 s. 1637]] Para investigar si hay fármaco en la muestra, puede ser útil un tiempo de trombina sensible. [[K8 C1 s. 1637]] Para investigar la cantidad, son más adecuados el tiempo de trombina diluido o la prueba de ecarina, que dan una respuesta lineal a concentraciones clínicamente relevantes. [[K8 C1 s. 1637]]</p>
<p>En el rivaroxabán, el apixabán y el edoxabán, como cambia la diana, cambia también la medición. [[K8 C1 s. 1637]] El factor inhibido es el Xa. [[K8 C1 s. 1637]] Al interpretar un resultado de anti-Xa, la calibración utilizada debe ser la del fármaco que toma el paciente. [[K8 C1 s. 1637]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-lizis">
<h2>¿Cuándo es útil disolver el coágulo y cuándo es arriesgado?</h2>
<p class="intro">La mayoría de los trombolíticos son serina proteasas que convierten el plasminógeno en plasmina. [[K8 C1 s. 1637]] La plasmina degrada el fibrinógeno y la fibrina y disuelve el coágulo. [[K8 C1 s. 1637]]</p>
<div class="viz"><div class="viz-head"><h3>Selectividad por la fibrina · Compare el coágulo y la circulación</h3></div>
<div data-viz="kl34c_lizis"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1637]]</p></div>
<p>En el infarto agudo de miocardio, el ictus isquémico, la embolia pulmonar masiva y la tromboembolia arterial o venosa, el fármaco puede darse por vía i.v. o directamente en el sitio de la obstrucción. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Clase</th><th scope="col">Efecto</th></tr></thead><tbody>
<tr><td data-ad="Clase">Específica de fibrina</td><td data-ad="Efecto">La alteplasa (tPA), la reteplasa y la tenecteplasa, en teoría, convierten menos plasminógeno y consumen menos fibrinógeno cuando no hay fibrina. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Clase">No específica de fibrina</td><td data-ad="Efecto">La estreptocinasa, de origen estreptocócico hemolítico, produce fibrinólisis sistémica. [[K8 C1 s. 1637]] Puede causar sensibilización y alergia incluso con un nuevo uso años después. [[K8 C1 s. 1637]] Se usa poco en EE. UU.; su bajo coste es una ventaja en otros países. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<p>Los activadores tisulares del plasminógeno aumentan los productos de degradación de la fibrina circulantes y también inhiben la agregación plaquetaria. [[K8 C1 s. 1637]] Por eso muestran además un efecto anticoagulante. [[K8 C1 s. 1637]] El libro considera contraindicadas hasta 10 días después de la trombólisis la cirugía y la punción de vasos que no pueden comprimirse. [[K8 C1 s. 1637]]</p>
<h3>Cribado rápido · Tabla 50.2</h3>
<p>Miller describe cómo tomar la decisión a partir de una anamnesis y una exploración rápidas, el cribado de las contraindicaciones absolutas y relativas, las pruebas de laboratorio necesarias y las consultas. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Clase en el libro</th><th scope="col">Hallazgos</th></tr></thead><tbody>
<tr><td data-ad="Clase en el libro">Absoluta</td><td data-ad="Hallazgos">Lesión vascular, hemorragia activa, tumor cerebral o hipertensión grave no controlada (sistólica &gt;185 mmHg o diastólica &gt;110 mmHg). [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Clase en el libro">Absoluta · Tiempo</td><td data-ad="Hallazgos">Cirugía o traumatismo craneal reciente, ictus isquémico hace menos de 3 meses. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Clase en el libro">Relativa</td><td data-ad="Hallazgos">Úlcera péptica activa, uso simultáneo de anticoagulantes, embarazo o ictus isquémico ocurrido hace más de 3 meses. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Clase en el libro">Relativa · Últimas 3 semanas</td><td data-ad="Hallazgos">Reanimación cardiopulmonar prolongada o traumática o cirugía mayor. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<h3>Tres situaciones clínicas</h3>
<ul>
<li>En la inestabilidad hemodinámica por embolia pulmonar, la trombólisis está indicada. [[K8 C1 s. 1637]] En la embolia masiva, con el tratamiento sistémico, la frecuencia de muerte y tromboembolia recurrente fue del 9,4% frente al 19% (razón de posibilidades [OR] 0,45, IC 95% 0,22–0,92). [[K8 C1 s. 1637]]</li>
<li>En el infarto de miocardio con elevación del ST (IAMCEST), se prefiere la ICP primaria si un equipo con experiencia puede realizarla en las 2 h siguientes a la llegada a urgencias. [[K8 C1 s. 1637]] Si el acceso es limitado, la fibrinólisis es importante. [[K8 C1 s. 1637]]</li>
</ul>
<ul>
<li>En el IAMCEST, al comparar &lt;2 h con &gt;4 h desde los síntomas, la mortalidad a 30 días con trombólisis precoz es 5,5% frente a 9%. [[K8 C1 s. 1638]]</li>
<li>En el ictus isquémico, el objetivo es reducir la morbilidad y la mortalidad con una reperfusión precoz. [[K8 C1 s. 1638]] La alteplasa es una opción si puede iniciarse antes de que se cumplan 4,5 h desde el comienzo. [[K8 C1 s. 1638]] Aunque se haya aplicado trombólisis, se valora la trombectomía mecánica. [[K8 C1 s. 1638]]</li>
</ul>
<details class="kl34c-okuma"><summary>En la decisión de trombólisis, ¿desde qué suceso se cuenta el tiempo?</summary>
<p>Para el IAMCEST, el libro contiene dos comparaciones distintas. [[K8 C1 s. 1637–1638]] Al discutir el acceso a la ICP primaria, el reloj empieza con la llegada del paciente a urgencias. [[K8 C1 s. 1637]] Lo importante aquí es si un profesional con experiencia puede realizar la intervención en las primeras 2 h. [[K8 C1 s. 1637]]</p>
<p>En la comparación de la mortalidad entre la trombólisis precoz y la tardía, el punto de partida es, en cambio, la aparición de los síntomas. [[K8 C1 s. 1638]] El resultado compara la mortalidad a 30 días de quienes recibieron el trombolítico antes de cumplirse 2 h con la de quienes lo recibieron después de 4 h. [[K8 C1 s. 1638]]</p>
<p>En el ictus isquémico, el punto de partida también es la aparición de los síntomas. [[K8 C1 s. 1638]] Al valorar la opción de la alteplasa, es importante que el tratamiento pueda iniciarse antes de cumplirse 4,5 h. [[K8 C1 s. 1638]] El objetivo del tratamiento es restablecer el flujo sanguíneo al tejido isquémico. [[K8 C1 s. 1638]]</p>
<p>En el cribado de contraindicaciones, distinga también el tipo de suceso reciente. [[K8 C1 s. 1637]] La columna en que entra un ictus isquémico previo se valora en meses, mientras que el antecedente de reanimación prolongada o traumática y de cirugía mayor se valora en semanas. [[K8 C1 s. 1637]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-txa">
<h2>¿Por qué el tiempo es decisivo con el ácido tranexámico?</h2>
<p class="intro">En el análisis por subgrupos de CRASH-2 en el trauma, con el ácido tranexámico (ATX) el riesgo de muerte por hemorragia disminuyó en las primeras 3 h y aumentó con una administración más tardía. [[K8 C1 s. 1638]]</p>
<div class="viz"><div class="viz-head"><h3>CRASH-2 · Riesgo relativo e IC 95% según el momento de administración</h3></div>
<div data-viz="kl34c_txa"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1638]]</p></div>
<p>Ante el riesgo de hemorragia o la pérdida de sangre quirúrgica, el enfoque procoagulante consiste en limitar la fibrinólisis o reponer los factores. [[K8 C1 s. 1638]] Entre los antifibrinolíticos, el ATX y el ácido épsilon-aminocaproico (AEAC) son análogos de la lisina y la aprotinina es un inhibidor de serina proteasas. [[K8 C1 s. 1638]]</p>
<p>Los análogos de la lisina se unen al plasminógeno de forma competitiva e impiden su activación y su unión a la fibrina. [[K8 C1 s. 1638]] Aunque el ATX se ha investigado más, sus efectos sobre la pérdida perioperatoria son similares. [[K8 C1 s. 1638]] El libro refiere que la aprotinina se retiró del mercado de EE. UU. por la preocupación por su toxicidad renal y cardiovascular y que se usa en Europa y Canadá. [[K8 C1 s. 1638]]</p>
<h3>Trauma y parto</h3>
<p>En los pacientes con trauma ingresados, en CRASH-2, sin que se notificara un aumento de los eventos vasculares oclusivos, la mortalidad por cualquier causa fue 14,5% con ATX y 16% en el control (p=0,0035). [[K8 C1 s. 1638]] La mortalidad por hemorragia fue del 4,9% y del 5,8%, respectivamente (p=0,0077). [[K8 C1 s. 1638]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Después del trauma</th><th scope="col">Muerte por hemorragia · RR (IC 95%)</th></tr></thead><tbody>
<tr><td data-ad="Después del trauma">≤1 h</td><td data-ad="Muerte por hemorragia · RR (IC 95%)">0,68 (0,57–0,82), p&lt;0,0001 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Después del trauma">Tras 1 h–3 h</td><td data-ad="Muerte por hemorragia · RR (IC 95%)">0,79 (0,64–0,97), p=0,03 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Después del trauma">&gt;3 h</td><td data-ad="Muerte por hemorragia · RR (IC 95%)">1,44 (límite inferior 1,12, límite superior impreso incierto), p=0,004 [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>En el estudio WOMAN, sobre todo en las primeras 3 h tras el parto, las muertes por hemorragia disminuyeron con el ATX y no se detectó asociación con resultados adversos. [[K8 C1 s. 1638]] También se ha investigado su uso en cirugía cardiaca, ortopédica, obstétrica y ginecológica, cerebral y hepática. [[K8 C1 s. 1638]]</p>
<h3>¿Cómo deben leerse los datos quirúrgicos?</h3>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Resultado del metaanálisis</th><th scope="col">RR (IC 95%)</th></tr></thead><tbody>
<tr><td data-ad="Resultado del metaanálisis">Necesidad de transfusión</td><td data-ad="RR (IC 95%)">0,62 (0,58–0,65), p&lt;0,001 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Resultado del metaanálisis">Muerte</td><td data-ad="RR (IC 95%)">0,61 (0,38–0,98), p=0,04 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Resultado del metaanálisis">Infarto de miocardio</td><td data-ad="RR (IC 95%)">0,68 (0,43–1,09), p=0,11 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Resultado del metaanálisis">Ictus</td><td data-ad="RR (IC 95%)">1,14 (0,65–2,0), p=0,65 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Resultado del metaanálisis">Trombosis venosa profunda (TVP)</td><td data-ad="RR (IC 95%)">0,86 (0,53–1,39), p=0,54 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Resultado del metaanálisis">Embolia pulmonar</td><td data-ad="RR (IC 95%)">0,61 (0,25–1,47). [[K8 C1 s. 1638]] El valor de p impreso no concuerda con el intervalo de confianza. [[K8 C1 s. 1638]] El libro considera incierto el efecto. [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>Una revisión Cochrane aparte encontró una reducción del 39% en la transfusión y no mostró reducción de la mortalidad. [[K8 C1 s. 1638]] Los análogos de la lisina parecen auxiliares de bajo coste y bajo riesgo en la cirugía mayor y la hemorragia crítica. [[K8 C1 s. 1638]] El aumento de la trombosis no es evidente, pero para un juicio definitivo hacen falta más datos. [[K8 C1 s. 1638]]</p>
<div class="note plain"><b>Convulsiones</b> · Se ha descrito una relación entre dosis altas de ATX y convulsiones en cirugía cardiaca. [[K8 C1 s. 1638]] Un posible mecanismo es que el ATX se una a los receptores GABA<sub>A</sub> y bloquee el efecto inhibidor central. [[K8 C1 s. 1638]]</div>
<details class="kl34c-okuma"><summary>¿Puede usarse un resultado de mortalidad en lugar de otro?</summary>
<p>En CRASH-2, observe primero los dos resultados del conjunto de pacientes con trauma ingresados. [[K8 C1 s. 1638]] La primera comparación incluye todas las muertes, sea cual sea su causa, y la segunda solo las atribuidas a hemorragia. [[K8 C1 s. 1638]] En ambos resultados la tasa es menor en el grupo de ATX. [[K8 C1 s. 1638]]</p>
<p>Después separe a los pacientes según el tiempo transcurrido desde el trauma hasta la administración del fármaco. [[K8 C1 s. 1638]] En el gráfico de subgrupos, las líneas horizontales muestran los intervalos de confianza de los dos primeros grupos. [[K8 C1 s. 1638]] En ambos el riesgo de muerte por hemorragia disminuye, pero el riesgo relativo es menor en el grupo más precoz. [[K8 C1 s. 1638]]</p>
<p>En el último grupo la dirección se invierte. [[K8 C1 s. 1638]] Con el ATX administrado después de transcurridas 3 h desde el trauma, aumentó la mortalidad por hemorragia. [[K8 C1 s. 1638]] Trasladar el resultado global del estudio sin más a este subgrupo de inicio tardío oculta el efecto del tiempo. [[K8 C1 s. 1638]]</p>
<p>En el WOMAN, el tiempo se mide desde el parto. [[K8 C1 s. 1638]] El beneficio que se hizo evidente en las primeras 3 h también se evaluó a través de las muertes por hemorragia. [[K8 C1 s. 1638]] Al leer los resultados de estos dos estudios, deben indicarse a la vez cuál fue el suceso y cuándo empezó el tratamiento. [[K8 C1 s. 1638]]</p>
<p>Los estudios quirúrgicos responden además a otra pregunta. [[K8 C1 s. 1638]] La reducción de la necesidad de transfusión se ha descrito tanto en el metaanálisis como en la revisión Cochrane. [[K8 C1 s. 1638]] Como los resultados sobre la muerte no se consolidan en la misma dirección, de la reducción de la transfusión por sí sola no puede deducirse un beneficio en la supervivencia. [[K8 C1 s. 1638]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-faktor">
<h2>¿Qué carencia se busca corregir para reforzar el coágulo?</h2>
<p class="intro">El factor VII activado recombinante (rFVIIa) aumenta la generación de trombina en el sitio de la lesión. [[K8 C1 s. 1638]] En la hipofibrinogenemia, en cambio, puede plantearse administrar fibrinógeno ya preparado. [[K8 C1 s. 1639]]</p>
<div class="viz"><div class="viz-head"><h3>Sitio de la lesión · Activación del factor X y red de fibrina</h3></div>
<div data-viz="kl34c_faktor"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática · [[K8 C1 s. 1638–1639]]</p></div>
<h3>rFVIIa · El equilibrio entre hemostasia y trombosis</h3>
<p>El rFVIIa, aprobado inicialmente por la FDA para la hemofilia, se une al factor tisular y a la superficie de la plaqueta activada en el sitio de la lesión. [[K8 C1 s. 1638]] A través de la activación de X, usando las vías intrínseca y extrínseca, aumenta con rapidez la producción de trombina y de fibrina. [[K8 C1 s. 1638]] Como su semivida es de 2–2,5 h, puede ser necesario repetir la dosis inicial hasta controlar la hemorragia. [[K8 C1 s. 1638]]</p>
<p>Por el éxito en la hemofilia con inhibidores, se ha probado fuera de indicación en la hemorragia intracraneal, el trauma, la lesión cerebral traumática, la cirugía cardiaca y el trasplante hepático. [[K8 C1 s. 1638]] Se ha descrito que disminuye la expansión del hematoma en la hemorragia intracraneal y el riesgo de síndrome de distrés respiratorio agudo en el trauma. [[K8 C1 s. 1638]] Para el segundo resultado, la diferencia de riesgo es −0,05 (IC 95% −0,08 a −0,02). [[K8 C1 s. 1638]] Pese a estos resultados, no se ha demostrado beneficio en la mortalidad ni en los resultados funcionales. [[K8 C1 s. 1638]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Uso fuera de indicación</th><th scope="col">Hallazgo de seguridad</th></tr></thead><tbody>
<tr><td data-ad="Uso fuera de indicación">Tromboembolia arterial</td><td data-ad="Hallazgo de seguridad">5,5% con rFVIIa y 3,2% con placebo (p=0,003) [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Uso fuera de indicación">Evento coronario</td><td data-ad="Hallazgo de seguridad">2,9% frente a 1,1% (p=0,002) [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Uso fuera de indicación">Edad y dosis</td><td data-ad="Hallazgo de seguridad">El riesgo aumenta con la dosis y la edad. [[K8 C1 s. 1638]] Para 65–74 años, OR 2,12 (IC 95% 0,95–4,71); para ≥75 años, 3,02 (IC 95% 1,22–7,48). [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>También se han descrito trombosis venosas. [[K8 C1 s. 1638]] En los estudios aleatorizados no se acortó la estancia en cuidados intensivos ni en el hospital ni mejoró la supervivencia. [[K8 C1 s. 1638]] Las guías que recoge el libro no recomiendan el uso fuera de indicación para prevenir o tratar la hemorragia si no hay hemofilia. [[K8 C1 s. 1638]]</p>
<p>En la hemorragia masiva no se ha evaluado formalmente el efecto. [[K8 C1 s. 1638]] Si se plantea como último recurso en una hemorragia refractaria, el posible beneficio se sopesa frente al riesgo de tromboembolia. [[K8 C1 s. 1638]]</p>
<h3>Concentrados de complejo protrombínico (CCP)</h3>
<p>Los CCP, purificados de plasma humano, contienen cantidades variables de factores dependientes de la vitamina K. [[K8 C1 s. 1639]] Al menos un procedimiento de reducción de la carga viral disminuye el riesgo de infección y el bajo volumen disminuye la posibilidad de sobrecarga circulatoria asociada a la transfusión (TACO). [[K8 C1 s. 1639]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Producto</th><th scope="col">Característica distintiva</th></tr></thead><tbody>
<tr><td data-ad="Producto">CCP-3F y CCP-4F</td><td data-ad="Característica distintiva">Lo que distingue los productos de tres y de cuatro factores es la cantidad de VII. [[K8 C1 s. 1639]] Para limitar la trombogenicidad, la mayoría de los factores se mantienen inactivos. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Producto">FEIBA</td><td data-ad="Característica distintiva">Es un CCP activado que contiene VII activado. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Producto">Equilibrio</td><td data-ad="Característica distintiva">Para reducir el riesgo de trombosis, los productos pueden contener también heparina, AT y proteínas C y S. [[K8 C1 s. 1639]] Aunque el riesgo suele ser bajo, parecen importantes el nivel del factor II y su equilibrio con los inhibidores. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<h3>Concentrado de fibrinógeno</h3>
<p>Se obtiene de plasma humano agrupado con inactivación viral. [[K8 C1 s. 1639]] Se usa en la hipofibrinogenemia para reducir la coagulopatía, la hemorragia y la necesidad de transfusión. [[K8 C1 s. 1639]] Frente al PFC y al crioprecipitado, su contenido es estándar y puede administrarse con rapidez en poco volumen. [[K8 C1 s. 1639]]</p>
<p>El crioprecipitado y el PFC son más baratos y contienen otros procoagulantes que pueden ser útiles en la hemorragia masiva. [[K8 C1 s. 1639]] En un metaanálisis de siete estudios aleatorizados disminuyeron la hemorragia y la transfusión, pero los estudios son heterogéneos y no hay datos de mortalidad. [[K8 C1 s. 1639]]</p>
<p>Pese a esta incertidumbre, algunos hospitales han incorporado a sus algoritmos la reposición de fibrinógeno guiada por mediciones viscoelásticas. [[K8 C1 s. 1639]] En la lista de reposición del libro figura también el VIII–FvW. [[K8 C1 s. 1634]]</p>
<details class="kl34c-okuma"><summary>En la reposición de factores, ¿qué desenlace clínico se ha demostrado?</summary>
<p>Con el rFVIIa, sopese primero el mecanismo de acción y después el resultado clínico. [[K8 C1 s. 1638]] La unión al factor tisular y la unión a la superficie de la plaqueta activada son puntos de partida distintos. [[K8 C1 s. 1638]] Ambos mecanismos confluyen en la activación de X y contribuyen a una generación rápida de trombina. [[K8 C1 s. 1638]]</p>
<p>Este efecto ha despertado interés también fuera de la hemofilia. [[K8 C1 s. 1638]] Sin embargo, las observaciones sobre resultados concretos, como la expansión del hematoma en la hemorragia intracraneal, no equivalen a la supervivencia ni a la mejoría funcional. [[K8 C1 s. 1638]] Al evaluar el uso fuera de indicación, el aumento de los eventos arteriales tiene una importancia especial. [[K8 C1 s. 1638]]</p>
<p>Con el concentrado de fibrinógeno, la pregunta clínica es otra. [[K8 C1 s. 1639]] La evaluación conjunta de siete estudios examinó la hemorragia y la necesidad de transfusión. [[K8 C1 s. 1639]] Los resultados son favorables según estos dos criterios, pero la diversidad de los estudios y la falta de datos de mortalidad limitan la interpretación. [[K8 C1 s. 1639]]</p>
<p>Al elegir el producto en una hemorragia masiva, la ventaja de aportar con rapidez en poco volumen el fibrinógeno que falta se compara con la posible contribución de otros procoagulantes del crioprecipitado o del plasma. [[K8 C1 s. 1639]] Una de las diferencias más claras que ofrece el concentrado es que el contenido de fibrinógeno es estándar en cada administración. [[K8 C1 s. 1639]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-kopru">
<h2>Suspensión preoperatoria y posterior reanudación del tratamiento</h2>
<p class="intro">Con suficiente antelación a la cirugía electiva, compare la probabilidad de hemorragia quirúrgica con el riesgo de tromboembolia posoperatoria. [[K8 C1 s. 1639]] Planifique a la vez la suspensión del fármaco y su reinicio. [[K8 C1 s. 1639]]</p>
<div class="viz"><div class="viz-head"><h3>Terapia puente en Miller · Última y primera dosis respecto a la cirugía</h3></div>
<div data-viz="kl34c_kopru"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Ejemplos de terapia puente de Miller · El eje temporal es esquemático. [[K8 C1 s. 1639]]</p></div>
<h3>Riesgo de tromboembolia en el paciente con AVK · Tabla 50.3</h3>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Riesgo</th><th scope="col">Ejemplos que da el libro</th></tr></thead><tbody>
<tr><td data-ad="Riesgo">Alto</td><td data-ad="Ejemplos que da el libro">Válvula cardiaca mecánica, valvulopatía reumática, CHADS &gt;5, TVP en los últimos 3 meses o antecedente de TVP al suspender los AVK. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Riesgo">Medio</td><td data-ad="Ejemplos que da el libro">CHADS 3 o 4, TVP hace 3–12 meses, TVP recurrente o cáncer activo. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Riesgo">Bajo</td><td data-ad="Ejemplos que da el libro">CHADS 0–2, TVP de más de 12 meses o ausencia de otros factores de riesgo. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<p>Los componentes del CHADS son insuficiencia cardiaca congestiva, hipertensión, edad ≥75 años, diabetes y antecedente de ictus. [[K8 C1 s. 1639]] Como en la tabla impresa el riesgo alto figura como &gt;5, una puntuación de exactamente 5 no queda clasificada de forma explícita. [[K8 C1 s. 1639]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Situación</th><th scope="col">Enfoque que recoge Miller</th></tr></thead><tbody>
<tr><td data-ad="Situación">Riesgo tromboembólico bajo</td><td data-ad="Enfoque que recoge Miller">Los AVK se suspenden 5 días antes de la cirugía. [[K8 C1 s. 1639]] Si la hemostasia es adecuada, pueden reiniciarse 12–24 h después de la operación. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Situación">Riesgo medio</td><td data-ad="Enfoque que recoge Miller">Como no hay evidencia firme, se decide según los riesgos del paciente y de la cirugía. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Situación">Riesgo alto</td><td data-ad="Enfoque que recoge Miller">Miller recoge, en este grupo, la recomendación de terapia puente con HNF o HBPM al suspender los AVK. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Situación">Puente con HNF</td><td data-ad="Enfoque que recoge Miller">La infusión se suspende 4–6 h antes y, si el riesgo de hemorragia es bajo, se reinicia sin bolo como máximo 12 h después de la cirugía. [[K8 C1 s. 1639]] Si el riesgo de hemorragia es alto, puede esperarse 48–72 h para lograr una hemostasia adecuada. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Situación">Puente con HBPM</td><td data-ad="Enfoque que recoge Miller">La última dosis se da 24 h antes. [[K8 C1 s. 1639]] Se reinicia 24 h después si el riesgo de hemorragia es bajo y 48–72 h después si es alto. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<h3>Aspirina y stent coronario</h3>
<p>La decisión depende del riesgo cardiovascular perioperatorio, de si el procedimiento es menor, mayor o cardiaco y, en la ICP reciente, del tipo de stent y de su fecha. [[K8 C1 s. 1639]] El ácido acetilsalicílico (AAS) en dosis bajas puede reducir el riesgo de ictus e infarto en un 25–30%. [[K8 C1 s. 1639]]</p>
<p>Al suspenderlo, pueden aumentar la estabilidad del trombo y los enlaces cruzados de fibrina y disminuir la fibrinólisis. [[K8 C1 s. 1639]] El AAS perioperatorio puede aumentar ligeramente la hemorragia mayor (2,9% frente a 2,4%, p=0,04). [[K8 C1 s. 1639]]</p>
<p>En un estudio, al mantener el AAS, la incidencia de infarto de miocardio y otros eventos cardiovasculares mayores fue del 1,8% frente al 9,0% (p=0,02). [[K8 C1 s. 1640]] Los datos son más limitados para el clopidogrel y para los pacientes con stent que van a someterse a cirugía no cardiaca. [[K8 C1 s. 1640]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Situación clínica</th><th scope="col">Recomendación del libro</th></tr></thead><tbody>
<tr><td data-ad="Situación clínica">Cirugía no cardiaca</td><td data-ad="Recomendación del libro">Si el riesgo cardiovascular es medio o alto, se mantiene el AAS; si es bajo, se suspende 7–10 días antes. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Situación clínica">Procedimiento dental o dermatológico menor o catarata</td><td data-ad="Recomendación del libro">En quienes toman AAS para la prevención secundaria, se mantiene el tratamiento. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Situación clínica">Procedimientos en que la hemorragia puede tener consecuencias graves</td><td data-ad="Recomendación del libro">Los procedimientos intracraneales e intraoculares, la prostatectomía transuretral y las cirugías con un riesgo de hemorragia extremadamente alto son excepciones al enfoque general de continuar. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Situación clínica">Stent coronario</td><td data-ad="Recomendación del libro">Suspender el tratamiento puede causar trombosis del stent. [[K8 C1 s. 1640]] El libro recomienda aplazar la cirugía al menos 6 semanas tras un stent metálico convencional y al menos 6 meses tras un stent liberador de fármaco. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Situación clínica">Cirugía más precoz</td><td data-ad="Recomendación del libro">Si el riesgo de hemorragia no supera el de trombosis, se mantiene el tratamiento antiagregante doble. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Situación clínica">Riesgo muy alto de trombosis del stent</td><td data-ad="Recomendación del libro">Se ha propuesto la terapia puente con un inhibidor i.v. reversible de la glucoproteína o de P2Y12. [[K8 C1 s. 1640]] No se recomienda añadir un anticoagulante parenteral. [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<details class="kl34c-okuma"><summary>¿Cómo se distingue la decisión de hacer terapia puente de la de reiniciarla?</summary>
<p>En la primera pregunta, evalúe en qué medida el paciente tiende a la tromboembolia al suspender los AVK. [[K8 C1 s. 1639]] En especial, haber desarrollado una TVP cuando antes se suspendieron los AVK se valora de forma distinta que un simple antecedente remoto de TVP. [[K8 C1 s. 1639]] En el grupo medio, también influye el tipo de cirugía. [[K8 C1 s. 1639]]</p>
<p>En la segunda pregunta, evalúe el riesgo de hemorragia de la cirugía. [[K8 C1 s. 1639]] En un paciente que precisa terapia puente por el riesgo tromboembólico, el riesgo de hemorragia quirúrgica puede ser alto. [[K8 C1 s. 1639]] En ese caso, el libro define un intervalo de espera posoperatoria más largo tanto para la HNF como para la HBPM. [[K8 C1 s. 1639]]</p>
<p>Si hay un stent coronario, determine qué trombosis previene el tratamiento que se suspende. [[K8 C1 s. 1640]] Suspender pronto el tratamiento antiagregante doble puede producir un trombo dentro del stent. [[K8 C1 s. 1640]] Por ello se preguntan a la vez el tipo de stent y el tiempo transcurrido desde su colocación. [[K8 C1 s. 1640]]</p>
<p>Las opciones i.v. de acción corta propuestas en el riesgo muy alto de trombosis del stent se dirigen a los receptores plaquetarios. [[K8 C1 s. 1640]] El libro no recomienda añadir a este enfoque el puente con heparina mencionado en la interrupción de los AVK. [[K8 C1 s. 1640]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-nor">
<h2>¿Cómo se leen los tiempos de colocación y retirada del catéter en Miller?</h2>
<p class="intro">En la técnica neuroaxial, valore por separado el tiempo transcurrido desde la última dosis hasta la colocación y el tiempo de espera tras retirar el catéter. [[K8 C1 s. 1640]]</p>
<div class="note plain"><b>Nota del Atlas</b> · La tabla local de la UCSF en Miller da 6 h tras la colocación con enoxaparina una vez al día. [[K8 C1 s. 1640]] Según la 5.ª edición de la ASRA, con una HBPM a dosis baja una vez al día, para la primera dosis posoperatoria se deben esperar al menos 12 h desde la colocación de la aguja o del catéter.</div>
<div class="viz"><div class="viz-head"><h3>Ejemplo de la UCSF · Antes de la colocación y después de la retirada</h3></div>
<div data-viz="kl34c_nor"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Representación esquemática de la tabla local de la UCSF en Miller · [[K8 C1 s. 1640]]</p></div>
<p>Muchos pacientes que toman antitrombóticos pueden beneficiarse de la anestesia neuroaxial. [[K8 C1 s. 1640]] El aumento del uso de ACOD dificulta la elección del momento adecuado. [[K8 C1 s. 1640]] Como la experiencia clínica y los estudios aleatorizados son limitados, muchas guías se basan en la cinética y el efecto del fármaco. [[K8 C1 s. 1640]]</p>
<div class="note plain"><b>Alcance de la Tabla 50.4</b> · Estos son los intervalos mínimos locales de la UCSF que recoge Miller. [[K8 C1 s. 1640]] Las recomendaciones pueden cambiar a medida que lleguen nuevos datos sobre hemorragia y tromboembolia. [[K8 C1 s. 1640]]</div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Fármaco</th><th scope="col">Última dosis → colocación</th><th scope="col">Colocación → fármaco</th><th scope="col">Última dosis → retirada</th><th scope="col">Retirada → fármaco</th></tr></thead><tbody>
<tr><td data-ad="Fármaco">AINE o AAS</td><td data-ad="Última dosis → colocación">Sin restricción</td><td data-ad="Colocación → fármaco">—</td><td data-ad="Última dosis → retirada">Sin restricción</td><td data-ad="Retirada → fármaco">— [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Heparina subcutánea dos veces al día</td><td data-ad="Última dosis → colocación">Sin restricción</td><td data-ad="Colocación → fármaco">—</td><td data-ad="Última dosis → retirada">Sin restricción</td><td data-ad="Retirada → fármaco">— [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Heparina subcutánea tres veces al día</td><td data-ad="Última dosis → colocación">4 h</td><td data-ad="Colocación → fármaco">2 h</td><td data-ad="Última dosis → retirada">4 h</td><td data-ad="Retirada → fármaco">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Enoxaparina una vez al día</td><td data-ad="Última dosis → colocación">12 h</td><td data-ad="Colocación → fármaco">6 h</td><td data-ad="Última dosis → retirada">12 h</td><td data-ad="Retirada → fármaco">4 h [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<p>Para todos los fármacos siguientes, la misma tabla considera contraindicado su uso con el catéter colocado. [[K8 C1 s. 1640]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Fármaco</th><th scope="col">Última dosis → colocación</th><th scope="col">Retirada → nueva dosis</th></tr></thead><tbody>
<tr><td data-ad="Fármaco">Warfarina</td><td data-ad="Última dosis → colocación">5 días e INR &lt;1,5</td><td data-ad="Retirada → nueva dosis">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Clopidogrel</td><td data-ad="Última dosis → colocación">7 días</td><td data-ad="Retirada → nueva dosis">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Ticlopidina</td><td data-ad="Última dosis → colocación">14 días</td><td data-ad="Retirada → nueva dosis">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Dabigatrán</td><td data-ad="Última dosis → colocación">5 días</td><td data-ad="Retirada → nueva dosis">6 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Rivaroxabán</td><td data-ad="Última dosis → colocación">3 días</td><td data-ad="Retirada → nueva dosis">6 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Apixabán</td><td data-ad="Última dosis → colocación">3 días</td><td data-ad="Retirada → nueva dosis">6 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Abciximab</td><td data-ad="Última dosis → colocación">48 h</td><td data-ad="Retirada → nueva dosis">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Eptifibatida</td><td data-ad="Última dosis → colocación">8 h</td><td data-ad="Retirada → nueva dosis">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Fármaco">Alteplasa (dosis completa)</td><td data-ad="Última dosis → colocación">10 días</td><td data-ad="Retirada → nueva dosis">10 días [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<p>La fila de la alteplasa corresponde a la dosis completa en el ictus o el infarto de miocardio. [[K8 C1 s. 1640]] La nota al pie no indica restricción para la colocación o la retirada del catéter con una dosis baja (2 mg). [[K8 C1 s. 1640]]</p>
<details class="kl34c-okuma"><summary>Si puede darse una dosis con el catéter colocado, ¿cómo se leen los cuatro intervalos?</summary>
<p>Siga de izquierda a derecha la fila de la enoxaparina una vez al día. [[K8 C1 s. 1640]] Entre la última administración y la colocación del catéter deben pasar al menos 12 h. [[K8 C1 s. 1640]] Para poder dar el fármaco tras la colocación, la tabla indica además un intervalo de 6 h. [[K8 C1 s. 1640]]</p>
<p>Al retirar el catéter, hay que volver a determinar el momento de la última administración. [[K8 C1 s. 1640]] Se prevén 12 h desde la última dosis del fármaco hasta la retirada y 4 h desde la retirada hasta la siguiente dosis. [[K8 C1 s. 1640]] El tiempo tras la colocación y el tiempo tras la retirada son distintos. [[K8 C1 s. 1640]]</p>
<p>Con la heparina subcutánea tres veces al día, en cambio, los intervalos anteriores a la colocación y a la retirada son iguales. [[K8 C1 s. 1640]] Tras ambos procedimientos se da el mismo tiempo para el fármaco. [[K8 C1 s. 1640]] En la fila de dos administraciones al día no existe tal restricción para la colocación ni la retirada. [[K8 C1 s. 1640]]</p>
<p>En los fármacos considerados contraindicados con el catéter colocado, se leen juntas las dos columnas centrales. [[K8 C1 s. 1640]] Por ejemplo, con la warfarina, en la primera evaluación se necesita el INR además del tiempo. [[K8 C1 s. 1640]] El intervalo tras retirar el catéter es una decisión aparte. [[K8 C1 s. 1640]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-acil">
<h2>En la hemorragia o la intervención urgente, reconozca primero el fármaco</h2>
<p class="intro">En quienes toman AVK, la frecuencia anual de hemorragia mayor es 1,1–8,1% según el diseño del estudio. [[K8 C1 s. 1641]] Para detener la hemorragia o prepararse para una cirugía urgente puede ser necesario revertir el efecto. [[K8 C1 s. 1641]]</p>
<div class="note plain"><b>Nota del Atlas</b> · Miller describe el andexanet alfa en la hemorragia aguda con apixabán o rivaroxabán. [[K8 C1 s. 1641]] En 2025 la FDA comunicó que, por los eventos tromboembólicos, los riesgos superaban los beneficios, y el fabricante interrumpió su venta en EE. UU.</div>
<div class="viz"><div class="viz-head"><h3>Reversión urgente en Miller · Prueba y efecto según el fármaco</h3></div>
<div data-viz="kl34c_acil"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Las opciones de Miller son esquemáticas. La correspondencia por fármacos figura en la Tabla 50.5 que sigue. [[K8 C1 s. 1637]] [[K8 C1 s. 1641]]</p></div>
<h3>¿Por qué con la warfarina hacen falta dos intervenciones?</h3>
<p>Para corregir con rapidez el efecto de los AVK orales, Miller prefiere el CCP-4F al CCP-3F, al rFVIIa y al PFC. [[K8 C1 s. 1641]] Como la semivida de los factores del concentrado es más corta que la de la warfarina, la corrección es transitoria. [[K8 C1 s. 1641]]</p>
<p>La vitamina K simultánea restablece la carboxilación en el hígado y mantiene la corrección una vez metabolizados los factores administrados. [[K8 C1 s. 1641]] La respuesta i.v. es más rápida que la oral o la subcutánea. [[K8 C1 s. 1641]] La dosis depende de la situación clínica y de lo pronto que se vaya a reanudar la anticoagulación tras la cirugía. [[K8 C1 s. 1641]]</p>
<div class="note plain"><b>Contexto de la dosis</b> · El ejemplo de dosis baja de 3 mg del libro corresponde a la situación en que debe volverse en poco tiempo a un INR terapéutico sin crear resistencia a la warfarina. [[K8 C1 s. 1641]]</div>
<p>Con el PFC es difícil, y a veces imposible, revertir por completo el efecto de los AVK. [[K8 C1 s. 1641]] Esperar a que se descongele el PFC compatible ABO retrasa el tratamiento. [[K8 C1 s. 1641]] El volumen que aumentaría un 50% los factores dependientes de la vitamina K puede no tolerarse en personas con tendencia a la enfermedad cardiaca, pulmonar o renal. [[K8 C1 s. 1641]] También limitan la transmisión viral, la sobrecarga de volumen, la TACO y la lesión pulmonar aguda asociada a la transfusión. [[K8 C1 s. 1641]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Comparación aleatorizada antes de una cirugía urgente o un procedimiento invasivo</th><th scope="col">CCP-4F</th><th scope="col">PFC</th></tr></thead><tbody>
<tr><td data-ad="Comparación aleatorizada antes de una cirugía urgente o un procedimiento invasivo">Hemostasia eficaz</td><td data-ad="CCP-4F">90%</td><td data-ad="PFC">75% [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Comparación aleatorizada antes de una cirugía urgente o un procedimiento invasivo">Sobrecarga de líquidos</td><td data-ad="CCP-4F">3%</td><td data-ad="PFC">13% [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Comparación aleatorizada antes de una cirugía urgente o un procedimiento invasivo">Tromboembolia</td><td data-ad="CCP-4F">7%</td><td data-ad="PFC">8% [[K8 C1 s. 1641]]</td></tr>
</tbody></table>
<h3>Inhibidores directos</h3>
<ul>
<li>Para los ITD i.v. no hay un antídoto directo. [[K8 C1 s. 1641]] Por su semivida relativamente corta, el tiempo y el tratamiento de soporte suelen bastar. [[K8 C1 s. 1641]]</li>
<li>El idarucizumab es un agente similar a un fragmento de anticuerpo humano. [[K8 C1 s. 1641]] Su afinidad por el dabigatrán es 350 veces la de la trombina por el dabigatrán. [[K8 C1 s. 1641]] Obtuvo la aprobación de la FDA en 2015 y puede revertir por completo el efecto en minutos. [[K8 C1 s. 1641]]</li>
<li>El andexanet alfa es un derivado recombinante del Xa y una diana señuelo que une los inhibidores con más afinidad que el Xa natural. [[K8 C1 s. 1641]] La indicación para la hemorragia aguda que recoge el libro abarca el apixabán y el rivaroxabán, y no el edoxabán ni la enoxaparina. [[K8 C1 s. 1641]]</li>
<li>El ciraparantag (PER977) es una molécula catiónica pequeña, sintética e hidrosoluble. [[K8 C1 s. 1641]] Mediante puentes de hidrógeno o interacciones de carga puede neutralizar la HNF, la HBPM, el fondaparinux, el dabigatrán y los inhibidores del Xa. [[K8 C1 s. 1641]] El libro lo presenta como un agente en investigación que ha completado la fase I en voluntarios sanos. [[K8 C1 s. 1641]]</li>
</ul>
<h3>Intervalo previo al procedimiento, prueba y opción urgente · Tabla 50.5</h3>
<p>La tabla indica con cuánta antelación debe suspenderse cada fármaco antes de un procedimiento programado. [[K8 C1 s. 1641]] La última columna muestra las posibles opciones urgentes que enumera Miller. [[K8 C1 s. 1641]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Agente</th><th scope="col">Suspensión antes del procedimiento</th><th scope="col">Laboratorio</th><th scope="col">Opción urgente</th></tr></thead><tbody>
<tr><td data-ad="Agente">AAS</td><td data-ad="Suspensión antes del procedimiento">7 días</td><td data-ad="Laboratorio">No se indica en la tabla</td><td data-ad="Opción urgente">Transfusión de plaquetas [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Antagonistas de P2Y12</td><td data-ad="Suspensión antes del procedimiento">7–14 días</td><td data-ad="Laboratorio">No se indica en la tabla</td><td data-ad="Opción urgente">Transfusión de plaquetas [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Antagonistas de GPIIb/IIIa</td><td data-ad="Suspensión antes del procedimiento">24–72 h</td><td data-ad="Laboratorio">No se indica en la tabla</td><td data-ad="Opción urgente">Transfusión de plaquetas [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Warfarina</td><td data-ad="Suspensión antes del procedimiento">2–5 días</td><td data-ad="Laboratorio">TP, INR</td><td data-ad="Opción urgente">Se prefiere el CCP-4F con vitamina K simultánea. [[K8 C1 s. 1641]] El PFC también figura en la tabla. [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">HNF i.v.</td><td data-ad="Suspensión antes del procedimiento">6 h</td><td data-ad="Laboratorio">TTPa</td><td data-ad="Opción urgente">Protamina [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">HBPM</td><td data-ad="Suspensión antes del procedimiento">12–24 h</td><td data-ad="Laboratorio">No es necesaria de forma sistemática; el anti-Xa puede ser útil</td><td data-ad="Opción urgente">Parcial con protamina [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Fondaparinux</td><td data-ad="Suspensión antes del procedimiento">3 días en la profilaxis</td><td data-ad="Laboratorio">No es necesaria de forma sistemática; el anti-Xa puede ser útil</td><td data-ad="Opción urgente">Ninguna [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Argatrobán</td><td data-ad="Suspensión antes del procedimiento">4–6 h</td><td data-ad="Laboratorio">TTPa o ACT</td><td data-ad="Opción urgente">Ninguna [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Bivalirudina</td><td data-ad="Suspensión antes del procedimiento">3 h</td><td data-ad="Laboratorio">TTPa o ACT</td><td data-ad="Opción urgente">Ninguna [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Dabigatrán</td><td data-ad="Suspensión antes del procedimiento">2–4 días, más tiempo si hay disfunción renal</td><td data-ad="Laboratorio">No es necesaria de forma sistemática; el tiempo de trombina puede ser útil</td><td data-ad="Opción urgente">Idarucizumab [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Agente">Rivaroxabán, apixabán, edoxabán</td><td data-ad="Suspensión antes del procedimiento">2–3 días cada uno</td><td data-ad="Laboratorio">No es necesaria de forma sistemática; el anti-Xa puede ser útil</td><td data-ad="Opción urgente">Andexanet solo en los dos primeros [[K8 C1 s. 1641]]</td></tr>
</tbody></table>
<p>Reconocer pronto al paciente con riesgo de hemorragia facilita el manejo de la coagulopatía adquirida y de la pérdida de sangre durante y después de la cirugía. [[K8 C1 s. 1642]] El paciente, el médico de cabecera, el cirujano, el hematólogo y el anestesiólogo deben planificar juntos. [[K8 C1 s. 1642]]</p>
<details class="kl34c-okuma"><summary>¿Por qué hay tiempos distintos para el mismo fármaco en distintas tablas?</summary>
<p>Determine primero el procedimiento previsto. [[K8 C1 s. 1641]] Los 2–4 días que figuran para el dabigatrán en la Tabla 50.5 son el intervalo general de suspensión antes de un procedimiento. [[K8 C1 s. 1641]] Si la función renal está alterada, el intervalo puede alargarse. [[K8 C1 s. 1641]] El idarucizumab de la misma fila, en cambio, se plantea cuando hay que eliminar el efecto con urgencia. [[K8 C1 s. 1641]]</p>
<p>Miller da los tiempos del dabigatrán para el catéter neuroaxial en otra tabla local. [[K8 C1 s. 1640]] Aquí, la espera de 5 días tras la última dosis y la espera de 6 h tras retirar el catéter se describen para dos procedimientos distintos. [[K8 C1 s. 1640]]</p>
<p>También en la fila de la warfarina, distinga la suspensión programada de la hemorragia aguda. [[K8 C1 s. 1641]] En la reversión urgente, los factores administrados actúan en poco tiempo, pero el efecto de la warfarina puede durar más. [[K8 C1 s. 1641]] La vitamina K permite que, una vez metabolizados los factores administrados con el concentrado, los factores nuevos adquieran función en el hígado. [[K8 C1 s. 1641]]</p>
<p>Lea por separado los tres resultados del estudio aleatorizado. [[K8 C1 s. 1641]] En la hemostasia eficaz y la sobrecarga de líquidos, la comparación favorece al CCP-4F. [[K8 C1 s. 1641]] Las frecuencias de eventos tromboembólicos, en cambio, son próximas. [[K8 C1 s. 1641]] Que se vea menos sobrecarga de líquidos no permite concluir que también se hayan evitado los eventos tromboembólicos. [[K8 C1 s. 1641]]</p>
<p>Por último, explique la diferencia entre la unión específica y la diana señuelo. [[K8 C1 s. 1641]] El idarucizumab captura el dabigatrán con alta afinidad. [[K8 C1 s. 1641]] El andexanet, en cambio, es un derivado recombinante al que puede unirse el inhibidor en lugar de a su diana natural, el Xa. [[K8 C1 s. 1641]] No deben extenderse las indicaciones que enumera el libro a todos los fármacos de acción sobre el Xa. [[K8 C1 s. 1641]]</p>
</details>
</section>
<section class="wrap blk ders-sec" id="kl34c-p1">
<h2>Part I · Evalúe cada afirmación por separado</h2>
<div data-viz="mtf" data-q="kl34c-1"></div>
<div data-viz="mtf" data-q="kl34c-2"></div>
<div data-viz="mtf" data-q="kl34c-3"></div>
</section>
<section class="wrap blk ders-sec" id="kl34c-p2">
<h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3>
<p>Debe revertir el efecto anticoagulante antes de una cirugía urgente en un paciente que toma warfarina. [[K8 C1 s. 1641]] ¿Qué prueba pide, qué dos intervenciones plantea a la vez y por qué?</p></div>
<h3>Esquema de respuesta</h3>
<ol>
<li>Pregunto por la indicación y por el riesgo de tromboembolia, y valoro a la vez la hemorragia y la urgencia de la intervención. [[K8 C1 s. 1639]] [[K8 C1 s. 1641]]</li>
<li>Pido TP e INR. [[K8 C1 s. 1641]] No interpreto el INR como el nivel de otro anticoagulante. [[K8 C1 s. 1635]]</li>
<li>Para la reposición rápida de factores prefiero el CCP-4F y, para una respuesta duradera, administro vitamina K al mismo tiempo. [[K8 C1 s. 1641]] La vía i.v. es más rápida, y en la elección de la dosis interviene la necesidad de volver a la anticoagulación. [[K8 C1 s. 1641]]</li>
<li>Explico el tiempo de descongelación del PFC y la sobrecarga de volumen. [[K8 C1 s. 1641]] Fijo con el equipo el plan de reinicio según la hemostasia y el riesgo de trombosis. [[K8 C1 s. 1639–1640]]</li>
</ol>
<div class="note plain"><b>Dibuje/Explique</b> · Dibuje en el mismo eje un TEG normal y los de fibrinógeno bajo y de lisis rápida. [[K8 C1 s. 1633]] Explique por qué una MA baja no demuestra por sí sola un déficit de fibrinógeno. [[K8 C1 s. 1632]]</div>
<h3>Preguntas adicionales</h3>
<ul><li>Si el fármaco fuera el dabigatrán, ¿con qué pruebas distintas investigaría su presencia y su cantidad? [[K8 C1 s. 1637]]</li>
<li>¿Qué dos inhibidores del Xa cita el libro para el andexanet? [[K8 C1 s. 1641]]</li>
<li>¿Cómo explicaría la variación del efecto del ATX en función del tiempo transcurrido desde el traumatismo y el mecanismo de las convulsiones con dosis altas? [[K8 C1 s. 1638]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl34c-ozet">
<h2>Resumen</h2>
<ul><li>R indica el inicio, K y α el desarrollo y MA la fuerza. [[K8 C1 s. 1631–1632]] Un estrechamiento rápido y un LY30 alto distinguen el ejemplo de hiperfibrinólisis. [[K8 C1 s. 1633]]</li>
<li>En CRASH-2, el riesgo de muerte por hemorragia con ATX fue menor en las primeras 3 h y mayor pasadas las 3 h. [[K8 C1 s. 1638]]</li>
<li>El CCP-3F y el CCP-4F se distinguen por la cantidad de VII, y el FEIBA por el VII activado. [[K8 C1 s. 1639]]</li>
<li>En la reversión urgente de los AVK, el CCP-4F da un efecto rápido y la vitamina K simultánea mantiene la respuesta. [[K8 C1 s. 1641]] El antídoto específico del dabigatrán es el idarucizumab. [[K8 C1 s. 1641]]</li></ul>
<p>Lecciones relacionadas · <a href="#/dersler/fizyoloji/72">Hemostasia</a>, <a href="#/dersler/fizyoloji/73">transfusión</a>, <a href="#/dersler/fizyoloji/74">anemia y policitemia</a>, <a href="#/dersler/klinik/25b">compatibilidad sanguínea</a>, <a href="#/dersler/klinik/25c">complicaciones de la transfusión</a> y <a href="#/dersler/klinik/13a">hemostasia hepática</a>.</p>
<div data-viz="tamam" data-modul="klinik" data-bolum="34c"></div>
<nav class="ders-gec" aria-label="Entre lecciones">
<a href="#/dersler/klinik/34b">← Hemorragia perioperatoria grave, algoritmo de transfusión masiva, CEC y coagulopatía inducida por el trauma (CIT)</a>
<a href="#/dersler/klinik/35a">Siguiente: Indicaciones de la ETE perioperatoria, mediciones cuantitativas ventriculares y valvulares y ventanas de la ecografía cardiaca focalizada (ETT / FoCUS) →</a>
</nav></section>`
};
