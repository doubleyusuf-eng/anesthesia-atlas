(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  VIZ.an02a_on = el => SEKIL.cizim(el, {
    baslik: 'Vista anterior del corazón',
    giris: 'El ventrículo derecho forma la mayor parte de la cara anterior. [[K5 s. 83]]',
    gorunumler: [{ ad: 'Ant.', en: 1024, boy: 1024, resim: '../img/anatomi/02a-kalp-on.webp',
      noktalar: [
        nokta(250,135,'Vena cava superior','Desemboca en la aurícula derecha por arriba y por detrás. [[K5 s. 84–85]]'),
        nokta(406,120,'Aorta','Detrás de su raíz se sitúa el seno transverso del pericardio. [[K5 s. 81]]'),
        nokta(510,230,'Tronco pulmonar','La vía de salida del ventrículo derecho se abre a este vaso a través de la válvula pulmonar. [[K5 s. 85]]'),
        nokta(250,320,'Orejuela derecha','La pared anterior rugosa de la aurícula derecha se extiende hasta esta orejuela. [[K5 s. 85]]'),
        nokta(665,292,'Orejuela izquierda','Forma una pequeña parte del borde izquierdo del corazón. [[K5 s. 82–83]]'),
        nokta(156,466,'Aurícula dcha.','El borde derecho del corazón pertenece por completo a esta cavidad. [[K5 s. 82]]'),
        nokta(466,620,'Ventrículo dcho.','El surco auriculoventricular vertical separa esta cara de la aurícula derecha. [[K5 s. 83]]'),
        nokta(694,636,'Surco interventricular anterior','Marca en la cara anterior el límite entre los ventrículos derecho e izquierdo. [[K5 s. 83]]'),
        nokta(812,622,'Ventrículo izq.','Forma la mayor parte del borde izquierdo del corazón. [[K5 s. 82]]'),
        nokta(773,956,'Vértice','El vértice del ventrículo izquierdo participa en el borde inferior. [[K5 s. 82]]'),
      ] }],
  });

  VIZ.an02a_arka = el => SEKIL.cizim(el, {
    baslik: 'Base del corazón y seno coronario en vista posterior',
    giris: 'Localice la aurícula izquierda entre las cuatro venas pulmonares y, a continuación, siga el seno coronario en el surco auriculoventricular posterior. [[K5 s. 83–85]] [[K5 s. 90]]',
    gorunumler: [{ ad: 'Post.', en: 1024, boy: 1064, resim: '../img/anatomi/02a-kalp-arka.webp',
      noktalar: [
        nokta(461,336,'Aurícula izq.','La parte más ancha de la base cuadrilátera del corazón corresponde a la aurícula izquierda, donde desembocan las venas pulmonares. [[K5 s. 83–85]]'),
        nokta(265,301,'v. pulmonar sup. izq.','Las venas pulmonares superior e inferior izquierdas limitan por este lado el seno oblicuo del pericardio. [[K5 s. 81–82]]'),
        nokta(266,428,'v. pulmonar inf. izq.','Las dos venas pulmonares del pulmón izquierdo desembocan en la pared posterior de la aurícula izquierda. [[K5 s. 81]] [[K5 s. 85]]'),
        nokta(673,305,'v. pulmonar sup. dcha.','Las dos venas de la derecha participan en el límite del lado derecho del seno oblicuo. [[K5 s. 81–82]]'),
        nokta(678,433,'v. pulmonar inf. dcha.','De las cuatro venas pulmonares que desembocan en la aurícula izquierda, es la inferior derecha. [[K5 s. 82]] [[K5 s. 85]]'),
        nokta(777,135,'Vena cava superior','Entra en la aurícula derecha por su parte superoposterior. [[K5 s. 84–85]]'),
        nokta(836,372,'Aurícula dcha.','La aurícula derecha, que recibe las cavas, forma la parte más pequeña de la base. [[K5 s. 83–85]]'),
        nokta(809,644,'Vena cava inferior','El seno coronario desemboca justo a la izquierda del orificio de esta cava en la aurícula derecha. [[K5 s. 90]]'),
        nokta(498,577,'Seno coronario','En el surco auriculoventricular posterior recoge la sangre de las venas cardiacas magna, media y parva y de la vena oblicua. [[K5 s. 90]]'),
      ] }],
  });

  VIZ.an02a_mitral = el => SEKIL.cizim(el, {
    baslik: 'Válvula mitral abierta y estructuras subvalvulares',
    giris: 'Siga la fina cuerda desde el borde libre de la valva hasta el músculo papilar. [[K5 s. 85]]',
    gorunumler: [{ ad: 'Desde el ventrículo', en: 1024, boy: 1024, resim: '../img/anatomi/02a-mitral.webp',
      noktalar: [
        nokta(307,185,'Valva anterior','Es la mayor de las dos valvas de la válvula mitral. [[K5 s. 85]]'),
        nokta(806,189,'Valva posterior','Es la valva menor de la válvula mitral. [[K5 s. 85]]'),
        nokta(384,490,'Cuerda tendinosa','Establece la unión entre las valvas mitrales y los músculos papilares. [[K5 s. 85]]'),
        nokta(297,790,'Músculo papilar','Las cuerdas de las valvas mitrales se fijan a los músculos papilares. [[K5 s. 85]]'),
        nokta(464,919,'Trabéculas carnosas','En el ventrículo izquierdo, la pared, salvo el vestíbulo fibroso, presenta gruesos relieves musculares. [[K5 s. 85]]'),
      ] }],
  });


  VIZ.an02a_katman = el => SEKIL.cizim(el, {
    baslik: 'Capas del pericardio',
    giris: 'Avance desde la superficie externa hacia la superficie del corazón. [[K5 s. 81]]',
    gorunumler: [{ ad: 'Pericardio abierto', resim: '../img/anatomi/02a-perikard.webp', en: 1024, boy: 936,
      noktalar: [
        nokta(194,390,'Saco fibroso','El saco fibroso, el más externo, envuelve el corazón y las raíces de los grandes vasos. [[K5 s. 81]]'),
        nokta(428,408,'Hoja parietal','La hoja parietal del pericardio seroso reviste la cara interna rosada del saco levantado. [[K5 s. 81]]'),
        nokta(402,517,'Cavidad pericárdica','El espacio entre las hojas parietal y visceral se ve donde se ha levantado el saco. [[K5 s. 81]]'),
        nokta(567,622,'Epicardio','La superficie brillante del corazón es la hoja visceral, firmemente adherida a él. [[K5 s. 81]] Esta hoja se continúa con la hoja parietal en las raíces de los grandes vasos. [[K5 s. 81]]'),
      ] }],
  });

  VIZ.an02a_kateter = el => SEKIL.cizim(el, {
    baslik: 'Recorrido del catéter de arteria pulmonar',
    giris: 'Siga el catéter azul desde la entrada del corazón derecho hasta el tronco pulmonar. [[K5 s. 86]]',
    gorunumler: [{ ad: 'Corazón dcho. abierto', resim: '../img/anatomi/02a-sagkalp.webp', en: 1024, boy: 1064,
      noktalar: [
        nokta(239,125,'Vena cava superior','El catéter avanza desde la vena cava superior hacia el corazón derecho. [[K5 s. 86]]'),
        nokta(254,438,'Aurícula dcha.','La cava desemboca en la parte superoposterior de la aurícula derecha. [[K5 s. 84–85]]'),
        nokta(360,604,'Válvula tricúspide','El catéter atraviesa el orificio vertical entre la aurícula derecha y el ventrículo derecho. [[K5 s. 85]]'),
        nokta(510,686,'Ventrículo dcho.','Al pasar de la entrada a la vía de salida, se cruza la cresta infundibuloventricular intermedia. [[K5 s. 85]]'),
        nokta(781,267,'Válvula y tronco pulmonares','Desde el infundíbulo se llega al tronco pulmonar a través de la válvula pulmonar. [[K5 s. 85–86]]'),
      ] }],
  });

  VIZ.an02a_ileti = el => SEKIL.cizim(el, {
    baslik: 'Conducción del impulso cardiaco',
    giris: 'Siga la propagación del impulso a partir de la aurícula derecha. [[K5 s. 88]]',
    gorunumler: [{ ad: 'Corazón por dentro', resim: '../img/anatomi/02a-ileti.webp', en: 1024, boy: 1048,
      noktalar: [
        nokta(233,302,'Nodo sinoauricular','El marcapasos natural está justo a la derecha del orificio de la vena cava superior, en la parte superior de la cresta terminal. [[K5 s. 88]]'),
        nokta(307,397,'Miocardio auricular','El impulso se propaga desde el nodo sinoauricular a todo el músculo auricular. [[K5 s. 88]]'),
        nokta(455,488,'Nodo auriculoventricular','El nodo del tabique interauricular, justo encima del orificio del seno coronario, produce un retraso de la conducción. [[K5 s. 84]] [[K5 s. 88]]'),
        nokta(483,530,'Haz de His y sus dos ramas','El haz se divide en ramas derecha e izquierda en la unión de las porciones membranosa y muscular del tabique interventricular. [[K5 s. 88]]'),
        nokta(719,832,'Miocardio ventricular','Las ramas discurren justo bajo el endocardio. [[K5 s. 88]] El impulso llega a todas las partes del músculo ventricular. [[K5 s. 88]]'),
      ] }],
  });

  VIZ.an02a_ven = el => SEKIL.cizim(el, {
    baslik: 'Desembocadura de las venas pequeñas en la cavidad cardiaca',
    giris: 'En el corte, siga la vena pequeña desde el interior del músculo hasta la cavidad cardiaca. [[K5 s. 89]]',
    gorunumler: [{ ad: 'Pared ventricular', resim: '../img/anatomi/02a-kucuk-ven.webp', en: 1024, boy: 1024,
      noktalar: [
        nokta(242,395,'Vena pequeña dentro del miocardio','Una parte de la sangre venosa del miocardio pasa a venas pequeñas. [[K5 s. 89]]'),
        nokta(529,490,'Orificio venoso','La vena pequeña desemboca directamente en la cavidad cardiaca por este orificio. [[K5 s. 89]]'),
        nokta(748,549,'Cavidad cardiaca','La sangre que vuelve por las venas pequeñas se vierte directamente en la cavidad cardiaca. [[K5 s. 89]]'),
      ] }],
  });

  VIZ.an02a_arter = el => SEKIL.cizim(el, {
    baslik: 'Origen y ramas de las arterias coronarias',
    giris: 'Siga los vasos en la vista anterior y pase a la segunda vista para ver la rama interventricular inferior. [[K5 s. 89]]',
    gorunumler: [
      { ad: 'Ant.', resim: '../img/anatomi/02a-koroner.webp', en: 1024, boy: 512, kirp: [12,0,482,512],
        noktalar: [
          nokta(211,182,'a. coronaria derecha','Nace del seno aórtico anterior y pasa entre el tronco pulmonar y la aurícula derecha hacia el surco auriculoventricular derecho. [[K5 s. 89]]'),
          nokta(136,365,'Rama marginal','Esta rama de la arteria coronaria derecha sigue el borde inferior del corazón. [[K5 s. 89]]'),
          nokta(316,179,'a. coronaria izquierda','La arteria coronaria izquierda, mayor que la derecha, nace del seno aórtico posterior izquierdo. [[K5 s. 89]] Pasa por detrás del tronco pulmonar hacia su izquierda y entra en el surco auriculoventricular izquierdo. [[K5 s. 89]]'),
          nokta(386,205,'Arteria circunfleja','En el surco auriculoventricular izquierdo rodea el borde izquierdo y llega al surco interventricular inferior. [[K5 s. 89]]'),
          nokta(314,332,'Arteria interventricular anterior','Esta rama principal de la coronaria izquierda irriga la cara anterior de ambos ventrículos. [[K5 s. 89]] Rodea el vértice y se une con la rama interventricular de la coronaria derecha. [[K5 s. 89]]'),
        ] },
      { ad: 'Posterior e inferior', resim: '../img/anatomi/02a-koroner.webp', en: 1024, boy: 512, kirp: [515,0,497,512],
        noktalar: [
          nokta(800,223,'a. coronaria derecha','Tras rodear el borde inferior, la arteria coronaria derecha avanza por el surco auriculoventricular y se anastomosa con la coronaria izquierda en el surco interventricular inferior. [[K5 s. 89]]'),
          nokta(683,327,'Rama interventricular inferior','La rama de la arteria coronaria derecha discurre hacia el vértice por el surco interventricular inferior. [[K5 s. 89]]'),
        ] },
    ],
  });

  VIZ.an02a_yuzey = el => SEKIL.cizim(el, {
    baslik: 'Límites del corazón en la pared torácica',
    giris: 'En la vista anterior, la derecha del paciente queda a la izquierda de la imagen. Siga los cartílagos costales 2.º, 3.º, 4.º, 5.º y 6.º a lo largo del esternón. [[K5 s. 90–91]]',
    gorunumler: [{ ad: 'Ant.', resim: '../img/anatomi/02a-toraks.webp', en: 1024, boy: 936,
      noktalar: [
        nokta(614,307,'Vért. sup. izq.','Sobre el segundo cartílago costal izquierdo, a 1,25 cm del borde del esternón. [[K5 s. 90]]'),
        nokta(412,409,'Vért. sup. dcho.','Sobre el tercer cartílago costal derecho, a 1,25 cm del borde del esternón. [[K5 s. 90]]'),
        nokta(412,715,'Vért. inf. dcho.','Sobre el sexto cartílago costal derecho, a 1,25 cm del borde del esternón. [[K5 s. 90]]'),
        nokta(777,696,'Vértice','El latido de la punta se halla en el quinto espacio intercostal izquierdo, a 9 cm de la línea media. [[K5 s. 90]]'),
      ] }],
  });
})();
