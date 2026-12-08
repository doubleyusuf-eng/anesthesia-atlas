(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an07b_kemik = (el) => SEKIL.cizim(el, {
    baslik: 'Front view of the right orbit', giris: 'Find the two fissures that together form a V lateral to the optic foramen. [[K5 s. 304]]',
    gorunumler: [{ ad: 'Front view of the right orbit', resim: '../img/anatomi/07b-kemik.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 531, y: 256, ad: 'Optic foramen', metin: 'The optic nerve and ophthalmic artery pass through this opening at the orbital apex. [[K5 s. 304–305]]' },
        { x: 386, y: 271, ad: 'Superior orbital fissure', metin: 'The upper limb, between the lesser and greater wings of the sphenoid. [[K5 s. 304]]' },
        { x: 341, y: 390, ad: 'Inferior orbital fissure', metin: 'The lower limb, between the greater wing and the orbital surface of the maxilla. [[K5 s. 304]]' },
        { x: 484, y: 576, ad: 'Infraorbital foramen', metin: 'The exit of the canal in the maxilla onto the anterior surface. [[K5 s. 304]]' },
        { x: 653, y: 273, ad: 'Medial wall', metin: 'The lacrimal bone and the thin orbital plate of the ethmoid are the main components of this wall. [[K5 s. 304]]' },
        { x: 384, y: 452, ad: 'Infraorbital groove', metin: 'The infraorbital vessels and nerves pass from this groove in the maxilla into the canal. [[K5 s. 304]]' },
      ],
    }],
  });

  VIZ.an07b_apeks = (el) => SEKIL.cizim(el, {
    baslik: 'Apex of the right orbit and tendinous ring',
    giris: 'The same tendinous ring surrounds the optic canal and the medial end of the superior orbital fissure. [[K5 s. 310]]',
    gorunumler: [{ ad: 'Front view of the apex', resim: '../img/anatomi/07b-apeks.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 319, y: 355, ad: 'Common tendinous ring', metin: 'The four recti arise from this ring and run forward. [[K5 s. 310]]' },
        { x: 558, y: 355, ad: 'Optic nerve', metin: 'It passes through the optic foramen together with the ophthalmic artery. [[K5 s. 305]]' },
        { x: 613, y: 355, ad: 'Ophthalmic artery', metin: 'It lies within the optic canal at the orbital apex. [[K5 s. 304–305]]' },
        { x: 424, y: 333, ad: 'Medial part of the fissure', metin: 'This end of the superior orbital fissure lies within the common origin of the recti. [[K5 s. 310]]' },
        { x: 256, y: 196, ad: 'Superior orbital fissure', metin: 'The opening lies between the lesser and greater wings of the sphenoid. [[K5 s. 304]]' },
      ],
    }],
  });

  VIZ.an07b_kure = (el) => SEKIL.cizim(el, {
    baslik: 'Section of the eyeball', giris: 'Find the cornea in front, then compare the media in front of and behind the lens. [[K5 s. 306–309]]',
    gorunumler: [{ ad: 'Section of the eyeball', resim: '../img/anatomi/07b-kure.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 119, y: 331, ad: 'Cornea', metin: 'The transparent anterior part of the fibrous coat. [[K5 s. 306]]' },
        { x: 183, y: 439, ad: 'Iris', metin: 'The radial and circular fibres of the iris alter the diameter of the pupil. [[K5 s. 307–308]]' },
        { x: 275, y: 343, ad: 'Lens', metin: 'The vitreous lies behind the biconvex lens, which sits behind the iris. [[K5 s. 308]]' },
        { x: 265, y: 521, ad: 'Ciliary body', metin: 'The ciliary processes are related to the suspensory ligament of the lens. [[K5 s. 307]]' },
        { x: 491, y: 356, ad: 'Vitreous', metin: 'The clear gel within the hyaloid membrane fills the posterior four fifths of the globe. [[K5 s. 309]]' },
        { x: 521, y: 21, ad: 'Sclera', metin: 'The outer opaque coat maintains the shape of the globe. [[K5 s. 306]]' },
        { x: 864, y: 329, ad: 'Optic nerve', metin: 'Posteriorly, the sclera is continuous with the dural sheath of the optic nerve. [[K5 s. 306]]' },
      ],
    }],
  });

  VIZ.an07b_fundus = (el) => SEKIL.cizim(el, {
    baslik: 'Right fundus', giris: 'To tell the macula from the disc, find where the vessels converge. [[K5 s. 308]]',
    gorunumler: [{ ad: 'Right fundus', resim: '../img/anatomi/07b-fundus.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 395, y: 341, ad: 'Macula and central fovea', metin: 'The fovea lies at the centre of the macula, which is responsible for central vision. [[K5 s. 308]]' },
        { x: 670, y: 335, ad: 'Optic disc', metin: 'The disc medial to the macula corresponds to the blind spot of the visual field. [[K5 s. 308]]' },
        { x: 610, y: 442, ad: 'Inferior vessel branches', metin: 'The inferior and superior branches of the central artery emerging from the disc divide into nasal and temporal branches. [[K5 s. 308]]' },
      ],
    }],
  });

  VIZ.an07b_kas = (el) => SEKIL.cizim(el, {
    baslik: 'Muscles in the right orbit', giris: 'Follow the superior oblique along the medial wall and find the pulley where its tendon changes direction. [[K5 s. 310]]',
    gorunumler: [{ ad: 'Muscles in the right orbit', resim: '../img/anatomi/07b-kas.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 491, y: 250, ad: 'Superior rectus', metin: 'Produces elevation, adduction and medial rotation. [[K5 s. 310]]' },
        { x: 279, y: 320, ad: 'Lateral rectus', metin: 'Supplied by cranial nerve VI, this muscle abducts the eye. [[K5 s. 310]]' },
        { x: 666, y: 335, ad: 'Medial rectus', metin: 'Supplied by cranial nerve III, the medial rectus adducts the eye. [[K5 s. 310]]' },
        { x: 708, y: 267, ad: 'Superior oblique', metin: 'Supplied by cranial nerve IV, this muscle arises above the ring. [[K5 s. 310]]' },
        { x: 740, y: 476, ad: 'Trochlea', metin: 'The tendon turns around this fibrous pulley on the medial side of the roof. [[K5 s. 310]]' },
      ],
    }],
  });

  VIZ.an07b_kapak = (el) => SEKIL.cizim(el, {
    baslik: 'Section of the upper lid', giris: 'Move from the lash line to the tarsal plate and the back of the lid. [[K5 s. 312]]',
    gorunumler: [{ ad: 'Section of the upper lid', resim: '../img/anatomi/07b-kapak.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 224, y: 540, ad: 'Eyelashes', metin: 'The lashes arise at the mucocutaneous junction. [[K5 s. 312]]' },
        { x: 286, y: 380, ad: 'Orbicularis oculi', metin: 'The orbicularis fibres lie deep to the loose connective tissue. [[K5 s. 312]]' },
        { x: 363, y: 395, ad: 'Tarsal glands', metin: 'The openings of the tarsal glands lie just behind the lashes. [[K5 s. 312]]' },
        { x: 442, y: 341, ad: 'Palpebral conjunctiva', metin: 'The mucosa lining the inside of the lid is thick and vascular here. [[K5 s. 312]]' },
        { x: 738, y: 115, ad: 'Levator aponeurosis', metin: 'Levator palpebrae superioris takes part in the movement of the upper lid. [[K5 s. 311–313]]' },
      ],
    }],
  });

  VIZ.an07b_gozyasi = (el) => SEKIL.cizim(el, {
    baslik: 'Lacrimal system of the right eye', giris: 'Locate the gland superolaterally and trace the drainage pathway medially. [[K5 s. 312–313]]',
    gorunumler: [{ ad: 'Lacrimal system of the right eye', resim: '../img/anatomi/07b-gozyasi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 243, y: 139, ad: 'Lacrimal gland', metin: 'The main lobe sits in the lacrimal fossa at the upper lateral part of the orbit. [[K5 s. 312]]' },
        { x: 630, y: 250, ad: 'Superior canaliculus', metin: 'Carries tears from the punctum in the upper lid to the sac. [[K5 s. 312–313]]' },
        { x: 651, y: 294, ad: 'Inferior canaliculus', metin: 'Starts at the papilla on the medial side of the lower lid and opens into the sac. [[K5 s. 312–313]]' },
        { x: 704, y: 269, ad: 'Lacrimal sac', metin: 'Receives the two canaliculi in the depression on the medial wall. [[K5 s. 313]]' },
        { x: 710, y: 442, ad: 'Nasolacrimal duct', metin: 'Descends from the sac towards the inferior meatus within its own bony canal. [[K5 s. 313]]' },
        { x: 791, y: 576, ad: 'Inferior meatus', metin: 'The outlet of the nasolacrimal duct is in the anterior part of the inferior meatus. [[K5 s. 313]]' },
      ],
    }],
  });

  VIZ.an07b_blok = (el) => SEKIL.cizim(el, {
    baslik: 'Target planes of orbital blocks', giris: 'Find the muscle cone behind the globe and compare the position of the three targets relative to the optic nerve. [[K5 s. 305–306]] [[K5 s. 313–314]]',
    gorunumler: [{ ad: 'Target planes of orbital blocks', resim: '../img/anatomi/07b-blok.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 508, y: 192, ad: 'Retrobulbar target', metin: 'The space containing fat inside the cone also contains the optic nerve and ophthalmic vessels. [[K5 s. 305–306]]' },
        { x: 450, y: 399, ad: 'Peribulbar target', metin: 'The fat between the inferior rectus and the orbital floor lies outside the cone. [[K5 s. 306]]' },
        { x: 369, y: 326, ad: 'Sub-Tenon target', metin: 'The target is beneath the thin fascia that follows the globe, and the anaesthetic spreads around the globe here. [[K5 s. 310]] [[K5 s. 313–314]]' },
        { x: 580, y: 239, ad: 'Optic nerve within its sheath', metin: 'Intraconal anaesthetic can spread along the sheath to the brainstem. [[K5 s. 314]]' },
        { x: 521, y: 333, ad: 'Inferior rectus', metin: 'The muscle is one of the boundaries separating the fat inside and outside the cone. [[K5 s. 305–306]]' },
      ],
    }],
  });

})();
