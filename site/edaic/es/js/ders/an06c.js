(() => {
  'use strict';

  VIZ.an06c_kok = (el) => SEKIL.cizim(el, {
    baslik: 'Foramen oval y tronco corto de V₃',
    giris: 'Localice dónde se unen las dos raíces que atraviesan el foramen oval. [[K5 s. 268]]',
    gorunumler: [{
      ad: 'Base del cráneo', resim: '../img/anatomi/06c-kok.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 563, y: 155, ad: 'Foramen oval', metin: 'Las raíces sensitiva y motora atraviesan este orificio por separado. [[K5 s. 268]]' },
        { x: 482, y: 384, ad: 'Tronco común', metin: 'El tronco corto formado por la unión de las raíces se sitúa en un plano más profundo que el pterigoideo lateral. [[K5 s. 268]]' },
        { x: 546, y: 370, ad: 'Ganglio ótico', metin: 'El ganglio está justo debajo del foramen oval, medial al nervio mandibular. [[K5 s. 274]]' },
        { x: 365, y: 426, ad: 'Arteria meníngea media', metin: 'La arteria discurre justo por detrás del tronco nervioso corto. [[K5 s. 268]]' },
        { x: 344, y: 551, ad: 'Tronco ant.', metin: 'Del tronco menor salen una rama sensitiva y ramas motoras para los músculos masticadores. [[K5 s. 270]]' },
        { x: 584, y: 562, ad: 'Tronco post.', metin: 'El tronco mayor da los nervios auriculotemporal, lingual y alveolar inferior. [[K5 s. 270]]' },
      ],
    }],
  });

  VIZ.an06c_dallar = (el) => SEKIL.cizim(el, {
    baslik: 'Dos nervios distintos en la cara interna de la rama mandibular', giris: 'Distinga el nervio que avanza hacia delante del vecino que penetra en el hueso. [[K5 s. 271–272]]',
    gorunumler: [{
      ad: 'Cara medial de la rama', resim: '../img/anatomi/06c-dallar.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 593, y: 389, ad: 'Nervio lingual', metin: 'Este ramo nervioso pasa al suelo de la boca por la cara interna de la rama mandibular, justo por debajo de las raíces del último molar. [[K5 s. 271–272]]' },
        { x: 707, y: 251, ad: 'Nervio alveolar inferior', metin: 'Desciende justo por detrás del nervio lingual y entra en el conducto mandibular. [[K5 s. 272]]' },
        { x: 675, y: 350, ad: 'Língula', metin: 'El ligamento esfenomandibular se inserta en la língula, justo por delante del foramen mandibular. [[K5 s. 271]]' },
        { x: 463, y: 496, ad: 'Tercer molar', metin: 'El nervio lingual queda justo por debajo del nivel de las raíces de este diente, bajo la mucosa gingival. [[K5 s. 271–272]]' },
      ],
    }],
  });

  VIZ.an06c_blok = (el) => SEKIL.cizim(el, {
    baslik: 'Dos profundidades en el bloqueo mandibular',
    giris: 'Identifique la escotadura y, en la vista profunda, localice la lámina pterigoidea y el objetivo. [[K5 s. 269]]',
    gorunumler: [
      { ad: 'Ref. superficial', resim: '../img/anatomi/06c-blok.webp', en: 1024, boy: 683, kirp: [3, 66, 504, 537],
        noktalar: [
          { x: 214, y: 336, ad: 'Arco cigomático', metin: 'El punto de entrada está bajo el arco. [[K5 s. 269]]' },
          { x: 253, y: 394, ad: 'Escot. coronoidea', metin: 'La entrada es en el punto medio de la escotadura. [[K5 s. 269]]' },
        ] },
      { ad: 'Diana profunda', resim: '../img/anatomi/06c-blok.webp', en: 1024, boy: 683, kirp: [517, 42, 502, 599],
        noktalar: [
          { x: 761, y: 375, ad: 'Lámina pterigoidea lateral', metin: 'En el primer avance, perpendicular a la base del cráneo, se alcanza la lámina a unos 3,5–5,0 cm de profundidad. [[K5 s. 269]]' },
          { x: 857, y: 289, ad: 'Nervio a la salida del foramen oval', metin: 'Una vez retirada y orientada hacia atrás y hacia arriba, la aguja alcanza este objetivo por detrás de la lámina. [[K5 s. 269]]' },
        ] },
    ],
  });

  VIZ.an06c_kulak = (el) => SEKIL.cizim(el, {
    baslik: 'Vaso y nervio por delante de la oreja', giris: 'Avance desde el trago hacia delante: encontrará primero el nervio y después la arteria. [[K5 s. 271]]',
    gorunumler: [{
      ad: 'Lateral', resim: '../img/anatomi/06c-kulak.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 670, y: 218, ad: 'Nervio auriculotemporal', metin: 'El nervio cruza el arco cigomático por delante de la oreja y asciende a la región temporal. [[K5 s. 271]]' },
        { x: 641, y: 95, ad: 'a. temporal superficial', metin: 'El nervio auriculotemporal está justo por detrás del pulso palpado. [[K5 s. 271]]' },
        { x: 716, y: 287, ad: 'Trago', metin: 'Las ramas auriculares inervan la piel del trago y la cara lateral contigua del hélix. [[K5 s. 271]]' },
        { x: 557, y: 420, ad: 'Cuello mandibular', metin: 'El nervio emerge por detrás del cuello, justo por debajo de la articulación. [[K5 s. 271]]' },
        { x: 615, y: 505, ad: 'Parótida', metin: 'La rama parotídea lleva hasta aquí fibras secretomotoras, simpáticas y sensitivas. [[K5 s. 271]]' },
      ],
    }],
  });

  VIZ.an06c_dil = (el) => SEKIL.cizim(el, {
    baslik: 'Nervio lingual bajo el conducto de Wharton', giris: 'Siga el nervio amarillo desde el suelo de la boca hasta el lateral de la lengua. [[K5 s. 272]]',
    gorunumler: [{
      ad: 'Suelo bucal, de perfil', resim: '../img/anatomi/06c-dil.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 857, y: 285, ad: 'Nervio lingual', metin: 'El nervio avanza hacia delante, hacia el lateral de la lengua. [[K5 s. 272]]' },
        { x: 514, y: 491, ad: 'Cond. de Wharton', metin: 'El nervio lingual rodea este conducto submandibular. [[K5 s. 272]]' },
        { x: 560, y: 517, ad: 'Giro bajo el conducto', metin: 'Al avanzar, el nervio pasa de lateral a medial respecto al conducto. [[K5 s. 272]]' },
        { x: 402, y: 314, ad: 'Ramas hacia la lengua', metin: 'Las ramas terminales discurren justo bajo la mucosa de la lengua. [[K5 s. 272]]' },
      ],
    }],
  });

  VIZ.an06c_alveol = (el) => SEKIL.cizim(el, {
    baslik: 'Conducto mandibular y ramas terminales', giris: 'Siga el nervio desde la rama mandibular hacia los dientes anteriores. [[K5 s. 272]]',
    gorunumler: [{
      ad: 'Vista del conducto abierto', resim: '../img/anatomi/06c-alveol.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 830, y: 196, ad: 'Foramen mandibular', metin: 'El nervio alveolar inferior entra en el conducto por la cara medial de la rama, junto con los vasos que lo acompañan. [[K5 s. 272–273]]' },
        { x: 523, y: 377, ad: 'Nervio alveolar inferior', metin: 'Dentro del conducto, el nervio da ramas dentales a cada molar y premolar. [[K5 s. 272]]' },
        { x: 323, y: 413, ad: 'R. mentoniana', metin: 'La rama que emerge por el foramen mentoniano se extiende por el mentón y por la piel y la mucosa del labio inferior. [[K5 s. 272]]' },
        { x: 171, y: 372, ad: 'Rama incisiva', metin: 'La rama que se prolonga hacia delante dentro del conducto alcanza los dientes caninos e incisivos. [[K5 s. 272]]' },
      ],
    }],
  });

  VIZ.an06c_agiz = (el) => SEKIL.cizim(el, {
    baslik: 'Referencias intraorales para el bloqueo alveolar inferior', giris: 'Localice primero la superficie masticatoria del último molar y después el borde anterior de la rama. [[K5 s. 273]]',
    gorunumler: [{
      ad: 'Boca abierta, de frente', resim: '../img/anatomi/06c-agiz.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 549, y: 415, ad: 'Tercer molar', metin: 'La altura de entrada queda aproximadamente 1 cm por encima de la superficie oclusal de este diente. [[K5 s. 273]]' },
        { x: 627, y: 367, ad: 'Borde ant. de la rama', metin: 'El punto de entrada está justo medial a este borde óseo. [[K5 s. 273]]' },
        { x: 490, y: 300, ad: 'Dirección de la aguja', metin: 'La jeringa se mantiene paralela al cuerpo de la mandíbula y a las superficies oclusales. [[K5 s. 273]]' },
        { x: 702, y: 321, ad: 'Nervio alveolar inferior', metin: 'El nervio diana está lateral al ligamento y medial a la rama. [[K5 s. 273]]' },
      ],
    }],
  });

  VIZ.an06c_bez = (el) => SEKIL.cizim(el, {
    baslik: 'Ganglio submandibular suspendido del nervio lingual', giris: 'Localice primero el fino nervio amarillo y después el pequeño ganglio de su cara inferior. [[K5 s. 273]]',
    gorunumler: [{
      ad: 'Mandíbula, vista medial', resim: '../img/anatomi/06c-bez.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 231, y: 246, ad: 'Nervio lingual', metin: 'El nervio cruza la cara superficial del hiogloso. [[K5 s. 273]]' },
        { x: 354, y: 339, ad: 'Ganglio submandibular', metin: 'El ganglio, que cuelga bajo el nervio lingual, tiene conexiones parasimpáticas, simpáticas y sensitivas. [[K5 s. 273]]' },
        { x: 319, y: 450, ad: 'Gl. submandibular', metin: 'El origen de las fibras secretomotoras es el núcleo salivatorio superior. [[K5 s. 273]]' },
        { x: 747, y: 401, ad: 'Gl. sublingual', metin: 'Las fibras secretomotoras llegan también a esta glándula por la cuerda del tímpano y el nervio lingual. [[K5 s. 273]]' },
      ],
    }],
  });
})();
