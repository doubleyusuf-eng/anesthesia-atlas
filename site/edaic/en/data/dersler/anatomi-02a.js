VERI.sorular = VERI.sorular || {};
VERI.sorular['an02a-1'] = {
  no: 1, kok: 'The pericardium and the outer surface of the heart', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 81–84]]',
  onermeler: [
    { t: 'The oblique sinus lies in front of the left atrium.', d: false, n: 'The left atrium forms the anterior wall of the oblique sinus. [[K5 s. 81]]' },
    { t: 'The base of the fibrous pericardium attaches to the central tendon of the diaphragm.', d: true, n: 'Because of this fusion, the diaphragm pulls the heart down in deep inspiration. [[K5 s. 81]]' },
    { t: 'The right ventricle forms the right border of the heart.', d: false, n: 'The right atrium forms the entire right border. [[K5 s. 82]]' },
    { t: 'The transverse sinus lies behind the ascending aorta.', d: true, n: 'The aorta and pulmonary trunk bound the sinus anteriorly. [[K5 s. 81]]' },
    { t: 'The base of the heart is formed mainly by the right atrium.', d: false, n: 'Most of the base is the left atrium, which receives the pulmonary veins. [[K5 s. 83–84]]' },
  ],
};
VERI.sorular['an02a-2'] = {
  no: 2, kok: 'Chambers, valves and conduction', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 85–88]]',
  onermeler: [
    { t: 'The moderator band carries the right bundle branch to the ventricular muscle.', d: true, n: 'The band runs from the septum to the anterior wall of the right ventricle. [[K5 s. 85]]' },
    { t: 'The posterior cusp of the mitral valve is larger than the anterior cusp.', d: false, n: 'The larger of the two mitral cusps is the anterior one. [[K5 s. 85]]' },
    { t: 'The pulmonary valve has one posterior and two anterior cusps.', d: true, n: 'The two anterior cusps are called right and left. [[K5 s. 85]]' },
    { t: 'The atrioventricular node lies just above the opening of the coronary sinus.', d: true, n: 'The node lies in the atrial septum above this opening. [[K5 s. 88]]' },
    { t: 'The right ventricular infundibulum has a smooth inner surface.', d: true, n: 'The trabeculae are in the inflow tract, and the smooth surface is in the outflow tract. [[K5 s. 85]]' },
  ],
};
VERI.sorular['an02a-3'] = {
  no: 3, kok: 'Coronary circulation and surface anatomy', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 89–92]]',
  onermeler: [
    { t: 'The great cardiac vein runs in the inferior interventricular groove.', d: false, n: 'The great cardiac vein follows the anterior interventricular groove and the middle cardiac vein follows the inferior interventricular groove. [[K5 s. 90]]' },
    { t: 'The right coronary artery arises from the anterior aortic sinus.', d: true, n: 'From this sinus it passes forwards, between the pulmonary trunk and the right atrium. [[K5 s. 89]]' },
    { t: 'The apex beat is in the left fifth intercostal space, 9 cm from the midline.', d: true, n: 'This point is the lower left corner of the quadrilateral marking the heart’s outline on the chest wall. [[K5 s. 90]]' },
    { t: 'The anterior cardiac vein opens into the coronary sinus.', d: false, n: 'The anterior cardiac vein drains directly into the right atrium. [[K5 s. 90]]' },
    { t: 'On a PA film the aortic knuckle corresponds to the end-on view of the aortic arch.', d: true, n: 'This bulge lies on the left border of the mediastinum, just above the heart. [[K5 s. 92]]' },
  ],
};

const AN02A_NAV = [
  ['perikard','Pericardium'], ['yuzler','Surfaces of the heart'], ['bosluklar','Chambers and valves'],
  ['klinik','TOE and catheter'], ['ileti','Conduction'], ['koroner','Coronary arteries'], ['donus','Venous return'], ['sinus','Coronary sinus'],
  ['izdusum','Surface anatomy and radiography'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
SAYFALAR['dersler/anatomi/02a'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 2 · Lesson 02a', baslik: 'Pericardium and heart',
  lede: 'The right ventricle forms most of the anterior surface of the heart. [[K5 s. 83]] The left atrium lies posteriorly, into which the four pulmonary veins open. [[K5 s. 83–85]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AN02A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an02a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an02a-perikard">
<h2>The pericardium and its two sinuses</h2>
<p class="intro">The cone-shaped fibrous pericardium encloses the heart and the roots of the great vessels. [[K5 s. 81]]</p>
<div class="viz"><h3>Which layers are crossed from outside to inside?</h3><div data-viz="an02a_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="note plain"><b>Atlas note.</b> The book describes the healthy pericardial cavity as empty, but physiologically a thin film of serous fluid between the two serous layers allows the layers to slide over each other. [[K5 s. 81]]</div>
<div class="cols"><div class="card"><h3>Three attachments</h3><ul>
<li>At the apex, the sac fuses with the adventitia of the great vessels at the level of the angle of Louis. [[K5 s. 81]]</li>
<li>In front, the loose fibrous sternopericardial ligament attaches the sac to the posterior surface of the sternum. [[K5 s. 81]]</li>
<li>The base blends with the central tendon of the diaphragm. [[K5 s. 81]]</li></ul></div>
<div class="card"><h3>Relations of the sac</h3><ul>
<li><b>Anterior.</b> The body of the sternum, the 3rd–6th costal cartilages on both sides and the thin anterior borders of the lungs. [[K5 s. 81]]</li>
<li><b>Lateral.</b> The mediastinal pleura and the phrenic nerve. [[K5 s. 81]]</li>
<li><b>Posterior.</b> The oesophagus, descending aorta, bronchi and the T5–T8 vertebral bodies. [[K5 s. 81]]</li></ul></div></div>
<p>In deep inspiration the heart descends with the diaphragm. [[K5 s. 81]] A raised diaphragm is associated with a more transverse orientation of the heart during pregnancy, with abdominal distension and in people of short, stocky build. [[K5 s. 81]] The heart lies higher when the person is lying down and lower when upright. [[K5 s. 81]]</p>
<p>Two layers form when the organ pushes into the fetal serous sac from outside. [[K5 s. 81]] The same arrangement is seen in the pleura, peritoneum and tunica vaginalis, and it explains why one pericardial layer is reflected onto the other at the roots of the great vessels. [[K5 s. 81]]</p>
<div class="cols"><div class="card"><h3>Transverse sinus · passage</h3><p>The aorta and pulmonary trunk lie on its anterior border, and the superior vena cava and left atrium on its posterior border. [[K5 s. 81]] As the fetal heart tube takes an S shape, the ventricle and truncus come to lie in front of the atrium and the vena cava, leaving the transverse sinus between them. [[K5 s. 81–82]] In the looping diagram, the sinus venosus, bulbus cordis and truncus arteriosus can also be seen together with the atrium and ventricle. [[K5 s. 82]]</p></div>
<div class="card"><h3>Oblique sinus · pocket</h3><p>The pocket between the back of the left atrium and the pericardium is bounded on each side by two pulmonary veins. [[K5 s. 81]] The inferior vena cava contributes to the right and lower border. [[K5 s. 81]]</p><p>Initially a single pulmonary vein passes through the dorsal mesocardium and brings blood from both lungs to the left atrium. [[K5 s. 81]] When the trunk of the pulmonary vein is incorporated into the atrium, four veins pass through the pericardial cavity and the recess between them remains. [[K5 s. 81]] When the heart is removed and the sac is viewed from the front, the right and left upper and lower pulmonary veins, the left pulmonary artery and left bronchus can be distinguished. [[K5 s. 82]]</p></div></div></section>

<section class="wrap blk ders-sec" id="an02a-yuzler"><h2>Borders and surfaces of the heart</h2>
<p class="intro">The heart is an irregular cone lying obliquely in the middle of the mediastinum. [[K5 s. 82]]</p>
<div class="viz"><h3>Find the chambers in the anterior view</h3><div data-viz="an02a_on"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="an02a-cift"><div><h3>Trace the borders</h3><ul>
<li>The <b>right border</b> is entirely the right atrium. [[K5 s. 82]]</li>
<li>The <b>left border</b> is mostly the left ventricle, with a small part formed by the left atrial appendage. [[K5 s. 82]]</li>
<li>The <b>inferior border</b> is dominated by the right ventricle, with the lower part of the right atrium and the apex of the left ventricle also contributing. [[K5 s. 82]]</li></ul></div>
<div><h3>Separate the surfaces by their grooves</h3><ul>
<li>On the <b>anterior surface</b>, the vertical atrioventricular groove separates the right ventricle from the right atrium, and the anterior interventricular groove separates it from the left ventricle. [[K5 s. 83]]</li>
<li>On the <b>diaphragmatic surface</b>, the two ventricles lie on either side of the posterior interventricular groove, and the part of the right atrium that receives the inferior vena cava also contributes to this surface. [[K5 s. 83]]</li>
<li>The <b>base</b> is the quadrilateral posterior surface. [[K5 s. 83–84]] Most of it is formed by the left atrium with the openings of the pulmonary veins, and the rest by the right atrium. [[K5 s. 83–84]]</li></ul></div></div>
<p>In the posterior view, the brachiocephalic, left common carotid and left subclavian branches of the aortic arch can be seen. [[K5 s. 83]] The azygos vein, superior vena cava and right pulmonary artery are also marked in this view. [[K5 s. 83]]</p></section>

<section class="wrap blk ders-sec" id="an02a-bosluklar"><h2>Chambers and valves</h2>
<p class="intro">In the ventricles, chordae tendineae connect the cusps of the atrioventricular valves to the papillary muscles. [[K5 s. 85]]</p>
<div class="viz"><h3>From the mitral cusp to the papillary muscle</h3><div data-viz="an02a_mitral"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="cols"><div class="card"><h3>Right atrium</h3>
<p>The superior vena cava opens into the upper posterior part, and the inferior vena cava and coronary sinus into the lower part. [[K5 s. 84–85]] The anterior part receives the anterior cardiac vein, which drains most of the anterior surface of the heart. [[K5 s. 85]]</p>
<p>The roughly vertical internal ridge between the venae cavae is the <b>crista terminalis</b>, which corresponds to the shallow sulcus terminalis on the outside. [[K5 s. 85]] The smooth wall behind it develops from the sinus venosus, and the rough wall in front of it comes from the fetal atrium and extends into the appendage. [[K5 s. 85]]</p>
<p>There are rudimentary valves at the openings of the inferior vena cava and coronary sinus. [[K5 s. 85]] The valve of the vena cava is continuous with the ring (annulus ovalis) that surrounds the shallow fossa ovalis in the septum. [[K5 s. 85]] The depression marks the site of the fetal foramen ovale. [[K5 s. 85]]</p></div>
<div class="card"><h3>Left atrium</h3><p>It is slightly smaller than the right atrium and has a slightly thicker wall. [[K5 s. 85]] The four pulmonary veins open into the upper part of the posterior wall. [[K5 s. 85]] The shallow depression in the septum lies opposite the fossa ovalis on the right. [[K5 s. 85]]</p><p>The wall of the main cavity is smooth, whereas inside the appendage the underlying pectinate muscles form ridges. [[K5 s. 85]]</p></div></div>
<h3>Inflow and outflow tracts of the right ventricle</h3>
<ul><li><b>Inflow.</b> From the right atrium, blood passes through the vertical tricuspid valve. [[K5 s. 85]] The opening admits three fingers, and the bases of three triangular, wing-shaped cusps (medial, anterior, inferior) attach to the fibrous ring. [[K5 s. 85]]</li>
<li><b>Inner wall.</b> The trabeculae carneae are irregular muscular ridges. [[K5 s. 85]] Papillary muscles project from some of these trabeculae into the cavity. Their chordae tendineae attach to the free edges of the tricuspid cusps. [[K5 s. 85]] The moderator band crosses the cavity from the septum to the anterior wall and carries the right branch of the conducting bundle to the ventricular muscle. [[K5 s. 85]]</li>
<li><b>Outflow.</b> The infundibuloventricular crest between the two openings separates inflow from outflow. [[K5 s. 85]] The smooth-walled infundibulum leads upwards and to the right, towards the pulmonary trunk. [[K5 s. 85]] The cusps of the pulmonary valve between them are posterior, right anterior and left anterior. [[K5 s. 85]]</li></ul>
<h3>Inflow and outflow tracts of the left ventricle</h3>
<ul><li><b>Inflow.</b> The mitral orifice, which admits two fingers, provides the connection with the left atrium. [[K5 s. 85]]</li>
<li><b>Inner wall.</b> The thick trabeculae carneae give way to the fibrous vestibule just below the aortic orifice. [[K5 s. 85]]</li>
<li><b>Outflow.</b> The three semilunar cusps of the aortic valve are right posterior, left posterior and anterior. [[K5 s. 85]] The dilatations just above them are the aortic sinuses. [[K5 s. 85–86]] The right coronary ostium lies in the anterior sinus and the left coronary ostium in the left posterior sinus. [[K5 s. 86]]</li></ul></section>

<section class="wrap blk ders-sec" id="an02a-klinik"><h2>Assessing the heart from the oesophagus and from within the vessels</h2>
<p class="intro">Transoesophageal echocardiography (TOE) shows the structure, size and wall motion of the heart in real time. [[K5 s. 86]]</p>
<div class="viz"><h3>The path of the pulmonary artery catheter</h3><div data-viz="an02a_kateter"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>TOE, increasingly used in theatre and intensive care, gives information about all cardiac structures and functions. [[K5 s. 86]] It is highly sensitive for detecting left atrial thrombus and can also help assess the functional state of the aorta and pulmonary arteries. [[K5 s. 86]]</p>
<p>Coronary bypass, valve replacement and thoracoabdominal aneurysm surgery in high-risk patients are common areas of use. [[K5 s. 86]] In the book's TOE example, the aorta and the two ventricles can be distinguished and the position of the probe relative to the heart is shown. [[K5 s. 87]]</p>
<p>Pulmonary artery catheters are used less often than in the past but still have a role in selected patients in theatre and intensive care. [[K5 s. 86]] In the book's example, an anteroposterior chest radiograph shows the catheter in situ. [[K5 s. 88]]</p></section>

<section class="wrap blk ders-sec" id="an02a-ileti"><h2>How does the impulse pass from the right atrium to the ventricular muscle?</h2>
<p class="intro">The nodes and the atrioventricular bundle of the conducting system are made of specialised cardiac muscle. [[K5 s. 88]]</p>
<div class="viz"><h3>Follow the path of the impulse</h3><div data-viz="an02a_ileti"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The fibrofatty atrioventricular groove separates the atrial myocardium from the ventricular myocardium. [[K5 s. 84]] In the conduction diagram, the bundle and its branches are shown insulated, and the Purkinje fibres excite the ventricular muscle. [[K5 s. 84]]</p>
<div class="cols"><div class="card"><h3>Arteries of the nodes</h3><p>The sinoatrial node receives its blood from the right coronary artery in about 65% of cases, and in the rest usually from the circumflex branch of the left coronary artery. [[K5 s. 89]] The right coronary artery supplies the atrioventricular node in 80% of people. [[K5 s. 89]]</p></div>
<div class="card"><h3>Autonomic innervation</h3><p>Fibres from the vagus (cardioinhibitory) and from the cervical and upper thoracic sympathetic ganglia (cardioaccelerator) reach the heart through the superficial and deep cardiac plexuses. [[K5 s. 90]]</p></div></div></section>

<section class="wrap blk ders-sec" id="an02a-koroner"><h2>Coronary arteries</h2>
<p class="intro">The two coronary arteries that supply the myocardium arise from different aortic sinuses, and their branches meet in the grooves of the heart. [[K5 s. 86]] [[K5 s. 89]]</p>
<div class="viz"><h3>From the aortic sinus to the coronary branches</h3><div data-viz="an02a_arter"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Which arteries supply each region?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Region</th><th>Artery</th></tr></thead><tbody>
<tr><th>Sinoatrial node</th><td>About 65% right coronary; in the rest usually circumflex. [[K5 s. 89]]</td></tr>
<tr><th>Atrioventricular node</th><td>80% right coronary. [[K5 s. 89]]</td></tr>
<tr><th>Anterior surface of both ventricles</th><td>Anterior interventricular artery. [[K5 s. 89]]</td></tr>
<tr><th>Inferior border</th><td>Marginal branch of the right coronary. [[K5 s. 89]]</td></tr>
<tr><th>Sites of anastomosis</th><td>Inferior interventricular groove and near the apex. [[K5 s. 89]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book attributes the inferior interventricular branch only to the right coronary artery; this branch usually arises from the right and in a minority from the circumflex, and the artery that gives it off is called "dominant". The anastomoses in the grooves do not provide adequate collateral flow in sudden occlusion; functionally, the coronary branches behave like end arteries. [[K5 s. 89]]</div>
</section>

<section class="wrap blk ders-sec" id="an02a-donus"><h2>Venous return from the myocardium</h2>
<ul>
<li><b>Coronary sinus.</b> Most of the venous blood of the heart reaches the right atrium through veins accompanying the coronary arteries. [[K5 s. 89]] The coronary sinus runs in the posterior atrioventricular groove and opens just to the left of the opening of the inferior vena cava. [[K5 s. 90]]</li>
<li><b>Anterior cardiac vein.</b> The vein draining most of the anterior surface crosses the anterior atrioventricular groove and the right coronary artery and opens directly into the right atrium. [[K5 s. 90]]</li>
<li><b>Direct return.</b> The remaining blood returns directly to the heart chambers through small veins. [[K5 s. 89]]</li>
</ul>
<div class="viz"><h3>Where does a small vein open into the heart chamber?</h3><div data-viz="an02a_ven"></div><p class="viz-cap" aria-live="polite"></p></div>
</section>

<section class="wrap blk ders-sec" id="an02a-sinus"><h2>The coronary sinus and its tributaries</h2>
<div class="viz"><h3>Find the sinus in the posterior view</h3><div data-viz="an02a_arka"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>On the posterior surface, the two venae cavae, which converge in a vertical direction, open into the right atrium. [[K5 s. 83–85]] If you follow the transverse course below the left atrium, you find the coronary sinus running in the posterior atrioventricular groove. [[K5 s. 83]] [[K5 s. 90]]</p>
<h3>Four veins that join the coronary sinus</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vein</th><th>Course</th></tr></thead><tbody>
<tr><th>Great cardiac vein</th><td>Anterior interventricular groove. [[K5 s. 90]]</td></tr>
<tr><th>Middle cardiac vein</th><td>Inferior interventricular groove. [[K5 s. 90]]</td></tr>
<tr><th>Small cardiac vein</th><td>Along the inferior border with the marginal artery. [[K5 s. 90]]</td></tr>
<tr><th>Oblique vein</th><td>Descends obliquely behind the left atrium and opens near the left end of the sinus. [[K5 s. 90]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="an02a-izdusum"><h2>From the chest wall to the PA radiograph</h2>
<p class="intro">The outer border of the heart on the chest wall is drawn by joining four points. [[K5 s. 90–91]]</p>
<div class="viz"><h3>Place the four corners</h3><div data-viz="an02a_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The right atrium forms the right border of the quadrilateral, and the left ventricle forms almost all of its left border. [[K5 s. 90]] Along the lower border, mainly the right ventricle and the apical part of the left ventricle are seen. [[K5 s. 90]]</p>
<h3>The cardiac shadow on a posteroanterior (PA) radiograph</h3>
<p>The heart and great vessels form most of the mediastinal shadow. [[K5 s. 91]] Normally the transverse diameter of the heart should not exceed half the width of the chest, but body build and the position of the heart markedly affect this diameter. [[K5 s. 91–92]] The shadow of a vertical heart is long and narrow, and that of a horizontal heart is wide and round. [[K5 s. 92]]</p>
<ul><li><b>Right contour, from above downwards.</b> Right brachiocephalic vein, superior vena cava, right atrium. [[K5 s. 91–92]]</li>
<li><b>Left contour, from above downwards.</b> The end-on view of the aortic arch forms the aortic knuckle just above the heart. [[K5 s. 92]] Below it, in order, are the pulmonary trunk (or the right ventricular infundibulum), the left atrial appendage and the left ventricle. [[K5 s. 92]]</li>
<li><b>Lower contour.</b> The heart and diaphragm shadows merge in the middle and are separated by the cardiophrenic angles at the sides. [[K5 s. 92]]</li></ul></section>

<section class="wrap blk ders-sec" id="an02a-p1"><h2>Part I · Multiple true–false</h2><p>Judge each statement separately, then check the rationale for your answer.</p>
<div class="viz"><div data-viz="mtf" data-q="an02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an02a-3"></div></div></section>
<section class="wrap blk ders-sec" id="an02a-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>During cardiac surgery, you are using TOE to follow a pulmonary artery catheter in the superior vena cava. Describe the chambers, valves and anatomical landmarks you encounter as you advance the catheter to the pulmonary trunk.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The superior vena cava opens into the upper posterior part of the right atrium. [[K5 s. 84–85]]</li>
<li>Describe the crista terminalis between the venae cavae and the fossa ovalis in the septum. [[K5 s. 85]]</li>
<li>The catheter passes through the vertical tricuspid orifice into the right ventricle; the cusps are medial, anterior and inferior. [[K5 s. 85]]</li>
<li>In the inflow tract, describe the trabeculae, the papillary muscles and the chordae tendineae extending to the cusps. [[K5 s. 85]]</li>
<li>Beyond the infundibuloventricular crest, follow the smooth-walled outflow tract. [[K5 s. 85]]</li>
<li>After crossing the pulmonary valve, the catheter reaches the pulmonary trunk. [[K5 s. 85–86]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw the right atrium and right ventricle opened up. Mark the openings of the venae cavae, the two valves and the moderator band running from the septum to the anterior wall. [[K5 s. 84–85]]</div>
<div class="note plain"><b>Likely follow-up questions</b><ul><li>Where is the opening of the coronary sinus, and what is the position of the atrioventricular node relative to it? [[K5 s. 88]] [[K5 s. 90]]</li><li>What finding is TOE particularly sensitive for in the left atrium? [[K5 s. 86]]</li><li>Which coronary artery most commonly supplies the sinoatrial and atrioventricular nodes? [[K5 s. 89]]</li></ul></div></div></section>
<section class="wrap blk ders-sec" id="an02a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Look for the transverse sinus behind the roots of the arteries and the oblique sinus behind the left atrium. [[K5 s. 81]]</li>
<li>Most of the anterior surface is right ventricle, and most of the base is left atrium. [[K5 s. 83–84]]</li>
<li>The infundibuloventricular crest separates the trabeculae at the inflow of the right ventricle from the smooth infundibulum at its outflow. [[K5 s. 85]]</li>
<li>The impulse passes from the node in the atrial septum to the bundle of His, then through its two branches to the ventricular muscle. [[K5 s. 88]]</li>
<li>The right coronary artery supplies the sinoatrial node in about 65% of cases and the atrioventricular node in 80%. [[K5 s. 89]]</li>
<li>The coronary sinus and the anterior cardiac vein share the same destination, the right atrium. [[K5 s. 90]]</li>
<li>Mark the apex beat in the left fifth intercostal space, 9 cm from the midline. [[K5 s. 90]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/01f">← Diaphragm</a><a href="#/dersler/anatomi/02b">Next: Development of the heart, fetal circulation and the great veins of the neck →</a></nav></section>`,
};
