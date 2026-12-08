VERI.sorular = VERI.sorular || {};
VERI.sorular['an07b-1'] = {
  no: 1, kok: 'Bony orbit and its passages', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 303–305]]',
  onermeler: [
    { t: 'The inferior orbital fissure lies between the lesser and greater wings of the sphenoid.', d: false, n: 'The opening between the two wings is the superior fissure; the inferior fissure lies between the greater wing and the maxilla. [[K5 s. 304]]' },
    { t: 'The ophthalmic artery passes through the optic foramen.', d: true, n: 'The ophthalmic artery reaches the orbit through this foramen together with the optic nerve. [[K5 s. 305]]' },
    { t: 'The medial walls of the two orbits lie at right angles to each other.', d: false, n: 'The medial walls are parallel; the two lateral walls are at right angles to each other. [[K5 s. 303–304]]' },
    { t: 'The infraorbital groove becomes a canal in the maxilla.', d: true, n: 'The canal ends at the infraorbital foramen on the anterior surface of the maxilla. [[K5 s. 304]]' },
    { t: 'The ophthalmic veins leave the orbit through the optic foramen.', d: false, n: 'The passage for the superior and inferior ophthalmic veins is the superior orbital fissure. [[K5 s. 305]]' },
  ],
};

VERI.sorular['an07b-2'] = {
  no: 2, kok: 'Eyeball and muscles', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 306–310]]',
  onermeler: [
    { t: 'Aqueous humour passes from the posterior chamber into the anterior chamber through the pupil.', d: true, n: 'The pupil connects the chamber behind the iris with the chamber between the cornea and the iris. [[K5 s. 309]]' },
    { t: 'The optic disc is lateral to the macula.', d: false, n: 'The nerve fibres leave the eye at the optic disc, which lies medial to the macula. [[K5 s. 308]]' },
    { t: 'Both oblique muscles attach to the sclera behind the equator.', d: true, n: 'The obliques attach behind the equator, and the four recti in front of it. [[K5 s. 310]]' },
    { t: 'The superior rectus and inferior oblique together produce pure elevation.', d: true, n: 'The common vertical action of the two muscles is elevation. [[K5 s. 310]]' },
    { t: 'The motor nerve of the lateral rectus is the trochlear nerve.', d: false, n: 'The abducens nerve supplies the lateral rectus and the trochlear nerve supplies the superior oblique. [[K5 s. 310]]' },
  ],
};

VERI.sorular['an07b-3'] = {
  no: 3, kok: 'Lid sensation and orbital blocks', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 305–306]] [[K5 s. 312–314]]',
  onermeler: [
    { t: 'A peribulbar injection is made inside the rectus cone.', d: false, n: 'A peribulbar injection is made outside the cone, and its effect develops by diffusion into the intraconal space. [[K5 s. 306]]' },
    { t: 'The infratrochlear nerve contributes to the sensation of the lower lid.', d: true, n: 'Both the infratrochlear and infraorbital nerves supply sensation to the lower lid. [[K5 s. 312]]' },
    { t: 'The ciliary ganglion lies inside the cone.', d: true, n: 'The ciliary ganglion is one of the autonomic structures of the retrobulbar space. [[K5 s. 305]]' },
    { t: 'In a sub-Tenon injection, increasing the volume makes spread into the muscle sheaths easier.', d: true, n: 'Anaesthetic reaching the muscle sheaths helps to block the motor nerves. [[K5 s. 314]]' },
    { t: 'Intraconal anaesthetic can reach the brainstem along the dural sheath of the optic nerve.', d: true, n: 'The optic nerve sheath is a route by which anaesthetic can spread from the orbit to the brainstem. [[K5 s. 314]]' },
  ],
};

SAYFALAR['dersler/anatomi/07b'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 7 · Lesson 07b', baslik: 'Orbit and its contents',
  lede: 'Orbital anatomy helps in understanding regional blocks for eye surgery, blow-out fractures of the maxilla and frontal head injuries. [[K5 s. 303]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an07b-kemik"><span>01</span>Bony orbit</button>
  <button type="button" data-scroll="an07b-apeks"><span>02</span>Orbital apex</button>
  <button type="button" data-scroll="an07b-kure"><span>03</span>Eyeball</button>
  <button type="button" data-scroll="an07b-fundus"><span>04</span>Retina</button>
  <button type="button" data-scroll="an07b-kas"><span>05</span>Muscles and fascia</button>
  <button type="button" data-scroll="an07b-kapak"><span>06</span>Eyelids</button>
  <button type="button" data-scroll="an07b-gozyasi"><span>07</span>Tears</button>
  <button type="button" data-scroll="an07b-blok"><span>08</span>Blocks</button>
  <button type="button" data-scroll="an07b-p1"><span>09</span>Part I</button>
  <button type="button" data-scroll="an07b-p2"><span>10</span>Part II</button>
  <button type="button" data-scroll="an07b-ozet"><span>11</span>Summary</button>
</nav>

<section class="wrap blk ders-sec" id="an07b-kemik">
  <h2>Bony orbit and its passages</h2>
  <p class="intro">The quadrangular rim of the orbit forms the base of the pyramid, and the optic foramen forms its apex. [[K5 s. 303–304]]</p>
  <div class="viz"><div data-viz="an07b_kemik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">You are looking at the right orbit from the front. [[K5 s. 303–304]] First trace the quadrangular rim, then turn your gaze to the optic foramen at the back of the orbit. [[K5 s. 303–304]] Tell the lacrimal groove on the medial wall from the infraorbital groove, which runs forward on the floor, by its position. [[K5 s. 304–305]]</p></div>
  <h3>Rim and walls</h3>
  <p>The frontal bone, zygoma and maxilla form the orbital rim, which can be palpated. [[K5 s. 303]] The notch in the middle of the lateral margin is where the frontal process of the zygoma meets the zygomatic process of the frontal bone. [[K5 s. 303]] In the middle of the upper margin the notch carrying the supraorbital nerve can be felt, and pressure on it with a fingernail is painful. [[K5 s. 303]]</p>
  <p>A foramen instead of a notch is an exception; in that case pressure with a fingernail is not painful. [[K5 s. 303]] The medial walls on either side of the nasal cavity are parallel and about 2.5 cm apart. [[K5 s. 303]] The two lateral walls are at a right angle to each other. [[K5 s. 304]]</p>
  <p>The medial and lateral walls are each about 5 cm long, and the diameter of the globe is about half of that. [[K5 s. 304]] The volume of the bony orbit is about 30 mL. [[K5 s. 304]] Adding the ethmoid, sphenoid, lacrimal and palatine bones to the three bones of the rim completes the seven bones that form the orbit. [[K5 s. 304]]</p>
  <p>Most of the medial wall is made by the lacrimal bone and the thin orbital plate of the ethmoid. [[K5 s. 304]] In a dry skull the ethmoid air cells can be seen through the translucent plate. [[K5 s. 304]] Along the line of union with the frontal bone are the anterior and posterior ethmoidal foramina. [[K5 s. 304]]</p>
  <p>The posterior crest of the lacrimal groove is more prominent than the anterior one, and the medial check ligament of Tenon’s fascia is attached here. [[K5 s. 305]] In lacrimal sac surgery, keeping to the superficial side of this fascia protects the contents of the orbit. [[K5 s. 305]] The anterior margin of the lacrimal bone and the posterior margin of the frontal process of the maxilla complete the fossa for the sac. [[K5 s. 305]]</p>
  <p>The smallest bony contribution is the orbital process of the palatine bone. [[K5 s. 305]] The process lies at the medial junction of the fissures, between the ethmoid and the orbital surface of the maxilla. [[K5 s. 305]] The loose attachment of the periosteum to the bone allows some parts of the wall to be removed without entering the orbital cavity. [[K5 s. 305]]</p>
  <p>Moving deeper from the orbital rim, follow the anterior end of the cleft in the floor. [[K5 s. 304]] The pathway begins as an open groove, becomes enclosed by bone within the maxilla, and reappears at the infraorbital foramen on the face. [[K5 s. 304]] This continuity shows how the exit on the surface relates to the nerves and vessels of the orbital floor. [[K5 s. 304]]</p>
  <h3>What passes through which opening?</h3>
  <dl class="an07b-liste">
    <div><dt>Optic foramen</dt><dd>The optic nerve and ophthalmic artery pass between the body of the sphenoid and the two roots of the lesser wing. [[K5 s. 304–305]]</dd></div>
    <div><dt>Superior orbital fissure</dt><dd>The upper limb of the V lateral to the optic foramen, lying between the lesser and greater wings of the sphenoid. [[K5 s. 304]] It transmits cranial nerves III, IV, V₁ and VI and the superior and inferior ophthalmic veins. [[K5 s. 305]]</dd></div>
    <div><dt>Inferior orbital fissure</dt><dd>The lower limb of the V, between the greater wing and the maxilla. [[K5 s. 304]] The infraorbital nerve (V₂), artery and vein pass from the groove in the orbital floor into the canal and leave through the foramen on the anterior surface of the maxilla. [[K5 s. 304–305]]</dd></div>
    <div><dt>Ethmoidal foramina</dt><dd>The ethmoidal branches of the nasociliary nerve and the accompanying vessels pass through the posterior and anterior openings into the cranial cavity and the nasal cavity, respectively. [[K5 s. 305]]</dd></div>
    <div><dt>Other passages</dt><dd>The supraorbital nerve (V₁) and vessels pass through the supraorbital notch, and the branches of V₂ of the same names pass through the small zygomaticofacial and zygomaticotemporal canals. [[K5 s. 305]] The lacrimal sac drains into the nose through the nasolacrimal duct. [[K5 s. 305]] [[K5 s. 313]]</dd></div>
  </dl>
</section>

<section class="wrap blk ders-sec" id="an07b-apeks">
  <h2>The tendinous ring at the apex</h2>
  <p class="intro">The tendinous ring, the common origin of the four recti, surrounds the optic foramen and the medial part of the superior orbital fissure. [[K5 s. 310]]</p>
  <div class="viz"><div data-viz="an07b_apeks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The cut end of the nerve in the centre marks the optic canal. [[K5 s. 304–305]] Follow the border of the tendinous ring around it towards the superior orbital fissure. [[K5 s. 310]] This region, where the ring is anchored to bone, is the narrow end of the cone of recti that extends to the globe. [[K5 s. 305–306]] [[K5 s. 310]]</p></div>
  <p>Looking deep from the front, first find the round optic foramen. [[K5 s. 304]] The ophthalmic artery accompanies the optic nerve through this opening. [[K5 s. 305]] Following the superior orbital fissure just lateral to it, you will see that its medial end lies within the common muscle ring. [[K5 s. 304]] [[K5 s. 310]]</p>
  <h3>Follow the muscles forward</h3>
  <dl class="an07b-liste">
    <div><dt>From ring to cone</dt><dd>The superior, inferior, medial and lateral recti diverge towards the globe from their narrow origins at the apex. [[K5 s. 305–306]] [[K5 s. 309–310]] The optic nerve and its sheath lie in the fat between the muscles. [[K5 s. 305–306]]</dd></div>
    <div><dt>Nerves inside the cone</dt><dd>Beside the optic nerve lie the oculomotor and abducens nerves and the nasociliary branch of V₁. [[K5 s. 305]] The ciliary ganglion in the cone is also close to the retrobulbar injection site. [[K5 s. 305]]</dd></div>
    <div><dt>Outside the cone</dt><dd>The trochlear, frontal and lacrimal nerves lie in the area of the extraconal fat. [[K5 s. 306]] The origin of the superior oblique muscle is also just above the common ring of the recti. [[K5 s. 310]]</dd></div>
  </dl>
  <p class="note"><b>Distinguish the two rings.</b> The tendinous ring attached to bone at the back is the origin of the recti. [[K5 s. 310]] The fascial ring in front is formed by thickening of the rectus sheaths, and its lower part becomes the suspensory ligament that supports the globe. [[K5 s. 311]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-kure">
  <h2>Eyeball, chambers and lens</h2>
  <p class="intro">Light entering through the cornea passes through the anterior chamber, pupil, posterior chamber, lens and vitreous chamber to reach the retina. [[K5 s. 306]]</p>
  <div class="viz"><div data-viz="an07b_kure"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the section, after finding the cornea in front and the optic nerve behind, read the wall of the globe from the inside outwards. [[K5 s. 306–308]] The thin vascular choroid lies between the retina next to the vitreous and the sclera outside. [[K5 s. 307–308]] In front, the ciliary region shows how these layers of the wall relate to the suspensory ligament of the lens. [[K5 s. 307]] [[K5 s. 309]]</p></div>
  <h3>Wall of the globe</h3>
  <p>The eye, whose diameters are all just under 25 mm, is made up of two spherical segments of different sizes. [[K5 s. 306]] The transparent bulging front part forms about one sixth of the globe, and the opaque posterior part five sixths. [[K5 s. 306]] The optic nerve enters about 3 mm nasal to the posterior pole. [[K5 s. 306]]</p>
  <dl class="an07b-liste">
    <div><dt>Fibrous coat</dt><dd>The transparent cornea in front becomes the opaque sclera at the sclerocorneal junction. [[K5 s. 306]] The tough sclera maintains the shape of the globe and provides a surface for the attachment of the extraocular muscles. [[K5 s. 306]] Posteriorly, where the optic nerve pierces the sclera, the sclera fuses with the dural sheath. [[K5 s. 306]]</dd></div>
    <div><dt>Vascular coat</dt><dd>The thin, highly vascular choroid, which lines the sclera internally, is pierced posteriorly by the optic nerve. [[K5 s. 307]] Anteriorly the choroid is connected to the iris through the ciliary body. [[K5 s. 307]]</dd></div>
    <div><dt>Ciliary body</dt><dd>Between the fibrous ring continuous with the choroid and the iris lie 60–80 radially arranged ciliary processes. [[K5 s. 307]] Posteriorly these projections are attached to the suspensory ligament of the lens. [[K5 s. 307]] The outer radial and inner circular smooth muscles change the curvature of the lens under the control of parasympathetic fibres travelling with cranial nerve III. [[K5 s. 307]]</dd></div>
    <div><dt>Iris</dt><dd>From front to back, the four layers of the contractile disc surrounding the pupil are a mesothelial covering, a connective tissue stroma with pigment cells, smooth muscle, and a pigmented posterior cell layer. [[K5 s. 307–308]] The posterior layer is continuous with the ciliary part of the retina. [[K5 s. 308]] Sympathetic fibres dilate the pupil through the radial muscle, and parasympathetic fibres in cranial nerve III constrict it through the circular sphincter. [[K5 s. 308]]</dd></div>
  </dl>
  <p>When reading a section of the anterior segment, first find the pupil. [[K5 s. 306–307]] The central opening is the pupil, and the contractile disc around it is the iris. [[K5 s. 307]] The lens lies just behind this opening, and its convex surfaces mark the boundary between the vitreous and the aqueous humour. [[K5 s. 308]]</p>
  <h3>The media on either side of the lens</h3>
  <dl class="an07b-liste">
    <div><dt>Lens</dt><dd>The biconvex lens just behind the iris lies between the aqueous humour and the vitreous. [[K5 s. 308]] Opacities, especially in its central or posterior part (cataract), can impair vision. [[K5 s. 308]]</dd></div>
    <div><dt>Aqueous humour</dt><dd>A plasma filtrate from the vessels of the iris and ciliary body is first secreted into the posterior chamber between the iris and the lens. [[K5 s. 309]] It passes through the pupil into the anterior chamber between the cornea and the iris, and is reabsorbed through the scleral venous sinus (canal of Schlemm) into the ciliary veins. [[K5 s. 309]]</dd></div>
    <div><dt>Vitreous</dt><dd>The clear, fluid gel filling the posterior four fifths of the globe is enclosed by a thin hyaloid membrane. [[K5 s. 309]] The lymph-filled hyaloid canal passes through it. [[K5 s. 309]]</dd></div>
    <div><dt>Accommodation</dt><dd>The ciliary processes attach to the thick anterior part of the hyaloid membrane, and the suspensory ligament arising here is attached to the lens capsule in front of the equator. [[K5 s. 309]] When the radial ciliary fibres contract, the ligament holding the lens in place relaxes and the lens becomes more convex. [[K5 s. 309]]</dd></div>
  </dl>
  <p class="note"><b>Where does the posterior chamber end?</b> Looking from the cornea, you first cross the anterior chamber, then reach the back of the iris through the pupil. [[K5 s. 306–307]] The posterior chamber is the space between the iris and the lens, and the lens is its posterior boundary. [[K5 s. 309]] Once you pass into the large space beyond the lens, you have left the chambers in which the aqueous humour circulates and reached the vitreous enclosed by the hyaloid membrane. [[K5 s. 306–309]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-fundus">
  <h2>Retina and fundus</h2>
  <p class="intro">Light passes through the retina before it reaches the rods and cones. [[K5 s. 306]]</p>
  <div class="viz"><div data-viz="an07b_fundus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">This is an ophthalmoscopic view of the right fundus. [[K5 s. 308]] The pale disc from which the vessels emerge marks the nasal side, and the fovea at the centre of the macula marks the temporal side. [[K5 s. 308]] Point out separately the site where the nerve leaves the retina and the site of central vision. [[K5 s. 308]]</p></div>
  <dl class="an07b-liste">
    <div><dt>Layers</dt><dd>The retina, the inner nervous layer of the eye, lies between the choroid and the hyaloid membrane of the vitreous. [[K5 s. 306]] [[K5 s. 308]] Its outer part is pigmented and its inner part neural, and it ends anteriorly at an irregular margin called the ora serrata. [[K5 s. 308]]</dd></div>
    <div><dt>Path of the impulse</dt><dd>The signal starting in the rods and cones passes through the bipolar neurones of the intermediate layer to the ganglion cells. [[K5 s. 306]] [[K5 s. 308]] The ganglion cell axons form the superficial nerve fibres of the retina and join posteriorly to form the optic nerve, which runs from the orbit to the brain. [[K5 s. 306]] [[K5 s. 308]]</dd></div>
    <div><dt>Central vision</dt><dd>The fovea lies at the centre of the pale yellow macula lutea near the posterior pole. [[K5 s. 307–308]] The macula is responsible for central vision. [[K5 s. 308]]</dd></div>
    <div><dt>Blind spot</dt><dd>The pale optic disc just medial to the macula is where the nerve fibres leave the retina. [[K5 s. 308]] Here the central retinal artery divides into superior and inferior branches, each of which then divides into nasal and temporal branches. [[K5 s. 308]]</dd></div>
  </dl>
  <h3>Find your bearings in the fundus</h3>
  <p>In the right fundus, look for two separate landmarks. [[K5 s. 308]] If you trace the upper and lower vessel branches back to their roots, you arrive at the optic disc. [[K5 s. 308]] Looking temporally from there, you find the macula, which corresponds to the central visual field, and the central fovea within it. [[K5 s. 308]]</p>
  <p>When describing the visual pathway in reverse, start from the disc. [[K5 s. 306]] [[K5 s. 308]] The fibres converging at the disc are ganglion cell axons. The ganglion cells receive input from bipolar neurones, which in turn receive input from rods and cones. [[K5 s. 306]] [[K5 s. 308]] Although the retina has many histological layers, its function can be understood in terms of these three cell groups. [[K5 s. 308]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-kas">
  <h2>Muscles, movements and Tenon’s fascia</h2>
  <p class="intro">The four recti are attached in front of the equator and the two obliques behind it. [[K5 s. 310]]</p>
  <div class="viz"><div data-viz="an07b_kas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">On the upper surface of the right eye, follow the recti forward. [[K5 s. 309–310]] The tendon of the slender superior oblique on the medial wall changes direction at the pulley, whereas the recti attach directly to the sclera. [[K5 s. 310]] The course of the second oblique, which winds around the lower surface, differs from that of the superior oblique. [[K5 s. 310]]</p></div>
  <p>Among the muscles of the orbit, in addition to these six, there is the levator palpebrae superioris, which raises the upper lid. [[K5 s. 309]] [[K5 s. 312]]</p>
  <dl class="an07b-liste">
    <div><dt>Recti</dt><dd>The common tendinous ring surrounds the optic foramen and the medial part of the superior orbital fissure. [[K5 s. 310]] The four recti arise from it and run to the sclera. [[K5 s. 310]] The lateral rectus is supplied by cranial nerve VI, and the other three recti by cranial nerve III. [[K5 s. 310]]</dd></div>
    <div><dt>Superior oblique</dt><dd>It arises just above the ring. [[K5 s. 310]] Its long tendon turns around the fibrous pulley on the medial side of the roof and attaches to the sclera just lateral to the insertion of the superior rectus. [[K5 s. 310]] It is supplied by cranial nerve IV. [[K5 s. 310]]</dd></div>
    <div><dt>Inferior oblique</dt><dd>It arises from the medial side of the orbit, slings under the globe and attaches to the sclera between the superior and lateral recti. [[K5 s. 310]] It is supplied by cranial nerve III. [[K5 s. 310]]</dd></div>
  </dl>
  <h3>Muscle actions from the primary position</h3>
  <dl class="an07b-liste">
    <div><dt>Medial and lateral recti</dt><dd>They work in a single axis. [[K5 s. 310]] The medial rectus produces adduction and the lateral rectus abduction. [[K5 s. 310]]</dd></div>
    <div><dt>Superior and inferior recti</dt><dd>Both produce adduction. [[K5 s. 310]] The superior rectus adds elevation and medial rotation, and the inferior rectus adds depression and lateral rotation. [[K5 s. 310]]</dd></div>
    <div><dt>Superior and inferior obliques</dt><dd>Both produce abduction. [[K5 s. 310]] The superior oblique adds depression and medial rotation, and the inferior oblique adds elevation and lateral rotation. [[K5 s. 310]] The book’s mnemonic, “the tramp’s muscle”, recalls that the superior oblique directs the eye down and out. [[K5 s. 310]]</dd></div>
    <div><dt>Pure vertical movement</dt><dd>The superior rectus and inferior oblique together raise the eye. [[K5 s. 310]] The inferior rectus and superior oblique together lower it. [[K5 s. 310]]</dd></div>
  </dl>
  <p>To explain pure depression with the eye looking straight ahead, put the actions of the inferior rectus and superior oblique side by side. [[K5 s. 310]] Both lower the eye, but the first produces adduction and lateral rotation, and the second abduction and medial rotation. [[K5 s. 310]] These opposing components cancel each other, and the common vertical action remains. [[K5 s. 310]]</p>
  <h3>The sling that carries the globe</h3>
  <p>Tenon’s fascia (vagina bulbi) is a thin sheath extending backwards from the corneoscleral junction. [[K5 s. 310]] At the entry of the optic nerve it fuses with the dural sheath, and it separates the globe from the orbital fat between it and the muscles. [[K5 s. 310]] The muscle tendons pierce Tenon’s fascia, and the fascia turns back over each muscle to form a sheath for it. [[K5 s. 310–311]]</p>
  <p>The rectus sheaths thicken in front, just before they blend with Tenon’s fascia, to form a ring. [[K5 s. 311]] The lower thickening of the ring is the suspensory ligament of the eye. [[K5 s. 311]] Its medial and lateral extensions attach to the bony walls as check ligaments and carry the globe like a hammock. [[K5 s. 311]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-kapak">
  <h2>Eyelids and conjunctiva</h2>
  <p class="intro">The lids are moved by orbicularis oculi and levator palpebrae superioris, and this movement is more marked in the upper lid. [[K5 s. 311–312]]</p>
  <div class="viz"><div data-viz="an07b_kapak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the section, first find the roots of the eyelashes and then move from the free edge of the upper lid to its inner surface. [[K5 s. 311–312]] Just behind the lashes are the openings of the tarsal glands, and on the surface of the lid facing the globe is the conjunctiva. [[K5 s. 312]]</p></div>
  <p>The upper lid is larger and more mobile; apart from the presence of levator palpebrae superioris, the basic structure of the two lids is the same. [[K5 s. 311]]</p>
  <dl class="an07b-liste">
    <div><dt>Outside to inside</dt><dd>After skin and loose connective tissue come the orbicularis fibres, dense fibrous tarsal plates, tarsal glands and conjunctiva. [[K5 s. 311–312]]</dd></div>
    <div><dt>Lid margin</dt><dd>The eyelashes arise at the junction of skin and mucosa. [[K5 s. 312]] Just behind them are the openings of the Meibomian glands, which are large sebaceous glands. [[K5 s. 312]] Their secretion helps to close the fissure when the lids are shut and forms a thin film on the exposed surface of the eye. [[K5 s. 312]] A blocked gland can enlarge and become a cyst. [[K5 s. 312]]</dd></div>
    <div><dt>Ligaments</dt><dd>The medial ends of the tarsal plates are attached by the strong medial palpebral ligament in front of the sac, to the anterior lacrimal crest and to the adjacent frontal process of the maxilla. [[K5 s. 312]] The lateral palpebral ligament reaches the zygoma just inside the orbital rim. [[K5 s. 312]]</dd></div>
    <div><dt>Septum</dt><dd>The thin fibrous septum attached to the periosteum of the orbital rim joins the levator fascia above and the borders of the lower tarsal plate below. [[K5 s. 312]] The preseptal space lies in front of this layer. [[K5 s. 312]]</dd></div>
    <div><dt>Sensation</dt><dd>The upper lid receives sensation from the supraorbital, supratrochlear and lacrimal branches of V₁. [[K5 s. 312]] Sensation of the lower lid is carried by the infraorbital (V₂) and infratrochlear (V₁) nerves. [[K5 s. 312]] Because these branches lie outside the cone, a retrobulbar block does not effectively abolish lid sensation. [[K5 s. 312]] A preseptal approach is more effective for anaesthesia of the lid and conjunctiva. [[K5 s. 312]]</dd></div>
    <div><dt>Conjunctiva</dt><dd>The mucosa lining the inner surface of the lid folds back at the fornix onto the anterior sclera and is continuous with the corneal epithelium. [[K5 s. 312]] It is thicker and more vascular on the lid and thinner over the sclera. [[K5 s. 312]] The lacrimal gland opens into the superior fornix. [[K5 s. 312]]</dd></div>
  </dl>
  <p>In a dissection of the lid, the levator tendon is seen over the upper tarsal plate, the lacrimal artery and nerve at the side, and the supraorbital vessels and nerve at the upper margin. [[K5 s. 311]] In the same section, the extension of the orbital septum to the skeleton of the lid shows why a preseptal injection is made into a space separate from the muscle cone. [[K5 s. 305–306]] [[K5 s. 311–312]]</p>
  <p>The width of the palpebral fissure depends on the tone of orbicularis and levator and on the degree of protrusion of the globe. [[K5 s. 312]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-gozyasi">
  <h2>The path of tears from gland to nose</h2>
  <p class="intro">Tears are secreted into the lateral part of the superior fornix and collected through the two puncta on the medial margins of the lids. [[K5 s. 312]]</p>
  <div class="viz"><div data-viz="an07b_gozyasi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The gland at the upper outer part of the right eye and the sac next to the nose lie on opposite sides of the eye. [[K5 s. 312–313]] Follow the two fine canaliculi starting at the medial margin of the lids, first to the sac and then downwards as a single duct towards the nose. [[K5 s. 312–313]]</p></div>
  <dl class="an07b-liste">
    <div><dt>Gland</dt><dd>The main lobe, lying in the lacrimal fossa at the upper lateral part of the orbit, is similar in size and shape to an almond. [[K5 s. 312]] The small palpebral lobe extends behind the upper lid. [[K5 s. 312]]</dd></div>
    <div><dt>Distribution to the surface</dt><dd>8–12 fine ducts from the gland pass through the palpebral lobe and open into the lateral part of the superior fornix. [[K5 s. 312]] Movements of the lids spread the secretion over the surface of the eye. [[K5 s. 312]]</dd></div>
    <div><dt>Collection</dt><dd>A punctum can be seen on a small lacrimal papilla near the medial margin of each lid. [[K5 s. 312]] From here the upper and lower canaliculi open into the lacrimal sac, which lies in a depression on the medial orbital wall. [[K5 s. 312–313]]</dd></div>
    <div><dt>Drainage into the nose</dt><dd>The sac drains through the nasolacrimal duct, about 12 mm long, into the anterior part of the inferior meatus. [[K5 s. 313]] The duct runs in its own bony canal in the medial wall, and obstruction of it is not uncommon. [[K5 s. 313]]</dd></div>
  </dl>
  <p>In the section, find the septum on the inner side of the nasal cavity and the middle and inferior conchae on its outer wall. [[K5 s. 313]] As you follow the nasolacrimal duct downwards, the inferior concha determines the level at which it ends. [[K5 s. 313]] The duct opens into the anterior part of the meatus beneath the inferior concha, and the adjacent maxillary sinus is a separate cavity. [[K5 s. 313]]</p>
  <p class="note"><b>Point out the two openings.</b> The conjunctival fornix at the upper outer part, where the ducts from the palpebral lobe open, is where the secretion reaches the surface of the eye. [[K5 s. 312]] The small openings of the lids medially are the puncta, where tears leave the surface and enter the canaliculi. [[K5 s. 312–313]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-blok">
  <h2>Orbital compartments and blocks</h2>
  <p class="intro">The orbital septum, the cone formed by the rectus muscles and Tenon’s fascia explain which tissues a local anaesthetic can reach. [[K5 s. 305–306]] [[K5 s. 310]] [[K5 s. 313–314]]</p>
  <div class="viz"><div data-viz="an07b_blok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">One target follows the surface of the globe, and the other two follow the compartments within the orbital fat. [[K5 s. 305–306]] [[K5 s. 313–314]] When comparing the points, state the position of each relative to the sclera, the inferior rectus and the optic nerve within its sheath. [[K5 s. 305–306]] [[K5 s. 310–311]]</p></div>
  <h3>Four anatomical spaces</h3>
  <dl class="an07b-liste">
    <div><dt>Globe and preseptal space</dt><dd>The globe is a compartment in its own right. [[K5 s. 305]] The vertical septum bounding the preseptal space posteriorly is continuous with the connective tissue of the periosteum. [[K5 s. 305]] It is a barrier against extravasation of blood forwards or backwards and against the spread of infection. [[K5 s. 305]]</dd></div>
    <div><dt>Retrobulbar space</dt><dd>It lies behind the septum, inside the muscle cone. [[K5 s. 305]] Nerves II, III and VI, the nasociliary nerve, the autonomic ciliary ganglion and the ophthalmic vessels are here. [[K5 s. 305]] This proximity explains the rapid and effective anaesthesia of an intraconal injection. [[K5 s. 305]]</dd></div>
    <div><dt>Peribulbar space</dt><dd>It lies behind the septum, outside the cone, and contains fewer nerves. [[K5 s. 306]] The lacrimal, frontal and trochlear nerves are in this space. [[K5 s. 306]] An extraconal injection needs a larger volume, and the drug reaches the retrobulbar space by diffusion. [[K5 s. 306]]</dd></div>
  </dl>
  <p>In the section, first find the inferior rectus. [[K5 s. 306]] On the side of the muscle facing into the cone lie the intraconal fat and the optic nerve within its sheath, and on the side facing outwards lies the extraconal fat. [[K5 s. 306]] In the posterior view in K5, the dural sheath and subarachnoid space beside the optic nerve can also be seen. [[K5 s. 309]] Further forwards, at the surface of the globe, Tenon’s fascia closely follows the sclera. [[K5 s. 310–311]]</p>
  <h3>Relation between surgical target and risk</h3>
  <p>The traditional aims were analgesia of the globe, akinesia of the extraocular muscles and a fall in intraocular pressure. [[K5 s. 313]] In phacoemulsification, the lens tissue is broken up with an ultrasonic handpiece and aspirated. [[K5 s. 313]] The spread of this method has reduced the need for retrobulbar block. [[K5 s. 313]] Detailed knowledge of the anatomy of the target area helps the anaesthetist choose the appropriate block. [[K5 s. 313]]</p>
  <p>Most procedures are on the anterior segment and can be performed without a retrobulbar block, which has a higher complication rate. [[K5 s. 313]]</p>
  <dl class="an07b-liste">
    <div><dt>Sub-Tenon</dt><dd>In this approach, which K5 describes as the most commonly used technique, the conjunctiva and Tenon’s capsule are grasped with forceps and opened with a small incision. [[K5 s. 313]] The tip of a blunt, curved needle or cannula reaches the equator of the globe or further posteriorly. [[K5 s. 313]] A small volume (2–5 mL) spreads around the globe under the fascia and produces analgesia. [[K5 s. 314]] A larger volume makes it easier for the drug to spread into the sheaths of the muscles that pierce the fascia and to block the motor nerves within them. [[K5 s. 314]]</dd></div>
    <div><dt>Retrobulbar</dt><dd>The aim is to deliver the anaesthetic inside the muscle cone, which is why the name “intraconal anaesthesia” is more accurate. [[K5 s. 314]] In the intraconal approach, the proximity of the needle and solution to the vessels and the optic nerve increases the risk of intravascular injection, retrobulbar haemorrhage and direct nerve injury. [[K5 s. 314]] The anaesthetic can spread along the optic nerve sheath to the brainstem. [[K5 s. 314]]</dd></div>
    <div><dt>Peribulbar</dt><dd>Many anaesthetists prefer extraconal injection. [[K5 s. 314]] Complications can occur even in experienced hands, but their frequency is thought to be lower than with the intraconal approach. [[K5 s. 314]]</dd></div>
  </dl>
  <p class="note"><b>Why are analgesia and akinesia separated?</b> A small volume given into the sub-Tenon space spreads around the globe and produces analgesia. [[K5 s. 314]] If the drug spreads into the muscle sheaths, it can also reach the motor nerves. [[K5 s. 314]] Lid sensation is a separate question, because the sensory nerves of the upper and lower lids run outside the muscle cone. [[K5 s. 312]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-p1">
  <h2>Part I · Multiple true–false</h2>
  <p>Assess each statement independently.</p>
  <div data-viz="mtf" data-q="an07b-1"></div>
  <div data-viz="mtf" data-q="an07b-2"></div>
  <div data-viz="mtf" data-q="an07b-3"></div>
</section>
<section class="wrap blk ders-sec" id="an07b-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><h3>Opening question</h3><p>You have a section of the orbit in front of you for anterior segment surgery. Point out the targets of three local anaesthetic techniques. In which of them does the optic nerve sheath become particularly important?</p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li>Find the septum in front and the four recti converging towards the apex behind. [[K5 s. 305–306]] [[K5 s. 309–310]]</li>
    <li>Because the optic nerve, ophthalmic vessels and ciliary ganglion lie inside the cone, a retrobulbar block acts rapidly. [[K5 s. 305]]</li>
    <li>In an intraconal injection the risks of haemorrhage, intravascular injection and direct nerve damage increase, and the drug can reach the brainstem along the nerve sheath. [[K5 s. 314]]</li>
    <li>A peribulbar injection is outside the cone and relies on diffusion into the cone with a larger volume. [[K5 s. 306]]</li>
    <li>In the sub-Tenon approach the drug spreads under the fascia surrounding the globe and can also reach the muscle sheaths when the volume is increased. [[K5 s. 313–314]]</li>
  </ol>
  <p class="note"><b>Draw it.</b> In a single section, place the globe, Tenon’s fascia, the optic nerve sheath and the muscle cone, and mark the three injection planes. [[K5 s. 305–306]] [[K5 s. 310]] [[K5 s. 313–314]]</p>
  <h3>Possible follow-up questions</h3><ul><li>Why may lid sensation persist after a retrobulbar block?</li><li>Which two muscles work together in pure elevation?</li><li>By which different routes do the aqueous humour and tears drain?</li></ul>
</section>
<section class="wrap blk ders-sec" id="an07b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The optic canal is shared by the optic nerve and ophthalmic artery, and the superior orbital fissure by the ocular motor nerves, V₁ and the ophthalmic veins. [[K5 s. 305]]</li>
    <li>Aqueous humour in the posterior chamber passes through the pupil into the anterior chamber and returns to the veins through the canal of Schlemm. [[K5 s. 309]]</li>
    <li>The macula corresponds to central vision, and the optic disc medial to it to the blind spot. [[K5 s. 308]]</li>
    <li>In pure elevation the superior rectus and inferior oblique work together, and in pure depression the inferior rectus and superior oblique. [[K5 s. 310]]</li>
    <li>Tears pass from the medial puncta to the sac and from there to the anterior part of the inferior meatus. [[K5 s. 312–313]]</li>
    <li>The muscle cone separates the retrobulbar and peribulbar targets, whereas the target of the sub-Tenon approach is beneath the fascial sheath of the globe. [[K5 s. 305–306]] [[K5 s. 313–314]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="07b"></div>
  <nav class="ders-gec"><a href="#/dersler/anatomi/07a">← Thoracic inlet and antecubital fossa</a><a href="#/dersler/anatomi/07c">Next: Abdominal wall →</a></nav>
</section>`,
};
