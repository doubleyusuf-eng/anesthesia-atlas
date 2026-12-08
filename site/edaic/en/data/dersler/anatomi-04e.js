VERI.sorular = VERI.sorular || {};
VERI.sorular['an04e-1'] = {
  no: 1, kok: 'Relations of the sacral plexus within the pelvis', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 201–204]]',
  onermeler: [
    { t: 'The whole of the S4 anterior ramus joins the sacral plexus.', d: false, n: 'False. Some S4 fibres join the sacral plexus and the rest join the coccygeal plexus. [[K5 s. 201–202]]' },
    { t: 'The lumbosacral trunk joins S1 in front of the sacroiliac joint.', d: true, n: 'True. The L4 and L5 fibres cross the pelvic inlet and join S1 here. [[K5 s. 202]]' },
    { t: 'The iliolumbar vessels pass between S1 and S2.', d: false, n: 'False. These vessels pass between L4 and L5. [[K5 s. 203]]' },
    { t: 'The internal pudendal vessels lie between the sciatic and pudendal nerves.', d: true, n: 'True. The internal pudendal artery and vein pass through the gap between the two terminal nerves. [[K5 s. 203]]' },
    { t: 'The plexus lies on the posterior surface of piriformis.', d: false, n: 'False. The band where the roots unite lies on the pelvic surface of piriformis. [[K5 s. 202]]' },
  ],
};
VERI.sorular['an04e-2'] = {
  no: 2, kok: 'Muscular and cutaneous branches in the gluteal region', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 204–205]]',
  onermeler: [
    { t: 'The superior gluteal nerve emerges above piriformis.', d: true, n: 'True. The superior gluteal nerve is accompanied by the vessels of the same name. [[K5 s. 204]]' },
    { t: 'The nerve to obturator internus gives a branch to gemellus superior.', d: true, n: 'True. This branch arises during the short gluteal course of the nerve. [[K5 s. 204]]' },
    { t: 'The perforating cutaneous nerve goes to the inferolateral skin of the buttock.', d: false, n: 'False. The nerve piercing the sacrotuberous ligament reaches the inferomedial skin of the buttock. [[K5 s. 205]]' },
    { t: 'As it leaves the foramen, the posterior cutaneous nerve of the thigh lies medial to the sciatic nerve.', d: true, n: 'True. Both nerves pass below piriformis. [[K5 s. 205]]' },
    { t: 'The inferior gluteal nerve enters the deep surface of gluteus minimus.', d: false, n: 'False. The muscle reached by the inferior gluteal nerve is gluteus maximus. [[K5 s. 205]]' },
  ],
};
VERI.sorular['an04e-3'] = {
  no: 3, kok: 'Sciatic nerve and tibial component', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 205–209]]',
  onermeler: [
    { t: 'The two components of the sciatic nerve may be separate from the outset.', d: true, n: 'True. The division may occur at any level from the apex of the popliteal fossa up to the sacral plexus. [[K5 s. 205]]' },
    { t: 'The arteria comitans within the sciatic nerve arises from the inferior gluteal artery.', d: true, n: 'True. This vessel runs distally within the sciatic nerve. [[K5 s. 206]]' },
    { t: 'The short head of biceps femoris receives a branch from the tibial component.', d: false, n: 'False. The branch to the short head arises from the common peroneal component on the lateral side of the sciatic nerve. [[K5 s. 209]]' },
    { t: 'The tibial nerve crosses the popliteal vessels superficially.', d: true, n: 'True. It lies lateral to the vessels proximally and medial to them distally. [[K5 s. 209]]' },
    { t: 'The long head of biceps femoris crosses the sciatic nerve superficially.', d: true, n: 'True. The long head runs obliquely from medial to lateral. [[K5 s. 206]]' },
  ],
};

SAYFALAR['dersler/anatomi/04e'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 4 · Lesson 04e', baslik: 'Sacral plexus and sciatic nerve',
  lede: 'Find piriformis, follow the course of the sciatic nerve from the buttock to the thigh, and match this course to the surface bony landmarks.',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an04e-pleksus"><span>01</span>Roots</button>
  <button type="button" data-scroll="an04e-rotator"><span>02</span>Muscular branches</button>
  <button type="button" data-scroll="an04e-kutan"><span>03</span>Skin and viscera</button>
  <button type="button" data-scroll="an04e-siyatik"><span>04</span>Sciatic nerve</button>
  <button type="button" data-scroll="an04e-yuzey"><span>05</span>Surface landmarks</button>
  <button type="button" data-scroll="an04e-labat"><span>06</span>Block and injection</button>
  <button type="button" data-scroll="an04e-tibial"><span>07</span>Tibial nerve</button>
  <button type="button" data-scroll="an04e-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an04e-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an04e-ozet"><span>10</span>Summary</button>
</nav>

<section class="wrap blk ders-sec" id="an04e-pleksus">
  <h2>Pelvic nerve roots and the vessels passing between them</h2>
  <p class="intro">In the usual arrangement, the sacral plexus receives fibres from part of each anterior ramus at L4 and S4 and from the entire anterior rami of L5, S1, S2 and S3. [[K5 s. 201]]</p>
  <div class="viz"><div class="viz-head"><h3>From the pelvic inlet to the sacrum</h3></div><div data-viz="an04e_pleksus"></div><p class="viz-cap" aria-live="polite"></p></div>

  <p>The connections of the sacral and coccygeal anterior rami may vary. [[K5 s. 201]] The remaining fibres of S4, the anterior rami of S5 and the coccygeal nerve form the coccygeal plexus. [[K5 s. 201–202]]</p>
  <ul class="ozet">
    <li><b>Lumbosacral trunk.</b> Fibres from L4 join the whole anterior ramus of L5 at the medial border of psoas, medial to the obturator nerve. [[K5 s. 202]] The trunk crosses the pelvic brim and joins S1 in front of the sacroiliac joint. [[K5 s. 202]]</li>
    <li><b>Sacral exits.</b> S1–S4 emerge through the anterior sacral foramina. [[K5 s. 202]] S5 passes between the inferolateral angle of the sacrum and the transverse process of the coccyx. [[K5 s. 202]] The first coccygeal nerve emerges below this process, piercing coccygeus. [[K5 s. 202]]</li>
    <li><b>Posterior wall of the pelvis.</b> The roots of the sacral plexus unite in a broad band behind the pelvic fascia, on the anterior surface of piriformis. [[K5 s. 202]] The coccygeal plexus lies on the anterior surface of coccygeus. [[K5 s. 203]]</li>
    <li><b>Anterior relations.</b> The internal iliac vessels and the ureter are accompanied by the sigmoid colon on the left and loops of distal ileum on the right. [[K5 s. 202–203]] In the K5 view of the pelvis, the sympathetic chain, the external iliac vessels and the obturator nerve are also labelled. [[K5 s. 203]]</li>
  </ul>
  <h3>Where does each artery–vein pair pass?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vessel pair</th><th>Gap within the plexus</th></tr></thead><tbody>
    <tr><td>Iliolumbar</td><td>Between the L4 and L5 roots. [[K5 s. 203]]</td></tr>
    <tr><td>Superior gluteal</td><td>Between the lumbosacral trunk and S1, or between S1 and S2. [[K5 s. 203]]</td></tr>
    <tr><td>Inferior gluteal</td><td>Between S1 and S2, or between S2 and S3. [[K5 s. 203]]</td></tr>
    <tr><td>Internal pudendal</td><td>Between the sciatic nerve and the pudendal nerve. [[K5 s. 203]]</td></tr>
  </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="an04e-rotator">
  <h2>Branches passing above and below piriformis</h2>
  <p class="intro">The terminal branches of the sacral plexus are the sciatic and pudendal nerves (the pudendal nerve is S2–S4). [[K5 s. 202–204]] The collateral branches supply muscle, skin and the pelvic viscera. [[K5 s. 204]]</p>
  <div class="viz"><div class="viz-head"><h3>Find the deep gluteal muscles</h3></div><div data-viz="an04e_rotator"></div><p class="viz-cap" aria-live="polite"></p></div>

  <dl class="an04e-dallar">
    <dt>Superior gluteal nerve · L4, L5, S1</dt><dd>Only this nerve and the superior gluteal vessels pass through the part of the greater sciatic foramen above piriformis. [[K5 s. 204]] The nerve supplies gluteus medius, gluteus minimus and tensor fasciae latae. [[K5 s. 204]]</dd>
    <dt>Inferior gluteal nerve · L5, S1, S2</dt><dd>It leaves through the lower part of the same foramen and enters gluteus maximus on its deep surface. [[K5 s. 205]]</dd>
    <dt>Nerve to quadratus femoris · L4, L5, S1</dt><dd>It passes below piriformis and descends between the ischium and the sciatic nerve. [[K5 s. 204]] Behind the hip joint, deep to the gemelli and the obturator internus tendon, it reaches quadratus femoris. [[K5 s. 204]] It also supplies gemellus inferior and gives a fine branch to the hip joint. [[K5 s. 204]]</dd>
    <dt>Nerve to obturator internus · L5, S1, S2</dt><dd>It leaves through the greater sciatic foramen below piriformis and gives a branch to gemellus superior in the gluteal region. [[K5 s. 204]] As it crosses the ischial spine, the internal pudendal vessels lie medial to it and the sciatic nerve lies lateral. [[K5 s. 204]] It returns through the lesser sciatic foramen to the lateral wall of the ischiorectal fossa and reaches obturator internus. [[K5 s. 204]]</dd>
    <dt>Nerve to piriformis · S1, S2</dt><dd>It takes a short course to enter the pelvic surface of the muscle and sometimes divides into two branches. [[K5 s. 204]]</dd>
    <dt>Muscular branches to the pelvic floor · S4</dt><dd>Branches of the S4 trunk enter levator ani and coccygeus on their pelvic surface. [[K5 s. 205]] A fine perineal branch pierces coccygeus, enters the ischiorectal fossa and descends to the external anal sphincter. [[K5 s. 205]]</dd>
  </dl>
</section>

<section class="wrap blk ders-sec" id="an04e-kutan">
  <h2>Sensory distribution from the back of the thigh to the perineum</h2>
  <p class="intro">The posterior cutaneous nerve of the thigh (S1–S3) leaves the greater sciatic foramen below piriformis and medial to the sciatic nerve. [[K5 s. 205]]</p>
  <div class="viz"><div class="viz-head"><h3>From the gluteal fold to the calf</h3></div><div data-viz="an04e_kutan"></div><p class="viz-cap" aria-live="polite"></p></div>

  <ul class="ozet">
    <li><b>Back of the thigh and calf.</b> Descending to the middle of the calf, the posterior cutaneous nerve gives branches to the back of the thigh, the popliteal fossa and the upper calf. [[K5 s. 205]]</li>
    <li><b>Inferolateral buttock.</b> Its gluteal branches reach this area by turning round the lower border of gluteus maximus. [[K5 s. 205]]</li>
    <li><b>Perineum.</b> The perineal branch turns forwards below the ischial tuberosity and reaches the scrotum or labium majus. [[K5 s. 205]]</li>
    <li><b>Inferomedial buttock.</b> The perforating cutaneous nerve (S2, S3) pierces the sacrotuberous ligament and reaches the skin by turning round the lower border of gluteus maximus. [[K5 s. 205]] It sometimes arises from the posterior cutaneous nerve of the thigh or from the pudendal nerve. [[K5 s. 205]]</li>
  </ul>
  <div class="note"><b>Visceral collaterals.</b> The pelvic splanchnic nerves are white rami communicantes carrying parasympathetic fibres from S2 and S3, and sometimes S4. [[K5 s. 205]] These fibres join the autonomic plexuses supplying the pelvic organs. [[K5 s. 205]]</div>
</section>

<section class="wrap blk ders-sec" id="an04e-siyatik">
  <h2>Sheath, variation and deep relations of the sciatic nerve</h2>
  <p class="intro">The sciatic nerve (L4, L5, S1–S3), the largest peripheral nerve in the body, begins as a flat band slightly more than 1 cm wide. [[K5 s. 205]]</p>
  <div class="viz"><div class="viz-head"><h3>Two views at the level of piriformis</h3></div><div data-viz="an04e_siyatik"></div><p class="viz-cap" aria-live="polite"></p></div>

  <p>K5 links the fibres of the sciatic nerve to all the roots of the plexus and lists its segments as L4, L5, S1–S3. [[K5 s. 205]] The tibial and common peroneal components run in a common fibrous sheath and usually divide at the apex of the popliteal fossa. [[K5 s. 205]] The division may occur at any higher level, and the components may even leave the plexus separately. [[K5 s. 205]] In an early division, the common peroneal nerve usually pierces piriformis (10% of cases in the book). [[K5 s. 205]]</p>
  <ol class="iskelet">
    <li><b>Gluteal entry.</b> The sciatic nerve leaves the posterior wall of the pelvis below piriformis, through the greater sciatic foramen. [[K5 s. 206]] It passes just medial to the midpoint between the ischial tuberosity and the greater trochanter, then descends vertically in the midline of the posterior thigh to the apex of the fossa. [[K5 s. 206]]</li>
    <li><b>Structures anterior to the nerve.</b> From above downwards lie the posterior surface of the ischium → gemellus superior → obturator internus tendon → gemellus inferior → quadratus femoris → adductor magnus. [[K5 s. 206]] The nerve to quadratus femoris lies between the bone and the sciatic nerve. [[K5 s. 206]]</li>
    <li><b>Structures covering the nerve posteriorly.</b> Above, gluteus maximus covers the nerve. [[K5 s. 206]] Just distal to the muscle, the nerve lies under the fascia and can be injured by a minor wound. [[K5 s. 206]] Further down, the long head of biceps femoris crosses the surface of the nerve from medial to lateral. [[K5 s. 206]]</li>
  </ol>
  <div class="note"><b>Stump pain after above-knee amputation.</b> The arteria comitans, a branch of the inferior gluteal artery, runs down within the sciatic nerve. [[K5 s. 206]] K5 describes finding and ligating the vessel without cutting the nerve. [[K5 s. 206]] Otherwise nerve fibres may be included in the ligature as the vessel is tied, and this can cause severe pain in the stump. [[K5 s. 206]]</div>
</section>

<section class="wrap blk ders-sec" id="an04e-yuzey">
  <h2>Surface projection of the sciatic nerve</h2>
  <p class="intro">Two midpoints are used to draw the surface projection of the sciatic nerve. [[K5 s. 207]]</p>
  <div class="viz"><div class="viz-head"><h3>Choose the bony landmarks</h3></div><div data-viz="an04e_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>

  <ol class="iskelet">
    <li><b>First midpoint.</b> Find the midpoint of the distance between the posterior superior iliac spine, deep in the sacral dimple, and the tip of the ischial tuberosity. [[K5 s. 207]]</li>
    <li><b>Second midpoint.</b> Curve the line laterally and downwards so that it passes just medial to the midpoint between the ischial tuberosity and the greater trochanter. [[K5 s. 207]]</li>
    <li><b>Thigh.</b> From here continue vertically downwards in the midline of the posterior thigh. [[K5 s. 207]]</li>
  </ol>
</section>
<section class="wrap blk ders-sec" id="an04e-labat">
  <h2>Posterior block and the gluteal injection site</h2>
  <p class="intro">In the Labat approach, two bony landmarks help identify the entry point, and nerve stimulation helps to determine the response in the foot. [[K5 s. 207]]</p>
  <div class="viz"><div class="viz-head"><h3>Surface landmarks of the Labat approach</h3></div><div data-viz="an04e_labat"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>In the posterior approach, which K5 describes as common and reliable, the patient lies on the side with the knees flexed. [[K5 s. 207]] This time the starting line runs between the greater trochanter and the posterior superior iliac spine. [[K5 s. 207]] The entry point, 4–5 cm along the perpendicular from the midpoint of the line, directs the needle to the sciatic nerve. [[K5 s. 207]] The stimulation response described in the book is dorsiflexion of the foot. [[K5 s. 207]]</p>
  <p>The anterior, lateral and Raj approaches do not require the patient to be turned on to the side. [[K5 s. 207–208]] If a lumbar plexus block is also to be performed for anaesthesia or analgesia of the whole lower limb, the patient is already in the position suitable for the Labat approach. [[K5 s. 208]]</p>
  <h3>Why does the limit of the upper outer quadrant matter?</h3>
  <p>Sciatic injury after gluteal intramuscular injections has been reported so often that abandoning this site has been recommended. [[K5 s. 208]] The authors attribute these injuries to possible underestimation of the anatomical extent of the buttock. [[K5 s. 208]]</p>
  <ul class="ozet">
    <li><b>Quadrant.</b> The upper limit should include the iliac crest and the lateral limit the greater trochanter. [[K5 s. 208]] If only the prominence of the buttock is divided into four, the upper outer quadrant approaches the sciatic nerve. [[K5 s. 208]]</li>
    <li><b>Hand sign.</b> The area covered by the open hand, with the thumb and thenar eminence along the crest and the tip of the thumb on the anterior superior iliac spine, is the book's description of the safe area. [[K5 s. 208]]</li>
    <li><b>Line sign.</b> The other description is to stay in front of the line joining the greater trochanter and the posterior superior iliac spine. [[K5 s. 208]]</li>
  </ul>
  <p class="an04e-atlas"><b>Nerve Block Atlas</b> <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=subgluteal">Subgluteal sciatic block</a> · <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=popliteal">Popliteal sciatic block</a></p>
</section>

<section class="wrap blk ders-sec" id="an04e-tibial">
  <h2>Muscular branches and the course of the tibial nerve in the fossa</h2>
  <p class="intro">The sciatic nerve gives branches to the hip joint and the thigh muscles, and ends by dividing into the common peroneal nerve and the larger tibial nerve. [[K5 s. 209]]</p>
  <div class="viz"><div class="viz-head"><h3>Relation of nerve and vessels in the fossa</h3></div><div data-viz="an04e_tibial"></div><p class="viz-cap" aria-live="polite"></p></div>

  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Muscle or part of muscle</th><th>Origin and innervation</th></tr></thead><tbody>
    <tr><td>Semitendinosus, semimembranosus, long head of biceps femoris</td><td>The tibial component, on the medial side of the sciatic nerve, gives branches to the true hamstrings arising from the ischium. [[K5 s. 209]] In the 10% group with a proximal division, the branches come directly from the tibial nerve. [[K5 s. 209]]</td></tr>
    <tr><td>Adductor magnus</td><td>The ischial head can be regarded as a modified hamstring and receives tibial innervation. [[K5 s. 209]] The true adductor part, arising from the ischial ramus, is supplied by the obturator nerve. [[K5 s. 209]]</td></tr>
    <tr><td>Short head of biceps femoris</td><td>It arises from the back of the femoral shaft and is developmentally part of gluteus maximus. [[K5 s. 209]] It is not a hamstring and in this group is the only muscle supplied by the common peroneal component, which arises laterally. [[K5 s. 209]]</td></tr>
  </tbody></table></div>
  <ul class="ozet">
    <li><b>Origin and floor.</b> The tibial nerve (L4, L5, S1–S3) usually begins at the apex of the fossa, sometimes higher up, or even directly from the plexus. [[K5 s. 209]] As it descends it crosses the popliteal surface of the femur, the posterior surface of the knee capsule and popliteus, in that order. [[K5 s. 209]]</li>
    <li><b>Muscular cover.</b> Proximally, semimembranosus and semitendinosus cover the tibial nerve medially, and biceps femoris covers it laterally. [[K5 s. 209]] Below, the cover is formed by the two heads of gastrocnemius. [[K5 s. 209]]</li>
    <li><b>Crossing the vessels.</b> Because the popliteal vessels approach the fossa from the adductor hiatus slightly medially, the nerve is at first lateral to the vessels. [[K5 s. 209]] It crosses superficial to the vessels and lies medial to them at the lower end of the fossa. [[K5 s. 209]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="an04e-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="an04e-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an04e-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an04e-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an04e-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>How would you estimate the position of the sciatic nerve in a patient lying on their side? Describe the entry point of the Labat approach and the stimulation response you expect.</p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li>Describe the pelvic exit. The sciatic nerve carries L4–S3 fibres and usually leaves through the greater sciatic foramen below piriformis. [[K5 s. 205–206]]</li>
    <li>Start from the midpoint between the posterior superior iliac spine and the ischial tuberosity. [[K5 s. 207]] Carry the projection of the nerve downwards and laterally to just medial to the midpoint between the trochanter and the tuberosity, and from there to the midline of the posterior thigh. [[K5 s. 207]]</li>
    <li>In the Labat approach the patient lies on the side with the knees flexed. [[K5 s. 207]] Join the trochanter and the posterior superior iliac spine, and point out the entry 4–5 cm along the perpendicular from the midpoint of the line. [[K5 s. 207]]</li>
    <li>K5 describes dorsiflexion of the foot on stimulation in the correct position. [[K5 s. 207]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Place the three bony landmarks and draw the curve of the sciatic nerve. [[K5 s. 207]] Alongside it, draw the variant in which piriformis is pierced, and name the component that passes through the muscle. [[K5 s. 205]]</div>
  <div class="note plain"><b>Further questions</b><ul><li>Why can a superficial wound distal to the gluteal fold injure the nerve?</li><li>From which surfaces of the sciatic nerve do the branches to the true hamstrings and to the short head of biceps arise?</li><li>How does the relation of the tibial nerve to the popliteal vessels change along the fossa?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an04e-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The L4 and L5 fibres unite in the lumbosacral trunk, which joins S1 in front of the sacroiliac joint. [[K5 s. 202]]</li>
    <li>The superior gluteal nerve and vessels pass above piriformis. [[K5 s. 204]] Below it, the posterior cutaneous nerve of the thigh lies medial to the sciatic nerve. [[K5 s. 205]]</li>
    <li>The tibial and common peroneal components in a common sheath usually divide at the apex of the fossa. [[K5 s. 205]] The common peroneal component gives a branch to the short head of biceps from the lateral side. [[K5 s. 209]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="04e"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/04d">← Thoracic nerves and lumbar plexus</a><a href="#/dersler/anatomi/04f">Next: Popliteal fossa, nerves of the leg and foot, and lower limb dermatomes →</a></nav>
</section>`,
};
