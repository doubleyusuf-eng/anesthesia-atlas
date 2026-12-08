VERI.sorular = VERI.sorular || {};
VERI.sorular['an06a-1'] = {
  no: 1, kok: 'Olfactory pathway and nuclear columns', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 245–248]]',
  onermeler: [
    { t: 'The fibres of nerve I begin in a peripheral sensory ganglion.', d: false, n: 'The cell body is that of the receptor neuron in the olfactory mucosa. [[K5 s. 247–248]]' },
    { t: 'The branchial efferent column has no counterpart in the spinal cord.', d: true, n: 'This column supplies motor fibres to the muscles of the head derived from the branchial arches. [[K5 s. 245]]' },
    { t: 'Olfactory fibres synapse with mitral cells after crossing the cribriform plate.', d: true, n: 'The dendrites of the mitral cells in the bulb receive the receptor axons. [[K5 s. 248]]' },
    { t: 'The taste fibres of VII end in the superior salivary nucleus.', d: false, n: 'The chorda tympani carries taste fibres to the nucleus of the tractus solitarius. [[K5 s. 246]]' },
    { t: 'The fibres running backwards in the olfactory tract are axons of the receptor cell.', d: false, n: 'The axons in the tract belong to the mitral cells. [[K5 s. 248]]' },
  ],
};
VERI.sorular['an06a-2'] = {
  no: 2, kok: 'Optic nerve and visual field', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 249–250]]',
  onermeler: [
    { t: 'The ciliary ganglion lies lateral to the optic nerve in the orbit.', d: true, n: 'The ganglion lies lateral to the nerve as the nerve runs through the orbital fat. [[K5 s. 250]]' },
    { t: 'The central vessels of the retina enter the optic nerve superolaterally.', d: false, n: 'The vessels enter inferomedially, in the middle of the intra-orbital course. [[K5 s. 250]]' },
    { t: 'The retinal fibres carrying information from the temporal visual field cross at the chiasma.', d: true, n: 'The temporal field projects onto the medial retina, and the fibres from this part pass to the opposite tract. [[K5 s. 250]]' },
    { t: 'The meningeal sheaths of the optic nerve fuse with the sclera.', d: true, n: 'At the globe, the meninges surrounding the optic nerve are continuous with the connective tissue of the sclera. [[K5 s. 249]]' },
    { t: 'The upper retina is represented in the lower lip of the calcarine fissure.', d: false, n: 'The upper retina is represented in the upper lip. [[K5 s. 250]]' },
  ],
};
VERI.sorular['an06a-3'] = {
  no: 3, kok: 'III and IV at the entrance to the orbit', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 251–254]]',
  onermeler: [
    { t: 'IV passes through the common tendinous ring of the recti.', d: false, n: 'IV passes through the fissure lateral to the ring. [[K5 s. 253–254]]' },
    { t: 'The superior branch of III goes to levator palpebrae superioris.', d: true, n: 'The same division also supplies the superior rectus. [[K5 s. 252]]' },
    { t: 'The inferior oblique branch of III carries parasympathetic fibres to the ciliary ganglion.', d: true, n: 'The preganglionic fibres follow the branch of the inferior branch that goes to the inferior oblique muscle. [[K5 s. 251–252]]' },
    { t: 'The fibres of IV decussate in the superior medullary velum.', d: true, n: 'The fibres turn dorsally around the aqueduct and then decussate. [[K5 s. 253]]' },
    { t: 'Division of III can cause divergent squint.', d: true, n: 'The action of lateral rectus and superior oblique is unopposed. [[K5 s. 253]]' },
  ],
};

SAYFALAR['dersler/anatomi/06a'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 6 · Lesson 06a', baslik: 'Introduction to the cranial nerves and nerves I–IV',
  lede: 'From loss of smell to visual field defects and double vision, trace the anatomical pathway that explains the examination finding.',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an06a-taban">Base of brain</button>
  <button type="button" data-scroll="an06a-lamina">Nuclei</button>
  <button type="button" data-scroll="an06a-koku">Smell</button>
  <button type="button" data-scroll="an06a-retina">Retina</button>
  <button type="button" data-scroll="an06a-kiazma">Chiasma</button>
  <button type="button" data-scroll="an06a-okulomotor">Midbrain</button>
  <button type="button" data-scroll="an06a-kavernoz">Orbital entrance</button>
  <button type="button" data-scroll="an06a-troklear">Trochlear</button>
  <button type="button" data-scroll="an06a-p1">Part I</button>
  <button type="button" data-scroll="an06a-p2">Part II</button>
  <button type="button" data-scroll="an06a-ozet">Summary</button>
</nav>

<section class="wrap blk ders-sec" id="an06a-taban">
<h2>Nerve roots at the base of the brain</h2>
<p class="intro">The twelve pairs of cranial nerves arise from the brain, and the spinal nerves from the spinal cord. [[K5 s. 245]] The first two pairs differ in structure. [[K5 s. 245]]</p>
<div class="viz"><div class="viz-head"><h3>Nerve roots at the base of the brain</h3></div><div data-viz="an06a_taban"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Nerve I is formed by the unmyelinated central processes of sensory cells. [[K5 s. 245]] Nerve II is a tract that grows out from the brain as the eye develops. [[K5 s. 245]] To understand the remaining ten pairs, look at which cell columns their fibres connect with. [[K5 s. 245–247]]</p>
<p><b>Follow the vessels.</b> In the K5 view of the base of the brain, the circle of Willis, the internal carotid artery, the anterior, middle and posterior cerebral arteries and the anterior and posterior communicating arteries are visible near the nerve roots. [[K5 s. 246]] On the brainstem side the vertebral, basilar, anterior spinal, superior cerebellar, anterior inferior and posterior inferior cerebellar arteries are shown. [[K5 s. 246]]</p>
<h3>When describing the origin of a nerve</h3>
<p>For the first nerve, the “origin” is the receptor cell in the nasal mucosa; for the second, it is the ganglion cell of the retina. [[K5 s. 247–249]] The fine bundles of nerve I reach the bulb, and the long structure behind the bulb is the olfactory tract. [[K5 s. 248]] In nerve II, the part from the eye to the chiasma is the optic nerve, and the part running backwards after the chiasma is the optic tract. [[K5 s. 250–251]]</p>
</section>
<section class="wrap blk ders-sec" id="an06a-lamina">
<h2>From the primitive hindbrain to the nuclear columns</h2>
<p class="intro">The groove that separates the sensory and motor areas of the primitive hindbrain is a starting point for understanding the adult nuclear groups. [[K5 s. 245–247]]</p>
<div class="viz"><div class="viz-head"><h3>Transverse section of the hindbrain tube</h3></div><div data-viz="an06a_lamina"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The book describes the nuclei of the “true” cranial nerves as lying in the pons and medulla. [[K5 s. 245]] In the spinal cord, sensory fibres enter the posterior grey column, and postsynaptic efferent fibres leave from cells of the anterior grey column. [[K5 s. 245]] In the tube-shaped primitive hindbrain too, the sensory cells lie in the dorsal alar lamina and the motor cells in the ventral basal lamina. [[K5 s. 245]] The sulcus limitans marks the boundary between the two laminae. [[K5 s. 245]]</p>
<p>At the level of the future pons, as the pontine flexure forms, the roof is stretched, the cavity flattens and the fourth ventricle takes shape. [[K5 s. 245]] During the development of the pons and medulla, the two laminae keep their functional identity. [[K5 s. 245–247]]</p>
<h3>The three interrupted motor columns of the basal lamina</h3>
<dl class="an06a-liste">
<dt>Somatic efferent</dt><dd>This is the most ventral column and corresponds to the anterior horn of the spinal cord. [[K5 s. 245]] Fibres from this column travel in nerves III, IV, VI and XII to supply the extra-ocular and tongue muscles derived from myotomes. [[K5 s. 245]]</dd>
<dt>Branchial efferent</dt><dd>It lies slightly more dorsally and has no counterpart in the spinal cord. [[K5 s. 245]] Muscles of arch origin are supplied in turn by V (1st arch), VII (2nd arch), IX (3rd arch) and the nucleus ambiguus of X (4th and 6th arches). [[K5 s. 245]]</dd>
<dt>General visceral efferent</dt><dd>The most dorsal motor column acts as an autonomic column, like the lateral grey column of the spinal cord. [[K5 s. 246]] The sources of the cranial parasympathetic outflow are the Edinger–Westphal nucleus of III, the superior salivary nucleus of VII, the inferior salivary nucleus of IX and the dorsal motor nucleus of X. [[K5 s. 246]]</dd></dl>
<h3>The four sensory columns of the alar lamina</h3>
<ol class="ozet"><li><b>Special somatic afferent.</b> The most dorsal column, the audito-lateral column, relays signals from the cochlea and vestibular apparatus at a synapse. [[K5 s. 246–247]]</li>
<li><b>General somatic afferent.</b> The next column contains the nuclei of V, which receive sensation from the face. [[K5 s. 246–247]]</li>
<li><b>Special visceral afferent.</b> Taste fibres travel in the chorda tympani of VII and in nerves IX and X to reach the nucleus of the tractus solitarius in the central grey matter of the medulla. [[K5 s. 246]]</li>
<li><b>General visceral afferent.</b> The column closest to the equator of the medulla receives visceral sensation and is represented by the sensory component of the dorsal nucleus of the vagus. [[K5 s. 246]]</li></ol>

<h3>How can one nerve occupy more than one column?</h3>
<p>The column name defines the direction and target of the fibre. [[K5 s. 245–247]] For example, the fibres of VII to the muscles of the second arch are branchial efferent, the fibres arising from the superior salivary nucleus are general visceral efferent, and the taste fibres from the chorda tympani belong to the special visceral afferent group. [[K5 s. 245–247]]</p>
<p>In III the same distinction can be made in the eye. [[K5 s. 245–246]] [[K5 s. 251]] The command to the extra-ocular muscles reaches striated muscle of myotome origin, whereas the command to the pupillary sphincter passes through the Edinger–Westphal nucleus and the ciliary ganglion. [[K5 s. 245–246]] [[K5 s. 251–252]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-koku">
<h2>I · From the olfactory mucosa to the bulb</h2>
<p class="intro">The receptor cell in the olfactory mucosa is itself the first neuron in the pathway. [[K5 s. 247–248]]</p>
<div class="viz"><div class="viz-head"><h3>Olfactory fibres in the roof of the nose</h3></div><div data-viz="an06a_koku"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In a typical sensory cranial nerve, the cell body lies in a ganglion and a peripheral process runs to the receptor. [[K5 s. 247–248]] The olfactory nerve, however, is formed by the central processes of the receptors in the superior concha and the upper part of the septum. [[K5 s. 247–248]]</p>
<ol class="ozet"><li>About 20 small bundles ascend and pass through the openings in the cribriform plate of the ethmoid. [[K5 s. 248]]</li>
<li>The first synapse is in the bulb, on the dendrites of the mitral cells. [[K5 s. 248]] The axons of these cells run backwards in the olfactory tract to the cortex of the uncus and the region of the anterior perforated space. [[K5 s. 248]]</li>
<li>K5 describes the subsequent course as uncertain and states that the hippocampus–fornix system has no direct connection with smell. [[K5 s. 248]]</li></ol>
<h3>Localising loss of smell</h3><p>The sense of smell, which is relatively poorly developed in humans, is easily impaired when the mucosa is widely affected, as in a common cold. [[K5 s. 248]] Unilateral anosmia may suggest a frontal lobe tumour. [[K5 s. 248]] In tumours of the uncus, an uncinate fit may occur, with olfactory hallucinations, impaired consciousness and involuntary chewing movements. [[K5 s. 248–249]]</p>
<p>After head injury, especially a fracture of the anterior cranial fossa, bilateral anosmia due to disruption of nerve I is common. [[K5 s. 249]] At the cribriform plate, the meningeal sheath surrounding the bundles fuses externally with the neurilemma. [[K5 s. 249]] Infection can spread from the nose into the subarachnoid space along this route. [[K5 s. 249]]</p>
<p><b>One passage, two clinical consequences.</b> When explaining why smell is lost after an anterior fossa fracture, point to the axons in the cribriform openings. [[K5 s. 248–249]] When asked how nasal infection can reach the cranial cavity, direct attention to the sheath surrounding the same bundles and its continuity with the subarachnoid space. [[K5 s. 249]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-retina">
<h2>II · Retina and optic nerve</h2>
<p class="intro">The ganglion cell axons from all regions of the retina join at the optic disc and pass through the sclera to form the optic nerve. [[K5 s. 249]]</p>
<div class="viz"><div class="viz-head"><h3>Cell layers of the retina</h3></div><div data-viz="an06a_retina"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The optic nerve and retina develop from a lateral diverticulum of the forebrain. [[K5 s. 249]] The optic nerve is an extension of the cerebrum. Its fibres lack a neurilemma and, like other brain tissue, cannot regenerate after division. [[K5 s. 249]]</p>
<p><b>Three functional stages in the retina.</b> The rods and cones form the receptor layer, and the bipolar cells in the middle connect to the ganglion cells. [[K5 s. 249]] From the vitreous towards the choroid are seen the internal limiting membrane, the optic nerve fibre layer, the ganglion cells, the inner plexiform layer, the inner nuclear layer of the bipolar cells and the outer plexiform layer. [[K5 s. 249]] Further out lie the rods and cones, the pigment cells and the choroid. [[K5 s. 249]]</p>
<p><b>The anatomy of papilloedema.</b> The meninges and subarachnoid space surround the optic nerve, and the meninges fuse anteriorly with the connective tissue of the sclera. [[K5 s. 249]] Papilloedema can develop when raised cerebrospinal fluid pressure is transmitted along this space to the nerve and impedes venous drainage by compression. [[K5 s. 249]]</p>
<dl class="an06a-liste"><dt>Within the orbit · about 2.5 cm</dt><dd>The nerve runs backwards and medially in the orbital fat surrounded by the rectus muscles. [[K5 s. 250]] The ciliary ganglion lies lateral to the nerve. [[K5 s. 250]] The central artery and vein of the retina enter the nerve inferomedially in the middle of this course and run forwards in its centre. [[K5 s. 250]]</dd>
<dt>Optic foramen</dt><dd>The nerve passes superomedial to the ophthalmic artery and reaches the optic groove on the dorsal surface of the body of the sphenoid. [[K5 s. 250]]</dd>
<dt>Within the skull · 1.25 cm</dt><dd>The optic nerve runs medial to the internal carotid artery to the chiasma. [[K5 s. 250]]</dd></dl>
<p><b>Distinguish the two arterial relations.</b> The vessel that enters the middle of the optic nerve and runs forwards within it is the central artery of the retina, with the central vein beside it. [[K5 s. 250]] To describe the position of the ophthalmic artery, locate the artery alongside the nerve in the optic foramen, outside the nerve itself. [[K5 s. 250]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-kiazma">
<h2>II · Chiasma and visual fields</h2>
<p class="intro">At the chiasma, whether a fibre crosses is determined by the half of the retina from which it comes. [[K5 s. 250]]</p>
<div class="viz"><div class="viz-head"><h3>From the two eyes to the optic tracts</h3></div><div data-viz="an06a_kiazma"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The image of the temporal visual field falls on the medial retina, and all fibres of this half cross to the opposite optic tract. [[K5 s. 250]] The fibres of the lateral retinal half, which receives the image of the nasal field, stay in the tract of the same side. [[K5 s. 250]]</p>
<p><b>To the visual cortex.</b> Most fibres synapse in the six-layered lateral geniculate body of the thalamus. [[K5 s. 250]] The optic radiation leaving it curves laterally and backwards to reach the striate area on either side of the calcarine fissure in the occipital cortex. [[K5 s. 250]] The upper retina is represented in the upper lip of the fissure and the lower retina in the lower lip. [[K5 s. 250]] The share of the cortex given to the central retina is much larger than that of the periphery, and this difference is related to the high visual acuity of the macula. [[K5 s. 250]]</p>
<p><b>Reflex connections.</b> A smaller group of fibres goes to the superior colliculus without relaying in the lateral geniculate body. [[K5 s. 250]] K5 shows connections from the superior colliculus to nerves III, IV, VI and XI in relation to reflex head and eye movements and to light and pupillary responses. [[K5 s. 251]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Site of lesion</th><th>Expected visual field loss</th></tr></thead><tbody>
<tr><td>Retina or optic nerve</td><td>Unilateral loss in the corresponding area. [[K5 s. 250]]</td></tr>
<tr><td>Optic chiasma</td><td>For example, if an enlarging pituitary tumour affects the crossing fibres, both temporal fields are lost (bitemporal hemianopia). [[K5 s. 250]]</td></tr>
<tr><td>Optic tract or more central pathway</td><td>Loss on the same side of the visual field of both eyes (homonymous defect). [[K5 s. 250]]</td></tr></tbody></table></div>
<h3>Work out the side from one fibre</h3>
<p>The image from the temporal field of the right eye falls on the right medial retina; the fibre runs in the right optic nerve and crosses to the left tract at the chiasma. [[K5 s. 250]] Fibres from the lateral retina of the left eye, which have not crossed, join the same tract. [[K5 s. 250]] Thus a lesion of the left optic tract affects the temporal field of the right eye and the nasal field of the left eye together. [[K5 s. 250]]</p>
<p>When a pituitary tumour affects the crossing at the chiasma, information from the medial retina of both eyes is interrupted. [[K5 s. 250]] For this reason the loss is named not after the retinal halves but after the two temporal fields that the patient cannot see. [[K5 s. 250]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-okulomotor">
<h2>III · Exit from the midbrain and control of eye movements</h2>
<p class="intro">The somatic motor nucleus of nerve III and the adjacent parasympathetic Edinger–Westphal nucleus lie in the floor of the aqueduct at the level of the superior colliculus. [[K5 s. 251]]</p>
<div class="viz"><div class="viz-head"><h3>Collicular levels in the brainstem</h3></div><div data-viz="an06a_okulomotor"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>III supplies all the extra-ocular muscles except the lateral rectus and superior oblique. [[K5 s. 251]] Fibres from the two nuclei pass vertically through the tegmentum and emerge just medial to the cerebral peduncle. [[K5 s. 251]] In the K5 section at this level, the tectum and aqueduct are seen, with the red nucleus, substantia nigra and the peduncle carrying the pyramidal tract lying more ventrally. [[K5 s. 252]]</p>
<p>At this level K5 also shows the medial lemniscus, the decussation of the rubrospinal tract and the mamillary body as neighbouring structures. [[K5 s. 252]]</p>
<h3>How do III, IV and VI work together?</h3><p>The somatic efferent nuclei of these three nerves share the same central connections. [[K5 s. 251]]</p>
<dl class="an06a-liste"><dt>Voluntary gaze</dt><dd>The command comes from the opposite motor cortex and descends in the pyramidal tract. [[K5 s. 251]]</dd><dt>Visual reflex movements</dt><dd>The occipital visual cortex connects to the nuclei controlling eye movements via the superior colliculus and the tectobulbar tract. [[K5 s. 251]]</dd><dt>Vestibular reflex movements</dt><dd>Impulses from the vestibular part of VIII reach these nuclei via the medial longitudinal bundle. [[K5 s. 251]]</dd></dl>
<div class="note plain"><b>Atlas note.</b> The book describes the light reflex fibres from the optic nerve to the Edinger–Westphal nucleus as passing via the superior colliculus. [[K5 s. 251]] The relay station in the pupillary light reflex is the pretectal area.</div>
<p><b>Describe the nucleus and the surface exit separately.</b> The aqueduct and superior colliculus serve to place the cell bodies of III in the section. [[K5 s. 251–252]] Once the fibres have passed through the tegmentum, the cerebral peduncle serves as a landmark for describing where the nerve emerges from the brainstem. [[K5 s. 251]] For IV, the answers to the same two questions are the level of the inferior colliculus and the dorsal exit just behind the colliculus. [[K5 s. 253]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-kavernoz">
<h2>III · From the cavernous sinus to the orbit</h2>
<p class="intro">Nerve III runs forwards between the posterior cerebral and superior cerebellar arteries, pierces the dura and enters the lateral wall of the cavernous sinus. [[K5 s. 252]]</p>
<div class="viz"><div class="viz-head"><h3>Two passages at the apex of the orbit</h3></div><div data-viz="an06a_kavernoz"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In the lateral wall of the cavernous sinus, III, IV, V₁ and V₂ are arranged from above downwards. [[K5 s. 252]] VI and the internal carotid artery lie within the cavernous sinus, with the pituitary medially and the sphenoid sinus below. [[K5 s. 252]]</p>
<p>III divides into two branches before reaching the superior orbital fissure. [[K5 s. 252]] Both branches enter the orbit through the common tendinous ring of the recti as they pass through the fissure. [[K5 s. 252]] At the entrance to the orbit the levator palpebrae, superior oblique, and the superior, medial, inferior and lateral rectus muscles are seen. [[K5 s. 250]] The superior and inferior ophthalmic veins and the lacrimal, frontal and nasociliary branches of V are also neighbours. [[K5 s. 250]]</p>
<dl class="an06a-liste"><dt>Superior branch</dt><dd>It runs lateral to the optic nerve and supplies the superior rectus and levator palpebrae superioris, which raises the upper eyelid. [[K5 s. 252]]</dd><dt>Inferior branch</dt><dd>It goes to the medial rectus, inferior rectus and inferior oblique. [[K5 s. 252]] The branch to inferior oblique carries preganglionic parasympathetic fibres for the pupillary sphincter and ciliary muscle to the ciliary ganglion. [[K5 s. 251–252]]</dd></dl>
<h3>If III is completely divided</h3>
<ul class="ozet"><li>Paralysis of the levator causes the upper eyelid to droop (ptosis). [[K5 s. 253]]</li><li>The lateral rectus and superior oblique remain active, so the eye turns outwards and a divergent squint develops. [[K5 s. 251–253]]</li><li>The pupil dilates because the sympathetic dilator action is unopposed. [[K5 s. 253]]</li><li>The accommodation–convergence and light reflexes are lost, and the patient has double vision. [[K5 s. 253]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book attributes the loss of the accommodation–convergence and light reflexes together to paralysis of the ciliary muscle. [[K5 s. 253]] In near vision the ciliary muscle provides accommodation and the medial recti provide convergence, and in response to light the sphincter constricts the pupil.</div>
<p><b>Link the examination to the branches.</b> Asking the patient to raise the upper lid tests the somatic motor function of the superior branch, whereas constriction of the pupil to light tests the function of the parasympathetic fibres carried with the inferior branch. [[K5 s. 251–253]] After complete division of III, both functions are lost, but muscles supplied by other nerves continue to act on the globe. [[K5 s. 251–253]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-troklear">
<h2>IV · From the dorsal exit to the superior oblique</h2>
<p class="intro">Nerve IV, the thinnest cranial nerve, has the superior oblique as its only muscle target. [[K5 s. 253]]</p>
<div class="viz"><div class="viz-head"><h3>Superior oblique from the roof of the orbit</h3></div><div data-viz="an06a_troklear"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The somatic efferent nucleus lies just below the aqueduct, as with III, but at the level of the inferior colliculus. [[K5 s. 253]] It shares its central connections with III and VI. [[K5 s. 251–253]]</p>
<ol class="ozet"><li><b>Decussation.</b> The fibres turn dorsally around the aqueduct and decussate in the superior medullary velum. [[K5 s. 253]] The section at this level shows the mesencephalic nucleus of V, the medial longitudinal bundle, the lateral and medial lemnisci, the decussation of the superior cerebellar peduncles and the pons. [[K5 s. 253]]</li>
<li><b>Exit from the brainstem.</b> The nerve emerges just behind the inferior colliculus, winds around the cerebral peduncle, passes forwards between the posterior cerebral and superior cerebellar arteries and pierces the dura. [[K5 s. 253]]</li>
<li><b>Cavernous sinus.</b> It runs in the lateral wall between III and the ophthalmic nerve. [[K5 s. 253]]</li>
<li><b>Orbit.</b> It passes lateral to the common tendinous ring at the superior orbital fissure, turns medially over the optic nerve and enters the superior oblique. [[K5 s. 253–254]]</li></ol>
<div class="note plain"><b>Atlas note.</b> The book describes the diplopia due to superior oblique paralysis in a lesion of IV as occurring on looking downwards and outwards. [[K5 s. 254]] The superior oblique depresses the eye most effectively in adduction, so looking downwards and inwards reveals the deficit.</div>
<p><b>Compare III and IV along their course.</b> Both nerves pass between the same pair of arteries and follow the lateral wall of the cavernous sinus. [[K5 s. 252–253]] At the entrance to the orbit, you can tell which nerve you are following from its position relative to the common tendinous ring. [[K5 s. 252–254]] Within the orbit, too, the superior branch of III runs lateral to the optic nerve, whereas IV crosses medially over the optic nerve. [[K5 s. 252–254]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-p1">
<h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="an06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an06a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an06a-p2">
<h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>A patient has a drooping upper eyelid, a dilated pupil and an eye turned outwards. A complete lesion of which nerve would explain all three findings? Trace the nerve from its nucleus to the orbit.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The somatic and Edinger–Westphal nuclei of nerve III lie at the level of the superior colliculus. [[K5 s. 251]]</li>
<li>The fibres emerge medial to the peduncle and pass between the posterior cerebral and superior cerebellar arteries into the lateral wall of the cavernous sinus. [[K5 s. 251–252]]</li>
<li>Both divisions pass through the common tendinous ring at the superior orbital fissure. [[K5 s. 252]] Loss of levator innervation by the superior branch explains the ptosis. [[K5 s. 252–253]]</li>
<li>The parasympathetic input to the pupillary sphincter is interrupted and the pupil dilates. [[K5 s. 251–253]] The lateral rectus and superior oblique remain active and turn the eye outwards. [[K5 s. 253]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> At the apex of the orbit, mark the optic foramen, the superior orbital fissure and the tendinous ring. Place II and the ophthalmic artery in the foramen, the divisions of III inside the ring and IV lateral to it. [[K5 s. 250–254]]</div>
<div class="note plain"><b>Further questions</b><ul><li>Which visual fields are affected by pressure on the chiasma?</li><li>How does the space surrounding the optic nerve explain papilloedema?</li><li>How can an anterior fossa fracture cause loss of smell?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an06a-ozet">
<h2>Summary</h2><ul class="ozet">
<li>In the olfactory pathway, receptor axons pass through the cribriform plate and reach the mitral cells in the bulb. [[K5 s. 248]]</li>
<li>When localising visual loss, distinguish loss in one eye, loss of both temporal fields and a homonymous defect. [[K5 s. 250]]</li>
<li>Both divisions of III pass through the ring, whereas IV passes lateral to the ring and goes to the superior oblique. [[K5 s. 252–254]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/05">← Autonomic nervous system</a><a href="#/dersler/anatomi/06b">Next: Trigeminal nerve: ganglion, ophthalmic and maxillary divisions →</a></nav>
</section>`,
};
