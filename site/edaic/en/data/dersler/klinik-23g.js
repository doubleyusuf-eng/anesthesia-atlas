VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, sayfa, onermeler) => ({
    no, kok, kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. ' + sayfa + ']]',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl23g-1'] = soru(1, 'Target and safety in cervical plexus block', '1940–1943', [
    ['The superficial technique eliminates the risk of hemidiaphragmatic paralysis.', false, 'Hemidiaphragmatic paralysis can develop with both superficial and deep blocks. [[K7 s. 1940]]'],
    ['The four cutaneous branches converge at the posterior border of sternocleidomastoid.', true, 'The branches come together at about the midpoint of the distance between the mastoid and the clavicle. [[K7 s. 1941]]'],
    ['In the deep block the C1 root is targeted directly.', false, 'C1 cannot be reached directly; spread from the C2 injection is expected. [[K7 s. 1943]]'],
    ['The prominent anterior tubercle at the cricoid level helps to identify C6.', true, 'The C6 transverse process is recognised by this landmark, and counting towards the mastoid starts from here. [[K7 s. 1943]]'],
    ['Randomised studies have shown the superiority of the deep block in carotid endarterectomy.', false, 'No superiority has been shown in the quality of surgical anaesthesia. [[K7 s. 1940]] [[K7 s. 1943]]']
  ]);
  VERI.sorular['kl23g-2'] = soru(2, 'Thoracic dermatomes and the paravertebral space', '1946–1951', [
    ['With the same dose, the blood level reached in intercostal block is higher than in other nerve blocks.', true, 'The highest blood level per unit dose is seen with intercostal block. [[K7 s. 1946]]'],
    ['The parietal pleura forms the posterior boundary of the thoracic paravertebral space.', false, 'The posterior boundary is the superior costotransverse ligament and the anterolateral boundary is the parietal pleura. [[K7 s. 1948]]'],
    ['In simple mastectomy, T3 and T5 paravertebral injections can cover the T2–T6 area.', true, 'These two injection levels are chosen together in the book\'s simple mastectomy example. [[K7 s. 1948]]'],
    ['During paravertebral injection, anterior displacement of the pleura is expected.', true, 'On the ultrasound image the pleura is pushed anteriorly by the injection. [[K7 s. 1950–1951]]'],
    ['Spread to adjacent levels from a single paravertebral catheter is fixed.', false, 'Spread to more than one level from one catheter is variable. [[K7 s. 1948]]']
  ]);
  VERI.sorular['kl23g-3'] = soru(3, 'Fascial planes of the chest wall', '1951–1954', [
    ['In an ESP block, fluid should collect superficial to erector spinae.', false, 'The target lies between the deep surface of the muscle and the transverse process. [[K7 s. 1952]]'],
    ['PECS I targets the medial and lateral pectoral nerves.', true, 'These nerves are the target of the injection between pectoralis major and minor. [[K7 s. 1952]]'],
    ['For PECS II, the additional injection is made between pectoralis minor and serratus anterior.', true, 'A further 10–15 mL of local anaesthetic is given into the second plane. [[K7 s. 1952–1953]]'],
    ['In SAP block the target is deep to latissimus dorsi at the mid-axillary line.', true, 'At this line latissimus dorsi is superficial and serratus anterior is deep. [[K7 s. 1954]]'],
    ['Pneumothorax has been reported after ESP block.', true, 'This complication has been reported despite the relative simplicity of the technique. [[K7 s. 1951]]']
  ]);

  const nav = [['boyun','Cervical plexus'],['yuzey','Superficial block'],['derin','Deep block'],['govde','Trunk analgesia'],['inter','Intercostal'],['pv','Paravertebral'],['esp','ESP'],['pecs','PECS'],['sap','SAP'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const okumalar = {
    sap: [
      '<b>Shoulder on the block side.</b> With the patient prone, the shoulder on the side to be blocked is abducted. [[K7 s. 1954]]',
      '<b>Position of the arm.</b> The arm on the same side is placed behind the head. [[K7 s. 1954]]',
      '<b>Linear probe.</b> The fourth or fifth rib is followed in transverse section and the probe is moved to the mid-axillary line, where it comes to lie close to the coronal plane. [[K7 s. 1954–1955]]'
    ],
    pektoral: [
      '<b>Pectoralis major.</b> The first injection is made into the plane between the deep surface of pectoralis major and pectoralis minor. [[K7 s. 1952]]',
      '<b>PECS I plane.</b> The 10–15 mL injected here targets the medial and lateral pectoral nerves. [[K7 s. 1952]]',
      '<b>Pectoralis minor.</b> To reach the second plane, the needle passes through pectoralis minor after the first injection. [[K7 s. 1952–1953]]',
      '<b>Additional plane of PECS II.</b> A further 10–15 mL of local anaesthetic is given between pectoralis minor and serratus anterior. [[K7 s. 1952–1953]]',
      '<b>Serratus anterior.</b> Serratus anterior is identified deep to the pectoral muscles and superficial to the ribs. [[K7 s. 1952]]',
      '<b>Rib section.</b> When the pectoral muscles are followed towards their attachments, serratus anterior is seen over the third and fourth ribs. [[K7 s. 1952]]'
    ],
    boyun: [
      'Trace the cutaneous branches outwards from their common point of emergence. A superficial block where the four branches meet can provide analgesia to widely separated areas of skin. [[K7 s. 1940–1941]]',
      'Include the phrenic nerve when listing the motor branches. [[K7 s. 1940]] Even if the surgical target is the skin alone, the possibility of hemidiaphragmatic paralysis must be taken into account with the superficial approach. [[K7 s. 1940]]'
    ],
    yuzey: [
      'With the head turned to the opposite side, first locate the vein, then mark the posterior border of the muscle. [[K7 s. 1942]] The first path towards the mastoid forms the cranial half of two subcutaneous infiltrations made from the same midpoint. [[K7 s. 1942]]',
      'When the direction of the needle changes, the muscle border you use as a reference stays the same. [[K7 s. 1942]] The second volume, given caudally, spreads along the subcutaneous area on the clavicular side. [[K7 s. 1942]]',
      'In the landmark-guided field block, infiltration proceeds in two directions. With ultrasound guidance, look for the injected fluid opening the plane deep to the muscle where the round, hypoechoic nerves lie. [[K7 s. 1942–1943]]'
    ],
    derin: [
      'Before you start counting towards the mastoid, find the prominent anterior tubercle at the level of the cricoid. [[K7 s. 1943]] This C6 landmark is the starting point for recognising the neighbouring transverse processes in turn as the probe is moved cranially. [[K7 s. 1943]]',
      'Distinguish the scanning levels from the injection levels. [[K7 s. 1943]] C5 is recognised during the count, whereas local anaesthetic is given separately beside each of the C2, C3 and C4 roots. [[K7 s. 1943]]',
      'Spread seen around the C2 root is expected to reach C1 as well. [[K7 s. 1943]] Distinguish this expected spread from unwanted epidural or intrathecal spread due to the needle passing through the foramen. [[K7 s. 1943]]'
    ],
    govde: [
      'Consider whether the surgery involves only the wall of the trunk or the organs it contains as well. [[K7 s. 1944]] The coverage of the neuraxial approach includes the walls of the thorax, abdomen and pelvis together with the visceral organs in these cavities. [[K7 s. 1944]]',
      'When you target the intercostal nerve, you expect a dense block in a single thoracic dermatome. [[K7 s. 1944]] If the operative field extends over several dermatomes, a separate injection is needed for the nerve supplying each one. [[K7 s. 1946]]',
      'The aim in developing fascial plane techniques is to provide analgesia over a wider area of the body wall without the need for multiple injections on each side. [[K7 s. 1944–1945]]'
    ],
    inter: [
      'In the groove beneath the rib, the artery, vein and nerve lie side by side. [[K7 s. 1946]] That the target nerve is usually the lowest part of the bundle explains both the use of the rib margin as a reference and the proximity of vessels. [[K7 s. 1946–1947]]',
      'First contact bone, then walk the needle off the lower border. [[K7 s. 1947]] The 0.25 cm in the diagram does not show the distance between skin and rib but the approximate advance after this point. [[K7 s. 1947]]',
      'Checking for blood or air on aspiration reflects the proximity of the vessels and the underlying pleura. [[K7 s. 1946–1947]] The volume is for each target level; as the number of levels rises, the risk of toxic blood levels becomes important. [[K7 s. 1946–1947]]'
    ],
    alan: [
      'First identify the limits of the surgical field, then select the injection levels. [[K7 s. 1948]] The choice of T3 and T5 in simple mastectomy makes use of the fact that a single injection usually spreads to one or two adjacent dermatomes. [[K7 s. 1948]]',
      'If axillary lymph node dissection is also to be performed, the two levels chosen for simple mastectomy alone are not enough. [[K7 s. 1948]] In the book\'s example a T2 injection is added, and with this the C7–T2 area is targeted. [[K7 s. 1948]]',
      'In the inguinal hernia example the book gives the two ends of the area to be covered as T10 and L2. [[K7 s. 1948]] Here, distinguish a single injection point from the whole surgical field. [[K7 s. 1948]]',
      'In ventral hernia both the level and the side of the procedure matter. [[K7 s. 1948]] Injections are planned at the level corresponding to the operative field and are given separately for the two sides of the wall. [[K7 s. 1948]]'
    ],
    pv: [
      'In the landmark-guided technique, contact with bone gives the first indication of depth. [[K7 s. 1950]] Caudal redirection comes after this contact, and a change in resistance may be felt as the costotransverse ligament is passed. [[K7 s. 1950]]',
      'In the parasagittal view, the needle advances from caudal to cranial. [[K7 s. 1950]] Seeing the needle pass the costotransverse ligament and seeing the fluid push the pleura anteriorly are two complementary imaging signs. [[K7 s. 1950–1951]]',
      'With the probe in the transverse plane, the needle advances from lateral to medial. [[K7 s. 1950]] The imaging plane changes, but the target remains the paravertebral space. Observe the pleura for movement during injection. [[K7 s. 1950–1951]]'
    ],
    esp: [
      'In the upper thoracic section, distinguish trapezius, rhomboid and erector spinae muscles from superficial to deep. [[K7 s. 1951–1952]] For the block, the plane between erector spinae, the deepest of these muscles, and the bony process is targeted. [[K7 s. 1952]]',
      'In the lower thorax, latissimus dorsi lies superficial to the erector spinae group. [[K7 s. 1951]] Even though the overlying muscles change, the target is the fascial plane between erector spinae and the transverse process. [[K7 s. 1951–1952]]',
      'After the needle reaches the transverse process, follow the deep surface of the muscle. [[K7 s. 1952]] The expected appearance is spread of the drug cranially and caudally from the site of entry over several spinal levels. [[K7 s. 1952]]'
    ],
    pecs: [
      'Fluid spread between the two pectoral muscles at the level of the third rib shows the site of the first injection. [[K7 s. 1952]] This interspace is chosen because it targets the medial and lateral pectoral nerves. [[K7 s. 1952]]',
      'The modified block still targets the first plane and the needle passes through pectoralis minor. [[K7 s. 1952–1953]] Fluid from the second injection collects between pectoralis minor and serratus anterior, extending the block to additional nerves. [[K7 s. 1952–1953]]'
    ]
  };
  const sekil = (id, ad) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23g_${id}">${(okumalar[id] || []).map(m => `<p>${m}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/klinik/23g'] = {
    grup: 'dersler', eyebrow: 'Clinical · Chapter 23 · Lesson 23g',
    baslik: 'Cervical plexus and chest wall blocks (intercostal, paravertebral, ESP, PECS, SAP)',
    lede: 'What do you gain by going as far as the root in carotid surgery? Which injection covers one dermatome and which covers several levels in the chest wall? Consider the target you choose, the expected spread and the neighbouring structure at risk together.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="kl23g-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23g-boyun"><h2>Which branch and which target in the cervical plexus?</h2>
<p class="intro">The anterior rami of the C1–C4 spinal nerves form the cervical plexus just lateral to the cervical transverse processes. [[K7 s. 1940]]</p>
${sekil('boyun','Follow the branches of the plexus')}
<ul><li><b>Four cutaneous branches.</b> The lesser occipital, greater auricular, transverse cervical and supraclavicular nerves carry sensation from the jaw, neck, occiput, shoulder and part of the chest. [[K7 s. 1940–1941]]</li>
<li><b>Three main motor branches.</b> In addition to the phrenic nerve and ansa cervicalis, there is an unnamed branch to the posterior neck muscles. [[K7 s. 1940]]</li>
<li><b>Surgical field.</b> Cervical plexus block can be used in unilateral neck operations such as carotid endarterectomy. [[K7 s. 1940]] In clavicular or shoulder surgery it can complement an interscalene block for anaesthesia or analgesia. [[K7 s. 1940]]</li></ul>
<p>The superficial technique is directed at the cutaneous branches, and the deep technique at the roots emerging from the vertebral foramina. [[K7 s. 1940]] Because hemidiaphragmatic paralysis can develop with either technique, <a href="#/dersler/klinik/23b">the precautions described for interscalene block</a> apply here too. [[K7 s. 1940]]</p></section>

<section class="wrap blk ders-sec" id="kl23g-yuzey"><h2>Find the posterior border in superficial cervical block</h2>
<p class="intro">The cutaneous branches come together just behind sternocleidomastoid, at about the midpoint of its length between the clavicle and the mastoid. [[K7 s. 1941]]</p>
${sekil('yuzey','Two approaches to the same area')}
<div class="viz"><div class="viz-head"><h3>Posterior border of sternocleidomastoid and the four cutaneous branches</h3></div><div data-viz="kl23g_boyunresim"></div><p class="viz-cap" aria-live="polite">The cutaneous branches become superficial at the mastoid–clavicle midpoint of the muscle; the external jugular vein is identified. [[K7 s. 1941–1942]]</p></div>
<p>The nerves leaving this common emergence point spread to the skin of the jaw, neck, occiput and the medial part of the shoulder. [[K7 s. 1941]] The superficial block provides cutaneous analgesia for neck, anterior shoulder and clavicular procedures. [[K7 s. 1941]]</p>
<h3>Field block using surface landmarks</h3><ol>
<li>Place the patient supine with the head turned to the side opposite the block. [[K7 s. 1942]] Identifying the external jugular vein helps to prevent the needle entering the vein. [[K7 s. 1942]]</li>
<li>Ask the patient to turn the head towards the operative side against resistance and mark the posterior border of sternocleidomastoid, which becomes prominent. [[K7 s. 1942]]</li>
<li>Enter with a short needle at about the midpoint between mastoid and clavicle and give 5–10 mL of local anaesthetic subcutaneously towards the mastoid. [[K7 s. 1942]] Following the same border caudally, infiltrate a further 5–10 mL subcutaneously. [[K7 s. 1942]] Because this is a field block, a dilute solution such as 0.25% bupivacaine is suitable. [[K7 s. 1942]]</li></ol>
<h3>Fascial plane with ultrasound</h3><p>With the patient in the same position, place the high-frequency linear probe transversely over the muscle at the midpoint of the mastoid–clavicle distance. [[K7 s. 1942]] In the fascial plane deep to the muscle, the cutaneous nerves can be seen as round, hypoechoic structures. [[K7 s. 1942–1943]]</p>
<p>Direct the short needle to this plane from behind the probe. [[K7 s. 1943]] When 5–10 mL of local anaesthetic is given here, separation of the two fascial layers by fluid, that is hydrodissection, is expected. [[K7 s. 1943]]</p><details class="kl23g-sina"><summary>What does the same 5–10 mL mean in the two techniques?</summary><p>When working with surface landmarks, this amount is given towards the mastoid, and then the same amount is added in the caudal direction. [[K7 s. 1942]] With ultrasound, 5–10 mL is the volume given to separate the single fascial plane imaged deep to the muscle. [[K7 s. 1942–1943]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-derin"><h2>Recognise the root and its neighbours in deep cervical block</h2>
<p class="intro">Blocking the roots at their exit may theoretically provide denser analgesia in the deep neck tissues, but randomised studies have not shown better surgical anaesthesia for carotid endarterectomy. [[K7 s. 1940]] [[K7 s. 1943]]</p>
${sekil('derin','From the C6 landmark to root injection')}
<ol><li>Position the patient as for the superficial block and place the small curvilinear probe transversely at the side of the neck. [[K7 s. 1943]] At about the level of the cricoid cartilage, the prominent anterior tubercle identifies the C6 transverse process. [[K7 s. 1943]]</li>
<li>Moving towards the mastoid, identify the transverse processes in turn from C5 up to C2. [[K7 s. 1943]] At each of the C2, C3 and C4 levels, advance a fine needle from just behind the probe to the side of the relevant root. [[K7 s. 1943]]</li>
<li>After careful aspiration for blood, give 5 mL of local anaesthetic at each level and see it spread around the root. [[K7 s. 1943]] The C1 root, which cannot be reached directly, is expected to be blocked by drug spreading from C2. [[K7 s. 1943]]</li></ol>
<ul><li><b>Foramen.</b> If the needle enters the foramen, local anaesthetic may spread epidurally or intrathecally. [[K7 s. 1943]] Following the needle within the ultrasound plane may reduce this risk. [[K7 s. 1943]]</li>
<li><b>Vertebral artery.</b> The artery lies close to the target roots, and even a very small amount injected into it is carried directly to the brain and is likely to cause a seizure. [[K7 s. 1943]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-govde"><h2>Choose the area of the body wall that requires analgesia</h2>
<p class="intro">Neuraxial anaesthesia covers both the walls and the internal organs of the thorax, abdomen and pelvis and is regarded as the gold standard for anaesthesia and analgesia of these regions. [[K7 s. 1944]]</p>
${sekil('govde','How does coverage change when the target changes?')}
<ul><li><b>Limits of the neuraxial route.</b> K7 lists anticoagulated patients and the need for analgesia in day-case surgery among the situations that limit the use of a spinal or epidural approach. [[K7 s. 1944]] Possible problems are spinal cord or root injury, spinal cord or root ischaemia due to haematoma, severe hypotension, and epidural or meningeal infection. [[K7 s. 1944]]</li>
<li><b>Segmental blocks.</b> Paravertebral block, one of the first alternatives, provides many of the advantages of epidural analgesia but carries a risk of marked hypotension and pneumothorax. [[K7 s. 1944]] Intercostal nerve blockade produces a dense block in a single thoracic dermatome, but must be repeated for each dermatome and the pleura may be injured. [[K7 s. 1944]]</li>
<li><b>Fascial planes.</b> The aim is to obtain long-lasting analgesia with few side effects in the chest, abdominal or pelvic wall with a single injection on each side. [[K7 s. 1944–1945]] This search has developed in parallel with surgery becoming less invasive and same-day discharge becoming widespread. [[K7 s. 1945]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-inter"><h2>Assess each level separately in intercostal block</h2>
<p class="intro">After thoracic and upper abdominal surgery, and also for pain due to rib fracture, herpes zoster or cancer, a separate intercostal injection can be made to each of the relevant dermatomes. [[K7 s. 1945–1946]]</p>
${sekil('inter','From the lower border of the rib to the target')}
<p>K7 relates the origin of the intercostal nerves to the posterior and anterior rami of the thoracic spinal nerves. [[K7 s. 1946]] After leaving the foramen, the nerve runs with the intercostal artery and vein in the costal groove on the inferior border of the corresponding rib. [[K7 s. 1946]] The nerve is usually the lowest structure of the bundle between the internal and innermost intercostal muscles. [[K7 s. 1946]] Branches arising along its course carry sensory information from its dermatome. [[K7 s. 1946]]</p>
<div class="note plain"><b>Atlas note.</b> The book states that the intercostal nerves arise from the posterior and anterior rami; in fact the intercostal nerves are the continuation of the anterior (ventral) rami of the T1–T11 spinal nerves, and the posterior ramus goes to the back.</div>
<ol><li>The patient may lie on the side, supine or prone. [[K7 s. 1947]] Palpate the ribs at the mid- and posterior axillary lines and mark the target levels. [[K7 s. 1947]]</li>
<li>Touch bone with a fine needle at the lower border of the chosen rib, then walk the needle off the inferior edge of the rib and advance about 0.25 cm. [[K7 s. 1947]] Check by aspiration for blood or air and give 3–5 mL of local anaesthetic at each level. [[K7 s. 1947]]</li>
<li>With ultrasound guidance, it may be possible to reach several levels through a single skin entry by redirecting a long needle. [[K7 s. 1947–1948]]</li></ol>
<ul><li><b>Systemic absorption.</b> Compared at equal doses, it is the nerve block with the highest blood level of local anaesthetic. [[K7 s. 1946]] The possibility of reaching toxic blood levels should be kept in mind with multilevel procedures. [[K7 s. 1946]]</li>
<li><b>Vessels and pleura.</b> The proximity of the artery and vein increases the risk of intravascular injection, and the pleura immediately beneath the bundle is at risk of injury leading to pneumothorax. [[K7 s. 1946]] For this reason the complication rate is among the highest of the peripheral blocks. [[K7 s. 1946]]</li>
<li><b>Duration.</b> The high blood flow causes the drug to be cleared rapidly from the tissue and the effect to be short. [[K7 s. 1946]] Placing a perineural catheter is difficult. [[K7 s. 1946]] With the spread of ultrasound and fascial plane blocks, approaches covering a wide chest wall area with a single injection have largely replaced intercostal block. [[K7 s. 1946]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-pv"><h2>Select paravertebral injection levels according to the surgical field</h2>
<p class="intro">Paravertebral injection generally spreads one to two dermatomes above and below the entry level, so a wide operative field may require several injections. [[K7 s. 1948]]</p>
${sekil('alan','Choose the operation and compare the coverage')}
<p>Surgical anaesthesia or postoperative analgesia can be provided in thoracic or abdominal wall surgery. [[K7 s. 1948]] Examples include mastectomy, inguinal or abdominal hernia repair, and more invasive unilateral abdominal procedures such as open nephrectomy or cholecystectomy. [[K7 s. 1948]]</p>
<ul><li><b>Simple mastectomy.</b> Injections at the T3 and T5 levels are expected to be sufficient for the T2–T6 dermatomes. [[K7 s. 1948]]</li>
<li><b>Axillary lymph node dissection.</b> K7 describes an additional injection at T2 to cover the C7–T2 dermatomes. [[K7 s. 1948]]</li>
<li><b>Hernia.</b> In inguinal hernia repair, T10–L2 must be covered. [[K7 s. 1948]] In ventral hernia, bilateral injections matching the level of the surgical field are needed. [[K7 s. 1948]]</li></ul>
<h3>Distribution of the nerve and boundaries of the space</h3>
<p>When the spinal nerve leaves the foramen it divides into two. [[K7 s. 1948]] The larger anterior ramus goes to the skin and muscles of the anterolateral trunk wall and the extremities, and the smaller posterior ramus to the skin and muscles of the back and neck. [[K7 s. 1948]]</p>
<p>The thoracic paravertebral space is bounded posteriorly by the superior costotransverse ligament, anterolaterally by the parietal pleura, and medially by the vertebra and intervertebral foramen. [[K7 s. 1948]] The rib heads form the upper and lower boundaries of the space. [[K7 s. 1948]]</p>
<h3>Counting the level and determining the entry site</h3>
<p>The patient sits and flexes the spine. [[K7 s. 1949]] In the thorax, count starting from the prominent C7 spinous process; for lumbar levels, use the iliac crests as the reference. [[K7 s. 1949]] Place a mark 2.5 cm lateral to the midpoint of the upper border of each spinous process. [[K7 s. 1949]]</p>
<p>Because the thoracic spinous processes slope downwards, the root is sought lateral to the spinous process above. [[K7 s. 1949]] For example, the T4 root lies lateral to the T3 spinous process. [[K7 s. 1949]] On ultrasound, the transverse processes can be counted downwards from the first rib (T1) or upwards from the twelfth rib (T12). [[K7 s. 1949]]</p>
${sekil('pv','Signs of entry into the paravertebral space and spread within it')}
<div class="viz"><div class="viz-head"><h3>Thoracic paravertebral block: surface landmarks</h3></div><div data-viz="kl23g_pvresim"></div><p class="viz-cap" aria-live="polite">Counting from C7, a 20 G Tuohy needle is placed 2.5 cm lateral to the upper border of the spinous process. [[K7 s. 1949–1950]]</p></div>
<ul><li><b>Entry using surface landmarks.</b> From each mark, advance the 20 G Tuohy needle perpendicular to the skin until it touches the transverse process. [[K7 s. 1950]] After withdrawing the needle slightly, direct it caudally and advance a further 1 cm. [[K7 s. 1949–1950]] A pop or loss of resistance may be felt as the costotransverse ligament is passed. [[K7 s. 1950]]</li>
<li><b>Placement sign.</b> Some practitioners use a loss-of-resistance syringe, others observe movement on the chest wall with a nerve stimulator. [[K7 s. 1950]] 5 mL of local anaesthetic is given at each level. [[K7 s. 1950]] Because the depth of the transverse process is an estimate, the risk of pneumothorax is relatively high; measuring the depth with ultrasound before entry may theoretically reduce this risk. [[K7 s. 1950]]</li>
<li><b>Entry with ultrasound.</b> With a large curvilinear probe, identify the transverse process, rib head, costotransverse ligament and pleura together. [[K7 s. 1950]] Approach from caudal to cranial in the parasagittal view and from lateral to medial in the transverse view. [[K7 s. 1950]] To assess placement, follow the needle in-plane as it passes through the ligament and look for anterior displacement of the pleura as 5–10 mL is injected at each level. [[K7 s. 1950–1951]]</li></ul>
<h3>Duration of action and complications</h3>
<ul><li>With a long-acting local anaesthetic the block lasts about 24 hours. [[K7 s. 1948]] A perineural catheter can be placed, but spread to many levels from a single catheter is variable. [[K7 s. 1948]]</li>
<li>The main complication of thoracic injection is pneumothorax, whereas in lumbar injection the retroperitoneal structures are at risk. [[K7 s. 1948]] Sympathetic block developing at several thoracic levels may cause hypotension and bradycardia. [[K7 s. 1948]]</li></ul><details class="kl23g-sina"><summary>How do the intercostal and paravertebral approaches differ for prolonged unilateral analgesia?</summary><p>The high blood flow of intercostal tissues clears the drug rapidly, and placing a catheter here is difficult. [[K7 s. 1946]] A long-acting agent can provide about a day of paravertebral analgesia. A catheter can also be used, but local anaesthetic from a single catheter may not reach every operative level. [[K7 s. 1948]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-esp"><h2>In ESP block, follow the spread on the deep surface of the muscle</h2>
<p class="intro">In erector spinae plane (ESP) block the aim is to give a single injection between the muscle and the transverse process and obtain longitudinal spread for several dermatomes. [[K7 s. 1951–1952]]</p>
${sekil('esp','Identify the overlying muscles and the direction of spread')}
<p>The ESP block, first described in 2016 for neuropathic pain of the chest wall, rapidly gained popularity in the following years. [[K7 s. 1951]] In thoracoabdominal wall surgery it may be an alternative to paravertebral block, and it can provide analgesia in rib fractures. [[K7 s. 1951]]</p>
<ul><li><b>Muscle group.</b> Iliocostalis, longissimus and spinalis together extend and rotate the axial skeleton. [[K7 s. 1951]] Superficial to these muscles lie trapezius and rhomboid in the upper thorax, and latissimus dorsi in the lower thorax. [[K7 s. 1951]]</li>
<li><b>Image and needle.</b> With a linear or large curvilinear probe placed parasagittally on the back, see the muscle layers over the transverse processes. [[K7 s. 1952]] The long needle can be directed upwards from caudal to the probe or downwards from cranial to it. [[K7 s. 1952]] Advance the needle within the image plane and touch the transverse process. [[K7 s. 1952]]</li>
<li><b>Spread.</b> Because a wide area is targeted with a single injection, 30–50 mL of local anaesthetic is used. [[K7 s. 1952]] The fluid should be seen to spread deep to the muscle over several spinal levels both above and below the injection. [[K7 s. 1952]]</li></ul>
<p>Although diffusion to the paravertebral space has been proposed, the mechanism of action of ESP is not fully explained. [[K7 s. 1951]] In randomised studies, analgesia has been found to be weaker than with paravertebral block. [[K7 s. 1951]]</p>
<p>The simplicity of the technique may be an advantage for practitioners with limited experience or centres with limited facilities to manage paravertebral complications. [[K7 s. 1951]] Pneumothorax has also been reported with ESP block. [[K7 s. 1951]]</p></section>

<section class="wrap blk ders-sec" id="kl23g-pecs"><h2>Which nerves are added when the muscle interspace changes in PECS I and II?</h2>
<p class="intro">The coverage of PECS block, a less invasive alternative to paravertebral block in chest wall surgery, depends on which intermuscular plane receives the local anaesthetic. [[K7 s. 1952]]</p>
${sekil('pektoral','Find the muscles and the two injection planes')}
${sekil('pecs','Move from PECS I to PECS II')}
<ul><li><b>PECS I.</b> In this block, first described in 2011, the medial and lateral pectoral nerves between pectoralis major and minor are targeted at the level of the third rib. [[K7 s. 1952]]</li>
<li><b>PECS II.</b> In the modified technique described the following year, a second injection between pectoralis minor and serratus anterior is added to the first injection. [[K7 s. 1952–1953]] In this way the intercostobrachial nerve, the third to sixth intercostal nerves and the long thoracic nerve are also targeted. [[K7 s. 1952]]</li></ul>
<ol><li>Place the high-frequency linear probe at the midclavicular line, oblique to the parasagittal plane. [[K7 s. 1952]] Identify the axillary vessels together with pectoralis major and minor. [[K7 s. 1952]]</li>
<li>Follow the muscles towards their attachments. [[K7 s. 1952]] You can see serratus anterior deep to the pectoral muscles and superficial to the third and fourth ribs. [[K7 s. 1952]]</li>
<li>Advance the needle in-plane from the lateral side of the probe and give 10–15 mL between major and minor, seeing the spread between the muscles. [[K7 s. 1952]] For PECS II, pass through pectoralis minor and give a further 10–15 mL between pectoralis minor and serratus anterior. [[K7 s. 1952–1953]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl23g-sap"><h2>In SAP block, target the lateral cutaneous branches</h2>
<p class="intro">The serratus anterior plane (SAP) block moves the target of the pectoral blocks proximally, between serratus anterior and latissimus dorsi. [[K7 s. 1953]]</p>
${sekil('sap','Patient and probe position for SAP')}
<p>This region is close to where the lateral cutaneous branches of the intercostal nerves pierce serratus anterior. [[K7 s. 1953]] The aim is to block the chest wall on the same side through these branches. [[K7 s. 1953–1954]] Like ESP and PECS, SAP is a more superficial option than paravertebral block for unilateral chest wall anaesthesia or analgesia. [[K7 s. 1953–1954]]</p>
<ol><li>The patient lies prone, the shoulder on the block side is abducted and the arm is placed behind the head. [[K7 s. 1954–1955]] Place the linear probe sagittally on the chest and count downwards to find the fourth or fifth rib. [[K7 s. 1954]]</li>
<li>Holding the ribs in transverse section, slide the probe towards the mid-axillary line. [[K7 s. 1954]] The probe comes to lie close to the coronal plane here, and serratus anterior is seen immediately superficial to the ribs with latissimus dorsi above it. [[K7 s. 1954]]</li>
<li>Entering from the upper medial side of the probe, direct the needle inferolaterally between these two muscles. [[K7 s. 1954]] 20–30 mL of local anaesthetic can be deposited, hydrodissecting the plane with the injection. [[K7 s. 1954]]</li></ol>
<p>According to the book, even in obese individuals the target depth should not exceed 1–3 cm; the book warns against advancing deeper and damaging the pleura. [[K7 s. 1954]] Further studies are needed to compare the newer chest wall blocks with each other and with paravertebral block. [[K7 s. 1954]]</p><details class="kl23g-sina"><summary>When you see serratus anterior, how do you tell the PECS II and SAP planes apart?</summary><p>On the anterior chest wall, for PECS II identify pectoralis minor over serratus. [[K7 s. 1952–1953]] At the mid-axillary line for SAP you again stay superficial to serratus, but this time the upper muscle separated by the fluid is latissimus dorsi. [[K7 s. 1954]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23g-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23g-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>You are planning a paravertebral block for simple mastectomy. [[K7 s. 1948]] Which area do you cover and how? How does your plan change if axillary lymph node dissection is added?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>T2–T6 coverage is needed and I expect spread one to two dermatomes above and below each injection. [[K7 s. 1948]] I would choose T3 and T5, and if axillary dissection is added I would plan an extra injection at T2 to cover C7–T2. [[K7 s. 1948]]</li>
<li>On ultrasound I identify the transverse process, rib head, costotransverse ligament and pleura. [[K7 s. 1950]] I follow the needle in-plane and, giving 5–10 mL at each level, look for anterior movement of the pleura. [[K7 s. 1950–1951]]</li>
<li>I take into account the risk of pneumothorax and the hypotension or bradycardia due to multilevel sympathetic block. [[K7 s. 1948]]</li></ol>
<div class="note"><b>Draw/Explain.</b> On a section of the chest wall, put pectoralis major, minor and serratus anterior in order. Mark the PECS I injection, then show the plane added in PECS II and the target nerves. [[K7 s. 1952–1953]]</div>
<p><b>Follow-up questions.</b> When intercostal injections are repeated at many levels, which systemic risk becomes important? [[K7 s. 1946]] Where do you expect to see the fluid in ESP? [[K7 s. 1952]] In SAP, which muscle interspace do you follow so as not to approach the pleura? [[K7 s. 1954]]</p></section>
<section class="wrap blk ders-sec" id="kl23g-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the cervical plexus, the superficial approach is directed at the cutaneous branches and the deep approach at the roots, and both can cause hemidiaphragmatic paralysis. [[K7 s. 1940]]</li>
<li>Intercostal block is repeated at each dermatome, and the high systemic absorption per unit dose limits multiple injections. [[K7 s. 1946]]</li>
<li>Paravertebral coverage generally extends one to two dermatomes above and below the injection. [[K7 s. 1948]] In ESP, spread is followed over several spinal levels on the deep surface of the muscle. [[K7 s. 1952]]</li>
<li>The plane of PECS I is between major and minor, the additional plane of PECS II is between minor and serratus, and the plane of SAP is between latissimus and serratus. [[K7 s. 1952–1954]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23g"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/23f">← Sciatic nerve (parasacral, subgluteal, popliteal), ankle and PENG blocks</a><a href="#/dersler/klinik/23h">Next: Abdominal wall blocks (TAP, rectus sheath and quadratus lumborum) →</a></nav></section>`
  };
})();
