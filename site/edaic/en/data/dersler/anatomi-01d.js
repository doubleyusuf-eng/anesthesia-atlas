VERI.sorular = VERI.sorular || {};
VERI.sorular['an01d-1'] = {
  no: 1, kok: 'Trachea and main bronchi', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 42–47]]',
  onermeler: [
    { t: 'Full inspiration in the upright position raises the tracheal bifurcation to T4.', d: false, n: 'The bifurcation can descend to T6 on full inspiration when standing. [[K5 s. 42]]' },
    { t: 'The thyroid isthmus lies in front of the second to fourth tracheal rings.', d: true, n: 'Branches of the superior thyroid arteries from both sides join along the upper border of the isthmus. [[K5 s. 43]]' },
    { t: 'The right recurrent laryngeal nerve runs in the left groove between the thoracic trachea and the oesophagus.', d: false, n: 'In the thorax, the nerve in the left groove is the left recurrent laryngeal nerve. [[K5 s. 44]]' },
    { t: 'The right upper lobe bronchus arises about 2.5 cm beyond the carina.', d: true, n: 'This short distance requires a side window aligned with the upper lobe orifice in a right-sided tube. [[K5 s. 46–47]]' },
    { t: 'The left pulmonary artery first passes below the left main bronchus.', d: false, n: 'The left pulmonary artery lies first above and then in front. [[K5 s. 47]]' },
  ],
};
VERI.sorular['an01d-2'] = {
  no: 2, kok: 'Surface anatomy of the pleura', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 48–51]]',
  onermeler: [
    { t: 'The visceral pleura dips into the fissures of the lung.', d: true, n: 'The visceral layer adheres firmly to the parenchyma and lines the fissures. [[K5 s. 48]]' },
    { t: 'The lower border of the pleura crosses the tenth rib in the mid-clavicular line.', d: false, n: 'The border lies at the eighth rib in the mid-clavicular line and the tenth rib in the mid-axillary line. [[K5 s. 49]]' },
    { t: 'The cupola of the pleura rises about 4 cm above the medial third of the clavicle.', d: true, n: 'The dome reaches this level and the anterior border passes behind the sternoclavicular joint. [[K5 s. 48]]' },
    { t: 'The costodiaphragmatic recess remains in quiet breathing.', d: true, n: 'Here the costal and diaphragmatic layers touch, and the lung expands into this area in forced inspiration. [[K5 s. 49]]' },
    { t: 'The posterior border of latissimus dorsi forms the posterior boundary of the triangle of safety.', d: false, n: 'The triangle is bounded by the anterior border of latissimus dorsi. [[K5 s. 50]]' },
  ],
};
VERI.sorular['an01d-3'] = {
  no: 3, kok: 'Vessels and nerves of the chest wall', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 53–56]]',
  onermeler: [
    { t: 'The intercostal nerve lies above the artery in the groove.', d: false, n: 'From above downwards the order is vein, artery and nerve. [[K5 s. 53]]' },
    { t: 'The first two posterior intercostal arteries arise directly from the thoracic aorta.', d: false, n: 'The first and second spaces are supplied by the superior intercostal branch of the costocervical trunk. [[K5 s. 54]]' },
    { t: 'The small intercostal branch of the first intercostal nerve carries only motor fibres.', d: true, n: 'The large branch joins C8, whereas the small branch provides motor innervation. [[K5 s. 55]]' },
    { t: 'The intercostobrachial branch of T2 is blocked by a brachial plexus block.', d: false, n: 'Because this nerve lies outside the brachial plexus, sensation of the medial arm is preserved. [[K5 s. 56]]' },
    { t: 'In the abdomen, T7–T11 run between the external and internal oblique muscles.', d: false, n: 'The nerves follow the plane between internal oblique and transversus abdominis. [[K5 s. 54–55]]' },
  ],
};

SAYFALAR['dersler/anatomi/01d'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 1 · Lesson 01d',
  baslik: 'Trachea, main bronchi, pleura and chest wall',
  lede: 'Which orifice should the window of a bronchial tube align with? Which border of the rib is relevant when inserting a chest drain or performing an intercostal nerve block?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an01d-trakea"><span>01</span>Trachea</button>
  <button type="button" data-scroll="an01d-brons"><span>02</span>Main bronchi</button>
  <button type="button" data-scroll="an01d-plevra"><span>03</span>Pleura</button>
  <button type="button" data-scroll="an01d-dren"><span>04</span>Chest drain</button>
  <button type="button" data-scroll="an01d-duvar"><span>05</span>Chest wall</button>
  <button type="button" data-scroll="an01d-damar"><span>06</span>Vessels and lymphatics</button>
  <button type="button" data-scroll="an01d-sinir"><span>07</span>Nerves and block</button>
  <button type="button" data-scroll="an01d-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an01d-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an01d-ozet"><span>10</span>Summary</button>
</nav>
<section class="wrap blk ders-sec" id="an01d-trakea">
  <h2>Level of the trachea and its relations</h2>
  <p class="intro">The level at which the trachea ends varies with body position and breathing. [[K5 s. 42]]</p>
  <div class="viz"><div class="viz-head"><h3>From the cricoid to the bifurcation</h3></div><div data-viz="an01d_duzey"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Size and wall</h3>
      <p>In the adult the trachea is about 15 cm long, of which 5 cm lies above the suprasternal notch. [[K5 s. 42]] With the neck fully extended, the part above the notch increases to about 8 cm. [[K5 s. 42]] Its diameter varies with body size and corresponds roughly to the diameter of the person’s index finger. [[K5 s. 42]]</p>
      <p>Longitudinal fibroelastic tissue joins the 16–20 C-shaped cartilages that keep the lumen open, and trachealis, a smooth muscle, closes the posterior gap of each ring. [[K5 s. 42]]</p>
    </div>
    <div class="card"><h3>Anterior surface in the neck</h3>
      <p>The rings in the midline are palpated through the skin, superficial fascia and deep fascia. [[K5 s. 43]] The thyroid isthmus lies in front of the second to fourth rings, and the joining branches of the two superior thyroid arteries lie along the upper border of the isthmus. [[K5 s. 43]]</p>
      <p>Lower down, the margins of sternohyoid and sternothyroid overlap the trachea. [[K5 s. 43]] The inferior thyroid veins pass in front of it on their way down to the brachiocephalic veins, and the transverse connection of the anterior jugular veins is also here. [[K5 s. 43]] When present, the thyroidea ima artery rises from the aortic arch or the brachiocephalic artery. [[K5 s. 43]]</p>
    </div>
    <div class="card"><h3>Lateral and posterior surfaces</h3>
      <p>The two thyroid lobes separate the trachea from the carotid sheaths. [[K5 s. 43]] Each sheath contains the common carotid artery, internal jugular vein and vagus, and the sympathetic chain lies behind the sheath. [[K5 s. 43–44]]</p>
      <p>The oesophagus lies against the back of the trachea, and the recurrent laryngeal nerves run in the tracheo-oesophageal grooves on either side. [[K5 s. 43]] In the C6 section, the pretracheal fascia enclosing the thyroid, the investing and prevertebral fasciae, sternocleidomastoid, omohyoid and the external jugular vein can also be identified. [[K5 s. 44]]</p>
    </div>
    <div class="card"><h3>Relationship of the cuff to the oesophagus</h3>
      <p>When the cuff is inflated, the posterior wall, which has no cartilaginous support, is pressed against the front of the oesophagus. [[K5 s. 44]] A high-pressure tracheostomy cuff in particular can make swallowing difficult, and an over-inflated cuff can give the impression of an obstruction during rigid oesophagoscopy. [[K5 s. 44]]</p>
      <p>In K5’s description, when 5 mL of air is quickly injected into the cuff of a correctly positioned tube, the bulge in the superficial trachea can be felt with two fingers above the suprasternal notch. [[K5 s. 44]] If a tracheostomy tube erodes the wall, sudden, severe bleeding can come from the adjacent brachiocephalic artery; the carotid is more rarely involved. [[K5 s. 43]]</p>
    </div>
    <div class="card"><h3>In the thorax, front to back</h3>
      <p>The aortic arch pushes the trachea, descending through the superior mediastinum, slightly to the right. [[K5 s. 43–44]] From above downwards, the anterior relations are the inferior thyroid veins, the origins of sternothyroid behind the manubrium, thymic remnants, the brachiocephalic and left common carotid arteries, and then the aortic arch. [[K5 s. 44]]</p>
      <p>The two arteries separate the trachea from the left brachiocephalic vein. [[K5 s. 44]] Posteriorly, the oesophagus lies against the trachea along its whole length, and the left recurrent laryngeal nerve lies in the left groove. [[K5 s. 44]]</p>
    </div>
    <div class="card"><h3>In the thorax, right and left</h3>
      <p>On the right, the mediastinal pleura lies against the trachea, with only the azygos vein and the right vagus between them. [[K5 s. 44]] On the left, the left common carotid, left subclavian artery, aortic arch and left vagus intervene. [[K5 s. 44]]</p>
      <p>The great arteries diverge from one another and partly spiral from the arch towards the root of the neck, so the relations change with level. [[K5 s. 44]] In the T4 section, the second costal cartilage, internal thoracic vessels, thymus, superior vena cava, both phrenic nerves and the thoracic duct can also be distinguished. [[K5 s. 45]]</p>
    </div>
    <div class="card"><h3>Tracheotomy area in the infant</h3>
      <p>The brachiocephalic artery runs higher than in the adult and crosses the trachea behind the suprasternal notch. [[K5 s. 45]] The left brachiocephalic vein may extend into the neck and cross in front of the cervical trachea, and in asphyxia it can fill with blood and become distended. [[K5 s. 45]] The thymus, which is large until two years of age, covers the lower part of the cervical trachea anteriorly. [[K5 s. 45]]</p>
    </div>
    <div class="card"><h3>Vessels, lymphatics and nerves</h3>
      <p>Arterial blood comes from the inferior thyroid arteries and venous blood drains through the inferior thyroid veins. [[K5 s. 46]] Lymph drains to the deep cervical, pretracheal and paratracheal nodes. [[K5 s. 46]] The large tracheobronchial nodes lie on either side of the trachea and in the angle between the bronchi. [[K5 s. 44]]</p>
      <p>In the view showing the relations of the trachea, the border of the pericardium and the right crus of the diaphragm are also marked, together with the thoracic duct and oesophagus. [[K5 s. 46]] Vagal innervation comes from the recurrent laryngeal branch and sympathetic innervation from the middle cervical ganglion. [[K5 s. 46]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Combine the three views</summary>
    <p><b>Would you assess the effect of neck extension and of full inspiration with the same anatomical landmark?</b></p>
    <p>With neck extension, use the suprasternal notch as the reference. The part of the trachea above the notch lengthens from about 5 cm to 8 cm. [[K5 s. 42]] When describing the effect of inspiration, however, position the lower end of the trachea relative to the vertebrae. [[K5 s. 42]]</p>
    <p>The bifurcation, which corresponds to the manubriosternal junction in the supine cadaver, can appear lower on an upright oblique radiograph in the living. [[K5 s. 42]] For this reason, for the lower border of the cricoid, the suprasternal notch and the carina, first state under which condition and relative to which structure you are reporting the level. [[K5 s. 42]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-brons">
  <h2>From the carina to the upper lobe orifice</h2>
  <p class="intro">The early origin of the right upper lobe bronchus determines the shape of a right-sided double-lumen tube. [[K5 s. 46–47]]</p>
  <div class="viz"><div class="viz-head"><h3>Right and left main bronchi in anterior view</h3></div><div data-viz="an01d_brons"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>The carina at bronchoscopy</h3>
      <p>The keel-shaped cartilage within the bifurcation forms a sharp, sagittal ridge at bronchoscopy. [[K5 s. 42]] Flattening of the edge usually suggests enlarged hilar lymph nodes, or fibrosis, tumour or another pathology markedly distorting the anatomy of the lung. [[K5 s. 42–43]]</p>
    </div>
    <div class="card"><h3>Right main bronchus</h3>
      <p>The right main bronchus, which carries air to the larger lung, is wider, makes an angle of 25° with the vertical and gives off the upper lobe branch within the first 2.5 cm. [[K5 s. 46]] For this reason foreign bodies and suction catheters enter the right bronchus more easily. [[K5 s. 46–47]]</p>
      <p>The azygos vein arches over the bronchus, whereas the right pulmonary artery first passes below it and then turns forwards. [[K5 s. 47]]</p>
    </div>
    <div class="card"><h3>Left main bronchus</h3>
      <p>The left bronchus, which passes laterally behind the aortic arch to reach the hilum, makes an angle of 45° with the vertical and is 5 cm long. [[K5 s. 46–47]] It runs below the arch, in front of the oesophagus, thoracic duct and descending aorta. [[K5 s. 47]] The left pulmonary artery is first above and then in front of the bronchus. [[K5 s. 47]]</p>
    </div>
    <div class="card"><h3>Lobar orifices and tube choice</h3>
      <p>In the anterior view, the right upper, middle and lower lobe bronchi are distinguished, and on the left the apicoposterior, anterior and lingular branches. [[K5 s. 43]] The lower lobe branches shown are the apical branch, the anterior, lateral and posterior basal branches, and the right medial basal (cardiac) branch. [[K5 s. 43]]</p>
      <p>Because the right upper lobe orifice arises very close to the carina, a tube placed in the right bronchus can obstruct this orifice. [[K5 s. 47]] The side window in the distal cuff region of a right double-lumen tube is aligned with the upper lobe orifice. [[K5 s. 47]] On the left, the 5 cm between the carina and the upper lobe orifice leaves room for the cuffed tip, and no special window is needed. [[K5 s. 47]] Placement is routinely checked with a fibreoptic bronchoscope. [[K5 s. 47]]</p>
    </div>
  </div>
  <aside class="note plain"><b>Atlas note.</b> The K5 translation mentions the risk of a tube placed in the right bronchus obstructing the lower lobe. [[K5 s. 47]] In fact, a tube in the right main bronchus can obstruct the opening of the right upper lobe bronchus. This is why the tube has a side window.</aside>
  <details class="note plain"><summary>Interpret the fibreoptic view</summary>
    <p><b>Why is seeing that you have entered the right main bronchus not enough to say that a right-sided tube is correctly placed?</b></p>
    <p>Beyond the carina there is only 2.5 cm to the right upper lobe orifice. [[K5 s. 46]] In this short space you need to describe the relationship of two openings. The side hole of the right tube must face the right upper lobe orifice, and the route to the lower lobe must remain open. [[K5 s. 47]]</p>
    <p>With a left tube you do not need to look for the same side hole. [[K5 s. 47]] On the left, the 5 cm between the carina and the upper lobe orifice accommodates the cuffed tip of the tube. [[K5 s. 47]] On either side, the check K5 describes for assessing tube position is fibreoptic bronchoscopy. [[K5 s. 47]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-plevra">
  <h2>Pleural layers and surface projection</h2>
  <p class="intro">The lower borders of the lung and the pleural sac do not coincide in quiet breathing; between them lies a recess that can be used in forced inspiration. [[K5 s. 49]]</p>
  <div class="viz"><div class="viz-head"><h3>Three surface landmarks of the lower border</h3></div><div data-viz="an01d_yansima"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Change of layer at the hilum</h3>
      <p>During development, when the lung invaginates the coelomic cavity, a double-walled sac with a serous surface is formed. [[K5 s. 48]] The visceral layer covers the surface of the lung and the fissures, and the parietal layer covers the diaphragm, chest wall, apex of the thorax and mediastinum. [[K5 s. 48]]</p>
      <p>The layers meet at the site of invagination, the root of the lung, and their folds hanging down from the hilum form the pulmonary ligament. [[K5 s. 48]] A thin film of serous fluid moistens the potential space between them. [[K5 s. 48]]</p>
    </div>
    <div class="card"><h3>Surgical plane of separation</h3>
      <p>Stripping the visceral pleura tears the lung parenchyma to which it is firmly attached. [[K5 s. 48]] The thin extrapleural fascia, made of loose connective tissue, on the other hand allows the parietal pleura to be separated from the chest wall easily and without bleeding. [[K5 s. 48]]</p>
    </div>
    <div class="card"><h3>From the dome to the sternum</h3>
      <p>The cupola of the pleura rises about 4 cm above the medial third of the clavicle. [[K5 s. 48]] The anterior border descends behind the sternoclavicular joint and meets the opposite border behind the sternum at the level of the second costal cartilage, at the sternal angle of Louis. [[K5 s. 48]]</p>
      <p>On the left, the border follows the cardiac notch of the lung at the fourth costal cartilage, heads towards the lateral border of the sternum and descends from there to the sixth cartilage. [[K5 s. 48]] The right border descends vertically and slightly exceeds the right costoxiphoid angle. [[K5 s. 49]]</p>
    </div>
    <div class="card"><h3>Costodiaphragmatic recess</h3>
      <p>The parietal pleura does not reach the line of attachment of the diaphragm, and the diaphragmatic muscle lies directly against the lowest costal cartilages and spaces. [[K5 s. 49]] In quiet breathing the base of the lung does not fill the bottom of the sac, and a slit-like recess remains between the costal and diaphragmatic pleura that touch each other. [[K5 s. 49]]</p>
      <p>When reading the surface projection, distinguish the pleural line from the lobar and fissure lines of the lung. [[K5 s. 48–49]] In the anterior view, the upper, middle and lower lobes with the horizontal and oblique fissures are shown on the right, and the upper and lower lobes with the oblique fissure on the left. [[K5 s. 48]] In the posterior view, the oblique fissure between the upper and lower lobes and the pleural border below are followed. [[K5 s. 49]] In forced inspiration the lung expands into the recess. [[K5 s. 49]] When approaching the kidney or adrenal gland through the bed of the twelfth rib or below it, the recess may be opened inadvertently. [[K5 s. 49]]</p>
    </div>
  </div>
  <details class="note plain"><summary>From surface landmark to recess</summary>
    <p><b>When approaching the kidney through the bed of the twelfth rib, which area that the lung does not fill in quiet breathing may be opened?</b></p>
    <p>This region, where the costal and diaphragmatic pleura meet, is not completely filled by the lung in quiet breathing. [[K5 s. 49]]</p>
    <p>The structure adjacent to the surgical field is therefore the costodiaphragmatic recess. [[K5 s. 49]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-dren">
  <h2>Entry area for the chest drain</h2>
  <p class="intro">A chest drain may be needed to drain air or fluid such as blood from the pleural space. [[K5 s. 49]]</p>
  <div class="viz"><div class="viz-head"><h3>Boundaries of the triangle of safety</h3></div><div data-viz="an01d_ucgen"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Fluid and the diaphragm</h3>
      <p>K5 cites the British Thoracic Society recommendation of ultrasound guidance for fluid drainage, to identify loculations and pleural thickening. [[K5 s. 49]] Real-time imaging improves safety by allowing the diaphragm, which moves with respiration, to be distinguished, although it may not be feasible in extreme circumstances. [[K5 s. 49–50]]</p>
    </div>
    <div class="card"><h3>Position and entry</h3>
      <p>K5’s drawing also shows the mid-axillary line and the level of the nipple. [[K5 s. 50]] After the site is identified, if needed, lidocaine with adrenaline (maximum 3 mg/kg) is infiltrated subcutaneously and a small skin incision is made. [[K5 s. 50]]</p>
    </div>
    <div class="card"><h3>Small and medium bore</h3>
      <p>Blunt dissection may not be necessary with an 8–14 F tube. [[K5 s. 51]] When air or fluid is identified with a needle and syringe, a wire is passed through the needle, the tract is widened with a dilator and the tube can be advanced under imaging guidance. [[K5 s. 51]] With a 16–24 F tube, the Seldinger technique or blunt dissection can be used. [[K5 s. 51]]</p>
    </div>
    <div class="card"><h3>Large bore</h3>
      <p>The incision and blunt dissection with Spencer Wells or similar forceps are made over the upper border of the lower rib, to protect the vessels and nerve beneath the rib above. [[K5 s. 51]]</p>
      <p>A finger can be used to look for local adhesions and to sweep the lung away from the entry site. [[K5 s. 50–51]] The tube is held with large forceps and passed into the pleural space, and the sharp trocar in the set is not used. [[K5 s. 51]] K5 states that the position of all chest tubes and intrapleural catheters should be confirmed with a chest radiograph after the procedure. [[K5 s. 51]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Two separate position questions</summary>
    <p><b>How do you distinguish between choosing the entry site for pleural fluid and confirming the final position of the tube?</b></p>
    <p>Before entry, ultrasound shows where the fluid is divided into compartments and any pleural thickening. [[K5 s. 49]] The added benefit of real-time monitoring is being able to identify the diaphragm throughout respiration. [[K5 s. 49]]</p>
    <p>State by which technique the tube is advanced, together with its calibre. [[K5 s. 51]] A wire and dilator can be used for small-bore drains. Large-bore drains require blunt dissection. [[K5 s. 51]] The step for assessing the final position is a chest radiograph for all intrapleural catheters. [[K5 s. 51]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-duvar">
  <h2>Layers and vessels of the intercostal space</h2>
  <p class="intro">Nerves, vessels and lymphatics pass between the thin, strong muscles and aponeuroses that cover the intercostal space. [[K5 s. 51]]</p>
  <div class="viz"><div class="viz-head"><h3>The protected plane beneath the upper rib</h3></div><div data-viz="an01d_aralik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>External and middle layers</h3>
      <p>The three muscle layers of the chest wall correspond to the layers of the lateral abdominal wall. [[K5 s. 52]] The fibres of external intercostal run downwards and forwards from the lower border of the rib above to the upper border of the one below. [[K5 s. 52]] It is muscular from the tubercle behind to near the costochondral junction in front, and from there continues to the side of the sternum as the anterior intercostal membrane. [[K5 s. 52]]</p>
      <p>The internal intercostals begin at the sternum and, in the lower spaces, at the anterior ends of the cartilages. [[K5 s. 52]] Their fibres, directed downwards and backwards, reach the angle of the rib, and further back the posterior intercostal membrane takes their place. [[K5 s. 52]]</p>
    </div>
    <div class="card"><h3>Discontinuous innermost layer</h3>
      <p>Anteriorly, transversus thoracis (sternocostalis) fans out from the side of the lower sternum to costal cartilages 2–6. [[K5 s. 53]] Laterally, the innermost intercostals (intercostales intimi) fuse with the internal intercostals except where the neurovascular bundle passes. [[K5 s. 53]]</p>
      <p>Posteriorly, the subcostal bundles near the angles of the lower ribs span two or three spaces in the same direction as the internal intercostals. [[K5 s. 53]] The membranous tissue connecting the bundles continues above with the suprapleural membrane (Sibson’s fascia). [[K5 s. 53]]</p>
    </div>
    <div class="card"><h3>Fascia and the plane of the bundle</h3>
      <p>The loose endothoracic fascia, the counterpart of the transversalis fascia in the abdomen, is the surgical plane of stripping between muscle and parietal pleura. [[K5 s. 53]] Posteriorly the bundle lies between the posterior intercostal membrane and the pleura, and at the angle of the rib it enters between the internal and innermost intercostals. [[K5 s. 53]] In the groove of the upper rib, from above downwards, are the posterior intercostal vein, posterior intercostal artery and intercostal nerve. [[K5 s. 53]]</p>
    </div>
    <div class="card"><h3>Rib movement in breathing</h3>
      <p>Intercostal paralysis reduces rib movement in quiet breathing. [[K5 s. 53]] The precise role of the muscles has been debated using animal experiments, models and geometry, and clarified by electromyography. [[K5 s. 53]] The intercostals contract in inspiration, and their electrical activity increases as respiratory effort increases. [[K5 s. 53]] The ribs rise and rotate outwards, enlarging both the anteroposterior and the lateral diameter of the thorax. [[K5 s. 53]]</p>
      <p>In forced expiration the lower intercostals contract, probably pulling the lower ribs, which are fixed by the abdominal muscles, downwards to reduce volume and keeping the spaces rigid. [[K5 s. 53]] Fixation of the chest wall, as in ankylosing spondylitis, reduces maximum breathing capacity by about 20–30%. [[K5 s. 53]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Change of plane at the rib angle</summary>
    <p><b>When you follow an intercostal nerve from behind to the side, which muscle layer appears between the nerve and the parietal pleura?</b></p>
    <p>Posteriorly, look for the bundle between the posterior intercostal membrane and the pleura. [[K5 s. 53]] When you reach the angle of the rib, the bundle enters between the internal intercostal muscle and the innermost muscle. [[K5 s. 53]] Thus, laterally, the innermost intercostal layer lies deep to the nerve. [[K5 s. 53]]</p>
    <p>When demonstrating this change, do not alter the height of the nerve within the groove. In the groove along the lower border of the upper rib, the vein is uppermost, the artery in the middle and the nerve lowest. [[K5 s. 53]] The surgical plane separating the parietal pleura from the chest wall is the loose connective tissue deep to the muscles. [[K5 s. 53]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-damar">
  <h2>Where does the blood supply of an intercostal space come from?</h2>
  <p class="intro">In the upper nine spaces, the artery arriving from behind and its collateral join the two arteries arriving from the front. [[K5 s. 54]]</p>
  <table class="tbl an01d-koken"><caption>Origin of the intercostal arteries by space [[K5 s. 54]]</caption>
    <thead><tr><th scope="col">Space</th><th scope="col">Posterior artery</th><th scope="col">Anterior artery pair</th></tr></thead>
    <tbody>
      <tr><th scope="row">1st–2nd</th><td>Superior intercostal artery</td><td>Internal thoracic artery</td></tr>
      <tr><th scope="row">3rd–6th</th><td>Thoracic aorta</td><td>Internal thoracic artery</td></tr>
      <tr><th scope="row">7th–9th</th><td>Thoracic aorta</td><td>Musculophrenic artery</td></tr>
      <tr><th scope="row">10th–11th</th><td>Thoracic aorta</td><td>None</td></tr>
    </tbody>
  </table>
  <div class="viz"><div class="viz-head"><h3>Two arterial connections in one intercostal space</h3></div><div data-viz="an01d_damar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Posterior arteries</h3>
      <p>The arteries of spaces 3–11 arise directly from the thoracic aorta, and those of the first two from the superior intercostal artery of the costocervical trunk. [[K5 s. 54]] The superior intercostal artery arches over Sibson’s fascia to lie in front of the neck of the first rib, where the sympathetic trunk is medial to it and the T1 root lateral. [[K5 s. 54]]</p>
      <p>Each posterior artery gives off a collateral branch, and in the upper nine spaces these anastomose with the two anterior intercostal arteries. [[K5 s. 54]]</p>
    </div>
    <div class="card"><h3>Posterior veins</h3>
      <p>Venous return is variable. [[K5 s. 54]] On both sides the first vein drains to the vertebral or brachiocephalic vein. [[K5 s. 54]] The second, third and sometimes fourth veins unite to form the superior intercostal vein. [[K5 s. 54]]</p>
      <p>On the right this vein opens into the azygos; on the left it passes over the aortic arch between the phrenic and vagus nerves and drains into the left brachiocephalic vein. [[K5 s. 54]] The lower eight veins drain into the azygos on the right and, on the left, in groups of four into the superior and inferior hemiazygos. [[K5 s. 54]]</p>
    </div>
    <div class="card"><h3>Internal thoracic vessels</h3>
      <p>The artery arises from the first part of the subclavian, descends behind the upper six costal cartilages a finger’s breadth lateral to the sternum, and divides into the superior epigastric and musculophrenic arteries. [[K5 s. 54]] At first it lies directly against the pleura, and from the third costal cartilage until its termination it is protected in front of transversus thoracis. [[K5 s. 54]]</p>
      <p>Its perforating branches, which pierce each space, supply pectoralis major, the skin and, in women, the breast, with the largest mammary branches being the 2nd–4th. [[K5 s. 54]] Other branches go to the mediastinum and pericardium, and the pericardiacophrenic artery accompanies the phrenic nerve. [[K5 s. 54]]</p>
    </div>
    <div class="card"><h3>Anterior anastomoses and lymphatics</h3>
      <p>The internal thoracic artery supplies the first six spaces, each of which has two anterior intercostal arteries, and its musculophrenic branch supplies spaces 7–9. [[K5 s. 54]] The internal thoracic vein accompanies the artery and drains into the brachiocephalic vein of the same side. [[K5 s. 54]]</p>
      <p>Nodes beside the internal thoracic vessels receive lymph from the breast and pass it to the thoracic duct or the mediastinal lymph trunk. [[K5 s. 54]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Two different sources in the same space</summary>
    <p><b>Trace the vessels reaching the eighth intercostal space from front and back to their origins. Does the same answer apply to the second space?</b></p>
    <p>In the eighth space, the two anterior intercostal arteries come from the musculophrenic branch. [[K5 s. 54]] Posteriorly there is the posterior intercostal artery arising from the thoracic aorta and its collateral branch. [[K5 s. 54]] These two pairs fit the anastomotic pattern of the upper nine spaces. [[K5 s. 54]]</p>
    <p>In the second space the pattern is preserved, but the sources at the two ends change. [[K5 s. 54]] The anterior pair comes directly from the internal thoracic artery. [[K5 s. 54]] When describing the origin of the posterior artery, mention the costocervical trunk and its superior intercostal branch. [[K5 s. 54]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-sinir">
  <h2>Chest wall nerves and the anatomy of nerve blocks</h2>
  <p class="intro">The intercostal nerves are the anterior primary rami of T1–T11, and each runs in the neurovascular bundle of its own space. [[K5 s. 54]]</p>
  <div class="viz"><div class="viz-head"><h3>Bone and bundle in the intercostal block</h3></div><div data-viz="an01d_blok"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Segmental distribution</h3>
      <p>The intercostal nerves provide segmental sensation to the trunk and medial surface of the upper arm, and motor innervation to the intercostal and anterior abdominal wall muscles. [[K5 s. 55]] The lower five nerves (T7–T11) keep to the plane between the second and third muscle layers in the abdomen, between internal oblique and transversus abdominis. [[K5 s. 54–55]]</p>
      <p>The course of the eighth nerve can be followed in the section containing the eighth and ninth costal cartilages. [[K5 s. 52]] In this section the anterior and posterior primary rami, the lateral and anterior cutaneous branches, rectus and its sheath, and the peritoneum can be distinguished. [[K5 s. 52]] The muscles in the same section include serratus anterior, latissimus dorsi, erector spinae, trapezius and external oblique. [[K5 s. 52]]</p>
    </div>
    <div class="card"><h3>Special branches of T1 and T2</h3>
      <p>The large branch of T1 crosses the neck of the first rib and joins C8 to enter the lower trunk of the brachial plexus. [[K5 s. 55]] Because of this branch, T1 is the largest of the thoracic rami, and its small intercostal branch is entirely motor. [[K5 s. 55]]</p>
      <p>The lateral cutaneous branch of T2, as the intercostobrachial nerve, crosses the roof of the axilla and supplies the skin of the medial upper arm as far as the elbow. [[K5 s. 56]] Because it does not join the plexus, it is not affected by a brachial plexus block. [[K5 s. 56]] For an upper arm tourniquet in an awake patient, subcutaneous local anaesthetic along the medial border of the arm in the axilla is needed. [[K5 s. 56]]</p>
    </div>
    <div class="card"><h3>Branches of the other intercostal nerves</h3>
      <p>The motor collateral branch leaves at the angle of the rib and either ends in a muscle or returns to the main nerve as a loop. [[K5 s. 55]] The lateral cutaneous branch heads to the surface at the mid-axillary line and divides into anterior and posterior branches. [[K5 s. 55]]</p>
      <p>The anterior cutaneous branches pass to the surface in front of the internal thoracic vessels in the upper six spaces and innervate the skin. [[K5 s. 55]] The branches of the lower five nerves pierce rectus abdominis to reach the anterior abdominal wall. [[K5 s. 55]] When the skin and superficial fascia are lifted, the terminal branches at the T10, T11 and T12 levels can be followed. [[K5 s. 55]] The superficial view of the abdominal wall also shows the lateral branches of the subcostal and iliohypogastric nerves, the ilioinguinal nerve, the anterior rectus sheath and the spermatic cord. [[K5 s. 55]]</p>
    </div>
    <div class="card"><h3>Indications and dosing for intercostal nerve block</h3>
      <p>K5 describes the intercostal block for pain after thoracic or upper abdominal surgery, for rib fractures and for chronic pain such as postherpetic neuralgia. [[K5 s. 56]]</p>
      <p>Monitor the total dose because several injections may be needed and systemic absorption from this region is rapid. [[K5 s. 56]]</p>
    </div>
  </div>
  <nav class="ders-gec" aria-label="Nerve Block Atlas">
    <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=serratus">Serratus anterior plane block ↗</a>
    <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=pecs">PECS II block ↗</a>
    <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=paravertebral">Thoracic paravertebral block ↗</a>
  </nav>
  <details class="note plain"><summary>Sensation preserved after a plexus block</summary>
    <p><b>In an awake patient who has had a brachial plexus block, which branch explains tourniquet pain on the medial upper arm?</b></p>
    <p>Begin by separating T1 from T2. The large branch leaving T1 crosses the neck of the first rib and forms the lower trunk with C8. [[K5 s. 55]] The lateral cutaneous branch of T2, on the other hand, crosses the roof of the axilla to the medial arm and carries sensation from the skin as far as the elbow. [[K5 s. 56]]</p>
    <p>This second branch is the intercostobrachial nerve, and because it is not part of the brachial plexus it is not affected by a plexus block. [[K5 s. 56]] The site of the additional technique K5 describes for tourniquet analgesia is subcutaneous along the medial border of the upper arm in the axilla. [[K5 s. 56]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
  <div class="viz"><div data-viz="mtf" data-q="an01d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01d-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>A chest drain is planned to drain a patient’s pleural effusion. Show the insertion site on the lateral chest wall. Which rib border would you follow, and which structures would you protect?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Find the lateral border of pectoralis major and the anterior border of latissimus dorsi, and place the base at the fifth space and the apex below the axilla. [[K5 s. 50]]</li>
    <li>For fluid drainage, use ultrasound to assess loculations, pleural thickening and the diaphragm during breathing. [[K5 s. 49]]</li>
    <li>Because the vein, artery and nerve are arranged in the lower groove of the upper rib, blunt dissection for a large drain is made over the upper border of the lower rib. [[K5 s. 51–53]]</li>
    <li>Lung adhesions can be checked with a finger, and the position of the tube is confirmed with a chest radiograph after the procedure. [[K5 s. 51]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw two ribs and the three muscle layers. Arrange the vein, artery and nerve in the groove of the upper rib and show the drain entry at the upper border of the rib below. [[K5 s. 51–53]]</div>
  <div class="note plain"><b>Additional questions</b><p>At what level is the lowest point of the pleura in the mid-axillary line? Why is the side window of a right double-lumen tube needed? Why might an upper arm tourniquet hurt after a brachial plexus block?</p></div></div>
</section>
<section class="wrap blk ders-sec" id="an01d-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The trachea begins at C6; the bifurcation is at T4 in the preserved cadaver but in the living, on full inspiration in the upright position, it can descend to T6. [[K5 s. 42]]</li>
    <li>The right main bronchus is steeper, wider and shorter, and the right upper lobe orifice is aligned with the window of the double-lumen tube. [[K5 s. 46–47]]</li>
    <li>The lower border of the pleura is at the 8th rib in the mid-clavicular line, the 10th rib in the mid-axillary line and the level of the T12 spinous process posteriorly. [[K5 s. 49]]</li>
    <li>For the drain entry the upper border of the rib is chosen, whereas in the intercostal block the nerve beneath the upper rib is targeted. [[K5 s. 51]] [[K5 s. 56]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="01d"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/01c">← Larynx</a><a href="#/dersler/anatomi/01e">Next: Mediastinum and lungs →</a></nav>
</section>`,
};
