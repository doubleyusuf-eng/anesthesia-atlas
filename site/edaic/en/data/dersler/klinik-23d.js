VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23d-1'] = {
  no: 1, kok: 'Plexuses and femoral block', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1907–1909]]',
  onermeler: [
    {t:'T12 always contributes to the lumbar plexus.', d:false, n:'The T12 contribution is variable. [[K7 s. 1907]]'},
    {t:'The posterior femoral cutaneous nerve carries sensation from the back of the thigh.', d:true, n:'Arising from S1–S3, this nerve accompanies the sciatic nerve around the piriformis. [[K7 s. 1908]]'},
    {t:'The saphenous nerve is the most lateral branch of the femoral nerve.', d:false, n:'The saphenous nerve is the most medial branch. [[K7 s. 1909]]'},
    {t:'A femoral block alone provides surgical anaesthesia for most procedures.', d:false, n:'Alone, it is rarely adequate for surgical anaesthesia. [[K7 s. 1909]]'},
    {t:'If the patient tries to bear weight while a femoral block is working, the knee may give way.', d:true, n:'The only motor nerve to the quadriceps is blocked. [[K7 s. 1909]]'}
  ]
};
VERI.sorular['kl23d-2'] = {
  no: 2, kok:'From the ultrasound view to the block plane', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1911–1916]]',
  onermeler:[
    {t:'Brightness deep to the femoral artery may be an artefact.', d:true, n:'Ultrasound waves passing through fluid can create increased brightness behind the artery. [[K7 s. 1911–1912]]'},
    {t:'A catheter superficial to the femoral nerve produces less motor block than one deep to it.', d:true, n:'With superficial placement, analgesia is preserved while motor block is reduced. [[K7 s. 1913]]'},
    {t:'The obturator nerve is usually blocked with an infrainguinal fascia iliaca block.', d:false, n:'Involvement of the obturator nerve with this approach is very rare. [[K7 s. 1914–1915]]'},
    {t:'The suprainguinal approach may be more likely to reach the articular branches of the hip.', d:true, n:'The nerves are targeted more proximally. [[K7 s. 1915]]'},
    {t:'In a suprainguinal injection, spread of fluid between the iliacus and the fascia iliaca is observed.', d:true, n:'The spread sought on ultrasound lies between these two structures. [[K7 s. 1916]]'}
  ]
};
VERI.sorular['kl23d-3'] = {
  no:3, kok:'Harvesting a graft from the lateral thigh', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1916–1918]]',
  onermeler:[
    {t:'Blocking the lateral femoral cutaneous nerve abolishes knee extension.', d:false, n:'This nerve carries only sensory fibres. [[K7 s. 1916]]'},
    {t:'The border of the sensory block can be marked before the graft is harvested.', d:true, n:'The surgeon can take the split-thickness skin graft from the marked area. [[K7 s. 1916]]'},
    {t:'In the short axis, the nerve is sought between the sartorius and the tensor fasciae latae.', d:true, n:'The target lies between the posterior edge of the sartorius and the anterior edge of the tensor fasciae latae. [[K7 s. 1917]]'},
    {t:'The needle enters from the medial side of the linear probe.', d:false, n:'A short 22 G needle is advanced from the lateral side of the probe. [[K7 s. 1917]]'},
    {t:'Spread of 5–10 mL of local anaesthetic in the target plane is observed.', d:true, n:'This volume is injected between the muscles under ultrasound guidance. [[K7 s. 1917]]'}
  ]
};

const KL23D_DALLAR = {
  kok: [
    ['Femoral','L2–L4','Femoral nerve','Hip flexion and knee extension','The femoral nerve supplies the main hip flexors and knee extensors and carries much of the sensory input from the hip and thigh. [[K7 s. 1909]]'],
    ['Lateral cutaneous','L2–L3','Lateral femoral cutaneous nerve','Sensation of the lateral thigh skin','This branch of the lumbar plexus carries only sensory fibres. [[K7 s. 1916]]'],
    ['Obturator','L2–L4','Obturator nerve','Branch of the lumbar plexus descending into the thigh','The obturator nerve is one of the three main branches of the lumbar plexus to the lower limb. [[K7 s. 1907–1908]]'],
    ['Sacral','L4–L5 and S1–S4','Tibial and peroneal parts of the sciatic nerve','Posterior thigh and most of the leg and foot','The posterior femoral cutaneous nerve, arising from S1–S3, supplies the skin of the back of the thigh. [[K7 s. 1908]]']
  ],
  duzlem: [
    ['Infrainguinal','Below the inguinal ligament','30–50 mL under the fascia','Femoral + lateral femoral cutaneous','The two nerves run in the same plane between the fascia iliaca and the muscles. [[K7 s. 1914]] Local anaesthetic injected between them usually blocks both. [[K7 s. 1914]]'],
    ['Suprainguinal','Above the inguinal ligament','50–60 mL under the fascia','Possible spread to the articular branches of the hip','Moving the target cranially aims to keep the fluid within the pelvis. [[K7 s. 1915]] Here the femoral, lateral femoral cutaneous and obturator nerves, which come close together, can be blocked more reliably. [[K7 s. 1915]]']
  ],
  tani: [
    ['Behind the artery','Deep to the artery','Bright area','Possible acoustic artefact','First assess how the brightness relates to the vessel. [[K7 s. 1911–1912]] When ultrasound passes easily through the fluid-filled artery, the tissues behind it can look bright, and an inexperienced operator in particular may mistake this area for the nerve. [[K7 s. 1911–1912]]'],
    ['Lateral to the artery','On the lateral side of the artery','Honeycomb structure under the fascia','Consistent with the femoral nerve','Read the image from the artery towards the lateral side and examine the internal texture of the spindle-shaped structure beneath the fascia iliaca. [[K7 s. 1911]] With an in-plane approach, the needle tip is seen just lateral to this structure. [[K7 s. 1913]]'],
    ['Injection','Needle lateral to the nerve','Hypoechoic fluid','Spread around the nerve beneath the fascia','Once the needle tip has been located, watch the distribution of fluid during injection. [[K7 s. 1913]] The appearance sought in a femoral block is spread of local anaesthetic around the nerve from deep to the fascia iliaca. [[K7 s. 1913]]']
  ],
  greft: [
    ['Anterior thigh','Graft site: anterior thigh','Femoral nerve','Quadriceps motor block','If the graft is to be taken from the anterior thigh, a femoral block is among the options. [[K7 s. 1909]] The affected leg must not bear weight until the block has worn off. [[K7 s. 1909]]'],
    ['Lateral thigh','Graft site: lateral thigh','Lateral femoral cutaneous nerve','Mark the sensory area','Used alone, this block can provide limited anaesthesia of the lateral thigh. It can also supplement a femoral block. [[K7 s. 1916]] Few vital structures lie nearby and complications are extremely rare. [[K7 s. 1916]]']
  ]
};
const KL23D_NOKTA = {
  kesit: [
    [100,170,'Sartorius','With an in-plane approach, the needle passes through sartorius into the plane deep to the fascia iliaca. [[K7 s. 1913]]'],
    [330,141,'Fascia iliaca','When looking for the femoral nerve, look under this fascia, lateral to the artery. [[K7 s. 1911]]'],
    [261,190,'Needle tip','The needle enters at the lateral edge of the probe and is advanced parallel to it; its tip is seen just lateral to the nerve. [[K7 s. 1913]]'],
    [383,181,'Femoral nerve','In the short axis, the spindle shape and honeycomb-like internal texture help identify the nerve. [[K7 s. 1911]]'],
    [574,179,'Femoral artery','The artefactual brightness seen deep to the artery can be confused with the nerve. [[K7 s. 1911–1912]]'],
    [735,182,'Femoral vein','A high-frequency linear probe images the artery and vein in cross-section at the inguinal crease. [[K7 s. 1911]]']
  ],
  pozisyon:[
    [300,130,'ASIS','The anterior superior iliac spine is the initial surface landmark for locating the lateral femoral cutaneous nerve as it passes nearby. [[K7 s. 1916–1917]]'],
    [445,295,'Inguinal crease / ligament line','The probe is placed transversely just distal to this line. [[K7 s. 1917]]'],
    [445,455,'Sartorius bulge','The nerve is sought between the posterior edge of the sartorius and the anterior edge of the tensor fasciae latae. [[K7 s. 1917]]'],
    [370,392,'Linear probe','With the patient supine, the sartorius is found with the probe just distal to the inguinal ligament. [[K7 s. 1917]]'],
    [295,362,'Short 22 G needle (lateral to the probe)','The short 22 G needle enters from the lateral side and delivers 5–10 mL of local anaesthetic into the plane between the two muscles. [[K7 s. 1917]]'],
    [288,515,'Lateral thigh (graft donor site)','Because it gives a purely sensory block, it is chosen for analgesia of a split-thickness skin graft donor site; the extent of the sensory block is marked beforehand. [[K7 s. 1916]]']
  ]
};
const KL23D_GIRIS = {
  kesit:'In the schematic cross-section with the lateral side on the left, find the nerve by its relationship to the artery and the overlying fascia. [[K7 s. 1911–1913]]',
  pozisyon:'For the lateral femoral cutaneous block, examine the surface relationship between the probe and the needle lateral to it. [[K7 s. 1917]]',
  papyon:'Find the two muscles that meet at the inguinal ligament and the plane into which the local anaesthetic will spread. [[K7 s. 1916]]'
};

const KL23D_GIRISIM = [
 ['Hip',[
  ['Open reduction and internal fixation (ORIF) of the acetabulum','A suprainguinal fascia iliaca or femoral block may be considered. [[K7 s. 1909]] Give particular consideration to neuraxial anaesthesia. [[K7 s. 1909]]'],
  ['Hip arthroplasty, hip fracture or ORIF','When choosing between a suprainguinal fascia iliaca block, an infrainguinal fascia iliaca block and a femoral block, pay particular attention to the risk of falls. [[K7 s. 1909]]'],
  ['Hip arthroscopy','With a suprainguinal fascia iliaca block, the possibility of falls is taken into account. [[K7 s. 1909]] Another option is a pericapsular nerve group block. [[K7 s. 1909]]']]],
 ['Thigh',[
  ['ORIF of the femoral shaft','A femoral nerve or fascia iliaca block may be chosen. [[K7 s. 1909]] For the fascia iliaca, both inguinal approaches are among the options. [[K7 s. 1909]]'],
  ['ORIF of the distal femur','A subgluteal sciatic block can be added to a femoral or infrainguinal fascia iliaca block if necessary. [[K7 s. 1909]]'],
  ['Skin graft from the thigh','A femoral block can be chosen for the anterior surface and a lateral femoral cutaneous block for the lateral surface. [[K7 s. 1909]] An infrainguinal fascia iliaca block is also an option. [[K7 s. 1909]]'],
  ['Above-knee amputation','Femoral and subgluteal sciatic blocks are used together. [[K7 s. 1909]] Give particular consideration to a continuous block. [[K7 s. 1909]]']]],
 ['Knee',[
  ['Knee arthroplasty','An adductor canal block can be chosen. [[K7 s. 1909]] For surgical anaesthesia, a lumbar plexus block and a subgluteal sciatic block can be used together. [[K7 s. 1909]]'],
  ['Knee arthroscopy','An adductor canal block is among the options. [[K7 s. 1910]]'],
  ['ORIF of the patella or tendon repair','A femoral block can be chosen on the assumption that a brace immobilising the knee will be used. [[K7 s. 1910]]'],
  ['Anterior cruciate ligament reconstruction','An adductor canal block can be used. [[K7 s. 1910]] If a hamstring autograft is planned, adding a subgluteal sciatic block is considered. [[K7 s. 1910]]'],
  ['ORIF of the tibial plateau','Consider a subgluteal sciatic block for lateral fixation hardware and a femoral block for medial hardware. [[K7 s. 1910]] The risk of compartment syndrome should always be discussed with the surgeon. [[K7 s. 1910]] If concern is high, the block can be left until the first postoperative day. [[K7 s. 1910]]']]],
 ['Leg',[
  ['ORIF of the tibial shaft or intramedullary nailing','A sciatic block can be chosen. [[K7 s. 1910]] For antegrade nailing through the knee, an adductor canal block can be added. [[K7 s. 1910]] If concern about compartment syndrome is high, the block can be considered on the first postoperative day. [[K7 s. 1910]]'],
  ['Below-knee amputation','An adductor canal or femoral nerve block can be given together with a sciatic block. [[K7 s. 1910]]']]],
 ['Ankle and foot',[
  ['Ankle arthroplasty, fusion or ORIF','A sciatic block is combined with a saphenous nerve block under the sartorius. [[K7 s. 1910]]'],
  ['Metatarsal ORIF','A sciatic block is chosen and a distal saphenous block is added for the first metatarsal. [[K7 s. 1910]]'],
  ['Hallux valgus correction or transmetatarsal amputation','For both procedures, a sciatic and a distal saphenous block can be used together. [[K7 s. 1910]]'],
  ['Toe amputation','An ankle block can be used. [[K7 s. 1910]]']]]
];
KL23D_NOKTA.papyon = [
  [170,132,'Internal oblique muscle','On the cranial side, the internal oblique muscle meets the sartorius at the inguinal ligament. [[K7 s. 1916]]'],
  [808,164,'Sartorius','The sartorius on the caudal side and the internal oblique together form the bow-tie appearance. [[K7 s. 1916]]'],
  [663,189,'Fascia iliaca','On ultrasound, the bright line at the superficial border of the iliacus is the fascia iliaca. [[K7 s. 1916]]'],
  [299,195,'Spread of local anaesthetic','The fluid opens the plane between the fascia iliaca and the iliacus. [[K7 s. 1916]]'],
  [536,251,'Iliacus','The iliacus muscle forms the deep border of the spread. [[K7 s. 1916]]']
];
KL23D_NOKTA.fasya_prob = [
  [268,175,'ASIS','The anterior superior iliac spine defines the lateral limit of suprainguinal probe placement. [[K7 s. 1915–1916]]'],
  [315,268,'Inguinal crease','For the infrainguinal approach, the probe is placed below the crease. For the suprainguinal approach, it is placed over the ligament, perpendicular to the crease. [[K7 s. 1914–1916]]'],
  [510,415,'Infrainguinal probe (transverse)','Identify the femoral vessels and fascia iliaca as for a femoral block, with the probe transverse below the ligament. Insert the needle lateral to the probe, pierce the fascia at the level of the lateral third of the ligament and inject 30–50 mL. [[K7 s. 1914]]'],
  [395,315,'Suprainguinal probe (parasagittal)','Place the probe just medial to the ASIS in a slightly oblique parasagittal orientation, roughly perpendicular to the ligament, and inject 50–60 mL. [[K7 s. 1915–1916]]'],
  [590,315,'Femoral pulse area (medially)','Identify the femoral vessels on the medial side, then ensure that the injectate spreads beneath the fascia iliaca. [[K7 s. 1914]]']
];
const KL23D_NAV = [['pleksus','Plexuses'],['secim','Choosing a block'],['femoral','Femoral block'],['fasya','Fascia iliaca'],['lateral','Lateral thigh'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
function kl23dSekil(ad, baslik, ayak) {
  const metinler = KL23D_DALLAR[ad] ? KL23D_DALLAR[ad].map(d => '<b>'+d.slice(1,4).join(' → ')+'</b> '+d[4]) : KL23D_NOKTA[ad].map(n => '<b>'+n[2]+'</b> '+n[3]);
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl23d_${ad}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${ayak ? `<p class="viz-foot">${ayak}</p>` : ''}</div>`;
}
SAYFALAR['dersler/klinik/23d'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 23 · Lesson 23d',
  baslik:'Lumbar plexus, femoral, fascia iliaca and lateral femoral cutaneous nerve blocks',
  lede:'Do hip analgesia and skin graft harvest from the lateral thigh require the same target? Which tissue relationship on ultrasound shows the correct plane?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL23D_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl23d-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23d-pleksus"><h2>From root to sensory area</h2>
<p class="intro">The lumbosacral plexus provides the innervation of the lower limb. [[K7 s. 1907–1908]] The lumbar plexus within the psoas is formed from the anterior rami of L1–L4 and sometimes also receives fibres from T12. [[K7 s. 1907]]</p>
${kl23dSekil('kok','Lumbosacral plexus: from root to muscle and skin','Schematic anterior view; a dashed line indicates the variable contribution from T12. [[K7 s. 1907–1908]]')}
<p>The three main branches of the lumbar plexus that descend into the proximal thigh together contribute to movement and sensation of the anterior thigh, and to sensation of the medial leg. [[K7 s. 1907–1908]] Around the piriformis, the posterior femoral cutaneous nerve runs together with the sciatic nerve. [[K7 s. 1908]]</p>
<p>Related anatomy lessons · <a href="#/dersler/anatomi/04d">Lumbar plexus</a> · <a href="#/dersler/anatomi/04e">Sacral plexus and sciatic nerve</a></p></section>

<section class="wrap blk ders-sec" id="kl23d-secim"><h2>Which block is chosen for which procedure?</h2>
<p class="intro">The choice of nerve depends on which surface of the thigh the graft is taken from. [[K7 s. 1909]]</p>
${kl23dSekil('greft','Donor area, sensory area and motor block in a thigh cross-section','Sensory areas are schematic. [[K7 s. 1908–1909]] [[K7 s. 1916]] [[K7 s. 1918]]')}
<p>Select a surgical region to see the procedures listed for it.</p>
${KL23D_GIRISIM.map(([bolge,satir])=>`<details class="kl23d-kart"><summary>${bolge}</summary><dl>${satir.map(([islem,blok])=>`<dt>${islem}</dt><dd>${blok}</dd>`).join('')}</dl></details>`).join('')}
</section>

<section class="wrap blk ders-sec" id="kl23d-femoral"><h2>Where do you look for the femoral nerve relative to the artery?</h2>
<p class="intro">At the inguinal crease, look lateral to the artery, under the fascia iliaca. [[K7 s. 1911]] The bright area behind the artery may be mistaken for the nerve. [[K7 s. 1911–1912]]</p>
${kl23dSekil('kesit','Find the needle tip and the femoral nerve in the transverse section','Lateral on the left, superficial at the top. [[K7 s. 1911–1913]]')}
<h3>Nerve or acoustic artefact?</h3>
${kl23dSekil('tani','Nerve, artefact and spread on the ultrasound image','Schematic B-mode image; the needle advances in-plane from the lateral edge of the probe. [[K7 s. 1911–1913]]')}
<ul><li><b>Area of analgesia.</b> A femoral block alone is rarely sufficient for surgical anaesthesia, but it is often used for analgesia after hip, thigh, knee and ankle surgery. [[K7 s. 1909]] The contribution to the ankle joint comes from the saphenous nerve, the most medial branch, which carries sensation from most of the skin of the medial leg. [[K7 s. 1909]]</li>
<li><b>Patient selection.</b> The complication rate is relatively low and contraindications are few. [[K7 s. 1909]] Infection at the entry site, a previously placed vascular graft and regional lymphadenopathy are carefully assessed. [[K7 s. 1909]]</li>
<li><b>Weight bearing.</b> The femoral nerve is the only motor supply of the quadriceps. [[K7 s. 1909]] The patient and the care team must know that the leg cannot bear weight until the block has worn off, and that the knee will give way if this is tried. [[K7 s. 1909]]</li>
<li><b>Continuous block.</b> When the catheter is placed superficial to the nerve, less motor block is obtained without loss of analgesia, compared with placement deep to the nerve. [[K7 s. 1913]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23d-fasya"><h2>Spread beneath the fascia iliaca</h2>
<p class="intro">For analgesia of the hip, thigh and knee, a high volume of local anaesthetic is injected beneath the fascia iliaca and spreads to the terminal branches of the lumbar plexus. [[K7 s. 1913]]</p>
${kl23dSekil('duzlem','Probe position and subfascial spread in the two approaches','Right hemipelvis, anterior view; lateral on the left. ASIS is the anterior superior iliac spine. [[K7 s. 1913–1916]]')}
${kl23dSekil('fasya_prob','Infrainguinal and suprainguinal probe orientations','The infrainguinal probe lies transversely. The suprainguinal probe lies in a parasagittal plane perpendicular to the ligament. [[K7 s. 1913–1916]]')}
<p>In the older blind technique, two separate losses of resistance were felt as the needle passed first through the fascia lata and then the fascia iliaca. [[K7 s. 1913]] Although this technique gives relatively reliable anaesthesia, ultrasound-guided blocks are preferred today. [[K7 s. 1913]]</p>
<h3>Infrainguinal approach</h3>
<ol><li>In this approach, which resembles the surface-landmark technique, first identify the femoral vessels and the fascia iliaca, as in a femoral block. [[K7 s. 1914]]</li>
<li>Follow the fascia laterally until the sartorius comes into view. [[K7 s. 1914]] Enter from the lateral side of the probe and cross the fascia at the point corresponding to roughly the lateral third of the inguinal ligament. [[K7 s. 1914]]</li>
<li>Watch 30–50 mL of local anaesthetic spread beneath the fascia. [[K7 s. 1914]] Despite the historical name “three-in-one”, blocking the obturator nerve with this technique is extremely rare. [[K7 s. 1914–1915]]</li></ol>
<h3>Suprainguinal approach</h3>
${kl23dSekil('papyon','Bow-tie appearance and cranial spread','DCIA deep circumflex iliac artery, LA local anaesthetic; positions of artery and bone are schematic. [[K7 s. 1915–1916]]')}
<ol><li>Place the linear probe just medial to the anterior superior iliac spine, over the ligament. [[K7 s. 1915–1916]] The probe should be in a slightly oblique parasagittal position, roughly perpendicular to the ligament. [[K7 s. 1915–1916]]</li>
<li>After identifying the bow-tie, enter at the level of the ligament or just caudal to it and pierce the fascia iliaca. [[K7 s. 1916]]</li>
<li>Watch 50–60 mL of local anaesthetic spread between the fascia and the iliacus. [[K7 s. 1916]] A more proximal block may also increase the likelihood of involving the articular branches of the hip. [[K7 s. 1915]]</li></ol>
<p>In the book’s ultrasound image, the deep circumflex iliac artery and the anterior inferior iliac spine deep to the iliacus are also labelled. [[K7 s. 1916]]</p></section>

<section class="wrap blk ders-sec" id="kl23d-lateral"><h2>When only sensation of the lateral thigh is targeted</h2>
<p class="intro">The lateral femoral cutaneous nerve carries no motor fibres and is a suitable target for analgesia of the lateral thigh from which a split-thickness skin graft is to be taken. [[K7 s. 1916]]</p>
${kl23dSekil('pozisyon','Probe, lateral needle entry and short-axis view','The nerve lies in the gap between the two muscles; the needle enters from the lateral side. [[K7 s. 1916–1917]]')}
<p>The nerve emerges laterally from the psoas, runs anterolaterally along the iliacus, and passes beneath and medial to the anterior superior iliac spine to reach the skin of the lateral thigh. [[K7 s. 1916]]</p>
<ol><li>With the patient supine, image the sartorius just distal to the inguinal ligament. [[K7 s. 1917]]</li>
<li>In the short axis, find the nerve between the posterior edge of the sartorius and the anterior edge of the tensor fasciae latae. [[K7 s. 1917]]</li>
<li>Advance a short 22 G needle from the lateral side of the probe into this space and watch 5–10 mL of local anaesthetic spread there. [[K7 s. 1917]]</li>
<li>Before surgery, mark the border of the sensory block so that the surgeon can harvest the graft from this area. [[K7 s. 1916]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl23d-p1"><h2>Part I · Multiple true–false</h2>
${[1,2,3].map(i=>`<div class="viz"><div data-viz="mtf" data-q="kl23d-${i}"></div></div>`).join('')}</section>
<section class="wrap blk ders-sec" id="kl23d-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>If a split-thickness skin graft is to be taken from the lateral thigh, how would you anaesthetise the donor area and show it to the surgeon? [[K7 s. 1916]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I choose the lateral femoral cutaneous nerve because it carries the sensation of the lateral thigh and has no motor component. [[K7 s. 1916]]</li>
<li>I position the patient supine and find the sartorius with a linear probe distal to the inguinal ligament. [[K7 s. 1917]]</li>
<li>I view the nerve in the short axis between the sartorius and the tensor fasciae latae and enter from the lateral side with a short 22 G needle. [[K7 s. 1917]]</li>
<li>I watch the spread of 5–10 mL of local anaesthetic between the muscles. [[K7 s. 1917]] Before surgery I mark the area of skin that has been blocked. [[K7 s. 1916]]</li></ol>
<p class="note"><b>Draw/Explain.</b> Draw the posterior edge of the sartorius and the anterior edge of the tensor fasciae latae, and show the plane the needle reaches from the lateral side. [[K7 s. 1917]]</p>
<p><b>Follow-up questions.</b> If the donor site moves anteriorly, which block would you consider? [[K7 s. 1909]] What do you tell the patient and the team about weight bearing after a femoral block? [[K7 s. 1909]] Which nerve is often spared with an infrainguinal fascia iliaca block? [[K7 s. 1914–1915]]</p></section>
<section class="wrap blk ders-sec" id="kl23d-ozet"><h2>Summary</h2><ul class="ozet">
<li>In a femoral block, find the nerve lateral to the artery, beneath the fascia iliaca. [[K7 s. 1911]] Avoid weight bearing until the quadriceps block has worn off. [[K7 s. 1909]]</li>
<li>The infrainguinal approach usually involves the femoral and lateral femoral cutaneous nerves. [[K7 s. 1914]] The suprainguinal approach may increase the likelihood of reaching the obturator nerve and the articular branches of the hip. [[K7 s. 1915]]</li>
<li>In a lateral thigh graft, the border of the sensory block shows the surgeon the donor area. [[K7 s. 1916]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/23c">← Upper limb terminal nerve blocks and IVRA (Bier block)</a><a href="#/dersler/klinik/23e">Next: Obturator nerve, adductor canal and saphenous nerve blocks →</a></nav></section>`
};
