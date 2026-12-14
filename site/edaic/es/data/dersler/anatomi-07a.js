VERI.sorular = VERI.sorular || {};
VERI.sorular['an07a-1'] = {
  no: 1, kok: 'Límites óseos y relaciones de la abertura torácica superior', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 295–297]]',
  onermeler: [
    {t:'El diámetro anteroposterior de la abertura es mayor que su diámetro transversal.', d:false, n:'El diámetro transversal es de unos 10 cm y el anteroposterior, de 5 cm. [[K5 s. 295]]'},
    {t:'El borde superior del manubrio se sitúa a la altura del disco T2–T3.', d:true, n:'El nivel de este borde cambia muy poco en la respiración tranquila. [[K5 s. 295]]'},
    {t:'La vena subclavia se sitúa en el surco por detrás del tubérculo del escaleno.', d:false, n:'La vena discurre por el surco situado inmediatamente por delante del tubérculo. [[K5 s. 295–296]]'},
    {t:'La fascia de Sibson se extiende desde la apófisis transversa de C7 hasta la primera costilla.', d:true, n:'La fascia se inserta en el borde interno de la costilla y cubre la pleura cervical. [[K5 s. 296]]'},
    {t:'Una costilla cervical completa suele comprimir el plexo.', d:false, n:'El plexo suele ser prefijado y discurre alejado de la costilla accesoria, por lo que la compresión es rara. [[K5 s. 297]]'}
  ]
};
VERI.sorular['an07a-2'] = {
  no: 2, kok:'En la fosa antecubital, de superficial a profundo', kagit:'Paper A · Anatomía', kaynak:'[[K5 s. 298–302]]',
  onermeler:[
    {t:'El braquiorradial es el límite inferolateral de la fosa.', d:true, n:'El límite inferomedial, opuesto, lo forma el pronador redondo. [[K5 s. 298]]'},
    {t:'El nervio mediano es medial a la arteria braquial.', d:true, n:'De medial a lateral se encuentran primero el nervio mediano y después la arteria braquial. [[K5 s. 298]]'},
    {t:'La vena mediana cubital se sitúa en un plano profundo respecto a la aponeurosis bicipital.', d:false, n:'La vena es superficial y la aponeurosis la separa de la arteria braquial. [[K5 s. 298]] [[K5 s. 302]]'},
    {t:'El nervio cutáneo medial cruza a veces en un plano profundo respecto a la vena mediana cubital.', d:true, n:'El nervio suele cruzar en un plano superficial, y puede lesionarse en la venopunción. [[K5 s. 298]]'},
    {t:'El vaso que se bifurca en el patrón en M es la vena cefálica.', d:false, n:'Inmediatamente distal a la fosa, la vena mediana del antebrazo se divide en dos ramas. [[K5 s. 302]]'}
  ]
};
VERI.sorular['an07a-3'] = {
  no:3, kok:'Características anatómicas que influyen en el acceso vascular', kagit:'Paper A · Anatomía', kaynak:'[[K5 s. 300–303]]',
  onermeler:[
    {t:'La arteria cubital superficial siempre queda por debajo de la fascia profunda.', d:false, n:'Puede ascender al tejido subcutáneo en el codo o en el antebrazo proximal. [[K5 s. 302]]'},
    {t:'La arteria radial superficial aparece en aproximadamente el 2% de los casos.', d:false, n:'La frecuencia es del 14% para la arteria radial superficial y del 2% para la arteria cubital superficial. [[K5 s. 302]]'},
    {t:'Cuando existe una arteria cubital superficial, la arteria interósea común suele nacer de la arteria radial.', d:true, n:'Este origen explica que, ante una inyección en la arteria cubital superficial, pueda preservarse el aporte sanguíneo principal a los músculos del antebrazo. [[K5 s. 302–303]]'},
    {t:'La vena cefálica se une a las venas acompañantes de la arteria braquial para formar la vena axilar.', d:false, n:'El vaso que se une a las venas acompañantes es la vena basílica; la vena cefálica desemboca en la vena axilar. [[K5 s. 300]]'},
    {t:'Para la canulación arterial se elige preferentemente una arteria terminal.', d:false, n:'La elección ideal es una arteria cuyo territorio muestre un flujo colateral suficiente. [[K5 s. 303]]'}
  ]
};

const AN07A_SEKILLER = (() => {
  const sekiller = {};
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  function gorunum(dosya, ad, boy, noktalar, kirp) {
    return { ad, resim: '../img/anatomi/07a-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  sekiller.giris = {
    baslik: 'Límites óseos de la abertura torácica superior',
    giris: 'Siga desde el cuerpo de T1, por detrás, las costillas de ambos lados hasta el manubrio, por delante. [[K5 s. 295]]',
    gorunumler: [gorunum('giris', 'Desde arriba', 683, [
      nokta(510, 249, 'Cuerpo de T1', 'El abombamiento anterior del cuerpo vertebral desplaza hacia dentro el borde posterior de la abertura. [[K5 s. 295]]'),
      nokta(905, 305, 'Primera costilla', 'La primera costilla de cada lado y sus respectivos cartílagos forman los límites laterales de la abertura. [[K5 s. 295]]'),
      nokta(304, 557, 'Cartílago costal', 'El cartílago de la primera costilla completa por delante el límite óseo hasta el manubrio. [[K5 s. 295]]'),
      nokta(522, 545, 'Borde superior del manubrio', 'El límite anterior está 4 cm más abajo que el posterior y corresponde al disco T2–T3. [[K5 s. 295]]')
    ])]
  };

  sekiller.servikal = {
    baslik: 'Costilla cervical rudimentaria y su prolongación fibrosa',
    giris: 'Siga la banda que va desde el extremo de la corta prolongación ósea hasta la primera costilla y el plexo que pasa sobre ella. [[K5 s. 297]]',
    gorunumler: [gorunum('servikal', 'Raíz del cuello', 683, [
      nokta(363, 294, 'Apófisis costal', 'Lo más frecuente es que una banda fibrosa prolongue la apófisis costal aumentada de tamaño de C7. [[K5 s. 297]]'),
      nokta(482, 345, 'Banda fibrosa', 'La banda alcanza la primera costilla inmediatamente después del tubérculo del escaleno y puede comprimir la parte inferior del plexo. [[K5 s. 297]]'),
      nokta(602, 379, 'Plexo braquial', 'La compresión sobre la banda puede causar parestesias en el borde cubital del antebrazo y de la mano, y debilidad y atrofia de los músculos pequeños de la mano. [[K5 s. 297]]'),
      nokta(409, 556, 'Primera costilla', 'Su borde interno es el lugar de inserción de la membrana suprapleural. [[K5 s. 296]]'),
      nokta(395, 471, 'Cúpula pleural', 'El vértice, que asciende unos 4 cm por encima del tercio medial de la clavícula, puede perforarse en el bloqueo del plexo braquial y en la canulación de la vena subclavia. [[K5 s. 296]]')
    ])]
  };

  sekiller.fossa = {
    baslik: 'Estructuras profundas de la fosa antecubital derecha',
    giris: 'De derecha a izquierda de la imagen, ordene el nervio mediano, la arteria, el tendón y el nervio radial. [[K5 s. 298]]',
    gorunumler: [gorunum('fossa', 'Vista anterior', 1536, [
      nokta(698, 438, 'Nervio mediano', 'Al separar las paredes musculares, es la más medial de las cuatro estructuras profundas. [[K5 s. 298]]'),
      nokta(604, 578, 'Arteria braquial', 'Discurre lateral al nervio mediano y medial al tendón del bíceps, y da dos ramas terminales a la altura del cuello del radio. [[K5 s. 298]]'),
      nokta(434, 699, 'Tendón del bíceps', 'A un lado del tendón está la arteria braquial y al otro, el nervio radial. [[K5 s. 298]]'),
      nokta(218, 661, 'Nervio radial', 'Es la estructura profunda más lateral y da su rama interósea posterior. [[K5 s. 298]]'),
      nokta(162, 996, 'Braquiorradial', 'Forma el límite inferolateral de la fosa. [[K5 s. 298]]'),
      nokta(731, 1128, 'Pronador redondo', 'Forma el límite inferomedial del triángulo. [[K5 s. 298]]')
    ])]
  };

  sekiller.ven = {
    baslik: 'Venas superficiales del codo',
    giris: 'Siga hacia arriba la vena que recorre el centro del antebrazo para distinguir los dos patrones. [[K5 s. 301–302]]',
    gorunumler: [
      gorunum('ven', 'H oblicua', 683, [
        nokta(146, 311, 'Vena cefálica', 'Unos 2,5 cm por debajo del epicóndilo lateral suele dar origen a la vena mediana cubital. [[K5 s. 301]]'),
        nokta(253, 337, 'Vena mediana cubital', 'Es la conexión entre las venas cefálica y basílica, orientada hacia arriba y medialmente. [[K5 s. 301]]'),
        nokta(357, 174, 'Vena basílica', 'La vena mediana cubital se une a ella unos 2,5 cm por encima del pliegue del codo. [[K5 s. 301]]')
      ], [0, 0, 500, 683]),
      gorunum('ven', 'Variante en M', 683, [
        nokta(753, 506, 'Vena mediana del antebrazo', 'Este vaso, que se bifurca justo en sentido distal al codo, ocupa el centro de la forma en M. [[K5 s. 302]]'),
        nokta(697, 399, 'Rama hacia la vena cefálica', 'Una de las ramas llega a la vena cefálica, en la cara lateral del antebrazo. [[K5 s. 300]] [[K5 s. 302]]'),
        nokta(810, 394, 'Rama hacia la vena basílica', 'La otra rama se une a la vena basílica, que drena el lado cubital del antebrazo. [[K5 s. 300]] [[K5 s. 302]]')
      ], [512, 0, 512, 683])
    ]
  };

  sekiller.arter = {
    baslik: 'Aponeurosis que separa vena y arteria en el codo',
    giris: 'Localice la aponeurosis en abanico entre la vena superficial y la arteria braquial situada en un plano profundo. [[K5 s. 302]]',
    gorunumler: [gorunum('arter', 'Vista anterior', 1121, [
      nokta(451, 636, 'Vena mediana cubital', 'La vena discurre sobre el techo fascial reforzado por la aponeurosis bicipital. [[K5 s. 298]]'),
      nokta(598, 693, 'Aponeurosis bicipital', 'Nace del bíceps distal y de su tendón, se abre hacia abajo y medialmente y se funde con la fascia profunda que cubre los orígenes de los flexores. [[K5 s. 302]]'),
      nokta(561, 410, 'Arteria braquial', 'Esta capa, que separa la arteria situada bajo la aponeurosis de la vena superficial, actúa como escudo durante la extracción de sangre. [[K5 s. 302]]'),
      nokta(462, 455, 'Tendón del bíceps', 'El tendón también contribuye al origen de la aponeurosis. [[K5 s. 302]]')
    ])]
  };

  sekiller.kosta = {
    baslik: 'Cara superior de la primera costilla, de delante atrás',
    giris: 'En la vista ampliada, parta de la vena de la izquierda y localice la inserción ósea del tendón que separa la vena de la arteria. [[K5 s. 295–296]]',
    gorunumler: [gorunum('kosta', 'Detalle de la cara superior', 683, [
      nokta(124, 405, 'Vena subclavia', 'Cruza el hueso en el surco situado inmediatamente por delante del tendón del escaleno anterior. [[K5 s. 295–296]]'),
      nokta(275, 301, 'Tendón del escaleno anterior', 'El tendón del músculo se inserta en el tubérculo del escaleno, en el borde interno de la primera costilla. [[K5 s. 295]]'),
      nokta(412, 413, 'Arteria subclavia', 'Se sitúa en el surco por detrás del tubérculo y cruza la costilla inmediatamente por delante del plexo. [[K5 s. 296]] [[K5 s. 298]]'),
      nokta(589, 378, 'Tronco inferior del plexo', 'El tronco inferior, que lleva fibras de C8 y T1, ocupa el mismo surco que la arteria. [[K5 s. 296]]'),
      nokta(845, 214, 'Escaleno medio', 'Su zona de inserción está inmediatamente por detrás del surco compartido por la arteria y el tronco inferior. [[K5 s. 296]]')
    ])]
  };
  return sekiller;
})();

function an07aResimAnahtari(id) {
  const gorunumler = AN07A_SEKILLER[id].gorunumler;
  const listeler = gorunumler.map(g => {
    const ad = gorunumler.length > 1 ? '<h4>' + g.ad + '</h4>' : '';
    const maddeler = g.noktalar.map(n => '<li><b>' + n.ad + '.</b> ' + n.metin + '</li>').join('');
    return ad + '<ol>' + maddeler + '</ol>';
  });
  return '<details class="an07a-ayrinti"><summary>Leer la figura en texto</summary>' + listeler.join('') + '</details>';
}

SAYFALAR['dersler/anatomi/07a'] = {
  sekiller: AN07A_SEKILLER,
  grup:'dersler', eyebrow:'Anatomía · Capítulo 7 · Lección 07a', baslik:'Abertura torácica superior y fosa antecubital',
  lede:'¿Cómo influyen la proximidad del plexo a la pleura en la región supraclavicular y la aponeurosis situada bajo la vena en el codo en el riesgo del procedimiento? [[K5 s. 296]] [[K5 s. 302]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${[['giris','Entrada torácica'],['kosta','Primera costilla'],['servikal','Costilla cervical'],['fossa','Cara anterior del codo'],['ven','Venas'],['arter','Arterias'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']].map(([id,ad])=>'<button type="button" data-scroll="an07a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="an07a-giris">
<h2>Límites de la abertura torácica superior</h2>
<p class="intro">El cuerpo de T1 sobresale desde atrás hacia el interior de la abertura torácica superior y le da forma de riñón. [[K5 s. 295]]</p>
<div class="viz"><div class="viz-head"><h3>Anillo óseo visto desde arriba</h3></div><div data-viz="an07a_giris"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los dos bordes de la abertura no están a la misma altura. [[K5 s. 295]] En la vista superior, compare los diámetros transversal y anteroposterior y, pensando en la vista lateral, la diferencia de altura entre el cuerpo de T1 y el manubrio. [[K5 s. 295]]</p></div>
${an07aResimAnahtari('giris')}
<ul class="ozet">
<li><b>Límites.</b> Si se sigue el cuerpo de T1 por detrás y las primeras costillas y sus cartílagos a los lados, se llega por delante al borde superior del manubrio. [[K5 s. 295]]</li>
<li><b>Tamaño e inclinación.</b> La abertura mide unos 10 cm en sentido transversal y 5 cm en sentido anteroposterior. [[K5 s. 295]] Su plano desciende hacia delante, forma un ángulo de unos 60° con la horizontal y el borde anterior queda 4 cm por debajo del posterior. [[K5 s. 295]]</li>
<li><b>Respiración.</b> El borde superior del manubrio está a la altura del disco T2–T3 y es casi fijo en la respiración tranquila. [[K5 s. 295]] En la inspiración y la espiración forzadas puede desplazarse en ambos sentidos aproximadamente la altura de un cuerpo vertebral. [[K5 s. 295]]</li>
</ul>
<div class="an07a-kartlar"><div><h3>¿Qué pasa por esta estrecha abertura?</h3>
<p>Los vértices pulmonares, la tráquea y el esófago se relacionan aquí con el tronco braquiocefálico y las venas braquiocefálicas y con las arterias carótida común izquierda y subclavia izquierda. [[K5 s. 295]] También atraviesan la abertura los nervios vagos, las cadenas simpáticas cervicales, los nervios frénicos y el conducto torácico. [[K5 s. 295]]</p></div>
<div><h3>¿Qué procedimientos se realizan en la raíz del cuello?</h3><p>A ambos lados, por detrás de la abertura, el plexo braquial se encuentra entre los músculos escalenos anterior y medio. [[K5 s. 295]] Los bloqueos del plexo y del ganglio estrellado y la canulación de la vena yugular interna o externa exigen conocer las relaciones de esta región. [[K5 s. 295]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="an07a-kosta">
<h2>La primera costilla, de delante atrás</h2>
<p class="intro">El tubérculo del escaleno, donde se inserta en el borde interno el tendón del escaleno anterior, separa el surco de la vena del surco de la arteria en la cara superior. [[K5 s. 295–296]]</p>
<div class="viz"><div class="viz-head"><h3>Estructuras que cruzan la costilla</h3></div><div data-viz="an07a_kosta"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Distinga las inserciones musculares en el hueso y el vaso y el nervio que pasan entre ellas. [[K5 s. 295–296]] En esta región el pulso arterial se palpa por delante del plexo. [[K5 s. 298]]</p></div>
${an07aResimAnahtari('kosta')}
<ul class="ozet">
<li><b>Reconozca el hueso.</b> Es la costilla más corta, más plana y más curva, con caras superior e inferior anchas y bordes interno y externo afilados. [[K5 s. 295]] La única faceta de su cabeza redondeada se articula con el cuerpo de T1 y el tubérculo prominente, en el extremo del largo cuello, con la apófisis transversa de T1. [[K5 s. 295]]</li>
<li><b>Examine el cuello de la costilla de medial a lateral.</b> Localice en este orden el tronco simpático, la arteria intercostal suprema, que nace del tronco costocervical, y la gran rama del ramo primario anterior de T1 que se une al plexo. [[K5 s. 295]]</li>
<li><b>Cara superior.</b> En el surco inmediatamente por delante del tubérculo está la vena subclavia, que por la inclinación de la abertura queda claramente por debajo y por detrás de la clavícula. [[K5 s. 295–296]] La arteria subclavia y el tronco inferior (C8, T1) comparten el surco posterior, y justo detrás de ellos se inserta el escaleno medio. [[K5 s. 296]] En el plexo posfijado, cuando es grande la aportación de T2, el surco posterior es especialmente marcado. [[K5 s. 296]]</li>
<li><b>Otras inserciones.</b> El subclavio se extiende desde el extremo anterior de la cara superior hasta la cara inferior de la clavícula. [[K5 s. 297]] El serrato anterior y los músculos intercostales del primer espacio se insertan en el borde lateral, y la cara inferior mira a la pleura cervical. [[K5 s. 297]]</li>
<li><b>La tienda que cubre la pleura.</b> La resistente membrana suprapleural (fascia de Sibson) se tensa desde la apófisis transversa de C7 hasta el borde interno de la primera costilla. [[K5 s. 296]] El vértice pleural sobrepasa unos 4 cm el tercio medial de la clavícula y puede perforarse en el bloqueo del plexo o en la canulación de la vena subclavia. [[K5 s. 296]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="an07a-servikal">
<h2>Costilla cervical y referencias de superficie supraclaviculares</h2>
<p class="intro">La costilla cervical, con una frecuencia aproximada del 0,5%, suele ser asintomática, pero los nervios y vasos que pasan sobre el hueso o sobre su prolongación fibrosa pueden comprimirse. [[K5 s. 297]]</p>
<div class="viz"><div class="viz-head"><h3>Costilla corta, banda fibrosa y plexo</h3></div><div data-viz="an07a_servikal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Cuando termina la corta prolongación ósea, siga la banda. [[K5 s. 297]] La parte que explica la compresión nerviosa puede ser esta prolongación fibrosa. [[K5 s. 297]]</p></div>
${an07aResimAnahtari('servikal')}
<ol class="ozet">
<li><b>Forma más frecuente.</b> La apófisis costal alargada de C7 se continúa con una banda fibrosa que llega a la primera costilla inmediatamente después del tubérculo del escaleno. [[K5 s. 297]]</li>
<li><b>Costilla cervical verdadera.</b> Se articula con el cuerpo y la apófisis transversa de C7 mediante sus facetas y se une a la primera costilla por una conexión fibrosa. [[K5 s. 297]]</li>
<li><b>Costilla cervical completa.</b> Puede articularse o fusionarse con la parte anterior de la primera costilla y servir de inserción a los músculos escalenos. [[K5 s. 297]]</li>
</ol>
<div class="an07a-kartlar"><div><h3>Distribución de la compresión nerviosa</h3><p>En la costilla cervical completa el plexo suele ser prefijado (principalmente C4–C8) y, como queda alejado del hueso, la compresión es rara. [[K5 s. 297]] El plexo posfijado (C6–T2) puede acompañar, en cambio, a una primera costilla torácica que permanece rudimentaria y es sustituida por una banda fibrosa. [[K5 s. 297]]</p>
<p>El cordón inferior de un plexo normal puede quedar atrapado sobre la banda de una costilla cervical incompleta. [[K5 s. 297]] Pueden aparecer parestesias C8–T1 en el borde cubital del antebrazo y de la mano, y debilidad y atrofia de los músculos pequeños de la mano, en especial de la eminencia tenar. [[K5 s. 297]]</p></div>
<div><h3>Consecuencias de la compresión vascular</h3><p>La arteria subclavia que pasa sobre una costilla completa puede hacerse prominente en la fosa supraclavicular y confundirse con un aneurisma. [[K5 s. 297]] En sentido distal a la estenosis pueden aparecer dilatación y trombosis, seguidas de embolias. [[K5 s. 297]] A la frialdad, la cianosis, la pérdida del pulso y la claudicación del brazo puede sumarse la gangrena de los dedos. [[K5 s. 297]]</p></div></div>
<h3>¿Cómo se localiza el plexo desde la superficie?</h3>
<p>En los abordajes perivascular subclavio y supraclavicular de Kulenkampff, los troncos se agrupan en el menor volumen entre la piel y la primera costilla y, en personas delgadas, pueden rodar bajo el dedo. [[K5 s. 297]] Un volumen relativamente pequeño de anestésico local puede bastar para todo el brazo, pero la arteria y la vena subclavias y la pleura están cerca. [[K5 s. 297–298]] El detalle del bloqueo del plexo está en la p. 171 del libro. [[K5 s. 298]]</p>
<p>La costilla no es palpable en la mayoría de las personas. [[K5 s. 298]] El punto inmediatamente por encima del punto medio de la clavícula y el situado inmediatamente lateral al dedo que siente el pulso subclavio señalan la misma zona. [[K5 s. 298]] La arteria sale entre los escalenos y cruza la costilla inmediatamente por delante del plexo. [[K5 s. 298]]</p>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=supraklavikuler">Atlas de bloqueos nerviosos · Bloqueo supraclavicular</a>
</section>

<section class="wrap blk ders-sec" id="an07a-fossa">
<h2>Fosa antecubital: límites, techo y contenido profundo</h2>
<p class="intro">El triángulo situado delante del codo es el lugar por donde los vasos y nervios pasan al antebrazo. [[K5 s. 298]]</p>
<div class="viz"><div class="viz-head"><h3>Disección profunda del codo derecho</h3></div><div data-viz="an07a_fossa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Localice primero los dos bordes musculares y marque después el tendón del bíceps. [[K5 s. 298]] Tomando el tendón como referencia, se ve que el nervio radial y la arteria braquial quedan en lados opuestos. [[K5 s. 298]]</p></div>
${an07aResimAnahtari('fossa')}
<ul class="ozet">
<li><b>Tres límites.</b> La base es la línea que une los dos epicóndilos del húmero; el borde inferomedial lo marca el pronador redondo y el inferolateral, el braquiorradial. [[K5 s. 298]]</li>
<li><b>Techo.</b> Sobre la fascia profunda, reforzada por la aponeurosis bicipital, se encuentra la vena mediana cubital. [[K5 s. 298]] El nervio cutáneo medial del antebrazo suele cruzar esta vena en un plano superficial y a veces lo hace en un plano profundo. Puede lesionarse durante la punción. [[K5 s. 298]] En el lado lateral discurren la vena cefálica y el nervio cutáneo lateral del antebrazo, y en el medial, la vena basílica. [[K5 s. 298]]</li>
<li><b>Al separar las paredes musculares.</b> El orden de medial a lateral es nervio mediano, arteria braquial, tendón del bíceps y nervio radial. [[K5 s. 298]] La arteria braquial se divide en sus ramas radial y cubital a la altura del cuello del radio, y el nervio radial da su rama interósea posterior. [[K5 s. 298]]</li>
<li><b>Uso clínico.</b> Un traumatismo del codo puede poner en peligro la arteria braquial. [[K5 s. 298]] Aquí es posible buscar una vena superficial, canular la arteria y bloquear los cuatro nervios que van al antebrazo; en la intervención venosa existe el riesgo de inyección accidental en una arteria o un nervio. [[K5 s. 298]]</li>
</ul>
<details class="an07a-ayrinti"><summary>¿Qué otras estructuras se distinguen en la disección profunda y en el corte del vértice?</summary>
<p>En la disección se ven también el bíceps y el braquial, y, en el lado medial, el origen común de los flexores y el nervio cubital. [[K5 s. 299]]</p>
<p>En el corte transversal del vértice se observan, alrededor del radio y del cúbito, el supinador, el pronador redondo, el braquiorradial, el tendón del bíceps, los nervios mediano y cubital, el nervio interóseo posterior y las arterias radial y cubital. [[K5 s. 300]]</p>
<p>En el corte se distinguen además los flexores radial y cubital del carpo, los flexores superficial y profundo de los dedos, el extensor radial largo del carpo, el extensor cubital del carpo y el extensor de los dedos. [[K5 s. 300]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an07a-ven">
<h2>Venas superficiales de la cara anterior del codo</h2>
<p class="intro">Una conexión oblicua entre las venas cefálica y basílica da el aspecto de H, mientras que la división de la vena mediana del antebrazo en dos puede formar el patrón en M. [[K5 s. 301–302]]</p>
<div class="viz"><div class="viz-head"><h3>Compare los patrones en H y en M</h3></div><div data-viz="an07a_ven"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Para nombrar una vena de la cara anterior del codo, siga su trayecto para identificar de qué vaso nace y a cuál se une. [[K5 s. 301–302]] En ambas imágenes, el vaso externo es la vena cefálica y el interno, la vena basílica. [[K5 s. 299–301]]</p></div>
${an07aResimAnahtari('ven')}
<div class="an07a-kartlar"><div><h3>Vena cefálica · del lado radial a la axila</h3>
<p>Recoge la sangre del lado radial del antebrazo, asciende por el lado lateral de la fosa y sigue el surco lateral del bíceps. [[K5 s. 300]] En el borde inferior del pectoral mayor pasa bajo la fascia profunda, avanza por el surco deltopectoral, atraviesa la fascia clavipectoral y desemboca en la vena axilar. [[K5 s. 300]]</p>
<p>El surco deltopectoral es una zona fácil de identificar para exponer quirúrgicamente la vena e infundir a través de la vena cava superior. [[K5 s. 300]] El giro brusco al atravesar la fascia y la válvula que suele haber en la unión impiden con frecuencia que el catéter avance hasta la vena axilar y la vena cava superior. [[K5 s. 300]] Se ha descrito una mayor tasa de éxito por la vía cefálica derecha. [[K5 s. 300]]</p></div>
<div><h3>Vena basílica · del lado cubital a la axila</h3><p>Drena el lado cubital del antebrazo, asciende por la cara medial del bíceps y perfora la fascia profunda a mitad del brazo. [[K5 s. 300]] En el borde inferior de la axila se une a las venas acompañantes de la arteria braquial para formar la vena axilar. [[K5 s. 300]]</p></div></div>
<ul class="ozet">
<li><b>Conexión en H.</b> La vena mediana cubital (vena mediana basílica o mediana cefálica) suele separarse de la vena cefálica unos 2,5 cm por debajo del epicóndilo lateral. [[K5 s. 301]] Se dirige hacia arriba y medialmente y se une a la vena basílica 2,5 cm por encima del pliegue del codo. [[K5 s. 301]]</li>
<li><b>Conexión profunda.</b> La vena mediana cubital, que recibe numerosas ramas colaterales de la cara anterior del antebrazo, da la vena mediana profunda, que perfora el techo fascial y desemboca en las venas acompañantes de la arteria braquial. [[K5 s. 302]]</li>
<li><b>Variante en M.</b> Justo en sentido distal a la fosa, la vena mediana del antebrazo se divide en dos ramas, una hacia la vena cefálica y otra hacia la basílica. [[K5 s. 302]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="an07a-arter">
<h2>Aponeurosis bicipital y variantes arteriales</h2>
<p class="intro">La aponeurosis bicipital separa normalmente la vena mediana cubital de la arteria braquial, pero la arteria cubital superficial, que pasa por el tejido subcutáneo, queda fuera de esta protección. [[K5 s. 302]]</p>
<div class="viz"><div class="viz-head"><h3>Capas de la vena, la aponeurosis y la arteria</h3></div><div data-viz="an07a_arter"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Con el antebrazo en flexión y supinación, identifique el borde palpable de la aponeurosis y su relación con la vena superficial y la arteria subyacente. [[K5 s. 302]]</p></div>
${an07aResimAnahtari('arter')}
<p>La aponeurosis plana nace del borde medial del bíceps distal y de su tendón, se abre hacia abajo y medialmente y se funde con la fascia profunda que cubre el origen de los flexores del antebrazo. [[K5 s. 302]] Su borde superior, algo más grueso, se palpa con facilidad con el antebrazo en flexión y supinación. [[K5 s. 302]] Los barberos-cirujanos que extraían sangre de las venas del codo llamaban a esta capa, que protege la arteria subyacente, fascia <i>grâce à Dieu</i> («gracias a Dios»). [[K5 s. 302]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Vaso que se origina en el brazo</th><th scope="col">Trayecto y significado clínico</th></tr></thead><tbody>
<tr><th scope="row">Arteria braquial superficial · 1% [[K5 s. 302]]</th><td>El origen puede ascender hasta la axila. [[K5 s. 302]] El tronco principal continúa en el antebrazo como arteria interósea común, mientras que la arteria braquial superficial es el tronco común que se divide en ramas radial y cubital a un nivel variable. [[K5 s. 302]]</td></tr>
<tr><th scope="row">Arteria radial superficial · 14% [[K5 s. 302]]</th><td>Como sigue el trayecto de la arteria radial normal, su importancia práctica es escasa. [[K5 s. 302]]</td></tr>
<tr><th scope="row">Arteria cubital superficial · 2% [[K5 s. 302]]</th><td>Casi siempre desciende superficial al origen común de los flexores, se curva hacia el borde lateral del flexor cubital del carpo y recupera sus relaciones habituales en el antebrazo distal. [[K5 s. 302]] En su trayecto puede quedar bajo la fascia profunda o ascender al tejido subcutáneo en el codo o en el antebrazo proximal. [[K5 s. 302]]</td></tr>
</tbody></table></div>
<p>La variante subcutánea queda inmediatamente bajo la vena mediana cubital, la aponeurosis no la protege y es la variante con mayor riesgo de punción arterial accidental. [[K5 s. 302]] En este caso la rama interósea común suele nacer de la arteria radial, por lo que, ante una inyección en la arteria cubital superficial, suele preservarse el aporte sanguíneo principal a los músculos del antebrazo. [[K5 s. 302–303]]</p>
<h3>Elección del lugar para la canulación arterial</h3>
<ul class="ozet"><li><b>Indicación.</b> La canulación está indicada para monitorizar la presión de forma continua, obtener muestras repetidas de sangre arterial o cuando no es posible medir la presión de forma no invasiva. [[K5 s. 303]]</li>
<li><b>Flujo.</b> La arteria que admita la cánula pequeña debe estar lejos del campo quirúrgico y del foco de la enfermedad, y su flujo no debe verse afectado por el procedimiento ni por la enfermedad. [[K5 s. 303]] Se evita una arteria que irrigue directamente el encéfalo por el peligro de émbolos, se prefiere evitar las arterias terminales y debe poder demostrarse un flujo colateral suficiente en el tejido. [[K5 s. 303]]</li>
<li><b>Opciones.</b> Lo más frecuente es elegir la arteria radial en la muñeca o la dorsal del pie, y también pueden usarse las arterias cubital y tibial posterior. [[K5 s. 303]] Si no queda ninguna opción más distal, pueden aceptarse grandes arterias terminales como la braquial, la axilar o la femoral. [[K5 s. 303]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="an07a-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="an07a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an07a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an07a-3"></div></div></section>
<section class="wrap blk ders-sec" id="an07a-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Va a planificar un acceso venoso en la cara anterior del codo. ¿Cómo reconoce los vasos superficiales? ¿Qué estructuras pueden encontrarse bajo la vena que elija?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Tome como base la línea entre los epicóndilos y señale el braquiorradial en el lado lateral y el pronador redondo en el medial. [[K5 s. 298]]</li>
<li>En el patrón en H, la vena mediana cubital asciende de la vena cefálica a la basílica; en el patrón en M, la vena mediana del antebrazo da ramas a ambos lados. [[K5 s. 301–302]]</li>
<li>El nervio cutáneo medial puede cruzar la vena mediana cubital por encima o por debajo, por lo que corre riesgo en la punción. [[K5 s. 298]]</li>
<li>Por debajo de la aponeurosis se encuentra la arteria braquial; medial a ella está el nervio mediano y lateral, el tendón del bíceps. [[K5 s. 298]] [[K5 s. 302]]</li>
<li>Si la arteria cubital superficial discurre bajo la piel, puede quedar inmediatamente bajo la vena, sin aponeurosis protectora entre ambas. [[K5 s. 302]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje el triángulo de la cara anterior del codo y sitúe, de superficial a profundo, la vena mediana cubital, la aponeurosis y la arteria braquial. [[K5 s. 298]] [[K5 s. 302]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué puede atascarse un catéter introducido por la vena cefálica al pasar a la vena axilar? [[K5 s. 300]] ¿Qué relación hay entre el pulso y el plexo en la región supraclavicular? [[K5 s. 298]] ¿Dónde está la cúpula pleural respecto a la clavícula? [[K5 s. 296]]</div></div></section>
<section class="wrap blk ders-sec" id="an07a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Al seguir la abertura torácica superior de atrás adelante, se pasa de T1 al manubrio, unos 4 cm más abajo. [[K5 s. 295]]</li>
<li>En la primera costilla, por delante de la inserción del escaleno anterior se encuentra la vena y, por detrás, se encuentran la arteria y el tronco inferior. [[K5 s. 295–296]]</li>
<li>La banda fibrosa puede comprimir el plexo inferior, y la estenosis de la arteria que pasa sobre una costilla cervical puede predisponer a embolias distales. [[K5 s. 297]]</li>
<li>En la cara anterior del codo, al avanzar en sentido medial desde el tendón del bíceps se encuentra primero la arteria braquial y después el nervio mediano. [[K5 s. 298]]</li>
<li>La aponeurosis bajo la vena cubre la arteria braquial, mientras que la arteria cubital superficial que discurre bajo la piel queda expuesta a la punción. [[K5 s. 302]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="07a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/06e">← Nervios glosofaríngeo, vago, accesorio e hipogloso</a><a href="#/dersler/anatomi/07b">Siguiente: Órbita y su contenido →</a></nav></section>
`
};
