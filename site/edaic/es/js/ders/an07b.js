(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an07b_kemik = (el) => SEKIL.cizim(el, {
    baslik: 'Órbita derecha, vista frontal', giris: 'Localice las dos fisuras en V lateralmente al agujero óptico. [[K5 s. 304]]',
    gorunumler: [{ ad: 'Órbita derecha, vista frontal', resim: '../img/anatomi/07b-kemik.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 531, y: 256, ad: 'Agujero óptico', metin: 'El nervio óptico y la arteria oftálmica atraviesan esta abertura en el vértice orbitario. [[K5 s. 304–305]]' },
        { x: 386, y: 271, ad: 'Fisura orbitaria superior', metin: 'Es la rama superior, entre las alas menor y mayor del esfenoides. [[K5 s. 304]]' },
        { x: 341, y: 390, ad: 'Fisura orbitaria inferior', metin: 'Es la rama inferior, entre el ala mayor y la cara orbitaria del maxilar. [[K5 s. 304]]' },
        { x: 484, y: 576, ad: 'Agujero infraorbitario', metin: 'Es la salida del conducto del maxilar a la cara anterior. [[K5 s. 304]]' },
        { x: 653, y: 273, ad: 'Pared medial', metin: 'El hueso lagrimal y la fina lámina orbitaria del etmoides son los principales componentes de esta pared. [[K5 s. 304]]' },
        { x: 384, y: 452, ad: 'Surco infraorbitario', metin: 'Los vasos y nervios infraorbitarios avanzan por este surco del maxilar hacia el conducto. [[K5 s. 304]]' },
      ],
    }],
  });

  VIZ.an07b_apeks = (el) => SEKIL.cizim(el, {
    baslik: 'Vértice de la órbita derecha y anillo tendinoso',
    giris: 'El mismo anillo tendinoso rodea el conducto óptico y el extremo medial de la fisura orbitaria superior. [[K5 s. 310]]',
    gorunumler: [{ ad: 'Vértice, vista frontal', resim: '../img/anatomi/07b-apeks.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 319, y: 355, ad: 'Anillo tendinoso común', metin: 'Los cuatro rectos nacen de este anillo y se dirigen hacia delante. [[K5 s. 310]]' },
        { x: 558, y: 355, ad: 'Nervio óptico', metin: 'Pasa por el agujero óptico junto con la arteria oftálmica. [[K5 s. 305]]' },
        { x: 613, y: 355, ad: 'Arteria oftálmica', metin: 'Está dentro del conducto óptico, en el vértice de la órbita. [[K5 s. 304–305]]' },
        { x: 424, y: 333, ad: 'Parte medial de la fisura', metin: 'Este extremo de la fisura orbitaria superior queda dentro del origen común de los rectos. [[K5 s. 310]]' },
        { x: 256, y: 196, ad: 'Fisura orbitaria superior', metin: 'La abertura queda entre las alas menor y mayor del esfenoides. [[K5 s. 304]]' },
      ],
    }],
  });

  VIZ.an07b_kure = (el) => SEKIL.cizim(el, {
    baslik: 'Corte del globo ocular', giris: 'Localice la córnea por delante y compare después los medios situados delante y detrás del cristalino. [[K5 s. 306–309]]',
    gorunumler: [{ ad: 'Corte del globo ocular', resim: '../img/anatomi/07b-kure.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 119, y: 331, ad: 'Córnea', metin: 'Es la parte transparente anterior de la capa fibrosa. [[K5 s. 306]]' },
        { x: 183, y: 439, ad: 'Iris', metin: 'El diámetro de la pupila varía con las fibras radiales y circulares del iris. [[K5 s. 307–308]]' },
        { x: 275, y: 343, ad: 'Cristalino', metin: 'Detrás del cristalino biconvexo, situado tras el iris, se encuentra el vítreo. [[K5 s. 308]]' },
        { x: 265, y: 521, ad: 'Cuerpo ciliar', metin: 'Los procesos ciliares se relacionan con el ligamento suspensorio del cristalino. [[K5 s. 307]]' },
        { x: 491, y: 356, ad: 'Vítreo', metin: 'El gel transparente dentro de la membrana hialoidea llena los cuatro quintos posteriores del globo. [[K5 s. 309]]' },
        { x: 521, y: 32, ad: 'Esclera', metin: 'La capa opaca externa mantiene la forma del globo. [[K5 s. 306]]' },
        { x: 864, y: 329, ad: 'Nervio óptico', metin: 'Por detrás, la esclera continúa con la vaina dural del nervio óptico. [[K5 s. 306]]' },
      ],
    }],
  });

  VIZ.an07b_fundus = (el) => SEKIL.cizim(el, {
    baslik: 'Fondo de ojo OD', giris: 'Para distinguir la mácula del disco, localice el punto donde convergen los vasos. [[K5 s. 308]]',
    gorunumler: [{ ad: 'Fondo de ojo OD', resim: '../img/anatomi/07b-fundus.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 395, y: 341, ad: 'Mácula y fóvea central', metin: 'La fóvea está en el centro de la mácula, responsable de la visión central. [[K5 s. 308]]' },
        { x: 670, y: 335, ad: 'Disco óptico', metin: 'El disco medial a la mácula corresponde al punto ciego del campo visual. [[K5 s. 308]]' },
        { x: 610, y: 442, ad: 'Ramas vasculares inf.', metin: 'Las ramas inferior y superior de la arteria central que sale del disco se dividen en ramas nasal y temporal. [[K5 s. 308]]' },
      ],
    }],
  });

  VIZ.an07b_kas = (el) => SEKIL.cizim(el, {
    baslik: 'Músculos orbitarios (OD)', giris: 'Siga el oblicuo superior a lo largo de la pared medial y localice la tróclea, donde el tendón cambia de dirección. [[K5 s. 310]]',
    gorunumler: [{ ad: 'Músculos orbitarios (OD)', resim: '../img/anatomi/07b-kas.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 491, y: 250, ad: 'Recto sup.', metin: 'Produce elevación, aducción y rotación medial. [[K5 s. 310]]' },
        { x: 279, y: 320, ad: 'Recto lateral', metin: 'Este músculo, inervado por el VI par, lleva el ojo a la abducción. [[K5 s. 310]]' },
        { x: 666, y: 335, ad: 'Recto medial', metin: 'El recto medial, inervado por el III par, produce la aducción del ojo. [[K5 s. 310]]' },
        { x: 708, y: 267, ad: 'Oblicuo sup.', metin: 'Este músculo, inervado por el IV par, nace más arriba que el anillo. [[K5 s. 310]]' },
        { x: 740, y: 476, ad: 'Tróclea', metin: 'El tendón gira en esta polea fibrosa de la parte medial del techo. [[K5 s. 310]]' },
      ],
    }],
  });

  VIZ.an07b_kapak = (el) => SEKIL.cizim(el, {
    baslik: 'Corte del párpado sup.', giris: 'Avance desde la línea de las pestañas hasta la placa tarsal y la cara posterior del párpado. [[K5 s. 312]]',
    gorunumler: [{ ad: 'Corte del párpado sup.', resim: '../img/anatomi/07b-kapak.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 224, y: 540, ad: 'Pestañas', metin: 'Las pestañas nacen de la unión mucocutánea. [[K5 s. 312]]' },
        { x: 286, y: 380, ad: 'Orbicular de los ojos', metin: 'Las fibras del orbicular se sitúan en un plano profundo al tejido conjuntivo laxo. [[K5 s. 312]]' },
        { x: 363, y: 395, ad: 'Glánd. tarsales', metin: 'Los orificios de las glándulas tarsales están justo detrás de las pestañas. [[K5 s. 312]]' },
        { x: 480, y: 325, ad: 'Conjuntiva palpebral', metin: 'La mucosa que tapiza el interior del párpado es aquí gruesa y vascularizada. [[K5 s. 312]]' },
        { x: 603, y: 154, ad: 'Aponeurosis del elev.', metin: 'El elevador del párpado superior participa en el movimiento de este párpado. [[K5 s. 311–313]]' },
      ],
    }],
  });

  VIZ.an07b_gozyasi = (el) => SEKIL.cizim(el, {
    baslik: 'Sistema lagrimal del ojo derecho', giris: 'Siga la glándula en la parte superoexterna y la vía de drenaje en el lado medial. [[K5 s. 312–313]]',
    gorunumler: [{ ad: 'Sistema lagrimal del ojo derecho', resim: '../img/anatomi/07b-gozyasi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 243, y: 139, ad: 'Glánd. lagrimal', metin: 'El lóbulo principal se aloja en la fosa lagrimal de la parte superolateral de la órbita. [[K5 s. 312]]' },
        { x: 626, y: 246, ad: 'Canalículo sup.', metin: 'Lleva al saco la lágrima que viene del punto lagrimal del párpado superior. [[K5 s. 312–313]]' },
        { x: 651, y: 294, ad: 'Canalículo inf.', metin: 'Parte de la papila medial del párpado inferior y se abre al saco. [[K5 s. 312–313]]' },
        { x: 704, y: 269, ad: 'Saco lagrimal', metin: 'En la depresión de la pared medial recibe los dos canalículos. [[K5 s. 313]]' },
        { x: 710, y: 442, ad: 'Conducto nasolagrimal', metin: 'Desciende del saco al meato inferior por su propio canal óseo. [[K5 s. 313]]' },
        { x: 791, y: 576, ad: 'Meato inf.', metin: 'La salida del conducto nasolagrimal está en la parte anterior del meato inferior. [[K5 s. 313]]' },
      ],
    }],
  });

  VIZ.an07b_blok = (el) => SEKIL.cizim(el, {
    baslik: 'Planos diana de los bloqueos orbitarios', giris: 'Localice el cono muscular detrás del globo y compare la posición de las tres dianas respecto al nervio óptico. [[K5 s. 305–306]] [[K5 s. 313–314]]',
    gorunumler: [{ ad: 'Planos diana de los bloqueos orbitarios', resim: '../img/anatomi/07b-blok.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 508, y: 192, ad: 'Diana retrobulbar', metin: 'El espacio de tejido graso dentro del cono incluye también el nervio óptico y los vasos oftálmicos. [[K5 s. 305–306]]' },
        { x: 450, y: 399, ad: 'Diana peribulbar', metin: 'La grasa entre el recto inferior y el suelo de la órbita queda fuera del cono. [[K5 s. 306]]' },
        { x: 369, y: 326, ad: 'Diana sub-Tenon', metin: 'La diana es el espacio bajo la fina fascia que se adapta al contorno del globo, donde el anestésico se distribuye alrededor de este. [[K5 s. 310]] [[K5 s. 313–314]]' },
        { x: 580, y: 239, ad: 'Nervio óptico en su vaina', metin: 'El anestésico intraconal puede propagarse al tronco del encéfalo a lo largo de la vaina. [[K5 s. 314]]' },
        { x: 521, y: 333, ad: 'Recto inf.', metin: 'El músculo es uno de los límites que separan la grasa intraconal de la extraconal. [[K5 s. 305–306]]' },
      ],
    }],
  });

})();
