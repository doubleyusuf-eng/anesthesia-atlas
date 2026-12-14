(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an01e_loblar = (el) => SEKIL.cizim(el, {
    baslik: 'Lóbulos de los pulmones derecho e izquierdo',
    giris: 'Siga primero la cisura oblicua y compare después el lóbulo medio de la derecha con la língula de la izquierda. [[K5 s. 61–62]]',
    gorunumler: [{ ad: 'Lat. der.', resim: '../img/anatomi/01e-loblar.webp', en: 1024, boy: 1121, noktalar: [
      { x: 463, y: 118, ad: 'Vértice', metin: 'El vértice se extiende hasta la base del cuello. [[K5 s. 57]]' },
      { x: 632, y: 421, ad: 'Lób. sup.', metin: 'En la cara costal, la cisura horizontal marca el límite entre el lóbulo superior y el medio. [[K5 s. 58]]' },
      { x: 757, y: 594, ad: 'Cisura horizontal', metin: 'La cisura horizontal, que viene de delante, se une a la cisura oblicua en la línea axilar media. [[K5 s. 62]]' },
      { x: 827, y: 716, ad: 'Lób. medio', metin: 'El lóbulo medio queda entre las cisuras horizontal y oblicua. [[K5 s. 58]]' },
      { x: 709, y: 739, ad: 'Cisura oblicua', metin: 'La cisura oblicua derecha va desde la altura de la quinta costilla, por detrás, hacia delante y abajo. [[K5 s. 61–62]]' },
      { x: 377, y: 842, ad: 'Lób. inf.', metin: 'El lóbulo inferior se sitúa por detrás y por debajo de la cisura oblicua. [[K5 s. 58]]' }
    ] }, { ad: 'Anterolat. izq.', resim: '../img/anatomi/01e-lingula.webp', en: 1024, boy: 1366, noktalar: [
      { x: 500, y: 375, ad: 'Lób. sup.', metin: 'La língula pertenece a la parte anteroinferior del lóbulo superior izquierdo. [[K5 s. 65–66]]' },
      { x: 241, y: 795, ad: 'Escotadura cardíaca', metin: 'La escotadura del borde anterior izquierdo queda por detrás de los cartílagos costales quinto y sexto. [[K5 s. 61]]' },
      { x: 179, y: 968, ad: 'Língula', metin: 'La parte inferior del bronquio del lóbulo superior se distribuye hacia esta prominencia en forma de lengua. [[K5 s. 65–66]]' },
      { x: 552, y: 845, ad: 'Cisura oblicua', metin: 'La cisura oblicua izquierda es el límite entre los lóbulos superior e inferior. [[K5 s. 61]]' },
      { x: 661, y: 1056, ad: 'Lób. inf.', metin: 'El lóbulo inferior queda posteroinferior a la cisura oblicua. [[K5 s. 58]]' }
    ] }]
  });

  VIZ.an01e_karina = (el) => SEKIL.cizim(el, {
    baslik: 'Bifurcación traqueal',
    giris: 'Localice el bronquio principal derecho del paciente a la izquierda de la imagen, junto a la brillante cresta de la carina. [[K5 s. 67]]',
    gorunumler: [{ ad: 'Broncoscópica', resim: '../img/anatomi/01e-karina.webp', en: 1024, boy: 1024, noktalar: [
      { x: 589, y: 473, ad: 'Carina', metin: 'La cresta sagital corta, de borde afilado, se ve algo a la izquierda de la línea media de la tráquea. [[K5 s. 67]]' },
      { x: 335, y: 478, ad: 'Br. princ. der.', metin: 'Como el bronquio principal derecho es más ancho y vertical, el broncoscopio avanza con más facilidad en esa dirección. [[K5 s. 67]]' },
      { x: 727, y: 497, ad: 'Br. princ. izq.', metin: 'A la izquierda se recorre un bronquio principal más largo antes de llegar a el orificio del bronquio lobar superior. [[K5 s. 67]]' },
      { x: 493, y: 180, ad: 'Anillo cartilaginoso', metin: 'En la tráquea se alternan el blanco de los anillos y la mucosa rojiza intermedia. [[K5 s. 66]]' }
    ] }]
  });

  VIZ.an01e_bolmeler = (el) => SEKIL.cizim(el, {
    baslik: 'Mediastino en vista sagital',
    giris: 'El esternón está delante y la columna detrás. Localice el pericardio y siga las tres regiones que lo rodean. [[K5 s. 56–57]]',
    gorunumler: [{ ad: 'Sagital', resim: '../img/anatomi/01e-mediasten.webp', en: 1024, boy: 1089, noktalar: [
      { x: 405, y: 644, ad: 'Mediastino medio', metin: 'El mediastino medio comprende el pericardio y su contenido. [[K5 s. 57]]' },
      { x: 222, y: 499, ad: 'Mediastino anterior', metin: 'El mediastino anterior es el espacio estrecho entre la cara posterior del esternón y el pericardio. [[K5 s. 57]]' },
      { x: 678, y: 678, ad: 'Mediastino posterior', metin: 'El mediastino posterior se sitúa por detrás del pericardio, arriba, y del diafragma, abajo. [[K5 s. 57]]' },
      { x: 497, y: 200, ad: 'Mediastino superior', metin: 'Al subir desde el pericardio hacia la entrada del tórax se pasa al mediastino superior. [[K5 s. 57]]' },
      { x: 397, y: 903, ad: 'Diafragma', metin: 'En la vista sagital, siga el diafragma por debajo del pericardio. [[K5 s. 57]]' }
    ] }]
  });

  VIZ.an01e_hilus = (el) => SEKIL.cizim(el, {
    baslik: 'Estructuras que rodean la raíz del pulmón',
    giris: 'Al levantar el pulmón, el nervio frénico pasa por delante de la raíz y el vago por detrás. En ambas vistas, localice la cara anterior con estos nervios. [[K5 s. 62–63]]',
    gorunumler: [{ ad: 'Raíz der.', resim: '../img/anatomi/01e-hilus-sag.webp', en: 1024, boy: 936, noktalar: [
      { x: 583, y: 335, ad: 'Raíz der.', metin: 'En la raíz, la sección del bronquio del lóbulo superior queda por encima y por detrás de los vasos pulmonares. [[K5 s. 62]]' },
      { x: 483, y: 202, ad: 'Vena ácigos', metin: 'La vena ácigos pasa en arco sobre la raíz derecha. [[K5 s. 63]]' },
      { x: 265, y: 330, ad: 'Vena cava superior', metin: 'La vena cava superior está por delante de la raíz derecha. [[K5 s. 63]]' },
      { x: 369, y: 561, ad: 'Nervio frénico', metin: 'El nervio frénico derecho pasa por delante de la raíz. [[K5 s. 63]]' },
      { x: 686, y: 554, ad: 'Vago', metin: 'El vago derecho discurre por detrás de la raíz. [[K5 s. 63]]' },
      { x: 531, y: 725, ad: 'Lig. pulmonar', metin: 'El ligamento pulmonar se extiende por debajo de la raíz derecha. [[K5 s. 63]]' }
    ] }, { ad: 'Raíz izq.', resim: '../img/anatomi/01e-hilus-sol.webp', en: 1024, boy: 936, noktalar: [
      { x: 426, y: 419, ad: 'Raíz izq.', metin: 'En la raíz, el bronquio queda por detrás de los vasos pulmonares. [[K5 s. 62]]' },
      { x: 551, y: 130, ad: 'Cayado aórt.', metin: 'El cayado aórtico pasa por encima de la raíz izquierda. [[K5 s. 62]]' },
      { x: 280, y: 601, ad: 'Aorta desc.', metin: 'La aorta descendente, continuación del cayado, queda por detrás de la raíz. [[K5 s. 62]]' },
      { x: 347, y: 536, ad: 'Vago', metin: 'El vago izquierdo pasa por detrás de la raíz. [[K5 s. 62]]' },
      { x: 694, y: 485, ad: 'Nervio frénico', metin: 'El nervio frénico izquierdo discurre por delante de la raíz. [[K5 s. 62]]' },
      { x: 492, y: 744, ad: 'Lig. pulmonar', metin: 'El ligamento pulmonar está por debajo de la raíz izquierda. [[K5 s. 62]]' }
    ] }]
  });

  VIZ.an01e_segment = (el) => SEKIL.cizim(el, {
    baslik: 'Bronquios segmentarios por lóbulos',
    giris: 'Seleccione una región lobar. Los números de la descripción son los de los bronquios segmentarios que se distribuyen por esa región. [[K5 s. 63–66]]',
    gorunumler: [{ ad: 'Anterolateral', resim: '../img/anatomi/01e-segment-brons.webp', en: 1024, boy: 936, noktalar: [
      { x: 338, y: 357, ad: 'Lób. sup. der.', metin: 'Las ramas apical (1), posterior (2) y anterior (3) se separan en una trifurcación única o en dos bifurcaciones cercanas. [[K5 s. 63–64]]' },
      { x: 357, y: 574, ad: 'Lób. medio der.', metin: 'El bronquio del lóbulo medio, que nace de la parte inferior del bronquio principal derecho, da las ramas lateral (4) y medial (5). [[K5 s. 63–64]]' },
      { x: 190, y: 728, ad: 'Lób. inf. der.', metin: 'Distalmente a la rama apical (6) se separan las ramas basal medial (7), basal anterior (8), basal lateral (9) y basal posterior (10). [[K5 s. 63–64]]' },
      { x: 696, y: 359, ad: 'Div. sup. del lób. sup. izq.', metin: 'Las ramas apical y posterior suelen salir del tronco apicoposterior común (1–2). La rama anterior (3) es independiente. [[K5 s. 64–65]]' },
      { x: 581, y: 644, ad: 'Língula', metin: 'La división lingular del lóbulo superior izquierdo se separa en los bronquios segmentarios superior (4) e inferior (5). [[K5 s. 64–66]]' },
      { x: 827, y: 733, ad: 'Lób. inf. izq.', metin: 'Hay ramas apical (6), basal anterior (8), basal lateral (9) y basal posterior (10). En el mapa del libro no hay una rama basal medial independiente. [[K5 s. 64–66]]' }
    ] }]
  });

  VIZ.an01e_hava = (el) => SEKIL.cizim(el, {
    baslik: 'Del bronquiolo al alvéolo',
    giris: 'Siga el recorrido del aire desde el bronquiolo, arriba a la izquierda, hasta la pared del saco. [[K5 s. 68–69]]',
    gorunumler: [{ ad: 'Vía aérea en corte longitudinal', resim: '../img/anatomi/01e-asinus.webp', en: 1024, boy: 768, noktalar: [
      { x: 106, y: 138, ad: 'Bronquiolo', metin: 'La pared del bronquiolo, sin cartílago, tiene músculo liso y epitelio cúbico ciliado. [[K5 s. 68]]' },
      { x: 308, y: 199, ad: 'Bronquiolo respiratorio', metin: 'Los primeros alvéolos dispersos que se abren en la pared caracterizan al bronquiolo respiratorio. [[K5 s. 68–69]]' },
      { x: 533, y: 395, ad: 'Conducto alveolar', metin: 'El extremo distal del bronquiolo respiratorio continúa como conducto alveolar. [[K5 s. 69]]' },
      { x: 724, y: 529, ad: 'Atrio', metin: 'Al final de cada conducto alveolar hay 3–6 atrios, aproximadamente esféricos. En la imagen se ve la apertura de uno de ellos al saco. [[K5 s. 69]]' },
      { x: 843, y: 620, ad: 'Saco alveolar', metin: 'Los alvéolos que lo rodean delimitan la cavidad común del saco que se abre desde el atrio. [[K5 s. 69]]' },
      { x: 911, y: 672, ad: 'Alvéolo', metin: 'Cada celdilla aérea de paredes finas que forma parte de la pared del saco es un alvéolo. [[K5 s. 69]]' }
    ] }]
  });

  VIZ.an01e_kan = (el) => SEKIL.cizim(el, {
    baslik: 'Circulación sanguínea en la pared alveolar y bronquial',
    giris: 'Siga la red capilar de la superficie alveolar. Pase a la sección bronquial y localice dónde los vasos atraviesan la capa muscular. [[K5 s. 69–71]]',
    gorunumler: [{ ad: 'Superf. alveolar', resim: '../img/anatomi/01e-kan.webp', en: 1024, boy: 683, noktalar: [
      { x: 119, y: 151, ad: 'Rama de la a. pulmonar', metin: 'La arteria pulmonar, que acompaña a las ramas bronquiales, da una rama fina a cada saco aéreo. [[K5 s. 69–70]]' },
      { x: 277, y: 333, ad: 'Red capilar alveolar', metin: 'Los capilares se extienden por la pared alveolar, donde tiene lugar el intercambio gaseoso. [[K5 s. 69–70]]' },
      { x: 439, y: 357, ad: 'Luz alveolar', metin: 'La fina barrera aire–sangre separa el aire alveolar de la sangre de los capilares. [[K5 s. 67]]' },
      { x: 846, y: 567, ad: 'Rama de la v. pulmonar', metin: 'La sangre recogida de los capilares alveolares regresa a la aurícula izquierda por las venas pulmonares. [[K5 s. 69–70]]' }
    ] }, { ad: 'Pared bronquial', resim: '../img/anatomi/01e-bronsduvari.webp', en: 1024, boy: 936, noktalar: [
      { x: 846, y: 74, ad: 'Rama de la a. bronquial', metin: 'Las arterias bronquiales llevan sangre nutricia a la pared bronquial. [[K5 s. 69–70]]' },
      { x: 462, y: 171, ad: 'Red submucosa', metin: 'Las ramas que salen del plexo arterial atraviesan la capa muscular y forman una red capilar bajo la mucosa. [[K5 s. 70]]' },
      { x: 880, y: 537, ad: 'Retorno venoso', metin: 'Las venas pequeñas atraviesan el músculo y alcanzan la red venosa externa. [[K5 s. 70–71]] La sangre de las dos o tres primeras bifurcaciones regresa por las venas bronquiales y una parte importante de la sangre distal, por las venas pulmonares. [[K5 s. 70]]' }
    ] }]
  });

  VIZ.an01e_lenf = (el) => SEKIL.cizim(el, {
    baslik: 'Vías linfáticas del pulmón derecho',
    giris: 'Localice la fina red superficial y los vasos profundos que siguen a los bronquios. Observe en qué ganglios confluye la linfa. [[K5 s. 71]]',
    gorunumler: [{ ad: 'Pulmón derecho', resim: '../img/anatomi/01e-lenf.webp', en: 1024, boy: 1366, noktalar: [
      { x: 180, y: 779, ad: 'Plexo superficial', metin: 'La red de la superficie pulmonar recoge la linfa de la pleura visceral. [[K5 s. 71]]' },
      { x: 613, y: 461, ad: 'Plexo profundo', metin: 'La red profunda que acompaña a los vasos pulmonares drena los bronquios y no se extiende más allá de los conductos alveolares. [[K5 s. 71]]' },
      { x: 492, y: 879, ad: 'Ganglio broncopulmonar', metin: 'La linfa de ambas redes confluye en los ganglios situados en las bifurcaciones de los bronquios grandes. [[K5 s. 71]]' },
      { x: 734, y: 700, ad: 'Ganglios traqueobronquiales', metin: 'La linfa de los ganglios broncopulmonares pasa por los ganglios traqueobronquiales al tronco broncomediastínico. [[K5 s. 71]]' },
      { x: 788, y: 301, ad: 'Tronco broncomediastínico', metin: 'El tronco derecho también puede desembocar en el conducto linfático derecho. [[K5 s. 71]]' },
      { x: 755, y: 91, ad: 'Áng. venoso der.', metin: 'En la terminación más frecuente, el tronco desemboca en la unión de las venas yugular interna y subclavia del mismo lado. [[K5 s. 71]]' }
    ] }]
  });

  VIZ.an01e_gelisim = (el) => SEKIL.cizim(el, {
    baslik: 'Del intestino anterior a las yemas bronquiales y a la fístula típica',
    giris: 'En la primera vista, siga el paso del divertículo ventral a las dos yemas. En la vista de la fístula, localice por separado los dos extremos del esófago. [[K5 s. 71–72]]',
    gorunumler: [{ ad: 'Desarrollo normal', resim: '../img/anatomi/01e-tomurcuk.webp', en: 1024, boy: 683, noktalar: [
      { x: 298, y: 319, ad: 'Divertículo ventral', metin: 'En el embrión de 3 mm, el surco traqueobronquial aparece en la línea media ventral del intestino anterior. [[K5 s. 71]]' },
      { x: 699, y: 270, ad: 'Vía aérea separada', metin: 'Al profundizarse el surco y cerrarse caudalmente, la vía aérea se separa del esófago primitivo, salvo en la entrada de la laringe. [[K5 s. 71]]' },
      { x: 722, y: 592, ad: 'Esófago primitivo', metin: 'Tras la separación, la parte dorsal del intestino anterior se reconoce como esófago primitivo. [[K5 s. 71]]' },
      { x: 794, y: 482, ad: 'Yema pulmonar', metin: 'El extremo caudal se divide en dos bronquios principales y a cada lado se desarrolla una yema pulmonar. [[K5 s. 71]]' }
    ] }, { ad: 'Fístula típica', resim: '../img/anatomi/01e-gelisim.webp', en: 1024, boy: 1236, noktalar: [
      { x: 574, y: 323, ad: 'Bolsa esofágica sup.', metin: 'En la atresia típica, el esófago superior termina en fondo de saco. [[K5 s. 72]]' },
      { x: 389, y: 491, ad: 'Tráquea', metin: 'En la fístula típica, el esófago inferior se conecta con la tráquea. [[K5 s. 72]]' },
      { x: 533, y: 602, ad: 'Fístula distal', metin: 'La conexión está por debajo del segmento atrésico, a la altura de T4. [[K5 s. 72]]' },
      { x: 725, y: 1071, ad: 'Esófago inferior', metin: 'El extremo craneal del esófago inferior se abre a la vía aérea mediante la fístula. [[K5 s. 72]]' }
    ] }]
  });
})();
