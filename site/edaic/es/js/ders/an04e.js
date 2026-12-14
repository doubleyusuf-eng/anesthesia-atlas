(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an04e_pleksus = el => SEKIL.cizim(el, {
    baslik: 'Del estrecho superior al sacro',
    giris: 'Siga de arriba abajo las ramas que salen por los agujeros sacros anteriores. [[K5 s. 202]]',
    gorunumler: [{
      ad: 'Cara sacra anterior', resim: '../img/anatomi/04e-pleksus.webp', en: 1024, boy: 877,
      noktalar: [
        nokta(514, 147, 'Tronco lumbosacro', 'Siga las fibras de L4 y L5, que se unen en el borde medial del psoas, desde la entrada de la pelvis hasta S1. [[K5 s. 202]]'),
        nokta(397, 296, 'R. ant. de S1', 'S1, que sale por el primer agujero sacro anterior, se une al tronco lumbosacro por delante de la articulación sacroilíaca. [[K5 s. 202]]'),
        nokta(390, 394, 'R. ant. de S2', 'Toda la rama anterior de S2 se une al plexo sacro. [[K5 s. 201]]'),
        nokta(398, 485, 'R. ant. de S3', 'Las fibras de S3 salen a la cavidad pélvica por el tercer agujero sacro anterior. [[K5 s. 202]]'),
        nokta(410, 568, 'R. ant. de S4', 'Las fibras de S4 se reparten entre los plexos sacro y coccígeo. [[K5 s. 201–202]]'),
        nokta(608, 326, 'Piriforme', 'Las raíces, entre la fascia pélvica y la cara anterior del músculo, se sitúan en la pared posterior de la pelvis. [[K5 s. 202]]'),
        nokta(285, 726, 'Cóccix', 'S5 sale entre el ángulo inferolateral del sacro y la apófisis transversa del cóccix. [[K5 s. 202]]'),
      ],
    }],
  });

  VIZ.an04e_rotator = el => SEKIL.cizim(el, {
    baslik: 'Localice los músculos glúteos profundos',
    giris: 'En profundidad respecto al glúteo mayor, distinga los gemelos por el tendón situado entre ellos. [[K5 s. 206]]',
    gorunumler: [{
      ad: 'Posterior', resim: '../img/anatomi/04e-rotator.webp', en: 1024, boy: 936,
      noktalar: [
        nokta(392, 214, 'Piriforme', 'Por la parte del agujero ciático mayor situada por encima del músculo pasan los vasos y el nervio glúteos superiores. [[K5 s. 204]]'),
        nokta(456, 381, 'Nervio ciático', 'La banda nerviosa aplanada sale a la nalga por debajo del piriforme y desciende por detrás de los rotadores cortos. [[K5 s. 205–206]]'),
        nokta(629, 410, 'Gemelo superior', 'El nervio del obturador interno da una rama a este músculo durante su corto trayecto glúteo alrededor de la espina ciática. [[K5 s. 204]]'),
        nokta(338, 453, 'Tendón del obturador interno', 'El tendón se sitúa entre los dos gemelos y pasa por delante del nervio ciático. [[K5 s. 206]]'),
        nokta(635, 510, 'Gemelo inferior', 'El nervio que llega al cuadrado femoral también inerva el gemelo inferior. [[K5 s. 204]]'),
        nokta(342, 643, 'Cuadrado femoral', 'En el lecho muscular anterior al nervio ciático, el cuadrado femoral sigue al gemelo inferior. [[K5 s. 206]]'),
      ],
    }],
  });

  VIZ.an04e_kutan = el => SEKIL.cizim(el, {
    baslik: 'Del pliegue glúteo a la pantorrilla',
    giris: 'Distinga el tronco principal del nervio cutáneo posterior del muslo de las finas ramas que vuelven hacia la nalga. [[K5 s. 205]]',
    gorunumler: [{
      ad: 'Cara post.', resim: '../img/anatomi/04e-kutan.webp', en: 1024, boy: 1536,
      noktalar: [
        nokta(547, 410, 'Ramas glúteas', 'Las ramas que se curvan hacia arriba en el borde inferior del glúteo mayor se distribuyen por la parte inferoexterna de la nalga. [[K5 s. 205]]'),
        nokta(504, 782, 'Nervio cutáneo posterior', 'El nervio, que transporta fibras S1–S3, da ramas a la piel de la cara posterior del muslo. [[K5 s. 205]]'),
        nokta(502, 1051, 'Región poplítea', 'La piel de la parte posterior de la rodilla también recibe ramas del nervio cutáneo posterior del muslo. [[K5 s. 205]]'),
        nokta(506, 1198, 'Pantorrilla sup.', 'El nervio principal puede seguirse hasta la mitad de la pantorrilla. La piel de la parte superior de la pantorrilla recibe ramas de este nervio. [[K5 s. 205]]'),
      ],
    }],
  });

  VIZ.an04e_siyatik = el => SEKIL.cizim(el, {
    baslik: 'Dos vistas a la altura del piriforme',
    giris: 'Localice el borde inferior del piriforme y compare los nervios que salen en las dos vistas. [[K5 s. 205–206]]',
    gorunumler: [{
      ad: 'Salida habitual', resim: '../img/anatomi/04e-siyatik.webp', en: 1024, boy: 512, kirp: [0, 0, 512, 512],
      noktalar: [
        nokta(227, 326, 'Tronco común', 'Los componentes tibial y peroneo común suelen pasar por debajo del piriforme dentro de una vaina fibrosa común. [[K5 s. 205–206]]'),
        nokta(250, 189, 'Piriforme', 'En el trayecto habitual, el piriforme queda por encima del punto en que el nervio ciático sale a la región glútea. [[K5 s. 206]]'),
      ],
    }, {
      ad: 'División proximal', resim: '../img/anatomi/04e-siyatik.webp', en: 1024, boy: 512, kirp: [512, 0, 512, 512],
      noktalar: [
        nokta(802, 253, 'Componente peroneo común', 'Cuando los componentes salen separados del plexo, el nervio peroneo común suele perforar el piriforme. [[K5 s. 205]]'),
        nokta(742, 357, 'Componente tibial', 'En la división proximal, las ramas musculares a los verdaderos isquiotibiales proceden directamente del nervio tibial. [[K5 s. 209]]'),
      ],
    }],
  });

  VIZ.an04e_yuzey = el => SEKIL.cizim(el, {
    baslik: 'Seleccione las referencias óseas',
    giris: 'Para construir la proyección de superficie, localice las tres referencias óseas y el nervio que pasa entre ellas. [[K5 s. 207]]',
    gorunumler: [{
      ad: 'Oblicua post.', resim: '../img/anatomi/04e-yuzey.webp', en: 1024, boy: 1536,
      noktalar: [
        nokta(238, 286, 'Espina ilíaca posterosuperior', 'Esta prominencia, palpable en lo profundo de la fosita sacra, es una de las dos referencias que inician la línea de superficie del nervio. [[K5 s. 207]]'),
        nokta(413, 826, 'Tuberosidad isquiática', 'El punto medio entre la punta de la tuberosidad y la espina ilíaca posterosuperior marca el inicio de la línea curva. [[K5 s. 207]]'),
        nokta(768, 638, 'Trocánter mayor', 'Localice el punto medio entre el trocánter y la tuberosidad isquiática y haga pasar la proyección justo medial a este punto. [[K5 s. 207]]'),
        nokta(528, 1058, 'Nervio ciático en la cara posterior del muslo', 'La curva de la nalga continúa como una línea vertical por la línea media de la cara posterior del muslo. [[K5 s. 207]]'),
      ],
    }],
  });

  VIZ.an04e_labat = el => SEKIL.cizim(el, {
    baslik: 'Referencias de superficie del abordaje de Labat',
    giris: 'En el abordaje de Labat, dos referencias óseas determinan la línea de partida. [[K5 s. 207]]',
    gorunumler: [{
      ad: 'Superficie glútea', resim: '../img/anatomi/04e-labat.webp', en: 1024, boy: 683,
      noktalar: [
        nokta(136, 213, 'Espina ilíaca posterosuperior', 'El extremo pélvico de la línea es la espina ilíaca posterosuperior. [[K5 s. 207]]'),
        nokta(523, 246, 'Trocánter mayor', 'El trocánter mayor marca el extremo femoral de la línea. [[K5 s. 207]]'),
        nokta(330, 230, 'Mitad de la línea', 'Desde el punto medio de la línea que une las dos referencias óseas se traza una perpendicular hacia abajo. [[K5 s. 207]]'),
        nokta(323, 322, 'Zona de entrada posterior', 'K5 describe el punto de entrada sobre esta perpendicular, a 4–5 cm del punto medio. [[K5 s. 207]]'),
        nokta(293, 29, 'Cresta ilíaca', 'Para fijar el límite superior de la zona de inyección glútea se tiene en cuenta toda la extensión anatómica de la nalga. [[K5 s. 208]]'),
      ],
    }],
  });

  VIZ.an04e_tibial = el => SEKIL.cizim(el, {
    baslik: 'Relación del nervio y los vasos en la fosa',
    giris: 'Al descender desde el vértice de la fosa, siga la posición del nervio tibial respecto a los vasos poplíteos. [[K5 s. 209]]',
    gorunumler: [{
      ad: 'Corva', resim: '../img/anatomi/04e-tibial.webp', en: 1024, boy: 1189,
      noktalar: [
        nokta(507, 188, 'División del nervio ciático', 'Las ramas tibial y peronea común suelen distinguirse en el vértice de la fosa. [[K5 s. 205]]'),
        nokta(648, 381, 'Nervio peroneo común', 'Es la menor de las dos ramas terminales del nervio ciático. [[K5 s. 209]]'),
        nokta(494, 515, 'Nervio tibial', 'Al entrar en la fosa es lateral a los vasos poplíteos y, al avanzar, los cruza superficialmente. [[K5 s. 209]]'),
        nokta(539, 771, 'Vasos poplíteos', 'En el extremo inferior de la fosa, los vasos quedan laterales al nervio tibial. [[K5 s. 209]]'),
        nokta(708, 959, 'Gastrocnemio', 'Más abajo, las dos cabezas del gastrocnemio cubren el nervio. [[K5 s. 209]]'),
      ],
    }],
  });
})();
