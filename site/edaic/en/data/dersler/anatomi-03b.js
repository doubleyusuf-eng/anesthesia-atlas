VERI.sorular = VERI.sorular || {};
VERI.sorular['an03b-1'] = {
  no: 1, kok: 'Decide whether each statement about the surface landmarks of the sacrum and the sacral canal is true or false.', kagit: 'Part I · Anatomy', kaynak: '[[K5 s. 120–124]]',
  onermeler: [
    { t: 'The S2 posterior foramen lies lateral to the posterior superior iliac spine.', d: false, n: 'The S2 foramen lies about 1 cm inferomedial to the posterior superior iliac spine. [[K5 s. 122]]' },
    { t: 'The epidural space in the sacral canal is continuous with the posterior sacral foramina.', d: true, n: 'The posterior sacral foramina are continuous with the epidural space in the sacral canal; a small-volume injection through these foramina produces a segmental transsacral block. [[K5 s. 122]]' },
    { t: 'The wedge shape of the sacrum is determined mainly by the downward narrowing of the lateral masses.', d: true, n: 'The rows of anterior foramina are nearly parallel while the lateral masses narrow rapidly. [[K5 s. 120]]' },
    { t: 'The lower boundary of the sacral hiatus is the anterior surface of the S5 body.', d: false, n: 'The lower boundary is formed by the posterior surface of the S5 body. [[K5 s. 123]]' },
    { t: 'The dural sac extends down to the sacral hiatus.', d: false, n: 'The dural sac ends at the level of S2, while the epidural space extends further down. [[K5 s. 123]]' },
  ],
};
VERI.sorular['an03b-2'] = {
  no: 2, kok: 'Decide whether each statement about vertebral development and anomalies is true or false.', kagit: 'Part I · Anatomy', kaynak: '[[K5 s. 125–126]]',
  onermeler: [
    { t: 'Two adjacent somites contribute to the formation of a vertebral body.', d: true, n: 'Halves of two adjacent somites unite, so the body develops intersegmentally. [[K5 s. 125]]' },
    { t: 'In a meningocele, the spinal cord or roots enter the sac.', d: false, n: 'In a meningocele only the meninges protrude; a sac containing spinal cord or roots is a myelomeningocele. [[K5 s. 125]]' },
    { t: 'In lumbarisation of S1, the first sacral segment may remain partly separate.', d: true, n: 'The separation between S1 and the rest of the sacrum may be partial or complete. [[K5 s. 125]]' },
    { t: 'The apex of the sacral hiatus may reach the lower third of the S2 body.', d: true, n: 'Classically, the apex lies at the lower third of the S4 body; in 45% of people the apex is higher and may reach the lower third of S2. [[K5 s. 126]]' },
    { t: 'In L5 spondylolisthesis, the spinous process slips forward together with the body.', d: false, n: 'As the L5 body slips forward, the spinous process and laminae remain attached to the sacrum. [[K5 s. 126]]' },
  ],
};
VERI.sorular['an03b-3'] = {
  no: 3, kok: 'Decide whether each statement about the attachments and functions of the ligaments is true or false.', kagit: 'Part I · Anatomy', kaynak: '[[K5 s. 128–130]]',
  onermeler: [
    { t: 'The ligamentum flavum joins the tips of adjacent spinous processes.', d: false, n: 'The ligamentum flavum joins the laminae, while the supraspinous ligament joins the tips of the spinous processes. [[K5 s. 128]]' },
    { t: 'In the elderly, ossification of the supraspinous ligament can make midline puncture difficult.', d: true, n: 'This fibrous column running from C7 to the sacrum may ossify. [[K5 s. 128]]' },
    { t: 'The transverse ligament of the atlas presses the dens against the anterior arch of the atlas.', d: true, n: 'The ligament is stretched between the medial surfaces of the lateral masses and holds the dens against the posterior facet of the anterior arch. [[K5 s. 130]]' },
    { t: 'The alar ligaments limit excessive rotation of the head.', d: true, n: 'Short, strong ligaments connect the sides of the tip of the dens to the medial aspects of the occipital condyles. [[K5 s. 130]]' },
    { t: 'The fifth sacral nerve emerges under cover of the lateral sacrococcygeal ligament.', d: true, n: 'The S5 nerve passes between the sacral and coccygeal cornua. [[K5 s. 130]]' },
  ],
};

(() => {
  const bolumler = [
    ['sakrum', 'Surfaces of the sacrum'], ['hiatus', 'Hiatus and caudal block'], ['anomali', 'Arch defects'], ['gecis', 'Segmentation anomalies'],
    ['bag', 'Discs and ligaments'], ['ust', 'Connections with the skull'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  const sekil = (ad, baslik) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="an03b_${ad}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/anatomi/03b'] = {
    grup: 'dersler', eyebrow: 'Anatomy · Chapter 3 · Lesson 03b', baslik: 'Sacrum, vertebral anomalies and intervertebral ligaments',
    lede: 'The posterior surface of the sacrum offers two routes of access. [[K5 s. 120–123]] The posterior foramina provide access for a segmental block and the hiatus between the cornua for a caudal epidural block. [[K5 s. 122–124]]',
    html: `<nav class="wrap ders-nav" aria-label="In this lesson">${bolumler.map(([id,ad],i) => `<button type="button" data-scroll="an03b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an03b-sakrum">
<h2>How do you distinguish the two surfaces of the sacrum?</h2>
<p class="intro">Five vertebrae fuse to form the sacrum. Their body margins are visible on its concave anterior surface, and the outlines of the arches that roof the canal are visible on its convex posterior surface. [[K5 s. 120]]</p>
${sekil('kemik','Bony landmarks on the anterior and posterior surfaces')}
<h3>From the anterior to the posterior surface</h3>
<ul class="ozet">
<li><b>Anterior surface.</b> The anterior sacral foramina lie at the ends of four transverse lines. [[K5 s. 120]] The foramina form two nearly parallel rows. The sacrum owes its wedge shape mainly to the sharp inferior taper of the lateral masses on either side. [[K5 s. 120]] The anterior primary rami of the first four sacral nerves emerge here and leave grooves on the lateral masses. [[K5 s. 120]]</li>
<li><b>Posterior surface.</b> In the middle of the fused arches that roof the canal are small spinous tubercles, with the fused laminae on either side. [[K5 s. 120]] Going outwards, one sees first the tuberculated crest of the articular facets, then the four posterior foramina opposite the anterior holes, and finally the posterior surface of the lateral mass. [[K5 s. 120–122]] The fused transverse processes form the lateral crest, and their tips form the tubercles of this crest. [[K5 s. 122]]</li>
<li><b>Base.</b> The upper surface resembles a modified vertebra. [[K5 s. 123]] The anterior border of the oval body forms the promontory; very short pedicles and long laminae give the canal a triangular section. [[K5 s. 123]] The ala, the wing on the superior surface of the lateral mass, bears a groove for the L4–5 lumbosacral cord, which contributes to the sacral plexus. [[K5 s. 123]]</li>
<li><b>Articular surfaces.</b> The large ear-shaped surface on the upper outer part of the lateral mass articulates with the ilium, and the strong posterior sacroiliac ligament attaches to the large rough area behind it. [[K5 s. 122–123]] The superior facet of S1 faces backwards and medially to meet the inferior facet of L5. [[K5 s. 123]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book calls the surface that articulates with L5 the "superior auricular facet". [[K5 s. 123]] As corrected in the translation note, the correct term is the superior articular facet of S1. [[K5 s. 123]]</div>
<h3>How do you locate the posterior foramina using surface landmarks?</h3>
<p>Find the posterior superior iliac spine deep to the sacral dimple and follow the vertical row of foramina. [[K5 s. 122]] There is about 2 cm between adjacent holes. [[K5 s. 122]]</p>
<dl class="an03b-dizi">
<dt>S1</dt><dd>About 1 cm above and medial to the dimple. [[K5 s. 122]]</dd>
<dt>S2</dt><dd>The easiest foramen to find; it lies about 1 cm below and 1 cm medial to the iliac spine. [[K5 s. 122]]</dd>
<dt>S3 and S4</dt><dd>Vertically 2 and 4 cm below S2, respectively. [[K5 s. 122]]</dd></dl>
<p>The small posterior rami emerging from the posterior foramina supply sensation to a narrow area of skin over the sacrum and coccyx. [[K5 s. 122]] These holes are continuous with the sacral epidural space, and an image intensifier is recommended for precise localisation. [[K5 s. 122]]</p>
<div class="note"><b>Transsacral block.</b> A small volume of local anaesthetic produces a segmental, unilateral block and can temporarily relieve pain due to root irritation or compression. [[K5 s. 122]] If pain due to malignancy responds temporarily to this block, a neurolytic block may be performed. [[K5 s. 122]]</div>
</section>
<section class="wrap blk ders-sec" id="an03b-hiatus">
<h2>Hiatus, coccyx and caudal epidural space</h2>
<p class="intro">The dural sac ends at S2, but the epidural space continues down to the sacral hiatus. [[K5 s. 123]]</p>
${sekil('kaudal','From the surface to the sacral canal')}
<h3>Boundaries of the triangular opening</h3>
<p>Failure of the S5 laminae to fuse leaves an oblique opening on the lower posterior surface of the sacrum. [[K5 s. 123]] Sometimes more than one arch is missing. [[K5 s. 120]] [[K5 s. 123]]</p>
<dl class="an03b-dizi"><dt>Upper</dt><dd>The fused laminae of S4 and the spinous process at the same level; with a larger defect the boundary is higher. [[K5 s. 123]]</dd>
<dt>Sides</dt><dd>The lower ends of the incomplete S5 laminae bear the two sacral cornua, where the articular crests terminate. [[K5 s. 120–123]]</dd>
<dt>Lower</dt><dd>The posterior surface of the S5 body is seen at the base of the opening. [[K5 s. 123]]</dd>
<dt>Covering</dt><dd>From outside inwards: skin, subcutaneous fat and the posterior sacrococcygeal ligament, about 1–3 mm thick. [[K5 s. 123]] The thicker the fat layer, the harder palpation becomes. [[K5 s. 123]]</dd></dl>
<p>The hiatus usually lies just deep to the upper end of the natal cleft, about 5 cm above the tip of the coccyx. [[K5 s. 123]] In a thin patient, directly palpating the depression between the cornua felt side by side is the best surface guide. [[K5 s. 123–124]]</p>
<h3>Connections with the coccyx</h3>
<p>Four rudimentary vertebrae fuse to form the coccyx, but the first segment often remains separate. [[K5 s. 123]] The transverse processes of this segment are poorly developed, and its superior articular processes form the coccygeal cornua. [[K5 s. 123]]</p>
<ul class="ozet"><li><b>Disc and anterior ligament.</b> A thin fibrocartilaginous disc lies between the opposing sacral and coccygeal surfaces, and a few weak longitudinal fibres between the anterior surfaces. [[K5 s. 130]]</li>
<li><b>Posterior ligament.</b> The ligament joining the cornua of the two bones spreads out to cover the hiatus and closes the lower opening of the canal. [[K5 s. 130]]</li>
<li><b>Lateral ligament.</b> On each side it connects the lower outer corner of the sacrum to the transverse process of the coccyx, and covers the S5 nerve emerging between the cornua. [[K5 s. 130]]</li></ul>
<h3>Anatomical basis of the caudal block</h3>
<p>Local anaesthetic given through the hiatus into the epidural space first affects the sacral roots, producing anaesthesia or analgesia of the perineum. [[K5 s. 123]] A larger volume reaches the lower lumbar roots. [[K5 s. 123]] In children a catheter is sometimes advanced by this route to the lumbar or even thoracic region, and the technique has also been described in adults. [[K5 s. 123]]</p>
<p>The needle may lie in subcutaneous tissue, beneath the periosteum either inside or outside the canal, or in an epidural vein. If advanced too far, it may pierce the dura. [[K5 s. 124]]</p>
<p>The book stresses aspiration before injection to look for intravascular or subarachnoid placement, and checking the ease of injection. [[K5 s. 124]] When an image intensifier is used, position is often confirmed with radio-opaque contrast. [[K5 s. 124]]</p>
</section>
<section class="wrap blk ders-sec" id="an03b-anomali">
<h2>Which structure does a developmental defect affect?</h2>
<p class="intro">Formation of the vertebral body, closure of the neural arch and separation of the segments are different stages; anomalies at these stages can make spinal or epidural block difficult or even impossible. [[K5 s. 125]]</p>
${sekil('defekt','Contents of the sac in an arch defect')}
<ul class="ozet"><li><b>Neural arch.</b> Failure of the two arch centres to unite causes spina bifida. [[K5 s. 125]] In the occult form there is usually no neurological abnormality, but a dimple, lipoma or tuft of hair may be a clue to the underlying defect. [[K5 s. 125]] More rarely there is a marked defect in one or several arches, and the spinal cord or its coverings protrude. [[K5 s. 125]]</li></ul>
<p>Spina bifida can occur at any level, but the vast majority of cases occur at L5 or in the upper sacral region. [[K5 s. 125]] The reported frequencies are 6% at L5 and 11% in the upper two sacral segments. [[K5 s. 125]]</p>
<h3>Do you expect the apex of the hiatus at the same level in every patient?</h3>
<dl class="an03b-dizi"><dt>35%</dt><dd>In the classic position the apex is at the lower third of the S4 body. [[K5 s. 126]]</dd><dt>20%</dt><dd>The apex is lower and may descend to the lower margin of S5. [[K5 s. 126]]</dd><dt>45%</dt><dd>The apex is higher and may reach the lower third of the S2 body. [[K5 s. 126]]</dd></dl>
<p>The posterior wall is rarely open along its whole length. [[K5 s. 126]] Between the upper and lower boundaries, a gap may remain in the midline, on one side or on both sides. [[K5 s. 126]] Even when the hiatus looks normal, the upper sacral laminae and spinous processes may be defective. [[K5 s. 126]]</p>
<p>The canal may be partly or completely closed in three ways. [[K5 s. 126]] A transverse fold in the posterior wall may be accompanied by forward protrusion of the body at the same level, the sacral body may bulge dorsally into the canal, or excessive bone growth may cover the hiatus. [[K5 s. 126]]</p>
</section>
<section class="wrap blk ders-sec" id="an03b-gecis">
<h2>Vertebral body and segment boundaries</h2>
<p class="intro">Two or more vertebrae may fuse partly or completely. This is seen especially in the sacral region. [[K5 s. 125]]</p>
${sekil('gecis','Is L5 joining the sacrum, or is S1 separating?')}
<p>Mesodermal somites condense around the notochord and neural tube. [[K5 s. 125]] Each vertebral body is intersegmental because it forms from the fusion of one half of each of two adjacent somites. [[K5 s. 125]] The primary ossification centres are one on each side of the arch and one in the body; sometimes two adjacent centres remain unfused in the body. [[K5 s. 125]]</p>
<ul class="ozet"><li><b>Body formation.</b> An extra vertebra or a hemivertebra causing congenital scoliosis may develop. [[K5 s. 125]] Persistent separation of the two centres of the body causes anterior spina bifida, especially in the cervical and lumbar regions. [[K5 s. 125]] Vertebrae may be missing; absence of the lower sacrum and coccyx is often accompanied by rectal and urinary incontinence. [[K5 s. 125]]</li></ul>
<h3>Spondylolisthesis</h3>
<p>A defect in the neural arch of L5 separates two groups of bones. L4 is sometimes affected. [[K5 s. 126]] According to a possible explanation, the two ossification centres do not fuse, and the fibrous tissue left between them may stretch over time, allowing forward slipping. [[K5 s. 126]]</p>
<dl class="an03b-dizi"><dt>Slips forward</dt><dd>The spine moves forward on the sacrum together with the L5 body, its pedicles and its superior articular processes. [[K5 s. 126–127]]</dd><dt>Stays behind</dt><dd>The L5 laminae, spinous process and inferior articular processes remain attached to the sacrum. [[K5 s. 126]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="an03b-bag">
<h2>Discs and intervertebral ligaments</h2>
<p class="intro">The facets and ligaments of adjacent vertebrae allow a small amount of flexion, extension and rotation; the sum of these small movements gives the spine its flexibility. [[K5 s. 127–128]]</p>
${sekil('baglar','Which ligament joins which two surfaces?')}
<h3>Reading a disc from centre to periphery</h3>
<p>The discs, the main connection between the bodies, make up about 25% of the length of the spine. [[K5 s. 128]]</p>
<dl class="an03b-dizi"><dt>Nucleus</dt><dd>The nucleus pulposus is soft, gel-like and elastic, and is a remnant of the embryonic notochord. [[K5 s. 128]]</dd>
<dt>Annulus</dt><dd>In the annulus fibrosus, fibrous tissue and fibrocartilage form concentric rings around the nucleus. [[K5 s. 128]]</dd>
<dt>Attachment</dt><dd>The disc is attached above and below to the hyaline articular cartilage of the adjacent body, and in front and behind to the respective longitudinal ligament. [[K5 s. 128]]</dd></dl>
<p>Thoracic discs are of equal thickness, and the curvature is determined by the shape of the vertebral bodies. [[K5 s. 128]] Wedge-shaped discs contribute substantially to the cervical and lumbar curves. The wedge shape is particularly pronounced at L5/S1. [[K5 s. 128]] In old age, disc atrophy together with vertebral osteoporosis leads to loss of height and kyphotic deformity. [[K5 s. 128]]</p>
<h3>How do age-related changes in connective tissue affect puncture?</h3>
<ul class="ozet"><li><b>Ligamentum flavum.</b> The vertical elastic fibres between the laminae become thicker downwards. [[K5 s. 128]] For this reason the elastic recoil felt in the syringe when the needle is in the ligament is more marked in the lumbar than in the thoracic region. [[K5 s. 128]] In old age elasticity tends to decrease and the ligament may calcify. [[K5 s. 128]]</li>
<li><b>Supraspinous ligament.</b> This strong fibrous column, which may ossify with age, can obstruct spinal puncture in the midline. [[K5 s. 128]]</li>
<li><b>Ligamentum nuchae.</b> The superficial continuation of the supraspinous ligament runs from C7 to the external occipital protuberance. [[K5 s. 128]] A fibrous sheet arising from it attaches to the occipital bone and the cervical spinous processes. [[K5 s. 128]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="an03b-ust">
<h2>Occiput, atlas and axis</h2>
<p class="intro">The "yes" movement occurs at the atlanto-occipital joint and the "no" movement at the atlanto-axial joint. [[K5 s. 128–129]]</p>
${sekil('dens','Connections that hold the dens in place')}
<p>In addition to the joints between the opposing facets of the occiput, atlas and axis, the dens articulates with the anterior arch of the atlas. [[K5 s. 128]] At the atlanto-occipital joint the head can also tilt somewhat sideways. [[K5 s. 129]] The ligaments near the axis of movement are short and strong, while those peripherally, joining the arches and articular processes, are weaker. [[K5 s. 129]]</p>
<h3>Membranes from the spine to the skull</h3>
<dl class="an03b-dizi"><dt>Tectorial membrane</dt><dd>The posterior longitudinal ligament extends from the axis to the occiput as a strong membrane and covers the atlas. [[K5 s. 130]]</dd>
<dt>Anterior atlanto-occipital membrane</dt><dd>The anterior longitudinal ligament ascends to the occiput as a cord in the midline, but spreads laterally into a thin membrane. [[K5 s. 130]]</dd>
<dt>Posterior atlanto-occipital membrane</dt><dd>This membrane, the equivalent of the ligamentum flavum, joins the posterior arch of the atlas to the occiput. [[K5 s. 130]] The vertebral artery pierces the membrane as it runs forwards and upwards towards the foramen magnum. [[K5 s. 130]]</dd></dl>
<p>In the posterior view one can distinguish the posterior arch of the atlas, the dorsal ramus of C1, the vertebral artery and the atlanto-axial membrane. [[K5 s. 129]] When the upper cervical laminae and the posterior part of the occiput are removed, the deep ligaments can be examined. [[K5 s. 129]]</p>
</section>
<section class="wrap blk ders-sec" id="an03b-p1"><h2>Part I · Multiple true/false</h2><p>Judge each statement independently, then open its rationale.</p>
<div class="viz"><div data-viz="mtf" data-q="an03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an03b-p2"><h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>How do you find the sacral hiatus for a caudal block? Show on a section the target of the needle and the compartments in which it may be wrongly placed.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>In the lateral or prone position, the two posterior superior iliac spines and the hiatus form roughly an equilateral triangle. [[K5 s. 123]]</li>
<li>At the upper end of the natal cleft, the depression between the cornua is palpated. [[K5 s. 123–124]]</li>
<li>Deep to the skin and fat layer lies the posterior sacrococcygeal ligament covering the hiatus. [[K5 s. 123]]</li>
<li>In the technique described in the book, the skin is entered at about 45°, and once the ligament is crossed the hub is lowered so that the needle is directed more parallel to the canal. [[K5 s. 124]]</li>
<li>The target is the sacral epidural space; the dural sac ending at S2 may lie in the path of an over-advanced needle. [[K5 s. 123–124]]</li>
<li>Possible sites of misplacement include subcutaneous tissue, the subperiosteal space inside or outside the canal, a vein and a position beyond the dura. [[K5 s. 124]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> In the posterior view mark the cornua and the hiatus between them; in the longitudinal section mark the canal under the ligament and the end of the dural sac at S2. [[K5 s. 123–124]]</div>
<div class="note plain"><b>Extra questions.</b> How far cranially can the apex of the hiatus extend? How do the entry points to the target differ between transsacral and caudal block? In which region is the recoil in the ligamentum flavum more marked? [[K5 s. 122–124]] [[K5 s. 126]] [[K5 s. 128]]</div></div></section>
<section class="wrap blk ders-sec" id="an03b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Anterior rami emerge from the anterior sacral foramina and posterior rami from the posterior sacral foramina. [[K5 s. 120–122]]</li>
<li>The caudal entrance lies between the cornua, and the epidural space extends lower than the end of the dural sac. [[K5 s. 123]]</li>
<li>In spina bifida, whether the bony defect involves meninges or neural tissue distinguishes the subtypes. [[K5 s. 125]]</li>
<li>In spondylolisthesis, the pedicles and superior articular processes accompany the forward-slipping L5 body. [[K5 s. 126]]</li>
<li>The supraspinous ligament joins the spinous tips, and the ligamentum flavum joins adjacent laminae. [[K5 s. 128]]</li>
<li>The transverse ligament of the atlas presses the dens against the anterior arch of the atlas, and the alar ligaments limit excessive rotation of the skull. [[K5 s. 130]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/03a">← Cervical, thoracic and lumbar vertebrae</a><a href="#/dersler/anatomi/03c">Next: Spinal meninges, CSF and spinal cord →</a></nav>
</section>`,
  };
})();
