VERI.sorular = VERI.sorular || {};
VERI.sorular['kl15b-1'] = {
  no: 1, kok: 'Target and effect in ophthalmic blocks', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1455–1459]]',
  onermeler: [
    {t:'In a peribulbar block the needle tip is placed inside the muscle cone.', d:false, n:'In a peribulbar block the needle stays outside the cone. [[K7 s. 1457]]'},
    {t:'If the blocked eye does not move when the head is turned, this is consistent with a successful retrobulbar block.', d:true, n:'Akinesia and anaesthesia are accompanied by loss of the oculocephalic reflex. [[K7 s. 1455]]'},
    {t:'The onset of a peribulbar block is faster than that of a retrobulbar block.', d:false, n:'A peribulbar block has a slower onset. [[K7 s. 1457]]'},
    {t:'With a sub-Tenon injection the local anaesthetic spreads into the sheaths of the extraocular muscles.', d:true, n:'Drug in the episcleral space surrounds the sclera and reaches the muscle sheaths. [[K7 s. 1458]]'},
    {t:'The aim of a facial nerve block is to abolish sensation of the globe.', d:false, n:'The aim is to prevent squeezing of the eyelids and to facilitate placement of the speculum. [[K7 s. 1459]]'}
  ]
};
VERI.sorular['kl15b-2'] = {
  no: 2, kok: 'Findings after the block and sedation', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1456–1460]]',
  onermeler: [
    {t:'A seizure may follow immediately after pressurised injection into the ophthalmic artery.', d:true, n:'Retrograde flow may carry local anaesthetic to the brain. [[K7 s. 1456]]'},
    {t:'Apnoea after a retrobulbar block can be explained by spread through the optic nerve sheath into the cerebrospinal fluid.', d:true, n:'The book gives this as a possible mechanism. [[K7 s. 1456–1457]]'},
    {t:'If hyaluronidase allergy is suspected, also assess for retrobulbar haemorrhage.', d:true, n:'Haemorrhage is one of the causes in the differential diagnosis. [[K7 s. 1457]]'},
    {t:'The deep sedation used while placing the block is also preferred throughout the operation.', d:false, n:'Light sedation is preferred during surgery because of the risks of apnoea, aspiration and unexpected movement. [[K7 s. 1459–1460]]'},
    {t:'Topical anaesthesia is more suitable for surgery that does not require akinesia.', d:true, n:'A surgeon who works with a fast and gentle technique gets the best result from this method. [[K7 s. 1459]]'}
  ]
};
VERI.sorular['kl15b-3'] = {
  no: 3, kok: 'Open globe injury and full stomach', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1460–1464]]',
  onermeler: [
    {t:'H₂ receptor antagonists raise the pH of acid already present in the stomach.', d:false, n:'They suppress new acid secretion but do not change the pH of the existing gastric contents. [[K7 s. 1462]]'},
    {t:'Pain and anxiety after trauma may delay gastric emptying.', d:true, n:'The interval between the last meal and the injury is therefore important. [[K7 s. 1460]]'},
    {t:'Propofol completely prevents the rise in intraocular pressure caused by laryngoscopy.', d:false, n:'Although propofol lowers intraocular pressure, the response to intubation may persist. [[K7 s. 1463]]'},
    {t:'Whichever muscle relaxant is chosen, wait until paralysis is deep enough to prevent coughing before intubation.', d:true, n:'Adequate relaxation reduces the risk of coughing on the tube. [[K7 s. 1463]]'},
    {t:'A patient with continuing aspiration risk is extubated awake once airway reflexes have returned.', d:true, n:'Spontaneous swallowing and coughing on the tube show that protective reflexes have returned. [[K7 s. 1464]]'}
  ]
};

const KL15B_NAV = [
  ['blok','Choice of block'], ['risk','Block complications'], ['tenon','Sub-Tenon and facial blocks'],
  ['topikal','Topical anaesthesia and sedation'], ['vaka','Open globe and full stomach'],
  ['induksiyon','From induction to emergence'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
// Son alan hem etkileşimli açıklama hem de bileşen yüklenmeden önceki okuma metnidir.
const KL15B_NOKTA = {
  goz: [
    [300,357,'Inferotemporal entry','For the first injection of a peribulbar block, the midpoint between the lateral limbus and the lateral canthus is located, and the needle enters through the conjunctiva with the lower lid retracted. [[K7 s. 1457]]'],
    [785,298,'Lacrimal caruncle','The caruncle at the medial canthus helps to define the entry site when a second peribulbar injection is needed for akinesia. [[K7 s. 1457–1458]]'],
    [738,320,'Plica semilunaris','The plica semilunaris of the conjunctiva and the lacrimal caruncle are shown separately on the book\'s map of entry sites. [[K7 s. 1458]]'],
    [815,310,'Medial peribulbar entry','The second peribulbar injection can be given medial to the caruncle: the path is parallel to the medial orbital wall, directed backwards and slightly cephalad. [[K7 s. 1457]]'],
    [670,366,'Inferonasal episcleral entry','In a sub-Tenon block, the two layers lifted together with forceps in this quadrant are the conjunctiva and Tenon\'s fascia. [[K7 s. 1458]]']
  ],
  orbita: [
    [480,315,'Inside the cone','The space inside the cone formed by the extraocular muscles, behind the globe, is the target of retrobulbar local anaesthetic injection. [[K7 s. 1454–1455]]'],
    [436,440,'Outside the cone','In the peribulbar technique the drug is deposited outside the cone, and akinesia of the eye can be achieved without the needle entering the cone. [[K7 s. 1457]]'],
    [653,272,'Optic nerve','Optic nerve injury can occur during retrobulbar entry, and injection into the nerve sheath may explain spread of local anaesthetic into the CSF. [[K7 s. 1456]]']
  ],
  kanul: [
    [520,640,'Conjunctiva and Tenon\'s fascia','After topical anaesthesia, the conjunctiva and Tenon\'s fascia are lifted together with forceps in the inferonasal quadrant. [[K7 s. 1458]]'],
    [580,598,'Inferonasal incision','A small incision is made with blunt-tipped scissors, and an episcleral path that follows the curve of the globe and passes beyond the equator is prepared. [[K7 s. 1458]]'],
    [720,678,'Curved, blunt cannula shaft','A special blunt cannula that follows the curvature of the globe is advanced beneath Tenon\'s fascia so that it passes beyond the equator. [[K7 s. 1458]]'],
    [895,880,'Cannula hub and syringe','While the eye is held steady with forceps, 3–4 mL of local anaesthetic is injected through the cannula. [[K7 s. 1458]]'],
    [450,240,'Eyelid speculum','A facial nerve block allows the eyelid speculum to be inserted. [[K7 s. 1459]]']
  ],
  fasiyal: [
    [343,390,'Van Lint block','This is the facial nerve block technique shown as (1) in Figure 36–3; the main complication is subcutaneous haemorrhage. [[K7 s. 1459]]'],
    [313,525,'Atkinson block','This is the facial nerve block technique shown as (2) in Figure 36–3; the main complication is subcutaneous haemorrhage. [[K7 s. 1459]]'],
    [616,543,'O\'Brien block','This is the facial nerve block technique shown as (3) in Figure 36–3; the main complication is subcutaneous haemorrhage. [[K7 s. 1459]]'],
    [607,686,'Nadbath block (not recommended)','The facial nerve is targeted as it exits the stylomastoid foramen below the external auditory canal; it lies close to the vagus and glossopharyngeal nerves, and the technique is not recommended because of vocal cord paralysis, laryngospasm and dysphagia. [[K7 s. 1459]]'],
    [455,508,'Branches of the facial nerve','A facial nerve block prevents the patient from squeezing the eyelids and allows the speculum to be inserted. [[K7 s. 1459]]']
  ]
};
const KL15B_DALLAR = {
  damla: [
    ['Instil','Topical anaesthesia','0.5% proxymetacaine','First application','In anterior chamber or glaucoma surgery, the book\'s example topical regimen starts with proxymetacaine drops. [[K7 s. 1459]] Proparacaine is another name for the same drug. [[K7 s. 1459]]'],
    ['Repeat','Same drop','Five-minute interval','Five applications in total','Five minutes is the interval between two instillations, and five applications is the total number including the first instillation. [[K7 s. 1459]]'],
    ['Apply the gel','Drop series complete','Lidocaine and 2% methylcellulose','Lower and upper conjunctival sacs','After the drops, apply the gel to both conjunctival sacs with a cotton-tipped applicator. [[K7 s. 1459]] In this formulation the 2% concentration refers to the methylcellulose component of the gel. [[K7 s. 1459]]']
  ],
  mide: [
    ['Reduce the volume','Metoclopramide','Gastric emptying is accelerated','Fluid volume falls','Metoclopramide, which speeds gastric emptying, also increases lower oesophageal sphincter tone and has an antiemetic effect; this is considered when preparing for the risk of aspiration. [[K7 s. 1462]]'],
    ['Suppress secretion','H₂ receptor antagonist','New acid secretion falls','pH of existing fluid unchanged','Suppressing acid secretion and reducing the acidity of the existing gastric contents before emergency repair are different goals: an H₂ receptor antagonist affects only new secretion. [[K7 s. 1462]]'],
    ['Neutralise the acid','Non-particulate antacid','Immediate effect','Gastric volume increases','The immediate effect of a non-particulate antacid is an advantage before emergency induction, but this benefit is short-lived and oral administration adds volume to the stomach. [[K7 s. 1462]]']
  ],
  yayilim: [
    ['Sudden seizure','Ophthalmic artery','Retrograde flow to the brain','Sudden convulsion','If the seizure starts at the same time as the injection, consider pressurised injection into the ophthalmic artery: retrograde flow of the drug to the brain explains this timing. [[K7 s. 1456]]'],
    ['Apnoea','Optic nerve sheath','Possible spread into the CSF','Ventilatory support','When apnoea develops, maintaining oxygenation with positive pressure ventilation rather than waiting for spontaneous recovery is aimed at preventing hypoxia, bradycardia and cardiac arrest. [[K7 s. 1457]]']
  ],
  sedasyon: [
    ['Block placement','Fear of the block or pain','Incremental propofol','Brief loss of consciousness','In a patient who is afraid of the block needle, propofol given in small increments can be used to provide brief loss of consciousness only while the block is placed. [[K7 s. 1460]]'],
    ['If an opioid is chosen','Analgesia during the block','Remifentanil or alfentanil','Consider an antiemetic','The opioid option during the block aims to provide brief, intense analgesia, and using an opioid requires assessing the need for an antiemetic. [[K7 s. 1460]]'],
    ['While surgery continues','Need for immobility','Light sedation','Small dose increments','Deep sedation during surgery may also trigger unexpected movement: the book recommends light sedation in small increments according to the patient\'s variable requirement. [[K7 s. 1459–1460]]']
  ],
  denge: [
    ['Regional block','Block with minimal sedation','Pressure on the open globe','General anaesthesia','The regional approach that would normally be considered to reduce the likelihood of aspiration is a problem here: a retrobulbar injection may cause more of the ocular contents to be extruded through the wound. [[K7 s. 1461]]'],
    ['Gastric tube','Emptying the stomach while awake','Gagging or coughing','Rise in intraocular pressure','A nasogastric tube intended to empty a full stomach can cause gagging and a sudden rise in intraocular pressure in an awake or sedated casualty. [[K7 s. 1462]]'],
    ['Deep extubation','Reduce coughing on the tube','Unprotected airway','Awake extubation','Deep extubation, which appears attractive with regard to intraocular pressure, is not appropriate because of the danger of vomiting and aspiration with a full stomach. [[K7 s. 1461]] [[K7 s. 1464]]']
  ],
  hava: [
    ['No IV access','Crying child','Sedation with preserved reflexes','Establishing IV access','Both the rise in intraocular pressure caused by crying and the suppression of airway reflexes by sedation limit the choices: the ideal is to give sufficient sedation by a painless route to allow IV access while maintaining the level of consciousness that preserves reflexes. [[K7 s. 1464]]'],
    ['Intubation','Rapid induction','Adequate muscle relaxation','Intubation without coughing','The aim is a rapid induction, but whichever muscle relaxant is chosen, intubation is not attempted until paralysis is deep enough to prevent coughing on the tube. [[K7 s. 1462–1463]]'],
    ['Emergence','Aspiration risk continues','Return of wakefulness and reflexes','Removing the tube','Spontaneous swallowing and coughing on the tube show that airway reflexes have returned: an antiemetic or gastric aspiration does not remove the need for this clinical assessment. [[K7 s. 1464]]']
  ]
};
function kl15bSekil(id, baslik, aciklama) {
  const satirlar = KL15B_NOKTA[id] || KL15B_DALLAR[id];
  const okuma = satirlar.map(satir => '<li>'+satir[satir.length-1]+'</li>').join('');
  return '<figure class="viz kl15b-sekil"><h3>'+baslik+'</h3><div data-viz="kl15b_'+id+'"><ul>'+okuma+'</ul></div><figcaption class="viz-cap">'+aciklama+'</figcaption></figure>';
}
SAYFALAR['dersler/klinik/15b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 15 · Lesson 15b', baslik:'Ophthalmic regional blocks and open globe injury',
  lede:'Does the surgeon need the globe to be still, or the eyelids to be kept open? How does this plan change when the wall of the eye is open and the stomach is full?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL15B_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl15b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl15b-blok"><h2>Choice of block: inside and outside the muscle cone</h2>
<p class="intro">In eye surgery, local anaesthesia affects physiological functions less than general anaesthesia and carries a lower likelihood of postoperative nausea and vomiting. [[K7 s. 1454]]</p>
${kl15bSekil('goz','Locate the entry sites on the surface of the eye','The surface landmarks of the peribulbar and episcleral entry sites are different. [[K7 s. 1457–1458]]')}
<p>The options are topical application and retrobulbar, peribulbar and sub-Tenon (episcleral) blocks, and each is often combined with intravenous (IV) sedation. [[K7 s. 1454]] A block may provide inadequate pain relief, may not produce complete akinesia of the eye, or the patient may be unable to lie still throughout the procedure. [[K7 s. 1454]] Staff and equipment must be available to manage complications and induce general anaesthesia if needed. [[K7 s. 1454]]</p>
${kl15bSekil('orbita','Read the depth relative to the muscle cone','In a retrobulbar injection the target is inside the cone; in a peribulbar injection the needle stays outside the cone. [[K7 s. 1454–1457]]')}
<h3>Retrobulbar block</h3>
<ol><li><b>Entry.</b> The target is the cone formed by the extraocular muscles behind the globe. [[K7 s. 1454]] A blunt-tipped 25 G needle enters through the lower lid, at the junction of the middle and outer thirds of the orbit. [[K7 s. 1454–1455]] This point is usually 0.5 cm medial to the lateral canthus. [[K7 s. 1455]]</li>
<li><b>Direction.</b> In the book's description the awake patient looks up and towards the nose. [[K7 s. 1455]] The needle is advanced 1.5 cm along the inferotemporal orbital wall, then directed upwards and nasally, entering the muscle cone towards the apex. [[K7 s. 1455]] Brief deep sedation or general anaesthesia with etomidate or propofol is also commonly used during the block. [[K7 s. 1455]]</li>
<li><b>Injection.</b> After aspiration to check for intravascular placement, 2–5 mL of local anaesthetic is given and the needle is withdrawn. [[K7 s. 1455]] Common choices are 2% lidocaine, 0.75% bupivacaine or 0.75% ropivacaine. [[K7 s. 1455]] Adding adrenaline (epinephrine) may reduce bleeding and prolong the duration of anaesthesia. [[K7 s. 1455]]</li>
<li><b>Assess the effect.</b> In a successful block, anaesthesia and akinesia are accompanied by loss of the oculocephalic reflex: the blocked eye does not move when the head is turned. [[K7 s. 1455]] A facial nerve block is added to prevent blinking. [[K7 s. 1454]]</li></ol>
<h3>Peribulbar block</h3>
<ol><li><b>Preparation.</b> The patient lies supine and looks straight ahead; brief deep sedation is given if necessary. [[K7 s. 1457]] After the conjunctiva has been anaesthetised topically, one or two injections are made through the conjunctiva. [[K7 s. 1457]]</li>
<li><b>Inferotemporal entry.</b> The lid is retracted and the needle enters at the midpoint between the lateral canthus and the lateral limbus. [[K7 s. 1457]] The needle passes beneath the globe, parallel to the orbital floor. [[K7 s. 1457]] Once past the equator it is angled 20° medially and 10° cephalad, and 5 mL of local anaesthetic is given outside the cone. [[K7 s. 1457]]</li>
<li><b>Second entry if needed.</b> For akinesia, a further 5 mL can be given through the conjunctiva medial to the caruncle. [[K7 s. 1457]] The needle is directed backwards, parallel to the medial orbital wall, and slightly upwards (20°). [[K7 s. 1457]]</li></ol>
<p>The two blocks have similar success in producing akinesia of the eye. [[K7 s. 1457]] With a peribulbar entry the injection is less painful and the risk of entering the globe, optic nerve and artery is lower. [[K7 s. 1457]] On the other hand, onset is later and ecchymosis is more likely. [[K7 s. 1457]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-risk"><h2>Seizure or apnoea after a retrobulbar injection?</h2>
<p class="intro">A seizure that develops suddenly during the injection and apnoea that appears after the block can be explained by local anaesthetic reaching the central nervous system by different routes. [[K7 s. 1456–1457]]</p>
${kl15bSekil('yayilim','Needle tip position and route of spread','Injection into the optic nerve sheath is a possible explanation for apnoea after a block. [[K7 s. 1456–1457]]')}
<ul><li><b>Intravascular injection.</b> Intravascular injection can cause convulsions. [[K7 s. 1456]] In particular, drug given under pressure into the ophthalmic artery can travel against the direction of flow to the brain and cause an immediate seizure. [[K7 s. 1456]]</li>
<li><b>Optic nerve sheath.</b> Spread of drug that enters the sheath into the cerebrospinal fluid (CSF) can expose the central nervous system to a high concentration of local anaesthetic. [[K7 s. 1456–1457]] Altered consciousness can progress to loss of consciousness; apnoea begins within 20 minutes and resolves within an hour. [[K7 s. 1457]]</li>
<li><b>Support breathing.</b> Positive pressure ventilation aims to prevent hypoxia, bradycardia and cardiac arrest. [[K7 s. 1457]] The adequacy of ventilation must be monitored continuously after retrobulbar anaesthesia. [[K7 s. 1457]]</li>
<li><b>Other complications.</b> Retrobulbar haemorrhage, perforation of the globe, optic nerve injury, oculocardiac reflex, trigeminal nerve block, respiratory arrest and, rarely, acute neurogenic pulmonary oedema may occur. [[K7 s. 1456]] <a href="#/dersler/klinik/15a">Mechanism of the oculocardiac reflex</a> · <a href="#/dersler/farmakoloji/11a">Local anaesthetic toxicity</a></li></ul>
<h3>Which patient factors affect risk?</h3>
<ul><li><b>Bleeding disorder or anticoagulant therapy.</b> This block is generally not performed because of the risk of retrobulbar haemorrhage. [[K7 s. 1457]]</li>
<li><b>High myopia.</b> The elongated globe increases the likelihood that the needle will perforate the eye, so a retrobulbar injection is generally avoided. [[K7 s. 1457]]</li>
<li><b>Open globe injury.</b> Giving fluid behind the globe can raise pressure and push the ocular contents out through the wound. [[K7 s. 1457]]</li>
<li><b>Hyaluronidase.</b> It is often added to the solution to increase the spread and density of the block, and rarely causes an allergic reaction. [[K7 s. 1457]] If allergy is suspected, retrobulbar haemorrhage, cellulitis, occult injury and contact allergy to topical drops should be excluded. [[K7 s. 1457]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl15b-tenon"><h2>Sub-Tenon block and control of the eyelids</h2>
<p class="intro">Tenon's fascia surrounds the globe and the extraocular muscles. [[K7 s. 1458]] Drug given into the episcleral space beneath it spreads around the sclera and into the muscle sheaths. [[K7 s. 1458]]</p>
${kl15bSekil('kanul','Shape of the episcleral cannula','A special curved cannula with a blunt tip is used in a sub-Tenon block. [[K7 s. 1458]]')}
<figure class="viz kl15b-sekil"><h3>Cannula in the episcleral space</h3><div data-viz="kl15b_tenon"></div><figcaption class="viz-cap">The cannula follows the curve of the globe beneath Tenon's fascia, and the drug surrounds the sclera. [[K7 s. 1458]]</figcaption></figure>
<ol><li>After topical anaesthesia, the conjunctiva and Tenon's fascia are lifted together with forceps in the inferonasal quadrant. [[K7 s. 1458]]</li>
<li>A small incision is made with blunt-tipped scissors, and the scissors are advanced underneath to prepare a path that follows the curve of the globe and passes beyond the equator. [[K7 s. 1458]]</li>
<li>While the eye is still held steady with forceps, the cannula is placed and 3–4 mL of local anaesthetic is given. [[K7 s. 1458]]</li></ol>
<p>Complications of a sub-Tenon block are markedly fewer than with retrobulbar and peribulbar techniques. [[K7 s. 1458]] Even so, perforation of the eye, haemorrhage, cellulitis, permanent loss of vision and spread of drug into the CSF have been reported. [[K7 s. 1458]]</p>
<h3>Facial nerve block for the eyelid speculum</h3>
${kl15bSekil('fasiyal','Facial nerve block sites','With the Van Lint, Atkinson and O\'Brien techniques the main complication is subcutaneous haemorrhage; the Nadbath block is not recommended. [[K7 s. 1459]]')}
<p>A facial nerve block prevents the patient from squeezing the eyelids and allows the eyelid speculum to be inserted. [[K7 s. 1459]] With the Van Lint, Atkinson and O'Brien techniques the main complication is subcutaneous haemorrhage. [[K7 s. 1459]]</p>
<p>In the Nadbath technique the facial nerve is targeted as it exits the stylomastoid foramen below the external auditory canal. [[K7 s. 1459]] The vagus and glossopharyngeal nerves lie close by. [[K7 s. 1459]] This technique is not recommended because it has been associated with vocal cord paralysis, laryngospasm, dysphagia and respiratory distress. [[K7 s. 1459]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-topikal"><h2>Topical anaesthesia and the timing of sedation</h2>
<p class="intro">Topical anaesthesia is increasingly used instead of injection for anterior chamber procedures such as cataract surgery and for glaucoma surgery. [[K7 s. 1459]]</p>
${kl15bSekil('sedasyon','During block placement and surgery','The depth of sedation varies with the phase of the procedure. [[K7 s. 1459–1460]]')}
${kl15bSekil('damla','Apply the topical regimen in sequence','Proxymetacaine drops are followed by gel application to the conjunctival sacs. [[K7 s. 1459]]')}
<ul><li><b>Suitability for the procedure.</b> The topical method gives the best results with a fast, gentle surgical technique that does not require akinesia. [[K7 s. 1459]] It is not suitable for posterior chamber surgery such as retinal detachment repair with scleral buckling. [[K7 s. 1459]]</li>
<li><b>Drops and gel.</b> In the example regimen, 0.5% proxymetacaine (proparacaine) is instilled five times at five-minute intervals. [[K7 s. 1459]] A gel containing lidocaine and 2% methylcellulose is then applied to the lower and upper conjunctival sacs with a cotton-tipped applicator. [[K7 s. 1459]] Another option is 0.5% ophthalmic tetracaine. [[K7 s. 1459]]</li>
<li><b>During the block.</b> To relieve fear and discomfort, small, incremental doses of propofol can induce brief loss of consciousness. [[K7 s. 1460]] Some practitioners instead use a bolus of remifentanil 0.1–0.5 µg/kg or alfentanil 375–500 µg for brief, intense analgesia. [[K7 s. 1460]] If an opioid is given, an antiemetic should be considered. [[K7 s. 1460]]</li>
<li><b>During surgery.</b> The dose matters more than the choice of drug. [[K7 s. 1459]] Deep sedation is hardly ever used during surgery because of the risks of apnoea, aspiration and involuntary movement. [[K7 s. 1459]] For light sedation, small doses of midazolam are recommended, alone or together with fentanyl or sufentanil. [[K7 s. 1459–1460]] Because requirements vary between patients, the drug is given in small increments. [[K7 s. 1460]]</li></ul>
<p>Whatever the technique, the basic monitoring standards of the American Society of Anesthesiologists must be followed, and drugs and equipment for airway management and resuscitation must be immediately accessible. [[K7 s. 1460]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-vaka"><h2>Case: open globe injury and full stomach</h2>
<div class="card"><p>A 12-year-old boy injured in the eye by a pellet is brought to the emergency department. [[K7 s. 1460]] The ophthalmologist sees ocular contents leaking from the wound and plans an emergency repair. [[K7 s. 1460]]</p><b>Relative to which event do you ask about the time of the last meal?</b></div>
${kl15bSekil('denge','Does the same measure help the eye or the stomach?','Some manoeuvres that limit intraocular pressure increase the danger of aspiration with a full stomach. [[K7 s. 1461–1462]]')}
<p>In addition to the history and physical examination, establish the time of the last oral intake before and after the trauma. [[K7 s. 1460]] If the injury occurred within 8 hours of the last meal, the stomach is regarded as full, even if the child has not eaten for hours afterwards. [[K7 s. 1460]] Pain and anxiety after trauma delay gastric emptying. [[K7 s. 1460]]</p>
<h3>Preventing aspiration while protecting the ocular contents</h3>
<ul><li><b>Direct pressure.</b> Protect the eye with a Fox shield, hold the face mask without pressing on the globe, and avoid retrobulbar or peribulbar injection. [[K7 s. 1461]] Although regional anaesthesia with minimal sedation may reduce the risk of aspiration, injection behind the globe is relatively contraindicated in penetrating eye injury. [[K7 s. 1461]] Because the rising pressure can push the ocular contents out through the wound, general anaesthesia is given with the risk of aspiration in mind. [[K7 s. 1461]]</li>
<li><b>Venous pressure.</b> Avoid the head-down position and avoid coughing during induction or intubation. [[K7 s. 1461]] The book also advises avoiding drugs that raise intraocular pressure. [[K7 s. 1461]] Deepening anaesthesia and waiting for relaxation before laryngoscopy solely to protect the eye, and extubation under deep anaesthesia, are not recommended with a full stomach. [[K7 s. 1461]]</li>
<li><b>Securing the airway.</b> The book's table for rapid sequence induction includes cricoid pressure, rapid induction and rapidly developing paralysis, avoidance of positive pressure ventilation by mask, and intubation as early as possible. [[K7 s. 1461–1462]] Relaxation sufficient to prevent coughing must be achieved for intubation. [[K7 s. 1463]]</li>
<li><b>Emptying the stomach.</b> In an awake or sedated patient, a nasogastric tube can markedly increase intraocular pressure through coughing and gagging. [[K7 s. 1462]] Emptying the stomach before surgery by this route is not recommended in a penetrating eye injury. [[K7 s. 1461–1462]]</li></ul>
<h3>Gastric volume and acidity: the options given in the book</h3>
${kl15bSekil('mide','Which gastric property do you want to change?','Drugs differ in their effects on existing gastric fluid, new acid secretion and gastric volume. [[K7 s. 1462]]')}
<div class="kl15b-kartlar"><article class="card"><h4>Metoclopramide</h4><p>It increases lower oesophageal sphincter tone, speeds gastric emptying, reduces the volume of gastric fluid and has an antiemetic effect. [[K7 s. 1462]] The book describes giving 10 mg IV as early as possible and repeating it every 2–4 hours until surgery. [[K7 s. 1462]]</p></article>
<article class="card"><h4>H₂ receptor antagonists</h4><p>The IV options in the book are ranitidine 50 mg, cimetidine 300 mg and famotidine 20 mg. [[K7 s. 1462]] They suppress new acid secretion, but because they do not change the pH of fluid already in the stomach, their benefit in emergency surgery is limited. [[K7 s. 1462]]</p></article>
<article class="card"><h4>Non-particulate antacid</h4><p>Sodium citrate, potassium citrate and citric acid preparations act immediately but increase intragastric volume. [[K7 s. 1462]] Because their effectiveness wanes within 30–60 minutes, the book describes giving 15–30 mL orally immediately before induction. [[K7 s. 1462]]</p></article></div></section>

<section class="wrap blk ders-sec" id="kl15b-induksiyon"><h2>Which risk takes priority from induction to emergence?</h2>
<p class="intro">With a full stomach, a rapid onset of action is important to limit the risk of regurgitation, while with an open globe the pressure effect of laryngoscopy and coughing on the tube must also be taken into account. [[K7 s. 1461–1463]]</p>
${kl15bSekil('hava','Two threats from IV access to extubation','The risk of aspiration does not end with induction; it continues during emergence. [[K7 s. 1464]]')}
<h3>The hypnotic and the response to laryngoscopy</h3>
<ul><li><b>Propofol and etomidate.</b> Both act at a similar speed and lower intraocular pressure. [[K7 s. 1463]] Etomidate may be useful in some patients with heart disease, but the incidence of myoclonus is 10–60%. [[K7 s. 1463]] In a reported case involving a patient with an open globe injury and limited cardiovascular reserve, severe myoclonus may have contributed to total retinal detachment and vitreous prolapse. [[K7 s. 1463]]</li>
<li><b>Ketamine.</b> Studies of its effect on intraocular pressure are conflicting. [[K7 s. 1463]] It is not recommended in penetrating injury because of the increased risk of blepharospasm and nystagmus. [[K7 s. 1463]]</li>
<li><b>Laryngoscopy.</b> Propofol does not completely prevent the hypertensive response to laryngoscopy and intubation, or the accompanying rise in intraocular pressure. [[K7 s. 1463]]</li></ul>
<div class="card"><h4>Drugs given beforehand to blunt the response</h4><p>The book states that the following options reduce the response to varying degrees. [[K7 s. 1463]]</p>
<ul><li>Fentanyl 1–3 µg/kg. [[K7 s. 1463]]</li><li>Remifentanil 0.5–1 µg/kg. [[K7 s. 1463]]</li><li>Alfentanil 20 µg/kg. [[K7 s. 1463]]</li><li>Esmolol 0.5–1.5 mg/kg. [[K7 s. 1463]]</li><li>Lidocaine 1.5 mg/kg. [[K7 s. 1463]]</li></ul></div>
<h3>Choice of muscle relaxant</h3>
<p>Suxamethonium raises intraocular pressure moderately, but by producing deep relaxation quickly it reduces the risk of aspiration and of a Valsalva response during intubation. [[K7 s. 1463]] Its proponents note that there is no evidence documenting additional eye damage in open globe injury. [[K7 s. 1463]] Non-depolarising relaxants do not raise intraocular pressure, but deep relaxation develops later than with suxamethonium. [[K7 s. 1463]]</p>
<h3>The agitated child without IV access</h3>
<p>Crying and screaming can markedly raise intraocular pressure. [[K7 s. 1464]] Attempting sedation with a rectal suppository or an intramuscular injection can increase agitation and worsen the eye damage. [[K7 s. 1464]] Sedation may suppress protective airway reflexes and increase the risk of aspiration, but it often makes it possible to establish IV access for a rapid sequence induction. [[K7 s. 1464]]</p>
<p>The ideal aim is to give enough sedation, painlessly, to allow IV access while maintaining a level of consciousness that preserves airway reflexes. [[K7 s. 1464]] There is no perfect solution: the book gives priority to all reasonable measures to prevent aspiration, even at the cost of possible additional eye damage. [[K7 s. 1464]]</p>
<h3>Extubation</h3>
<p>Delay extubation until the patient is awake and airway reflexes such as spontaneous swallowing and coughing on the tube have returned. [[K7 s. 1464]] Deep extubation increases the risk of vomiting and aspiration. [[K7 s. 1464]] Giving an antiemetic during the operation and aspirating with a nasogastric or orogastric tube may reduce vomiting on emergence, but does not guarantee that the stomach is empty. [[K7 s. 1464]]</p></section>
<section class="wrap blk ders-sec" id="kl15b-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl15b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl15b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl15b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl15b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>A twelve-year-old child is being taken for emergency repair because ocular contents are leaking from the wound after a pellet injury. [[K7 s. 1460]] What would you ask about the last meal, how would you decide whether to use a block, and how would you plan extubation?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>From the history and examination I establish the interval between the meal and the trauma: an injury within 8 hours of the last meal requires the stomach to be regarded as full. [[K7 s. 1460]]</li>
<li>I protect the eye with a Fox shield, avoid pressure from the mask and injection behind the globe, and plan general anaesthesia. [[K7 s. 1461]]</li>
<li>I consider the options aimed at gastric volume and acidity, and avoid a tube that could cause gagging in an awake patient. [[K7 s. 1462]]</li>
<li>In rapid sequence induction I limit the response to laryngoscopy and confirm relaxation sufficient to prevent coughing on the tube. [[K7 s. 1462–1463]]</li>
<li>For awake extubation I wait for the return of protective reflexes such as spontaneous swallowing and coughing on the tube. [[K7 s. 1464]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Write open globe and full stomach in two columns. For each intervention (injection behind the globe, gastric tube placement in an awake patient and deep extubation), draw an arrow to the goal it conflicts with. [[K7 s. 1461–1464]]</div>
<div class="note plain"><b>Follow-up questions</b><ul><li>Which effect of etomidate is a concern for the eye? [[K7 s. 1463]]</li><li>Which benefit of suxamethonium would you weigh against its effect on intraocular pressure? [[K7 s. 1463]]</li><li>What determines the limit of sedation in a crying child without IV access? [[K7 s. 1464]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl15b-ozet"><h2>Summary</h2><ul class="ozet"><li>The retrobulbar target is inside the muscle cone, the peribulbar target is outside it, and the sub-Tenon target is beneath the fascia. [[K7 s. 1454–1458]]</li>
<li>Monitor ventilation continuously after a retrobulbar block: apnoea may develop within 20 minutes. [[K7 s. 1457]]</li>
<li>The topical method is suitable for anterior chamber surgery that does not require akinesia, and sedation during surgery is kept light. [[K7 s. 1459–1460]]</li>
<li>A facial nerve block prevents squeezing of the eyelids; the Nadbath approach is not recommended because of complications related to neighbouring nerves. [[K7 s. 1459]]</li>
<li>With an open globe and a full stomach, avoid pressure on the globe, secure the airway with rapid and adequate relaxation, and extubate awake. [[K7 s. 1461–1464]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/15a">← Intraocular pressure, oculocardiac reflex, intraocular gases and general anaesthesia</a><a href="#/dersler/klinik/16a">Next: Airway endoscopy, laser safety and nasal and sinus surgery →</a></nav></section>`
};
