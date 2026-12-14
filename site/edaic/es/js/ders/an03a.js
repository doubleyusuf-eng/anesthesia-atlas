(() => {
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const cizimler = {
    servikal: { baslik: 'Vértebra cervical típica · vista superior', giris: 'Localice delante el cuerpo y detrás la apófisis espinosa bífida. [[K5 s. 109–111]]', noktalar: [
      nokta(506, 122, 'Cuerpo', 'El cuerpo cervical típico es pequeño y aplanado. [[K5 s. 109]]'),
      nokta(504, 331, 'Agujero vertebral', 'El amplio orificio central tiene forma casi triangular. [[K5 s. 109]]'),
      nokta(779, 179, 'Agujero transverso', 'El orificio por el que pasan los vasos vertebrales se encuentra en el interior de la apófisis transversa. [[K5 s. 109]]'),
      nokta(883, 97, 'Tubérculo anterior', 'Se sitúa en el extremo lateral de la raíz anterior. [[K5 s. 109]]'),
      nokta(862, 185, 'Barra costotransversa', 'Las dos raíces se unen lateralmente al agujero mediante este puente óseo. [[K5 s. 109]]'),
      nokta(912, 264, 'Tubérculo posterior', 'Marca el extremo lateral de la raíz posterior. [[K5 s. 109]]'),
      nokta(276, 352, 'Carilla superior', 'La carilla superior de la columna articular, entre el pedículo y la lámina, mira hacia arriba y atrás. [[K5 s. 109]]'),
      nokta(389, 439, 'Lámina', 'Las carillas articulares se encuentran en la columna articular, entre el pedículo y la lámina. [[K5 s. 109]]'),
      nokta(460, 613, 'Apófisis espinosa bífida', 'Las apófisis espinosas de las vértebras cervicales típicas son cortas y bífidas. [[K5 s. 110]]')
    ] },
    atlas: { baslik: 'Atlas · vista sup.', giris: 'El arco anterior se ve arriba y el posterior abajo. [[K5 s. 110–112]]', noktalar: [
      nokta(513, 89, 'Tubérculo anterior', 'Se encuentra en la cara anterior del arco anterior. [[K5 s. 110]]'),
      nokta(419, 120, 'Arco anterior', 'En la carilla de su cara posterior se apoya el diente de C2. [[K5 s. 110–111]]'),
      nokta(310, 265, 'Carilla superior', 'La cara superior, marcadamente cóncava, de la masa lateral se articula con el cóndilo occipital. [[K5 s. 110]]'),
      nokta(820, 304, 'Agujero transverso', 'El orificio de la apófisis transversa se halla en el lado externo de la masa lateral. [[K5 s. 112]]'),
      nokta(932, 295, 'Apófisis transversa', 'La larga apófisis que se extiende desde la masa lateral no tiene tubérculos. [[K5 s. 110]]'),
      nokta(689, 469, 'Surco de la a. vertebral', 'Por el surco ancho y profundo situado justo detrás de la carilla superior pasan la arteria vertebral y la rama primaria posterior de C1. [[K5 s. 110]]'),
      nokta(391, 539, 'Arco posterior', 'Las masas laterales gruesas unen a ambos lados los arcos anterior y posterior. [[K5 s. 110]]'),
      nokta(512, 598, 'Tubérculo posterior', 'Un pequeño tubérculo ocupa el lugar de la apófisis espinosa. [[K5 s. 110]]')
    ] },
    torasik: { baslik: 'Vértebra torácica media · vista lateral', giris: 'El cuerpo está a la izquierda; la apófisis espinosa, a la derecha y hacia abajo. [[K5 s. 110]] [[K5 s. 114]]', noktalar: [
      nokta(207, 287, 'Cuerpo', 'El cuerpo torácico típico tiene la forma clásica de corazón. [[K5 s. 113]]'),
      nokta(360, 208, 'Hemicarilla superior', 'La hemicarilla superior, que mira a la cabeza de la costilla, está en la base del pedículo, en el borde superior del cuerpo. [[K5 s. 113]]'),
      nokta(349, 392, 'Hemicarilla inferior', 'La hemicarilla inferior está en el borde inferior del cuerpo, delante de la escotadura vertebral inferior. [[K5 s. 113]]'),
      nokta(436, 253, 'Pedículo', 'Los pedículos se dirigen desde el cuerpo directamente hacia atrás. [[K5 s. 113–114]]'),
      nokta(425, 312, 'Escotadura inferior', 'La escotadura inferior es profunda; la superior es poco definida, salvo en T1. [[K5 s. 114]]'),
      nokta(557, 65, 'Carilla superior', 'La carilla superior se orienta hacia atrás y afuera; la inferior, hacia delante y adentro. [[K5 s. 114]]'),
      nokta(784, 214, 'Carilla para el tubérculo costal', 'La carilla del extremo de la gran apófisis transversa, dirigida hacia atrás y afuera, se articula con el tubérculo de la costilla del mismo nivel. [[K5 s. 114]]'),
      nokta(756, 550, 'Apófisis espinosa', 'En la región torácica media, la larga apófisis espinosa se inclina en sentido caudal. [[K5 s. 114]]')
    ] },
    lomber: { baslik: 'L3 · vista sup.', giris: 'El cuerpo se ve arriba y la única apófisis espinosa, abajo. [[K5 s. 114–116]]', noktalar: [
      nokta(505, 140, 'Cuerpo', 'El gran cuerpo lumbar tiene forma de riñón. [[K5 s. 114]]'),
      nokta(510, 355, 'Agujero vertebral', 'El orificio, de forma aproximadamente triangular, es más ancho que los agujeros torácicos y más estrecho que los cervicales. [[K5 s. 114]]'),
      nokta(369, 313, 'Pedículo', 'La escotadura superior del grueso pedículo es poco profunda. [[K5 s. 114]]'),
      nokta(838, 382, 'Apófisis transversa', 'La longitud de la fina apófisis aumenta de L1 a L3 y luego vuelve a disminuir; la tercera apófisis transversa es la más larga. [[K5 s. 114]]'),
      nokta(628, 404, 'Carilla superior', 'La cara superior mira hacia atrás y adentro, y la inferior, hacia delante y afuera. [[K5 s. 115]]'),
      nokta(441, 475, 'Lámina', 'Las láminas lumbares son cortas, anchas y robustas. [[K5 s. 115]]'),
      nokta(505, 591, 'Apófisis espinosa', 'La apófisis espinosa es horizontal y de forma casi rectangular. [[K5 s. 115]]')
    ] },
    egri: { dosya: 'egrilik', boy: 683, baslik: 'Desarrollo de las curvaturas de la columna', giris: 'En la vista lateral, la parte anterior queda a la izquierda. Siga el desarrollo de las curvaturas cervical y lumbar. [[K5 s. 109]]', noktalar: [
      nokta(228, 284, 'Feto', 'La columna fetal forma un único arco cóncavo hacia delante. [[K5 s. 109]]'),
      nokta(450, 97, 'Control cefálico · lordosis cervical', 'Cuando el recién nacido logra mantener erguida la cabeza, se desarrolla en el cuello una curvatura compensatoria convexa hacia delante. [[K5 s. 109]]'),
      nokta(794, 454, 'Sedestación y bipedestación · lordosis lumbar', 'A medida que el niño aprende primero a sentarse y después a ponerse de pie, aparece en la región lumbar una curvatura convexa hacia delante. [[K5 s. 109]]')
    ] },
    isaret: { dosya: 'palpasyon', boy: 512, baslik: 'Dos referencias de superficie en la palpación', giris: 'Examine la nuca desde atrás, y los cuerpos lumbares y la pelvis desde delante. [[K5 s. 111]] [[K5 s. 118–119]]', noktalar: [
      nokta(256, 339, 'C7 · surco de la nuca', 'Al descender por el surco de la nuca, la primera apófisis espinosa prominente corresponde a C7. [[K5 s. 111]]'),
      nokta(256, 408, 'T1 · nivel de la primera costilla', 'La apófisis espinosa de T1, justo debajo de C7, es la que se palpa con más facilidad. [[K5 s. 111]] [[K5 s. 114]]'),
      nokta(601, 198, 'Cresta ilíaca · izq. de la fig.', 'La línea intercrestal, que une los puntos más altos de ambas crestas, suele cruzar el cuerpo de L4. [[K5 s. 118–119]]'),
      nokta(941, 197, 'Cresta ilíaca opuesta', 'La línea que une las cimas de ambas crestas suele pasar por el cuerpo de L4. [[K5 s. 118–119]]'),
      nokta(747, 145, 'Cuerpo de L3', 'El espacio situado justo por encima de la línea intercrestal suele ser L3-L4. [[K5 s. 119]]'),
      nokta(791, 197, 'Cuerpo de L4', 'La línea suele pasar por el cuerpo de la cuarta vértebra lumbar. [[K5 s. 118–119]]'),
      nokta(748, 251, 'Cuerpo de L5', 'El espacio situado justo por debajo de la línea suele ser L4-L5. [[K5 s. 119]]')
    ] },
    yaklasim: { dosya: 'aralik', boy: 437, baslik: 'Inclinación de las apófisis espinosas y espacio de entrada', giris: 'Examine la dirección de las apófisis espinosas de perfil y el espacio lumbar en flexión desde atrás. [[K5 s. 114–115]] [[K5 s. 117]]', noktalar: [
      nokta(224, 215, 'Torácica media · dirección cefálica', 'Para pasar por la línea media entre las apófisis espinosas inclinadas en sentido caudal, la aguja debe dirigirse claramente hacia la cabeza. [[K5 s. 114]]'),
      nokta(328, 217, 'Disco lumbar', 'El disco se ve entre los cuerpos adyacentes, por delante de las apófisis espinosas. [[K5 s. 119]]'),
      nokta(611, 131, 'Lumbar · línea media', 'El borde superior de la apófisis espinosa lumbar horizontal forma un ángulo de unos 90° con el cuerpo y con la piel de la espalda. [[K5 s. 114]]'),
      nokta(824, 172, 'Flexión · espacio que se ensancha', 'La flexión hacia delante ensancha la ventana interlaminar. [[K5 s. 115]] Queda expuesto más ligamento amarillo que en extensión. [[K5 s. 117]]')
    ] },
  };

  // Her kırpma özgün WebP koordinatlarını kullanır.
  const ayrintilar = {
    servikal: [{ ad: 'Apófisis transversa', kirp: [640, 45, 360, 290], etiketler: [2, 3, 4, 5] }],
    atlas: [{ ad: 'Surco arterial', kirp: [565, 150, 440, 390], etiketler: [3, 4, 5] }],
    torasik: [{ ad: 'Cuerpo y carillas costales', kirp: [60, 99, 448, 371], etiketler: [0, 1, 2, 3, 4] }],
    lomber: [{ ad: 'Arco vertebral', kirp: [255, 225, 500, 445], etiketler: [1, 2, 4, 5, 6] }],
    egri: [{ ad: 'Control cefálico', kirp: [300, 5, 330, 665], etiketler: [1] }],
    isaret: [
      { ad: 'Nuca', kirp: [0, 0, 508, 512], etiketler: [0, 1] },
      { ad: 'Línea intercrestal', kirp: [515, 0, 509, 510], etiketler: [2, 3, 4, 5, 6] }
    ],
    yaklasim: [
      { ad: 'Lateral', kirp: [0, 0, 678, 437], etiketler: [0, 1, 2] },
      { ad: 'Posterior', kirp: [683, 0, 341, 434], etiketler: [3] }
    ]
  };

  function resimGoster(el, id) {
    const cizim = cizimler[id];
    const { baslik, giris, noktalar, dosya = id, boy = 683 } = cizim;
    const resim = { resim: '../img/anatomi/03a-' + dosya + '.webp', en: 1024, boy };
    const gorunumler = [{ ...resim, ad: 'Vista general', noktalar }];
    for (const { ad, kirp, etiketler } of ayrintilar[id]) {
      gorunumler.push({ ...resim, ad, kirp, noktalar: etiketler.map(i => noktalar[i]) });
    }
    return SEKIL.cizim(el, { baslik, giris, gorunumler });
  }
  VIZ.an03a_servikal = (el) => resimGoster(el, 'servikal');
  VIZ.an03a_atlas = (el) => resimGoster(el, 'atlas');
  VIZ.an03a_torasik = (el) => resimGoster(el, 'torasik');
  VIZ.an03a_lomber = (el) => resimGoster(el, 'lomber');
  VIZ.an03a_egri = (el) => resimGoster(el, 'egri');
  VIZ.an03a_isaret = (el) => resimGoster(el, 'isaret');
  VIZ.an03a_yaklasim = (el) => resimGoster(el, 'yaklasim');

  VIZ.an03a_katman = (el) => {
    const konumlar = [ [699, 245], [683, 212], [659, 265], [610, 245], [520, 249], [462, 246] ];
    const noktalar = SAYFALAR['dersler/anatomi/03a'].katmanlar.map((katman, i) => ({
      ...katman, x: konumlar[i][0], y: konumlar[i][1]
    }));
    const resim = { resim: '../img/klinik/18b-epidural.webp', en: 1024, boy: 765, noktalar };
    return SEKIL.cizim(el, {
      baslik: 'Línea media lumbar · corte sagital',
      giris: 'La piel de la espalda está a la derecha. Siga los tejidos entre dos apófisis espinosas, de la superficie a la profundidad. [[K5 s. 119]]',
      gorunumler: [
        { ...resim, ad: 'Tejidos posteriores', kirp: [427, 133, 303, 215] },
        { ...resim, ad: 'Corte completo', kirp: [164, 130, 580, 222] }
      ]
    });
  };
})();
