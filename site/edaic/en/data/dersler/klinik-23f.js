VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23f-1'] = {
  no: 1, kagit: 'Paper B · Clinical', kok: 'Choosing the level of the sciatic block', kaynak: '[[K7 s. 1928–1932]]',
  onermeler: [
    {t:'A sciatic block alone anaesthetises the skin of the medial ankle.', d:false, n:'The saphenous nerve carries cutaneous sensation of the medial leg and ankle. [[K7 s. 1928]]'},
    {t:'The parasacral approach reliably covers the posterior femoral cutaneous nerve.', d:true, n:'At this level the terminal branches of the sacral plexus are blocked together. [[K7 s. 1929]]'},
    {t:'In the subgluteal view the sciatic nerve lies deep to quadratus femoris.', d:false, n:'The triangular nerve is seen superficial to quadratus femoris, just deep to the gluteal fascia. [[K7 s. 1930]]'},
    {t:'The popliteal approach largely preserves hamstring function.', d:true, n:'Being able to lift the foot by flexing the knee makes walking easier. [[K7 s. 1932]]'},
    {t:'In a parasacral block the only expected stimulation response is gluteal contraction.', d:false, n:'As the needle is advanced, a motor response in the leg or foot is sought. [[K7 s. 1930]]'}
  ]
};
VERI.sorular['kl23f-2'] = {
  no: 2, kagit:'Paper B · Clinical', kok:'Popliteal ultrasound view and injection', kaynak:'[[K7 s. 1932–1935]]',
  onermeler: [
    {t:'In the upper fossa view described, the popliteal vein lies lateral to the artery.', d:true, n:'From medial to lateral are the semitendinosus tendon, the artery and the vein. [[K7 s. 1932]]'},
    {t:'For surgical anaesthesia, spread around the whole circumference of the nerve is sought.', d:true, n:'Achieving this spread often requires redirecting the needle tip and injecting the local anaesthetic in increments. [[K7 s. 1935]]'},
    {t:'Circumferential spread is mandatory for analgesia alone.', d:false, n:'A single injection superficial or deep to the nerve is acceptable. [[K7 s. 1935]]'},
    {t:'A subparaneural injection reduces the volume needed for a surgical block.', d:true, n:'Injection within the paraneural sheath also speeds onset. [[K7 s. 1935]]'},
    {t:'Axonal damage caused by an intrafascicular injection is temporary.', d:false, n:'Intrafascicular injection can cause irreversible axonal damage. [[K7 s. 1935]]'}
  ]
};
VERI.sorular['kl23f-3'] = {
  no:3, kagit:'Paper B · Clinical', kok:'Ankle nerves and PENG', kaynak:'[[K7 s. 1936–1940]]',
  onermeler: [
    {t:'Sensation of the first dorsal web space is carried by the superficial peroneal nerve.', d:false, n:'The first dorsal web space is the sensory territory of the deep peroneal nerve. [[K7 s. 1936]]'},
    {t:'The saphenous nerve is a terminal branch of the femoral nerve.', d:true, n:'Of the five sensory nerves of the foot, the saphenous is the only one not of sciatic origin. [[K7 s. 1936]]'},
    {t:'For the sural nerve, the injection is made subcutaneously behind the lateral malleolus.', d:true, n:'The infiltration volume described is 5 mL. [[K7 s. 1939]]'},
    {t:'An ankle block does not cover below-knee tourniquet pain.', d:true, n:'Although the block provides anaesthesia of the foot, it does not provide analgesia for a below-knee tourniquet. [[K7 s. 1938–1939]]'},
    {t:'The target of the PENG block is the articular branches to the anterior hip capsule.', d:true, n:'The fascial plane block targets the articular branches of the femoral and obturator nerves. [[K7 s. 1939]]'}
  ]
};

const KL23F_NAV = [
  ['duzey','Block level'], ['parasakral','Parasacral'], ['subgluteal','Subgluteal'],
  ['popliteal','Popliteal'], ['bilek','Ankle'], ['peng','PENG'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
// Her seçenek için klinik soru, karar yolundaki basamaklar ve kaynaklı gerekçe.
const KL23F_YOLLAR = {
  duzey: [
    {ad:'Posterior thigh', yol:['Skin of the posterior thigh','Posterior femoral cutaneous nerve','Parasacral block'], metin:'The posterior femoral cutaneous nerve carries sensation of the skin from the posterior thigh to the popliteal fossa. [[K7 s. 1929]] The more proximal the approach, the more likely it is to block this nerve as well. [[K7 s. 1929]]'},
    {ad:'Posterior knee', yol:['Posterior knee surgery','Femoral nerve or lumbar plexus block','Combine with a subgluteal sciatic block'], metin:'If a sciatic block is to be added to a femoral nerve or lumbar plexus block for knee surgery, the book prefers the subgluteal approach. [[K7 s. 1930]]'},
    {ad:'Foot and ankle', yol:['Foot or ankle surgery','Popliteal sciatic block','Saphenous block for the medial area'], metin:'A popliteal block gives broad coverage for foot and ankle surgery. [[K7 s. 1932]] For complete anaesthesia below the knee, a saphenous or femoral block can be added to the sciatic block. [[K7 s. 1932]]'}
  ],
  subgluteal: [
    {ad:'Bony window', yol:['Sims position or prone','Probe transverse, between the two bones','Both bones in the same view'], metin:'The patient is in the Sims position or prone. A wide curvilinear probe is placed transversely at the midpoint between the ischial tuberosity and the greater trochanter; both bones should be seen in the same view. [[K7 s. 1930]] In a very thin patient a linear probe may be sufficient. [[K7 s. 1930]]'},
    {ad:'Nerve view', yol:['Gluteal muscles','Triangular nerve under the deep fascia','Quadratus femoris'], metin:'Follow the fascia that outlines the deep border of the gluteal muscles. [[K7 s. 1930]] The sciatic nerve is seen about midway between the two bones, just below the fascia and superficial to quadratus femoris. [[K7 s. 1930]]'},
    {ad:'Needle and spread', yol:['Greater trochanter side','Needle tip deep to gluteus maximus','Spread around the nerve'], metin:'The needle is advanced in plane from just lateral to the probe. [[K7 s. 1932]] Once the tip is seen deep to gluteus maximus beside the nerve, the spread of local anaesthetic around the nerve is observed. [[K7 s. 1932]]'}
  ],
  popliteal: [
    {ad:'Surgical anaesthesia', yol:['Surgical block','Redirect the tip, inject in divided doses','Circumferential spread around the nerve'], metin:'The drug usually needs to be divided into several small injections and the needle tip redirected. [[K7 s. 1935]] The ultrasound view should show local anaesthetic reaching all sides of the nerve. [[K7 s. 1935]]'},
    {ad:'Analgesia alone', yol:['Analgesia','Superficial or deep approach','A single injection is acceptable'], metin:'If surgical anaesthesia is not required, a single injection deep or superficial to the nerve may be sufficient. [[K7 s. 1935]] In this case there is limited benefit in entering the paraneural sheath. [[K7 s. 1935]]'},
    {ad:'Within the sheath', yol:['Subparaneural injection','Faster onset, reduced volume','Avoid entering the fascicle'], metin:'Injection within the paraneural sheath speeds the onset of a surgical block and reduces the volume required. [[K7 s. 1935]] An intrafascicular injection, however, can cause irreversible axonal damage. [[K7 s. 1935]]'}
  ],
  bilek: [
    {ad:'Deep peroneal', yol:['First dorsal web space','Lateral to the dorsalis pedis pulse','Bone contact → 5 mL while withdrawing'], metin:'The dorsalis pedis pulse can often be felt in the groove between the tendons of extensor hallucis longus and extensor digitorum longus. [[K7 s. 1939]] With a short, fine needle, enter perpendicular to the skin just lateral to the pulse; after touching bone, inject 5 mL of local anaesthetic while withdrawing. [[K7 s. 1939]] The nerve supplies sensation to the first dorsal web space and innervates the toe extensors. [[K7 s. 1936]]'},
    {ad:'Superficial peroneal', yol:['Dorsum of the foot and toes','From the same entry point to the lateral malleolus','5 mL subcutaneously'], metin:'From the same anterior entry point, 5 mL of local anaesthetic is injected subcutaneously towards the lateral malleolus to raise a wheal. [[K7 s. 1939]] The superficial peroneal nerve supplies sensation to the dorsum of the foot and toes, except the first web space. [[K7 s. 1936]]'},
    {ad:'Saphenous', yol:['Anteromedial foot','From the same entry point to the medial malleolus','Infiltrate medially · 5 mL'], metin:'The needle is withdrawn, redirected medially from the same entry site, and 5 mL of local anaesthetic is injected towards the medial malleolus. [[K7 s. 1939]] The saphenous nerve supplies sensation to the anteromedial foot. [[K7 s. 1936]]'},
    {ad:'Tibial', yol:['Plantar and calcaneal branches','Pulse behind the medial malleolus','5 mL under the flexor retinaculum'], metin:'The posterior tibial artery pulse is found behind the medial malleolus. [[K7 s. 1939]] With a short, fine needle, enter just behind the artery and inject 5 mL into the space deep to the flexor retinaculum. [[K7 s. 1939]] The tibial nerve supplies sensation to the heel, the medial sole, part of the lateral sole and the tips of the toes. [[K7 s. 1936]]'},
    {ad:'Sural', yol:['Sural nerve','Behind the lateral malleolus','5 mL subcutaneously'], metin:'5 mL of local anaesthetic is infiltrated subcutaneously behind the lateral malleolus. [[K7 s. 1939]] The sural nerve supplies sensation to the lateral side of the foot. [[K7 s. 1936]]'}
  ],
  peng: [
    {ad:'Target', yol:['Femoral and obturator nerves','Articular branches to the anterior capsule','Hip analgesia'], metin:'The pericapsular nerve group (PENG) block targets, in a fascial plane, the articular branches of the femoral and obturator nerves that reach the anterior hip capsule. [[K7 s. 1939]] The aim is hip analgesia without motor block. [[K7 s. 1939–1940]]'},
    {ad:'Evidence', yol:['At the time the book was written','Case series and ongoing studies','Possibility of preserving motor function'], metin:'At the time the book was written, the data supporting its use were limited to case series, and clinical studies were ongoing. [[K7 s. 1940]]'}
  ]
};

const KL23F_RESIMLER = {
  yan: {ad:'Lateral position', resim:'../img/klinik/23f-parasakral.webp', boy:577, noktalar:[
    {x:520,y:130,ad:'Upper hip',metin:'The side to be operated on stays uppermost; the bony landmarks for the parasacral entry are identified on this side. [[K7 s. 1929–1930]]'},
    {x:701,y:205,ad:'Uppermost leg',metin:'The endpoint sought with stimulation is a motor response in the leg or foot on the side of the procedure. [[K7 s. 1930]]'},
    {x:428,y:176,ad:'PSIS region (approximate)',metin:'The posterior superior iliac spine is the upper end of the vertical surface line on the operative side. [[K7 s. 1929–1930]]'},
    {x:476,y:188,ad:'Entry region (approximate)',metin:'The long stimulating needle enters on the line 6 cm inferior to the PSIS, in the parasagittal plane. [[K7 s. 1930]]'},
    {x:540,y:206,ad:'Ischial tuberosity region (approximate)',metin:'This is the lower end of the vertical line; the line joins the PSIS and the ischial tuberosity. [[K7 s. 1929–1930]]'}
  ]},
  prob: {ad:'Back of the knee', resim:'../img/klinik/23f-popliteal.webp', boy:1536, noktalar:[
    {x:487,y:684,ad:'Linear probe',metin:'When a high-frequency linear probe is placed transversely behind the knee, the vessels and the nerve or its branches in the fossa are sought in cross-section. [[K7 s. 1933]]'},
    {x:472,y:830,ad:'Knee flexion crease',metin:'Proximal to the flexion crease, the artery lies just lateral to the semitendinosus tendon and the vein lies lateral to the artery. [[K7 s. 1932]]'},
    {x:318,y:640,ad:'Biceps femoris side (lateral)',metin:'The lateral border of the upper fossa is the biceps femoris tendon; the nerve is often adjacent to the medial edge of this muscle. [[K7 s. 1932–1933]]'},
    {x:652,y:640,ad:'Semitendinosus/semimembranosus side (medial)',metin:'These two tendons form the medial border; the artery lies just lateral to semitendinosus. [[K7 s. 1932]]'},
    {x:326,y:716,ad:'Needle entry',metin:'The needle is advanced in plane from lateral to the probe, passing through biceps femoris. [[K7 s. 1935]]'},
    {x:336,y:905,ad:'Fibular head region',metin:'The common peroneal nerve leaves the fossa between the head and the neck of the fibula. [[K7 s. 1932]]'},
    {x:470,y:1150,ad:'Gastrocnemius',metin:'The tibial nerve passes deep behind gastrocnemius. [[K7 s. 1932]]'}
  ]},
  ayak: {ad:'Dorsum of the foot', resim:'../img/klinik/23f-bilek.webp', boy:1536, noktalar:[
    {x:673,y:364,ad:'Medial malleolus',metin:'The saphenous nerve is sought just in front of this bony prominence; behind it, the pulse of the posterior tibial artery is the guide to the tibial nerve. [[K7 s. 1936–1939]]'},
    {x:333,y:459,ad:'Lateral malleolus',metin:'Subcutaneous infiltration from the anterior entry point towards this prominence targets the superficial peroneal nerve, and the injection behind the prominence targets the sural nerve. [[K7 s. 1939]]'},
    {x:505,y:470,ad:'Anterior common entry point (EHL–EDL groove)',metin:'Enter perpendicular to the skin just lateral to the dorsalis pedis pulse; on touching bone, inject 5 mL while withdrawing. Subcutaneous infiltration is made laterally and medially from the same entry point. [[K7 s. 1939]]'},
    {x:622,y:405,ad:'In front of the medial malleolus',metin:'This is the most consistent site of the saphenous nerve; 5 mL is infiltrated medially from the anterior entry point. [[K7 s. 1936–1939]]'},
    {x:430,y:800,ad:'Dorsum of the foot',metin:'The superficial peroneal nerve supplies sensation to the dorsum of the foot and toes, except the first web space. [[K7 s. 1936]]'},
    {x:596,y:1234,ad:'First dorsal web space',metin:'The deep peroneal nerve carries sensation of the dorsal web between the great toe and the second toe; the rest of the peroneal sensory territory of the dorsum of the foot belongs to the superficial branch. [[K7 s. 1936]]'}
  ]}
};
function kl23fResim(id, baslik, giris) {
  return kl23fSekil(id, baslik, giris) + `<details class="kl23f-okuma"><summary>Read the labels in the picture</summary><dl>${KL23F_RESIMLER[id].noktalar.map(n=>`<dt>${n.ad}</dt><dd>${n.metin}</dd>`).join('')}</dl></details>`;
}
function kl23fSekil(id, baslik, giris) {
  return `<div class="viz"><div class="viz-head">${baslik}</div><div data-viz="kl23f_${id}"></div><p class="viz-cap">${giris}</p></div>`;
}
function kl23fYol(id, baslik) {
  const secimler = KL23F_YOLLAR[id];
  return kl23fSekil(id, baslik, secimler[0].metin) +
    `<details class="kl23f-okuma"><summary>All captions of the diagram</summary><dl>${secimler.map(s=>`<dt>${s.yol.join(' → ')}</dt><dd>${s.metin}</dd>`).join('')}</dl></details>`;
}

SAYFALAR['dersler/klinik/23f'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 23 · Lesson 23f',
  baslik:'Sciatic nerve (parasacral, subgluteal, popliteal), ankle and PENG blocks',
  lede:'Which nerves cover the surgical field from the back of the knee to the toes? When choosing the block level, consider all three factors together: cutaneous sensation, the joint capsule and the movement to be preserved. [[K7 s. 1928–1932]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL23F_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl23f-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23f-duzey"><h2>What area does a sciatic block cover?</h2>
<p class="intro">The sciatic nerve supplies most of the sensation to the back of the knee, leg, ankle and foot. The saphenous nerve supplies the medial leg and medial ankle. [[K7 s. 1928]]</p>
${kl23fYol('duzey','Course of the sciatic nerve: block level by surgical field')}
<p>The sciatic nerve arises from the lumbosacral trunk and contains fibres from the L4–L5 and S1–S3 roots. [[K7 s. 1928]] It leaves the pelvis through the greater sciatic foramen, runs down the back of the thigh and divides in the popliteal region into the tibial nerve and the common peroneal nerve. [[K7 s. 1928]]</p>
<p>The sciatic nerve innervates the hamstring muscles and all the muscles below the knee. [[K7 s. 1928–1929]] It can be blocked at different levels along its course; surgery of the posterior thigh, knee, leg and foot is the main field of use. [[K7 s. 1929]]</p>
<p><a href="#/dersler/anatomi/04e">Anatomy of the sacral plexus and the sciatic nerve</a></p><p>Skin sensation of the posterior thigh must be assessed separately: whether the posterior femoral cutaneous nerve is included in the block depends on the approach chosen. [[K7 s. 1929]] For complete anaesthesia of the skin of the medial leg and the capsule of the ankle joint, a <a href="#/dersler/klinik/23e">saphenous block</a> may be needed. [[K7 s. 1932]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-parasakral"><h2>Parasacral block: the whole sacral plexus</h2>
<p class="intro">The parasacral approach blocks the sacral plexus (L4–S4); it is the only peripheral block that reliably anaesthetises all terminal branches, including the posterior femoral cutaneous nerve. [[K7 s. 1929]]</p>
${kl23fResim('yan','Find the operative side','The patient is placed in the lateral position with the side to be operated on uppermost. [[K7 s. 1929]]')}
<ol class="iskelet"><li><b>Surface landmarks.</b> Identify the vertical line joining the posterior superior iliac spine and the ischial tuberosity. [[K7 s. 1929–1930]]</li>
<li><b>Entry.</b> A long stimulating needle is inserted on this line 6 cm inferior to the posterior superior iliac spine. [[K7 s. 1930]] The needle is directed in the parasagittal plane, perpendicular to the body axis. [[K7 s. 1930]]</li>
<li><b>Endpoint.</b> Advance until a motor response is obtained in the leg or foot; this response is usually seen at a depth of about 7 cm. [[K7 s. 1930]]</li></ol>
${kl23fSekil('parasakral','Surface line, entry point 6 cm below the PSIS and needle depth of ≈7 cm','Move from the line between the PSIS and the ischial tuberosity to the entry point and the needle depth. [[K7 s. 1929–1930]]')}
<details class="kl23f-okuma"><summary>Which two separate measurements do six and seven centimetres describe?</summary><p>The first measurement is made on the skin, from the posterior superior iliac spine towards the ischial tuberosity, and determines the entry point. [[K7 s. 1929–1930]] The second is the approximate needle depth at which a response in the leg or foot is usually obtained. [[K7 s. 1930]]</p></details>
<p class="note"><b>Safety.</b> Because of the possibility of injury to pelvic organs, particular care is needed as the needle is advanced. [[K7 s. 1930]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-subgluteal"><h2>Subgluteal block: find both bones in the same view</h2>
<p class="intro">The subgluteal approach can be used when coverage of the posterior knee and the posterior femoral cutaneous nerve is wanted; the cutaneous nerve is not blocked as often as with a parasacral block. [[K7 s. 1930]]</p>
${kl23fSekil('sims','Bony landmarks and curvilinear probe in the Sims position','The probe is placed between the greater trochanter and the ischial tuberosity. [[K7 s. 1930–1931]]')}
${kl23fYol('subgluteal','From the ultrasound window to the injection')}
<p>The entry point is just distal to the classic Labat approach performed with a nerve stimulator. [[K7 s. 1930]] At the Labat level the block is very deep; the sciatic nerve is closer to the pelvic organs and is hard to visualise with ultrasound. [[K7 s. 1930]]</p>
<p>Example procedures are surgical fixation of a tibial plateau fracture, knee arthroplasty and below-knee amputation. [[K7 s. 1930]] In obese patients, or when anatomical relationships are altered after amputation, nerve stimulation can help identify the nerve during ultrasound guidance. [[K7 s. 1932]]</p>
<p>In the subgluteal view, besides the sciatic nerve, the posterior femoral cutaneous nerve and the inferior gluteal artery and vein are identified. [[K7 s. 1931]] If walking with crutches is intended while the local anaesthetic is still active, a popliteal approach, which affects the hamstrings less, may be considered. [[K7 s. 1930]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-popliteal"><h2>Popliteal block: identify the vessels and nerve and assess local anaesthetic spread</h2>
<p class="intro">A popliteal block covers the foot and ankle while largely preserving hamstring function; being able to lift the foot by flexing the knee makes walking easier. [[K7 s. 1932]]</p>
${kl23fResim('prob','Probe orientation at the apex of the fossa','In the prone patient, the apex of the popliteal fossa is found and a high-frequency linear probe is placed transversely. [[K7 s. 1933]]')}
<ul><li><b>Borders.</b> The upper fossa is bounded laterally by the biceps femoris tendon and medially by the semitendinosus and semimembranosus tendons. [[K7 s. 1932]] The sciatic nerve divides into two branches within the fossa or just proximal to it. [[K7 s. 1932–1933]]</li>
<li><b>Medial to lateral.</b> Proximal to the knee flexion crease, the popliteal artery lies just lateral to the semitendinosus tendon and the vein lies lateral to the artery. [[K7 s. 1932]] The tibial and common peroneal nerves lie just superficial and lateral to the vein, medial to the biceps tendon, 2–6 cm deep to the skin. [[K7 s. 1932]]</li>
<li><b>Distal course.</b> The tibial nerve passes deep behind gastrocnemius. [[K7 s. 1932]] The common peroneal nerve leaves the fossa between the head and the neck of the fibula and reaches the leg. [[K7 s. 1932]]</li></ul>
<p>In the transverse view the femur, biceps femoris, popliteal vessels and the sciatic nerve or its branches are identified. [[K7 s. 1933]] The nerve is often adjacent to the medial edge of biceps femoris. [[K7 s. 1933]] Because of the proximity of the vessels, the main specific risk in this region is vascular puncture. [[K7 s. 1932]]</p>
<details class="kl23f-okuma"><summary>What does it mean to see two separate nerves in the transverse view?</summary><p>The view may pass distal to the level where the sciatic nerve divides into its tibial and common peroneal branches. [[K7 s. 1932–1933]] To recognise the nerves, check the superficial and lateral side of the vein, then the medial edge of biceps femoris. [[K7 s. 1932–1933]]</p></details>
${kl23fYol('popliteal','Compare the injection targets')}
<p class="viz-foot">The view is schematic. Read the coloured area in relation to the nerve and the paraneural sheath. [[K7 s. 1935]]</p>
<p>A lateral or supine position can also be used; in the supine patient the leg is raised on several pillows. [[K7 s. 1935]] With either alternative the procedure is technically more difficult than in the prone position. [[K7 s. 1935]]</p><p>The needle enters lateral to the probe and passes through biceps femoris; the tip is tracked in the ultrasound plane as it approaches the nerve from either its deep or its superficial side. [[K7 s. 1935]] In a continuous popliteal block the subparaneural technique has no added benefit beyond that described for a single injection. [[K7 s. 1935]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23f-bilek"><h2>The ankle: five nerves, shared entry routes</h2>
<p class="intro">For foot surgery, an ankle block is a quick, low-risk anaesthetic option that requires little equipment. [[K7 s. 1936]]</p>
${kl23fResim('ayak','Surface landmarks on the dorsum of the foot','Find the front of the medial malleolus and the first dorsal web space. [[K7 s. 1936]]')}
<div class="kl23f-sinirler">
<article><h3>Saphenous</h3><p>It is the terminal branch of the femoral nerve and, of the five nerves carrying sensation of the foot, the only one not derived from the sciatic nerve. [[K7 s. 1936]] The most consistent surface landmark is just in front of the medial malleolus; the nerve supplies sensation to the skin of the anteromedial foot. [[K7 s. 1936]]</p></article>
<article><h3>Deep peroneal</h3><p>It separates from the common peroneal nerve and runs in the anterior compartment of the leg. [[K7 s. 1936]] It enters the ankle between the two long extensor tendons, just lateral to the dorsalis pedis artery. [[K7 s. 1936]] It innervates the toe extensors and carries sensation of the first dorsal web space. [[K7 s. 1936]]</p></article>
<article><h3>Superficial peroneal</h3><p>This branch of the common peroneal nerve runs in the lateral compartment and gives motor branches to the muscles that evert the foot. [[K7 s. 1936]] At the ankle it lies superficial to extensor digitorum longus and the extensor retinaculum; it carries sensation of the dorsum of the foot and toes except the first web space. [[K7 s. 1936]]</p></article>
<article><h3>Tibial</h3><p>It runs on the deep surface of soleus, enters the foot behind the medial malleolus and divides into the calcaneal, lateral plantar and medial plantar branches. [[K7 s. 1936]] At the level of the medial malleolus it lies behind the posterior tibial artery; it carries sensation of the heel, the medial sole, part of the lateral sole and the tips of the toes. [[K7 s. 1936]]</p></article>
<article><h3>Sural</h3><p>It is a branch of the tibial nerve; it enters the foot between the Achilles tendon and the lateral malleolus and carries sensation of the lateral foot. [[K7 s. 1936]] The surface landmark is the back of the lateral malleolus. [[K7 s. 1939]]</p></article></div>
${kl23fYol('bilek','Ankle cross-section: choose the nerve, follow the entry route')}
<p><a href="#/dersler/anatomi/04f">Anatomy of the popliteal fossa and the nerves of the foot</a></p><p>To anaesthetise the whole foot, all five nerves must be blocked; the surgical field of most procedures is more limited. [[K7 s. 1938]] Redirecting the needle from the common anterior entry point reduces the number of skin punctures. [[K7 s. 1938–1939]]</p>
<details class="kl23f-okuma"><summary>How does the same bony landmark lead to two different nerves?</summary><p>Infiltration directed in front of the medial malleolus targets the saphenous nerve. [[K7 s. 1936–1939]] Behind the medial malleolus, the guiding landmark is the arterial pulse; for the tibial nerve the drug is deposited deep to the flexor retinaculum. [[K7 s. 1939]]</p></details>
<p><b>Patient comfort.</b> Because five separate injections can be uncomfortable, adequate sedation and analgesia before the procedure are particularly important. [[K7 s. 1936]] <b>Ischaemia.</b> Excessive injection volumes and vasoconstrictors such as adrenaline (epinephrine) are avoided. [[K7 s. 1936]]</p>
<p><b>Limits.</b> Unlike a sciatic block, an ankle block does not provide analgesia for below-knee tourniquet pain and does not allow placement of a perineural catheter. [[K7 s. 1938–1939]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-peng"><h2>PENG: analgesia of the anterior hip capsule</h2>
<p class="intro">Providing analgesia while preserving motor function in hip fracture, arthroplasty or arthroscopy is a possible use of the PENG block. [[K7 s. 1940]]</p>
${kl23fSekil('pengprob','Surface landmarks and probe position for the PENG block','Schematic patient position: the anterior hip capsule is targeted; the book gives no surface landmark. [[K7 s. 1939]]')}
${kl23fYol('peng','Anatomical target and level of evidence')}
<p>When the book was published, the technique had only recently been described. The authors considered hip analgesia without motor block a possibility that needed clinical investigation. [[K7 s. 1939–1940]]</p>
<p class="note plain"><b>Atlas note.</b> The book mentions only case-series evidence; today there are randomised studies of the PENG block in hip fracture and arthroplasty. Because quadriceps weakness has been reported with high volumes, motor sparing is not certain.</p></section>
<section class="wrap blk ders-sec" id="kl23f-p1"><h2>Part I · Multiple true/false</h2><p>Assess each statement independently.</p>
<div data-viz="mtf" data-q="kl23f-1"></div><div data-viz="mtf" data-q="kl23f-2"></div><div data-viz="mtf" data-q="kl23f-3"></div></section>
<section class="wrap blk ders-sec" id="kl23f-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>You are planning anaesthesia for ankle surgery. The patient is to walk with crutches while the block is still active. Which level do you choose? How would you assess coverage of the medial area and determine whether the spread is adequate for surgical anaesthesia?</p></div>
<ol class="iskelet"><li>I choose the popliteal approach; because most hamstring function is preserved, the foot can be lifted by flexing the knee. [[K7 s. 1930–1932]]</li>
<li>For complete anaesthesia of the skin of the medial leg and the capsule of the ankle joint, I add a saphenous or femoral block. [[K7 s. 1932]]</li>
<li>With the patient prone, I obtain a transverse view at the apex of the fossa with a linear probe and distinguish the femur, biceps femoris, vessels and nerve. [[K7 s. 1933]]</li>
<li>I advance the needle in plane from the lateral side, redirecting the tip if necessary to confirm that the local anaesthetic surrounds the nerve. [[K7 s. 1935]]</li>
<li>I bear in mind the risk of vascular puncture. [[K7 s. 1932]] With subparaneural injection I avoid injecting into the fascicle. [[K7 s. 1935]]</li></ol>
<p class="note"><b>Draw / Explain.</b> Draw the relative positions of the artery, vein, two nerves and biceps tendon in the upper popliteal fossa; explain how the needle approaches from the lateral side. [[K7 s. 1932–1935]]</p>
<p><b>Possible follow-up questions.</b> What pattern of spread would you aim for if only analgesia were required? What is the limit of an ankle block if a below-knee tourniquet will be used? What does the 2022 edition suggest about preservation of motor function with a PENG block?</p></section>
<section class="wrap blk ders-sec" id="kl23f-ozet"><h2>Summary</h2>
<ul class="ozet"><li>To reliably cover the skin of the posterior thigh, think of the sacral plexus level. [[K7 s. 1929]]</li><li>In the subgluteal view, look for the triangular sciatic nerve between the two bones, under the gluteal fascia. [[K7 s. 1930]]</li><li>In a popliteal block, watch for circumferential spread for surgical anaesthesia. [[K7 s. 1935]]</li><li>At the ankle, choose the nerves according to the surgical field; anaesthetising the whole foot requires blocking all five nerves. [[K7 s. 1938]]</li><li>PENG targets the articular branches of the anterior capsule; motor sparing was a possibility under investigation when the book was published. [[K7 s. 1939–1940]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23f"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/23e">← Obturator nerve, adductor canal and saphenous nerve blocks</a><a href="#/dersler/klinik/23g">Next: Cervical plexus and thoracic wall blocks (intercostal, paravertebral, ESP, PECS, SAP) →</a></nav></section>`
};
