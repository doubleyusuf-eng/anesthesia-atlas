VERI.sorular = VERI.sorular || {};
VERI.sorular['an01c-1'] = {
  no: 1, kok: 'The framework and cavity of the larynx', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 25–29]]',
  onermeler: [
    { t: 'The broad lamina of the cricoid lies anteriorly.', d: false, n: 'The broad lamina is behind and the narrow arch is in front. [[K5 s. 25]]' },
    { t: 'The corniculate cartilage sits on the apex of the arytenoid.', d: true, n: 'The small nodule on the apex of the arytenoid is the corniculate cartilage. [[K5 s. 26]]' },
    { t: 'The saccule of the larynx descends from the posterior end of the sinus.', d: false, n: 'The saccule extends upwards from the anterior part of the sinus. [[K5 s. 29]]' },
    { t: 'The lower edge of the quadrangular membrane forms the vestibular ligament.', d: true, n: 'This thickened edge supports the false vocal cord. [[K5 s. 29]]' },
    { t: 'The cricotracheal ligament connects the cricoid to the body of the hyoid.', d: false, n: 'Its lower attachment is the first tracheal ring. [[K5 s. 26]]' },
  ],
};
VERI.sorular['an01c-2'] = {
  no: 2, kok: 'Muscles in phonation and inspiration', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 35–37]]',
  onermeler: [
    { t: 'The posterior cricoarytenoid abducts the vocal cord.', d: true, n: 'This muscle rotates the arytenoid outwards and opens the glottis. [[K5 s. 35]]' },
    { t: 'When the cricothyroid contracts, the anteroposterior diameter of the glottis shortens.', d: false, n: 'As the cricoid lamina tilts backwards, the anteroposterior diameter lengthens and the cord is tensed. [[K5 s. 35]]' },
    { t: 'The interarytenoid muscle helps to close the posterior part of the glottis.', d: true, n: 'The muscle joining the two arytenoids acts especially on the posterior opening. [[K5 s. 35]]' },
    { t: 'The thyroarytenoid draws the arytenoid forwards and relaxes the cord.', d: true, n: 'As the arytenoid moves forwards, the cord between it and the thyroid cartilage shortens. [[K5 s. 35]]' },
    { t: 'The motor nerve of the cricothyroid is the recurrent laryngeal nerve.', d: false, n: 'The external branch of the superior laryngeal nerve supplies the cricothyroid. [[K5 s. 37]]' },
  ],
};
VERI.sorular['an01c-3'] = {
  no: 3, kok: 'Thyroid surgery and laryngoscopy', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 37–41]]',
  onermeler: [
    { t: 'The left recurrent laryngeal nerve loops under the right subclavian artery.', d: false, n: 'The left nerve loops under the arch of the aorta. [[K5 s. 37]]' },
    { t: 'The internal laryngeal nerve runs just beneath the mucosa of the piriform fossa.', d: true, n: 'The superficial position of the nerve explains why a topical anaesthetic can block it here. [[K5 s. 37]]' },
    { t: 'In unilateral recurrent palsy the immobile cord lies lower than the opposite cord.', d: true, n: 'The cord pulled down by the paralysed muscles lies close to the midline. [[K5 s. 38]]' },
    { t: 'Bilateral recurrent palsy can cause inspiratory stridor.', d: true, n: 'On inspiration the two cords move towards each other and obstruct airflow. [[K5 s. 38]]' },
    { t: 'In a Cormack–Lehane grade 3 view only the epiglottis is seen.', d: true, n: 'At this grade the epiglottis is seen but the glottis cannot be identified. [[K5 s. 41]]' },
  ],
};

const AN01C_NAV = [
  ['iskelet', 'Cartilages'], ['bosluk', 'Ligaments and cavity'], ['erisim', 'Surgical airway'],
  ['kas', 'Muscles'], ['damar', 'Vessels and lymphatics'], ['sinir', 'Nerves and palsy'],
  ['gorunum', 'Laryngoscopy'], ['derece', 'Grades of view'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
SAYFALAR['dersler/anatomi/01c'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 1 · Lesson 01c', baslik: 'Larynx',
  lede: 'The larynx evolved as a valve that protects the airway during swallowing. [[K5 s. 24]] Speech is a function that this mobile cartilaginous skeleton acquired later in evolution. [[K5 s. 24]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AN01C_NAV.map(([id, ad]) => `<button type="button" data-scroll="an01c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an01c-iskelet">
<h2>The palpable laryngeal skeleton</h2>
<p class="intro">When you palpate the larynx at the front of the neck, you follow the cartilages opposite C4–C6. [[K5 s. 24]]</p>
<div class="viz"><div data-viz="an01c_iskelet"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Behind, the laryngopharynx separates the larynx from the vertebral column. [[K5 s. 24]] In front, the investing layer of deep fascia covers the midline and the thin strap muscles cover the sides. [[K5 s. 24]] Ligaments hold the cartilages together, and muscles produce movement at the joints. [[K5 s. 24]]</p>
<p>When reading the surface landmarks together, note that the hyoid is shown at C3 and the thyroid notch around C4. [[K5 s. 25]] In the figure, the carotid bifurcation lies between the levels of the hyoid and the thyroid notch, and the thyroid isthmus lies below the cricoid. [[K5 s. 25]] The cricoid and the cricotracheal ligament lie opposite C6. [[K5 s. 25]] The corresponding level shown below for the suprasternal notch is T2/3. [[K5 s. 25]]</p>
<h3>Three single cartilages</h3>
<ul class="an01c-iliskiler">
<li><b>Thyroid.</b> The two laminae that give the shield its shape join anteriorly in the lower part, leaving a notch between them above. [[K5 s. 24]] The laryngeal prominence (Adam's apple) at the junction is obvious in men. [[K5 s. 24]] In women this prominence is not obvious. [[K5 s. 24]] The posterior border of each lamina ends in a superior and an inferior horn. [[K5 s. 25]] The round articular facet on the medial surface of the inferior horn faces the cricoid. [[K5 s. 25]]</li>
<li><b>Cricoid.</b> The quadrangular lamina behind forms the broad part of the signet ring, and the arch in front forms the narrow part. [[K5 s. 25]] On each side of the lamina there is a facet for the inferior horn of the thyroid and, higher up, a second facet for the arytenoid. [[K5 s. 25]]</li>
<li><b>Epiglottis.</b> The narrow lower end of the leaf-shaped cartilage is attached to the back of the thyroid by the thyroepiglottic ligament. [[K5 s. 25]] The free upper end projects upwards and backwards behind the hyoid and the base of the tongue and overhangs the inlet. [[K5 s. 25]] Its posterior surface is free, and the epiglottic tubercle projects from its lower part. [[K5 s. 25]]</li>
</ul>
<h3>Three pairs of cartilages</h3>
<ul class="an01c-iliskiler">
<li><b>Arytenoid.</b> A three-sided pyramid sits on each of the two upper lateral corners of the cricoid lamina. [[K5 s. 25]] The posterior and lateral cricoarytenoids attach to the muscular process at the side, and the posterior end of the vocal ligament attaches to the vocal process in front. [[K5 s. 25]]</li>
<li><b>Corniculate.</b> Find the small nodule on the apex of the arytenoid. [[K5 s. 26]]</li>
<li><b>Cuneiform.</b> This slender piece of cartilage lies in the edge of the aryepiglottic fold. [[K5 s. 26]]</li>
</ul>
<p>The mucosa covering the free anterosuperior surface of the epiglottis passes to the tongue in the midline and to the wall of the oropharynx at the sides, forming the median and lateral glossoepiglottic folds. [[K5 s. 25]] Sharp objects such as fish bones can lodge in the valleculae on either side of the median fold. [[K5 s. 25]] The hyoepiglottic ligament attaches the lower part of the anterior surface to the back of the body of the hyoid. [[K5 s. 25]]</p>
<p>In the neonate, the deep groove at the free end of the long, floppy epiglottis gives it a V shape at laryngoscopy in some infants. [[K5 s. 25–26]] This shape, which resembles the epiglottis of aquatic mammals, is well suited to protecting the nasotracheal airway during suckling. [[K5 s. 26]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-bosluk">
<h2>A sinus between two folds</h2>
<p class="intro">On the lateral wall of the laryngeal cavity, the sinus opens as a narrow cleft between the vestibular fold above and the vocal fold below. [[K5 s. 29]]</p>
<div class="viz"><div data-viz="an01c_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The vocal ligament is attached in front to the midpoint of the laryngeal prominence of the thyroid cartilage and behind to the vocal process of the arytenoid. [[K5 s. 29]] The anterior thickened part of the cricovocal membrane forms the cricothyroid ligament, which joins the thyroid and cricoid in the midline. [[K5 s. 29]]</p>
<h3>Follow the external connections from above downwards</h3>
<ul class="an01c-iliskiler">
<li><b>Hyoid–thyroid.</b> The thyrohyoid membrane runs from the upper border of the thyroid to the hyoid bone. [[K5 s. 26]] The dense anterior fibres form the median thyrohyoid ligament, and the thick posterior border forms the lateral ligament between the tips of the greater horn of the hyoid and the superior horn of the thyroid. [[K5 s. 26]] The superior laryngeal vessels and the internal branch of the superior laryngeal nerve pass through the membrane. [[K5 s. 26]]</li>
<li><b>Thyroid–cricoid.</b> The central cricothyroid ligament can be found on the surface and gives access for intratracheal injection or emergency laryngotomy. [[K5 s. 26]]</li>
<li><b>Cricoid–trachea.</b> The cricotracheal ligament extends to the first tracheal ring. [[K5 s. 26]]</li>
</ul>
<p>The hyoepiglottic ligament is also counted among the extrinsic ligaments. [[K5 s. 29]] The cricoarytenoid and cricothyroid joints are small synovial joints, and their capsules are among the intrinsic ligaments. [[K5 s. 29]]</p>
<h3>Which epithelium covers the surface?</h3>
<p>Most of the mucosa has ciliated columnar epithelium with scattered mucus-secreting goblet cells. [[K5 s. 42]] On the true vocal cords and on the inlet surfaces that are continuous with the alimentary tract, the epithelium is stratified squamous. [[K5 s. 42]] At the inlet, follow this change on the anterior surface of the epiglottis, the upper part of its posterior surface and the upper part of the aryepiglottic folds. [[K5 s. 42]]</p>
<p>The epiglottis in particular has many mucous glands, and when the mucosa is lifted off, the pits that the glands leave in the cartilage can be seen. [[K5 s. 42]] The true vocal cord has no glands, and its epithelium is firmly attached to the vocal ligament. [[K5 s. 42]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-erisim">
<h2>Two separate levels of access at the front of the neck</h2>
<p class="intro">Cricothyroid access uses the soft interval between the thyroid and the cricoid, whereas tracheostomy uses the tracheal rings below the cricoid. [[K5 s. 29–33]]</p>
<div class="viz"><div data-viz="an01c_erisim"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In evolving or acute supraglottic obstruction, the time and surgical skill that standard tracheostomy requires become important. [[K5 s. 29]] In the fourth National Audit Project of the Royal College of Anaesthetists in the UK, up to 60% of attempts at cannula cricothyrotomy failed, whereas an emergency surgical airway was achieved in almost every case. [[K5 s. 29]] In this context the book recommends that anaesthetists and intensive care specialists receive training in dilatational tracheostomy. [[K5 s. 29]]</p>
<h3>Cricothyroid space</h3>
<p>In K5's description the patient is supine with the neck in the neutral position, or extended if there is no cervical injury. [[K5 s. 29]] Depending on the situation and urgency, local anaesthetic may be given under the skin. [[K5 s. 29]]</p>
<ul class="an01c-iliskiler">
<li><b>Surgical opening.</b> With the larynx stabilised, a 1–2 cm horizontal skin incision is made over the ligament, followed by a small incision in the ligament. [[K5 s. 29–30]] In K5's description the handle of the scalpel is rotated to widen the opening. [[K5 s. 30]] For the tube, the options are a tracheal tube or a tracheostomy tube. [[K5 s. 30]] K5 describes open cricothyrotomy as a relatively easy procedure and, because the ligament is relatively avascular, theoretically expects little bleeding. [[K5 s. 30]]</li>
<li><b>Minitracheostomy.</b> This potentially less traumatic approach uses the same patient position and often a 1 cm vertical skin incision. [[K5 s. 30]] A wire passed through the needle guides the introducer, and in some sets the introducer itself passes through the membrane. [[K5 s. 30]] A 4.0 mm tube is advanced over the introducer. [[K5 s. 30]]</li>
<li><b>Purpose.</b> The book lists aspiration of retained sputum, oxygen delivery and emergency access in upper airway obstruction as uses of the small tube. [[K5 s. 30]] In the period K5 describes, the use of minitracheostomy for ventilation had been abandoned in the UK. [[K5 s. 30]]</li>
</ul>
<h3>The midline in open tracheostomy</h3>
<p>A sandbag placed between the shoulders brings the head into full extension, and keeping the chin and the sternal notch in line prevents the head from deviating to one side. [[K5 s. 30]] Staying in the midline keeps you away from the large vessels of the neck. [[K5 s. 31]]</p>
<ol>
<li><b>Skin and fascia.</b> For cosmetic reasons a short transverse incision midway between the cricoid and the suprasternal notch is preferred. [[K5 s. 30–31]] K5 notes that in an emergency, a practitioner with limited experience may find a vertical incision from the lower border of the thyroid cartilage to just above the notch safer. [[K5 s. 31]]</li>
<li><b>Strap muscles.</b> The investing fascia is opened vertically, and the pretracheal muscles are separated in the midline and held to the sides with retractors. [[K5 s. 31]] Seeing the first ring and palpating the rings confirms the position of the trachea. [[K5 s. 31–32]]</li>
<li><b>Thyroid isthmus.</b> To see the upper rings, the isthmus can usually be displaced downwards. [[K5 s. 32]] If this is not possible, it is lifted by blunt dissection and divided vertically between two artery forceps. [[K5 s. 32]]</li>
<li><b>Trachea.</b> The widest tube that fits the small vertical opening without force is inserted. [[K5 s. 32]] After suction through the tube, the skin is closed loosely with two or three sutures. [[K5 s. 32]]</li>
</ol>
<h3>The ring interspace in percutaneous tracheostomy</h3>
<p>K5 reports that many intensive care units have adopted the percutaneous method for long-term airway management. [[K5 s. 32–33]] A trained intensivist can perform the procedure on the unit. [[K5 s. 32]] The book reports fewer complications in both the early and the late period. [[K5 s. 32]] Usually only a small scar remains, and the cosmetic result is satisfactory. [[K5 s. 32–33]] An open tracheostomy by an ENT surgeon is used especially in patients with difficult anatomy and in those at risk of vessel or thyroid injury. [[K5 s. 33]]</p>
<p>With the patient supine and the neck extended, the rings are palpated just below the cricoid, and entry is most often between the first and second rings. [[K5 s. 33]] If necessary, a local anaesthetic containing a low concentration of adrenaline can be used. [[K5 s. 33]] After a one-centimetre skin incision, a needle on a syringe is passed between the rings, and aspiration of air confirms its position in the lumen. [[K5 s. 33]]</p>
<p>Under bronchoscopic guidance, the Seldinger wire advanced through the needle is left in place and the needle is withdrawn. [[K5 s. 32–33]] A series of bougies or a balloon, passed over the wire, widen the opening enough for the tube to pass. [[K5 s. 31–33]] Adequate ventilation and oxygenation must be maintained throughout the procedure. [[K5 s. 33]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-kas">
<h2>Opening the glottis, closing it and tensing the cord</h2>
<p class="intro">The intrinsic muscles separate the cords on inspiration, close the cords and the inlet during swallowing, and change cord tension during speech. [[K5 s. 33–35]]</p>
<div class="viz"><div data-viz="an01c_hareket"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>How does the attachment of an intrinsic muscle explain its action?</h3>
<ul class="an01c-iliskiler">
<li><b>Posterior cricoarytenoid.</b> It runs from the back of the cricoid lamina to the back of the muscular process of the arytenoid. [[K5 s. 35]] Its pull, rotating the arytenoid outwards, abducts the cord, and this is the only muscle that opens the glottis. [[K5 s. 35]]</li>
<li><b>Lateral cricoarytenoid.</b> It runs from the upper border of the cricoid arch to the lateral surface of the arytenoid. [[K5 s. 35]] Medial rotation brings the cord towards the midline and the glottis closes. [[K5 s. 35]]</li>
<li><b>Interarytenoid.</b> This unpaired muscle runs between the two arytenoids and acts mainly to close the posterior part of the glottis. [[K5 s. 35]] Oblique fibres accompany the transverse fibres, pass upwards and outwards and continue as the aryepiglottic muscle. [[K5 s. 35]] This muscle forms a relatively weak sphincter at the inlet, within the fold of the same name. [[K5 s. 35]]</li>
<li><b>Thyroarytenoid.</b> It is attached from behind the junction of the thyroid laminae to the anterolateral surface of the arytenoid, from the tip of the vocal process to the muscular process. [[K5 s. 35]] When it draws the arytenoid forwards, the cord shortens and relaxes. [[K5 s. 35]] Some of its fibres reach the edge of the epiglottis along the aryepiglottic fold and, as the thyroepiglottic muscle, take part in closing the inlet. [[K5 s. 35]]</li>
<li><b>Vocalis.</b> The fibres in the depth of the thyroarytenoid that attach to the vocal fold may contribute to fine adjustment of cord tension. [[K5 s. 35]]</li>
<li><b>Cricothyroid.</b> This is the only intrinsic muscle outside the cartilaginous framework. [[K5 s. 35]] It runs upwards and backwards from the anterolateral surface of the arch to the lower border of the thyroid lamina and the front of the inferior horn. [[K5 s. 35]] As the anterior arch approaches the thyroid, the lamina behind and the arytenoid on it tilt backwards. [[K5 s. 35]] The anteroposterior diameter of the glottis lengthens and the cord is tensed, and only the cricothyroid does this tensing. [[K5 s. 35]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Function</th><th scope="col">Muscles</th></tr></thead><tbody>
<tr><th scope="row">Abductor</th><td>Posterior cricoarytenoid. [[K5 s. 35]]</td></tr>
<tr><th scope="row">Adductor</th><td>Lateral cricoarytenoid and interarytenoid. [[K5 s. 35]]</td></tr>
<tr><th scope="row">Vestibular sphincter</th><td>Aryepiglottic and thyroepiglottic. [[K5 s. 35]]</td></tr>
<tr><th scope="row">Cord tension</th><td>Cricothyroid tenses, thyroarytenoid relaxes, vocalis fine-tunes. [[K5 s. 35]]</td></tr>
</tbody></table></div>
<p>On posterior dissection, beneath the epiglottis one sees the aryepiglottic muscle, and lower down the oblique and transverse interarytenoid fibres and the posterior cricoarytenoid. [[K5 s. 34]] The neighbouring landmark below this view is the tendon of origin of the longitudinal fibres of the oesophagus. [[K5 s. 34]] On the lateral view, the relative positions of the thyroepiglottic, thyroarytenoid and lateral cricoarytenoid muscles can be identified. [[K5 s. 34]]</p>
<h3>Attachments that move the larynx as a whole</h3>
<p>The extrinsic muscles connect the larynx to surrounding structures, and some fibres of stylopharyngeus and palatopharyngeus also extend forwards to attach to the posterior border of the thyroid. [[K5 s. 33]] Use the oblique line on the outside of the thyroid lamina as the common landmark for three attachments. [[K5 s. 33]]</p>
<ul class="an01c-iliskiler">
<li><b>Sternothyroid.</b> It joins the back of the manubrium to the oblique line and pulls the larynx down; its motor nerve is the ansa hypoglossi. [[K5 s. 33]]</li>
<li><b>Thyrohyoid.</b> It rises from the oblique line to the lower border of the greater horn of the hyoid and lifts the larynx; the hypoglossal nerve carries its motor C1 fibres. [[K5 s. 33]]</li>
<li><b>Inferior constrictor.</b> Its origins are the oblique line, the tendinous arch over the cricothyroid and the side of the pharynx, and its function is to constrict the pharynx. [[K5 s. 33]]</li>
</ul>
<p>Firm muscular and ligamentous attachments to the hyoid allow indirect movement. [[K5 s. 33]] Mylohyoid, stylohyoid and geniohyoid help elevation, and sternohyoid and omohyoid help depression. [[K5 s. 33]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-damar">
<h2>Vascular and lymphatic pathways above and below the vocal cords</h2>
<p class="intro">The superior and inferior laryngeal vessels accompany the superior and recurrent laryngeal nerves respectively, and the vocal cords mark the boundary of lymphatic drainage. [[K5 s. 36]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Source of lymph</th><th scope="col">Route and destination</th></tr></thead><tbody>
<tr><th scope="row">Above the vocal cords</th><td>Along the superior laryngeal vein to the upper deep cervical nodes. [[K5 s. 36]]</td></tr>
<tr><th scope="row">Below the vocal cords</th><td>Along the inferior laryngeal vein to the lower deep cervical chain. [[K5 s. 36]]</td></tr>
<tr><th scope="row">Anterior part of the lower larynx</th><td>Also to the prelaryngeal and pretracheal nodes. [[K5 s. 36]]</td></tr>
</tbody></table></div>
<div class="viz"><div data-viz="an01c_dolasim"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="an01c-iliskiler">
<li><b>Upper arterial route.</b> The superior laryngeal artery arises from the superior thyroid artery, the first branch of the external carotid. [[K5 s. 36]] It pierces the thyrohyoid membrane with the internal branch of the superior laryngeal nerve and supplies the inside of the larynx. [[K5 s. 36]]</li>
<li><b>Lower arterial route.</b> The first part of the subclavian artery gives the thyrocervical trunk, the trunk gives the inferior thyroid artery, and this in turn gives the inferior laryngeal artery. [[K5 s. 36]] The neighbour of the inferior laryngeal artery at its entry to the larynx is the recurrent laryngeal nerve. [[K5 s. 36]]</li>
<li><b>Venous return.</b> The superior laryngeal vein drains to the superior thyroid vein and the inferior laryngeal vein to the inferior thyroid vein. [[K5 s. 36]]</li>
</ul>
<p>The true vocal cords, which adhere firmly to the vocal membrane, have no lymphatic channels, so the boundary between the upper and lower drainage areas is sharp. [[K5 s. 36]] Supraglottic lymph passes along the superior laryngeal vein to the upper deep cervical nodes, and infraglottic lymph passes along the inferior laryngeal vein to the lower part of the deep cervical chain. [[K5 s. 36]] The anterior surface of the lower part also drains to the small prelaryngeal and pretracheal nodes. [[K5 s. 36]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-sinir">
<h2>From the course of the nerve to the vocal cord finding</h2>
<p class="intro">The superior and recurrent laryngeal branches of the vagus supply sensory territories divided at the level of the vocal cords, and the distinguishing muscle in the motor distribution is the cricothyroid. [[K5 s. 37]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Injury</th><th scope="col">Finding in the vocal cords and breathing</th></tr></thead><tbody>
<tr><th scope="row">External branch</th><td>Damage at the level of the upper pole vessels impairs the tensing of the cord by the cricothyroid. The opposite muscle may compensate for the hoarseness. [[K5 s. 37]]</td></tr>
<tr><th scope="row">One recurrent nerve</th><td>The immobile cord lies close to the midline and lower. The opposite cord may overcome the hoarseness by excessive adduction. [[K5 s. 38]]</td></tr>
<tr><th scope="row">Both recurrent nerves</th><td>Vocal power is lost completely. The cords, which come together on inspiration, cause valve-like obstruction, marked inspiratory stridor and severe dyspnoea. [[K5 s. 38]]</td></tr>
</tbody></table></div>
<div class="viz"><div data-viz="an01c_sinir"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>The two branches of the superior laryngeal nerve</h3>
<p>The superior laryngeal nerve divides into two after passing deep to the internal and external carotid arteries. [[K5 s. 37]] The large internal branch pierces the thyrohyoid membrane and carries sensation from the inside of the larynx as far as the vocal cords, and probably also carries motor fibres to the interarytenoid. [[K5 s. 37]] Because it passes just beneath the mucosa in the piriform fossa, it can be blocked here with topical local anaesthetic applied during laryngoscopy and bronchoscopy. [[K5 s. 37]]</p>
<p>The small external branch descends over the inferior constrictor, just deep to the superior thyroid artery and vein running to the upper pole of the thyroid. [[K5 s. 37]] Injury to it when the upper pole vessels are ligated impairs the tensing function that the cricothyroid provides alone; the book calls this muscle the "tuning fork of the larynx". [[K5 s. 37]] The voice becomes hoarse, but this finding is temporary because of the increased activity of the opposite cricothyroid. [[K5 s. 37]]</p>
<h3>Follow the recurrent laryngeal nerve on the right and the left</h3>
<ul class="an01c-iliskiler">
<li><b>Right.</b> The branch given off as the vagus crosses the subclavian artery loops under the artery and ascends in the tracheo-oesophageal groove. [[K5 s. 37]]</li>
<li><b>Left.</b> The branch given off as the vagus crosses the aortic arch loops under the arch and reaches the groove, then has the same relations in the neck as on the right. [[K5 s. 37]]</li>
<li><b>Target.</b> The recurrent nerve gives motor fibres to the intrinsic muscles other than the cricothyroid and sensory fibres to the mucosa below the vocal cords. [[K5 s. 37]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Branch</th><th scope="col">Motor</th><th scope="col">Sensory</th></tr></thead><tbody>
<tr><th scope="row">Internal branch</th><td>Probably interarytenoid. [[K5 s. 37]]</td><td>Inside of the larynx down to the vocal cords. [[K5 s. 37]]</td></tr>
<tr><th scope="row">External branch</th><td>Cricothyroid. [[K5 s. 37]]</td><td>—</td></tr>
<tr><th scope="row">Recurrent</th><td>Intrinsic muscles other than the cricothyroid. [[K5 s. 37]]</td><td>Mucosa below the vocal cords. [[K5 s. 37]]</td></tr>
</tbody></table></div>
<p>In the neck, the lateral lobe of the thyroid covers the nerve. [[K5 s. 37]] The inferior thyroid artery approaches the gland by passing medially behind the common carotid. [[K5 s. 37]] The nerve may lie in front of the artery, behind it or between its terminal branches. [[K5 s. 37–38]] On the right the three relations are equally likely, and on the left the nerve is more often behind the artery. [[K5 s. 37]] Because a diseased gland can displace the nerve, the risk of injury in thyroidectomy is especially important. [[K5 s. 37]]</p>
<h3>When do you consider causes outside the neck?</h3>
<p>In the neck, in addition to surgery, malignant and sometimes benign thyroid enlargement, lymph node enlargement and cervical trauma can affect the recurrent nerve. [[K5 s. 38]] On the left, additional relations within the thorax widen the possible causes. [[K5 s. 38]]</p>
<ul class="an01c-iliskiler">
<li><b>Mass.</b> Lung or oesophageal malignancy, malignant or inflammatory lymph nodes and an aneurysm of the aortic arch can affect the nerve. [[K5 s. 38]]</li>
<li><b>Heart and great vessels.</b> In mitral stenosis, a greatly enlarged left atrium can push the left pulmonary artery upwards, and the nerve can be trapped between the artery and the aortic arch. [[K5 s. 38]] Its position just deep to the ductus arteriosus as it loops under the arch explains why it is sometimes injured during ligation of a patent ductus. [[K5 s. 38]]</li>
<li><b>Frequency.</b> Left recurrent palsy is twice as common as right. [[K5 s. 38]] About 25% of recurrent palsies are idiopathic, and peripheral neuritis is a probable explanation. [[K5 s. 38]]</li>
</ul>
<h3>Voice and breathing after thyroidectomy</h3>
<p><b>In unilateral recurrent palsy</b> the immobile cord on the same side lies close to the midline and lower than the opposite cord, because the paralysed muscles pull the cord down. [[K5 s. 38]] Mild hoarseness is usually compensated by excessive adduction of the intact cord. [[K5 s. 38]] <b>In bilateral palsy</b> vocal power is lost entirely, and the cords flap together, especially on inspiration, causing valve-like obstruction, severe dyspnoea and marked inspiratory stridor. [[K5 s. 38]]</p>
<p><b>Other causes of obstruction.</b> Direct trauma to the tracheal cartilages, especially in thyroid cancer, can lead to tracheomalacia. [[K5 s. 38]] Bleeding deep to the investing fascia can also compress the trachea from outside. [[K5 s. 38]] If the cartilages are sound, it is very rare for a benign goitre to compress enough to prevent intubation, and the trachea flattens and widens with intubation. [[K5 s. 38]]</p>
<p>With bleeding into an intact gland, the more likely cause of obstruction is laryngeal oedema. [[K5 s. 39]] After thyroidectomy, because the fascial planes are disrupted, bleeding can narrow the airway through both tracheal compression and laryngeal oedema. [[K5 s. 39]] Some oedema of the false cords is often seen at laryngoscopy in the first 24 hours. [[K5 s. 39]] External trauma to the larynx during surgery and damage to venous and lymphatic drainage are possible explanations. [[K5 s. 39]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-gorunum">
<h2>Direction of view and the structures seen at laryngoscopy</h2>
<p class="intro">Start at the base of the tongue, identify the valleculae and the anterior surface of the epiglottis, then find the laryngeal inlet and, deep to it, the true vocal cords. [[K5 s. 39]]</p>
<div class="viz"><div data-viz="an01c_glottis"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In the model that K5 describes for direct laryngoscopy and passing a tube, neck flexion brings the axes of the oropharynx and larynx closer together while the axis of the mouth remains perpendicular to them. [[K5 s. 39]] When the head is fully extended at the atlanto-occipital joint, the mouth comes into the same line and the nose points forwards and upwards. [[K5 s. 39]] The book likens this posture to the head position of someone sniffing fresh air or reaching for a full glass of beer. [[K5 s. 39]]</p>
<ul class="an01c-iliskiler">
<li><b>Front of the inlet.</b> Find the prominent tubercle on the posterior surface of the epiglottis. [[K5 s. 39]]</li>
<li><b>Sides of the inlet.</b> The aryepiglottic folds pass from the side of the epiglottis backwards and medially. [[K5 s. 39]] The thin edge in front thickens behind, where it contains the cuneiform and corniculate cartilages. [[K5 s. 39]]</li>
<li><b>Glottis.</b> The pale, shiny cords extend from the common anterior end at the thyroid angle to the two vocal processes behind. [[K5 s. 39]] The rima glottidis between them forms a triangle with its apex pointing forwards, and the first two or three tracheal rings can be seen in its depth. [[K5 s. 39]]</li>
</ul>
<p>An underdeveloped mandible and a receding chin, especially if the distance between the angle of the jaw and the thyroid cartilage is also short, can make oral intubation difficult. [[K5 s. 40]] A bulky tongue hides the epiglottis beneath it, and placing the tip of the blade in the vallecula becomes difficult. [[K5 s. 40]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-derece">
<h2>Grading the laryngoscopic view</h2>
<div class="viz"><div data-viz="an01c_derece"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Cormack–Lehane</b> grades and records the view obtained at direct laryngoscopy and is the most widely used system today. [[K5 s. 41]] <b>Mallampati</b>, by contrast, predicts the likely difficulty of intubation beforehand from the structures seen when the person opens the mouth fully, and uses four classes. [[K5 s. 41–42]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-p1"><h2>Part I · True or false?</h2>
<p>Answer each statement separately, then open the explanation.</p>
<div data-viz="mtf" data-q="an01c-1"></div><div data-viz="mtf" data-q="an01c-2"></div><div data-viz="mtf" data-q="an01c-3"></div></section>
<section class="wrap blk ders-sec" id="an01c-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>After a thyroidectomy the patient develops hoarseness. How would you find the larynx at the front of the neck? Discuss which nerve was injured, on the basis of muscle function and the laryngoscopic appearance.</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li>In the midline, move down from the thyroid notch to the laryngeal prominence, then to the soft cricothyroid space below it and the hard anterior arch of the cricoid. [[K5 s. 24–26]]</li>
<li>If the external branch deep to the upper pole vessels is injured, the tensing function of the cricothyroid fails, and the voice may recover through compensation by the opposite muscle. [[K5 s. 35–37]]</li>
<li>The recurrent nerve shows a variable relation to the inferior thyroid artery deep to the lateral lobe of the thyroid. [[K5 s. 37]]</li>
<li>In unilateral recurrent palsy, the cord on the same side is immobile, close to the midline and lower than the opposite cord. [[K5 s. 38]]</li>
<li>In bilateral palsy, inspiratory stridor and severe dyspnoea are expected, and in postoperative obstruction bleeding, oedema and tracheomalacia should also be considered. [[K5 s. 38–39]]</li>
</ol>
<p class="note"><b>Draw.</b> From the front, mark the thyroid and the cricoid, with the cricothyroid ligament between them. [[K5 s. 25–26]] In a second drawing, looking from above, show the triangular opening on inspiration, the anterior commissure and the vocal processes behind. [[K5 s. 39]]</p>
<h3>Possible follow-up questions</h3><ul class="an01c-iliskiler"><li>Which branch does topical anaesthetic in the piriform fossa reach?</li><li>How do the intrathoracic relations of the left recurrent nerve change the causes of palsy?</li><li>Where does the only muscle that separates the vocal cords attach?</li><li>How do you record a laryngoscopy in which you see only the epiglottis?</li></ul>
</section>
<section class="wrap blk ders-sec" id="an01c-ozet"><h2>Summary</h2>
<ul class="ozet">
<li>The narrow anterior arch of the cricoid is a surgical surface landmark, and its broad posterior lamina carries the arytenoids. [[K5 s. 25–26]]</li>
<li>The false cord is supported by the vestibular ligament and the true cord by the vocal ligament, and the laryngeal sinus lies between them. [[K5 s. 29]]</li>
<li>On inspiration the only abductor is the posterior cricoarytenoid, and in phonation the muscle that tenses the cord is the cricothyroid. [[K5 s. 35]]</li>
<li>The level of the vocal cord corresponds to the boundary between the upper and lower territories for both sensory innervation and lymphatic drainage. [[K5 s. 36–37]]</li>
<li>The recurrent nerve loops under the subclavian artery on the right and under the aortic arch on the left. [[K5 s. 37]]</li>
<li>Bilateral recurrent palsy can cause glottic obstruction on inspiration. [[K5 s. 38]]</li>
</ul><div data-viz="tamam" data-modul="anatomi" data-bolum="01c"></div>
<nav class="ders-gec"><a href="#/dersler/anatomi/01b">← Pharynx and swallowing</a><a href="#/dersler/anatomi/01d">Next: Trachea, main bronchi, pleura and chest wall →</a></nav></section>`,
};
