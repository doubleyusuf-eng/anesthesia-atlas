VERI.sorular = VERI.sorular || {};
VERI.sorular['fk12-1'] = {
  no: 1, kok: 'Vapor y saturación', kagit: 'Paper A · Física', kaynak: '[[K6 s. 211–212]] [[K6 s. 217–219]]',
  onermeler: [
    { t: 'El aliento se hace visible en el aire frío por el agua en fase gaseosa.', d: false, n: 'La nube visible está formada por gotas líquidas que resultan de la condensación del vapor de agua. [[K6 s. 211–212]]' },
    { t: 'La presión parcial del vapor en equilibrio con el líquido en un recipiente cerrado es la presión de vapor saturado.', d: true, n: 'Cuando las fases líquida y gaseosa alcanzan el equilibrio, la contribución del vapor a la presión total llega a este valor. [[K6 s. 212]]' },
    { t: 'A igual temperatura, la disminución de la presión atmosférica reduce la presión de vapor saturado.', d: false, n: 'La variable determinante es la temperatura. [[K6 s. 219]]' },
    { t: 'A 20 °C, la presión de vapor saturado del sevoflurano es superior a la del isoflurano.', d: false, n: 'El valor es 21 kPa para el sevoflurano y 33 kPa para el isoflurano. [[K6 s. 216–217]]' },
    { t: 'Lo que determina la difusión a través de una membrana es la diferencia de presión parcial entre ambos lados.', d: true, n: 'Por ello, desde el punto de vista clínico importa la presión parcial del vapor. [[K6 s. 219]]' },
  ],
};
VERI.sorular['fk12-2'] = {
  no: 2, kok: 'Vaporizador de derivación variable', kagit: 'Paper A · Física', kaynak: '[[K6 s. 213–217]]',
  onermeler: [
    { t: 'La mecha amplía la superficie del líquido expuesta a la evaporación.', d: true, n: 'La mecha que absorbe el líquido aumenta la superficie húmeda en contacto con el gas. [[K6 s. 214]]' },
    { t: 'El numerador de la razón de división es el flujo de derivación.', d: false, n: 'El denominador es el flujo de derivación y el numerador, el flujo de gas portador que entra en la cámara. [[K6 s. 214]]' },
    { t: 'Mientras continúa la evaporación, el líquido restante puede enfriarse.', d: true, n: 'La salida de las moléculas de mayor energía reduce la energía media de las que quedan. [[K6 s. 215]]' },
    { t: 'Cuando la cámara se calienta, la compensación de temperatura dirige una mayor parte del gas a la derivación.', d: true, n: 'Cuando aumenta la presión de vapor saturado, se necesita una razón de división menor para la misma salida. [[K6 s. 215]]' },
    { t: 'La banda bimetálica se curva por dos metales con el mismo coeficiente de dilatación.', d: false, n: 'La curvatura se debe a que los dos metales se dilatan en distinta medida. [[K6 s. 216]]' },
  ],
};
VERI.sorular['fk12-3'] = {
  no: 3, kok: 'Administración del agente y control de la salida', kagit: 'Paper A · Física', kaynak: '[[K6 s. 217–219]]',
  onermeler: [
    { t: 'En el vaporizador de desflurano de doble circuito, solo la temperatura determina el ajuste de la válvula de corrección de presión.', d: false, n: 'El transductor mide la diferencia de presión entre el gas fresco y el vapor de salida, y con ese dato se ajusta la válvula. [[K6 s. 218]]' },
    { t: 'En la inyección directa, al aumentar el flujo de gas fresco aumenta también la pulverización.', d: true, n: 'Así se mantiene constante la concentración de salida. [[K6 s. 218]]' },
    { t: 'El vaporizador de desflurano de doble circuito requiere un tiempo de calentamiento antes de su uso.', d: true, n: 'El aparato, con temperatura controlada a 39 °C, necesita tiempo para calentarse antes de usarse. [[K6 s. 218]]' },
    { t: 'La ventilación con presión positiva intermitente puede provocar un flujo retrógrado en la cámara de vaporización.', d: true, n: 'La válvula limitadora de flujo situada tras el vaporizador suele evitar o limitar el flujo retrógrado. [[K6 s. 217]]' },
    { t: 'El analizador de infrarrojos del circuito respiratorio puede medir la concentración inspirada del agente en cada respiración.', d: true, n: 'Esta medición permite un control independiente de la salida del vaporizador. [[K6 s. 217]]' },
  ],
};

(function () {
  const nav = [
    ['buhar', 'Presión de vapor'], ['devre', 'Lugar en el circuito'], ['plenum', 'División del flujo'],
    ['boyle', 'Botella de Boyle'], ['isi', 'Compensación de temperatura'], ['ayar', 'Calibración'],
    ['sunum', 'Inyección y doble circuito'], ['atmosfer', 'Presión atmosférica'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  const sekil = (ad, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk12_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${aciklama}</p></div>`;
  SAYFALAR['dersler/fizik/12'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 12', baslik: 'Vaporizadores',
    lede: 'El objetivo de un vaporizador es suministrar al paciente una concentración conocida y constante de vapor anestésico aunque cambien las condiciones. [[K6 s. 212]] [[K6 s. 219]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk12-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk12-buhar">
<h2>¿Qué presión genera el vapor sobre un líquido?</h2>
<p class="intro">Cuando el líquido y el vapor alcanzan el equilibrio en un recipiente cerrado, la presión parcial que genera el vapor se denomina <b>presión de vapor saturado</b> (PVS). [[K6 s. 212]]</p>
${sekil('denge', 'Con la botella abierta y cerrada', 'Se muestran esquemáticamente la superficie del líquido y el vapor sobre ella. [[K6 s. 211–212]]')}
<p>Al destapar una botella de vinagre, el líquido se mantiene a temperatura ambiente, pero su olor se difunde por el entorno. [[K6 s. 211]] Las moléculas del líquido tienen energías distintas y la temperatura refleja su promedio. [[K6 s. 212]] Las moléculas de la superficie con energía suficiente vencen los enlaces intermoleculares que las retienen en el líquido y pasan a la fase gaseosa. [[K6 s. 211–212]] Las moléculas de vinagre que se difunden por el aire estimulan los receptores olfativos. [[K6 s. 211]]</p>
<p>El <b>vapor</b> es la fase gaseosa de una sustancia por debajo de su temperatura crítica. [[K6 s. 211]] Por encima de la temperatura crítica, la sustancia permanece como gas por mucho que se aumente la presión. [[K6 s. 211]] Para el agua esta temperatura es 374 °C (647 K); por ello, el agua gaseosa por debajo de ella se denomina vapor de agua. [[K6 s. 211]]</p>
<p>En los pulmones, el aire está saturado de vapor de agua. [[K6 s. 211]] En un día frío, al espirar, el vapor se condensa con rapidez y la nube visible está formada por minúsculas gotas de agua líquida. [[K6 s. 211–212]] A nivel del mar, la presión atmosférica total que actúa sobre la superficie del líquido es 101,3 kPa, y el vapor sobre la superficie aporta solo una parte de ese total. [[K6 s. 212]] [[K6 s. 219]]</p>
<div class="note"><b>Distinga la presión del porcentaje.</b> La presión total sobre la superficie de un líquido no procede únicamente del vapor de ese líquido. [[K6 s. 212]] Por ejemplo, para valorar si el vapor del agente ha alcanzado el equilibrio en una cámara cerrada, la magnitud que importa es la contribución de las moléculas del agente a ese total. [[K6 s. 212–214]] Para expresar esa misma contribución como porcentaje de la mezcla, además hay que conocer la presión total. [[K6 s. 219]]</div>
</section>
<section class="wrap blk ders-sec" id="fk12-devre">
<h2>¿Dónde se incorpora el vapor al circuito respiratorio?</h2>
<p class="intro">Localice el punto por el que el gas fresco entra en el circuito respiratorio del paciente y observe si el vapor se incorpora al flujo antes o después de ese límite. [[K6 s. 212–213]]</p>
${sekil('konum', 'Colocación dentro y fuera del circuito', 'El orden depende de la entrada del gas fresco en el circuito respiratorio. [[K6 s. 212–213]]')}
<dl class="fk12-terimler">
<dt>Máscara de Schimmelbusch</dt><dd>En el primer ejemplo de vaporizador, un marco metálico sostenía el material absorbente. [[K6 s. 212]] El éter que se dejaba caer gota a gota sobre el material se evaporaba con facilidad por su elevada PVS a temperatura ambiente, y el paciente inhalaba ese vapor. [[K6 s. 212]] Cuando el paciente empezaba a moverse, el anestesista volvía a dejar caer gotas de éter desde la botella. [[K6 s. 212]]</dd>
<dt>Oxford Miniature Vaporizer (OMV)</dt><dd>El equivalente actual más próximo de esta máscara es el vaporizador de aspiración (draw-over) del equipo militar Tri-Service. [[K6 s. 212]] Es ligero y su resistencia interna es muy baja, por lo que puede colocarse directamente en el circuito respiratorio. [[K6 s. 212]] Si se cambia la escala del dial según el agente utilizado, el mismo aparato puede funcionar con distintos agentes volátiles. [[K6 s. 212]] Según el libro, el OMV es probablemente el único ejemplo de vaporizador dentro del circuito que sigue en uso. [[K6 s. 212]]</dd></dl>
<p>Al comparar los dos aparatos, determine primero el lugar de incorporación del vapor y después las condiciones que hacen pasar el gas por el aparato. [[K6 s. 212–214]] La baja resistencia del OMV permite su colocación dentro del circuito, mientras que esa colocación no es adecuada para el vaporizador plenum, de alta resistencia, que funciona con el gas fresco a presión de la máquina. [[K6 s. 212–214]]</p>
</section>
<section class="wrap blk ders-sec" id="fk12-plenum">
<h2>Las dos vías del gas en el vaporizador de derivación variable</h2>
<p class="intro">En el vaporizador plenum, una parte del gas fresco atraviesa la cámara que contiene el agente y el resto circula por la derivación. Ambos flujos se unen a la salida. [[K6 s. 213–214]]</p>
${sekil('kesit', 'Localice en el corte el canal de derivación y la mecha', 'El corte muestra las vías del flujo y la superficie de evaporación. [[K6 s. 213–215]]')}
${sekil('bolunme', 'Cambie la razón de división y observe la proporción en las dos ramas', 'Los porcentajes muestran el reparto del gas fresco a la entrada. Cambiando el tipo de cámara, observe cómo el gas pasa sobre las mechas húmedas o a través del líquido. [[K6 s. 213–214]]')}
${sekil('plenum3b', 'Siga el vapor en tres dimensiones desde la mecha hasta la salida', 'Gire la escena arrastrándola. Cambie el agente y la razón de división para comparar la proporción de vapor en la mezcla. [[K6 s. 213–214]] [[K6 s. 216–217]]')}
<p>La presión positiva de la máquina de anestesia hace pasar el gas portador por la cámara, y el agente volátil se incorpora a ese flujo de gas en forma de vapor. [[K6 s. 214]] El tipo plenum es fiable y razonablemente exacto, pero su elevada resistencia interna lo hace inadecuado para colocarlo dentro del circuito. [[K6 s. 213–214]]</p>
<div class="card"><h3>Lea la razón de división</h3><p><i>r</i> = <i>Q</i><sub>cámara</sub> / <i>Q</i><sub>derivación</sub>. [[K6 s. 214]] El numerador es el flujo de gas portador que entra en la cámara y el denominador, el flujo de gas que la evita. [[K6 s. 214]] Cuando ambos flujos se expresan en la misma unidad (L·min<sup>−1</sup>), la razón es adimensional. [[K6 s. 214]] [[K6 s. 217]]</p></div>
<details class="card"><summary>¿Cómo se interpreta el dial si pasa el mismo flujo por las dos ramas?</summary><p>En la figura, ajuste la razón de división a uno. [[K6 s. 214]] Como el flujo de la cámara es igual al de la derivación, la mitad del gas fresco que entra pasa por el agente y la otra mitad va directamente a la salida. [[K6 s. 213–214]] Este porcentaje describe el recorrido del gas portador; para hallar el porcentaje de agente a la salida hay que tener en cuenta también el vapor que se incorpora al gas en la cámara. [[K6 s. 213–214]]</p></details>
<p>La exactitud del ajuste depende de que la cámara mantenga la presión de vapor saturado mientras pasa el gas portador. [[K6 s. 214]] Con un flujo alto de gas portador, el vapor que se retira de la superficie debe reponerse rápidamente desde el depósito de líquido. [[K6 s. 214]]</p>
<ul><li><b>Cámara con mechas.</b> En el diseño habitual, las mechas absorben el agente y amplían la superficie húmeda en la que se produce la evaporación. [[K6 s. 214]]</li>
<li><b>Cámara de burbujeo.</b> En el diseño alternativo, el gas se introduce por debajo de la superficie del líquido y asciende en forma de burbujas. [[K6 s. 214]]</li></ul>
<div class="note"><b>Distinga la salida de la cámara de la salida al paciente.</b> La superficie que amplía la mecha ayuda a que el gas que atraviesa la cámara se sature de vapor del agente. [[K6 s. 214]] Para hallar la mezcla que llega al paciente hay que considerar, junto con el gas que sale de la cámara, el gas de la derivación, que pasa sin contacto alguno con el agente. [[K6 s. 213–214]]</div>
</section>
<section class="wrap blk ders-sec" id="fk12-boyle">
<h2>Ajuste manual en la botella de Boyle</h2>
<p class="intro">En la botella de Boyle, el primer tipo plenum, el anestesista movía el pistón para acercar el gas entrante a la superficie del líquido o alejarlo de ella. [[K6 s. 214]]</p>
${sekil('boyle', 'Siga el dispositivo desde el pistón hasta la superficie del líquido', 'La posición de la cubierta direccional se ajusta manualmente. [[K6 s. 214–215]]')}
<p>La botella desarrollada por Henry Boyle formaba parte de la máquina de Boyle, considerada habitualmente la primera máquina de anestesia. [[K6 s. 214]] La cubierta dirigía el gas sobre la superficie del anestésico líquido de la botella, y la razón de división dependía por completo del ajuste del pistón por el usuario. [[K6 s. 214]]</p>
<p>La pérdida de calor del líquido durante la evaporación era la principal debilidad de la botella frente a los cambios de temperatura. [[K6 s. 214–215]] Colocar la botella en un baño de agua tibia ayudaba a compensar esa pérdida de calor. [[K6 s. 214–215]] Vigilar el baño y reposicionar la cubierta para obtener la concentración deseada exigían ajustes frecuentes y una observación estrecha. [[K6 s. 215]]</p>
</section>
<section class="wrap blk ders-sec" id="fk12-isi">
<h2>Reservorio de calor y compensación de temperatura</h2>
<p class="intro">El reservorio de calor limita el enfriamiento del líquido que se evapora, y la compensación automática de temperatura ajusta cómo se divide el flujo cuando cambia la temperatura de la cámara. [[K6 s. 215–216]]</p>
${sekil('telafi', 'Tres mecanismos que responden al calentamiento', 'Aumente el calentamiento y observe el paso de gas entre la punta de la válvula y el asiento situado debajo. Los movimientos son esquemáticos. [[K6 s. 215–216]]')}
<p><b>Enfriamiento por evaporación.</b> Las moléculas que se separan más fácilmente de la superficie son las de mayor energía. [[K6 s. 215]] Cuando el gas portador las arrastra, disminuye la energía media de las moléculas que quedan en el líquido y, por tanto, baja su temperatura. [[K6 s. 215]] La energía necesaria para convertir en vapor una unidad de masa de líquido se denomina <b>calor latente de vaporización</b>. [[K6 s. 215]]</p>
<p><b>Reservorio de calor.</b> Un reservorio de calor sólido o líquido reduce las fluctuaciones de temperatura al transferir calor al fluido. [[K6 s. 215]] En el vaporizador se emplea para ello un material de elevada capacidad calorífica específica y buen conductor del calor. [[K6 s. 215]] La mayor parte del peso del aparato procede del reservorio de calor, y la carcasa metálica conduce calor del entorno al agente. [[K6 s. 215]]</p>
<p><b>Ajuste automático.</b> Si la división del flujo no cambia, el calentamiento de la cámara aumenta la PVS y la concentración de agente que llega al paciente. [[K6 s. 215]] Para compensarlo, el aparato reduce la proporción de gas que entra en la cámara calentada y aumenta la de la derivación. [[K6 s. 215]] El mecanismo más utilizado es la banda bimetálica. [[K6 s. 216]]</p>
<dl class="fk12-terimler"><dt>Varilla metálica</dt><dd>En el diseño más sencillo, al subir la temperatura la varilla se alarga y su extremo estrecha la entrada del gas portador. [[K6 s. 215]]</dd><dt>Fuelle lleno de líquido</dt><dd>En otro diseño se logra el mismo ajuste con un fuelle cuyo líquido interior se dilata al calentarse. [[K6 s. 215–216]]</dd><dt>Banda bimetálica</dt><dd>Los dos metales unidos tienen distintos coeficientes de dilatación térmica; por ello, el mismo cambio de temperatura modifica la curvatura de la banda. [[K6 s. 216]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk12-ayar">
<h2>Calibración de fábrica y verificación de la salida</h2>
<p class="intro">Como a igual temperatura los agentes alcanzan presiones de vapor saturado distintas, el vaporizador suele calibrarse para un único agente. [[K6 s. 216–217]]</p>
${sekil('ajan', 'Presión de vapor de 20 °C al punto de ebullición', 'Las curvas muestran que la PVS aumenta con la temperatura. La curva gruesa representa al agente seleccionado; los puntos rellenos marcan su PVS a 20 °C y su punto de ebullición normal. La forma de la curva es esquemática; los valores figuran en la tabla. [[K6 s. 215–217]]')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agente</th><th>PVS a 20 °C</th><th>Punto de ebullición</th></tr></thead><tbody>
<tr><td>Sevoflurano</td><td>21 kPa</td><td>58,6 °C [[K6 s. 216–217]]</td></tr>
<tr><td>Halotano</td><td>32 kPa</td><td>50,2 °C [[K6 s. 216–217]]</td></tr>
<tr><td>Isoflurano</td><td>33 kPa</td><td>48,5 °C [[K6 s. 216–217]]</td></tr>
<tr><td>Desflurano</td><td>88,5 kPa</td><td>22,8 °C [[K6 s. 216–217]]</td></tr></tbody></table></div>
${sekil('doygunluk', '¿Qué porcentaje del gas saturado de la cámara es vapor del agente?', 'Los dos extremos del deslizador son los valores mínimo y máximo de la tabla a 20 °C; los porcentajes de la recta se calculan para 101,3 kPa. [[K6 s. 216–217]] [[K6 s. 219]]')}
<div class="card"><h3>Tarjeta de cálculo · Sevoflurano en la cámara</h3><p>En una cámara que ha alcanzado el equilibrio a 20 °C, la presión parcial del sevoflurano es 21 kPa. [[K6 s. 212]] [[K6 s. 216–217]] Si la presión total es 101,3 kPa, el porcentaje de vapor en la cámara se calcula como 100 × 21 / 101,3 ≈ 20,7%. [[K6 s. 216–217]] [[K6 s. 219]] En este cálculo aún no se ha producido la unión con el gas de la derivación, y la mezcla suministrada al paciente está más diluida. [[K6 s. 213–214]]</p></div>
<details class="card"><summary>¿Puede administrarse desflurano con el mismo ajuste a la misma temperatura?</summary><p>Al pasar del sevoflurano al desflurano, la presión de vapor saturado que se forma sobre el líquido a 20 °C aumenta de 21 kPa a 88,5 kPa. [[K6 s. 216–217]] Aplicar a otro agente el ajuste de derivación determinado para un agente no proporciona la misma concentración de salida. [[K6 s. 213–216]] Además, el punto de ebullición del desflurano, cercano a la temperatura ambiente, exige un diseño especial de vaporizador. [[K6 s. 216–218]]</p></details>
<ul><li><b>Flujo bajo.</b> Cuando cambia el flujo de gas fresco, la concentración de salida a menudo no se comporta de forma lineal, sobre todo con flujos bajos. [[K6 s. 217]] La desviación es propia de cada aparato y era notable en los primeros modelos de la serie Tec con flujos de 1 L·min<sup>−1</sup> o inferiores. [[K6 s. 217]]</li>
<li><b>Flujo retrógrado.</b> La ventilación con presión positiva intermitente puede generar un flujo retrógrado en la cámara. [[K6 s. 217]] La válvula limitadora de flujo situada tras la salida del vaporizador suele evitar o limitar este efecto. [[K6 s. 217]]</li>
<li><b>Medición independiente.</b> El analizador de gases anestésicos por infrarrojos del circuito respiratorio del paciente mide en cada respiración la concentración de vapor inspirada. [[K6 s. 217]] El valor medido informa también sobre la profundidad de la anestesia administrada. [[K6 s. 217]]</li></ul>
<details class="card"><summary>Si el dial no cambia pero varía la medición inspiratoria, ¿qué investigaría?</summary><p>Primero, examine la relación del cambio con el flujo de gas fresco. [[K6 s. 217]] Sobre todo con flujo bajo, la magnitud de la desviación depende de las características propias del vaporizador. [[K6 s. 217]] Después, valore la relación del cambio con la ventilación con presión positiva intermitente y el efecto de la válvula situada tras el vaporizador sobre el flujo retrógrado. [[K6 s. 217]] Para determinar la concentración que llega al paciente, exprese por separado el ajuste del dial y el valor medido en cada inspiración en el circuito respiratorio. [[K6 s. 217]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk12-sunum">
<h2>Inyección directa y vaporizador de desflurano de doble circuito</h2>
<p class="intro">La inyección directa pulveriza el anestésico líquido en el gas fresco, mientras que el aparato de desflurano de doble circuito regula el flujo del vapor procedente de una cámara independiente. [[K6 s. 218–219]]</p>
${sekil('sunum', '¿Qué dispositivo incorpora el agente al flujo de gas?', 'El esquema muestra el flujo que se controla en cada diseño. [[K6 s. 218–219]]')}
<h3>Pulverización acorde con el flujo de gas</h3>
<p>En algunas máquinas de anestesia, el sistema funciona como la inyección de combustible de un automóvil. [[K6 s. 218]] Una válvula de estrangulación graduada regula el flujo de gas fresco de entrada y el agente se pulveriza a presión en ese flujo de gas. [[K6 s. 218]] El flujo de gas acciona la inyección. Al aumentar el flujo, aumenta también la cantidad de agente pulverizado y se mantiene constante la concentración suministrada. [[K6 s. 218]]</p>
<p>Este diseño evita los problemas derivados de la variación de la presión de vapor con la temperatura. [[K6 s. 218]] En algunos modelos, un microprocesador que recibe información de sensores de flujo y presión ajusta la boquilla variable de pulverización y controla la concentración. [[K6 s. 218]]</p>
<p>En este sistema, siga por separado el punto donde se regula el flujo de gas y el punto donde el anestésico se incorpora al sistema. [[K6 s. 218]] La válvula de estrangulación de la entrada regula el gas fresco; en un sistema con boquilla variable, el microprocesador controla la cantidad de agente pulverizado según el flujo y la presión que comunican los sensores. [[K6 s. 218]]</p>
<details class="card"><summary>Cuando cambia el flujo de gas, ¿qué dos mecanismos intentan conservar la concentración de salida?</summary><p>En el plenum, solo una parte del gas entra en la cámara donde está el agente líquido, y la salida resulta de la mezcla de ese flujo con el gas de la derivación. [[K6 s. 213–214]] En la inyección directa, en cambio, al aumentar el flujo de gas se incrementa también la cantidad de agente líquido pulverizado. [[K6 s. 218]] En el primer sistema, la magnitud que se vigila es la razón entre los flujos de la cámara y de la derivación; en el segundo, la tasa de pulverización, que varía con el flujo de gas. [[K6 s. 214]] [[K6 s. 218]]</p></details>
<h3>¿Por qué el desflurano requiere un circuito aparte?</h3>
<p>El desflurano es muy volátil y hierve a 22,8 °C. [[K6 s. 216–218]] En un día caluroso de verano, la temperatura ambiente puede bastar para hacer hervir el líquido y el paciente podría recibir una dosis perjudicial. [[K6 s. 218]]</p>
<ol><li><b>Preparar la cámara.</b> El desflurano se mantiene a 39 °C y a una presión de 200 kPa, que corresponde aproximadamente a dos atmósferas de presión. [[K6 s. 218]] El control de temperatura y los componentes eléctricos hacen el aparato más complejo que un vaporizador estándar y exigen un tiempo de calentamiento antes del uso. [[K6 s. 218]]</li>
<li><b>Medir la diferencia de presión.</b> El transductor compara la presión del gas fresco con la presión del vapor que sale del vaporizador. [[K6 s. 218]]</li>
<li><b>Ajustar el flujo de vapor.</b> La diferencia medida determina el ajuste de la válvula de corrección de presión y, con ello, el flujo de vapor que sale de la cámara. [[K6 s. 218]]</li></ol>
</section>
<section class="wrap blk ders-sec" id="fk12-atmosfer">
<h2>¿Cómo se lee el dial en altitud y en ambiente hiperbárico?</h2>
<p class="intro">A temperatura constante, la PVS no cambia, pero la misma presión parcial corresponde a un porcentaje mayor de la mezcla con presión atmosférica baja. [[K6 s. 219]]</p>
${sekil('basinc', '¿Cómo cambia el porcentaje con una presión parcial constante?', 'La curva muestra el valor relativo calculado respecto a la concentración a nivel del mar. [[K6 s. 219]]')}
<p>Al escalar el Everest, la presión atmosférica disminuye; en una cámara hiperbárica, aumenta. [[K6 s. 219]] Aunque el ajuste del dial se exprese en porcentaje, la magnitud clínicamente importante es la <b>presión parcial</b>, porque, según la ley de Fick, la difusión a través de una membrana depende de la diferencia de presión parcial entre ambos lados. [[K6 s. 219]]</p>
<p>En la relación concentración (%) = 100 × <i>p</i> / <i>P</i>, <i>p</i> es la presión parcial del vapor del agente y <i>P</i> la presión total del ambiente, ambas expresadas en kPa. [[K6 s. 219]] En un vaporizador basado en la PVS, con temperatura constante, el aparato suministra la misma presión parcial. [[K6 s. 219]] Por ello, el porcentaje que indica un dial calibrado para el nivel del mar no coincide con el porcentaje suministrado cuando la presión ambiente se desvía de 101,3 kPa. [[K6 s. 219]]</p>
<div class="card"><h3>El mismo dial en dos ambientes</h3><ul><li><b>En altitud</b>, el denominador disminuye y el porcentaje suministrado aumenta. [[K6 s. 219]]</li><li><b>En cámara hiperbárica</b>, el denominador aumenta y el porcentaje suministrado disminuye. [[K6 s. 219]]</li></ul><p>Una opción es hacer calibrar el vaporizador en fábrica para la presión atmosférica en la que va a funcionar. [[K6 s. 219]]</p></div>
<details class="card"><summary>Si el porcentaje aumenta en altitud, ¿ha aumentado también la presión que determina la difusión?</summary><p>Para determinar de qué magnitud procede el aumento del porcentaje, piense primero en la temperatura y después en la presión total. [[K6 s. 219]] En el sistema basado en la PVS que describe K6, si la temperatura no ha cambiado, la PVS en la cámara y la presión parcial del vapor suministrado al paciente se mantienen constantes. [[K6 s. 219]] El porcentaje medido aumenta porque la presión ambiente ha descendido, y este cambio por sí solo no basta para interpretar la difusión a través de la membrana. [[K6 s. 219]]</p></details>
<p><b>Lea la curva.</b> En ambos ejes la referencia es el valor a nivel del mar. [[K6 s. 219]] Cuando la presión ambiente se duplica respecto al nivel del mar, la fracción que la misma presión de vapor representa en el total se reduce a la mitad. [[K6 s. 219]] A la inversa, si la presión ambiente se reduce a la mitad, el porcentaje que proporciona la misma presión parcial se duplica. [[K6 s. 219]]</p>
</section>
<section class="wrap blk ders-sec" id="fk12-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación por separado y después abra la justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="fk12-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk12-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk12-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk12-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Medición clínica y equipo</span><p><b>Usted mantiene fijo el ajuste del dial de un vaporizador plenum. Si la cámara se calienta, ¿cómo mantiene estable el aparato la concentración de salida? ¿Cómo verifica la concentración que respira el paciente?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Muestre que el gas fresco se divide en las ramas de la cámara y de la derivación y que se reúne de nuevo a la salida. [[K6 s. 213–214]]</li>
<li>Explique cómo la mecha aumenta la superficie húmeda y cómo se mantiene la saturación en la cámara. [[K6 s. 214]]</li>
<li>El líquido se enfría al evaporarse; el reservorio de calor y la carcasa metálica, que conduce calor del entorno, limitan el cambio. [[K6 s. 215]]</li>
<li>Cuando el calentamiento eleva la PVS, el mecanismo automático reduce la proporción de gas que entra en la cámara. [[K6 s. 215]]</li>
<li>Mida la concentración inspirada respiración a respiración con un analizador de infrarrojos en el circuito respiratorio del paciente. [[K6 s. 217]]</li></ol>
<p class="note"><b>Dibuje.</b> Marque la división de la entrada, la cámara con mechas, la derivación y la unión a la salida. [[K6 s. 213–214]] Indique con una flecha qué rama recibe más gas durante el calentamiento. [[K6 s. 215]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué componente limita el flujo retrógrado en la ventilación con presión positiva intermitente?</li><li>¿Cómo distingue, en altitud, entre porcentaje y presión parcial?</li><li>En el aparato de desflurano de doble circuito, ¿qué mide el transductor y qué válvula controla?</li></ul></section>
<section class="wrap blk ders-sec" id="fk12-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La temperatura del agente determina la PVS, y la PVS determina el vapor que puede incorporarse al gas portador saturado en la cámara. [[K6 s. 214–216]]</li>
<li>La rama de derivación diluye a la salida el gas enriquecido con el vapor procedente de la cámara. [[K6 s. 213–214]]</li>
<li>El reservorio de calor limita el enfriamiento, y el elemento de compensación de temperatura más utilizado es la banda bimetálica. [[K6 s. 215–216]]</li>
<li>En la inyección, la pulverización aumenta con el flujo de gas; en el aparato de desflurano de doble circuito, el vapor se suministra desde una cámara a 39 °C y 200 kPa. [[K6 s. 218–220]]</li>
<li>En un aparato basado en la PVS, cuando cambia la presión ambiente, la misma presión parcial corresponde a un porcentaje distinto. [[K6 s. 219]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="12"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/11b">← Analizador paramagnético de oxígeno, celdas electroquímicas y electrodos de gases sanguíneos</a><a href="#/dersler/fizik/13">Siguiente: Fuentes de gases medicinales: cilindros, sistema central, vacío y riesgo de combustión →</a></nav>
</section>`,
  };
})();
