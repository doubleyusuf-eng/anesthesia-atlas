(() => {
  'use strict';

  VIZ.an06a_taban = (el) => SEKIL.cizim(el, {
    baslik: 'Inferior view of the base of the brain',
    giris: 'Find the basilar artery in the midline, then look for the nerve roots on either side. [[K5 s. 246]]',
    gorunumler: [{
      ad: 'Inferior view of the base of the brain', resim: '../img/anatomi/06a-taban.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 457, y: 120, ad: 'Olfactory bulb', metin: 'Receptor fibres that cross the cribriform plate reach the mitral cells in the bulb. [[K5 s. 248]]' },
        { x: 571, y: 248, ad: 'Olfactory tract', metin: 'Mitral cell axons run backwards within the tract. [[K5 s. 248]]' },
        { x: 510, y: 397, ad: 'Optic chiasma', metin: 'Fibres from the medial halves of the retinae cross here. [[K5 s. 250]]' },
        { x: 515, y: 602, ad: 'Basilar artery', metin: 'One of the vessels used to follow the relations between arteries and nerve roots at the base of the brain. [[K5 s. 246]]' },
        { x: 565, y: 885, ad: 'Vertebral artery', metin: 'In the K5 view of the base of the brain, the vertebral arteries are shown together with the basilar artery. [[K5 s. 246]]' },
        { x: 365, y: 620, ad: 'Root of nerve V', metin: 'The somatic sensory column relates to facial sensation, and the motor nucleus of V relates to the muscles of the first arch. [[K5 s. 245–247]]' },
      ],
    }],
  });

  VIZ.an06a_lamina = (el) => SEKIL.cizim(el, {
    baslik: 'Transverse section of the primitive hindbrain',
    giris: 'In the section, find the groove on the inner surface as you pass from the dorsal sensory area to the ventral motor area. [[K5 s. 245–247]]',
    gorunumler: [{
      ad: 'Transverse section of the primitive hindbrain', resim: '../img/anatomi/06a-lamina.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 328, y: 251, ad: 'Alar lamina', metin: 'The dorsal cell group of the tube receives afferent fibres and gives rise to four sensory columns. [[K5 s. 245–247]]' },
        { x: 356, y: 470, ad: 'Sulcus limitans', metin: 'The groove on the luminal surface is the boundary between the afferent area of the alar lamina and the efferent area of the basal lamina. [[K5 s. 245]]' },
        { x: 682, y: 673, ad: 'Basal lamina', metin: 'The ventral cell group forms the somatic, branchial and general visceral efferent columns. [[K5 s. 245–247]]' },
      ],
    }],
  });

  VIZ.an06a_koku = (el) => SEKIL.cizim(el, {
    baslik: 'Lateral section of the roof of the nose',
    giris: 'Start at the roof of the nose and follow the bundles through the cribriform plate to the bulb. [[K5 s. 248]]',
    gorunumler: [{
      ad: 'Lateral section of the roof of the nose', resim: '../img/anatomi/06a-koku.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 401, y: 172, ad: 'Olfactory bulb', metin: 'The dendrites of the mitral cells synapse here with fibres arriving from the mucosa. [[K5 s. 248]]' },
        { x: 805, y: 185, ad: 'Olfactory tract', metin: 'Mitral cell axons leaving the bulb run towards the uncus and the region of the anterior perforated space. [[K5 s. 248]]' },
        { x: 557, y: 211, ad: 'Cribriform plate', metin: 'The perforated plate of the ethmoid bone is where the nerve bundles pass into the skull. [[K5 s. 248]]' },
        { x: 379, y: 264, ad: 'Olfactory nerve bundles', metin: 'The processes of the receptors in the superior concha and upper part of the septum are gathered into about 20 small bundles. [[K5 s. 248]]' },
      ],
    }],
  });

  VIZ.an06a_retina = (el) => SEKIL.cizim(el, {
    baslik: 'Section of the retina from vitreous to choroid',
    giris: 'Move from the ganglion cell to the bipolar cell and on to the receptors. [[K5 s. 249]]',
    gorunumler: [{
      ad: 'Section of the retina from vitreous to choroid', resim: '../img/anatomi/06a-retina.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 276, y: 109, ad: 'Ganglion cell', metin: 'Ganglion cell axons converge at the optic disc and leave the eye. [[K5 s. 249]]' },
        { x: 522, y: 215, ad: 'Bipolar cells', metin: 'The middle layer of cells lies between the receptors and the ganglion cells. [[K5 s. 249]]' },
        { x: 605, y: 344, ad: 'Rods and cones', metin: 'The receptor layer that receives light lies next to the pigment cells. [[K5 s. 249]]' },
        { x: 778, y: 402, ad: 'Pigment cells', metin: 'In the retinal section they lie between the photoreceptors and the choroid. [[K5 s. 249]]' },
        { x: 301, y: 466, ad: 'Choroid', metin: 'The choroid is seen outside the pigment cells. [[K5 s. 249]]' },
      ],
    }],
  });

  VIZ.an06a_kiazma = (el) => SEKIL.cizim(el, {
    baslik: 'Superior view of the visual pathway',
    giris: 'Find where the two optic nerves join and follow one tract backwards. [[K5 s. 250]]',
    gorunumler: [{
      ad: 'Superior view of the visual pathway', resim: '../img/anatomi/06a-kiazma.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 335, y: 442, ad: 'Optic nerve', metin: 'The nerve runs backwards and medially from the eye and first reaches the optic foramen. [[K5 s. 250]]' },
        { x: 510, y: 651, ad: 'Optic chiasma', metin: 'Fibres carrying information from the temporal visual field of each eye cross here. [[K5 s. 250]]' },
        { x: 654, y: 776, ad: 'Optic tract', metin: 'It carries the lateral retinal fibres of the same side and the medial retinal fibres that have crossed from the opposite side. [[K5 s. 250]]' },
      ],
    }],
  });

  VIZ.an06a_okulomotor = (el) => SEKIL.cizim(el, {
    baslik: 'Lateral view of the brainstem',
    giris: 'Use the two dorsal elevations to compare the levels of the nuclei of III and IV. [[K5 s. 251–253]]',
    gorunumler: [{
      ad: 'Lateral view of the brainstem', resim: '../img/anatomi/06a-okulomotor.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 731, y: 153, ad: 'Superior colliculus', metin: 'At this level the somatic nucleus of III and the Edinger–Westphal nucleus lie in the floor of the aqueduct. [[K5 s. 251]]' },
        { x: 739, y: 279, ad: 'Inferior colliculus', metin: 'At this level lies the nucleus of IV; the fibres emerge at the surface just behind the colliculus. [[K5 s. 253]]' },
        { x: 364, y: 602, ad: 'Pons', metin: 'The region where the pontine flexure forms corresponds to the developing pons. [[K5 s. 245]]' },
        { x: 552, y: 1134, ad: 'Medulla oblongata', metin: 'The nucleus of the tractus solitarius lies in the central grey matter of the medulla. [[K5 s. 246]]' },
      ],
    }],
  });

  VIZ.an06a_kavernoz = (el) => SEKIL.cizim(el, {
    baslik: 'Anterior view of the apex of the orbit',
    giris: 'Distinguish the round optic foramen from the elongated fissure, then follow the margin of the ring. [[K5 s. 250]]',
    gorunumler: [{
      ad: 'Anterior view of the apex of the orbit', resim: '../img/anatomi/06a-kavernoz.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 562, y: 280, ad: 'Optic foramen', metin: 'The optic nerve and ophthalmic artery use this passage; the nerve lies superomedial to the artery. [[K5 s. 250]]' },
        { x: 366, y: 297, ad: 'Superior orbital fissure', metin: 'IV enters the orbit lateral to the ring, whereas the superior and inferior branches of III enter through the ring. [[K5 s. 252–254]]' },
        { x: 508, y: 329, ad: 'Common tendinous ring', metin: 'The rectus muscles arise from this ring at the apex of the orbit. [[K5 s. 250]]' },
      ],
    }],
  });

  VIZ.an06a_troklear = (el) => SEKIL.cizim(el, {
    baslik: 'Superior view of the right orbit',
    giris: 'Compare the superior oblique muscle with the superior rectus, which receives fibres from the superior branch of III. [[K5 s. 252–254]]',
    gorunumler: [{
      ad: 'Superior view of the right orbit', resim: '../img/anatomi/06a-troklear.webp', en: 1024, boy: 1074,
      noktalar: [
        { x: 663, y: 481, ad: 'Superior oblique', metin: 'The trochlear nerve crosses medially over the optic nerve and enters this muscle. [[K5 s. 253–254]]' },
        { x: 491, y: 442, ad: 'Superior rectus', metin: 'Motor fibres reach the superior rectus through the superior branch of the oculomotor nerve. [[K5 s. 252]]' },
        { x: 324, y: 331, ad: 'Eyeball', metin: 'When III is completely divided, the superior oblique and lateral rectus, whose action persists, turn the eyeball outwards. [[K5 s. 253]]' },
      ],
    }],
  });
})();
