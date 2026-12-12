VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['dolasim', 'Circulation'],
    ['solunum', 'Respiration'],
    ['supin', 'Supine arm positioning'],
    ['trend', 'Head down, head up'],
    ['masa', 'Table and back'],
    ['litotomi', 'Lithotomy'],
    ['kompartman', 'Compartment syndrome'],
    ['lateral', 'Lateral decubitus'],
    ['vq', 'V/Q in the lateral position'],
    ['pron', 'Prone: turning and head support'],
    ['karin', 'Prone: trunk and abdomen'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/32a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 32 · Lesson 32a · Miller supplement',
    baslik: 'Physiology of surgical positions and position-specific risks (supine, lithotomy, lateral, prone)',
    lede: `The position best for the surgeon can alter the patient's circulation and breathing or cause injury. ${K8(1121)} The anaesthetised patient can neither fully compensate with reflexes nor change position when uncomfortable. ${K8(1122)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32a-dolasim">
  <h2>What maintains blood pressure when the patient changes position?</h2>
  <p class="intro">In an awake person, reflexes keep blood pressure within a narrow range; because anaesthesia suppresses this response, the same change of position produces a more exaggerated haemodynamic response. ${K8(1122)}</p>
  ${sekil('refleks', 'From standing to supine: the awake patient and the anaesthetised patient', `Select a condition and follow the reflex arc from venous return to heart rate. ${K8(1122)}`, `Schematic model; only the direction of the changes is shown. ${K8(1122)}`)}
  <p>When a standing person lies supine, venous return, preload, stroke volume and cardiac output first increase. ${K8(1122)} The rising arterial pressure stimulates baroreceptors in the aorta (vagus) and carotid sinus (glossopharyngeal). ${K8(1122)} Atrial and ventricular mechanoreceptors reduce sympathetic outflow to the muscle and splanchnic beds. ${K8(1122)} Atrial reflexes also regulate renal sympathetic activity, renin, atrial natriuretic peptide and arginine vasopressin. ${K8(1122)} Eventually heart rate and output fall and a new equilibrium is established. ${K8(1122)} Details of the reflex arc: <a href="#/dersler/fizyoloji/40">Cardiovascular reflexes</a>.</p>
  <h3>Additional effects of anaesthesia</h3>
  <ul>
    <li><b>Drugs.</b> Most inhalational anaesthetics and many intravenous anaesthetics cause vasodilatation. ${K8(1122)}</li>
    <li><b>Spinal or epidural block.</b> With or without general anaesthesia, marked sympathectomy occurs in all the anaesthetised dermatomes. ${K8(1122)} Preload falls and the cardiac response may be suppressed. ${K8(1122)}</li>
    <li><b>Positive pressure ventilation.</b> Mean intrathoracic pressure rises and the pressure gradient from the peripheral capillaries to the right atrium narrows. ${K8(1122)} Because this gradient is already low, cardiac output may be affected. ${K8(1122)}</li>
    <li><b>PEEP.</b> It raises mean intrathoracic pressure further. ${K8(1122)} Venous return and output are impaired more in airway disease, obesity, ascites and light anaesthesia, which reduce lung compliance. ${K8(1122)}</li>
  </ul>
  <p>Therefore take extra care in positions such as the sitting position, where the sympathetic response and vasoconstriction normally protect cardiac and cerebral perfusion. ${K8(1122)} Minimise interruptions of monitoring while the patient or table is being turned. ${K8(1122)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-solunum">
  <h2>How does position affect the lung?</h2>
  <p class="intro">Any position that restricts movement of the diaphragm, chest wall or abdomen can increase atelectasis and intrapulmonary shunt. ${K8(1122)}</p>
  ${sekil('solunum', 'Diaphragm position and lung volume', `Compare standing, supine, spontaneous breathing under general anaesthesia and positive pressure ventilation. ${K8(1122)}`, `Volumes are schematic; the source gives no numbers for these changes. ${K8(1122)}`)}
  <p>The negative intrathoracic pressure generated in spontaneous breathing also increases venous return by lowering the pressure in the large veins and right atrium. ${K8(1122)} Diaphragmatic excursion is greatest next to the dependent regions of the lung; the additional ventilation thus goes to the better perfused areas. ${K8(1122)}</p>
  <p>On moving from standing to supine, the diaphragm shifts cephalad and functional residual capacity (FRC) falls somewhat. ${K8(1122)} Because the contribution of the chest wall decreases, ventilation depends more on the diaphragm. ${K8(1122)} Gravity contributes to the distribution of ventilation and perfusion, but recent evidence shows that other factors are also important. ${K8(1122)}</p>
  <p>In a spontaneously breathing patient under general anaesthesia, tidal volume and FRC decrease and closing volume increases. ${K8(1122)} Atelectasis and low minute ventilation worsen the ventilation–perfusion (V/Q) mismatch. ${K8(1122)} Positive pressure ventilation with a muscle relaxant can correct part of this mismatch by providing adequate minute ventilation, and PEEP by limiting atelectasis. ${K8(1122)} Underlying mechanisms: <a href="#/dersler/fizyoloji/26">Anaesthesia and the lung</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-supin">
  <h2>Supine: where do the arms go, and at what angle?</h2>
  <p class="intro">Supine (dorsal decubitus) is the most commonly used position in surgery; because the whole body is near heart level, haemodynamic balance is well preserved. ${K8(1122)} For the arms, however, shoulder abduction must be kept below 90°. ${K8(1123)}</p>
  ${sekil('kol', 'How is the brachial plexus stretched as the arm is abducted?', `Change the abduction angle, the head direction and the shoulder brace. ${K8(1126)}`, `Nerve stretch is schematic; the 90° limit comes from the source. ${K8(1126)}`)}
  <p>As the arm is raised, the humeral head rotates caudally and stretches the plexus. ${K8(1126)} A shoulder brace can compress the plexus at two sites: medially between the clavicle and the first rib, and laterally beneath the humeral head. ${K8(1126)} Keep the head in the midline; in particular, do not turn it excessively away from an abducted arm. ${K8(1126)}</p>
  <h3>Principles common to all positions</h3>
  <ul>
    <li><b>Teamwork.</b> Positioning requires the cooperation of the whole surgical team. ${K8(1121)} The ASA asks that the patient's position and the measures taken to reduce risk be documented. ${K8(1121)}</li>
    <li><b>Neutral spine and limbs.</b> Lay the patient on a padded surface. ${K8(1122)} Add extra padding around bony prominences and around hard objects such as intravenous lines, monitoring equipment and poles. ${K8(1122)}</li>
    <li><b>Ask the patient while they are awake.</b> An anaesthetised patient cannot escape pressure or stretch. ${K8(1122)} If possible, position the patient in the natural posture found comfortable while awake and unsedated. ${K8(1122)}</li>
    <li><b>Shorten the duration.</b> If an extreme position is unavoidable, keep it as short as possible. ${K8(1122)}</li>
  </ul>
  <h3>Details of the supine position</h3>
  <ul>
    <li><b>Head, neck, spine.</b> In the classic supine position all three are neutral. ${K8(1122)}</li>
    <li><b>Heels and sacrum.</b> Support them with padding to prevent pressure ischaemia in long operations. ${K8('1122–1123')}</li>
    <li><b>On an arm board.</b> Abduction less than 90°, hand and forearm supinated or in neutral with the palm facing the trunk, elbow padded. ${K8(1123)} This reduces pressure on the spiral groove of the humerus and on the ulnar nerve. ${K8(1123)}</li>
    <li><b>Beside the trunk.</b> The palm faces the hip, the elbow is padded and the arm is safely supported with the mattress. ${K8('1123–1124')} One arm may be out and the other tucked. ${K8(1123)}</li>
  </ul>
  <p>Peripheral nerve, pressure and eye injuries are important sources of perioperative morbidity. ${K8(1121)} Peripheral nerve injury is uncommon, yet it accounts for 22% of ASA Closed Claims cases in 1990–2007; the mechanisms are stretch, compression and ischaemia. ${K8(1121)}</p>
  <p>Ulnar neuropathy was formerly the most common lesion; in recent closed claims associated with general anaesthesia, brachial plexus injury is more frequent. ${K8('1125–1126')} It has not been proven that position or padding alone prevents ulnar neuropathy; according to K8, the ASA recommends keeping abduction below 90° in the supine position. ${K8(1126)} The mechanism and assessment of neuropathy are in <a href="#/dersler/klinik/32b">Lesson 32b</a>.</p>
  <h3>Two supine variations</h3>
  <div class="cols">
    <div class="card"><h4>Beach chair (lawn chair)</h4><p>Slight flexion of the hips and knees reduces stress on the back, hips and knees. ${K8(1123)} Patients who are awake or receiving monitored anaesthesia care generally tolerate this position better than lying flat on their backs. ${K8(1123)}</p><p>Because the legs are slightly above the heart, venous drainage is easier. ${K8(1123)} The xiphoid–pubis distance shortens and abdominal wall tension decreases. ${K8(1124)} Place the hips at the break point of the table and prevent pooling in the legs. ${K8(1124)}</p></div>
    <div class="card"><h4>Frog leg</h4><p>Gives access to the perineum, medial thigh, genital region and rectum. ${K8(1124)}</p><p>The hips and knees are flexed and the hips are externally rotated so that the soles of the feet face each other. ${K8(1124)} Support the knees to reduce postoperative hip pain and stress. ${K8(1124)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl32a-trend">
  <h2>Trendelenburg: a short-lived gain, a lasting cost</h2>
  <p class="intro">In head-down tilt, autotransfusion from the legs raises cardiac output by about 9% in less than a minute, but output begins to return to baseline within about 10 minutes. ${K8(1124)} As the tilt continues, effects on respiration, intracranial pressure and the airway become important. ${K8('1124–1125')}</p>
  ${sekil('trend', 'Tilt the table and move time forwards', `Change the tilt and the elapsed time; track how cardiac output, diaphragm position and pressures in the head change together. ${K8('1124–1125')}`, `K8 reports a rise of about 9% in less than one minute and the start of the return in about 10 minutes. ${K8(1124)} The curve is schematic and gives no angle-specific estimate. ${K8(1124)}`)}
  <p>The position was proposed for abdominal surgery in the 19th century by Friedrich Trendelenburg; Walter Cannon popularised it in shocked patients in World War I. ${K8(1124)}</p>
  <h3>Where is it used?</h3>
  <ul>
    <li>Access in abdominal and laparoscopic surgery. ${K8(1124)} In robotic prostate and gynaecological surgery the tilt is often 30–45°. ${K8(1124)}</li>
    <li>Preventing air embolism during central line insertion. ${K8(1124)}</li>
    <li>Temporarily offsetting hypotension. ${K8(1124)} K8 describes this temporary effect in the context of initial resuscitation in hypotension and acute hypovolaemia. ${K8(1124)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The translation states that head-down tilt is used in central catheterisation to "prevent central venous distension". ${K8(1124)} The aim is to make filling of the central veins easier.</div>
  <h3>Effects on systems</h3>
  <ul>
    <li><b>Respiration.</b> The diaphragm is pulled cephalad and FRC falls; restraining straps across the chest reduce compliance further. ${K8(1124)} The work of breathing increases in spontaneous breathing, and airway pressures increase under general anaesthesia. ${K8(1124)} Ventilator settings compensate for only part of this. ${K8(1124)}</li>
    <li><b>Intracranial and intraocular pressure.</b> Both increase; Trendelenburg is contraindicated in patients with raised intracranial pressure (ICP). ${K8('1124–1125')} In severe intracranial hypertension even the supine position may not be tolerated. ${K8(1125)} In these patients the femoral vein is often preferred for a central catheter. ${K8(1125)}</li>
    <li><b>Upper airway.</b> Over a long period the face, conjunctiva, larynx and tongue may swell and the risk of postoperative obstruction may increase. ${K8(1125)}</li>
    <li><b>Aspiration.</b> Intra-abdominal pressure rises and the stomach is displaced; for this reason endotracheal intubation is often preferred. ${K8(1125)}</li>
  </ul>
  <p>To see how the patient tolerates it, try the position after induction and complete it before surgery starts. ${K8(1124)} With a steep tilt, the changes in airway pressure and minute ventilation may not allow safe continuation. ${K8(1124)} Its effect together with pneumoperitoneum is in <a href="#/dersler/klinik/05c">Lesson 05c</a>, and its place in robotic surgery in <a href="#/dersler/klinik/31">Lesson 31</a>.</p>
  <div class="note plain"><b>Atlas note.</b> The translation states that pulmonary compliance "increases" when FRC falls and then "decreases further" with straps ${K8(1124)}; the first term is incorrect. Compliance <b>decreases</b> in Trendelenburg.</div>
  <h3>Prevent sliding and avoid brachial plexus compression</h3>
  <p>To prevent sliding, a non-slip mattress, knee flexion, a padded cross-chest strap, a shoulder brace and a pear-shaped cushion that stiffens when pressure is applied ("beanbag") have been used. ${K8(1125)} A shoulder brace is specifically not recommended because of the risk of compression of the brachial plexus. ${K8(1125)} The beanbag has also been associated with plexus injury in Trendelenburg. ${K8(1125)} If the shoulder is nevertheless secured with these, avoid abducting the arm in a steep tilt. ${K8(1126)} The reported injury is on the abducted side and may be due to stretching of the upper and middle trunks around the humeral head. ${K8(1125)}</p>
  <h3>When the head is at a different level from the heart</h3>
  <p>When estimating cerebral perfusion pressure, take the hydrostatic gradient into account on both the arterial and venous sides, and record the possible arterial pressure difference. ${K8(1124)} <b>Reverse Trendelenburg</b> pushes the abdominal contents caudally and makes upper abdominal surgery easier. ${K8(1125)} Because the head stays above the heart, cerebral perfusion pressure falls; systemic hypotension may also develop. ${K8(1125)} If invasive arterial pressure is monitored, zero the transducer at the level of the circle of Willis. ${K8(1125)} Measures against sliding are needed here too. ${K8(1125)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-masa">
  <h2>Table tipping and back pain in the supine patient</h2>
  <p class="intro">The base of the operating table is asymmetric; if the trunk is not over the base, the table may tilt or tip over. ${K8(1125)}</p>
  ${sekil('masa', 'Where is the centre of gravity relative to the base?', `Try both the usual and reversed patient orientations. Add Trendelenburg tilt and see where the line of gravity falls relative to the base. ${K8('1123–1125')}`, `Schematic balance model. ${K8(1125)} No numerical weight limit is given; refer to the table's own limit. ${K8(1125)}`)}
  <p>In the usual orientation the centre of gravity lies over the base. ${K8(1123)} When the patient is positioned the other way round for surgical access or C-arm fluoroscopy, the trunk extends to the end that has no base beneath it. ${K8(1125)} The risk is higher in obese patients and in Trendelenburg. ${K8(1125)} When the table is used in reverse orientation, the weight limit is reduced; adhere to this limit strictly. ${K8(1123)} ${K8(1125)}</p>
  <p>Back pain is common in the supine position because lumbar lordosis is often lost. ${K8(1125)} General anaesthesia with a muscle relaxant and neuraxial block increase the risk by lowering paraspinal muscle tone. ${K8(1125)} If there is marked kyphosis, scoliosis or a history of back pain, extra padding under the spine or slight flexion of the hips and knees may be needed. ${K8(1125)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-litotomi">
  <h2>Lithotomy: both legs together, fingers in view</h2>
  <p class="intro">In this classic position for gynaecological, rectal and urological surgery, the two structures that most need protection are the peroneal nerve at the fibular head and the fingers lying near the table hinge. ${K8(1126)} ${K8(1128)}</p>
  ${sekil('litotomi', 'Find the angles and pressure points in lithotomy', `Tap the numbers: fibular head, stirrup, hip angle, armrest and hinge. ${K8('1126–1128')}`)}
  <ul>
    <li><b>Angles.</b> The hip is flexed 80–100° and the legs are abducted 30–45° from the midline. ${K8(1126)} The knees are flexed until the lower legs are parallel to the trunk. ${K8(1126)} After the legs are placed in the stirrups, the foot section of the table is lowered, sometimes removed completely. ${K8(1128)}</li>
    <li><b>Raising and lowering.</b> The legs are moved together, with hips and knees flexed at the same time. ${K8(1128)} This prevents twisting of the lumbar spine. ${K8(1128)}</li>
    <li><b>Support.</b> A boot-type stirrup grips the foot and calf. ${K8(1126)} Pad the bony prominences. ${K8(1128)} The peroneal nerve can be compressed between the fibular head and the leg support. ${K8(1128)} Keep the pole of a "candy-cane" stirrup away from the lateral side of the fibular head. ${K8(1127)}</li>
    <li><b>Hands.</b> When the foot section of the table is raised again, fingers at the side can be crushed. ${K8(1128)} Keep the arms on an armrest, away from the hinge. ${K8(1128)} If the arms stay at the sides, visually check the hands every time the leg section is moved. ${K8(1128)}</li>
  </ul>
  <p>When the legs are raised, venous return increases; in a healthy patient cardiac output and, to a lesser extent, cerebral venous and intracranial pressure rise transiently. ${K8(1128)} Intra-abdominal pressure rises, the diaphragm is pushed cephalad, and compliance and potentially tidal volume decrease. ${K8(1128)} In obesity or with a large abdominal mass such as a tumour or pregnancy, the pressure can reach a level that impedes venous return. ${K8(1128)} Lumbar lordosis is lost here too, creating a risk of low back pain. ${K8(1128)} For hypotension developing when the legs are lowered, see <a href="#/dersler/klinik/12a">Lesson 12a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-kompartman">
  <h2>Compartment syndrome in the raised leg</h2>
  <p class="intro">When the leg is raised above the level of the right atrium, local arterial pressure falls by 0.78 mmHg for every centimetre. ${K8(1128)} Prolonged elevation increases the risk of a rare but devastating complication. ${K8(1128)}</p>
  ${sekil('kompartman', 'Arterial pressure in the leg as height increases', `Adjust leg height and initial mean arterial pressure. As blood pressure falls, check the remaining arterial pressure in the leg. ${K8(1128)}`, `Calculation: local pressure = pressure at heart level − 0.78 × height (cm). Pressure and height ranges are examples. ${K8(1128)} Colour and flow are schematic. ${K8(1128)}`)}
  <p>Ischaemia, oedema and rhabdomyolysis raise tissue pressure within the fascia. ${K8(1128)} In lithotomy two factors combine: inadequate arterial flow to the raised leg, and reduced venous return from direct compression or excessive hip flexion. ${K8(1128)} Reperfusion increases the oedema further. ${K8(1128)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Incidence in a retrospective review of 572,498 operations</caption>
    <thead><tr><th scope="col">Position</th><th scope="col">Compartment syndrome</th></tr></thead>
    <tbody>
      <tr><th scope="row">Lithotomy</th><td>1 in 8,720 ${K8(1128)}</td></tr>
      <tr><th scope="row">Lateral decubitus</th><td>1 in 9,711 ${K8(1128)}</td></tr>
      <tr><th scope="row">Supine</th><td>1 in 92,441 ${K8(1128)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Duration.</b> In this review the only feature that distinguished those who developed the syndrome was a long operating time. ${K8(1128)}</li>
    <li><b>Survey of urologists in England.</b> In all affected patients the operation lasted longer than 3.5 hours. ${K8(1128)} The survey suggested that the syndrome is under-reported and more common than believed. ${K8(1128)}</li>
    <li><b>High lithotomy.</b> It developed in two of 185 urological patients; in both, the duration exceeded 5 hours. ${K8(1128)}</li>
    <li><b>Additional risks.</b> Blood loss, peripheral vascular disease, hypotension, low cardiac output and high body mass index. ${K8(1128)}</li>
    <li><b>Prevention.</b> If surgery will exceed 2–3 hours, intermittent lowering of the legs is recommended. ${K8(1128)} The use of intermittent leg compression devices is controversial. ${K8(1128)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32a-lateral">
  <h2>Lateral decubitus: protect the dependent arm, ear and eye</h2>
  <p class="intro">In thoracic, retroperitoneal and hip surgery the patient lies on the non-operative side; the axilla, ear and eye on this side are most at risk. ${K8('1129–1130')}</p>
  ${sekil('lateral', 'Supports and pressure points in the lateral position', `Tap the numbers: roll, axilla, head support, arms, knees and flexion point. ${K8('1129–1130')}`)}
  <ul>
    <li><b>Legs.</b> To reduce nerve stretch, flex the dependent leg and place a pillow between the knees. ${K8(1129)}</li>
    <li><b>Trunk.</b> Support it from the front and the back. ${K8(1129)} Place the kidney rest under the dependent iliac crest; in the wrong place it can compress the inferior vena cava. ${K8(1129)}</li>
    <li><b>If the table will be flexed.</b> The flexion point and kidney rest should be under the iliac crest rather than the flank or ribs. ${K8(1129)} This way the dependent lung is compressed least. ${K8(1129)}</li>
    <li><b>Arms.</b> The dependent arm lies perpendicular to the trunk on a padded arm board; the non-dependent arm is supported separately. ${K8(1129)} Abduction of either arm should not exceed 90°. ${K8(1129)} In some high thoracotomies the non-dependent arm may need to be brought above shoulder level; monitor for neurovascular compromise. ${K8(1129)}</li>
    <li><b>Head.</b> Keep it neutral; extra support is usually needed. ${K8(1129)} Excessive lateral rotation of the neck can stretch the brachial plexus. ${K8(1129)} The pillow should be away from the dependent eye. ${K8(1130)} Check the dependent ear and eye regularly. ${K8(1129)}</li>
  </ul>
  <h3>The "axillary roll" is not placed in the axilla</h3>
  <p>The roll is placed between the chest wall and the table, just caudal to the dependent axilla. ${K8(1130)} Its purpose is to protect the shoulder and axilla from the weight of the thorax; an intravenous fluid bag can also be used for this. ${K8(1130)} If a beanbag is used instead of a roll, check that the axilla is free of pressure. ${K8(1130)}</p>
  <p>Whichever technique is chosen, monitor the pulse in the dependent arm. ${K8(1130)} Vascular compression and venous obstruction are risks of this position. ${K8(1130)} A low pulse oximetry value in the dependent hand can be an early sign of impaired circulation. ${K8(1130)} Hypotension measured in that arm may also be due to compression of the axillary artery. ${K8(1130)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-vq">
  <h2>Lateral position: more ventilation in the upper lung, more blood flow in the lower lung</h2>
  <p class="intro">In a mechanically ventilated patient the upper lung is over-ventilated, while gravity directs blood flow to the poorly ventilated dependent lung; V/Q matching is impaired. ${K8('1130–1131')}</p>
  ${sekil('vq', 'The two lungs in lateral decubitus', `Switch between two-lung ventilation, one-lung ventilation and head-down tilt; compare the direction of air and blood flow. ${K8('1130–1131')}`, `Flows, volumes and pressures are schematic. ${K8('1130–1131')}`)}
  <p>The dependent lung is compressed by the weight of the mediastinum and the disproportionate cephalad pressure of the abdominal contents. ${K8('1130–1131')} Even so, this position is preferred for lung surgery and one-lung ventilation. ${K8(1131)} When the upper lung collapses, minute ventilation shifts to the dependent lung. ${K8(1131)} Because compliance is also low, the airway pressure required may rise further. ${K8(1131)} In this setting, head-down tilt raises the shunt fraction. ${K8(1131)} Changes in V/Q from the awake state to open-chest surgery: <a href="#/dersler/klinik/06a">Lesson 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-pron">
  <h2>Prone positioning: who stabilises the tube and neck, and what supports the head?</h2>
  <p class="intro">During the turn, the anaesthetist's primary responsibility is to keep the cervical spine in the midline and to control the endotracheal tube; the only exception may be a patient in whom the surgeon holds a pinned frame. ${K8(1131)}</p>
  ${sekil('pron', 'Prone patient on a Wilson frame', `Tap the numbers: head pillow, eyes, chest and abdomen, arms, knee and leg support. ${K8('1131–1133')}`)}
  <p>Prone (ventral decubitus) gives access to the posterior fossa, posterior spine, hip, perirectal region and posterior aspect of the lower limbs. ${K8(1131)} Depending on the operation, body habitus and comorbidities, either monitored anaesthesia care or general anaesthesia is given. ${K8(1131)}</p>
  <h3>Moving from supine to prone</h3>
  <ol>
    <li>Under general anaesthesia, secure the airway while the patient is supine, usually with an endotracheal tube; secure the tube with tape. ${K8(1131)}</li>
    <li>Place the lines and tubes before turning and secure them well. ${K8(1133)}</li>
    <li>Decide which monitors and lines will be disconnected. ${K8(1131)} It is usually easier to leave the monitors and lines connected on the arm that moves least, on the inside of the turn. ${K8(1131)}</li>
    <li>Disconnect the tube from the circuit during the turn so that it is not dislodged. ${K8(1131)}</li>
    <li>Restart ventilation and monitoring as soon as possible. ${K8(1131)}</li>
  </ol>
  <h3>Choosing the head support</h3>
  <p>With face support, bony prominences should bear the weight, and the eyes and soft tissues should be free of pressure. ${K8(1131)} In a sedated patient the head can be turned to the side if neck movement is adequate; under general anaesthesia the head is usually kept neutral. ${K8(1131)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Head supports in the prone patient</caption>
    <thead><tr><th scope="col">Support</th><th scope="col">Which areas are supported and what are the benefits?</th><th scope="col">What to watch for?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Soft pillow with a hollow</th><td>The forehead, malar regions and chin are supported; the eyes, nose and mouth lie in the hollow. ${K8(1132)} It has an opening for the tube to exit. ${K8(1131)}</td><td>The face is not always visible. ${K8('1131–1132')} A mirror system makes intermittent checking of the eyes easier. ${K8('1131–1132')}</td></tr>
      <tr><th scope="row">Horseshoe</th><td>The forehead and malar regions are supported; the airway is accessible and the eyes are visible. ${K8(1132)}</td><td>Adjust the width to the facial bones and the height so that the neck is not left in excessive flexion or extension. ${K8(1132)}</td></tr>
      <tr><th scope="row">Mayfield pins</th><td>Provide rigid fixation and do not press directly on the face. ${K8(1132)} Most often used in cranial and cervical surgery. ${K8(1132)}</td><td>If the patient moves, the scalp may be torn or the cervical spine injured. ${K8(1132)} Twisting or flexion of the neck can change the tube depth; extreme positioning may increase the risk of cord injury. ${K8(1132)}</td></tr>
    </tbody></table></div>
  <p>The horseshoe and pins are attached to the table with adjustable, hinged arms; lock all joints fully so that the head does not suddenly drop. ${K8(1132)} Check often that there is no pressure on the eyes and that the airway is secure. ${K8(1132)} If a pillow or horseshoe is used, only the bony prominences of the face should bear the load. ${K8(1132)} Tape the eyes shut. ${K8(1131)} If motor evoked potentials are used, also check the position of the tongue and airway frequently to guard against bite injury. ${K8(1132)} The prone position is a risk factor for perioperative visual loss. ${K8(1132)} See <a href="#/dersler/klinik/32c">Lesson 32c</a> for details.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-karin">
  <h2>Why should the abdomen hang free in the prone patient?</h2>
  <p class="intro">Weight is distributed to the rib cage and bony pelvis and the abdomen is left free; this prevents a rise in intra-abdominal and intrathoracic pressure. ${K8(1133)}</p>
  ${sekil('karin', 'What does abdominal compression do to the vena cava and the spine?', `Leave the abdomen free or press it on the table; watch the vena cava, the valveless epidural veins and the diaphragm. ${K8(1133)}`, `Pressures and flow traces are schematic. ${K8(1133)} Arrows show the direction of pressure and movement. ${K8(1133)}`)}
  <p>High intra-abdominal pressure is transmitted to the abdominal and spinal veins, including the valveless epidural veins. ${K8(1133)} In posterior spine surgery this is undesirable: low venous pressure reduces bleeding and makes the procedure easier. ${K8(1133)} The increased pressure can also compress the inferior vena cava, lowering venous return and cardiac output. ${K8(1133)}</p>
  <h3>Support and limbs</h3>
  <ul>
    <li><b>Frames.</b> The Wilson frame, Jackson table, Relton frame and the Mouradian/Simmons modification of the Relton frame can be used. ${K8(1133)} Gel or foam pillows are also options. ${K8(1133)} The support extends on both sides from the clavicle to the iliac crest. ${K8(1133)} If it extends lower, it can compress the femoral vessels and femoral nerve. ${K8(1133)}</li>
    <li><b>Breasts and genitalia.</b> The breasts are placed medial to the supports, and there is no pressure on the genitalia. ${K8(1133)}</li>
    <li><b>Arms.</b> At the sides in neutral, or above the head, on an arm board with the elbows slightly flexed. ${K8('1132–1133')} Extra padding under the elbow may be needed for the ulnar nerve. ${K8(1133)} The limit is still 90° of abduction. ${K8(1133)} More than this may be better tolerated in the prone position. ${K8(1131)}</li>
    <li><b>Legs.</b> Supported with pillows, with hips and knees slightly flexed. ${K8(1132)}</li>
  </ul>
  <h3>Circulation and respiration</h3>
  <p>If the legs are in the same plane as the trunk, haemodynamic reserve is relatively preserved. ${K8(1133)} Marked lowering of the legs or tilting of the table can increase or decrease venous return. ${K8(1133)} Pulse pressure variation remains predictive of fluid responsiveness. It increases initially in the prone position and is slightly greater than in the supine position. ${K8(1133)}</p>
  <p>Respiratory function is generally better in the prone position than in the supine position. ${K8(1133)} In anaesthetised patients, including obese patients and children, prone positioning improves lung volumes and oxygenation without impairing lung mechanics. ${K8(1133)} The posterior segments near the diaphragm, although not dependent, are better ventilated while blood flow is preserved; V/Q matching improves. ${K8(1122)} ${K8(1133)} The reason it is used in acute respiratory distress syndrome is that it improves respiratory function. ${K8(1133)}</p>
  <h3>Complications not to be overlooked</h3>
  <p>Airway oedema, eye and pressure injuries, and inadvertent disconnection of the tube, monitor or intravenous line are the main ones. ${K8(1133)} If surgery is expected to be prolonged or to involve substantial intravascular volume loss, check and document the leak around the endotracheal tube cuff at the start and end of surgery. ${K8(1133)} More on spinal surgery: <a href="#/dersler/klinik/08c">Lesson 08c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on the physiological effects of positioning, lithotomy and lateral decubitus, and the prone position; mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="kl32a-1"></div>
  <div data-viz="mtf" data-q="kl32a-2"></div>
  <div data-viz="mtf" data-q="kl32a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Posterior lumbar spine surgery is planned for an obese patient. The procedure is expected to be prolonged and involve substantial blood loss. How would you place the patient prone on a Wilson frame? Describe the effects of the position on circulation and respiration and what you would check throughout the operation.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Preparation.</b> As prolonged surgery in the prone position and substantial blood loss are expected, I would discuss the risk of visual loss with the patient and plan consent with the surgical team. ${K8(1121)} I would ask the patient which position they tolerate comfortably. ${K8(1122)} I would secure the airway with an endotracheal tube while the patient is supine and place and secure the lines before turning. ${K8(1131)} ${K8(1133)} I would check and record the cuff leak at baseline. ${K8(1133)}</li>
    <li><b>Turning.</b> Working with the team, I would keep the cervical spine in the midline and take charge of the tube. ${K8(1131)} I would disconnect the tube from the circuit and restart ventilation and monitoring as soon as possible. ${K8(1131)}</li>
    <li><b>Head and eyes.</b> The head is neutral, the weight is on the facial bones, and the eyes are taped and free of pressure. ${K8('1131–1132')} I would check this frequently, either directly or with a mirror. ${K8('1131–1132')}</li>
    <li><b>Trunk.</b> The supports extend from the clavicle to the iliac crest, the abdomen hangs free, the breasts are medial and the genitalia are free of pressure. ${K8(1133)}</li>
    <li><b>Limbs.</b> Arm abduction does not exceed 90°, the elbows are slightly flexed and padded; the hips and knees are slightly flexed. ${K8('1132–1133')}</li>
    <li><b>Physiology.</b> Pressure on the abdomen can reduce cardiac output by compressing the vena cava and can increase bleeding from the epidural veins. ${K8(1133)} With the abdomen hanging free, lung volumes and oxygenation are better than in the supine position, even in obese patients. ${K8(1133)}</li>
    <li><b>Monitoring and emergence.</b> I would check the eyes, tube and pressure points frequently. At the end of surgery, I would check and record the cuff leak again. ${K8('1132–1133')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a lateral cross-section of the prone patient: chest and pelvic support, free abdomen, inferior vena cava and epidural veins. ${K8(1133)} Use arrows to show how abdominal compression affects spinal venous pressure and venous return to the heart. ${K8(1133)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) By how much and for how long does cardiac output rise in Trendelenburg? ${K8(1124)} (2) How would you protect the lower limb in lithotomy lasting five hours? ${K8(1128)} (3) Where do you place the axillary roll, and how would you recognise incorrect placement? ${K8(1130)} (4) What is the difference between horseshoe and pin fixation? ${K8(1132)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Anaesthesia suppresses compensatory reflexes; positive pressure and PEEP reduce venous return further. ${K8(1122)}</li>
    <li>In the supine position, arm abduction is kept below 90° and the head in the midline; shoulder braces are avoided. ${K8(1126)}</li>
    <li>Trendelenburg raises cardiac output by about 9%. This effect starts to wear off after about 10 minutes; it is contraindicated if ICP is raised. ${K8('1124–1125')}</li>
    <li>In lithotomy the legs move together, and the fibular head and fingers are protected. ${K8(1128)} In operations exceeding 2–3 hours, intermittent lowering of the legs is recommended. ${K8(1128)}</li>
    <li>In the lateral position, the roll goes caudal to the axilla, not in it, and the pulse is monitored in the dependent arm. ${K8(1130)}</li>
    <li>In the prone position, the facial bones rest on the pillow and the rib cage and pelvis support the trunk; the eyes are free of pressure and the abdomen hangs free. ${K8('1131–1133')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/31">← Anaesthesia for robotic surgery: system safety, physiological effects and multi-specialty management</a>
    <a href="#/dersler/klinik/32b">Next: Sitting and robotic positions, peripheral nerve injury, pressure/bite injuries and NORA →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl32a-1'] = soru(1, 'Regarding the physiological effects of positioning and variations of the supine position:', 'K8 C1 B34 · Physiology, supine, Trendelenburg', [
    { t: 'In an awake person moving from standing to the supine position, venous return initially decreases.', d: false, n: `False. Venous return, preload, stroke volume and output first increase; reflexes then lower heart rate and output. ${K8(1122)}` },
    { t: 'Positive pressure ventilation reduces the venous pressure gradient from the periphery to the right atrium.', d: true, n: `True. The rise in mean intrathoracic pressure narrows this already low gradient. ${K8(1122)}` },
    { t: 'The rise of about 9% in cardiac output in the Trendelenburg position persists for as long as the tilt is maintained.', d: false, n: `False. Output begins to return to the baseline level within about 10 minutes. ${K8(1124)}` },
    { t: 'The Trendelenburg position is contraindicated in a patient with raised intracranial pressure.', d: true, n: `True. Head-down tilt raises intracranial and intraocular pressure. ${K8('1124–1125')}` },
    { t: 'In a supine patient, if the head is turned excessively away from an abducted arm, the risk of stretching the brachial plexus increases.', d: true, n: `True. The head should be kept in the midline and excessive rotation away from the arm avoided. ${K8(1126)}` }
  ]);

  VERI.sorular['kl32a-2'] = soru(2, 'Regarding the lithotomy and lateral decubitus positions:', 'K8 C1 B34 · Lithotomy, lateral decubitus', [
    { t: 'When the leg is raised 50 cm above the right atrium, local arterial pressure falls by about 39 mmHg.', d: true, n: `True. It falls 0.78 mmHg per centimetre: 50 × 0.78 = 39. ${K8(1128)}` },
    { t: 'When moving into lithotomy, the legs are raised one at a time to reduce strain on the back.', d: false, n: `False. Both legs are raised together while the hips and knees are flexed; this prevents lumbar twisting. ${K8(1128)}` },
    { t: 'The axillary roll is placed directly in the dependent axilla to protect the brachial plexus.', d: false, n: `False. The roll is placed just caudal to the axilla, between the chest wall and the table. ${K8(1130)}` },
    { t: 'In the large retrospective review, compartment syndrome was less common in the lateral decubitus position than in the supine position.', d: false, n: `False. The incidence was 1 in 9,711 in the lateral position and 1 in 92,441 in the supine position. ${K8(1128)}` },
    { t: 'In a mechanically ventilated patient in lateral decubitus, the upper lung is over-ventilated while blood flow increases in the dependent lung.', d: true, n: `True. This divergence worsens V/Q matching. ${K8('1130–1131')}` }
  ]);

  VERI.sorular['kl32a-3'] = soru(3, 'Regarding the prone position:', 'K8 C1 B34 · Prone', [
    { t: 'When moving from supine to prone, the endotracheal tube should be disconnected from the circuit to prevent it from being dislodged.', d: true, n: `True. Ventilation and monitoring are re-established as soon as possible. ${K8(1131)}` },
    { t: 'Increased intra-abdominal pressure can be transmitted to the valveless epidural veins.', d: true, n: `True. For this reason the abdomen is left free in posterior spine surgery. ${K8(1133)}` },
    { t: 'Trunk supports extending beyond the iliac crests can compress the femoral vessels and femoral nerve.', d: true, n: `True. The supports should extend from the clavicles to the iliac crests. ${K8(1133)}` },
    { t: 'Pulse pressure variation loses its ability to predict fluid responsiveness in the prone position.', d: false, n: `False. Its predictive power is unchanged; the only change is an initial increase in pulse pressure variation. ${K8(1133)}` },
    { t: 'Pin fixation does not press directly on the face.', d: true, n: `True. On the other hand, if the patient moves, a scalp tear or cervical spine injury can occur. ${K8(1132)}` }
  ]);
})();
