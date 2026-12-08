VERI.sorular = VERI.sorular || {};
VERI.sorular['an01e-1'] = {
  no: 1, kok: 'Mediastinum, surface projection and hilum', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 56–63]]',
  onermeler: [
    { t: 'Midway between inspiration and expiration the lower border crosses the sixth rib at the mid-axillary line.', d: false, n: 'False. The lower border crosses the sixth rib in the mid-clavicular line and the eighth rib in the mid-axillary line. [[K5 s. 61]]' },
    { t: 'The structure above the left root is the aortic arch.', d: true, n: 'True. The aortic arch passes over the left root. [[K5 s. 62]]' },
    { t: 'At the hilum the right upper lobe bronchus lies in front of the pulmonary vessels.', d: false, n: 'False. The right upper lobe bronchus lies above and behind these vessels. [[K5 s. 62]]' },
    { t: 'The left cardiac notch lies behind the fifth and sixth costal cartilages.', d: true, n: 'True. The cardiac notch in the left anterior border passes behind these two cartilages. [[K5 s. 61]]' },
    { t: 'The anterior mediastinum lies within the pericardium.', d: false, n: 'False. The anterior mediastinum lies between the sternum and the pericardium. [[K5 s. 57]]' },
  ],
};
VERI.sorular['an01e-2'] = {
  no: 2, kok: 'Segmental anatomy and bronchoscopy', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 63–67]]',
  onermeler: [
    { t: 'The apical bronchus of the right lower lobe is directed straight backwards.', d: true, n: 'True. This orientation explains the accumulation of foreign bodies and secretions in a patient lying in bed. [[K5 s. 63]]' },
    { t: 'The lingula has medial and lateral segmental bronchi.', d: false, n: 'False. In the lingula the branches are superior and inferior. [[K5 s. 66]]' },
    { t: 'In the left upper lobe the apical and posterior bronchi usually arise from a common stem.', d: true, n: 'True. The anterior branch usually arises separately, while the other two share the apico-posterior trunk. [[K5 s. 65]]' },
    { t: 'At the orifice of the right upper lobe bronchus, three similar openings are typically seen.', d: true, n: 'True. The apical, anterior and posterior openings give a three-horned appearance. [[K5 s. 67]]' },
    { t: 'The right posterior basal bronchus is the smallest of the basal branches.', d: false, n: 'False. The largest basal branch is the posterior one, which continues along the axis of the lower lobe bronchus. [[K5 s. 64]]' },
  ],
};
VERI.sorular['an01e-3'] = {
  no: 3, kok: 'Circulation, lymphatics and innervation', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 69–71]]',
  onermeler: [
    { t: 'The tributaries of the pulmonary vein pass between adjacent segments.', d: true, n: 'True. This arrangement helps to find the boundary in segmental resection. [[K5 s. 70]]' },
    { t: 'Blood from the right middle lobe drains into the right superior pulmonary vein.', d: true, n: 'True. The upper and middle lobes drain to the left atrium through the same superior vein. [[K5 s. 70]]' },
    { t: 'The deep lymphatic plexus extends beyond the alveolar ducts.', d: false, n: 'False. The deep plexus drains the bronchi and does not reach the air spaces distal to the alveolar ducts. [[K5 s. 71]]' },
    { t: 'Vagal fibres to the bronchial muscle cause bronchoconstriction.', d: true, n: 'True. The vagus contracts the bronchial muscle and, through parasympathetic secretomotor fibres, stimulates glandular secretion. [[K5 s. 71]]' },
    { t: 'Oedema in the bronchial wall compresses the low-pressure veins before the arteries.', d: true, n: 'True. Obstruction of venous outflow increases mucosal swelling and obstruction. [[K5 s. 71]]' },
  ],
};

SAYFALAR['dersler/anatomi/01e'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 1 · Lesson 01e', baslik: 'Mediastinum and lungs',
  lede: 'When you reach the carina at bronchoscopy, how do you distinguish the right and left main bronchi? First map the outline of the lung on the chest wall, then trace the airway from the hilum towards a segmental bronchus and an alveolus.',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
    <button type="button" data-scroll="an01e-mediasten"><span>01</span>Mediastinum</button>
    <button type="button" data-scroll="an01e-loblar"><span>02</span>Lobes and fissures</button>
    <button type="button" data-scroll="an01e-hilus"><span>03</span>Hilum</button>
    <button type="button" data-scroll="an01e-segment"><span>04</span>Segments</button>
    <button type="button" data-scroll="an01e-bronkoskopi"><span>05</span>Bronchoscopy</button>
    <button type="button" data-scroll="an01e-duvar"><span>06</span>Wall and alveolus</button>
    <button type="button" data-scroll="an01e-kan"><span>07</span>Circulation</button>
    <button type="button" data-scroll="an01e-lenf"><span>08</span>Lymphatics and nerves</button>
    <button type="button" data-scroll="an01e-gelisim"><span>09</span>Development</button>
    <button type="button" data-scroll="an01e-p1"><span>10</span>Part I</button>
    <button type="button" data-scroll="an01e-p2"><span>11</span>Part II</button>
    <button type="button" data-scroll="an01e-ozet"><span>12</span>Summary</button>
</nav>
<section class="wrap blk ders-sec" id="an01e-mediasten">
  <h2>The four divisions of the mediastinum</h2>
  <p class="intro">When describing the mediastinum between the two pleural sacs, we use the pericardium as a boundary. [[K5 s. 56–57]]</p>
  <div class="viz"><div class="viz-head"><h3>Identify the regions around the pericardium</h3></div><div data-viz="an01e_bolmeler"></div><p class="viz-cap" aria-live="polite"></p></div>
</section>

<section class="wrap blk ders-sec" id="an01e-loblar">
  <h2>Map the lobes on the chest wall</h2>
  <p class="intro">Both lungs have an oblique fissure. [[K5 s. 61]] The additional transverse fissure on the right separates the middle lobe from the upper lobe. [[K5 s. 61]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare the lobes · right and left lungs</h3></div><div data-viz="an01e_loblar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Shape</dt><dd>The pleural cavity gives the lung a roughly conical shape. [[K5 s. 57]] The lung is free except at the hilum. It has an apex, a base, costal and medial surfaces, and anterior, posterior and inferior borders. [[K5 s. 57]] The average weight is 620 g on the right and 570 g on the left. [[K5 s. 57]] The lungs are larger and heavier in men. [[K5 s. 57]]</dd></div>
    <div><dt>Apex</dt><dd>At the root of the neck it rises 4 cm above the medial third of the clavicle. [[K5 s. 57]] On the surface it follows the line of the cervical pleura. [[K5 s. 61]] Because the thoracic inlet is sloping, posteriorly it does not rise above the neck of the first rib. [[K5 s. 58]] In the groove made by the subclavian artery, the cervical pleura and Sibson's fascia lie between the artery and the apex. [[K5 s. 58]] The pleura may be punctured during a supraclavicular plexus block, subclavian vein puncture and penetrating injuries of the neck. [[K5 s. 57–58]]</dd></div>
    <div><dt>Base and costal surface</dt><dd>The concave base rests on the dome of the diaphragm. [[K5 s. 58]] Because the right dome is higher, the larger right lung is shorter. [[K5 s. 58]] The grooves left by the rib cage on the costal surface can be made out in a formalin-hardened specimen. [[K5 s. 58–59]]</dd></div>
    <div><dt>Anterior border</dt><dd>The thin anterior borders pass between the chest wall and the pericardium. [[K5 s. 61]] On the right the border follows the line of the mediastinal pleura. [[K5 s. 61]] On the left, the cardiac notch behind the fifth and sixth costal cartilages brings part of the right ventricle next to the wall with only the pericardium between. [[K5 s. 61]]</dd></div>
    <div><dt>Inferior border</dt><dd>The surface projection of the lung is narrower than that of the parietal pleura and varies with respiration. [[K5 s. 61]] Midway between inspiration and expiration, mark the lower border at the 6th rib in the mid-clavicular line, the 8th rib in the mid-axillary line and the 10th rib posteriorly beside the spine. [[K5 s. 61]] The displacement between the two extremes of respiration may be 5–8 cm. [[K5 s. 61]]</dd></div>
    <div><dt>Oblique fissure</dt><dd>On the right it leaves the spine posteriorly at the level of the fifth rib and slopes forwards and downwards on a course just below the fifth rib. [[K5 s. 61–62]] It ends near the costochondral junction, in the fifth space or at the sixth rib. [[K5 s. 62]] On the left the origin varies between the third and fifth ribs, and the course is similar to the right. [[K5 s. 62]] With the arm raised above the head, the vertebral border of the scapula is a reliable surface marker for the fissure. [[K5 s. 62]]</dd></div>
    <div><dt>Transverse fissure</dt><dd>It runs horizontally from the right fourth costal cartilage and meets the oblique fissure at the mid-axillary line, at the fifth rib or fifth space. [[K5 s. 62]] It is often incomplete or absent. [[K5 s. 62]]</dd></div>
    <div><dt>Fissure variations</dt><dd>Fusion in the upper part of the oblique fissure may join the superior segment of the lower lobe to the upper lobe. [[K5 s. 62]] Surface depressions at segmental boundaries sometimes reach the depth of a separate fissure. [[K5 s. 62]] If the notch at the upper border of the lingula deepens, the lingula can resemble a left middle lobe. [[K5 s. 62]] At the apex of the right lung, the azygos arch and its pleural mesentery may separate a medial azygos lobule. [[K5 s. 62]] The appearance ranges from a slight groove to a large, almost completely separate lobe. [[K5 s. 62]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>Is the tongue-shaped projection on the left a separate lobe?</summary>
    <p>In the picture of the left lung, first find the two sides of the oblique fissure. [[K5 s. 58]] Trace the anteroinferior tongue-shaped projection upwards to see where it joins the rest of the upper lobe. [[K5 s. 65–66]]</p>
    <p>A deep notch on its upper border can make the lingula look like a separate middle lobe. [[K5 s. 62]] Check by the origin of the bronchus: the lingular bronchus arises from the left upper lobe bronchus, whereas the right middle lobe bronchus arises from the lower part of the right main bronchus. [[K5 s. 63–66]]</p>
  </details>
  <details class="an01e-okuma"><summary>How do you construct the surface outline on a patient?</summary>
    <p>When drawing the right lower border, first say which phase of respiration you are describing. [[K5 s. 61]] In the neutral position, the sixth rib you find going down from the middle of the clavicle is two ribs higher than the level you will look for in the axilla. [[K5 s. 61]]</p>
    <p>To place the oblique fissure, raise the arm above the head and follow the edge of the scapula facing the spine. [[K5 s. 62]] Do not begin the transverse fissure from behind: start at the right fourth costal cartilage and proceed towards the mid-axillary line where it meets the oblique fissure. [[K5 s. 62]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-hilus">
  <h2>Medial surface and lung root</h2>
  <p class="intro">The posterior part of the medial surface faces the thoracic spine and the anterior part faces the mediastinum. [[K5 s. 59]] The cardiac impression anteroinferior to the hilum is deeper on the left. [[K5 s. 59]]</p>
  <div class="viz"><div class="viz-head"><h3>Four directions around the root</h3></div><div data-viz="an01e_hilus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Right medial surface</dt><dd>The cardiac impression is formed by the right atrium and partly by the right ventricle. [[K5 s. 59]] Related to this surface are the superior and inferior venae cavae, the azygos arch passing over the hilum, the right border of the oesophagus, the trachea, the right vagus and the phrenic nerve. [[K5 s. 59]] The right vagus lies on the trachea, and on the medial surface of the right lung the groove for the brachiocephalic vein can also be made out. [[K5 s. 59]]</dd></div>
    <div><dt>Left medial surface</dt><dd>The cardiac impression corresponds to the left atrial appendage and the left ventricle. [[K5 s. 59]] The aortic arch and descending aorta, the left subclavian and common carotid arteries, the left brachiocephalic vein, the trachea, the oesophagus, the left vagus and the thoracic duct all lie adjacent to this surface. [[K5 s. 59]] The groove of the phrenic nerve is also shown in the medial view. [[K5 s. 60]]</dd></div>
    <div><dt>Deep relations</dt><dd>When the lung is lifted away, the first rib, the thoracic sympathetic chain and fibres joining the greater splanchnic nerve can also be seen. [[K5 s. 60–61]] In the right root, the cut edge of the pleura is seen together with the bronchus and pulmonary vessels. [[K5 s. 60]]</dd></div>
    <div><dt>Sheath of the root</dt><dd>The pleural sheath surrounds the bronchus, the pulmonary artery, the two pulmonary veins, the bronchial vessels, lymphatics, nodes and autonomic nerves. [[K5 s. 62]] The root structures lie between the anterior and posterior pulmonary nerve plexuses. [[K5 s. 62]]</dd></div>
    <div><dt>Internal arrangement of the root</dt><dd>Because the heart and the roots of the great vessels lie in front of the bronchi, at the hilum the bronchus lies behind the pulmonary vessels. [[K5 s. 62]] The bronchial vessels lie against the posterior surface of the bronchus. [[K5 s. 62]] Because the pulmonary artery follows the upper border of the atria, it lies above the veins opening into the left atrium. [[K5 s. 62]] On the right, the upper lobe bronchus lies both above and behind the vessels. [[K5 s. 62]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>What clues do you use to order the structures in the root?</summary>
    <p>First trace the two pulmonary veins to the left atrium, where they drain. [[K5 s. 62]] The pulmonary artery, coming from the upper border of the atria, lies above these veins. [[K5 s. 62]] Because the bronchus comes from a plane behind the heart, in section it lies behind the pulmonary vessels. [[K5 s. 62]] Seeing a bronchial section above the vessels on the right does not upset this logic: although the upper lobe bronchus is higher, it is behind the vessels. [[K5 s. 62]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-segment">
  <h2>Road map of the segmental bronchi</h2>
  <p class="intro">A bronchopulmonary segment has its own bronchus, its own pulmonary artery branch and parenchyma separate from its neighbours. [[K5 s. 63]] Resection, postural drainage and radiological localisation rely on this arrangement. [[K5 s. 63]]</p>
  <div class="viz"><div class="viz-head"><h3>Select a lobe and identify its segmental bronchi</h3></div><div data-viz="an01e_segment"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Right upper lobe · 1–3</dt><dd>After about 2.5 cm the main bronchus gives off the upper lobe bronchus at a right angle. [[K5 s. 63]] The first division of the upper lobe bronchus is about 1 cm further on. [[K5 s. 63]] The apical branch (1) goes upwards and laterally, the posterior (2) backwards, laterally and slightly upwards, and the anterior (3) forwards, slightly laterally and downwards. [[K5 s. 63–64]]</dd></div>
    <div><dt>Right middle lobe · 4–5</dt><dd>After the upper lobe division the main bronchus continues for about 3 cm more. [[K5 s. 63]] The middle lobe bronchus runs forwards and downwards and divides after 1–1.5 cm. [[K5 s. 63–64]] The pulmonary artery crosses over this intermediate part, which has no firmly established name. [[K5 s. 63]] In the old terminology the lower part of the main bronchus is called the hyparterial bronchus and the right upper lobe bronchus above the artery the eparterial bronchus. [[K5 s. 63]]</dd></div>
    <div><dt>Right lower lobe · 6</dt><dd>The apical (superior) segmental bronchus arises opposite the origin of the middle lobe bronchus, usually just below it but sometimes at the same level. [[K5 s. 63]] Its trunk, at most 1 cm long, extends backwards and gives superior, medial and lateral branches. [[K5 s. 63]] In a recumbent patient, foreign bodies or retained secretions commonly collect in this backward-directed branch. [[K5 s. 63]]</dd></div>
    <div><dt>Right lower lobe · 7–10</dt><dd>About 1.5 cm below the superior branch, the medial basal (cardiac, 7) bronchus arises from the medial side of the main trunk. [[K5 s. 64]] The next, the anterior basal (8), goes downwards, forwards and laterally, and the lateral basal (9) downwards and laterally. [[K5 s. 64]] The posterior basal (10), the largest branch, runs downwards and backwards in the direction of the main trunk. [[K5 s. 64]]</dd></div>
    <div><dt>Left upper lobe · 1–3</dt><dd>The left main bronchus runs 5 cm before giving off the upper lobe branch. [[K5 s. 65]] Because the pulmonary artery arches over the bronchus, there is no eparterial bronchus on the left. [[K5 s. 65]] The upper lobe bronchus passes about 1 cm laterally, then divides into upper and lower (lingular) divisions. [[K5 s. 65]] In the upper division, the anterior branch usually arises first, then the apico-posterior trunk. [[K5 s. 64–65]] Sometimes all three arise from separate origins. [[K5 s. 65]]</dd></div>
    <div><dt>Lingula · 4–5</dt><dd>The lingula is the tongue-shaped projection on the anteroinferior aspect of the left upper lobe. [[K5 s. 65–66]] Its bronchus passes downwards, forwards and slightly laterally and divides after 1–2 cm. [[K5 s. 64–66]] This downward direction explains why the lingula is often involved together with the left lower lobe in infection and bronchiectasis. [[K5 s. 66]]</dd></div>

  </dl>
</section>

<section class="wrap blk ders-sec" id="an01e-bronkoskopi">
  <h2>Finding your way at bronchoscopy</h2>
  <p class="intro">The carina is a short, bright, sharp-edged sagittal ridge. [[K5 s. 66–67]] The carina lies slightly to the left of the tracheal midline because the right main bronchus is more vertical. [[K5 s. 67]]</p>
  <div class="viz"><div class="viz-head"><h3>View from the trachea to the bifurcation</h3></div><div data-viz="an01e_karina"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Trachea</dt><dd>In the bright lumen the cartilage rings are white and the intervals between them reddish. [[K5 s. 66]] Where the aortic arch crosses, the wall is slightly flattened and the pulsation of the arch may be seen. [[K5 s. 66]]</dd></div>
    <div><dt>Advancing to the right</dt><dd>It is easier to enter the wider and steeper right main bronchus. [[K5 s. 67]] First find the upper lobe orifice on the lateral wall. [[K5 s. 67]] The apical, anterior and posterior branches have openings of similar width that together give a three-horned appearance. [[K5 s. 67]]</dd></div>
    <div><dt>From the middle lobe to the basal segments</dt><dd>A horizontal ridge appears with the anterior middle lobe orifice, and the lower lobe bronchus is entered below this ridge. [[K5 s. 67]] The apical orifice is seen first on the posterior wall, followed by the cardiac orifice on the medial wall. [[K5 s. 67]] The last three closely clustered openings are, from above downwards, the anterior, lateral and posterior basal. [[K5 s. 67]]</dd></div>
    <div><dt>Advancing to the left</dt><dd>Return to the trachea and enter the left main bronchus. You must advance further to reach the upper lobe orifice on the lateral wall. [[K5 s. 67]] The upper lobe orifice soon divides into the upper division and the lingular division. [[K5 s. 67]] In the lower lobe, the posteriorly placed apical opening is seen first, and further distally the anterior, lateral and posterior basal openings. [[K5 s. 67]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>Looking from the upper lobe orifice, which side are you on?</summary>
    <p>On the right, looking into the opening on the lateral wall, you expect to see three orifices of similar size. [[K5 s. 67]] On the left, you pass a longer main bronchus before reaching the upper lobe orifice on the lateral wall, and the first division you meet is between the upper division and the lingula. [[K5 s. 67]]</p>
    <p>Read these two clues together: both the route followed from the carina and the division inside the lobar orifice help you to identify the side. [[K5 s. 65–67]]</p>
  </details>
  <details class="an01e-okuma"><summary>What do you check when you find a bronchus opening backwards?</summary>
    <p>First establish that the bronchoscope is in the lower lobe bronchus. [[K5 s. 67]] On both sides the apical orifice is posterior, so the decision of right or left cannot be made from its direction alone. [[K5 s. 67]] On the right, further on, the medial cardiac orifice is seen, followed by three closely clustered basal openings. [[K5 s. 67]] On the left, beyond the apical branch, the anterior, lateral and posterior basal orifices are seen directly. [[K5 s. 67]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-duvar">
  <h2>From the bronchial wall to the alveolus</h2>
  <p class="intro">Follow the bronchial wall from the lumen outwards as mucosa, basement membrane, elastic submucosa, smooth muscle and a fibrous layer containing cartilage. [[K5 s. 67]]</p>
  <div class="viz"><div class="viz-head"><h3>The last six structures reached by air</h3></div><div data-viz="an01e_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Conducting epithelium</dt><dd>In the trachea and large bronchi, basal cells lie on a prominent basement membrane, with spindle cells in the middle and, at the surface, ciliated columnar cells and mucus-secreting goblet cells. [[K5 s. 67]] In chronic inflammation, prolonged intubation or after tracheostomy, metaplasia to non-ciliated stratified epithelium may develop. [[K5 s. 67]] In the small bronchi the epithelium becomes ciliated cuboidal and goblet cells become sparse. [[K5 s. 67]]</dd></div>
    <div><dt>Elastic tissue</dt><dd>In the submucosa, longitudinal elastic fibres are accompanied by a rich capillary network and lymphoid tissue. [[K5 s. 68]] Elastic recoil contributes to negative intrapleural pressure by tending to pull the lung away from the chest wall. [[K5 s. 68]] Recoil decreases with age. [[K5 s. 68]] The book relates this to a decrease in intrapleural pressure, compliance and functional residual capacity. [[K5 s. 68]]</dd></div>
    <div><dt>Muscle network</dt><dd>The smooth muscle fibres deep to the elastic layer form a geodesic network following the shortest path between two points on the surface. [[K5 s. 68]] This arrangement limits fibre slippage and is suited to generating pressure within a tube and resisting pressure. [[K5 s. 68]] As the branches narrow, the relative share of muscle increases and reaches its highest level in the terminal bronchioles. [[K5 s. 68]] The muscle forms a sphincter at the transition from the alveolar duct to the atrium and disappears further distally. [[K5 s. 68]]</dd></div>
    <div><dt>Cartilage support</dt><dd>The rings of the extrapulmonary main bronchi give way, in the intrapulmonary branches, to irregular plates embedded in the outer fibrous layer. [[K5 s. 68]] Saddle-shaped cartilage supports the bifurcation. [[K5 s. 68]] The cartilages become smaller and sparser distally and disappear in bronchioles of about 0.6 mm diameter. [[K5 s. 68]]</dd></div>
    <div><dt>Bronchiole and respiratory bronchiole</dt><dd>In the bronchiole there is a thin elastic lamina between the relatively thick muscle and the ciliated cuboidal epithelium with few goblet cells. [[K5 s. 68]] Small alveoli in the wall and non-ciliated cuboidal epithelium identify the transition to the respiratory bronchiole. [[K5 s. 68–69]]</dd></div>
    <div><dt>Primary pulmonary lobule</dt><dd>A bronchiole and all its subdivisions form the primary pulmonary lobule. [[K5 s. 69]]</dd></div>
    <div><dt>Air–blood barrier</dt><dd>Apart from the nucleus, the alveolar epithelium thins to only 0.2 µm and often cannot be distinguished in a routine preparation. [[K5 s. 67]] Electron microscopy and special stains show that the epithelium on the thin basement membrane is continuous. [[K5 s. 67]] From blood to air, one crosses in turn the capillary wall, the capillary basement membrane, the alveolar basement membrane and the alveolar epithelium. [[K5 s. 67]]</dd></div>
    <div><dt>Surfactant</dt><dd>Between the flat alveolar cells, the large, vacuolated type II pneumocytes secrete a surface-active lipoprotein complex that prevents alveolar collapse. [[K5 s. 67]] Its amount increases with fetal maturation, and lecithin in the amniotic fluid indicates production. [[K5 s. 68]] Deficiency due to immaturity or a genetic disorder leads to respiratory distress syndrome in the newborn. [[K5 s. 68]]</dd></div>
  </dl>
  <aside class="note plain"><b>Atlas note.</b> The book says surfactant may be found in the fetal lung at 2–3 weeks. [[K5 s. 68]] In fact, surfactant production by type II pneumocytes begins in the second trimester of pregnancy.</aside>
  <aside class="note plain"><b>Atlas note.</b> The book says lung compliance and functional residual capacity decrease with ageing. [[K5 s. 68]] In fact, in healthy ageing, as elastic recoil decreases, lung compliance generally increases, chest wall compliance decreases and functional residual capacity tends to increase.</aside>
  <details class="an01e-okuma"><summary>How do you recognise the level in a section of airway?</summary>
    <p>First look for cartilage: a ring corresponds to an extrapulmonary main bronchus, an irregular plate to an intrapulmonary bronchus. [[K5 s. 68]] When cartilage disappears, look at the epithelium and whether there are alveoli in the wall. [[K5 s. 68–69]] Ciliated cuboidal epithelium covering a relatively thick muscle layer suggests a bronchiole. [[K5 s. 68]] If alveoli now open into the wall and the cuboidal cells are not ciliated, you have reached the respiratory bronchiole. [[K5 s. 69]]</p>
  </details>
  <details class="an01e-okuma"><summary>Why may a thin alveolar wall look empty in a preparation?</summary>
    <p>The epithelium between air and capillary blood becomes thinner, particularly away from the cell nucleus. [[K5 s. 67]] That cell borders cannot be made out in an ordinary section does not indicate a gap in the epithelial lining. [[K5 s. 67]]</p>
    <p>The continuous lining between the nuclei and the basement membrane beneath it can be demonstrated by special methods. [[K5 s. 67]] Do not confuse a large vacuolated cell seen on the same surface with the flat gas exchange surface: the contribution of this type II cell is the secretion of surface-active material. [[K5 s. 67]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-kan">
  <h2>The two blood circulations of the lung</h2>
  <p class="intro">The capillary network of the pulmonary artery adjacent to the alveolus serves gas exchange, while the bronchial arteries serve the nutrition of the lung stroma. [[K5 s. 69–70]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the blood on the alveolar surface and in the bronchial wall</h3></div><div data-viz="an01e_kan"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Pulmonary artery and vein</dt><dd>The arterial branches follow the bronchi, give a small branch to each air sac and form the richest capillary network in the body. [[K5 s. 69–70]] The tributaries of the pulmonary vein collect blood from both pulmonary and bronchial capillaries. [[K5 s. 70]] The veins between segments mark the boundary for resection. [[K5 s. 70]] At the apex of a segment the vein meets the segmental artery and runs beside it to the hilum. [[K5 s. 70]]</dd></div>
    <div><dt>Return to the left atrium</dt><dd>From each lung, two main pulmonary veins open separately into the left atrium. [[K5 s. 70]] On the left, the upper and lower lobes drain by their own veins; on the right, the upper and middle lobes drain by a common superior vein and the lower lobe by the inferior vein. [[K5 s. 70]]</dd></div>
    <div><dt>Origins of the bronchial arteries</dt><dd>The number and origin of the arteries supplying the bronchi, lung tissue, visceral pleura and pulmonary lymph nodes may vary. [[K5 s. 69–70]] Usually the two arteries on the left arise from the anterior surface of the descending thoracic aorta. [[K5 s. 70]] The single artery on the right may come from the aorta, the first or third intercostal artery, the internal thoracic or the right subclavian artery. [[K5 s. 70]] The third intercostal artery is the first intercostal branch of the aorta. [[K5 s. 70]] Sometimes three bronchial arteries arise from the aorta by a common trunk. [[K5 s. 70]]</dd></div>
    <div><dt>Distal limit</dt><dd>The bronchial arteries follow the posterior wall of the bronchus and its branches as far as the small bronchioles. [[K5 s. 70]] When alveoli appear in the duct wall, these vessels disappear and the respiratory epithelium is supplied from the pulmonary artery network. [[K5 s. 70]]</dd></div>
    <div><dt>Bronchial veins</dt><dd>There are usually two bronchial veins on each side. [[K5 s. 70]] They collect blood only from the first two or three bronchial divisions. [[K5 s. 70]] They drain to the azygos on the right and to the superior hemiazygos or left superior intercostal vein on the left. [[K5 s. 70]] Although there is no direct connection between the two arterial systems, much of the distal bronchial blood returns to the pulmonary veins from the small bronchi and the alveolar capillaries. [[K5 s. 69–70]]</dd></div>
    <div><dt>Physiological shunt</dt><dd>Distal bronchial venous return and the smallest veins of the heart (Thebesian veins) cause venous blood to mix with arterial blood in the left heart. [[K5 s. 70]] The book gives this fraction as normally less than 1–2% of cardiac output. [[K5 s. 70]] With small ventilation/perfusion mismatches the total shunt may reach 5%. [[K5 s. 70]] If bronchial blood flow increases in acute infection or bronchiectasis, the shunt effect becomes greater. [[K5 s. 70]]</dd></div>
    <div><dt>Oedema and obstruction</dt><dd>Vessels arising from the arterial plexus outside the muscle pierce the muscle and form the submucosal capillary network. [[K5 s. 70]] The small veins cross the muscle again and open into the venous plexus of the outer loose connective tissue. [[K5 s. 70–71]] Oedema first compresses the low-pressure veins. [[K5 s. 71]] Obstruction of venous return increases mucosal swelling and narrows the bronchus further. [[K5 s. 71]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>Which vessel do you follow as the boundary in segmental resection?</summary>
    <p>The pulmonary artery branch running alongside a bronchus shows the surgeon the interior of the segment ventilated by that bronchus. [[K5 s. 69–70]] The venous tributaries between adjacent segments show along which line the parenchyma can be separated. [[K5 s. 70]]</p>
    <p>Towards the apex of the segment, the vein again runs beside the artery and proceeds to the hilum in this way. [[K5 s. 70]] So when judging the position of a vessel relative to the bronchus, also take into account whether the section passes through the segment boundary or the apex. [[K5 s. 69–70]]</p>
  </details>
  <details class="an01e-okuma"><summary>What is the link between bronchial infection and shunt?</summary>
    <p>Follow the blood brought by a bronchial artery, starting from the wall of a small bronchus. [[K5 s. 69–70]] Because the distal return route of this blood is the pulmonary vein, it reaches the left atrium together with blood that has come from the alveolar capillaries. [[K5 s. 69–70]] Bronchial flow may increase in acute infection or bronchiectasis. [[K5 s. 70]] When flow increases, more venous blood returns to the left heart by this route, increasing the shunt. [[K5 s. 70]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-lenf">
  <h2>Lymphatic drainage and pulmonary plexuses</h2>
  <p class="intro">Lymph flow collects at the bifurcations of the bronchi, while autonomic fibres enter the lung through the plexuses around the root. [[K5 s. 71]]</p>
  <div class="viz"><div class="viz-head"><h3>From the pleura and bronchi to the venous angle</h3></div><div data-viz="an01e_lenf"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Two lymphatic networks</dt><dd>The superficial network drains the visceral pleura. [[K5 s. 71]] The deep network, accompanying the pulmonary vessels, drains the bronchi and does not reach the air spaces beyond the alveolar ducts. [[K5 s. 71]]</dd></div>
    <div><dt>Common pathway</dt><dd>Both networks drain to the bronchopulmonary nodes at the large bronchial divisions, then to the tracheobronchial nodes and the bronchomediastinal trunks of the two sides. [[K5 s. 71]] The right trunk may open into the right lymphatic duct and the left trunk into the thoracic duct. [[K5 s. 71]] More commonly, each opens independently on its own side into the junction of the internal jugular vein and the subclavian vein. [[K5 s. 71]]</dd></div>
    <div><dt>Location of the plexuses</dt><dd>T2–4 sympathetic fibres and vagal parasympathetic fibres form the posterior pulmonary plexus behind the root. [[K5 s. 71]] The fibres wind around the root to join the anterior plexus and enter the lung following the vessels and bronchi. [[K5 s. 71]]</dd></div>
    <div><dt>Targets</dt><dd>Parasympathetic fibres stimulate secretion in mucous glands and cause constriction of bronchial muscle. [[K5 s. 71]] Sympathetic fibres have an inhibitory, bronchodilator effect on bronchial muscle and regulate bronchial vascular tone. [[K5 s. 71]] The thin-walled pulmonary vascular bed responds little to sympathetic stimulation and adapts passively, mainly to factors such as right ventricular pressure. [[K5 s. 71]]</dd></div>
    <div><dt>Afferent pathway</dt><dd>Afferent fibres that detect lung stretch travel in the vagus to the respiratory centre in the medulla. [[K5 s. 71]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>Where does lymph from the visceral pleura and the bronchial wall meet?</summary>
    <p>Draw their origins as two separate pathways. [[K5 s. 71]] Connect the pathway on the pleural surface to the superficial network and the pathway from the bronchial wall to the deep network accompanying the pulmonary vessels. [[K5 s. 71]] Join the two lines at the nodes at the large bronchial divisions. [[K5 s. 71]]</p>
    <p>From here the common pathway proceeds through the tracheobronchial nodes and the bronchomediastinal trunk. [[K5 s. 71]] When drawing the end of the right and left trunks, show the more common direct venous opening for both sides. [[K5 s. 71]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-gelisim">
  <h2>From the foregut to the airway</h2>
  <p class="intro">The close developmental relationship between the respiratory tract and the oesophagus explains the location of congenital tracheo-oesophageal fistula. [[K5 s. 71–72]]</p>
  <div class="viz"><div class="viz-head"><h3>Separation of the foregut and the typical fistula</h3></div><div data-viz="an01e_gelisim"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an01e-satirlar">
    <div><dt>Beginning</dt><dd>In the 3 mm embryo a diverticulum called the tracheobronchial groove appears in the ventral midline of the foregut. [[K5 s. 71]] The groove deepens, its edges fuse caudally and it separates from the primitive oesophagus except at the laryngeal inlet. [[K5 s. 71]]</dd></div>
    <div><dt>Two buds</dt><dd>The caudal end divides into the two main bronchi, and by proliferation a lung bud develops on each side. [[K5 s. 71]]</dd></div>
    <div><dt>Typical fistula</dt><dd>The persistent connection is usually accompanied by oesophageal atresia, and the fistula lies below the atretic segment. [[K5 s. 71–72]] In the typical case the upper oesophagus ends blindly and the lower oesophagus opens into the trachea at the level of T4. [[K5 s. 72]]</dd></div>
  </dl>
  <details class="an01e-okuma"><summary>How do you distinguish the blind end from the connection in the fistula diagram?</summary>
    <p>Following the oesophagus from above, the first finding in the typical case is the blind pouch. [[K5 s. 72]] Draw the second line starting from the caudal oesophagus: the part making the connection with the trachea lies below the atresia. [[K5 s. 72]] In the typical location shown by K5, this connection is at the level of the fourth thoracic vertebra. [[K5 s. 72]] You can explain this relationship by the airway primordium developing adjacent to the primitive oesophagus in the early embryo. [[K5 s. 71–72]]</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="an01e-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="an01e-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01e-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01e-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01e-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You suspect aspiration in a patient lying supine in bed. How do you reach the apical segment of the right lower lobe from the carina with the bronchoscope? Why do you examine this segment?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Find the bright sagittal carinal ridge and head for the wider, steeper right main bronchus. [[K5 s. 67]]</li>
    <li>Recognise the right upper lobe orifice on the lateral wall by its three similar openings. [[K5 s. 67]]</li>
    <li>Pass the anterior middle lobe orifice and advance into the lower lobe below the horizontal ridge. [[K5 s. 67]]</li>
    <li>The bronchus opening opposite the middle lobe origin, slightly lower and backwards, leads to the apical segment. [[K5 s. 63]] In a recumbent patient this direction favours the accumulation of foreign bodies and secretions. [[K5 s. 63]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> On a single drawing, mark the carina, the right upper lobe orifice, the anterior middle lobe orifice and the posteriorly directed apical branch of the lower lobe. [[K5 s. 63–67]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> By which branch do you reach the lingula on the left? [[K5 s. 65–67]] What boundary does the vein show the surgeon in segmental resection? [[K5 s. 70]] Which structures lie above the right and left lung roots, respectively? [[K5 s. 62–63]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an01e-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The pericardium and its contents form the middle mediastinum, and the area above it up to the thoracic inlet forms the superior mediastinum. [[K5 s. 57]]</li>
    <li>Midway between inspiration and expiration the lower border, from front to back in the mid-clavicular, mid-axillary and paravertebral lines, reaches the 6th, 8th and 10th ribs respectively. [[K5 s. 61]]</li>
    <li>The phrenic nerve lies in front of both roots and the vagus behind. [[K5 s. 62–63]]</li>
    <li>Look for lateral and medial segments in the right middle lobe and superior and inferior segments in the left lingula. [[K5 s. 64–66]]</li>
    <li>An artery accompanies the bronchus of a segment, while venous tributaries pass between segments. [[K5 s. 69–70]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="01e"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/01d">← Trachea, main bronchi, pleura and chest wall</a><a href="#/dersler/anatomi/01f">Next: Diaphragm →</a></nav>
</section>`,
};
