(() => {
  'use strict';

  VIZ.an06c_kok = (el) => SEKIL.cizim(el, {
    baslik: 'Foramen ovale and the short V₃ trunk',
    giris: 'Find where the two roots passing through the foramen ovale unite. [[K5 s. 268]]',
    gorunumler: [{
      ad: 'Skull base', resim: '../img/anatomi/06c-kok.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 563, y: 155, ad: 'Foramen ovale', metin: 'The sensory and motor roots pass through this opening separately. [[K5 s. 268]]' },
        { x: 482, y: 384, ad: 'Common trunk', metin: 'The short trunk formed by the union of the roots lies deep to lateral pterygoid. [[K5 s. 268]]' },
        { x: 546, y: 370, ad: 'Otic ganglion', metin: 'The ganglion lies just below the foramen ovale, medial to the mandibular nerve. [[K5 s. 274]]' },
        { x: 365, y: 426, ad: 'Middle meningeal artery', metin: 'The artery runs just behind the short nerve trunk. [[K5 s. 268]]' },
        { x: 344, y: 551, ad: 'Anterior trunk', metin: 'The small trunk gives rise to one sensory branch and motor branches to the muscles of mastication. [[K5 s. 270]]' },
        { x: 584, y: 562, ad: 'Posterior trunk', metin: 'The larger trunk gives rise to the auriculotemporal, lingual and inferior alveolar nerves. [[K5 s. 270]]' },
      ],
    }],
  });

  VIZ.an06c_dallar = (el) => SEKIL.cizim(el, {
    baslik: 'Two separate nerves on the inner surface of the ramus', giris: 'Distinguish the nerve that runs forwards from the adjacent nerve that enters the bone. [[K5 s. 271–272]]',
    gorunumler: [{
      ad: 'Medial surface of the ramus', resim: '../img/anatomi/06c-dallar.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 593, y: 389, ad: 'Lingual nerve', metin: 'This branch passes to the floor of the mouth on the inner surface of the ramus, just below the roots of the last molar. [[K5 s. 271–272]]' },
        { x: 707, y: 251, ad: 'Inferior alveolar nerve', metin: 'It descends just behind the lingual nerve and enters the mandibular canal. [[K5 s. 272]]' },
        { x: 675, y: 350, ad: 'Lingula', metin: 'The sphenomandibular ligament attaches to the lingula just in front of the mandibular foramen. [[K5 s. 271]]' },
        { x: 463, y: 496, ad: 'Third molar', metin: 'The lingual nerve lies just below the level of the roots of this tooth, deep to the gum mucosa. [[K5 s. 271–272]]' },
      ],
    }],
  });

  VIZ.an06c_blok = (el) => SEKIL.cizim(el, {
    baslik: 'Two depths in the mandibular block',
    giris: 'Identify the notch, then find the pterygoid plate and the target in the deep view. [[K5 s. 269]]',
    gorunumler: [
      { ad: 'Surface landmark', resim: '../img/anatomi/06c-blok.webp', en: 1024, boy: 683, kirp: [3, 66, 504, 537],
        noktalar: [
          { x: 214, y: 336, ad: 'Zygomatic arch', metin: 'The entry point lies below the arch. [[K5 s. 269]]' },
          { x: 253, y: 394, ad: 'Coronoid notch', metin: 'Entry is at the midpoint of the notch. [[K5 s. 269]]' },
        ] },
      { ad: 'Deep target', resim: '../img/anatomi/06c-blok.webp', en: 1024, boy: 683, kirp: [517, 42, 502, 599],
        noktalar: [
          { x: 772, y: 385, ad: 'Lateral pterygoid plate', metin: 'On the first advance perpendicular to the skull base, the plate is reached at a depth of about 3.5–5.0 cm. [[K5 s. 269]]' },
          { x: 854, y: 281, ad: 'Nerve at the exit of the foramen ovale', metin: 'When the needle is withdrawn and redirected posterosuperiorly, it reaches this target behind the plate. [[K5 s. 269]]' },
        ] },
    ],
  });

  VIZ.an06c_kulak = (el) => SEKIL.cizim(el, {
    baslik: 'Vessel and nerve in front of the ear', giris: 'Move forwards from the tragus and find first the nerve, then the artery. [[K5 s. 271]]',
    gorunumler: [{
      ad: 'Lateral view', resim: '../img/anatomi/06c-kulak.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 670, y: 218, ad: 'Auriculotemporal nerve', metin: 'The nerve crosses the zygomatic arch in front of the ear and rises to the temple. [[K5 s. 271]]' },
        { x: 641, y: 95, ad: 'Superficial temporal artery', metin: 'The auriculotemporal nerve lies just behind the palpable pulse. [[K5 s. 271]]' },
        { x: 716, y: 287, ad: 'Tragus', metin: 'The auricular branches supply the skin of the tragus and the adjacent lateral surface of the helix. [[K5 s. 271]]' },
        { x: 557, y: 420, ad: 'Neck of the mandible', metin: 'The nerve emerges behind the neck just below the joint. [[K5 s. 271]]' },
        { x: 615, y: 505, ad: 'Parotid', metin: 'The parotid branch carries secretomotor, sympathetic and sensory fibres to the gland. [[K5 s. 271]]' },
      ],
    }],
  });

  VIZ.an06c_dil = (el) => SEKIL.cizim(el, {
    baslik: 'Lingual nerve below Wharton\'s duct', giris: 'Follow the yellow nerve from the floor of the mouth to the side of the tongue. [[K5 s. 272]]',
    gorunumler: [{
      ad: 'Floor of the mouth, lateral view', resim: '../img/anatomi/06c-dil.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 857, y: 285, ad: 'Lingual nerve', metin: 'The nerve runs forwards towards the side of the tongue. [[K5 s. 272]]' },
        { x: 521, y: 492, ad: 'Wharton\'s duct', metin: 'The lingual nerve loops around this submandibular duct. [[K5 s. 272]]' },
        { x: 560, y: 517, ad: 'Loop beneath the duct', metin: 'Running forwards, the nerve passes from the lateral to the medial side of the duct. [[K5 s. 272]]' },
        { x: 402, y: 314, ad: 'Branches to the tongue', metin: 'The terminal branches run just under the mucosa of the tongue. [[K5 s. 272]]' },
      ],
    }],
  });

  VIZ.an06c_alveol = (el) => SEKIL.cizim(el, {
    baslik: 'Mandibular canal and terminal branches', giris: 'Follow the nerve from the ramus towards the front teeth. [[K5 s. 272]]',
    gorunumler: [{
      ad: 'View of the opened canal', resim: '../img/anatomi/06c-alveol.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 830, y: 196, ad: 'Mandibular foramen', metin: 'The inferior alveolar nerve enters the canal on the medial surface of the ramus alongside its accompanying vessels. [[K5 s. 272–273]]' },
        { x: 523, y: 377, ad: 'Inferior alveolar nerve', metin: 'Within the canal, the nerve gives dental branches to each molar and premolar. [[K5 s. 272]]' },
        { x: 323, y: 413, ad: 'Mental branch', metin: 'The branch emerging from the mental foramen spreads to the chin and to the skin and mucosa of the lower lip. [[K5 s. 272]]' },
        { x: 171, y: 372, ad: 'Incisive branch', metin: 'The branch running forwards within the canal reaches the canine and incisor teeth. [[K5 s. 272]]' },
      ],
    }],
  });

  VIZ.an06c_agiz = (el) => SEKIL.cizim(el, {
    baslik: 'Intraoral landmarks for the inferior alveolar block', giris: 'Locate the occlusal surface of the last molar, then the anterior border of the ramus. [[K5 s. 273]]',
    gorunumler: [{
      ad: 'Mouth open, front view', resim: '../img/anatomi/06c-agiz.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 549, y: 415, ad: 'Third molar', metin: 'The entry point is about 1 cm above the occlusal surface of this tooth. [[K5 s. 273]]' },
        { x: 627, y: 367, ad: 'Anterior border of the ramus', metin: 'The entry point lies just medial to this bony edge. [[K5 s. 273]]' },
        { x: 490, y: 300, ad: 'Direction of the needle', metin: 'The syringe is held parallel to the body of the mandible and the occlusal surfaces. [[K5 s. 273]]' },
        { x: 702, y: 321, ad: 'Inferior alveolar nerve', metin: 'The target nerve lies lateral to the ligament and medial to the ramus. [[K5 s. 273]]' },
      ],
    }],
  });

  VIZ.an06c_bez = (el) => SEKIL.cizim(el, {
    baslik: 'Submandibular ganglion suspended from the lingual nerve', giris: 'Find first the thin yellow nerve, then the small ganglion on its underside. [[K5 s. 273]]',
    gorunumler: [{
      ad: 'From the medial side of the mandible', resim: '../img/anatomi/06c-bez.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 231, y: 246, ad: 'Lingual nerve', metin: 'The nerve crosses the superficial surface of hyoglossus. [[K5 s. 273]]' },
        { x: 354, y: 339, ad: 'Submandibular ganglion', metin: 'The ganglion hanging below the lingual nerve has parasympathetic, sympathetic and sensory connections. [[K5 s. 273]]' },
        { x: 319, y: 450, ad: 'Submandibular gland', metin: 'The secretomotor fibres originate from the superior salivary nucleus. [[K5 s. 273]]' },
        { x: 747, y: 401, ad: 'Sublingual gland', metin: 'Secretomotor fibres also reach this gland via the chorda tympani and the lingual nerve. [[K5 s. 273]]' },
      ],
    }],
  });
})();
