(() => {
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01a_taban = (el) => SEKIL.cizim(el, {
    baslik: 'Floor of the mouth with the tongue lifted',
    giris: 'Find the frenulum, then follow the fold backwards from the duct orifice beside it. [[K5 s. 3–4]]',
    gorunumler: [{ ad: 'From the front', resim: '../img/anatomi/01a-taban.webp', en: 1024, boy: 683, noktalar: [
      nokta(510, 326, 'Lingual frenulum', 'This midline fold attaches the underside of the tongue to the mucosa that extends across the floor of the mouth towards the mandible. [[K5 s. 3–4]]'),
      nokta(474, 452, 'Submandibular duct orifice', 'Wharton’s ducts open on either side of the frenulum, at the ends of the sublingual folds. [[K5 s. 3–4]]'),
      nokta(706, 406, 'Sublingual fold', 'It overlies the sublingual gland and extends backwards and outwards from the submandibular duct orifice. [[K5 s. 3]]'),
    ] }],
  });

  VIZ.an01a_agiz = (el) => SEKIL.cizim(el, {
    baslik: 'Soft palate seen from the mouth',
    giris: 'Find the uvula in the midline and, on either side, the folds that bound the tonsil. [[K5 s. 3–5]]',
    gorunumler: [{ ad: 'From the front', resim: '../img/anatomi/01a-agiz.webp', en: 1024, boy: 683, noktalar: [
      nokta(512, 293, 'Uvula', 'It hangs in the midline from the free edge of the soft palate. [[K5 s. 3–4]]'),
      nokta(275, 322, 'Palatoglossal arch', 'Palatoglossus in this anterior fold descends from the soft palate to the side of the tongue. [[K5 s. 4–5]]'),
      nokta(667, 321, 'Palatopharyngeal arch', 'Palatopharyngeus in the posterior fold connects the palate to the lateral wall of the pharynx. [[K5 s. 4–5]]'),
      nokta(716, 367, 'Palatine tonsil', 'Seen between the palatoglossal and palatopharyngeal arches. [[K5 s. 4]]'),
      nokta(569, 163, 'Soft palate', 'Its oral surface is covered by stratified squamous epithelium. [[K5 s. 3]]'),
    ] }],
  });

  VIZ.an01a_konka = (el) => SEKIL.cizim(el, {
    baslik: 'Right lateral nasal wall, medial view',
    giris: 'Looking backwards from the vestibule, find the passage beneath each concha. [[K5 s. 7–8]]',
    gorunumler: [{ ad: 'From the medial side', resim: '../img/anatomi/01a-konka.webp', en: 1024, boy: 577, noktalar: [
      nokta(96, 447, 'Vestibule', 'Hairs line the lower part of the widened area just behind the nostril. [[K5 s. 7]]'),
      nokta(729, 142, 'Superior concha', 'The short superior concha develops from the medial surface of the ethmoidal labyrinth. [[K5 s. 8]]'),
      nokta(580, 258, 'Middle concha', 'The middle concha, like the superior, belongs to the ethmoid bone. [[K5 s. 8]]'),
      nokta(490, 398, 'Inferior concha', 'Of the three conchae on the lateral wall, only the inferior concha is a separate bone. [[K5 s. 8]]'),
      nokta(655, 464, 'Inferior meatus', 'The nasolacrimal duct opens anteriorly into this passage between the inferior concha and the nasal floor. [[K5 s. 8–9]]'),
    ] }],
  });

  VIZ.an01a_antrum = (el) => SEKIL.cizim(el, {
    baslik: 'Maxillary sinus in coronal section',
    giris: 'Examine each antrum together with the tooth roots below it, the orbit above it and the nasal cavity medial to it. [[K5 s. 9–10]]',
    gorunumler: [{ ad: 'Coronal', resim: '../img/anatomi/01a-antrum.webp', en: 1024, boy: 683, noktalar: [
      nokta(213, 333, 'Maxillary antrum', 'This cavity, occupying the body of the maxilla, is the largest of the paranasal sinuses. [[K5 s. 9]]'),
      nokta(793, 211, 'Roof of the antrum', 'This layer next to the orbit is the orbital plate of the maxilla and carries the infraorbital canal. [[K5 s. 9]]'),
      nokta(210, 524, 'Molar roots', 'Molar roots may cause the sinus floor to bulge, and one or more roots may even perforate it. [[K5 s. 9]]'),
      nokta(614, 117, 'Ethmoidal air cells', 'They lie in the upper lateral wall of the nasal cavity, medial to the orbital plate. [[K5 s. 10]]'),
      nokta(508, 337, 'Nasal septum', 'It separates the two nasal cavities from each other. [[K5 s. 7]]'),
      nokta(565, 467, 'Hard palate', 'The bones of the nasal floor also form the hard palate in the roof of the mouth. [[K5 s. 3]] [[K5 s. 7]]'),
    ] }],
  });

  VIZ.an01a_drenaj = (el) => SEKIL.cizim(el, {
    baslik: 'Drainage openings on the right lateral nasal wall',
    giris: 'The front is on the left. The conchae have been partly removed. In the middle meatus, find the bulla first and then the hiatus semilunaris along its lower edge. [[K5 s. 8–9]]',
    gorunumler: [{ ad: 'Dissection from the medial side', resim: '../img/anatomi/01a-drenaj.webp', en: 1024, boy: 683, noktalar: [
      nokta(725, 177, 'Spheno-ethmoidal recess', 'The sphenoid sinus opens into this recess behind and above the superior concha. [[K5 s. 8]]'),
      nokta(652, 284, 'Superior meatus', 'The posterior ethmoidal cells drain through the openings seen beneath the short superior concha. [[K5 s. 8–9]]'),
      nokta(414, 291, 'Bulla ethmoidalis', 'The middle ethmoidal cells form this swelling on the lateral wall of the middle meatus and open onto its surface. [[K5 s. 8]]'),
      nokta(501, 358, 'Maxillary sinus ostium', 'The ostium of the antrum opens into the hiatus semilunaris running below the bulla. [[K5 s. 8–9]]'),
      nokta(304, 244, 'Infundibulum', 'This part of the hiatus semilunaris curves forwards in front of the bulla ethmoidalis. The anterior ethmoidal cells drain into it. [[K5 s. 8]]'),
      nokta(273, 104, 'Frontal sinus', 'The frontonasal duct opens into the infundibulum in about 50% of cases and, in the rest, directly into the anterior end of the middle meatus. [[K5 s. 8–9]]'),
      nokta(233, 517, 'Nasolacrimal duct orifice', 'Tears drain through this opening at the anterior end of the inferior meatus. [[K5 s. 9]]'),
    ] }],
  });

  VIZ.an01a_damar = (el) => SEKIL.cizim(el, {
    baslik: 'Arteries and veins of the nasal septum',
    giris: 'Find the arteries on the upper part of the septum, the anastomosis just inside the vestibule and the veins crossing the roof. [[K5 s. 10–11]]',
    gorunumler: [{ ad: 'Side view of the septum', resim: '../img/anatomi/01a-septum.webp', en: 1024, boy: 683, noktalar: [
      nokta(471, 159, 'Ethmoidal arteries', 'The anterior and posterior ethmoidal arteries supply the upper part of the nasal cavity. These vessels are branches of the ophthalmic artery, which arises from the internal carotid. [[K5 s. 10–11]]'),
      nokta(191, 454, 'Little’s area', 'The sphenopalatine branch of the maxillary artery supplies the lower part. On the anteroinferior septum just inside the vestibule it anastomoses with the septal branch from the superior labial branch of the facial artery. [[K5 s. 11]]'),
      nokta(456, 319, 'Submucosal venous plexus', 'The plexus drains into the sphenopalatine, facial and ophthalmic veins. Through the ophthalmic veins it connects with the cavernous sinus. [[K5 s. 11]]'),
      nokta(529, 108, 'Vein crossing the cribriform plate', 'Small nasal veins pass through the cribriform plate to reach veins on the inferior surface of the orbital lobe of the brain. [[K5 s. 11]]'),
    ] }],
  });

  VIZ.an01a_yol = (el) => SEKIL.cizim(el, {
    baslik: 'Passage from the nasal cavity to the nasopharynx',
    giris: 'In the lateral section the front is on the left and the back on the right. Find where the air passes, then follow the blue tube from the nasal floor to the nasopharynx. [[K5 s. 13–14]]',
    gorunumler: [{ ad: 'Lateral section', resim: '../img/anatomi/01a-pasaj.webp', en: 1024, boy: 683, noktalar: [
      nokta(640, 153, 'Inspired air', 'Air does not follow the inferior meatus directly. It curves towards the upper parts of the nasal cavity and reaches the nasopharynx. [[K5 s. 13]]'),
      nokta(414, 357, 'Tube on the nasal floor', 'The nasal tube passes directly backwards along the nasal floor, beneath the inferior concha. [[K5 s. 14]]'),
      nokta(870, 505, 'Turn in the nasopharynx', 'The tube must curve forwards as it passes through the nasopharynx. [[K5 s. 14]]'),
    ] }],
  });
})();
