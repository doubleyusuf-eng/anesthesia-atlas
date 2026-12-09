VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01f-1'] = {
  no: 1, kok: 'Evaluate the statements on diagnostic blocks and imaging.', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2042–2043]]',
  onermeler: [
    {t:'The duration of analgesia is limited by the pharmacological duration of action of the local anaesthetic.',d:false,n:'The pain relief may outlast the drug effect by hours, sometimes by weeks. [[K7 s. 2042]]'},
    {t:'Pain relief after a diagnostic block suggests that the patient may benefit from a series of therapeutic blocks.',d:true,n:'The first response suggests that subsequent blocks may be beneficial. [[K7 s. 2042]]'},
    {t:'Fluoroscopy allows the spread of radiopaque contrast to be followed.',d:true,n:'Seeing the spread of contrast may reduce the risk of intravascular injection of the drug. [[K7 s. 2043]]'},
    {t:'Ultrasound guidance can be used only for nerve injections.',d:false,n:'Trigger point and joint injections can also benefit from ultrasound guidance. [[K7 s. 2043]]'},
    {t:'In choosing a block, the possible mechanism of the pain matters as much as its distribution.',d:true,n:'In addition to the site and mechanism, the operator\'s experience and skill influence the choice. [[K7 s. 2042]]'}
  ]
};
VERI.sorular['ag01f-2'] = {
  no: 2, kok: 'Evaluate the statements on head and neck blocks.', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2046–2050]]',
  onermeler: [
    {t:'Blocking the whole ophthalmic branch carries a risk of denervation keratitis.',d:true,n:'For this reason the supraorbital branch is chosen in most cases. [[K7 s. 2046]]'},
    {t:'Among the trigeminal blocks, the mental branch block carries the highest probability of serious bleeding.',d:false,n:'The risk of serious bleeding is highest with the maxillary nerve block. [[K7 s. 2047]]'},
    {t:'Tongue paralysis after a glossopharyngeal block suggests an accessory nerve block.',d:false,n:'Ipsilateral tongue paralysis is attributed to a hypoglossal block and trapezius paralysis to an accessory nerve block. [[K7 s. 2049]]'},
    {t:'The greater occipital nerve lies just medial to the occipital artery at the superior nuchal line.',d:true,n:'The artery can often be palpated and helps to locate the nerve. [[K7 s. 2050]]'},
    {t:'In a facial nerve block beyond the level of the styloid, the vagus nerve is spared.',d:false,n:'If the needle is advanced deeper, the vagus and glossopharyngeal nerves may also be blocked. [[K7 s. 2048]]'}
  ]
};
VERI.sorular['ag01f-3'] = {
  no: 3, kok: 'Evaluate the statements on paravertebral and suprascapular blocks.', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2052–2055]]',
  onermeler: [
    {t:'Particulate steroid can be used in a cervical paravertebral block.',d:false,n:'Particulate steroid must not be used because the course of the vertebral artery varies and embolic injury has been reported. [[K7 s. 2053]]'},
    {t:'A thoracic paravertebral block involves the dorsal and ventral rami of the spinal nerve.',d:true,n:'Involvement of both rami distinguishes the thoracic paravertebral block from the intercostal block. [[K7 s. 2053]]'},
    {t:'In a diagnostic lumbar block, the volume of local anaesthetic is limited to 2 mL per level.',d:true,n:'A higher volume may affect several levels. [[K7 s. 2054]]'},
    {t:'In a suprascapular block, advancing the needle too far anteriorly can cause pneumothorax.',d:true,n:'This risk is associated with excessive anterior advancement of the needle. [[K7 s. 2052]]'},
    {t:'The view that a blunt-tipped needle reduces intraneural injection in a lumbar block is theoretical.',d:true,n:'Some physicians advocate the blunt tip on this theoretical basis. [[K7 s. 2055]]'}
  ]
};

// Her seçimde klinik ipucu, hedef ve beklenen sonuç birlikte değişir.
const AG01F_DALLAR = {
  amac: [
    {ad:'Diagnosis', yol:['Distribution of the pain','Possible mechanism','Diagnostic block'], soru:'When pain decreases with a local anaesthetic, how can this response be used to clarify the mechanism of the pain? [[K7 s. 2042]]', metin:'Temporarily interrupting a specific conduction pathway with a local anaesthetic helps identify the mechanism sustaining acute or chronic pain. [[K7 s. 2042]]'},
    {ad:'Treatment', yol:['Diagnostic block','Pain relief','Series of therapeutic blocks'], soru:'A series of blocks is being considered for a patient who benefited from a diagnostic injection. What does the first response mean for treatment? [[K7 s. 2042]]', metin:'Patients who benefit from a diagnostic block are likely to benefit from a series of therapeutic blocks. [[K7 s. 2042]]'},
    {ad:'Neurolysis', yol:['Patient selection','Neurolytic block','Aim of a lasting effect'], soru:'Which intervention could be considered for selected patients when a longer-lasting effect is the aim? [[K7 s. 2042]]', metin:'In selected patients, a neurolytic block aiming at a "permanent" effect may be appropriate. [[K7 s. 2042]]'}
  ],
  dallar: [
    {ad:'Ophthalmic', yol:['Ophthalmic region','Supraorbital branch','Block at branch level'],soru:'When the pain is in the ophthalmic distribution, why do you often choose a smaller branch? [[K7 s. 2046]]', metin:'Because of concern about denervation keratitis, in most patients the supraorbital branch is targeted rather than the main ophthalmic branch. [[K7 s. 2046]]'},
    {ad:'Maxillary', yol:['Lateral pterygoid plate','Upward and forward','Pterygopalatine fossa'],soru:'The needle has contacted the lateral pterygoid plate. After partially withdrawing it, in which direction would you redirect it to reach the maxillary nerve? [[K7 s. 2046]]', metin:'After contact with the plate, partially withdrawing the needle and directing it slightly forward and upward leads to the fossa containing the maxillary nerve. [[K7 s. 2046]]'},
    {ad:'Mandibular', yol:['Lateral pterygoid plate','Upward and backward','Towards the ear'],soru:'From the same bony landmark you now want to reach the mandibular nerve. Where do you direct the needle tip? [[K7 s. 2046–2047]]', metin:'For the mandibular nerve, after the same bony contact the needle is partially withdrawn and directed slightly upward and backward, towards the ear. [[K7 s. 2046–2047]]'}
  ],
  komsu: [
    {ad:'Vagus', yol:['Glossopharyngeal block','Adjacent vagus','Vocal cord paralysis'],soru:'If a glossopharyngeal block also affects the vagus nerve, tachycardia may occur. Which vocal cord may show impaired movement? [[K7 s. 2049]]', metin:'A vagal block can cause ipsilateral vocal cord paralysis and tachycardia. [[K7 s. 2049]]'},
    {ad:'Accessory', yol:['Glossopharyngeal block','Accessory nerve','Trapezius paralysis'],soru:'If the accessory nerve, adjacent to the glossopharyngeal nerve, is also blocked, which muscle loses function on the same side? [[K7 s. 2049]]', metin:'If the accessory nerve is also blocked, the ipsilateral trapezius muscle is paralysed. [[K7 s. 2049]]'},
    {ad:'Hypoglossal', yol:['Glossopharyngeal block','Hypoglossal nerve','Tongue paralysis'],soru:'Ipsilateral tongue paralysis after the procedure suggests inadvertent block of which nerve? [[K7 s. 2049]]', metin:'Inadvertent block of the hypoglossal nerve presents as tongue paralysis on the same side. [[K7 s. 2049]]'}
  ],
  ense: [
    {ad:'Greater occipital',yol:['C2 and C3','Dorsal primary rami','Medial to the artery'],soru:'You have palpated the pulse of the occipital artery at the superior nuchal line. On which side of the vessel do you look for the target nerve? [[K7 s. 2049–2050]]', metin:'The greater occipital nerve arises from the dorsal primary rami of C2 and C3 and passes just medial to the occipital artery at the superior nuchal line. [[K7 s. 2049–2050]]'},
    {ad:'Lesser occipital',yol:['C2 and C3','Ventral rami','More lateral target'],soru:'Having found the greater occipital nerve, in which direction and how far along the nuchal ridge do you go to reach the lesser nerve? [[K7 s. 2049–2050]]', metin:'The lesser occipital nerve arises from the ventral rami of the same roots and is blocked 2–3 cm lateral to the greater occipital nerve along the nuchal ridge. [[K7 s. 2049–2050]]'}
  ],
  yayilim: [
    {ad:'Thoracic',yol:['Paravertebral space','Dorsal and ventral rami','Thoracic or abdominal wall'],soru:'At upper thoracic levels, where the scapula makes the intercostal approach difficult, which branches are blocked if you choose the paravertebral approach? [[K7 s. 2053]]', metin:'Unlike an intercostal block, a thoracic paravertebral block anaesthetises both rami of the spinal nerve. [[K7 s. 2053]]'},
    {ad:'Diagnostic lumbar block',yol:['Suspected lumbar level','2 mL to a single level','Aim of limited spread'],soru:'If the aim is to determine whether the pain arises from a single lumbar level, how does giving more local anaesthetic affect your interpretation? [[K7 s. 2054]]', metin:'When identifying the lumbar level responsible for pain, a larger volume can make the result harder to interpret by spreading to adjacent levels. [[K7 s. 2054]]'},
    {ad:'Therapeutic lumbar block',yol:['Therapeutic block','Larger volume','Somatic and sympathetic block'],soru:'How does the volume used for a complete somatic and sympathetic block of the lumbar nerves differ from that used for a diagnostic block? [[K7 s. 2054]]', metin:'In a therapeutic lumbar block, or when a complete somatic and sympathetic block is desired, larger volumes of local anaesthetic are used. [[K7 s. 2054]]'}
  ]
};
const ag01fSekil = (ad, baslik, metinler = AG01F_DALLAR[ad].map(dal => dal.soru + ' ' + dal.metin)) =>
  `<div class="viz ag01f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01f_${ad}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><div class="viz-cap" aria-live="polite"></div></div>`;
const AG01F_GASSER = [
  {ad:'Entry', etiket:['Level of the upper second molar','Lateral to the corner of the mouth'], metin:'Identify the corner of the mouth and the level of the upper second molar. [[K7 s. 2045]] The entry point is at this level, about 3 cm lateral to the corner of the mouth; the book describes a 22 G needle 8–10 cm long. [[K7 s. 2045]]'},
  {ad:'Alignment', etiket:['Front view: pupil','Side view: middle of the zygomatic arch'], metin:'As the needle advances backward and medially, its tip is directed upward. [[K7 s. 2045]] It is expected to line up with the pupil in the frontal plane and with the midpoint of the zygomatic arch in the lateral plane. [[K7 s. 2045]]'},
  {ad:'Passage between bony landmarks', etiket:['Between ramus and maxilla','Foramen ovale'], metin:'The needle passes between the ramus of the mandible and the maxilla without entering the oral cavity. [[K7 s. 2045]] This path, running lateral to the pterygoid process, enters the cranial cavity through the foramen ovale. [[K7 s. 2045–2046]]'},
  {ad:'Aspiration', etiket:['Aspiration for blood and CSF','Local anaesthetic only if negative'], metin:'Before injection, aspiration is performed for both blood and cerebrospinal fluid. [[K7 s. 2046]] Local anaesthetic is given only when the aspiration is negative. [[K7 s. 2046]]'}
];
const AG01F_RESIM = {
  yuz: [
    'The supraorbital notch on the upper orbital rim, above the pupil, is the block site for this branch. [[K7 s. 2046]]',
    'The infraorbital branch passes through the infraorbital foramen about 1 cm below the orbit and can be blocked there. [[K7 s. 2046]]',
    'The terminal branch of the inferior alveolar nerve exits through the mental foramen in the middle part of the mandible, just below the corner of the mouth. [[K7 s. 2047]]'
  ],
  skapula: [
    'The suprascapular notch lies at the junction of the lateral and middle thirds of the superior border of the scapula. [[K7 s. 2051]]',
    'The nerve crosses the notch on the superior border of the scapula and enters the suprascapular fossa. [[K7 s. 2051]]'
  ],
  pozisyon: [
    'For the lateral approach, the patient is asked to turn the head away from the side to be blocked. [[K7 s. 2052]]',
    'In this approach the patient may sit as in the picture or lie supine. [[K7 s. 2052]]'
  ]
};
const AG01F_NAV = [
  ['secim','Choice of block'],['trigeminal','Trigeminal block'],['komsu','Facial and glossopharyngeal'],['ense','Occipital'],['omuz','Suprascapular'],['servikal','Cervical'],['govde','Thoracic and lumbar'],['p1','Part I'],['p2','Part II'],['ozet','Summary']
];
SAYFALAR['dersler/agri/01f'] = {
  grup:'dersler', eyebrow:'Pain · Chapter 1 · Lesson 01f', baslik:'Interventional treatment: nerve blocks of the head and neck, and paravertebral blocks',
  lede:'Which nerve do you target according to the distribution of the pain? If an unexpected finding develops after the block, which neighbouring structure do you think of?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${AG01F_NAV.map(([id,ad])=>'<button type="button" data-scroll="ag01f-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01f-secim"><h2>By which pathway is the pain transmitted?</h2>
<p class="intro">The site of the pain and its likely mechanism determine the target, while the physician's experience and skill play a role in choosing the type of block to be used. [[K7 s. 2042]]</p>
<table class="tbl"><thead><tr><th>Aim</th><th>Interpretation of the block response</th></tr></thead><tbody>${AG01F_DALLAR.amac.map(d=>`<tr><th scope="row">${d.ad}</th><td>${d.metin}</td></tr>`).join('')}</tbody></table>
${ag01fSekil('amac','Where is conduction interrupted in the afferent fibre?', AG01F_DALLAR.amac.map(d=>d.soru))}
<p>Local anaesthetic interrupts the afferent conduction of nociceptive stimuli. [[K7 s. 2042]] Blockade of the afferent and efferent limbs of abnormal reflexes, involving sympathetic fibres and the innervation of skeletal muscle, may also contribute to analgesia. [[K7 s. 2042]] Pain relief may outlast the expected duration of drug action by hours or even several weeks. [[K7 s. 2042]]</p>
<p>According to the book, a diagnostic block can help to identify patients showing a placebo response and situations in which psychogenic mechanisms play a role in the pain. [[K7 s. 2042]] Depending on the target, local infiltration, peripheral nerve, somatic plexus, sympathetic ganglion or nerve root injection may be chosen; epidural and intrathecal administration are also possible. [[K7 s. 2042]]</p>
<h3>What do you want to see when choosing imaging?</h3>
<ul><li><b>Vessels, nerves and surrounding tissues.</b> Ultrasound helps to distinguish these structures directly and offers an alternative to fluoroscopy with radiocontrast. [[K7 s. 2042–2043]] With improved image quality and ease of use, its use in interventional pain management has become markedly more widespread over the last twenty years. [[K7 s. 2042–2043]] Trigger point injections, nerve blocks and joint injections can benefit from this guidance. [[K7 s. 2043]] <a href="#/dersler/klinik/23a">Principles of ultrasound in peripheral blocks →</a></li>
<li><b>Bone and contrast spread.</b> Fluoroscopy shows bony structures and the distribution of radiopaque contrast. [[K7 s. 2043]] The use of contrast may reduce the risk of intravascular injection of the therapeutic drug. [[K7 s. 2043]] To protect the patient and the healthcare team from ionising radiation, excessive radiation exposure is avoided and appropriate protective shielding is used. [[K7 s. 2043]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01f-trigeminal"><h2>Ganglion or branch in trigeminal pain?</h2>
<p class="intro">The main indications are trigeminal neuralgia and facial cancer pain refractory to treatment; depending on the distribution of the pain, the Gasserian ganglion, one of the main branches or a smaller branch may be targeted. [[K7 s. 2043]]</p>
${ag01fSekil('dallar','Follow the three branches from the trigeminal ganglion')}
<p>The rootlets of the fifth cranial nerve emerging from the brainstem join in Meckel's cave to form the crescent-shaped sensory Gasserian ganglion, which is mostly covered by a dural sheath. [[K7 s. 2043]] The ophthalmic, maxillary and mandibular branches arise from it and leave the skull by separate routes. [[K7 s. 2043]] <a href="#/dersler/anatomi/06b">Anatomy of the ganglion and the first two branches →</a></p>
<h3>Approach to the Gasserian ganglion</h3>
<p>Fluoroscopic guidance is mandatory for a block of the Gasserian ganglion. [[K7 s. 2045]] The entry point, the alignment in two separate planes and the passage at the base of the skull are successive checks along the same needle path. [[K7 s. 2045–2046]]</p>
<ul>${AG01F_GASSER.map(a=>`<li><b>${a.ad}.</b> ${a.metin}</li>`).join('')}</ul>
${ag01fSekil('gasser','Frontal and lateral alignment for the Gasserian block',[])}

<h3>Bony landmarks of the superficial branches</h3>
${ag01fSekil('yuz','Locate the three block sites on the face',AG01F_RESIM.yuz)}
<ul><li><b>Ophthalmic region.</b> The supraorbital nerve is blocked with local anaesthetic in the notch above the pupil; for the supratrochlear branch, the medial corner of the upper orbital rim may be chosen. [[K7 s. 2046]]</li>
<li><b>Infraorbital branch.</b> The entry point is about 2 cm lateral to the ala of the nose; the needle is directed upward, backward and slightly laterally to reach the foramen. [[K7 s. 2046]]</li>
<li><b>Mental branch.</b> Local anaesthetic is given when paraesthesia is elicited at the level of the mental foramen or when the needle is felt to enter the foramen. [[K7 s. 2047]]</li></ul>
<h3>Deep branches: common start, different target</h3>
<p>For maxillary and mandibular blocks the patient opens the mouth slightly; a 22 G needle 8–10 cm long is advanced between the zygomatic arch and the mandibular notch. [[K7 s. 2046]] In both, the lateral pterygoid plate is the bony landmark; after the direction is changed, injection is performed when paraesthesia is elicited. [[K7 s. 2046–2047]]</p>
<ul><li><b>Maxillary block.</b> Bone contact is made at a depth of about 4 cm; when the pterygopalatine fossa is reached, the sphenopalatine (pterygopalatine) ganglion is often blocked together with the maxillary nerve. [[K7 s. 2046]]</li>
<li><b>Transmucosal option.</b> Several cotton-tipped applicators soaked in cocaine or lidocaine are placed along the medial wall of the nasal cavity into the sphenopalatine recess. [[K7 s. 2046]] The topical anaesthetic may affect the sphenopalatine ganglion and the anterior ethmoidal nerves; a ganglion block may be useful in chronic nasal pain, cluster headache or Sluder's neuralgia. [[K7 s. 2046]]</li>
<li><b>Lingual and inferior alveolar branches.</b> The mouth is opened fully and the coronoid notch is found with the index finger of the non-operating hand. [[K7 s. 2047]] A 10 cm, 22 G needle is introduced through the mouth at the level of the notch, about 1 cm above the surface of the last molar, medial to the finger and lateral to the pterygomandibular fold. [[K7 s. 2047]] After advancing 1.5–2 cm backward along the medial surface of the ramus and making bone contact, injection of local anaesthetic usually blocks both branches. [[K7 s. 2047]] <a href="#/dersler/anatomi/06c">Course of the mandibular branches →</a></li></ul>
<h3>Which complication with which block?</h3>
<ul><li><b>Gasserian ganglion.</b> Inadvertent intravascular or subarachnoid injection, Horner syndrome and motor block of the muscles of mastication may occur. [[K7 s. 2047]]</li>
<li><b>Maxillary nerve.</b> Among the trigeminal blocks, this is the target with the highest probability of serious bleeding. [[K7 s. 2047]]</li>
<li><b>Mandibular nerve.</b> The facial nerve may be blocked inadvertently. [[K7 s. 2047]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01f-komsu"><h2>Adjacent structures in facial and glossopharyngeal blocks</h2>
<p class="intro">In a facial block, advancing too deep may affect the glossopharyngeal nerve and the vagus; in a glossopharyngeal block, the motor sign that develops may indicate which neighbouring nerve is involved. [[K7 s. 2048–2049]]</p>
${ag01fSekil('komsu','Which finding do you expect after a glossopharyngeal block?')}
<h3>Facial nerve</h3>
<ul><li><b>Patient selection.</b> It is occasionally used to relieve spastic contractions of the facial muscles, to treat herpes zoster involving the facial nerve, or to facilitate some eye operations. [[K7 s. 2047]]</li>
<li><b>Target.</b> The nerve can be blocked as it exits the stylomastoid foramen. [[K7 s. 2047]] Its small sensory component carries taste from the anterior two-thirds of the tongue and general sensation from the tympanic membrane, the external auditory canal, the soft palate and part of the pharynx. [[K7 s. 2047]] <a href="#/dersler/anatomi/06d">Anatomy of the facial nerve →</a></li>
<li><b>Technique.</b> The entry is just in front of the mastoid process, below the external auditory canal, at the level of the midpoint of the ramus of the mandible. [[K7 s. 2048]] The nerve lies about 1–2 cm deep; local anaesthetic is given just below the stylomastoid region. [[K7 s. 2048]]</li>
<li><b>Safety.</b> If the needle passes beyond the level of the styloid process, the ninth and tenth nerves may also be blocked; because the carotid artery and internal jugular vein are close, careful aspiration is needed. [[K7 s. 2048]]</li></ul>
<h3>Glossopharyngeal nerve</h3>
<ul><li><b>Patient selection.</b> It may be used for pain due to cancer of the base of the tongue, epiglottis or palatine tonsil; a diagnostic block can help to distinguish glossopharyngeal neuralgia from trigeminal and geniculate neuralgia. [[K7 s. 2048]]</li>
<li><b>Target and neighbours.</b> The nerve exits through the jugular foramen medial to the styloid process, runs forward and medially and reaches the posterior third of the tongue and the muscles and mucosa of the pharynx. [[K7 s. 2048]] The vagus and spinal accessory nerves leave through the same foramen and descend with the glossopharyngeal nerve near the internal jugular vein. [[K7 s. 2048]] <a href="#/dersler/anatomi/06e">Lower cranial nerves →</a></li>
<li><b>Two approaches.</b> A 22 G needle 5 cm long is introduced just behind the angle of the mandible; because the nerve lies about 3–4 cm deep, a nerve stimulator makes placement easier. [[K7 s. 2048]] The alternative entry is over the styloid process, midway between the mastoid process and the angle of the mandible; the nerve lies just in front of it. [[K7 s. 2048]]</li>
<li><b>Safety.</b> Dysphagia may develop; compare the signs of vagus, accessory and hypoglossal nerve blocks in the diagram above. [[K7 s. 2049]] Careful aspiration is needed to avoid intravascular injection. [[K7 s. 2049]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-ense"><h2>Two separate targets in occipital pain</h2>
<p class="intro">In occipital headache and neuralgia, occipital nerve block can be used both to support the diagnosis and to relieve the pain. [[K7 s. 2049]]</p>
${ag01fSekil('ense','Two nerves and the occipital artery on the nuchal line')}
<p>The block site for the greater occipital nerve is on the superior nuchal line about 3 cm lateral to the occipital protuberance. [[K7 s. 2050]] If the occipital artery, which can often be palpated, is found, the nerve is sought just medial to it; for the lesser occipital nerve, one goes more laterally along the same ridge. [[K7 s. 2050]]</p>
<ul><li><b>Imaging and safety.</b> Ultrasound may be used to identify the nerves; intravascular injection is rarely seen. [[K7 s. 2050]]</li>
<li><b>Duration of response.</b> In patients who obtain marked but temporary benefit from the block, an implanted occipital nerve stimulator may provide longer-lasting relief. [[K7 s. 2050]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-omuz"><h2>The suprascapular notch in shoulder pain</h2>
<p class="intro">Blockade of the suprascapular nerve, the main sensory nerve of the shoulder joint, is useful in pain of shoulder origin such as arthritis, bursitis and myofascial pain. [[K7 s. 2051]]</p>
${ag01fSekil('skapula','Find the target on the upper border of the scapula',AG01F_RESIM.skapula)}
<p>The nerve, arising from the brachial plexus with a contribution from C4–C6, passes through the notch on the superior border of the scapula; the block is performed at this crossing point. [[K7 s. 2051]] Paraesthesia, ultrasound or a nerve stimulator may be used to confirm the needle position. [[K7 s. 2051]] <a href="#/dersler/anatomi/04c">Branches of the brachial plexus →</a></p>
<ul><li><b>Pleural risk.</b> Advancing the needle further anteriorly than necessary may cause pneumothorax. [[K7 s. 2052]]</li>
<li><b>Motor effect.</b> If the supraspinatus and infraspinatus muscles are paralysed, shoulder abduction is impaired. [[K7 s. 2052]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-servikal"><h2>Level and safety in the cervical paravertebral block</h2>
<p class="intro">In cervical disc displacement, cervical foraminal stenosis, or cancer pain arising from the cervical spine or shoulder, a cervical paravertebral block can help diagnosis and treatment. [[K7 s. 2052]]</p>
${ag01fSekil('pozisyon','Head and trunk position for the lateral approach',AG01F_RESIM.pozisyon)}
<p>The cervical spinal nerves lie in the groove of the corresponding transverse process; unlike the thoracic and lumbar roots, they exit through the foramen above the vertebral body from which they take their name. [[K7 s. 2052]] The lateral approach is most often used for C2–C7 blocks. [[K7 s. 2052]]</p>
<ol><li><b>Reference line.</b> The mastoid process is joined to the tubercle of the C6 transverse process (Chassaignac's tubercle). [[K7 s. 2052]] Injections are made along a second parallel line 0.5 cm posterior to this line, with a 22 G needle 5 cm long. [[K7 s. 2052]]</li>
<li><b>Level.</b> Because the C2 transverse process is usually difficult to palpate, a point 1.5 cm below the mastoid process is chosen for this level. [[K7 s. 2052]] The other transverse processes are usually 1.5 cm apart and lie about 2.5–3 cm deep. [[K7 s. 2052]]</li>
<li><b>Diagnostic specificity.</b> A small volume may reduce spread to adjacent structures and increase the specificity of the block. [[K7 s. 2052]] Fluoroscopy is useful for identifying the specific vertebral level in a diagnostic block; the procedure may also be performed under ultrasound guidance. [[K7 s. 2052]]</li></ol>
<h3>Recognise unintended spread from the sign</h3>
<ul><li><b>Intrathecal or epidural.</b> Inadvertent neuraxial anaesthesia at this level quickly leads to respiratory paralysis and hypotension. [[K7 s. 2053]]</li>
<li><b>Vertebral artery.</b> Even a small amount of local anaesthetic injected into the artery causes loss of consciousness and seizures. [[K7 s. 2053]]</li>
<li><b>Adjacent nerves.</b> Horner syndrome, recurrent laryngeal nerve block and phrenic nerve block may occur. [[K7 s. 2053]]</li></ul>
<div class="note"><b>Particulate steroid must not be used.</b> [[K7 s. 2053]] The vertebral artery anatomy may be variable in this region; embolic cerebrovascular and spinal cord complications following particulate steroid injection have been reported. [[K7 s. 2053]]</div></section>
<section class="wrap blk ders-sec" id="ag01f-govde"><h2>What does spread change in thoracic and lumbar blocks?</h2>
<p class="intro">In the thorax, involvement of both the dorsal and the ventral ramus determines the area in which the block relieves pain; in the lumbar region, it is important for diagnostic interpretation that the spread remains at a single level. [[K7 s. 2053–2054]]</p>
${ag01fSekil('yayilim','Choose the region and the aim to compare the spread')}
<h3>Thoracic region</h3>
<p>Because the scapula makes the intercostal approach difficult at the upper thoracic levels, these dermatomes can be blocked by the paravertebral route. [[K7 s. 2053]] Pain arising from the thoracic spine, the chest wall or the abdominal wall may respond to this block. [[K7 s. 2053–2054]]</p>
<ul><li><b>Pain indications.</b> Vertebral compression fracture, proximal rib fracture and acute herpes zoster are among the examples. [[K7 s. 2053–2054]]</li>
<li><b>Surgical use.</b> It is also commonly used in breast surgery for intraoperative anaesthesia and postoperative pain management. [[K7 s. 2054]] <a href="#/dersler/klinik/23g">Technique of chest wall blocks →</a></li></ul>
<h3>Lumbar region</h3>
<p>A lumbar paravertebral block may be useful in evaluating pain arising from diseases involving the lumbar spine or spinal nerves. [[K7 s. 2054]] The lumbar spinal nerves leave the intervertebral foramina below the pedicles and transverse processes and enter the psoas compartment. [[K7 s. 2054]] The compartment is bounded anteriorly by the psoas fascia, posteriorly by the quadratus lumborum fascia and medially by the vertebral bodies. [[K7 s. 2054]] <a href="#/dersler/anatomi/04d">Thoracic nerves and the lumbar plexus →</a></p>
<ul><li><b>Technique.</b> The approach is similar to the thoracic paravertebral block; a 22 G needle 8 cm long is usually used, and radiographic confirmation of the level is helpful. [[K7 s. 2054]]</li>
<li><b>Volume.</b> In the diagnostic procedure only 2 mL of local anaesthetic is given at each level; higher volumes may block several levels. [[K7 s. 2054]] Larger volumes are chosen for treatment or for a complete somatic and sympathetic block of the lumbar nerves. [[K7 s. 2054]]</li>
<li><b>Neuraxial spread.</b> The main complication is inadvertent intrathecal or epidural anaesthesia. [[K7 s. 2055]]</li>
<li><b>Nerve contact.</b> Contact with a nerve during needle placement may cause paraesthesia; some clinicians recommend a blunt-tipped needle on the theory that it reduces the risk of intraneural injection. [[K7 s. 2055]]</li>
<li><b>Intravascular injection.</b> Digital subtraction angiography with radiopaque contrast may reduce the risk of intravascular injection of local anaesthetic or steroid. [[K7 s. 2055]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01f-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01f-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><b>Opening question</b><p>A patient with occipital neuralgia describes marked but temporary relief after a nerve block. [[K7 s. 2049–2050]] Explain which two nerves you evaluate, how you distinguish the targets, and which long-term option you could discuss with the patient.</p></div>
<h3>Answer outline</h3><ol><li>Occipital block can be diagnostic and therapeutic; the greater nerve arises from the dorsal primary rami of C2–C3, the lesser nerve from the ventral rami of the same roots. [[K7 s. 2049]]</li>
<li>I look for the greater nerve on the superior nuchal line, about 3 cm lateral to the occipital protuberance and just medial to the occipital artery. [[K7 s. 2050]] The lesser nerve lies 2–3 cm more lateral along the same ridge. [[K7 s. 2050]]</li>
<li>Ultrasound may help to distinguish the nerves; intravascular injection is rarely seen. [[K7 s. 2050]]</li>
<li>Because of the good but temporary response, implantation of an occipital nerve stimulator may provide longer-lasting analgesia. [[K7 s. 2050]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Mark the occipital protuberance on the superior nuchal line; place the two nerves and the palpable artery from medial to lateral. [[K7 s. 2050]]</div>
<p><b>Additional questions.</b> After a block, by how much can analgesia outlast the expected duration of action of the local anaesthetic? [[K7 s. 2042]] In a suprascapular block chosen for pain of shoulder origin, which complication may develop if the needle is advanced too far anteriorly? [[K7 s. 2051–2052]]</p></section>
<section class="wrap blk ders-sec" id="ag01f-ozet"><h2>Summary</h2><ul class="ozet">
<li>Reduction of pain after a diagnostic block suggests that a series of therapeutic blocks may be beneficial. [[K7 s. 2042]]</li>
<li>The distribution of trigeminal pain determines the choice of ganglion, main branch or terminal branch. [[K7 s. 2043]] Fluoroscopy is mandatory in a block of the Gasserian ganglion. [[K7 s. 2045]]</li>
<li>In a cervical paravertebral block, the vertebral artery anatomy may be variable and particulate steroid must not be used. [[K7 s. 2053]]</li>
<li>A thoracic block involves both primary rami; in a diagnostic lumbar block, only 2 mL is given at each level to limit spread to adjacent levels. [[K7 s. 2053–2054]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01f"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/01e">← Pharmacological treatment of chronic pain</a><a href="#/dersler/agri/01g">Next: Medial branch, transsacral, pudendal and sympathetic blocks →</a></nav></section>`
};
