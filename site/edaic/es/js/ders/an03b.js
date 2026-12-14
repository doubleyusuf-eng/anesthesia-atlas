(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  VIZ.an03b_kemik = el => SEKIL.cizim(el, {
    baslik: 'Referencias óseas del sacro',
    giris: 'Seleccione una vista y un punto óseo de referencia.',
    gorunumler: [
      { ad: 'Anterior', resim: '../img/anatomi/03b-on.webp', en: 1024, boy: 1024, noktalar: [
        nokta(503, 194, 'Promontorio', 'Borde anterior prominente del cuerpo oval de la base. [[K5 s. 123]]'),
        nokta(178, 121, 'Ala', 'Es la cara superior de la masa lateral; el tronco lumbosacro deja aquí un surco. [[K5 s. 123]]'),
        nokta(490, 522, 'Línea transversa', 'Estas cuatro líneas indican la unión de los cuerpos sacros vecinos. [[K5 s. 120]]'),
        nokta(677, 349, 'Foramen sacro anterior', 'Las ramas primarias anteriores de los cuatro primeros nervios sacros salen por estos orificios pares. [[K5 s. 120]]'),
        nokta(827, 501, 'Surco nervioso', 'Tras salir por el foramen, la rama anterior deja un surco sobre la masa lateral. [[K5 s. 120]]'),
        nokta(871, 412, 'Masa lateral', 'Esta masa, situada por fuera de la fila de forámenes anteriores, se estrecha hacia abajo. [[K5 s. 120]]'),
      ] },
      { ad: 'Posterior', resim: '../img/anatomi/03b-arka.webp', en: 1024, boy: 1024, noktalar: [
        nokta(697, 55, 'Faceta art. superior', 'La superficie articular que recibe la faceta inferior de L5 mira hacia atrás y adentro. [[K5 s. 123]]'),
        nokta(510, 405, 'Cresta media', 'Las apófisis espinosas fusionadas se distinguen aquí como pequeños tubérculos. [[K5 s. 120]]'),
        nokta(451, 505, 'Láminas fusionadas', 'Las láminas situadas a ambos lados de la cresta media forman parte del techo óseo del conducto sacro. [[K5 s. 120]]'),
        nokta(614, 445, 'Cresta articular', 'La cresta con los tubérculos de las facetas articulares fusionadas termina abajo en el cuerno. [[K5 s. 120]]'),
        nokta(693, 476, 'Foramen post. de S2', 'El segundo foramen posterior se sitúa aproximadamente 1 cm por debajo de la espina ilíaca posterosuperior y en dirección medial. [[K5 s. 122]]'),
        nokta(809, 470, 'Cresta lateral', 'Los extremos de las apófisis transversas forman los tubérculos situados por fuera de los forámenes posteriores. [[K5 s. 122]]'),
        nokta(506, 902, 'Hiato sacro', 'Las láminas incompletas dejan una abertura triangular en la cara posterior inferior del conducto. [[K5 s. 123]]'),
        nokta(578, 947, 'Cuerno sacro', 'La depresión entre ambos cuernos guía la palpación del hiato. [[K5 s. 123–124]]'),
      ] },
    ],
  });

  const ortali = { a: 'middle', c: 'k' };
  VIZ.an03b_kaudal = el => SEKIL.adim(el, {
    baslik: 'Puntos de referencia superficiales de la vía caudal y dirección de la aguja, esquema', vb: [360, 220], oto: false,
    adimlar: [
      { ad: 'Superficie', metin: 'En decúbito lateral o prono, las dos espinas ilíacas posterosuperiores y el hiato ocupan aproximadamente los vértices de un triángulo equilátero. [[K5 s. 123]]',
        ciz: S => S.cizgi([[105,60],[255,60],[180,190],[105,60]], { kesik: true })
          + S.daire(105,60,6,{dolgu:'basic'}) + S.daire(255,60,6,{dolgu:'basic'})
          + S.daire(180,190,6,{dolgu:'accent'}) + S.t(180,32,'Espinas ilíacas posterosuperiores',ortali)
          + S.t(180,217,'Hiato',ortali) },
      { ad: 'Cruzar lig.', metin: 'En la técnica descrita en el libro suele usarse una aguja hipodérmica de 21 G, que se acerca al ligamento sacrococcígeo posterior con un ángulo de unos 45° respecto a la piel. [[K5 s. 124]]',
        ciz: S => igne(S,false) },
      { ad: 'Hacia el conducto', metin: 'Una vez atravesado el ligamento, se baja el pabellón de la aguja, que queda más paralela a la piel y puede avanzarse en dirección cefálica dentro del conducto sacro. [[K5 s. 124]]',
        ciz: S => igne(S,true) },
      { ad: 'Saco dural', metin: 'El saco dural termina en S2; el espacio extradural, que contiene el filum terminal, es accesible más abajo a través del hiato. [[K5 s. 123–124]]',
        ciz: S => S.kutu(35,14,78,185,{dolgu:'basic-soft'})
          + S.kutu(56,15,36,78,{dolgu:'clin-soft',renk:'clin'})
          + S.cizgi([[75,94],[75,172]],{renk:'basic'})
          + S.cizgi([[92,92],[133,92]],{renk:'clin'})
          + S.t(139,97,'S2 · Fin del saco dural',{c:'k'})
          + S.cizgi([[76,137],[133,137]],{renk:'basic'})
          + S.t(139,142,'Filum terminal',{c:'k'})
          + S.ok([[141,188],[108,181],[85,167]],{renk:'accent'})
          + S.t(148,193,'Entrada por el hiato',{c:'k'}) },
    ],
  });
  function igne(S, kanalda) {
    return S.t(12,23,'Caudal', {c:'k'}) + S.t(348,23,'Craneal',{a:'end',c:'k'})
      + S.cizgi([[15,105],[345,105]],{renk:'ink'})
      + S.cizgi([[105,135],[215,135]],{renk:'clin',w:6})
      + S.cizgi([[215,135],[345,135]],{renk:'muted',w:9})
      + S.cizgi([[70,187],[345,187]],{renk:'muted',w:9})
      + S.t(271,173,'Conducto sacro',ortali) + S.t(49,99,'Piel',ortali)
      + S.t(95,158,'Lig. post.',ortali)
      + S.ok(kanalda ? [[48,97],[235,153]] : [[86,58],[169,141]],{renk:'accent',w:4})
      + (kanalda ? '' : S.t(176,92,'≈45°',ortali));
  }

  VIZ.an03b_defekt = el => SEKIL.cizim(el, {
    baslik: 'Abertura del arco posterior y contenido del saco',
    giris: 'Las vértebras se observan desde arriba. En todos los ejemplos, la parte posterior queda arriba. [[K5 s. 125–126]]',
    gorunumler: [{ ad: 'Superior', resim: '../img/anatomi/03b-defekt.webp', en: 1024, boy: 1024, noktalar: [
      nokta(258, 235, 'Oculta · tejido nervioso dentro del conducto', 'Solo el arco óseo no se ha cerrado. No hay saco; las meninges y el tejido nervioso son normales. [[K5 s. 125]]'),
      nokta(770, 83, 'Meningocele · saco meníngeo', 'Las meninges salen en forma de saco por la abertura posterior. El saco no contiene tejido nervioso. [[K5 s. 125]]'),
      nokta(270, 646, 'Mielomeningocele · raíces en el saco', 'La médula espinal o las raíces se extienden dentro del saco y pueden estar adheridas a su pared. [[K5 s. 125]]'),
      nokta(795, 626, 'Borde óseo del arco hendido', 'En esta preparación solo se ven los bordes óseos. En el mielocele (raquisquisis), el tubo neural no se cierra y una placa neural roja y granular llena la abertura. [[K5 s. 125]] Del centro de la placa rezuma LCR. [[K5 s. 125]] El libro describe esta forma como incompatible con la vida. [[K5 s. 125]]'),
    ] }],
  });

  VIZ.an03b_gecis = el => SEKIL.cizim(el, {
    baslik: 'Variantes de transición L5 y S1',
    giris: 'Compare, en los dos ejemplos, los límites entre L5, S1 y el resto del sacro. [[K5 s. 125]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/03b-gecis.webp', en: 1024, boy: 1024, noktalar: [
      nokta(260, 340, 'Sacralización · límite L5–S1', 'L5 puede fusionarse parcial o totalmente con el sacro. A la izquierda se observa fusión completa entre L5 y S1, situada justo debajo. [[K5 s. 125]]'),
      nokta(764, 393, 'Lumbarización · S1 separada', 'S1 puede separarse parcial o totalmente del resto del sacro. A la derecha se ven, arriba, L5; debajo, S1 completamente separada; y abajo, el resto del sacro. [[K5 s. 125]]'),
    ] }],
  });

  VIZ.an03b_baglar = el => SEKIL.cizim(el, {
    baslik: 'Cinco ligamentos entre las vértebras lumbares',
    giris: 'En el corte longitudinal, los cuerpos quedan a la izquierda y los vértices de las apófisis espinosas a la derecha. [[K5 s. 128]]',
    gorunumler: [{ ad: 'Corte long.', resim: '../img/anatomi/03b-baglar.webp', en: 1024, boy: 683, noktalar: [
      nokta(980, 292, 'Lig. supraespinoso', 'Este ligamento fibroso fuerte une los vértices de las apófisis espinosas vecinas desde C7 hasta el sacro. [[K5 s. 128]]'),
      nokta(811, 298, 'Lig. interespinoso', 'Se extiende entre los cuerpos de las apófisis espinosas vecinas. [[K5 s. 128]] Estos ligamentos son especialmente finos y delicados en el cuello. [[K5 s. 128]]'),
      nokta(613, 300, 'Lig. amarillo', 'Las fibras elásticas verticales del ligamento amarillo unen las láminas vecinas. [[K5 s. 128]]'),
      nokta(30, 332, 'Lig. longitudinal anterior', 'Se ensancha al descender desde C2 hasta el sacro superior. [[K5 s. 128]] Se adhiere a las caras anteriores de los discos y a los bordes anteriores de los cuerpos vertebrales vecinos. [[K5 s. 128]]'),
      nokta(423, 332, 'Lig. longitudinal posterior', 'Discurre por detrás del cuerpo. [[K5 s. 128]] A diferencia de las inserciones anteriores del ligamento longitudinal anterior, se inserta en la cara posterior del disco y en los bordes posteriores de los cuerpos vecinos. [[K5 s. 128]]'),
    ] }],
  });

  VIZ.an03b_dens = el => SEKIL.cizim(el, {
    baslik: 'Lig. en torno al diente del axis',
    giris: 'En la vista posterior, a la izquierda se ve el ligamento cruciforme y, a la derecha, los ligamentos profundos que aparecen al retirarlo. [[K5 s. 129–130]]',
    gorunumler: [{ ad: 'Posterior', resim: '../img/anatomi/03b-dens.webp', en: 1024, boy: 512, noktalar: [
      nokta(175, 313, 'Lig. transverso', 'Se extiende entre las caras mediales de las dos masas laterales del atlas y presiona la apófisis odontoides contra la faceta de la cara posterior del arco anterior. [[K5 s. 130]]'),
      nokta(254, 225, 'Lig. cruciforme · fasc. sup.', 'Del ligamento transverso parten hacia el occipucio y hacia el cuerpo del axis fascículos longitudinales más débiles. [[K5 s. 130]] La banda horizontal y los dos fascículos verticales forman juntos el ligamento cruciforme. [[K5 s. 130]]'),
      nokta(815, 235, 'Lig. alar', 'Dos ligamentos cortos y fuertes, que van desde ambos lados del vértice de la apófisis odontoides hasta las caras mediales de los cóndilos occipitales, limitan la rotación excesiva de la cabeza. [[K5 s. 130]]'),
      nokta(866, 374, 'Lig. alar accesorio', 'En cada lado une el cuerpo del axis con la masa lateral del atlas. [[K5 s. 130]]'),
      nokta(768, 194, 'Lig. apical', 'Este fascículo fino, que une el vértice de la apófisis odontoides con el borde anterior del foramen magno, es un resto de la prolongación craneal de la notocorda embrionaria. [[K5 s. 130]]'),
    ] }],
  });
})();
