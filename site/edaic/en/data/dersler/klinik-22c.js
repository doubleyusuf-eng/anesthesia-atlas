VERI.sorular = VERI.sorular || {};
const KL22C_OKUMA = {
  oturus: [
    'Follow the convex contour of the back. Lumbar flexion brings the spine closer to the skin and widens the interlaminar window between adjacent spinous processes. [[K7 s. 1817–1819]]',
    'Note where the elbow rests on the thigh. The patient can also rest their elbows on a bedside table or hug a pillow. [[K7 s. 1817]]'
  ],
  giris: [
    'Find the spinous process of the upper vertebra. For paramedian entry, the skin wheal is placed 2 cm lateral to the lower edge of this process. [[K7 s. 1821–1822]]',
    'Follow the lamina adjacent to the needle. With paramedian entry, whether contact is superficial or deep helps to estimate which part of the lower lamina has been reached. [[K7 s. 1822–1823]]',
    'The needle advances from lateral towards the midline. Low resistance in the first part, within the paraspinous muscle, is consistent with this route of entry. [[K7 s. 1822]]'
  ],
  uclar: [
    'Note that the cutting face is open right up to the tip. With the Quincke needle the solution is delivered through this terminal opening. [[K7 s. 1824]]',
    'Find the rounded tip and the side opening of the Whitacre needle separately. The exit point of the drug is not the very end of the needle. [[K7 s. 1824]]',
    'Follow the long window of the Sprotte needle. When the part near the tip has crossed the dura, CSF may flow; if the proximal part is outside, the whole dose may not reach the intrathecal space. [[K7 s. 1824]]'
  ],
  temas: [
    'Feeling bone while still superficial in the midline suggests that the needle is resting on the lower spinous process and needs to be redirected. [[K7 s. 1821]]',
    'With deeper midline contact, the likely obstacle is the upper spinous process. [[K7 s. 1821]] If the needle has deviated from the midline, it may also hit the lamina at the same depth. [[K7 s. 1821]]',
    'On the paramedian route, superficial contact is consistent with the medial part of the lower lamina. [[K7 s. 1822]] Redirect the needle mainly upwards and, if needed, slightly laterally. [[K7 s. 1822]]',
    'On the paramedian route, deep contact suggests that you are more lateral on the lamina. [[K7 s. 1822–1823]] Change direction mainly towards the midline, and keep any additional cephalad angle slight. [[K7 s. 1822]]'
  ],
  barisite: [
    'With the head down, a heavy solution moves towards the head while a light solution goes towards the feet. [[K7 s. 1826]] An isobaric solution tends to stay at the level of injection. [[K7 s. 1826]]',
    'When the head is raised, the end that is lowest relative to gravity changes. [[K7 s. 1826]] A hyperbaric solution goes caudad and a hypobaric solution goes cephalad. [[K7 s. 1826]]',
    'If the lateral position is maintained, the comparison is between the lower and upper sides. [[K7 s. 1826]] The effect of a hyperbaric solution increases on the lower side, while a hypobaric solution reaches a higher level on the upper side. [[K7 s. 1826]]'
  ],
  sure: [
    'For day surgery, when 30 mg of 1.5% mepivacaine is chosen, the table reports T9 and 1–2 hours. [[K7 s. 1830]] Adding 10 µg of fentanyl to this dose may help the block last long enough for surgery. [[K7 s. 1830]]',
    'When 45 mg is chosen, the reported level is T6 and the duration is 1.5–3 hours. [[K7 s. 1830]] The comparison is for plain mepivacaine; adding adrenaline is not recommended. [[K7 s. 1830]]',
    'When 60 mg is chosen, the table shows T5 and 2–3.5 hours. [[K7 s. 1830]] Every 15 mg change can alter the timing of recovery milestones by about 20–30 minutes. [[K7 s. 1830]]'
  ],
  hedef: [
    'If the patient receives a hyperbaric drug while seated and remains seated for 3–5 minutes, a saddle block limited to the lower lumbar and sacral nerves can be obtained. [[K7 s. 1831]]',
    'If the patient is laid supine immediately after injection in the sitting position, the hyperbaric drug moves cephalad towards the dependent part of the thoracolumbar curve. [[K7 s. 1831]]',
    'If the patient remains on their side with the operative side down for about 5 minutes after injection, the hyperbaric drug tends to produce a higher and denser block on that side. [[K7 s. 1831]]'
  ]
};
(function () {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl22c-1'] = soru(1, 'Assess the statements about surface landmarks and needle approaches.', '[[K7 s. 1815–1823]]', [
    ['In the cervical region, the first spinous process palpated is C7.', false, 'The first one palpated is C2; the most prominent is C7. [[K7 s. 1816]]'],
    ['With the arms at the sides, the inferior angle of the scapula is usually at the T7 level.', true, 'In this position the T7 spinous process lines up with the inferior angle of the scapula. [[K7 s. 1816]]'],
    ['On the paramedian route, the needle first passes through most of the interspinous ligaments.', false, 'Entry is lateral to these ligaments, and the needle passes through the paraspinous muscles. [[K7 s. 1821–1822]]'],
    ['Superficial bone contact in the midline suggests the lower spinous process.', true, 'With deep contact, the upper spinous process or the lamina is considered. [[K7 s. 1821]]'],
    ['Pulse oximetry alone meets the minimum monitoring requirements for labour analgesia.', false, 'Blood pressure is also monitored. [[K7 s. 1815]]']
  ]);
  VERI.sorular['kl22c-2'] = soru(2, 'Assess the statements about spinal needles and intrathecal placement.', '[[K7 s. 1824–1825]]', [
    ['With a Quincke needle, the drug is injected through the tip.', true, 'The sharp tip of the Quincke needle is also the injection opening. [[K7 s. 1824]]'],
    ['With the Sprotte needle, free CSF flow proves that the whole side opening has crossed the dura.', false, 'CSF may be obtained even if only the distal part of the opening is intrathecal. [[K7 s. 1824]]'],
    ['A stylet that completely fills the lumen prevents epithelial cells from being carried along the needle tract.', true, 'The stylet closes the lumen through which cells could be carried into the subarachnoid space. [[K7 s. 1824]]'],
    ['If CSF cannot be aspirated once the syringe is attached, the needle may have moved.', true, 'If CSF flows freely at first but can no longer be aspirated, the needle has probably moved. [[K7 s. 1825]]'],
    ['With persistent paraesthesia, the needle should be withdrawn and redirected.', true, 'Persistent paraesthesia or pain during injection requires this approach. [[K7 s. 1825]]']
  ]);
  VERI.sorular['kl22c-3'] = soru(3, 'Assess the statements about the spread and duration of spinal block.', '[[K7 s. 1826–1831]]', [
    ['In the head-down position, a hypobaric solution spreads cephalad.', false, 'With the head down, a hypobaric solution goes caudad. [[K7 s. 1826]]'],
    ['With the same dose, wider dermatomal spread is expected as lumbar CSF volume falls.', true, 'Lumbar CSF volume and dermatomal spread are inversely related. [[K7 s. 1829]]'],
    ['Turning supine immediately after a hyperbaric injection in the sitting position may increase cephalad spread.', true, 'The drug moves to the dependent part of the thoracolumbar curve. [[K7 s. 1831]]'],
    ['Adrenaline prolongs ropivacaine block.', false, 'No prolongation with adrenaline is reported for ropivacaine. [[K7 s. 1830]]'],
    ['Phenylephrine can prolong tetracaine block.', true, 'The table reports this prolongation for tetracaine but not for bupivacaine. [[K7 s. 1830]]']
  ]);

  const nav = [['hazirlik','Preparation and position'],['yol','Route of entry'],['igne','Needle and CSF'],['yayilim','Baricity and spread'],['ilac','Drug and dose'],['hedef','Surgical target'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head"><h3>'+ad+'</h3></div><div data-viz="kl22c_'+id+'">'+KL22C_OKUMA[id].map(m=>'<p>'+m+'</p>').join('')+'</div><p class="viz-cap" aria-live="polite"></p></div>';
  const kart = (ad, metin) => '<article class="card"><h4>'+ad+'</h4><p>'+metin+'</p></article>';
  const doz = (ad, satirlar) => kart(ad, satirlar.map(s=>s+' [[K7 s. 1830]]').join('<br>'));
  SAYFALAR['dersler/klinik/22c'] = {
    grup:'dersler', eyebrow:'Clinical · Chapter 22 · Lesson 22c', baslik:'Neuraxial techniques and spinal anaesthesia',
    lede:'How do you find the midline? Even when the needle is in the right place, why might the drug not reach the level you expect?',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad])=>'<button type="button" data-scroll="kl22c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl22c-hazirlik"><h2>Preparation, surface landmarks and position</h2>
<p class="intro">Where a neuraxial block is performed, the drugs and equipment needed for intubation, resuscitation and general anaesthesia must be immediately available. [[K7 s. 1815]]</p>
${sekil('oturus','Identify lumbar flexion in the seated patient')}
<p>Telling the patient what to expect during the procedure reduces anxiety, and appropriate preparation and premedication make the block easier to perform. [[K7 s. 1815]] This explanation is especially important when no premedication is given, as is common in obstetric anaesthesia. [[K7 s. 1815]] Supplemental oxygen by face mask or nasal cannula may be needed to prevent hypoxaemia during sedation. [[K7 s. 1815]]</p>
<ul><li><b>Labour analgesia.</b> Minimum monitoring includes blood pressure measurement and pulse oximetry. [[K7 s. 1815]]</li><li><b>Surgical anaesthesia.</b> The same monitoring as for general anaesthesia is applied during the block. [[K7 s. 1815]]</li></ul>
<h3>Which surface landmarks identify each spinal level?</h3>
<p>Find the midline by palpating the spinous processes, then identify the interspace by counting up or down from a reference point. [[K7 s. 1815–1816]] If the landmarks are easily identified, ultrasound adds less. [[K7 s. 1815]]</p>
<ul><li><b>Neck.</b> The first spinous process felt with the finger is C2, and the most prominent one is C7 (vertebra prominens). [[K7 s. 1816]]</li><li><b>Scapula.</b> With the arms at the sides of the trunk, the inferior angles of the scapulae are usually in the same plane as the T7 spinous process. [[K7 s. 1816]]</li><li><b>Iliac crests.</b> Tuffier's line, joining the highest points of the two crests, passes through the body of L4 or the L4–L5 interspace in most patients. [[K7 s. 1816]]</li><li><b>Sacrum.</b> The line joining the posterior superior iliac spines crosses the posterior S2 foramina. [[K7 s. 1816]] The sacrum is easy to palpate in thin people. [[K7 s. 1816]] The sacral hiatus, the site of caudal entry, is felt as a depression over the coccyx, just above or between the gluteal folds. [[K7 s. 1816]]</li></ul>
<h3>The space gained by position</h3>
<div class="kl22c-kartlar">
${kart('Sitting','Especially in obese patients, the midline can be found more easily than in the lateral position. [[K7 s. 1817]] The patient can rest the elbows on the thighs or on a bedside table, or hug a pillow. [[K7 s. 1817]] An assistant can help the patient to round the back. [[K7 s. 1818]] Flexion widens the target between adjacent processes and brings the spine closer to the skin. [[K7 s. 1817–1819]]')}
${kart('Lateral','Many clinicians prefer the lateral decubitus position. [[K7 s. 1819]] The patient draws the knees up towards the abdomen or chest, and an assistant helps the patient to adopt and maintain this fetal position. [[K7 s. 1819–1820]]')}
${kart('Buie’s position','For anorectal procedures, the block with an isobaric or hypobaric solution can be performed in the jackknife position in which the operation will be done. [[K7 s. 1820]] The patient does not need to be moved after the block, but because cerebrospinal fluid (CSF) does not flow freely, subarachnoid placement is confirmed by aspiration. [[K7 s. 1820]] When fluoroscopy is needed, the prone position is usually used. [[K7 s. 1820]]')}
</div></section>
<section class="wrap blk ders-sec" id="kl22c-yol"><h2>Midline or paramedian route?</h2>
<p class="intro">A needle advancing in the midline meets increasing resistance as it passes through ligaments, whereas with paramedian entry little resistance may be felt initially within the paraspinous muscle. [[K7 s. 1821–1822]]</p>
${sekil('temas','What does depth tell you when you meet bone?')}
<p>First palpate the spine and position the patient so that a needle advancing parallel to the floor stays in the midline at depth too. [[K7 s. 1821]] Prepare the area with a suitable antibacterial solution and apply a fenestrated sterile drape. [[K7 s. 1821]] When the solution has dried, palpate again the depression between the two spinous processes at the chosen level. [[K7 s. 1821]]</p>
<ol><li><b>Skin and direction.</b> Raise an intradermal wheal of local anaesthetic at the chosen interspace with a 25 G needle; a longer needle can be used for deeper infiltration. [[K7 s. 1821]] Keep the needle in the midline and angle it slightly cephalad. [[K7 s. 1821]] Cervical and lumbar processes are close to horizontal; in full flexion, for epidural entry the needle is given a slight cephalad angle or none. [[K7 s. 1815–1816]] Thoracic processes slope caudad and may overlap, so a more marked cephalad angle is needed there. [[K7 s. 1816]]</li>
<li><b>First resistance.</b> In the subcutaneous tissue the needle advances with little resistance; when it enters the supraspinous and interspinous ligaments resistance increases and the needle feels more firmly anchored in the back. [[K7 s. 1821]] If bone is met superficially, think of the lower spinous process; if deep, think of the upper process when you are in the midline and of the lamina when you are lateral, and change direction accordingly. [[K7 s. 1821]]</li>
<li><b>Ligamentum flavum and beyond.</b> Resistance increases markedly on entering the ligamentum flavum. [[K7 s. 1821]] For epidural entry, once the ligament is crossed, resistance to injection of air or saline is suddenly lost. [[K7 s. 1821]] For spinal entry, the needle also crosses the epidural space, and when it pierces the dura and arachnoid free CSF flow is seen. [[K7 s. 1821]]</li></ol>
<h3>Paramedian entry and imaging</h3>
${sekil('giris','Bony landmarks adjacent to the paramedian needle path')}
<p>If severe arthritis, kyphoscoliosis or previous spinal surgery makes positioning difficult, the paramedian route can be chosen. [[K7 s. 1821]] Some clinicians use this route routinely for thoracic epidural puncture. [[K7 s. 1821]] After sterile preparation, the skin wheal is raised <b>2 cm lateral</b> to the lower edge of the upper spinous process of the target interspace. [[K7 s. 1821–1822]]</p>
<p>The needle passes lateral to most of the interspinous ligaments and is advanced towards the midline at an angle of <b>10–25°</b>. [[K7 s. 1822]] With superficial contact, the likely obstacle is the medial part of the lower lamina; redirect mainly upwards, and slightly lateral if needed. [[K7 s. 1822–1823]] With deep contact, think of the lateral part of the lower lamina and aim the needle slightly cephalad and more towards the midline. [[K7 s. 1822–1823]]</p>
<p>Ultrasound has not changed the practice of neuraxial blockade as much as it has some other procedures. [[K7 s. 1824]] If palpation is inadequate, ultrasound can help in choosing the level and interspace, but recognising these structures requires special training. [[K7 s. 1824]] On a lumbar paramedian longitudinal view, the ligamentum flavum, posterior and anterior dura, and posterior longitudinal ligament can be distinguished. [[K7 s. 1816]] Some clinicians perform thoracic epidural procedures under fluoroscopy and confirm placement with radiocontrast. [[K7 s. 1824]]</p></section>
<section class="wrap blk ders-sec" id="kl22c-igne"><h2>Spinal needles, catheters and confirmation of placement</h2>
<p class="intro">CSF coming from the needle confirms dural puncture, but with a needle with a long side opening it does not in itself show that the whole dose will be given intrathecally. [[K7 s. 1824–1825]]</p>
${sekil('uclar','Match the needle tip with the opening from which the drug emerges')}
<p>Spinal needles differ in gauge, length, tip shape and bevel. [[K7 s. 1824]] Every needle has a removable stylet that completely fills the lumen, which prevents epithelial cells being carried into the subarachnoid space. [[K7 s. 1824]] The basic distinction is between the cutting tip and the blunt pencil-point tip. [[K7 s. 1824]]</p>
<ul><li><b>Quincke.</b> With the cutting needle, injection is made through the opening at the tip. [[K7 s. 1824]]</li><li><b>Whitacre.</b> The pencil-point tip is rounded and injection is made through the side opening. [[K7 s. 1824]] The introduction of blunt tips has markedly reduced the incidence of post-dural puncture headache, and the risk is generally lower with finer needles too. [[K7 s. 1824]]</li><li><b>Sprotte.</b> The long side opening gives stronger CSF flow than needles of similar gauge. [[K7 s. 1824]] If the distal part of the opening is intrathecal and the proximal part lies outside the dura, part of the drug is left outside despite free CSF, and the block may fail. [[K7 s. 1824]]</li></ul>
<h3>From two "pops" to the sensory level</h3>
<p>In spinal anaesthesia, a midline or paramedian approach can be used in the sitting, lateral or prone position. [[K7 s. 1825]] Of the two distinct ‘pops’ felt as the needle advances, the first corresponds to the ligamentum flavum and the second to the dura–arachnoid membrane. [[K7 s. 1825]] Remove the stylet and check for free CSF flow; with a fine needle, aspiration may be needed to show CSF. [[K7 s. 1825]] The book uses the phrase "&lt;25 gauge" for a fine needle. [[K7 s. 1825]]</p>
<p>If CSF flows at first but cannot be aspirated after the syringe is attached, the needle has probably moved. [[K7 s. 1825]] If paraesthesia persists or pain occurs during injection, withdraw the needle and redirect it. [[K7 s. 1825]] Assess the sensory limit of the block along the dermatomes with a blunt needle or ice. [[K7 s. 1823]]</p>
<div class="note"><b>Label the catheter route.</b> If accidental dural puncture occurs during epidural entry, a larger catheter designed for epidural use is often used for continuous spinal anaesthesia. [[K7 s. 1825]] To prevent overdose, it must be clearly stated that the catheter is in the subarachnoid space. [[K7 s. 1825]]</div></section>

<section class="wrap blk ders-sec" id="kl22c-yayilim"><h2>Baricity, gravity and lumbar CSF volume</h2>
<p class="intro">To predict the block level, first consider together the density of the solution relative to CSF, the position during and immediately after injection, the drug dose and the level of entry. [[K7 s. 1826–1827]]</p>
${sekil('barisite','Compare the direction of three solutions in the same position')}
<p>Baricity expresses the density of the local anaesthetic relative to CSF; the specific gravity of CSF at 37 °C is 1.003–1.008. [[K7 s. 1826]] Adding glucose can make the solution hyperbaric, and adding sterile water or fentanyl can make it hypobaric. [[K7 s. 1826]] Anaesthetics without glucose can be mixed with CSF at least 1:1 to obtain an isobaric mixture. [[K7 s. 1826]]</p>
<ul><li><b>Head down.</b> A hyperbaric drug, denser than CSF, moves cephalad, and a hypobaric drug, less dense, moves caudad. [[K7 s. 1826]]</li><li><b>Head up.</b> The end that is lowest relative to gravity is now caudad; a hyperbaric drug settles caudad and a hypobaric drug rises cephalad. [[K7 s. 1826]]</li><li><b>Lateral decubitus.</b> If the lateral position is maintained, a hyperbaric solution produces a stronger block on the lower side, while a hypobaric solution may reach a higher level on the upper side. [[K7 s. 1826]] An isobaric solution tends to stay at the level of injection. [[K7 s. 1826]]</li></ul>
<h3>How does specific gravity change when the preparation changes?</h3>
<p>Read the plain and dextrose preparations of the same agent separately; the values below are the specific gravities used to interpret how the drug moves relative to CSF. [[K7 s. 1826–1827]]</p>
<table class="tbl kl22c-tablo"><thead><tr><th>Drug</th><th>Preparation and specific gravity</th></tr></thead><tbody>
<tr><th>Bupivacaine</th><td>0.5% plain → 0.9990–1.0058 [[K7 s. 1827]]<br>0.5% in 8.25% dextrose → 1.0227–1.0278 [[K7 s. 1827]]</td></tr>
<tr><th>Lidocaine</th><td>2% plain → 1.0004–1.0066 [[K7 s. 1827]]<br>5% in 7.5% dextrose → 1.0262–1.0333 [[K7 s. 1827]]</td></tr>
<tr><th>Tetracaine</th><td>0.5% in water → 0.9977–0.9997 [[K7 s. 1827]]<br>0.5% in 5% dextrose in water → 1.0133–1.0203 [[K7 s. 1827]]</td></tr></tbody></table>
<h3>Why does the level vary when the dose is the same?</h3>
<p>A higher dose or a more cephalad injection site generally results in a higher block. [[K7 s. 1826]] An injection made with the needle orifice or side opening facing cephalad can also produce a higher level than one directed laterally or caudad. [[K7 s. 1826]] Height, age, CSF, spinal curvature, drug volume, intra-abdominal pressure, needle direction and pregnancy are other determinants. [[K7 s. 1826–1827]]</p>
<div class="kl22c-kartlar">
${kart('Normal curvature','In the supine patient, a hyperbaric solution goes to the dependent thoracic region of the spinal canal, usually the T4–T8 region. [[K7 s. 1827]] The figure in the book shows the lowest point mostly between T5 and T7. [[K7 s. 1828]] For normal anatomy, the text gives the apex of the thoracolumbar curve as T4, and a supine hyperbaric block is expected to stay at or below T4. [[K7 s. 1827]]')}
${kart('Scoliosis or kyphoscoliosis','Rotation and angulation of the vertebral bodies and spinous processes make it difficult to find the midline and the interlaminar space. [[K7 s. 1827–1828]] It may help to review spinal radiographs beforehand, and with severe curvature the paramedian route may be preferred for lumbar entry. [[K7 s. 1828]] The contour of the subarachnoid space is also altered, which affects the final block level. [[K7 s. 1828]]')}
${kart('Previous spinal surgery','At the level of laminectomy or fusion it may be hard to distinguish the interspinous and interlaminar spaces. [[K7 s. 1828]] The paramedian route may be easier, or entry above the operative site may be chosen. [[K7 s. 1828]] Because of post-surgical anatomy the block may be incomplete or its level may differ from that expected. [[K7 s. 1828]]')}
${kart('Intra-abdominal pressure and pregnancy','As lumbar CSF volume falls, the same injected volume spreads over more dermatomes. [[K7 s. 1829]] In pregnancy, ascites and large abdominal tumours, increased pressure may engorge the epidural veins and reduce CSF volume. [[K7 s. 1829]] In the term parturient, especially when the block is started in the lateral position, some clinicians reduce the dose by one third compared with a non-pregnant patient. [[K7 s. 1829]]')}
${kart('Age and severe deformity','The higher block seen in the elderly with the same dose is probably explained by the fall in CSF volume with age. [[K7 s. 1829]] In severe kyphosis or kyphoscoliosis CSF volume may also be reduced, and the level is often higher than expected, especially with the hypobaric technique or rapid injection. [[K7 s. 1829]]')}
</div></section>
<section class="wrap blk ders-sec" id="kl22c-ilac"><h2>Spinal anaesthetics and adjuvants</h2>
<p class="intro">Only preservative-free local anaesthetic solutions are used for spinal anaesthesia, and of the many agents used in the past, a limited group is preferred today. [[K7 s. 1829]]</p>
${sekil('sure','Choose the mepivacaine dose and read the level and duration')}
<p>Read the preparation, dose and procedure together. The durations below are in hours, and block durations with added adrenaline are shown only where the book reports them. [[K7 s. 1830]] For the mechanism of action of local anaesthetics you can go to the <a href="#/dersler/farmakoloji/11a">pharmacology lesson</a>.</p>
<div class="kl22c-kartlar">
${doz('2-Chloroprocaine',['30–60 mg of a 1%, 2% or 3% preparation is given, with a T8 level for day surgery and a duration of 1–2 hours when used plain.','Adrenaline is not recommended because of flu-like symptoms.'])}
${doz('Lidocaine',['For day-case procedures, 40–50 mg of the 2% solution is reported to produce a T8 block lasting 1–2 hours when used plain.','Adding adrenaline is not recommended because its contribution is limited.'])}
${doz('Mepivacaine',['The 1.5% preparation is listed for day surgery, knee arthroscopy and transurethral resection of the prostate.','30 mg gives T9 and 1–2 hours, 45 mg gives T6 and 1.5–3 hours, and 60 mg gives T5 and 2–3.5 hours.','Mepivacaine is an alternative to lidocaine, but transient neurological symptoms can also occur with it, and adding adrenaline is not recommended.','Every 15 mg change in dose brings forward or delays reaching the day-surgery recovery milestones by 20–30 minutes.','Fentanyl 10 µg prolongs the surgical block, does not prolong day-surgery recovery time, and is probably appropriate to add to 30 mg mepivacaine for adequate duration.'])}
${doz('Bupivacaine · 0.5%',['The reported block duration is 1–2 hours with 7.5 mg for day-case lower limb surgery and 2 hours with 10 mg for total hip or knee arthroplasty or open reduction and internal fixation of the femur.','For 15 mg the duration is 3 hours when used plain and 4–5 hours with adrenaline.'])}
${doz('Bupivacaine · 0.75% in 8.25% dextrose',['For the perineum and lower limb, 4–10 mg gives a duration of 1.5–2 hours when used plain and 1.5–2.5 hours with adrenaline.','12–14 mg is listed for the lower abdomen and 12–18 mg for the upper abdomen.','In unilateral day-case knee surgery, 4–5 mg may be effective; in this example the patient is positioned on their side with the operative side down for 6 minutes after the block.'])}
${doz('Ropivacaine',['From the 0.5% or 0.75% solution, 15–17.5 mg is reported to give T10 and 2–3 hours, and 18–22.5 mg to give T8 and 3–4 hours.','From an equal-volume mixture of 1% ropivacaine and 10% dextrose, 18–22.5 mg gives T4 and 1.5–2 hours.','Adrenaline does not prolong ropivacaine block.'])}
${doz('Tetracaine',['In the 0.5% hyperbaric solution made from 1% tetracaine and 10% dextrose, 4–8 mg is listed for the perineum or lower limb.','In this dose range the duration is 1.5–2 hours when used plain and 3.5–4 hours with adrenaline.','10–12 mg is given for the lower abdomen and 10–16 mg for the upper abdomen.'])}
</div><h3>What an adjuvant adds, and what it costs</h3>
<p>Opioids, clonidine and vasoconstrictors (α-adrenergic agonists, adrenaline) can improve block quality, prolong its duration, or do both. [[K7 s. 1829]] Vasoconstrictors appear to slow the uptake of the local anaesthetic from CSF and may have a weak spinal analgesic effect. [[K7 s. 1829]]</p>
<ul><li><b>Opioids.</b> Fentanyl 10–25 µg is reported to give 1–2 hours, sufentanil 1.25–5 µg 1 hour, and morphine 125–250 µg 4–24 hours. [[K7 s. 1830]] Pruritus, nausea, urinary retention, sedation, ileus and respiratory depression may occur. [[K7 s. 1830]] With morphine respiratory depression may be delayed, and the dose is reduced in the elderly or in those with sleep apnoea. [[K7 s. 1830]]</li>
<li><b>Adrenaline.</b> 0.1–0.2 mg (100–200 µg) prolongs the contact time of the nerve with the local anaesthetic, and α-adrenergic modulation also contributes. [[K7 s. 1829–1830]]</li>
<li><b>Phenylephrine.</b> 1000–2000 µg prolongs the effect of tetracaine more than adrenaline does, but does not prolong the bupivacaine block. [[K7 s. 1830]] Hypotension and transient neurological symptoms may occur. [[K7 s. 1830]]</li>
<li><b>Clonidine.</b> 15–150 µg prolongs motor and sensory block and may cause hypotension and sedation. [[K7 s. 1830]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22c-hedef"><h2>Maintaining position according to the surgical target</h2>
<p class="intro">In hyperbaric spinal anaesthesia, the position immediately after injection affects the distribution of the block at the surgical site. [[K7 s. 1830–1831]]</p>
${sekil('hedef','Choose the target and follow the position after injection')}
<p>The book notes that until recently the hyperbaric technique was used more often in North America than isobaric or hypobaric techniques. [[K7 s. 1830]] The same drug, given to a seated patient, goes to different targets depending on the position in the following minutes. [[K7 s. 1831]]</p>
<ul><li><b>Saddle block.</b> If the patient stays seated for 3–5 minutes after hyperbaric injection, the block may remain limited to the lower lumbar and sacral nerves. [[K7 s. 1831]] If the patient is turned supine immediately, the drug moves further cephalad, to the dependent part of the thoracolumbar curve. [[K7 s. 1831]]</li>
<li><b>Unilateral lower limb surgery.</b> Giving the hyperbaric injection in the lateral decubitus position with the operative limb lowermost, and keeping the patient in this position for about 5 minutes, may produce a denser and higher block on that side. [[K7 s. 1831]]</li></ul>
<div class="card"><h3>Clinical example · When lying on the fractured side is difficult</h3><p>If regional anaesthesia is chosen for hip or lower limb fracture surgery, hypobaric or isobaric spinal anaesthesia may be useful, because the patient does not have to lie on the fractured limb. [[K7 s. 1831]]</p></div></section>
<section class="wrap blk ders-sec" id="kl22c-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="kl22c-1"></div><div data-viz="mtf" data-q="kl22c-2"></div><div data-viz="mtf" data-q="kl22c-3"></div></section>
<section class="wrap blk ders-sec" id="kl22c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>Spinal anaesthesia has been chosen for a hip fracture. How would you position the patient without placing them on the fractured side, how would you confirm intrathecal placement, and how would you predict the distribution of the block? [[K7 s. 1825–1826]] [[K7 s. 1831]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Prepare the intubation and resuscitation equipment, the drugs and the monitoring needed for surgical anaesthesia. [[K7 s. 1815]]</li>
<li>With a hypobaric or isobaric solution the fractured side can stay uppermost. [[K7 s. 1831]] With a hypobaric solution expect a higher block on the upper side. [[K7 s. 1826]]</li>
<li>Find the midline and interspace by palpation; in difficult anatomy consider the paramedian approach and ultrasound. [[K7 s. 1815–1816]] [[K7 s. 1821–1824]]</li>
<li>Remove the stylet and check for CSF; if there is persistent paraesthesia or pain on injection, withdraw the needle and redirect it. [[K7 s. 1825]]</li>
<li>Interpret dose, level of entry, baricity and position together, and assess the sensory limit with ice or a blunt needle. [[K7 s. 1823]] [[K7 s. 1826–1827]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Mark the lower and upper sides with the patient lying on their side, and show the directions of hyperbaric and hypobaric drugs with separate arrows. [[K7 s. 1826]]</div>
<div class="note plain"><b>Follow-up questions.</b> Why might the block fail even though CSF comes from a Sprotte needle? [[K7 s. 1824]] How does the effect of the same dose change when lumbar CSF volume falls? [[K7 s. 1829]]</div></section>
<section class="wrap blk ders-sec" id="kl22c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Flexion widens the interlaminar target, and prominent surface landmarks help in choosing the interspace. [[K7 s. 1816–1819]]</li>
<li>When interpreting bone contact, distinguish the midline from the paramedian route, and note the depth of contact. [[K7 s. 1821–1823]]</li>
<li>Free CSF flow alone does not establish that the entire long side opening is intrathecal. [[K7 s. 1824–1825]]</li>
<li>Dose, injection site, baricity and the patient's position are the main determinants of spread. [[K7 s. 1826–1827]]</li>
<li>Assess the effect of an adjuvant on block duration together with the local anaesthetic used. [[K7 s. 1829–1830]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22c"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/22b">← Neuraxial block physiology, indications–contraindications and anticoagulant guidelines</a><a href="#/dersler/klinik/22d">Next: Epidural and caudal anaesthesia →</a></nav></section>`
  };
})();
