VERI.sorular = VERI.sorular || {};
VERI.sorular['an05-1'] = {
  no: 1, kok: 'Connections between the spinal nerve and the sympathetic chain', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 228–230]]',
  onermeler: [
    { t: 'Every spinal nerve sends a white ramus communicans to the chain.', d: false, n: 'The white ramus exists only at levels T1–L2. [[K5 s. 229]]' },
    { t: 'A fibre arriving by the white ramus may pass through the first ganglion without synapsing.', d: true, n: 'The fibre may travel in the chain to another level or reach a peripheral visceral ganglion. [[K5 s. 229]]' },
    { t: 'The cutaneous fibres of the grey ramus communicans are myelinated.', d: false, n: 'The grey ramus carries unmyelinated postganglionic axons to the spinal nerve. [[K5 s. 229]]' },
    { t: 'A spinal nerve may receive more than one grey ramus communicans.', d: true, n: 'Each spinal nerve is joined by one or more grey rami. [[K5 s. 229]]' },
    { t: 'Sympathetic fibres to the adrenal medulla synapse in the coeliac ganglion.', d: false, n: 'The preganglionic fibres pass through here without interruption and end on chromaffin cells. [[K5 s. 230]]' },
  ],
};
VERI.sorular['an05-2'] = {
  no: 2, kok: 'Relations of the chain and plexuses', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 229–237]]',
  onermeler: [
    { t: 'The sympathetic chain enters the thorax in front of the neck of the first rib.', d: true, n: 'Coming down from the neck, the chain passes in front of the neck of the rib and reaches the heads of the upper ribs. [[K5 s. 229]]' },
    { t: 'The middle cervical ganglion is always present.', d: false, n: 'The small ganglion at the level of C6 is absent in some people. [[K5 s. 232]]' },
    { t: 'The inferior vena cava lies in front of the right lumbar chain.', d: true, n: 'The vena cava overlies the right chain and the aorta overlies the left chain. [[K5 s. 233]]' },
    { t: 'The deep cardiac plexus lies in front of the carina.', d: true, n: 'The plexus lies behind the aortic arch and in front of the tracheal bifurcation. [[K5 s. 236]]' },
    { t: 'The hypogastric plexus lies between the common iliac arteries.', d: true, n: 'The plexus lies in the space between these arteries, over the promontory and the left common iliac vein. [[K5 s. 237]]' },
  ],
};
VERI.sorular['an05-3'] = {
  no: 3, kok: 'Parasympathetic pathways and visceral sensation', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 239–241]]',
  onermeler: [
    { t: 'Secretomotor fibres to the parotid gland arise from the submandibular ganglion.', d: false, n: 'The fibres to the parotid synapse in the otic ganglion of cranial nerve IX. [[K5 s. 240]]' },
    { t: 'Parasympathetic fibres from the ciliary ganglion take part in accommodation.', d: true, n: 'This pathway of cranial nerve III stimulates the ciliary muscle and the sphincter pupillae. [[K5 s. 240]]' },
    { t: 'The cell bodies of vagal visceral afferents lie in the nodose ganglion.', d: true, n: 'The pathway from the heart, lungs and alimentary tract reaches the dorsal vagal nucleus from here. [[K5 s. 241]]' },
    { t: 'The pelvic splanchnic fibres contract the internal sphincter of the bladder.', d: false, n: 'The sacral parasympathetic outflow stimulates the detrusor and inhibits the internal sphincter. [[K5 s. 241]]' },
    { t: 'Sacral visceral pain may be referred to the back of the thigh.', d: true, n: 'Afferents from the pelvic organs and from this area of skin reach similar sacral segments. [[K5 s. 241]]' },
  ],
};

(() => {
  const konular = [
    ['cikis', 'Autonomic outflow'], ['ramuslar', 'White and grey rami'], ['boyun', 'Neck and thorax'],
    ['lomber', 'Lumbar chain'], ['kalp', 'Cardiac plexuses'], ['colyak', 'Coeliac plexus'],
    ['kraniyal', 'Cranial outflow'], ['sakral', 'Sacral outflow'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  const sekil = (ad, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="an05_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${aciklama}</p></div>`;
  SAYFALAR['dersler/anatomi/05'] = {
    grup: 'dersler', eyebrow: 'Anatomy · Chapter 5', baslik: 'Autonomic nervous system',
    lede: 'When tracing a nerve fibre from the centre to the target organ, ask two questions. Where is the ganglion, and where does the fibre go after the synapse? [[K5 s. 225–226]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${konular.map(([id, ad]) => `<button type="button" data-scroll="an05-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an05-cikis">
<h2>Where is the pathway to the viscera interrupted?</h2>
<p class="intro">The axon of a somatic motor neuron runs uninterrupted from the centre to the muscle, whereas the autonomic motor pathway passes to a second neuron in a peripheral ganglion. [[K5 s. 225–226]]</p>
${sekil('cikis','From the centre to the target organ','The sympathetic outflow is thoracolumbar; the parasympathetic outflow is cranial and sacral. [[K5 s. 225]]')}
<p>The cerebrospinal system responds to the external environment through the brain, spinal cord, and cranial and spinal nerves. [[K5 s. 225]] The autonomic (visceral, vegetative or involuntary) system regulates the internal environment through its ganglia and nerves. [[K5 s. 225]] Autonomic fibres are carried in all peripheral nerves and in some cranial nerves, and the activity of the two systems is integrated in the brain and spinal cord. [[K5 s. 225]]</p>
<p>The myelinated preganglionic fibre leaves the brain or spinal cord, synapses in the periphery, and a thin unmyelinated postganglionic fibre reaches the target. [[K5 s. 225–226]] The targets are the heart, vessels, bronchi, gut, genitourinary system, the muscles of the eye, the digestive glands and their appendages, the sweat glands and the adrenal medulla. [[K5 s. 225]]</p>
<h3>Effect of the two outflows on the same organ</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Target</th><th>Sympathetic stimulation</th><th>Parasympathetic stimulation</th></tr></thead><tbody>
<tr><th>Eye and glands</th><td>The pupil dilates; the vessels of the lacrimal and salivary glands constrict. [[K5 s. 227]]</td><td>The pupil constricts; lens accommodation and the secretion of both glands increase. [[K5 s. 227]]</td></tr>
<tr><th>Heart and lung</th><td>Rate, force of contraction, conduction, excitability and oxygen consumption increase; the bronchi dilate. [[K5 s. 225–227]]</td><td>The rate, force, conduction and excitability of the heart decrease; the bronchi constrict and mucus secretion increases. [[K5 s. 227]]</td></tr>
<tr><th>Skin and circulation</th><td>Skin arterioles constrict, hairs stand erect, sweating increases, and peripheral vasoconstriction diverts blood to the vital organs. [[K5 s. 225–227]]</td><td>No parasympathetic counterpart pathway is described for skin arterioles. [[K5 s. 227]]</td></tr>
<tr><th>Digestion and metabolism</th><td>Peristalsis decreases; sphincter tone, hepatic glycogenolysis and adrenal medullary secretion increase. [[K5 s. 225]]</td><td>Peristalsis increases, sphincters relax, and gastric acid, pancreatic and other digestive secretions increase. [[K5 s. 226–227]]</td></tr>
<tr><th>Bladder and uterus</th><td>The detrusor relaxes, the internal sphincter contracts, and the uterus shows contraction and vasoconstriction. [[K5 s. 225–227]]</td><td>The detrusor contracts, the internal sphincter relaxes and the uterine vessels dilate. [[K5 s. 226–227]]</td></tr>
</tbody></table></div>
<p>The sympathetic response to stress tends to be diffuse, whereas the parasympathetic response is usually local. [[K5 s. 225–226]] In reflex bradycardia, vagal activity increases while sympathetic activity decreases, so the two systems contribute to the same result. [[K5 s. 227]] The innervation of the adrenal medulla is purely sympathetic, while the neurogenic secretion of the stomach is entirely under vagal control. [[K5 s. 227]]</p>
<p>It is uncertain whether the increase in coronary flow results from a direct sympathetic effect. [[K5 s. 226]] Stronger contraction, a shorter systole, a relatively longer diastole and local vasodilator or metabolite accumulation may also increase the flow. [[K5 s. 226]]</p>
<p>K5 describes the release of adrenaline and noradrenaline at sympathetic postganglionic endings. [[K5 s. 227]] Sympathetic endings to the sweat glands, like all parasympathetic postganglionic endings, release acetylcholine. [[K5 s. 227]]</p>
<div class="note plain"><b>Distinguish changes in pupil size from accommodation.</b> The width of the pupil changes with the response of the iris muscles, whereas accommodation changes with the activity of the ciliary muscle. [[K5 s. 232]] [[K5 s. 239–240]] The sympathetic pathway follows the internal carotid artery to the dilator pupillae, whereas the parasympathetic pathway of cranial nerve III reaches the sphincter pupillae and the ciliary muscle from the ciliary ganglion. [[K5 s. 231–232]] [[K5 s. 240]]</div>
</section>
<section class="wrap blk ders-sec" id="an05-ramuslar">
<h2>Three separate pathways from one white ramus</h2>
<p class="intro">The small myelinated axon of a neuron in the lateral grey column at T1–L2 passes through the anterior root and anterior primary ramus, then enters the sympathetic chain via the white ramus communicans. [[K5 s. 226–229]]</p>
${sekil('ramuslar','Spinal nerve and paravertebral ganglion','The white ramus brings preganglionic fibres to the chain; the grey ramus carries postganglionic fibres to the spinal nerve. [[K5 s. 228–230]]')}
<ol class="iskelet"><li><b>Same level.</b> The synapse occurs in the T1–L2 ganglion that the white ramus enters directly. [[K5 s. 229]]</li>
<li><b>Different level.</b> The fibre passes through the first ganglion without interruption, ascends or descends in the chain and synapses in another ganglion. [[K5 s. 229]]</li>
<li><b>Beyond the chain.</b> The fibre does not synapse in the chain but goes by a splanchnic nerve to a peripheral visceral ganglion. [[K5 s. 229–230]]</li></ol>
<p>This distribution of the fibres of a single white ramus explains the widespread sympathetic response. [[K5 s. 229–230]] In development, each peripheral nerve has a corresponding ganglion, but fusions reduce the number. [[K5 s. 229]] In humans the number falls to three cervical, twelve or fewer thoracic, two to four lumbar and four sacral ganglia. [[K5 s. 229]]</p>
<p>Each spinal nerve receives one or more grey rami. [[K5 s. 229]] These unmyelinated fibres, which return to the skin with the spinal nerve, have three different targets. [[K5 s. 229–230]] The fibre to an arteriole is vasoconstrictor, that to a sweat gland is sudomotor, and that to the arrector pili muscle is pilomotor. [[K5 s. 229–230]] The cell bodies of the postganglionic fibres to the organs of the head, neck and thorax lie in the chain itself. [[K5 s. 230]] Follow the fibres to the head upwards along the internal carotid and vertebral arteries, and those to the thorax downwards towards the cardiac, pulmonary and oesophageal plexuses. [[K5 s. 230]] The arrangement changes in the abdominal and pelvic organs. [[K5 s. 230]] The postganglionic fibres reaching these organs arise from neurons whose cell bodies lie in the peripheral ganglia of the coeliac, hypogastric or pelvic plexuses. [[K5 s. 230]]</p>
<h3>Which segment contributes to which region?</h3>
<p>The boundaries are not precisely known; the book gives an approximate distribution. [[K5 s. 228]]</p>
<div class="an05-pairs"><ul class="ozet"><li>Head and neck · T1–T2 [[K5 s. 228]]</li><li>Upper limb · T2–T5 [[K5 s. 228]]</li><li>Thoracic organs · T1–T4 [[K5 s. 228]]</li></ul><ul class="ozet"><li>Abdominal organs · T4–L2 [[K5 s. 228]]</li><li>Pelvic organs · T10–L2 [[K5 s. 228]]</li><li>Lower limb · T11–L2 [[K5 s. 228]]</li></ul></div>
<div class="note plain"><b>How to read the head and neck row.</b> T1–T2 indicates the approximate spinal origin of the sympathetic pathway to the head. [[K5 s. 228]] The preganglionic fibre destined for the head enters the chain in the thorax, synapses in the neck, and the postganglionic fibre ascends around an artery. [[K5 s. 229–231]] The position of the superior cervical ganglion at C2–C3 therefore differs from the spinal level where the pathway passing through it begins. [[K5 s. 228]] [[K5 s. 231]]</div>
<h3>The afferent return pathway</h3>
<p>Reflex and pain afferents share a pathway with the efferents of the same organ. [[K5 s. 227–228]] Those from the viscera travel in the autonomic plexuses, and those from the body wall in the peripheral spinal nerves. [[K5 s. 228]] Their cell bodies lie in a dorsal root ganglion or the relevant cranial sensory ganglion, and the fibres do not synapse in autonomic ganglia. [[K5 s. 228]] [[K5 s. 241]]</p>
<p>The central pathway reaches the hypothalamus and, through connections that are not fully known, the orbital and frontal gyri. [[K5 s. 228]] Impulses that are usually not perceived are felt as pain once the threshold is exceeded, as in coronary ischaemia, intermittent claudication or intestinal colic. [[K5 s. 228]]</p>
</section>
<section class="wrap blk ders-sec" id="an05-boyun">
<h2>From the carotid sheath to the neck of the first rib</h2>
<p class="intro">The two chains, running from the base of the skull to the coccyx, follow the vertebral column closely and lie about 2.5 cm from the midline. [[K5 s. 228–229]]</p>
${sekil('boyun','Cervical sympathetic chain','In the neck, look for the chain just behind the carotid sheath, in front of the transverse processes of the vertebrae. [[K5 s. 229]]')}
<p>The cervical ganglia receive preganglionic fibres from T1–T5. [[K5 s. 231]] Postganglionic fibres reach the head, neck and upper limb via spinal nerves or via plexuses around the carotid artery and its branches or the vertebral artery. [[K5 s. 230–231]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ganglion</th><th>Formation and position</th><th>Distribution</th></tr></thead><tbody>
<tr><th>Superior cervical</th><td>The C1–C4 ganglia fuse; the resulting ganglion lies at C2–C3 and is at least 2.5 cm long. [[K5 s. 231]]</td><td>Grey rami go to C1–C4 and to cranial nerves VII, IX, X and XII. [[K5 s. 231–232]] The superior cardiac nerve descends to the superficial cardiac plexus on the left and the deep cardiac plexus on the right. [[K5 s. 232]]</td></tr>
<tr><th>Middle cervical</th><td>The small ganglion, formed by fusion of the C5 and C6 ganglia, lies at C6 and is sometimes absent. [[K5 s. 232]]</td><td>Grey rami go to the anterior rami of C5–C6, the thyroid branch goes to the gland with the inferior thyroid artery, and the middle cardiac nerve goes to the deep plexus. [[K5 s. 232]]</td></tr>
<tr><th>Inferior cervical</th><td>Formed by fusion of the C7–C8 ganglia at the level of the C7–T1 disc; in 80% of people it fuses with the T1 ganglion to form the stellate ganglion. [[K5 s. 232]]</td><td>Grey rami go to C7–C8, the vertebral artery plexus to the brain, and the inferior cardiac nerve to the deep plexus. [[K5 s. 232]]</td></tr>
</tbody></table></div>
<p><b>The two carotid pathways of the superior ganglion.</b> From the internal carotid plexus, the deep petrosal nerve goes to the pterygopalatine ganglion, one root goes through the ciliary ganglion to the dilator pupillae, and other fibres go to the cerebral vessels and the pituitary. [[K5 s. 231–232]] Fibres following the external carotid artery and its branches reach the otic and submandibular ganglia and regulate the vascular tone of the salivary glands. [[K5 s. 232]]</p>
<p><b>Ansa subclavia.</b> In addition to the chain, a nerve loop connects the inferior and middle ganglia. [[K5 s. 232]] The loop passes around the lower border of the subclavian artery and ascends in front of the artery to the middle ganglion. [[K5 s. 232]]</p>
<div class="note plain"><b>Follow the fibre to the upper limb.</b> Preganglionic fibres from segments T2–T5 pass first to the white ramus and then to the sympathetic chain. [[K5 s. 228–229]] After the synapse in the neck, postganglionic fibres join the lower cervical spinal nerves via grey rami and reach the upper limb through the brachial plexus. [[K5 s. 231–232]] Thus the periarterial branches to the head and the spinal branches to the arm leave the same cervical chain by different routes. [[K5 s. 230–232]]</div>
<h3>Course and branches in the thorax</h3>
<p>The chain enters the thorax in front of the neck of the first rib and descends over the heads of the upper ribs to the side of the last three or four thoracic vertebral bodies. [[K5 s. 229]] The pleura covers the chain, and the intercostal vessels pass behind it in each space. [[K5 s. 229]]</p>
<p>There are usually twelve thoracic ganglia; the number is most often reduced by fusion of T1 with the inferior cervical ganglion. [[K5 s. 232]] Each ganglion is connected to its own intercostal nerve by white and grey rami. [[K5 s. 232]] Branches from T2–T4 join the cardiac, posterior pulmonary and oesophageal plexuses. [[K5 s. 232]] The thoracic chain also supplies the wall of the aorta. [[K5 s. 232]]</p>
<ul class="ozet"><li><b>Greater splanchnic nerve.</b> This is one of the splanchnic nerves from the lower eight ganglia; it arises from the ganglia T5–T9, sometimes down to T10. [[K5 s. 232]] It passes forwards and downwards lateral to the azygos or hemiazygos vein beside the vertebral bodies, pierces the crus of the diaphragm and reaches the coeliac ganglion. [[K5 s. 232]]</li>
<li><b>Lesser splanchnic nerve.</b> Fibres from T9–T10 or T10–T11 pierce the crus and reach the coeliac ganglion. [[K5 s. 232]]</li>
<li><b>Lowest splanchnic nerve.</b> It runs from the lowest available thoracic ganglion to the renal plexus, piercing the crus or passing behind the medial arcuate ligament. [[K5 s. 233]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="an05-lomber">
<h2>The lumbar chain and sympathetic block</h2>
<p class="intro">The chain enters the abdomen behind the medial arcuate ligament and lies in the groove between psoas major and the lumbar vertebral bodies. [[K5 s. 229]]</p>
${sekil('lomber','Two anatomical relations of the target in axial section','The ganglia lie anterolateral to the vertebral body, behind the vena cava on the right and behind the aorta on the left. [[K5 s. 233–234]]')}
<p>A thick anterior ligament separates the ganglia, which lie in loose retroperitoneal areolar tissue, from the bone. [[K5 s. 233]] The lumbar arteries remain behind the chain, and the lumbar veins may cross it. [[K5 s. 229]] There are usually four lumbar ganglia, and the upper two receive a white ramus from the corresponding lumbar nerve. [[K5 s. 233]]</p>
<ul class="ozet"><li><b>Spinal distribution.</b> Grey rami join the lumbar nerves. [[K5 s. 233]]</li><li><b>Visceral distribution.</b> Branches go to the aortic plexus, and other fibres descend over the common iliac vessels to the hypogastric plexus. [[K5 s. 233]]</li>
<li><b>Continuation of the chain.</b> The chain passes behind the common iliac vessels to the front of the ala of the sacrum and runs medial to the anterior sacral foramina. [[K5 s. 229]] There are usually four sacral ganglia, which give grey rami to the sacral nerves and pelvic plexuses; the two chains unite in the ganglion impar in front of the coccyx. [[K5 s. 229]] [[K5 s. 236]]</li></ul>
<h3>Clinical uses and effects of the block</h3>
<p>A local anaesthetic temporarily interrupts conduction in the ganglion. [[K5 s. 234]] Phenol, alcohol or a radiofrequency lesion can produce a semi-permanent block lasting months; K5 calls this procedure lumbar sympathectomy. [[K5 s. 234]] The temporary block has been used for short-term analgesia or, more often, to predict the response to sympathectomy. [[K5 s. 234]] The response to the block is not proportional to the changes in perfusion, and blood flow returns to normal over the following months. [[K5 s. 234]]</p>
<ul class="ozet"><li>Symptomatic vasospasm, or inoperable arterial occlusion with rest pain, limited ulceration or superficial gangrene. [[K5 s. 234]]</li>
<li>Complex regional pain syndrome of the lower limb (types I and II), phantom limb pain or stump pain. [[K5 s. 234]]</li>
<li>Acute herpes zoster or postherpetic neuralgia in the lower limb dermatomes, and also acute or chronic renal colic. [[K5 s. 234]]</li></ul>
<div class="note plain"><b>Describe the section from the patient's side.</b> If you move from the psoas muscle towards the vertebral body on one side, you arrive at the groove where the ganglion lies. [[K5 s. 229]] Moving anteriorly from the groove, you encounter a large vein on the right or a large artery on the left. [[K5 s. 233–234]] After naming the red or blue vessel in the section, describe its position relative to the target on the same side. [[K5 s. 233–234]]</div>
<h3>Target and contrast on imaging</h3>
<ol class="iskelet"><li><b>Target.</b> With the patient prone or lateral, a radiographic image intensifier is used, sometimes CT. [[K5 s. 234–235]] The entry point is about 10–12 cm lateral to the midline. [[K5 s. 235]] The needle is aimed at the anterolateral edge of the L2 or L3 vertebral body. [[K5 s. 235]]</li>
<li><b>Relations.</b> If bone is contacted, the needle is withdrawn, redirected more anteriorly and walked off the edge of the body. [[K5 s. 235]] A slight give may be felt when the psoas fascia is crossed and the retroperitoneum is entered. [[K5 s. 235]]</li>
<li><b>Spread.</b> After aspiration to exclude an intravascular position, 0.5–2.0 mL of radio-opaque contrast is injected under real-time imaging. [[K5 s. 235]] The injection should be easy, and the contrast should spread cranially and caudally just in front of the vertebral bodies. [[K5 s. 235–236]]</li>
<li><b>Type of block.</b> Once the spread is confirmed, local anaesthetic can be given; the book gives the example of 15–20 mL of 0.25% bupivacaine with adrenaline. [[K5 s. 236]] For neurolysis it describes about 10 mL of 10% phenol with contrast. [[K5 s. 236]] Opinions differ, but multilevel neurolytic injection has not been shown to be superior to a single injection. [[K5 s. 236]] A radiofrequency lesion is made at the L2, L3 and L4 levels. [[K5 s. 236]]</li></ol>
</section>
<section class="wrap blk ders-sec" id="an05-kalp">
<h2>Cardiac plexuses on either side of the aortic arch</h2>
<p class="intro">The superficial plexus lies in the concavity of the aortic arch and the deep plexus behind the arch; the two are connected. [[K5 s. 236]]</p>
${sekil('kalp','Arch, pulmonary artery and carina','The superficial plexus lies in front of the pulmonary artery, the deep plexus in front of the tracheal bifurcation. [[K5 s. 236]]')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Plexus</th><th>Incoming branches</th><th>Outgoing branches</th></tr></thead><tbody>
<tr><th>Superficial</th><td>The superior cardiac nerve of the left superior cervical ganglion and the inferior cardiac branch of the left vagus. [[K5 s. 236]]</td><td>The deep cardiac, left anterior pulmonary and right coronary artery plexuses. [[K5 s. 236]]</td></tr>
<tr><th>Deep</th><td>All the cervical ganglia on the right, the middle and inferior cervical ganglia on the left, the upper four thoracic ganglia, and the cardiac branches of both vagi. [[K5 s. 236]]</td><td>The pulmonary plexuses at both hila and the plexuses accompanying the right and left coronary arteries. [[K5 s. 236]]</td></tr>
</tbody></table></div>
<p>The autonomic fibres to the thoracic and abdominal organs are distributed along the cardiac, coeliac and hypogastric plexuses. [[K5 s. 236]] Parasympathetic fibres also pass through these networks, but their synapses are in ganglia in the organ wall. [[K5 s. 236]]</p>
<div class="note plain"><b>Start from the left superior cardiac nerve.</b> After leaving the superior cervical ganglion, this nerve descends and joins the superficial network. [[K5 s. 232]] [[K5 s. 236]] From here there is a connection to the deep plexus, as well as to the fibres accompanying the right coronary artery. [[K5 s. 236]] If you start from the right superior cervical ganglion, the first destination changes and you reach the deep plexus directly. [[K5 s. 232]] [[K5 s. 236]]</div>
<h3>How is the cardiac response regulated centrally?</h3>
<p>The higher centres of sympathetic outflow lie in the brainstem, hypothalamus and cortex. [[K5 s. 239]] The vasomotor centre is an example of the brainstem centres lying near the midline in the pons and the floor of the fourth ventricle. [[K5 s. 239]]</p>
<p>The cortical and hypothalamic centres are closely connected and are called the limbic system. [[K5 s. 239]] The limbic system consists of the cingulate and hippocampal gyri on the medial cortex, the uncus, the anterior thalamic nucleus, the amygdala and the hypothalamus. [[K5 s. 239]] Fibres leaving the lateral grey column of the spinal cord can be traced through the medulla oblongata to the limbic area. [[K5 s. 239]] The book describes the limbic area as the highest level of control of autonomic functions. [[K5 s. 239]] Stimulation of this area causes marked changes in heart rate, bowel movements and pupillary responses. [[K5 s. 239]]</p>
</section>
<section class="wrap blk ders-sec" id="an05-colyak">
<h2>From the root of the coeliac artery to the pelvis</h2>
<p class="intro">The coeliac plexus, the largest sympathetic plexus, surrounds the origin of the coeliac artery from the aorta at the L1 level. [[K5 s. 236]]</p>
${sekil('colyak','Where are the coeliac ganglia found?','The network of fibres is concentrated in the right and left ganglia, about 2.5 cm in diameter, on the crura of the diaphragm. [[K5 s. 236]]')}
<ul class="ozet"><li><b>Anterior relations.</b> The inferior vena cava lies in front of the right ganglion, and the pancreas and splenic artery in front of the left ganglion. [[K5 s. 236]]</li>
<li><b>Incoming fibres.</b> The greater and lesser splanchnic nerves and the coeliac branch of the right vagus reach the plexus. [[K5 s. 236]]</li>
<li><b>Adrenal pathway.</b> Many preganglionic fibres pass through the coeliac ganglion without synapsing and end on the chromaffin cells of the adrenal medulla. [[K5 s. 230]] [[K5 s. 236]] The acetylcholine released from the endings is the same transmitter as in other autonomic ganglia, and it makes the chromaffin cells secrete adrenaline and noradrenaline. [[K5 s. 230]]</li></ul>
<p>Chromaffin cells can be thought of as postganglionic sympathetic cells whose axons have not developed. [[K5 s. 230–231]] The embryological origin of the adrenal medulla and the sympathetic nerves is the neural crest. [[K5 s. 231]]</p>
<h3>Distribution along the abdominal aorta</h3>
<ol class="iskelet"><li>The continuation of the coeliac plexus forms the aortic plexus in front of the abdominal aorta and receives fibres from the lumbar ganglia. [[K5 s. 236]] The networks accompanying the branches of the aorta are the phrenic, hepatic, splenic, left gastric, renal, mesenteric and testicular plexuses. [[K5 s. 236–237]]</li>
<li>The presacral nerves descending from the aortic plexus and the lumbar trunks form the hypogastric plexus. [[K5 s. 237]] Look for this network between the common iliac arteries, over the sacral promontory and the left common iliac vein. [[K5 s. 237]]</li>
<li>The fibres follow the internal iliac arteries on both sides and form the right and left pelvic plexuses. [[K5 s. 237]] The parasympathetic contribution of the pelvic splanchnic nerves is added here, and the combined network is distributed to the organs. [[K5 s. 237]]</li></ol>
<div class="note plain"><b>Which fibre stops in the ganglion?</b> For a splanchnic fibre descending from the thorax, the coeliac ganglion is where the second neuron to the abdominal organ lies. [[K5 s. 230]] A fibre going to the adrenal medulla passes through the same region and releases acetylcholine directly on the target cell. [[K5 s. 230]] A parasympathetic fibre arriving with the coeliac branch of the right vagus may also pass through this network, but its synapse is in the wall of the relevant organ. [[K5 s. 236]]</div>
<h3>Reading the anatomy in a coeliac plexus block</h3>
<p>The block can interrupt the conduction of pain afferents travelling with the sympathetic nerves. [[K5 s. 237]] The book describes the local anaesthetic block in acute and chronic pancreatitis, and also for regional anaesthesia in intra-abdominal surgery together with a lower intercostal block. [[K5 s. 237]] A common use of the neurolytic block is for pain from upper gastrointestinal malignancy. [[K5 s. 237]]</p>
<ul class="ozet"><li><b>Position and circulation.</b> Because a visceral sympathetic block can cause vasodilatation and hypotension, the book states that IV fluid is usually given beforehand. [[K5 s. 238]] With the patient prone, the injection is usually bilateral and is performed with IV sedation and superficial local infiltration under image intensifier or CT guidance. [[K5 s. 238]]</li>
<li><b>Bony landmarks.</b> On a transverse line through L2, the entry points are about 8–10 cm lateral to the midline. [[K5 s. 238]] The needles pass around and below the 12th rib, at about 45° to the coronal plane and slightly cephalad, towards the L1 vertebral body. [[K5 s. 238]] After bone contact they are withdrawn and redirected to the anterolateral edge of the body. [[K5 s. 238]]</li>
<li><b>Why do the two needle tips lie in different positions?</b> The left tip stays just behind the aorta, and aortic pulsation may be transmitted to the needle. [[K5 s. 238]] The right tip lies a little further forward, just anterolateral to the aorta. [[K5 s. 238]] Structures near the needles include the great vessels, kidneys, liver and pancreas. [[K5 s. 238]]</li>
<li><b>Contrast.</b> Aspiration is performed to exclude an intravascular position. [[K5 s. 238]] The contrast collects around L1, and its posterior margin along the psoas fascia appears smooth. [[K5 s. 238]]</li>
<li><b>Effect.</b> The book describes 10 mL of local anaesthetic on each side, or phenol or 50% alcohol for neurolysis. [[K5 s. 238]] Transient postural hypotension may develop after a bilateral block, and the patient is told of this possibility. [[K5 s. 238]] A transaortic approach has also been described. [[K5 s. 238]]</li></ul>
<p>The widespread fibre network makes the coeliac plexus less suitable for a radiofrequency lesion. [[K5 s. 238]] K5 reports that, as an alternative to neurodestructive procedures aimed at the coeliac plexus, radiofrequency lesioning of the splanchnic nerves under image intensifier guidance is increasingly described. [[K5 s. 238]]</p>
<details class="an05-okuma"><summary>How is the same vertebral landmark read in the two blocks?</summary>
<p>Imagine that in an image you see the contrast beside the vertebral body. To decide which block was intended, look first at the level, then at the shape of the contrast and its relation to the great vessels. [[K5 s. 235–236]] [[K5 s. 238]]</p>
<ul class="ozet"><li><b>If the lumbar sympathetic chain is targeted,</b> the edge of the L2 or L3 body and the adjacent psoas major together bound the target. [[K5 s. 233–235]] After passing the psoas fascia the needle reaches the retroperitoneal tissue. [[K5 s. 235]] The contrast is expected to spread both upwards and downwards in front of the vertebral bodies rather than collect at a single point. [[K5 s. 236]]</li>
<li><b>If the coeliac plexus is targeted,</b> distinguish the L2 line used for the entry on the back from the L1 level where the contrast is expected to collect. [[K5 s. 238]] The two needle tips lie at different depths, because one stays behind the aorta while the other reaches its anterolateral side. [[K5 s. 238]] Here the structure giving the smooth posterior contrast margin is the psoas fascia. [[K5 s. 238]]</li></ul></details>
</section>
<section class="wrap blk ders-sec" id="an05-kraniyal">
<h2>Where is the synapse in the cranial outflow?</h2>
<p class="intro">The cranial outflow is carried by nerves III, VII, IX and X, with the vagus having the widest distribution. [[K5 s. 239–240]]</p>
${sekil('bagirsak','The target of the vagus in the bowel wall','Once the long preganglionic fibre synapses in the organ wall, only a short distance remains to the target cell. [[K5 s. 239–240]]')}
<p>The parasympathetic preganglionic fibre is myelinated, and the ganglion lies near or in the wall of the organ. [[K5 s. 239]] The short postganglionic pathway explains why the stimulation remains regional. [[K5 s. 239–240]] In the head, fibres from cranial nerves III, VII and IX synapse in four ganglia; sympathetic and sensory fibres going to similar targets pass through these ganglia without synapsing. [[K5 s. 239]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nerve</th><th>Ganglion</th><th>Target and response</th></tr></thead><tbody>
<tr><th>III · Oculomotor</th><td>Ciliary [[K5 s. 240]]</td><td>The sphincter pupillae constricts the pupil, and the ciliary muscle changes the shape of the lens for accommodation. [[K5 s. 240]]</td></tr>
<tr><th>VII · Facial</th><td>Pterygopalatine and submandibular [[K5 s. 240]]</td><td>The first stimulates secretion of the lacrimal gland, the second that of the submandibular and sublingual glands. [[K5 s. 240]]</td></tr>
<tr><th>IX · Glossopharyngeal</th><td>Otic [[K5 s. 240]]</td><td>Gives secretomotor fibres to the parotid. [[K5 s. 240]]</td></tr>
<tr><th>X · Vagus</th><td>Visceral mural ganglia [[K5 s. 240]]</td><td>Reaches the heart, lungs and alimentary tract through the cardiac, pulmonary and digestive plexuses. [[K5 s. 239–240]]</td></tr>
</tbody></table></div>
<p>The vagal efferents arise from the dorsal vagal nucleus in the central grey matter of the lower medulla oblongata. [[K5 s. 240]] The vagus takes over the cranial parasympathetic functions other than those of the eye and the salivary and lacrimal glands. [[K5 s. 239–240]]</p>
<ul class="ozet"><li><b>Heart.</b> Impulse formation, conduction, excitability and contraction are suppressed, and the rate and force of contraction decrease. [[K5 s. 239]]</li>
<li><b>Lung.</b> The bronchi constrict and the secretion of the mucous glands increases; a vasodilator effect on the vessels is possible. [[K5 s. 239]]</li>
<li><b>Digestion.</b> Up to the splenic flexure, the bowel muscle is stimulated, the pyloric sphincter is inhibited, and the secretion of the gastric and intestinal glands and their appendages increases. [[K5 s. 239]] The small ganglia in the bowel wall form Meissner's submucosal and Auerbach's myenteric plexuses. [[K5 s. 240]]</li></ul>
<p>The afferents returning from the heart, lungs and alimentary tract run in the vagus; their cell bodies lie in the nodose ganglion, and their central processes reach the dorsal vagal nucleus. [[K5 s. 241]]</p>
<div class="note plain"><b>Compare the two pathways to the parotid.</b> The pathway that increases secretion comes from cranial nerve IX to the otic ganglion, where it synapses before being distributed to the gland. [[K5 s. 240]] The pathway that regulates vascular tone leaves the superior cervical ganglion and then follows the branches of the external carotid artery to the otic ganglion. [[K5 s. 232]] These sympathetic fibres pass through the otic ganglion without a new synapse. [[K5 s. 239]]</div>
<details class="an05-okuma"><summary>Find the site of the synapse backwards from the target organ</summary>
<p><b>Start with the lacrimal gland.</b> The cell body of the neuron that supplies the gland via a short secretomotor fibre lies in the pterygopalatine ganglion. [[K5 s. 239–240]] The cranial nerve carrying parasympathetic fibres from the centre to this ganglion is VII. [[K5 s. 240]] Sympathetic fibres also reach the same ganglion from the internal carotid plexus by the deep petrosal nerve and pass through it without synapsing. [[K5 s. 231]] [[K5 s. 239]]</p>
<p><b>Then start from the bowel wall.</b> To look for the second neuron here, there is no need to return to the neck or the posterior abdominal wall; the ganglion is in the target organ itself. [[K5 s. 239–240]] Traced centrally, the vagal pathway extends from the digestive plexuses to the dorsal nucleus of the vagus. [[K5 s. 240]] In both examples, what is short is the final pathway from the ganglion to the effector cell. [[K5 s. 239–240]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an05-sakral">
<h2>Sacral outflow and pelvic organs</h2>
<p class="intro">The pelvic splanchnic nerves (nervi erigentes), arising from the anterior primary rami of S2 and S3, sometimes S4, join the pelvic plexus. [[K5 s. 241]]</p>
${sekil('pelvis','The nerve network between the bladder and the rectum','The parasympathetic fibres reaching the organ from the pelvic plexus synapse in small ganglia in the organ wall. [[K5 s. 241]]')}
<ul class="ozet"><li><b>Defaecation.</b> The sacral outflow stimulates the muscles of the rectum and probably of the lower colon, and inhibits the internal anal sphincter. [[K5 s. 241]]</li>
<li><b>Micturition.</b> The detrusor contracts while the internal bladder sphincter relaxes; these coordinated responses illustrate the role of sacral outflow in bladder emptying. [[K5 s. 241]]</li>
<li><b>Erectile tissues.</b> Vasodilator fibres go to the cavernous sinuses of the penis and clitoris. [[K5 s. 241]]</li></ul>
<p>Afferents carrying pain from the bladder, prostate, rectum and uterus run in the S2–S4 pelvic splanchnic nerves. [[K5 s. 241]] The connection of the sacral skin, buttock and back of the thigh to similar segments explains the referral of pain to these areas. [[K5 s. 241]] Here, S2–S4 refers to the afferent fibres that carry pain signals. [[K5 s. 241]] The motor fibres leaving the same region come from S2 and S3, sometimes S4. [[K5 s. 241]] As it runs from the periphery to the brain, the sensory fibre uses the sympathetic or parasympathetic nerve as a conduction pathway and does not synapse in autonomic ganglia. [[K5 s. 241]]</p>
<div class="note plain"><b>Reverse the direction in the bladder.</b> The last neuron of the motor pathway you trace towards the bladder lies in the organ wall, and when stimulated the detrusor contracts. [[K5 s. 226]] [[K5 s. 241]] If you trace pain from the bladder towards the spinal cord, you find a separate afferent fibre returning with the pelvic splanchnic nerves. [[K5 s. 241]] This fibre reaches the cell body in the sacral sensory ganglion without synapsing in the mural ganglion. [[K5 s. 241]]</div>
</section>
<section class="wrap blk ders-sec" id="an05-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="an05-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an05-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an05-3"></div></div></section>
<section class="wrap blk ders-sec" id="an05-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You are examining an axial section for a lumbar sympathetic block. Show the target on both sides. Which relations help you confirm the position?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>First find the vertebral body and the two psoas major muscles, then show the groove on each side between the anterolateral edge of the vertebral body and psoas major. [[K5 s. 229]] [[K5 s. 233]]</li>
<li>The ganglia lie in retroperitoneal areolar tissue, with the inferior vena cava in front on the right and the aorta on the left. [[K5 s. 233]]</li>
<li>At the L2 or L3 level the target is the anterolateral edge of the body, and a slight give may be felt as the needle passes through the psoas fascia. [[K5 s. 235]]</li>
<li>The contrast is expected to spread up and down in front of the bodies. [[K5 s. 235–236]]</li></ol>
<div class="note"><b>Draw.</b> On the axial section mark the anterior direction and the patient's right, and place the vertebra, both psoas muscles, the ganglia, the aorta and the vena cava. [[K5 s. 233–234]]</div>
<h3>Follow-up questions</h3><ul class="ozet"><li>Where do the right and left needle tips lie in relation to the aorta in a coeliac block? [[K5 s. 238]]</li><li>What is the relation of the chain to the neck of the first rib, and which ganglia fuse to form the stellate ganglion? [[K5 s. 229]] [[K5 s. 232]]</li><li>How does the pelvic splanchnic nerve differ from the greater splanchnic nerve going to the coeliac ganglion? [[K5 s. 232]] [[K5 s. 241]]</li></ul></section>
<section class="wrap blk ders-sec" id="an05-ozet"><h2>Summary</h2><ul class="ozet"><li>The white ramus enters the chain from T1–L2, whereas a grey ramus reaches every spinal nerve. [[K5 s. 228–229]]</li>
<li>The neck of the first rib in the neck, and the groove between psoas and the vertebral body in the lumbar region, are landmarks for following the chain. [[K5 s. 229]]</li>
<li>The coeliac ganglia lie on either side of the root of the artery at L1, and the hypogastric plexus lies between the common iliac arteries. [[K5 s. 236–237]]</li>
<li>Parasympathetic fibres synapse close to the target, and visceral afferents pass through autonomic ganglia without synapsing. [[K5 s. 239–241]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="05"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/04f">← Popliteal fossa, nerves of the leg and foot, and dermatomes of the lower limb</a><a href="#/dersler/anatomi/06a">Next: Introduction to the cranial nerves and nerves I–IV →</a></nav>
</section>`,
  };
})();
