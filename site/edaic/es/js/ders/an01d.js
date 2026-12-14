(function () {
  'use strict';
  const VIZ = window.VIZ;

  function gorunum(ad, dosya, boy, noktalar, kirp) {
    return {
      ad, resim: '../img/anatomi/01d-' + dosya + '.webp', en: 1024, boy, kirp,
      noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })),
    };
  }

  VIZ.an01d_duzey = el => SEKIL.cizim(el, {
    baslik: 'Cricoides, bifurcación y niveles vertebrales',
    giris: 'La parte anterior queda a la izquierda. Relacione el borde inferior del cricoides y la bifurcación de la tráquea con los cuerpos vertebrales posteriores. [[K5 s. 42]]',
    gorunumler: [gorunum('Lateral', 'duzey', 1536, [
      [351, 212, 'Borde inf. cricoides', 'La tráquea comienza aquí, a nivel de C6. [[K5 s. 42]]'],
      [595, 174, 'C6', 'El cuerpo vertebral más alto del dibujo indica el nivel de inicio de la tráquea. [[K5 s. 42]]'],
      [323, 1054, 'Bifurcación', 'En el cadáver conservado, la bifurcación se sitúa a nivel de la unión manubrioesternal y de T4. [[K5 s. 42]]'],
      [609, 1040, 'T4 · Cadáver', 'Mirando hacia delante desde esta vértebra se ve el ángulo esternal, al mismo nivel que la bifurcación. [[K5 s. 42]]'],
      [613, 1231, 'T5 · De pie', 'En una radiografía oblicua tomada en bipedestación, el extremo inferior de la tráquea puede descender hasta T5. [[K5 s. 42]]'],
      [618, 1414, 'T6 · Inspiración máx.', 'En bipedestación y con inspiración máxima, la bifurcación puede descender hasta este nivel. [[K5 s. 42]]'],
    ])],
  });

  VIZ.an01d_brons = el => SEKIL.cizim(el, {
    baslik: 'Bronquios principales hasta las ramas lobares',
    giris: 'El lado derecho del paciente queda a la izquierda de la imagen. Avance desde la bifurcación hasta la primera rama lobar de cada lado. [[K5 s. 43]] [[K5 s. 46–47]]',
    gorunumler: [gorunum('Anterior', 'brons', 1024, [
      [506, 315, 'Tráquea distal', 'El tejido fibroelástico une los cartílagos en C de la tráquea. [[K5 s. 42]]'],
      [499, 433, 'Bifurcación', 'En el punto donde se separan los dos bronquios principales, la carina forma una cresta sagital que protruye en la luz. [[K5 s. 42–43]]'],
      [446, 475, 'Bronquio princ. D', 'El bronquio principal derecho, más ancho y corto, forma un ángulo de 25° con la vertical. [[K5 s. 46]]'],
      [351, 498, 'Bronquio lobar sup. D', 'La rama del lóbulo superior derecho nace aproximadamente 2,5 cm después de la bifurcación. [[K5 s. 46]]'],
      [597, 510, 'Bronquio princ. I', 'El bronquio principal izquierdo forma un ángulo de 45° con la vertical y mide 5 cm de longitud. [[K5 s. 46–47]]'],
      [733, 546, 'Bronquio lobar sup. I', 'Los 5 cm entre la carina y el bronquio del lóbulo superior izquierdo dejan espacio suficiente para el extremo con balón del tubo endobronquial. [[K5 s. 47]]'],
    ])],
  });

  const kaslar = [
    [298, 552, 'Intercostal externo', 'Las fibras de la capa externa descienden hacia delante y abajo, desde la costilla superior hasta la inferior. [[K5 s. 52]]'],
    [445, 558, 'Intercostal interno', 'Las fibras de la capa media se dirigen hacia abajo y atrás. [[K5 s. 52]]'],
    [600, 582, 'Intercostal íntimo', 'En la pared lateral, el paquete neurovascular separa la capa más interna del músculo intercostal interno. [[K5 s. 53]]'],
  ];
  const demet = [
    [577, 297, 'Vena', 'En el surco costal, la vena se sitúa por encima de la arteria. [[K5 s. 53–54]]'],
    [574, 363, 'Arteria', 'La arteria discurre entre la vena y el nervio. [[K5 s. 53]]'],
    [570, 429, 'Nervio', 'El nervio intercostal ocupa la posición más inferior del paquete. [[K5 s. 53]]'],
  ];
  VIZ.an01d_aralik = el => SEKIL.cizim(el, {
    baslik: 'Músculos intercostales y surco costal',
    giris: 'En el corte, siga de izquierda a derecha las tres capas musculares; en el detalle del surco, siga el orden de los vasos y el nervio. [[K5 s. 51–53]]',
    gorunumler: [
      gorunum('Capas musculares', 'aralik', 1024, [
        [476, 155, 'Costilla superior', 'El surco del borde inferior de la costilla protege el paquete intercostal. [[K5 s. 53]]'],
        ...kaslar,
      ], [135, 0, 650, 1024]),
      gorunum('Detalle del surco', 'aralik', 1024, demet, [365, 135, 368, 405]),
    ],
  });

  VIZ.an01d_damar = el => SEKIL.cizim(el, {
    baslik: 'Arterias posteriores y anteriores de un espacio intercostal',
    giris: 'Se muestra la disposición de un espacio. Siga la rama que sale de la aorta por detrás hasta las dos ramas que proceden de la arteria torácica interna por delante. [[K5 s. 54]]',
    gorunumler: [gorunum('Cara interna', 'damar', 437, [
      [90, 195, 'Aorta torácica', 'Las arterias intercostales posteriores, de la tercera a la undécima, nacen de la aorta torácica. [[K5 s. 54]]'],
      [171, 149, 'Arteria intercostal post.', 'De la arteria posterior se desprende una rama colateral. [[K5 s. 54]]'],
      [261, 251, 'Rama colateral', 'En los nueve espacios superiores, la rama colateral se une a una de las arterias intercostales anteriores. [[K5 s. 54]]'],
      [870, 166, 'Rama ant. superior', 'Una de las dos arterias que llegan por delante se une a la arteria intercostal posterior. [[K5 s. 54]]'],
      [869, 275, 'Rama ant. inferior', 'La otra rama anterior se une a la rama colateral. [[K5 s. 54]]'],
      [952, 351, 'Arteria torácica interna', 'Los pares de arterias anteriores de los seis primeros espacios proceden de la arteria torácica interna. [[K5 s. 54]]'],
    ])],
  });

  VIZ.an01d_blok = el => SEKIL.cizim(el, {
    baslik: 'Posición de la aguja respecto al nervio en el bloqueo intercostal',
    giris: 'A la izquierda se ve la piel y a la derecha la pleura y el pulmón. Relacione la punta de la aguja con el nervio amarillo del surco costal. [[K5 s. 51–53]] [[K5 s. 56]]',
    gorunumler: [gorunum('Corte en el ángulo costal', 'blok', 1024, [
      [324, 355, 'Palpación · Costilla', 'Se elige el nivel del ángulo costal con el paciente sentado, en decúbito lateral o en prono. Tras la infiltración subcutánea se palpa el borde inferior y se desplaza la piel ligeramente en sentido cefálico. [[K5 s. 56]]'],
      [435, 433, 'Contacto óseo · Borde inf.', 'Se avanza una aguja hipodérmica corta hacia el borde inferior de la costilla hasta contactar con el hueso. [[K5 s. 56]]'],
      [577, 481, 'Aguja · Paso del borde inf.', 'Una vez que la aguja se desliza por debajo del borde inferior, se avanza 3–5 mm ligeramente en sentido cefálico. [[K5 s. 56]]'],
      [624, 456, 'Junto al nervio', 'Se aspira con cuidado para descartar una colocación intravascular y después se administran 3–5 mL de anestésico local. [[K5 s. 56]]'],
      [649, 369, 'Vasos suprayacentes', 'En el surco, de arriba abajo, se ordenan la vena, la arteria y el nervio. [[K5 s. 53]]'],
    ])],
  });

  VIZ.an01d_yansima = el => SEKIL.cizim(el, {
    baslik: 'Reflexión pleural y proyecciones de superficie',
    giris: 'Localice primero el receso entre el borde inferior del pulmón y el borde inferior de la pleura. Después, estudie las tres proyecciones óseas en vistas separadas. [[K5 s. 48–49]]',
    gorunumler: [
      gorunum('Receso pleural', 'reses', 1088, [
        [532, 848, 'Borde inf. del pulmón', 'En la respiración tranquila, el pulmón no llena la parte más inferior del saco pleural. [[K5 s. 49]]'],
        [646, 888, 'Receso costodiafragmático', 'Es el espacio en hendidura donde se tocan la pleura costal y la diafragmática. Es la reserva en la que se expande el pulmón durante la inspiración forzada. [[K5 s. 49]]'],
        [401, 878, 'Cúpula diafragmática', 'El borde inferior de la pleura parietal no llega hasta la línea de inserción del diafragma en la pared torácica. [[K5 s. 49]]'],
      ]),
      gorunum('Anterior', 'yansima', 428, [
        [90, 316, '8.ª costilla', 'Por delante, el borde inferior de la pleura cruza la octava costilla en la línea medioclavicular. [[K5 s. 49]]'],
      ], [0, 0, 350, 428]),
      gorunum('Lateral', 'yansima', 428, [
        [500, 361, '10.ª costilla', 'El punto más bajo del borde inferior se sitúa a nivel de la décima costilla en la línea medioaxilar. [[K5 s. 49]]'],
      ], [355, 0, 295, 428]),
      gorunum('Posterior', 'yansima', 428, [
        [832, 366, 'Apófisis espinosa T12', 'Por detrás, el borde inferior de la pleura alcanza la apófisis espinosa de T12. En el ángulo costovertebral desciende un poco por debajo del borde costal. [[K5 s. 49]]'],
      ], [650, 0, 374, 428]),
    ],
  });

  VIZ.an01d_ucgen = el => SEKIL.cizim(el, {
    baslik: 'Límites de superficie del triángulo de seguridad en la pared torácica lateral',
    giris: 'La parte anterior queda a la izquierda. En el lado con el brazo elevado, siga los dos bordes musculares. La base del área coloreada pasa por el quinto espacio intercostal. [[K5 s. 50]]',
    gorunumler: [gorunum('Pared torácica lat.', 'ucgen', 1024, [
      [587, 326, 'Vértice · Bajo la axila', 'El vértice del triángulo se encuentra justo por debajo de la axila. [[K5 s. 50]]'],
      [403, 469, 'Límite ant. · Pectoral mayor', 'El borde lateral del pectoral mayor limita el triángulo por delante. [[K5 s. 50]]'],
      [608, 470, 'Límite post. · Dorsal ancho', 'El borde anterior del dorsal ancho limita el triángulo por detrás. [[K5 s. 50]]'],
      [480, 541, 'Base · 5.º espacio intercostal', 'La línea horizontal que pasa por el quinto espacio intercostal forma la base del triángulo. [[K5 s. 50]]'],
    ])],
  });
})();
