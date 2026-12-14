(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  function gorunum(ad, dosya, boy, noktalar, kirp) {
    return { ad, resim: '../img/anatomi/04b-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  VIZ.an04b_kok = el => SEKIL.cizim(el, {
    baslik: 'De raíces a troncos',
    giris: 'Siga las raíces desde la columna hacia fuera. C7 continúa sola como tronco medio. [[K5 s. 165–166]]',
    gorunumler: [
      gorunum('Dos uniones', 'kok-trunkus', 683, [
        nokta(710, 104, 'Raíz C5', 'La raíz más alta se une con C6. [[K5 s. 166]]'),
        nokta(720, 189, 'Raíz C6', 'C6 se une con C5 y forma el tronco superior. [[K5 s. 166]]'),
        nokta(698, 377, 'Raíz C7', 'Llega al tronco medio sin recibir otra raíz. [[K5 s. 166]]'),
        nokta(704, 483, 'Raíz C8', 'C8 se une con la aportación de T1. [[K5 s. 166]]'),
        nokta(706, 582, 'Aporte de T1', 'La mayor parte de la rama anterior de T1 se une al tronco inferior. [[K5 s. 165–166]]'),
        nokta(246, 285, 'Tronco superior', 'Transporta fibras C5 y C6. [[K5 s. 166]]'),
        nokta(246, 365, 'Tronco medio', 'Su único origen es C7. [[K5 s. 166]]'),
        nokta(246, 437, 'Tronco inferior', 'Las raíces C8 y T1 se unen y forman el tronco inferior. [[K5 s. 166]]')
      ]),
      gorunum('Base del cuello', 'kok', 936, [
        nokta(580, 178, 'Raíz C5', 'C5 pasa por detrás del agujero transverso y entra en el surco entre los tubérculos. [[K5 s. 165]]'),
        nokta(574, 269, 'Raíz C6', 'C6 es la segunda raíz que se une al tronco superior. [[K5 s. 166]]'),
        nokta(469, 340, 'Tronco superior', 'C5 y C6 se unen aquí. De este tronco sale el nervio supraescapular hacia la articulación del hombro. [[K5 s. 166]] [[K5 s. 171]]'),
        nokta(557, 402, 'Raíz C7', 'C7 continúa su camino como tronco medio. [[K5 s. 166]]'),
        nokta(537, 525, 'Raíz C8', 'C8 se une con T1 y forma el tronco inferior. [[K5 s. 166]]'),
        nokta(515, 625, 'Aporte de T1', 'La mayor parte de la rama anterior de T1 se une al tronco inferior. [[K5 s. 165–166]]')
      ])
    ]
  });

  VIZ.an04b_oluk = el => SEKIL.cizim(el, {
    baslik: 'Espacio interescalénico a nivel de C6',
    giris: 'Parte anterior arriba, vértebra a la izquierda. Localice las secciones de los nervios entre las caras enfrentadas de los músculos. [[K5 s. 166–167]] [[K5 s. 171–172]]',
    gorunumler: [
      gorunum('Corte axial', 'oluk', 683, [
        nokta(348, 159, 'Escaleno ant.', 'La lámina fascial anterior cubre la cara posterior de este músculo. [[K5 s. 166]]'),
        nokta(685, 483, 'Escaleno medio', 'La lámina fascial posterior cubre la cara anterior de este músculo. [[K5 s. 166]]'),
        nokta(557, 297, 'Nervios del espacio', 'Las raíces y los troncos proximales discurren en el tejido conjuntivo graso entre los músculos escalenos. [[K5 s. 166]] [[K5 s. 172]]'),
        nokta(363, 333, 'Lámina fascial ant.', 'Parte del tubérculo anterior y limita el espacio por delante. [[K5 s. 166]]'),
        nokta(672, 280, 'Lámina fascial post.', 'Parte del tubérculo posterior. Ambas láminas continúan lateralmente con la vaina del plexo. [[K5 s. 166]]'),
        nokta(201, 384, 'Agujero transverso', 'Los vasos vertebrales pasan por esta abertura. [[K5 s. 165]]')
      ])
    ]
  });

  VIZ.an04b_kosta = el => SEKIL.cizim(el, {
    baslik: 'De la base del cuello a la primera costilla',
    giris: 'Los troncos superior y medio pasan por encima de la arteria y el inferior, por detrás. [[K5 s. 169]]',
    gorunumler: [
      gorunum('Del cuello al hombro', 'kosta-bolge', 683, [
        nokta(485, 341, 'Troncos del plexo', 'Los tres troncos que salen del espacio interescalénico avanzan hacia abajo y lateralmente y cruzan la primera costilla. [[K5 s. 168–169]]'),
        nokta(691, 309, 'Escaleno ant.', 'La inserción del músculo muestra la conexión entre el surco interescalénico del cuello y la primera costilla. [[K5 s. 173]]'),
        nokta(582, 354, 'Arteria subclavia', 'Los troncos superior y medio quedan por encima de la arteria a nivel de la primera costilla. [[K5 s. 169]]'),
        nokta(725, 403, 'Vena subclavia', 'En la base del cuello, los vasos subclavios son adyacentes al plexo. [[K5 s. 167]]'),
        nokta(613, 460, 'Primera costilla', 'En el borde lateral de la costilla, cada tronco da lugar a una división anterior y otra posterior. [[K5 s. 168–169]]'),
        nokta(622, 563, 'Pleura', 'Todo abordaje periclavicular conlleva riesgo de punción pleural y neumotórax. [[K5 s. 173]]')
      ]),
      gorunum('Relaciones costales', 'kosta', 683, [
        nokta(350, 189, 'Troncos superior y medio', 'Al cruzar la primera costilla quedan por encima de la arteria. [[K5 s. 169]]'),
        nokta(465, 216, 'Arteria subclavia', 'Pasa sobre la primera costilla junto con el plexo. [[K5 s. 169]]'),
        nokta(412, 272, 'Tronco inferior', 'Contacta con la costilla por detrás de la arteria y aquí puede dejar un surco. [[K5 s. 169]]'),
        nokta(649, 155, 'Escaleno ant.', 'El punto donde el músculo se inserta en la primera costilla se encuentra siguiendo el surco interescalénico hacia abajo. [[K5 s. 173]]'),
        nokta(827, 330, 'Vena subclavia', 'En el abordaje perivascular, los vasos están muy cerca del plexo. [[K5 s. 167]] [[K5 s. 173]]'),
        nokta(550, 506, 'Primera costilla', 'En K5 se describe como el apoyo óseo del abordaje perivascular. [[K5 s. 173]]'),
        nokta(409, 371, 'Pleura', 'La punción de la pleura puede causar neumotórax en los abordajes periclaviculares. [[K5 s. 173]]')
      ])
    ]
  });

  VIZ.an04b_kord = el => SEKIL.cizim(el, {
    baslik: 'Fascículos alrededor de la arteria axilar y formación del nervio mediano',
    giris: 'Nombre los fascículos según su relación con la arteria por detrás del pectoral menor. En la disección, siga las dos raíces del nervio mediano. [[K5 s. 168–170]]',
    gorunumler: [
      gorunum('Fascículos en corte', 'kord-kesit', 683, [
        nokta(469, 320, 'Arteria axilar', 'Para describir la posición de los tres fascículos por detrás del pectoral menor se toma la arteria como referencia. [[K5 s. 169]]'),
        nokta(297, 349, 'Fasc. lateral', 'Las divisiones anteriores de los troncos superior y medio se unen en este fascículo, lateral a la arteria. [[K5 s. 168–169]]'),
        nokta(466, 500, 'Fasc. posterior', 'El fascículo que reúne las divisiones posteriores de los tres troncos queda por detrás de la arteria. [[K5 s. 168–169]]'),
        nokta(646, 362, 'Fasc. medial', 'La división anterior del tronco inferior discurre a este nivel medial a la arteria. [[K5 s. 168–169]]'),
        nokta(551, 163, 'Pectoral menor', 'Por detrás del músculo visible delante en el corte, los fascículos adoptan la posición que les da nombre. [[K5 s. 169]]')
      ]),
      gorunum('Raíces del nervio mediano', 'kord', 683, [
        nokta(622, 301, 'Pectoral menor', 'En el borde lateral del músculo, los fascículos lateral y medial dan una raíz cada uno al nervio mediano. [[K5 s. 168]]'),
        nokta(441, 341, 'Arteria axilar', 'Los fascículos lateral y medial dan una raíz cada uno al nervio mediano. [[K5 s. 168]]'),
        nokta(389, 342, 'Raíz lateral', 'La raíz procedente del fascículo lateral transporta fibras C6–C7. [[K5 s. 169]]'),
        nokta(512, 397, 'Raíz medial', 'La raíz procedente del fascículo medial transporta fibras C8 y T1. [[K5 s. 170]]'),
        nokta(436, 562, 'Nervio mediano', 'Las dos raíces se unen en un solo nervio. [[K5 s. 168]]')
      ], [120, 75, 620, 603])
    ]
  });

  VIZ.an04b_aksilla = el => SEKIL.cizim(el, {
    baslik: 'Vistas de superficie y de disección de la región axilar',
    giris: 'Localice la axila con el brazo en ángulo recto con el tronco. En la disección, siga los nervios que acompañan a la arteria y la rama que se separa proximalmente. [[K5 s. 173–174]]',
    gorunumler: [
      gorunum('Posición del brazo', 'aksilla-pozisyon', 512, [
        nokta(250, 167, 'Brazo en abducción', 'En la descripción de K5 del abordaje axilar, el brazo forma un ángulo de 90° con el tronco. [[K5 s. 174]]'),
        nokta(489, 166, 'A. en la axila alta', 'El pulso de la arteria axilar se busca en la parte alta de la axila. [[K5 s. 174]]')
      ]),
      gorunum('Trayecto nervioso', 'aksilla', 683, [
        nokta(618, 324, 'Arteria axilar', 'En la axila alta avanza a lo largo del húmero junto con los nervios terminales. [[K5 s. 173]]'),
        nokta(472, 368, 'Vena axilar', 'A este nivel, la vena también discurre junto con los nervios. [[K5 s. 173]]'),
        nokta(386, 411, 'Nervios mediano, cubital y radial', 'Los tres nervios terminales a los que se dirige el abordaje axilar se encuentran en este paquete. [[K5 s. 173]]'),
        nokta(329, 290, 'Nervio musculocutáneo', 'Suele separarse del plexo por encima de este punto, por lo que con frecuencia se bloquea aparte. [[K5 s. 174]]')
      ], [130, 143, 755, 433])
    ]
  });
})();
