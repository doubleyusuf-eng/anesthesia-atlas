(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an07c_yuzey = (el) => SEKIL.cizim(el, {
    baslik: 'Referencias óseas, vista anterior',
    giris: 'Localice primero el xifoides en la línea media; después siga el reborde costal hacia fuera y la cresta ilíaca hasta su punto más alto. [[K5 s. 314–315]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/07c-yuzey.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 510, y: 439, ad: 'Apófisis xifoides', metin: 'Este extremo del esternón corresponde por detrás al cuerpo de T9; su referencia segmentaria cutánea es T7. [[K5 s. 314]] [[K5 s. 319]]' },
        { x: 385, y: 470, ad: 'Reborde costal', metin: 'Si sigue el borde desde el xifoides hacia abajo y lateralmente, llega al borde inferior de la 10.ª costilla. [[K5 s. 315]]' },
        { x: 725, y: 739, ad: 'Cresta ilíaca', metin: 'Localice el mismo punto en el lado opuesto y una las cimas de ambas crestas; la línea resultante suele estar a nivel de L4. [[K5 s. 315]]' },
        { x: 511, y: 1066, ad: 'Sínfisis del pubis', metin: 'El punto medio entre el pubis y la escotadura yugular marca el nivel del plano transpilórico. [[K5 s. 315]]' },
      ] }],
  });

  VIZ.an07c_rektus = (el) => SEKIL.cizim(el, {
    baslik: 'Recto, línea alba y piramidal',
    giris: 'En la cara anterior del recto, que va del pubis a los cartílagos costales, localice las líneas fibrosas claras que cortan las fibras musculares longitudinales. [[K5 s. 315]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/07c-rektus.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 398, y: 158, ad: 'Recto del abdomen', metin: 'La inserción superior del músculo, de 7,5 cm de ancho, en los cartílagos costales 5.º, 6.º y 7.º, es más ancha que su origen de 2,5 cm en el pubis. [[K5 s. 315]]' },
        { x: 395, y: 584, ad: 'Intersección umbilical', metin: 'Esta línea fibrosa está adherida a la vaina anterior y es una de las huellas, en la cara anterior del músculo, de su desarrollo segmentario. [[K5 s. 315]]' },
        { x: 513, y: 300, ad: 'Línea alba', metin: 'Esta línea media, donde se unen las aponeurosis, es más ancha por encima del ombligo y más estrecha en el abdomen inferior. [[K5 s. 317]]' },
        { x: 513, y: 990, ad: 'Piramidal', metin: 'Busque su extremo inferior en el pubis y su vértice en la línea alba; este pequeño músculo falta en algunas personas. [[K5 s. 315]]' },
      ] }],
  });

  VIZ.an07c_kilif = (el) => SEKIL.cizim(el, {
    baslik: 'Lecho del recto y corte transversal a dos niveles',
    giris: 'En la vista anterior localice la línea arqueada y compare, en los dos cortes, a qué nivel desaparece la aponeurosis posterior. [[K5 s. 316–318]]',
    gorunumler: [
      { ad: 'Anterior', resim: '../img/anatomi/07c-kilif.webp', en: 1024, boy: 1536, noktalar: [
        { x: 730, y: 110, ad: 'Cartílago costal', metin: 'Por encima del reborde costal, el cartílago forma el lecho posterior del recto. [[K5 s. 315–316]]' },
        { x: 622, y: 198, ad: 'Fibras musculares del transverso', metin: 'En el epigastrio superior, las fibras horizontales por detrás del recto forman una pared posterior blanda. [[K5 s. 315–316]]' },
        { x: 627, y: 663, ad: 'Vaina posterior', metin: 'La mayor parte de la pared posterior es una aponeurosis fibrosa. [[K5 s. 316]]' },
        { x: 617, y: 1143, ad: 'Línea arqueada', metin: 'En este límite entre el ombligo y el pubis termina la cubierta aponeurótica posterior. [[K5 s. 316]]' },
        { x: 608, y: 1287, ad: 'Grasa extraperitoneal', metin: 'Por debajo de la línea, la grasa se sitúa en un plano más profundo que la fascia transversalis y el peritoneo en un plano aún más profundo. [[K5 s. 316]]' },
      ] },
      { ad: 'Encima de la línea', resim: '../img/anatomi/07c-arkuat.webp', en: 1024, boy: 512, kirp: [0, 0, 1024, 258], noktalar: [
        { x: 789, y: 104, ad: 'Recto', metin: 'Las dos hojas de la aponeurosis del oblicuo interno pasan por delante y por detrás del músculo. [[K5 s. 315]]' },
        { x: 867, y: 61, ad: 'Hoja anterior', metin: 'La aponeurosis del oblicuo externo forma la vaina anterior junto con la hoja anterior del oblicuo interno. [[K5 s. 315]]' },
        { x: 755, y: 157, ad: 'Hoja posterior', metin: 'La aponeurosis del transverso se une a la hoja posterior del oblicuo interno. [[K5 s. 315]]' },
      ] },
      { ad: 'Bajo la línea', resim: '../img/anatomi/07c-arkuat.webp', en: 1024, boy: 512, kirp: [0, 266, 1024, 246], noktalar: [
        { x: 679, y: 357, ad: 'Aponeurosis unidas por delante', metin: 'Siga las aponeurosis de los tres músculos laterales desde fuera hacia la línea media. Todas pasan por delante del recto. [[K5 s. 316]]' },
        { x: 776, y: 431, ad: 'Cara posterior del recto', metin: 'Por debajo de la línea arqueada no hay vaina aponeurótica por detrás del músculo, que contacta directamente con la fascia transversalis. [[K5 s. 316]]' },
      ] },
    ],
  });

  VIZ.an07c_katman = (el) => SEKIL.cizim(el, {
    baslik: 'Dirección de las fibras y plano nervioso en la pared lateral derecha',
    giris: 'En la disección entre el reborde costal y la cresta ilíaca, reconozca los tres músculos por la dirección de sus fibras y después localice el nervio sobre el músculo más profundo. [[K5 s. 317–319]]',
    gorunumler: [{ ad: 'Lateral', resim: '../img/anatomi/07c-katman.webp', en: 1024, boy: 1048, noktalar: [
      { x: 805, y: 769, ad: 'Oblicuo externo', metin: 'Siga las fibras del músculo superficial hacia abajo y medialmente. [[K5 s. 317]]' },
      { x: 478, y: 535, ad: 'Oblicuo interno', metin: 'Las fibras de la capa media, que van hacia arriba y medialmente, cruzan las del oblicuo externo que las cubre. [[K5 s. 317]]' },
      { x: 355, y: 289, ad: 'Transverso del abdomen', metin: 'Las fibras transversales del músculo más profundo pueden verse a través de una ventana abierta en el oblicuo interno. [[K5 s. 317]]' },
      { x: 405, y: 359, ad: 'Nervio entre los músculos', metin: 'En el tórax, el nervio discurre entre los músculos intercostales interno e íntimo. En el abdomen, pasa entre el oblicuo interno y el transverso. [[K5 s. 319]]' },
    ] }],
  });

  VIZ.an07c_damar = (el) => SEKIL.cizim(el, {
    baslik: 'Arterias epigástricas por detrás del recto',
    giris: 'En el lado donde se ha levantado el recto, siga el trayecto de dos arterias: una que asciende desde la ingle y otra que desciende desde el reborde costal. [[K5 s. 319]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/07c-damar.webp', en: 1024, boy: 1536, noktalar: [
      { x: 338, y: 1018, ad: 'Arteria epigástrica inferior', metin: 'La curva inferior corresponde al trayecto de la arteria que, desde la ilíaca externa, asciende por detrás del recto. [[K5 s. 319]]' },
      { x: 444, y: 298, ad: 'Arteria epigástrica superior', metin: 'El vaso más pequeño, que viene de arriba, es la continuación de la arteria torácica interna y se une abajo con la arteria epigástrica inferior. [[K5 s. 319]]' },
      { x: 442, y: 708, ad: 'Trayecto vascular junto al ombligo', metin: 'La proyección en superficie pasa aproximadamente a un través de dedo del ombligo en dirección lateral, pero por la variabilidad del trayecto y de las ramas no debe confiarse solo en esta línea. [[K5 s. 319]]' },
    ] }],
  });

  VIZ.an07c_kesit = (el) => SEKIL.cizim(el, {
    baslik: 'Capas y diana en el bloqueo de la vaina del recto',
    giris: 'En el corte, la cara anterior queda arriba; localice la vaina anterior que atraviesa la aguja y la relación de su punta con la vaina posterior. [[K5 s. 318–319]]',
    gorunumler: [{ ad: 'Corte transv.', resim: '../img/anatomi/07c-kesit.webp', en: 1024, boy: 512, noktalar: [
      { x: 509, y: 177, ad: 'Cruce de hoja ant.', metin: 'Con una aguja de bisel corto o roma, la primera pérdida clara de resistencia que puede percibirse corresponde al paso a través de la vaina anterior. [[K5 s. 319]]' },
      { x: 373, y: 267, ad: 'Recto del abdomen', metin: 'Las intersecciones de la cara anterior del músculo se adhieren a la vaina anterior; en la cara posterior el anestésico local no encuentra esa barrera. [[K5 s. 315]]' },
      { x: 510, y: 368, ad: 'Justo ante la hoja posterior', metin: 'El depósito en azul indica la diana del anestésico local entre el músculo y la vaina posterior. [[K5 s. 318]]' },
      { x: 748, y: 340, ad: 'Vaso epigástrico', metin: 'Los vasos epigástricos vecinos a la diana y sus ramas pueden lesionarse durante el bloqueo del recto. [[K5 s. 319]]' },
    ] }],
  });

  VIZ.an07c_kasik = (el) => SEKIL.cizim(el, {
    baslik: 'Ramas de L1 alrededor del conducto inguinal',
    giris: 'Localice el cordón espermático y distinga el nervio situado por delante del cordón del que avanza por encima del conducto. [[K5 s. 320]]',
    gorunumler: [{ ad: 'Ingle derecha', resim: '../img/anatomi/07c-kasik.webp', en: 1024, boy: 683, noktalar: [
      { x: 63, y: 198, ad: 'Espina ilíaca anterosuperior', metin: 'El punto de entrada descrito en el libro se sitúa 2 cm en dirección medial y 2 cm por debajo de esta prominencia ósea. [[K5 s. 320]]' },
      { x: 559, y: 259, ad: 'Nervio iliohipogástrico', metin: 'Siga la rama que pasa por encima del conducto hacia la piel suprapúbica. [[K5 s. 320]]' },
      { x: 609, y: 359, ad: 'Nervio ilioinguinal', metin: 'El nervio situado en la cara anterior del cordón sale por el anillo superficial o por la aponeurosis adyacente. [[K5 s. 320]]' },
      { x: 506, y: 367, ad: 'Cordón espermático', metin: 'Al describir el trayecto del nervio ilioinguinal dentro del conducto, señale la cara anterior del cordón. [[K5 s. 320]]' },
      { x: 947, y: 551, ad: 'Tubérculo púbico', metin: 'El punto de inyección descrito para la rama genital del nervio genitofemoral está justo lateral al tubérculo, por debajo del ligamento inguinal. [[K5 s. 320]]' },
    ] }, { ad: 'Hitos del bloqueo', resim: '../img/anatomi/07c-kasik.webp', en: 1024, boy: 683,
      kirp: [0, 0, 1024, 653], noktalar: [
        { x: 63, y: 198, ad: 'Referencia ósea de entrada', metin: 'Desde el punto de entrada, situado 2 cm en dirección medial y 2 cm por debajo de la espina, la aguja se dirige hacia el pubis con un ángulo de 45–60°. [[K5 s. 320]]' },
        { x: 541, y: 523, ad: 'Aponeurosis del oblicuo externo elevada', metin: 'Los primeros 7–10 mL se administran tras la pérdida brusca de resistencia que puede percibirse al atravesar la aponeurosis. [[K5 s. 320]]' },
        { x: 656, y: 314, ad: 'Oblicuo interno', metin: 'Una vez que la aguja ha avanzado 1–2 cm en el tejido más blando del oblicuo interno, se administran otros 7–10 mL. [[K5 s. 320]]' },
        { x: 933, y: 548, ad: 'Referencia ósea para la rama genital', metin: 'La inyección se realiza por separado, inmediatamente lateral al tubérculo púbico y por debajo del ligamento inguinal. El volumen descrito es de 10 mL. [[K5 s. 320]]' },
      ] }],
  });
})();
