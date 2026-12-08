VERI.sorular = VERI.sorular || {};
VERI.sorular['an01f-1'] = {
  no: 1, kok: 'Attachments and passages', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 72–74]]',
  onermeler: [
    { t: 'The left crus is attached as far down as the body of the third lumbar vertebra.', d: false, n: 'The left crus arises from the bodies of L1 and L2. [[K5 s. 72]]' },
    { t: 'The median arcuate ligament joins the two crura.', d: true, n: 'This fibrous arch extends between the crura. [[K5 s. 72]]' },
    { t: 'The sympathetic trunk passes behind the lateral arcuate ligament.', d: false, n: 'The sympathetic trunk passes behind the medial arcuate ligament. [[K5 s. 74]]' },
    { t: 'The vagus nerves accompany the oesophagus at the T10 level.', d: true, n: 'The oesophageal branches of the left gastric vessels also pass through this opening. [[K5 s. 74]]' },
    { t: 'The azygos vein pierces the left crus.', d: false, n: 'The hemiazygos vein passes through the left crus, whereas the azygos vein accompanies the aorta at T12. [[K5 s. 74]]' },
  ],
};
VERI.sorular['an01f-2'] = {
  no: 2, kok: 'Phrenic nerve and movement of the domes', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 74–75]]',
  onermeler: [
    { t: 'The phrenic nerve carries proprioceptive fibres from the centre of the diaphragm.', d: true, n: 'Proprioception from the centre is carried by the phrenic nerve. [[K5 s. 75]]' },
    { t: 'The left phrenic nerve sends its terminal branches to the thoracic surface of the muscle.', d: false, n: 'The terminal fibres of both phrenic nerves reach the muscle from its abdominal surface. [[K5 s. 75]]' },
    { t: 'In the lateral position, movement of the upper dome is relatively reduced.', d: true, n: 'The upper dome sits lower and moves less. [[K5 s. 75]]' },
    { t: 'In inspiration the domes move further than the central tendon.', d: true, n: 'The descent is more marked in the domes. [[K5 s. 75]]' },
    { t: 'In forced expiration, contraction of the abdominal muscles pushes the diaphragm down.', d: false, n: 'The raised intra-abdominal pressure pushes the relaxed diaphragm upwards. [[K5 s. 75]]' },
  ],
};
VERI.sorular['an01f-3'] = {
  no: 3, kok: 'Junction, development and hernias', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 76–78]]',
  onermeler: [
    { t: 'A Morgagni hernia develops through the posterior pleuroperitoneal canal.', d: false, n: 'This canal is the site of a Bochdalek hernia. [[K5 s. 78]]' },
    { t: 'The central tendon develops from the septum transversum.', d: true, n: 'The precursor that becomes the central tendon is the septum transversum. [[K5 s. 76]]' },
    { t: 'In a Heller operation, dividing the oesophageal muscle abolishes the high-pressure zone in the lower oesophagus.', d: true, n: 'This observation supports a relationship between the physiological sphincter and muscle. [[K5 s. 76]]' },
    { t: 'In a para-oesophageal hernia the cardia remains in its usual position.', d: true, n: 'As the fundus rises, the cardio-oesophageal junction is preserved. [[K5 s. 78]]' },
    { t: 'If the physiological sphincter is competent, a sliding hernia may produce no regurgitation.', d: true, n: 'The crural sling contributes to closure, but a competent physiological sphincter can prevent reflux. [[K5 s. 76]]' },
  ],
};

const AN01F_NAV = [
  ['kas', 'Attachments'], ['gecit', 'Openings'], ['solunum', 'Respiratory movement'], ['frenik', 'Phrenic nerve'], ['kardiya', 'Cardia'],
  ['herni', 'Development and hernias'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
SAYFALAR['dersler/anatomi/01f'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 1 · Lesson 01f', baslik: 'Diaphragm',
  lede: 'This broad muscular partition separating the thorax from the abdomen is one of the distinguishing features of mammals. [[K5 s. 72]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AN01F_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an01f-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an01f-kas">
  <h2>Central tendon and attachments</h2>
  <p class="intro">The surrounding muscle fibres meet at the cloverleaf-shaped central tendon, where strong bundles are interwoven. [[K5 s. 72]]</p>
  <div class="viz"><div class="viz-head"><h3>View from below · abdominal surface</h3></div><div data-viz="an01f_kubbeler"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Above, the central tendon fuses with the fibrous pericardium; around it lies the muscular part of the diaphragm. [[K5 s. 72]]</p>
  <dl class="an01f-cift">
    <dt>Behind · crura</dt><dd>The larger right crus arises from the bodies of L1–L3 and the left crus from L1–L2. [[K5 s. 72]]</dd>
    <dt>Behind · three ligaments</dt><dd>The median arcuate ligament joins the two crura by a fibrous arch. [[K5 s. 72]] The medial arcuate ligament is the thickened fascia over psoas major. [[K5 s. 72–73]] The lateral arcuate ligament is formed by a condensation of the fascia of quadratus lumborum and ends laterally near the tip of the 12th rib. [[K5 s. 72]]</dd>
    <dt>Sides · costal margin</dt><dd>Muscle fibres arise from the tips of the last six costal cartilages. [[K5 s. 72]]</dd>
    <dt>Front · xiphoid</dt><dd>Two slips of muscle arise from the posterior surface of the xiphoid. [[K5 s. 72]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an01f-gecit">
  <h2>What passes where?</h2>
  <p class="intro">Follow the three main passages in the diaphragm from top to bottom: inferior vena cava, oesophagus and aorta. [[K5 s. 72–74]]</p>
  <div class="viz"><div class="viz-head"><h3>Choose the level and find the accompanying structures</h3></div><div data-viz="an01f_gecit"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Muscle fibres from the right crus usually form a sling around the oesophageal hiatus. [[K5 s. 74]] It is not unusual for the left crus to join the sling, and sometimes the left crus forms the whole sling. [[K5 s. 74]]</p>
  <h3>Other passages</h3>
  <dl class="an01f-cift">
    <dt>Behind the medial arcuate ligament</dt><dd>The sympathetic trunk passes here. [[K5 s. 74]]</dd>
    <dt>Within the crura</dt><dd>The right and left splanchnic nerves pierce the crura, and the hemiazygos vein drains through the left crus. [[K5 s. 73–74]]</dd>
    <dt>Between xiphoid and costal fibres</dt><dd>The superior epigastric vessels reach the posterior rectus sheath through this gap. [[K5 s. 74]]</dd>
    <dt>Between costal muscle slips</dt><dd>The lower intercostal nerves and vessels enter the anterior abdominal wall where the diaphragm interdigitates with the fibres of transversus abdominis. [[K5 s. 74]]</dd>
    <dt>Lymphatic channels</dt><dd>Lymphatics from the retroperitoneal tissues cross the diaphragm to reach the mediastinum. [[K5 s. 74]]</dd>
  </dl>
  <p>Viewed from the abdominal side, the posterior abdominal wall also shows the iliohypogastric nerve. [[K5 s. 73]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-solunum">
  <h2>Diaphragmatic movement in breathing</h2>
  <p class="intro">The diaphragm moves through a range of 1.5 cm in quiet breathing and 7–13 cm in deep breathing. [[K5 s. 75]]</p>
  <div class="viz"><div class="viz-head"><h3>Direction of movement of the domes</h3></div><div data-viz="an01f_hareket"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Position of the dome at the bedside</h3>
  <ul class="ozet">
    <li>The apex of the dome reaches the level of the 5th rib in the mid-clavicular line, about 2.5 cm below the nipple. [[K5 s. 75]] The right hemidiaphragm is slightly higher than the left. [[K5 s. 75]] Both domes rise slightly when the body is horizontal. [[K5 s. 75]] In the lateral position the upper dome sits lower and its movement is relatively reduced. [[K5 s. 75]]</li>
    <li>Late pregnancy, marked ascites, obesity, pneumoperitoneum and large abdominal tumours raise the diaphragm and restrict breathing to some extent. [[K5 s. 75]]</li>
    <li>The diaphragm is estimated to provide about 60–75% of tidal volume and in some people may be the only active muscle of quiet inspiration. [[K5 s. 75]]</li>
    <li>If the lungs are relatively normal, complete diaphragmatic paralysis from interruption of both phrenic nerves may cause very little breathlessness. [[K5 s. 75]]</li>
  </ul>
  <p>The diaphragm also helps to raise intra-abdominal pressure during defaecation, micturition, vomiting and childbirth. [[K5 s. 75]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-frenik">
  <h2>Phrenic nerve</h2>
  <p class="intro">The motor supply to the muscle comes from the phrenic nerve (C3–C5), with a small contribution to the crura from T11 and T12. [[K5 s. 74–75]]</p>
  <div class="viz"><div class="viz-head"><h3>Course of the two phrenic nerves</h3></div><div data-viz="an01f_frenik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The phrenic nerve carries proprioception from the centre, and the lower thoracic nerves carry sensation from the surrounding muscle. [[K5 s. 75]] If the phrenic nerve is divided, the hemidiaphragm on the same side undergoes complete atrophy. [[K5 s. 75]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-kardiya">
  <h2>What keeps the cardia closed?</h2>
  <p class="intro">The cardio-oesophageal junction lets food and fluid pass into the stomach, limits reflux even when the patient is head-down, and can relax for belching or vomiting. [[K5 s. 75–76]]</p>
  <div class="viz"><div class="viz-head"><h3>Oesophagus to fundus · normal junction</h3></div><div data-viz="an01f_kardiya"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The exact mechanism of closure is uncertain; five elements are thought to act together. [[K5 s. 76]]</p>
  <ol class="iskelet">
    <li><b>Physiological sphincter.</b> No separate anatomical sphincter can be shown at dissection, but there is a high-pressure zone in the lower oesophagus. [[K5 s. 76]] In a Heller operation for achalasia, dividing the oesophageal muscle abolishes this zone. [[K5 s. 76]]</li>
    <li><b>Mucosa.</b> The folds of the cardia act like a plug fitting into the muscular ring. [[K5 s. 76]]</li>
    <li><b>Angle.</b> The oblique entry of the oesophagus into the stomach may produce a flap-valve effect. [[K5 s. 76]]</li>
    <li><b>Crural sling.</b> It holds the cardia below the diaphragm and appears to pinch the lower oesophagus in full inspiration. [[K5 s. 76]]</li>
    <li><b>Intra-abdominal pressure.</b> Positive pressure tends to push together the walls of the intra-abdominal part of the oesophagus. [[K5 s. 76]]</li>
  </ol>
  <p>In full inspiration intrathoracic pressure is at its lowest and intra-abdominal pressure at its highest, which makes it easier for fluid to be pushed upwards. [[K5 s. 76]] In forced inspiration closure can be maintained despite a pressure difference of about 80 mmHg between the stomach and the oesophagus. [[K5 s. 76]]</p>
  <p>The diaphragm is an important but not indispensable part of this mechanism: if the physiological sphincter is competent, a sliding hernia may produce no regurgitation. [[K5 s. 76]] Free regurgitation may occur even with a normal-looking hiatus, probably because of a defect of the physiological sphincter. [[K5 s. 76]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-herni">
  <h2>Development and hernias</h2>
  <p class="intro">Distinguish congenital defects by their site, and acquired hiatus hernias by the part of the stomach that rises. [[K5 s. 77–78]]</p>
  <div class="viz"><div class="viz-head"><h3>Where is the junction in a hiatus hernia?</h3></div><div data-viz="an01f_herni"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Four embryonic contributions</h3>
  <ul class="ozet">
    <li>The septum transversum, which develops from mesoderm in front of the head end, forms the central tendon. [[K5 s. 76]] As the head folds, it is carried ventrally and caudally to lie in the anterior part of the diaphragm. [[K5 s. 76]]</li>
    <li>The dorsal mesentery of the oesophagus, the peripheral rim from the body wall and the two pleuroperitoneal membranes are the other contributions. [[K5 s. 76–77]] The membranes close the primitive communications between the pleural and peritoneal cavities. [[K5 s. 76]]</li>
    <li>In a section through the embryo, the spinal cord, vertebra and rib serve as posterior landmarks, and the aorta, oesophagus and inferior vena cava as internal landmarks. [[K5 s. 77]]</li>
    <li>During migration, cervical myotomes contribute to the muscle and cervical nerves to its innervation. [[K5 s. 76]] This explains the long course of the phrenic nerve from the neck to the diaphragm. [[K5 s. 76–78]]</li>
  </ul>
  <h3>Where can a congenital hernia develop?</h3>
  <dl class="an01f-cift">
    <dt>Foramen of Morgagni</dt><dd>In front, between the xiphoid and costal origins. [[K5 s. 78]]</dd>
    <dt>Foramen of Bochdalek</dt><dd>Behind, in the region of the pleuroperitoneal canal. [[K5 s. 78]]</dd>
    <dt>Central tendon</dt><dd>The whole tendon may be missing, and a hernia in this region is sometimes traumatic in origin. [[K5 s. 78]]</dd>
    <dt>Oesophageal hiatus</dt><dd>The opening may be congenitally wide. [[K5 s. 78]]</dd>
  </dl>
  <p>Peritoneum can also be seen in sections showing sliding and para-oesophageal hernias. [[K5 s. 77]]</p>
  <p>Despite its complex development, congenital anomalies of the diaphragm are uncommon. [[K5 s. 78]] Acquired hiatus hernias are much more common and usually appear in middle age, when the hiatus weakens and widens. [[K5 s. 78]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-p1">
  <h2>Part I · Multiple true–false</h2>
  <div class="viz"><div data-viz="mtf" data-q="an01f-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01f-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01f-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01f-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>In a patient with a hiatus hernia, how would you describe which part of the stomach passes into the thorax? Begin your answer with the muscular support of the normal hiatus.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>The oesophagus, the vagi and the oesophageal branches of the left gastric vessels pass through the hiatus at T10. [[K5 s. 74]]</li>
    <li>The sling, usually formed by the right crus, holds the junction below the diaphragm and may contribute to its closure. [[K5 s. 74]] [[K5 s. 76]]</li>
    <li>In the sliding type the lower oesophagus and upper stomach rise together and the oesophagogastric angle flattens. [[K5 s. 76]] [[K5 s. 78]]</li>
    <li>In the para-oesophageal type the cardia keeps its position while the fundus passes into the thorax in front of the oesophagus. [[K5 s. 78]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw two hiatuses and place the oesophagus, cardia and fundus in each. Mark the part that rises in the sliding and para-oesophageal types. [[K5 s. 77–78]]</div>
  <div class="note plain"><b>Follow-up questions.</b> From which vertebrae do the right and left crura arise? Where do the right and left phrenic nerves pierce the diaphragm? How do you distinguish Morgagni and Bochdalek defects?</div></div>
</section>
<section class="wrap blk ders-sec" id="an01f-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The right crus arises from L1–L3 and the left crus from L1–L2. [[K5 s. 72]]</li>
    <li>The inferior vena cava passes at T8, the oesophagus at T10 and the aorta at T12. [[K5 s. 72–74]]</li>
    <li>The phrenic nerves arise from C3–C5 and supply the muscle from its abdominal surface. [[K5 s. 74–75]]</li>
    <li>In the sliding type the junction is displaced; in the para-oesophageal type the junction stays in place while the fundus rises. [[K5 s. 78]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="01f"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/01e">← Mediastinum and lungs</a><a href="#/dersler/anatomi/02a">Next: Pericardium and heart →</a></nav>
</section>`,
};
