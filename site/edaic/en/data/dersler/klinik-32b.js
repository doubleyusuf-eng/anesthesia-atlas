VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['oturur', 'Sitting position'],
    ['beyin', 'Cerebral perfusion'],
    ['vhe', 'Air embolism'],
    ['boyun', 'Neck and pneumocephalus'],
    ['robotik', 'Robotic surgery'],
    ['sinir', 'Nerve injury'],
    ['onlem', 'ASA measures'],
    ['ulnar', 'Ulnar nerve'],
    ['pleksus', 'Brachial plexus'],
    ['ust', 'Radial, median, SSEP'],
    ['alt', 'Lower limb'],
    ['emg', 'Assessment and EMG'],
    ['basi', 'Pressure and bites'],
    ['nora', 'NORA'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/32b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 32 · Lesson 32b · Miller supplement',
    baslik: 'The sitting position and positioning for robotic surgery, peripheral nerve injury, pressure/bite injuries and NORA',
    lede: `In the sitting position the main hazards are venous air embolism and cerebral hypoperfusion. ${K8('1133–1135')} Peripheral nerve injury is rare, but in the closed claims data of the American Society of Anesthesiologists (ASA) it is second only to death. ${K8(1136)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32b-oturur">
  <h2>Sitting position: convenient for the surgeon, risky for the patient</h2>
  <p class="intro">It gives excellent access to the upper posterior cervical spine and the posterior fossa; because blood drains by gravity the surgical field is cleaner and blood loss is reduced. ${K8(1133)}</p>
  ${sekil('oturur', 'Sitting position with Mayfield pins', `Tap the numbers: head fixation, chin–chest distance, arms, hip, knees and feet. ${K8('1133–1134')} ${K8(1141)}`)}
  <p>The patient does not actually sit upright but is semi-recumbent. ${K8(1134)} In the <b>beach chair</b> (lawn chair) position for shoulder surgery the head is tilted back even further. ${K8(1133)} Its advantage over the lateral decubitus position is anterior and posterior access to the shoulder and a wide range of arm movement. ${K8(1133)} In the sitting position access to the airway is generally excellent, facial oedema is less, and pulmonary mechanics are reasonably preserved. ${K8(1133)}</p>
  <h3>When positioning the patient</h3>
  <ul>
    <li><b>Hip.</b> Flexion should be less than 90° so as not to stretch the sciatic nerve. ${K8(1133)}</li>
    <li><b>Knee and foot.</b> The knees are slightly flexed and the feet are supported and padded. ${K8(1133)} The legs are kept as high as possible for venous return. ${K8(1134)}</li>
    <li><b>Arms.</b> Support them so that the shoulders are slightly raised; do not press on the ulnar region of the elbow. ${K8('1133–1134')} Placing and supporting the arms on the abdomen is a common variation. ${K8(1134)}</li>
    <li><b>Head.</b> It is fixed to a special headrest with rigid pins or tape. ${K8(1133)} Attach the support preferably to the back section of the table; in an emergency the back can be lowered without detaching the headrest. ${K8(1134)}</li>
  </ul>
  <h3>Complications of the position</h3>
  <p>Venous air embolism (VAE), haemodynamic instability, cerebral ischaemia, pneumocephalus, quadriplegia, spinal cord infarction, macroglossia and peripheral nerve injury. ${K8('1133–1135')}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-beyin">
  <h2>Cuff on the arm, brain above</h2>
  <p class="intro">In every position with the head up, blood pressure is adjusted by taking the height of the brain into account. ${K8(1134)}</p>
  ${sekil('beyin', 'How much of the pressure at heart level remains in the brain?', `Change the mean arterial pressure (MAP) and the height of the head above the heart; read the pressure at brain level. ${K8(1135)}`, `In the example hydrostatic model, MAP at brain level (mmHg) = MAP at heart level − 0.78 × height (cm). The coefficient is adapted from the pressure difference given for the leg in the same chapter. ${K8(1128)} ${K8(1134)}`)}
  <p>In the sitting position blood pools in the lower body; hypotension is very common. ${K8(1135)} Mean and systolic arterial pressure and cardiac index all fall. ${K8(1135)} For this reason sit the patient up <b>gradually</b>; have intravenous fluid and a vasopressor ready. ${K8(1135)}</p>
  <h3>Proposed causes of cerebral ischaemia</h3>
  <ul>
    <li>Low cerebral perfusion due to decreased cardiac output ${K8(1135)}</li>
    <li>Intended or unintended hypotension ${K8(1135)}</li>
    <li>Anaesthesia abolishing compensatory mechanisms ${K8(1135)}</li>
    <li>Forgetting the height of the head when adjusting the pressure ${K8(1135)}</li>
    <li>Narrowing or occlusion of the vertebral artery when the head is turned to the side ${K8(1135)}</li>
    <li>Air embolism ${K8(1135)}</li>
  </ul>
  <p>In 124 patients undergoing shoulder arthroscopy, cerebral desaturation was found in 80% in the beach chair position and 0% in the lateral decubitus position. ${K8(1135)} Ephedrine and phenylephrine restored cerebral perfusion pressure when it fell transiently during hypotensive episodes. ${K8(1135)} Cerebral oximetry may help early diagnosis, but there is no gold standard. ${K8(1135)} The value also changes with position and carbon dioxide; interpret it when ventilation and position are stable. ${K8(1135)}</p>
  <p><b>Practical goal:</b> monitor the pressure relative to brain level, prevent or rapidly treat hypotension and bradycardia, and do not bring the head into extreme positions that endanger the cerebral vessels. ${K8(1135)} Pressure monitoring in the beach chair: <a href="#/dersler/klinik/17b">Lesson 17b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-vhe">
  <h2>Venous air embolism: listen for early signs and stop air entry</h2>
  <p class="intro">The surgical field is above the heart, and the dural venous sinuses are open and valveless; air can be drawn towards the heart. ${K8(1133)} Continuous monitoring for VAE in the sitting position is <b>essential</b>, but there is no single standard method. ${K8(1135)}</p>
  ${sekil('vhe', 'How much air, which monitor?', `Increase the amount of air and compare the detection thresholds of TOE and TTD. ${K8(1135)}`, `The axis is logarithmic. The source gives numbers only for TOE, transthoracic Doppler and the estimated lethal volume; the traces of the other monitors are schematic and show no numerical threshold. ${K8(1135)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>VAE monitors, from the most sensitive to late signs</caption>
    <thead><tr><th scope="col">Monitor</th><th scope="col">Sensitivity</th></tr></thead>
    <tbody>
      <tr><th scope="row">Transoesophageal echocardiography (TOE)</th><td>The most sensitive: 0.02 mL/kg. During neurosurgery in the sitting position, it detects some air in the vast majority of patients. ${K8(1135)}</td></tr>
      <tr><th scope="row">Transcranial Doppler</th><td>Monitors the middle cerebral artery; it is almost as sensitive as TOE. ${K8(1135)}</td></tr>
      <tr><th scope="row">Transthoracic Doppler (TTD)</th><td>The most sensitive noninvasive monitor: about 0.05 mL/kg. The probe is placed near the left or right sternal border, between the 2nd and 4th intercostal spaces. ${K8(1135)}</td></tr>
      <tr><th scope="row">Pulmonary artery catheter, oesophageal stethoscope, end-tidal CO₂ (ETCO₂)</th><td>Much less sensitive. ${K8(1135)}</td></tr>
      <tr><th scope="row">ECG and pulse oximetry</th><td>A later sign. ${K8(1135)}</td></tr>
    </tbody></table></div>
  <p>The severity is determined by the amount of air and the rate of entry. ${K8(1135)} Animal data suggest that 3–5 mL/kg is lethal in adults; in reality much less can also suffice. ${K8(1135)} Arrhythmia, desaturation, acute pulmonary hypertension, circulatory compromise and cardiac arrest can develop. ${K8(1133)} Because there is no standard of measurement and grading, the reported incidence varies widely. ${K8(1133)}</p>
  <h3>If there is a patent foramen ovale (PFO)</h3>
  <p>If air passes to the arterial side it can cause stroke or myocardial infarction. ${K8(1133)} For this reason preoperative contrast echocardiography is the traditional recommendation; a negative result does not guarantee that the septum is intact. ${K8(1133)} PFO has generally been regarded as a contraindication to the sitting position. ${K8(1135)} A review cited in the book questions this view: VAE was detected in 40% of patients with a known PFO, and paradoxical embolism was never seen. ${K8(1135)} The surgeon and anaesthetist should discuss the decision and obtain the patient's informed consent. ${K8(1135)}</p>
  <h3>Treatment</h3>
  ${sekil('tedavi', 'Where along the path of the air does each intervention act?', `Choose an intervention; see where the air travelling from the open sinus to the right heart is stopped. ${K8(1135)}`, `The heart and vascular route are schematic. ${K8(1135)}`)}
  <ol>
    <li><b>Stop air entry.</b> The surgeon stops the operation, fills the field with normal saline and, if necessary, applies bone wax. ${K8(1135)}</li>
    <li><b>Increase the inspired O₂ fraction to 100%.</b> It helps in hypoxaemia or hypotension; by denitrogenation it may reduce the volume of the embolus. ${K8(1135)}</li>
    <li><b>Support the circulation.</b> Give intravenous fluid and a vasoactive agent. ${K8(1135)}</li>
    <li><b>Position.</b> K8 describes the left-side-down Trendelenburg position in suitable cases, but it is difficult or impossible in some operations. ${K8(1135)}</li>
    <li><b>Aspirate.</b> For this purpose a central venous catheter is generally placed before surgery. ${K8(1135)} In an ex vivo study multi-orifice and single-orifice catheters retrieved 50–60% of the injected air. ${K8(1135)}</li>
  </ol>
  <div class="note plain"><b>Atlas note.</b> The translation says that the patient is tilted head down on the left side to “create” an air lock at the right ventricular outflow ${K8(1135)}; the aim is to <b>prevent or relieve</b> the lock by moving the air away from the outflow tract.</div>
  <p>Position of the catheter tip and the sequence of steps in posterior fossa surgery: <a href="#/dersler/klinik/08a">Lesson 08a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-boyun">
  <h2>Excessive neck flexion puts the spinal cord, vessels and tongue at risk</h2>
  <p class="intro">An extreme neck position can obstruct arterial and venous flow; hypoperfusion or venous congestion results in the brain. ${K8(1133)}</p>
  ${sekil('boyun', 'How many fingers between chin and chest?', `Increase neck flexion, add the TOE probe; watch the risk to the tube, tongue and spinal cord. ${K8(1133)} ${K8(1141)}`, `Schematic sagittal section; the slider does not show flexion in degrees. ${K8(1141)}`)}
  <h3>Cervical spinal cord</h3>
  <p>In the ASA Closed Claims review of 1970–2007, surgery in the sitting position was a risk factor for cervical spinal cord injury. ${K8(1133)} The exact mechanism is unknown; hyperextension, hyperflexion and excessive rotation are risk factors. ${K8(1133)} It is thought that quadriplegia and spinal cord infarction may be due to impaired arterial perfusion in these positions. ${K8(1135)} Examine the range of cervical movement before surgery; in flexion leave adequate space between the mandible and the sternum. ${K8(1133)}</p>
  <h3>Macroglossia</h3>
  <p>After operations in the sitting position, pressure, ischaemia and reduced venous return can cause swelling of the tongue. ${K8(1141)} In 50% of the reported macroglossia cases after neurosurgery the operation lasted longer than 8 hours, and 40% were suboccipital or posterior fossa procedures. ${K8(1141)} Excessive flexion can also obstruct the endotracheal tube. ${K8(1141)} The classic recommendation is a gap of <b>two fingers</b> between chin and chest. ${K8(1141)} Because the TOE probe lies between the flexed spine and the airway, it increases the pressure on the tongue and larynx; it requires extra care. ${K8(1141)}</p>
  <h3>Pneumocephalus</h3>
  <p>Imaging almost always shows pneumocephalus after cervical or posterior fossa surgery in the sitting position. ${K8(1135)} <b>Tension pneumocephalus</b> is very rare: subdural or ventricular air presses on intracranial structures. ${K8(1135)} Treatment is rapid diagnosis and surgical evacuation of the air. ${K8(1135)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-robotik">
  <h2>Positioning and access in robotic surgery</h2>
  <p class="intro">Once the robot is docked, access to the patient is limited; set up monitoring, insert lines, apply padding and position the patient beforehand. ${K8(1135)}</p>
  ${sekil('robotik', 'The abdomen inflates, the table tilts, the lung shrinks', `Progress from supine to steep Trendelenburg; watch the position of the diaphragm and the airway pressure. ${K8(1136)}`, `Lung volumes are schematic; for the rise in pressure the source gives only an upper limit, “up to 50%”. ${K8(1136)}`)}
  <p>Studies mostly cover urological and gynaecological procedures. ${K8(1135)} The patient is in 30–45° steep Trendelenburg or in the lithotomy position. The arms are neutral at the sides of the trunk. ${K8(1135)} Most of the haemodynamic change comes from insufflation; respiratory mechanics are also affected by position. ${K8(1136)} Functional residual capacity (FRC) is reduced by laparoscopy and falls further with the steep tilt; chest strapping may worsen this. ${K8(1136)}</p>
  <p>Peak and plateau pressures rise by up to 50%. ${K8(1136)} Because carbon dioxide insufflation also increases the minute ventilation requirement, mechanical ventilation becomes more difficult. ${K8(1136)} System safety and other physiological effects: <a href="#/dersler/klinik/31">Lesson 31</a>.</p>
  <h3>Preventing sliding and nerve injury</h3>
  <ul>
    <li><b>Try first.</b> Apply the steep tilt before docking the robot: does the patient slide, and is it tolerated physiologically? ${K8(1136)}</li>
    <li><b>Secure.</b> A non-slip mattress or a chest strap may reduce sliding. ${K8(1135)} In steep Trendelenburg avoid shoulder braces if possible. ${K8(1137)} A shoulder brace can injure the brachial plexus by stretching the neck–shoulder region; if used, monitor the stretch on the neck. ${K8(1135)}</li>
    <li><b>Airway.</b> Secure the tube well so that it does not move, and place a barrier that protects the face from equipment. ${K8('1135–1136')} Document whether there is an air leak around the endotracheal tube at the start of the operation and before extubation. ${K8(1136)}</li>
  </ul>
  <h3>Positioning complications</h3>
  <p>The incidence is 0.8–6.6%; in most studies it is below 1%. ${K8(1136)} In one study long operations, a high ASA score and excess intravenous fluid were risk factors; in a gynaecological series the only associated factor was previous abdominal surgery. ${K8(1136)}</p>
  <p>In robotic prostatectomy the most frequent complications were eye injury, peripheral nerve injury, rhabdomyolysis and compartment syndrome; the incidence was not different from open surgery. ${K8(1136)} Of the ASA members who responded to a survey, 21.7% had experienced a complication related to Trendelenburg. ${K8(1136)} Airway and facial oedema and brachial plexus injury were the most frequently recalled complications. ${K8(1136)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-sinir">
  <h2>Peripheral nerve injury: rare, but frequently litigated</h2>
  <p class="intro">In studies from 1990–1999 the frequency of perioperative nerve injury is 0.03–0.11%. ${K8(1136)} Nerve injury accounts for 22% of ASA closed claims. ${K8(1136)}</p>
  ${sekil('dava', 'How has the distribution of nerve injury claims changed?', `Select a period to see how the proportion of claims involving the ulnar nerve fell while that involving the spinal cord rose. ${K8('1136–1138')}`, `The first two views show claims, the third shows injuries at a single centre. ${K8(1136)} A period–nerve pair with no counterpart in the source is left blank. ${K8('1136–1138')}`)}
  <p>Possible symptoms include paraesthesia, tingling, muscle weakness and limb pain, among others. ${K8(1136)}</p>
  <p>The share of nerve injury claims has risen from 15% in the 1970s. ${K8(1136)} In a review of 5,280 claims (1990–2007) most patients recovered, and in 23% the injury was permanent. ${K8(1136)} The increase in spinal cord and lumbosacral root injury was predominantly associated with regional anaesthesia. ${K8(1136)} Among the known mechanisms, epidural haematoma and chemical injury together accounted for 29%. ${K8(1136)}</p>
  <p>In the single-centre series of 380,680 patients there were 112 injuries: 60% sensory, 24% sensory and motor, 14% pure motor. ${K8(1136)} The frequency data of this series differ from the ASA data, which report more claims after regional anaesthesia. ${K8(1136)}</p>
  <div class="note plain"><b>Atlas note.</b> The book gives the incidence in this series as 0.3% ${K8(1136)}; 112/380,680 comes to about <b>0.03%</b>.</div>
  <h3>How is a nerve injured?</h3>
  ${sekil('mekanizma', 'Stretch, compression and transection', `Choose the mechanism; compare what happens to the axons, myelin and the nerve's vessels. ${K8(1136)}`, `The cross-section and longitudinal section are schematic. ${K8(1136)}`)}
  <p>Axons are surrounded by endoneurium and fascicles by perineurium; the vasa nervorum supply the nerve with blood. ${K8(1136)} Myelin formed by Schwann cells speeds up conduction. ${K8(1136)} Details: <a href="#/dersler/fizyoloji/44">Structure and function of the neuron</a>. ${K8(1136)} </p>
  <p>Stretch, compression and transection can affect both sensory and motor fibres. ${K8(1136)} Compression can crush the nerve or myelin directly, or occlude its vessel and cause ischaemia. ${K8(1136)} Transection may be partial or complete, sharp or blunt. ${K8(1136)} The injury is graded by the Seddon or Sunderland classification, which is based on nerve anatomy. ${K8(1136)}</p>
  <div class="cols">
    <div class="card"><h4>Patient-related risks</h4><ul><li>Hypertension, diabetes, peripheral vascular disease ${K8(1136)}</li><li>Advanced age, heavy alcohol and tobacco use ${K8(1136)}</li><li>Low body mass index (BMI) and obesity ${K8(1136)}</li><li>Pre-existing neuropathy or paraesthesia ${K8(1137)}</li></ul></div>
    <div class="card"><h4>Anaesthesia- and surgery-related risks</h4><ul><li>General and epidural anaesthesia compared with monitored anaesthesia care, spinal anaesthesia and peripheral nerve blocks ${K8(1136)}</li><li>Prolonged surgery ${K8(1136)}</li><li>Because sensation or consciousness is abolished, pain may not provide an early warning ${K8(1136)}</li></ul></div>
  </div>
  <p><b>Double crush:</b> two separate subclinical injuries together can produce clinically significant neuropathy. ${K8(1137)} For this reason ask about pre-existing symptoms before surgery. ${K8(1137)} Even so, in a single patient the exact mechanism often cannot be found; injury can develop despite appropriate positioning and padding. ${K8(1137)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-onlem">
  <h2>ASA 2018: protecting the nerves joint by joint</h2>
  <p class="intro">Avoid two things: a position that stretches the nerve, and pressure on a superficial nerve. ${K8(1137)} As far as possible the patient's posture should look natural. ${K8(1137)}</p>
  ${sekil('onlem', 'Correct the position', `Choose the region and move from the risky to the recommended position; look at the nerve being stretched or compressed. ${K8('1137–1138')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Recommendations by nerve</caption>
    <thead><tr><th scope="col">Nerve</th><th scope="col">What to do?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Brachial plexus</th><td>In the supine position limit arm abduction to 90° if possible. ${K8(1137)} Table 34.1 recommends below 90° in the supine position. ${K8(1138)} In the prone position some patients may comfortably tolerate more abduction. ${K8(1137)} In both the supine and prone positions, do not turn the head excessively to the side. ${K8(1138)} In steep head-down tilt avoid shoulder braces, beanbags and arm abduction; use a non-slip mattress. ${K8(1138)} In the lateral position place the roll under the chest, away from the axilla. ${K8(1138)} When inserting a central catheter, locate the internal jugular vein with ultrasound. ${K8(1138)}</td></tr>
      <tr><th scope="row">Ulnar</th><td>Do not press on the postcondylar (ulnar) groove. ${K8(1137)} On the arm board the forearm should be supinated or neutral, and neutral at the side of the trunk. ${K8(1137)} Do not flex the elbow if possible. ${K8(1137)}</td></tr>
      <tr><th scope="row">Radial</th><td>Do not press on the spiral groove of the humerus for a long time. ${K8(1137)}</td></tr>
      <tr><th scope="row">Median</th><td>Do not extend the elbow beyond the range that was comfortable at the preoperative examination. ${K8(1137)}</td></tr>
      <tr><th scope="row">Sciatic</th><td>Do not stretch the hamstring muscles beyond the comfortable range; assess hip flexion together with the knee angle. ${K8(1137)} Avoid excessive hip flexion, knee extension and twisting of the lower back. ${K8(1138)}</td></tr>
      <tr><th scope="row">Femoral</th><td>As far as possible avoid extension and flexion of the hip. ${K8(1137)}</td></tr>
      <tr><th scope="row">Peroneal</th><td>Prevent prolonged pressure on the fibular head; use a specially padded support. ${K8(1137)} Shorten the duration of lithotomy; have two assistants lower the legs at the same time. ${K8(1138)}</td></tr>
      <tr><th scope="row">Spinal cord and roots</th><td>Avoid excessive cervical flexion and extension. ${K8(1138)} For regional anaesthesia in a patient receiving anticoagulants, consult the current guideline. ${K8(1138)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Before.</b> Assess body habitus, neurological symptoms, diabetes, peripheral vascular disease, alcohol dependence, arthritis and sex in the history and examination. ${K8(1137)} Where appropriate, check whether the patient comfortably tolerates the planned position. ${K8(1137)}</li>
    <li><b>During.</b> Check the position of the upper limb at intervals. ${K8(1137)} Take care with the appropriate use of the automatic blood pressure cuff on the upper arm. ${K8(1137)}</li>
    <li><b>Padding.</b> A padded arm board and, in the lateral position, a chest roll may be used. ${K8(1137)} Padding should spread the weight over a wide area and should not be tight. ${K8(1137)} No material has been shown to be superior to another. ${K8(1137)}</li>
    <li><b>After.</b> Perform a brief examination of nerve function in the limbs; record the positioning measures taken. ${K8(1137)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32b-ulnar">
  <h2>Ulnar nerve: palm up, but no guarantee</h2>
  <p class="intro">The nerve is superficial at the elbow; its neuropathy is multifactorial and cannot always be prevented. ${K8('1137–1138')}</p>
  ${sekil('ulnar', 'Course of the ulnar nerve at the elbow', `Tap the numbers: postcondylar groove, cubital tunnel, retinaculum and coronoid tubercle. ${K8('1137–1138')}`)}
  <p>The effect of arm position on pressure over the ulnar nerve and on somatosensory evoked potentials (SSEP) was investigated in awake volunteers. ${K8('1137–1138')} The least pressure on the ulnar nerve was in supination, then in the neutral position. ${K8(1138)} With the arm neutral, pressure decreased as abduction increased from 30° towards 90°. ${K8(1138)} SSEP abnormality was not always accompanied by clinical signs of entrapment. ${K8(1138)}</p>
  <h3>Who, and when?</h3>
  <ul>
    <li><b>Frequency.</b> In noncardiac surgery it developed in 7 of 1,502 patients; 3 still had symptoms two years later. ${K8(1137)}</li>
    <li><b>Late onset.</b> In 57% of cases lasting longer than three months, symptoms appeared after 24 hours. ${K8(1138)} In the claims data the mean onset was day 3. ${K8(1138)}</li>
    <li><b>Who?</b> In the same series 70% of patients were male and in 9% the symptoms were bilateral. ${K8(1138)} A patient who has been bedridden for a long time, or who is very thin or obese, is at high risk. ${K8(1138)} In the claims series advanced age also stands out. ${K8(1138)}</li>
    <li><b>Why men?</b> There is less protective fat, the flexor retinaculum is thicker and the tubercle of the coronoid process is larger; the nerve is more easily entrapped in the cubital tunnel. ${K8(1138)}</li>
    <li><b>The mechanism is often unclear.</b> A relationship with intraoperative position or anaesthetic technique has not been confirmed. ${K8(1138)} Only 9% of the claims had a clear mechanism; an elbow pad was documented in 27%. ${K8(1138)}</li>
  </ul>
  <p>Palsy can develop even when the arm is carefully padded and this is documented. ${K8(1138)} Comparative cross-section of pronation and supination: <a href="#/dersler/klinik/27b">Lesson 27b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-pleksus">
  <h2>The brachial plexus is stretched between two fixed points</h2>
  <p class="intro">The plexus is fixed to the cervical vertebrae and the axillary fascia, and follows a long, superficial course between them. ${K8(1138)} It is close to the mobile clavicle and humerus; it can be compressed between the clavicle and the first rib. ${K8(1138)}</p>
  ${sekil('pleksus', 'Which movement stretches the plexus and which compresses it?', `Choose the situation: abduction, head rotation, medial or lateral shoulder brace, sternal retraction. ${K8('1138–1139')}`, `Stretch and compression are schematic. ${K8('1138–1139')}`)}
  <ul>
    <li><b>Common causes.</b> Abduction of the arm more than 90°, turning of the head away from the injured side, asymmetric sternal retraction for the internal thoracic artery, direct trauma or compression. ${K8(1138)}</li>
    <li><b>Other harmful movements.</b> Rotation of the arm, elbow and wrist extension, shoulder depression, flexion of the head away from the arm. ${K8(1138)}</li>
    <li><b>Shoulder brace.</b> Medially it compresses the proximal roots; laterally it stretches the plexus by pushing the shoulder against the thorax. ${K8(1138)}</li>
    <li><b>Warning sign.</b> Inability to obtain consistent blood pressure readings from the arm or a weak pulse oximeter signal suggests neurovascular compression. ${K8(1138)}</li>
    <li><b>Ideal posture.</b> Head in the midline, arms at the sides, elbows slightly flexed, forearms supinated; no pressure on the shoulder and axilla. ${K8(1138)}</li>
  </ul>
  <p>In noncardiac surgery the incidence is 0.02%. ${K8(1138)} The complaint is often loss of sensation in the ulnar distribution. ${K8(1138)} In shoulder brace injury, a motor deficit in the radial and median distribution, often painless, is seen. ${K8(1138)} Three cases of injury to the upper and middle trunks after robotic prostatectomy were attributed to the combination of steep tilt and arm abduction. ${K8(1138)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Special situations</caption>
    <thead><tr><th scope="col">Situation</th><th scope="col">Finding</th></tr></thead>
    <tbody>
      <tr><th scope="row">Median sternotomy</th><td>The injury is particularly in the C8–T1 roots. ${K8(1139)} Unilateral sternal retraction can stretch the plexus. ${K8(1139)} The incidence was 4.9% in the prospective series; 73% of the cases were on the same side as the internal jugular cannulation, but the data predate widespread ultrasound use. ${K8(1139)} During retraction SSEP predicted injury. ${K8(1139)}</td></tr>
      <tr><th scope="row">Transaxillary robotic thyroidectomy</th><td>The arm is in 180° abduction; plexus injury 0.3%. ${K8('1138–1139')} Monitoring of motor evoked potentials and SSEP can detect a developing injury and allow repositioning. ${K8(1139)}</td></tr>
      <tr><th scope="row">Claims data</th><td>10% of the injuries were attributed directly to position; in half of these a shoulder brace was used in Trendelenburg (1999). ${K8(1139)} Of 311 injuries, 59 (19%) followed an axillary or interscalene block without general anaesthesia; the contribution of position in these cannot be determined. ${K8(1139)}</td></tr>
    </tbody></table></div>
  <p>Arrangement of trunks and cords: <a href="#/dersler/anatomi/04b">Brachial plexus</a>. Effect of arm angle: <a href="#/dersler/klinik/32a">Lesson 32a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-ust">
  <h2>Radial and median nerves and how SSEPs reflect arm position</h2>
  <p class="intro">In a series of a thousand consecutive spinal operations, changing the position of the arm reversed 92% of upper limb SSEP changes. ${K8(1139)}</p>
  ${sekil('ssep', 'SSEP change in five arm positions', `Choose the position; compare the placement of the arms and the incidence of SSEP changes. ${K8(1139)}`, `For supine and prone with “arms tucked” and supine with “arms abducted” the source gives a single range: 1.8–3.2%. ${K8(1139)}`)}
  <p>The reversible changes were not found to be associated with postoperative deficit. ${K8(1139)} For the prone position see <a href="#/dersler/klinik/08c">Lesson 08c</a>. The basis of SSEP: <a href="#/dersler/fizyoloji/ek45">physiology supplementary lesson</a>.</p>
  <ul>
    <li><b>Radial nerve.</b> Injury to this nerve is fairly rare. ${K8(1139)} It is injured by direct pressure in the spiral groove, in the lower third of the arm. ${K8(1139)}</li>
    <li><b>Median nerve.</b> Isolated injury most often develops when an intravenous needle is placed in the antecubital fossa; there the nerve lies next to the median cubital and basilic veins. ${K8(1139)}</li>
    <li><b>Vascular access claims.</b> Peripheral venous and arterial lines accounted for 2.1% of the 1970–2007 claims; especially in cardiac surgery, where the arms are wrapped and the line cannot be seen. ${K8(1139)} Of the complications 28% were skin sloughing or necrosis, 17% nerve injury, and 17% swelling, inflammation and infection. ${K8(1139)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Which nerve at the bedside?</caption>
    <thead><tr><th scope="col">Nerve</th><th scope="col">Motor loss</th><th scope="col">Sensory loss</th></tr></thead>
    <tbody>
      <tr><th scope="row">Radial</th><td>Wrist drop; cannot abduct the thumb or extend at the metacarpophalangeal joint. ${K8(1139)}</td><td>Not stated in the source.</td></tr>
      <tr><th scope="row">Median</th><td>Cannot bring the thumb and little finger together. ${K8(1139)}</td><td>Palmar surface of the lateral three and a half digits. ${K8(1139)}</td></tr>
      <tr><th scope="row">Peroneal</th><td>Foot drop; cannot dorsiflex the toes or evert the foot. ${K8(1139)}</td><td>Not stated in the source.</td></tr>
      <tr><th scope="row">Femoral</th><td>Hip flexion and knee extension are reduced. ${K8(1139)}</td><td>Upper thigh, medial or anteromedial leg. ${K8(1139)}</td></tr>
      <tr><th scope="row">Obturator</th><td>Cannot adduct the thigh. ${K8(1139)}</td><td>Medial thigh. ${K8(1139)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl32b-alt">
  <h2>The peroneal nerve in lithotomy: between bone and support</h2>
  <p class="intro">Sciatic and common peroneal nerve injuries occur most often in lithotomy; the peroneal nerve is mostly crushed between the fibular head and the leg support. ${K8(1139)}</p>
  ${sekil('peroneal', 'Lateral side of the knee and the leg support', `Tap the numbers: sciatic nerve, common peroneal nerve, fibular head and leg support. ${K8(1139)}`)}
  <p>The sciatic nerve is fixed between the sciatic notch and the neck of the fibula. ${K8(1139)} External rotation of the leg, hyperflexion of the hip and extension of the knee stretch the nerve. ${K8(1139)}</p>
  <p>The femoral and obturator nerves are generally injured by excessive retraction in lower abdominal surgery. ${K8(1139)} The obturator nerve can also be damaged in a difficult forceps delivery or by excessive flexion of the thigh onto the groin. ${K8(1139)} Their courses: <a href="#/dersler/anatomi/04d">lumbar plexus</a>, <a href="#/dersler/anatomi/04e">sciatic nerve</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Two large series in lithotomy</caption>
    <thead><tr><th scope="col"></th><th scope="col">Retrospective, 1957–1991</th><th scope="col">Prospective, 1997–1998</th></tr></thead>
    <tbody>
      <tr><th scope="row">Patients</th><td>198,461 ${K8(1139)}</td><td>991, general anaesthesia ${K8(1139)}</td></tr>
      <tr><th scope="row">Result</th><td>Severe motor injury in 1 in 3,608 patients, with 78% of injuries involving the common peroneal nerve ${K8(1139)}</td><td>Neuropathy 1.5%, all sensory; 40% sciatic and peroneal ${K8(1139)}</td></tr>
      <tr><th scope="row">Risk factor</th><td>Low BMI, recent smoking, long surgery ${K8(1139)}</td><td>Operation longer than 2 hours ${K8(1139)}</td></tr>
      <tr><th scope="row">Course</th><td>Not stated in the source.</td><td>Paraesthesia begins in the first 4 hours and generally resolves in 6 months ${K8(1139)}</td></tr>
    </tbody></table></div>
  <p>In the prospective series the paraesthesia was in the obturator, lateral femoral cutaneous, sciatic and peroneal areas. ${K8(1139)} The absence of motor injury may be the result of increased awareness. ${K8(1139)} Pay particular attention to entrapment with “candy cane” stirrups. ${K8(1139)} For lithotomy see <a href="#/dersler/klinik/12a">Lesson 12a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-emg">
  <h2>The numb hand after surgery: examination, first week, fourth week</h2>
  <p class="intro">First examine and record the extent of the sensory and motor loss; match the finding to the preoperative state and intraoperative events. ${K8(1140)} It may be useful to perform an electrophysiological study in the first week and repeat it 4 weeks later. ${K8(1140)} The first study gives information on the nature and timing of the injury, and the second on its site and severity. ${K8(1140)}</p>
  ${sekil('emg', 'How does EMG change over the weeks?', `Advance the time; see that insertional activity appears early and fibrillation late. ${K8(1140)}`, `The traces are schematic. The onset times shown for different distances between the lesion and the muscle are illustrative. The late trace is an example of permanent denervation. ${K8(1140)}`)}
  <p>For a new sensory or motor deficit, request a neurology consultation: it identifies the neurogenic cause, localises the lesion and determines the prognosis. ${K8(1140)} Distinguish painful neuropathy from <b>surgery-induced neuropathic pain</b>, which is estimated to affect 10–40% of patients. ${K8(1140)} No test alone shows the cause; the result is interpreted with the clinical picture. ${K8(1140)}</p>
  <h3>Nerve conduction study</h3>
  <ul>
    <li><b>Motor.</b> The nerve is stimulated supramaximally at two points and the response of the muscle is recorded. ${K8(1140)} The size of the muscle action potential allows an estimate of the number of stimulated motor axons and muscle fibres. ${K8(1140)}</li>
    <li><b>Sensory.</b> The nerve is stimulated maximally at one point and the sensory nerve action potential is recorded from another point. ${K8(1140)}</li>
    <li><b>What does it add?</b> It reveals subclinical polyneuropathy; it helps to distinguish axonal loss from demyelination, a distinction that helps in assessing prognosis. ${K8(1140)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The translation says that the “latency” of the sensory response reflects the number of functioning axons ${K8(1140)}; the number of axons is reflected by the <b>amplitude</b> of the response, and the myelin state by latency and conduction velocity.</div>
  <h3>Electromyography (EMG)</h3>
  <p>An electrode inside the muscle records electrical activity; the abnormality can show which part of the motor unit is involved: the anterior horn cell, the axon, the neuromuscular junction or the muscle fibre. ${K8(1140)}</p>
  <p>Three findings suggest denervation: increased insertional activity, fibrillation potentials at rest and positive sharp waves. ${K8(1140)} Insertional activity increases within a few days; spontaneous activity develops in 1–4 weeks, depending on the distance of the lesion from the muscle. ${K8(1140)} The distribution can distinguish radiculopathy, plexopathy and neuropathy. ${K8(1140)} The basis of the signal: <a href="#/dersler/fizik/21b">Physics 21b</a>.</p>
  <h3>Prognosis and treatment</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Grade of injury and recovery</caption>
    <thead><tr><th scope="col">Injury</th><th scope="col">Structure</th><th scope="col">Course</th></tr></thead>
    <tbody>
      <tr><th scope="row">Most sensory neuropathies</th><td>Grade not stated.</td><td>Generally transient; observation only ${K8(1140)}</td></tr>
      <tr><th scope="row">Neurapraxia</th><td>Demyelination in peripheral fibres; most motor neuropathies ${K8(1140)}</td><td>Generally 4–6 weeks ${K8(1140)}</td></tr>
      <tr><th scope="row">Axonotmesis</th><td>Axon damaged, nerve sheath intact ${K8(1140)}</td><td rowspan="2">Severe pain and disability are possible; if reversible, generally 3–12 months ${K8(1140)}</td></tr>
      <tr><th scope="row">Neurotmesis</th><td>Nerve completely severed ${K8(1140)}</td></tr>
    </tbody></table></div>
  <p>With the correct diagnosis and treatment most injuries resolve, sometimes taking months or years. ${K8(1140)} Physiotherapy is recommended during this period to prevent contractures and atrophy. ${K8(1140)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-basi">
  <h2>Pressure and bite injuries</h2>
  <p class="intro">About 23% of pressure ulcers develop in the operating theatre. ${K8(1140)} They may not be noticed during surgery and may be recognised days later. ${K8(1140)}</p>
  ${sekil('basi', 'Pressure points by position', `Choose the position; see the regions at highest risk and the muscle beneath the skin. ${K8(1140)}`, `The colours show the regions the source considers highest risk, not a measured pressure value. ${K8(1140)}`)}
  <p>According to the revised definition of the National Pressure Ulcer Advisory Panel, a pressure injury is damage to the skin and/or underlying tissue caused by pressure or shear. ${K8(1140)} The first sign is often <b>non-blanching erythema</b>. ${K8(1140)} Skin is more resistant than muscle; intact-looking skin can mask extensive underlying damage. ${K8(1140)} The reason is probably the high oxygen requirement of muscle. ${K8(1140)}</p>
  <div class="cols">
    <div class="card"><h4>Risk factors</h4><ul><li>General anaesthesia and long surgery ${K8(1140)}</li><li>Pressure on a bony prominence, shear, skin breakdown ${K8(1140)}</li><li>Impaired blood flow, immobility, reduced sensation ${K8(1140)}</li><li>Infection, inflammation, oedema, steroids ${K8(1140)}</li><li>Diabetes, peripheral vascular disease, obesity, low BMI, poor nutrition ${K8(1140)}</li><li>Hypothermia and hypotension, for example during cardiopulmonary bypass (CPB) ${K8(1140)}</li></ul></div>
    <div class="card"><h4>Devices and the scalp</h4><p>Nasal cannulae, endotracheal tubes, nasogastric tubes and neck collars can cause pressure injury. ${K8(1140)}</p><p><b>Pressure alopecia</b> occurs through ischaemia of the hair follicles when the weight of the head rests for a long time on a single point, often the occiput. ${K8(1140)} Do not put a hard object under the head, pad it generously, and in long surgery turn it at intervals if possible. ${K8('1140–1141')}</p></div>
  </div>
  <p>At the time K8 was published the authors had not defined a universal prevention guideline. ${K8(1140)} Prevention is the shared responsibility of the whole team. ${K8(1140)}</p>
  <h3>Bite: stimulus to the motor cortex, wound to the tongue</h3>
  ${sekil('isirik', 'Motor evoked potentials and the jaw', `Deliver the stimulus; compare what happens to the tongue with the bite block in place and displaced. ${K8(1141)}`, `Schematic coronal section of the mouth. ${K8(1141)}`)}
  <p>Stimulation during transcranial motor evoked potential (Tc-MEP) monitoring causes the temporalis and masseter muscles to contract; the tongue, lip and teeth can be injured. ${K8(1141)} This monitoring is used in spinal and brain surgery. Two retrospective series cited in K8 reported injury rates of 0.14–0.63%. About 80% of injuries involved the tongue. ${K8(1141)} Injuries ranged from minor bruising to lacerations. Of those injured, 15–23% required sutures for lacerations. ${K8(1141)}</p>
  <p>K8 gives no recommendation specific to preventing bites and macroglossia. ${K8(1141)} A bilateral bite block may help, but a block was also present in 50% of the macroglossia cases. ${K8(1141)} The most important measure is to place the block correctly and to re-check its position throughout the case. ${K8(1141)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-nora">
  <h2>Table tilt in non-operating room anaesthesia (NORA)</h2>
  <p class="intro">Many procedure tables cannot tilt into the Trendelenburg position. If hypotension occurs, these tables cannot be tilted head down to increase venous return and cardiac output. ${K8(1141)}</p>
  ${sekil('nora', 'The same hypotension, two different tables', `Switch between the operating theatre and the interventional suite; see the table's response to the request for head-down tilt. ${K8(1141)}`, `The devices are schematic. ${K8(1141)}`)}
  <ul>
    <li><b>Where?</b> Gastrointestinal endoscopy, cardiac catheterisation, interventional radiology, neuroradiology, magnetic resonance imaging and computed tomography. ${K8(1141)}</li>
    <li><b>Why are we called?</b> Because of congestive heart failure, lung disease or morbid obesity, the patient may not tolerate the required position. ${K8(1141)}</li>
    <li><b>Pitfall.</b> Positions are mostly developed for the awake patient; what is safe when awake may carry serious risk under anaesthesia. ${K8(1141)}</li>
    <li><b>Setting.</b> The environment is less familiar, less positioning equipment is available and staff training differs. ${K8(1141)}</li>
    <li><b>Duty.</b> Plan ahead and stay constantly vigilant; in every patient the anaesthetist verifies the safety of the position. ${K8(1141)}</li>
  </ul>
  <p>Preparation by unit: <a href="#/dersler/klinik/21b">Lesson 21b</a>. For perioperative visual loss see the <a href="#/dersler/klinik/27c">short summary</a> and <a href="#/dersler/klinik/32c">Lesson 32c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on the sitting position, nerve injury and postoperative assessment; mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="kl32b-1"></div>
  <div data-viz="mtf" data-q="kl32b-2"></div>
  <div data-viz="mtf" data-q="kl32b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A craniotomy in the sitting position is planned for a patient with a posterior fossa tumour. Contrast echocardiography has shown a PFO. Would you accept this position? How would you position the patient and what would you monitor? What would you do if, with the dura open, the Doppler sound changes and the blood pressure falls?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Decision.</b> PFO has traditionally been regarded as a contraindication; a review cited in K8 questions this view. ${K8(1135)} I would explain the risk of paradoxical embolism. ${K8(1133)} I would discuss the options with the surgeon and obtain the patient's consent. ${K8(1135)}</li>
    <li><b>Preparation.</b> I would examine neck movement and ask about pre-existing neuropathy. ${K8(1133)} ${K8(1137)} I would place a central venous catheter so that I can aspirate air. ${K8(1135)}</li>
    <li><b>Position.</b> I would sit the patient up gradually, with fluid and a vasopressor ready. ${K8(1135)} I would keep hip flexion below 90°, flex the knees slightly, support the arms and leave a two-finger gap between the chin and chest. ${K8(1133)} ${K8(1141)}</li>
    <li><b>Monitoring.</b> I would interpret the pressure relative to brain level. ${K8(1135)} For VAE I would use TOE or transthoracic Doppler; I would mention the risk of the TOE probe pressing on the tongue and larynx in a flexed neck. ${K8(1135)} ${K8(1141)}</li>
    <li><b>VAE.</b> I would ask the surgeon to stop, fill the field with saline and, if necessary, apply bone wax. ${K8(1135)} I would give 100% O₂, fluid and a vasoactive agent, and aspirate from the catheter. ${K8(1135)} If surgical conditions allow, I would consider the left-side-down Trendelenburg position. ${K8(1135)}</li>
    <li><b>Emergence and afterwards.</b> I would look for macroglossia, pneumocephalus and a new neurological deficit. ${K8(1135)} ${K8(1141)} I would briefly assess nerve function in the limbs and document the findings. ${K8(1137)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a side view of the seated patient: heart level, brain level and the height between them. Show the route of air from the open dural sinus to the right atrium; separate the detection thresholds of TOE (0.02 mL/kg) and TTD (about 0.05 mL/kg) from the lethal volume estimated from animal data (3–5 mL/kg). ${K8(1135)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) How would you assess a patient whose fourth and fifth fingers are numb two days after surgery? ${K8('1138–1140')} (2) Would you use a shoulder brace in robotic surgery in steep Trendelenburg? ${K8(1135)} ${K8('1137–1138')} (3) Why would you request EMG twice? ${K8(1140)} (4) How do you protect the tongue during Tc-MEP monitoring? ${K8(1141)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In the sitting position the hip is flexed less than 90°, the patient is sat up gradually, and blood pressure is interpreted relative to brain level. ${K8('1133–1135')}</li>
    <li>In VAE, TOE can detect 0.02 mL/kg and TTD about 0.05 mL/kg of air. ${K8(1135)} Although the estimated lethal volume is 3–5 mL/kg, less can also be fatal. ${K8(1135)} The first task of treatment is to stop air entry. ${K8(1135)}</li>
    <li>Leave a two-finger gap between chin and chest; excessive flexion threatens the tube, tongue and spinal cord. ${K8(1133)} ${K8(1141)}</li>
    <li>In robotic surgery insert lines and apply padding before docking the robot. Test the steep tilt beforehand. Shoulder braces put the brachial plexus at risk. ${K8('1135–1136')}</li>
    <li>Ulnar neuropathy usually begins late and can develop despite correct positioning; limit arm abduction to 90° in the supine position and protect the fibular head in lithotomy. ${K8('1137–1139')}</li>
    <li>For a new deficit, electrophysiological assessment in the first week and 4 weeks later may be useful. ${K8(1140)} Neurapraxia generally recovers in 4–6 weeks, reversible axonal injury in 3–12 months. ${K8(1140)}</li>
    <li>Intact-looking skin can hide muscle damage. ${K8(1140)} Non-blanching erythema is an early sign. ${K8(1140)} In Tc-MEP, re-check the position of the bite block. ${K8('1140–1141')}</li>
    <li>Outside the operating theatre the table may not tilt into the Trendelenburg position. Check that the patient's position is safe. ${K8(1141)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/32a">← Physiology of surgical positions and position-specific risks (supine, lithotomy, lateral, prone)</a>
    <a href="#/dersler/klinik/32c">Next: Perioperative visual loss (POVL): retinal ischaemia, ischaemic optic neuropathy and the ASA prevention guideline →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl32b-1'] = soru(1, 'For the sitting position and venous air embolism (VAE):', 'K8 C1 B34 · Sitting position', [
    { t: 'Transthoracic Doppler is more sensitive than transoesophageal echocardiography for VAE.', d: false, n: `False. TOE detects 0.02 mL/kg of air and is the most sensitive monitor; transthoracic Doppler, at about 0.05 mL/kg, is the most sensitive noninvasive monitor. ${K8(1135)}` },
    { t: 'Hip flexion should be less than 90° to minimise stretch of the sciatic nerve.', d: true, n: `True. Slight flexion of the knees also reduces stretch. ${K8(1133)}` },
    { t: 'Absence of a PFO on contrast echocardiography confirms that the interatrial septum is intact.', d: false, n: `False. A negative study does not guarantee that the septum is intact. ${K8(1133)}` },
    { t: 'In VAE, raising the inspired oxygen to 100% may help reduce the volume of the embolus through denitrogenation.', d: true, n: `True. It also supports treatment of hypoxaemia and hypotension. ${K8(1135)}` },
    { t: 'Postoperative imaging rarely shows pneumocephalus after posterior fossa surgery in the sitting position.', d: false, n: `False. It is detected in almost all cases; tension pneumocephalus is very rare. ${K8(1135)}` }
  ]);

  VERI.sorular['kl32b-2'] = soru(2, 'For perioperative peripheral nerve injury:', 'K8 C1 B34 · Peripheral nerve injury, ulnar nerve, brachial plexus, lower limb', [
    { t: 'Pressure on the ulnar nerve is less with the forearm supinated than in the neutral position.', d: true, n: `True. In volunteers the least pressure was found in supination; the second most favourable position is neutral. ${K8(1138)}` },
    { t: 'In most ulnar neuropathies lasting longer than three months, symptoms begin within the first 24 hours after surgery.', d: false, n: `False. In 57% of cases the symptoms began after 24 hours. ${K8(1138)}` },
    { t: 'Lateral placement of a shoulder brace can stretch the brachial plexus by pushing the shoulder against the thorax.', d: true, n: `True. Medial placement, on the other hand, can compress the proximal roots. ${K8(1138)}` },
    { t: 'Brachial plexus injury after median sternotomy particularly affects the C8–T1 roots.', d: true, n: `True. Stretch due to sternal retraction is one of the likely mechanisms. ${K8(1139)}` },
    { t: 'Common peroneal nerve injury presents with weakness of dorsiflexion and eversion of the foot.', d: true, n: `True. The patient has foot drop, cannot dorsiflex the toes and cannot evert the foot. ${K8(1139)}` }
  ]);

  VERI.sorular['kl32b-3'] = soru(3, 'For the assessment of postoperative neuropathy and for pressure and bite injuries:', 'K8 C1 B34 · Assessment, pressure and bite injuries', [
    { t: 'Neurapraxia is disruption of the axon within an intact nerve sheath.', d: false, n: `False. Neurapraxia is demyelination; axonal injury with an intact sheath is axonotmesis. ${K8(1140)}` },
    { t: 'In muscle denervation, fibrillation potentials appear in the first few hours after nerve injury.', d: false, n: `False. Abnormal spontaneous activity develops within 1–4 weeks, depending on the distance of the lesion from the muscle. ${K8(1140)}` },
    { t: 'Muscle is more resistant to pressure injury than skin.', d: false, n: `False. Skin is more resistant; it can therefore mask extensive underlying muscle damage. ${K8(1140)}` },
    { t: 'In bite injuries related to transcranial motor evoked potential monitoring, the tongue is most often affected.', d: true, n: `True. About 80% of the injuries involve the tongue. ${K8(1141)}` },
    { t: 'Placing a bilateral bite block definitely prevents macroglossia.', d: false, n: `False. A bite block was present in 50% of the macroglossia cases. ${K8(1141)}` }
  ]);
})();
