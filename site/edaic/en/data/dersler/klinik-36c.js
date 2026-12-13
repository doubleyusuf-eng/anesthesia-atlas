VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sakrum', 'Sacral hiatus'],
    ['kaudal', 'Caudal technique'],
    ['volum', 'Volume and catheter'],
    ['bosluk', 'Epidural space'],
    ['secim', 'Which level?'],
    ['lomber', 'Lumbar epidural'],
    ['infuzyon', 'Dose, infusion, PCEA'],
    ['torasik', 'Thoracic, cervical'],
    ['bos', 'Spinal: CSF and circulation'],
    ['spinal', 'Spinal: technique and dose'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/36c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 36 · Lesson 36c · Miller supplement',
    baslik: 'Paediatric neuraxial blocks: caudal, lumbar/thoracic epidural and neonatal spinal anaesthesia',
    lede: `In children, age affects neuraxial block technique. Caudal block is easy up to 6–7 years of age, the angle of the epidural needle changes with the spinal curves, and spinal anaesthesia in neonates requires a higher dose per kilogram and lasts only a short time. ${K8('824, 826, 828–830')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36c-sakrum">
  <h2>Why does the sacral hiatus become difficult to use after 6–7 years of age?</h2>
  <p class="intro">Caudal block is probably the most commonly performed central neuraxial block in children. It is simple and has few complications; even so, it has declined in some countries as ultrasound-guided peripheral blocks have become widespread. ${K8(824)}</p>
  ${sekil('hiatus', 'The path of the needle in the growing sacrum', `The section is schematic; the 30 mm, 21 mm and 25 mm figures and the age limits are from the book. ${K8(824)}`)}
  <p>The sacral hiatus is a U- or V-shaped opening caused by failure of the posterior arch of S5, and often S4, to fuse. On either side lie the palpable sacral cornua; its roof is covered by the sacrococcygeal membrane, a continuation of the ligamentum flavum. ${K8(824)}</p>
  ${tablo(`Three measurements for the needle ${K8(824)}`, ['Measurement', 'Age', 'Value'], [
    ['Apex of the hiatus – tip of the dural sac', '10 months–18 years', 'About 30 mm (standard deviation 10 mm; range 13.6–54.7)'],
    ['Skin – anterior wall of the sacrum', '2 months–7 years', 'Mean 21 mm (10–39)'],
    ['Skin – caudal epidural space', 'All ages', 'Very little affected by age and weight']
  ])}
  <p>For this reason a 25 mm caudal needle reaches the space in most children but often does not reach the dura. ${K8(824)} In the study, the shortest distance between the apex of the hiatus and the dural sac was 13.6 mm. Needle length alone is therefore not a safeguard. ${K8(824)}</p>
  <ul>
    <li><b>Up to 1 year of age</b> the five sacral vertebrae can be distinguished individually and resemble lumbar vertebrae. ${K8(824)}</li>
    <li><b>At 2–6 years</b> the five primitive ossification centres of each vertebra fuse; the stimulus is the mechanical load of upright posture in the walking child. ${K8(824)}</li>
    <li><b>After 6–7 years</b> the axis of the sacrum changes, the hiatus becomes harder to find, and it may even close. Epidural fat also becomes denser and reduces spread of the drug. ${K8(824)}</li>
  </ul>
  <p>Complete or partial failure is 3–11% and is seen especially above 7 years of age. A successful block, in turn, markedly suppresses the endocrine stress response to surgery. ${K8(824)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-kaudal">
  <h2>Caudal block: for whom, and how?</h2>
  <p class="intro">Caudal block suits most operations on the lower half of the body, chiefly below the umbilicus, and is usually performed under light anaesthesia. ${K8(824)}</p>
  ${sekil('kaudal', 'Landmarks and the two needle positions', `The picture was drawn for this atlas. ${K8('824–825')}`)}
  <div class="cols">
    <div class="card">
      <h3>Indications</h3>
      <ul>
        <li>Inguinal hernia repair. ${K8(824)}</li>
        <li>Urological and gastrointestinal surgery. ${K8(824)}</li>
        <li>Pelvic and lower limb orthopaedics. ${K8(824)}</li>
        <li>Infants born prematurely with a postconceptional age below 50–60 weeks: a single dose or catheter in the awake infant after local anaesthesia around the hiatus. ${K8(824)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Contraindications</h3>
      <ul>
        <li>Major malformation of the sacrum: myelomeningocele, open spina bifida. ${K8(824)}</li>
        <li>Meningitis. ${K8(824)}</li>
        <li>Intracranial hypertension. ${K8(824)}</li>
      </ul>
      <p>The contraindications that apply to all neuraxial blocks are in <a href="#/dersler/klinik/36b">36b</a>.</p>
    </div>
  </div>
  <h3>Landmark technique</h3>
  <ol>
    <li><b>Position:</b> lateral decubitus. Prone, especially in the awake premature infant; a towel is placed under the pelvis or the legs are flexed in the "frog" position. ${K8(824)}</li>
    <li><b>Hiatus:</b> follow the line of the spinous processes down to the level of the sacrococcygeal joint, and find the two cornua and the V between them. ${K8(824)}</li>
    <li><b>Entry:</b> insert the needle perpendicular to the skin. ${K8(825)}</li>
    <li><b>Direction:</b> once the sacrococcygeal membrane is pierced, turn the needle cephalad. ${K8(825)}</li>
  </ol>
  <p>The two posterior superior iliac spines and the hiatus are said to form an equilateral triangle. When palpation is inadequate, this assumption does not help to find the hiatus; switch to ultrasound. ${K8('824–825')} Test dose and aspiration rules are in <a href="#/dersler/klinik/36b">36b</a>, and the basic caudal block is in <a href="#/dersler/klinik/19c">19c</a>.</p>
  ${sekil('us', 'Sacral hiatus on ultrasound: transverse, then longitudinal', `Schematic ultrasound section. ${K8('823–826')}`)}
  <ol>
    <li><b>Transverse plane:</b> find the hiatus between the two cornua. The upper bright line is the sacrococcygeal membrane; the lower bright line is the posterior edge of the pelvic surface of the sacrum; the hiatus lies between them. ${K8(823)}</li>
    <li><b>Longitudinal plane:</b> rotate the probe. The membrane is a thick bright band sloping caudally. In an older child a paramedian plane may be needed. ${K8(824)}</li>
    <li><b>Needle:</b> the whole length of the needle is best followed in the longitudinal view. During placement, both the transverse and longitudinal views can be used. ${K8(824)}</li>
    <li><b>Injection:</b> you can return to the transverse plane. The caudal space expands and local turbulence is seen. ${K8(824)}</li>
  </ol>
  <p>Before the procedure, ultrasound can be used to look for the level at which the dural sac ends and for spinal dysraphism. Roberts et al. used displacement of the dura during a saline test dose as the criterion of success: sensitivity 96.5%, specificity and positive predictive value 100%. The method was found superior to the "swoosh" test. ${K8(825)}</p>
  <h3>Complications</h3>
  <p>With appropriate equipment, complications are rare and mostly minor. The feared event is giving local anaesthetic after an unrecognised dural puncture: circulatory collapse or apnoea may develop. In a record of 18 650 caudal blocks the overall complication rate was 1.9%; no transient or permanent sequelae were reported. The frequency of events raising safety concerns was estimated at 0.005%. ${K8(824)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-volum">
  <h2>Volume determines the level of a caudal block</h2>
  <p class="intro">K8 presents the Armitage scheme as the most reliable recommendation for choosing the caudal volume. ${K8(825)}</p>
  ${sekil('volum', 'Increase the volume, watch the upper limit of the block', `In the Armitage scheme T6 is drawn to represent mid-thorax. T6 in the Hong study is the measured level. ${K8(825)}`)}
  ${tablo(`Armitage scheme ${K8(825)}`, ['Volume', 'Block'], [
    ['0.5 mL/kg', 'All sacral dermatomes'],
    ['1 mL/kg', 'All sacral and lumbar dermatomes'],
    ['1.25 mL/kg', 'Upper limit at least mid-thorax; excessive spread (above T4) is possible']
  ])}
  <p><b>In practice, it is preferable not to exceed 1 mL/kg.</b> ${K8(825)}</p>
  <p>What happens if the same dose is given in a different volume? Hong et al. gave both groups 2.25 mg/kg of ropivacaine. In the large-volume, low-concentration group the block reached a higher level and analgesia was first required later. ${K8(825)}</p>
  ${tablo(`Hong: the same ropivacaine dose, two volumes ${K8(825)}`, ['Solution', 'Upper limit', 'Until first analgesic'], [
    ['0,15%, 1.5 mL/kg', 'T6 (T3–T11)', '554.5 min'],
    ['0,225%, 1 mL/kg', 'T11 (T8–L2)', '363 min']
  ])}
  <p>The durations were matched according to the statement in the text that analgesia lasted longer in the high-volume group. ${K8(825)} This is a research regimen. The volume of 1.5 mL/kg exceeds the preferred limit of 1 mL/kg. The block reached T3 in at least one child. ${K8(825)}</p>
  <h3>Caudal catheter</h3>
  <p>Caudal block is fundamentally a single injection; sometimes a catheter is placed for repeat doses or infusion. ${K8(824)}</p>
  <ul>
    <li><b>Length:</b> 2–3 cm in the epidural space. ${K8(824)}</li>
    <li><b>Advancing the catheter over a long distance:</b> because fat is fluid in infants, the tip may reach the lumbar or even thoracic level. Only an expert should do this. ${K8(824)} The tip has been found in the wrong place in 28% of cases; always check its position. ${K8(825)}</li>
    <li><b>Tunnelling:</b> has been recommended to reduce bacterial contamination. ${K8(825)}</li>
  </ul>
  ${tablo(`Confirming catheter tip position ${K8(825)}`, ['Method', 'How, and how reliable?'], [
    ['Contrast radiography', 'The method generally used'],
    ['Electrical stimulation', 'Needs fairly high current; safety is unproven'],
    ['ECG comparison', 'If the trace taken from the catheter wire is the same as the trace from an electrode placed on the line of the spinous processes at the target level, the position is correct. It is non-invasive; the second trace is hard to read, especially in awake, moving children'],
    ['Ultrasound', 'The most promising non-invasive technique']
  ])}
  <p><b>Repeat dose:</b> the second injection is not given before 60 minutes with a short-acting drug or 90 minutes with a long-acting one, and is half the first dose. The same waiting time is stated for later injections. ${K8(825)}</p>
  <div class="note plain"><b>Atlas note.</b> For the third dose, the book's "half of the second dose" works out here as 1/4; the written 1/6 holds only if the second dose is 1/3 (<a href="#/dersler/klinik/36a">36a</a>). Do not determine doses from this contradictory line. ${K8('812, 825')}</div>
</section>

<section class="wrap blk ders-sec" id="kl36c-bosluk">
  <h2>The epidural space in children: position moves the cord</h2>
  <p class="intro">In children the vertebrae are mobile and the ligaments flexible. How you position the child changes both the location of the cord and the surface landmarks. ${K8(826)}</p>
  ${sekil('kord', 'Sitting or lateral? The position of the cord', `The amount of cord displacement and the band around Tuffier's line are schematic. ${K8(826)}`)}
  <ul>
    <li><b>Sitting:</b> the cord moves posteriorly, closer to the vertebral arches; recognising the space becomes harder. ${K8(826)}</li>
    <li><b>Lateral, flexed:</b> the cord moves away from the ligamentum flavum and the epidural space widens. This is the preferred position for a catheter. ${K8(826)}</li>
    <li><b>Tuffier's line:</b> joins the two iliac crests and passes through L5–S1 up to 1 year of age, and through L4–L5 in older children and adults. Flexion changes the level crossed by the line in 58.3% of patients. ${K8(826)}</li>
    <li><b>Spine:</b> at birth there is a single kyphotic curve; lumbar lordosis comes with walking. Until then the spinous processes are parallel and the needle enters perpendicular to the back. The vertebrae are cartilaginous and can be injured. ${K8(826)}</li>
  </ul>
  <p>The epidural space extends from the foramen magnum to the sacral hiatus; posteriorly it is bounded by the laminae and the ligamentum flavum. It communicates freely with the paravertebral space and the nerve roots. At the dural cuff, near the spinal ganglion, arachnoid granulations protrude; local anaesthetic readily passes from here into the subarachnoid space. It contains vessels and lymphatics, and until 6–8 years of age it is filled with loose fat. ${K8(826)}</p>
  <h3>Rapid injection, high pressure</h3>
  <p>Vas et al. measured pressure through a 20 G epidural catheter in 20 infants. On entering the space the pressure was 1 ± 10 mmHg (range −17 to +16). ${K8(826)}</p>
  ${tablo(`Injection rate and epidural pressure (mmHg) ${K8(826)}`, ['Rate', 'Peak', '1 min after the end'], [
    ['1 mL/min', '27.8 ± 18.6', '12 ± 5.5'],
    ['0.5 mL/min', '15.2 ± 9.5', '14.8 ± 5.4']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-secim">
  <h2>Epidural for whom, and at which level?</h2>
  <p class="intro">The young child tolerates an epidural without significant haemodynamic change. The level of entry is debated; it depends on age and the anaesthetist's experience. ${K8('826–827')}</p>
  ${sekil('secim', 'Caudal, lumbar, thoracic: decision path', `For a single dose in surgery below the umbilicus, the caudal route is generally chosen in infants and young children, and the lumbar route in older children. Advancing a catheter over a long distance via the caudal route is reserved for experts. ${K8('824, 827')}`)}
  <p>The book recommends epidural anaesthesia for all major abdominal, retroperitoneal, pelvic and thoracic procedures. This includes pectus excavatum repair (preferably with two catheters) and scoliosis surgery. A few centres also use it in cardiac surgery, but most authors regard it as contraindicated because of anticoagulation. ${K8('826–827')}</p>
  <p>If a catheter is to be placed, the lumbar route is preferred at every age; the reason is the proximity of the caudal entry to the anus and the rare but real risk of contamination. ${K8(827)} For a high thoracic level, the most reliable approach is a thoracic epidural. If experience is lacking, some authors recommend advancing a catheter over a long distance via the caudal route; this too requires experience and luck. Even in experienced hands, almost 30% of catheters end up in the wrong place. ${K8(827)}</p>
  <p>Serious risks of advancing the catheter this far: trauma to the cord or vessels, bacterial contamination, and breakage or kinking around a nerve root on withdrawal. ${K8(827)}</p>
  ${tablo(`Contraindications specific to epidural anaesthesia ${K8(827)}`, ['Condition', 'Decision'], [
    ['Serious malformation of the spine and cord (except spina bifida occulta)', 'Contraindicated'],
    ['Intraspinal lesion or tumour', 'Contraindicated'],
    ['Tethered cord', 'Contraindicated'],
    ['Hydrocephalus, raised intracranial pressure, unstable epilepsy, reduced intracranial compliance', 'Avoid in most cases. Depending on the circumstances, these may not be absolute contraindications'],
    ['Previous spinal surgery', 'Makes epidural and spinal anaesthesia difficult or impossible but is not a contraindication in the absence of an underlying cord lesion']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-lomber">
  <h2>Lumbar epidural: know the depth beforehand</h2>
  <p class="intro">The technique resembles that in adults (<a href="#/dersler/klinik/22d">22d</a>), but the child is usually under anaesthesia and the space is very superficial. ${K8('824, 827')}</p>
  ${sekil('mesafe', 'How many millimetres from skin to target?', `The points are approximate values read from the book's graph. The dashed line is a rough estimate for 6 months–10 years. ${K8('824, 827')}`)}
  <p>The estimate of 1 mm per kg is useful between 6 months and 10 years of age. ${K8(827)} The graph shows why this is only a rough guide: in small children the curve lies above this line. ${K8(824)} Ultrasound measures the distance to the ligamentum flavum and the posterior dura exactly. ${K8(827)}</p>
  <ol>
    <li><b>Position:</b> semi-prone, operative side down, spine flexed. An awake child may sit. ${K8(827)}</li>
    <li><b>Level:</b> enter in the midline below L2–L3, which represents the lower limit of the conus. ${K8(827)} In the newborn the conus ends at L3 or L4; choose a lower level (<a href="#/dersler/klinik/36a">36a</a>). ${K8(808)}</li>
    <li><b>Paramedian approach:</b> an option if there is a spinous process anomaly or spinal deformity. ${K8(827)}</li>
    <li><b>Loss of resistance:</b> saline is more common. Air or carbon dioxide may be more sensitive in the newborn and infant. ${K8(827)} If you are working with ultrasound, use saline; it improves visualisation. ${K8(826)}</li>
    <li><b>Check:</b> disconnect the syringe; neither blood nor cerebrospinal fluid (CSF) should flow back. ${K8(827)}</li>
    <li><b>Injection:</b> give slowly through the needle or the catheter. Under 2 years of age, a probe placed on the line of the spinous processes shows the dura being progressively displaced. ${K8(827)}</li>
  </ol>
  ${sekil('kateter', 'How many centimetres should the catheter be advanced?', `Schematic longitudinal section. ${K8(827)}`)}
  <p>The catheter should not exceed 3 cm in the space. More than this causes kinking, knotting, a unilateral block or irregular spread. Tunnelling reduces accidental dislodgement and contamination. The tip of a catheter advanced a long way is checked as in the caudal route. ${K8(827)}</p>
  <p>Ultrasound can show the spinal canal, the position of the cord, and the gap between the ligamentum flavum and the caudal spinous process. ${K8(827)}</p>
  <p><b>Limit of ultrasound:</b> the needle is in the midline and the probe is in the paramedian longitudinal plane; this tangential relationship can make it hard to see the shaft and tip. Real-time visualisation of the catheter requires an assistant. Ultrasound does not prevent you from continuously testing for loss of resistance. ${K8(826)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-infuzyon">
  <h2>Epidural dose, infusion and patient control</h2>
  <p class="intro">First determine the volume according to the level needed, then the hourly ceiling according to age. ${K8('827–828')}</p>
  ${sekil('infuzyon', 'Calculate the infusion rate with Table 76.8', `The rates are the ceilings in the book's table; the mL/h value is found by multiplying by weight. ${K8(828)}`)}
  <p><b>Volume:</b> about 0.1 mL per year of age is needed for one neuromere. The usual volume is 0.5–1 mL/kg (maximum 20 mL). In more than 80% of patients the upper limit of the sensory block lies between T9 and T6. ${K8(827)}</p>
  ${tablo(`Initial and repeat epidural doses ${K8('827–828')}`, ['Drug', 'Initial', 'Repeat (according to pain score)'], [
    ['Bupivacaine, levobupivacaine', '0.25% + adrenaline 5 µg/mL (1/200 000)<br>&lt; 20 kg: 0.75 mL/kg<br>20–40 kg: 8–10 mL (or 0.1 mL/year of age per neuromere)<br>&gt; 40 kg: as in adults', '0.25% or 0.125%, 0.1–0.3 mL/kg, every 6–12 hours'],
    ['Ropivacaine', '0.2%; the same in mL/kg as bupivacaine', '0.15% or 0.2%, 0.1–0.3 mL/kg, every 6–12 hours'],
    ['Adjuvant', 'Avoid under 6 months<br>Fentanyl 1–2 µg/kg or sufentanil 0.1–0.6 µg/kg or clonidine 1–2 µg/kg', 'Preservative-free morphine 25–30 µg/kg, every 8 hours']
  ])}
  ${tablo(`Maximum rate in continuous infusion: bupivacaine, levobupivacaine ${K8(828)}`, ['Age', 'mg/kg/h', '0.125% ile', '0.0625% ile'], [
    ['&lt; 4 months', '0.2', '0.15 mL/kg/h', '0.3 mL/kg/h'],
    ['4–18 months', '0.25', '0.2 mL/kg/h', '0.4 mL/kg/h'],
    ['&gt; 18 months', '0.3–0.375', '0.3 mL/kg/h', '0.6 mL/kg/h']
  ])}
  <ul>
    <li><b>Ropivacaine infusion:</b> use the same age-specific rates in mg/kg/h; concentration 0.1%, 0.15% or 0.2%. <b>Do not exceed 36 hours in infants under 3 months of age.</b> ${K8(828)}</li>
    <li><b>Choose a single adjuvant for the infusion:</b> fentanyl 1–2, sufentanil 0.25–0.5, morphine 10 or hydromorphone 1–3 µg/mL. ${K8(828)}</li>
    <li><b>Single injection:</b> clonidine 1–2 µg/kg; where indicated, morphine 30 µg/kg or hydromorphone 10 µg/kg. Adjuvants are initially avoided under 6 months. ${K8('827–828')}</li>
    <li><b>Major surgery that causes prolonged pain</b> requires a catheter and a postoperative infusion. ${K8(827)}</li>
  </ul>
  <p>Milligram ceilings are in <a href="#/dersler/klinik/36b">36b</a>, and accumulation during infusion is in <a href="#/dersler/klinik/36a">36a</a>.</p>
  <div class="note plain"><b>Atlas note.</b> The table in the book lists clonidine for infusion as "clonidine 0.3 in 1 µg/mL solution"; the unit is missing. Do not use this line as a dose. ${K8(828)}</div>
  <h3>Patient-controlled epidural analgesia (PCEA)</h3>
  <p>An option for the mature child who understands the concept and wants to use it. ${K8(827)}</p>
  ${tablo(`Two prospective studies ${K8('827–828')}`, ['', '128 children, &gt; 5 years', '58 children, 7–12 years, lower limb orthopaedics'], [
    ['Solution', 'Bupivacaine 0.0625% or 0.125% + fentanyl 2–10 µg/mL', 'Ropivacaine 0.2%'],
    ['Basal', '≤ 0.2 mL/kg/h', '1.6 mL/h'],
    ['Bolus', '1–3 mL, every 15–30 minutes', '2 mL, 10-minute lockout'],
    ['Upper limit', 'Bupivacaine 0.4 mg/kg/h', 'Not given in the book'],
    ['Comparison', 'None', '0.2 mL/kg/h continuous infusion'],
    ['Result', 'Success 90.1%; treatment was stopped in 6.1% because of side effects and in 3.8% because of inadequate analgesia', 'Pain scores were identical and excellent in both groups. Hourly ropivacaine consumption was halved with PCEA']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-torasik">
  <h2>Thoracic and cervical epidural</h2>
  <p class="intro">Thoracic epidural is reserved for chest and upper abdominal surgery needing prolonged analgesia, so it is performed with a catheter. Because of its narrow indication and the risk of cord injury, it is not common in children. ${K8(828)}</p>
  ${sekil('torasik', 'The needle lies flatter with age', `The relationship between age and angle is schematic. 14 years is not a threshold. The book describes perpendicular insertion in infants under 1 year of age and cephalad angulation of up to 45 degrees thereafter. ${K8(828)}`)}
  <p>Under 1 year of age, especially with the spine flexed, it resembles the lumbar entry: the needle is perpendicular to the line of the spinous processes. As the child grows and spinal curves develop, the technique becomes more like that used in adults; the Tuohy needle is directed cephalad at up to 45 degrees to the skin. A paramedian approach is rarely needed. ${K8(828)} In the infant, ultrasound shows the dura, the progress of the needle and, often, the final position of the catheter tip. ${K8(828)}</p>
  <p><b>Cervical epidural</b> has no surgical indication in children. It is considered very rarely in chronic pain, or almost only in adolescents, before amputation of the upper arm at the level of the scapula (humeral osteosarcoma) to prevent phantom pain. The technique is as in adults. ${K8(829)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-bos">
  <h2>Spinal: why is the dose per kilogram higher in infants?</h2>
  <p class="intro">Infants have a large CSF volume per kg, and a large proportion of this CSF is in the spinal canal. Because the drug is diluted in more fluid, the mg/kg dose rises. ${K8(829)}</p>
  ${sekil('bos', 'CSF volume and the proportion in the spinal canal', `The column is based on the lower limit of 10 mL/kg for the newborn and the upper limit of 2 mL/kg for the adult. ${K8(829)}`)}
  ${tablo(`CSF volume and distribution ${K8(829)}`, ['Age', 'CSF (mL/kg)', 'Proportion in the spinal subarachnoid space'], [
    ['Newborn', '&gt; 10', 'About half'],
    ['Infant, &lt; 15 kg', '4', 'About half'],
    ['Child', '3', 'About half in the young child'],
    ['Adolescent, adult', '1.5–2', '25% in the adult']
  ])}
  <p>Under 1 year of age the cord and dural sac end lower. In the supine infant CSF pressure is low, and it falls further under general anaesthesia. Therefore advance the needle slowly and check for CSF backflow before advancing. ${K8(829)}</p>
  <h3>Circulation</h3>
  <ul>
    <li><b>Over 5 years:</b> children respond as adults do. ${K8(829)}</li>
    <li><b>Younger:</b> marked hypotension or bradycardia is not expected, even with a cardiac malformation. ${K8(829)}</li>
    <li><b>Exception:</b> in infants aged 1.5–5 months, mean arterial pressure fell in the first 10 minutes after 0.8 mg/kg of 0.5% bupivacaine. The fall was transient, well tolerated and corrected quickly with intravenous fluid. ${K8(829)}</li>
    <li><b>Premature:</b> in infants of 41 weeks postconceptional age, a similar fall was accompanied by reduced cerebral blood flow. ${K8(829)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36c-spinal">
  <h2>Spinal: indication, technique, dose</h2>
  <p class="intro">The classic patient is an infant born prematurely, with a postconceptional age below 60 weeks, scheduled for inguinal hernia repair. General anaesthesia or even light sedation predisposes the infant to postoperative apnoea. ${K8(829)}</p>
  ${sekil('spinal', 'Spinal anaesthesia in infants in the sitting and lateral positions', `The picture was drawn for this atlas. ${K8(829)}`)}
  <p><b>Even spinal anaesthesia alone does not eliminate the risk of apnoea.</b> Apnoea can also occur before the operation. Admit and monitor infants at risk. ${K8(829)}</p>
  <p>Other uses are limited and debated: elective lower abdominal and lower limb surgery, sometimes cardiac surgery or catheterisation. The possible neurocognitive effect of general anaesthesia has increased interest in spinal anaesthesia in infants. ${K8(829)}</p>
  <p>The technique resembles lumbar puncture; the infant lies on the side or sits. Hyperbaric tetracaine and bupivacaine are used most often, and isobaric bupivacaine is also an option. According to the book, ropivacaine and levobupivacaine are not approved for spinal use in children. ${K8(829)}</p>
  ${tablo(`Spinal dose in the newborn, 0.5% solution ${K8(830)}`, ['Drug', 'Dose', 'Duration'], [
    ['Tetracaine', '0.6–1 mg/kg', '60–75 min'],
    ['Bupivacaine', '0.5–1 mg/kg', '65–75 min'],
    ['Ropivacaine', '1.08 mg/kg', '50–70 min'],
    ['Levobupivacaine', '1 mg/kg', '75–90 min']
  ])}
  <p>With tetracaine or bupivacaine, give 0.5–0.8 mg/kg for a low-to-mid level and 1 mg/kg for a high level (T2–T4). The risk of amide toxicity is high in newborns and infants, and higher still in jaundice. ${K8(830)}</p>
  <p><b>The mg/kg dose falls with age.</b> ${K8(830)}</p>
  ${tablo(`Reported doses in older children, 0.5% solution ${K8(830)}`, ['Drug', 'Age', 'Dose'], [
    ['Hyperbaric bupivacaine', '6 months–14 years', '0.2 mg/kg; success 98%'],
    ['Levobupivacaine', '1–14 years', '0.3 mg/kg'],
    ['Ropivacaine', '1–17 years', '0.5 mg/kg']
  ])}
  <div class="note plain"><b>Atlas note.</b> In the infant-to-adolescent section of Table 76.9, there are eight rows of doses for four drugs. Because the weight bands and the 20 mg limit could not be matched reliably, only the doses reported in the studies cited in the text are shown above. ${K8(830)}</div>
  <ul>
    <li><b>Adjuvants:</b> clonidine 1 µg/kg (newborn), fentanyl 1 µg/kg (under 1 year), morphine 4–5 µg/kg (any age). The aim is to prolong the duration. ${K8(830)} The general additive table gives different values for intrathecal morphine (10, at most 20 µg/kg). Do not interpret these two tables as a single dose range. ${K8('814, 830')}</li>
    <li><b>In cardiac patients</b> a higher morphine dose has been used for adequate postoperative analgesia. ${K8(830)}</li>
  </ul>
  <h3>Limits and complications</h3>
  <ul>
    <li><b>Failure:</b> technically difficult in newborns and infants; 10–25%. ${K8(830)}</li>
    <li><b>Short duration, no lasting analgesia:</b> an awake caudal or an additional ilioinguinal/iliohypogastric block is often considered. ${K8(830)}</li>
    <li><b>Post-dural puncture headache:</b> rare under 8 years of age, but it occurs. A pencil-point needle may reduce its frequency. ${K8(830)}</li>
    <li><b>Others:</b> all complications of lumbar epidural anaesthesia can also occur after spinal anaesthesia ${K8(830)}; complications in adults are described in <a href="#/dersler/klinik/22e">22e</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on caudal block, epidural technique and doses, and spinal anaesthesia in infants.</p>
  <div data-viz="mtf" data-q="kl36c-1"></div>
  <div data-viz="mtf" data-q="kl36c-2"></div>
  <div data-viz="mtf" data-q="kl36c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>An infant born prematurely, with a postconceptional age below 60 weeks, is scheduled for inguinal hernia repair. ${K8(829)} Describe your anaesthetic options and how you would perform the block you choose.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>The main risk:</strong> apnoea after general anaesthesia and light sedation in an ex-premature infant under 60 weeks. Even if I choose a block, I admit and monitor the infant. ${K8(829)}</li>
    <li><strong>Options:</strong> awake spinal or awake caudal (single dose or catheter). With spinal, failure is 10–25% and the block is short. ${K8('824, 830')}</li>
    <li><strong>Contraindications:</strong> major sacral malformation, meningitis, raised intracranial pressure, severe coagulopathy, skin or subcutaneous lesion at the entry site. ${K8('817, 824')}</li>
    <li><strong>Spinal technique:</strong> lateral or sitting; I take into account that the cord and dural sac end lower. I advance the needle slowly and check for CSF backflow. ${K8(829)}</li>
    <li><strong>Worked example for a newborn:</strong> with 0.5% bupivacaine at 0.5–1 mg/kg, 4 kg gives 2–4 mg, that is, 0.4–0.8 mL. The duration in the table is 65–75 minutes. ${K8(830)}</li>
    <li><strong>Short block duration:</strong> as an alternative I consider an awake caudal (preferably at most 1 mL/kg), and an ilioinguinal or iliohypogastric block for additional analgesia. ${K8('825, 830')} In infants the toxicity risk of amide-type local anaesthetics is increased. ${K8(830)}</li>
    <li><strong>Circulation:</strong> usually stable. In one study the pressure fall in the first 10 minutes corrected quickly with intravenous fluid. ${K8(829)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the midline section of the sacrum: the opening in the arch of S5 and often S4, the sacrococcygeal membrane, the epidural space, the tip of the dural sac. Show the needle first perpendicular, then cephalad after the membrane; write "mean 30 mm at 10 months–18 years, range 13.6–54.7 mm" for the hiatus–sac distance. ${K8('824–825')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What is the Armitage scheme, and why do you stop at 1 mL/kg? ${K8(825)} (2) Why do you prefer the lateral position to sitting for lumbar epidural? ${K8(826)} (3) In a 2-month-old 5 kg infant, what is the maximum mL/h at which you would set a 0.125% bupivacaine infusion? (0.15 mL/kg/h: 0.75 mL/h) ${K8(828)} (4) How do you confirm the tip position of a catheter advanced to the thoracic level via the caudal route? ${K8(825)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Caudal block is a suitable option up to 6–7 years of age. The hiatus–dural sac distance averages 30 mm, but can fall to 13.6 mm. ${K8(824)}</li>
    <li>Armitage: 0.5 sacral, 1 lumbar, 1.25 mL/kg mid-thoracic. The preferred upper limit is 1 mL/kg. ${K8(825)}</li>
    <li>A lateral, flexed position moves the cord away from the ligamentum flavum; in infants Tuffier's line is at L5–S1. ${K8(826)}</li>
    <li>Lumbar epidural is done below L2–L3, and the catheter is advanced at most 3 cm. ${K8(827)}</li>
    <li>The ceiling for a bupivacaine infusion is 0.2 mg/kg/h under 4 months, 0.25 at 4–18 months, then 0.3–0.375. ${K8(828)}</li>
    <li>For a thoracic epidural, the needle is inserted perpendicularly in infants under 1 year of age. As the child grows, it is angled cephalad by up to 45 degrees. ${K8(828)}</li>
    <li>Neonatal spinal anaesthesia: the CSF volume per kilogram and the dose are high. With tetracaine or bupivacaine the duration is about 60–75 minutes. The infant at risk of apnoea is admitted and monitored. ${K8('829–830')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/36b">← Safety of paediatric regional anaesthesia, contraindications, LAST, equipment/maximum doses and ultrasound principles</a>
    <a href="#/dersler/klinik/36d">Next: Paediatric upper limb (brachial plexus, terminal) and lower limb peripheral nerve blocks →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl36c-1'] = soru(1, 'Which of the following are true about caudal block in children?', 'K8 C2 B76 · Caudal anaesthesia', [
    { t: 'The sacral hiatus is a dorsal fusion defect of the arch of the first sacral vertebra.', d: false, n: 'False. The opening arises from non-fusion of the arches of S5 and often S4 posteriorly [[K8 C2 s. 824]].' },
    { t: 'The sacrococcygeal membrane is the continuation of the ligamentum flavum over the sacrum.', d: true, n: 'True. The membrane covers the hiatus and is the structure the needle passes through [[K8 C2 s. 824]].' },
    { t: 'In the Armitage scheme, 1 mL/kg of local anaesthetic blocks all sacral and lumbar dermatomes.', d: true, n: 'True. 0.5 mL/kg is for all sacral dermatomes and 1.25 mL/kg for at least mid-thoracic level [[K8 C2 s. 825]].' },
    { t: 'Because epidural fat becomes fluid with age, local anaesthetic spreads more easily from the caudal route after 7 years of age.', d: false, n: 'False. Fat becomes denser with growth and spread decreases; failure also increases especially above 7 years of age [[K8 C2 s. 824]].' },
    { t: 'With the ropivacaine dose held constant, a larger volume and lower concentration produced a higher block level.', d: true, n: 'True. In the Hong study, 1.5 mL/kg of 0.15% reached T6 and 1 mL/kg of 0.225% reached T11 [[K8 C2 s. 825]].' }
  ]);

  VERI.sorular['kl36c-2'] = soru(2, 'Which of the following are true about epidural anaesthesia in children?', 'K8 C2 B76 · Epidural anaesthesia', [
    { t: 'In an infant under one year of age, the line joining the iliac crests passes through the L5–S1 level.', d: true, n: 'True. In older children and adults it lies between L4 and L5 [[K8 C2 s. 826]].' },
    { t: 'The sitting position widens the epidural space by moving the spinal cord away from the ligamentum flavum.', d: false, n: 'False. In the sitting position the cord moves posteriorly; flexion in the lateral decubitus position widens the space [[K8 C2 s. 826]].' },
    { t: 'In an infant under four months, the maximum rate for continuous epidural infusion of bupivacaine is 0.375 mg/kg/h.', d: false, n: 'False. At this age the limit is 0.2 mg/kg/h; 0.3–0.375 mg/kg/h is for those over 18 months [[K8 C2 s. 828]].' },
    { t: 'For a thoracic epidural, the Tuohy needle is placed perpendicular to the line of the spinous processes in an infant under 1 year of age.', d: true, n: 'True. As the child grows, the needle is directed cephalad at up to 45 degrees to the skin [[K8 C2 s. 828]].' },
    { t: 'It is recommended that the lumbar epidural catheter be advanced at least 5 cm in the space.', d: false, n: 'False. To prevent kinking, knotting and irregular spread, it is not advanced more than 3 cm [[K8 C2 s. 827]].' }
  ]);

  VERI.sorular['kl36c-3'] = soru(3, 'Which of the following are true about spinal anaesthesia in newborns and infants?', 'K8 C2 B76 · Spinal anaesthesia', [
    { t: 'In the newborn the CSF volume per kilogram is greater than in the adult.', d: true, n: 'True. It is more than 10 mL/kg in the newborn and 1.5–2 mL/kg in the adult [[K8 C2 s. 829]].' },
    { t: 'For 0.5% bupivacaine in the newborn, the spinal dose given in the table is 0.5–1 mg/kg.', d: true, n: 'True. With this dose the block lasts 65–75 minutes [[K8 C2 s. 830]].' },
    { t: 'Spinal anaesthesia without sedation in an infant born prematurely completely eliminates postoperative apnoea.', d: false, n: 'False. Apnoea can also occur after spinal anaesthesia alone; the at-risk infant is admitted and monitored [[K8 C2 s. 829]].' },
    { t: 'The reported failure rate of spinal anaesthesia in infants is 10–25%.', d: true, n: 'True. The technique is difficult; the short duration and the absence of residual analgesia are also limitations [[K8 C2 s. 830]].' },
    { t: 'Post-dural puncture headache is rare in children under 8 years of age, but it can occur.', d: true, n: 'True. A pencil-point needle may reduce its frequency [[K8 C2 s. 830]].' }
  ]);
})();
