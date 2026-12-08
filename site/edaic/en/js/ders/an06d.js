(function () {
  'use strict';
  const VIZ = window.VIZ;

  function gorunum(dosya, boy, ad, noktalar, kirp) {
    return { ad, resim: '../img/anatomi/06d-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  VIZ.an06d_orbita = el => SEKIL.cizim(el, {
    baslik: 'Two anatomical relations of the abducent nerve',
    giris: 'Identify VI where it enters the deep surface of the muscle in the orbit and where it lies lateral to the carotid artery in the cavernous sinus. [[K5 s. 275]]',
    gorunumler: [
      gorunum('orbita', 437, 'Orbit', [
        { x: 332, y: 216, ad: 'Lateral rectus', metin: 'It is the only muscle supplied by the abducent nerve. [[K5 s. 275]]' },
        { x: 671, y: 211, ad: 'Abducent', metin: 'When the muscle is lifted, the point where the nerve enters its deep surface is seen. [[K5 s. 275]]' },
        { x: 172, y: 164, ad: 'Eyeball', metin: 'With a VI lesion this eye cannot turn outwards. [[K5 s. 275]]' }
      ]),
      gorunum('kavernoz', 683, 'Cavernous sinus', [
        { x: 467, y: 302, ad: 'Internal carotid artery', metin: 'VI runs lateral to the artery. [[K5 s. 275]]' },
        { x: 675, y: 316, ad: 'Abducent', metin: 'Within the sinus, VI lies between the carotid and the nerves in the lateral wall. [[K5 s. 275]]' },
        { x: 861, y: 167, ad: 'Oculomotor nerve', metin: 'VI lies medial to III. [[K5 s. 275]]' },
        { x: 851, y: 249, ad: 'Trochlear nerve', metin: 'VI is also medial to IV. [[K5 s. 275]]' },
        { x: 842, y: 348, ad: 'Branch of the trigeminal nerve', metin: 'VI runs medial to the trigeminal branches in the lateral wall of the sinus. [[K5 s. 275]]' }
      ])
    ]
  });

  VIZ.an06d_pons = el => SEKIL.cizim(el, {
    baslik: 'Surface and section of the facial colliculus',
    giris: 'Match the surface bulge with the VII fibres looping around the VI nucleus on the transverse section. [[K5 s. 275–276]]',
    gorunumler: [
      gorunum('pons', 1536, 'Floor of the ventricle', [
        { x: 488, y: 522, ad: 'Floor of the fourth ventricle', metin: 'The abducent nucleus lies just deep to the floor. [[K5 s. 275]]' },
        { x: 572, y: 651, ad: 'Facial colliculus', metin: 'The loop of facial motor fibres over the VI nucleus forms this bulge. [[K5 s. 276]]' }
      ], [250, 325, 525, 690]),
      gorunum('pons-kesit', 683, 'Transverse section', [
        { x: 223, y: 296, ad: 'VII motor nucleus', metin: 'Its motor fibres pass from here towards the VI nucleus. [[K5 s. 276]]' },
        { x: 414, y: 199, ad: 'VI nucleus', metin: 'It lies just deep to the floor of the fourth ventricle. [[K5 s. 275]]' },
        { x: 388, y: 154, ad: 'Internal genu of VII', metin: 'The yellow fibre looping over the VI nucleus forms the facial colliculus on the floor. [[K5 s. 276]]' },
        { x: 440, y: 395, ad: 'VI fibres', metin: 'The pale fibres cross the pontine tegmentum and emerge at the junction of the pons and medulla. [[K5 s. 275]]' },
        { x: 189, y: 472, ad: 'VII motor fibres', metin: 'After the genu they turn forwards and downwards and leave at the lower border of the pons. [[K5 s. 276]]' }
      ])
    ]
  });

  VIZ.an06d_temporal = el => SEKIL.cizim(el, {
    baslik: 'Facial canal and bony exit',
    giris: 'Move from the exit on the bony surface to the descending trunk and its branches within the canal. [[K5 s. 276–277]]',
    gorunumler: [
      gorunum('temporal', 683, 'Bony surface', [
        { x: 488, y: 377, ad: 'Stylomastoid foramen', metin: 'VII leaves the temporal bone here. [[K5 s. 276–277]]' },
        { x: 416, y: 459, ad: 'Styloid process', metin: 'The main trunk passes lateral to this process. [[K5 s. 277]]' },
        { x: 639, y: 506, ad: 'Mastoid process', metin: 'The posterior auricular nerve turns backwards over the mastoid. [[K5 s. 277]]' },
        { x: 858, y: 254, ad: 'Bony external auditory meatus', metin: 'The main trunk can be found surgically in the interval between this meatus and the mastoid process. [[K5 s. 277]]' }
      ]),
      gorunum('fasiyal-kanal', 683, 'Course within the canal', [
        { x: 351, y: 120, ad: 'Genu and geniculate ganglion', metin: 'Here VII turns sharply backwards. [[K5 s. 276]]' },
        { x: 204, y: 132, ad: 'Greater petrosal nerve', metin: 'The branch leaving at the genu carries secretomotor fibres to the lacrimal gland. [[K5 s. 276]]' },
        { x: 729, y: 357, ad: 'Descending facial nerve', metin: 'The trunk descends within the posterior wall of the tympanic cavity. [[K5 s. 276]]' },
        { x: 453, y: 350, ad: 'Chorda tympani', metin: 'It leaves the main trunk close to the exit and crosses the middle ear from behind forwards. [[K5 s. 276]]' },
        { x: 717, y: 635, ad: 'Exit through the stylomastoid foramen', metin: 'The main trunk leaving the bone carries motor fibres only. [[K5 s. 277]]' }
      ])
    ]
  });

  VIZ.an06d_parotis = el => SEKIL.cizim(el, {
    baslik: 'Facial nerve branches in the parotid and the vessels deep to them',
    giris: 'After following the facial branches, find the vein and artery deep to the nerve on the horizontal section. [[K5 s. 277–279]]',
    gorunumler: [
      gorunum('parotis', 936, 'Terminal branches', [
        { x: 705, y: 405, ad: 'Parotid gland', metin: 'During development the glandular tissue grows between the two divisions of the nerve and surrounds its branches. [[K5 s. 277]]' },
        { x: 510, y: 287, ad: 'Temporal branches', metin: 'They cross the zygomatic arch to reach the auricular muscles, the frontal belly of occipitofrontalis and orbicularis oculi. [[K5 s. 278]]' },
        { x: 405, y: 346, ad: 'Zygomatic branches', metin: 'They pass over the zygomatic bone to orbicularis oculi. [[K5 s. 278]]' },
        { x: 463, y: 514, ad: 'Buccal branches', metin: 'They run horizontally forwards to supply buccinator and the lip muscles. [[K5 s. 278]]' },
        { x: 412, y: 688, ad: 'Mandibular branch', metin: 'It passes forwards over the mandible to the muscles of the lower lip and chin. [[K5 s. 278]]' },
        { x: 580, y: 726, ad: 'Cervical branch', metin: 'It passes downwards and forwards in the neck to supply platysma. [[K5 s. 278]]' }
      ]),
      gorunum('parotis-kesit', 936, 'Horizontal section', [
        { x: 563, y: 632, ad: 'Facial nerve', metin: 'The yellow nerve is superficial to the vein and artery within the gland. [[K5 s. 278–279]]' },
        { x: 430, y: 623, ad: 'Retromandibular vein', metin: 'The blue vein lies deep to the facial branches. [[K5 s. 278–279]]' },
        { x: 261, y: 597, ad: 'External carotid artery', metin: 'The red artery is the other vessel deep to the facial nerve. [[K5 s. 278–279]]' },
        { x: 443, y: 204, ad: 'Mandible', metin: 'The bone section is seen anterior to the parotid. [[K5 s. 279]]' },
        { x: 709, y: 192, ad: 'Masseter', metin: 'The muscle lateral to the mandible serves as a landmark in this section. [[K5 s. 279]]' }
      ])
    ]
  });

  VIZ.an06d_yuz = el => SEKIL.cizim(el, {
    baslik: 'Upper and lower face in facial paralysis',
    giris: 'In both views, the patient’s left is on the right of the image. Compare the views: in which are the forehead lines preserved despite the drooping corner of the mouth? [[K5 s. 276–279]]',
    gorunumler: [
      gorunum('yuz', 1121, 'Nuclear / infranuclear', [
        { x: 650, y: 321, ad: 'Left upper face', metin: 'Additional involvement of the upper face is consistent with a nuclear or infranuclear lesion. [[K5 s. 278–279]]' },
        { x: 610, y: 820, ad: 'Left lower face', metin: 'In complete facial paralysis the lower facial muscles on the same side are also affected. [[K5 s. 278]]' }
      ]),
      gorunum('ust-yuz', 1074, 'Supranuclear', [
        { x: 668, y: 156, ad: 'Preserved movement of the left forehead', metin: 'The upper face receives input from both hemispheres, so forehead movement is preserved on both sides. [[K5 s. 276–279]]' },
        { x: 648, y: 785, ad: 'Left corner of the mouth', metin: 'Left lower facial weakness on voluntary smiling is consistent with involvement of the right corticobulbar pathway. [[K5 s. 276–279]]' },
        { x: 336, y: 718, ad: 'Right corner of the mouth', metin: 'The right lower face is intact; a supranuclear lesion affects the contralateral lower face. [[K5 s. 276–279]]' }
      ])
    ]
  });

  VIZ.an06d_labirent = el => SEKIL.cizim(el, {
    baslik: 'Peripheral and central connections of the vestibulocochlear nerve',
    giris: 'Identify the two branches in the inner ear. In the central view, trace the main crossed projection of the cochlear fibres and the pathway to the cortex. [[K5 s. 279–281]]',
    gorunumler: [
      gorunum('labirent', 683, 'Inner ear', [
        { x: 622, y: 524, ad: 'Cochlea', metin: 'Cochlear fibres are the central processes of bipolar spiral ganglion cells. [[K5 s. 280]]' },
        { x: 758, y: 392, ad: 'Cochlear division', metin: 'Hearing loss from a lesion of this division may be accompanied by tinnitus. [[K5 s. 281]]' },
        { x: 698, y: 333, ad: 'Vestibular division', metin: 'It carries balance information to the vestibular nuclei in the medulla. [[K5 s. 281]]' },
        { x: 465, y: 338, ad: 'Vestibular labyrinth', metin: 'A lesion here or in the vestibulocerebellar pathway causes vertigo, ataxia and nystagmus. [[K5 s. 281]]' }
      ]),
      gorunum('isitme-yolu', 683, 'Central auditory pathway', [
        { x: 349, y: 578, ad: 'Entry of the cochlear fibres', metin: 'The fibres reach the dorsal and ventral cochlear nuclei on the lateral side of the medulla. [[K5 s. 280]]' },
        { x: 484, y: 554, ad: 'Trapezoid body', metin: 'Fibres from the ventral cochlear nucleus cross to the opposite side in the ventral part of the pons. [[K5 s. 280]]' },
        { x: 583, y: 450, ad: 'Lateral lemniscus', metin: 'The auditory fibres ascend to the inferior colliculus or the medial geniculate body. [[K5 s. 280]]' },
        { x: 616, y: 277, ad: 'Medial geniculate body', metin: 'Fibres leaving from here join the auditory radiation. [[K5 s. 280–281]]' },
        { x: 795, y: 312, ad: 'Auditory radiation', metin: 'The fibres fan out laterally to reach the auditory cortex in the superior temporal gyrus. [[K5 s. 280–281]]' }
      ])
    ]
  });
})();
