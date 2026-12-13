VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36e_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['harita', 'Which operation, which block?'],
    ['rektus', 'Rectus sheath'],
    ['ilio', 'Ilioinguinal'],
    ['tap', 'TAP'],
    ['penil', 'Penile and pudendal'],
    ['interkostal', 'Intercostal'],
    ['pvb', 'Paravertebral'],
    ['esp', 'Erector spinae'],
    ['yuz', 'Face: superficial blocks'],
    ['derin', 'Maxillary, mandibular, nasal'],
    ['kulak', 'Ear'],
    ['skalp', 'Occipital and scalp'],
    ['boyun', 'Neck'],
    ['ivra', 'IVRA and infiltration'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/36e'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 36 · Lesson 36e · Miller supplement',
    baslik: 'Paediatric truncal blocks (rectus sheath, ilioinguinal, TAP, penile, PVB/ESP), head and neck blocks and IVRA',
    lede: `Truncal operations are among the most common in children. ${K8(844)} Ultrasound shows the target plane in the abdominal wall and, in some blocks, can reduce the volume of local anaesthetic needed. ${K8('844–847')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36e-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36e-harita">
  <h2>Which operation, which block?</h2>
  <p class="intro">For truncal surgery the traditional choice is a central neuraxial block. ${K8(844)} Abdominal wall blocks give adequate analgesia for minor abdominal surgery. ${K8(844)}</p>
  ${sekil('harita', 'Choose the operation, see the target area', `The shaded areas are schematic, not a dermatome map. ${K8('845–851')} ${K8(854)}`)}
  <p>A central block can cause unwanted motor block, urinary retention, itching, nausea and vomiting. ${K8(844)} Spinal cord injury and epidural haematoma are also possible. ${K8(844)} Ultrasound has increased the use of abdominal wall blocks in children. ${K8(844)}</p>
  <p>For adult techniques see the lessons on <a href="#/dersler/klinik/23h">abdominal wall blocks</a> and <a href="#/dersler/klinik/23g">thoracic wall blocks</a>. Weight-based maximum doses of the drugs are in <a href="#/dersler/klinik/36b">Lesson 36b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-rektus">
  <h2>Rectus sheath (paraumbilical) block</h2>
  <p class="intro">The target is the terminal branch of the tenth intercostal nerve, which carries sensation around the umbilicus. ${K8(845)} The drug is injected into the narrow space between the rectus muscle and the posterior sheath. ${K8(845)}</p>
  ${sekil('rektus', 'The needle rests against the posterior sheath and the muscle rises', `Schematic cross-section; thicknesses are not to scale. ${K8(845)}`)}
  <p><b>Use:</b> umbilical and other midline incisions, umbilical and epigastric hernia, laparoscopy, pyloromyotomy. ${K8(845)}</p>
  <div class="cols">
    <div class="card">
      <h3>Steps with ultrasound</h3>
      <ol>
        <li>Place a high-frequency linear or hockey-stick probe transversely at the level of the umbilicus. ${K8(845)}</li>
        <li>Identify the rectus muscle, the anterior and posterior sheaths and the peritoneum. ${K8(845)} The sheath and the parietal peritoneum are hyperechoic. ${K8(845)}</li>
        <li>Advance a 27 G needle medially in the plane of the image. ${K8(845)} For longitudinal spread, pass the superficial fascia and advance to the deep fascia. ${K8(845)}</li>
        <li>The space is narrow; confirm its position by hydrodissection. ${K8(845)}</li>
        <li>Inject the drug: a biconvex black shadow forms. ${K8(845)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Dose and entry</h3>
      <ul>
        <li>One entry on each side of the umbilicus is needed. ${K8(845)}</li>
        <li>0.2–0.5% long-acting local anaesthetic; the total volume given on both sides is <b>0.1–0.5 mL/kg</b>. ${K8(845)}</li>
        <li>The volume given in the ultrasound steps is <b>0.1 mL/kg</b>. ${K8(845)}</li>
        <li>To feel the planes, use a short-bevel needle at a 45° angle. ${K8(845)}</li>
      </ul>
    </div>
  </div>
  ${sekil('konum', 'Where is the needle tip? Ultrasound and fascial click', `Percentages are shown exactly as reported in the book. The totals are 99.5% for ultrasound and 99.4% for the fascial click. ${K8(845)}`)}
  <p>Ultrasound can prevent peritoneal puncture and variability in needle position. ${K8(845)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-ilio">
  <h2>Ilioinguinal and iliohypogastric block</h2>
  <p class="intro">Three nerves supply sensation to the groin: the ilioinguinal, iliohypogastric and genitofemoral nerves. ${K8(845)} In half of patients the sensory supply to the inguinal canal comes solely from the genital branch of the genitofemoral nerve (the external spermatic nerve in males). ${K8(845)}</p>
  ${sekil('ilio', 'Umbilicus–ASIS line and weight-based volume', `The volumes are for 0.25% levobupivacaine. ${K8(846)} The ultrasound (US) cross-section and the surface diagram are schematic. ${K8('845–846')}`)}
  <p><b>Use:</b> groin surgery, mainly inguinal hernia and hydrocele. ${K8(845)} For full analgesia in orchidopexy, an additional injection around the genitofemoral nerve or scrotal infiltration is needed. ${K8(845)}</p>
  <div class="cols">
    <div class="card">
      <h3>Fascial click (blind)</h3>
      <ul>
        <li>Landmarks: the umbilicus, the ipsilateral ASIS (anterior superior iliac spine), the midpoint of the inguinal ligament. ${K8(845)}</li>
        <li>Divide the line from the umbilicus to the ASIS into four; enter with a short-bevel needle where the first quarter, nearest the ASIS, ends. ${K8('845–846')}</li>
        <li>In the book the three nerves lie in the same plane near the superficial inguinal ring formed by the external oblique aponeurosis. ${K8(845)} This is the rationale for a single injection. ${K8(845)}</li>
        <li>The book reports a <b>failed block in 85% of cases</b> and incorrect needle placement in 45%. ${K8(846)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ultrasound (the book's preference)</h3>
      <ul>
        <li>Place a high-frequency linear or hockey-stick probe next to the ASIS, towards the umbilicus. ${K8(846)}</li>
        <li>Two muscles are often seen here: internal oblique and transversus abdominis. ${K8(846)} The external and internal obliques may form a common aponeurosis, and sometimes three layers are distinguished. ${K8(846)}</li>
        <li>The nerves are two hypoechoic structures between these two muscles. ${K8(846)}</li>
        <li>The needle may advance in or out of the plane of the image. ${K8(846)} In the step-by-step description a 27 G needle is advanced in plane and, after aspiration, <b>0.1 mL/kg</b> is injected. ${K8(846)}</li>
      </ul>
    </div>
  </div>
  <p>In Willschke's comparison, 0.19 mL/kg was used with ultrasound and 0.3 mL/kg with the fascial click. ${K8(846)} With ultrasound the ideal volume was found to be at least 0.075 mL/kg. ${K8(846)}</p>
  <p>Without naming the drug, the book gives 2.5 mg/kg for a long-acting local anaesthetic. ${K8('845–846')} This value exceeds the limit for plain bupivacaine (2 mg/kg) in the table of the same chapter; use the drug-specific limit. ${K8(820)} The block can be performed bilaterally if surgery requires. ${K8(846)}</p>
  <p><b>Risks:</b> intravascular injection (very low), passing through the three muscle layers into the peritoneal cavity or organs. ${K8(845)} Unwanted femoral block has been reported in up to 10%. ${K8(845)} With the fascial click the bowel may be injured. ${K8(846)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-tap">
  <h2>Transversus abdominis plane (TAP) block</h2>
  <p class="intro">A single injection spreads between the internal oblique and the transversus abdominis muscle. ${K8(846)} The aim is to block the T9–T12 thoracoabdominal nerves and the ilioinguinal–iliohypogastric nerves together. ${K8(846)}</p>
  ${sekil('tap', 'Three muscles, two “pops”, one plane', `Schematic section. ${K8('846–847')}`)}
  <div class="cols">
    <div class="card">
      <h3>Blind technique</h3>
      <p>The entry point is in the triangle of Petit: the area between the iliac crest, latissimus dorsi and the external oblique. ${K8(846)} The first pop is felt at the fascia of the external oblique, the second when the internal oblique is passed. ${K8(846)} It is described as easy to perform with few complications. ${K8(846)}</p>
    </div>
    <div class="card">
      <h3>Ultrasound (recommended in children)</h3>
      <p>Slide a high-frequency linear or hockey-stick probe laterally from beside the umbilicus and count the three muscles. ${K8(847)} The needle advances in the plane of the image; the space opens as the transversus abdominis muscle is pushed deeper. ${K8(847)} The nerve need not be seen; the muscle layers are enough. ${K8('846–847')}</p>
    </div>
  </div>
  <p>The book places the probe on the midclavicular line between the iliac crest and the last rib. ${K8(846)} In the step-by-step description, however, the injection site is the midaxillary line. ${K8(847)}</p>
  <p><b>Which block for hernia surgery?</b> When both blocks were done with ultrasound, the ilioinguinal–iliohypogastric block gave better postoperative analgesia. ${K8(847)} A possible reason is that TAP does not adequately cover the genital branch of the genitofemoral nerve. ${K8(847)}</p>
  <p>A large prospective study found TAP safe in children with very few complications; pharmacokinetic data also support its safety in neonates. ${K8(847)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-penil">
  <h2>Penile surgery: penile and pudendal block</h2>
  <p class="intro">Circumcision and penile surgery are mostly day cases, but may need strong analgesia for 12–24 hours. ${K8(847)} The dorsal nerve of the penis, a terminal branch of the pudendal nerve, provides most of the sensory supply. ${K8(847)}</p>
  ${sekil('penil', 'The path to the subpubic space', `The sagittal section is schematic. The percentage is not a depth measurement. Entry at the midline may injure the dorsal artery. ${K8('847–848')}`)}
  <div class="cols">
    <div class="card">
      <h3>Subpubic penile block</h3>
      <ul>
        <li>The target is the <b>two separate compartments</b> of the subpubic space behind Scarpa's fascia. ${K8(847)}</li>
        <li>Apply gentle traction to the penis: the fascia is tensed and the click is easier to feel. ${K8(847)} Advance the needle perpendicular to the skin. ${K8(847)}</li>
        <li>The drug should flow without resistance. ${K8(847)} Long-acting local anaesthetic, <b>0.1 mL/kg to each side</b>, maximum 5 mL. ${K8(847)}</li>
        <li>Ultrasound can confirm that Scarpa's fascia has been passed. ${K8(848)} Compared with the fascial click, it reduces pain in the first hours and delays the need for the first dose of analgesia. ${K8(848)}</li>
        <li>The learning curve is short. ${K8(848)} To reduce failure, a ventral injection to the perineal nerve can be added. ${K8(848)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Indications and contraindications</h3>
      <ul>
        <li><b>Elective:</b> circumcision, phimosis. ${K8(848)} <b>Emergency:</b> reduction of paraphimosis, release of skin caught in a zip. ${K8(848)}</li>
        <li><b>Absolute contraindications:</b> using adrenaline (epinephrine) and skin infection at the site of the procedure. ${K8(848)}</li>
        <li><b>Do not enter at the midline:</b> the dorsal artery may be injured. ${K8(848)} Injection into the corpus cavernosum is equivalent to intravascular injection. ${K8(848)}</li>
        <li>Morbidity is negligible when the local anaesthetic contains no adrenaline. ${K8(848)} Complications have been reported, however, with infiltration beneath Buck's fascia. ${K8(848)}</li>
      </ul>
    </div>
  </div>
  <h3>Pudendal block: volume determines the numb area</h3>
  <p>Because the effect of penile block is variable, some teams advocate pudendal block for circumcision. ${K8(848)} The pudendal nerve carries the motor and sensory fibres of the pelvis, including the external genitalia. ${K8(848)} With sufficient volume, a single injection can block the dorsal and perineal branches together. ${K8(848)}</p>
  ${sekil('pudendal', 'Increase the volume, watch the spread', `The areas are schematic. The book reports the distribution only for 0.1 and 0.3–0.4 mL/kg. ${K8(848)}`)}
  <ul>
    <li><b>Landmarks:</b> the two ischial tuberosities and the anus. ${K8(848)}</li>
    <li><b>Volume.</b> 0.1 mL/kg (maximum 5 mL) usually blocks only the back of the scrotum. ${K8(848)} For the whole perineum the book gives 0.3–0.4 mL/kg to each side (maximum 15 mL). ${K8(848)}</li>
    <li><b>A stimulator</b> can be useful because the nerve is mixed. Start at 1.5–2.0 mA (0.1–0.2 ms, 1 Hz). The expected response is contraction of the external anal sphincter; if it persists at 0.5–0.8 mA, the position is appropriate. ${K8(848)}</li>
    <li><b>Drug warning.</b> The book advises avoiding a solution containing an additive because of the accompanying pudendal artery, but the reference to “ephedrine” in this edition may be an error. ${K8(848)}</li>
    <li><b>Ultrasound:</b> in adults the nerve could be seen in only half of the procedures. ${K8(848)}</li>
    <li><b>Comparison:</b> Naja compared a pudendal block with a stimulator against a dorsal penile block with the fascial click in 60 circumcision cases. ${K8(848)} In the pudendal group pain scores and analgesic consumption were lower, and parental and surgeon satisfaction were higher. ${K8(848)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-interkostal">
  <h2>Intercostal block: effective but needs monitoring</h2>
  <p class="intro">The nerve runs in a triangular space along the lower border of the rib; the pleura lies immediately deep to the space. ${K8(848)}</p>
  ${sekil('interkostal', 'First close to the rib, then beneath it', `The section is schematic; the 80° angle and the directions are from the book. ${K8(849)}`)}
  ${tablo(['Border of the triangular space', 'Structures'], [
    [`Medial ${K8(848)}`, 'Posterior and internal intercostal muscles, endothoracic fascia, parietal pleura'],
    [`Lateral ${K8(848)}`, 'Internal and external intercostal muscles, intercostal membrane (thickening of the inner fascia of the external muscle)'],
    [`Base ${K8(848)}`, 'The rib below']
  ])}
  <ul>
    <li><b>Use:</b> thoracotomy, liver transplantation, pleural drainage and rib fracture, if several adjacent spaces are blocked. ${K8(848)}</li>
    <li><b>Technique:</b> the child lies on the side; a 20–22 G short Tuohy needle is used from the midaxillary line. ${K8(848)} An intradermal needle is not suitable. ${K8(848)}</li>
    <li><b>The catheter</b> is placed in the space in the middle of the area to be numbed; the surgeon can also place it under vision. ${K8(849)} Because systemic absorption is high, the safety of the continuous technique is debated. ${K8(849)}</li>
    <li><b>Spread:</b> a large volume can reach distant spaces, even the opposite side. ${K8(849)} A single injection may be enough via the paravertebral space; it can also pass to the epidural space. ${K8(849)}</li>
    <li><b>When should this block be avoided?</b> In patients with impaired oxygenation and gas exchange, and in day-case surgery. ${K8(848)}</li>
    <li><b>Afterwards:</b> monitor respiration and watch for delayed pneumothorax in intensive care. ${K8('848–849')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-pvb">
  <h2>Thoracic paravertebral block (PVB)</h2>
  <p class="intro">In this block, described in children in the 1990s, a single injection from behind can block several dermatomes on the same side. ${K8(849)} Because the sympathetic chain lies in the same space, the block is both somatic and sympathetic. ${K8(849)}</p>
  ${sekil('pvb', 'Enter the weight: how far lateral, how deep?', `The section is schematic. The two lines show the book's estimates: lateral distance 10.2 + 0.12 × kg; depth 18.7 + 0.48 × kg (mm). ${K8(849)}`)}
  <ul>
    <li><b>Use:</b> thoracotomy (including aortic coarctation in infants), unilateral subcostal incision (kidney, cholecystectomy, splenectomy). It has also been described for unilateral inguinal hernia. ${K8(849)}</li>
    <li><b>Level:</b> T5–T6 for thoracotomy, T9–T10 for a subcostal incision. ${K8(849)}</li>
    <li><b>Technique:</b> insert the needle lateral to the spinous process and advance until it touches the transverse process. ${K8(849)} Resistance is lost as the Tuohy needle passes the costotransverse ligament. ${K8(849)}</li>
    <li><b>Aids:</b> a stimulator may locate the spinal nerve. ${K8(849)} Ultrasound shows the transverse process and the ligament; it allows the skin–parietal pleura distance to be measured before the block. ${K8(849)}</li>
    <li><b>Dose:</b> long-acting local anaesthetic <b>0.5 mL/kg</b>, then the same solution through the catheter at <b>0.2–0.25 mL/kg/h</b>. ${K8(849)}</li>
  </ul>
  <p><b>Contraindications:</b> previous ipsilateral thoracotomy (pneumothorax, parenchymal puncture) and spinal deformity, which increases the risk of pleural puncture. ${K8(849)} It is also avoided in patients with poor gas exchange. ${K8(849)}</p>
  <p>It requires good technical skill. ${K8(849)} In the author's hospital, the block has been incorporated into the ERAS protocol for pectus excavatum repair; this is reported as personal experience. ${K8(849)}</p>
  <div class="note plain"><b>Atlas note.</b> The Turkish edition appears to suggest that thoracic epidural anaesthesia carries a lower risk of spinal cord injury. The wording is ambiguous, so no conclusion can be drawn about the relative risks of the two techniques. ${K8(849)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-esp">
  <h2>Erector spinae plane (ESP) block and others</h2>
  <p class="intro">Described in 2016. ${K8(850)} The needle is directed to the transverse process; the drug spreads up and down in the plane beneath the erector spinae muscle. ${K8(850)}</p>
  ${sekil('esp', 'Compare the needle tip in paravertebral and ESP blocks', `Schematic transverse and longitudinal sections. ${K8('849–851')}`)}
  <ul>
    <li><b>Technique:</b> with ultrasound find the muscle lateral to the vertebra, direct the needle to the transverse process, and open the plane by hydrodissection. ${K8(850)}</li>
    <li><b>Proposed mechanism:</b> the dorsal and ventral rami of the thoracic spinal nerves and sympathetic fibres are blocked; somatic and visceral pain is reduced. ${K8(850)}</li>
    <li><b>Reported use:</b> thoracotomy, pyeloplasty, inguinal hernia, hip surgery. ${K8(850)} Single dose, programmed intermittent bolus and continuous catheter have been described. ${K8(850)}</li>
    <li><b>Expected benefit:</b> dural puncture, pneumothorax, spinal haematoma and the possible need for a urinary catheter may be reduced. ${K8(850)} It may be useful in cardiac surgery involving anticoagulation and cardiopulmonary bypass (CPB) and in preterm and term infants. ${K8(850)}</li>
    <li><b>Evidence:</b> the publications reviewed in this edition are limited to case reports and series. ${K8(850)} The authors sometimes use ESP and serratus plane blocks as alternatives to paravertebral block but report no definitive evidence of efficacy in children. ${K8(849)}</li>
  </ul>
  <p><b>Blocks with no role in paediatric practice:</b> the interpleural block, in which the drug is injected into the pleural space without causing a pneumothorax, has not become established in paediatric practice. ${K8(849)} Paravertebral ganglion, genitofemoral, paracervical (uterosacral) and transsacral blocks are not used. ${K8(849)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-yuz">
  <h2>Face: three branches, three foramina</h2>
  <p class="intro">Sensation of the face is supplied by the trigeminal nerve and by the superficial cervical plexus from C2–C4. ${K8(850)} The three superficial targets lie close to a single vertical line descending from the pupil. ${K8(850)}</p>
  ${sekil('yuz', 'Line descending from the pupil', `The regional information and technique are from the book. ${K8('850–852')}`)}
  <p>The trigeminal nerve has sensory and motor fibres. ${K8(850)} The sensory fibres join in the trigeminal ganglion (Gasserian ganglion) in Meckel's cave, near the apex of the petrous bone. ${K8(850)} V2 and V3 can be blocked by a deep approach near the skull base, and the terminal ends of the three branches superficially on the face. ${K8(850)} Details of the branches: <a href="#/dersler/anatomi/06b">Trigeminal nerve</a>.</p>
  ${tablo(['Branch', 'Sensory area', 'Superficial block'], [
    [`V1, ophthalmic ${K8(850)}`, 'Forehead, eyebrow, upper eyelid, front of the nose', 'Frontal nerve: supraorbital, supratrochlear'],
    [`V2, maxillary ${K8(850)}`, 'Lower eyelid, upper lip, side of the nose and septum, cheek, upper teeth, maxillary sinus, hard and soft palate', 'Infraorbital nerve'],
    [`V3, mandibular ${K8(850)}`, 'Skin and mucosa of the mandible, lower teeth, anterior two thirds of the tongue', 'Mental nerve']
  ])}
  <div class="cols cols-3">
    <div class="card">
      <h3>Supraorbital, supratrochlear</h3>
      <ul>
        <li>The foramen lies at the junction of the medial 1/3 and lateral 2/3 of the orbital margin; in adults 2 cm from the midline. ${K8(850)}</li>
        <li>Enter 0.5 cm below the lower border of the eyebrow with a 30 G needle in children, 25 G in adults, directed medially and upward. ${K8(850)}</li>
        <li>After negative aspiration, 0.5–1 mL is given near the notch without entering the foramen, and a subcutaneous bulge forms. ${K8(850)}</li>
        <li>Without withdrawing the needle, advance about 1 cm towards the midline and give another 0.5 mL: the supratrochlear nerve is blocked. ${K8(850)} Its site is the apex of the triangle formed by the eyebrow and the bridge of the nose. ${K8(850)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Infraorbital</h3>
      <ul>
        <li>In both approaches, palpate the foramen and avoid entering it and injuring the eye. ${K8(850)} The skin and mucosa of the upper lip, the lower eyelid and the cheek become numb. ${K8(850)} The artery and vein of the same name run parallel to the nerve. ${K8(850)}</li>
        <li><b>Intraoral:</b> 25–27 G needle, at the level of the canine or first premolar, upward and outward from the mucosa, to the canine fossa. ${K8(850)} A finger over the foramen protects the eye. ${K8(851)}</li>
        <li><b>Extraoral:</b> at the intersection of the midpupillary line and the horizontal line through the ala of the nose, just below the orbital margin. ${K8(851)} A 25–27 G needle advances upward and medially until it touches bone. ${K8(851)}</li>
        <li><b>Main indication:</b> cleft lip repair; analgesia improves and opioid use falls. ${K8(851)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Mental</h3>
      <ul>
        <li>It is the terminal branch of the inferior alveolar nerve. ${K8(851)} The foramen lies at the level of the lower premolar, in line with the pupil. ${K8(851)}</li>
        <li>Enter 1 cm lateral to the foramen with a 25–27 G needle, from lateral to medial. ${K8(851)} This direction prevents entry into the foramen. ${K8(851)}</li>
      </ul>
    </div>
  </div>
  <p>For infraorbital and mental approaches, 1–3 mL is given after negative aspiration. ${K8(851)} Complications are haematoma, prolonged numbness, permanent paraesthesia and intravascular injection. ${K8(851)}</p>
  <p>On ultrasound the foramen appears as a break in the bone line; the method seems easy and safe. ${K8('851–852')}</p>
  <div class="note plain"><b>Atlas note.</b> The fifth cranial nerve is the trigeminal nerve. The Turkish edition also refers to it as the “vagus”. ${K8(850)} V1 is the ophthalmic branch, and the supratrochlear nerve is one of its terminal branches. ${K8(850)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-derin">
  <h2>Maxillary, mandibular and nasal blocks</h2>
  <p class="intro">According to the book, the suprazygomatic route appears to be the safest and most easily reproducible way to reach the maxillary nerve in children. ${K8(851)} A single injection also covers the palate. ${K8(851)}</p>
  ${sekil('derin', 'Direction and depth in deep facial blocks', `The ranges are from the book. Example values for bone contact are 12 mm for the maxillary block and 30 mm for the mandibular block. The surface landmarks on the skull are schematic. ${K8('851–854')}`)}
  ${tablo(['', 'Maxillary, suprazygomatic', 'Mandibular'], [
    ['Exit and target', `Foramen rotundum; target pterygopalatine fossa ${K8(851)}`, `Foramen ovale; target around the lateral pterygoid plate ${K8('852–853')}`],
    ['Entry', `The angle between the upper border of the zygomatic arch and the posterior margin of the orbit; patient supine, head neutral or slightly turned to the opposite side ${K8(851)}`, `In front of the tragus, below the arch, at the level of the mandibular notch between the condyle and the coronoid process; as high in the gap as possible to avoid the artery ${K8(852)}`],
    ['Needle path', `22–25 G, perpendicular: greater wing of the sphenoid at 10–15 mm. Then caudally and posteriorly, 35–45 mm ${K8(851)}`, `22–25 G, perpendicular: up to 2–4 cm to the lateral pterygoid plate. Then posteriorly and inferiorly at the same depth ${K8(853)}`],
    ['Confirmation', `No blood on aspiration; ultrasound if desired ${K8(851)}`, `Upward twitch of the jaw, about 0.5 mA; no blood on aspiration ${K8(853)}`],
    ['Dose', `<b>0.15 mL/kg</b>, maximum 5 mL, slowly ${K8(851)}`, `<b>0.1 mL/kg</b>, maximum 5 mL, slowly ${K8(853)}`]
  ])}
  <p><b>What does the maxillary block numb?</b> The lower eyelid, ala of the nose, cheek, upper lip, zygomatic and temporal skin, upper teeth, palate, maxilla. ${K8(851)} In the pterygopalatine fossa the zygomatic, superior alveolar, pterygopalatine, parasympathetic, palatine and pharyngeal branches are targeted. ${K8(851)} The middle meningeal branch to the dura is not blocked. ${K8(851)}</p>
  <p><b>Ultrasound:</b> the probe is placed below the zygomatic arch over the maxilla, at 45° to the frontal and horizontal planes. ${K8(851)} The fossa lies between the maxilla in front and the greater wing of the sphenoid behind. ${K8(851)} The needle advances out of the plane of the image, and spread is followed in real time. ${K8('851–852')}</p>
  <p><b>The mandibular nerve</b> is the largest branch of the trigeminal nerve. ${K8(852)} Its motor fibres go to the muscles of mastication, mylohyoid, tensor tympani and tensor veli palatini. ${K8(852)} The buccal nerve arises from the anterior trunk. ${K8(852)} The auriculotemporal, lingual and inferior alveolar nerves arise from the posterior trunk. ${K8(852)} Nerve stimulation can make the approach easier, and the book reports a high success rate. ${K8(853)}</p>
  <h3>Nose: V1 and V2 together</h3>
  <ul>
    <li><b>Nasociliary:</b> the nerve is targeted before it divides into the anterior ethmoidal and infratrochlear branches. ${K8(853)} A 25–27 G needle is inserted 1 cm above the medial canthus, between the eyebrow and the eyelid crease. ${K8(853)} Touching the roof of the orbit, advance 1.5 cm backward and medially; the target is near the anterior ethmoidal foramen. ${K8(854)} After negative aspiration, slowly give <b>at most 2 mL</b>. ${K8(854)}</li>
    <li><b>External nasal:</b> for this branch of the anterior ethmoidal nerve, infiltrate the junction of the nasal bone and cartilage. ${K8(854)} Together with the infraorbital block it is very effective after cleft lip repair. ${K8(854)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-kulak">
  <h2>External ear: four nerves</h2>
  <p class="intro">The auricle is innervated by the trigeminal nerve and the cervical plexus, and the concha and most of the posterior wall of the external auditory canal by the auricular branch of the vagus. ${K8(854)} Field block around the auricle does not cover the vagal territory. ${K8(854)}</p>
  ${sekil('kulak', 'Choose the nerve, see its area and the needle', `The borders of the areas are schematic. ${K8('854–855')}`)}
  ${tablo(['Nerve', 'Area', 'Block'], [
    [`Auriculotemporal (V3) ${K8(854)}`, 'Upper two thirds of the anterior surface', 'A 27 G needle from the anterosuperior side of the tragus; onto the posterior part of the zygoma, behind the superficial temporal artery. The artery is very close.'],
    [`Great auricular (auricularis magnus, C2–C3) ${K8(854)}`, 'Lower posterior part of the auricle, earlobe, angle of the mandible', 'Over the mastoid: enter behind the earlobe and advance along the posterior groove.'],
    [`Lesser occipital (C2–C3) ${K8(854)}`, 'Upper part of the auricle, side of the occipital region', 'From behind the earlobe along the posterior groove.'],
    [`Auricular branch of the vagus (Arnold) ${K8(854)}`, 'Concha, most of the posterior wall of the external auditory canal (Ramsay Hunt zone), lower part of the tympanic membrane', 'Evert the tragus, enter with a 30 G needle; after aspiration 0.2 mL.']
  ])}
  <ul>
    <li>The posterior surface and the lower third of the anterior surface receive sensation from the great auricular and lesser occipital nerves. ${K8(854)}</li>
    <li>The auriculotemporal nerve passes through the parotid and rises in front of the ear canal together with the superficial temporal artery. ${K8(854)} The great auricular nerve emerges from the posterior border of sternocleidomastoid; its anterior and posterior branches go to the mandible, parotid and auricle. ${K8(854)}</li>
    <li><b>Superficial cervical plexus block</b> blocks the great auricular and lesser occipital nerves more proximally: drainage of abscess or haematoma, ear incision, tympanomastoid surgery, cochlear implant, otoplasty. ${K8(854)}</li>
    <li><b>Great auricular nerve block</b> reduces opioid use and nausea and vomiting in tympanomastoid surgery. ${K8(854)}</li>
    <li><b>Vagal branch block:</b> myringotomy with grommet insertion, tympanoplasty, patch repair of a perforated tympanic membrane. ${K8(854)}</li>
    <li>Ring infiltration also makes an effective contribution to analgesia of the external ear. ${K8(854)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-skalp">
  <h2>Greater occipital nerve and scalp block</h2>
  <p class="intro">Seven nerves supply sensation to the scalp. ${K8(855)} All of them become superficial and can be blocked with a single ring infiltration. ${K8(855)}</p>
  ${sekil('skalp', 'Seven nerves, one ring', `The areas are schematic. ${K8(855)}`)}
  ${tablo(['Origin', 'Nerve', 'Area'], [
    [`C2 ${K8('854–855')}`, 'Greater occipital', 'From the occipital protuberance to the vertex'],
    [`C2–C3 ${K8(855)}`, 'Lesser occipital', 'Skin behind the ear'],
    [`C2–C3 ${K8('854–855')}`, 'Great auricular', 'Earlobe and its surroundings'],
    [`V1 ${K8(855)}`, 'Supraorbital, supratrochlear', 'From the forehead to the lambdoid suture'],
    [`V2 ${K8(855)}`, 'Zygomaticotemporal', 'A small part of the forehead and temple'],
    [`V3 ${K8(855)}`, 'Auriculotemporal', 'Posterior part of the temple']
  ])}
  <div class="cols">
    <div class="card">
      <h3>Greater occipital nerve block</h3>
      <ul>
        <li>It arises from C2, which emerges between the atlas and the axis, and rises between obliquus capitis inferior and semispinalis capitis. ${K8(854)} It pierces the trapezius aponeurosis a little below the superior nuchal line; it is usually just medial to the occipital artery. ${K8(854)}</li>
        <li>Look for the nerve at about two thirds of the line drawn from the mastoid to the occipital protuberance along the superior nuchal line, and for the occipital artery pulse just lateral to it. ${K8('854–855')} Palpation may cause paraesthesia. ${K8(855)}</li>
        <li>A 25–27 G needle at 90° to the occiput; after aspiration, <b>1–3 mL</b>. Then apply pressure to promote spread and achieve haemostasis. ${K8(855)}</li>
        <li>Numbness over the top of the head is a sign of success. ${K8(855)}</li>
        <li>On ultrasound the nerve lies between two muscles, near the artery; the book prefers this technique. ${K8(855)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Scalp block</h3>
      <ul>
        <li><b>Use:</b> laceration, foreign body, wound exploration, drainage of abscess or subdural haematoma, neurosurgery, awake craniotomy; diagnosis and treatment of headache. ${K8(855)}</li>
        <li><b>Technique:</b> infiltration with 1:200 000 adrenaline along the line from the occipital protuberance to the eyebrows, passing the upper border of the ear. ${K8(855)}</li>
        <li><b>Volume:</b> about 30 mL for a full ring. ${K8(855)} This volume amounts to 75 mg with 0.25% bupivacaine; at 25 kg it equals the 3 mg/kg limit for the adrenaline-containing solution, and at lower weights it exceeds this limit. ${K8(820)}</li>
        <li><b>Complication:</b> most commonly haematoma and intravascular injection. ${K8(855)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36e-boyun">
  <h2>Neck: cervical plexus, larynx, stellate ganglion</h2>
  <p class="intro">Cervical plexus and stellate blocks have few but definite indications in children. ${K8('855–856')} Stellate block is a rather hazardous procedure. ${K8('855–856')}</p>
  ${sekil('boyun', 'Hyoid horn: touch, withdraw slightly, inject', `The larynx is shown from the front, the stellate region in transverse section, the superficial plexus from the side. ${K8('855–856')}`)}
  <ul>
    <li><b>Cervical plexus:</b> cervical lymph node biopsy, excision of a thyroid nodule, vocal cord surgery. ${K8(855)} Subcutaneous infiltration along the lateral border of sternocleidomastoid blocks only the superficial branches. ${K8(855)}</li>
    <li><b>Laryngeal nerve, use:</b> brief laryngoscopy in an awake patient, awake intubation when a difficult airway is expected. ${K8('855–856')} It can also be used in the prevention and treatment of laryngospasm. ${K8(856)}</li>
    <li><b>Laryngeal nerve, technique:</b> a 27 G needle on both sides just lateral to the dorsal tip of the horn of the hyoid. ${K8(856)} After contact, the needle is withdrawn slightly and the drug is given subcutaneously. ${K8(856)} The amount in the book is <b>1% lidocaine 0.1–0.2 mL/kg</b>, maximum 8 mL. ${K8(856)} The book does not state whether this volume is per side or in total. ${K8(856)}</li>
    <li><b>Stellate ganglion, use:</b> ventricular tachyarrhythmia due to congenital long QT (the left side is recommended) and severe ipsilateral circulatory impairment of the upper limb. ${K8(856)}</li>
    <li>It may also be useful in certain acute pain conditions such as herpes zoster ophthalmicus and in rare cases of chronic pain of sympathetic origin. ${K8(856)}</li>
    <li><b>Stellate ganglion, technique:</b> longus colli is found with ultrasound and the drug is given over the muscle. ${K8(856)} Horner's syndrome confirms success. ${K8(856)} Its anatomy: <a href="#/dersler/anatomi/04a">Stellate ganglion</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-ivra">
  <h2>Intravenous regional anaesthesia (IVRA) and infiltration techniques</h2>
  <p class="intro">Bier's block never became widespread in children. ${K8(856)} The book regards the technique as outdated; it continues in some emergency departments for fracture repair. ${K8(856)}</p>
  ${sekil('ivra', 'Tourniquet pressure and dose based on weight and systolic pressure', `The needle shows the lower end of the range in the book. This historical calculation should not be used for setting a clinical tourniquet. ${K8(856)}`)}
  <p>According to the book the technique is the same as in adults; details are in <a href="#/dersler/klinik/23c">Lesson 23c</a>. ${K8(856)} The sequence below summarises the technique described in the 9th edition of Miller.</p>
  <ol>
    <li>Exsanguinate the arm with an Esmarch bandage or by gravity. ${K8(856)}</li>
    <li>In the book the proximal tourniquet is inflated to <b>2–3 times the systolic pressure</b> before the bandage is removed. ${K8(856)}</li>
    <li>Give 0.5% lidocaine; <b>do not exceed 3 mg/kg</b>. Prilocaine can be used in adolescents. ${K8(856)}</li>
  </ol>
  <p>There are two problems: children tolerate tourniquet pain very poorly, and the method has in the past been blamed for many deaths. ${K8(856)}</p>
  <div class="note"><b>Atlas note.</b> For 0.5% lidocaine, the book specifies both a volume of 1 mL/kg and a maximum dose of 3 mg/kg; 1 mL/kg equals 5 mg/kg. The highest volume that complies with the 3 mg/kg limit is 0.6 mL/kg. ${K8(856)}</div>
  <div class="cols">
    <div class="card">
      <h3>Intradermal bleb</h3>
      <ul>
        <li>In paediatric practice, it is used almost exclusively to numb the needle insertion site for a block in an awake child. ${K8(856)}</li>
        <li>A 25–27 or 30 G needle tangential to the skin, bevel down; do not pass into the subcutis. ${K8(856)}</li>
        <li>0.5–1% lidocaine or prilocaine, with or without adrenaline, <b>less than 0.5 mL</b>. A peau d'orange appearance forms, and the effect is almost immediate. ${K8(856)}</li>
        <li>The only disadvantage is that the injection is moderately painful. ${K8(856)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Wound infiltration</h3>
      <ul>
        <li>The benefit of a continuous wound catheter has been shown in adults; publications in children are limited. ${K8(856)}</li>
        <li><b>Ouaki:</b> for alveolar graft, at the iliac crest donor site, with a catheter near the periosteum and a single-use elastomeric pump, <b>0.2% ropivacaine 0.125 mL/kg/h</b> for 48 hours. Analgesia was good; at three months pain scores were low and chronic pain was rare. ${K8(856)}</li>
        <li><b>Dashow:</b> at the anterior iliac crest, a bupivacaine sponge was added to bupivacaine infiltration before the incision. ${K8(856)} Pain, drug requirement and length of stay fell. ${K8(856)}</li>
        <li>In a large wound and with repeated injection, take precautions against bacterial contamination and overdose. ${K8(856)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36e-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on the abdominal wall and penis, thorax, head and neck, and IVRA. Assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl36e-1"></div>
  <div data-viz="mtf" data-q="kl36e-2"></div>
  <div data-viz="mtf" data-q="kl36e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36e-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question · calculation exercise</h3>
    <p>Describe your choice of block and your safety precautions for day-case unilateral inguinal hernia repair and circumcision. ${K8('845–848')} Use 16 kg in the calculation exercise.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Options:</strong> the traditional choice is a central block, but it can cause motor block, urinary retention, itching, nausea and vomiting. ${K8(844)} In minor abdominal surgery a peripheral block gives adequate analgesia. ${K8(844)}</li>
    <li><strong>Hernia:</strong> ilioinguinal–iliohypogastric block with ultrasound. ${K8(847)} In the book's comparison it gave better analgesia than TAP. ${K8(847)} The target is between the internal oblique and transversus abdominis muscles; 0.1 mL/kg, that is 1.6 mL. ${K8(846)}</li>
    <li><strong>Circumcision:</strong> subpubic penile block, 0.1 mL/kg to each side, that is 1.6 mL; without adrenaline. ${K8('847–848')} Pudendal block is an option: 0.3–0.4 mL/kg to each side, maximum 15 mL. ${K8(848)}</li>
    <li><strong>Total dose:</strong> in the example of an ilioinguinal block plus bilateral penile block, 3 × 1.6 = 4.8 mL. ${K8('846–847')} With 0.25% levobupivacaine this volume amounts to 12 mg, that is 0.75 mg/kg. ${K8(846)} Table 76.7 gives the limit for plain levobupivacaine as 3 mg/kg (maximum 200 mg). ${K8(820)}</li>
    <li><strong>Safety:</strong> in the ilioinguinal block, aspirate before injection. ${K8(846)} In the penile block, exclude infection at the entry site and do not enter at the midline. ${K8(848)} Injection into the corpus cavernosum is equivalent to intravascular injection. ${K8(848)}</li>
    <li><strong>Incomplete block:</strong> the genital branch of the genitofemoral nerve ${K8(847)} and the perineal nerve may have been missed. ${K8('847–848')} In orchidopexy, add a genitofemoral injection or scrotal infiltration. ${K8(845)}</li>
    <li><strong>Discharge:</strong> allow for the risk of unwanted femoral block (up to 10%). ${K8(845)} Tell the family that strong analgesia may be needed for 12–24 hours after penile surgery. ${K8(847)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Divide the umbilicus–ASIS line into four and mark the entry point for the fascial click. ${K8(845)} Next to it draw the abdominal wall section: three muscles, the target plane, the peritoneum. ${K8('846–847')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) T5 paravertebral block in a 20 kg child: lateral distance and depth? ${K8(849)} (2) What are the possible advantages of ESP and the level of evidence in the book? ${K8('849–850')} (3) Which blocks for cleft lip? ${K8(851)} ${K8(854)} (4) In a child with long QT, which side for stellate block, and how is success recognised? ${K8(856)} (5) Why is Bier's block being abandoned in children? ${K8(856)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The rectus sheath block is for the midline; ultrasound increases the rate of correct needle placement from 44% to 88%. ${K8(845)}</li>
    <li>The book reports 85% failure with the fascial click in ilioinguinal block. ${K8(846)} The ultrasound-guided technique specifies a volume of 0.1 mL/kg. ${K8(846)} In the hernia study, the ultrasound-guided ilioinguinal–iliohypogastric block provided better analgesia than TAP block. ${K8(847)}</li>
    <li>For penile block, use local anaesthetic without adrenaline at 0.1 mL/kg to each side (maximum 5 mL) ${K8('847–848')}; pudendal: 0.3–0.4 mL/kg to each side for the whole perineum. ${K8(848)}</li>
    <li>Intercostal block requires monitoring for delayed pneumothorax and is avoided in day-case patients. ${K8('848–849')}</li>
    <li>Paravertebral: 0.5 mL/kg, then 0.2–0.25 mL/kg/h; depth 18.7 + 0.48 × kg mm. ${K8(849)} In this edition the evidence for ESP is limited. ${K8('849–850')}</li>
    <li>The main indication for infraorbital block is cleft lip repair. ${K8(851)} To cover the palate as well, suprazygomatic maxillary block: 0.15 mL/kg, maximum 5 mL. ${K8(851)}</li>
    <li>Larynx: 1% lidocaine at the hyoid horn, maximum 8 mL. Stellate block: left side for ventricular tachyarrhythmia due to long QT, Horner's syndrome indicates success. ${K8(856)}</li>
    <li>In this edition of Miller the upper limit of lidocaine for Bier's block is 3 mg/kg. ${K8(856)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36e"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/36d">← Paediatric upper limb (brachial plexus, terminal) and lower limb peripheral nerve blocks</a>
    <a href="#/dersler/klinik/37a">Next: Paediatric cardiac physiology, congenital heart disease, syndromes and staged single-ventricle palliation (Norwood–Glenn–Fontan) →</a>
  </nav>
</section>
`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl36e-1'] = soru(1,
    'Which of the following are true about abdominal wall and penile blocks in children?',
    'K8 C2 B76 · Truncal blocks',
    [
      { t: 'In rectus sheath block, the local anaesthetic is given between the rectus muscle and the anterior rectus sheath.', d: false, n: 'False. The target is the potential space between the rectus muscle and the posterior sheath [[K8 C2 s. 845]].' },
      { t: 'In orchidopexy, ilioinguinal block is supplemented with a genitofemoral injection or scrotal infiltration for complete analgesia.', d: true, n: 'True. Complete analgesia in orchidopexy requires one of these additions [[K8 C2 s. 845]].' },
      { t: 'In hernia surgery, ultrasound-guided TAP block gave better postoperative analgesia than ultrasound-guided ilioinguinal–iliohypogastric block.', d: false, n: 'False. The ilioinguinal–iliohypogastric block was superior; TAP probably does not adequately cover the genital branch of the genitofemoral nerve [[K8 C2 s. 847]].' },
      { t: 'Adding adrenaline to the local anaesthetic in penile block is absolutely contraindicated.', d: true, n: 'True. Use of adrenaline and skin infection at the site of the procedure are absolute contraindications [[K8 C2 s. 848]].' },
      { t: 'In pudendal block, giving 0.3–0.4 mL/kg to each side also blocks the dorsal nerve of the penis.', d: true, n: 'True. This volume (maximum 15 mL) covers all branches of the pudendal nerve; 0.1 mL/kg is usually limited to the back of the scrotum [[K8 C2 s. 848]].' }
    ]);

  VERI.sorular['kl36e-2'] = soru(2,
    'Which of the following are true about intercostal, paravertebral and erector spinae blocks in children?',
    'K8 C2 B76 · Thoracic blocks',
    [
      { t: 'Thoracic paravertebral block produces both a somatic and a sympathetic block.', d: true, n: 'True. The sympathetic chain lies within the area where the drug is given [[K8 C2 s. 849]].' },
      { t: 'Intercostal block is suitable for day-case surgery because it needs no monitoring.', d: false, n: 'False. The danger of delayed pneumothorax requires close monitoring; the block is not suitable for day-case surgery [[K8 C2 s. 848]].' },
      { t: 'According to the book\'s formula, the depth of the paravertebral space in a 10 kg child is about 48 mm.', d: false, n: 'False. 18.7 + 0.48 × 10 = 23.5 mm [[K8 C2 s. 849]].' },
      { t: 'A previous ipsilateral thoracotomy is a contraindication to thoracic paravertebral block.', d: true, n: 'True. The risk of pneumothorax or puncture of the lung parenchyma increases [[K8 C2 s. 849]].' },
      { t: 'In the 9th edition of Miller, the efficacy of erector spinae block in children is considered definitively proven.', d: false, n: 'False. The data in this edition are limited to case reports and series; there is no definitive evidence [[K8 C2 s. 849–850]].' }
    ]);

  VERI.sorular['kl36e-3'] = soru(3,
    'Which of the following are true about head and neck blocks and intravenous regional anaesthesia in children?',
    'K8 C2 B76 · Face, head, neck and IVRA',
    [
      { t: 'The main surgical indication for infraorbital nerve block in children is cleft lip repair.', d: true, n: 'True. The block improves analgesia and reduces opioid use in these children [[K8 C2 s. 851]].' },
      { t: 'In suprazygomatic maxillary block, the needle is redirected to the pterygopalatine fossa after touching the greater wing of the sphenoid.', d: true, n: 'True. The greater wing is reached at 10–15 mm, and the fossa at 35–45 mm with the redirected needle [[K8 C2 s. 851]].' },
      { t: 'A regional field block around the auricle also numbs the external auditory canal area supplied by the auricular branch of the vagus.', d: false, n: 'False. A circumferential field block does not cover the Ramsay Hunt zone; for this area the auricular branch is blocked separately [[K8 C2 s. 854]].' },
      { t: 'Left stellate ganglion block is recommended for ventricular tachyarrhythmia due to congenital long QT syndrome.', d: true, n: 'True. It is one of the few specific indications in children [[K8 C2 s. 856]].' },
      { t: 'In the intravenous regional anaesthesia technique described in the 9th edition of Miller, the tourniquet is inflated to 2–3 times the systolic pressure before the Esmarch bandage is removed.', d: true, n: 'True. In the book, after the limb is exsanguinated the tourniquet is inflated to 2–3 times the systolic pressure, then the bandage is removed and the drug given [[K8 C2 s. 856]].' }
    ]);
})();
