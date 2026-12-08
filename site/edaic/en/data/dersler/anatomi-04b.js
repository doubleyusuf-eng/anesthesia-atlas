VERI.sorular = VERI.sorular || {};
VERI.sorular['an04b-1'] = {
  no: 1, kok: 'From roots to cords', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 165–169]]',
  onermeler: [
    { t: 'The middle trunk arises from the union of the C6 and C7 roots.', d: false, n: 'C7 continues alone as the middle trunk. [[K5 s. 166]]' },
    { t: 'In a postfixed plexus the main contribution comes from C6–T2.', d: true, n: 'The root contributions shift caudally, and the plexus is usually associated with an abnormal first rib. [[K5 s. 165]]' },
    { t: 'The posterior cord receives fibres from all three trunks.', d: true, n: 'The posterior divisions of the three trunks unite in the posterior cord. [[K5 s. 168]]' },
    { t: 'At the apex of the axilla the medial cord lies medial to the artery.', d: false, n: 'At its origin it lies behind the artery. [[K5 s. 169]]' },
    { t: 'The lateral head of the median nerve arises from the posterior cord.', d: false, n: 'The lateral head arises from the lateral cord and carries C6–7 fibres. [[K5 s. 169]]' }
  ]
};
VERI.sorular['an04b-2'] = {
  no: 2, kok: 'Relations at the root of the neck', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 166–173]]',
  onermeler: [
    { t: 'The lower trunk crosses the first rib behind the subclavian artery.', d: true, n: 'The lower trunk may leave a separate groove behind the arterial groove. [[K5 s. 169]]' },
    { t: 'The anterior fascial layer covers the anterior surface of scalenus anterior.', d: false, n: 'The layer extending from the anterior tubercle covers the posterior surface of scalenus anterior. [[K5 s. 166]]' },
    { t: 'The external jugular vein crosses the trunks in the posterior triangle.', d: true, n: 'The superficial trunks lie deep to the external jugular vein. [[K5 s. 169]]' },
    { t: 'The divisions lie behind subclavius.', d: true, n: 'The clavicle, subclavius and the suprascapular vessels lie in front of the divisions. [[K5 s. 169]]' },
    { t: 'Using the first rib as a backstop eliminates the risk of pneumothorax.', d: false, n: 'Using the rib as a backstop is intended to reduce the risk, but pleural puncture is still possible. [[K5 s. 173]]' }
  ]
};
VERI.sorular['an04b-3'] = {
  no: 3, kok: 'Block level and expected distribution', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 171–174]]',
  onermeler: [
    { t: 'In hand surgery, the interscalene block reliably covers the lower trunk.', d: false, n: 'The anaesthetic often does not reach the lower trunk, which limits the effect in the hand. [[K5 s. 172]]' },
    { t: 'In shoulder surgery, the early origin of the suprascapular nerve explains the choice of a proximal target.', d: true, n: 'This nerve, arising from the upper trunk, supplies most of the innervation of the shoulder joint. [[K5 s. 171]]' },
    { t: 'Phrenic nerve block commonly accompanies the interscalene block.', d: true, n: 'The book lists phrenic, cervical plexus and cervical sympathetic blocks among the frequent accompanying findings. [[K5 s. 172]]' },
    { t: 'With the axillary approach, the median, ulnar and radial nerves can be targeted separately.', d: true, n: 'In the multiple-injection technique, the three nerves are located one by one. [[K5 s. 173–174]]' },
    { t: 'The musculocutaneous nerve may leave above the level of the axillary block.', d: true, n: 'Because this nerve usually leaves proximally, it is often blocked separately. [[K5 s. 174]]' }
  ]
};

(() => {
  const nav = [['kok','Root and trunk'],['oluk','Interscalene groove'],['kosta','First rib'],['kord','Cord and branches'],['aksilla','Axillary block'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const resim = (id, ad) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="an04b_${id}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/anatomi/04b'] = {
    grup:'dersler', eyebrow:'Anatomy · Chapter 4 · Lesson 04b', baslik:'Brachial plexus: formation, relations and approaches to blockade',
    lede:'The brachial plexus provides the motor innervation of the upper limb and almost all of its sensation. [[K5 s. 165]] As the block level changes from the neck to the axilla, the nerves that the local anaesthetic can reach also change. [[K5 s. 171–174]]',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an04b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an04b-kok">
<h2>From five roots to three trunks</h2><p class="intro">The anterior rami of C5–C8 and most of the anterior ramus of T1 form three trunks between scalenus anterior and scalenus medius. [[K5 s. 165–166]]</p>
${resim('kok','Origin of the plexus at the root of the neck')}
<ul class="ozet">
<li><b>Course of the roots.</b> The five roots leave through the intervertebral foramina. [[K5 s. 165]] The C5–C7 roots pass behind the transverse foramen, which carries the vertebral vessels, and lie in the groove between the anterior and posterior tubercles of their own transverse processes. [[K5 s. 165]] Between the scalene muscles the roots lie above the second part of the subclavian artery. [[K5 s. 168]]</li>
<li><b>Union.</b> C5 and C6 unite in the upper trunk, C8 and T1 unite in the lower trunk, and C7 continues on its own as the middle trunk. [[K5 s. 166]]</li>
<li><b>Variation.</b> C4 and T2 often contribute additional fibres. [[K5 s. 165]] A prefixed plexus, with the main contribution from C4–C8, is usually accompanied by a cervical rib, and a postfixed plexus, with C6–T2, by an abnormal first rib. [[K5 s. 165]]</li>
<li><b>Sympathetic connection.</b> Grey rami communicantes reach C5–C6 from the middle cervical ganglion, C7–C8 from the inferior cervical ganglion, and T1 from its own ganglion. [[K5 s. 169]]</li>
<li><b>Branches in the neck.</b> The roots give branches to longus cervicis and the scalene muscles (C5–C8), the rhomboids (C5) and serratus anterior (C5–C7), and C5 also joins the phrenic nerve. [[K5 s. 169]] At trunk level the nerve to subclavius and the suprascapular nerve arise, both carrying C5–C6 fibres. [[K5 s. 169]] The root and trunk branches are supraclavicular, while the infraclavicular branches account for most of the plexus distribution. [[K5 s. 170]]</li>
<li><b>Nerve to rhomboids (C5).</b> It arises from the C5 root, pierces scalenus medius, passes deep to levator scapulae and innervates the rhomboid muscles. [[K5 s. 174]]</li>
<li><b>Nerve to serratus anterior (long thoracic nerve of Bell, C5–C7).</b> The C5 and C6 fibres pierce scalenus medius, while the C7 fibres pass in front of the muscle. The C7 contribution is not always present. [[K5 s. 174]] The three roots unite. The common trunk descends over the first rib, on serratus anterior in the medial wall of the axilla, and innervates every digitation of the muscle. [[K5 s. 174]]</li>
<li><b>Suprascapular nerve (C5–C6).</b> It arises from the upper trunk, crosses the posterior triangle, runs deep to trapezius and passes through the notch bridged by the suprascapular ligament. [[K5 s. 174]] It descends deep to supraspinatus and infraspinatus, innervates both, and also supplies sensation to the shoulder joint. [[K5 s. 174]]</li>
<li><b>Nerve to subclavius (C5–C6).</b> A small nerve arising from the upper trunk. It descends in front of the plexus and the third part of the subclavian artery, behind the subclavian vein, and innervates subclavius. [[K5 s. 174]] It sometimes contributes to the phrenic nerve. [[K5 s. 174]]</li>
</ul>
<details class="note plain"><summary>Read the figure · Follow C7 in both directions</summary>
<p>First find the middle trunk and follow it towards the spine. [[K5 s. 166]] There you arrive at a single root, C7. [[K5 s. 166]] If you start the same tracing from the upper trunk you reach C5 and C6, and from the lower trunk you reach C8 and T1. [[K5 s. 166]] When following the anterior ramus of T1, also take the first intercostal nerve into account, because only the larger part of the ramus enters the plexus. [[K5 s. 165–166]]</p>
<p>Now follow C7 towards the limb. [[K5 s. 166–168]] The anterior division of the middle trunk joins the lateral cord and the posterior division joins the posterior cord. [[K5 s. 168]] You can thus explain on the drawing how fibres from a single root can be found in two separate cords. [[K5 s. 166–168]]</p></details></section>
<section class="wrap blk ders-sec" id="an04b-oluk">
<h2>The interscalene groove and shoulder analgesia</h2><p class="intro">The suprascapular nerve, which provides much of the innervation of the shoulder joint, arises early from the upper trunk. [[K5 s. 171]] For this reason the plexus is targeted proximally in shoulder surgery. [[K5 s. 171]]</p>
${resim('oluk','The gap between the scalene muscles at the C6 level')}
<ul class="ozet">
<li><b>Follow the sheath between two layers.</b> The roots emerging from the groove between the tubercles enter the fatty connective tissue between two fibrous layers. [[K5 s. 166–167]] The anterior layer extends from the anterior tubercles to the posterior surface of scalenus anterior, and the posterior layer from the posterior tubercles to the anterior surface of scalenus medius. [[K5 s. 166]] Laterally the sheath surrounds the plexus and is theoretically continuous down to the axilla. [[K5 s. 166]] The rationale of the single injection is that the solution stays within the sheath and can reach all the nerves at that level. [[K5 s. 166]]</li>
<li><b>Target and effect.</b> The groove at the C6 level contains the roots and proximal trunks. [[K5 s. 171–172]] The interscalene approach, routinely used for shoulder surgery at the time of the book, gives very good analgesia of the shoulder, the lateral aspect of the arm and the distal clavicle. [[K5 s. 171–172]] Because sufficient anaesthetic often does not reach the lower trunk, the effect in the hand is weaker. [[K5 s. 172]]</li>
<li><b>Technique described in the book.</b> In the classical description the needle is advanced perpendicular to the skin in all planes, while the book notes that a more caudally directed angle is also often recommended. [[K5 s. 171–172]] With real-time ultrasound, the whole length of the needle should be seen with an in-plane approach, and with an out-of-plane approach the advance should be judged from tissue movement. [[K5 s. 172]] Echogenic needles were developed to improve visibility, and the use of ultrasound is associated with fewer needle passes and a shorter time to block onset. [[K5 s. 171]]</li>
<li><b>Assessing proximity to the nerve.</b> After the site is located with ultrasound, a stimulating needle can be used to look for contraction of deltoid or biceps brachii. [[K5 s. 171–172]] K5 reports the use of up to 30 mL of local anaesthetic, the addition of clonidine or dexamethasone to prolong the block, and catheter techniques. [[K5 s. 172]]</li>
<li><b>Close neighbours.</b> The cervical plexus, cervical sympathetic chain and phrenic nerve are also frequently blocked. [[K5 s. 172]] Injection into the vertebral artery or the external jugular vein can have serious consequences. [[K5 s. 172]] Needle contact with the neuraxis is particularly worrying because of the possibility of epidural or subarachnoid injection. [[K5 s. 172]]</li></ul>
<details class="note plain"><summary>In the oral exam · From block level to area of effect</summary><p>Assess the shoulder and the hand separately. [[K5 s. 171–172]] For the shoulder, the deciding question is whether the solution reaches the plexus before the suprascapular nerve leaves the upper trunk. [[K5 s. 171]] For the hand, it matters whether the same proximal injection spreads to the lower trunk. [[K5 s. 172]] These two anatomical relationships together explain why a block can give strong shoulder analgesia but be inadequate in the hand. [[K5 s. 171–172]]</p></details></section>
<section class="wrap blk ders-sec" id="an04b-kosta">
<h2>From the posterior triangle to the first rib</h2><p class="intro">The three trunks emerging from the scalene gap run close together, passing downwards and outwards, first across the floor of the posterior triangle and then over the first rib. [[K5 s. 168]]</p>
${resim('kosta','Subclavian vessels, plexus and first rib')}
<ul class="ozet">
<li><b>From superficial to deep.</b> In the posterior triangle, the trunks in their sheath of prevertebral fascia are covered by skin, platysma and deep fascia. [[K5 s. 168–169]] The inferior belly of omohyoid, the external jugular vein, the transverse cervical artery and the supraclavicular nerves cross the trunks. [[K5 s. 169]] In thin individuals the trunks can be rolled under the fingers on palpation. [[K5 s. 169]]</li>
<li><b>On the rib.</b> The upper and middle trunks lie above the subclavian artery and the lower trunk lies behind it. [[K5 s. 169]] The lower trunk may leave a groove on the rib just behind the arterial groove. [[K5 s. 169]]</li>
<li><b>Choice of approach.</b> Between the scalene gap and the first rib, the supraclavicular, intersternocleidomastoid and subclavian perivascular approaches have been described. [[K5 s. 168]] Periclavicular blocks aim to deliver local anaesthetic around the nerves where the entire plexus passes behind the clavicle. [[K5 s. 171]] The desired area of analgesia and the risk of pneumothorax from pleural puncture are the main considerations in the choice. [[K5 s. 171–173]]</li>
<li><b>Subclavian perivascular approach.</b> The description in the book follows the groove at C6 downwards to where the scalenes attach to the first rib. [[K5 s. 173]] If the arterial pulse can be felt, the target lies immediately posterior to it. [[K5 s. 173]] The needle is usually advanced under ultrasound, in-plane, along the axis of the clavicle. [[K5 s. 173]] On stimulation the forearm or hand muscles contract, and the volume described is up to 30 mL. [[K5 s. 173]]</li>
<li><b>Coverage and risk.</b> Although analgesia of the whole arm may be intended, the effect in the ulnar area is sometimes inadequate. [[K5 s. 173]] Using the rib as a backstop is an attempt to reduce the risk of puncturing the pleura. [[K5 s. 173]] Although the incidence is expected to be low in experienced hands, pneumothorax can occur, and the nearby subclavian vessels predispose to intravascular injection. [[K5 s. 173]]</li></ul></section>
<section class="wrap blk ders-sec" id="an04b-kord">
<h2>Divisions behind the clavicle and cords in the axilla</h2><p class="intro">At the lateral border of the first rib, each trunk divides into an anterior and a posterior division. [[K5 s. 168–169]] The three cords formed by the six divisions at the apex of the axilla are named in relation to the axillary artery. [[K5 s. 168–169]]</p>
${resim('kord','Cords around the axillary artery and the heads of the median nerve')}
<p>The divisions descend into the axilla behind the clavicle, subclavius and the suprascapular vessels that lie behind the clavicle. [[K5 s. 169]] At the apex the medial cord lies behind the artery, and the lateral and posterior cords lie lateral to the artery. [[K5 s. 169]] Behind pectoralis minor the cords take up the positions that match their names. [[K5 s. 169]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Cord</th><th>Which divisions unite?</th><th>Which nerves arise?</th></tr></thead><tbody>
<tr><th>Lateral</th><td>Anterior divisions of the upper and middle trunks (C5–C7). [[K5 s. 168]]</td><td>Lateral pectoral and musculocutaneous nerves (C5–C7), lateral head of the median nerve (C6–C7). [[K5 s. 169]]</td></tr>
<tr><th>Medial</th><td>Anterior division of the lower trunk (C8–T1). [[K5 s. 168]]</td><td>Medial pectoral nerve, medial cutaneous nerves of the arm and forearm, medial head of the median nerve (each C8–T1) and the ulnar nerve (C7–C8, T1). [[K5 s. 170]]</td></tr>
<tr><th>Posterior</th><td>Posterior divisions of all three trunks (C5–T1). [[K5 s. 168]]</td><td>Upper and lower subscapular nerves (C5–C6), between them the thoracodorsal nerve (latissimus dorsi, C6–C8), the axillary nerve (C5–C6) and the radial nerve (C5–T1). [[K5 s. 166]] [[K5 s. 170]]</td></tr></tbody></table></div>
<details class="note plain"><summary>Read the dissection · Choose the level to name the cords</summary>
<p>Follow the artery from the apex of the axilla to behind pectoralis minor. [[K5 s. 169]] The neural tissue you see lateral to the artery at the apex may belong to both the posterior and the lateral cord. [[K5 s. 169]] The cord behind the artery at the same place is the medial cord. [[K5 s. 169]] When describing the position of a cord, therefore, first state which level of the vessel you are looking at. [[K5 s. 169]]</p>
<p>In the K5 dissection of the upper arm, trapezius, deltoid, pectoralis major and minor, and the first rib are marked. [[K5 s. 170]] When pectoralis major is reflected backwards, the lateral and medial pectoral nerves, the nerves to serratus anterior and latissimus dorsi, and the lower subscapular nerve can be distinguished. [[K5 s. 170]] The vascular landmarks include the acromiothoracic trunk, the lateral thoracic artery, the cephalic vein and, distally, the brachial artery and vein. [[K5 s. 170]]</p></details>
<p>At the lateral border of pectoralis minor the lateral and medial cords give the two heads of the median nerve. [[K5 s. 168]] Beyond this border the lateral cord ends in the musculocutaneous nerve, the medial cord in the ulnar nerve, and the posterior cord in the radial and axillary nerves. [[K5 s. 168]]</p>
<p>Between the first rib and the axilla, the infraclavicular, vertical infraclavicular and coracoid approaches have been described. [[K5 s. 168]] In the infraclavicular and axillary approaches the aim is to reach the nerves that innervate the forearm and hand. [[K5 s. 171]]</p></section>
<section class="wrap blk ders-sec" id="an04b-aksilla">
<h2>Which nerves remain at the level of an axillary block?</h2><p class="intro">In the upper axilla the median, ulnar and radial nerves accompany the axillary artery and vein along the humerus. [[K5 s. 173]] The axillary block targets these three terminal nerves. [[K5 s. 173]]</p>
${resim('aksilla','Neurovascular bundle in the upper arm')}
<ul class="ozet">
<li><b>Distribution.</b> The branches to the shoulder and upper arm leave above this level, so the block is particularly suitable for the elbow, forearm and hand. [[K5 s. 174]] The musculocutaneous nerve also usually leaves more proximally and is often blocked separately. [[K5 s. 174]]</li>
<li><b>Surface landmark.</b> In the K5 description the arm is abducted to 90° to the trunk and the axillary pulse is sought as proximally as possible. [[K5 s. 174]] On entering beside the artery, one looks for paraesthesia in the hand and, if a stimulator is used, for contraction of the muscles supplied by one of the target nerves. [[K5 s. 174]]</li>
<li><b>Spread.</b> The single injection relies on the view that the nerves and vessels are enclosed in a common fascial sheath. [[K5 s. 174]] The book describes 30–60 mL of local anaesthetic for this technique, and 10 mL per nerve for the multiple-injection technique in which the three nerves are found separately. [[K5 s. 174]]</li></ul>
<details class="note plain"><summary>Compare the approaches · Analgesia in the ulnar area</summary><p>If analgesia in the hand is inadequate after an interscalene block, consider that the solution may not have reached the lower trunk. [[K5 s. 172]] Although the trunks lie together at the level of the first rib, analgesia in the territory of the ulnar nerve may sometimes be incomplete with a subclavian perivascular block. [[K5 s. 168]] [[K5 s. 173]] At the axilla, by contrast, the ulnar nerve is one of three targets, with the median and radial nerves, that can be identified one by one. [[K5 s. 173–174]]</p></details>
<h3>Nerve Block Atlas</h3><nav class="an04b-atlas" aria-label="Nerve Block Atlas">
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=interskalen">Interscalene block</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=supraklavikuler">Supraclavicular block</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=infraklavikuler">Infraclavicular block</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=aksiller">Axillary block</a></nav></section>
<section class="wrap blk ders-sec" id="an04b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="an04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="an04b-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>Why would you choose the interscalene approach for shoulder surgery? How would your target change if the procedure on the same patient were hand surgery?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>The suprascapular nerve, one of the main nerves of the shoulder joint, arises early from the upper trunk. [[K5 s. 171]]</li><li>At the C6 level, the roots and proximal trunks between scalenus anterior and medius are reached. [[K5 s. 171–172]]</li><li>With an interscalene block the lower trunk is often incompletely blocked, limiting analgesia in the hand. [[K5 s. 172]]</li><li>In the axilla the median, radial and ulnar nerves can be targeted beside the vessels, whereas the musculocutaneous nerve usually leaves higher up. [[K5 s. 173–174]]</li></ol>
<div class="note"><b>Draw.</b> Draw the five roots, three trunks, six divisions and three cords, and add the first rib, the clavicle and the axillary artery. [[K5 s. 165–169]]</div>
<div class="note plain"><b>Follow-up questions.</b> Which trunk lies behind the artery at the level of the first rib? How does the position of the medial cord change once it lies behind pectoralis minor? Which nerve blocks frequently accompany an interscalene block? [[K5 s. 169]] [[K5 s. 172]]</div></section>
<section class="wrap blk ders-sec" id="an04b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the scalene gap the C5–T1 roots gather into three trunks, and the six divisions behind the clavicle become three cords in the axilla. [[K5 s. 165–168]]</li>
<li>The early origin of the suprascapular nerve explains the proximal target for the shoulder, and the frequent sparing of the lower trunk in an interscalene block explains the distal target for the hand. [[K5 s. 171–172]]</li>
<li>The first rib provides a backstop in the perivascular approach, and the nearby pleura and subclavian vessels determine the risk of complications. [[K5 s. 173]]</li>
<li>In the axillary approach the median, ulnar and radial nerves are sought, and the musculocutaneous nerve is assessed separately. [[K5 s. 173–174]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/04a">← Spinal nerves, cervical plexus and stellate ganglion</a><a href="#/dersler/anatomi/04c">Next: Branches of the brachial plexus and segmental innervation of the upper limb →</a></nav></section>`
  };
})();
