VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  VERI.sorular['an04a-1'] = {
    no: 1, kagit: 'Paper A · Anatomy', kok: 'Spinal nerves and posterior primary rami', kaynak: '[[K5 s. 149–154]]',
    onermeler: [
      { t: 'The anterior root contains the sensory ganglion.', d: false, n: 'The ganglion lies on the sensory posterior root. [[K5 s. 149]]' },
      { t: 'The C8 nerve emerges between C7 and T1.', d: true, n: 'C8 emerges below the last of the seven cervical vertebrae. [[K5 s. 150]]' },
      { t: 'The cutaneous fibres of the T6 posterior ramus are carried in the lateral branch.', d: false, n: 'In the upper segments, up to and including T6, the medial branch carries the cutaneous fibres. [[K5 s. 151]]' },
      { t: 'The medial branch of the C2 posterior ramus reaches the vertex.', d: true, n: 'The greater occipital nerve ascends medial to the occipital artery to reach the vertex. [[K5 s. 153]]' },
      { t: 'The L5 posterior ramus innervates the adjacent gluteal skin.', d: false, n: 'The posterior rami of L4–L5 carry no cutaneous fibres. [[K5 s. 151]]' }
    ]
  };
  VERI.sorular['an04a-2'] = {
    no: 2, kagit: 'Paper A · Anatomy', kok: 'Branches of the cervical plexus and the area covered by the block', kaynak: '[[K5 s. 156–159]]',
    onermeler: [
      { t: 'C1 fibres reach thyrohyoid via the hypoglossal nerve.', d: true, n: 'C1 fibres travelling with XII supply thyrohyoid and geniohyoid. [[K5 s. 156–157]]' },
      { t: 'The lesser occipital nerve supplies the lower two thirds of the medial surface of the ear.', d: false, n: 'The lesser occipital innervates the upper third and the great auricular the lower two thirds. [[K5 s. 157–158]]' },
      { t: 'The anterior cutaneous nerve of the neck passes deep to the external jugular vein.', d: true, n: 'Running horizontally over sternocleidomastoid, the nerve passes beneath the vein. [[K5 s. 158]]' },
      { t: 'The root values of the supraclavicular nerves are C3 and C4.', d: true, n: 'The descending cutaneous branches of the plexus carry C3–C4 fibres. [[K5 s. 157]]' },
      { t: 'In a deep cervical plexus block the phrenic nerve is usually spared.', d: false, n: 'Phrenic block is common. [[K5 s. 159]]' }
    ]
  };
  VERI.sorular['an04a-3'] = {
    no: 3, kagit: 'Paper A · Anatomy', kok: 'Stellate ganglion and phrenic nerve', kaynak: '[[K5 s. 161–165]]',
    onermeler: [
      { t: 'The inferior cervical ganglion lies at the level of the cricoid cartilage.', d: false, n: 'The inferior cervical ganglion lies at the level of the C7–T1 disc. [[K5 s. 161]]' },
      { t: 'The ipsilateral pupil may constrict after a stellate ganglion block.', d: true, n: 'Miosis occurs when the sympathetic supply to the pupillary dilator is interrupted. [[K5 s. 161–163]]' },
      { t: 'The nerve of Kuntz connects the T2 ganglion to the first thoracic nerve.', d: true, n: 'This connection may provide a route outside the chain for fibres to the upper limb. [[K5 s. 162]]' },
      { t: 'The right phrenic nerve descends lateral to the right atrium.', d: true, n: 'The pericardium lies between the nerve and the right atrium. [[K5 s. 165]]' },
      { t: 'The left phrenic nerve passes in front of the root of the left lung.', d: true, n: 'The left phrenic nerve descends in front of the root onto the pericardium over the left ventricle. [[K5 s. 165]]' }
    ]
  };

  const nav = [["kok",'Roots and foramen'],["oksipital",'Posterior rami'],["ansa",'Cervical loops'],["deri",'Cutaneous branches'],["blok",'Block landmarks'],["stellat",'Stellate ganglion'],["horner",'Sympathetic block'],["frenik",'Phrenic nerve'],["p1",'Part I'],["p2",'Part II'],["ozet",'Summary']];
  SAYFALAR['dersler/anatomi/04a'] = {
    grup: 'dersler', eyebrow: 'Anatomy · Chapter 4 · Lesson 04a',
    baslik: 'Spinal nerves, cervical plexus and stellate ganglion',
    lede: 'Follow a spinal nerve from its root to its skin territory. In the neck, depending on the spread of local anaesthetic, analgesia of the shoulder skin, phrenic block or miosis may be seen. [[K5 s. 157–159]] [[K5 s. 161–165]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an04a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an04a-kok">
<h2>How is a spinal nerve formed?</h2>
<p class="intro">The anterior root is motor and the posterior root is sensory. [[K5 s. 149]] They unite just distal to the ganglion on the posterior root to form the spinal nerve. [[K5 s. 149]]</p>
<div class="viz"><div class="viz-head"><h3>Anterior and posterior roots</h3></div><div data-viz="an04a_kok"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>From the spinal cord to the body wall</h3>
<ul class="ozet">
  <li><b>Rootlets.</b> Motor rootlets leaving the anterior grey column gather into bundles. [[K5 s. 149]] Sensory rootlets enter the cord at the level of the posterior grey column through the posterolateral groove. [[K5 s. 149]]</li>
  <li><b>Spinal root of the accessory nerve.</b> Fine lateral rootlets from the upper four to six cervical segments unite. [[K5 s. 149]] The resulting root ascends beside the cord and passes through the foramen magnum. [[K5 s. 149]]</li>
  <li><b>Where the meninges end.</b> Pia and arachnoid accompany both roots and end where the roots pierce the dura separately. [[K5 s. 149]] The dural cuff continues to the union of the roots, where it blends with the nerve sheath. [[K5 s. 149]]</li>
  <li><b>First branch.</b> A small meningeal branch returns into the intervertebral canal to supply neighbouring vessels and ligaments. [[K5 s. 149]] The spinal nerve divides at once, in the same region, into anterior and posterior primary rami. [[K5 s. 149]]</li>
  <li><b>Typical thoracic nerve.</b> The posterior ramus passes between the transverse processes. [[K5 s. 149]] Its medial and lateral branches go to the adjacent vertebral muscles, and one of the two also goes to the skin. [[K5 s. 149]] This typical pattern is seen only in the thoracic segments; in other regions, especially where the anterior rami form plexuses, it varies. [[K5 s. 149]]</li>
  <li><b>Anterior ramus.</b> White and grey rami communicantes connect the anterior ramus to the sympathetic chain. [[K5 s. 149]] About halfway along its course in the trunk wall, the anterior ramus gives off the lateral cutaneous branch. [[K5 s. 149]] This divides into anterior and posterior branches. [[K5 s. 149]] The main trunk ends anteriorly as the anterior cutaneous branch, reaching the skin near the midline. [[K5 s. 149]]</li>
</ul>
<h3>Which nerve leaves at which vertebral level?</h3>
<p>There are 31 pairs of spinal nerves: eight cervical, twelve thoracic, five lumbar, five sacral and one coccygeal. [[K5 s. 149]]</p>
<ul class="ozet">
  <li><b>C1–C7.</b> The suboccipital nerve (C1) emerges between the occiput and the posterior arch of the atlas. [[K5 s. 150]] C2–C7 also pass above the vertebra after which they are named. [[K5 s. 150]]</li>
  <li><b>C8 and below.</b> C8 passes between C7 and T1. [[K5 s. 150]] The nerves below this leave beneath their own vertebrae. [[K5 s. 150]] In the adult the spinal cord ends on average at the level of the L1–L2 disc. [[K5 s. 150]] For this reason, at lower levels the roots travel a longer distance to reach their exit foramen. [[K5 s. 150]]</li>
  <li><b>Ganglia.</b> The usual site of the dorsal root ganglion is the intervertebral foramen. [[K5 s. 149]] The C1 and C2 ganglia lie on the posterior arches of their own vertebrae, and the sacral and coccygeal ganglia lie within the sacral canal. [[K5 s. 150]]</li>
</ul>
<h3>Paravertebral space</h3>
<p>This potential space outside the vertebral canal allows the spinal nerve roots to be reached without entering the epidural or subarachnoid space. [[K5 s. 150–151]]</p>
<ul class="ozet">
  <li><b>Medial boundary.</b> The pedicles and intervertebral foramina define the side of the space next to the vertebral canal. [[K5 s. 150]]</li>
  <li><b>Lateral relations.</b> In the thorax these are the pleura and lungs; in the lumbar region, sacrospinalis and the fibres at the origin of psoas. [[K5 s. 151]]</li>
  <li><b>Contents.</b> Spinal nerve roots and vessels lie in loose fat and areolar connective tissue. [[K5 s. 151]]</li>
  <li><b>Spread.</b> Local anaesthetic can produce a unilateral block involving two to four segments. [[K5 s. 151]] Cervical injection can give analgesia of the upper limb, and thoracic injection analgesia for thoracic, breast, renal and biliary surgery. [[K5 s. 151]] Lumbar injection is used for lower abdominal, hip and leg surgery. [[K5 s. 151]]</li>
  <li><b>Identifying the space.</b> The book describes loss of resistance, seeking a muscle response in the distribution of the relevant root with stimulation, and the use of ultrasound together with these methods. [[K5 s. 151]] A catheter allows continuous paravertebral analgesia after surgery and its use is becoming increasingly common. [[K5 s. 151]]</li>
</ul>
<nav class="an04a-atlas" aria-label="Nerve Block Atlas"><b>Nerve Block Atlas</b>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=paravertebral">Thoracic paravertebral block</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=esp">Erector spinae plane block</a></nav>
<details class="an04a-okuma"><summary>Distinguish the root, ganglion and ramus in cross-section</summary>
<p>From the cord outwards, follow first the rootlets and then the two separate roots. [[K5 s. 149]] If you return from the side where you see the ganglion towards the centre, you reach the entry sulcus of the sensory fibres. [[K5 s. 149]] Going outwards from the same point, with the anterior root joining, the common nerve and then the two primary rami come into view. [[K5 s. 149]] Calling a structure “posterior” therefore does not by itself define the fibres it carries. [[K5 s. 149]] The posterior root is sensory, but the posterior primary ramus has fibres going both to the skin and to the adjacent back muscles. [[K5 s. 149]]</p>
<p>In a typical nerve of the thoracic trunk wall, distinguish two separate divisions. [[K5 s. 149]] The anterior primary ramus, which leaves beside the vertebral column, gives a cutaneous branch to the side of the trunk wall further along. [[K5 s. 149]] The anterior and posterior divisions of this lateral cutaneous branch are a different level of branching from the anterior and posterior primary rami beside the vertebral column. [[K5 s. 149]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-oksipital">
<h2>Posterior primary rami and the occipital nerves</h2>
<p class="intro">The posterior rami give segmental fibres to the skin and muscles of the back. [[K5 s. 151]] Their territories slope downwards and outwards and overlap. [[K5 s. 151]] For this reason, cutting or blocking a single nerve does not reliably give anaesthesia in the corresponding strip of skin. [[K5 s. 151]]</p>
<div class="viz"><div class="viz-head"><h3>C1 and C2 in the suboccipital triangle</h3></div><div data-viz="an04a_oksipital"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The posterior rami do not form plexuses and do not extend into the limbs. [[K5 s. 151]] Except for C1 and C2, they are smaller than the anterior ramus at the same level. [[K5 s. 151]] Except for C1, S4, S5 and Co1, they divide into medial and lateral branches within the dorsal muscle mass. [[K5 s. 151]]</p>
<p>The fibres to the skin are carried by the medial branch down to and including T6, and by the lateral branch below T6. [[K5 s. 151–152]] The posterior rami of C1, C6–C8 and L4–L5 contain no cutaneous fibres. [[K5 s. 151–152]]</p>
<h3>Trace the layers of the posterior neck</h3>
<ul class="ozet">
  <li><b>C1.</b> This motor ramus is larger than the corresponding anterior ramus and does not bifurcate. [[K5 s. 151–153]] It enters the suboccipital triangle between the posterior arch of the atlas and the vertebral artery. [[K5 s. 151–153]] It innervates the obliquus capitis superior and inferior muscles that surround the triangle and rectus capitis posterior major; it also gives branches to rectus capitis posterior minor and semispinalis capitis. [[K5 s. 151–153]]</li>
  <li><b>C2.</b> The largest of the cervical posterior rami emerges between the posterior arch of the atlas and the lamina of the axis. [[K5 s. 153]] As it winds around the lower border of obliquus capitis inferior it gives a branch to the muscle, then divides into a large medial and a small lateral branch. [[K5 s. 153]]</li>
  <li><b>Greater occipital nerve.</b> The medial branch of C2 pierces semispinalis capitis and then trapezius, and receives a fine fibre from the medial branch of C3. [[K5 s. 153]] It ascends medial to the occipital artery to the vertex. [[K5 s. 153]] In front it overlaps the skin territory of the lesser occipital nerve and gives a muscular branch to semispinalis. [[K5 s. 153]]</li>
  <li><b>Cervicogenic headache.</b> The greater occipital nerve sometimes contributes to the pain, and infiltration may give analgesia. [[K5 s. 153]] C2 pain may be referred to the trigeminal area. [[K5 s. 153]] The landmark for the block is one third of the distance between the occipital protuberance and the mastoid, just medial to the occipital artery. [[K5 s. 153–154]]</li>
  <li><b>C2–C8.</b> The lateral branch of C2 is purely motor and supplies the posterior cervical muscles. [[K5 s. 154]] The medial branch of C3 passes as the third occipital nerve to the skin of the lower occiput, and its lateral branch to the posterior cervical muscles. [[K5 s. 154]] Both branches of C4–C8 go to these muscles, while the medial branches of C4 and C5 also reach the overlying skin. [[K5 s. 154]]</li>
  <li><b>Trapezius.</b> Its main motor source is the accessory nerve, and it also receives small branches from the anterior rami of C3–C4. [[K5 s. 154]]</li>
</ul>
<h3>From the back to the coccyx</h3>
<ul class="ozet">
  <li><b>Thoracic.</b> Both branches innervate the back muscles. [[K5 s. 154]] The medial branches of the upper six reach the skin beside the spinous process; the lateral branches of the lower six carry nerve fibres to both muscle and skin. [[K5 s. 154]]</li>
  <li><b>Level of the skin territory.</b> The distance the cutaneous branch descends increases caudally. [[K5 s. 154]] T1 reaches just below its own vertebra, T10–T11 the skin of the loin, and T12 runs along the iliac crest to reach the upper gluteal skin. [[K5 s. 154]]</li>
  <li><b>Lumbar.</b> All the medial and lateral branches are distributed to the lumbar muscles. [[K5 s. 154]] The first three lateral branches extend to the skin over the posterior superior iliac spine and the adjacent gluteal region. [[K5 s. 154]]</li>
  <li><b>Sacral.</b> S1–S4 emerge through the posterior sacral foramina. [[K5 s. 154]] The posterior ramus of S5 branches off after the main nerve has emerged between the sacral and coccygeal cornua. [[K5 s. 154]] All of these rami, which diminish in size downwards, innervate sacrospinalis. [[K5 s. 154]] Only the upper three give lateral branches to the skin of the sacrum. [[K5 s. 154]]</li>
  <li><b>Coccygeal.</b> The small Co1 reaches the skin over the coccyx without dividing. [[K5 s. 154]]</li>
</ul>
<details class="an04a-okuma"><summary>Return from the occipital skin to the root</summary>
<p>Traced backwards from the skin near the vertex, the greater occipital nerve passes through the layers of trapezius and then semispinalis capitis to reach the posterior ramus of C2. [[K5 s. 153]] The lesser occipital nerve, followed for the skin just behind and above the mastoid, returns along the posterior border of sternocleidomastoid to the anterior ramus of C2. [[K5 s. 153]] [[K5 s. 157]] The skin of the lower occiput is reached by the third occipital nerve, which comes from the medial branch of the C3 posterior ramus. [[K5 s. 154]]</p>
<p>When applying the same approach to the back, do not treat the level of a point on the skin as equal to the vertebral level. [[K5 s. 154]] For example, for the upper gluteal skin, take into account both the T12 branches running along the iliac crest and the lateral branches of the upper three lumbar posterior rami. [[K5 s. 154]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-ansa">
<h2>Loops and muscular branches of the cervical plexus</h2>
<p class="intro">The anterior primary rami carry motor and sensory fibres to the limbs and to the anterolateral parts of the neck, thorax and abdomen. [[K5 s. 154–155]] In the trunk this is largely through segmental thoracic branches, and in the neck and limbs through the cervical, brachial, lumbar and sacral plexuses. [[K5 s. 154–155]]</p>
<div class="viz"><div class="viz-head"><h3>Ansa cervicalis on the carotid sheath</h3></div><div data-viz="an04a_ansa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The anterior rami of C1–C4 form three loops deep to sternocleidomastoid, on scalenus medius and levator scapulae. [[K5 s. 156]] The adjacent pairs are C1–C2, C2–C3 and C3–C4. [[K5 s. 156]] Often the fourth loop connects with the brachial plexus. [[K5 s. 156]] The cervical plexus carries fibres to the muscles and skin of the neck and to the diaphragm. [[K5 s. 156]]</p>
<ul class="ozet">
  <li><b>Course of C1.</b> This wholly motor anterior ramus passes between the posterior arch and the vertebral artery, in the groove behind the superior articular facet of the atlas. [[K5 s. 156]] As it turns forwards around the outside of the lateral mass, it lies medial to the artery emerging from the transverse foramen. [[K5 s. 156]]</li>
  <li><b>First loop.</b> C1 gives small branches to rectus capitis lateralis, rectus capitis anterior and longus capitis. [[K5 s. 156]] It then turns downwards and joins the ascending branch of C2 in front of the transverse process of the atlas. [[K5 s. 156]] Most of the fibres of the loop pass forwards at the level of the atlas to join the hypoglossal nerve. [[K5 s. 156]]</li>
  <li><b>Fibres carried with XII.</b> C1 fibres go to geniohyoid and thyrohyoid. [[K5 s. 156–157]] The descending branch of the hypoglossal nerve gives a branch to the anterior belly of omohyoid. [[K5 s. 156–157]] When it unites with the descending cervical branch of C2–C3, the ansa cervicalis is formed on the carotid sheath. [[K5 s. 156–157]] The ansa sends fibres to sternohyoid, sternothyroid and the posterior belly of omohyoid. [[K5 s. 156–157]]</li>
  <li><b>C2 and the roots below it.</b> The anterior ramus of C2 emerges behind the superior articular process of the axis, runs lateral to the vertebral artery and divides into branches ascending to C1 and descending to C3. [[K5 s. 157]] The other cervical anterior rami emerge from the foramen in front of the articular pillar and lateral to the vertebral artery. [[K5 s. 157]] Each root receives a grey ramus communicans from the superior cervical ganglion. [[K5 s. 157]]</li>
  <li><b>Four groups of branches.</b> Communicating branches reach XII, the vagus and the cervical sympathetic chain. [[K5 s. 157]] Superficial branches go to the skin, deep branches to muscles, and the phrenic nerve to the diaphragm. [[K5 s. 157]] For anaesthesia the superficial branches and the phrenic nerve are particularly important. [[K5 s. 157]]</li>
  <li><b>Deep muscular branches.</b> The recti capitis, longus capitis and longus cervicis receive fibres from these branches. [[K5 s. 159]] The plexus contributes to the innervation of scalenus medius, but the scalene muscles receive most of their innervation from the roots of the brachial plexus. [[K5 s. 159]] Levator scapulae receives fibres from C3–C4. [[K5 s. 159]] Sternocleidomastoid (C2–C3) and trapezius (C3–C4) also receive branches from the plexus in addition to the spinal accessory nerve, their main motor source. [[K5 s. 159]]</li>
</ul>
<details class="an04a-okuma"><summary>Trace a muscular branch back to its source</summary>
<p>That the fibres reaching thyrohyoid are carried with XII in the neck does not change their segmental origin; they come from C1. [[K5 s. 156–157]] If asked about omohyoid, first decide which belly is meant. [[K5 s. 157]] The branch to the anterior belly leaves from the descending branch of the hypoglossal nerve, whereas the fibres to the posterior belly come from the ansa. [[K5 s. 157]] To draw this distinction, place a loop on the carotid sheath and trace separately the upper limb arriving with C1 and the descending cervical limb arriving with C2–C3. [[K5 s. 156–157]]</p>
<p>Also keep the three root loops of the plexus distinct from the position of the ansa. [[K5 s. 156–157]] The root loops lie beneath sternocleidomastoid, on scalenus medius and levator scapulae. [[K5 s. 156]] The ansa, by contrast, is the loop that distributes fibres to the infrahyoid muscles and lies next to the carotid sheath. [[K5 s. 157]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-deri">
<h2>Skin territories of the superficial cervical plexus</h2>
<p class="intro">The lesser occipital and great auricular nerves ascend, the anterior cutaneous nerve of the neck passes forwards, and the supraclavicular branches descend. [[K5 s. 157]] C1 has no cutaneous branch. [[K5 s. 157]]</p>
<div class="viz"><div class="viz-head"><h3>Four cutaneous branches from ear to shoulder</h3></div><div data-viz="an04a_deri"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Lesser occipital (C2).</b> It hooks around the spinal accessory nerve, ascends along the posterior border of sternocleidomastoid and pierces the deep fascia in the upper part of the posterior triangle. [[K5 s. 157]] The auricular branch goes to the upper third of the medial surface of the ear, the mastoid branch to the skin of the mastoid, and the occipital branch to the occipital region just above and behind the mastoid. [[K5 s. 157]]</li>
  <li><b>Great auricular (C2–C3).</b> This is the largest cutaneous branch. [[K5 s. 157–158]] It winds around the middle of the posterior border of the muscle and runs over the muscle towards the angle of the mandible, where it gives three terminal branches. [[K5 s. 157–158]] The auricular branch supplies the lower two thirds of the medial surface of the ear and the lateral surface of the lobule. [[K5 s. 157–158]] The mastoid branch goes to the skin of the mastoid and the facial branch to the skin over masseter and parotid. [[K5 s. 157–158]]</li>
  <li><b>Anterior cutaneous nerve of the neck (C2–C3).</b> It emerges just below the great auricular nerve. [[K5 s. 157–158]] Running horizontally over sternocleidomastoid, it passes deep to (sometimes superficial to) the external jugular vein. [[K5 s. 157–158]] It pierces the deep fascia at the anterior border of the muscle and is distributed to the skin of the whole anterior surface of the neck. [[K5 s. 157–158]]</li>
  <li><b>Supraclavicular nerves (C3–C4).</b> The common trunk emerges from behind the muscle just below the other cutaneous branches. [[K5 s. 157–159]] The medial, intermediate and lateral branches pierce the deep fascia above the clavicle and pass over the bone. [[K5 s. 157–159]] They reach the skin of the upper sternum, the upper chest wall (down to the 3rd rib) and the upper part of deltoid. [[K5 s. 157–159]]</li>
</ul>
<p>The supraclavicular branches can be rolled under the finger on the anterior border of the clavicle. [[K5 s. 159]] Their frequent involvement in the interscalene approach can be explained by cranial spread of local anaesthetic in the paravertebral region. [[K5 s. 159]]</p>
<details class="an04a-okuma"><summary>Find the branch from the skin of the ear and shoulder</summary>
<p>On the medial surface of the pinna, first assess the height. [[K5 s. 157–158]] The upper-third area leads to the lesser occipital nerve, and the two-thirds area below it to the great auricular nerve. [[K5 s. 157–158]] If the lateral surface of the ear lobule and the skin over the parotid next to the angle of the mandible are asked about together, separate terminal branches of the great auricular nerve reach both. [[K5 s. 158]]</p>
<p>When interpreting a sensory change over the shoulder, think separately about which plexus the nerve comes from and about where the local anaesthetic has spread. [[K5 s. 159]] The skin covering the upper part of deltoid receives the descending branches of the cervical plexus. [[K5 s. 158–159]] Involvement of this area in an interscalene procedure is explained by probable cranial spread, not by the origin of the supraclavicular branches. [[K5 s. 159]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-blok">
<h2>Surface and depth in cervical block</h2>
<p class="intro">For operations in the anterior triangle such as carotid endarterectomy, superficial and deep plexus blocks can be used together. [[K5 s. 159]] The expected area is the occiput, neck, shoulder and upper pectoral region. [[K5 s. 159]]</p>
<div class="viz"><div class="viz-head"><h3>Landmarks between the mastoid and the clavicle</h3></div><div data-viz="an04a_blok"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Superficial target.</b> The superficial branches lie together at the middle of the posterior border of sternocleidomastoid. [[K5 s. 159]] The book reports that 5–10 mL of local anaesthetic at this point generally gives analgesia of the skin of the anterior triangle. [[K5 s. 159]]</li>
  <li><b>Deep target.</b> With the patient supine and the head turned to the opposite side, the mastoid tip and the transverse process of C6 at the level of the cricoid are identified. [[K5 s. 159–160]] C6 is the most prominent of the cervical transverse processes. [[K5 s. 159–160]] The C2–C4 roots lie deep to the line joining these two landmarks. [[K5 s. 159–160]]</li>
  <li><b>Three levels.</b> The transverse process of C2 lies 1.5–2.0 cm distal to the tip of the mastoid. [[K5 s. 159–160]] C4 lies about halfway between the mastoid and the clavicle. [[K5 s. 159–160]] For C3, the midpoint between C2 and C4 is taken. [[K5 s. 159–160]]</li>
  <li><b>Relation of needle tip to bone.</b> In the book’s description, after subcutaneous infiltration the needle is advanced perpendicularly and generally contacts the transverse process of C2 at 1–2 cm. [[K5 s. 159]] After bone contact, the needle is withdrawn 1 mm and aspiration is performed to check for intravascular or subarachnoid placement. [[K5 s. 159]] 3–5 mL is given at C2, and the procedure is repeated at C3 and C4. [[K5 s. 159]]</li>
  <li><b>Neighbouring nerves.</b> Phrenic block is common and the book advises avoiding bilateral deep block. [[K5 s. 159]] Cervical sympathetic block may produce Horner syndrome, and sometimes the vagus is also affected. [[K5 s. 159]]</li>
</ul>
<details class="an04a-okuma"><summary>Show two different targets in the same neck</summary>
<p>When a superficial block is asked about, put your hand on the midpoint of the posterior border of the muscle, where the cutaneous branches lie close together. [[K5 s. 157–159]] When a deep block is asked about, first define the line between the two surface landmarks, then show the levels of the three separate transverse processes. [[K5 s. 159–160]] The mastoid is both the upper end of the line and the point used to estimate the distance to C2. [[K5 s. 159–160]] For C4 the lower reference is the clavicle. [[K5 s. 159–160]]</p>
<p>In assessing the block area, explain analgesia of the skin at the front of the neck as lying within the expected sensory territory, and effects on diaphragmatic movement as involvement of the neighbouring phrenic nerve. [[K5 s. 159]] Involvement of the sympathetic chain or vagus likewise shows other neural structures that a deep injection can reach in the same region. [[K5 s. 159]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-stellat">
<h2>Stellate ganglion and Horner syndrome</h2>
<p class="intro">The inferior cervical ganglion fuses with the first thoracic ganglion in about 80% of cases. [[K5 s. 161]] The name stellate may be used for the two together even when the ganglia remain separate. [[K5 s. 161]]</p>
<div class="viz"><div class="viz-head"><h3>Sympathetic chain at the root of the neck</h3></div><div data-viz="an04a_stellat"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Inferior cervical ganglion.</b> It lies at the level of the C7–T1 disc, in front of the anterior ramus of C8 and behind the vertebral vessels. [[K5 s. 161]] If the subclavian artery arches high, the ganglion lies just behind the upper border of the artery. [[K5 s. 161]]</li>
  <li><b>First thoracic ganglion.</b> It rests behind the pleura on the neck of the first rib. [[K5 s. 161]] The inferior cervical ganglion is connected to the middle cervical ganglion both by the sympathetic chain and by the ansa subclavia, which loops around the lower border of the subclavian artery and ascends. [[K5 s. 161]]</li>
  <li><b>Pathway to the head and neck.</b> T1–T2 preganglionic fibres ascend in the chain and mostly synapse in the superior cervical ganglion. [[K5 s. 161]]</li>
  <li><b>Pathway to the upper limb.</b> T2–T7 fibres synapse mainly in the T1–T2 ganglia and the inferior and middle cervical ganglia. [[K5 s. 161]] Grey rami communicantes carry the fibres to the roots of the brachial plexus. [[K5 s. 161]]</li>
</ul>
<details class="an04a-okuma"><summary>Separate the sympathetic fibres to the head and the arm</summary>
<p>Because the spinal segment and the sympathetic ganglion can be named with the same words, state first the segment from which the fibre leaves and then the ganglion in which it synapses. [[K5 s. 161]] In the head-and-neck pathway, fibres from T1 and T2 are carried upwards and mostly reach the superior cervical ganglion. [[K5 s. 161]] In the pathway to the arm, the input is from segments T2–T7, and the synapses occur in the upper thoracic or the inferior and middle cervical ganglia. [[K5 s. 161]] The next connection to the brachial plexus is made by grey rami. [[K5 s. 161]]</p>
<p>Apply these two pathways to upper dorsal sympathectomy. [[K5 s. 162]] If the white ramus communicans of T1 and the stellate ganglion can be preserved, the main pathway to the head and neck is spared. [[K5 s. 162]] For the fibres to the arm, the nerve of Kuntz, running outside the chain from the T2 ganglion to the first thoracic nerve, must also be sought. [[K5 s. 162]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-horner">
<h2>Sympathetic block and Horner signs</h2>
<p class="intro">In brachial plexus infiltration the solution may spread to the neighbouring lower cervical chain and the stellate ganglion. [[K5 s. 161]] Sympathetic block of the head and neck is common. [[K5 s. 161]]</p>
<div class="viz"><div class="viz-head"><h3>Compare the two pupils on the same face</h3></div><div data-viz="an04a_horner"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Horner signs.</b> Paralysis of the pupillary dilator causes miosis, and loss of sympathetic innervation of the muscle that raises the upper eyelid causes ptosis. [[K5 s. 161–162]] Vasodilatation and anhidrosis develop on the same side of the face. [[K5 s. 161–162]] Vasodilatation also causes nasal congestion on the same side. [[K5 s. 161–162]] Whether true enophthalmos occurs is doubtful. [[K5 s. 161–162]]</li>
  <li><b>Upper dorsal sympathectomy.</b> The chain is divided just below the T3 ganglion, and its connections are separated by dissection upwards along the chain. [[K5 s. 162]] The stellate ganglion and the white ramus communicans of T1 are preserved. [[K5 s. 162]] In this way the T2–T7 preganglionic supply to the arm is interrupted while the main innervation of the head and neck through T1 is preserved, and Horner syndrome is avoided. [[K5 s. 162]] Thoracoscopy allows the upper chain to be seen and both sides to be treated in the same session. [[K5 s. 162]]</li>
  <li><b>Nerve of Kuntz.</b> Some fibres to the arm may leave the chain below the T1 ganglion and reach the brachial plexus directly. [[K5 s. 162]] The fairly constant Kuntz branch from the T2 ganglion to the first thoracic nerve must be found and divided for a complete sympathectomy. [[K5 s. 162]]</li>
</ul>
<h3>Why does C6 matter in a stellate block?</h3>
<ul class="ozet">
  <li><b>Indications.</b> The book lists refractory angina, complex regional pain syndrome of the arm, phantom pain, postherpetic neuralgia and shoulder–hand syndrome. [[K5 s. 162]] Acute or chronic circulatory insufficiency of the arm due to frostbite, Raynaud syndrome, trauma, embolism, scleroderma or obliterative disease may also benefit. [[K5 s. 162]]</li>
  <li><b>Position and surface landmark.</b> The patient lies supine with the neck extended and the mouth slightly open to relax the neck muscles. [[K5 s. 162–163]] The patient is asked not to talk or move the neck. [[K5 s. 162–163]] At the level of the cricoid, the transverse process of C6 (Chassaignac’s tubercle) is sought. [[K5 s. 162–163]] The carotid and sternocleidomastoid may need to be retracted laterally for palpation. [[K5 s. 162–163]]</li>
  <li><b>Bone contact at C6.</b> In the book’s description, a bleb of local anaesthetic is raised in the skin and the needle is advanced perpendicular to the skin, backwards, until it contacts the transverse process of C6. [[K5 s. 162]] Depending on body build the depth may reach 3 cm. [[K5 s. 162]] The needle is withdrawn 1–2 mm from bone contact, with its bevel directed caudally. [[K5 s. 162]]</li>
  <li><b>Assessing position.</b> In obesity, a very short neck or altered anatomy, the book recommends an image intensifier. [[K5 s. 162]] Fluoroscopy, ultrasound or CT can show the needle position. [[K5 s. 162]] Having an assistant aspirate and inject on command lets the operator hold the needle steady. [[K5 s. 162]]</li>
  <li><b>Contrast pattern.</b> Contrast outside a vessel is expected to spread cephalad and caudad. [[K5 s. 162–163]] In a vessel it disappears rapidly, and in muscle it does not spread appreciably. [[K5 s. 162–163]] Aspiration is also performed to check for intravascular or subarachnoid placement. [[K5 s. 162–163]]</li>
  <li><b>Limit of the test dose.</b> The book describes a 0.5 mL test dose but questions its value, since seizures can occur even with this amount in the vertebral artery. [[K5 s. 163]] The patient indicates by blinking or moving a finger that no unwanted effect is felt. [[K5 s. 163]]</li>
  <li><b>Injection and clinical response.</b> The source mentions 2–3 mL of local anaesthetic with adrenaline to assess intravenous placement. [[K5 s. 163]] It describes giving the remaining volume (up to 10–15 mL) in divided doses with repeated aspiration and continuous visual contact. [[K5 s. 163]] It interprets the development of Horner signs on the same side as favouring correct placement. [[K5 s. 163]]</li>
</ul>
<details class="an04a-okuma"><summary>Match the bony landmark, the spread and the sign</summary>
<p>Distinguish three anatomical features when answering a question on stellate ganglion block. [[K5 s. 161–163]] The bony landmark that is palpated is the transverse process of C6, whereas the inferior cervical ganglion lies at the level of the C7–T1 disc. [[K5 s. 161–162]] Contrast is expected to spread both cranially and caudally from the injection site. [[K5 s. 162–163]] The changes in pupil and eyelid show not the surface landmark of the injection but the side on which sympathetic conduction is interrupted. [[K5 s. 161–163]]</p>
<p>In the figure, compare the two pupils in the same light and then look at the upper eyelid on the side of the small pupil. Loss of sweating on the face on the same side and nasal congestion may also be expected. [[K5 s. 162]] Do not take an eye that looks sunken as true enophthalmos. [[K5 s. 162]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-frenik">
<h2>Follow the phrenic nerve from the neck to the diaphragm</h2>
<p class="intro">The main root of the phrenic nerve is C4, with contributions from C3 and C5. [[K5 s. 164]] Apart from a clinically insignificant contribution from T11–T12 to the crura, it is the motor nerve of the diaphragm. [[K5 s. 164]] It carries proprioceptive fibres from the centre and gives fine branches to the pleura and pericardium. [[K5 s. 164]]</p>
<div class="viz"><div class="viz-head"><h3>Courses of the right and left phrenic nerves in the thorax</h3></div><div data-viz="an04a_frenik"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Neck.</b> The three roots unite at the lateral border of scalenus anterior. [[K5 s. 164]] The nerve can be picked out beneath the prevertebral fascia as it runs downwards and medially on the front of the muscle. [[K5 s. 164]] In front lie the internal jugular vein and sternocleidomastoid. [[K5 s. 164]] The inferior belly of omohyoid and the transverse cervical and suprascapular vessels cross the nerve. [[K5 s. 164]] On the left the thoracic duct also passes over it. [[K5 s. 164]]</li>
  <li><b>Thoracic inlet.</b> The nerve passes over the first part of the subclavian artery and behind the subclavian vein. [[K5 s. 165]] It crosses behind the internal thoracic artery, from lateral to medial. [[K5 s. 165]] The pericardiacophrenic branch of this artery accompanies the nerve through its course in the thorax. [[K5 s. 165]]</li>
  <li><b>Right.</b> Follow the nerve along the large veins. [[K5 s. 165]] It descends lateral to the right brachiocephalic vein, the superior vena cava, the right atrium, from which it is separated by pericardium, and the intrathoracic part of the inferior vena cava. [[K5 s. 165]] Its lateral neighbour is the mediastinal pleura. [[K5 s. 165]]</li>
  <li><b>Left.</b> The longer and more oblique course begins between the left subclavian and left common carotid arteries. [[K5 s. 165]] The nerve crosses the aortic arch in front of the vagus. [[K5 s. 165]] It descends in front of the root of the lung and runs on the pericardium covering the left ventricle. [[K5 s. 165]] The mediastinal pleura lies lateral to it. [[K5 s. 165]]</li>
  <li><b>Entry to the diaphragm.</b> The right phrenic nerve pierces the central tendon just lateral to the caval opening. [[K5 s. 165]] Some fibres may accompany the vein and pass through the same opening. [[K5 s. 165]] The left nerve pierces the diaphragm 1 cm lateral to the attachment of the fibrous pericardium. [[K5 s. 165]] Both nerves innervate the muscle from its abdominal surface. [[K5 s. 165]]</li>
  <li><b>Accessory phrenic.</b> The C5 contribution sometimes arises as a separate nerve directly from C5 and crosses scalenus anterior, or branches from the nerve to subclavius. [[K5 s. 165]] In the second route the fine branch passes in front of, sometimes behind, the subclavian vein and joins the main phrenic trunk behind the first costal cartilage. [[K5 s. 165]]</li>
</ul>
<details class="an04a-okuma"><summary>Describe the course in three stops in the viva</summary>
<p>The first stop is the lateral border of scalenus anterior, where the roots unite and the single nerve turns downwards and medially in front of the muscle. [[K5 s. 164]] The second stop is the thoracic inlet, where the nerve passes behind the subclavian vein and crosses the internal thoracic artery. [[K5 s. 165]] At the third stop describe the right and left courses separately. [[K5 s. 165]] On the right, trace the nerve from the superior vena cava along the lateral side of the right atrium to a point lateral to the caval opening. [[K5 s. 165]] On the left, trace the nerve from the aortic arch, anterior to the lung root, to the pericardium over the left ventricle. [[K5 s. 165]]</p>
<p>Finally, state which surface of the diaphragm receives its motor supply and what type of sensation the phrenic nerve carries from the centre of the diaphragm. [[K5 s. 164–165]] After the nerves pierce the diaphragm they are distributed on its abdominal surface, while the proprioceptive fibres from the centre are still carried by the phrenic nerve. [[K5 s. 164–165]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="an04a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an04a-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><b>Opening question</b><p>A cervical plexus block is planned for carotid endarterectomy. Show the superficial and deep targets on the neck. Which anatomical relationships explain how the block can affect diaphragmatic movement and the pupil?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>For skin analgesia of the anterior triangle, show the superficial branches emerging from the middle of the posterior border of sternocleidomastoid. [[K5 s. 158–159]]</li>
<li>Find the mastoid tip and the C6 process at the level of the cricoid. [[K5 s. 159–160]] C2 lies 1.5–2.0 cm distal to the mastoid, C4 halfway between the mastoid and the clavicle, and C3 midway between C2 and C4. [[K5 s. 159–160]]</li>
<li>The phrenic nerve, whose main root is C4, runs over scalenus anterior and moves the diaphragm. [[K5 s. 164]] Its frequent involvement in a deep block is the reason for avoiding bilateral deep cervical plexus blocks. [[K5 s. 159]]</li>
<li>Sympathetic block can interrupt conduction to the pupillary dilator and produce ipsilateral miosis. [[K5 s. 159]] [[K5 s. 161–162]]</li></ol>
<p class="note"><b>Draw.</b> Place sternocleidomastoid between the mastoid and the clavicle. Mark the emergence of the superficial branches, the deep targets C2–C4 and the phrenic nerve on scalenus anterior. [[K5 s. 157–160]] [[K5 s. 164]]</p>
<h3>Further questions</h3><ul><li>Which nerves share the upper and lower areas of the medial surface of the pinna?</li><li>How are the levels of the stellate ganglion and of Chassaignac’s tubercle distinguished?</li><li>Where do the right and left phrenic nerves enter the diaphragm?</li></ul></section>
<section class="wrap blk ders-sec" id="an04a-ozet"><h2>Summary</h2><ul class="ozet">
<li>The sensory ganglion lies on the posterior root, and the nerve divides into its primary rami after the two roots unite. [[K5 s. 149]]</li>
<li>The greater occipital nerve comes from the posterior ramus of C2, and the lesser occipital nerve from the anterior ramus of C2. [[K5 s. 153]]</li>
<li>Find the superficial branches of the neck at the posterior border of sternocleidomastoid, and the deep plexus roots over the C2–C4 transverse processes. [[K5 s. 157–160]]</li>
<li>The inferior cervical ganglion lies at the level of the C7–T1 disc, while the bony landmark used for the block is at C6. [[K5 s. 161–162]]</li>
<li>The phrenic nerve lies in front of scalenus anterior in the neck and next to the pericardium and mediastinal pleura in the thorax. [[K5 s. 164–165]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="04a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/03c">← Spinal meninges, CSF and spinal cord</a><a href="#/dersler/anatomi/04b">Next: Brachial plexus: formation, relations and block approaches →</a></nav>
</section>`
  };
})();
