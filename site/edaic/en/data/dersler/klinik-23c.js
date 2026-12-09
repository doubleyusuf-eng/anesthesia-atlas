VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23c-1'] = {
  no: 1, kok: 'Identifying the target nerve in the shoulder and forearm', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1892–1899]]',
  onermeler: [
    {t:'The suprascapular nerve arises from the medial cord.', d:false, n:'The suprascapular nerve arises from the upper trunk. [[K7 s. 1892]]'},
    {t:'In the mid-forearm the median nerve lies between the muscle bellies of the two finger flexors.', d:true, n:'At this level the flexor digitorum superficialis and profundus lie on either side of the nerve. [[K7 s. 1896]]'},
    {t:'On scanning proximally, the median nerve blends into muscle and ends.', d:false, n:'The structure that merges with muscle is a tendon; the median nerve continues as a separate structure. [[K7 s. 1896]]'},
    {t:'In the distal forearm the ulnar artery pulse can guide probe placement.', d:true, n:'In the distal third of the forearm the nerve runs parallel to the artery. [[K7 s. 1899]]'},
    {t:'At the wrist the ulnar nerve lies lateral to the ulnar artery.', d:false, n:'At the wrist the nerve is medial to the artery and lateral to the flexor carpi ulnaris tendon. [[K7 s. 1897]]'}
  ]
};
VERI.sorular['kl23c-2'] = {
  no: 2, kok: 'Area left uncovered after the block', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1900–1905]]',
  onermeler: [
    {t:'The deep branch of the radial nerve supplies the forearm extensors.', d:true, n:'The deep branch runs close to the periosteum and reaches the extensor muscles. [[K7 s. 1900]]'},
    {t:'The lateral antebrachial cutaneous nerve is the continuation of the musculocutaneous nerve.', d:true, n:'This terminal branch carries sensation from the lateral forearm and wrist. [[K7 s. 1903]]'},
    {t:'Two digital nerves enter each finger at its base.', d:false, n:'A small sensory nerve enters at each of the four corners of the base of the finger. [[K7 s. 1904]]'},
    {t:'In the awake patient an intercostobrachial block can supplement a plexus block for an upper arm tourniquet.', d:true, n:'The skin of the proximal medial arm, which the tourniquet may cover, remains sensate after a plexus block. [[K7 s. 1905]]'},
    {t:'In a digital block, adrenaline increases blood flow to the finger.', d:false, n:'Adding adrenaline reduces blood flow to the finger. [[K7 s. 1904]]'}
  ]
};
VERI.sorular['kl23c-3'] = {
  no: 3, kok: 'Management of the cuffs in a Bier block', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1906–1907]]',
  onermeler: [
    {t:'The Esmarch bandage is wrapped from distal to proximal.', d:true, n:'The limb is elevated for passive drainage, then an elastic bandage is wrapped from distal to proximal. [[K7 s. 1906]]'},
    {t:'The cuff nearer the heart is inflated before injection.', d:true, n:'After the proximal cuff is inflated, the bandage is removed and the drug is given through the cannula. [[K7 s. 1906]]'},
    {t:'For tourniquet pain, the proximal cuff is deflated without inflating the distal cuff.', d:false, n:'The distal cuff is inflated first, and then the proximal cuff is deflated. [[K7 s. 1907]]'},
    {t:'Anaesthesia usually sets in within 5–10 minutes.', d:true, n:'The expected onset is 5–10 minutes, and tourniquet pain usually appears at 20–30 minutes. [[K7 s. 1907]]'},
    {t:'Ropivacaine is absolutely contraindicated for IVRA.', d:true, n:'The book regards both ropivacaine and bupivacaine as absolutely contraindicated because of the potential for cardiac toxicity. [[K7 s. 1907]]'}
  ]
};

// Her seçenek şekildeki bir görünümün adını ve kaynaklı açıklamasını taşır (site/js/ders/kl23c.js).
const KL23C_YOLLAR = {
  omuz: [
    {ad:'Anterior', metin:'On an anterior ultrasound scan, the nerve can be found deep to the omohyoid muscle. [[K7 s. 1893]]'},
    {ad:'Posterior', metin:'To see the nerve from behind, look at the supraspinous fossa that it enters after passing the notch. [[K7 s. 1892–1893]]'}
  ],
  onkol: [
    {ad:'Median', metin:'Although it can be reached at any level of the forearm, the nerve is seen most easily in the mid-forearm, between the muscle bellies of flexor digitorum superficialis and profundus. [[K7 s. 1896]] If the nerve is difficult to distinguish from a tendon, slide the probe proximally. [[K7 s. 1896]] As the tendon joins the surrounding muscle, the nerve can be followed as a separate structure. [[K7 s. 1896]]'},
    {ad:'Ulnar', metin:'In the distal third of the forearm the nerve is parallel to the ulnar artery, and the arterial pulse helps with probe placement. [[K7 s. 1899]] Identifying the nerve in cross-section and tracing it proximally to where it ceases to be adjacent to the artery helps to avoid inadvertent intravascular injection. [[K7 s. 1899]]'},
    {ad:'Radial', metin:'Look for two hypoechoic round structures with hyperechoic borders, immediately deep to the brachioradialis. [[K7 s. 1902]] This characteristic image, 2–3 cm distal to the lateral epicondyle, is called “snake’s eyes”. [[K7 s. 1902]]'}
  ],
  tamamlama: [
    {ad:'Lateral forearm', metin:'To provide anaesthesia of the forearm and wrist with an axillary block, the musculocutaneous nerve must also be blocked. [[K7 s. 1903]] The distal sensory branch of this nerve reaches the lateral forearm and wrist. [[K7 s. 1903]]'},
    {ad:'Single finger', metin:'A digital block can be used for a minor procedure on a finger, or when a plexus or terminal nerve block has left the finger incompletely anaesthetised. [[K7 s. 1904]] Each of the four fine nerves carrying sensation enters at a separate corner of the base of the finger. [[K7 s. 1904]]'},
    {ad:'Medial upper arm', metin:'The intercostobrachial nerve arises from the upper thorax (T2) and becomes superficial on the medial side of the arm. [[K7 s. 1904–1905]] The cutaneous sensation it carries from the inner surface of the proximal arm is not abolished by a brachial plexus block. [[K7 s. 1905]]'}
  ],
  kurtarma: [
    {ad:'Palm', metin:'If sensation persists in the lateral palm and the palmar surface of the first three and a half digits after a plexus block, reassess the territory of the median nerve. [[K7 s. 1895]] If surgery is confined to this area, a single-nerve rescue block may be sufficient. [[K7 s. 1892]] [[K7 s. 1895]]'},
    {ad:'Ulnar side', metin:'For the ulnar sensory territory of the hand, the indications for block are similar to those for the median nerve. [[K7 s. 1899]] At the wrist the ulnar nerve lies lateral to the flexor carpi ulnaris (FCU) tendon and medial to the ulnar artery. [[K7 s. 1897]]'},
    {ad:'Dorsum of the hand', metin:'To locate the branch supplying the radial side of the dorsum of the digits, follow the superficial radial nerve where it runs parallel to the artery in the distal forearm. [[K7 s. 1900]] [[K7 s. 1902]] Alternatively, a subcutaneous field block can be performed on the dorsum of the hand, proximal to the bases of the thumb and index finger. [[K7 s. 1902–1903]]'},
    {ad:'Single finger', metin:'If surgery is confined to a single finger, an incomplete terminal nerve block can be completed at the base of the finger. [[K7 s. 1904]] The same approach can also be used when sensation remains in the finger after a brachial plexus block. [[K7 s. 1904]]'}
  ],
  hazirlik: [
    {ad:'Elevate', metin:'Elevate the limb so that venous blood drains passively. [[K7 s. 1906]]'},
    {ad:'Wrap the bandage', metin:'Wrap the elastic Esmarch bandage tightly from distal to proximal to actively exsanguinate the limb. [[K7 s. 1906]] Inadequate exsanguination compromises both the anaesthesia and the surgical field. [[K7 s. 1906]] If your experience of wrapping the bandage is limited, the surgeon may take on this task, because the same manoeuvre also exsanguinates the surgical field. [[K7 s. 1906]]'},
    {ad:'Inflate the cuff', metin:'After the cuff nearer the heart is inflated, the Esmarch bandage is removed. [[K7 s. 1906]]'},
    {ad:'Injection', metin:'Lidocaine is given through the cannula over 2–3 minutes, and the cannula is removed. [[K7 s. 1906]] If no sedation is given before the injection, the patient may feel discomfort. [[K7 s. 1906–1907]]'}
  ],
  zaman: [
    {ad:'Onset', metin:'Surgical anaesthesia usually sets in within 5–10 minutes after the lidocaine injection. [[K7 s. 1907]]'},
    {ad:'Tourniquet pain', metin:'Pain usually begins after 20–30 minutes. [[K7 s. 1907]] The distal cuff is inflated first, and only then is the proximal cuff deflated. [[K7 s. 1907]]'},
    {ad:'Distal cuff', metin:'Because the distal cuff is inflated over the area that is already anaesthetised, the patient usually tolerates the tourniquet for a further 15–20 minutes. [[K7 s. 1907]]'},
    {ad:'Ending the block', metin:'Even if the procedure is very short, the cuff should remain inflated for a total of at least 15–20 minutes. [[K7 s. 1907]] This is intended to prevent the local anaesthetic from entering the circulation rapidly as an intravenous bolus and causing systemic toxicity. [[K7 s. 1907]] For added safety, slow deflation of the tourniquet is recommended. [[K7 s. 1907]]'}
  ]
};
const kl23cNokta = (x,y,ad,metin)=>({x,y,ad,metin});
const KL23C_RESIM = {
  pozisyon: {resim:'../img/klinik/23c-pozisyon.webp', baslik:'Positioning for the intercostobrachial block', giris:'With the patient supine, identify the correct arm position and the area of skin to be blocked. [[K7 s. 1905]]', boy:512, noktalar:[
      kl23cNokta(660,110,'Shoulder','The shoulder is abducted and externally rotated. [[K7 s. 1905]]'),
      kl23cNokta(535,200,'Medial surface of the proximal arm','The intercostobrachial nerve supplies sensation to the skin of this region. [[K7 s. 1905]]'),
      kl23cNokta(515,158,'Deltoid prominence','The linear field block begins here and runs posteriorly. [[K7 s. 1905]]'),
      kl23cNokta(592,236,'Most posterior part of the medial arm','The line extends to this point; a total of 5 mL of local anaesthetic is used. [[K7 s. 1905]]')
    ]},
  bier: {resim:'../img/klinik/23c-bier.webp', baslik:'Upper arm tourniquet and venous access', giris:'Identify which cuff is closer to the heart and locate the cannula. [[K7 s. 1906]]', boy:410, noktalar:[
      kl23cNokta(172,220,'Proximal cuff','After the cuff nearer the heart is inflated, the Esmarch bandage is removed. [[K7 s. 1906]]'),
      kl23cNokta(299,221,'Distal cuff','For tourniquet pain this cuff is inflated, and then the proximal cuff is deflated. [[K7 s. 1907]]'),
      kl23cNokta(827,210,'Intravenous cannula','Lidocaine is given through the cannula on the dorsum of the hand, and the cannula is removed after the injection. [[K7 s. 1906]]')
    ]},
  parmak: {resim:'../img/klinik/23c-parmak.webp', baslik:'Four digital nerves at the base of the finger', giris:'With the dorsal surface uppermost and the palmar surface below, find the sensory nerves at the four corners. [[K7 s. 1904]]', boy:820, noktalar:[
      kl23cNokta(175,226,'Dorsal · left','A small digital nerve carrying sensation also enters at this corner of the base of the finger. [[K7 s. 1904]]'),
      kl23cNokta(846,227,'Dorsal · right','A second digital nerve lies at the opposite dorsal corner. [[K7 s. 1904]]'),
      kl23cNokta(171,599,'Palmar · left','The nerve at this corner is also one of the four sensory nerves of the finger. [[K7 s. 1904]]'),
      kl23cNokta(829,600,'Palmar · right','The fourth nerve enters the finger from the opposite palmar corner. [[K7 s. 1904]]'),
      kl23cNokta(500,390,'Proximal phalanx','The four digital nerves lie at the four corners around the bone at the base of the finger. [[K7 s. 1904]]'),
      kl23cNokta(48,410,'Needle entry point · one side','A fine needle enters from the medial and lateral sides of the base of the finger. [[K7 s. 1904]]'),
      kl23cNokta(976,410,'Needle entry point · opposite side','A total of 2–3 mL of local anaesthetic is divided between the two sides. [[K7 s. 1904]]')
    ]}
};
function kl23cResim(id) {
  const r = KL23C_RESIM[id];
  return `<div class="viz kl23c-resim"><div class="viz-head">${r.baslik}</div><div data-viz="kl23c_${id}"><ul>${r.noktalar.map(n=>`<li><b>${n.ad}.</b> ${n.metin}</li>`).join('')}</ul></div><p class="viz-cap">${r.giris}</p></div>`;
}
const KL23C_NAV = [
  ['omuz','Shoulder'], ['onkol','Forearm and hand'], ['tamamla','Completing an incomplete block'],
  ['ivra','Bier block'], ['sure','Tourniquet management'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl23cYol(id, baslik, ayak) {
  return `<div class="viz"><div class="viz-head">${baslik}</div><div data-viz="kl23c_${id}"><ul>${KL23C_YOLLAR[id].map(s=>`<li><b>${s.ad}.</b> ${s.metin}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p>${ayak ? `<p class="viz-foot">${ayak}</p>` : ''}</div>`;
}
SAYFALAR['dersler/klinik/23c'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 23 · Lesson 23c', baslik:'Upper limb terminal nerve blocks and IVRA (Bier block)',
  lede:'Which nerve is targeted for a finger, for the shoulder joint, or for a tourniquet on the upper arm? Why does the order of the two cuffs matter in a Bier block?',
  html:`<nav class="wrap ders-nav" aria-label="In this lesson">${KL23C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl23c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23c-omuz"><h2>Suprascapular nerve for shoulder analgesia</h2>
<p class="intro">If the surgical area is small, or if a brachial plexus block has been incomplete, blocking a single nerve at a suitable point along its course may be sufficient. [[K7 s. 1892]]</p>
${kl23cYol('omuz','Two ultrasound windows onto the same nerve: deep to omohyoid and the supraspinous fossa','Schematic ultrasound image; the needle and spread of local anaesthetic are animated. Source: K7 Figures 46–22 and 46–23. [[K7 s. 1893–1894]]')}
<p>The suprascapular nerve leaves the upper trunk of the plexus early, passes beneath the omohyoid and enters the supraspinous fossa through the suprascapular notch. [[K7 s. 1892]] From there it gives branches to the rotator cuff muscles and the glenohumeral joint. [[K7 s. 1892]] As the main nerve supply to the joint, it must be included in the block to provide analgesia after shoulder surgery. [[K7 s. 1892]]</p>
<ul><li><b>Finding the target.</b> Surface landmarks, fluoroscopy, nerve stimulation or ultrasound can be used. [[K7 s. 1893]]</li>
<li><b>Volume.</b> With either the anterior or the posterior ultrasound approach, 5–10 mL of local anaesthetic should be sufficient. [[K7 s. 1893]]</li>
<li><b>Combining blocks.</b> If a suprascapular block is combined with an infraclavicular block, shoulder analgesia can be provided and the risk of hemidiaphragmatic paralysis that accompanies an interscalene block can be minimised. [[K7 s. 1893]]</li></ul>
<details><summary>Why does the ultrasound image differ when the target of the two approaches is the same?</summary><p>In the anterior approach the nerve is sought while it is still passing beneath the omohyoid muscle. [[K7 s. 1892–1893]] In the posterior approach you expect to see the part that has passed the notch and reached the supraspinous fossa. [[K7 s. 1892–1893]] These two windows allow the same nerve to be targeted at different levels along its course. [[K7 s. 1893]]</p></details>
<p><a href="#/dersler/klinik/23b">Back to brachial plexus blocks</a></p></section>
<section class="wrap blk ders-sec" id="kl23c-onkol"><h2>How do you identify the target in the forearm and hand?</h2>
<p class="intro">The median nerve is recognised by the flexor muscles, the ulnar nerve by its proximity to the artery, and the radial nerve by the paired appearance beneath the brachioradialis. [[K7 s. 1896]] [[K7 s. 1899]] [[K7 s. 1902]]</p>
${kl23cYol('onkol','Short-axis ultrasound: select the nerve, slide the probe proximally','Schematic ultrasound image; the slider moves distal to proximal for the median and ulnar nerves, and from 5 cm distal to the lateral epicondyle towards the epicondyle for the radial nerve. Source: K7 Figures 46–26, 46–29, 46–32. [[K7 s. 1896–1902]]')}
<h3>Median nerve · lateral palm and finger flexion</h3>
<p>Fibres from the lateral and medial cords run in the arm immediately medial to the brachial artery. [[K7 s. 1894]] In the antecubital region in front of the elbow the nerve is again medial to the artery, near the insertion of the biceps tendon. [[K7 s. 1894]] Just distal to this it gives numerous motor branches to the wrist and finger flexors, then follows the interosseous membrane to the wrist. [[K7 s. 1894–1895]]</p>
<p>At the proximal wrist flexion crease, think of the nerve as lying in the carpal tunnel, immediately deep to the palmaris longus tendon. [[K7 s. 1895]] In the forearm it is the main motor nerve of the finger and wrist flexors, with the ulnar nerve contributing to this function. [[K7 s. 1895]] The median nerve also supplies the thenar muscles. [[K7 s. 1895]]</p>
<p>A median block alone may be needed for minor surgery on the lateral palm or on the palmar surface of the radial three and a half digits. [[K7 s. 1895]] Combined with other distal blocks, it can anaesthetise the whole hand or part of it. [[K7 s. 1895]] If sensation remains in this area after a plexus block, the median nerve can be targeted separately. [[K7 s. 1895]]</p>
<h3>Ulnar nerve · from the pulse to the nerve</h3>
<p>The continuation of the medial cord stays medial to the axillary and brachial arteries in the upper arm. [[K7 s. 1897]] In the distal third of the humerus it turns more medially and passes beneath the arcuate ligament of the medial epicondyle. [[K7 s. 1897]] The nerve can often be palpated just proximal to the epicondyle, and compression here causes cubital tunnel syndrome. [[K7 s. 1897]]</p>
<p>In the mid-forearm the nerve lies between flexor digitorum profundus and superficialis and flexor carpi ulnaris. [[K7 s. 1897]] At the wrist the nerve is lateral to the flexor carpi ulnaris tendon and medial to the ulnar artery. [[K7 s. 1897]] It provides motor innervation to the intrinsic muscles of the hand other than the thenar muscles and contributes to wrist flexion. [[K7 s. 1897]]</p>
<p>For the ulnar sensory territory of the hand, the indications for block are similar to those for the median nerve. [[K7 s. 1899]]</p>
<h3>Radial nerve · deep motor branch, superficial sensory branch</h3>
<p>The terminal branch of the posterior cord runs behind the humerus, supplies the triceps, and enters the spiral groove, turning laterally at the elbow. [[K7 s. 1900]] A humeral fracture at the level of the groove, or surgical fixation of the fracture, can compress or divide the nerve. [[K7 s. 1900]] The lateral cutaneous nerve of the arm and the posterior cutaneous nerve of the forearm are among its sensory branches. [[K7 s. 1900]]</p>
<p>Leaving the spiral groove, the nerve passes behind the lateral epicondyle to lie deep to the brachioradialis and divides into two branches. [[K7 s. 1900]] The deep branch stays close to the periosteum and supplies the forearm extensors. [[K7 s. 1900]] The superficial branch follows the radial artery, emerges from beneath the brachioradialis and crosses the anatomical snuffbox. [[K7 s. 1900]] It supplies sensation to the radial side of the dorsum of the wrist and to the dorsal surfaces of the lateral three digits and the radial half of the fourth digit. [[K7 s. 1900]]</p>
<h3>Needle direction and spread of local anaesthetic</h3>
<div class="kl23c-kartlar"><div class="card"><h4>Median or ulnar</h4><p>For both blocks a short 22 G needle enters from the ulnar side of the probe and is advanced towards the radial side. [[K7 s. 1896]] [[K7 s. 1899]] 4–8 mL of local anaesthetic is given so as to surround the targeted nerve. [[K7 s. 1896]] [[K7 s. 1899]]</p></div>
<div class="card"><h4>Radial</h4><p>A short 22 G needle is inserted on the anterior side of the probe and advanced posteriorly. [[K7 s. 1902]] After the brachioradialis fascia has been crossed, 4–8 mL of local anaesthetic is distributed around the nerve. [[K7 s. 1902]]</p></div></div>
<details><summary>You have found the ulnar pulse. Do you inject at the same level?</summary><p>The pulse is a starting landmark for finding the artery and the nerve beside it. [[K7 s. 1899]] After imaging the nerve in the short axis, move the probe proximally and choose the level at which the two structures are no longer directly adjacent. [[K7 s. 1899]] This allows injection around the nerve away from the artery and may reduce the risk of inadvertently entering a vessel. [[K7 s. 1899]]</p></details>
<p>The radial nerve can be blocked under ultrasound proximally, where it leaves the spiral groove in the distal arm, or distally, where the superficial branch runs parallel to the radial artery in the distal forearm. [[K7 s. 1902]] Another option is a field block in the subcutaneous tissue of the dorsum of the hand, proximal to the bases of the thumb and index finger. [[K7 s. 1902–1903]]</p>
<a href="#/dersler/anatomi/04c">Branches of the brachial plexus and segmental innervation of the upper limb</a></section>
<section class="wrap blk ders-sec" id="kl23c-tamamla"><h2>Which area remained sensate after the block?</h2>
<p class="intro">The lateral forearm, a single finger and the tourniquet area on the medial side of the upper arm each need a different target. [[K7 s. 1903–1905]]</p>
${kl23cYol('tamamlama','Branches spared by an axillary block: select the area that remains sensate','Schematic cross-section of the proximal arm (anterior surface uppermost, medial on the right): the yellow perivascular cloud shows the axillary block, the red ring the nerve that remains unblocked, and the green area the rescue block. Source: K7 Figures 46–21, 46–33–46–36. [[K7 s. 1892]] [[K7 s. 1903–1906]]')}
<h3>Lateral forearm and wrist</h3>
<p>The musculocutaneous nerve is the terminal branch of the lateral cord and the first major nerve to leave the plexus as it is traced distally. [[K7 s. 1903]] After supplying coracobrachialis and biceps it ends as the lateral antebrachial cutaneous nerve. [[K7 s. 1903]]</p>
<p>After an ultrasound-guided axillary block, the needle is redirected laterally. [[K7 s. 1903]] The target may lie between the heads of coracobrachialis or between coracobrachialis and biceps brachii. [[K7 s. 1903]] Once the needle has been brought close to the nerve, 4–8 mL of local anaesthetic is given around it. [[K7 s. 1903]]</p>
<h3>From sensory examination of the hand to the target</h3>
<p>Determine which surface of the sensate finger falls within the surgical field. [[K7 s. 1895]] [[K7 s. 1900]] On the palmar and dorsal surfaces of the same finger you encounter the sensory territories of different terminal nerves. [[K7 s. 1895]] [[K7 s. 1900]]</p>
${kl23cYol('kurtarma','Target according to the surgical site: cross-sections of the distal forearm and the base of the finger','Schematic cross-sections of the distal forearm (just proximal to the wrist) and the base of the finger; palmar surface uppermost in the forearm and dorsal surface uppermost in the finger; R radial, U ulnar side. Source: K7 Figures 46–25, 46–28, 46–31, 46–34. [[K7 s. 1895–1904]]')}
<div class="viz kl23c-resim"><div class="viz-head">Sensory territories of the terminal nerves of the hand</div><div data-viz="kl23c_duyu"></div><p class="viz-cap">Median, ulnar and superficial radial distribution (palm and dorsum). [[K7 s. 1895–1903]]</p></div>
<h3>Base of the finger</h3>
${kl23cResim('parmak')}
<p>At the base of the chosen finger, a fine needle is inserted from the medial and lateral sides and 2–3 mL of local anaesthetic is injected. [[K7 s. 1904]]</p>
<div class="note"><b>Whether to add adrenaline.</b> Adrenaline added to the local anaesthetic reduces blood flow to the finger. [[K7 s. 1904]] The book notes that no cases of necrosis have been reported after the use of adrenaline with lidocaine or other modern local anaesthetics. [[K7 s. 1904]] Even so, it considers it prudent to treat adding adrenaline as a surgical decision made solely to avoid the need for a tourniquet. [[K7 s. 1904]]</div>
<h3>Tourniquet area on the upper arm</h3>
${kl23cResim('pozisyon')}
<p>When upper limb surgery is performed in an awake patient under regional anaesthesia, the tourniquet often covers the medial skin of the proximal arm. [[K7 s. 1905]] For this reason an intercostobrachial block is often added to the brachial plexus block. [[K7 s. 1905]] The patient is placed supine, and the arm is abducted and externally rotated. [[K7 s. 1905]]</p>
<p>A field block with 5 mL of local anaesthetic is performed along a line starting at the deltoid prominence and running posteriorly to the most posterior part of the medial surface of the arm. [[K7 s. 1905]]</p></section>
<section class="wrap blk ders-sec" id="kl23c-ivra"><h2>Preparation and injection in a Bier block</h2>
<p class="intro">Intravenous regional anaesthesia (IVRA), named after Augustus Karl Gustav Bier, can provide surgical anaesthesia for relatively short (45–60 minutes) superficial procedures on a limb. [[K7 s. 1906]]</p>
${kl23cResim('bier')}
<p>Carpal tunnel release is an example of this use. [[K7 s. 1906]] The intravenous cannula is usually placed on the dorsum of the hand or foot. [[K7 s. 1906]] A double pneumatic tourniquet can be applied to the forearm or upper arm, and below the knee or on the thigh in the lower limb. [[K7 s. 1906]]</p>
${kl23cYol('hazirlik','Venous bed: elevation, Esmarch bandage, proximal cuff and lidocaine','Schematic longitudinal view of the limb: venous bed, Esmarch bandage, double pneumatic cuff with manometer and cannula on the dorsum of the hand; the left end faces the heart. Source: K7 Figure 46–37. [[K7 s. 1906–1907]]')}
<details><summary>How do you separate the roles of the bandage and the tourniquet?</summary><p>While the cannula on the dorsum of the hand is ready for drug administration, the Esmarch bandage drives blood out of the limb proximally. [[K7 s. 1906]] Once the proximal cuff is inflated, the bandage has done its job, and it is removed before the injection. [[K7 s. 1906]] The distal cuff comes into play later, usually when pain from the proximal tourniquet appears. [[K7 s. 1907]]</p></details>
<h3>Volume according to tourniquet level</h3>
<p>The volumes the book gives for 0.5% lidocaine vary with the level of the tourniquet. [[K7 s. 1906]]</p>
<table class="tbl"><thead><tr><th>Tourniquet level</th><th>Lidocaine volume</th></tr></thead><tbody>
<tr><td>Forearm or ankle</td><td>30–40 mL [[K7 s. 1906]]</td></tr>
<tr><td>Upper arm or below the knee</td><td>50 mL [[K7 s. 1906]]</td></tr>
<tr><td>Thigh</td><td>100 mL [[K7 s. 1906]]</td></tr></tbody></table>
<div class="note"><b>Choice of drug.</b> Lidocaine is almost always used for IVRA. [[K7 s. 1907]] Bupivacaine and ropivacaine are absolutely contraindicated because of the potential for cardiac toxicity. [[K7 s. 1907]]</div></section>
<section class="wrap blk ders-sec" id="kl23c-sure"><h2>How are the cuffs switched when tourniquet pain begins?</h2>
<p class="intro">Inflating the distal cuff over the area that has become anaesthetised allows the proximal cuff to be deflated and the patient to tolerate the tourniquet for a while longer. [[K7 s. 1907]]</p>
${kl23cYol('zaman','From injection to tourniquet deflation: timeline of the two cuffs','The durations are from the book; for the minimum inflation time the figure uses the upper end (20 min) of the 15–20 min range. [[K7 s. 1907]]')}
<p>The time for anaesthesia to set in, the usual onset of tourniquet pain and the shortest total time the cuff is kept inflated for safety answer different clinical questions. [[K7 s. 1907]] The end of surgery alone is not enough to justify deflating the tourniquet. [[K7 s. 1907]]</p></section>
<section class="wrap blk ders-sec" id="kl23c-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>How would you prepare a Bier block for carpal tunnel release? [[K7 s. 1906]] How would you manage the cuffs when tourniquet pain begins and when surgery ends earlier than expected? [[K7 s. 1907]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Point out the cannula on the dorsum of the hand and the position of the double pneumatic tourniquet. [[K7 s. 1906]] Elevate the limb, wrap the Esmarch bandage from distal to proximal, inflate the proximal cuff and remove the bandage. [[K7 s. 1906]]</li>
<li>Give 30–40 mL of 0.5% lidocaine for a forearm tourniquet, or 50 mL for an upper arm tourniquet, over 2–3 minutes, and remove the cannula. [[K7 s. 1906]] Anaesthesia usually sets in within 5–10 minutes. [[K7 s. 1907]]</li>
<li>Pain usually develops at 20–30 minutes. [[K7 s. 1907]] Inflate the distal cuff first, then deflate the proximal cuff. [[K7 s. 1907]]</li>
<li>Even in very short procedures, observe a total inflation time of at least 15–20 minutes to prevent a rapid systemic bolus, and deflate the tourniquet slowly. [[K7 s. 1907]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the cannula on the dorsum of the hand and the two cuffs. [[K7 s. 1906]] Using your drawing, explain which cuff is inflated first when pain begins and why it can be tolerated. [[K7 s. 1907]]</div>
<h3>Further questions</h3><ul><li>If the limb is not adequately exsanguinated, which two processes are compromised? [[K7 s. 1906]]</li><li>Which two local anaesthetics are absolutely contraindicated for IVRA, and why? [[K7 s. 1907]]</li><li>If the tourniquet area on the medial side of the upper arm remains sensate after a plexus block, which nerve do you consider? [[K7 s. 1905]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl23c-ozet"><h2>Summary</h2><ul class="ozet">
<li>The suprascapular nerve can be targeted deep to the omohyoid or in the supraspinous fossa. [[K7 s. 1893]]</li>
<li>On ultrasound, a tendon is distinguished from a nerve by scanning proximally, while the ulnar nerve is followed to the level where it moves away from the artery. [[K7 s. 1896]] [[K7 s. 1899]] The “snake’s eyes” appearance of the radial nerve is sought 2–3 cm distal to the lateral epicondyle. [[K7 s. 1902]]</li>
<li>Consider a musculocutaneous block for the lateral forearm and wrist, a digital block for a single finger, and an intercostobrachial block for the medial skin of the proximal arm. [[K7 s. 1903–1905]]</li>
<li>In a Bier block the limb is exsanguinated and the proximal cuff inflated, and then lidocaine is given. [[K7 s. 1906]] For tourniquet pain, the distal cuff is inflated first. [[K7 s. 1907]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/23b">← Brachial plexus blocks (interscalene, supraclavicular, infraclavicular, axillary)</a><a href="#/dersler/klinik/23d">Next: Lumbar plexus, femoral, fascia iliaca and lateral femoral cutaneous nerve blocks →</a></nav></section>`
};
