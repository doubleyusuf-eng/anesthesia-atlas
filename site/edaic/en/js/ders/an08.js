(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an08_deri = el => SEKIL.cizim(el, {
    baslik: 'Free nerve endings in the skin', giris: 'Select the fine superficial branches and follow the axon deeper. [[K5 s. 324–325]]',
    gorunumler: [{ ad: 'Skin section', resim: '../img/anatomi/08-deri.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 453, y: 140, ad: 'Free endings', metin: 'Peripheral axons lose their sheaths near their endings and branch. [[K5 s. 324]]' },
        { x: 405, y: 487, ad: 'Primary afferent axon', metin: 'A noxious mechanical, chemical or thermal stimulus can initiate electrical activity in the afferent. [[K5 s. 323–324]]' },
        { x: 654, y: 898, ad: 'Subcutaneous tissue', metin: 'Nociceptive free endings are found in the subcutaneous tissue as well as in the skin. [[K5 s. 324–325]]' },
      ] }],
  });

  VIZ.an08_vissera = el => SEKIL.cizim(el, {
    baslik: 'Appendix in the right lower abdomen', giris: 'Find the appendix and consider where the patient would report feeling pain when the parietal peritoneum is involved. [[K5 s. 326]]',
    gorunumler: [{ ad: 'Right lower abdomen', resim: '../img/anatomi/08-vissera.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 568, y: 839, ad: 'Appendix', metin: 'Although the visceral stimulus initially originates here, the patient may feel poorly localised pain in the middle of the abdomen. [[K5 s. 326]]' },
        { x: 438, y: 540, ad: 'Hollow organ wall', metin: 'Distension, stretch and tearing in a hollow organ can produce visceral nociception. [[K5 s. 326]]' },
      ] }],
  });

  VIZ.an08_boynuz = el => SEKIL.cizim(el, {
    baslik: 'Grey and white matter of the spinal cord', giris: 'Move from the tip of the dorsal horn to the central canal and the ventral horn. [[K5 s. 327]]',
    gorunumler: [{ ad: 'Transverse section', resim: '../img/anatomi/08-boynuz.webp', en: 1024, boy: 735,
      noktalar: [
        { x: 324, y: 207, ad: 'Dorsal horn', metin: 'The dorsal grey matter contains laminae I–VI, with the marginal layer at the surface and the substantia gelatinosa immediately deep to it. [[K5 s. 327]]' },
        { x: 407, y: 159, ad: 'Dorsal column', metin: 'Most thick A fibres run in the dorsal column, more medially than the thin fibres. [[K5 s. 326–327]]' },
        { x: 512, y: 383, ad: 'Central canal', metin: 'The cell group around the canal is lamina X. [[K5 s. 327]]' },
        { x: 720, y: 478, ad: 'Ventral horn', metin: 'In the classification used in the book, laminae VII–IX form the ventral horn. [[K5 s. 327]]' },
      ] }],
  });

  VIZ.an08_yol = el => SEKIL.cizim(el, {
    baslik: 'Stages of the spinothalamic pathway', giris: 'Follow the decussation of the second-order neuron in the first view, and the relay from the thalamus to the cortex in the second. [[K5 s. 328]]',
    gorunumler: [
      { ad: 'Spinal decussation', resim: '../img/anatomi/08-boynuz.webp', en: 1024, boy: 735,
        noktalar: [
          { x: 350, y: 280, ad: 'Side of origin', metin: 'Neurons projecting to the ventrobasal and posterior thalamus are concentrated especially in laminae I and V of the dorsal horn. [[K5 s. 328]]' },
          { x: 512, y: 418, ad: 'Ventral white commissure', metin: 'The axon crosses through this commissure within one or two segments. [[K5 s. 328]]' },
          { x: 871, y: 539, ad: 'Contralateral anterolateral white matter', metin: 'After crossing, the fibre ascends in the lateral spinothalamic tract. [[K5 s. 328]]' },
        ] },
      { ad: 'Thalamic relay', resim: '../img/anatomi/08-yol.webp', en: 1024, boy: 820,
        noktalar: [
          { x: 573, y: 424, ad: 'Thalamus', metin: 'In the ventroposterolateral nucleus and the medial posterior thalamus, axons from laminae I and V synapse with neurons that project to the cortex. [[K5 s. 328]]' },
          { x: 672, y: 45, ad: 'Cerebral cortex', metin: 'Connections of the lateral system with the somatosensory cortex appear to contribute to discriminating the location and magnitude of the stimulus. [[K5 s. 329]]' },
        ] },
    ],
  });

  VIZ.an08_matriks = el => SEKIL.cizim(el, {
    baslik: 'Structures of the pain matrix seen in medial view', giris: 'Select the anterior cingulate cortex and the thalamus. [[K5 s. 329]]',
    gorunumler: [{ ad: 'Medial surface', resim: '../img/anatomi/08-matriks.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 313, y: 181, ad: 'Anterior cingulate cortex', metin: 'This region, which is activated in pain and in sympathetic stimulation, contains many μ-opioid receptors. [[K5 s. 333]]' },
        { x: 506, y: 290, ad: 'Thalamus', metin: 'During a painful stimulus, thalamic projections are distributed to many interacting regions. [[K5 s. 329]]' },
      ] }],
  });

  VIZ.an08_inhibisyon = el => SEKIL.cizim(el, {
    baslik: 'Brainstem levels of descending control', giris: 'Starting from the PAG, select the pons, the medulla and the spinal cord. [[K5 s. 331]]',
    gorunumler: [{ ad: 'Sagittal section', resim: '../img/anatomi/08-inhibisyon.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 451, y: 189, ad: 'Periaqueductal grey matter', metin: 'The PAG is rich in endorphins and opioid receptors. [[K5 s. 330]]' },
        { x: 352, y: 578, ad: 'Pons', metin: 'Inhibitory projections originating from the PAG can reach the dorsal horn via the pons. [[K5 s. 331]]' },
        { x: 467, y: 911, ad: 'Medulla oblongata', metin: 'The pathway that relays in the nucleus raphe magnus descends in the dorsolateral funiculus. [[K5 s. 331]]' },
        { x: 493, y: 1360, ad: 'Spinal cord', metin: 'Descending pathways from the brainstem terminate in the dorsal horn, especially in laminae I, IIo and V. [[K5 s. 331]]' },
      ] }],
  });
})();
