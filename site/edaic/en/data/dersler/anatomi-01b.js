VERI.sorular = VERI.sorular || {};
VERI.sorular['an01b-1'] = {
  no: 1, kok: 'Parts of the pharynx and the tonsils', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 15–18]]',
  onermeler: [
    { t: 'The nasopharynx lies below the soft palate.', d: false, n: 'It lies above the soft palate, behind the nasal cavity. [[K5 s. 15]]' },
    { t: 'The fossa of Rosenmueller lies behind the tubal elevation.', d: true, n: 'Moving posteriorly from the tubal opening, you see the elevation formed by the tubal cartilage first, followed by the pharyngeal recess. [[K5 s. 16]]' },
    { t: 'The main artery of the palatine tonsil enters at the upper pole.', d: false, n: 'The tonsillar branch of the facial artery reaches the lower pole with two accompanying veins. [[K5 s. 17]]' },
    { t: 'The paratonsillar vein runs on the outer surface of the capsule.', d: true, n: 'The vein descending along this surface from the soft palate may bleed after tonsillectomy. [[K5 s. 18]]' },
    { t: 'The adenoid has a distinct fibrous capsule.', d: false, n: 'The adenoid rests on the superior constrictor without a distinct capsule. [[K5 s. 16]]' },
  ],
};
VERI.sorular['an01b-2'] = {
  no: 2, kok: 'Laryngopharynx and the pharyngeal wall', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 18–20]]',
  onermeler: [
    { t: 'The laryngopharynx ends at the lower border of the cricoid.', d: true, n: 'This border marks the transition to the oesophagus at the level of C6. [[K5 s. 15]] [[K5 s. 18]]' },
    { t: 'The external branch of the superior laryngeal nerve lies in the submucosa of the piriform fossa.', d: false, n: 'The internal branch runs deep to the mucosa of the fossa. [[K5 s. 18]]' },
    { t: 'The fibres of cricopharyngeus run transversely.', d: true, n: 'This part of the inferior constrictor, arising from the cricoid, acts as a sphincter. [[K5 s. 20]]' },
    { t: 'Killian\'s dehiscence lies between the superior and middle constrictors.', d: false, n: 'The pouch arises from the weak point where the two parts of the inferior constrictor meet. [[K5 s. 20]]' },
    { t: 'The inferior constrictor receives fine branches from the recurrent laryngeal nerve.', d: true, n: 'In addition to the plexus, fine branches come from the recurrent laryngeal nerve and from the external branch of the superior laryngeal nerve. [[K5 s. 20]]' },
  ],
};
VERI.sorular['an01b-3'] = {
  no: 3, kok: 'Air and food passages during swallowing', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 21–23]]',
  onermeler: [
    { t: 'The epiglottis covers the laryngeal inlet like a lid before the main bolus passes.', d: false, n: 'The epiglottis directs the bolus to either side, and the lid-like movement follows the main bolus. [[K5 s. 22]]' },
    { t: 'Tensor veli palatini opens the Eustachian orifice during swallowing.', d: true, n: 'When the tube opens, the pressure on the two sides of the tympanic membrane equalises. [[K5 s. 21]]' },
    { t: 'When the larynx has risen and its inlet is closed, respiration is reflexly suppressed.', d: true, n: 'This respiratory pause accompanies the phase in which the bolus passes through the pharynx. [[K5 s. 22]]' },
    { t: 'The cardia relaxes just before the peristaltic wave arrives.', d: true, n: 'As the oesophageal wave carries a solid bolus, the cardia opens ahead of the approaching wave. [[K5 s. 22]]' },
    { t: 'The laryngeal mask cuff forms a seal over the laryngeal inlet.', d: true, n: 'The mask is advanced through the mouth to the laryngeal opening and its cuff is inflated there. [[K5 s. 23–24]]' },
  ],
};

(() => {
  const nav = [['bolgeler','Regions'],['tonsil','Palatine tonsil'],['piriform','Piriform fossa'],['duvar','Wall and muscles'],['yutma','Swallowing'],['hava','Airway in anaesthesia'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  SAYFALAR['dersler/anatomi/01b'] = {
    grup: 'dersler', eyebrow: 'Anatomy · Chapter 1 · Lesson 01b', baslik: 'Pharynx and swallowing',
    lede: 'The pharynx is a common passage for air and food. [[K5 s. 15]] During swallowing three openings close and the bolus passes to the oesophagus on either side of the laryngeal inlet. [[K5 s. 21–22]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an01b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an01b-bolgeler"><h2>Three regions from the nose to the oesophagus</h2>
<p class="intro">You can recognise each part of this broad muscular tube by the space it opens into anteriorly. [[K5 s. 15]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the passage in sagittal section</h3></div><div data-viz="an01b_kesit"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The upper end of the pharynx is attached to the basilar part of the occipital bone, and the lower end is continuous with the oesophagus at C6. [[K5 s. 15]] Its posterior wall lies against the prevertebral fascia and the cervical vertebrae. [[K5 s. 15]]</p>
<dl class="an01b-liste"><dt>Nasopharynx</dt><dd>Lies behind the nose, above the soft palate. [[K5 s. 15]] The pharyngeal isthmus, which opens into the oropharynx, closes during swallowing. [[K5 s. 15]]</dd>
<dt>Oropharynx</dt><dd>Extends from the soft palate to the tip of the epiglottis; its most important structures are the tonsils. [[K5 s. 16–17]] The oropharyngeal isthmus, the passage from the mouth, is bounded at the sides by the palatoglossal arches, above by the palate and below by the dorsum of the tongue. [[K5 s. 16]]</dd>
<dt>Laryngopharynx</dt><dd>Passes from the tip of the epiglottis down to the lower border of the cricoid cartilage at C6. [[K5 s. 18]]</dd></dl>
<p><b>Tell the two isthmuses apart in the section.</b> Food passing back over the dorsum of the tongue crosses the oropharyngeal isthmus as it goes from the mouth into the oropharynx. [[K5 s. 16]] [[K5 s. 21]] If you look from the same point in the section behind the soft palate and upwards, you find the pharyngeal isthmus, which connects the oropharynx to the nasopharynx. [[K5 s. 15]]</p>
<h3>Three relations of the nasopharynx</h3>
<ul class="ozet"><li><b>Lateral wall.</b> The opening of the pharyngotympanic (Eustachian) tube lies 1 cm behind and just below the inferior nasal concha. [[K5 s. 15–16]] Going backwards, first comes the elevation formed by the tubal cartilage, then the small pharyngeal recess (fossa of Rosenmueller). [[K5 s. 16]]</li>
<li><b>Roof and posterior wall.</b> Lymphoid tissue covered by ciliated epithelium forms the nasopharyngeal tonsil (adenoid) here. [[K5 s. 16]] The adenoid, which has no distinct fibrous capsule, rests directly on the superior constrictor. [[K5 s. 16]] It atrophies from puberty and has almost completely disappeared by early adulthood. [[K5 s. 16]]</li>
<li><b>Posterosuperior relation.</b> The sphenoid sinus lies between the nasopharynx and the sella turcica, which houses the pituitary. [[K5 s. 16]] This sequence is the anatomical basis of the transnasal approach to the pituitary. [[K5 s. 16]]</li></ul></section>

<section class="wrap blk ders-sec" id="an01b-tonsil"><h2>The palatine tonsil and the surgical dissection plane</h2>
<p class="intro">Each palatine tonsil fills the triangle between its two pillars, and the base of the triangle joins the dorsum of the tongue. [[K5 s. 17]]</p>
<div class="viz"><div class="viz-head"><h3>What is seen between the anterior and posterior pillars?</h3></div><div data-viz="an01b_tonsil"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>On the free surface there are about 12–20 crypts and, in the upper part, an intratonsillar cleft. [[K5 s. 17]] The combination of stratified squamous epithelium with lymphoid tissue makes the tonsil recognisable under the microscope. [[K5 s. 17]] Lymphoid extensions may pass from the deep surface to the dorsum of the tongue, the soft palate and the pillars. [[K5 s. 17]]</p>
<p>Thickening of the pharyngeal aponeurosis forms a dense fibrous capsule on the deep surface. [[K5 s. 17]] Thanks to a thin layer of loose connective tissue separating the capsule from the superior constrictor, the tonsil can be removed whole when there is no inflammation. [[K5 s. 17]] Recurrent peritonsillar abscesses cause the capsule to adhere to the muscle and make sharp dissection necessary. [[K5 s. 17]]</p>
<dl class="an01b-liste"><dt>Arteries</dt><dd>The main source is the tonsillar branch of the facial artery. [[K5 s. 17]] It pierces the superior constrictor with two accompanying veins and enters at the lower pole. [[K5 s. 17]] Small branches from the lingual, ascending palatine, ascending pharyngeal and maxillary arteries also supply the tonsil. [[K5 s. 17–18]]</dd>
<dt>Veins and bleeding</dt><dd>Blood drains to the accompanying veins and to the paratonsillar vein. [[K5 s. 18]] The paratonsillar vein descends outside the capsule from the soft palate, pierces the wall and reaches the pharyngeal venous plexus. [[K5 s. 18]] It can be the source of venous bleeding that causes difficulty after surgery. [[K5 s. 18]] The book describes the internal carotid as lying 2.5 cm from the capsule, outside the danger area of tonsillectomy. [[K5 s. 18]]</dd>
<dt>Lymph</dt><dd>Drainage is to the upper deep cervical nodes, especially the jugulo-digastric (tonsillar) node, where the common facial vein joins the internal jugular vein. [[K5 s. 18]]</dd>
<dt>Sensation</dt><dd>The glossopharyngeal nerve contributes through the pharyngeal plexus. [[K5 s. 18]] The other two routes are the posterior palatine branch of the maxillary nerve and fine branches from the lingual branch of the mandibular nerve. [[K5 s. 18]] Because of this distribution, infiltration anaesthesia of the tonsil is more practicable than a nerve block. [[K5 s. 18]]</dd></dl>
<details class="an01b-okuma"><summary>How would you describe the tonsil bed in horizontal section?</summary>
<p>Working from the lumen outwards, point first to the free surface and lymphoid tissue of the tonsil, then to its capsule, the loose connective tissue and the superior constrictor. [[K5 s. 17]] The anterior and posterior pillars are the landmarks on the oral side of this section. [[K5 s. 17]]</p>
<p>When tracing the vessels, distinguish the facial artery with its tonsillar branch, the ascending palatine and ascending pharyngeal arteries, and the external and internal carotids. [[K5 s. 17]] After identifying the tonsillar branch that reaches the lower pole through the muscle, follow the course of the paratonsillar vein descending outside the capsule. [[K5 s. 17–18]]</p></details>
<p><b>Waldeyer's ring.</b> The palatine and pharyngeal tonsils, together with the lymphoid clusters behind the tongue and around the Eustachian opening, form an almost continuous ring around the entrance to the pharynx. [[K5 s. 18]]</p></section>

<section class="wrap blk ders-sec" id="an01b-piriform"><h2>The piriform fossae on either side of the laryngeal inlet</h2>
<p class="intro">The backward bulge of the larynx in the midline leaves a recess on each side in the laryngopharynx. [[K5 s. 18]]</p>
<div class="viz"><div class="viz-head"><h3>The laryngeal inlet and the lateral channels seen from behind</h3></div><div data-viz="an01b_piriform"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Follow the anterior relations of the laryngopharynx from above downwards. First comes the laryngeal inlet, bounded by the aryepiglottic folds, then the posterior surfaces of the arytenoids and, lowest, the cricoid. [[K5 s. 18]] Sharp objects such as fish bones tend to lodge in the piriform fossa. [[K5 s. 18]]</p>
<p>In the picture, find the central opening and the grooves on either side separately. As swallowed food approaches the central inlet, the epiglottis directs it into these grooves. [[K5 s. 22]] Where a fish bone is lodged, do not expect to see the nerve beneath when you look at the surface. K5 describes the course of the nerve beneath the mucosa. [[K5 s. 18]]</p>
<div class="note"><b>From surface to sensation.</b> The internal branch of the superior laryngeal nerve runs beneath the mucosa of the fossa. [[K5 s. 18]] The book describes how local anaesthetic applied to this surface on cotton held in Krause's forceps anaesthetises the larynx above the vocal cords. [[K5 s. 18]] This effect complements anaesthesia of the mouth for laryngoscopy. [[K5 s. 18]]</div></section>

<section class="wrap blk ders-sec" id="an01b-duvar"><h2>The pharyngeal wall and the constrictors</h2>
<p class="intro">The four layers of the pharyngeal wall can be followed from the lumen outwards. [[K5 s. 18–19]]</p>
<div class="viz"><div class="viz-head"><h3>Examine the wall from inside out</h3></div><div data-viz="an01b_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Attachments of the three constrictors</h3><p>On each side the constrictors arise from the skull, mandible, hyoid and larynx, wrap around the pharynx and reach the median raphe behind. [[K5 s. 19]]</p>
<p>The upper end of the raphe is attached to the pharyngeal tubercle on the basilar part of the occipital bone, and its lower end merges with the oesophageal wall. [[K5 s. 19–20]]</p>
<dl class="an01b-liste"><dt>Superior constrictor</dt><dd>Its origins are the lower part of the medial pterygoid plate, the pterygoid hamulus, the pterygomandibular raphe and the posterior end of the mylohyoid line on the inner surface of the mandible. [[K5 s. 20]] The Eustachian tube passes into the nasopharynx through the gap between the free upper border and the base of the skull. [[K5 s. 20]]</dd>
<dt>Middle constrictor</dt><dd>Fans out from the lesser horn of the hyoid, the upper border of its greater horn and the lowest part of the stylohyoid ligament. [[K5 s. 20]]</dd>
<dt>Inferior constrictor</dt><dd>The thickest of the three. [[K5 s. 20]] Its origins are the side of the cricoid, the tendinous arch that spans cricothyroid, and the oblique line of the thyroid lamina. [[K5 s. 20]] Above, the oblique thyropharyngeal fibres from the thyroid propel the bolus, while below, the transverse cricopharyngeal fibres from the cricoid act as a sphincter. [[K5 s. 20]]</dd>
<dt>Motor nerves</dt><dd>K5 states that fibres of the accessory nerve supplying the constrictors reach the pharyngeal plexus in the pharyngeal branch of the vagus. [[K5 s. 20]] The inferior constrictor also receives fine branches from the external branch of the superior laryngeal nerve and from the recurrent laryngeal branch of the vagus. [[K5 s. 20]]</dd></dl>
<details class="an01b-okuma"><summary>Which structures would you look for together with the muscles in a dissection?</summary>
<p>With the posterior wall removed, the uvula, the tip of the hyoid, the superior and inferior horns of the thyroid cartilage, the piriform fossa and the inferior constrictor can be picked out from inside. [[K5 s. 16]] On the side where the palatal muscles are exposed, levator and tensor veli palatini and the tip of the hamulus are seen. [[K5 s. 16]] Stylopharyngeus, salpingopharyngeus and palatopharyngeus can be followed in the same view. [[K5 s. 16]]</p>
<p>In the external view of the constrictors, the lateral pterygoid plate, the pterygomandibular ligament, buccinator and mylohyoid help to identify the upper region. [[K5 s. 19]] The lower landmarks are the thyrohyoid membrane, cricothyroid muscle and oesophagus. [[K5 s. 19]] When describing the pterygoid origin of the superior constrictor, specify the lower part of the medial plate. [[K5 s. 20]]</p></details>
<div class="cols"><div class="card"><h3>Killian's dehiscence</h3><p>It is thought that when the propulsive part contracts forcefully, spasm of cricopharyngeus contributes to the formation of a pharyngeal pouch. [[K5 s. 20]] The pouch emerges backwards, at first in the midline, through the weak area where the two muscle parts meet. [[K5 s. 20]] As it enlarges it lies against the spine and usually deviates to the left, which is more open. [[K5 s. 20]]</p></div>
<div class="card"><h3>Ludwig's angina</h3><p>Oedema spreading downwards from an infection of the mouth, tonsil or teeth is limited by the pharyngeal fascia. [[K5 s. 19]] Swelling in the pharynx and larynx can cause dysphagia. [[K5 s. 19]] If the condition is not recognised and the deep pharyngeal tissues are not drained surgically, laryngeal obstruction can develop rapidly. [[K5 s. 19]] Similar problems can occur after surgery of the floor of the mouth, and the suitability of tracheostomy should be assessed. [[K5 s. 19]]</p></div></div></section>

<section class="wrap blk ders-sec" id="an01b-yutma"><h2>Which path does the bolus follow during swallowing?</h2>
<p class="intro">Swallowing starts voluntarily and continues reflexly once the pharynx is stimulated. [[K5 s. 21]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the bolus from the mouth to the oesophagus</h3></div><div data-viz="an01b_yutma"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Swallowing both carries food and clears the respiratory tract of mucus that carries dust and bacteria. [[K5 s. 21]] The swallowing centre in the medulla lies close to the vagal nucleus and the respiratory centres and coordinates the reflexes. [[K5 s. 21]] When pharyngeal sensation is abolished by anaesthesia, normal swallowing cannot take place. [[K5 s. 21]]</p>
<p>For food to reach the pharynx it must first be chewed and lubricated with saliva. [[K5 s. 21]] The difficulty of swallowing a tablet with a dry throat shows the importance of lubrication. [[K5 s. 21]] While the floor-of-mouth muscles support the tongue, the tongue presses against the palate and pushes the bolus backwards through the oropharyngeal isthmus. [[K5 s. 21]]</p>
<h3>Three closures that prevent regurgitation</h3>
<dl class="an01b-liste"><dt>Nasal route</dt><dd>Contraction of the superior constrictor produces Passavant's ridge on the posterior wall. [[K5 s. 21]] The rising soft palate rests against this ridge, and at the same time tensor veli palatini opens the Eustachian orifice. [[K5 s. 21]] The pressure on the two sides of the eardrum is thus equalised. [[K5 s. 21]]</dd>
<dt>Oral route</dt><dd>When the two palatoglossus muscles contract, the anterior pillars approach each other, and the dorsum of the tongue fills the remaining gap and closes the oropharyngeal isthmus. [[K5 s. 21]]</dd>
<dt>Laryngeal inlet and below</dt><dd>The aryepiglottic and oblique interarytenoid muscles bring together the folds at the inlet. [[K5 s. 21]] The thyroepiglottic muscles pull the walls of the vestibule together. [[K5 s. 21]] The lateral cricoarytenoid and transverse interarytenoid muscles close the vocal cords. [[K5 s. 21]]</dd></dl>
<p>Thyrohyoid, stylohyoid, stylopharyngeus, digastric and mylohyoid pull the larynx upwards and forwards towards the root of the tongue, which extends backwards. [[K5 s. 22]] When the larynx rises and its inlet closes, respiration is reflexly suppressed. [[K5 s. 22]]</p>
<p>When the front of the bolus touches the epiglottis, the epiglottis tips back towards the posterior wall and momentarily halts progress. [[K5 s. 22]] The rising larynx drags the epiglottis forwards and makes it upright, and the bolus divides into the piriform fossae on either side of the inlet. [[K5 s. 22]] Some fluid may leak into the vestibule, often reaching the false cords and rarely passing lower. [[K5 s. 22]]</p>
<p>After the main bolus has passed, the epiglottis tips back and covers the inlet. [[K5 s. 22]] According to the book, this last movement may prevent food residue from collecting at the inlet as the airway reopens. [[K5 s. 22]]</p>
<p><b>Transport in the oesophagus.</b> When cricopharyngeus relaxes, the bolus passes the pharyngo-oesophageal junction. [[K5 s. 22]] With the first thrust of the tongue, fluid can advance quickly and passively, while semi-solid and solid foods are carried by peristalsis. [[K5 s. 22]] Transit takes about 15 seconds and the cardia relaxes just before the wave arrives. [[K5 s. 22]]</p>
<p>The contribution of gravity is small. [[K5 s. 22]] Transit speeds are similar when lying down and when upright. [[K5 s. 22]] Swallowing is quite easy even when standing on one's head, in which case transit is necessarily an active muscular process. [[K5 s. 22]]</p></section>

<section class="wrap blk ders-sec" id="an01b-hava"><h2>The pharyngeal airway in anaesthesia</h2>
<p class="intro">When explaining obstruction after induction in a supine patient, assess the position of the soft palate as well as that of the tongue. [[K5 s. 22–23]]</p>
<div class="viz"><div class="viz-head"><h3>Which structure is blocking airflow?</h3></div><div data-viz="an01b_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The classical explanation is that relaxation of the jaw muscles lets the tongue fall back and block the oropharynx. [[K5 s. 22]] An oropharyngeal airway can reduce this obstruction. [[K5 s. 22]] Radiographs at induction have shown that the soft palate lying against the mucosa of the posterior nasopharynx is a more important cause. [[K5 s. 22]]</p>
<p>Relieving either the oral or the nasal obstruction allows airflow. [[K5 s. 22]]</p>
<details class="an01b-okuma"><summary>How would you distinguish obstruction from aspiration in a clinical example?</summary>
<p>In a patient who snores during induction, first ask by which route air can reach the pharynx from the mouth and nose. [[K5 s. 22]]</p>
<p>When fluid escapes into the trachea after swallowing, on the other hand, assess whether the larynx rises, its inlet closes and the protective reflex is intact. [[K5 s. 21–22]] A brief suppression of respiration while the larynx rises is part of normal swallowing. [[K5 s. 22]]</p></details>
<p><b>Laryngeal mask (LMA).</b> In general anaesthesia it removes the need to pull the tongue forward manually to overcome posterior pharyngeal obstruction. [[K5 s. 23]]</p>
<div class="note"><b>Two mechanisms that explain aspiration.</b> A Bjork-type tracheostomy with an anterior flap can fix the trachea, limit the rise of the larynx and allow swallowed fluid to escape into the trachea. [[K5 s. 21]] Pharyngeal local anaesthesia or surgery of the pharyngeal muscles abolishes the protective reflex. [[K5 s. 21]] Opioids, anaesthesia and traumatic brain injury suppress the central component of the reflex. [[K5 s. 21]] Under these conditions foreign material can be aspirated, especially in a patient lying supine or with the head raised. [[K5 s. 21]]</div></section>

<section class="wrap blk ders-sec" id="an01b-p1"><h2>Part I · Multiple true–false</h2><p>Answer each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="an01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01b-3"></div></div></section>

<section class="wrap blk ders-sec" id="an01b-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient who has swallowed a fish bone has a foreign body visible in the piriform fossa. Describe the fossa. In which area does local anaesthetic applied here affect sensation? How does a bolus normally pass this level?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Show the laryngopharynx between the tip of the epiglottis and the lower border of the cricoid, and its transition to the oesophagus at C6. [[K5 s. 15]] [[K5 s. 18]]</li>
<li>The larynx bulges backwards in the midline, leaving a piriform fossa on each side where sharp objects can lodge. [[K5 s. 18]]</li>
<li>The internal branch of the superior laryngeal nerve runs beneath the mucosa, and surface anaesthesia affects the area above the vocal cords. [[K5 s. 18]]</li>
<li>As the inlet folds, vestibular walls and vocal cords come together, the rising larynx comes to rest against the root of the tongue. [[K5 s. 21–22]]</li>
<li>The epiglottis directs the main bolus into the two fossae and covers the inlet after it has passed. [[K5 s. 22]]</li>
<li>With relaxation of cricopharyngeus the bolus passes into the oesophagus. [[K5 s. 22]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> In the posterior view mark the laryngeal inlet, the aryepiglottic folds and the two piriform fossae. Show with arrows the two routes into which the bolus divides. [[K5 s. 18]] [[K5 s. 22]]</div>
<div class="note plain"><b>Possible follow-up questions</b><ul><li>Restriction of which movement by a Bjork tracheostomy can impair swallowing?</li><li>Where can the nasal airway close at induction?</li><li>Which opening does the cuff of the laryngeal mask sit on?</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="an01b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The soft palate and the tip of the epiglottis distinguish the three pharyngeal regions, and the lower border of the cricoid marks the transition to the oesophagus. [[K5 s. 15–18]]</li>
<li>In the palatine tonsil the dissection plane lies between the capsule and the superior constrictor, and the paratonsillar vein passes outside the capsule. [[K5 s. 17–18]]</li>
<li>The two piriform fossae carry the bolus past the sides of the laryngeal inlet, and their submucosa contains the internal branch of the superior laryngeal nerve. [[K5 s. 18]] [[K5 s. 22]]</li>
<li>The weak area between the propulsive and sphincteric parts of the inferior constrictor is the site of origin of the pharyngeal pouch. [[K5 s. 20]]</li>
<li>During swallowing, laryngeal closure at three levels is accompanied by elevation of the larynx and brief suppression of respiration. [[K5 s. 21–22]]</li>
<li>At induction the tongue can block the oral route and the soft palate the nasal route. [[K5 s. 22]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/01a">← Mouth, palate and nose</a><a href="#/dersler/anatomi/01c">Next: Larynx →</a></nav></section>`,
  };
})();
