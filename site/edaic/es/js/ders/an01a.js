(() => {
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01a_taban = (el) => SEKIL.cizim(el, {
    baslik: 'Suelo de la boca con la lengua elevada',
    giris: 'Localice el frenillo y siga después el pliegue hacia atrás desde el orificio del conducto situado a su lado. [[K5 s. 3–4]]',
    gorunumler: [{ ad: 'Frontal', resim: '../img/anatomi/01a-taban.webp', en: 1024, boy: 683, noktalar: [
      nokta(510, 326, 'Frenillo lingual', 'Es el pliegue de la línea media que une la cara inferior de la lengua con la mucosa del suelo de la boca, dirigida hacia la mandíbula. [[K5 s. 3–4]]'),
      nokta(474, 452, 'Orificio del cond. submandibular', 'Los conductos de Wharton se abren a ambos lados del frenillo, en el extremo de los pliegues sublinguales. [[K5 s. 3–4]]'),
      nokta(706, 406, 'Pliegue sublingual', 'Cubre la glándula sublingual y se extiende hacia atrás y hacia fuera desde el orificio del conducto submandibular. [[K5 s. 3]]'),
    ] }],
  });

  VIZ.an01a_agiz = (el) => SEKIL.cizim(el, {
    baslik: 'Paladar blando visto desde la boca',
    giris: 'Localice la úvula en la línea media y, a cada lado, los pliegues que limitan la amígdala. [[K5 s. 3–5]]',
    gorunumler: [{ ad: 'Frontal', resim: '../img/anatomi/01a-agiz.webp', en: 1024, boy: 683, noktalar: [
      nokta(512, 293, 'Úvula', 'Cuelga en la línea media del borde libre del paladar blando. [[K5 s. 3–4]]'),
      nokta(275, 322, 'Arco palatogloso', 'El palatogloso de este pliegue anterior desciende desde el paladar blando hasta el lateral de la lengua. [[K5 s. 4–5]]'),
      nokta(667, 321, 'Arco palatofaríngeo', 'El palatofaríngeo del pliegue posterior une el paladar con la pared lateral de la faringe. [[K5 s. 4–5]]'),
      nokta(716, 367, 'Amígdala palatina', 'Se ve entre los arcos palatogloso y palatofaríngeo. [[K5 s. 4]]'),
      nokta(569, 163, 'Paladar blando', 'Su cara bucal está cubierta por epitelio plano estratificado. [[K5 s. 3]]'),
    ] }],
  });

  VIZ.an01a_konka = (el) => SEKIL.cizim(el, {
    baslik: 'Pared lateral derecha de la nariz, vista medial',
    giris: 'Mirando hacia atrás desde el vestíbulo, localice el meato situado bajo cada cornete. [[K5 s. 7–8]]',
    gorunumler: [{ ad: 'Vista medial', resim: '../img/anatomi/01a-konka.webp', en: 1024, boy: 577, noktalar: [
      nokta(96, 447, 'Vestíbulo', 'En la parte inferior del ensanchamiento situado justo detrás de la narina hay pelos. [[K5 s. 7]]'),
      nokta(729, 142, 'Cornete superior', 'El cornete superior, corto, se desarrolla a partir de la cara interna del laberinto etmoidal. [[K5 s. 8]]'),
      nokta(580, 258, 'Cornete medio', 'El cornete medio, como el superior, pertenece al hueso etmoides. [[K5 s. 8]]'),
      nokta(490, 398, 'Cornete inferior', 'De los tres cornetes de la pared lateral, solo el inferior es un hueso independiente. [[K5 s. 8]]'),
      nokta(655, 464, 'Meato inferior', 'El conducto nasolagrimal desemboca en la parte anterior de este meato, entre el cornete inferior y el suelo nasal. [[K5 s. 8–9]]'),
    ] }],
  });

  VIZ.an01a_antrum = (el) => SEKIL.cizim(el, {
    baslik: 'Seno maxilar en corte coronal',
    giris: 'Examine cada antro junto con las raíces dentarias situadas debajo, la órbita por encima y la cavidad nasal en su lado medial. [[K5 s. 9–10]]',
    gorunumler: [{ ad: 'Coronal', resim: '../img/anatomi/01a-antrum.webp', en: 1024, boy: 683, noktalar: [
      nokta(213, 333, 'Antro maxilar', 'Esta cavidad, que ocupa el cuerpo del maxilar, es el mayor de los senos paranasales. [[K5 s. 9]]'),
      nokta(793, 211, 'Techo del antro', 'Esta lámina contigua a la órbita es la lámina orbitaria del maxilar y contiene el conducto infraorbitario. [[K5 s. 9]]'),
      nokta(210, 524, 'Raíces molares', 'Las raíces de los molares pueden abultar el suelo del seno, e incluso una o varias raíces pueden perforarlo. [[K5 s. 9]]'),
      nokta(614, 117, 'Celdillas etmoidales', 'Se sitúan en la parte superior de la pared lateral de la cavidad nasal, por dentro de la lámina orbitaria. [[K5 s. 10]]'),
      nokta(508, 337, 'Tabique nasal', 'Separa las dos cavidades nasales. [[K5 s. 7]]'),
      nokta(565, 467, 'Paladar duro', 'Los huesos del suelo nasal forman también el paladar duro de la cavidad bucal. [[K5 s. 3]] [[K5 s. 7]]'),
    ] }],
  });

  VIZ.an01a_drenaj = (el) => SEKIL.cizim(el, {
    baslik: 'Orificios de drenaje en la pared lateral derecha de la nariz',
    giris: 'La parte anterior está a la izquierda. Los cornetes están parcialmente retirados. En el meato medio, localice primero la bula y después el hiato semilunar, que sigue su borde inferior. [[K5 s. 8–9]]',
    gorunumler: [{ ad: 'Disección desde medial', resim: '../img/anatomi/01a-drenaj.webp', en: 1024, boy: 683, noktalar: [
      nokta(725, 177, 'Receso esfenoetmoidal', 'El seno esfenoidal se abre en este receso situado por detrás y por encima del cornete superior. [[K5 s. 8]]'),
      nokta(652, 284, 'Meato superior', 'Las celdillas etmoidales posteriores drenan por los orificios visibles bajo el cornete superior, corto. [[K5 s. 8–9]]'),
      nokta(414, 291, 'Bula etmoidal', 'Las celdillas etmoidales medias forman este abultamiento en la pared lateral del meato medio y se abren en su superficie. [[K5 s. 8]]'),
      nokta(501, 358, 'Orificio del seno maxilar', 'El orificio del antro se abre en el hiato semilunar, que discurre bajo la bula. [[K5 s. 8–9]]'),
      nokta(304, 244, 'Infundíbulo', 'Es el tramo del hiato semilunar que se curva hacia delante en la zona anterior a la bula etmoidal. Recibe el drenaje de las celdillas etmoidales anteriores. [[K5 s. 8]]'),
      nokta(273, 104, 'Seno frontal', 'El conducto frontonasal se abre en el infundíbulo en alrededor del 50% de los casos y, en el resto, directamente en el extremo anterior del meato medio. [[K5 s. 8–9]]'),
      nokta(233, 517, 'Orificio del cond. nasolagrimal', 'Las lágrimas llegan por este orificio del extremo anterior del meato inferior. [[K5 s. 9]]'),
    ] }],
  });

  VIZ.an01a_damar = (el) => SEKIL.cizim(el, {
    baslik: 'Arterias y venas del tabique nasal',
    giris: 'Localice las arterias situadas sobre el tabique, la confluencia de vasos justo dentro del vestíbulo y las venas que atraviesan el techo. [[K5 s. 10–11]]',
    gorunumler: [{ ad: 'Vista lateral del tabique', resim: '../img/anatomi/01a-septum.webp', en: 1024, boy: 683, noktalar: [
      nokta(471, 159, 'Arterias etmoidales', 'La parte superior de la cavidad nasal la irrigan las arterias etmoidales anterior y posterior. Estos vasos son ramas de la arteria oftálmica, que se origina en la carótida interna. [[K5 s. 10–11]]'),
      nokta(191, 454, 'Área de Little', 'La rama esfenopalatina de la arteria maxilar irriga la parte inferior. En el tabique anteroinferior, justo dentro del vestíbulo, se anastomosa con la rama septal de la rama labial superior de la arteria facial. [[K5 s. 11]]'),
      nokta(456, 319, 'Plexo venoso submucoso', 'El plexo drena en las venas esfenopalatinas, faciales y oftálmicas. A través de las venas oftálmicas se comunica con el seno cavernoso. [[K5 s. 11]]'),
      nokta(529, 108, 'Vena que atraviesa la lámina cribosa', 'Pequeñas venas nasales atraviesan la lámina cribosa y llegan a las venas de la cara inferior del lóbulo orbitario del encéfalo. [[K5 s. 11]]'),
    ] }],
  });

  VIZ.an01a_yol = (el) => SEKIL.cizim(el, {
    baslik: 'Paso de la cavidad nasal a la nasofaringe',
    giris: 'En el corte lateral, la parte anterior está a la izquierda y la posterior a la derecha. Localice la región por donde pasa el aire y siga después el tubo azul desde el suelo de la nariz hasta la nasofaringe. [[K5 s. 13–14]]',
    gorunumler: [{ ad: 'Corte lateral', resim: '../img/anatomi/01a-pasaj.webp', en: 1024, boy: 683, noktalar: [
      nokta(640, 153, 'Aire inspirado', 'El aire no sigue directamente el meato inferior. Describe una curva hacia las partes superiores de la cavidad nasal y llega a la nasofaringe. [[K5 s. 13]]'),
      nokta(414, 357, 'Tubo en el suelo nasal', 'El tubo nasal avanza directamente hacia atrás por el suelo de la nariz, bajo el cornete inferior. [[K5 s. 14]]'),
      nokta(870, 505, 'Giro en la nasofaringe', 'Al pasar por la nasofaringe, el tubo debe curvarse hacia delante. [[K5 s. 14]]'),
    ] }],
  });
})();
