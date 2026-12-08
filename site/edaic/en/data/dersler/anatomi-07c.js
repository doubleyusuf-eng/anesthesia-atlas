VERI.sorular = VERI.sorular || {};
VERI.sorular['an07c-1'] = {
  no: 1, kok: 'Surface markings and muscles', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 314–318]]',
  onermeler: [
    { t: 'The subcostal plane passes through the body of L1.', d: false, n: 'The subcostal plane lies at L3 and the transpyloric plane at L1. [[K5 s. 315]]' },
    { t: 'The fibrous intersections of rectus attach to the anterior sheath.', d: true, n: 'These attachments limit the spread of local anaesthetic in the anterior compartment. [[K5 s. 315]]' },
    { t: 'Pyramidalis lies behind rectus.', d: false, n: 'When present, it runs in front of rectus from the pubis to the linea alba. [[K5 s. 315]]' },
    { t: 'Above the crest, the fibres of internal oblique run upwards and medially.', d: true, n: 'At this level, external oblique runs downwards and medially and internal oblique upwards and medially. [[K5 s. 317]]' },
    { t: 'In forced expiration, the abdominal muscles pull the lower ribs upwards.', d: false, n: 'They raise intra-abdominal pressure while pulling the lower ribs downwards and medially. [[K5 s. 318]]' },
  ],
};
VERI.sorular['an07c-2'] = {
  no: 2, kok: 'Rectus sheath and epigastric vessels', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 315–319]]',
  onermeler: [
    { t: 'Above the costal margin, rectus lies directly on the costal cartilages.', d: true, n: 'At this level, only the external oblique aponeurosis forms the anterior covering. [[K5 s. 315]]' },
    { t: 'Below the arcuate line of Douglas, the transversus aponeurosis passes behind rectus.', d: false, n: 'At this level, all three aponeuroses pass in front of rectus. [[K5 s. 316]]' },
    { t: 'In the rectus sheath block, the target is immediately in front of the posterior sheath.', d: true, n: 'The aim is to deposit local anaesthetic within the sheath behind rectus. [[K5 s. 318]]' },
    { t: 'The inferior epigastric artery curves around the medial side of the internal inguinal ring.', d: true, n: 'It arises from the external iliac artery and passes medial to the ring towards the region below the arcuate line. [[K5 s. 319]]' },
    { t: 'The superior epigastric artery is a terminal branch of the internal thoracic artery.', d: true, n: 'It enters the sheath behind the seventh costal cartilage. [[K5 s. 319]]' },
  ],
};
VERI.sorular['an07c-3'] = {
  no: 3, kok: 'Segments and groin nerves', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 319–320]]',
  onermeler: [
    { t: 'The skin at the umbilicus lies in the T7 dermatome.', d: false, n: 'T7 corresponds to the skin over the xiphoid and T10 to the umbilicus. [[K5 s. 319]]' },
    { t: 'The lateral cutaneous branch of T12 descends to the upper lateral part of the buttock.', d: true, n: 'The lateral branches of the subcostal and iliohypogastric nerves reach this skin without dividing. [[K5 s. 320]]' },
    { t: 'The ilio-inguinal nerve lies behind the spermatic cord in the inguinal canal.', d: false, n: 'It passes through the canal on the anterior surface of the cord. [[K5 s. 320]]' },
    { t: 'L1 divides in front of quadratus lumborum into the iliohypogastric and ilio-inguinal nerves.', d: true, n: 'Both branches pierce transversus and enter the plane between internal oblique and transversus. [[K5 s. 320]]' },
    { t: 'The terminal branches of the iliohypogastric nerve reach the suprapubic skin.', d: true, n: 'The nerve runs above the inguinal canal, deep to the external oblique muscle. [[K5 s. 320]]' },
  ],
};

const AN07C_NAV = [
  ['yuzey', 'Surface markings'], ['rektus', 'Rectus'], ['kilif', 'Layers of the sheath'],
  ['katman', 'Lateral wall'], ['damar', 'Vessels'], ['kesit', 'Rectus block'],
  ['kasik', 'Groin nerves'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/anatomi/07c'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 7 · Lesson 07c', baslik: 'Abdominal wall',
  lede: 'When choosing a block site in the abdominal wall, the surface landmark, the muscle layer at depth and the nerves running in that layer must be considered together. [[K5 s. 314–320]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AN07C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an07c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an07c-yuzey">
  <h2>From the surface to the vertebral level</h2>
  <p class="intro">The xiphoid, the costal margin and the iliac crests help to estimate the level of deep structures. [[K5 s. 314–315]]</p>
  <div class="viz"><div data-viz="an07c_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an07c-satir">
    <dt>Xiphoid</dt><dd>Lies at the level of the T9 vertebral body. [[K5 s. 314]]</dd>
    <dt>Transpyloric plane</dt><dd>Passes through the midpoint between the suprasternal notch and the pubis, at the L1 level. [[K5 s. 315]] It can be found about a hand's breadth below the xiphoid. [[K5 s. 315]]</dd>
    <dt>Subcostal plane</dt><dd>The costal margin runs downwards and outwards from the xiphoid to the lower border of the 10th rib. [[K5 s. 315]] Its lowest point lies at the L3 level, and the short 11th and 12th ribs do not reach the costal margin. [[K5 s. 315]]</dd>
    <dt>Umbilicus</dt><dd>It usually corresponds to the L3–L4 interspace, and lies lower in children, people with obesity and pregnant women. [[K5 s. 315]]</dd>
    <dt>Intercristal line</dt><dd>The line joining the highest points of the iliac crests usually passes through L4. [[K5 s. 315]] Because in adults the spinal cord usually ends at the L1–L2 junction, this line can indicate a safe level for lumbar puncture. [[K5 s. 315]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an07c-rektus">
  <h2>Anterior wall and rectus abdominis</h2>
  <p class="intro">Rectus widens from the pubis upwards and attaches to the costal cartilages. [[K5 s. 315]]</p>
  <div class="viz"><div data-viz="an07c_rektus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="cols"><div class="card"><h3>Superficial fascia</h3>
  <p>There is no deep fascia enclosing the trunk; such a covering would restrict deep breathing and abdominal expansion. [[K5 s. 315]] In the lower abdomen, the fatty part of the superficial fascia is called Camper's fascia, and its deeper, more fibrous part Scarpa's fascia. [[K5 s. 315]] There is no sharp boundary between them. [[K5 s. 315]]</p></div>
  <div class="card"><h3>Attachment and midline</h3>
  <p>Rectus is 2.5 cm wide at its origin on the pubic crest and symphysis, and 7.5 cm wide at its attachment to the 5th–7th costal cartilages. [[K5 s. 315]] The sheath aponeuroses fuse in the midline to form the almost avascular linea alba, which runs from the pubis to the xiphoid. [[K5 s. 317]] This line is narrow and hard to distinguish below, and widens above the umbilicus. [[K5 s. 317]]</p></div></div>
  <p>The three fibrous intersections, remnants of its segmental embryonic origin, lie at the xiphoid, at the umbilicus and midway between the two. [[K5 s. 315]] Sometimes a fourth line is seen below the umbilicus. [[K5 s. 315]] These intersections are confined to the anterior surface of rectus and attach to the anterior sheath, so local anaesthetic cannot spread freely between the segments at the front, whereas it can spread at the back. [[K5 s. 315]]</p>
  <p>The small, triangular pyramidalis, which is not always present, runs in front of rectus from the pubis to the linea alba. [[K5 s. 315]]</p>
</section>
<section class="wrap blk ders-sec" id="an07c-kilif">
  <h2>What lies behind rectus?</h2>
  <p class="intro">From above downwards, the posterior bed of rectus is made up of cartilage, muscle, aponeurosis and loose areolar tissue. [[K5 s. 316]]</p>
  <div class="viz"><div data-viz="an07c_kilif"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Above the costal margin.</b> Rectus lies directly on cartilage. [[K5 s. 315]] Because internal oblique and transversus do not extend above the costal margin, only the external oblique aponeurosis lies in front. [[K5 s. 315]]</li>
    <li><b>Upper epigastrium.</b> Down to 5–8 cm below the costal margin, the muscle fibres of transversus approach the midline and can be seen in the posterior wall of the sheath. [[K5 s. 315–316]]</li>
    <li><b>Most of the sheath.</b> The internal oblique aponeurosis splits into two layers that enclose rectus. [[K5 s. 315]] The anterior layer is reinforced by the external oblique aponeurosis, and the posterior layer by the transversus aponeurosis. [[K5 s. 315]]</li>
    <li><b>Below the arcuate line of Douglas.</b> Below this line, midway between the umbilicus and the pubis, all three aponeuroses lie in front of rectus. [[K5 s. 316]] Behind the muscle there remain, in order, the transversalis fascia, extraperitoneal fat and peritoneum. [[K5 s. 316]]</li>
  </ol>
</section>
<section class="wrap blk ders-sec" id="an07c-katman">
  <h2>The three muscles of the lateral wall and the nerve plane</h2>
  <p class="intro">When looking for nerves in the lateral wall, follow the plane between the second and third muscles from the surface. [[K5 s. 319]]</p>
  <div class="viz"><div data-viz="an07c_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The territory of the three muscles is bounded by rectus in front, the lumbar muscles behind, the costal margin above and the iliac crest below. [[K5 s. 317]] Their medial extensions join the rectus sheath and fuse at the linea alba. [[K5 s. 317]]</p>
  <dl class="an07c-satir">
    <dt>Above the iliac crest</dt><dd>The fibres of external oblique run downwards and medially, those of internal oblique upwards and medially, and those of transversus transversely. [[K5 s. 317]]</dd>
    <dt>Below the crest</dt><dd>All three muscles are aponeurotic, and their fibres run downwards and medially to contribute to the structure of the inguinal canal. [[K5 s. 317]]</dd>
    <dt>In respiration</dt><dd>In forced expiration and coughing, the abdominal muscles raise intra-abdominal pressure and pull the lower ribs downwards and medially. [[K5 s. 318]] Electromyography has not shown these muscles to be active during inspiration. [[K5 s. 318]]</dd>
  </dl>
  <h3>From the thorax to the abdominal skin</h3>
  <p>The abdominal wall is innervated by the anterior primary rami of T7–L1. [[K5 s. 319]] The intercostal nerves T7–T11 and the subcostal nerve T12 enter the wall between the interdigitating muscle slips of the diaphragm and transversus. [[K5 s. 319]] The nerves that run between the internal and innermost intercostal muscles in the thorax run between internal oblique and transversus in the abdomen. [[K5 s. 319]] They pass medially towards the back of rectus, pierce the muscle and reach the skin over it. [[K5 s. 319]]</p>
  <p><b>Skin landmarks.</b> The xiphoid corresponds to T7, the umbilicus to T10 and the groin to L1. [[K5 s. 319]]</p>
  <p>To follow the layers in a dissection, the anterior sheath can be folded medially, and internal oblique is exposed when external oblique is lifted. [[K5 s. 316]] In the book's deeper dissection, rectus is lifted to show the posterior sheath, and a window is cut in internal oblique to show the lower intercostal, subcostal and first lumbar nerves on transversus. [[K5 s. 317]] In the chest wall, the superficial dissection reaches the internal intercostals, and the deeper view shows the innermost intercostal layer and the pleura. [[K5 s. 316–317]]</p>
  <h3>Lateral cutaneous branches</h3>
  <ul><li>Every nerve except the ilio-inguinal gives off a lateral cutaneous branch in the mid-axillary line. [[K5 s. 320]]</li>
  <li>The lateral branches of T7–T11 divide into anterior and posterior branches and supply the skin from the lateral edge of rectus to erector spinae. [[K5 s. 320]]</li>
  <li>The lateral branches of T12 and the iliohypogastric nerve pass down without dividing and reach the upper outer surface of the buttock. [[K5 s. 320]]</li>
  <li>Each of T7–T12 is accompanied by a small, parallel collateral branch. [[K5 s. 320]] The book regards the ilio-inguinal nerve as a collateral of the iliohypogastric nerve, which explains why it has no lateral cutaneous branch. [[K5 s. 320]]</li></ul>
  <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=tap">Nerve Block Atlas · Lateral TAP block</a>
</section>
<section class="wrap blk ders-sec" id="an07c-damar">
  <h2>Trace the epigastric vessels</h2>
  <p class="intro">Of the rich vascular network of the abdominal wall, those of particular importance for the rectus block are the inferior and superior epigastric vessels in the posterior sheath. [[K5 s. 319]]</p>
  <div class="viz"><div data-viz="an07c_damar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an07c-satir">
    <dt>From below upwards</dt><dd>The inferior epigastric artery arises from the external iliac, curves around the medial side of the internal inguinal ring and enters the posterior sheath below the arcuate line. [[K5 s. 319]]</dd>
    <dt>From above downwards</dt><dd>The smaller superior epigastric artery is a terminal branch of the internal thoracic artery. [[K5 s. 319]] It enters the sheath behind the seventh costal cartilage, runs vertically downwards and anastomoses with the inferior epigastric. [[K5 s. 319]]</dd>
  </dl>
  <p>Start the surface marking from the femoral pulse in the groin, carry it in a gentle curve to one finger's breadth lateral to the umbilicus, and from there vertically up to the costal margin. [[K5 s. 319]] The course can vary markedly, and the posterior sheath often contains large arterial branches running superomedially. [[K5 s. 319]] A needle or a tracer can tear any of these branches. [[K5 s. 319]]</p>
</section>
<section class="wrap blk ders-sec" id="an07c-kesit">
  <h2>The target in the rectus sheath block</h2>
  <p class="intro">For analgesia in an anterior abdominal wall incision, local anaesthetic can be deposited within the sheath, immediately in front of the posterior layer. [[K5 s. 318]]</p>
  <div class="viz"><div data-viz="an07c_kesit"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Surface marking.</b> Among different techniques, the book describes multiple injections both above and below the umbilicus, 2–5 cm lateral to it. [[K5 s. 318–319]]</li>
    <li><b>Anterior sheath.</b> The needle meets marked resistance along the entire length of the firm anterior wall. [[K5 s. 316]] With a short-bevel or blunted needle, a "pop" may be felt as the sheath is crossed. [[K5 s. 319]]</li>
    <li><b>Posterior sheath.</b> The scratching sensation obtained by moving the needle back and forth can help to identify the posterior sheath. [[K5 s. 319]] The soft muscle in the upper epigastrium and the lack of an aponeurotic posterior wall over the pubis make this distinction difficult. [[K5 s. 316]]</li>
  </ol>
  <p>With multiple injections, particularly when rectus and ilio-inguinal blocks are combined for a lower abdominal incision, the total dose of local anaesthetic must be considered. [[K5 s. 319]]</p>
  <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=rektus">Nerve Block Atlas · Rectus sheath block</a>
</section>
<section class="wrap blk ders-sec" id="an07c-kasik">
  <h2>From L1 to the groin</h2>
  <p class="intro">L1 divides in front of quadratus lumborum, and the iliohypogastric and ilio-inguinal nerves pierce transversus and enter the plane between internal oblique and transversus. [[K5 s. 320]]</p>
  <div class="viz"><div data-viz="an07c_kasik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an07c-satir"><dt>Iliohypogastric</dt><dd>Pierces internal oblique just above and in front of the anterior superior iliac spine. [[K5 s. 320]] It runs just above the inguinal canal, deep to external oblique, and reaches the suprapubic skin. [[K5 s. 320]]</dd>
  <dt>Ilio-inguinal</dt><dd>After piercing internal oblique, it passes through the inguinal canal in front of the spermatic cord. [[K5 s. 320]] It emerges from the external ring or the neighbouring external oblique aponeurosis and supplies the scrotum or labium majus and the adjacent skin of the upper thigh. [[K5 s. 320]]</dd></dl>
  <h3>Inguinal hernia repair</h3>
  <p>Block of these two nerves can provide anaesthesia or postoperative analgesia for inguinal hernia repair; if anaesthesia is required, the genital branch of the genitofemoral nerve must also be blocked. [[K5 s. 320]]</p>
  <ol class="iskelet">
    <li><b>Entry.</b> In the book's description, a short-bevel or blunted needle is advanced towards the pubis at an angle of 45–60°, from a point 2 cm medial to and 2 cm below the anterior superior iliac spine. [[K5 s. 320]]</li>
    <li><b>First injection.</b> Passage through the external oblique aponeurosis can be recognised by a "pop" or sudden loss of resistance, and 7–10 mL of local anaesthetic is given here. [[K5 s. 320]]</li>
    <li><b>Second injection.</b> The needle is advanced a further 1–2 cm into internal oblique, where there is less resistance, and a further 7–10 mL is given. [[K5 s. 320]]</li>
    <li><b>Genital branch.</b> It can be blocked with 10 mL of local anaesthetic below the inguinal ligament, just lateral to the pubic tubercle. [[K5 s. 320]]</li>
  </ol>
  <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=ql">Nerve Block Atlas · Transmuscular quadratus lumborum block</a>
</section>
<section class="wrap blk ders-sec" id="an07c-p1">
  <h2>Part I · Multiple true–false</h2><p>Decide whether each statement is true or false, then reveal the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="an07c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an07c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an07c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an07c-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are considering a rectus sheath block for an incision around the umbilicus. How would you show the target on a cross-section? How do the layers you recognise change as the incision approaches the pubis?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
  <li>I identify the umbilicus as lying roughly at the L3–L4 interspace and within the T10 dermatome. [[K5 s. 315]] [[K5 s. 319]]</li>
  <li>I show the two layers of the internal oblique aponeurosis enclosing rectus, with external oblique contributing in front and transversus behind. [[K5 s. 315]]</li>
  <li>I mark the target immediately in front of the posterior sheath, and explain that the fibrous intersections limit spread in the anterior compartment. [[K5 s. 315]] [[K5 s. 318]]</li>
  <li>In the posterior sheath I show the epigastric vessels and the superomedial branches that the needle may meet. [[K5 s. 319]]</li>
  <li>I state that below the arcuate line, midway between the umbilicus and the pubis, all three aponeuroses pass in front. [[K5 s. 316]]</li>
  <li>Here I list, behind rectus, the transversalis fascia, extraperitoneal fat and peritoneum. [[K5 s. 316]]</li></ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw one cross-section above and one below the arcuate line. Trace the aponeuroses from the three lateral muscles to the midline, and mark the block target on the upper section. [[K5 s. 315–316]] [[K5 s. 318]]</div>
  <div class="note plain"><b>Likely follow-up questions.</b> Between which two muscles does the nerve from the thorax lie? [[K5 s. 319]] How do you distinguish the ilio-inguinal and iliohypogastric nerves by their relations to the canal and the cord? [[K5 s. 320]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an07c-ozet">
  <h2>Summary</h2><ul class="ozet">
  <li>The xiphoid lies at vertebral level T9, and the overlying skin lies in the T7 dermatome. [[K5 s. 314]] [[K5 s. 319]]</li>
  <li>When estimating the level of the umbilicus, remember that its position can change with age, obesity and pregnancy. [[K5 s. 315]]</li>
  <li>The tissue behind rectus depends on the level, and below the arcuate line there is no posterior aponeurotic sheath. [[K5 s. 316]]</li>
  <li>When targeting the area in front of the posterior sheath in a rectus block, the epigastric vessels and their branches may be encountered. [[K5 s. 318–319]]</li>
  <li>The thoracoabdominal nerves and the L1 branches run in the same plane between internal oblique and transversus. [[K5 s. 319–320]]</li>
  <li>In the groin, look for the iliohypogastric nerve above the canal and the ilio-inguinal nerve within the canal in front of the cord. [[K5 s. 320]]</li></ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="07c"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/07b">← The orbit and its contents</a><a href="#/dersler/anatomi/08">Next: Anatomy of pain →</a></nav>
</section>`,
};
