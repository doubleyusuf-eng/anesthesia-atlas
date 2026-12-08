VERI.sorular = VERI.sorular || {};
VERI.sorular['an04f-1'] = {
  no: 1, kok: 'Popliteal fossa and calf', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 209–215]]',
  onermeler: [
    { t: 'The sural nerve passes behind the medial malleolus.', d: false, n: 'The sural nerve passes behind the lateral malleolus and runs to the lateral border of the foot. [[K5 s. 211]]' },
    { t: 'The branch to the medial head of gastrocnemius leaves the tibial nerve in a different direction from its other popliteal muscular branches.', d: true, n: 'The other popliteal muscular branches arise from the lateral border of the tibial nerve. [[K5 s. 211]]' },
    { t: 'Motor branches enter soleus only through its deep surface.', d: false, n: 'Of the two branches, one enters the superficial surface and the other the deep surface. [[K5 s. 213]]' },
    { t: 'The common peroneal nerve can be palpated against the neck of the fibula.', d: true, n: 'The common peroneal nerve winds round the neck of the fibula deep to peroneus longus. [[K5 s. 214]]' },
    { t: 'The sural communicating branch always joins the sural nerve.', d: false, n: 'When no junction forms, the branch runs independently to the lateral skin of the leg and ankle. [[K5 s. 215]]' },
  ],
};
VERI.sorular['an04f-2'] = {
  no: 2, kok: 'Dorsum and sole of the foot, and the ankle', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 211–218]]',
  onermeler: [
    { t: 'The branch to the first lumbrical arises from the first plantar digital nerve.', d: true, n: 'The first lumbrical receives its innervation from the medial plantar nerve by this route. [[K5 s. 213]]' },
    { t: 'The medial plantar nerve supplies the skin of the medial two thirds of the sole.', d: true, n: 'The same branch also supplies the plantar skin of the medial three and a half toes. [[K5 s. 213]]' },
    { t: 'The lateral terminal branch of the deep peroneal nerve carries sensation from the first web space.', d: false, n: 'The medial terminal branch carries sensation from this area. [[K5 s. 216]] The lateral branch goes to extensor digitorum brevis and the joints of the foot. [[K5 s. 217]]' },
    { t: 'Behind the medial malleolus the tibial nerve lies immediately posterior to the posterior tibial artery.', d: true, n: 'The nerve immediately behind the artery is the target of the posterior tibial block. [[K5 s. 217]]' },
    { t: 'The subcutaneous injection area for a superficial peroneal nerve block lies between the extensor hallucis tendon and the medial malleolus.', d: false, n: 'For the superficial peroneal nerve the lateral malleolar side is chosen; for the saphenous nerve, the medial malleolar side. [[K5 s. 218]]' },
  ],
};
VERI.sorular['an04f-3'] = {
  no: 3, kok: 'Pelvic passages and segments', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 218–221]]',
  onermeler: [
    { t: 'The pudendal nerve enters the perineum through the greater sciatic foramen.', d: false, n: 'It leaves the pelvis through the greater foramen and enters the perineum through the lesser foramen. [[K5 s. 218]]' },
    { t: 'The anococcygeal nerve pierces the sacrotuberous ligament.', d: true, n: 'The single trunk of the coccygeal plexus passes through this ligament to the skin over the coccyx. [[K5 s. 219]]' },
    { t: 'S2 contributes to the cutaneous sensation of the back of the thigh and the back of the leg.', d: true, n: 'The posterior surface of both regions is the S2 area. [[K5 s. 220]]' },
    { t: 'Ankle inversion is related to L4.', d: true, n: 'The book gives L4 for the invertors, and L5 and S1 for the evertors. [[K5 s. 221]]' },
    { t: 'The knee flexors receive their innervation from segments L5 and S1.', d: true, n: 'The segments for knee flexion are L5–S1, and for extension L3–L4. [[K5 s. 221]]' },
  ],
};

SAYFALAR['dersler/anatomi/04f'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 4 · Lesson 04f',
  baslik: 'Popliteal fossa, nerves of the leg and foot, and dermatomes of the lower limb',
  lede: 'Follow the nerves from behind the knee to the toes. Then match the nerves passing to the perineum, areas of cutaneous sensation and movements to their roots.',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an04f-fossa"><span>01</span>Fossa</button>
  <button type="button" data-scroll="an04f-baldir"><span>02</span>Calf</button>
  <button type="button" data-scroll="an04f-taban"><span>03</span>Sole</button>
  <button type="button" data-scroll="an04f-peroneal"><span>04</span>Peroneal nerves</button>
  <button type="button" data-scroll="an04f-bilek"><span>05</span>Ankle</button>
  <button type="button" data-scroll="an04f-pelvis"><span>06</span>Pelvis and perineum</button>
  <button type="button" data-scroll="an04f-segment"><span>07</span>Segments</button>
  <button type="button" data-scroll="an04f-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an04f-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an04f-ozet"><span>10</span>Summary</button>
</nav>

<section class="wrap blk ders-sec" id="an04f-fossa">
<h2>Telling the two nerves apart behind the knee</h2>
<p class="intro">In the popliteal fossa the tibial nerve crosses the vessels superficially, whereas the common peroneal nerve follows the medial border of biceps femoris towards the fibula. [[K5 s. 209]] [[K5 s. 214]]</p>
<div class="viz"><div data-viz="an04f_fossa"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Reading the fossa from behind</h3>
<ul><li><b>Muscular cover.</b> Above, semimembranosus and semitendinosus cover the medial side of the nerve and biceps femoris the lateral side. [[K5 s. 209]] Below, the two heads of gastrocnemius cover the nerve. [[K5 s. 209]]</li>
<li><b>Floor.</b> From proximal to distal the floor is the popliteal surface of the femur, the back of the knee capsule and popliteus. [[K5 s. 209–210]] The bony landmarks are the adductor tubercle and the lateral femoral condyle. [[K5 s. 210]]</li>
<li><b>Vessels.</b> The popliteal artery and vein enter through the adductor hiatus close to the medial side. [[K5 s. 209–210]] The tibial nerve lies lateral to the vessels above, but has crossed to their medial side at the lower end. [[K5 s. 209]] In a superficial dissection the small saphenous vein and the sural nerve are also seen. [[K5 s. 210]]</li></ul>
<h3>The three groups of branches of the tibial nerve</h3>
<ul><li><b>Muscular.</b> Popliteus, gastrocnemius, soleus and plantaris receive tibial branches. [[K5 s. 209–210]] Apart from the branch to the medial head of gastrocnemius, all the muscular branches arise from the lateral border of the nerve. [[K5 s. 211]]</li>
<li><b>Cutaneous.</b> The sural nerve (L5, S1, S2) emerges between the heads of gastrocnemius and pierces the deep fascia at mid-calf level on the back of the leg. [[K5 s. 211]] After receiving the communicating branch of the common peroneal nerve it passes behind the lateral malleolus and follows the lateral border of the foot to the fifth toe. [[K5 s. 211]] Its sensory area is the posterolateral aspect of the distal third of the calf, plus the lateral side of the foot and fifth toe. [[K5 s. 211]]</li>
<li><b>Articular.</b> The articular branch of the tibial nerve in the fossa goes to the knee. [[K5 s. 210]]</li></ul>
<div class="note"><b>Popliteal sciatic block.</b> A direct posterior approach or a lateral approach is possible. [[K5 s. 211]] At this level the sciatic nerve has usually divided, so the book recommends locating and blocking the two terminal branches separately. [[K5 s. 211]]</div>
<nav class="an04f-atlas" aria-label="Nerve Block Atlas"><a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=popliteal">Popliteal sciatic block ↗</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=ipack">iPACK block ↗</a></nav>
</section>

<section class="wrap blk ders-sec" id="an04f-baldir">
<h2>The tibial nerve and posterior tibial vessels in the calf</h2>
<p class="intro">As the tibial nerve descends vertically in the calf, the posterior tibial vessels that accompany it pass from one side of the nerve to the other. [[K5 s. 211]]</p>
<div class="viz"><div data-viz="an04f_baldir"></div><p class="viz-cap" aria-live="polite"></p></div>
<ol><li><b>Lower border of popliteus.</b> The nerve passes under the tendinous arch of origin of soleus and runs down on tibialis posterior. [[K5 s. 211]] Above, the muscle bellies of gastrocnemius and soleus cover the nerve. [[K5 s. 211]]</li>
<li><b>Arc of the vessels.</b> As the anterior tibial vessels branch off and pass over the upper border of the interosseous membrane, they draw the vessels laterally. [[K5 s. 211]] The posterior tibial vessels start lateral to the nerve; just below popliteus they cross deep (anterior) to the nerve and descend on its medial side. [[K5 s. 211]]</li>
<li><b>Distal leg.</b> The nerve now runs directly on the posterior surface of the shaft of the tibia, and in the distal third lies just beneath the deep fascia. [[K5 s. 211]] In a posterior dissection, flexor digitorum longus and flexor hallucis longus are identified beside tibialis posterior, and peroneus longus and the peroneal artery laterally. [[K5 s. 212]]</li></ol>
<h3>Branches from calf to ankle</h3>
<ul><li><b>Muscles.</b> Tibialis posterior, flexor digitorum longus, flexor hallucis longus and soleus receive branches from the tibial nerve. [[K5 s. 211–213]] Two branches reach soleus, one entering its superficial surface and the other its deep surface. [[K5 s. 213]]</li>
<li><b>Skin and joint.</b> The medial calcaneal nerve pierces the flexor retinaculum and supplies the skin on the medial side of the sole. [[K5 s. 213]] The articular branch reaches the ankle joint. [[K5 s. 213]]</li>
<li><b>Termination.</b> Behind the medial malleolus, beneath the flexor retinaculum, the tibial nerve divides into the medial and lateral plantar nerves. [[K5 s. 211]] Its surface marking is a vertical line through the midpoint between the medial malleolus and the Achilles tendon. [[K5 s. 211]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="an04f-taban">
<h2>Two distributions in the sole</h2>
<p class="intro">The larger terminal branch of the tibial nerve is the medial plantar nerve, and its distribution resembles that of the median nerve in the hand. [[K5 s. 213]] The distribution of the smaller lateral plantar branch resembles that of the ulnar nerve. [[K5 s. 213]]</p>
<div class="viz"><div data-viz="an04f_taban"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Medial plantar nerve</h3>
<ul><li><b>Course.</b> Starting beneath the flexor retinaculum, the nerve passes with the medial plantar vessels deep to abductor hallucis. [[K5 s. 213]] It lies between this muscle and flexor digitorum brevis and, after giving its muscular branches, divides into the plantar digital branches. [[K5 s. 213]]</li>
<li><b>Muscles.</b> Abductor hallucis, flexor digitorum brevis, flexor hallucis brevis and the first lumbrical receive branches from the medial plantar nerve. [[K5 s. 213]] The branch to the first lumbrical arises from the first plantar digital nerve. [[K5 s. 213]] Compared with the median nerve there are two differences: one lumbrical instead of two, and flexor digitorum brevis instead of an opponens muscle. [[K5 s. 213]]</li>
<li><b>Skin.</b> The medial two thirds of the sole and the plantar surface of the medial three and a half toes belong to this branch. [[K5 s. 213]]</li></ul>
<h3>Lateral plantar nerve</h3>
<ul><li><b>Superficial course.</b> Emerging from beneath abductor hallucis, the nerve passes with the lateral plantar vessels between flexor digitorum brevis in the first layer and flexor accessorius in the second layer. [[K5 s. 213]] It reaches the base of the fifth toe and gives plantar digital branches on the lateral side of the foot. [[K5 s. 213]]</li>
<li><b>Deep return.</b> The deep branch, with the vessels, crosses the sole in the opposite direction between adductor hallucis in the third layer and the interossei in the fourth layer. [[K5 s. 213]]</li>
<li><b>Muscles.</b> All the interossei, the second to fourth lumbricals, adductor hallucis, flexor digiti minimi brevis, flexor accessorius and abductor digiti minimi receive branches from the lateral plantar nerve. [[K5 s. 213–214]] Thus all the small muscles of the sole, apart from the four supplied by the medial plantar branch, fall into this group. [[K5 s. 213–214]]</li>
<li><b>Skin.</b> The lateral third of the sole and the plantar surface of the lateral one and a half toes belong to this branch. [[K5 s. 214]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="an04f-peroneal">
<h2>From the neck of the fibula to the dorsum of the foot</h2>
<p class="intro">The common peroneal nerve (L4, L5, S1, S2) is about half the diameter of the tibial nerve and can be palpated against the neck of the fibula. [[K5 s. 214]]</p>
<div class="viz"><div data-viz="an04f_peroneal"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Starting at the apex of the fossa or higher, the nerve runs obliquely downwards between biceps femoris and the lateral head of gastrocnemius. [[K5 s. 214]] The biceps tendon and the lateral collateral ligament are landmarks for this region. [[K5 s. 214]] It winds round the neck of the fibula deep to peroneus longus and divides there into deep and superficial branches. [[K5 s. 214–215]] The book describes it as the only nerve in the lower limb that can be palpated. [[K5 s. 214]]</p>
<h3>Branches of the common trunk</h3>
<ul><li><b>Sural communicating branch.</b> It arises in the fossa, crosses the lateral head of gastrocnemius, joins the sural nerve and is distributed with it. [[K5 s. 215]] The junction sometimes does not form, and the branch then runs independently to the lateral skin of the leg and ankle. [[K5 s. 215]]</li>
<li><b>Lateral cutaneous nerve of the calf.</b> It also leaves in the fossa and descends over the lateral head, supplying the anterolateral and posterolateral skin of the upper calf. [[K5 s. 215]]</li>
<li><b>Articular and terminal branches.</b> The articular branch goes to the knee; the terminal branches are the deep peroneal (anterior tibial) and superficial peroneal (musculocutaneous) nerves. [[K5 s. 215]]</li></ul>
<h3>Deep peroneal nerve</h3>
<ol><li><b>Proximal.</b> It starts between the neck of the fibula and peroneus longus, and passes deep to the upper part of extensor digitorum longus to lie in front of the interosseous membrane. [[K5 s. 215]] At this level tibialis anterior is its medial neighbour and extensor digitorum longus its lateral neighbour. [[K5 s. 215]]</li>
<li><b>Middle and distal.</b> Extensor hallucis longus, arising from the second and third quarters of the shaft of the fibula medial to extensor digitorum longus, becomes the new lateral neighbour of the nerve. [[K5 s. 215]] With tibialis anterior remaining medial, the nerve descends on the membrane to the distal third of the anterior surface of the tibia. [[K5 s. 215]] In front of the ankle the tendon of extensor hallucis longus, running to the great toe, crosses the nerve obliquely from lateral to medial. [[K5 s. 215]]</li>
<li><b>Vessels.</b> The anterior tibial vessels pass above the membrane, whereas the nerve comes from the neck of the fibula. [[K5 s. 215]] On the membrane the vessels lie first medial to the nerve, behind it at mid-leg level, and again medial to it in the lower third. [[K5 s. 215]]</li>
<li><b>Motor and articular branches.</b> Tibialis anterior, extensor hallucis longus, extensor digitorum longus and peroneus tertius receive motor branches, and the articular branch goes to the ankle. [[K5 s. 215]]</li>
<li><b>Dorsum of the foot.</b> The medial terminal branch runs lateral to the dorsalis pedis artery and accompanies it until the artery passes deeply between the bases of the first and second metatarsals. [[K5 s. 216]] It divides into two branches in the first web space and supplies only the adjacent dorsal skin of the great toe and second toe. [[K5 s. 216–217]] The lateral terminal branch passes beneath extensor digitorum brevis, supplies the muscle and gives fine branches to the joints of the foot. [[K5 s. 217]]</li></ol>
<p>In an anterior dissection, the subcutaneous surface of the tibia, tibialis anterior and the extensor retinaculum help with orientation. [[K5 s. 216]] The saphenous branch of the femoral nerve is seen on the medial side of the leg, and the deep peroneal nerve with the anterior tibial artery. [[K5 s. 216]]</p>
<h3>Superficial peroneal nerve</h3>
<p>The nerve follows the septum between the peroneal and extensor muscles. [[K5 s. 217]] Its lateral neighbour is first peroneus longus and then peroneus brevis, and its medial neighbour is extensor digitorum longus throughout its course. [[K5 s. 217]] It gives motor branches to both peroneal muscles and cutaneous branches to the lower lateral part of the leg. [[K5 s. 217]]</p>
<ul><li><b>Medial terminal branch.</b> It passes in front of the ankle; one branch goes to the medial border of the great toe, and the other divides in two to reach the adjacent dorsal sides of the second and third toes. [[K5 s. 217]]</li>
<li><b>Lateral terminal branch.</b> It is distributed to the dorsum of the foot and, by two dorsal digital branches, to the facing sides of the third and fourth toes and of the fourth and fifth toes. [[K5 s. 217]]</li></ul>
<div class="note"><b>Two exceptions on the dorsum of the toes.</b> The outer border of the fifth toe belongs to the sural nerve, the first web space to the deep peroneal nerve, and the rest of the area to the superficial peroneal nerve. [[K5 s. 217]] Laterally, the area of the sural nerve may overlap markedly into the superficial peroneal area. [[K5 s. 217]]</div>
</section>

<section class="wrap blk ders-sec" id="an04f-bilek">
<h2>Surface landmarks of the five nerves at the ankle</h2>
<p class="intro">The posterior tibial, sural, deep peroneal, superficial peroneal and saphenous nerves pass close to the malleoli. [[K5 s. 217]] The surgical field determines which of them are blocked. [[K5 s. 217]]</p>
<div class="viz"><div data-viz="an04f_bilek"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Sequence from the tip of the medial malleolus laterally.</b> Tibialis posterior tendon → flexor digitorum longus tendon → posterior tibial vein → posterior tibial artery → tibial nerve → flexor hallucis longus tendon. [[K5 s. 211–212]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nerve</th><th>Site described in the book</th></tr></thead><tbody>
<tr><td>Posterior tibial</td><td>Immediately posterior to the medial malleolus, the nerve lies just behind the posterior tibial artery. [[K5 s. 217]] The book describes 7–10 mL of local anaesthetic here, and notes that a smaller volume may be used if paraesthesia occurs during needle placement. [[K5 s. 217]]</td></tr>
<tr><td>Sural</td><td>Subcutaneous infiltration is given between the lateral malleolus and the Achilles tendon. [[K5 s. 218]]</td></tr>
<tr><td>Deep peroneal</td><td>The injection is made immediately lateral to the extensor hallucis tendon. [[K5 s. 218]]</td></tr>
<tr><td>Superficial peroneal</td><td>A subcutaneous injection is made between the extensor hallucis tendon and the lateral malleolus. [[K5 s. 218]]</td></tr>
<tr><td>Saphenous</td><td>Subcutaneous infiltration is given between the extensor hallucis tendon and the medial malleolus, avoiding injection into the saphenous vein. [[K5 s. 218]]</td></tr></tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="an04f-pelvis">
<h2>From the sciatic foramina to the perineum</h2>
<p class="intro">You can follow the turn that the pudendal nerve makes to reach the perineum around the ischial spine. [[K5 s. 218–219]]</p>
<div class="viz"><div data-viz="an04f_pelvis"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Course of the pudendal nerve</h3>
<ol><li><b>Leaving the pelvis.</b> The pudendal nerve (S2–S4), the main nerve of the perineum, is the lower main branch of the sacral plexus and is much smaller than its neighbour, the sciatic nerve. [[K5 s. 218]] It leaves through the greater sciatic foramen below piriformis. [[K5 s. 218]]</li>
<li><b>Gluteal turn.</b> The internal pudendal vessels lie lateral to the nerve. [[K5 s. 218]] The nerve stays in the gluteal region only long enough to cross behind the ischial spine, then enters the perineum through the lesser sciatic foramen. [[K5 s. 218]]</li>
<li><b>Alcock's canal.</b> On the lateral wall of the ischioanal (ischiorectal) fossa, the nerve and vessels run in a special fascial compartment on the medial surface of obturator internus. [[K5 s. 218–219]] The nerve reaches the deep perineal space and the skin of the external genitalia. [[K5 s. 218–219]]</li></ol>
<h3>Branches leaving the canal</h3>
<ul><li><b>Inferior rectal.</b> This is the first branch; it crosses the fossa and supplies the external anal sphincter and perianal skin. [[K5 s. 219]]</li>
<li><b>Perineal.</b> It is the larger of the two terminal branches and divides at once into two. [[K5 s. 219]] The deep branch goes in the deep perineal space to the urethral sphincter, ischiocavernosus, bulbospongiosus, and the superficial and deep transverse perineal muscles. [[K5 s. 219]] The superficial branch reaches the posterior skin of the scrotum. [[K5 s. 219]]</li>
<li><b>Dorsal nerve of the penis or clitoris.</b> It passes through the deep perineal space and pierces the perineal membrane near its apex. [[K5 s. 219]] In the penis it also pierces the suspensory ligament and supplies the dorsal surface. [[K5 s. 219]] In the drawing of the female distribution, the ischial tuberosity is shown as the bony landmark, and the inferior rectal, perineal and dorsal clitoral branches are shown separately. [[K5 s. 218]]</li></ul>
<h3>What passes through which opening?</h3>
<p>The sacrospinous and sacrotuberous ligaments close the greater and lesser sciatic notches to form the corresponding foramina. [[K5 s. 219–220]] The largest structure passing through the greater foramen is piriformis, and it divides the opening in two. [[K5 s. 219–220]]</p>
<ul><li><b>Above piriformis.</b> The superior gluteal vessels and nerve pass through the foramen here. [[K5 s. 219]]</li>
<li><b>Below piriformis, from lateral to medial.</b> The sciatic nerve, with the nerve to quadratus femoris deep to it and the posterior cutaneous nerve of the thigh superficial to it, then the inferior gluteal nerve and inferior gluteal vessels. [[K5 s. 219]] These five structures pass behind the ischium and either stay in the buttock or descend into the thigh. [[K5 s. 219]] More medially, in order, are the nerve to obturator internus, the internal pudendal vessels and the pudendal nerve. [[K5 s. 219]]</li>
<li><b>Lesser foramen.</b> These three medial structures cross the sacrospinous ligament or the ischial spine and enter the lesser foramen at once. [[K5 s. 219]] The only additional structure joining them is the tendon of obturator internus. [[K5 s. 219]]</li>
<li><b>Gluteal neighbours.</b> When gluteus maximus is lifted, gluteus medius, piriformis, obturator internus and the gemelli, the greater trochanter and quadratus femoris serve as landmarks for these passages. [[K5 s. 220]]</li></ul>
<div class="note"><b>Coccygeal plexus.</b> Part of S4 and the whole of S5 and Co1 join this small plexus. [[K5 s. 219]] Its single trunk, the anococcygeal nerve, pierces the sacrotuberous ligament and reaches the skin over the coccyx. [[K5 s. 219]]</div>
</section>

<section class="wrap blk ders-sec" id="an04f-segment">
<h2>Matching dermatomes and myotomes</h2>
<p class="intro">On the front of the thigh the dermatomes are arranged from top to bottom as L1, L2 and L3, whereas the back of the thigh and back of the leg lie in the S2 area. [[K5 s. 220]]</p>
<div class="viz"><div data-viz="an04f_segment"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Identifying the nerve root from the skin area</h3>
<ul><li><b>Front of the leg.</b> The anteromedial surface is the L4 area; the anterolateral surface and the medial side of the foot are the L5 area. [[K5 s. 220]]</li>
<li><b>Foot and back of the leg.</b> The lateral side and sole of the foot are the S1 area, and the back of the leg and thigh the S2 area. [[K5 s. 220]]</li>
<li><b>Buttock and perineum.</b> The buttock and perianal region are the S3–S4 area. [[K5 s. 220]] The back of the scrotum or vulva is supplied by S3, and the front by L1. [[K5 s. 221]]</li></ul>
<h3>From movement to root</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Joint</th><th>Movement and segment</th></tr></thead><tbody>
<tr><td>Hip</td><td>Flexion, adduction and medial rotation are related to L2–L3. [[K5 s. 221]] Extension, abduction and lateral rotation are related to L3–L4. [[K5 s. 221]]</td></tr>
<tr><td>Knee</td><td>The extensors receive innervation from L3–L4 and the flexors from L5–S1. [[K5 s. 221]]</td></tr>
<tr><td>Ankle</td><td>The dorsiflexors receive innervation from L4–L5 and the plantar flexors from S1–S2. [[K5 s. 221]] The invertors are related to L4 and the evertors to L5–S1. [[K5 s. 221]]</td></tr></tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="an04f-p1">
<h2>Part I · Multiple true–false</h2>
<p>Answer each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="an04f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04f-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an04f-p2">
<h2>Part II · SOE 1 · Applied anatomy</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>An intervention is planned on the plantar surface of the great toe and the first dorsal web space. How would you trace the nerves of these two areas, starting from their landmarks at the ankle?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet"><li>The medial plantar nerve supplies the plantar surface of the great toe. [[K5 s. 213]] Find the main trunk behind the medial malleolus, beneath the flexor retinaculum, immediately behind the posterior tibial artery. [[K5 s. 211]] [[K5 s. 217]]</li>
<li>Follow the medial plantar branch deep to abductor hallucis, between this muscle and flexor digitorum brevis, as far as the plantar digital branches. [[K5 s. 213]]</li>
<li>For the first dorsal web space, find the deep peroneal nerve immediately lateral to the extensor hallucis tendon. [[K5 s. 218]] Follow the medial terminal branch lateral to the dorsalis pedis artery to the facing surfaces of the great toe and second toe. [[K5 s. 216–217]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Mark the medial malleolus and the Achilles tendon, and put the six structures behind the malleolus in order. [[K5 s. 211–212]]</div>
<div class="note plain"><b>Follow-up questions</b><ul><li>Why do you look for the two branches separately with a popliteal approach?</li><li>Which nerve do you assess on the lateral border of the fifth toe?</li><li>What are the roots of ankle dorsiflexion and plantar flexion?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an04f-ozet">
<h2>Summary</h2><ul class="ozet">
<li>The popliteal fossa usually contains two separated terminal branches, and the common peroneal branch winds round the neck of the fibula. [[K5 s. 211]] [[K5 s. 214]]</li>
<li>The medial and lateral plantar nerves share the sole, and the deep peroneal nerve supplies the first dorsal web space. [[K5 s. 213–214]] [[K5 s. 216–217]]</li>
<li>The pudendal nerve leaves through the greater sciatic foramen and passes behind the ischial spine to reach the lesser foramen and then Alcock's canal. [[K5 s. 218–219]]</li>
<li>On the front of the leg L4 is medial and L5 lateral; the back belongs to S2. [[K5 s. 220]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="04f"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/04e">← Sacral plexus and sciatic nerve</a><a href="#/dersler/anatomi/05">Next: Autonomic nervous system →</a></nav>
</section>`,
};
