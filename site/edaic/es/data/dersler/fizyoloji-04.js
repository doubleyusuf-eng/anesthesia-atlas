/* Fizyoloji Bölüm 4 · Hücre zarı (K1 s. 13–17) · ders sayfası ve soruları.
   Metinler, sorular ve çizimler bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile İngilizce özgün sayfaya bağlıdır. */
(function () {
  VERI.sorular = VERI.sorular || {};
  VERI.sorular['fiz04-1'] = {
    no: 1, kok: 'Sobre la estructura de la membrana celular:', kagit: 'Paper A · fisiología, capítulo 4', kaynak: '[[K1 s. 13–14]]',
    onermeler: [
      { t: 'Las cabezas fosfato polares de los fosfolípidos miran hacia el interior de la bicapa y las colas de ácidos grasos hacia el exterior.', d: false, n: 'Falso. Es al revés: las cabezas polares (hidrofílicas) miran hacia el LEC y el LIC, y las colas apolares (hidrofóbicas) quedan en el interior de la bicapa y forman el núcleo hidrofóbico. [[K1 s. 13]]' },
      { t: 'Los fosfolípidos pueden desplazarse libremente dentro de su propia mitad de la bicapa.', d: true, n: 'Verdadero. La bicapa no es rígida, sino un fluido bidimensional. Esta fluidez permite además que la célula cambie de forma; los eritrocitos se deforman para atravesar los pequeños capilares de la circulación pulmonar. [[K1 s. 13]]' },
      { t: 'El colesterol aumenta la permeabilidad de la bicapa al agua.', d: false, n: 'Falso. El colesterol refuerza la bicapa y reduce aún más su permeabilidad al agua. [[K1 s. 14]]' },
      { t: 'Las cadenas de hidratos de carbono de las glucoproteínas y los glucolípidos permiten que otras células, incluidas las células inmunitarias, reconozcan a la célula.', d: true, n: 'Verdadero. Las cadenas cortas de hidratos de carbono de la cara externa de la membrana funcionan como una etiqueta; al unirse a proteínas forman glucoproteínas y al unirse a lípidos forman glucolípidos. [[K1 s. 14]]' },
      { t: 'Las proteínas periféricas de la cara interna de la membrana pueden unirse al citoesqueleto mediante proteínas como la anquirina.', d: true, n: 'Verdadero. Las proteínas periféricas no atraviesan la membrana de lado a lado; las de la cara interna suelen unirse al citoesqueleto mediante proteínas como la anquirina y así mantienen la forma de la célula. [[K1 s. 14]]' },
    ],
  };
  VERI.sorular['fiz04-2'] = {
    no: 2, kok: 'Sobre el transporte a través de la membrana celular:', kagit: 'Paper A · fisiología, capítulo 4', kaynak: '[[K1 s. 14–16]]',
    onermeler: [
      { t: 'El O₂ y el CO₂ atraviesan la membrana celular por difusión simple.', d: true, n: 'Verdadero. Las sustancias lipofílicas (O₂, CO₂, hormonas esteroideas) no quedan retenidas en el núcleo hidrofóbico; difunden a favor del gradiente de concentración o de presión parcial. [[K1 s. 14]]' },
      { t: 'La glucosa entra en la célula a través de GLUT mediante transporte activo primario.', d: false, n: 'Falso. La entrada mediante GLUT es difusión facilitada: es pasiva, sigue el gradiente de concentración y no requiere ATP. [[K1 s. 15]]' },
      { t: 'La velocidad de la difusión facilitada está limitada por la cantidad de proteínas transportadoras de la membrana.', d: true, n: 'Verdadero. La difusión facilitada es mucho más rápida que la difusión simple, pero está limitada por la cantidad de transportadores de la membrana. [[K1 s. 15]]' },
      { t: 'La Na⁺/K⁺-ATPasa transporta tres iones Na⁺ al exterior de la célula y dos iones K⁺ al interior por cada molécula de ATP.', d: true, n: 'Verdadero. Es el ejemplo básico de transporte activo primario en el libro. En el mismo párrafo el libro contiene una frase con las direcciones invertidas; la dirección correcta es esta (véase la Nota del Atlas en la sección Transporte activo). [[K1 s. 16]]' },
      { t: 'En el transporte activo secundario, la propia proteína transportadora hidroliza el ATP.', d: false, n: 'Falso. El transporte en el que el propio transportador hidroliza el ATP es el transporte activo primario. El transportador activo secundario utiliza la baja concentración intracelular de Na⁺ generada por la Na⁺/K⁺-ATPasa; depende del ATP de forma indirecta. [[K1 s. 16]]' },
    ],
  };
  VERI.sorular['fiz04-3'] = {
    no: 3, kok: 'Sobre los canales iónicos y el transporte vesicular:', kagit: 'Paper A · fisiología, capítulo 4', kaynak: '[[K1 s. 15–17]]',
    onermeler: [
      { t: 'El receptor nicotínico de ACh de la unión neuromuscular es un canal catiónico activado por ligando.', d: true, n: 'Verdadero. Cuando la ACh se une al receptor, se abre el canal catiónico que forma parte de la estructura del propio receptor. [[K1 s. 15]]' },
      { t: 'Los canales de fuga se abren únicamente cuando la membrana se despolariza.', d: false, n: 'Falso. Los canales de fuga están siempre abiertos; el ion se mueve de forma continua a favor de su gradiente. Los canales que se abren con la despolarización son los dependientes de voltaje. [[K1 s. 15]]' },
      { t: 'Los canales mecanosensibles que se abren cuando se estira el músculo liso arteriolar son la base de la respuesta miogénica.', d: true, n: 'Verdadero. El ejemplo del libro son los canales de Ca²⁺ mecanosensibles: se abren cuando se estira el músculo liso arteriolar e inician la respuesta miogénica (capítulos 34 y 56). Nota del Atlas: estos canales son, en gran medida, canales catiónicos no selectivos sensibles al estiramiento; la despolarización que provocan abre los canales de Ca²⁺ dependientes de voltaje de tipo L, y el Ca²⁺ entra principalmente por esta vía. [[K1 s. 15]]' },
      { t: 'Cuando un canal dependiente de voltaje se inactiva, el ion sigue pasando por él.', d: false, n: 'Falso. El ion solo pasa por el canal cuando este está abierto; no pasa ni con el canal cerrado ni con el canal inactivado, y la membrana se vuelve impermeable a ese ion por esta vía. [[K1 s. 15]]' },
      { t: 'El hierro y el colesterol son ejemplos de sustancias que entran en la célula por endocitosis mediada por receptor.', d: true, n: 'Verdadero. La sustancia se une primero a su receptor en la cara externa de la membrana y el complejo receptor-sustancia se internaliza por endocitosis. Los dos ejemplos del libro son el hierro y el colesterol (Nota del Atlas: el hierro entra unido a la transferrina mediante el receptor de transferrina, y el colesterol dentro de las LDL mediante el receptor de LDL). [[K1 s. 17]]' },
    ],
  };

  const NAV = [['d04-yapi', 'Estructura de la membrana'], ['d04-yollar', 'Vías de transporte'], ['d04-kanal', 'Canales iónicos'], ['d04-kolay', 'Difusión facilitada'], ['d04-aktif', 'Transporte activo'], ['d04-vezikul', 'Transporte vesicular'], ['d04-p1', 'Part I'], ['d04-p2', 'Part II'], ['d04-ozet', 'Resumen']];

  SAYFALAR['dersler/fizyoloji/04'] = {
    grup: 'dersler', eyebrow: 'Fisiología · Parte 1 · Conocimientos básicos · Capítulo 4', baslik: 'Membrana celular',
    lede: 'La bicapa de fosfolípidos que separa el interior de la célula del exterior: su estructura, las proteínas que contiene y las vías por las que las sustancias atraviesan la membrana, desde la difusión simple hasta el transporte activo y las vesículas. [[K1 s. 13–17]]',
    html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d04-yapi">
  <h2>Estructura de la membrana</h2>
  <p class="intro">La membrana celular es una bicapa de fosfolípidos que separa el interior de la célula del exterior y controla la entrada y salida de sustancias. [[K1 s. 13]]</p>
  <div class="viz"><div data-viz="f04_zar"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Gracias al control que ejerce la membrana, la célula regula, entre otras variables, las concentraciones intracelulares de iones y solutos, el equilibrio hídrico y el pH; la integridad de la membrana es vital para la función y la supervivencia de la célula. [[K1 s. 13]]</p>
    <p>La cabeza fosfato polar (hidrofílica) del fosfolípido atrae el agua y la cola apolar (hidrofóbica) de ácidos grasos la repele. Las cabezas miran hacia fuera: la cara externa está en contacto con el líquido extracelular (LEC) y la cara interna con el líquido intracelular (LIC). Las colas, orientadas hacia dentro, forman el núcleo hidrofóbico que impide el paso libre del agua; gracias a esta barrera pueden existir concentraciones distintas de solutos dentro y fuera de la célula. [[K1 s. 13]]</p>
    <p>La bicapa no es rígida, sino un fluido bidimensional: los fosfolípidos se desplazan libremente dentro de su mitad y las proteínas transmembrana flotan como icebergs en un mar de lípidos. Esta fluidez permite que la célula cambie de forma; los eritrocitos se deforman para atravesar los pequeños capilares de la circulación pulmonar. [[K1 s. 13–14]]</p>
    <p>Otras estructuras de la figura: las <b>proteínas periféricas</b> no atraviesan la membrana de lado a lado y se sitúan sobre todo en la cara interna; las de la cara interna se unen al citoesqueleto mediante proteínas como la anquirina y mantienen la forma de la célula, y el ejemplo del libro para la cara externa son las moléculas de adhesión celular que unen las células entre sí. Las cadenas cortas de hidratos de carbono de la cara externa forman <b>glucoproteínas</b> al unirse a proteínas y <b>glucolípidos</b> al unirse a lípidos. Estas cadenas actúan como una etiqueta que permite a las demás células, incluidas las células inmunitarias, reconocer a la célula. El <b>colesterol</b> refuerza la bicapa y reduce aún más su permeabilidad al agua. [[K1 s. 14]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-yollar">
  <h2>¿Cómo atraviesan las sustancias la membrana?</h2>
  <p class="intro">Las sustancias lipofílicas atraviesan la bicapa directamente; las hidrofílicas solo superan el núcleo hidrofóbico con la ayuda de proteínas transmembrana. [[K1 s. 14]]</p>
  <div class="viz"><div data-viz="f04_tasima"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Las sustancias <b>lipofílicas</b> (O₂, CO₂, hormonas esteroideas) atraviesan la membrana por difusión simple, a favor del gradiente de concentración o de presión parcial (capítulo 10). Las sustancias <b>hidrofílicas</b> (electrolitos, glucosa) la atraviesan por vía pasiva o activa, a través de canales o unidas a transportadores. [[K1 s. 14]]</p>
    <p>Las proteínas transmembrana permiten el paso controlado de solutos grandes o con carga y del agua. La célula regula las concentraciones intracelulares de solutos modificando el número, la permeabilidad y la actividad de transporte de estas proteínas. Las clases principales son: [[K1 s. 14]]</p>
  </div>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Clase</th><th>Función</th></tr></thead>
      <tbody>
        <tr><th>Canales iónicos</th><td>Poros llenos de agua; dejan pasar iones específicos a favor de sus gradientes. [[K1 s. 14]]</td></tr>
        <tr><th>Transportadores</th><td>Dejan pasar sustancias específicas por difusión facilitada. [[K1 s. 14]]</td></tr>
        <tr><th>Bombas (ATPasas)</th><td>Transportan iones en contra de sus gradientes con la energía de la hidrólisis del ATP. [[K1 s. 14]]</td></tr>
        <tr><th>Receptores</th><td>Se unen a un ligando extracelular; inician la respuesta intracelular mediante un sistema de segundo mensajero (metabotrópicos) o un canal iónico (ionotrópicos). [[K1 s. 14]]</td></tr>
        <tr><th>Enzimas</th><td>Catalizan reacciones intracelulares o extracelulares. [[K1 s. 14]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-kanal">
  <h2>Transporte pasivo: canales iónicos</h2>
  <p class="intro">El transporte pasivo es de dos tipos, canales iónicos y difusión facilitada; en ambos la sustancia hidrofílica pasa a favor de su propio gradiente de concentración. [[K1 s. 14]]</p>
  <div class="viz"><div data-viz="f04_kanal"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Un canal iónico es un poro lleno de agua muy específico para un ion determinado: gracias a su tamaño y a su carga, el poro del canal de Na⁺ dependiente de voltaje deja pasar el Na⁺ 100 veces más a menudo que el K⁺. Se entiende fácilmente que un ion grande no quepa en el canal de un ion pequeño, pero el ion pequeño tampoco puede atravesar el canal del ion grande, porque la capa de agua que lo rodea (esfera de hidratación) es mayor. [[K1 s. 14–15]]</p>
    <p>Los cuatro tipos de la figura: el canal de <b>fuga</b> está siempre abierto; el canal <b>dependiente de voltaje</b> se abre con un estímulo eléctrico, típicamente la despolarización (capítulo 52), y cuando está cerrado o inactivado la membrana es impermeable a ese ion por esta vía; en cambio, los canales de K⁺ rectificadores de entrada del corazón se abren con la repolarización (capítulo 57). Un canal <b>activado por ligando</b> se abre o se cierra por la unión de una molécula pequeña: cuando la ACh se une al receptor nicotínico de ACh de la unión neuromuscular (un canal catiónico activado por ligando), el canal se abre (capítulo 53). El canal <b>mecanosensible</b> responde al estiramiento: los canales de Ca²⁺ que se abren cuando se estira el músculo liso arteriolar son la base de la respuesta miogénica (capítulos 34 y 56). [[K1 s. 15]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En las mediciones, el canal de Na⁺ dependiente de voltaje es unas 10–12 veces más permeable al Na⁺ que al K⁺ (PK/PNa ≈ 0,08–0,09); la cifra de «100 veces» que da el libro es elevada. Este canal es la diana de los anestésicos locales y el receptor nicotínico de ACh, la de los bloqueantes neuromusculares.</div>
</section>

<section class="wrap blk ders-sec" id="d04-kolay">
  <h2>Transporte pasivo: difusión facilitada</h2>
  <p class="intro">La proteína transportadora se une a la sustancia, cambia de forma, la hace pasar a la otra cara de la membrana y la libera; la sustancia sigue pasando a favor de su gradiente, sin gasto de energía. [[K1 s. 15]]</p>
  <div class="viz"><div data-viz="f04_kolay"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>La difusión facilitada es mucho más rápida que la difusión simple, pero está limitada por la cantidad de transportadores de la membrana. El ejemplo más importante es la entrada de glucosa en la célula mediante el transportador de glucosa (GLUT). También existe el contratransporte pasivo: el antiportador Cl⁻/HCO₃⁻ del túbulo renal transporta los dos iones a la vez, en sentidos opuestos y cada uno a favor de su propio gradiente. [[K1 s. 15]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-aktif">
  <h2>Transporte activo</h2>
  <p class="intro">El transporte activo utiliza la energía de la hidrólisis del ATP y, a diferencia del transporte pasivo, suele ser unidireccional, con independencia del gradiente. [[K1 s. 15–16]]</p>
  <div class="viz"><div data-viz="f04_sekonder"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>En el <b>transporte activo primario</b>, el propio transportador hidroliza el ATP. Ejemplos: la Ca²⁺-ATPasa de la membrana plasmática, que bombea Ca²⁺ al exterior y mantiene muy baja la concentración intracelular de Ca²⁺, y la Na⁺/K⁺-ATPasa, más compleja; con un ATP se transportan <b>3 Na⁺</b> del LIC al LEC y <b>2 K⁺</b> del LEC al LIC. [[K1 s. 16]]</p>
    <p>El <b>transporte activo secundario</b> combina el transporte activo primario con la difusión facilitada: las sustancias se transportan junto con Na⁺, aprovechando la baja concentración intracelular de Na⁺ generada por la Na⁺/K⁺-ATPasa. El transportador no hidroliza ATP, pero depende de la bomba que lo consume. Tiene dos formas: [[K1 s. 16]]</p>
    <ul>
      <li><b>Cotransporte (simporte):</b> dos sustancias en el mismo sentido; por ejemplo, la captación conjunta de glucosa y Na⁺ mediante SGLT-2 en la membrana apical del túbulo contorneado proximal. La glucosa sale después por la membrana basolateral mediante GLUT-2, por difusión facilitada que no requiere ATP (figura). [[K1 s. 16]]</li>
      <li><b>Contratransporte (antiporte):</b> dos sustancias en sentidos opuestos; el ejemplo del libro es el antiportador Na⁺/K⁺ de las células principales del túbulo colector. [[K1 s. 16]]</li>
    </ul>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En el mismo párrafo, el libro también indica que la Na⁺/K⁺-ATPasa solo puede transportar Na⁺ hacia el interior y K⁺ hacia el exterior; las direcciones están invertidas. Lo correcto es la definición anterior: el Na⁺ solo sale (LIC → LEC) y el K⁺ solo entra (LEC → LIC).</div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la célula principal no existe un único antiportador Na⁺/K⁺: el Na⁺ entra por el canal apical ENaC, el K⁺ sale por el canal apical ROMK y los dos gradientes los establece la Na⁺/K⁺-ATPasa basolateral. Los ejemplos clásicos de contratransporte activo secundario son el intercambiador Na⁺/H⁺ (NHE3) del túbulo proximal y el intercambiador Na⁺/Ca²⁺ del músculo cardíaco, que se utiliza en la figura (3 Na⁺ hacia el interior, 1 Ca²⁺ hacia el exterior).</div>
</section>

<section class="wrap blk ders-sec" id="d04-vezikul">
  <h2>Transporte vesicular</h2>
  <p class="intro">Las sustancias de gran tamaño atraviesan la membrana con gasto de energía en vesículas formadas por un fragmento de la membrana. [[K1 s. 16–17]]</p>
  <div class="viz"><div data-viz="f04_vezikul"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>En la <b>endocitosis</b>, la membrana rodea una sustancia extracelular grande y la vesícula la lleva al citoplasma junto con una pequeña cantidad de LEC. Según lo que se transporta, tiene tres subtipos: [[K1 s. 16–17]]</p>
    <ul>
      <li><b>Fagocitosis:</b> captación de partículas (microbios como bacterias y virus, células, restos); los neutrófilos y los macrófagos fagocitan así los microbios y los destruyen (capítulo 75). [[K1 s. 17]]</li>
      <li><b>Pinocitosis:</b> captación de macromoléculas; el ejemplo del libro es el paso de la IgA de la leche materna a través de la membrana en el intestino del recién nacido. [[K1 s. 17]]</li>
      <li><b>Endocitosis mediada por receptor:</b> la sustancia se une a su receptor en la cara externa y el complejo se internaliza; por ejemplo, el hierro y el colesterol. [[K1 s. 17]]</li>
    </ul>
    <p>La <b>exocitosis</b> es lo inverso de la endocitosis y también consume energía: cuando la vesícula llega a la membrana, se fusiona con la bicapa mediante interacciones de proteínas SNARE y libera su contenido al LEC; es una vía importante de liberación de neurotransmisores y hormonas. En la <b>transcitosis</b>, la sustancia se capta por endocitosis en una cara, atraviesa la célula y se libera por exocitosis en la otra cara. [[K1 s. 17]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en clasificaciones y cifras pequeñas: la localización y la función de las estructuras de la membrana, por qué vía pasa cada sustancia, los ejemplos de cada tipo de canal, la proporción en que la Na⁺/K⁺-ATPasa transporta los iones y el sentido en que lo hace, la diferencia entre transporte activo primario y secundario y los subtipos de endocitosis. Las preguntas siguientes se han escrito para este atlas; la explicación de cada enunciado remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz04-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz04-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz04-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d04-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje y explique la estructura de la membrana celular. ¿Por qué vías atraviesan las sustancias la membrana celular?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición e importancia.</b> Bicapa lipídica que separa el interior del exterior; controla el paso de las sustancias; así se regulan las concentraciones de iones y solutos, el equilibrio hídrico y el pH; su integridad es vital para la vida de la célula. [[K1 s. 13]]</li>
    <li><b>Dibuje la estructura.</b> Fosfolípido: cabeza polar, cola apolar; cabezas hacia fuera, colas hacia dentro. El núcleo hidrofóbico impide el paso libre del agua y de las sustancias hidrofílicas. Fluido bidimensional: los lípidos se mueven dentro de su mitad y los eritrocitos cambian de forma. [[K1 s. 13–14]]</li>
    <li><b>Otras estructuras de la membrana.</b> Proteínas transmembrana (analogía del iceberg), proteínas periféricas (sobre todo en la cara interna, unidas al citoesqueleto mediante anquirina), glucoproteínas y glucolípidos (reconocimiento), colesterol (estabiliza la membrana y reduce su permeabilidad al agua). [[K1 s. 14]]</li>
    <li><b>Clasifique el transporte.</b> Sustancias lipofílicas por difusión simple (O₂, CO₂, hormonas esteroideas); sustancias hidrofílicas mediante canales o transportadores, de forma pasiva o activa. [[K1 s. 14]]</li>
    <li><b>Transporte pasivo.</b> Canales iónicos: de fuga, dependientes de voltaje, activados por ligando (receptor nicotínico de ACh) y mecanosensibles (respuesta miogénica). Difusión facilitada: GLUT; rápida pero limitada por la cantidad de transportadores. [[K1 s. 14–15]]</li>
    <li><b>Transporte activo.</b> Primario: Na⁺/K⁺-ATPasa (un ATP, 3 Na⁺ hacia fuera, 2 K⁺ hacia dentro), Ca²⁺-ATPasa de la membrana plasmática. Secundario: simporte (SGLT-2) y antiporte con el gradiente de Na⁺; depende de la bomba. [[K1 s. 16]]</li>
    <li><b>Transporte vesicular y cierre.</b> Endocitosis (fagocitosis, pinocitosis, mediada por receptor: hierro, colesterol), exocitosis (SNARE; liberación de neurotransmisores y hormonas), transcitosis. Termine con una conexión clínica: el receptor nicotínico de ACh y el canal de Na⁺ dependiente de voltaje son dianas farmacológicas en anestesia (Nota del Atlas). [[K1 s. 15–17]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí bastan dos dibujos: un corte de la bicapa con sus cabezas, colas y proteínas incrustadas y, debajo, una sola franja de membrana que muestre las vías de transporte una junto a otra (difusión simple, canal, transportador, bomba, simporte, antiporte).</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿En qué se diferencia la difusión facilitada de la difusión simple? ¿Por qué depende del ATP el transporte activo secundario? ¿Cuántos iones transporta la Na⁺/K⁺-ATPasa y en qué sentido? ¿Por qué un canal iónico es específico para un ion determinado? Todas las respuestas están más arriba. [[K1 s. 14–16]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La membrana es una bicapa de fosfolípidos con las cabezas polares hacia fuera y las colas apolares hacia dentro; el núcleo hidrofóbico impide el paso libre del agua y de las sustancias hidrofílicas. [[K1 s. 13–14]]</li>
    <li>La bicapa es un fluido bidimensional: los fosfolípidos se desplazan dentro de su mitad y las proteínas transmembrana lo hacen como icebergs. [[K1 s. 13–14]]</li>
    <li>Las proteínas periféricas están en la superficie (sobre todo en la cara interna, unidas al citoesqueleto mediante anquirina); las cadenas de hidratos de carbono permiten el reconocimiento en la cara externa; el colesterol refuerza la membrana y reduce su permeabilidad al agua. [[K1 s. 14]]</li>
    <li>Clases de proteínas transmembrana: canales iónicos, transportadores, bombas, receptores (metabotrópicos, ionotrópicos) y enzimas. [[K1 s. 14]]</li>
    <li>Las sustancias lipofílicas (O₂, CO₂, hormonas esteroideas) pasan por difusión simple; las hidrofílicas (electrolitos, glucosa), mediante canales o transportadores. [[K1 s. 14]]</li>
    <li>Canales: de fuga, dependientes de voltaje, activados por ligando (receptor nicotínico de ACh) y mecanosensibles (respuesta miogénica). La difusión facilitada es rápida pero está limitada por la cantidad de transportadores (GLUT). [[K1 s. 14–15]]</li>
    <li>Transporte activo primario: la Na⁺/K⁺-ATPasa transporta con un ATP 3 Na⁺ hacia fuera y 2 K⁺ hacia dentro. El transporte activo secundario utiliza el gradiente de Na⁺: simporte (SGLT-2) o antiporte. [[K1 s. 16]]</li>
    <li>Transporte vesicular: endocitosis (fagocitosis, pinocitosis, mediada por receptor: hierro, colesterol), exocitosis (SNARE; neurotransmisores, hormonas) y transcitosis. [[K1 s. 16–17]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="4"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/03">← Capítulo 3 · Genética</a>
    <a href="#/dersler/fizyoloji/05">Siguiente: Capítulo 5 · Enzimas →</a>
  </nav>
</section>`,
  };
})();
