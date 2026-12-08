VERI.sorular = VERI.sorular || {};
VERI.sorular['an08-1'] = {
  no: 1, kok: 'From the periphery to the spinal cord', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 324–328]]',
  onermeler: [
    { t: 'The fast pain felt within the first 50 ms is carried by C fibres.', d: false, n: 'This first, sharp pain is carried by Aδ fibres. [[K5 s. 324–325]]' },
    { t: 'About 95% of the C fibres in the skin are polymodal nociceptors.', d: true, n: 'This proportion is specific to cutaneous C fibres. [[K5 s. 325]]' },
    { t: 'Visceral afferents make up the majority of dorsal root fibres.', d: false, n: 'They account for less than 10% of dorsal root fibres. [[K5 s. 326]]' },
    { t: 'Aδ fibres may travel one or two segments from the level of entry in Lissauer\'s tract.', d: true, n: 'This short course can run in both the rostral and caudal directions. [[K5 s. 328]]' },
    { t: 'The periosteum has a relatively high response threshold for noxious stimuli.', d: false, n: 'The periosteum has a low threshold, whereas C fibre endings in muscle have a high threshold for mechanical stress. [[K5 s. 326]]' },
  ],
};
VERI.sorular['an08-2'] = {
  no: 2, kok: 'Ascending nociceptive pathways', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 327–329]]',
  onermeler: [
    { t: 'Spinothalamic axons may cross through the ventral white commissure.', d: true, n: 'The decussation usually occurs within one or two segments. [[K5 s. 328]]' },
    { t: 'Sacral fibres run most medially in the spinothalamic tract.', d: false, n: 'Sacral fibres are lateral, and new fibres are added medially. [[K5 s. 328]]' },
    { t: 'Spinoreticular fibres are thinner and slower than spinothalamic fibres.', d: true, n: 'The spinoreticular system is also polysynaptic. [[K5 s. 329]]' },
    { t: 'Section of the spinothalamic tract causes contralateral hypoalgesia in every case.', d: false, n: 'Contralateral hypoalgesia is seen in 80–90% of cases. [[K5 s. 328–329]]' },
    { t: 'The insula appears to play a role in both sensory discrimination and the emotional dimension of pain.', d: true, n: 'The insula appears to take part in the functions of both the medial and lateral systems. [[K5 s. 329]]' },
  ],
};
VERI.sorular['an08-3'] = {
  no: 3, kok: 'Descending control, the spinal gate and plasticity', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 330–333]]',
  onermeler: [
    { t: 'Activity of large-diameter touch fibres tends to open the spinal gate.', d: false, n: 'Intense touch and pressure input can suppress nociceptive transmission from small fibres. [[K5 s. 332]]' },
    { t: 'The spinal endings of the direct hypothalamospinal system are concentrated in laminae I and X.', d: true, n: 'This system also reaches the dorsal horn of the medulla. [[K5 s. 331]]' },
    { t: 'PAG stimulation can produce analgesia without other sensory or motor effects.', d: true, n: 'Electrical stimulation of the PAG can produce powerful analgesia. [[K5 s. 330]]' },
    { t: 'In the late phase of central sensitisation, protein production changes.', d: true, n: 'In the early phase, spinal synaptic connections change. [[K5 s. 332]]' },
    { t: 'Parasympathetic nerves to the bladder may contain afferent fibres.', d: true, n: 'Afferent fibres have been demonstrated in both the sympathetic and parasympathetic nerves of the bladder. [[K5 s. 333]]' },
  ],
};

const AN08_NAV = [
  ['deri', 'Peripheral ending'], ['vissera', 'Visceral pain'], ['boynuz', 'Dorsal horn'],
  ['yol', 'Ascending pathways'], ['matriks', 'Pain matrix'], ['inhibisyon', 'Descending control'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/anatomi/08'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 8', baslik: 'Anatomy of pain',
  lede: 'How do we locate an injury, and why do we feel the same stimulus more intensely at another time? Connections extending from the peripheral nerve ending to the dorsal horn, the thalamus and the cortex shape both where we feel pain and the emotion it evokes. [[K5 s. 323]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AN08_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an08-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an08-deri">
<h2>From the free nerve ending to first pain</h2>
<p class="intro">When we injure a finger, we may first feel a brief, sharp pain, followed by a longer-lasting burning sensation. [[K5 s. 324–325]]</p>
<div class="viz"><div class="viz-head"><h3>Terminal branches of a primary afferent in the skin</h3></div><div data-viz="an08_deri"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>As the primary afferent axon branches, it loses its perineural sheath and free nerve endings emerge. [[K5 s. 324]] Stimulation of these nociceptors by mechanical, thermal or chemical energy is called <b>nociception</b>. [[K5 s. 324]] Mediators released by cell damage initiate electrical activity in the primary afferent. [[K5 s. 323]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Comparison of afferent fibres</caption><thead><tr><th>Feature</th><th>Aδ</th><th>C</th></tr></thead><tbody>
<tr><th>Diameter and velocity</th><td>1–4 µm, 5–30 m/s. [[K5 s. 325]]</td><td>Thinner than 1.5 µm, 0.5–2 m/s. [[K5 s. 325]]</td></tr>
<tr><th>Response</th><td>About a quarter are nociceptive. [[K5 s. 324–325]] In response to noxious mechanical or thermal stimuli, they contribute to the fast pain within the first 50 ms and to the protective reflex. [[K5 s. 324–325]]</td><td>The proportion of nociceptive fibres is variable. [[K5 s. 324–325]] The fibres are unmyelinated. [[K5 s. 326]] C fibres reinforce the first response and continue to receive signals from damaged or inflamed tissue. [[K5 s. 325–326]]</td></tr>
<tr><th>Substances associated with sensitisation</th><td>Cyclic adenosine monophosphate, protein kinase A, bradykinin, prostaglandins, nerve growth factor and leukotrienes. [[K5 s. 325]]</td><td>Leukotrienes, prostaglandin and substance P. [[K5 s. 325]]</td></tr>
</tbody></table></div>
<h3>Which tissue, which stimulus?</h3>
<ul><li><b>Skin, subcutaneous tissue and fascia.</b> There are endings selective for mechanical stimuli, endings that respond to mechanical and thermal stimuli, and in addition polymodal endings that also sense chemical stimuli. [[K5 s. 325]] There are also Aδ heat receptors and Aδ and C cold receptors. [[K5 s. 325]] 95% of the C fibres in the skin are polymodal nociceptors. [[K5 s. 325]] Non-nociceptive Aδ and C fibres respond to low-intensity stimuli. [[K5 s. 324]]</li>
<li><b>Muscle.</b> Aδ and C endings are present, but most muscle pain is carried by ischaemia-sensitive C endings with a high mechanical stress threshold. [[K5 s. 325–326]]</li>
<li><b>Periosteum and joint.</b> Both have Aδ and C afferents, but the periosteum has a relatively low threshold. [[K5 s. 326]] In the joint, some endings go to specialised receptors sensitive to torsion, but most form a network of free endings in the joint space. [[K5 s. 326]]</li></ul>
<h3>Why does the area around a wound become sensitised?</h3>
<p>Vasodilatation, swelling and activation of inflammatory mediators are interconnected responses to tissue damage. [[K5 s. 323]] After the acute response, prostanoids, bradykinin and serotonin can excite and sensitise C fibres. [[K5 s. 325]] Nerve growth factor and cytokines can also affect peripheral receptor sensitivity. [[K5 s. 325]]</p>
<p>Mediators lower the threshold by acting on the transduction proteins that convert the stimulus into an electrical signal. [[K5 s. 325]] Early on, existing proteins change; later, the proteins produced change, which may alter ion channel activity. [[K5 s. 325]] Neurotrophins are transported along the axon to the dorsal root ganglion and alter the chemistry and function of the sensory cell. [[K5 s. 323]] Ongoing peripheral input can set the stage for hyperexcitability in the spinal cord. [[K5 s. 325]]</p>
<aside class="an08-okuma"><p><b>Separate the two time scales.</b> The first is which fibre carries the signal first after the noxious stimulus. [[K5 s. 324–325]] The second is how the stimulus needed to excite the same nerve ending changes as the injury persists. [[K5 s. 325]] The timing of fast pain is explained by conduction in the Aδ fibre, and the tenderness around the wound by the lowering of the transduction threshold. [[K5 s. 324–325]]</p></aside>
<details class="an08-okuma"><summary>Which fibres make up the denominator when calculating the proportion of nociceptors?</summary><p>For Aδ, the figure of about 25% is the share of all Aδ fibres that respond specifically to nociceptor activation. [[K5 s. 324]] The table gives no single percentage for C fibres, because the proportion is variable. [[K5 s. 325]] The 95% used for the skin answers a different question: what proportion of cutaneous C fibres are polymodal nociceptors? [[K5 s. 325]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an08-vissera">
<h2>Localising visceral pain</h2>
<p class="intro">In appendicitis the patient first points to the middle of the abdomen, but when the parietal peritoneum becomes inflamed they may point to McBurney's point on the right. [[K5 s. 326]]</p>
<div class="viz"><div class="viz-head"><h3>Source of pain in appendicitis</h3></div><div data-viz="an08_vissera"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Superficial damage to the skin or to the oral or anal mucosa produces sharp, well-localised pain. [[K5 s. 324]] Deep somatic pain is usually dull and aching, but the patient can point to the relevant segment. [[K5 s. 324]] Visceral pain is also deep, dull and aching, but its location is vague and it may be felt in another region. [[K5 s. 326]]</p>
<p>Organ-specific nociceptors have been demonstrated in the bladder. [[K5 s. 326]] Distension, stretch or tearing of a hollow organ, traction, pressure, inflammation and ischaemia can initiate nociception by releasing mediators. [[K5 s. 326]]</p>
<ul><li><b>Thorax.</b> Visceral sensory fibres pass through the cervicothoracic ganglia together with sympathetic afferents. [[K5 s. 326]]</li>
<li><b>Abdomen and pelvis.</b> Impulses from abdominal organs pass through the coeliac plexus, and those from pelvic organs through the inferior hypogastric plexus. [[K5 s. 326]]</li>
<li><b>Spinal cord.</b> Visceral fibres make up less than 10% of the fibres in the dorsal root and converge on dorsal horn neurons in several segments. [[K5 s. 326]] The visceral sensory field of one root is wider than that of a cutaneous nerve. [[K5 s. 326]]</li></ul>
<p><b>Three explanations for referred pain.</b> If visceral and cutaneous inputs reach the same second-order neuron in laminae V–VIII, the brain may attribute the source to the somatic area. [[K5 s. 326]] It has also been proposed that visceral activity facilitates the transmission of somatic sensations, or that referral arises at the level of the thalamus. [[K5 s. 326]]</p>
<p><b>Clinical correlate.</b> In malignancies of foregut origin, a coeliac plexus block can reliably relieve pain, although the mechanism of analgesia from sympathetic block is debated. [[K5 s. 333]] The afferents found in both the sympathetic and parasympathetic nerves of the bladder offer one explanation. [[K5 s. 333]] The block may also affect somatic fibres travelling with the sympathetic trunk. [[K5 s. 333]]</p>
<aside class="an08-okuma"><p><b>Is the pain referred, or is another tissue involved?</b> In referred pain the patient may feel the visceral input in a somatic area. [[K5 s. 326]] The explanation for pain settling on the right in appendicitis is different. [[K5 s. 326]] When inflammation reaches the parietal peritoneum, which has somatic innervation, another sensory field becomes involved and the patient can localise the pain more accurately. [[K5 s. 326]]</p></aside>
<details class="an08-okuma"><summary>Does a wide area of pain indicate a widespread lesion?</summary><p>Although visceral afferents account for few dorsal root fibres, a single root has a large visceral receptive field. [[K5 s. 326]] Moreover, visceral input is distributed to neurons in more than one spinal segment. [[K5 s. 326]] This distribution explains why a patient describing a stimulus in an internal organ may indicate a broad region. [[K5 s. 326]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an08-boynuz">
<h2>From the dorsal root to the Rexed laminae</h2>
<p class="intro">The cell body of the first-order neuron lies in the dorsal root ganglion, and its central process may branch as it enters the spinal cord. [[K5 s. 326–327]]</p>
<div class="viz"><div class="viz-head"><h3>Afferent entry and grey matter in a spinal cord section</h3></div><div data-viz="an08_boynuz"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In the peripheral nerve, thick and thin fibres are mixed; in the dorsal root, most of the thin C fibres are gathered laterally. [[K5 s. 326]] In the entry zone, the thin fibres lying medially also turn towards the dorsolateral tract of Lissauer. [[K5 s. 326]] Most of the thick A fibres enter the dorsal column medially, and some join Lissauer's tract. [[K5 s. 326–327]]</p>
<p>Because axons branch before or at entry, there are about 40% more central processes than ganglion cells. [[K5 s. 327]] The fact that some nociceptive fibres enter through the ventral root and turn back dorsally may explain why pain persists despite dorsal rhizotomy. [[K5 s. 327]] Although the figure caption gives 12%, according to the main text the proportion of these fibres is not known. [[K5 s. 327]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>The ten laminae in section</caption><thead><tr><th>Location</th><th>Cell groups</th></tr></thead><tbody>
<tr><th>Dorsal horn</th><td>Contains laminae I–VI. [[K5 s. 327]] I is the marginal layer, and II is the substantia gelatinosa, divided into outer (IIo) and inner (IIi) parts. [[K5 s. 327]] Together, II–IV form the nucleus proprius. [[K5 s. 327]]</td></tr>
<tr><th>Ventral horn</th><td>Comprises laminae VII–IX. [[K5 s. 327]]</td></tr>
<tr><th>Around the central canal</th><td>Lamina X surrounds the canal. [[K5 s. 327]]</td></tr>
</tbody></table></div>
<p>The laminae extend along the spinal cord and continue with the dorsal horn of the medulla. [[K5 s. 327–328]] In Lissauer's tract, Aδ and C fibres each have an ascending and a descending branch. [[K5 s. 328]]</p>
<ul><li><b>Aδ.</b> Travels one or two segments in each direction, enters the dorsal horn laterally and terminates in laminae I, IIo, V and X. [[K5 s. 328]]</li>
<li><b>C.</b> Reaches three or more segments above and below the entry point and terminates in laminae I, IIo and V. [[K5 s. 328]]</li>
<li><b>Mechanoreceptive input.</b> Termination in laminae III and IV has been demonstrated. [[K5 s. 327]]</li>
<li><b>Muscle and visceral afferents.</b> Go mainly to I and V; sympathetic Aδ and C afferents also terminate in the anteromedial part of the lateral cell nucleus. [[K5 s. 328]] Neurons in I and V that combine visceral and cutaneous input mostly project to the contralateral anterolateral fasciculus. [[K5 s. 328]]</li></ul>
<details class="an08-okuma"><summary>If you see two different labels in the source</summary><p>In the caption of Figure 237, III is written for the substantia gelatinosa, whereas in the lamina description on the same page II is clearly defined with its outer and inner parts. [[K5 s. 327]] The names Aα and Aδ in the caption of Figure 238 also do not match the mechanoreceptive and nociceptive fibre names on the figure. [[K5 s. 327]] When tracing terminations, use the distribution in the main text: I, IIo, V and X for nociceptive Aδ, and I, IIo and V for C. [[K5 s. 328]]</p></details>
<p>Dorsal horn cells connect with ascending tracts and with cells in the same and other segments. [[K5 s. 328]] Descending axons from the dorsolateral funiculus can suppress or facilitate transmission here. [[K5 s. 328]]</p>
<aside class="an08-okuma"><p><b>Distinguish segment from lamina.</b> When you follow a C fibre rising three segments, you are moving along the long axis of the spinal cord. [[K5 s. 328]] When you say the same fibre terminates in IIo, you are describing its position within the section, in the outer part of the substantia gelatinosa. [[K5 s. 327–328]] Therefore, knowing the entry segment alone does not tell you at which level or in which part of the grey matter the synapse will be made. [[K5 s. 327–328]]</p></aside>
</section>

<section class="wrap blk ders-sec" id="an08-yol">
<h2>Where does the second-order neuron decussate?</h2>
<p class="intro">The axon of the second-order neuron crosses to the other side through the ventral white commissure, ascends in the lateral spinothalamic tract and connects in the thalamus with the third-order neuron that projects to the cortex. [[K5 s. 328]]</p>
<div class="viz"><div class="viz-head"><h3>Decussation in the spinal cord, relay in the thalamus</h3></div><div data-viz="an08_yol"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The lateral and ventral spinothalamic tracts are the main pathways carrying information from the dorsal horn to higher centres. [[K5 s. 328]] The spinothalamic, spinoreticular and spinomesencephalic tracts together form the anterolateral fasciculus. [[K5 s. 328]] The postsynaptic spinomedullary system in the dorsal column also conducts nociceptive information. [[K5 s. 328]] Some researchers cannot distinguish the spinomesencephalic and spinoreticular tracts functionally. [[K5 s. 328]]</p>
<h3>Origin and target in the spinothalamic system</h3>
<ul><li><b>Origin.</b> Cell bodies are distributed in laminae I and V–IX. [[K5 s. 328]] Decussation occurs within one or two segments. [[K5 s. 328]]</li>
<li><b>I and V.</b> Neurons projecting to the ventrobasal and posterior thalamus are concentrated here. [[K5 s. 328]] Neurons in the ventroposterolateral nucleus and the medial posterior thalamus project to the somatosensory cortex. [[K5 s. 328]]</li>
<li><b>Deep laminae.</b> Most projections to the medial thalamus arise from VI–IX, and some from I. [[K5 s. 328]] The targets of the deep laminae are the hypothalamus, the periaqueductal grey matter (PAG), the reticular formation of the medulla oblongata, pons and mesencephalon, and the medial and intralaminar nuclei of the thalamus. [[K5 s. 328]] These connections reach the limbic system and forebrain via interneurons. [[K5 s. 328]]</li>
<li><b>Location and intensity.</b> There is a topographic representation of body regions in both the tract and the thalamus. [[K5 s. 328]] Sacral fibres remain lateral, and new fibres are added medially as one moves upward. [[K5 s. 328]]</li></ul>
<p>The lateral spinothalamic pathway is evolutionarily newer and is much larger in humans than in other primates. [[K5 s. 329]] With its thick fibres, few synapses and fast conduction, it appears to contribute to discriminating the location and magnitude of the stimulus. [[K5 s. 328–329]] When it is cut, pain sensation on the contralateral side is reduced in 80–90% of cases; in the remaining cases, uncrossed fibres may be maintaining conduction. [[K5 s. 328–329]]</p>
<h3>Reticular and cranial connections</h3>
<p>Spinoreticular cells are probably in VII and VIII; their axons decussate and ascend medial to the spinothalamic tract. [[K5 s. 329]] Thin and relatively slow fibres reach the reticular nuclei of the brainstem and the small intralaminar nuclei of the thalamus through multisynaptic connections. [[K5 s. 329]] In humans, the two main nociceptive pathways are the spinothalamic and spinoreticular pathways. [[K5 s. 329]]</p>
<p>The spinoreticular and spinomesencephalic pathways are connected with the evolutionarily older regions of the brain and are associated with reflexes, endocrine response, motivation, fear and suffering. [[K5 s. 329]] Bulbothalamic fibres carry the nociceptive input of the sensory cranial nerves. [[K5 s. 329]] The book describes how this system passes through the trigeminal nucleus, shares its distribution with the spinothalamic system and extends down to the level of the second to third cervical vertebrae. [[K5 s. 329]]</p>
<aside class="an08-okuma"><p><b>Interpret a tract section.</b> In the figure, picture the cell body at the first point, the same cell's crossing axon at the second point, and the white matter in which it ascends at the third point. [[K5 s. 328]] If the tract is cut at the last point, the affected fibre carries input from the opposite side of the body. [[K5 s. 328–329]] The axon projecting to the cortex after the synapse in the thalamus belongs to another cell. [[K5 s. 328]]</p></aside>
<details class="an08-okuma"><summary>Which pathways explain the location of the stimulus and the response it evokes?</summary><p>The organisation in the lateral spinothalamic tract allows you to predict where sacral inputs are located and where fibres from higher segments are added. [[K5 s. 328]] This organisation, which is also preserved in the thalamus, and the connection to the somatosensory cortex are related to reporting location. [[K5 s. 328–329]] When explaining fear and the motivational response, take the reticular and mesencephalic connections into account. [[K5 s. 329]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an08-matriks">
<h2>Locating pain and being affected by it</h2>
<p class="intro">Impulses leaving the thalamus are distributed to different brain regions that take part in localising pain and in experiencing its emotional impact. [[K5 s. 329]]</p>
<div class="viz"><div class="viz-head"><h3>A look at the pain matrix from the medial surface</h3></div><div data-viz="an08_matriks"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Descartes' proposal in 1644 of fine threads connecting the periphery with the brain began a three-century search for the pain pathway and its centre. [[K5 s. 323]] Current knowledge comes from animal experiments, clinical observations in people with nervous system damage, neurophysiology and functional imaging. [[K5 s. 323]] In PET, changes in regional cerebral blood flow reflect synaptic activity, and the fMRI signal also changes in proportion to blood flow. [[K5 s. 323]]</p>
<p>Pain alerts the organism to damage, but this unpleasant experience, associated with actual or potential tissue damage, is sensory, emotional and personal. [[K5 s. 323]] The adjectives chosen to describe pain may give clues about its cause. [[K5 s. 323]] The same stimulus can feel different because higher centres can modify the pain experience, particularly its emotional component. [[K5 s. 323]]</p>
<ul><li><b>Lateral thalamic system.</b> This system, projecting to the primary and secondary somatosensory cortex, appears to be related to discriminating the stimulus and determining its location. [[K5 s. 329]]</li>
<li><b>Medial system.</b> It is related to the emotional component of pain, whereas the insula appears to take part in both functions. [[K5 s. 329]]</li>
<li><b>Other members of the matrix.</b> The anterior cingulate cortex, the amygdala and the PAG, which is rich in opioid receptors, are also part of the network. [[K5 s. 329]] Electrical stimulation of the frontal operculum can produce the sensation of pain. [[K5 s. 329]]</li></ul>
<p>There is no single pain centre, and the function of the connections can change with damage or inflammation. [[K5 s. 323]] In people with chronic pain, the fMRI activity pattern differs from that of healthy controls. [[K5 s. 329–330]] In some chronic pain states, no pathology can be demonstrated in the tissues or nervous system with current methods. [[K5 s. 324]]</p>
<p><b>Nociceptive and neuropathic pain.</b> In postoperative trauma, peripheral endings may be activated, whereas in spinal cord injury or peripheral neuropathy the pain-processing system itself is damaged. [[K5 s. 323–324]] Nervous system dysfunction can cause pain even without peripheral nociceptor activation and without tissue damage. [[K5 s. 324]]</p>
<p>It is generally thought that nociceptive pain responds better to opioids, and neuropathic pain to anticonvulsants or antidepressants, but the opioid response does not separate the two groups with certainty. [[K5 s. 324]]</p>
<aside class="an08-okuma"><p><b>Ask the patient two separate questions.</b> The question "Where does it hurt and how severe is the pain?" corresponds to the spatial and quantitative discrimination function of the lateral system. [[K5 s. 329]] The question "How does this pain make you feel?" explores the emotional dimension of pain, which involves the medial system. [[K5 s. 329]] The fact that the insula appears to play a role in both functions helps explain why this distinction is approximate. [[K5 s. 329]]</p></aside>
<details class="an08-okuma"><summary>What does an imaging finding show?</summary><p>PET and fMRI give information about activity through regional blood flow that changes with pain. [[K5 s. 323]] The difference between chronic pain and the healthy state can be seen in the activity pattern of several regions. [[K5 s. 329–330]] Where the pain is felt, its intensity and the emotional reaction it evokes are related to different connections of this network. [[K5 s. 329]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an08-inhibisyon">
<h2>Descending control and the gate in the dorsal horn</h2>
<p class="intro">The effect of the same peripheral input arriving at the dorsal horn can vary with descending control from the brainstem and with the diameter of the fibres that are active together. [[K5 s. 331–332]]</p>
<div class="viz"><div class="viz-head"><h3>Descending control from the mesencephalon to the spinal cord</h3></div><div data-viz="an08_inhibisyon"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The PAG receives input from the frontal cortex and other cognitive areas, the limbic system, the thalamus and the hypothalamus. [[K5 s. 330–331]] Electrical stimulation of the PAG, which is rich in endorphins and opioid receptors, can produce powerful analgesia without other sensory or motor effects. [[K5 s. 330]]</p>
<ol><li><b>Via the brainstem.</b> Ascending impulses in the anterolateral fasciculus reach the medullary and mesencephalic nuclei, especially the nucleus raphe magnus and the reticular formation of the medulla, pons and mesencephalon. [[K5 s. 331]] They also reach the PAG via the cuneiform nucleus. [[K5 s. 331]] Inhibitory fibres leaving the PAG pass through the pons to the dorsal horn, or synapse in the raphe magnus and descend through the dorsolateral funiculus. [[K5 s. 331]] They terminate in all laminae, especially I, IIo and V. [[K5 s. 331]] The medial and lateral parts of the reticular formation also take part in descending modulation. [[K5 s. 331]]</li>
<li><b>Direct hypothalamospinal pathway.</b> Goes to the dorsal horn of the medulla and spinal cord, and its spinal endings are concentrated in I and X. [[K5 s. 331]]</li>
<li><b>Direct PAG–spinal pathway.</b> Reaches the medullary horn and spinal laminae I, IIo, V and X without passing through the basal nuclei. [[K5 s. 331]]</li></ol>
<p>The anatomy and transmitters of these pathways differ; the main transmitters are thought to be serotonin (5-hydroxytryptamine) and noradrenaline. [[K5 s. 331–332]] Descending inhibitory pathways show functional plasticity. [[K5 s. 332]]</p>
<h3>How can touch and pressure change pain?</h3>
<p>Melzack and Wall's gate model explains how the relationship between a stimulus and the reported pain intensity varies with physiological and psychological conditions. [[K5 s. 332]] Large- and small-diameter fibres both provide input to the substantia gelatinosa (lamina II) and to the transmission cells. [[K5 s. 332]] The behaviour of the gate changes according to which group's activity predominates. [[K5 s. 332]]</p>
<p>Small-fibre activity tends to open the gate, and large-fibre activity tends to suppress transmission. [[K5 s. 332]] The large fibre need not be nociceptive; intense cutaneous touch and pressure input can reduce transmission by small fibres. [[K5 s. 332]] In the updated model, there are both excitatory and inhibitory connections from descending brainstem control and from the substantia gelatinosa to the transmission cell. [[K5 s. 332]] In the model, the other connections are excitatory, and inhibition can be presynaptic, postsynaptic or at both levels. [[K5 s. 332]]</p>
<h3>The transition to persistent pain</h3>
<p>Increased peripheral input and other mechanisms can increase the activity of central neurons and lower their threshold. [[K5 s. 332]] In this <b>central sensitisation</b>, the gain of the system rises, and a stimulus that was previously painless can produce pain. [[K5 s. 332]] In the early phase, spinal synaptic connections change; in the late phase, protein production changes. [[K5 s. 332]]</p>
<p>The systems descending from the mesencephalon and brainstem that are associated with emotional, autonomic and avoidance responses also change, and these are thought to be serotonergic. [[K5 s. 332–333]] The reversible physiological and pharmacological changes accompanying peripheral sensitisation alter the relationship between input and perception and prepare the ground for persistent pain. [[K5 s. 333]]</p>
<h3>Stress, emotion and the autonomic system</h3>
<p>In war or a sports injury, intense excitement, strong motivation and distraction of attention can reduce or even abolish pain. [[K5 s. 330]] Endorphin release is thought to contribute to this filtering effect in the fight-or-flight response. [[K5 s. 330]] Directing attention and exogenous opioids can alter the activity of the pain matrix, whereas tricyclic antidepressants provide analgesia through descending systems. [[K5 s. 330]]</p>
<p>Anxiety and depression tend to increase pain perception, and a reduction in descending inhibitory discharge or a change in cortical processing may play a role. [[K5 s. 330]] At many levels of the neuraxis, the sympathetic and parasympathetic systems appear to interact with pain, and the sympathetic contribution may be more dominant. [[K5 s. 333]]</p>
<p>In the brain, sympathetic activation generally suppresses pain. [[K5 s. 333]] The anterior cingulate cortex, insula and amygdala, which are activated in both pain and sympathetic stimulation, contain many μ-opioid receptors. [[K5 s. 333]] Sympathetic analgesia may be related to endogenous opioid release during stress and activation of descending inhibitory pathways. [[K5 s. 333]]</p>
<aside class="an08-okuma"><p><b>Find where the signal is amplified.</b> In peripheral sensitisation, the ending in the damaged tissue responds at a lower threshold and more input reaches the spinal cord. [[K5 s. 325]] In central sensitisation, what changes is the response of central neurons to this input. [[K5 s. 332]] In the gate model, what is decisive is the relative activity of the large- and small-diameter fibres arriving at the same time, together with descending control. [[K5 s. 332]]</p></aside>
<details class="an08-okuma"><summary>How are the two direct descending pathways distinguished?</summary><p>For both pathways, first state the site of origin, then distinguish the targets in the medulla and spinal cord. [[K5 s. 331]] Hypothalamic projections terminate mainly in spinal laminae I and X. Direct projections from the PAG also terminate in IIo and V. [[K5 s. 331]] The relay synapse in the raphe magnus belongs to the other descending option from the PAG. [[K5 s. 331]]</p></details>
</section>

<section class="wrap blk ders-sec" id="an08-p1">
<h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="an08-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an08-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an08-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an08-p2">
<h2>Part II · SOE 1</h2>
<div class="card soe-soru"><b>Opening question</b><p>You are assessing pain sensation in a patient after unilateral section of the lateral spinothalamic tract. Starting from the stimulus in the skin, trace the three neurons. What change in pain sensation would you expect, and on which side?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet"><li>An Aδ or C fibre carries the signal generated at the free nerve ending, and the cell body of the first-order neuron lies in the dorsal root ganglion. [[K5 s. 324–326]]</li>
<li>After a short course in Lissauer's tract, the synapse occurs in the dorsal horn; laminae I and V are important output sites to the thalamus. [[K5 s. 328]]</li>
<li>The axon of the second neuron crosses to the opposite side through the ventral white commissure within one or two segments and ascends in the anterolateral white matter. [[K5 s. 328]]</li>
<li>The third-order neuron in the thalamus projects to the somatosensory cortex, and the lateral system takes part in discriminating the location of the stimulus. [[K5 s. 328–329]]</li>
<li>Section of the tract may cause contralateral hypoalgesia; this finding is seen in 80–90% of cases, and uncrossed fibres may explain the difference. [[K5 s. 328–329]]</li></ol>
<div class="note"><b>Draw.</b> On a transverse spinal cord section, find the dorsal horn and the central canal. Starting from the dorsal horn on one side, pass ventral to the canal to the contralateral anterolateral white matter. [[K5 s. 328]] End the same line in the thalamus and continue to the cortex with a new neuron. [[K5 s. 328]]</div>
<p><b>Possible follow-up questions</b></p><ul><li>Why might dorsal rhizotomy not abolish pain in every patient?</li><li>How do the fibres, speed and targets of the spinoreticular pathway differ?</li><li>Which tissue explains the pain becoming well localised in appendicitis?</li><li>By what mechanism can light touch feel painful after an injury?</li></ul>
</section>
<section class="wrap blk ders-sec" id="an08-ozet">
<h2>Summary</h2>
<ul class="ozet"><li>Aδ fibres mediate the first sharp pain, and C fibres mediate the persistent burning pain. [[K5 s. 324–325]]</li>
<li>Visceral input is distributed to many segments, and when the parietal peritoneum is involved the location of pain may become well defined. [[K5 s. 326]]</li>
<li>The spinothalamic axon leaving the dorsal horn decussates in the ventral white commissure and synapses in the thalamus with the neuron projecting to the cortex. [[K5 s. 328]]</li>
<li>The spinal gate and descending systems modify transmission, and sensory discrimination and emotional reaction depend on the activity of several brain regions. [[K5 s. 329–332]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="08"></div>
<nav class="ders-gec" aria-label="Lesson navigation"><a href="#/dersler/anatomi/07c">← Abdominal wall</a><a href="#/dersler/anatomi">Contents →</a></nav>
</section>`,
};
