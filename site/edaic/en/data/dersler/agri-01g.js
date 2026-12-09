VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01g-1'] = {
  no: 1, kok: 'Facet, sacral root and pudendal nerve', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2056–2061]]',
  onermeler: [
    { t: 'A facet joint receives its sensory supply from only one spinal nerve.', d: false, n: 'The joint is reached by the medial branches of at least two adjacent spinal nerves. [[K7 s. 2056]]' },
    { t: 'The total volume injected into the facet joint should ideally be kept below 1 mL.', d: true, n: 'The purpose of the volume limit is to avoid rupturing the small joint capsule. [[K7 s. 2058]]' },
    { t: 'The S5 and coccygeal nerves leave through the sacral hiatus.', d: true, n: 'These nerves can be blocked by injection at the hiatus. [[K7 s. 2059]]' },
    { t: 'The pudendal nerve passes over the surface of the sacrospinous and sacrotuberous ligaments.', d: false, n: 'The nerve reaches the perineum between these two ligaments. [[K7 s. 2060]]' },
    { t: 'During a pudendal block, the sciatic nerve may also be blocked unintentionally.', d: true, n: 'Possible complications are sciatic block and intravascular injection. [[K7 s. 2061]]' }
  ]
};
VERI.sorular['ag01g-2'] = {
  no: 2, kok: 'Interpreting the response to a sympathetic block', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2062–2065]]',
  onermeler: [
    { t: 'Somatic sensation is preserved in the area of an isolated sympathetic block.', d: true, n: 'Skin blood flow and temperature rise while somatic sensation is unchanged. [[K7 s. 2062]]' },
    { t: 'Kuntz nerves are always blocked by a stellate block.', d: false, n: 'These fibres, arising from T2–T3, join the plexus in the axilla and may escape a stellate block. [[K7 s. 2062]]' },
    { t: 'In ultrasound-guided stellate block, C7 is preferred to avoid puncturing the vertebral artery.', d: false, n: 'For this reason the book prefers the C6 level. [[K7 s. 2064]]' },
    { t: 'Ptosis and miosis may be seen on the same side after a stellate block.', d: true, n: 'Both findings are part of Horner syndrome. [[K7 s. 2064]]' },
    { t: 'In splanchnic radiofrequency ablation, it is recommended to treat both sides on the same day.', d: false, n: 'Because of the risk of pneumothorax, it is recommended to treat the other side on a different day. [[K7 s. 2065]]' }
  ]
};
VERI.sorular['ag01g-3'] = {
  no: 3, kok: 'Abdominal and pelvic targets', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2065–2070]]',
  onermeler: [
    { t: 'Postural hypotension after a coeliac block is related to visceral vasodilatation.', d: true, n: 'Loss of visceral sympathetic tone can cause vasodilatation and orthostatic symptoms. [[K7 s. 2066]]' },
    { t: 'During a lumbar sympathetic block, the genitofemoral nerve may also be affected.', d: true, n: 'Spread to the lumbar plexus may block the genitofemoral nerve in particular. [[K7 s. 2068]]' },
    { t: 'A transdiscal approach to the superior hypogastric plexus carries a risk of discitis.', d: true, n: 'Discitis is the specific risk of the approach that crosses the disc. [[K7 s. 2069]]' },
    { t: 'The ganglion impar lies behind the coccyx.', d: false, n: 'The site where the most caudal sympathetic ganglia unite is usually immediately in front of the coccyx, in the midline. [[K7 s. 2069]]' },
    { t: 'For the ganglion impar, passing through the anococcygeal ligament increases the risk of rectal perforation.', d: true, n: 'The book notes that this alternative route is riskier for the rectum. [[K7 s. 2070]]' }
  ]
};

// Seçili yolun açıklaması şemaya aktarılır. JavaScript kurulmadan önce yolların tümü okunabilir.
const AG01G_YOL = {
  faset: [
    ['Medial branch', 'Medial branch', 'Bony groove', 'The medial branch crosses the upper border of the transverse process below and runs in the groove between the base of the process and the superior articular process. [[K7 s. 2056]]'],
    ['Intra-articular', 'Joint space', 'Within the capsule', 'In the prone position, oblique fluoroscopy shows the joint space; before the local anaesthetic, radiopaque contrast can be injected to confirm the needle position within the joint. [[K7 s. 2058]]'],
    ['Diagnostic response', 'Pain decreases', 'Candidate for ablation', 'If pain control improves with a diagnostic medial branch block, radiofrequency ablation may be considered; whether a second confirmatory block is needed beforehand is debated. [[K7 s. 2059]]']
  ],
  tonus: [
    ['Skin', 'Loss of tone', 'Warming', 'In an isolated sympathetic block, skin blood flow and skin temperature rise while somatic sensation in the same area is preserved. [[K7 s. 2062]]'],
    ['Conductance', 'Painful stimulus', 'Loss of reflex', 'Loss of the normal skin conductance response to a painful stimulus, that is, of the sympathogalvanic reflex, supports sympathetic block. [[K7 s. 2062]]'],
    ['Sweating', 'Painful stimulus', 'Sweat response lost', 'Loss of the sweating response after a stimulus can be investigated with the ninhydrin, cobalt blue or starch test. [[K7 s. 2062]]']
  ],
  stellat: [
    ['Paratracheal', 'Bone contact', 'Withdrawal', 'When the needle touches the transverse process, it is withdrawn 2–3 mm; after aspiration in two planes, a 1 mL test dose is given. [[K7 s. 2063]]'],
    ['Ultrasound', 'Negative aspiration', 'Spread in the expected plane', 'If aspiration is negative, 1 mL of local anaesthetic is given to check for intravascular or subarachnoid injection and for spread in the expected plane; a further 4–5 mL can then be given. [[K7 s. 2064]]'],
    ['Clinical response', 'Same side', 'Arm warms', 'If the needle is correctly placed, skin temperature in the arm on the same side usually rises within a short time and Horner syndrome appears. [[K7 s. 2064]]']
  ],
  toraks: [
    ['Thoracic chain', 'Thoracic ganglion', 'Risk of pneumothorax', 'The ganglia lie immediately lateral to the vertebral bodies and in front of the spinal nerve roots; because of the marked risk of pneumothorax, this block is generally not used. [[K7 s. 2064]]'],
    ['Splanchnic nerve', 'Lower seven ganglia', 'Coeliac ganglia', 'On each side, the greater, lesser and least splanchnic nerves arising from the lower seven thoracic sympathetic ganglia run down along the vertebral bodies to the coeliac ganglia. [[K7 s. 2064]]'],
    ['If pain decreases', 'Benefit from the first block', 'Longer analgesia?', 'In a patient who responds to the first block, splanchnic radiofrequency ablation at T11 and T12 may provide longer analgesia. [[K7 s. 2065]]']
  ],
  colyak: [
    ['Lateral radiograph', 'L1 body', 'Anterior to the vertebral body', 'The needle passes below the lower border of the twelfth rib; on the lateral radiograph the tip should lie in front of the L1 vertebral body. [[K7 s. 2065]]'],
    ['Anteroposterior radiograph', 'L1 projection', 'Close to the midline', 'On the anteroposterior view, the tip should project over the same vertebral body and lie close to the midline. [[K7 s. 2065]]'],
    ['CT section', 'Between the two arteries', 'Anterolateral to the aorta', 'With computed tomography guidance, the tip should lie anterolateral to the aorta at the level between the coeliac artery and the superior mesenteric artery. [[K7 s. 2065]]']
  ],
  yayilim: [
    ['Dural sheath', 'Subarachnoid space', 'Subarachnoid block', 'In a medial branch procedure, if the injection is made inside the dural sheath, the drug reaches the subarachnoid space; the resulting block is not the effect intended for assessing the diagnostic response of the facet joint. [[K7 s. 2058]]'],
    ['Spinal root', 'Same level', 'Motor and sensory block', 'If both motor and sensory block are present at the same spinal level after the procedure, consider the possibility that the injection was close to the nerve root. [[K7 s. 2058]]'],
    ['Joint capsule', 'Volume increase', 'Capsule rupture', 'The normal volume of the joint space is small; even with a correctly placed intra-articular injection, the capsule may rupture when the volume is increased. [[K7 s. 2058]]']
  ],
  celyanetki: [
    ['Dizziness', 'Sympathetic block', 'Vasodilatation', 'Dizziness or syncope on standing suggests postural hypotension; for this reason, adequate hydration with intravenous fluid is ensured before a coeliac block. [[K7 s. 2066]]'],
    ['Diarrhoea', 'Parasympathetic effect', 'Increased motility', 'When interpreting bowel symptoms, remember that when the sympathetic chain is blocked, parasympathetic activity may be left relatively unopposed; this shift in balance can lead to increased motility and diarrhoea. [[K7 s. 2066]]'],
    ['Paraplegia', 'Arterial involvement', 'Spasm or damage', 'The mechanism given in the book for the rare paraplegia after a coeliac block is spasm of the artery of Adamkiewicz or direct injury to it. [[K7 s. 2066]]']
  ],
  hipogastrik: [
    ['Entry', 'L4–L5 interspace', 'About 7 cm lateral', 'First determine the entry level in the prone patient: a 15 cm needle enters about 7 cm lateral to the L4–L5 interspace. [[K7 s. 2069]]'],
    ['Direction', 'L5 transverse process', 'Medially and caudally', 'Use fluoroscopy or ultrasound to follow the needle as it passes beside the L5 transverse process to a point anterior to the L5–S1 disc. [[K7 s. 2069]]'],
    ['Confirmation', 'Retroperitoneal space', 'Confirmation with contrast', 'On the anteroposterior view, the distance between the tip and the vertebral bodies should be within 1 cm; on fluoroscopy, contrast shows retroperitoneal placement. [[K7 s. 2069]]'],
    ['Injection', 'Position confirmed', '8–10 mL', 'Once the position is confirmed, 8–10 mL of local anaesthetic is injected; the transdiscal route, which can be chosen as an alternative, carries an additional risk of discitis. [[K7 s. 2069]]']
  ],
  pelvis: [
    ['Lumbar chain', 'Pelvis or leg', 'Lumbar sympathetic', 'Lumbar sympathetic block may be considered in painful conditions of the pelvis or lower limb and in some patients with peripheral vascular disease. [[K7 s. 2067]]'],
    ['Pelvic viscera', 'Unresponsive to epidural', 'Superior hypogastric', 'In pelvic pain that does not resolve with a lumbar or caudal epidural block, the visceral sensory fibres that bypass the lower spinal cord can be targeted at the superior hypogastric plexus. [[K7 s. 2068]]'],
    ['Perineum', 'Visceral pain', 'Ganglion impar', 'Perineal pain that is visceral or sympathetically maintained, responds to a ganglion impar block. [[K7 s. 2069]]']
  ]
};
const AG01G_RESIM = {
  faset: {
    resim:'../img/agri/01g-faset.webp',
    baslik:'Bony target for lumbar medial branch block', boy:683,
    giris:'The needle aimed at the medial branch is directed to the junction of the base of the transverse process and the superior articular process. [[K7 s. 2056–2057]]',
    noktalar:[
      [810,340,'Transverse process','The medial branch crosses the upper border of the transverse process of the vertebra below. [[K7 s. 2056]]'],
      [619,230,'Superior articular process','Between the superior articular process and the base of the transverse process lies the bony groove along which the medial branch runs. [[K7 s. 2056]]'],
      [658,313,'Target of the needle tip','For a medial branch block, the needle is advanced anteriorly to the junction of the two processes. [[K7 s. 2057]]'],
      [462,547,'Spinous process','This midline process is the reference for the entry point at the chosen lumbar level; the needle enters 3–4 cm lateral to it. [[K7 s. 2057]]']
    ]
  },
  sakrum: {
    resim:'../img/agri/01g-sakrum.webp',
    baslik:'Posterior surface of the sacrum', boy:1121,
    giris:'Entry through the posterior sacral foramina targets the sacral roots; injection at the level of the hiatus can target the S5 and coccygeal nerves. [[K7 s. 2059]]',
    noktalar:[
      [356,274,'First posterior sacral foramen','An S1 root block can be used to investigate the role of this root in low back pain. [[K7 s. 2059]]'],
      [508,797,'Sacral hiatus','The S5 and coccygeal nerves leave through this opening at the lower end of the sacral canal. [[K7 s. 2059]]'],
      [590,844,'Sacral cornu','The line along which the foramina are sought passes 1.5 cm lateral to the sacral cornu of the same side. [[K7 s. 2059]]'],
      [506,975,'Coccyx','The ganglion impar usually lies immediately in front of the coccyx, in the midline. [[K7 s. 2069]]']
    ]
  },
  litotomi: {
    resim:'../img/agri/01g-litotomi.webp',
    baslik:'Lithotomy for pudendal block', boy:512,
    giris:'The transperineal approach to the pudendal nerve is usually performed in lithotomy, and the posterior approach in the prone position. [[K7 s. 2060]]',
    noktalar:[
      [302,148,'Trunk position','For the transperineal entry, the lithotomy position shown here is used. [[K7 s. 2060]]'],
      [499,197,'Pelvis','In this approach, the bony landmark palpated is the ischial spine; the needle is aimed just behind the spine at the attachment of the sacrospinous ligament. [[K7 s. 2060]]']
    ]
  }
};
function ag01gOkuma(ad) {
  const resim = AG01G_RESIM[ad === 'fasetkemik' ? 'faset' : ad];
  if (ad !== 'faset' && resim) return [resim.giris, ...resim.noktalar.map(n => n[3])];
  return AG01G_YOL[ad].map(y => y[3]);
}
const ag01gSekil = (ad, baslik) => {
  const okumalar = ag01gOkuma(ad);
  const liste = AG01G_YOL[ad] ? '<ul>' + okumalar.map(m => '<li>' + m + '</li>').join('') + '</ul>' : '';
  const yedek = liste ? '' : okumalar.map(m => '<p>' + m + '</p>').join('');
  return liste + `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01g_${ad}">${yedek}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};
const AG01G_NAV = [
  ['faset','Facet'], ['sakral','Transsacral'], ['pudendal','Pudendal'], ['tonus','Sympathetic response'],
  ['stellat','Stellate'], ['toraks','Thoracic and splanchnic'], ['colyak','Coeliac'], ['pelvis','Pelvic targets'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/agri/01g'] = {
  grup: 'dersler', eyebrow: 'Pain · Chapter 1 · Lesson 01g',
  baslik: 'Medial branch, transsacral, pudendal and sympathetic blocks',
  lede: 'In perineal pain, which finding points to the pudendal nerve and which type of pain to the ganglion impar? How would you include an assessment of somatic sensation when testing the effect of a sympathetic block?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AG01G_NAV.map(([id,ad]) => '<button type="button" data-scroll="ag01g-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01g-faset">
<h2>Facet joint or medial branch?</h2>
<p class="intro">In low back pain, a diagnostic block helps to assess how much lumbar facet (zygapophyseal) joint disease contributes to the pain. [[K7 s. 2055]]</p>
${ag01gSekil('faset','Two medial branches reaching one facet joint')}
<p>Diagnostic and potentially therapeutic injections can be made into the cervical, thoracic and lumbar facet joints. [[K7 s. 2055]] Each joint is innervated by medial branches arising from the primary posterior rami of the spinal nerves above and below it, that is, by at least two adjacent nerves. [[K7 s. 2056]]</p>
<ul>
<li><b>Lumbar medial branch.</b> Under fluoroscopy the patient is positioned prone; a posteroanterior projection makes it easier to see the lumbar spine. [[K7 s. 2056–2057]] At the chosen level, a 10 cm, 22 G needle is inserted 3–4 cm lateral to the spinous process and directed anteriorly to the junction of the transverse process and the superior articular process. [[K7 s. 2057]] The relations of the bony target can be compared in posterior and 30° posterior oblique views. [[K7 s. 2056]] The book shows a left lumbar medial branch block in an oblique fluoroscopic view. [[K7 s. 2058]]</li>
<li><b>Cervical medial branch.</b> The lateral position can also be used for cervical procedures. [[K7 s. 2056]] In addition to the anteroposterior view, on the lateral view the waisted, trapezoid-shaped silhouette of the C4, C5 and C6 articular pillars is identified; spinal needles can be advanced to contact the medial branch at each level. [[K7 s. 2058]]</li>
<li><b>Intra-articular injection.</b> A corticosteroid is often added to the local anaesthetic; local anaesthetic alone can also be used. [[K7 s. 2055]] [[K7 s. 2058]] To avoid rupturing the small joint capsule, the total volume is ideally kept below 1 mL. [[K7 s. 2058]]</li>
<li><b>Unintended spread.</b> Injection inside the dural sheath produces a subarachnoid block, while injection near the spinal nerve root produces both motor and sensory block at that level. [[K7 s. 2058]]</li>
<li><b>Steroid injection before or after ablation.</b> To theoretically reduce the chance of post-procedure neuritis, a steroid injection may be considered before or after ablation. [[K7 s. 2059]]</li>
</ul>
${ag01gSekil('fasetkemik','Find the needle tip on a lumbar vertebra')}
${ag01gSekil('yayilim','Intra-articular volume and capsular tension')}
</section>
<section class="wrap blk ders-sec" id="ag01g-sakral">
<h2>Which exit is sought in a transsacral block?</h2>
<p class="intro">Transsacral block can be used in the diagnosis and treatment of pelvic and perineal pain; blocking the S1 root separately helps to assess the contribution of this root to low back pain. [[K7 s. 2059]]</p>
${ag01gSekil('sakrum','Posterior sacral foramina and hiatus')}
<p>Five pairs of sacral spinal nerves and one pair of coccygeal nerves descend through the sacral canal; each nerve leaves through the opening at its own level. [[K7 s. 2059]] The common exit of the S5 and coccygeal nerves is the sacral hiatus, and these nerves can be blocked by injection at the hiatus. [[K7 s. 2059]]</p>
<ol><li>In the prone patient, use the posterior superior iliac spine and the sacral cornu of the same side as references. [[K7 s. 2059]]</li>
<li>Locate the foramina with the needle along an imaginary line passing 1.5 cm medial to the first reference and 1.5 cm lateral to the second. [[K7 s. 2059]]</li>
<li>On this line, the S1 root usually lies 1.5 cm above the level of the posterior superior iliac spine. [[K7 s. 2059]] The needle must enter the posterior sacral foramen, and this entry usually produces paraesthesia. [[K7 s. 2059]]</li></ol>
<p><b>Risk.</b> Nerve damage and intravascular injection are uncommon. [[K7 s. 2060]]</p>
<details class="ag01g-yokla"><summary>Are the three distances described for S1 measured in the same direction?</summary><p>First establish the search line: at one end it runs to the medial side of the iliac spine, at the other to the lateral side of the sacral cornu. [[K7 s. 2059]] The third measurement is upward along this line; the level of the S1 root usually falls 1.5 cm above the level of the iliac spine. [[K7 s. 2059]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-pudendal">
<h2>Perineal somatic sensation and the pudendal nerve</h2>
<p class="intro">When assessing somatosensory pain of the perineum, the target is the pudendal nerve; this nerve, arising from S2–S4, reaches the perineum between the sacrospinous and sacrotuberous ligaments. [[K7 s. 2060]]</p>
${ag01gSekil('litotomi','Patient position for the transperineal approach')}
<ul><li><b>Transperineal route.</b> It is usually performed in the lithotomy position; the ischial spine can be found by rectal or vaginal palpation. [[K7 s. 2060]] The anaesthetic is injected percutaneously just behind the ischial spine, at the attachment of the sacrospinous ligament. [[K7 s. 2060]]</li>
<li><b>Posterior route.</b> Alternatively, the patient is positioned prone and a 22 G needle is directed to the base of the ischial spine. [[K7 s. 2060–2061]]</li>
<li><b>Explaining to the patient.</b> The patient is told that numbness in the genital area may last for several hours after the procedure. [[K7 s. 2061]] Unintended sciatic nerve block and intravascular injection are possible complications. [[K7 s. 2061]]</li></ul>
<details class="ag01g-yokla"><summary>How does the nature of the perineal pain change the target?</summary><p>The problem assessed by a pudendal block is somatosensory pain of the perineum, and the target is a peripheral nerve related to the ischial spine. [[K7 s. 2060]] If pain in the same region is visceral or sympathetically maintained, the ganglion impar anterior to the coccyx may be a more medial target. [[K7 s. 2069]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-tonus">
<h2>How is an isolated sympathetic block recognised?</h2>
<p class="intro">The sympathetic fibres can be reached with intrathecal, epidural or paravertebral blocks, but these approaches usually affect somatic fibres as well. [[K7 s. 2061]]</p>
${ag01gSekil('tonus','Sympathetic tone and skin blood flow')}
<p>Selective block of the sympathetic fibres can be used to investigate the role of the sympathetic system in maintaining pain and, in some patients, to provide long-lasting relief. [[K7 s. 2061–2062]] For the general distribution of sympathetic pathways, see the lesson <a href="#/dersler/anatomi/05">Autonomic nervous system</a>.</p>
<p><b>Common indications.</b> Reflex sympathetic dystrophy, visceral pain, acute herpetic neuralgia, postherpetic pain and peripheral vascular disease belong to this group. [[K7 s. 2062]]</p>
<details class="ag01g-yokla"><summary>Why do you assess skin temperature and somatic sensation together?</summary><p>A rise in temperature is consistent with loss of sympathetic tone; the accompanying finding that supports an isolated sympathetic block in that area is unchanged somatic sensation. [[K7 s. 2062]] Intrathecal, epidural and paravertebral approaches, by contrast, often affect both fibre groups together. [[K7 s. 2061]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-stellat">
<h2>Cervicothoracic (stellate) block</h2>
<p class="intro">Used for pain of the head, neck, arm and upper chest, the stellate block usually affects all the cervical ganglia and the upper thoracic ganglia; with larger volumes the block often extends to T5. [[K7 s. 2062]]</p>
${ag01gSekil('stellat','Eye signs after a stellate block')}
<h3>Where do the sympathetic fibres of the arm come from?</h3>
<p>The sympathetic fibres to the head, neck and most of the arm come from four cervical ganglia; the largest, the stellate ganglion, usually forms from the fusion of the inferior cervical ganglion with the first thoracic ganglion. [[K7 s. 2062]] The upper five thoracic ganglia supply sympathetic fibres to all the intrathoracic organs and, via T1, to part of the arm. [[K7 s. 2062]]</p>
<p>In some people, Kuntz nerves, which follow a separate path from T2–T3, join the brachial plexus in the upper part of the axilla; a stellate block may miss these fibres, whereas an axillary block covers them. [[K7 s. 2062]] For the axillary approach, see the lesson <a href="#/dersler/klinik/23b">Brachial plexus blocks</a>.</p>
<p><b>Relations.</b> The ganglion lies behind the origin of the vertebral artery from the subclavian artery, in front of the longus colli muscle and the first rib. [[K7 s. 2062]] It lies medial to the scalene muscles and anterolateral to the prevertebral fascia. [[K7 s. 2062]]</p>
<p><b>Other uses.</b> Stellate block has also been used in post-traumatic stress disorder, severe menopausal vasomotor symptoms, vasospastic diseases of the upper limb and refractory ventricular tachycardia. [[K7 s. 2062]]</p>
<h3>Match the needle route and the injection volume</h3>
<div class="ag01g-kartlar">
<article class="card"><h4>Paratracheal route</h4>
<p>The paratracheal approach is the most commonly used; an oblique or posterior entry is also possible. [[K7 s. 2063]] With the head extended, the sternocleidomastoid muscle and the carotid sheath are retracted laterally together with the free hand. [[K7 s. 2063]]</p>
<p>Entry is at the medial border of the muscle, just below the cricoid cartilage, at the level of the C6 transverse process (Chassaignac tubercle) or C7 (3–5 cm above the clavicle). [[K7 s. 2063]] The book describes a 22 G needle 4–5 cm long. [[K7 s. 2063]]</p>
<p>The test dose is used to look for injection into the vertebral or subclavian artery and for passage through the dural sheath into the subarachnoid space; the total volume of local anaesthetic may be 5–10 mL. [[K7 s. 2063]] Fluoroscopy or ultrasound can show the anatomy and reduce the risk of unintended intravascular injection. [[K7 s. 2063]]</p></article>
<article class="card"><h4>Ultrasound-guided</h4>
<p>The patient is positioned supine, the neck is extended and the head is turned to the opposite side. [[K7 s. 2063]] A linear probe is placed transversely over the cricoid and slid laterally so that the C6 tubercle, the adjacent carotid artery, the internal jugular vein and the longus colli are seen together. [[K7 s. 2063]]</p>
<p>A 22 G, 4–5 cm needle is advanced in-plane from lateral to medial, to the plane medial to the tubercle and in front of the prevertebral fascia. [[K7 s. 2063–2064]] C6 is preferred because vertebral artery puncture is possible at C7. [[K7 s. 2064]]</p></article></div>
<ul><li><b>Horner signs.</b> Ptosis, miosis, enophthalmos, nasal congestion and loss of sweating on the face and neck may be seen on the side of the block. [[K7 s. 2064]]</li>
<li><b>Spread and puncture.</b> Intravascular or subarachnoid injection, epidural anaesthesia, brachial plexus block, haematoma and pneumothorax may occur; the incidence of pneumothorax may be highest with the posterior approach. [[K7 s. 2064]]</li>
<li><b>Hoarseness and infection.</b> Block of the recurrent laryngeal nerve may cause hoarseness; osteomyelitis or mediastinitis may rarely follow oesophageal puncture, particularly with a left-sided entry. [[K7 s. 2064]]</li></ul>
<details class="ag01g-yokla"><summary>How should the volumes given for the two approaches be interpreted?</summary><p>In the paratracheal description, a 1 mL test dose is mentioned and the 5–10 mL figure indicates the total volume of local anaesthetic. [[K7 s. 2063]] In the ultrasound description, after negative aspiration, 1 mL is given to look for spread in the expected plane; 4–5 mL is the additional volume that can be given after it. [[K7 s. 2064]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-toraks">
<h2>Thoracic chain and splanchnic nerves</h2>
<p class="intro">Splanchnic block may be preferred over coeliac plexus block because it requires less anaesthetic and affects the lumbar sympathetic chain less. [[K7 s. 2064]]</p>
${ag01gSekil('toraks','From the thoracic chain to the coeliac ganglia')}
<ul><li><b>Entry and volume.</b> The needle is inserted 6–7 cm lateral to the midline at the level of the lower tip of the T11 spinous process and advanced under fluoroscopy to the anterolateral surface of T12. [[K7 s. 2065]] 10 mL of local anaesthetic is given on each side. [[K7 s. 2065]]</li>
<li><b>Pleura and adjacent structures.</b> To avoid pneumothorax, the needle is always kept in contact with the vertebral body. [[K7 s. 2065]] Hypotension may develop; the azygos vein on the right, the hemiazygos vein on the left and the thoracic duct may be injured. [[K7 s. 2065]]</li>
<li><b>Subsequent intervention.</b> If pain decreases, the block can be repeated to assess whether the relief is due to a placebo effect. [[K7 s. 2065]] Because of the risk of pneumothorax, ablation of the two sides on separate days is recommended. [[K7 s. 2065]]</li></ul>
<details class="ag01g-yokla"><summary>What is the reason for performing the procedure on two separate days?</summary><p>The decision to repeat the diagnostic block aims to assess whether the relief arises from a placebo effect. [[K7 s. 2065]] The reason for the recommendation to divide the radiofrequency procedure between different days for the two sides is the risk of pneumothorax. [[K7 s. 2065]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-colyak">
<h2>Coeliac plexus block</h2>
<p class="intro">Coeliac plexus block is indicated for pain arising from intra-abdominal organs, particularly visceral pain due to cancer. [[K7 s. 2065]]</p>
${ag01gSekil('colyak','Where should you look for the needle tip in each view?')}
<p>The coeliac ganglia, which vary in number from one to five, also vary in shape and position. [[K7 s. 2065]] They are usually clustered at the level of the L1 body, behind the pancreas; the ganglia on the right lie behind the inferior vena cava and those on the left immediately lateral to the aorta. [[K7 s. 2065]]</p>
<p><b>Posterior approach.</b> In the prone patient, a 15 cm, 22 G needle is inserted at the level of the lower border of the L1 spinous process, 7–8 cm lateral to the midline. [[K7 s. 2065]] Each needle is advanced towards the midline under fluoroscopy; the book describes 15–20 mL of local anaesthetic for the injection. [[K7 s. 2065]]</p>
<p><b>Approach options.</b> Posterior retrocrural, antecrural or transaortic routes and an anterior approach can be used; the imaging options are fluoroscopy, computed tomography and ultrasound. [[K7 s. 2066]]</p>
<ul><li><b>Dizziness on standing.</b> The most common complication is postural hypotension due to visceral sympathetic block and vasodilatation. [[K7 s. 2066]] Adequate intravenous fluid is given before the block and measures are taken to reduce the risk of orthostatic dizziness or syncope. [[K7 s. 2066]]</li>
<li><b>Intravascular injection.</b> Injection into the vena cava is more likely to cause a severe systemic reaction than injection into the aorta. [[K7 s. 2066]]</li>
<li><b>Other injuries.</b> More rarely, pneumothorax, retroperitoneal haemorrhage, kidney or pancreatic injury and sexual dysfunction may occur. [[K7 s. 2066]] Spasm of or injury to the artery of Adamkiewicz can rarely lead to paraplegia. [[K7 s. 2066]]</li>
<li><b>Bowel and back.</b> With sympathetic chain block, parasympathetic activity may remain relatively dominant; bowel motility may increase and diarrhoea may develop. [[K7 s. 2066]] Back pain is also a common side effect. [[K7 s. 2066]]</li></ul>
${ag01gSekil('celyanetki','Bowel motility after a coeliac block')}
</section>
<section class="wrap blk ders-sec" id="ag01g-pelvis">
<h2>Choosing the target according to the source of pelvic pain</h2>
<p class="intro">The lumbar chain supplies sympathetic fibres to the pelvic plexus; the superior hypogastric plexus also carries visceral sensory fibres from the pelvic organs. [[K7 s. 2067–2068]]</p>
${ag01gSekil('pelvis','Bony landmarks of the pelvic targets')}
<h3>Lumbar sympathetic chain</h3>
<p>Continuing from the thoracic chain are three to five lumbar ganglia; these send fibres to the pelvic plexus and ganglia. [[K7 s. 2067]] They lie more anteromedially on the vertebral bodies than the thoracic ganglia, in front of the psoas muscle and its fascia. [[K7 s. 2067]] The chain usually lies behind the inferior vena cava on the right and immediately lateral to the aorta on the left. [[K7 s. 2067]]</p>
<ul><li><b>Single-needle technique.</b> It is most often performed at the right or left L3 level with the patient in the prone or lateral position. [[K7 s. 2067]] The needle, inserted at the level of the upper border of the spinous process, is advanced over or just lateral to the transverse process, depending on its distance from the midline; fluoroscopy or ultrasound is often used. [[K7 s. 2067]]</li>
<li><b>Unintended targets.</b> Injection into the inferior vena cava, aorta or lumbar vessels may occur; spread to the lumbar plexus can produce somatic block, particularly of the genitofemoral nerve. [[K7 s. 2068]]</li></ul>
<h3>Superior hypogastric plexus</h3>
<p>Pelvic pain due to cancer of the cervix, uterus, bladder, prostate or rectum is often suitable for this block; it may also be effective in some women with non-cancer chronic pelvic pain. [[K7 s. 2068]] The plexus carries visceral sensory fibres from these organs together with postganglionic fibres from the lumbar sympathetic chain. [[K7 s. 2068]]</p>
<p>The plexus usually lies at the level of the L5 body, slightly to the left of the midline and below the aortic bifurcation. [[K7 s. 2068–2069]] The fibres divide into right and left branches and descend on each side via the inferior hypogastric and pelvic plexuses to the organs; the inferior hypogastric plexus also receives preganglionic parasympathetic fibres from S2–S4. [[K7 s. 2069]]</p>
${ag01gSekil('hipogastrik','Hypogastric plexus below the aortic bifurcation')}
<p><b>Risks.</b> Intravascular injection and transient bowel and bladder dysfunction may occur; the alternative transdiscal route additionally carries a risk of discitis. [[K7 s. 2069]]</p>
<h3>Ganglion impar (ganglion of Walther)</h3>
<p>At the most caudal part of the sympathetic trunks, the lowest two pelvic sympathetic ganglia often fuse to form a single ganglion in the midline immediately in front of the coccyx. [[K7 s. 2069]]</p>
<ul><li><b>Sacrococcygeal route.</b> The patient may be prone, in the lateral decubitus position or in lithotomy. [[K7 s. 2070]] A 22 G needle is passed through the sacrococcygeal ligament and the rudimentary disc and advanced to just in front of the coccyx; fluoroscopy or ultrasound can make the procedure easier. [[K7 s. 2070]]</li>
<li><b>Duration of effect.</b> In sympathetically mediated pain, radiofrequency ablation or, in some cases, neurolytic injection may provide longer-lasting analgesia. [[K7 s. 2070]]</li>
<li><b>Complications.</b> Intravascular injection and transient bowel or bladder dysfunction may develop; the risk of rectal perforation is higher with the alternative route through the anococcygeal ligament. [[K7 s. 2070]]</li></ul>
<details class="ag01g-yokla"><summary>Which two questions do the L5 body and the L5–S1 disc answer?</summary><p>If asked where the plexus lies, describe its position at the level of the L5 vertebral body, below the aortic bifurcation and slightly to the left of the midline. [[K7 s. 2068–2069]] If asked where the needle tip lies after a posterior approach, describe its position anterior to the L5–S1 disc and confirm its proximity to the vertebral body on the anteroposterior view. [[K7 s. 2069]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01g-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01g-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>When pelvic pain due to cervical cancer does not respond to a lumbar epidural block, which plexus would you target? [[K7 s. 2068]] How would you confirm the position of the needle tip and the site of injection? [[K7 s. 2069]]</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Explain that visceral sensory fibres from the pelvic organs can bypass the lower spinal cord, and choose the superior hypogastric plexus. [[K7 s. 2068]]</li>
<li>Advance medially and caudally beside the L5 transverse process, aiming at the front of the L5–S1 disc. [[K7 s. 2069]]</li>
<li>Check the distance to the vertebral body on the anteroposterior view; once contrast confirms retroperitoneal placement on fluoroscopy, give 8–10 mL of local anaesthetic. [[K7 s. 2069]]</li>
<li>Discuss intravascular injection, transient bowel and bladder dysfunction and, if the transdiscal route is considered, discitis. [[K7 s. 2069]]</li></ol>
<div class="note"><b>Draw / explain.</b> Place the aortic bifurcation, the L5 body and the superior hypogastric plexus; trace the path of the right and left branches to the pelvic organs. [[K7 s. 2068–2069]] Add the S2–S4 fibres to the inferior hypogastric plexus. [[K7 s. 2069]]</div>
<h3>Additional questions</h3><ul><li>If the pain were confined to the perineum and somatosensory, which nerve would you target, and by which bony landmark would you find it? [[K7 s. 2060]]</li><li>If perineal pain is maintained by sympathetic activity, where would you aim in relation to the coccyx? [[K7 s. 2069–2070]]</li><li>In an isolated sympathetic block, what would you expect to find for somatic sensation and skin temperature? [[K7 s. 2062]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01g-ozet"><h2>Summary</h2><ul class="ozet">
<li>A facet joint receives medial branches from the adjacent spinal levels; if pain is reduced by a diagnostic block, ablation may be considered. [[K7 s. 2056]] [[K7 s. 2059]]</li>
<li>Sacral root block helps to assess the contribution of the root to pain, and pudendal block helps to assess somatosensory pain of the perineum. [[K7 s. 2059–2060]]</li>
<li>In an isolated sympathetic block the skin warms while somatic sensation is preserved; after a stellate block, Horner signs are expected on the same side. [[K7 s. 2062]] [[K7 s. 2064]]</li>
<li>Pneumothorax is particularly important in splanchnic procedures, and postural hypotension in coeliac block. [[K7 s. 2065–2066]]</li>
<li>In pelvic organ pain the superior hypogastric plexus, and in visceral or sympathetic pain of the perineum the ganglion impar, can be targeted. [[K7 s. 2068–2069]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01g"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/01f">← Interventional treatment: head and neck and paravertebral nerve blocks</a><a href="#/dersler/agri/01h">Next: Intravenous regional block, neurolytic techniques, neuromodulation and multidisciplinary treatment →</a></nav></section>`
};
