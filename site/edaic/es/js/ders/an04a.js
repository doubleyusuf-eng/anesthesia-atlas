(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an04a_kok = (el) => SEKIL.cizim(el, {
    baslik: 'Nervio torácico',
    giris: 'Localice el ganglio en la raíz posterior y avance después, desde la unión de las dos raíces, hacia las ramas primarias. [[K5 s. 149]]',
    gorunumler: [{
      ad: 'Nervio torácico', resim: '../img/anatomi/04a-kok.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 340, y: 187, ad: 'Médula espinal', metin: 'En el corte, la columna gris anterior indica el origen de las raicillas motoras y la posterior, el nivel de entrada de las raicillas sensitivas. [[K5 s. 149]]' },
        { x: 453, y: 259, ad: 'Raicillas posteriores', metin: 'Si sigue estas fibras hacia dentro, llega al surco posterolateral, a la altura de la columna gris posterior. [[K5 s. 149]]' },
        { x: 591, y: 269, ad: 'Ganglio de la raíz posterior', metin: 'Señale el engrosamiento de la raíz sensitiva y observe que la raíz motora se une a la sensitiva en un punto distal a este engrosamiento. [[K5 s. 149]]' },
        { x: 515, y: 338, ad: 'Raíz anterior', metin: 'Los pequeños haces procedentes de la columna gris anterior se reúnen y forman la raíz motora. [[K5 s. 149]]' },
        { x: 709, y: 307, ad: 'Nervio espinal', metin: 'Tras la unión se observan un tronco común corto y, a continuación, las ramas primarias anterior y posterior. [[K5 s. 149]]' }
      ]
    }]
  });

  VIZ.an04a_oksipital = (el) => SEKIL.cizim(el, {
    baslik: 'Triángulo suboccipital',
    giris: 'Localice el espacio entre el arco del atlas y la arteria vertebral, y el nervio que rodea el oblicuo inferior de la cabeza por debajo. [[K5 s. 153]]',
    gorunumler: [{
      ad: 'Triángulo suboccipital', resim: '../img/anatomi/04a-oksipital.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 530, y: 253, ad: 'Oblicuo superior', metin: 'Este músculo, que delimita el triángulo suboccipital, recibe fibras motoras de la rama posterior de C1. [[K5 s. 153]]' },
        { x: 602, y: 430, ad: 'Arteria vertebral', metin: 'La rama posterior de C1 entra en el triángulo entre la arteria y el arco posterior del atlas, situado por debajo. [[K5 s. 153]]' },
        { x: 543, y: 494, ad: 'Arco posterior del atlas', metin: 'El hueso, en la base del triángulo por donde pasa la arteria vertebral, queda por debajo del nervio C1. [[K5 s. 153]]' },
        { x: 502, y: 604, ad: 'Oblicuo inferior', metin: 'La rama posterior de C2 rodea el borde inferior de este músculo y le da una rama. [[K5 s. 153]]' },
        { x: 367, y: 476, ad: 'Nervio occipital mayor', metin: 'Siga la gruesa rama medial de C2 hacia arriba desde el oblicuo inferior; al hacerse superficial atraviesa primero el semiespinoso de la cabeza y luego el trapecio. [[K5 s. 153]]' }
      ]
    }]
  });

  VIZ.an04a_ansa = (el) => SEKIL.cizim(el, {
    baslik: 'Asa cervical',
    giris: 'Siga la rama descendente del nervio hipogloso hasta el asa situada sobre la vaina carotídea. [[K5 s. 156–157]]',
    gorunumler: [{
      ad: 'Asa cervical', resim: '../img/anatomi/04a-ansa.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 415, y: 271, ad: 'Nervio hipogloso', metin: 'Las fibras de C1 se unen al XII a la altura del atlas y con él llegan a los músculos geniohioideo y tirohioideo. [[K5 s. 156–157]]' },
        { x: 515, y: 397, ad: 'Rama desc. del hipogloso', metin: 'Por esta rama del asa avanzan fibras de origen cervical, y de ella sale el nervio del vientre anterior del omohioideo. [[K5 s. 157]]' },
        { x: 684, y: 497, ad: 'Rama cervical desc.', metin: 'Las fibras de C2 y C3 descienden para unirse a la rama descendente del hipogloso. [[K5 s. 157]]' },
        { x: 532, y: 663, ad: 'Asa cervical', metin: 'De la unión sobre la vaina salen ramas para los músculos esternohioideo y esternotiroideo y para el vientre posterior del omohioideo. [[K5 s. 157]]' }
      ]
    }]
  });

  VIZ.an04a_deri = (el) => SEKIL.cizim(el, {
    baslik: 'Cuello superficial',
    giris: 'Siga las ramas que emergen del borde posterior del músculo hacia la oreja, la cara anterior del cuello y la clavícula. [[K5 s. 157–159]]',
    gorunumler: [{
      ad: 'Cuello superficial', resim: '../img/anatomi/04a-deri.webp', en: 1024, boy: 1072,
      noktalar: [
        { x: 425, y: 635, ad: 'Esternocleidomastoideo', metin: 'El borde posterior del músculo es la referencia de superficie para localizar la salida de las ramas del plexo superficial. [[K5 s. 158–159]]' },
        { x: 602, y: 356, ad: 'Nervio occipital menor', metin: 'La rama que sigue el borde posterior se extiende por encima y por detrás de la mastoides. Este trayecto permite distinguirla del nervio occipital mayor, que asciende hasta el vértice. [[K5 s. 153]] [[K5 s. 157]]' },
        { x: 507, y: 369, ad: 'Nervio auricular mayor', metin: 'La rama que cruza el músculo hacia el ángulo de la mandíbula termina en la oreja, la mastoides y la piel sobre la parótida y el masetero. [[K5 s. 158]]' },
        { x: 443, y: 550, ad: 'n. cutáneo anterior del cuello', metin: 'Donde la rama horizontal cruza la vena yugular externa, el nervio queda profundo respecto a la vena. [[K5 s. 158]]' },
        { x: 515, y: 750, ad: 'Nervios supraclaviculares', metin: 'Siga sus ramas medial, intermedia y lateral, que salen del tronco común descendente, mientras cruzan la clavícula. [[K5 s. 158–159]]' }
      ]
    }]
  });

  VIZ.an04a_blok = (el) => SEKIL.cizim(el, {
    baslik: 'Proyección en superficie de los objetivos profundos',
    giris: 'Empiece por la punta de la mastoides y localice en orden las apófisis de C2, C3 y C4. [[K5 s. 159–160]]',
    gorunumler: [{
      ad: 'Proyección en superficie de los objetivos profundos', resim: '../img/anatomi/04a-blok.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 589, y: 141, ad: 'Punta mastoidea', metin: 'Es la referencia superior; la apófisis transversa de C2 se busca a unos 1,5–2,0 cm en dirección distal desde ese punto. [[K5 s. 159–160]]' },
        { x: 586, y: 282, ad: 'Apófisis transversa de C2', metin: 'Es el objetivo óseo más alto de los tres niveles del bloqueo profundo. [[K5 s. 159–160]]' },
        { x: 594, y: 389, ad: 'Apófisis transversa de C3', metin: 'Tras localizar el punto medio entre la mastoides y la clavícula, determine el punto medio entre las marcas de C2 y C4. [[K5 s. 159–160]]' },
        { x: 599, y: 502, ad: 'Apófisis transversa de C4', metin: 'La mitad aproximada de la distancia entre la mastoides y la clavícula corresponde a la cuarta apófisis transversa cervical. [[K5 s. 159–160]]' },
        { x: 236, y: 640, ad: 'Cartílago cricoides', metin: 'La apófisis transversa de C6, extremo inferior de la línea de referencia trazada desde la mastoides, está a la altura del cricoides. [[K5 s. 159]]' },
        { x: 563, y: 835, ad: 'Clavícula', metin: 'Es la referencia inferior que se usa para la proyección en superficie de C4. [[K5 s. 159–160]]' },
        { x: 461, y: 745, ad: 'Nervio frénico', metin: 'Que este nervio, situado por delante del escaleno anterior, resulte afectado en el bloqueo profundo explica por qué se evita la técnica bilateral. [[K5 s. 159]] [[K5 s. 164]]' }
      ]
    }]
  });

  VIZ.an04a_stellat = (el) => SEKIL.cizim(el, {
    baslik: 'Raíz del cuello',
    giris: 'Estudie la relación del ganglio con los vasos vertebrales y la primera costilla. [[K5 s. 161]]',
    gorunumler: [{
      ad: 'Raíz del cuello', resim: '../img/anatomi/04a-stellat.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 563, y: 297, ad: 'Ganglio estrellado', metin: 'Cuando los ganglios cervical inferior y torácico primero se fusionan, las vías simpáticas hacia la cabeza y el cuello y hacia el miembro superior quedan muy próximas en esta región. [[K5 s. 161]]' },
        { x: 520, y: 120, ad: 'Vasos vertebrales', metin: 'Localice los vasos situados por delante del ganglio cervical inferior. [[K5 s. 161]]' },
        { x: 335, y: 369, ad: 'Arteria subclavia', metin: 'El borde superior de una arteria de arco alto puede quedar justo delante del ganglio cervical inferior. [[K5 s. 161]]' },
        { x: 553, y: 486, ad: 'Primera costilla', metin: 'Recuerde la relación: el ganglio torácico se apoya en el cuello de la primera costilla y la pleura queda por delante de él. [[K5 s. 161]]' },
        { x: 573, y: 166, ad: 'Cadena simpática cervical', metin: 'Los ganglios cervicales inferior y medio se conectan por la cadena y por el asa subclavia. [[K5 s. 161]]' }
      ]
    }]
  });

  VIZ.an04a_horner = (el) => SEKIL.cizim(el, {
    baslik: 'Signos de Horner (izq.)',
    giris: 'En el lado izquierdo del paciente (a la derecha de la imagen), busque la combinación de miosis y ptosis parcial. [[K5 s. 161–163]]',
    gorunumler: [{
      ad: 'Signos de Horner (izq.)', resim: '../img/anatomi/04a-horner.webp', en: 1024, boy: 478,
      noktalar: [
        { x: 735, y: 233, ad: 'Pupila izquierda', metin: 'La pupila es pequeña porque los impulsos simpáticos no llegan al músculo dilatador de la pupila. [[K5 s. 161]]' },
        { x: 788, y: 215, ad: 'Párpado sup. izq.', metin: 'La caída del párpado superior es otro signo de la pérdida simpática del mismo lado. [[K5 s. 161–163]]' },
        { x: 289, y: 228, ad: 'Pupila opuesta', metin: 'Comparar ambos ojos tras un bloqueo unilateral del ganglio estrellado hace visible la miosis del lado afectado. [[K5 s. 161–163]]' }
      ]
    }]
  });

  VIZ.an04a_frenik = (el) => SEKIL.cizim(el, {
    baslik: 'Mediastino de frente',
    giris: 'A la derecha, siga las relaciones venosas; a la izquierda, el cayado aórtico y el pericardio sobre el ventrículo izquierdo. [[K5 s. 165]]',
    gorunumler: [{
      ad: 'Mediastino de frente', resim: '../img/anatomi/04a-frenik.webp', en: 1024, boy: 1077,
      noktalar: [
        { x: 334, y: 445, ad: 'n. frénico derecho', metin: 'El nervio, a la izquierda de la imagen, desciende lateral a la vena cava superior y la pleura mediastínica lo cubre por fuera. [[K5 s. 165]]' },
        { x: 273, y: 691, ad: 'Relación con la AD', metin: 'El nervio pasa lateral a la aurícula derecha, de la que lo separa el pericardio. [[K5 s. 165]]' },
        { x: 305, y: 858, ad: 'Entrada al diafragma (D)', metin: 'Tome como referencia el orificio de la vena cava inferior; el tronco principal del frénico perfora el centro tendinoso justo lateral a él. [[K5 s. 165]]' },
        { x: 632, y: 323, ad: 'n. frénico izquierdo', metin: 'El nervio izquierdo, más largo y oblicuo, cruza el cayado aórtico por delante del vago. [[K5 s. 165]]' },
        { x: 734, y: 660, ad: 'Cara pericárdica izq.', metin: 'El nervio, que pasa por delante de la raíz del pulmón, se dirige al diafragma a lo largo del pericardio que cubre el ventrículo izquierdo. [[K5 s. 165]]' },
        { x: 809, y: 863, ad: 'Entrada al diafragma (I)', metin: 'El nervio pasa 1 cm lateral a la inserción del pericardio fibroso y se distribuye por el músculo desde su cara abdominal. [[K5 s. 165]]' }
      ]
    }]
  });
})();
