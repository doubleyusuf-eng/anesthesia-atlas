VERI.sorular = VERI.sorular || {};
VERI.sorular['an01a-1'] = {
  no: 1, kok: 'Mouth and palate', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 3–6]]',
  onermeler: [
    { t: 'The parotid duct opens beside the lingual frenulum.', d: false, n: 'The parotid papilla lies opposite the upper second molar, whereas the submandibular duct orifices lie on either side of the frenulum. [[K5 s. 3]]' },
    { t: 'The tensor palati tendon changes direction around the hamulus.', d: true, n: 'The tendon turns medially and joins the palatine aponeurosis. [[K5 s. 5]]' },
    { t: 'Levator palati receives its motor fibres from the mandibular nerve.', d: false, n: 'The muscle supplied by the mandibular nerve is tensor palati; fibres reach levator via the pharyngeal plexus. [[K5 s. 6]]' },
    { t: 'Passavant’s ridge forms at the level of C2.', d: true, n: 'The upper fibres of the superior constrictor form a transverse ridge on the posterior and lateral pharyngeal walls. [[K5 s. 6]]' },
    { t: 'A bifid uvula is a complete cleft palate.', d: false, n: 'A partial cleft may involve only the uvula. [[K5 s. 6]]' },
  ],
};
VERI.sorular['an01a-2'] = {
  no: 2, kok: 'Conchae and paranasal sinuses', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 8–10]]',
  onermeler: [
    { t: 'The inferior concha is an independent bone.', d: true, n: 'The superior and middle conchae develop from the ethmoidal labyrinth, whereas the inferior concha is a separate bone. [[K5 s. 8]]' },
    { t: 'The posterior ethmoidal cells open into the middle meatus.', d: false, n: 'The posterior group drains into the superior meatus and the middle group through openings on the surface of the bulla in the middle meatus. [[K5 s. 8]]' },
    { t: 'The maxillary ostium lies high on the medial wall of the sinus.', d: true, n: 'Because the opening is high, drainage of the antrum depends on ciliary movement. [[K5 s. 9–10]]' },
    { t: 'The nasolacrimal duct opens at the anterior end of the inferior meatus.', d: true, n: 'The nasolacrimal duct is the only structure that opens here, and tears drain through it. [[K5 s. 9]]' },
    { t: 'The size of the brow ridge shows the extent of the frontal sinus.', d: false, n: 'There is no relationship between the extent of the sinus and the size of the superciliary ridge. [[K5 s. 10]]' },
  ],
};
VERI.sorular['an01a-3'] = {
  no: 3, kok: 'Nasal sensation and airway', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 11–15]]',
  onermeler: [
    { t: 'The anterior ethmoidal nerve does not supply the outer surface of the nasal tip.', d: false, n: 'After leaving the nasal cavity it is called the external nasal nerve and carries sensation from both the inner and outer surfaces of the cartilaginous tip. [[K5 s. 12]]' },
    { t: 'Little’s area lies on the anteroinferior part of the septum.', d: true, n: 'This region, just inside the vestibule, is the source of about 90% of nosebleeds. [[K5 s. 11]]' },
    { t: 'The nasal passage may become blocked on the side of a cervical sympathetic block.', d: true, n: 'Loss of function of the sympathetic vasoconstrictor fibres may cause congestion on the same side. [[K5 s. 14]]' },
    { t: 'Tracheal intubation reduces the natural expiratory resistance.', d: true, n: 'The resistance of the upper airway, about 1–2 cmH₂O, is reduced by intubation. [[K5 s. 13]]' },
    { t: 'Hypertrophy at the posterior end of the inferior concha can make passage of a nasal tube difficult.', d: true, n: 'While following the floor, the tube may meet resistance at the hypertrophic posterior end. [[K5 s. 14]]' },
  ],
};

SAYFALAR['dersler/anatomi/01a'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 1 · Lesson 01a', baslik: 'Mouth, palate and nose',
  lede: 'When the tongue is lifted, the salivary ducts in the floor of the mouth are seen; when it is depressed, the palatine arches are seen. [[K5 s. 3–4]] In the nose, the conchae help to locate both the levels where the sinuses open and the route a nasal tube will take. [[K5 s. 8–9]] [[K5 s. 14]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="an01a-agiz"><span>01</span>Mouth</button>
<button type="button" data-scroll="an01a-damak"><span>02</span>Palate</button>
<button type="button" data-scroll="an01a-burun"><span>03</span>Nasal walls</button>
<button type="button" data-scroll="an01a-sinus"><span>04</span>Sinus drainage</button>
<button type="button" data-scroll="an01a-antrum"><span>05</span>Sinus relations</button>
<button type="button" data-scroll="an01a-duyu"><span>06</span>Vessels and sensation</button>
<button type="button" data-scroll="an01a-hava"><span>07</span>Air and tube</button>
<button type="button" data-scroll="an01a-p1"><span>08</span>Part I</button>
<button type="button" data-scroll="an01a-p2"><span>09</span>Part II</button>
<button type="button" data-scroll="an01a-ozet"><span>10</span>Summary</button>
</nav>
<section class="wrap blk ders-sec an01a-icerik" id="an01a-agiz">
<h2>Where should you look for each opening when examining the mouth?</h2>
<p class="intro">Use the dental arches as landmarks to distinguish the vestibule, just inside the lips and cheeks, from the mouth cavity proper. [[K5 s. 3]]</p>
<div class="viz"><div class="viz-head"><h3>Floor of the mouth with the tongue lifted</h3></div><div data-viz="an01a_taban"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Region</th><th scope="col">Boundary seen on examination</th></tr></thead><tbody>
<tr><th scope="row">Vestibule</th><td>Its outer boundary is the lips and cheeks, its inner boundary the teeth and gums. [[K5 s. 3]]</td></tr>
<tr><th scope="row">Mouth cavity</th><td>On the inner side of the vestibule one passes into the mouth cavity proper. [[K5 s. 3]] It is bounded in front by the alveolar arches of the maxilla and mandible with the teeth, above by the hard and soft palate, and behind by the oropharyngeal isthmus. [[K5 s. 3]]</td></tr>
<tr><th scope="row">Floor</th><td>Follow the anterior two thirds of the tongue and the part where the lingual mucosa folds forwards onto the mandible. [[K5 s. 3]]</td></tr>
</tbody></table></div>
<p>The resting tone of the facial muscles keeps the cheek close to the teeth. [[K5 s. 3]] In facial (VII) nerve palsy the cheek falls away, food and drink collect in the widened vestibule and may dribble from the mouth. [[K5 s. 3]]</p>
<aside class="note plain"><b>Atlas note.</b> K5 says that the vestibule communicates with the mouth cavity proper through the oral aperture. [[K5 s. 3]] Strictly, the oral aperture opens from the outside into the vestibule, and the vestibule communicates with the mouth cavity proper through the gaps between the teeth and behind the last molars.</aside>
<h3>Follow the flow of saliva</h3>
<ul class="ozet">
<li><b>Submandibular gland.</b> Lift your tongue in front of a mirror and press on the gland below the angle of the jaw. You may see saliva emerge from Wharton’s duct at the anterior end of the sublingual fold. [[K5 s. 3–4]]</li>
<li><b>Sublingual gland.</b> The fold overlying the gland extends backwards and outwards from the submandibular duct orifice. [[K5 s. 3]] Do not look for a single sublingual duct orifice. Most of the ducts open through small holes along the fold, and some open into Wharton’s duct. [[K5 s. 3]]</li>
<li><b>Parotid.</b> Pull the cheek outwards and press on the gland on the same side. You may see saliva emerge from the small papilla opposite the upper second molar. [[K5 s. 3]]</li>
</ul>
<p>In a coronal section of the floor of the mouth, the tongue, genioglossus, hyoglossus, geniohyoid, mylohyoid and anterior belly of digastric are identified. [[K5 s. 5]] The same section also shows the sublingual gland, the submandibular gland and its duct, the lingual artery and the lingual nerve. [[K5 s. 5]]</p>
<details class="an01a-muayene"><summary>Examination · Why does food collect in the cheek?</summary><p>On examination, look between the cheek and the teeth. A gap that stays open here points to a different region from the frenulum seen in the midline when the tongue is lifted, and from the floor where the ducts open. [[K5 s. 3–4]] In facial nerve palsy the tone of the facial muscles that holds the cheek close to the teeth may be lost. [[K5 s. 3]] Food may therefore collect in the widened vestibule, and pooled fluid may leak between the lips. [[K5 s. 3]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-damak">
<h2>From the hard palate to the mobile palate</h2>
<p class="intro">The soft palate, hanging from the posterior border of the hard palate, helps to separate the nasopharynx from the mouth during swallowing and speech. [[K5 s. 3]] [[K5 s. 6]]</p>
<div class="viz"><div class="viz-head"><h3>Uvula, palatine arches and tonsil</h3></div><div data-viz="an01a_agiz"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
<li><b>Hard palate.</b> The palatine processes of the maxillae and the horizontal plates of the palatine bones form the bony roof. [[K5 s. 3]] The stratified squamous mucosa is firmly attached to the periosteum, and at surgery the two are raised together as mucoperiosteum. [[K5 s. 3]]</li>
<li><b>Thickness of the mucoperiosteum.</b> It is thin in the midline and thick laterally, where the minor palatine salivary glands are dense. [[K5 s. 3]] A mixed salivary tumour may rarely arise from these glands. [[K5 s. 3]]</li>
<li><b>Soft palate.</b> Its free edge carries the uvula in the middle and joins the pharyngeal wall at the sides. [[K5 s. 3]] The oral surface is covered by stratified squamous epithelium and the posterior surface facing the nasopharynx by ciliated columnar epithelium. [[K5 s. 3]] Beneath the epithelium, mucous and serous glands within lymphoid tissue form a thick layer. [[K5 s. 3]]</li>
</ul>
<p>The fibrous support of the soft palate is the palatine aponeurosis. [[K5 s. 5]] It is attached to the posterior border of the hard palate and, on either side, is continuous with the tensor palati tendon, or may even be an expansion of the tendon. [[K5 s. 5]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Muscle</th><th scope="col">Attachment and course</th><th scope="col">Action or clinical finding</th></tr></thead><tbody>
<tr><th scope="row">Tensor palati</th><td>Arises from the scaphoid fossa at the root of the medial pterygoid plate, the lateral surface of the cartilage of the Eustachian tube and the medial surface of the sphenoid spine. [[K5 s. 5]] It descends lateral to the superior constrictor and the medial plate. [[K5 s. 5]] Its tendon pierces the pharynx, turns medially around the hamulus and reaches the aponeurosis. [[K5 s. 5]]</td><td>Tenses and flattens the palate. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Levator palati</th><td>Passes from the inferior surface of the petrous temporal bone and the medial surface of the Eustachian tube to the upper surface of the palate, where it joins its fellow. [[K5 s. 5]]</td><td>Elevates the palate. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Palatoglossus</th><td>Descends from the soft palate within the palatoglossal fold to the side of the tongue. [[K5 s. 5]]</td><td>Brings the two palatoglossal folds together. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Palatopharyngeus</th><td>Descends from the soft palate within the palatopharyngeal fold to the lateral pharyngeal wall; some fibres attach to the posterior border of the thyroid cartilage. [[K5 s. 5]]</td><td>Brings the two palatopharyngeal folds together. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Musculus uvulae</th><td>Arises from the aponeurosis at the level of the posterior nasal spine of the palatine bone and is attached to the uvula. [[K5 s. 5]]</td><td>With damage to the cranial accessory fibres travelling with the vagus, the uvula is drawn upwards and towards the normal side. [[K5 s. 5]]</td></tr>
</tbody></table></div>
<p>Tensor palati receives its motor fibres from the mandibular nerve (V3) via the otic ganglion. [[K5 s. 6]] The cranial accessory fibres reach the other four muscles through the vagus and the pharyngeal plexus. [[K5 s. 6]]</p>
<p>In swallowing and phonation the upper fibres of the superior constrictor also take part in closure. [[K5 s. 6]] At the level of C2 a transverse Passavant’s ridge forms on the posterior and lateral walls of the pharynx. [[K5 s. 6]] In palatal paralysis or an extensive cleft palate the voice becomes nasal and food may regurgitate into the nose. [[K5 s. 6]]</p>
<h3>Extent of the cleft</h3>
<p>Fusion of the median premaxilla with the two lateral maxillary processes may fail to varying degrees. [[K5 s. 6]] The premaxilla usually carries four incisor teeth, sometimes only two. [[K5 s. 6]]</p>
<ul class="ozet">
<li>A complete cleft runs along one or both sides of the premaxilla; in a bilateral cleft the premaxilla is displaced forwards and a marked deformity results. [[K5 s. 6]]</li>
<li>A partial cleft of the posterior palate may be limited to a bifid uvula, or may extend into the soft palate or the posterior part of the hard palate. [[K5 s. 6]]</li>
</ul>
<details class="an01a-muayene"><summary>Examination · If the uvula is drawn upwards and to one side, which side is affected?</summary><p>Follow the motor fibres of musculus uvulae from the cranial accessory root along the vagus and the pharyngeal plexus. [[K5 s. 5–6]] In unilateral damage the uvula is drawn upwards and towards the opposite side, so the side opposite the deviation is the affected side. [[K5 s. 5]] When assessing swallowing and phonation, do not be satisfied with looking only at the position of the uvula. Separation of the nasopharynx from the mouth involves the palatal muscles together with Passavant’s ridge on the posterior and lateral pharyngeal walls. [[K5 s. 6]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-burun">
<h2>From the vestibule to the choana</h2>
<p class="intro">Air entering through the external nose passes through two cavities, separated by the septum, and reaches the nasopharynx through the posterior choanae. [[K5 s. 6–7]]</p>
<div class="viz"><div class="viz-head"><h3>Lateral wall of the right nasal cavity</h3></div><div data-viz="an01a_konka"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The upper skeleton of the external nose is formed by the nasal bones, the nasal part of the frontal bone and the frontal processes of the maxillae. [[K5 s. 7]] Below are cartilages, with the septal cartilage centrally giving support. [[K5 s. 7]] On the outer border of the ala of the nose there is a small area of fibrofatty tissue. [[K5 s. 7]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">In each half of the nose</th><th scope="col">Boundaries from front to back and from above downwards</th></tr></thead><tbody>
<tr><th scope="row">Entrance and exit</th><td>The slight widening just behind the nostril is the vestibule; its lower part carries stiff, straight hairs. [[K5 s. 7]] The posterior nasal opening is the choana. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Roof</th><td>The nasal and frontal bones rise upwards and backwards at the bridge of the nose. [[K5 s. 7]] Next comes the horizontal cribriform plate and, furthest back, the downward-sloping body of the sphenoid. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Floor</th><td>The palatine process of the maxilla and the horizontal plate of the palatine bone form a floor that is concave transversely and, less so, from front to back. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Medial wall</th><td>The components of the septum are the septal cartilage, the perpendicular plate of the ethmoid and the vomer. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Lateral wall</th><td>Above is the nasal surface of the ethmoidal labyrinth, anteroinferiorly the nasal surface of the maxilla, and behind the perpendicular plate of the palatine bone. [[K5 s. 8]] Each of the three conchae curls over its own meatus. [[K5 s. 8]]</td></tr>
</tbody></table></div>
<p>Looking from above downwards on the lateral wall, follow the superior and middle conchae to the medial surface of the ethmoidal labyrinth. [[K5 s. 8]] Both develop from this bone, whereas the lowest concha is formed by a separate bone. [[K5 s. 8]]</p>
<h3>How does septal deviation obstruct both sides?</h3>
<p>About 75% of adults have some degree of deviation, and the curvature is almost always in the anterior part of the septum. [[K5 s. 7–8]] According to K5 the origin is probably traumatic in almost all cases; a slight injury in childhood, or even at birth, may be enough. [[K5 s. 7–8]]</p>
<p>A small displacement of the cartilage often becomes obvious when the permanent teeth begin to erupt and the face grows rapidly. [[K5 s. 8]] Its greater frequency in males supports the traumatic origin. [[K5 s. 8]] An S-shaped curvature, or compensatory hypertrophy of the opposite conchae, can obstruct both passages. [[K5 s. 8]]</p>
<details class="an01a-muayene"><summary>Interpret the cross-section · What lies immediately below the nasal floor?</summary><p>Moving backwards along the palatine process of the maxilla, you pass onto the horizontal plate of the palatine bone. [[K5 s. 7]] The undersurface of the same two bones belongs to the hard palate in the roof of the mouth. [[K5 s. 3]] Above this common wall is the floor that a nasal tube will follow; below it is the oral mucosa, which can be raised together with the periosteum at surgery. [[K5 s. 3]] [[K5 s. 14]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-sinus">
<h2>Which cavity opens where?</h2>
<p class="intro">The paranasal sinuses are pockets that develop from the lateral nasal wall and open into the nasal cavity. [[K5 s. 9]]</p>
<h3>From concha to opening</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Where to look on the lateral wall</th><th scope="col">What drains here?</th></tr></thead><tbody>
<tr><th scope="row">Above and behind the superior concha</th><td>To find the sphenoid sinus, go above the superior meatus and locate the spheno-ethmoidal recess. [[K5 s. 8]]</td></tr>
<tr><th scope="row">Superior meatus</th><td>The posterior ethmoidal cells open into the passage beneath the superior concha. [[K5 s. 8]]</td></tr>
<tr><th scope="row">Middle meatus</th><td>The maxillary sinus, the anterior and middle ethmoidal cells and the frontal sinus drain at this level. [[K5 s. 8–9]] The frontonasal duct reaches the infundibulum in about half of cases and in the rest enters the anterior end of the middle meatus directly. [[K5 s. 8–9]]</td></tr>
<tr><th scope="row">Inferior meatus</th><td>Tears drain through the single opening at the anterior end, the orifice of the nasolacrimal duct. [[K5 s. 9]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Sinus and duct openings beneath the conchae</h3></div><div data-viz="an01a_drenaj"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The spheno-ethmoidal recess lies between the short superior concha and the anterior surface of the sphenoid body. [[K5 s. 8]] In the middle meatus, the middle ethmoidal cells form the prominence known as the bulla ethmoidalis and open onto its surface. [[K5 s. 8]] The hiatus semilunaris below the bulla curves forwards to form the infundibulum, into which the anterior ethmoidal cells drain. [[K5 s. 8]]</p>
<p>The size and extent of the sinuses vary between individuals, and the two sides are rarely symmetrical. [[K5 s. 9]] At birth the maxillary and sphenoid sinuses are present as rudiments. [[K5 s. 9]] The other sinuses become evident at about 7–8 years with eruption of the permanent teeth and elongation of the face, and the sinuses reach full size only at puberty. [[K5 s. 9]]</p>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-antrum">
<h2>Relations of the sinuses</h2>
<p class="intro">The largest sinus, the antrum of Highmore, is pyramidal in the body of the maxilla. [[K5 s. 9]] The base of the pyramid lies against the lateral nasal wall and its apex points outwards towards the zygomatic process. [[K5 s. 9]]</p>
<div class="viz"><div class="viz-head"><h3>Neighbours of the maxillary sinus</h3></div><div data-viz="an01a_antrum"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
<li><b>Lower wall.</b> The sinus extends into the alveolar process, which lies about 1.25 cm below the nasal floor. [[K5 s. 9]] At least the roots of the first and second molars cause a bulge. [[K5 s. 9]] The number varies; the canine, premolar and molar teeth may all leave an impression, and one or several roots may perforate the floor. [[K5 s. 9]]</li>
<li><b>Roof.</b> The orbital plate of the maxilla also carries the canal through which the infraorbital branch of the maxillary nerve passes. [[K5 s. 9]]</li>
<li><b>Medial wall.</b> Because the ostium into the middle meatus is high, drainage depends on cilia in the wall. [[K5 s. 9–10]] One or more accessory ostia into the middle meatus may be present. [[K5 s. 10]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Other sinuses</th><th scope="col">Position and variability</th></tr></thead><tbody>
<tr><th scope="row">Sphenoid</th><td>They lie side by side in the sphenoid body and sometimes extend into the basisphenoid and the clinoid processes. [[K5 s. 10]] They are rarely of equal size, and the septa are often incomplete. [[K5 s. 10]]</td></tr>
<tr><th scope="row">Frontal</th><td>They lie in the frontal bone above the orbits and the root of the nose. [[K5 s. 10]] They are usually of different sizes, the septa may be incomplete, and their extent cannot be predicted from the size of the brow ridges. [[K5 s. 10]]</td></tr>
<tr><th scope="row">Ethmoid</th><td>About 8–10 air cells hang from the lateral edge of the cribriform plate and are bounded laterally by the orbital plate of the ethmoid. [[K5 s. 10]] In the upper part of the lateral nasal wall, bony septa divide the cells into anterior, middle and posterior groups. [[K5 s. 10]]</td></tr>
</tbody></table></div>
<p>When examining the lateral wall, distinguish two openings. [[K5 s. 9]] The nasolacrimal duct opens at the anterior end of the inferior meatus, whereas the opening of the Eustachian tube is seen in the figure as a separate opening further back. [[K5 s. 9]]</p>
<p>A coronal section shows the relationships between the midline crista galli, septum and hard palate and, on either side, the orbit, ethmoidal cells, conchae and maxillary antrum. [[K5 s. 10]]</p>
<details class="an01a-muayene"><summary>Interpret the cross-section · Are a molar root and the sinus ostium at the same level?</summary><p>First find the root, then follow the medial wall of the sinus upwards. The molar roots cause a bulge in the sinus floor, which extends down into the alveolar process, whereas the natural ostium lies in the upper part of the medial wall. [[K5 s. 9–10]] The cilia lining the wall are therefore important for moving material from the sinus floor towards the nose. [[K5 s. 10]] Looking towards the orbit, the place to look for the nerve is the infraorbital canal in the roof of the sinus. [[K5 s. 9]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-duyu">
<h2>Vascular and nerve supply of the nose</h2>
<p class="intro">On the anteroinferior septum, just inside the nasal vestibule, superficial vessels converge, and about 90% of nosebleeds originate in this region, known as Little’s area. [[K5 s. 11]] [[K5 s. 13]]</p>
<div class="viz"><div class="viz-head"><h3>From the septum to the venous connections</h3></div><div data-viz="an01a_damar"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The mucosa covering the vessels is thin in Little’s area and the vessels may be seen on the surface. [[K5 s. 13]] The danger of boils and other infections in or near the nose arises from the venous connections that extend into the cranial cavity. [[K5 s. 11]]</p>
<h3>Olfactory area and general sensation</h3>
<p>The olfactory nerve (I) is distributed to a specialised area of about 2 cm² at the top of the septum and lateral walls. [[K5 s. 11]] General sensation is carried by the nasociliary branches of the ophthalmic division (V1) and by branches of the maxillary division (V2) of the trigeminal nerve. [[K5 s. 11]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Sensory area</th><th scope="col">Follow the nerve</th></tr></thead><tbody>
<tr><th scope="row">Septum</th><td>Most of it is supplied by the nasopalatine nerve from V2 via the pterygopalatine ganglion, and the posterosuperior corner by the medial posterior superior nasal branches from the same source. [[K5 s. 11]] The anterior part belongs to the septal branches of the anterior ethmoidal nerve, a branch of the nasociliary nerve. [[K5 s. 11–12]]</td></tr>
<tr><th scope="row">Superior and middle conchae</th><td>At this level the lateral posterior superior nasal nerve carries sensation from the lateral wall. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Inferior concha</th><td>The anterior superior alveolar nerve leaves the maxillary nerve in the infraorbital canal. [[K5 s. 12]] The inferior concha receives branches from this nerve and from the greater (anterior) palatine nerve from the pterygopalatine ganglion. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Front of the conchae and nasal tip</th><td>The anterior ethmoidal nerve gives a branch to the anterior lateral wall, emerges between the nasal bone and the upper nasal cartilage and is distributed to the outer surface as the external nasal nerve. [[K5 s. 12]] It therefore carries sensation from both the inner and outer surfaces of the cartilaginous tip. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Recognising the palatine branches</th><td>In the drawing showing the nerves of the lateral wall, the anterior palatine branch is labelled the greater palatine nerve and the posterior palatine branches the lesser palatine nerves. [[K5 s. 12]] The termination of the nasopalatine nerve is also marked in the same view. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Floor and vestibule</th><td>The front of the floor is supplied by the anterior superior alveolar nerve and the back by the greater palatine nerve. [[K5 s. 12]] The vestibule is reached by terminal twigs of the infraorbital branch of V2, which are also distributed to the skin beside and below the nose. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Maxillary sinus (V2)</th><td>The infraorbital nerve goes to the roof, the anterior palatine to the floor, and the medial posterior superior nasal and greater palatine nerves to the medial wall. [[K5 s. 12]] The anterior, posterior and lateral walls are supplied by the superior alveolar branches. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Other sinuses (V1)</th><td>The anterior and posterior ethmoidal nerves are distributed to the ethmoidal and sphenoid sinuses, and the supraorbital and supratrochlear nerves to the frontal sinus. [[K5 s. 12–13]]</td></tr>
</tbody></table></div>
<details class="an01a-muayene"><summary>Follow the nerve · Where do inner and outer sensation meet at the nasal tip?</summary><p>Start from the mucosa in front of the conchae. Here general sensation belongs to the anterior ethmoidal branch of the nasociliary nerve. [[K5 s. 12]] Once the same branch passes the point where it emerges between the nasal bone and the upper nasal cartilage, it is called the external nasal nerve. [[K5 s. 12]] Moving from the vestibule towards the side or underside of the ala, you enter the territory of the terminal branches of the infraorbital nerve. [[K5 s. 12]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-hava">
<h2>The routes followed by air and by the nasal tube</h2>
<p class="intro">In the nose air is warmed, humidified and filtered. [[K5 s. 13]] In nasal intubation, a narrow passage can make advancing the tube difficult. [[K5 s. 14]]</p>
<div class="viz"><div class="viz-head"><h3>The curved path of air and the passage of the tube along the floor</h3></div><div data-viz="an01a_yol"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Respiratory surface</h3>
<ul class="ozet">
<li>The stratified squamous epithelium of the vestibule has stiff, straight hairs, sebaceous and sweat glands. [[K5 s. 13]] Outside the olfactory area, the inner surface is covered by columnar cells with long cilia and, between them, mucus-secreting goblet cells. [[K5 s. 13]] This epithelium continues without interruption into the sinuses. [[K5 s. 13]]</li>
<li>The vascular connective tissue beneath contains lymphoid aggregates and mucous and serous glands. [[K5 s. 13]] The covering, thick and velvety over most of the septum and on the conchae, is thin in Little’s area, in the meatuses and on the floor. [[K5 s. 13]]</li>
<li>The mucosa of the nose and sinuses adheres firmly to the periosteum or perichondrium. [[K5 s. 13]] At surgery, as on the hard palate, this covering is stripped together with the underlying layer as mucoperiosteum. [[K5 s. 13]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Function</th><th scope="col">Mechanism</th></tr></thead><tbody>
<tr><th scope="row">Warming</th><td>Longitudinally arranged cavernous vascular plexuses bring the air to body temperature by the time it reaches the nasopharynx. [[K5 s. 13]]</td></tr>
<tr><th scope="row">Humidification</th><td>Water comes partly from the mucous and serous glands and goblet cells, and mainly by seepage from the mucosal surfaces. [[K5 s. 13]] The air reaches almost 100% saturation. [[K5 s. 13]]</td></tr>
<tr><th scope="row">Filtration</th><td>Nasal and sinus mucus traps particles, cilia carry the mucus to the pharynx and the mucus is swallowed. [[K5 s. 13]] The sneeze reflex also removes irritants. [[K5 s. 13]]</td></tr>
<tr><th scope="row">Smell and voice</th><td>The nose provides the sense of smell and gives the voice resonance during speech. [[K5 s. 13]]</td></tr>
</tbody></table></div>
<p>The innate, strong nasal breathing reflex is particularly important for the suckling infant. [[K5 s. 13]] Nasal obstruction can therefore cause marked distress. [[K5 s. 13]] Choanal atresia may cause cyanosis in the newborn, and a nasal pack after surgery may cause restlessness on emergence from anaesthesia. [[K5 s. 13]]</p>
<p>The natural expiratory resistance of the upper airway, about 1–2 cmH₂O, can be increased unconsciously and can provide continuous positive airway pressure. [[K5 s. 13]] Tracheal intubation reduces this resistance. [[K5 s. 13]]</p>
<p>General warming causes reflex hyperaemia and cooling causes vasoconstriction. [[K5 s. 13–14]] This explains why a nose blocked in a warm room clears in the cold. [[K5 s. 14]] In Horner syndrome after a cervical sympathetic block, paralysis of the vasoconstrictor fibres may block the passage on the side of the block. [[K5 s. 14]]</p>
<h3>Resistance and curvature in nasal intubation</h3>
<ul class="ozet">
<li><b>Site of resistance.</b> The posterior end of the inferior concha may be hypertrophic and obstruct passage of the tube. [[K5 s. 14]] Force must not be used, because the delicate mucosa of the nose and posterior pharyngeal wall tears easily. [[K5 s. 14]]</li>
<li><b>Injury.</b> Cases have been reported in which the tube perforated the posterior pharyngeal wall and entered the retropharyngeal space. [[K5 s. 14]] Injury to the posterior ethmoidal vessels can cause severe bleeding. Because their arterial supply comes from the internal carotid artery via the ophthalmic artery, proximal ligation cannot control the bleeding. [[K5 s. 14]]</li>
<li><b>After the nasopharynx.</b> A forward-curved tube can be advanced blindly; more flexible tubes often need help from Magill forceps to pass through the vocal cords. [[K5 s. 14–15]] A well-curved rigid tube can increase both the chance of success of a blind attempt and the likelihood of trauma to the anterior tracheal wall. [[K5 s. 15]]</li>
<li><b>Confirmation.</b> An experienced operator can guide the larynx with one hand while performing the intubation with the other. [[K5 s. 15]] Passage of the tube can be confirmed by seeing it at laryngoscopy or by measuring exhaled CO₂ with capnography. [[K5 s. 15]]</li>
</ul>
<details class="an01a-muayene"><summary>Clinical link · Three explanations of the same finding in a blocked nose</summary><p>When looking for a structural narrowing, assess separately the curvature of the anterior septum, enlargement of the opposite concha and the posterior end of the inferior concha. [[K5 s. 8]] [[K5 s. 14]] Congestion that increases in a warm environment and decreases on going into the cold involves a reflex response of the mucosal vessels. [[K5 s. 13–14]] After a cervical sympathetic block, on the other hand, the side of the congestion may coincide with the side of the block because of paralysis of the vasoconstrictor fibres. [[K5 s. 14]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an01a-p1">
<h2>Part I · Multiple true / false</h2><p>Assess each statement separately, then open the explanation.</p>
<div class="viz"><div data-viz="mtf" data-q="an01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01a-p2">
<h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You meet resistance while advancing a nasotracheal tube in a patient. Describe the path of the tube, the likely anatomical causes of the resistance and the consequences of forcing it.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I identify the vestibule in front, the septum medially and the inferior concha laterally. [[K5 s. 7–8]]</li>
<li>I direct the tube straight backwards along the floor, into the passage beneath the inferior concha. [[K5 s. 14]]</li>
<li>Deviation of the anterior septum, compensatory enlargement of the opposite concha or a hypertrophic posterior end of the inferior concha may narrow the passage. [[K5 s. 8]] [[K5 s. 14]]</li>
<li>Using force may tear the mucosa, direct the tube into the retropharyngeal space or injure the posterior ethmoidal vessels. [[K5 s. 14]]</li>
<li>In the nasopharynx the tube curves forwards, and Magill forceps may be needed to pass a flexible tube through the vocal cords. [[K5 s. 14–15]]</li>
<li>I confirm passage by seeing it at laryngoscopy or by detecting exhaled CO₂ with capnography. [[K5 s. 15]]</li>
</ol><div class="cols"><div class="note"><b>Draw.</b> Show the three conchae on the lateral nasal wall. Draw the tube passing backwards along the floor and then curving forwards in the nasopharynx. [[K5 s. 8]] [[K5 s. 14]]</div>
<div class="note plain"><b>Further questions</b><ul><li>Which arteries supply the bleeding site on the anteroinferior septum?</li><li>What are the two drainage routes of the frontal sinus?</li><li>How does palatal paralysis affect voice and swallowing?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an01a-ozet">
<h2>Summary</h2><ul class="ozet">
<li>Use the upper second molar to locate the parotid papilla and the lingual frenulum to locate the submandibular duct orifices. [[K5 s. 3–4]]</li>
<li>The motor nerve of the muscle that tenses the palate is V3; fibres reach the other four muscles through the vagus and the pharyngeal plexus. [[K5 s. 5–6]]</li>
<li>The middle meatus is the level where maxillary, frontal, and anterior and middle ethmoidal drainage meet. [[K5 s. 8–9]]</li>
<li>The olfactory nerve (I) supplies the small olfactory area at the top of the lateral walls and septum. V1 and V2 carry general sensation from the nose. [[K5 s. 11]]</li>
<li>Inspired air curves upwards, whereas a nasal tube follows the floor beneath the inferior concha. [[K5 s. 13–14]]</li>
</ul><div data-viz="tamam" data-modul="anatomi" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi">← Contents</a><a href="#/dersler/anatomi/01b">Next: Pharynx and swallowing →</a></nav>
</section>`,
};
