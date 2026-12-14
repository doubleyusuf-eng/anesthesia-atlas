(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01b_kesit = el => SEKIL.cizim(el, {
    baslik: 'Las tres regiones de la faringe en corte sagital',
    giris: 'Siga de arriba abajo las tres cavidades relacionadas por delante con la nariz, la boca y la laringe. [[K5 s. 15]]',
    gorunumler: [{ ad: 'Corte sagital', resim: '../img/anatomi/01b-kesit.webp', en: 1024, boy: 979,
      noktalar: [
        nokta(610, 231, 'Nasofaringe', 'Por encima del paladar blando, continúa con la cavidad nasal. [[K5 s. 15]]'),
        nokta(530, 306, 'Paladar blando', 'Al deglutir se eleva y cierra el istmo faríngeo. [[K5 s. 15]] [[K5 s. 21]]'),
        nokta(590, 420, 'Orofaringe', 'Es la parte que va desde debajo del paladar hasta la punta de la epiglotis. [[K5 s. 16–17]]'),
        nokta(595, 525, 'Epiglotis', 'Su punta marca el límite entre la orofaringe y la laringofaringe. [[K5 s. 17–18]]'),
        nokta(650, 675, 'Laringofaringe', 'Se sigue por detrás de la laringe hasta el borde inferior del cricoides. [[K5 s. 18]]'),
        nokta(800, 530, 'Vértebras cervicales', 'Por detrás, la faringe limita con la fascia prevertebral y las vértebras cervicales. [[K5 s. 15]]'),
      ] }],
  });
  VIZ.an01b_tonsil = el => SEKIL.cizim(el, {
    baslik: 'El lecho amigdalino visto desde la boca',
    giris: 'Siga los pilares de arriba abajo y localice la amígdala entre ellos. [[K5 s. 17]]',
    gorunumler: [{ ad: 'Frontal', resim: '../img/anatomi/01b-tonsil.webp', en: 1024, boy: 683, kirp: [158, 125, 710, 480],
      noktalar: [
        nokta(224, 317, 'Pilar ant.', 'El palatogloso está dentro del pilar anterior. [[K5 s. 17]]'),
        nokta(266, 384, 'Amígdala palatina', 'Las pequeñas depresiones de la cara linfoide visible son las criptas amigdalinas. [[K5 s. 17]]'),
        nokta(326, 319, 'Pilar post.', 'El palatofaríngeo discurre dentro del pilar situado detrás del lecho amigdalino. [[K5 s. 17]]'),
        nokta(514, 313, 'Úvula', 'Es la prolongación del paladar blando en la línea media. [[K5 s. 16]]'),
        nokta(450, 489, 'Dorso lingual', 'La base del triángulo que alberga la amígdala se une al dorso de la lengua. [[K5 s. 17]]'),
      ] }],
  });
  VIZ.an01b_piriform = el => SEKIL.cizim(el, {
    baslik: 'Entrada de la laringe vista desde atrás y arriba',
    giris: 'Localice el borde de la entrada de la laringe y compare las dos fosas situadas fuera de ese borde. [[K5 s. 18]]',
    gorunumler: [{ ad: 'Desde atrás y arriba', resim: '../img/anatomi/01b-piriform.webp', en: 1024, boy: 1024,
      noktalar: [
        nokta(510, 186, 'Epiglotis', 'Durante la deglución, dirige el bolo hacia las dos fosas piriformes. [[K5 s. 22]]'),
        nokta(510, 428, 'Entrada laríngea', 'Es la más alta de las relaciones anteriores de la laringofaringe. [[K5 s. 18]]'),
        nokta(642, 426, 'Pliegue ariepiglótico', 'Forma el borde de la entrada de la laringe. [[K5 s. 18]]'),
        nokta(220, 434, 'Fosa piriforme izq.', 'El receso lateral de la laringofaringe es uno de los lugares donde puede quedar enclavado un cuerpo extraño punzante. [[K5 s. 18]]'),
        nokta(804, 434, 'Fosa piriforme dcha.', 'Justo bajo su mucosa se encuentra la rama interna del nervio laríngeo superior. [[K5 s. 18]]'),
      ] }],
  });

  VIZ.an01b_katman = el => SEKIL.cizim(el, {
    baslik: 'Las cuatro capas de la pared lateral de la faringe',
    giris: 'A la izquierda se ve la mucosa que da a la luz y a la derecha la fascia que cubre la cara externa. [[K5 s. 18–19]]',
    gorunumler: [{ ad: 'Pared orofaríngea', resim: '../img/anatomi/01b-duvar.webp', en: 1024, boy: 512,
      noktalar: [
        nokta(114, 208, 'Mucosa', 'En la orofaringe y la laringofaringe el epitelio es plano estratificado; en la nasofaringe es cilíndrico ciliado. [[K5 s. 18]]'),
        nokta(192, 313, 'Glánd. mucosas', 'Bajo la superficie de la mucosa hay numerosas glándulas que recuerdan a racimos de uvas. [[K5 s. 18]]'),
        nokta(347, 229, 'Capa fibrosa', 'En la mayor parte es delgada. [[K5 s. 18]] En la parte superior, donde falta la pared muscular, se condensa y forma la fascia faringobasilar. [[K5 s. 18]] La cápsula de la amígdala y el rafe medio posterior son también condensaciones de esta capa. [[K5 s. 18]]'),
        nokta(563, 253, 'Capa muscular', 'Los constrictores superior, medio e inferior se superponen como tres macetas encajadas. [[K5 s. 19]] El estilofaríngeo, el salpingofaríngeo y el palatofaríngeo también están entre los músculos de la faringe. [[K5 s. 19]]'),
        nokta(817, 205, 'Fascia bucofaríngea', 'Esta cápsula fibrosa muy fina, la más externa, rodea la faringe. [[K5 s. 19]] Esta fascia limita la extensión descendente del edema infeccioso. [[K5 s. 19]]'),
      ] }],
  });

  VIZ.an01b_yutma = el => {
    const levha = { resim: '../img/anatomi/01b-yutma.webp', en: 1024, boy: 342 };
    return SEKIL.cizim(el, {
      baslik: 'Trayecto del bolo durante la deglución',
      giris: 'Siga el alimento, de color dorado, por la lengua hasta las dos fosas piriformes y después hasta el esófago. [[K5 s. 21–22]]',
      gorunumler: [
        { ...levha, ad: 'Boca', kirp: [12, 4, 303, 306], noktalar: [
          nokta(136, 134, 'Dorso lingual', 'Con ayuda de los músculos del suelo de la boca, la lengua presiona contra el paladar y empuja el bolo hacia atrás a través del istmo. [[K5 s. 21]]'),
          nokta(178, 94, 'Bolo bajo el paladar', 'La masticación fragmenta el alimento y la saliva lo lubrica. [[K5 s. 21]] Por eso es difícil tragar una pastilla con la garganta seca. [[K5 s. 21]]'),
        ] },
        { ...levha, ad: 'Faringe', kirp: [355, 26, 324, 221], noktalar: [
          nokta(515, 107, 'Epiglotis', 'Al elevarse la laringe, su entrada se cierra y la epiglotis, al enderezarse, reparte el alimento entre las dos fosas piriformes. [[K5 s. 21–22]]'),
          nokta(439, 164, 'Flujo en la fosa izq.', 'La epiglotis erguida divide el bolo en dos corrientes; una de ellas desciende por esta fosa piriforme. [[K5 s. 22]]'),
          nokta(600, 165, 'Flujo en la fosa dcha.', 'La segunda corriente desciende por la fosa piriforme contraria. [[K5 s. 22]]'),
        ] },
        { ...levha, ad: 'Esófago', kirp: [717, 4, 267, 333], noktalar: [
          nokta(851, 98, 'Contracción tras el bolo', 'Al relajarse el cricofaríngeo, el bolo atraviesa la unión y el esófago transporta los semisólidos y sólidos mediante peristalsis. [[K5 s. 22]]'),
          nokta(850, 208, 'Bolo en el esófago', 'Los semisólidos y sólidos avanzan mediante peristalsis. [[K5 s. 22]]'),
        ] },
      ],
    });
  };

  VIZ.an01b_hava = el => SEKIL.cizim(el, {
    baslik: 'Obstrucción en la inducción y mascarilla laríngea',
    giris: 'En el corte de la izquierda, siga los dos puntos donde pueden cerrarse las vías oral y nasal; en el de la derecha, la relación de la mascarilla con la entrada de la laringe. [[K5 s. 22–24]]',
    gorunumler: [{ ad: 'Cortes sagitales', resim: '../img/anatomi/01b-hava.webp', en: 1024, boy: 512,
      noktalar: [
        nokta(214, 142, 'Contacto lengua–paladar', 'En la secuencia propuesta, la lengua se apoya primero en el paladar, se interrumpe el paso de aire por la boca y aparece el ronquido. [[K5 s. 22]]'),
        nokta(327, 179, 'Contacto paladar blando–pared posterior', 'A continuación, el paladar blando cae hacia atrás y se apoya en la mucosa de la nasofaringe posterior, con lo que puede cerrar el paso de aire por la nariz. [[K5 s. 22]]'),
        nokta(676, 196, 'Tubo de la ML', 'La mascarilla laríngea (ML), introducida por la boca, supera la obstrucción de la faringe y llega a la abertura laríngea. [[K5 s. 23–24]]'),
        nokta(839, 335, 'Manguito en la entrada laríngea', 'El manguito inflado sella el contorno de la entrada de la laringe. [[K5 s. 23–24]]'),
      ] }],
  });
})();
