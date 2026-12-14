(() => {
  'use strict';

  VIZ.an06a_taban = (el) => SEKIL.cizim(el, {
    baslik: 'Vista inferior de la base del encéfalo',
    giris: 'Localice la arteria basilar en la línea media y busque después las raíces nerviosas hacia ambos lados. [[K5 s. 246]]',
    gorunumler: [{
      ad: 'Vista inferior de la base del encéfalo', resim: '../img/anatomi/06a-taban.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 457, y: 120, ad: 'Bulbo olfatorio', metin: 'Las fibras de las células receptoras que atraviesan la lámina cribosa llegan a las células mitrales del bulbo. [[K5 s. 248]]' },
        { x: 571, y: 248, ad: 'Tracto olfatorio', metin: 'Los axones de las células mitrales avanzan hacia atrás dentro del tracto. [[K5 s. 248]]' },
        { x: 510, y: 397, ad: 'Quiasma óptico', metin: 'Aquí se cruzan las fibras de las mitades mediales de la retina. [[K5 s. 250]]' },
        { x: 515, y: 602, ad: 'Arteria basilar', metin: 'Es uno de los vasos que permiten apreciar las relaciones entre las arterias y las raíces nerviosas en la base del encéfalo. [[K5 s. 246]]' },
        { x: 565, y: 885, ad: 'Arteria vertebral', metin: 'En la vista de la base del encéfalo de K5 se muestran juntas las arterias vertebrales y la arteria basilar. [[K5 s. 246]]' },
        { x: 365, y: 620, ad: 'Raíz del nervio V', metin: 'La columna sensitiva somática se relaciona con la sensibilidad facial y el núcleo motor del V, con los músculos del primer arco. [[K5 s. 245–247]]' },
      ],
    }],
  });

  VIZ.an06a_lamina = (el) => SEKIL.cizim(el, {
    baslik: 'Corte transversal del rombencéfalo primitivo',
    giris: 'En el corte, al pasar del área sensitiva dorsal al área motora ventral, localice el surco de la superficie interna. [[K5 s. 245–247]]',
    gorunumler: [{
      ad: 'Corte transversal del rombencéfalo primitivo', resim: '../img/anatomi/06a-lamina.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 328, y: 251, ad: 'Lámina alar', metin: 'El grupo celular dorsal del tubo recibe las fibras aferentes y da lugar a cuatro columnas sensitivas. [[K5 s. 245–247]]' },
        { x: 356, y: 470, ad: 'Surco limitante', metin: 'El surco del borde de la luz es el límite entre el área aferente de la lámina alar y el área eferente de la lámina basal. [[K5 s. 245]]' },
        { x: 682, y: 673, ad: 'Lámina basal', metin: 'El grupo celular ventral forma las columnas eferentes somática, branquial y visceral general. [[K5 s. 245–247]]' },
      ],
    }],
  });

  VIZ.an06a_koku = (el) => SEKIL.cizim(el, {
    baslik: 'Corte lateral del techo de la nariz',
    giris: 'Siga los fascículos desde el techo de la nariz hasta el bulbo a través de la lámina cribosa. [[K5 s. 248]]',
    gorunumler: [{
      ad: 'Corte lateral del techo de la nariz', resim: '../img/anatomi/06a-koku.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 401, y: 172, ad: 'Bulbo olfatorio', metin: 'Las dendritas de las células mitrales hacen aquí sinapsis con las fibras procedentes de la mucosa. [[K5 s. 248]]' },
        { x: 805, y: 185, ad: 'Tracto olfatorio', metin: 'Los axones de las células mitrales que salen del bulbo avanzan hacia el uncus y la sustancia perforada anterior. [[K5 s. 248]]' },
        { x: 557, y: 211, ad: 'Lámina cribosa', metin: 'La lámina perforada del etmoides es el lugar por donde los fascículos nerviosos pasan al cráneo. [[K5 s. 248]]' },
        { x: 379, y: 264, ad: 'Fascículos olfatorios', metin: 'Las prolongaciones de los receptores del cornete superior y de la parte superior del tabique se reúnen en unos 20 pequeños fascículos. [[K5 s. 248]]' },
      ],
    }],
  });

  VIZ.an06a_retina = (el) => SEKIL.cizim(el, {
    baslik: 'Corte de la retina del vítreo a la coroides',
    giris: 'Avance desde la célula ganglionar hacia la célula bipolar y los receptores. [[K5 s. 249]]',
    gorunumler: [{
      ad: 'Corte de la retina del vítreo a la coroides', resim: '../img/anatomi/06a-retina.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 276, y: 109, ad: 'Célula ganglionar', metin: 'Sus axones se reúnen a nivel del disco óptico y abandonan el ojo. [[K5 s. 249]]' },
        { x: 522, y: 215, ad: 'Células bipolares', metin: 'La capa celular intermedia está entre los receptores y las células ganglionares. [[K5 s. 249]]' },
        { x: 605, y: 344, ad: 'Conos y bastones', metin: 'La capa receptora que capta la luz es vecina de las células pigmentarias. [[K5 s. 249]]' },
        { x: 778, y: 402, ad: 'Células pigmentarias', metin: 'En el corte de la retina se sitúan entre los fotorreceptores y la coroides. [[K5 s. 249]]' },
        { x: 301, y: 466, ad: 'Coroides', metin: 'La coroides se ve por fuera de las células pigmentarias. [[K5 s. 249]]' },
      ],
    }],
  });

  VIZ.an06a_kiazma = (el) => SEKIL.cizim(el, {
    baslik: 'Vista superior de la vía visual',
    giris: 'Localice dónde se unen los dos nervios ópticos y siga un tracto hacia atrás. [[K5 s. 250]]',
    gorunumler: [{
      ad: 'Vista superior de la vía visual', resim: '../img/anatomi/06a-kiazma.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 335, y: 442, ad: 'Nervio óptico', metin: 'El nervio avanza desde el ojo hacia atrás y medialmente y llega primero al agujero óptico. [[K5 s. 250]]' },
        { x: 510, y: 651, ad: 'Quiasma óptico', metin: 'Aquí pasan al lado contrario las fibras que transmiten la información de los campos visuales temporales de ambos ojos. [[K5 s. 250]]' },
        { x: 654, y: 776, ad: 'Tracto óptico', metin: 'Lleva las fibras de la retina lateral del mismo lado y las de la retina medial cruzadas del lado contrario. [[K5 s. 250]]' },
      ],
    }],
  });

  VIZ.an06a_okulomotor = (el) => SEKIL.cizim(el, {
    baslik: 'Vista lateral del tronco del encéfalo',
    giris: 'Con las dos elevaciones de la cara dorsal, compare los niveles de los núcleos de los pares III y IV. [[K5 s. 251–253]]',
    gorunumler: [{
      ad: 'Vista lateral del tronco del encéfalo', resim: '../img/anatomi/06a-okulomotor.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 731, y: 153, ad: 'Colículo superior', metin: 'A este nivel, el núcleo somático del III y el núcleo de Edinger–Westphal están en el suelo del acueducto. [[K5 s. 251]]' },
        { x: 739, y: 279, ad: 'Colículo inferior', metin: 'A este nivel está el núcleo del IV y la salida superficial de las fibras queda justo detrás del colículo. [[K5 s. 253]]' },
        { x: 364, y: 602, ad: 'Puente', metin: 'La región donde se forma la flexura pontina corresponde a el puente en desarrollo. [[K5 s. 245]]' },
        { x: 552, y: 1134, ad: 'Bulbo raquídeo', metin: 'El núcleo del tracto solitario se encuentra en la sustancia gris central del bulbo raquídeo. [[K5 s. 246]]' },
      ],
    }],
  });

  VIZ.an06a_kavernoz = (el) => SEKIL.cizim(el, {
    baslik: 'Vista anterior del vértice de la órbita',
    giris: 'Distinga el agujero óptico redondo de la fisura alargada y siga después el borde del anillo. [[K5 s. 250]]',
    gorunumler: [{
      ad: 'Vista anterior del vértice de la órbita', resim: '../img/anatomi/06a-kavernoz.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 562, y: 280, ad: 'Agujero óptico', metin: 'El nervio óptico y la arteria oftálmica usan este paso; el nervio está superomedial a la arteria. [[K5 s. 250]]' },
        { x: 366, y: 297, ad: 'Fisura orbitaria superior', metin: 'El IV entra en la órbita lateralmente al anillo, y las ramas superior e inferior del III, por dentro del anillo. [[K5 s. 252–254]]' },
        { x: 508, y: 329, ad: 'Anillo tendinoso común', metin: 'Los músculos rectos se originan en este anillo del vértice de la órbita. [[K5 s. 250]]' },
      ],
    }],
  });

  VIZ.an06a_troklear = (el) => SEKIL.cizim(el, {
    baslik: 'Órbita derecha desde arriba',
    giris: 'Compare el músculo oblicuo superior con el recto superior, que recibe fibras de la rama superior del III. [[K5 s. 252–254]]',
    gorunumler: [{
      ad: 'Órbita derecha desde arriba', resim: '../img/anatomi/06a-troklear.webp', en: 1024, boy: 1074,
      noktalar: [
        { x: 663, y: 481, ad: 'Oblicuo superior', metin: 'El nervio troclear pasa medialmente por encima del nervio óptico y entra en este músculo. [[K5 s. 253–254]]' },
        { x: 491, y: 442, ad: 'Recto superior', metin: 'Las fibras motoras del recto superior llegan con la rama superior del nervio oculomotor. [[K5 s. 252]]' },
        { x: 324, y: 331, ad: 'Globo ocular', metin: 'Con el III completamente seccionado, el oblicuo superior y el recto lateral, que mantienen su acción, desvían el globo ocular hacia fuera. [[K5 s. 253]]' },
      ],
    }],
  });
})();
