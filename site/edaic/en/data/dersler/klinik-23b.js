VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Evaluate the interscalene approach in shoulder surgery.', kaynak: '[[K7 s. 1876–1881]]',
  onermeler: [
    {t:'The ulnar nerve is among the most densely blocked nerves.', d:false, n:'The C8 and T1 fibres of the ulnar nerve are usually spared. [[K7 s. 1876]]'},
    {t:'Bilateral interscalene block is absolutely contraindicated.', d:true, n:'The ipsilateral phrenic nerve is almost always affected by the block, and bilateral use is absolutely contraindicated. [[K7 s. 1878]]'},
    {t:'Horner syndrome results from blockade of the recurrent laryngeal nerve.', d:false, n:'Horner syndrome develops from blockade of the sympathetic fibres running to the cervicothoracic ganglion. [[K7 s. 1878]]'},
    {t:'The likelihood of phrenic block increases as the injectate volume increases.', d:true, n:'The larger the volume given into the interscalene space, the more likely the phrenic nerve is also to be blocked. [[K7 s. 1881]]'},
    {t:'For surgical anaesthesia of the whole shoulder, the intercostobrachial nerve is reliably covered.', d:false, n:'The T2-derived intercostobrachial nerve often needs to be blocked separately. [[K7 s. 1878]]'}
  ]
};
VERI.sorular['kl23b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Compare the structures seen above and below the clavicle.', kaynak: '[[K7 s. 1883–1888]]',
  onermeler: [
    {t:'In the supraclavicular view, the plexus usually lies posterolateral to the subclavian artery.', d:true, n:'The cluster of hypoechoic discs is seen just superficial and posterolateral to the artery. [[K7 s. 1883]]'},
    {t:'Respiratory movement helps to distinguish the pleura from the adjacent first rib.', d:true, n:'Beside the first rib, the pleura moves with respiration. [[K7 s. 1883]]'},
    {t:'In the infraclavicular view, the lateral cord is seen caudal to the artery.', d:false, n:'The lateral cord lies cephalad and the medial cord caudad. [[K7 s. 1888]]'},
    {t:'The target for an infraclavicular perineural catheter is behind the axillary artery.', d:true, n:'The catheter is placed between the axillary artery and the posterior cord. [[K7 s. 1888]]'},
    {t:'Infraclavicular block spares the T2 intercostobrachial territory.', d:true, n:'A block at cord level does not cover the intercostobrachial nerve. [[K7 s. 1885]]'}
  ]
};
VERI.sorular['kl23b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Assess the following statements about the coverage and technique of axillary block.', kaynak: '[[K7 s. 1889–1892]]',
  onermeler: [
    {t:'The axillary nerve branches off distal to the injection site for an axillary block.', d:false, n:'The axillary nerve is usually spared because it branches off proximal to the injection site. [[K7 s. 1889]]'},
    {t:'Separate injections may be needed because of fascial compartments.', d:true, n:'The fascia around the terminal nerves can limit spread of the drug to the other nerves. [[K7 s. 1889–1891]]'},
    {t:'The musculocutaneous nerve ends as the lateral antebrachial cutaneous nerve.', d:true, n:'This continuity means the musculocutaneous nerve must also be blocked for lateral forearm surgery. [[K7 s. 1892]]'},
    {t:'An axillary catheter provides better analgesia than an infraclavicular infusion.', d:false, n:'An infraclavicular infusion provides better analgesia. [[K7 s. 1891]]'},
    {t:'Small veins damaged by the needle can allow local anaesthetic to enter the circulation.', d:true, n:'The dense vascular network of the axilla creates this risk of absorption. [[K7 s. 1891]]'}
  ]
};

const KL23B_OKUMA = {
  dallar: [
    'At the lateral border of pectoralis minor, the lateral cord gives off a lateral branch to the median nerve, and the cord continues as the musculocutaneous nerve. [[K7 s. 1875]]',
    'At the same level, the medial cord gives its medial branch to the median nerve and continues as the ulnar nerve. [[K7 s. 1875]]',
    'The posterior cord gives off the axillary nerve as a major branch and continues as the radial nerve. [[K7 s. 1875]]',
    'Local anaesthetic is deposited along the plexus according to the desired effect: the interscalene level for the shoulder and proximal humerus, and the supraclavicular, infraclavicular and axillary levels for surgery distal to the mid-humerus. [[K7 s. 1875]]'
  ],
  halkalar: [
    'In the short-axis view, the three dark rings with bright margins between the anterior and middle scalene muscles may be the C5, C6 and C7 roots. [[K7 s. 1879]] On this interpretation, the target for shoulder analgesia lies between the two most superficial roots, C5 and C6. [[K7 s. 1879]]',
    'A second explanation for the same appearance is that the image shows the C5 root and two separate C6 rootlets. [[K7 s. 1879]] Therefore, counting three separate rings does not by itself show that three separate spinal nerve roots are seen. [[K7 s. 1879]]',
    'Less often, the three rings in the section correspond to the superior, middle and inferior trunks. [[K7 s. 1879]] If their anatomical identity needs to be established, the structures can be followed proximally, but the book states that this tracing is not routinely necessary. [[K7 s. 1879]]'
  ],
  yayilim: [
    'If analgesia after shoulder surgery is the aim, a low volume such as 10 mL may suffice when the spread seen on ultrasound reaches the target nerves. [[K7 s. 1881]]',
    'For surgical anaesthesia, the book gives 20–30 mL as the commonly used volume. [[K7 s. 1881]] As the volume increases, the ipsilateral phrenic nerve is also more likely to be affected. [[K7 s. 1881]]'
  ],
  pencere: [
    'Find the subclavian artery and recognise the first rib by following the bright line immediately deep to it. [[K7 s. 1883]] The pleura beside the rib moves with respiration. [[K7 s. 1883]]',
    'The dark discs superficial and posterolateral to the artery resemble a bunch of grapes. [[K7 s. 1883]] Although the anatomy may vary, the discs are mostly the anterior and posterior divisions of the superior, middle and inferior trunks. [[K7 s. 1883–1884]]',
    'The corner pocket bounded by the artery, the plexus and the first rib has been reported as an important injection target. [[K7 s. 1885]] It has been suggested that keeping the drug in this pocket may reduce the frequency of phrenic block while providing surgical anaesthesia of the upper limb. [[K7 s. 1885]]'
  ],
  kose: [
    'The upper border of the first rib is seen immediately deep to the artery and forms the bony boundary of the corner pocket. [[K7 s. 1883–1885]]',
    'The subclavian artery is easily recognised, and the needle is advanced towards the plexus with the tip kept lateral to the artery. [[K7 s. 1883–1885]]',
    'The anterior and posterior divisions of the superior, middle and inferior trunks may form a bundle posterolateral to the artery. [[K7 s. 1883–1884]]',
    'The needle is advanced in plane from posterolateral to anteromedial. Once the tip is visible, the operator aspirates and injects incrementally while observing the spread around the plexus. [[K7 s. 1884–1885]]'
  ],
  secim: [
    'Assess the bony and skin territories of the shoulder together. [[K7 s. 1876–1878]] Interscalene block targets the shoulder and proximal humerus, but the supraclavicular cutaneous nerve arises from C3–C4. [[K7 s. 1876]] When surgical anaesthesia of the whole shoulder is wanted, an additional block may be needed for this nerve together with the T2 intercostobrachial nerve. [[K7 s. 1878]]',
    'In elbow surgery, the supraclavicular approach can provide dense anaesthesia, but the fibres of the inferior trunk may lie outside the area of drug spread. [[K7 s. 1881–1882]] The distal branch most often spared is the ulnar nerve. [[K7 s. 1881]] Rather than examining the plexus in a single section, move the probe cephalad and caudad to identify the inferior trunk and ensure that the anaesthetic reaches this target. [[K7 s. 1881]]',
    'For procedures distal to the elbow, when continuous analgesia is intended as well as surgical anaesthesia, the cord-level target can be used for both purposes. [[K7 s. 1885–1888]] The injection site between the axillary artery and the posterior cord is also the catheter target, and an infusion delivered from here provides better analgesia than the other two distal catheter placements. [[K7 s. 1888]]',
    'In the axillary approach, if the surgical field extends to the lateral side of the forearm, finding the terminal nerves around the artery alone may not be enough. [[K7 s. 1889–1892]] Because the musculocutaneous nerve branches off higher up, it is spared by the usual injection, and its terminal branch carrying sensation of the lateral forearm enters the surgical field. [[K7 s. 1889–1892]] It therefore needs to be seen and blocked separately between the muscles. [[K7 s. 1891–1892]]'
  ],
  kordlar: [
    'Find the axillary artery in short axis and describe the position of the cords relative to this vessel. [[K7 s. 1887–1888]]',
    'The axillary vein is also recognised in cross-section alongside the artery. [[K7 s. 1888]]',
    'In the parasagittal view, the lateral cord appears as a hyperechoic bundle cephalad to the axillary artery. [[K7 s. 1887–1888]]',
    'In the same view, the medial cord is seen caudal to the axillary artery. [[K7 s. 1888]]',
    'The posterior cord lies behind the artery, and the space between the artery and this cord is targeted for injection. [[K7 s. 1888]]'
  ],
  pozisyon: [
    'The patient is positioned supine with the head turned to the side opposite the procedure. [[K7 s. 1891]]',
    'The arm is abducted to 90°, or the hand on the operative side is placed behind the head. [[K7 s. 1891]]',
    'In the axilla, the arterial pulse is palpated and its position is marked as a reference for the ultrasound examination. [[K7 s. 1891]]'
  ]
};
const kl23bSekilNotu = {
  dallar:'Diagram of the plexus. The posterior divisions and posterior cord behind the artery are shown in a lighter shade. Roots, trunks, divisions, cords and branches [[K7 s. 1874–1875]].',
  halkalar:'Schematic short-axis ultrasound view (linear probe, in-plane needle approach from the lateral side); ✱ target for shoulder analgesia. [[K7 s. 1879–1881]]',
  yayilim:'Schematic section; the extent of spread and the volume at which it contacts the phrenic nerve are qualitative, as the book gives no threshold. The book states that a properly performed interscalene block almost always affects the ipsilateral phrenic nerve, although the block may be less complete with some low-volume ultrasound-guided techniques. [[K7 s. 1878]] The volumes (10 mL, 20–30 mL) are from the book. [[K7 s. 1881]]',
  pencere:'Schematic short-axis ultrasound view (in-plane needle approach from the lateral side). [[K7 s. 1883–1885]]',
  kose:'Schematic section showing the needle direction and the boundaries of the corner pocket. [[K7 s. 1884–1885]]',
  kordlar:'The schematic colour section shows the position of the cords relative to the artery. [[K7 s. 1888]]',
  secim:'Schematic: the red dashed line is a nerve that is mostly spared; the orange dashed line is a nerve that may need a separate block or is not reliably blocked. [[K7 s. 1876–1892]]'
};
const kl23bSekil = (id, ad) => `<div class="viz kl23b-sekil"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23b_${id}">${KL23B_OKUMA[id].map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${kl23bSekilNotu[id] ? '<p class="viz-foot">'+kl23bSekilNotu[id]+'</p>' : ''}</div>`;
const kl23bNav = [['anatomi','Plexus'],['interskalen','Interscalene'],['supra','Supraclavicular'],['infra','Infraclavicular'],['aksiller','Axillary'],['secim','Choice of block'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];

SAYFALAR['dersler/klinik/23b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 23 · Lesson 23b',
  baslik:'Brachial plexus blocks (interscalene, supraclavicular, infraclavicular, axillary)',
  lede:'For procedures on the shoulder and proximal humerus, the plexus is approached in the neck, whereas for surgery at and distal to the elbow, the region around the clavicle or the axilla may be chosen. [[K7 s. 1875–1876]] [[K7 s. 1881]] [[K7 s. 1885]] [[K7 s. 1889]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${kl23bNav.map(([id,ad])=>'<button type="button" data-scroll="kl23b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl23b-anatomi"><h2>From root to terminal nerve</h2>
<p class="intro">The anterior rami of the C5–C8 and T1 spinal nerves, emerging from the intervertebral foramina, form the brachial plexus; the contribution from C4 and T2 is usually small or absent. [[K7 s. 1874]]</p>
${kl23bSekil('dallar','Select a cord and follow its two branches')}
<ol><li><b>Interscalene groove.</b> The roots unite between the anterior and middle scalene muscles to form three trunks, called superior, middle and inferior according to their vertical position. [[K7 s. 1874]]</li>
<li><b>First rib and clavicle.</b> Each trunk passes beneath the clavicle as it crosses the lateral border of the first rib, and divides into anterior and posterior divisions. [[K7 s. 1874]]</li>
<li><b>Beneath the clavicle.</b> Fibres from the divisions rejoin to form the lateral, medial and posterior cords, named according to their relation to the axillary artery. [[K7 s. 1874–1875]]</li></ol>
<p>The level along the plexus at which the local anaesthetic is deposited depends on the surgical field. [[K7 s. 1875]] The interscalene approach targets the shoulder and proximal humerus, and the other three approaches target procedures distal to the mid-humerus. [[K7 s. 1875]]</p>
<a href="#/dersler/anatomi/04b">Anatomy 04b · Formation and relations of the brachial plexus</a></section>

<section class="wrap blk ders-sec" id="kl23b-interskalen"><h2>Interscalene block · Shoulder and upper arm</h2>
<p class="intro">The densest block is at the C5–C7 roots, and the ulnar nerve, arising from C8–T1, is usually spared. [[K7 s. 1876]] The interscalene approach is therefore not suitable for operations at or distal to the elbow. [[K7 s. 1876]]</p>
${kl23bSekil('yayilim','Compare the volumes used for analgesia and surgical anaesthesia')}
<h3>Which areas of the shoulder are assessed separately?</h3>
<p>For surgical anaesthesia of the whole shoulder, the supraclavicular nerve (C3–C4) and the intercostobrachial nerve (T2) usually need to be blocked separately. [[K7 s. 1878]] For analgesia after clavicle reduction and fixation, an additional cervical plexus block covering the supraclavicular cutaneous branch may also be needed. [[K7 s. 1876]] A continuous interscalene block provides strong analgesia after shoulder surgery. [[K7 s. 1878]]</p>
<h3>From the cricoid level to the target interval</h3>
<ol><li>With the patient supine and the head turned to the opposite side by no more than 30°, palpate the interscalene groove at the level of the cricoid cartilage (C6). [[K7 s. 1878–1879]] The external jugular vein often crosses the groove at this level. [[K7 s. 1878]] Asking the patient to lift and turn the head against resistance may make the muscle borders more prominent. [[K7 s. 1878]]</li>
<li>After identifying the sternocleidomastoid muscle and the groove, place a high-frequency linear probe perpendicular to the course of the scalene muscles to image the plexus and the two muscles in short axis. [[K7 s. 1879]] Superficially, sternocleidomastoid thins towards its posterior border, and the carotid artery and internal jugular vein may be seen anterior to the anterior scalene muscle. [[K7 s. 1879–1880]]</li>
<li>Three hypoechoic rings with hyperechoic margins most often represent the C5, C6 and C7 roots, or the C5 root and two rootlets of C6. [[K7 s. 1879]] Less often, the three trunks are seen, and the identity of the structures can be established, when needed, by tracing them proximally. [[K7 s. 1879]] For shoulder analgesia, the target is between the two most superficial nerves (usually C5 and C6). [[K7 s. 1879]]</li>
<li>An in-plane technique is usually used, and an insulated needle connected to a nerve stimulator may be used to confirm the target. [[K7 s. 1879]] The needle enters just posterolateral to the probe and advances anteromedially, parallel to the ultrasound beam. [[K7 s. 1880]]</li>
<li>As the needle passes through the middle scalene muscle and its anterior fascia to reach the groove, both the tip and the shaft should be visible throughout. [[K7 s. 1881]] To make room for hand movement, the patient may be turned slightly to the side with the operative side up, or the head and the operative shoulder may be supported with folded drapes. [[K7 s. 1881]]</li></ol>
${kl23bSekil('halkalar','Switch between possible interpretations of the three rings')}
<div class="viz kl23b-sekil"><div class="viz-head"><h3>Interscalene block position and probe placement</h3></div><div data-viz="kl23b_interskalen_poz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The posterior border of sternocleidomastoid at the C6 cricoid level, the external jugular vein, the transverse linear probe and the posterolateral in-plane needle entry are schematic. [[K7 s. 1878–1880]]</p></div>
<h3>Patient selection and unwanted spread</h3>
<ul><li><b>Contraindications.</b> Patient refusal, infection at the entry site, severe coagulopathy and local anaesthetic allergy are contraindications. [[K7 s. 1878]] Bilateral interscalene block is absolutely contraindicated. [[K7 s. 1878]]</li>
<li><b>Diaphragm.</b> The ipsilateral phrenic nerve is almost always blocked; with the stimulation technique the block is complete, and with some low-volume ultrasound techniques it may be more limited. [[K7 s. 1878]] In severe lung disease, or in a patient with pre-existing contralateral phrenic nerve palsy, this risk must be weighed carefully. [[K7 s. 1878]] Hemidiaphragmatic paresis may cause dyspnoea, hypercapnia and hypoxaemia. [[K7 s. 1878]]</li>
<li><b>Eye and voice findings.</b> Proximal spread of the drug frequently affects the sympathetic fibres running to the cervicothoracic ganglion, causing Horner syndrome with miosis, ptosis and anhidrosis. [[K7 s. 1878]] Involvement of the recurrent laryngeal nerve often causes hoarseness, and respiratory distress may develop if the contralateral vocal cord is paralysed. [[K7 s. 1878]]</li>
<li><b>Sudden seizure.</b> For a seizure that begins immediately with injection, injection into the vertebral artery should be considered; as little as 1 mL of local anaesthetic reaching this artery can trigger a seizure. [[K7 s. 1878]]</li>
<li><b>Deep structures.</b> Intrathecal, subdural or epidural spread is possible, and a cervical syrinx has been reported after injection into the spinal cord. [[K7 s. 1878]] Proximity to the apical pleura creates a risk of pneumothorax; vascular and neuraxial injection and pneumothorax have been reported mainly with procedures performed without ultrasound. [[K7 s. 1878]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-supra"><h2>Supraclavicular block · Plexus, artery and first rib</h2>
<p class="intro">Because supraclavicular block can provide rapid-onset, dense and reliable anaesthesia at and distal to the elbow, it has historically been called the “spinal of the arm”. [[K7 s. 1881–1882]]</p>
${kl23bSekil('pencere','Read the section and find the corner pocket')}
<p>Use of this approach declined because pneumothorax was relatively common with techniques based on paraesthesia or nerve stimulation. [[K7 s. 1881]] Ultrasound-guided use has become widespread again and can considerably reduce the risk of pneumothorax, but the risk persists. [[K7 s. 1881]]</p>
<h3>Obtaining the view and monitoring the injection</h3>
<ol><li>Position the patient supine with the head turned 30° to the opposite side. [[K7 s. 1883]] Place a high-frequency linear probe in the supraclavicular fossa above the clavicle and tilt it slightly towards the thorax. [[K7 s. 1883]]</li>
<li>Using the easily identified subclavian artery as a reference, move the probe cephalad and caudad, identify the inferior trunk and confirm that the anaesthetic also reaches it. [[K7 s. 1881–1883]] This can prevent the distal branches, especially the ulnar nerve, from being left out of the block. [[K7 s. 1881]]</li>
<li>Advance the needle from the posterolateral side of the probe, anteromedially and parallel to the ultrasound beam. [[K7 s. 1884]] Direct it medially until the tip is seen close to the plexus, just lateral and superficial to the artery. [[K7 s. 1884–1885]]</li>
<li>With careful aspiration and incremental injection, watch the local anaesthetic spread around the plexus. [[K7 s. 1885]] This often requires injection at more than one point, and the total volume used is variable (20–30 mL). [[K7 s. 1885]]</li></ol>
${kl23bSekil('kose','Locate the needle tip relative to the artery, plexus and rib')}
<h3>Coverage and risks</h3>
<ul><li><b>Shoulder.</b> Because the suprascapular nerve is not reliably blocked, this approach is not ideal for shoulder surgery unless a suprascapular nerve block is added. [[K7 s. 1881]]</li>
<li><b>Respiration.</b> The precautions of the interscalene approach in patient selection apply here too. [[K7 s. 1883]] Ipsilateral phrenic nerve paresis occurs in about half of patients, and ultrasound can reduce this rate by allowing lower volumes. [[K7 s. 1883]]</li>
<li><b>Other neighbouring structures.</b> Horner syndrome and recurrent laryngeal nerve palsy may develop. [[K7 s. 1883]] Pneumothorax and subclavian artery puncture are theoretically less likely under ultrasound guidance, but both are possible. [[K7 s. 1883]]</li>
<li><b>Catheter.</b> A supraclavicular perineural catheter is more often displaced by movement and provides weaker analgesia than an infraclavicular infusion. [[K7 s. 1881]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-infra"><h2>Infraclavicular block · Cords and catheter target</h2>
<p class="intro">A block at cord level, as the plexus passes the first rib and heads towards the axilla, provides dense surgical anaesthesia for procedures at and distal to the elbow. [[K7 s. 1885]]</p>
${kl23bSekil('kordlar','Parasagittal section · Cephalad on the left, caudad on the right')}
<p>The upper arm and shoulder are not completely numbed, and as with other plexus blocks, the T2 intercostobrachial territory is spared. [[K7 s. 1885–1886]] Although vascular puncture and pneumothorax are less frequent than with the supraclavicular approach, they remain risks of this procedure. [[K7 s. 1885]] If there is a subclavian vascular catheter or a transvenous pacemaker on the same side, it is reasonable to consider another approach. [[K7 s. 1885]]</p>
<h3>Reconciling the image with the needle angle</h3>
<ol><li>With the patient supine, find the coracoid process and place the probe 2 cm medial and 2 cm caudal to it in the parasagittal plane. [[K7 s. 1887]]</li>
<li>A high-frequency linear probe shows the target nerves at high resolution. [[K7 s. 1887]] Especially in large patients, a small curvilinear probe may better show a needle advancing at a steep angle. [[K7 s. 1887]]</li>
<li>Abducting the arm to 90° markedly improves visibility of the axillary artery and plexus. [[K7 s. 1887]] With an elbow or radius fracture, a splint may make this position difficult or impossible. [[K7 s. 1887]] If the splint is due to be removed in theatre, consider discussing with the surgical team whether it could be removed before the block. [[K7 s. 1887]] Additional opioid or ketamine analgesia may be needed to position the fractured arm. [[K7 s. 1887]]</li>
<li>For a 10 cm needle, the entry site is 1–3 cm cephalad to the probe. [[K7 s. 1888]] A single injection of 30 mL between the axillary artery and the posterior cord is as effective as separate injections around the cords. [[K7 s. 1888]]</li></ol>
<p>For a continuous block, the catheter tip is placed in the same space, behind the axillary artery. [[K7 s. 1888]] Perineural infusion at this level has been shown to provide better analgesia than both supraclavicular and axillary infusion. [[K7 s. 1888]]</p></section>

<section class="wrap blk ders-sec" id="kl23b-aksiller"><h2>Axillary block · Assessing each terminal nerve separately</h2>
<p class="intro">The large terminal branches that form at the lateral border of pectoralis minor lie around the axillary artery, but the positions of the nerves are variable. [[K7 s. 1889]]</p>
${kl23bSekil('pozisyon','Patient position exposing the axilla')}
<p>The axillary nerve, the musculocutaneous nerve and the medial cutaneous nerve of the arm leave the plexus before the injection site, and are therefore usually spared. [[K7 s. 1889–1890]] Fascial compartments between the median, radial and ulnar nerves may limit spread of an injection to the neighbouring nerve. [[K7 s. 1889–1892]]</p>
<h3>For a reliable block distal to the elbow</h3>
<ol><li>Using the marked arterial pulse as a reference, image the axillary artery and the adjacent vein or veins in short axis with a high-frequency linear probe. [[K7 s. 1891]] Identify the plexus branches around the artery one by one. [[K7 s. 1891–1892]]</li>
<li>Insert the needle from the upper (lateral) side of the probe and advance it under direct ultrasound visualisation towards the plexus on the lower (medial) side. [[K7 s. 1891]] 5–10 mL of local anaesthetic is given separately around each target nerve separated by fascia. [[K7 s. 1889–1891]]</li>
<li>If the lateral forearm is in the operative field, locate and block the musculocutaneous nerve separately. [[K7 s. 1891–1892]] The nerve can be traced between the two heads of coracobrachialis or between coracobrachialis and biceps brachii, and ends as the lateral cutaneous nerve of the forearm. [[K7 s. 1891–1892]]</li></ol>
<h3>Considerations specific to the axilla</h3>
<ul><li><b>Entry site.</b> There are few contraindications to axillary block, but local infection, neuropathy and bleeding risk must be considered. [[K7 s. 1891]]</li>
<li><b>Vascular network.</b> The axilla is rich in vessels, and local anaesthetic may enter the circulation through small veins damaged during needle placement. [[K7 s. 1891]]</li>
<li><b>Continuous analgesia.</b> An axillary infusion provides markedly weaker analgesia than an infraclavicular infusion. [[K7 s. 1891]] The theoretically higher risk of catheter infection and dislodgement also makes the axilla unfavourable for a perineural catheter. [[K7 s. 1891]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-secim"><h2>Choice according to surgical field and analgesic aim</h2>
<p class="intro">Moving from the shoulder towards the forearm, both the targeted plexus level and the branches that may be spared (because they leave before that level) change. [[K7 s. 1875–1876]] [[K7 s. 1881]] [[K7 s. 1889–1892]]</p>
${kl23bSekil('secim','Select the surgical field and follow the branch that may not be covered, or the catheter target')}
<h3>Which finding changes the plan?</h3>
<dl class="kl23b-karsilastirma">
<dt>Contralateral phrenic nerve palsy before shoulder surgery</dt><dd>Because interscalene block may also affect the ipsilateral hemidiaphragm, existing contralateral palsy matters in patient selection. [[K7 s. 1878]] When considering a supraclavicular approach in a patient with respiratory concerns, bear in mind that the ipsilateral phrenic nerve is affected in about half of patients at this level too. [[K7 s. 1883]]</dd>
<dt>Pre-existing paralysis of the contralateral vocal cord</dt><dd>New hoarseness after interscalene block may be due to involvement of the ipsilateral recurrent laryngeal nerve. [[K7 s. 1878]] If the contralateral cord is already paralysed, the same involvement can cause respiratory distress. [[K7 s. 1878]]</dd>
<dt>Ipsilateral transvenous pacemaker in elbow surgery</dt><dd>Although a cord-level block has suitable coverage for the elbow, a device in the subclavian region is a reason to consider another approach. [[K7 s. 1885]] If supraclavicular block is preferred, the proximity of the pleura and subclavian artery is taken into account. [[K7 s. 1883]]</dd>
<dt>Wish for continuous analgesia after distal surgery</dt><dd>The tendency of a supraclavicular catheter to be displaced by movement, and the weaker analgesia and theoretical infection risk of an axillary catheter, matter in the choice. [[K7 s. 1881]] [[K7 s. 1891]] Of these three compared placements, the best analgesia has been reported with infraclavicular infusion. [[K7 s. 1888]]</dd></dl>
<details><summary>How do you compare the volumes in the four approaches?</summary>
<ul><li><b>Interscalene.</b> The two examples in the book are aimed at different purposes. [[K7 s. 1881]] If analgesia after shoulder surgery is the aim, 10 mL may be used, depending on the spread seen on imaging. [[K7 s. 1881]] When surgical anaesthesia is the aim, the commonly used 20–30 mL also increases the likelihood of spread to the phrenic nerve. [[K7 s. 1881]]</li>
<li><b>Supraclavicular.</b> Here 20–30 mL is a volume that can be divided among several points so as to surround the plexus. [[K7 s. 1885]] The feature to monitor at every stage of the injection is how the drug envelops the plexus. [[K7 s. 1885]]</li>
<li><b>Infraclavicular.</b> The example given for a single injection between the artery and the posterior cord is 30 mL. [[K7 s. 1888]] Imaging the three cords does not mean the drug must be divided among three separate sites for the same effect. [[K7 s. 1888]]</li>
<li><b>Axillary.</b> Here 5–10 mL is the volume given to each target nerve separated from its neighbours by fascial compartments. [[K7 s. 1889–1891]] Once injection around the artery is complete, it is assessed whether the musculocutaneous nerve has also been covered separately for lateral forearm surgery. [[K7 s. 1891–1892]]</li></ul></details>
<details><summary>Which ultrasound finding changes when moving from one view to another?</summary>
<ol><li>In the neck, the nerves between the muscles appear hypoechoic centrally and hyperechoic peripherally. [[K7 s. 1879]] When choosing the interval between the two most superficial structures, remember that the three rings are not always C5, C6 and C7. [[K7 s. 1879]]</li>
<li>Above the clavicle, the landmark is the subclavian artery; the bright rib line is seen immediately deep to the artery, and the adjacent pleura is distinguished by its movement with respiration. [[K7 s. 1883]] The grouped appearance of the hypoechoic discs posterolateral to the artery is typical for this level. [[K7 s. 1883]]</li>
<li>Below the clavicle, look for hyperechoic cords around the axillary artery. [[K7 s. 1888]] To name a cord in this view, first determine on which side of the artery it lies, then whether that direction is cephalad, caudad or posterior in the patient. [[K7 s. 1888]]</li>
<li>In the axilla, the structures around the artery are now terminal nerves, and their anatomical arrangement may vary. [[K7 s. 1889–1892]] After identifying the nerves around the artery, scan between the heads of coracobrachialis and where the muscle lies next to biceps, particularly if the lateral forearm is the target. [[K7 s. 1891–1892]]</li></ol></details></section>

<section class="wrap blk ders-sec" id="kl23b-p1"><h2>Part I · Multiple true–false</h2><p>Answer each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Radius fracture in a splint</h3><p>Surgery is planned for a radius fracture, and the splint prevents abduction of the arm. [[K7 s. 1887]] How would you justify the infraclavicular approach, and how would you determine the position and catheter target?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>A cord block is suitable for surgery at and distal to the elbow, while a subclavian catheter or transvenous pacemaker on the same side suggests considering another approach. [[K7 s. 1885]]</li>
<li>Abducting the arm to 90° improves the image; it may be necessary to discuss removal of the splint with the surgical team and to provide additional analgesia for positioning. [[K7 s. 1887]]</li>
<li>Take a parasagittal view 2 cm medial and 2 cm caudal to the coracoid, find the artery and vein, and name the cords relative to the artery. [[K7 s. 1887–1888]]</li>
<li>A single 30 mL injection can be given between the artery and the posterior cord, and the catheter is placed in the same space. [[K7 s. 1888]]</li></ol>
<div class="note"><b>Draw/Explain.</b> In the parasagittal view, mark the cephalad direction, place the artery and the three cords, and show the catheter tip. [[K7 s. 1887–1888]]</div>
<div class="note plain"><b>Additional questions</b><ul><li>Which probe can improve visibility of a needle advancing at a steep angle? [[K7 s. 1887]]</li><li>What is the drawback of a supraclavicular catheter related to movement? [[K7 s. 1881]]</li><li>If the axillary approach is chosen, which nerve would you look for separately for the lateral forearm? [[K7 s. 1892]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl23b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Interscalene block is effective for shoulder surgery, but for the whole shoulder an additional block may be needed for the C3–C4 and T2 territories. [[K7 s. 1876–1878]]</li>
<li>In the supraclavicular view, tracing the inferior trunk helps prevent sparing of the ulnar territory. [[K7 s. 1881]]</li>
<li>For an infraclavicular catheter, the target is behind the axillary artery. [[K7 s. 1888]]</li>
<li>In the axillary approach, fascial compartments may require separate injections, and the musculocutaneous nerve is targeted separately for the lateral forearm. [[K7 s. 1889–1892]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/23a">← Peripheral nerve blocks: principles, ultrasound, catheters and fascial planes</a><a href="#/dersler/klinik/23c">Next: Upper limb terminal nerve blocks and IVRA (Bier block) →</a></nav></section>`
};
