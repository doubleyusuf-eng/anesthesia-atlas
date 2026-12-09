VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23e-1'] = {
  no: 1, kok: 'Obturator nerve branches and the area covered by the block', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1918–1919]]',
  onermeler: [
    {t:'The contribution of the obturator nerve to medial thigh sensation is constant.', d:false, n:'Its contribution to skin sensation of the medial thigh varies between individuals. [[K7 s. 1918]]'},
    {t:'The obturator nerve provides motor innervation to the hip adductors.', d:true, n:'Motor innervation of the adductor muscles comes from the obturator nerve. [[K7 s. 1918]]'},
    {t:'The anterior branch lies between adductor brevis and magnus.', d:false, n:'The anterior branch lies between adductor longus and adductor brevis. [[K7 s. 1919]]'},
    {t:'For complete knee anaesthesia, an obturator block is often combined with femoral and sciatic blocks.', d:true, n:'This combination is often used because the obturator nerve sends branches to the knee joint. [[K7 s. 1918]]'},
    {t:'For an obturator block, the linear probe is placed proximal to the inguinal crease.', d:false, n:'The probe lies on the medial thigh, about 1–2 cm distal to the crease. [[K7 s. 1919]]'}
  ]
};
VERI.sorular['kl23e-2'] = {
  no: 2, kok: 'Posterior lumbar plexus block: target and safety', kagit: 'Paper B · Clinical', kaynak:'[[K7 s. 1920–1924]]',
  onermeler: [
    {t:'In the lateral position, the side to be blocked is uppermost.', d:true, n:'In the lateral decubitus position, the target side faces away from the table. [[K7 s. 1921]]'},
    {t:'The needle should advance no more than 3 cm beyond the depth of first contact with the transverse process.', d:true, n:'If the needle is advanced more than 3 cm beyond the depth of first contact, it may exit the psoas anteriorly. [[K7 s. 1924]]'},
    {t:'On ultrasound, the plexus is sought in the anterior part of the psoas.', d:false, n:'The plexus is identified as a hyperechoic area in the posterior part of the muscle. [[K7 s. 1924]]'},
    {t:'Retroperitoneal haematoma is among the complications of this block.', d:true, n:'Structures around the deep target are at risk, and a retroperitoneal haematoma may develop. [[K7 s. 1920]]'},
    {t:'With volumes above 20 mL, the risk of affecting the contralateral limb increases.', d:true, n:'With injections above 20 mL, the risk of bilateral spread increases. [[K7 s. 1924]]'}
  ]
};
VERI.sorular['kl23e-3'] = {
  no:3, kok:'From the adductor canal to the medial malleolus', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1925–1928]]',
  onermeler:[
    {t:'An adductor canal block affects the quadriceps more than a femoral block does.', d:false, n:'An adductor canal block affects the quadriceps less than a femoral block does. [[K7 s. 1925]]'},
    {t:'In the adductor canal, the saphenous nerve lies immediately anterior to the femoral vessels.', d:true, n:'The vessels lie deep to sartorius, and the saphenous nerve is immediately in front of them. [[K7 s. 1926]]'},
    {t:'If the nerve cannot be identified with a subsartorial approach, the relevant fascial plane can be hydrodissected.', d:true, n:'Injecting local anaesthetic between sartorius and vastus medialis provides a reliable block even when the nerve is not visible. [[K7 s. 1927]]'},
    {t:'In the proximal surface landmark technique, the entry point is 2 cm proximal to the tibial tuberosity.', d:false, n:'The entry point is 2 cm distal to the tibial tuberosity. [[K7 s. 1927]]'},
    {t:'For a distal saphenous block at the level of the medial malleolus, 5 mL of local anaesthetic is used.', d:true, n:'5 mL is infiltrated along a line around the medial side of the ankle. [[K7 s. 1928]]'}
  ]
};

const KL23E_OKUMA = {
  dallar: [
    'To find the anterior branch, look in the space between adductor longus and the adductor brevis immediately deep to it. [[K7 s. 1919]]',
    'To find the posterior branch, pass to the other surface of adductor brevis and follow the space between it and adductor magnus. [[K7 s. 1919]]'
  ],
  durus: [
    'For the landmark-based approach, the patient lies on their side. [[K7 s. 1921]]',
    'In the lateral position, the side to be blocked is uppermost. [[K7 s. 1921]]'
  ],
  yuzey: [
    'First palpate the midline and identify the lumbar spinous processes if possible. [[K7 s. 1924]] Draw a line through the spinous processes and a line joining the tops of the two iliac crests. [[K7 s. 1924]] The transverse line between the crests gives approximately the L4 level. [[K7 s. 1924]]',
    'Palpate the posterior superior iliac spine (PSIS) and draw a line from it cranially, parallel to the midline. [[K7 s. 1924]] On the intercristal line, the point where the middle and lateral thirds of the distance between the two sagittal lines meet is the needle entry point. [[K7 s. 1924]]',
    'From the entry point, advance a 10–15 cm insulated needle anteriorly. [[K7 s. 1924]] The desired femoral motor response is quadriceps contraction. [[K7 s. 1924]]',
    'If the needle contacts the transverse process, withdraw it slightly, stay in the parasagittal plane and pass over the caudal edge of the process. [[K7 s. 1924]] To avoid emerging in front of the psoas, do not advance more than 3 cm beyond the depth of first bone contact. [[K7 s. 1924]]'
  ],
  ultrason: [
    'Because the target is deep, place a large curvilinear probe first in the midsagittal plane and find the lumbar spinous processes. [[K7 s. 1924]] Slide the probe towards the operative side to see the trident sign formed by the L2, L3 and L4 transverse processes. [[K7 s. 1924]]',
    'Between the acoustic shadows of the transverse processes, find the striated psoas muscle. [[K7 s. 1924]] The hyperechoic area in the posterior part of the muscle corresponds to the lumbar plexus. [[K7 s. 1924]]',
    'Advance a long needle in plane with the ultrasound beam, between the L3 and L4 transverse processes. [[K7 s. 1924]] 20 mL of local anaesthetic is injected into the plane containing the lumbar plexus roots. [[K7 s. 1924]]'
  ],
  konum: [
    'The patient lies supine with the knee slightly flexed and the leg externally rotated. [[K7 s. 1926]]',
    'Find the midpoint between the anterior superior iliac spine and the upper pole of the patella. [[K7 s. 1926]] At this level, place the high-frequency linear probe transversely on the medial thigh. [[K7 s. 1926]]'
  ],
  yurume: [
    'Without a block, pain limits walking distance on the first day after total knee arthroplasty. [[K7 s. 1925]]',
    'In a patient with a femoral block, muscle weakness limits walking on the first postoperative day. [[K7 s. 1925]]',
    'With a continuous adductor canal catheter, patients can walk further on the first day than both patients with a femoral block and patients with no block. [[K7 s. 1925]]'
  ],
  safen: [
    'Distal to the adductor canal and proximal to the knee, obtain a transverse view with a high-frequency linear probe. [[K7 s. 1927]] Identify the fascial plane between sartorius and vastus medialis, immediately deep to sartorius. [[K7 s. 1927]] Direct the needle from medial to lateral and target the saphenous nerve seen in this plane with 5–10 mL of local anaesthetic. [[K7 s. 1927]]',
    'The nerve is often visible between these two muscles. [[K7 s. 1927]] If it cannot be seen, hydrodissecting the same fascial plane with 5–10 mL of local anaesthetic also gives a reliable saphenous block. [[K7 s. 1927]]',
    'Enter 2 cm distal to the tibial tuberosity with a short block needle. [[K7 s. 1927]] Direct the needle medially and, while advancing it towards the back of the leg, infiltrate 5–10 mL of local anaesthetic. [[K7 s. 1927–1928]]',
    'At the ankle, first find the medial malleolus. [[K7 s. 1928]] Infiltrate 5 mL of local anaesthetic along a line around the medial side of the ankle. [[K7 s. 1928]]'
  ]
};

const kl23eSematik = {
  yuzey:'Bony landmarks from behind on the left, parasagittal section through the entry line on the right; scale and root positions are schematic. [[K7 s. 1924]]',
  ultrason:'Drawing of the paramedian sagittal curvilinear image: cranial on the left, caudal on the right. [[K7 s. 1924–1925]]',
  safen:'The strip on the left shows the selected level. The schematic cross-section on the right shows the needle and the spread of local anaesthetic in an animation. [[K7 s. 1927–1928]]',
  yurume:'Nerve branches and walking distance are schematic; the bar only shows the order of the groups and is not to scale. [[K7 s. 1925]]'
};
const kl23eSekil = (id, ad) => `<figure class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23e_${id}">${KL23E_OKUMA[id].map(t => '<p>'+t+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption>${kl23eSematik[id] ? '<p class="viz-foot">'+kl23eSematik[id]+'</p>' : ''}</figure>`;
SAYFALAR['dersler/klinik/23e'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 23 · Lesson 23e',
  baslik:'Obturator nerve, adductor canal and saphenous nerve blocks',
  lede:'Which nerves would you target, and at what levels, to provide knee anaesthesia, facilitate postoperative walking and block sensation on the medial side of the leg below the knee?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">
${Object.entries({obturator:'Obturator',psoas:'Psoas compartment',yuzey:'Surface landmarks',ultrason:'Ultrasound',kanal:'Adductor canal',safen:'Saphenous',hacim:'Volumes',p1:'Part I',p2:'Part II',ozet:'Summary'}).map(([id,ad])=>'<button type="button" data-scroll="kl23e-'+id+'">'+ad+'</button>').join('')}
</nav>
<section class="wrap blk ders-sec" id="kl23e-obturator"><h2>Obturator nerve · either side of adductor brevis</h2>
<p class="intro">For complete anaesthesia of the knee, the obturator nerve is usually blocked as well, and for this purpose the block is often combined with femoral and sciatic blocks. [[K7 s. 1918]]</p>
${kl23eSekil('dallar','Between which muscles do the anterior and posterior branches lie?')}
<p>The obturator nerve gives sensory branches to the hip and knee joints, and its contribution to medial thigh sensation is variable. [[K7 s. 1918]] Its motor fibres innervate the hip adductors. [[K7 s. 1918]] This block can also be used to prevent adductor spasm during transurethral resection of the bladder when no non-depolarising muscle relaxant is used. [[K7 s. 1918]]</p>
<p>The nerve divides into two branches in the medial thigh. [[K7 s. 1919]] Place the linear probe on the medial thigh about 1–2 cm distal to the inguinal crease and distinguish the three adductor muscles. [[K7 s. 1919]] Look for the thin, spindle-shaped branches between the muscles. [[K7 s. 1919]] First mark only the muscles, then, using brevis as a reference, show the position of the anterior and posterior branches yourself on the image. [[K7 s. 1919]] To block both branches, 8–10 mL of local anaesthetic is injected between the muscle layers. [[K7 s. 1919]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-psoas"><h2>Posterior lumbar plexus · target and neighbouring structures</h2>
<p class="intro">The lumbar roots enter the body of the psoas through the vertebral foramina and run within the muscle until they divide into the terminal nerves. [[K7 s. 1921]] With the posterior approach, local anaesthetic is therefore injected into the body of the psoas. [[K7 s. 1921]]</p>
${kl23eSekil('durus','In the lateral position, which side is uppermost?')}
<p>Under ultrasound guidance, the lateral decubitus, sitting or prone position can be used. [[K7 s. 1921]] Review the branches of the plexus in <a href="#/dersler/anatomi/04d">lumbar plexus anatomy</a>.</p>
<p>This block covers the femoral, lateral femoral cutaneous and obturator nerve territories and is useful for procedures on the hip, knee and anterior thigh. [[K7 s. 1920–1921]] If a proximal sciatic block is added, complete anaesthesia of the knee can be achieved. [[K7 s. 1920]]</p>
<h3>Risks of a deep target</h3>
<p>A long needle is needed to reach the plexus, and many sensitive structures lie close to it. [[K7 s. 1920–1922]] For this reason, posterior lumbar plexus block has one of the highest complication rates among peripheral nerve blocks. [[K7 s. 1920]]</p>
<ul><li>Retroperitoneal haematoma may develop. [[K7 s. 1920]]</li><li>Intravascular injection of local anaesthetic may cause toxicity. [[K7 s. 1920]]</li><li>Inadvertent intrathecal or epidural injection may occur. [[K7 s. 1920]]</li><li>The renal capsule may be punctured. [[K7 s. 1920]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl23e-yuzey"><h2>Approaching the psoas compartment with surface landmarks</h2>
<p class="intro">The entry site is determined by the crests and two sagittal lines, and the reference for the depth limit is first contact with the transverse process. [[K7 s. 1924]]</p>
${kl23eSekil('yuzey','From the midline to the entry point, from bone contact to the safety limit')}
<p>With a large curvilinear probe, the depth of the transverse process can be estimated beforehand. [[K7 s. 1924]] It has been suggested that this may improve both success and safety. [[K7 s. 1924]]</p>
<div class="note"><b>Volume and spread.</b> Consider needle depth and injection volume separately. [[K7 s. 1924]] The depth limit relates to the danger of emerging anterior to the psoas. [[K7 s. 1924]] With local anaesthetic volumes above 20 mL, the risk of bilateral spread and involvement of the contralateral limb increases. [[K7 s. 1924]]</div>
</section>
<section class="wrap blk ders-sec" id="kl23e-ultrason"><h2>From the ultrasound trident sign to the plane containing the nerve roots</h2>
<p class="intro">First identify the muscle between the bony shadows, then the lumbar plexus within the muscle. [[K7 s. 1924]]</p>
${kl23eSekil('ultrason','Find the injection gap in the L2–L4 view')}
<p>The three transverse processes give orientation, but the needle passes through a specific gap between them. [[K7 s. 1924–1925]] In the diagram, find the L2, L3 and L4 shadows in turn without opening the last step. [[K7 s. 1924–1925]] Point with your finger to the gap through which the needle will pass, then open the last step and match your chosen gap to the plane containing the roots. [[K7 s. 1924]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-kanal"><h2>Adductor canal · knee analgesia and walking</h2>
<p class="intro">For analgesia of the knee and medial leg, a single injection or a continuous catheter can be used in the adductor canal. [[K7 s. 1925]]</p>
${kl23eSekil('konum','Find the mid-thigh section in the supine patient')}
<p>The canal is bounded medially by sartorius, anteriorly by vastus medialis and posteriorly by the adductor muscles. [[K7 s. 1925]] Of the nerves supplying sensation to the knee, the main target is the saphenous nerve, but the posterior branch of the obturator nerve and the nerve to vastus medialis may also be affected. [[K7 s. 1925–1926]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives vastus medialis as the anterior boundary of the canal. In anatomy sources, vastus medialis is the anterolateral boundary, while sartorius forms the anteromedial roof of the canal.</div>
<ol><li><b>Find the vessels.</b> The femoral artery and vein lie deep to sartorius, and the saphenous nerve is immediately anterior to the vessels. [[K7 s. 1926–1927]]</li>
<li><b>Define the target.</b> Enter 2–3 cm lateral to the probe and advance the needle in plane with the image, deep to sartorius, into the triangular area in front of the artery. [[K7 s. 1926]]</li>
<li><b>Injection.</b> After careful aspiration confirms that no blood returns, inject 15–20 mL of local anaesthetic. [[K7 s. 1926]]</li></ol>
<p>The quadriceps is less affected than with a femoral block, and this difference may make walking easier after knee surgery. [[K7 s. 1925]]</p>
${kl23eSekil('yurume','What limits walking on the first day after arthroplasty?')}
<p>In the figure, first select the no-block group, then the femoral block group. For each choice, state the factor limiting walking, then compare the result obtained with a continuous canal catheter. [[K7 s. 1925]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-safen"><h2>Saphenous nerve · choose the target by level</h2>
<p class="intro">The saphenous nerve, the most medial branch of the femoral nerve, carries sensation from the skin of the medial leg and the ankle joint. [[K7 s. 1927]] For complete anaesthesia or analgesia below the knee, a saphenous block is usually combined with a sciatic block. [[K7 s. 1927]]</p>
${kl23eSekil('safen','Above the knee, tibial tuberosity or medial malleolus')}
<p>Locating the saphenous vein near the tibial tuberosity with ultrasound can facilitate the perivascular approach, in which infiltration is made around the vein. [[K7 s. 1928]] <a href="#/dersler/klinik/23f">Go on to sciatic nerve and ankle blocks.</a></p>
</section>
<section class="wrap blk ders-sec" id="kl23e-hacim"><h2>Match the injection volume to the target</h2>
<p class="intro">When choosing the injection site in the medial thigh, distinguish the branches of the obturator nerve between the muscles from the target in front of the vessels in the adductor canal. [[K7 s. 1919]] [[K7 s. 1926]]</p>
<table class="kl23e-hacim"><caption>Read the target, then reveal the local anaesthetic volume.</caption><thead><tr><th scope="col">Block and reference structure</th><th scope="col">Volume</th></tr></thead><tbody>
<tr><th scope="row">Obturator · Intermuscular planes</th><td><details><summary>Show answer</summary>To block both branches, 8–10 mL is injected between the adductor muscle layers. [[K7 s. 1919]]</details></td></tr>
<tr><th scope="row">Posterior plexus · Root plane</th><td><details><summary>Show answer</summary>Under ultrasound guidance, 20 mL is injected into the plane containing the nerve roots within the psoas. [[K7 s. 1924]]</details></td></tr>
<tr><th scope="row">Adductor canal · In front of the artery</th><td><details><summary>Show answer</summary>In the triangular space beneath sartorius, once aspiration confirms that no blood returns, 15–20 mL is injected. [[K7 s. 1926]]</details></td></tr>
<tr><th scope="row">Subsartorial saphenous · Fascial plane</th><td><details><summary>Show answer</summary>5–10 mL is injected between sartorius and vastus medialis. [[K7 s. 1927]]</details></td></tr>
<tr><th scope="row">Proximal saphenous · Tibial tuberosity</th><td><details><summary>Show answer</summary>With a short needle, 5–10 mL is infiltrated while advancing from distal to the tuberosity towards the posterior leg. [[K7 s. 1927–1928]]</details></td></tr>
<tr><th scope="row">Distal saphenous · Medial malleolus</th><td><details><summary>Show answer</summary>Along the infiltration line encircling the medial side of the ankle, the volume is 5 mL. [[K7 s. 1928]]</details></td></tr></tbody></table>
<p>The same volume may correspond to two different targets. [[K7 s. 1927–1928]] For example, in the subsartorial approach 5–10 mL is injected into the fascial plane, whereas in the proximal surface landmark technique the same volume is infiltrated as the needle advances. [[K7 s. 1927–1928]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl23e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23e-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23e-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>You are planning analgesia after total knee arthroplasty. Bearing in mind the goal of walking on day one, which block would you choose? Describe your approach from probe position to injection. [[K7 s. 1925–1926]]</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>A single-injection or continuous adductor canal block provides knee analgesia and affects the quadriceps less than a femoral block. [[K7 s. 1925]]</li>
<li>With the patient supine, externally rotate the leg, flex the knee slightly and obtain a transverse view with a linear probe at the middle of the medial thigh. [[K7 s. 1926]]</li>
<li>Identify the femoral vessels beneath sartorius and the saphenous nerve in front of them. [[K7 s. 1926]]</li>
<li>Approach in plane from 2–3 cm lateral to the probe and target the triangle in front of the artery. [[K7 s. 1926]] After confirming on aspiration that no blood returns, inject 15–20 mL of local anaesthetic. [[K7 s. 1926]]</li></ol>
<div class="note"><b>Draw/Describe.</b> Draw the medial, anterior and posterior boundaries of the canal and place the saphenous nerve in front of the artery and vein. [[K7 s. 1925–1926]]</div>
<h3>Follow-up questions</h3><ul><li>Which branch of the obturator nerve may be affected by a canal block? [[K7 s. 1926]]</li><li>If the nerve cannot be identified in the subsartorial view, which plane would you target and how? [[K7 s. 1927]]</li><li>In a posterior lumbar plexus block, if the needle contacts the transverse process, how would you redirect it and how much further could you advance it? [[K7 s. 1924]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl23e-ozet"><h2>Summary</h2><ul class="ozet"><li>The muscle separating the two branches of the obturator nerve is adductor brevis. [[K7 s. 1919]]</li><li>In a psoas block, the 3 cm limit is measured from the depth of first bone contact, and the warning about volumes above 20 mL relates to bilateral spread. [[K7 s. 1924]]</li><li>In a canal block, the target is in front of the artery; in a subsartorial saphenous block, it is the plane between sartorius and vastus medialis. [[K7 s. 1926–1927]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23e"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/23d">← Lumbar plexus, femoral, fascia iliaca and lateral femoral cutaneous nerve blocks</a><a href="#/dersler/klinik/23f">Next: Sciatic nerve (parasacral, subgluteal, popliteal), ankle and PENG blocks →</a></nav></section>`
};
