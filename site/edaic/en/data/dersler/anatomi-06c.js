VERI.sorular = VERI.sorular || {};
VERI.sorular['an06c-1'] = {
  no: 1, kok: 'Roots and branches of the mandibular nerve', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 268–271]]',
  onermeler: [
    { t: 'The motor and sensory roots enter the foramen ovale as a single trunk.', d: false, n: 'The two roots pass through the foramen ovale separately and unite just after emerging. [[K5 s. 268]]' },
    { t: 'The nervus spinosus accompanies the middle meningeal artery.', d: true, n: 'The nerve returns through the foramen spinosum with the artery and supplies the adjacent dura. [[K5 s. 270]]' },
    { t: 'The buccal nerve arises from the posterior trunk.', d: false, n: 'The buccal nerve is the sensory branch of the small anterior trunk. [[K5 s. 270]]' },
    { t: 'The masseteric nerve also gives a branch to the temporomandibular joint.', d: true, n: 'A fine branch to the joint leaves the nerve to masseter. [[K5 s. 271]]' },
    { t: 'The two roots of the auriculotemporal nerve encircle the maxillary artery.', d: false, n: 'The middle meningeal artery passes between the roots. [[K5 s. 271]]' },
  ],
};
VERI.sorular['an06c-2'] = {
  no: 2, kok: 'Floor of the mouth and mandibular canal', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 271–273]]',
  onermeler: [
    { t: 'Running forwards, the lingual nerve loops under the submandibular duct.', d: true, n: 'The nerve passes from lateral to the duct, under it, then to its medial side. [[K5 s. 272]]' },
    { t: 'Taste fibres from the anterior two thirds of the tongue are carried in the lingual nerve.', d: true, n: 'These fibres travel with the lingual nerve and belong to the chorda tympani. [[K5 s. 272]]' },
    { t: 'The mylohyoid branch arises within the mandibular canal.', d: false, n: 'The branch separates before the inferior alveolar nerve enters the mandibular foramen. [[K5 s. 273]]' },
    { t: 'The incisive branch reaches the canine and incisor teeth.', d: true, n: 'This branch continues forwards from the division between the premolar roots. [[K5 s. 272]]' },
    { t: 'The mental branch supplies the molar teeth.', d: false, n: 'The molar branches arise within the mandibular canal, while the mental branch supplies the chin and lower lip. [[K5 s. 272]]' },
  ],
};
VERI.sorular['an06c-3'] = {
  no: 3, kok: 'Block areas and salivary glands', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 269–274]]',
  onermeler: [
    { t: 'The muscles of mastication retain their strength after a mandibular trunk block.', d: false, n: 'A successful block causes paralysis of the muscles of mastication in addition to sensory loss. [[K5 s. 270]]' },
    { t: 'After an inferior alveolar block, sensory loss may develop at the side of the tongue.', d: true, n: 'The anaesthetic often spreads to the adjacent lingual nerve. [[K5 s. 273]]' },
    { t: 'Secretomotor fibres to the parotid synapse in the otic ganglion.', d: true, n: 'After the synapse, the fibres reach the parotid via the auriculotemporal nerve. [[K5 s. 274]]' },
    { t: 'Sympathetic fibres reach the submandibular ganglion via the plexus around the facial artery.', d: true, n: 'These fibres, derived from the superior cervical ganglion, produce vasoconstriction in the glands. [[K5 s. 273]]' },
    { t: 'Motor fibres associated with the otic ganglion reach tensor tympani.', d: true, n: 'The motor fibres from the nerve to medial pterygoid supply tensor tympani and tensor veli palatini. [[K5 s. 274]]' },
  ],
};

const AN06C_NAV = [
  ['kok', 'Roots'], ['dallar', 'Branches of the trunks'], ['blok', 'Mandibular block'], ['kulak', 'Ear and temple'],
  ['dil', 'Lingual nerve'], ['alveol', 'Mandibular canal'], ['agiz', 'Intraoral block'],
  ['bez', 'Ganglia'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/anatomi/06c'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 6 · Lesson 06c', baslik: 'Mandibular nerve and related blocks',
  lede: 'V₃ is the largest branch of the trigeminal nerve and has the widest distribution. [[K5 s. 268]] This branch carries sensation from the lower jaw and also supplies the muscles of mastication. [[K5 s. 268]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AN06C_NAV.map(([id, ad]) => `<button type="button" data-scroll="an06c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an06c-kok">
  <h2>The two roots emerging from the foramen ovale</h2>
  <p class="intro">Only the third division of the trigeminal nerve contains motor fibres, and these join the sensory fibres just outside the foramen ovale. [[K5 s. 268]]</p>
  <div class="viz"><div data-viz="an06c_kok"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The short common trunk lies deep to lateral pterygoid and on tensor veli palatini. [[K5 s. 268]] Tensor veli palatini separates the trunk from the auditory tube. [[K5 s. 268]] The otic ganglion lies immediately medial to the trunk, with the middle meningeal artery just behind. [[K5 s. 268]]</p>
  <ul class="ozet">
    <li><b>Sensory area.</b> The temple, the tragus, the anterior surface of the helix, the skin over the mandible, the lower lip, and the mucosa of the anterior two thirds of the tongue and floor of the mouth. [[K5 s. 268]]</li>
    <li><b>Motor area.</b> The muscles of mastication, tensor tympani, tensor veli palatini, mylohyoid and the anterior belly of digastric. [[K5 s. 268]]</li>
  </ul>
  <h3>What leaves the common trunk?</h3>
  <p>The sensory nervus spinosus re-enters the skull through the foramen spinosum with the middle meningeal artery. [[K5 s. 270]] Like the artery, it divides into anterior and posterior branches that supply the adjacent dura. [[K5 s. 270]] The motor branch enters medial pterygoid on its deep surface and sends fibres through the otic ganglion to the two tensor muscles. [[K5 s. 270]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-dallar">
  <h2>Tell the branches of the anterior and posterior trunks apart</h2>
  <p class="intro">The buccal branch of the anterior trunk provides sensory innervation to the cheek, while the two large descending branches of the posterior trunk head for the floor of the mouth and the mandibular canal. [[K5 s. 270–272]]</p>
  <div class="viz"><div data-viz="an06c_dallar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>The four branches of the small anterior trunk</h3>
  <dl class="an06c-dallar">
    <dt>Buccal nerve · sensory</dt><dd>It passes between the two heads of lateral pterygoid, descends deep to temporalis and reaches the subcutaneous plane of the cheek at the anterior border of the ramus. [[K5 s. 271]] It supplies the skin of the anterior cheek. [[K5 s. 271]] Its fibres piercing buccinator go to the mucosa of the inner cheek and the lateral surface of the gum next to the lower molars. [[K5 s. 271]]</dd>
    <dt>Masseteric nerve · motor</dt><dd>It crosses the upper border of lateral pterygoid, turns laterally through the mandibular notch to reach masseter, and gives a fine branch to the temporomandibular joint. [[K5 s. 271]]</dd>
    <dt>Deep temporal nerves · motor</dt><dd>The anterior and posterior branches, sometimes also a middle one, ascend to temporalis over the upper border of lateral pterygoid. [[K5 s. 271]]</dd>
    <dt>Nerve to lateral pterygoid · motor</dt><dd>It enters the lateral pterygoid muscle directly. [[K5 s. 271]]</dd>
  </dl>
  <p>Of the larger posterior trunk, the auriculotemporal and lingual branches are sensory, and the inferior alveolar branch is mixed. [[K5 s. 270]] Distributing branches from the otic and submandibular ganglia join these nerves. [[K5 s. 270]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-blok">
  <h2>From surface landmark to target in the mandibular block</h2>
  <p class="intro">The surface landmark is the notch below the zygomatic arch; the deep target is the mandibular nerve emerging from the foramen ovale. [[K5 s. 269]]</p>
  <div class="viz"><div data-viz="an06c_blok"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Entry.</b> As in the maxillary block, the needle enters below the zygomatic arch at the midpoint of the coronoid notch. [[K5 s. 269]]</li>
    <li><b>Bony contact.</b> The needle reaches the lateral pterygoid plate after advancing about 3.5–5.0 cm perpendicular to the skull base. [[K5 s. 269]]</li>
    <li><b>Change of direction.</b> The needle is withdrawn and redirected backwards and upwards. [[K5 s. 269]] Once past the posterior surface of the plate, it reaches the nerve at the exit of the foramen ovale. [[K5 s. 269]]</li>
  </ol>
  <p>At this point the middle meningeal artery, the maxillary artery and the pterygoid venous plexus lie close to the nerve. [[K5 s. 269]] The book notes that an image intensifier is usually used for this approach. [[K5 s. 270]]</p>
  <p>After a successful block, the lower jaw, the side of the tongue and the skin over the mandible lose sensation, and the muscles of mastication become paralysed. [[K5 s. 270]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-kulak">
  <h2>Find the auriculotemporal nerve in front of the ear</h2>
  <p class="intro">In front of the ear, the pulse of the superficial temporal artery marks the position of the auriculotemporal nerve rising just behind it. [[K5 s. 271]]</p>
  <div class="viz"><div data-viz="an06c_kulak"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The two roots arise from the posterior surface of the posterior trunk near its origin, encircle the middle meningeal artery and unite. [[K5 s. 271]] Running backwards, the nerve passes first deep to lateral pterygoid and then deep to the neck of the mandible. [[K5 s. 271]]</p>
  <p>Here the nerve lies between the bone and the sphenomandibular ligament. [[K5 s. 271]] This thin ligament extends from the spine of the sphenoid to the lingula just in front of the mandibular foramen. [[K5 s. 271]] The same interval contains the attachment of lateral pterygoid, the maxillary vessels, the inferior alveolar nerve and vessels, and a deep lobule of the parotid. [[K5 s. 271]]</p>
  <p>The nerve emerges behind the neck of the mandible just below the joint. [[K5 s. 271]] Here it lies deep to the parotid, then crosses the zygomatic arch in front of the ear, immediately behind the superficial temporal vessels. [[K5 s. 271]]</p>
  <ul class="ozet">
    <li><b>Auricular branches</b> supply the skin of the tragus and the adjacent lateral part of the helix. [[K5 s. 271]]</li>
    <li><b>The superficial temporal branch</b> supplies the skin of the temple and the lateral side of the scalp. [[K5 s. 271]]</li>
    <li><b>Branches to the external acoustic meatus</b> are usually two and reach the skin of the external auditory canal and the tympanic membrane. [[K5 s. 271]]</li>
    <li><b>The articular branch</b> goes to the temporomandibular joint. [[K5 s. 271]]</li>
    <li><b>The parotid branch</b> carries secretomotor, sympathetic and sensory fibres to the gland. [[K5 s. 271]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="an06c-dil">
  <h2>The lingual nerve crossing Wharton's duct</h2>
  <p class="intro">Passing towards the side of the tongue, the lingual nerve passes from the lateral side of the submandibular duct, loops beneath it and continues on its medial side. [[K5 s. 272]]</p>
  <div class="viz"><div data-viz="an06c_dil"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Origin.</b> Between tensor veli palatini and lateral pterygoid, it receives the chorda tympani branch of the facial nerve. [[K5 s. 271]]</li>
    <li><b>From the ramus to the floor of the mouth.</b> At the lower border of lateral pterygoid, it passes forwards between the ramus and medial pterygoid. [[K5 s. 271]] It enters the floor of the mouth below the mandibular origin of the superior pharyngeal constrictor. [[K5 s. 271]] On the inner surface of the mandible, it lies just under the gum mucosa, just below the level of the roots of the third molar. [[K5 s. 271–272]]</li>
    <li><b>Approaching the tongue.</b> It crosses the lateral surfaces of styloglossus, hyoglossus and genioglossus in turn. [[K5 s. 272]] It runs deep to mylohyoid, above the deep part of the submandibular gland. [[K5 s. 272]] After looping around the duct, its terminal branches spread just under the mucosa of the tongue. [[K5 s. 272]]</li>
  </ol>
  <p>The lingual nerve carries general sensation from the mucosa of the lateral wall of the mouth, the floor of the mouth and the anterior two thirds of the tongue. [[K5 s. 272]] The chorda tympani fibres travelling with it carry taste from the anterior two thirds of the tongue and provide secretomotor innervation to the submandibular and sublingual glands. [[K5 s. 272]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-alveol">
  <h2>Follow the inferior alveolar nerve into and out of the canal</h2>
  <p class="intro">The inferior alveolar nerve, the largest branch of V₃, descends just behind the lingual nerve and enters the bone through the mandibular foramen. [[K5 s. 272]]</p>
  <div class="viz"><div data-viz="an06c_alveol"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Approach to the foramen.</b> The nerve descends between the medial and lateral pterygoid muscles. [[K5 s. 272]] At the lower border of lateral pterygoid, it reaches the foramen with the inferior alveolar vessels, between the sphenomandibular ligament and the ramus. [[K5 s. 272]]</li>
    <li><b>Motor branch before the canal.</b> The mylohyoid branch runs forwards and downwards between medial pterygoid and the inner surface of the mandible, forming the mylohyoid groove in the bone. [[K5 s. 273]] It pierces mylohyoid and supplies this muscle and the anterior belly of digastric. [[K5 s. 273]]</li>
    <li><b>Branches within the canal.</b> A branch reaches each molar and premolar tooth. [[K5 s. 272]] Between the roots of the first and second premolars, both the canal and the nerve divide into two. [[K5 s. 272]]</li>
    <li><b>Incisive branch.</b> The incisive canal extends forwards below the canine and incisor teeth, and the nerve within it supplies these teeth. [[K5 s. 272]]</li>
    <li><b>Mental branch.</b> The mental canal turns upwards, outwards and backwards to open at the mental foramen. [[K5 s. 272]] The nerve fans out to the chin and to the skin and mucosa of the lower lip. [[K5 s. 272]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="an06c-agiz">
  <h2>Areas of the intraoral inferior alveolar block and the mental block</h2>
  <p class="intro">The intraoral block site for the inferior alveolar nerve lies lateral to the sphenomandibular ligament and medial to the ramus of the mandible. [[K5 s. 273]]</p>
  <div class="viz"><div data-viz="an06c_agiz"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Find the landmarks.</b> The entry point is just medial to the anterior border of the ramus, about 1 cm above the occlusal surface of the third molar. [[K5 s. 273]]</li>
    <li><b>Describe the direction.</b> The syringe is parallel to the body of the mandible and the occlusal surfaces. [[K5 s. 273]] The preferred route is intraoral, and approaching from the opposite side with the mouth open is easier. [[K5 s. 273]] The book points out that aspiration is not possible with the cartridge dental syringes it describes. [[K5 s. 273]]</li>
    <li><b>Explain the area of sensation.</b> The block anaesthetises the lower teeth and the skin and mucosa of the lower lip. [[K5 s. 273]] Because the solution spreads to the lingual nerve, sensory loss is also often seen at the side of the tongue. [[K5 s. 273]]</li>
  </ol>
  <p>If anaesthesia of the lower lip alone is wanted, the target is the mental foramen. [[K5 s. 273]] The foramen lies below the second premolar, midway between the upper and lower borders of the mandible. [[K5 s. 273]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-bez">
  <h2>Two ganglia, three salivary glands</h2>
  <p class="intro">The submandibular ganglion is suspended from the underside of the lingual nerve, while the otic ganglion lies just below the foramen ovale, next to the medial side of V₃. [[K5 s. 273–274]]</p>
  <div class="viz"><div data-viz="an06c_bez"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Submandibular ganglion</h3>
  <p>The ganglion lies below the lingual nerve as it crosses the superficial surface of hyoglossus, and has three connections. [[K5 s. 273]]</p>
  <ul class="ozet">
    <li><b>Parasympathetic.</b> Fibres from the superior salivary nucleus of VII join the main trunk of the facial nerve via the nervus intermedius. [[K5 s. 273]] They pass via the chorda tympani to the lingual nerve, supplying secretomotor fibres to the submandibular and sublingual glands. [[K5 s. 273]]</li>
    <li><b>Sympathetic.</b> Fibres from the superior cervical ganglion travel via the plexus around the facial artery and cause vasoconstriction in both glands. [[K5 s. 273]]</li>
    <li><b>Sensory.</b> The fibres come from the lingual nerve and are distributed to both glands and the mucosa of the floor of the mouth. [[K5 s. 273]]</li>
  </ul>
  <h3>Otic ganglion</h3>
  <p>Of the four ganglia associated with the trigeminal nerve, the otic ganglion is the only one that carries a motor component in addition to parasympathetic, sympathetic and sensory connections. [[K5 s. 274]]</p>
  <ul class="ozet">
    <li><b>Parasympathetic.</b> Fibres from the inferior salivary nucleus of IX pass first to the tympanic branch, then to the lesser petrosal nerve. [[K5 s. 274]] This nerve reaches the ganglion through the foramen ovale or through the canaliculus innominatus medial to the foramen spinosum. [[K5 s. 274]] The fibres synapse here and travel with the auriculotemporal nerve to the parotid, stimulating secretion. [[K5 s. 274]]</li>
    <li><b>Sympathetic.</b> Fibres from the superior cervical ganglion arrive via the plexus around the middle meningeal artery and cause vasoconstriction in the parotid. [[K5 s. 274]]</li>
    <li><b>Sensory.</b> The sensory fibres of the parotid come from the auriculotemporal nerve. [[K5 s. 274]]</li>
    <li><b>Motor.</b> Fibres passing from the nerve to medial pterygoid through the ganglion reach tensor tympani and tensor veli palatini. [[K5 s. 274]]</li>
  </ul>
  <div class="note plain"><b>Localise the lesion.</b> With a lesion of a single trigeminal division, sensory loss lies in the area supplied by that division. [[K5 s. 274]] If V is completely divided, anaesthesia develops on the same side of the face, anterior scalp and skin of the auricle, and in the mucosa of the nose, mouth and anterior two thirds of the tongue. [[K5 s. 274]] The muscles of mastication become paralysed and atrophic. [[K5 s. 274]]</div>
</section>
<section class="wrap blk ders-sec" id="an06c-p1">
  <h2>Part I · Multiple true–false</h2><p>Answer each statement separately and compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="an06c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an06c-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>A patient who has had an intraoral block for a lower molar procedure cannot feel the lower lip or the side of the tongue. Which nerve has been targeted? Explain the two findings using the anatomy around the ramus.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>The target is the mixed inferior alveolar nerve, from the posterior trunk of V₃. [[K5 s. 270]]</li>
    <li>The nerve descends just behind the lingual nerve and enters the mandibular foramen with the vessels, between the ligament and the ramus. [[K5 s. 272]]</li>
    <li>Intraorally, point out the position just medial to the anterior border of the ramus and about 1 cm above the occlusal surface of the third molar. [[K5 s. 273]]</li>
    <li>Block of the dental branches within the canal explains anaesthesia of the lower teeth, and block of the mental branch explains anaesthesia of the lower lip. [[K5 s. 272–273]]</li>
    <li>Relate the sensory loss at the side of the tongue to spread of the local anaesthetic to the adjacent lingual nerve. [[K5 s. 273]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Place the lingula and the mandibular foramen on the medial surface of the ramus. [[K5 s. 271]] Add the inferior alveolar nerve, the lingual nerve in front of it, and the mylohyoid branch that leaves before the foramen. [[K5 s. 272–273]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which foramen would you target for the lower lip alone? [[K5 s. 273]] Which vessels lie close to a block at the exit of the foramen ovale? [[K5 s. 269]] Which muscle function is affected? [[K5 s. 270]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an06c-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The two roots of V₃ pass through the foramen ovale separately and unite just below it. [[K5 s. 268]]</li>
    <li>The sensory branch of the anterior trunk is the buccal nerve; the branch of the posterior trunk that also carries motor fibres is the inferior alveolar nerve. [[K5 s. 270]]</li>
    <li>The roots of the auriculotemporal nerve encircle the middle meningeal artery, and the common branch crosses the zygomatic arch in front of the ear, just behind the superficial temporal vessels. [[K5 s. 271]]</li>
    <li>The lingual nerve loops under Wharton's duct and carries both general sensation and chorda tympani taste fibres from the anterior two thirds of the tongue. [[K5 s. 272]]</li>
    <li>A mandibular trunk block also affects the muscles of mastication, whereas an inferior alveolar block numbs the lower teeth and lower lip. [[K5 s. 270]] [[K5 s. 273]]</li>
    <li>Secretomotor fibres to the submandibular and sublingual glands come from VII, and those to the parotid from IX. [[K5 s. 273–274]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="06c"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/06b">← Trigeminal nerve: ganglion, ophthalmic and maxillary branches</a><a href="#/dersler/anatomi/06d">Next: Abducens, facial and vestibulocochlear nerves →</a></nav>
</section>`,
};
