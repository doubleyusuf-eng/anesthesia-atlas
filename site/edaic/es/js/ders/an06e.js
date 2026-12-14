(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an06e_farenks = (el) => SEKIL.cizim(el, {
    baslik: 'Estilofaríngeo y pared de la faringe', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Faringe, vista lateral', resim: '../img/anatomi/06e-farenks.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 313, y: 285, ad: 'Apófisis estiloides', metin: 'Tras la salida yugular, el IX discurre en un plano profundo respecto a la apófisis estiloides y a los músculos que se insertan en ella. [[K5 s. 282]]' },
          { x: 401, y: 446, ad: 'Estilofaríngeo', metin: 'El IX cruza este músculo derivado del tercer arco branquial y le proporciona inervación motora. [[K5 s. 281–282]]' },
          { x: 459, y: 425, ad: 'Nervio glosofaríngeo', metin: 'Siga la rama amarilla entre los dos constrictores. [[K5 s. 282]] El nervio entra aquí en la faringe y se distribuye por la base de la lengua y por la mucosa de la amígdala y de la faringe. [[K5 s. 282]]' },
          { x: 477, y: 329, ad: 'Constrictor superior', metin: 'Es el músculo situado por encima del espacio por el que el IX entra en la faringe. [[K5 s. 282]]' },
          { x: 469, y: 514, ad: 'Constrictor medio', metin: 'Queda por debajo del espacio de entrada del IX, y la rama faríngea del vago se une al plexo sobre este músculo. [[K5 s. 282]] [[K5 s. 288]]' },
        ],
      },
      { ad: 'Agujero yugular', resim: '../img/anatomi/06e-foramen.webp', en: 1024, boy: 512,
        noktalar: [
          { x: 200, y: 275, ad: 'Seno petroso inferior', metin: 'El extremo izquierdo de la imagen es anterior; este seno venoso queda por delante de los nervios. [[K5 s. 285]]' },
          { x: 310, y: 260, ad: 'IX', metin: 'Es el nervio más anterior, en una vaina dural separada. [[K5 s. 281]] [[K5 s. 285]]' },
          { x: 408, y: 266, ad: 'X', metin: 'El vago pasa por detrás del IX y por delante del XI. [[K5 s. 285]]' },
          { x: 467, y: 271, ad: 'XI', metin: 'El nervio accesorio está en la misma vaina que el vago. [[K5 s. 285]]' },
          { x: 689, y: 216, ad: 'Vena yugular', metin: 'La porción venosa más posterior del corte continúa en la vena yugular interna. [[K5 s. 285]]' },
        ],
      },
    ],
  });

  VIZ.an06e_karotis = (el) => SEKIL.cizim(el, {
    baslik: 'Cara profunda de la bifurcación carotídea', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Bifurcación carotídea', resim: '../img/anatomi/06e-karotis.webp', en: 1024, boy: 1536,
        noktalar: [
          { x: 409, y: 655, ad: 'Seno carotídeo', metin: 'Localice la porción en que la luz se dilata al inicio de la carótida interna. [[K5 s. 283]] La delgada pared arterial recibe una densa inervación glosofaríngea. [[K5 s. 283]]' },
          { x: 495, y: 777, ad: 'Cuerpo carotídeo', metin: 'La rica vascularización sinusoidal de la pequeña estructura ovalada situada en la profundidad de la bifurcación permite vigilar los cambios de la composición química de la sangre. [[K5 s. 283]]' },
          { x: 409, y: 392, ad: 'Rama carotídea del IX', metin: 'Esta rama, que desciende a lo largo de la carótida interna, transporta las aferencias reflejas tanto del seno como del cuerpo carotídeo. [[K5 s. 282–283]]' },
          { x: 488, y: 1100, ad: 'Carótida común', metin: 'Siga la bifurcación del vaso desde abajo hasta llegar al lugar donde está el cuerpo carotídeo. [[K5 s. 283]]' },
        ],
      },
      { ad: 'Referencias óseas para el bloqueo', resim: '../img/anatomi/06e-stiloid.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 182, y: 306, ad: 'Apófisis mastoides', metin: 'La línea de superficie descrita para el bloqueo une esta apófisis con el ángulo de la mandíbula. [[K5 s. 283]]' },
          { x: 391, y: 516, ad: 'Ángulo de la mandíbula', metin: 'El punto de entrada en la piel está en el punto medio de la línea que une las dos referencias óseas. [[K5 s. 283]]' },
          { x: 302, y: 344, ad: 'Apófisis estiloides', metin: 'La apófisis estiloides es la referencia profunda; al avanzar la aguja perpendicularmente a la piel, se espera alcanzarla a una profundidad de hasta 3 cm. [[K5 s. 283]]' },
        ],
      },
    ],
  });

  VIZ.an06e_boyun = (el) => SEKIL.cizim(el, {
    baslik: 'Localice el vago en la vaina carotídea', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Corte transversal del cuello', resim: '../img/anatomi/06e-boyun.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 334, y: 318, ad: 'Carótida común', metin: 'En la parte inferior del cuello, la arteria vecina del vago es la carótida común y, arriba, la sustituye la carótida interna. [[K5 s. 285]]' },
          { x: 630, y: 311, ad: 'Vena yugular interna', metin: 'A lo largo del trayecto cervical del vago se observa la misma vena adyacente, tanto arriba como abajo. [[K5 s. 285]]' },
          { x: 453, y: 408, ad: 'Vago', metin: 'En el corte, la parte anterior está arriba; el nervio amarillo se sitúa entre la arteria y la vena, hacia atrás. [[K5 s. 285]]' },
          { x: 496, y: 482, ad: 'Cadena simpática cervical', metin: 'Localice por separado la cadena simpática, detrás de la vaina, y el vago, dentro de ella. [[K5 s. 285]]' },
        ],
      },
    ],
  });

  VIZ.an06e_toraks = (el) => SEKIL.cizim(el, {
    baslik: 'Entrada torácica y cayado aórtico, vista anterior', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Mediastino, vista anterior', resim: '../img/anatomi/06e-toraks.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 329, y: 432, ad: 'Rama recurrente derecha', metin: 'La derecha del paciente queda a la izquierda de la imagen. [[K5 s. 285–286]] El vago derecho cruza la primera porción de la subclavia y da la rama recurrente en su borde inferior. [[K5 s. 285–286]]' },
          { x: 274, y: 390, ad: 'Arteria subclavia derecha', metin: 'Localice esta arteria en la raíz del cuello para identificar el giro del nervio recurrente derecho. [[K5 s. 285–286]]' },
          { x: 609, y: 715, ad: 'Rama recurrente izquierda', metin: 'La rama recurrente del vago izquierdo se separa en el borde inferior del cayado aórtico, por lo que su giro queda más bajo que el de la derecha. [[K5 s. 285–286]]' },
          { x: 539, y: 650, ad: 'Cayado aórtico', metin: 'El vago izquierdo cruza el cayado en un punto más lateral y posterior que el nervio frénico. [[K5 s. 286]]' },
          { x: 507, y: 373, ad: 'Tráquea', metin: 'Tras pasar al tórax por detrás de la vena braquiocefálica, el vago derecho discurre por la cara lateral de la tráquea. [[K5 s. 285]]' },
        ],
      },
    ],
  });

  VIZ.an06e_mide = (el) => SEKIL.cizim(el, {
    baslik: 'Vago anterior en el cardias y la curvatura menor', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Cara anterior del estómago', resim: '../img/anatomi/06e-mide.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 498, y: 204, ad: 'Vago anterior', metin: 'El tronco situado delante, cerca del esófago, contiene fibras de los vagos izquierdo y derecho. [[K5 s. 286–287]]' },
          { x: 535, y: 385, ad: 'Ramas cardiales', metin: 'Del vago anterior salen ramas hacia la región de entrada del estómago. [[K5 s. 287]]' },
          { x: 474, y: 643, ad: 'Curvatura menor', metin: 'Las ramas gástricas del tronco anterior llegan también a la curvatura menor. [[K5 s. 287]]' },
          { x: 408, y: 400, ad: 'Rama hepática', metin: 'La gran rama hepática del vago anterior da la rama que va al píloro y al antro. [[K5 s. 287]]' },
        ],
      },
    ],
  });

  VIZ.an06e_aksesuar = (el) => SEKIL.cizim(el, {
    baslik: 'Anatomía de superficie del trago al trapecio', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Cara lateral del cuello', resim: '../img/anatomi/06e-aksesuar.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 479, y: 115, ad: 'Trago', metin: 'Al trazar la proyección superficial del XI, comience por esta referencia en la parte superior. [[K5 s. 290]]' },
          { x: 425, y: 451, ad: 'Esternocleidomastoideo', metin: 'El XI perfora e inerva este músculo; la unión de los tercios superior y medio del borde posterior es la referencia de superficie del nervio. [[K5 s. 290]]' },
          { x: 575, y: 478, ad: 'Nervio accesorio', metin: 'El nervio que atraviesa el triángulo posterior puede lesionarse en la disección de los ganglios linfáticos del cuello. [[K5 s. 290]]' },
          { x: 710, y: 598, ad: 'Trapecio', metin: 'El nervio llega al borde anterior del músculo y entra en su cara profunda. [[K5 s. 290]]' },
          { x: 606, y: 775, ad: 'Clavícula', metin: 'La referencia de superficie en el borde anterior del trapecio está unos 5 cm por encima de la clavícula. [[K5 s. 290]]' },
        ],
      },
    ],
  });

  VIZ.an06e_dil = (el) => SEKIL.cizim(el, {
    baslik: 'Nervio hipogloso en el suelo de la boca', giris: 'Seleccione un número para examinar las relaciones.',
    gorunumler: [
      { ad: 'Suelo de la boca', resim: '../img/anatomi/06e-dil.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 576, y: 411, ad: 'Nervio hipogloso', metin: 'Al pasar sobre el hiogloso, el XII se dirige hacia delante y arriba y luego se distribuye por los músculos de la lengua sobre el geniogloso. [[K5 s. 290]]' },
          { x: 589, y: 326, ad: 'Hiogloso', metin: 'Al pasar sobre el hiogloso, el XII se sitúa junto a la cara profunda de la glándula submandibular. [[K5 s. 290]]' },
          { x: 324, y: 328, ad: 'Geniogloso', metin: 'Al seguir la distribución terminal del XII, localice este músculo después del hiogloso. [[K5 s. 290]]' },
          { x: 853, y: 299, ad: 'Glándula submandibular', metin: 'Tras pasar entre la glándula y el hiogloso, el XII queda por debajo del conducto submandibular y del nervio lingual. [[K5 s. 290]]' },
        ],
      },
    ],
  });
})();
