(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an08_deri = el => SEKIL.cizim(el, {
    baslik: 'Terminaciones nerviosas libres en la piel', giris: 'Seleccione las ramas finas superficiales y siga el axón hacia la profundidad. [[K5 s. 324–325]]',
    gorunumler: [{ ad: 'Corte de piel', resim: '../img/anatomi/08-deri.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 453, y: 140, ad: 'Term. libres', metin: 'Los axones periféricos pierden su vaina cerca de las terminaciones y se ramifican. [[K5 s. 324]]' },
        { x: 405, y: 487, ad: 'Axón aferente primario', metin: 'Un estímulo mecánico, químico o térmico nocivo puede desencadenar actividad eléctrica en la fibra aferente. [[K5 s. 323–324]]' },
        { x: 654, y: 898, ad: 'Tejido subcutáneo', metin: 'Las terminaciones libres nociceptivas se encuentran no solo en la piel, sino también en el tejido subcutáneo. [[K5 s. 324–325]]' },
      ] }],
  });

  VIZ.an08_vissera = el => SEKIL.cizim(el, {
    baslik: 'Apéndice en el cuadr. inf. dcho.', giris: 'Localice el apéndice y piense dónde describirá el dolor el paciente cuando se afecte el peritoneo parietal. [[K5 s. 326]]',
    gorunumler: [{ ad: 'Cuadr. inf. dcho.', resim: '../img/anatomi/08-vissera.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 568, y: 839, ad: 'Apéndice', metin: 'Aunque al principio el origen del estímulo visceral esté aquí, el paciente puede sentir el dolor en el centro del abdomen y con límites imprecisos. [[K5 s. 326]]' },
        { x: 438, y: 540, ad: 'Pared de víscera hueca', metin: 'En una víscera hueca, la distensión, el estiramiento y el desgarro pueden producir nocicepción visceral. [[K5 s. 326]]' },
      ] }],
  });

  VIZ.an08_boynuz = el => SEKIL.cizim(el, {
    baslik: 'Sustancia gris y sustancia blanca de la médula espinal', giris: 'Avance desde el extremo del asta dorsal hacia el canal central y el asta ventral. [[K5 s. 327]]',
    gorunumler: [{ ad: 'Corte axial', resim: '../img/anatomi/08-boynuz.webp', en: 1024, boy: 735,
      noktalar: [
        { x: 324, y: 207, ad: 'Asta dorsal', metin: 'La sustancia gris dorsal contiene las láminas I–VI; en la superficie están la capa marginal y, justo debajo, la sustancia gelatinosa. [[K5 s. 327]]' },
        { x: 407, y: 159, ad: 'Col. dorsal', metin: 'La mayoría de las fibras A gruesas discurren por la columna dorsal, más mediales que las fibras finas. [[K5 s. 326–327]]' },
        { x: 512, y: 383, ad: 'Canal central', metin: 'El grupo celular alrededor del canal es la lámina X. [[K5 s. 327]]' },
        { x: 720, y: 478, ad: 'Asta ventral', metin: 'En la división del libro, las láminas VII–IX forman el asta ventral. [[K5 s. 327]]' },
      ] }],
  });

  VIZ.an08_yol = el => SEKIL.cizim(el, {
    baslik: 'Etapas de la proyección espinotalámica', giris: 'En la primera vista siga la decusación de la segunda neurona; en la segunda vista, la transmisión del tálamo a la corteza. [[K5 s. 328]]',
    gorunumler: [
      { ad: 'Cruce medular', resim: '../img/anatomi/08-boynuz.webp', en: 1024, boy: 735,
        noktalar: [
          { x: 350, y: 280, ad: 'Lado de origen', metin: 'Las neuronas que se dirigen al tálamo ventrobasal y posterior se concentran sobre todo en las láminas I y V del asta dorsal. [[K5 s. 328]]' },
          { x: 512, y: 418, ad: 'Comisura blanca ventral', metin: 'El axón atraviesa esta comisura en uno o dos segmentos. [[K5 s. 328]]' },
          { x: 871, y: 539, ad: 'Sustancia blanca anterolateral contralateral', metin: 'La fibra que completa la decusación asciende por el tracto espinotalámico lateral. [[K5 s. 328]]' },
        ] },
      { ad: 'Relevo talámico', resim: '../img/anatomi/08-yol.webp', en: 1024, boy: 820,
        noktalar: [
          { x: 573, y: 424, ad: 'Tálamo', metin: 'En el núcleo ventroposterolateral y en el tálamo posterior medial, los axones de las láminas I y V hacen sinapsis con neuronas que se proyectan a la corteza. [[K5 s. 328]]' },
          { x: 672, y: 45, ad: 'Corteza cerebral', metin: 'Las conexiones del sistema lateral con la corteza somatosensorial parecen contribuir a distinguir la localización y la magnitud del estímulo. [[K5 s. 329]]' },
        ] },
    ],
  });

  VIZ.an08_matriks = el => SEKIL.cizim(el, {
    baslik: 'Estructuras de la matriz del dolor en vista medial', giris: 'Seleccione la corteza cingulada anterior y el tálamo. [[K5 s. 329]]',
    gorunumler: [{ ad: 'Cara medial', resim: '../img/anatomi/08-matriks.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 313, y: 181, ad: 'Corteza cingulada anterior', metin: 'Esta región, que se activa con el dolor y con la excitación simpática, contiene numerosos receptores μ-opioides. [[K5 s. 333]]' },
        { x: 506, y: 290, ad: 'Tálamo', metin: 'Durante un estímulo doloroso, las proyecciones talámicas se distribuyen por muchas regiones que interactúan entre sí. [[K5 s. 329]]' },
      ] }],
  });

  VIZ.an08_inhibisyon = el => SEKIL.cizim(el, {
    baslik: 'Niveles del tronco encefálico en el control descendente', giris: 'Partiendo de la SGPA, seleccione el puente, el bulbo raquídeo y la médula espinal. [[K5 s. 331]]',
    gorunumler: [{ ad: 'Corte sagital', resim: '../img/anatomi/08-inhibisyon.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 487, y: 186, ad: 'Sustancia gris periacueductal', metin: 'La SGPA es rica en endorfinas y en receptores opioides. [[K5 s. 330]]' },
        { x: 352, y: 578, ad: 'Puente', metin: 'Las proyecciones inhibidoras originadas en la SGPA pueden llegar al asta dorsal a través del puente. [[K5 s. 331]]' },
        { x: 467, y: 911, ad: 'Bulbo raquídeo', metin: 'La vía que hace relevo en el núcleo magno del rafe desciende por el funículo dorsolateral. [[K5 s. 331]]' },
        { x: 493, y: 1360, ad: 'Médula espinal', metin: 'Las vías que descienden desde el tronco encefálico terminan en el asta dorsal, sobre todo en las láminas I, IIo y V. [[K5 s. 331]]' },
      ] }],
  });
})();
