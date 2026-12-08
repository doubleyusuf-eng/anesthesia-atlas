VERI.sorular = VERI.sorular || {};
VERI.sorular['an06e-1'] = {
  no: 1, kok: 'Glossopharyngeal nerve', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 281–283]]',
  onermeler: [
    { t: 'The motor fibres to stylopharyngeus arise from the inferior salivatory nucleus.', d: false, n: 'The motor fibres of this muscle arise from the rostral nucleus ambiguus. [[K5 s. 281]]' },
    { t: 'The tympanic branch arises within the jugular foramen.', d: true, n: 'IX gives off its tympanic branch before leaving the skull base. [[K5 s. 282]]' },
    { t: 'The carotid body is the dilatation at the origin of the internal carotid.', d: false, n: 'The dilatation is the sinus, whereas the body is the chemoreceptor deep to the bifurcation. [[K5 s. 283]]' },
    { t: 'Stimulation of the carotid sinus slows the heart rate.', d: true, n: 'The baroreceptor reflex lowers heart rate and blood pressure. [[K5 s. 283]]' },
    { t: 'Dysphonia after a unilateral IX block shows that the vagus has been spared.', d: false, n: 'Dysphonia and tachycardia may suggest a vagal block. [[K5 s. 283]]' },
  ],
};

VERI.sorular['an06e-2'] = {
  no: 2, kok: 'Course and branches of the vagus', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 285–288]]',
  onermeler: [
    { t: 'The left recurrent laryngeal branch arises at the inferior border of the aortic arch.', d: true, n: 'The left vagus gives off its recurrent branch at the inferior border of the arch. [[K5 s. 286]]' },
    { t: 'The superior vagal ganglion lies within the jugular foramen.', d: true, n: 'The inferior ganglion lies at the exit. [[K5 s. 285]]' },
    { t: 'The left inferior cervical cardiac branch joins the deep cardiac plexus.', d: false, n: 'It passes in front of the arch to reach the superficial cardiac plexus. [[K5 s. 288]]' },
    { t: 'The posterior vagal trunk carries fibres of the right vagus only.', d: false, n: 'Fibres from the left side also join the posterior oesophageal plexus. [[K5 s. 286]]' },
    { t: 'Taste fibres from the epiglottis run in the internal branch of the superior laryngeal nerve.', d: true, n: 'This pathway reaches the posterior part of the nucleus of the tractus solitarius. [[K5 s. 285]]' },
  ],
};

VERI.sorular['an06e-3'] = {
  no: 3, kok: 'Accessory and hypoglossal nerves', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 289–291]]',
  onermeler: [
    { t: 'The accessory nerve enters the skull from the spinal canal through the jugular foramen.', d: false, n: 'The spinal fibres enter the skull through the foramen magnum, then reach the jugular foramen. [[K5 s. 289]]' },
    { t: 'The accessory nerve enters the deep surface of trapezius.', d: true, n: 'The entry point lies about 5 cm above the clavicle. [[K5 s. 290]]' },
    { t: 'The hypoglossal nucleus lies in the somatic efferent column.', d: true, n: 'The nucleus lies in the floor of the fourth ventricle. [[K5 s. 290]]' },
    { t: 'The C1 fibres to geniohyoid are carried with the hypoglossal nerve.', d: true, n: 'Some C1 fibres reach geniohyoid and thyrohyoid with XII. [[K5 s. 291]]' },
    { t: 'In a lesion of the hypoglossal nucleus, the protruded tongue deviates towards the side of the lesion.', d: true, n: 'Paralysis and atrophy develop in the tongue muscles on the same side. [[K5 s. 291]]' },
  ],
};

SAYFALAR['dersler/anatomi/06e'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 6 · Lesson 06e',
  baslik: 'Glossopharyngeal, vagus, accessory and hypoglossal nerves',
  lede: 'IX, X and XI leave through the jugular foramen. [[K5 s. 285]] XII passes through the hypoglossal canal to reach the tongue muscles. [[K5 s. 290]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an06e-farenks"><span>01</span>IX and pharynx</button>
  <button type="button" data-scroll="an06e-karotis"><span>02</span>Carotid and block</button>
  <button type="button" data-scroll="an06e-boyun"><span>03</span>X and neck</button>
  <button type="button" data-scroll="an06e-toraks"><span>04</span>Thorax</button>
  <button type="button" data-scroll="an06e-mide"><span>05</span>Stomach</button>
  <button type="button" data-scroll="an06e-aksesuar"><span>06</span>XI and neck</button>
  <button type="button" data-scroll="an06e-dil"><span>07</span>XII and tongue</button>
  <button type="button" data-scroll="an06e-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an06e-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an06e-ozet"><span>10</span>Summary</button>
</nav>
<section class="wrap blk ders-sec" id="an06e-farenks">
  <h2>IX · The nerve to the pharynx</h2>
  <p class="intro">IX carries both general sensation and taste from the posterior third of the tongue. [[K5 s. 281]] Its motor target is stylopharyngeus and its secretory target is the parotid. [[K5 s. 281]]</p>
  <div class="viz"><div class="viz-head"><h3>Stylopharyngeus and the pharyngeal wall</h3></div><div data-viz="an06e_farenks"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>First follow the yellow nerve from deep to the styloid process to the pharyngeal wall. [[K5 s. 282]] Then switch to the jugular foramen view. Moving from front to back, first find the sheath in which IX runs alone, then the second sheath that holds X and XI together. [[K5 s. 285]]</p>
  <h3>Four nuclei, four functions</h3>
  <dl class="an06e-liste">
    <dt>Motor</dt><dd>The branchial efferent fibres to stylopharyngeus, which develops from the third branchial arch, arise from the rostral end of the nucleus ambiguus, shared with the vagus. [[K5 s. 281]]</dd>
    <dt>Secretory</dt><dd>The inferior salivatory nucleus in the general visceral efferent column lies just rostral to the dorsal motor nucleus of the vagus. [[K5 s. 281]] The parasympathetic secretomotor fibres to the parotid begin here. [[K5 s. 281]]</dd>
    <dt>Taste</dt><dd>Fibres from the taste buds of the posterior third of the tongue pass to the nucleus of the tractus solitarius in the special visceral afferent column. [[K5 s. 281]] The chorda tympani branch of VII and also X bring taste information to this nucleus. [[K5 s. 281]]</dd>
    <dt>General sensation</dt><dd>Fibres from the tonsil, pharynx and posterior third of the tongue end in the dorsal sensory nucleus of the vagus, in the general visceral afferent column. [[K5 s. 281]]</dd>
  </dl>
  <h3>From the medulla to the tongue</h3>
  <dl class="an06e-liste">
    <dt>Exit</dt><dd>Four or five rootlets emerge from the upper medulla between the olive and the inferior cerebellar peduncle. [[K5 s. 281]] IX passes forwards and laterally, then turns sharply downwards and leaves the skull through the jugular foramen. [[K5 s. 281]]</dd>
    <dt>Foramen</dt><dd>IX has its own dural sheath. [[K5 s. 281]] Both its superior and inferior ganglia lie in the foramen and contain the first-order neuron cell bodies for taste and general sensation. [[K5 s. 282]]</dd>
    <dt>Neck</dt><dd>It descends forwards and downwards, deep to the styloid process and its muscles, between the internal carotid and the internal jugular vein. [[K5 s. 282]] It curves forwards between the two carotid arteries, crosses stylopharyngeus and enters the pharynx between the superior and middle constrictors. [[K5 s. 282]]</dd>
    <dt>Terminal branches</dt><dd>They carry taste and general sensation from the posterior third of the tongue and general sensation from the tonsillar and pharyngeal mucosa. [[K5 s. 282]]</dd>
    <dt>Tympanic branch</dt><dd>It arises within the foramen, supplies the tympanic cavity and continues as the lesser petrosal nerve. [[K5 s. 282]] It brings the preganglionic fibres destined for the parotid to the otic ganglion. [[K5 s. 282]]</dd>
  </dl>
  <h3>Orientation around the carotid</h3>
  <p>In the K5 view of the neck, IX, the vagus, the pharyngeal and superior laryngeal branches of the vagus, XI and XII are followed in the same vascular region. [[K5 s. 282]] The common carotid and the internal jugular vein are the guiding structures below. [[K5 s. 282]]</p>
  <p>To tell the arteries apart, find the superior thyroid, lingual, facial, ascending pharyngeal, occipital and posterior auricular arteries in the figure, and the maxillary and superficial temporal arteries above. [[K5 s. 282]] The descending branch of XII and the ansa hypoglossi also appear in this view. [[K5 s. 282]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-karotis">
  <h2>IX · Carotid reflexes and block anatomy</h2>
  <p class="intro">The carotid branch leaves IX just below the skull and descends along the internal carotid to two different receptors. [[K5 s. 282–283]]</p>
  <div class="viz"><div class="viz-head"><h3>Deep aspect of the carotid bifurcation</h3></div><div data-viz="an06e_karotis"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Approach the bifurcation from below. The sinus is a dilatation in the wall of the internal carotid itself. [[K5 s. 283]] The body is the small oval structure seen deep at the point where the two vessels divide. [[K5 s. 283]] In the bony view, establish the surface line with the mastoid process and the angle of the mandible, then find the styloid process. [[K5 s. 283]]</p>
  <h3>Pressure or blood chemistry?</h3>
  <dl class="an06e-liste">
    <dt>Carotid sinus</dt><dd>The thin-walled dilatation at the origin of the internal carotid is richly innervated by IX and is the body’s main baroreceptor. [[K5 s. 283]] When it is stimulated, the afferent signal travels in IX, and blood pressure and heart rate fall reflexly. [[K5 s. 283]]</dd>
    <dt>Carotid body</dt><dd>The oval, reddish-brown body measuring about 5 mm in length lies deep to the common carotid bifurcation and is a chemoreceptor. [[K5 s. 283]] Together with the aortic body, it is sensitive especially to changes in the partial pressures of O₂ and CO₂ and to a rise in H⁺. [[K5 s. 283]]</dd>
    <dt>Microstructure</dt><dd>Scattered chromaffin cells, abundant sinusoids and numerous branches of IX lie among the polyhedral cells. [[K5 s. 283]] Blood flow per gram of tissue is the highest of any organ, so changes in H⁺ and O₂ can be monitored. [[K5 s. 283]]</dd>
  </dl>
  <h3>From sensory loss to neuralgia</h3>
  <dl class="an06e-liste">
    <dt>Complete section</dt><dd>Pharyngeal sensation, taste and general sensation at the tongue base, and parotid secretion are lost. [[K5 s. 283]] There is partial weakness of the pharyngeal muscles. [[K5 s. 283]] Because the vagus or its nuclei are often involved as well, an isolated IX lesion is rare and difficult to recognise. [[K5 s. 283]]</dd>
    <dt>Neuralgia</dt><dd>Severe pain in the tonsillar region is triggered by yawning and, in advanced cases, by chewing. [[K5 s. 283]] Glossopharyngeal block is used in neuralgia and in the palliative care of head and neck malignancy. [[K5 s. 283]]</dd>
    <dt>Block technique in the book</dt><dd>The target lies between the jugular exit and the point where IX passes deep to the styloid process. [[K5 s. 283]] A needle advanced perpendicular to the skin at the midpoint of the line joining the mastoid process and the angle of the mandible is expected to reach the styloid within 3 cm. [[K5 s. 283]] The source describes tracing the bone backwards and injecting as soon as contact is lost. [[K5 s. 283]]</dd>
    <dt>Neighbouring nerves</dt><dd>The anaesthetic almost always spreads, and X, XI and XII may be affected. [[K5 s. 283]] The patient usually has little discomfort, and weakness of sternocleidomastoid and trapezius is seen rarely. [[K5 s. 283]] Tachycardia and dysphonia may suggest a vagal block. [[K5 s. 283]] A bilateral block should not be attempted. [[K5 s. 283]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an06e-boyun">
  <h2>X · Nuclei, jugular foramen and neck</h2>
  <p class="intro">The vagus, the largest, most widely distributed of the cranial nerves, has an asymmetrical course and runs in the carotid sheath in the neck. [[K5 s. 284–285]]</p>
  <div class="viz"><div class="viz-head"><h3>Find the vagus in the carotid sheath</h3></div><div data-viz="an06e_boyun"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>First find the sections of the vein and the artery. Between them, close to the back, the small yellow section is the vagus. [[K5 s. 285]] Moving backwards, you meet a second nerve. [[K5 s. 285]] This is the sympathetic chain, and what distinguishes it from the vagus is that it lies outside the carotid sheath. [[K5 s. 285]]</p>
  <h3>Which fibre goes where?</h3>
  <dl class="an06e-liste">
    <dt>Motor</dt><dd>It supplies the larynx, bronchial muscle and the alimentary canal as far as the splenic flexure. [[K5 s. 284]] It slows the heart rate. [[K5 s. 284]]</dd>
    <dt>Sensory</dt><dd>It receives sensation from the dura, external auditory meatus, respiratory tract, heart and the alimentary canal as far as the ascending colon, and taste from the epiglottis. [[K5 s. 284]]</dd>
    <dt>Secretomotor</dt><dd>It goes to the bronchial mucous glands, the alimentary canal and associated organs. [[K5 s. 284]]</dd>
  </dl>
  <h3>Three centres in the medulla</h3>
  <dl class="an06e-liste">
    <dt>Dorsal nucleus</dt><dd>It lies in the central grey matter of the caudal medulla, beneath the floor of the fourth ventricle. [[K5 s. 284]] The book defines this nucleus as a mixed general visceral centre. [[K5 s. 284–285]] It contains the motor neurons to the heart, bronchi and alimentary canal and receives sensation from the larynx, lungs, pharynx, alimentary canal and heart. [[K5 s. 285]]</dd>
    <dt>Nucleus ambiguus</dt><dd>This is the branchial efferent centre deep in the reticular formation. [[K5 s. 285]] In the classical description it sends motor fibres via IX, X and XI to the voluntary muscles of branchial origin in the pharynx, larynx and palate. [[K5 s. 285]]</dd>
    <dt>Nucleus of the tractus solitarius</dt><dd>The chorda tympani reaches the anterior part of the special afferent nucleus in the central grey matter, IX reaches its middle and X its posterior part. [[K5 s. 285]] The taste fibres of X come from the epiglottis and valleculae via the internal branch of the superior laryngeal nerve. [[K5 s. 285]]</dd>
  </dl>
  <h3>From the jugular exit to the carotid sheath</h3>
  <dl class="an06e-liste">
    <dt>Rootlets</dt><dd>About ten rootlets of X emerge from the posterolateral sulcus between the olive and the inferior cerebellar peduncle, in line with the rootlets of IX, and unite into a single trunk. [[K5 s. 285]]</dd>
    <dt>Front to back</dt><dd>In the jugular foramen the order is the inferior petrosal sinus, IX, X, XI and the internal jugular vein. [[K5 s. 285]] X and XI lie in a common dural sheath, and a fibrous septum separates IX. [[K5 s. 285]]</dd>
    <dt>Ganglia</dt><dd>The superior ganglion lies in the foramen and the inferior ganglion at its exit. [[K5 s. 285]] Like the dorsal root ganglia of the spinal nerves, both contain the cell bodies of unipolar sensory neurons. [[K5 s. 285]] The superior ganglion communicates with IX and the superior cervical sympathetic ganglion, and the inferior ganglion with XII and the C1–C2 loop. [[K5 s. 285]]</dd>
    <dt>Cross-section in the neck</dt><dd>Above, the vagus lies between the internal carotid and the internal jugular vein and slightly behind them. [[K5 s. 285]] Lower down, the vagus lies between the internal jugular vein and the common carotid artery. [[K5 s. 285]] The sympathetic chain lies behind the sheath, and the prevertebral fascia separates the sheath from longus capitis and longus cervicis. [[K5 s. 285]]</dd>
  </dl>
  <h3>From the jugular fossa to the ear, from the neck to the palate</h3>
  <dl class="an06e-liste">
    <dt>Meningeal branch</dt><dd>It arises from the superior ganglion and passes backwards through the jugular foramen to reach the dura. [[K5 s. 288]]</dd>
    <dt>Auricular branch</dt><dd>From the superior ganglion it enters a canal in the lateral wall of the jugular fossa and emerges between the mastoid process and the tympanic plate. [[K5 s. 288]] In the petrous bone it communicates with VII, and after leaving the bone with the posterior auricular branch of VII. [[K5 s. 288]] It supplies the medial surface of the pinna, the external auditory meatus and the outer surface of the tympanic membrane. [[K5 s. 288]]</dd>
    <dt>Stimuli from the ear</dt><dd>The name “alderman’s nerve” rests on the claim that cold water or other stimuli in the external ear increase appetite. [[K5 s. 288]] The suggested explanation is that the external ear and gastric secretion and emptying share vagal innervation. [[K5 s. 288]] Irritation of the membrane may perhaps cause vomiting through a vagal reflex, and in children acute otitis may present with abdominal pain. [[K5 s. 288]]</dd>
    <dt>Pharyngeal branch</dt><dd>It arises from the inferior ganglion, passes between the two carotids, runs downwards and forwards and joins the pharyngeal plexus on the middle constrictor. [[K5 s. 288]] The classical description attributes most of its fibres to cranial XI, whereas the study in the book found vagal fibres emerging from the lower part of the nucleus ambiguus in four or five rootlets. [[K5 s. 288]]</dd>
    <dt>Pharyngeal plexus</dt><dd>The pharyngeal branch of IX and the superior cervical sympathetic ganglion also join the plexus. [[K5 s. 288]] The plexus gives sensation to the pharyngeal mucosa and motor fibres to the superior, middle and inferior constrictors. [[K5 s. 288]] In the palate, palatoglossus, palatopharyngeus and levator palati are supplied from it, whereas tensor palati is supplied by the mandibular branch of V. [[K5 s. 288]]</dd>
  </dl>
  <h3>Reading the medullary section</h3>
  <p>The transverse section in K5 passes through the caudal part of the fourth ventricle and shows the nuclei of X and XII in the same plane. [[K5 s. 284]] The tractus solitarius, the dorsal nucleus of X and the deep-lying nucleus ambiguus help to distinguish, in this section, the sensory pathways from the visceral and branchial motor pathways. [[K5 s. 284–285]]</p>
  <p>Use the olive, the pyramid and the inferior cerebellar peduncle to describe the site of exit. [[K5 s. 284–285]] Other landmarks in the section are the medial lemniscus, the olivocerebellar tract, the spinal tract of V and the spinothalamic tract. [[K5 s. 284]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-toraks">
  <h2>X · Thoracic inlet and recurrent branches</h2>
  <p class="intro">The right recurrent laryngeal nerve leaves the vagus at the root of the neck, whereas the left recurrent laryngeal nerve leaves it in the thorax. [[K5 s. 285–287]]</p>
  <div class="viz"><div class="viz-head"><h3>Thoracic inlet and aortic arch from the front</h3></div><div data-viz="an06e_toraks"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>On each side, follow the yellow branch back to the vessel where it leaves the main trunk. [[K5 s. 285–286]] If you try to place both turns on the same horizontal line, you will look for the right-sided branch too low. [[K5 s. 285–287]] Take the subclavian artery as the starting landmark on the right and the aortic arch on the left. [[K5 s. 285–286]]</p>
  <h3>Follow both sides by their vessels</h3>
  <dl class="an06e-liste">
    <dt>Right</dt><dd>The vagus crosses the first part of the subclavian artery, and the recurrent branch leaves at the inferior border of the artery. [[K5 s. 285–286]] The main trunk enters the thorax behind the right brachiocephalic vein and lies against the side of the trachea. [[K5 s. 285]] Here the azygos vein, which crosses the vagus, is the only structure separating the nerve from the lung and pleura. [[K5 s. 285]]</dd>
    <dt>Left</dt><dd>The vagus enters the thorax between the left carotid and the left subclavian, behind the left brachiocephalic vein. [[K5 s. 286]] It crosses the aortic arch more laterally and posteriorly than the phrenic nerve, with the left superior intercostal vein lying between the two nerves. [[K5 s. 286]] The recurrent branch leaves at the inferior border of the arch. [[K5 s. 286]]</dd>
    <dt>Asymmetry</dt><dd>The development of the aortic arch and its branches explains why the vagus has different relations on the two sides at the root of the neck and why the recurrent laryngeal nerves take different courses. [[K5 s. 287]]</dd>
  </dl>
  <h3>Branches reaching the heart and lung</h3>
  <dl class="an06e-liste">
    <dt>Neck branches</dt><dd>The right recurrent laryngeal nerve and the cervical cardiac branches are added to the pharyngeal and superior laryngeal branches. [[K5 s. 287]] Of the cardiac branches, one usually arises from the upper vagus and the other from the root of the neck. [[K5 s. 288]]</dd>
    <dt>Deep cardiac plexus</dt><dd>The right cervical branches descend behind the subclavian along the trachea. [[K5 s. 288]] On the left, the branches enter the thorax with the vagus, and the upper branch follows the trachea to the deep plexus. [[K5 s. 288]] All the other cardiac branches arising in the mediastinum from the vagus and the two recurrent nerves also go to the deep plexus. [[K5 s. 289]]</dd>
    <dt>Superficial cardiac plexus</dt><dd>The left inferior cervical cardiac branch passes in front of the aortic arch and joins the superficial plexus. [[K5 s. 288]]</dd>
    <dt>Pulmonary plexuses</dt><dd>Each vagus branches behind its own lung root and joins the posterior pulmonary plexus, and the branches enter the lung at the hilum. [[K5 s. 285–286]] Two or three anterior branches arising just above the hilum go to the anterior plexus, and the larger and more numerous posterior branches go to the posterior plexus. [[K5 s. 289]] Both plexuses contain sympathetic fibres. [[K5 s. 289]]</dd>
    <dt>Other thoracic branches</dt><dd>In addition to the left recurrent, cardiac and pulmonary branches, pericardial and oesophageal branches arise in the thorax. [[K5 s. 287–288]]</dd>
  </dl>
  <h3>Structures in the same plane at the root of the neck</h3>
  <p>In the book’s view of the root of the neck, the common carotid, the subclavian artery and vein and the vertebral artery are distinguished. [[K5 s. 286]] Scalenus anterior, the phrenic nerve, the brachial plexus, the dome of the pleura and the thoracic duct are also landmarks of this region. [[K5 s. 286]] In the midline, the trachea is shown in front of the oesophagus and sternohyoid in front of sternothyroid. [[K5 s. 286]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-mide">
  <h2>X · From the oesophageal plexuses to the stomach</h2>
  <p class="intro">On the oesophagus, fibres from the right and left vagi intermingle. [[K5 s. 286]]</p>
  <div class="viz"><div class="viz-head"><h3>Anterior vagus at the cardia and lesser curvature</h3></div><div data-viz="an06e_mide"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Find the anterior trunk descending from the oesophagus to the cardia. [[K5 s. 286–287]] In this view, distinguish the gastric branches heading for the lesser curvature from the point where the hepatic branch leaves. [[K5 s. 287]] That you are following the anterior trunk does not mean that all the fibres you see come from the left vagus in the neck. [[K5 s. 286]]</p>
  <h3>How the fibres regroup in the plexuses</h3>
  <dl class="an06e-liste">
    <dt>Behind</dt><dd>Two or more cords from the right posterior pulmonary plexus reach the back of the oesophagus. [[K5 s. 286]] With fibres joining from the left vagus, the posterior oesophageal plexus forms, and then the right vagal trunk, which contains fibres from both sides. [[K5 s. 286]]</dd>
    <dt>In front</dt><dd>At least two cords from the left posterior pulmonary plexus descend in front of the oesophagus. [[K5 s. 286]] A single anterior trunk arises from the anterior oesophageal plexus, which receives fine branches from the right vagus. [[K5 s. 286]]</dd>
    <dt>Why is the left in front?</dt><dd>When the lesser sac forms, the left side of the stomach rotates to form the anterior wall. [[K5 s. 287]] This rotation carries the left vagus forwards and the right vagus backwards. [[K5 s. 287]]</dd>
  </dl>
  <h3>After the hiatus</h3>
  <dl class="an06e-liste">
    <dt>Posterior trunk</dt><dd>At the oesophageal hiatus of the diaphragm it lies to the right of the oesophagus and distinctly behind it. [[K5 s. 286]] It gives branches to both surfaces of the upper part of the body of the stomach. [[K5 s. 286]] Most of the fibres form the coeliac branch, which follows the left gastric artery to the coeliac ganglia. [[K5 s. 286]] From there they are distributed to the intestines, associated organs, kidneys and adrenal glands. [[K5 s. 286]]</dd>
    <dt>Anterior trunk</dt><dd>At the hiatus it passes very close to the anterior surface of the oesophagus and gives branches to the cardia and lesser curvature. [[K5 s. 286–287]] The pyloric branch (nerve of Latarjet) arising from its large hepatic branch reaches the upper border of the pylorus and the antrum. [[K5 s. 287]]</dd>
    <dt>Connect the links</dt><dd>The book lists IX, XI, XII, the superior cervical sympathetic ganglion, C1 and C2 among the trunk and ganglion connections of the vagus. [[K5 s. 289]] The auricular branch communicates with VII, and the pharyngeal plexus with IX and the superior cervical ganglion. [[K5 s. 289]] The cardiac, pulmonary, oesophageal and gastric branches connect with sympathetic fibres going to the viscera. [[K5 s. 289]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an06e-aksesuar">
  <h2>XI · The accessory nerve in the posterior triangle</h2>
  <p class="intro">Loss of the accessory nerve during dissection of the posterior triangle can result in paresis of sternocleidomastoid and trapezius. [[K5 s. 290]]</p>
  <div class="viz"><div class="viz-head"><h3>Surface anatomy from tragus to trapezius</h3></div><div data-viz="an06e_aksesuar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Find the yellow nerve at the posterior border of sternocleidomastoid and follow it to where it passes under trapezius. [[K5 s. 290]] The two surface landmarks serve different purposes. [[K5 s. 290]] The tragus fixes the start of the line, and the clavicle fixes the height of the end point on the anterior border of trapezius. [[K5 s. 290]]</p>
  <h3>The cranial root controversy</h3>
  <dl class="an06e-liste">
    <dt>Classical description</dt><dd>It used to be accepted that medullary rootlets emerging between the olive and the inferior cerebellar peduncle briefly joined spinal XI. [[K5 s. 289]] According to this description, the cranial fibres separate in the jugular foramen and pass with the vagus to the palate, pharynx and larynx. [[K5 s. 289]]</dd>
    <dt>Dissection finding</dt><dd>In the study reported in the book, all the medullary rootlets that did not join IX joined X in the foramen. [[K5 s. 289]] The XI rootlets emerged caudal to the olive, and no XI–X connection could be demonstrated in the foramen. [[K5 s. 289]] With this finding the authors describe XI as a nerve made up of the spinal root only. [[K5 s. 289]] Despite its cervical origin, the fact that it leaves through a foramen in the skull allows the name “cranial nerve” to be used. [[K5 s. 290]]</dd>
  </dl>
  <h3>From the spinal cord to trapezius</h3>
  <dl class="an06e-liste">
    <dt>Exit</dt><dd>Fibres arising from the long nucleus in the anterior horn of the upper five cervical segments leave the cord exactly midway between the anterior and posterior roots. [[K5 s. 289]] They unite and ascend into the skull through the foramen magnum. [[K5 s. 289]] XI enters the jugular foramen in a common dural sheath with the approaching vagal rootlets, whereas IX lies in a separate sheath in front. [[K5 s. 289]]</dd>
    <dt>Neck</dt><dd>XI passes backwards, most often superficial to the internal jugular vein and less often deep to it. [[K5 s. 290]] It crosses the transverse process of the atlas, and the occipital artery crosses the nerve. [[K5 s. 290]] It pierces and supplies sternocleidomastoid, crosses the posterior triangle and enters the deep surface of trapezius about 5 cm above the clavicle. [[K5 s. 290]]</dd>
    <dt>Surface line</dt><dd>Join the tragus to the anterior border of trapezius 5 cm above the clavicle. [[K5 s. 290]] The line crosses the transverse process of the atlas and the junction of the upper and middle thirds of the posterior border of sternocleidomastoid. [[K5 s. 290]]</dd>
    <dt>Lesion</dt><dd>Section of the spinal fibres or a lesion of their motor cells causes paresis of both muscles. [[K5 s. 290]] The book gives en bloc dissection of the cervical lymph nodes as an example, in which the nerve is sacrificed while the posterior triangle is cleared. [[K5 s. 290]] The classical “cranial root” lesion is rarely isolated, and when it is involved together with the vagus, pharyngeal and laryngeal paresis causes dysphagia and dysphonia. [[K5 s. 290]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an06e-dil">
  <h2>XII · Tongue muscles and the accompanying C1 fibres</h2>
  <p class="intro">The hypoglossal nerve supplies all the intrinsic and extrinsic muscles of the tongue except palatoglossus. [[K5 s. 290]]</p>
  <div class="viz"><div class="viz-head"><h3>The hypoglossal nerve in the floor of the mouth</h3></div><div data-viz="an06e_dil"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Follow the yellow nerve where the muscle fibres change direction. XII, seen on hyoglossus, runs forwards towards genioglossus. [[K5 s. 290]] When you interpret the direction of deviation on protrusion of the tongue, also compare muscle bulk. [[K5 s. 291]] In a nuclear or nerve lesion, atrophy is expected, whereas in a supranuclear lesion the opposite side is paretic and no atrophy develops. [[K5 s. 291]]</p>
  <h3>From the medulla to the floor of the mouth</h3>
  <dl class="an06e-liste">
    <dt>Nucleus and canal</dt><dd>The somatic efferent nucleus lies in the floor of the fourth ventricle. [[K5 s. 290]] About a dozen rootlets emerge from the medulla between the pyramid and the olive, unite and pass through the hypoglossal canal (anterior condylar canal). [[K5 s. 290]]</dd>
    <dt>Carotids</dt><dd>XII lies first deep to the internal carotid and the jugular vein, then descends between them to just above the angle of the mandible. [[K5 s. 290]] It passes forwards over the two carotid arteries and crosses the loop of the lingual artery. [[K5 s. 290]]</dd>
    <dt>Tongue base</dt><dd>Running forwards and upwards on hyoglossus, it passes deep to the digastric tendon, stylohyoid and mylohyoid. [[K5 s. 290]] Here it lies next to the deep surface of the submandibular gland, then beneath the submandibular duct and the lingual nerve. [[K5 s. 290]] It passes onto genioglossus and is distributed to the tongue muscles. [[K5 s. 290]]</dd>
  </dl>
  <h3>Cervical fibres carried with XII</h3>
  <dl class="an06e-liste">
    <dt>Atlas level</dt><dd>The anterior primary ramus of C1 joins XII. [[K5 s. 290]] Most of these fibres pass into the descendens hypoglossi, which leaves as XII crosses the internal carotid. [[K5 s. 290–291]]</dd>
    <dt>Ansa hypoglossi</dt><dd>The descendens hypoglossi descends on the carotid sheath and joins the descendens cervicalis from C2–C3 to form the loop. [[K5 s. 291]] Branches pass from the loop to omohyoid, sternothyroid and sternohyoid. [[K5 s. 291]]</dd>
    <dt>Separate targets</dt><dd>The other C1 fibres reach thyrohyoid and geniohyoid with XII. [[K5 s. 291]]</dd>
  </dl>
  <h3>Examination by protruding the tongue</h3>
  <dl class="an06e-liste">
    <dt>Nucleus or nerve</dt><dd>The nerve may also be divided inadvertently during carotid endarterectomy. Paralysis and atrophy develop on the same side, and the protruded tongue deviates towards the side of the lesion. [[K5 s. 291]]</dd>
    <dt>Supranuclear</dt><dd>When the corticobulbar pathway is involved, paresis without atrophy develops in the opposite half of the tongue. [[K5 s. 291]]</dd>
  </dl>
  <p>In the book’s view of the distal course, styloglossus, stylohyoid and geniohyoid are also picked out in addition to hyoglossus and genioglossus. [[K5 s. 291]] The lingual artery and the internal jugular vein are the vascular landmarks, and the descendens hypoglossi and the branch to thyrohyoid show the routes of the cervical fibres. [[K5 s. 291]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-p1">
  <h2>Part I · Multiple true–false</h2>
  <p>Answer each statement separately, then compare your reasoning with the source page.</p>
  <div class="viz"><div data-viz="mtf" data-q="an06e-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06e-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06e-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an06e-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>A patient who has had a unilateral block for glossopharyngeal neuralgia develops dysphonia and tachycardia. Using the course of the target nerve, how would you explain these two findings?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>IX lies in a separate sheath in the jugular foramen, with X and XI in a common sheath just behind it. [[K5 s. 285]]</li>
    <li>The target lies between the exit of IX from the foramen and its turn deep to the styloid. [[K5 s. 283]]</li>
    <li>Show the mastoid process and the angle of the mandible on the surface, and the styloid process as the deep landmark. [[K5 s. 283]]</li>
    <li>Anaesthetic spreading to the neighbouring X can explain the dysphonia and tachycardia. [[K5 s. 283]] The vagus carries motor fibres to the larynx and cardio-inhibitory fibres to the heart. [[K5 s. 284]]</li>
    <li>XI and XII may also be affected, and weakness of sternocleidomastoid and trapezius is rare. [[K5 s. 283]] The book categorically excludes a bilateral block. [[K5 s. 283]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> In the jugular foramen, place from front to back the inferior petrosal sinus, IX, X, XI and the internal jugular vein. [[K5 s. 285]] Show the separate and common dural sheaths. [[K5 s. 285]]</div>
  <div class="note plain"><b>Further questions</b><ul><li>What are the afferent pathway and the stimuli of the carotid sinus and the carotid body? [[K5 s. 282–283]]</li><li>Beneath which vessels would you look for the right and left recurrent branches? [[K5 s. 285–286]]</li><li>Which muscle findings would distinguish an injury to XI after neck dissection from a lesion of the hypoglossal nucleus? [[K5 s. 290–291]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an06e-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>IX carries general sensation and taste from the tongue base, motor innervation to stylopharyngeus and secretomotor innervation to the parotid. [[K5 s. 281]]</li>
    <li>The recurrent branch of X leaves at the inferior border of the subclavian artery on the right and of the aortic arch on the left. [[K5 s. 285–286]]</li>
    <li>The fibres mix in the oesophageal plexuses, so both the anterior and the posterior trunk carry fibres from both vagi. [[K5 s. 286–287]]</li>
    <li>Section of XI in the posterior triangle weakens sternocleidomastoid and trapezius. [[K5 s. 290]]</li>
    <li>When the XII nucleus or nerve is damaged, the tongue deviates on protrusion towards the atrophic side. [[K5 s. 291]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="06e"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/06d">← Abducens, facial and vestibulocochlear nerves</a><a href="#/dersler/anatomi/07a">Next: Thoracic inlet and antecubital fossa →</a></nav>
</section>`,
};
