(function () {
  'use strict';
  const VIZ = window.VIZ;

  function gorunum(dosya, boy, ad, noktalar, kirp) {
    return { ad, resim: '../img/anatomi/06d-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  VIZ.an06d_orbita = el => SEKIL.cizim(el, {
    baslik: 'Dos relaciones del abducente',
    giris: 'Localice el VI en la órbita, donde entra en el músculo por su cara profunda, y en el seno cavernoso, lateral a la carótida. [[K5 s. 275]]',
    gorunumler: [
      gorunum('orbita', 437, 'Órbita', [
        { x: 332, y: 216, ad: 'Recto lateral', metin: 'Es el único músculo que inerva el abducente. [[K5 s. 275]]' },
        { x: 671, y: 211, ad: 'Abducente', metin: 'Al levantar el músculo se ve el punto de entrada del nervio en la cara profunda. [[K5 s. 275]]' },
        { x: 172, y: 164, ad: 'Globo ocular', metin: 'Con la lesión del VI este ojo no puede girar hacia fuera. [[K5 s. 275]]' }
      ]),
      gorunum('kavernoz', 683, 'Seno cavernoso', [
        { x: 467, y: 302, ad: 'Arteria carótida interna', metin: 'El VI discurre lateral a la arteria. [[K5 s. 275]]' },
        { x: 675, y: 316, ad: 'Abducente', metin: 'Dentro del seno, el VI queda entre la carótida y los nervios de la pared externa. [[K5 s. 275]]' },
        { x: 861, y: 167, ad: 'Nervio oculomotor', metin: 'El VI queda medial al III. [[K5 s. 275]]' },
        { x: 851, y: 249, ad: 'Nervio troclear', metin: 'El VI también es medial al IV. [[K5 s. 275]]' },
        { x: 842, y: 348, ad: 'Rama del nervio trigémino', metin: 'El VI discurre medial a las ramas del trigémino de la pared externa del seno. [[K5 s. 275]]' }
      ])
    ]
  });

  VIZ.an06d_pons = el => SEKIL.cizim(el, {
    baslik: 'Superficie y corte del colículo facial',
    giris: 'Relacione la prominencia de la superficie con las fibras del VII que rodean el núcleo del VI en el corte transversal. [[K5 s. 275–276]]',
    gorunumler: [
      gorunum('pons', 1536, 'Suelo del ventrículo', [
        { x: 488, y: 522, ad: 'Suelo del cuarto ventrículo', metin: 'El núcleo del abducente está justo por debajo del suelo. [[K5 s. 275]]' },
        { x: 572, y: 651, ad: 'Colículo facial', metin: 'El giro de las fibras motoras faciales sobre el núcleo del VI forma esta prominencia. [[K5 s. 276]]' }
      ], [250, 325, 525, 690]),
      gorunum('pons-kesit', 683, 'Corte transv.', [
        { x: 223, y: 296, ad: 'Núcleo motor del VII', metin: 'Desde aquí las fibras motoras avanzan hacia el núcleo del VI. [[K5 s. 276]]' },
        { x: 414, y: 199, ad: 'Núcleo del VI', metin: 'Está justo por debajo del suelo del cuarto ventrículo. [[K5 s. 275]]' },
        { x: 388, y: 154, ad: 'Rodilla interna del VII', metin: 'El giro de la fibra amarilla sobre el núcleo del VI forma el colículo facial en el suelo. [[K5 s. 276]]' },
        { x: 440, y: 395, ad: 'Fibras del VI', metin: 'Las fibras de color claro atraviesan el tegmento pontino y salen en la unión entre la protuberancia y el bulbo. [[K5 s. 275]]' },
        { x: 189, y: 472, ad: 'Fibras motoras del VII', metin: 'Tras la rodilla se dirigen hacia delante y abajo y salen por el borde inferior de la protuberancia. [[K5 s. 276]]' }
      ])
    ]
  });

  VIZ.an06d_temporal = el => SEKIL.cizim(el, {
    baslik: 'Conducto facial y salida ósea',
    giris: 'Pase del punto de salida en la superficie ósea al tronco descendente dentro del conducto y a sus ramas. [[K5 s. 276–277]]',
    gorunumler: [
      gorunum('temporal', 683, 'Superficie ósea', [
        { x: 488, y: 377, ad: 'Agujero estilomastoideo', metin: 'Aquí el VII abandona el hueso temporal. [[K5 s. 276–277]]' },
        { x: 416, y: 459, ad: 'Apófisis estiloides', metin: 'El tronco principal pasa lateral a esta apófisis. [[K5 s. 277]]' },
        { x: 639, y: 506, ad: 'Apófisis mastoides', metin: 'El nervio auricular posterior gira hacia atrás sobre la mastoides. [[K5 s. 277]]' },
        { x: 858, y: 254, ad: 'Conducto auditivo externo óseo', metin: 'El tronco principal puede encontrarse quirúrgicamente en el espacio entre este conducto y la apófisis mastoides. [[K5 s. 277]]' }
      ]),
      gorunum('fasiyal-kanal', 683, 'Curso en el canal', [
        { x: 351, y: 120, ad: 'Rodilla y ganglio geniculado', metin: 'Aquí el VII gira bruscamente hacia atrás. [[K5 s. 276]]' },
        { x: 204, y: 132, ad: 'Nervio petroso mayor', metin: 'La rama que sale de la rodilla lleva las fibras secretomotoras de la glándula lagrimal. [[K5 s. 276]]' },
        { x: 729, y: 357, ad: 'n. facial descendente', metin: 'El tronco desciende por la pared posterior de la cavidad timpánica. [[K5 s. 276]]' },
        { x: 453, y: 350, ad: 'Cuerda del tímpano', metin: 'Se separa del tronco principal cerca de la salida y atraviesa el oído medio hacia delante. [[K5 s. 276]]' },
        { x: 717, y: 635, ad: 'Salida por el agujero estilomastoideo', metin: 'El tronco principal que sale del hueso lleva solo fibras motoras. [[K5 s. 277]]' }
      ])
    ]
  });

  VIZ.an06d_parotis = el => SEKIL.cizim(el, {
    baslik: 'Ramas del facial en la parótida y vasos profundos',
    giris: 'Tras seguir las ramas de la cara, en el corte horizontal busque la vena y la arteria profundas al nervio. [[K5 s. 277–279]]',
    gorunumler: [
      gorunum('parotis', 936, 'Ramas terminales', [
        { x: 705, y: 405, ad: 'Parótida', metin: 'Durante el desarrollo, el tejido glandular se extiende entre las dos divisiones del nervio y envuelve las ramas. [[K5 s. 277]]' },
        { x: 510, y: 287, ad: 'Ramas temporales', metin: 'Cruzan el arco cigomático y llegan a los músculos auriculares, al vientre frontal del occipitofrontal y al orbicular de los ojos. [[K5 s. 278]]' },
        { x: 405, y: 346, ad: 'Ramas cigomáticas', metin: 'Cruzan el hueso cigomático y van al orbicular de los ojos. [[K5 s. 278]]' },
        { x: 463, y: 514, ad: 'Ramas bucales', metin: 'Avanzan horizontalmente hacia delante e inervan el buccinador y los músculos de los labios. [[K5 s. 278]]' },
        { x: 412, y: 688, ad: 'Rama mandibular', metin: 'Se extiende hacia delante sobre la mandíbula y alcanza los músculos del labio inferior y del mentón. [[K5 s. 278]]' },
        { x: 580, y: 726, ad: 'Rama cervical', metin: 'Se dirige hacia abajo y adelante por el cuello e inerva el platisma. [[K5 s. 278]]' }
      ]),
      gorunum('parotis-kesit', 936, 'Corte horiz.', [
        { x: 563, y: 632, ad: 'Nervio facial', metin: 'El nervio amarillo es superficial a la vena y a la arteria situadas dentro de la glándula. [[K5 s. 278–279]]' },
        { x: 430, y: 623, ad: 'Vena retromandibular', metin: 'La vena azul queda profunda a las ramas faciales. [[K5 s. 278–279]]' },
        { x: 261, y: 597, ad: 'Arteria carótida externa', metin: 'La arteria roja es el otro vaso profundo al nervio facial. [[K5 s. 278–279]]' },
        { x: 443, y: 204, ad: 'Mandíbula', metin: 'El corte óseo se ve justo por delante de la parótida. [[K5 s. 279]]' },
        { x: 709, y: 192, ad: 'Masetero', metin: 'El músculo lateral a la mandíbula permite orientarse en el corte. [[K5 s. 279]]' }
      ])
    ]
  });

  VIZ.an06d_yuz = el => SEKIL.cizim(el, {
    baslik: 'Mitades superior e inferior de la cara en la parálisis facial',
    giris: 'En ambas vistas, la izquierda del paciente queda a la derecha de la imagen. Compare ambas vistas e indique en cuál se conservan las arrugas de la frente pese a la caída de la comisura bucal. [[K5 s. 276–279]]',
    gorunumler: [
      gorunum('yuz', 1121, 'Nuclear / infranuclear', [
        { x: 650, y: 321, ad: 'Cara sup. izq.', metin: 'Que también se afecte la mitad superior de la cara es compatible con una lesión nuclear o infranuclear. [[K5 s. 278–279]]' },
        { x: 610, y: 820, ad: 'Cara inf. izq.', metin: 'En la parálisis facial completa también se afectan los músculos de la parte inferior de la hemicara ipsilateral. [[K5 s. 278]]' }
      ]),
      gorunum('ust-yuz', 1074, 'Supranuclear', [
        { x: 668, y: 156, ad: 'Frente izq. con movilidad conservada', metin: 'Como la mitad superior de la cara recibe estímulos de ambos hemisferios, el movimiento de la frente se conserva en ambos lados. [[K5 s. 276–279]]' },
        { x: 648, y: 785, ad: 'Comisura bucal izq.', metin: 'La debilidad de la parte inferior de la hemicara izquierda al sonreír voluntariamente es compatible con afectación de la vía corticobulbar derecha. [[K5 s. 276–279]]' },
        { x: 336, y: 718, ad: 'Comisura bucal dcha.', metin: 'La parte inferior de la hemicara derecha está intacta. La lesión supranuclear afecta a la parte inferior de la hemicara contralateral. [[K5 s. 276–279]]' }
      ])
    ]
  });

  VIZ.an06d_labirent = el => SEKIL.cizim(el, {
    baslik: 'Conexiones periféricas y centrales del VIII par',
    giris: 'Distinga las dos ramas en el oído interno. En la vista central, siga la principal conexión cruzada de las fibras cocleares y la vía hasta la corteza. [[K5 s. 279–281]]',
    gorunumler: [
      gorunum('labirent', 683, 'Oído interno', [
        { x: 622, y: 524, ad: 'Cóclea', metin: 'Las fibras cocleares son las prolongaciones centrales de las células bipolares del ganglio espiral. [[K5 s. 280]]' },
        { x: 758, y: 392, ad: 'División coclear', metin: 'En su lesión, la hipoacusia puede acompañarse de acúfenos. [[K5 s. 281]]' },
        { x: 698, y: 333, ad: 'División vestibular', metin: 'Lleva la información del equilibrio a los núcleos vestibulares del bulbo. [[K5 s. 281]]' },
        { x: 465, y: 338, ad: 'Laberinto vestibular', metin: 'Una lesión en esta región o en la vía vestibulocerebelosa produce vértigo, ataxia y nistagmo. [[K5 s. 281]]' }
      ]),
      gorunum('isitme-yolu', 683, 'Vía auditiva central', [
        { x: 349, y: 578, ad: 'Entrada de fibras cocleares', metin: 'Las fibras alcanzan los núcleos cocleares dorsal y ventral, en la cara lateral del bulbo. [[K5 s. 280]]' },
        { x: 484, y: 554, ad: 'Cuerpo trapezoide', metin: 'Las fibras del núcleo coclear ventral cruzan al lado opuesto en la parte ventral de la protuberancia. [[K5 s. 280]]' },
        { x: 583, y: 450, ad: 'Lemnisco lateral', metin: 'Las fibras auditivas ascienden hacia el colículo inferior o el cuerpo geniculado medial. [[K5 s. 280]]' },
        { x: 616, y: 277, ad: 'Cuerpo geniculado medial', metin: 'Las fibras que salen de aquí se incorporan a la radiación auditiva. [[K5 s. 280–281]]' },
        { x: 795, y: 312, ad: 'Radiación auditiva', metin: 'Las fibras se abren en abanico lateralmente y alcanzan la corteza auditiva de la circunvolución temporal superior. [[K5 s. 280–281]]' }
      ])
    ]
  });
})();
