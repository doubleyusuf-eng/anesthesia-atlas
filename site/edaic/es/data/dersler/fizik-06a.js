VERI.sorular = VERI.sorular || {};
(() => {
  const kagit = 'Paper A · Física · Medición de la presión';
  VERI.sorular['fk06a-1'] = {
    no: 1, kagit, kok: 'Referencia y unidades en la medición de la presión', kaynak: '[[K6 s. 97–103]]',
    onermeler: [
      { t: 'Una presión manométrica negativa indica que la presión absoluta también es negativa.', d: false, n: 'La presión medida puede estar por debajo de la referencia elegida, pero el límite inferior de la presión absoluta es el vacío. [[K6 s. 97]]' },
      { t: 'Con una atmósfera de 760 mmHg a nivel del mar, una presión manométrica sistólica de 120 mmHg equivale a 880 mmHg en la escala absoluta.', d: true, n: 'A la lectura manométrica se le suma la presión de referencia. [[K6 s. 98]]' },
      { t: 'Un bar y una atmósfera equivalen al mismo valor en kPa.', d: false, n: 'Un bar son 100 kPa, mientras que una atmósfera son 101,3 kPa. [[K6 s. 98]]' },
      { t: 'En un barómetro lleno de agua, la columna que equilibra la presión atmosférica estándar mide aproximadamente 10,3 m de altura.', d: true, n: 'Como la densidad del agua es 1000 kg/m³, se necesita una columna larga para equilibrar esta presión. [[K6 s. 103]]' },
      { t: 'En un manómetro, la misma diferencia de presión produce una diferencia de altura mayor en un líquido más denso.', d: false, n: 'A igual presión, cuanto más denso es el líquido, menor es la diferencia vertical entre las columnas. [[K6 s. 100–101]]' },
    ],
  };
  VERI.sorular['fk06a-2'] = {
    no: 2, kagit, kok: 'Válvulas de diafragma y suministro de gas', kaynak: '[[K6 s. 105–109]]',
    onermeler: [
      { t: 'Bajar el muelle de una válvula APL con el tornillo aumenta su presión de apertura.', d: true, n: 'Se necesita una presión mayor para que el diafragma se eleve lo suficiente como para permitir la salida del gas. [[K6 s. 105]]' },
      { t: 'Para cambiar la presión de apertura de una válvula de alivio fija, se cambia la válvula.', d: true, n: 'En este diseño, la presión de alivio viene determinada por la construcción de la válvula. [[K6 s. 106]]' },
      { t: 'El regulador de presión ajusta la presión de salida liberando el exceso de gas al ambiente.', d: false, n: 'En el regulador, el pistón modifica la abertura de entrada y conserva el gas en el sistema. [[K6 s. 107]]' },
      { t: 'El sistema de Entonox dispone de una válvula de seguridad, además de la válvula reductora y la válvula a demanda.', d: true, n: 'La tercera válvula libera la presión en caso de fallo. [[K6 s. 109]]' },
      { t: 'La presión de salida de un limitador de flujo simple es independiente de las fluctuaciones de la presión de entrada.', d: false, n: 'La caída de presión que produce un estrechamiento fijo depende de la estabilidad de la presión de suministro. [[K6 s. 108]]' },
    ],
  };
  VERI.sorular['fk06a-3'] = {
    no: 3, kagit, kok: 'Efecto sifón y seguridad de la infusión', kaynak: '[[K6 s. 110–111]]',
    onermeler: [
      { t: 'Cuando las superficies del líquido en los dos recipientes están en equilibrio al mismo nivel, el sifón mantiene un flujo neto.', d: false, n: 'En el equilibrio el flujo se detiene; si hay una diferencia de cota entre las superficies, el líquido pasa al recipiente inferior. [[K6 s. 110]]' },
      { t: 'En un frasco rígido sin entrada de aire, la infusión puede detenerse por sí sola.', d: true, n: 'A medida que el frasco se vacía, la presión interna desciende y, al equilibrarse con la presión venosa, cesa el flujo del fármaco. [[K6 s. 110]]' },
      { t: 'En una jeringa situada por encima del nivel del paciente, un émbolo flojo puede desplazarse por la carga hidrostática.', d: true, n: 'El peso de la columna de líquido puede vencer la fricción entre el émbolo y el cuerpo de la jeringa. [[K6 s. 111]]' },
      { t: 'En una bomba volumétrica, la posición segura por defecto es la oclusión del equipo por compresión.', d: true, n: 'Ocluir el equipo impide el flujo libre por gravedad. [[K6 s. 111]]' },
      { t: 'La válvula unidireccional se utiliza para evitar el reflujo.', d: true, n: 'La válvula antisifón reduce el riesgo de flujo libre, mientras que la válvula unidireccional pretende evitar el flujo en sentido inverso. [[K6 s. 111]]' },
    ],
  };

  const nav = [
    ['referans', 'Referencia y unidades'], ['manometre', 'Manómetro'], ['barometre', 'Barómetro'],
    ['bourdon', 'Manómetro de Bourdon'], ['tahliye', 'Válvula de alivio'], ['regulator', 'Regulador'],
    ['sifon', 'Sifón e infusión'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  const altyazi = {
    referans: 'Cuando la recta corta la línea discontinua, la presión manométrica es cero y la presión absoluta es igual a la presión atmosférica. [[K6 s. 97–98]]',
    manometre3b: 'Gire la escena arrastrándola. Lea la diferencia vertical entre las superficies del líquido en las dos ramas. [[K6 s. 99–100]]',
    bourdon3b: 'Gire la escena arrastrándola. En el corte, el enderezamiento del tubo y la desviación de la aguja están ampliadas de forma esquemática. [[K6 s. 101–102]]',
    manometre: 'Compare las dos superficies del líquido: al aumentar la presión del gas de muestra, una superficie desciende mientras la otra asciende, y la diferencia vertical entre ambas crece. [[K6 s. 99–100]]',
    barometre: 'En los dos dibujos la presión en el depósito es la misma; lo único que cambia es la densidad del líquido que la equilibra y, en consecuencia, la altura de columna necesaria. [[K6 s. 102–103]]',
    bourdon: 'Distinga el extremo del tubo conectado a la entrada de presión del extremo cerrado, que transmite su movimiento a la aguja. [[K6 s. 101–102]]',
    apl: 'Siga por orden el tornillo, el muelle y el diafragma; después, localice el camino por el que puede salir el gas cuando el diafragma se eleva. [[K6 s. 105–106]]',
    alan: 'Para que la válvula se abra en cada punto de la curva se aplica la misma fuerza; cambie la relación de áreas y lea la presión correspondiente a esa fuerza. [[K6 s. 108–109]]',
    regulator: 'El gas que llega del lado de suministro debe pasar primero por la estrecha abertura controlada por el pistón para alcanzar el lado del paciente. [[K6 s. 107]]',
    piston: 'Compare en dos posiciones cómo se transmite el cambio de presión en el extremo del paciente, a través del diafragma y el pistón, hasta la abertura de suministro. [[K6 s. 107]]',
    sifon: 'Cuando la superficie del líquido en el recipiente inferior asciende y se equilibra al mismo nivel que la del recipiente superior, el flujo entre ambos recipientes se detiene. [[K6 s. 110]]',
    infuzyon: 'Piense primero en la presión dentro del frasco y determine después qué contenido puede avanzar hacia el paciente a lo largo del equipo de infusión. [[K6 s. 110–111]]',
  };
  const sekil = (id, ad) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="fk06a_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${altyazi[id]}</p></div>`;
  SAYFALAR['dersler/fizik/06a'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 6 · Lección 06a',
    baslik: 'Presión absoluta y relativa, manómetros, válvulas de presión y efecto sifón',
    lede: 'Para interpretar un valor de presión, primero hay que saber dónde se ha elegido el cero. [[K6 s. 97–98]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad]) => `<button type="button" data-scroll="fk06a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk06a-referans">
<h2>Una presión, dos ceros distintos</h2>
<p class="intro">Mientras se mueven en todas direcciones, las moléculas de un gas chocan entre sí y contra la pared del recipiente. [[K6 s. 96]] La fuerza transmitida por estos choques por unidad de superficie de la pared constituye la presión del gas. [[K6 s. 96–97]]</p>
${sekil('referans', 'Lea la presión sistólica en dos escalas')}
<ul><li><b>Presión absoluta.</b> Su punto cero es el vacío total, en el que no hay ninguna molécula que pueda chocar contra la pared. [[K6 s. 97]] Por eso la presión absoluta no puede tomar valores negativos. [[K6 s. 97]] Conseguir un vacío total es muy difícil: incluso en el espacio profundo hay una o dos moléculas de gas por metro cúbico. [[K6 s. 97]]</li>
<li><b>Presión relativa (presión manométrica).</b> Se elige una referencia como cero de la escala y, si la presión medida está por debajo de ese nivel, la lectura es negativa. [[K6 s. 97]] En la clínica se usa casi siempre la presión relativa y la referencia suele ser la atmósfera. [[K6 s. 98]]</li>
<li><b>Presión atmosférica (presión barométrica).</b> Se origina por el peso de la columna de aire que tenemos encima y varía con las condiciones meteorológicas. [[K6 s. 97]] Al subir a una montaña, la masa de aire que queda por encima disminuye y la presión desciende. [[K6 s. 97]]</li></ul>
<div class="note"><b>Oxigenación en la cabina de un avión</b><p>Cuando un avión de pasajeros asciende a unos 11 000 m, la presión parcial de oxígeno exterior no basta para oxigenar adecuadamente la sangre de los capilares pulmonares. [[K6 s. 97]] Para limitar la carga sobre el fuselaje, la presión de la cabina se lleva a aproximadamente tres cuartas partes de la presión a nivel del mar. [[K6 s. 97]] Los pacientes respiratorios crónicos graves, cuya oxigenación a nivel del mar apenas es suficiente, pueden necesitar oxígeno suplementario durante el vuelo. [[K6 s. 97]]</p></div>
<h3>Cálculo · Expresar la misma presión sistólica en dos escalas</h3>
<div class="card"><p>Supongamos una presión atmosférica de 760 mmHg a nivel del mar y una presión arterial sistólica medida de 120 mmHg. [[K6 s. 98]] Los 120 mmHg que se indican en la práctica clínica expresan cuánto supera la presión sistólica a la atmosférica. [[K6 s. 98]] En una escala que parte del vacío, contamos primero los 760 mmHg de la atmósfera y luego esta diferencia: <b>760 + 120 = 880 mmHg</b>. [[K6 s. 98]]</p>
<p>En la figura, baje la presión absoluta hasta 760 mmHg: aunque el manómetro marque cero, en el punto de medición sigue existiendo la presión atmosférica. [[K6 s. 97–98]] Si baja un poco más la presión absoluta, solo cambia el signo de la lectura manométrica. [[K6 s. 97]]</p></div>
<h3>Unidades en la escala clínica</h3>
<p>La unidad SI de presión es el pascal (Pa); en la práctica suele resultar más útil el kilopascal (1 kPa = 1000 Pa). [[K6 s. 98]] A nivel del mar, la presión atmosférica es 101,3 kPa = 760 mmHg = 1033 cmH₂O = 1 atm. [[K6 s. 98]]</p>
<table class="fk06a-birim"><thead><tr><th>Unidad</th><th>¿A cuántos kPa equivale 1 unidad?</th><th>Ejemplo de uso</th></tr></thead><tbody>
${[
  ['Kilopascal (kPa)','1','Presión parcial de gases'],['Milímetro de mercurio (mmHg)','0,1333','Presión arterial'],
  ['Atmósfera (atm)','101,3','Botella de buceo'],['Bar (bar)','100','Botella de gas'],['Milibar (mbar)','0,1','Meteorología'],
  ['Centímetro de agua (cmH₂O)','0,09807','Presión de la vía aérea'],['Libra por pulgada cuadrada (psi)','6,895','Presión de los neumáticos'],
].map(([ad,kpa,ornek]) => `<tr><th scope="row">${ad}</th><td>${kpa}</td><td>${ornek} [[K6 s. 98]]</td></tr>`).join('')}
</tbody></table>
<details><summary>En la conversión, ¿hay que multiplicar o dividir?</summary>
<p>La columna central de la tabla da el equivalente en kPa de cada unidad. [[K6 s. 98]] Por ejemplo, para convertir a kPa una medida en mmHg, se multiplica el valor leído por 0,1333. [[K6 s. 98]] En sentido inverso, cuando se busca a cuántos cmH₂O equivale un valor en kPa, se divide por el equivalente en kPa de un cmH₂O. [[K6 s. 98]]</p>
<p>Para comprobar el orden de magnitud del resultado, compare las dos unidades: como el cmH₂O es menor que el kPa, la misma presión expresada en cmH₂O da un número mayor. [[K6 s. 98]] Aunque el bar y la atmósfera sean cercanos, interpretar el valor en bar de una botella de gas como si estuviera en atmósferas no da la misma conversión. [[K6 s. 98]]</p></details>
<div class="card"><h3>Cálculo · Presión venosa central</h3><p>El transductor indica una presión venosa central (PVC) de 0,4 kPa. [[K6 s. 98]] Como un cmH₂O son 0,09807 kPa, 1 kPa equivale a unos 10,2 cmH₂O. [[K6 s. 98]] PVC = 0,4 × 10,2 = 4,08 cmH₂O; el resultado redondeado es <b>4,1 cmH₂O</b>. [[K6 s. 98–99]] Que la PVC se exprese con frecuencia en esta unidad se debe a que, antes de los transductores, la medición se hacía con un manómetro lleno de suero fisiológico. [[K6 s. 99]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk06a-manometre">
<h2>La diferencia entre las dos superficies en el manómetro</h2>
<p class="intro">El manómetro mide la presión de un gas por el desplazamiento vertical del líquido en un tubo. [[K6 s. 99]]</p>
${sekil('manometre', 'Cambie la diferencia de presión en el tubo en U')}
${sekil('manometre3b','Las dos ramas del tubo en U · 3D')}
<p>Sobre una rama de un tubo de vidrio en forma de U, parcialmente lleno de líquido, actúa el gas de muestra y sobre la otra, el gas de referencia. [[K6 s. 99]] La rama de referencia suele estar abierta a la atmósfera, de modo que el valor leído es la presión manométrica respecto a la atmósfera. [[K6 s. 99]] La diferencia de altura entre las columnas es directamente proporcional a la diferencia de presión. [[K6 s. 99]] Si se conocen la presión de referencia y la densidad del líquido, la presión del gas de muestra puede calcularse a partir de la diferencia de altura entre las dos superficies. [[K6 s. 99–100]]</p>
<details><summary>En el tubo en U, ¿qué altura debo leer?</summary>
<ol><li>Imagine primero los dos gases a la misma presión: las superficies del líquido en las dos ramas están al mismo nivel. [[K6 s. 99–100]]</li>
<li>Al aumentar la presión del gas de muestra, la superficie de este lado desciende y la de la rama abierta asciende. [[K6 s. 99–100]] Si solo se mide el desplazamiento de una superficie respecto a su posición inicial, se subestima la diferencia de altura entre ambas ramas. [[K6 s. 99–100]]</li>
<li>En la situación final, trace una línea horizontal por cada una de las dos superficies y lea la distancia vertical entre ellas. [[K6 s. 99–100]] La diferencia medida da la presión que el gas de muestra añade a la de referencia. [[K6 s. 99–100]]</li></ol></details>
<div class="note"><b>De la presión de un gas a la presión venosa central</b><p>En la comparación con el tubo en U, la magnitud buscada es cuánto supera la presión del gas de muestra a la del gas de referencia. [[K6 s. 99–100]] En el manómetro de presión venosa central, la magnitud leída también es la altura de una columna de líquido. [[K6 s. 99–101]] Que la medición se haga con un transductor electrónico en lugar de con líquido no cambia que la misma presión pueda expresarse como altura de columna. [[K6 s. 98–99]]</p></div>
<h3>Del peso de la columna a la presión</h3>
<ol><li>La presión <i>P</i> (Pa) se obtiene dividiendo la fuerza <i>F</i> (N) entre el área de la sección <i>A</i> (m²): <i>P</i> = <i>F</i>/<i>A</i>. [[K6 s. 100]]</li>
<li>La fuerza en este caso es el peso del líquido: <i>F</i> = <i>m</i>·<i>g</i>, donde <i>m</i> es la masa (kg) y <i>g</i>, la aceleración de la gravedad (m/s²). [[K6 s. 100]]</li>
<li>La densidad <i>ρ</i> (kg/m³) es la masa por unidad de volumen. [[K6 s. 103]] El volumen de una columna vertical es <i>V</i> = <i>A</i>·<i>h</i> (m³) y su masa, <i>m</i> = <i>ρ</i>·<i>A</i>·<i>h</i>. [[K6 s. 100]]</li>
<li>Al simplificar el área, queda la presión hidrostática <b><i>ΔP</i> = <i>ρ</i>·<i>g</i>·<i>h</i></b>, donde <i>h</i> es la diferencia vertical entre las dos superficies (m). [[K6 s. 99–100]] Ni la longitud del recorrido del tubo ni su área de sección determinan la presión. [[K6 s. 104]]</li></ol>
<p>Con un líquido de baja densidad, la misma diferencia de presión produce un desplazamiento mayor y la lectura puede hacerse con mayor precisión. [[K6 s. 100–101]] Si se usa un líquido denso, basta un manómetro más corto. [[K6 s. 101]] El manómetro se emplea con más frecuencia para medir la PVC. [[K6 s. 101]]</p>
<details><summary>¿Por qué el efecto de la anchura del tubo es distinto del de la anchura del émbolo?</summary>
<p>Cuando aumenta la sección de la columna de líquido, a la misma altura hay más líquido y el peso que actúa sobre la base aumenta en la misma proporción que el área de la sección. [[K6 s. 100]] Al dividir la fuerza entre el área, estos dos cambios se compensan. [[K6 s. 100]]</p>
<p>En la comparación de jeringas, en cambio, la condición de partida es que la fuerza aplicada a los dos émbolos es la misma. [[K6 s. 104]] Esta vez, al aumentar el área, la fuerza no aumenta y la fuerza por unidad de área disminuye. [[K6 s. 104–105]] En lugar de calcular directamente una relación de presiones a partir de los volúmenes impresos en las jeringas, hay que comparar las áreas de sección de los émbolos. [[K6 s. 104–105]]</p></details>
<div class="card"><h3>Cálculo · La misma fuerza en dos jeringas</h3><p>Apliquemos la misma fuerza a los émbolos de jeringas de 2 mL y de 50 mL. [[K6 s. 104]] Como <i>F</i> = <i>P</i>·<i>A</i>, resulta <i>P</i><sub>2</sub>·<i>A</i><sub>2</sub> = <i>P</i><sub>50</sub>·<i>A</i><sub>50</sub>, donde los subíndices indican el volumen de la jeringa. [[K6 s. 104–105]] Como la relación de presiones es <i>P</i><sub>2</sub>/<i>P</i><sub>50</sub> = <i>A</i><sub>50</sub>/<i>A</i><sub>2</sub>, la <b>jeringa de 2 mL</b>, de menor sección, genera una presión más alta. [[K6 s. 104–105]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk06a-barometre"><h2>En el barómetro, la referencia es el vacío</h2>
<p class="intro">El barómetro clásico es un manómetro especial que da la presión atmosférica en la escala absoluta. [[K6 s. 102]]</p>
${sekil('barometre', 'Equilibre la misma presión atmosférica con agua y con mercurio')}
<p>En un tubo cerrado por el extremo superior, lleno de líquido y sumergido por su boca en un depósito, el líquido es atraído hacia abajo por la gravedad y se forma un vacío en la parte alta. [[K6 s. 102]] La presión atmosférica que actúa sobre el líquido del depósito abierto equilibra la presión hidrostática de la columna del tubo. [[K6 s. 102–103]] Por eso, para un mismo líquido, la presión atmosférica es directamente proporcional a la altura vertical. [[K6 s. 102–103]]</p>
<details><summary>Observe por separado el depósito y el extremo cerrado del tubo</summary>
<p>En la superficie libre del depósito abierto actúa la presión del aire exterior. [[K6 s. 102]] En la superficie superior de la columna dentro del tubo, en cambio, la referencia es el vacío. [[K6 s. 102]] Medir la diferencia de altura entre estas dos superficies significa medir la presión de la atmósfera respecto al vacío. [[K6 s. 102–103]]</p>
<p>Al cambiar el líquido, la presión exterior de la figura permanece igual. [[K6 s. 103]] Con agua, que tiene menor densidad, se necesita una columna más alta para equilibrar esta presión. [[K6 s. 102–103]] En la comparación, el nivel de partida es la superficie del líquido en el depósito; la parte del tubo sumergida en el depósito no se suma a la altura. [[K6 s. 102–104]]</p></details>
<div class="card"><h3>Cálculo · Agua en lugar de mercurio</h3><p>La presión atmosférica estándar equilibra una columna de 760 mm de mercurio y equivale a 101,3 kPa = 101 300 Pa. [[K6 s. 103]] Como la densidad del agua es 1 g/cm³ = 1000 kg/m³, resulta <i>h</i> = <i>P</i>/(<i>ρ</i>·<i>g</i>) = 101 300/(1000·<i>g</i>) ≈ <b>10,3 m</b>. [[K6 s. 103]] A esta altura, un barómetro de agua no es práctico, mientras que la alta densidad del mercurio permite un dispositivo de tamaño manejable. [[K6 s. 102–103]]</p></div><details><summary>¿Cómo se simplifican las unidades en el cálculo de la columna de agua?</summary>
<p>Despeje primero la incógnita: el producto de la densidad por la aceleración de la gravedad da la presión por unidad de altura de la columna. [[K6 s. 100–103]] Por eso, para obtener la altura buscada hay que dividir la presión atmosférica entre este producto. [[K6 s. 103]]</p>
<p>Si escribe la presión en pascales, la densidad en kg/m³ y la aceleración de la gravedad en m/s², la altura resulta en metros. [[K6 s. 100–103]] Introducir el valor 760, expresado en milímetros de mercurio, como si estuviera en pascales, supondría usar la misma presión en dos unidades distintas. [[K6 s. 103]] Al comparar los resultados de los dispositivos de mercurio y de agua, compruebe que la presión medida es la misma y que lo que difiere es la altura de las columnas. [[K6 s. 102–103]]</p></details></section>
<section class="wrap blk ders-sec" id="fk06a-bourdon"><h2>En el manómetro de Bourdon, ¿cómo se transmite la presión a la aguja?</h2>
<p class="intro">El manómetro, que toma su nombre del industrial francés Eugène Bourdon, compara la presión interna de un tubo flexible hueco en forma de C con la presión externa. [[K6 s. 101]]</p>
${sekil('bourdon','De la entrada de gas a la aguja')}
${sekil('bourdon3b','Transmisión del movimiento del tubo en C a la aguja · 3D')}
<p>Cuando la presión interna aumenta, el extremo cerrado se desplaza hacia fuera. [[K6 s. 101]] El movimiento de expansión o contracción del tubo se transmite a la aguja y la presión relativa se lee en una esfera calibrada. [[K6 s. 101–102]]</p>
<details><summary>¿Cuál es la referencia de la presión que se lee en la esfera?</summary>
<p>Un extremo del tubo está abierto a la presión que se va a medir, mientras que el extremo cerrado puede moverse libremente. [[K6 s. 101]] La tendencia del gas interior a enderezar el tubo depende de la presión exterior. [[K6 s. 101]] La presión relativa que en el manómetro se lee por la diferencia entre dos superficies de líquido se convierte aquí en un movimiento mecánico y, después, en la posición de la aguja. [[K6 s. 99–102]]</p></details>
<div class="note plain"><b>Nota del Atlas.</b> El libro explica con la ley de Boyle el aumento del volumen del tubo con la presión. [[K6 s. 101]] En realidad, según la ley de Boyle, a temperatura constante la presión y el volumen de una cantidad fija de gas son inversamente proporcionales, mientras que el enderezamiento del tubo de Bourdon es una deformación elástica. [[K6 s. 101]]</div></section>
<section class="wrap blk ders-sec" id="fk06a-tahliye"><h2>Liberar la presión</h2>
<p class="intro">La válvula de seguridad deja salir el gas o el líquido cuando se alcanza una presión determinada y vuelve a cerrarse cuando la presión retorna al rango normal. [[K6 s. 105]] En la mayoría de los diseños, un diafragma transmite la fuerza que comprime el muelle. [[K6 s. 105–106]]</p>
${sekil('apl','Corte de la válvula limitadora de presión ajustable (APL)')}
<ul><li><b>Ajuste con el tornillo.</b> El tornillo superior sube o baja el muelle y el diafragma. [[K6 s. 105]] Cuando el muelle se baja, debe comprimirse más para alcanzar la posición en la que el gas puede salir, por lo que la presión de apertura aumenta. [[K6 s. 105]]</li>
<li><b>Vía de alivio.</b> Cuando la presión eleva el diafragma lo suficiente, el gas sale al ambiente. [[K6 s. 105]] Esta válvula antirretorno es sencilla, barata y adaptable a distintos usos, pero el gas liberado se pierde. [[K6 s. 105]]</li>
<li><b>Válvula de alivio fija.</b> Puede utilizarse en dispositivos que proporcionan soporte no invasivo con presión positiva. [[K6 s. 106]] Si se necesita una presión de alivio distinta, se coloca otra válvula. [[K6 s. 106]]</li></ul>
<h3>¿La fuerza del muelle o el área del diafragma?</h3>
<p>Según la ley de Hooke, la fuerza restauradora del muelle es <i>F</i><sub>muelle</sub> = −<i>k</i>·<i>x</i> (N), donde <i>k</i> es la constante del muelle (N/m) y <i>x</i> es el desplazamiento del muelle junto con el diafragma (m). [[K6 s. 106]] El signo negativo indica que la fuerza del muelle se opone al desplazamiento producido por la presión. [[K6 s. 106]] En valor absoluto, <i>P</i>·<i>A</i> = <i>k</i>·|<i>x</i>|, de modo que |<i>x</i>| = <i>P</i>·<i>A</i>/<i>k</i>. [[K6 s. 106]]</p>
${sekil('alan','Presión de apertura con el mismo muelle')}
<details><summary>Diferencia entre girar el tornillo de ajuste y agrandar el diafragma</summary>
<p>En la válvula APL, el área del diafragma permanece igual y el tornillo modifica cuánto debe comprimirse el muelle para que el gas pueda escapar. [[K6 s. 105–106]] Vencer una fuerza de muelle mayor sobre la misma área requiere una presión mayor. [[K6 s. 105–106]]</p>
<p>En el gráfico, en cambio, sin tocar el tornillo de ajuste, se comparan dos diseños de diafragma con el mismo muelle. [[K6 s. 108–109]] Desplace el control deslizante hacia la derecha: en un diafragma más ancho, la misma presión corresponde a una fuerza mayor. [[K6 s. 106–109]] Por tanto, la fuerza de apertura que requiere el muelle se alcanza a una presión más baja. [[K6 s. 108–109]]</p></details>
<div class="card"><h3>Cálculo · Agrandar el diafragma de una válvula CPAP</h3><p>Una válvula de 10 cmH₂O se abre cuando la presión aplicada alcanza este valor o lo supera. [[K6 s. 108]] Si el área del diafragma se duplica sin cambiar el muelle, la fuerza de apertura necesaria sigue siendo la misma. [[K6 s. 108]] Resulta <i>P</i><sub>nueva</sub> = <i>P</i><sub>antigua</sub>·<i>A</i><sub>antigua</sub>/<i>A</i><sub>nueva</sub> = 10/2 = <b>5 cmH₂O</b>. [[K6 s. 108–109]]</p></div></section>
<section class="wrap blk ders-sec" id="fk06a-regulator"><h2>Regular la presión de salida</h2>
<p class="intro">La válvula reductora de presión recibe gas de una fuente de alta presión, como una botella de gas, y lo conduce a una salida, como una mascarilla facial, a una presión mucho menor. [[K6 s. 106–107]]</p>
${sekil('regulator','Entrada de suministro, pistón y cámara de salida en el regulador')}
<p>El regulador se desarrolló a partir de la válvula de alivio ajustable e interrumpe automáticamente la entrada de gas o líquido cuando se alcanza una presión determinada. [[K6 s. 106–107]] La cámara de salida está debajo del diafragma con muelle, y el diafragma está unido al pistón inferior. [[K6 s. 107]]</p>
<ol><li><b>Cuando la presión de salida desciende</b>, el gas de suministro entra en la cámara por la abertura controlada por el pistón. [[K6 s. 107]]</li><li><b>Al alcanzar la presión de ajuste</b>, el gas presiona el diafragma desde abajo, el diafragma tira del pistón hacia arriba y la entrada se estrecha. [[K6 s. 107]] La resistencia que la pequeña abertura opone al flujo produce una caída de presión notable. [[K6 s. 107]]</li><li><b>Durante el uso</b>, el pistón se mueve arriba y abajo con los cambios de presión en el extremo del paciente y mantiene constante la presión de salida. [[K6 s. 107]] El regulador ajusta el suministro sin liberar el gas al ambiente. [[K6 s. 107]]</li></ol>
${sekil('piston','Siga el cambio en el extremo del paciente hasta el pistón')}
<details><summary>Distinga las válvulas siguiendo hacia dónde va el gas</summary>
<p>En la válvula de alivio, cuando sube la presión de entrada la salida se abre, el exceso de gas sale del sistema y la válvula se cierra al volver a la presión normal. [[K6 s. 105]] En el regulador, en cambio, la retroalimentación procede de la presión de la cámara que suministra gas al paciente. [[K6 s. 107]] A medida que la cámara se llena, el pistón reduce el paso del lado de suministro y así se limita el gas que entra desde la fuente de alta presión. [[K6 s. 107]]</p>
<p>En el limitador de flujo, lo que reduce la presión también es un estrechamiento, pero no hay un pistón móvil que ajuste la abertura según el cambio en el extremo del paciente. [[K6 s. 107–108]] Por eso, la suposición de una presión de línea constante es importante para explicar cómo funciona el limitador. [[K6 s. 108]]</p></details>
<div class="cols"><div class="card"><h3>Suministro por botella y por red de distribución</h3><p>El regulador de la botella mantiene la presión en 400 kPa o menos. [[K6 s. 107]] Así ayuda a evitar daños en el equipo, un posible barotrauma y la variabilidad en el funcionamiento del ventilador. [[K6 s. 107]]</p></div>
<div class="card"><h3>Limitador de flujo</h3><p>Un simple estrechamiento del tubo reduce la presión al oponer resistencia al flujo de gas o líquido. [[K6 s. 108]] Como depende de que la presión de entrada se mantenga estable, es sensible a las fluctuaciones y no permite una regulación precisa. [[K6 s. 108]] Suele colocarse entre la línea de suministro de gas y la máquina de anestesia y reduce la presión de suministro de 400 kPa al rango de 100–200 kPa. [[K6 s. 108]]</p></div></div>
<details><summary>Compare los tres dispositivos según qué se controla en la salida</summary>
<ul><li><b>En la válvula APL</b>, la cuestión es a qué presión empieza a escapar el gas. [[K6 s. 105]] El umbral elegido con el tornillo corresponde a la presión suficiente para que el diafragma abra la vía de salida. [[K6 s. 105–106]]</li>
<li><b>En el regulador de la botella</b>, lo que se busca es suministrar gas al lado del paciente a una presión estable y mucho más baja que la de la fuente. [[K6 s. 107]] El estrechamiento de la entrada cuando la presión de la cámara de salida alcanza el nivel de ajuste forma parte de esta función. [[K6 s. 107]]</li>
<li><b>En el limitador de línea</b>, la caída de presión se produce al pasar por un estrechamiento fijo. [[K6 s. 108]] Si la presión de línea fluctúa, resulta difícil estimar el valor de salida solo por el hecho de que haya un estrechamiento. [[K6 s. 108]]</li></ul></details>
<h3>Las dos etapas del Entonox</h3><p>El gas está controlado primero por la válvula reductora de presión y después por la válvula a demanda, y el diseño básico de estas dos válvulas es el mismo. [[K6 s. 109–110]] Además, existe una tercera válvula de seguridad para liberar la presión en caso de fallo. [[K6 s. 109]]</p></section>
<section class="wrap blk ders-sec" id="fk06a-sifon"><h2>¿Cómo supera el líquido la cima?</h2>
<p class="intro">El sifonamiento es el trasvase de líquido de un recipiente a otro situado más abajo a través de un tubo. [[K6 s. 109–110]]</p>
${sekil('sifon','Nivel del líquido en los dos recipientes y sentido del flujo')}
<p>Como cuando se extrae combustible del depósito de un vehículo, en un tubo en U invertido con ramas de distinta longitud el líquido puede ascender primero. [[K6 s. 110]] Mientras el líquido de la rama larga desciende, la presión en la cima disminuye, el peso de la columna de la rama corta no basta para mantener el equilibrio y el líquido supera la cima. [[K6 s. 110]] Se necesita la presión atmosférica para empujar el líquido hacia arriba, pero, como se ha demostrado que el sifón también funciona, aunque con menor eficacia, en el vacío, la tensión superficial también interviene. [[K6 s. 110]]</p>
${sekil('infuzyon','¿Qué ocupa el lugar del líquido en el frasco de vidrio?')}
<details><summary>¿Por qué la entrada de aire permite que continúe el flujo y a la vez supone un riesgo?</summary>
<p>Mientras el frasco aún contiene fármaco, el problema es que el recipiente rígido no puede colapsar a medida que sale el líquido. [[K6 s. 110]] Si la entrada de aire está cerrada, la presión negativa que se desarrolla dentro del frasco reduce progresivamente la diferencia de presión que lleva el líquido hacia la vena. [[K6 s. 110]] En un frasco con entrada de aire, en cambio, el aire ocupa el volumen del líquido que sale y no se desarrolla esta contrapresión. [[K6 s. 110]]</p>
<p>Cuando el frasco se vacía, esa misma vía de aire puede seguir abierta. [[K6 s. 110–111]] Entonces lo que puede avanzar hacia el paciente es aire en lugar de líquido, de modo que una entrada de aire abierta no es, por sí sola, un indicador de seguridad. [[K6 s. 110–111]]</p></details>
<details><summary>Dos posibilidades distintas en una jeringa situada en alto</summary>
<p>En la primera posibilidad, a medida que disminuye el líquido de la jeringa, el émbolo avanza dentro del cuerpo. [[K6 s. 111]] Para explicarlo no hace falta ninguna entrada de aire: una carga hidrostática suficientemente grande puede vencer la fricción de un émbolo mal fijado. [[K6 s. 111]]</p>
<p>En la segunda, mientras el líquido fluye hacia el paciente por efecto sifón, una conexión agrietada o floja permite que entre aire en el sistema. [[K6 s. 111]] Por tanto, examinar solo el émbolo no basta para explicar la entrada de aire debida a un defecto de conexión. [[K6 s. 111]]</p></details>
<h3>Tres preguntas de seguridad en la infusión</h3>
<ul><li><b>¿Puede entrar aire en el frasco rígido?</b> Un frasco de vidrio de paracetamol no puede colapsar al salir el líquido y en su interior se desarrolla presión negativa. [[K6 s. 110]] Si no hay entrada de aire, la presión se equilibra con la presión venosa y la administración del fármaco se detiene. [[K6 s. 110]] Cuando se abre la entrada de aire, el aire sustituye al líquido que sale y el frasco permanece a presión atmosférica. [[K6 s. 110]] Al vaciarse el frasco, como la presión de la vena periférica es baja, el aire puede avanzar por el equipo hacia el paciente y causar una embolia gaseosa. [[K6 s. 110–111]]</li>
<li><b>¿La jeringa situada en alto está intacta y su émbolo fijo?</b> En una jeringa colocada claramente por encima del paciente, el peso de la columna de líquido puede vencer la fricción entre el émbolo mal fijado y el cuerpo. [[K6 s. 111]] La jeringa puede ir vaciándose y, mientras el líquido de infusión fluye hacia el paciente por efecto sifón, puede aspirarse aire por una conexión agrietada o floja. [[K6 s. 111]]</li>
<li><b>¿La posición por defecto del dispositivo corta el flujo?</b> El flujo libre es el paso del líquido hacia el paciente por gravedad sin encontrar ningún obstáculo. [[K6 s. 111]] La posición por defecto del dispositivo de infusión debe impedir el flujo: en la bomba de jeringa, el brazo debe sujetar el émbolo y, en la bomba volumétrica, el equipo debe quedar ocluido por compresión. [[K6 s. 111]] La válvula antisifón reduce el riesgo de flujo libre y la válvula unidireccional pretende evitar el reflujo. [[K6 s. 111]]</li></ul><details><summary>Distinga el flujo libre del reflujo</summary>
<p>Indique primero la dirección del líquido: en el flujo libre, el líquido de infusión avanza por gravedad hacia el paciente. [[K6 s. 111]] En este caso, el problema no es que la dirección sea inversa, sino que desaparece el obstáculo que debería limitar el movimiento del líquido hacia el paciente. [[K6 s. 111]] Que una válvula deje pasar el líquido en una sola dirección no significa que estos dos fenómenos sean lo mismo. [[K6 s. 111]]</p>
<p>Después, señale dónde está el obstáculo físico: la pieza retenida en la bomba de jeringa es el émbolo y, en la bomba volumétrica, la vía que se ocluye es el equipo que transporta el líquido. [[K6 s. 111]] Que estos obstáculos estén activos por defecto tiene por objeto impedir que el dispositivo libere por sí solo el flujo dependiente de la gravedad. [[K6 s. 111]]</p></details></section>
<section class="wrap blk ders-sec" id="fk06a-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="fk06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk06a-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>El transductor muestra una presión venosa central de 0,4 kPa. [[K6 s. 98]] ¿Cómo se mide esta presión con una columna de líquido y cómo se expresa en cmH₂O?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Indique primero la referencia: en la medición clínica de la presión, el cero suele ser la atmósfera. [[K6 s. 98]]</li><li>Divida el peso de la columna de líquido entre el área de la sección: <i>ΔP</i> = <i>ρgh</i>, donde la distancia leída es la diferencia de altura vertical. [[K6 s. 99–100]]</li><li>Para una columna de agua se obtiene 0,4 × 10,2 ≈ 4,1 cmH₂O. [[K6 s. 98–99]]</li><li>La misma carga hidrostática puede mover el émbolo de una jeringa mal fijada y situada por encima del paciente. [[K6 s. 111]]</li></ol>
<div class="note"><b>Dibuje.</b> Dibuje la rama del tubo en U que contiene el gas de muestra y la que está abierta a la atmósfera, represente la superficie del lado de mayor presión más abajo y marque la diferencia vertical entre las dos superficies. [[K6 s. 99–100]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo cambia la lectura en un manómetro al aumentar la densidad del líquido?</li><li>¿En qué se diferencian los caminos que sigue el gas al aumentar la presión en una válvula APL y en un regulador?</li><li>¿Qué riesgos plantea que la entrada de aire de un frasco de infusión de vidrio esté abierta o cerrada?</li></ul></section>
<section class="wrap blk ders-sec" id="fk06a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la escala absoluta el cero es el vacío; en la presión manométrica, es la referencia elegida. [[K6 s. 97–98]]</li>
<li>Al leer un manómetro, utilice la diferencia vertical entre las dos superficies y la densidad del líquido. [[K6 s. 99–101]]</li>
<li>La válvula APL libera el gas, mientras que el regulador mantiene la presión de salida modificando la abertura de suministro. [[K6 s. 105–107]]</li>
<li>Para impedir el flujo libre por gravedad, la posición por defecto de la bomba debe sujetar el émbolo u ocluir el equipo. [[K6 s. 111]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/05b">← Movimiento armónico simple, resonancia y amortiguación, análisis de Fourier, efecto Doppler</a><a href="#/dersler/fizik/06b">Siguiente: Presión arterial: medición no invasiva e invasiva →</a></nav></section>`,
  };
})();
