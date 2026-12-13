VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const A = (s) => `[[K8 C1 s. ${s}]]`;
  const B = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb09_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (ad, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${ad}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['prob', 'Probe, zones, method'],
    ['normal', 'Normal lung'],
    ['ptx', 'Pneumothorax'],
    ['efuzyon', 'Pleural effusion'],
    ['bcizgi', 'B-lines and consolidation'],
    ['blue', 'BLUE protocol'],
    ['damar', 'Vascular access'],
    ['dvt', 'Deep vein thrombosis'],
    ['sok', 'Shock matrix'],
    ['eit', 'Impedance tomography'],
    ['diger', 'Other areas and evidence'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/yogun/09'] = {
    grup: 'dersler',
    eyebrow: 'Intensive care · Chapter 9 · Lesson 09 · Miller supplement',
    baslik: 'Lung ultrasound (BLUE protocol, pneumothorax, B-lines, effusion) and ICU POCUS (vascular, shock matrix, gastric and optic nerve ultrasound)',
    lede: `In lung ultrasound, you mainly interpret artefacts produced by the pleura rather than the organ itself. ${A(1370)} ${B(1106)} When these signs are combined with findings from the veins, the heart and the vena cava, the differential diagnosis of dyspnoea and shock narrows at the bedside. ${A(1371)} ${B(1108)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb09-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb09-prob">
  <h2>Probe, zones and method first</h2>
  <p class="intro">Point-of-care ultrasound (POCUS) complements physical examination and monitoring with a rapid, repeatable assessment. ${B(1105)} Lung ultrasound is used in children and adults in the perioperative setting, the emergency department and intensive care. ${A(1369)} It is practical, inexpensive and free of radiation. ${A(1370)} A systematic examination can provide clinical information comparable to that obtained with computed tomography (CT). ${A('1369–1370')}</p>
  ${sekil('prob', 'Change the frequency: detail or depth?', `High frequency shows the pleura in detail but its penetration is limited; low frequency reaches the pleural space and the lung. ${A(1370)}`, `The frequency ranges are from the book; the drawing of the beam and depth is schematic. ${A(1370)}`)}
  ${tablo('Probe selection in lung examination', ['Probe', 'Frequency', 'What for?'], [
    ['Linear', `10–12 MHz ${A(1370)}`, `Assessment of the pleura and detection of superficial signs of pneumothorax. The ribs block access to a wide area; assessing deep structures becomes difficult. ${A(1370)}`],
    ['Low-frequency', `1–5 MHz ${A(1370)}`, `Supradiaphragmatic structures requiring deeper penetration: the pleural space and the lung. ${A(1370)}`],
    ['Examination with a single probe', `5–7 MHz; often a 5 MHz microconvex probe ${A(1370)}`, `The small, curved tip allows imaging through the intercostal space. Convex and phased-array probes can also be used. ${A(1370)}`]
  ])}
  <p>The physics of the relationship between frequency, resolution and depth is in the <a href="#/dersler/fizik/23">Ultrasound</a> lesson.</p>
  ${sekil('bolge', 'Six zones of one hemithorax in the supine patient', `In an emergency, at least six zones per hemithorax: two anterior, two lateral, two posterior. ${A(1370)}`)}
  <ul>
    <li><b>Full examination:</b> assess the anterior, lateral and posterior regions of both lungs. ${A(1370)} The third intercostal space separates the two anterior zones. ${A(1370)} The 8-zone and 12-zone protocols are the most common in routine examination. ${A(1370)}</li>
    <li><b>I-AIM:</b> Indication → Acquisition (image capture) → Interpretation → Medical decision-making. ${A(1370)}</li>
    <li><b>Recording:</b> adjust the machine settings at the start; record 1–2 respiratory cycles on video to see lung movement. ${A(1370)}</li>
    <li><b>Uses:</b> pneumothorax, interstitial syndrome (cardiogenic or increased-permeability oedema), consolidation and pleural effusion. ${A(1370)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb09-normal">
  <h2>Normal lung: a sliding line and its artefacts</h2>
  <p class="intro">The difference in acoustic impedance between air, tissue and bone is large; aerated lung does not transmit ultrasound. ${A(1370)} ${B(1106)} The pleural line is seen as a real structure; everything beneath it is noise or artefact. ${B(1106)} Because most acute lung disorders also involve the surface, this limited view is still useful. ${A(1371)}</p>
  ${sekil('normal', 'B-mode and M-mode side by side', `Toggle sliding on and off: when sliding is present, the area below the pleura resembles the seashore and the area above resembles the sky. ${B(1106)}`, `The images are schematic. The pleural line lies about 0.5 cm below the ribs in Figure 41.27 but at a depth of 2 cm in Figure 83.1. ${A(1370)} ${B(1106)}`)}
  <ol>
    <li><b>Find the ribs.</b> Their hyperechoic surfaces and prominent shadows are the first sign. ${A(1370)}</li>
    <li><b>Find the pleural line.</b> It is the bright, slightly curved line between the ribs, about 0.5–1.0 cm deeper. ${A(1370)}</li>
    <li><b>Look for sliding.</b> The visceral pleura moves over the parietal pleura. ${A('1370–1371')} The line shimmers like “ants marching on a branch”. ${B(1106)} Movement is greater near the diaphragm than near the apex. ${A(1371)}</li>
  </ol>
  ${tablo('Three basic artefacts', ['Sign', 'Appearance and origin', 'Normally'], [
    ['A-line', `Evenly spaced, horizontal, hyperechoic repetitions beneath the pleura. ${A(1371)} They arise from reflections between the pleural line and the soft tissue above it. ${B(1106)}`, `Expected. ${B(1106)}`],
    ['Lung sliding', `Shimmering of the pleura with a granular appearance beneath it. ${B(1106)} In M-mode, fixed horizontal lines above (“sky”) and the “seashore” below: the <b>seashore/beach sign</b>. ${B(1106)}`, `Expected. ${B(1106)}`],
    ['B-line', `A bright, laser-like vertical artefact running without interruption from the pleura to the bottom of the screen. ${A(1371)} It moves with sliding and erases the A-lines. ${A(1371)} The book explains this finding as reverberation in the interlobular septum; it is also called a “comet tail” or “lung rocket”. ${B(1106)}`, `1–2 B-lines in an intercostal space may be normal, especially in dependent areas. ${B(1106)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb09-ptx">
  <h2>Pneumothorax: the seashore becomes a barcode</h2>
  <p class="intro">When air enters between the pleural layers, contact is lost: sliding stops, B-lines cannot form and A-lines may predominate. ${B(1106)}</p>
  ${sekil('nokta', 'Look for the lung point', `Slide the probe sideways. At the lung point, on inspiration the barcode appearance suddenly changes to a granular pattern. ${A('1370–1371')}`, 'The thoracic section and the M-mode recording are schematic.')}
  <div class="cols">
    <div class="card"><h3>Findings in favour of pneumothorax</h3><ul>
      <li>No lung sliding. ${A(1371)}</li>
      <li>No B-lines. ${A(1371)}</li>
      <li>No lung pulse. ${A(1371)}</li>
      <li>A lung point is present. ${A(1371)}</li>
      <li>In M-mode the “seashore” disappears and the whole field fills with fixed horizontal lines: the <b>barcode sign</b>. ${B(1106)}</li>
    </ul></div>
    <div class="card"><h3>Absent lung sliding does not always indicate pneumothorax</h3><ul>
      <li>Adhesions can prevent sliding. ${B(1106)}</li>
      <li>Sliding may also disappear in endobronchial intubation. ${B(1106)}</li>
      <li>Poor image quality can cause false positives. ${B(1106)}</li>
    </ul></div>
  </div>
  <p>The <b>lung point</b> is the appearance and disappearance of sliding with respiration at the same site. ${A(1371)} Moving B-lines or changing A-lines may also be seen at the transition. ${A(1371)} Some studies using chest CT as the reference standard reported 100% specificity for the lung point. ${B(1106)} The sensitivity of ultrasound is similar to that of CT. ${A(1371)} In the comparisons reported in the book it performed better than a supine chest radiograph. ${B(1106)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-efuzyon">
  <h2>Pleural effusion: fluid opens a window</h2>
  <p class="intro">Air blocks ultrasound while fluid transmits it. ${B("1106–1107")} So a dark space is seen beneath the pleural line, with the structures behind it. ${B('1106–1107')}</p>
  ${sekil('efuzyon', 'Fluid depth and the sinusoid sign', `Increase the depth. A distance of more than 5 cm between the anterior pleural line and the lung has been associated with more than 500 mL of fluid. ${B(1107)}`, `The section and the M-mode curve are schematic. The relationship in the book does not allow an exact volume calculation. ${B(1107)}`)}
  <ul>
    <li><b>Site:</b> best seen at the posterior axillary line. ${B(1107)} In a large effusion the atelectatic lung may float in the fluid. ${B(1107)}</li>
    <li><b>Sinusoid sign:</b> the respiratory movement of the lung within the usually anechoic space between the parietal and visceral pleura. ${A(1371)}</li>
    <li><b>Nature of the fluid:</b> echogenic material suggests an exudate or bleeding. ${A(1371)} Most transudates are anechoic; some exudates can also be anechoic. ${A(1371)}</li>
    <li><b>Underlying lung:</b> B-lines arising from the lung surface rather than from the pleural line indicate that aeration persists. ${A(1370)}</li>
    <li><b>Comparison with the chest radiograph:</b> equivalent or superior for diagnosis; it also shows the volume and the site. ${B(1107)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb09-bcizgi">
  <h2>From air to fluid: B-lines, coalescence, consolidation</h2>
  <p class="intro">In alveolar-interstitial syndrome the number, density and irregularity of B-lines increase. ${B(1107)} In severe consolidation a tissue-like appearance may emerge. ${B(1107)}</p>
  ${sekil('bcizgi', 'How does the screen change as aeration decreases?', `Progress from sparse B-lines to confluent B-lines, and from there to consolidation with air bronchograms. ${A('1370–1371')} ${B(1107)}`, 'The slider is not a measurement; the steps are schematic.')}
  <h3>Interstitial syndrome</h3>
  <ul>
    <li><b>Positive zone:</b> three or more B-lines between two ribs in the longitudinal plane. ${A(1371)} The intensive care chapter, however, defines “more than three” lines in a single intercostal space as pathological. ${B(1107)}</li>
    <li><b>Spacing:</b> in the example of interstitial syndrome in Figure 41.27 the lines are 7 mm apart or less. ${A(1370)}</li>
    <li><b>Meaning:</b> thickening of the interlobular septa with oedema, or alveolar oedema. ${B(1107)} Confluent B-lines suggest alveolar syndrome in conditions such as severe pulmonary oedema or diffuse alveolar haemorrhage. ${B(1107)}</li>
    <li><b>Causes:</b> pulmonary oedema, pneumonia, ARDS. ${B(1107)} The mechanism of oedema: <a href="#/dersler/yogun/04a">Lesson 04a</a>.</li>
  </ul>
  <h3>Consolidation</h3>
  <p>Consolidation appears as a hypoechoic or tissue-like area beneath the pleura. ${A(1371)} In severe consolidation and atelectasis sound passes through the tissue; bright air bronchograms and vessels can be seen, and the lung may resemble the liver (<b>hepatisation</b>). ${B(1107)}</p>
  <div class="cols">
    <div class="card"><h3>Possible causes</h3><ul>
      <li>Infection ${A(1371)}</li>
      <li>Pulmonary embolism ${A(1371)}</li>
      <li>Lung cancer and metastasis ${A(1371)}</li>
      <li>Compression or obstructive atelectasis ${A(1371)}</li>
      <li>Lung contusion ${A(1371)}</li>
    </ul></div>
    <div class="card"><h3>To distinguish between causes, assess</h3><ul>
      <li>The nature of the deep border ${A(1371)}</li>
      <li>Comet-tail artefacts at the distal border ${A(1371)}</li>
      <li>An air or fluid bronchogram ${A(1371)}</li>
      <li>The vascular pattern within ${A(1371)}</li>
    </ul></div>
  </div>
  ${tablo('From pattern to likely diagnosis', ['Clinical condition', 'Ultrasound'], [
    ['COPD exacerbation', `Relatively normal lung ultrasound ${B(1107)}`],
    ['Cardiogenic pulmonary oedema', `Increased B-lines and pleural effusions ${B(1107)}`],
    ['Pneumonia and ARDS', `Increased B-lines, consolidation and <b>reduced sliding</b> because of exudative adhesions ${B(1107)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb09-blue">
  <h2>BLUE protocol: three signs and a venous examination in dyspnoea</h2>
  <p class="intro">Assess whether each of three signs is present or absent: anterior lung sliding, multiple B-lines between two ribs anteriorly, and posterolateral alveolar and/or pleural syndrome (PLAPS). ${A(1371)} Combined with venous assessment, these signs have a reported diagnostic accuracy of 90.5% in acute respiratory failure. ${A(1371)}</p>
  ${sekil('blue', 'From sliding to diagnosis', `Choose the findings and move along the branches. ${A(1371)}`, `The algorithm does not give a definitive diagnosis; it shows how an accuracy of 90.5% can be achieved. ${A(1371)}`)}
  ${tablo('Branch outcomes', ['Sliding', 'Next step', 'Suggested diagnosis'], [
    ['Present', 'B profile', `Pulmonary oedema ${A(1371)}`],
    ['Present', 'A profile → thrombosed vein', `Pulmonary embolism ${A(1371)}`],
    ['Present', 'A profile → patent vein → PLAPS present', `Pneumonia ${A(1371)}`],
    ['Present', 'A profile → patent vein → no PLAPS', `COPD or asthma ${A(1371)}`],
    ['Independent of sliding (see the note below)', 'A/B or C profile', `Pneumonia ${A(1371)}`],
    ['Absent', 'Multiple B-lines', `Pneumonia ${A(1371)}`],
    ['Absent', 'A-lines → lung point present', `Pneumothorax ${A(1371)}`],
    ['Absent', 'A-lines → no lung point', `Other diagnostic methods ${A(1371)}`]
  ])}
  <div class="note plain"><b>Atlas note.</b> In the translation the middle branch is printed as “Absent” (${A(1371)}), but in the original BLUE protocol this branch is independent of sliding. In the A/B profile one lung shows an A pattern and the other a B pattern; the C profile is consolidation in the anterior zone.</div>
</section>

<section class="wrap blk ders-sec" id="yb09-damar">
  <h2>Vascular access: watch the needle in real time</h2>
  <p class="intro">Before the procedure, ultrasound confirms the anatomy and vessel patency; the preferred use, however, is real-time guidance during the procedure. ${B(1105)}</p>
  ${sekil('damar', 'Short axis or long axis?', `Advance the needle and compare what is seen in the two views. ${B('1105–1106')}`, 'The vessel and needle are schematic.')}
  ${tablo('Two basic techniques', ['Technique', 'Advantage'], [
    ['Short axis, out-of-plane needle', `Shows the surrounding structures and needs less training; in some studies the success rate is higher. ${B('1105–1106')} Real-time short-axis imaging is specifically recommended, although the supporting evidence is weaker. ${B(1106)}`],
    ['Long axis, in-plane needle', `May reduce posterior wall puncture. ${B('1105–1106')}`]
  ])}
  <ul>
    <li><b>Internal jugular and femoral veins:</b> the strongest recommendation applies to these sites (grade 1A). ${B('1105–1106')}</li>
    <li><b>Subclavian and axillary veins:</b> ultrasound guidance may improve success rates and reduce complications; the evidence is not conclusive. ${B(1106)}</li>
    <li><b>Arterial access:</b> real-time guidance reduces cannulation time and the risk of haematoma formation. ${B(1106)} In a cardiac catheterisation study, ultrasound reduced the frequency of difficult access in the radial artery. ${B(1106)} In that study difficult access was defined as more than five attempts or a procedure lasting longer than 5 min. ${B(1106)}</li>
    <li><b>Why is it so valuable in the ICU?</b> Peripheral oedema, peripheral vascular disease and weak pulses make access more difficult. ${B(1106)} Peripheral vessels can also be cannulated under ultrasound guidance. ${B(1105)}</li>
  </ul>
  <p>Details of the needle–beam plane relationship: <a href="#/dersler/klinik/23a">peripheral nerve blocks, 23a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb09-dvt">
  <h2>Deep vein thrombosis: a vein that fails to collapse under compression</h2>
  <p class="intro">Proximal deep vein thrombosis (DVT) can be recognised at the bedside by testing the compressibility of the femoral and popliteal veins along their length with two-dimensional ultrasound. ${B(1106)}</p>
  ${sekil('dvt', 'Press with the probe', `The test assesses compressibility. A patent vein collapses under pressure, whereas a thrombosed vein does not. ${B(1106)}`, 'The section and the applied pressure are schematic.')}
  <ul>
    <li>DVT is common in postoperative and intensive care patients; it can lead to pulmonary embolism. ${B(1106)}</li>
    <li>Even in a study performed by inexperienced operators, sensitivity was 86% and specificity 96%. ${B(1106)}</li>
    <li>The conventional approach involves examination by a sonographer followed by formal interpretation. ${B(1106)} POCUS by the intensivist can shorten the time to diagnosis and can be done when no specialist is available. ${B(1106)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The translation of the book says “popliteal artery” (${B(1106)}); the correct term is popliteal <b>vein</b>. The compression test looks at whether the vein collapses.</div>
</section>

<section class="wrap blk ders-sec" id="yb09-sok">
  <h2>Shock matrix: heart, vena cava and lung together</h2>
  <p class="intro">In shock of unknown cause a single finding is not enough; the combination of findings from the heart, pericardium, inferior vena cava (IVC) and lung narrows the differential diagnosis. ${B(1108)}</p>
  ${sekil('sok', 'Choose the type of shock and compare the findings', `The heart, pericardium, IVC and lung change with each choice according to the finding in Table 83.3. ${B(1108)}`, `Movement and dimensions are schematic. In examples without B-lines, A-lines are drawn. ↑/↓ and +/− indicate possible differing findings. ${B(1108)}`)}
  ${tablo(`Findings by type of shock ${B(1108)}`, ['Category', 'Type of shock', 'LV function', 'RV function', 'Pericardial effusion', 'IVC', 'Lung sliding', 'B-lines', 'RVSP', 'CO/VTI'], [
    ['Afterload', 'Distributive', '↑', '↑', '−', 'not given', '+', '−', '−', '<b>High</b>'],
    ['Preload', 'Hypovolaemic', '↑', '↑', '−', '<b>Collapsed</b>', '+', '−', '−', 'Low'],
    ['Cardiogenic', 'LV failure', '<b>↓</b>', '↑/↓', '−', 'Plethoric', '+', '<b>+</b>', '↑', 'Low'],
    ['Cardiogenic', 'RV failure', '↑', '<b>↓</b>', '−', 'Plethoric', '+', '−', '↑/↓', 'Low'],
    ['Cardiogenic', 'Acute coronary syndrome', '<b>Wall motion abnormality</b>', '↑/↓', '−', 'Plethoric', '+', '+', '↑', 'Low'],
    ['Cardiogenic', 'Valvular disease', '↑/↓', '↑/↓', '−', 'Plethoric', '+', '+/−', '↑', 'Low'],
    ['Obstructive', 'Tamponade', '↑', '↑', '<b>+</b>', 'Plethoric', '+', '−', '−', 'Low'],
    ['Obstructive', 'Pneumothorax', '↑', '↑', '−', 'Plethoric', '<b>−</b>', '−', '−', 'Low']
  ])}
  <p>LV, left ventricle; RV, right ventricle; RVSP, right ventricular systolic pressure; CO, cardiac output; VTI, velocity–time integral. ${B(1108)} In the book’s “System” column only valvular disease is marked with +; this heading is not explained. ${B(1108)}</p>
  <div class="note"><b>Pitfall.</b> These signs are neither sensitive nor specific, especially in mixed shock. ${B(1108)} Interpret them together with the clinical and physiological state. ${B(1108)}</div>
  <p>Focused cardiac ultrasound can show systolic dysfunction or dilatation of either ventricle, pericardial effusion, large intracardiac masses and severe valvular disease. ${B(1107)} It helps assess whether filling pressures are elevated and whether the patient is fluid responsive. ${B(1107)} It is more accurate than physical examination for cardiac pathology. ${B(1108)} It is also valuable in arrest and resuscitation; it is repeated to monitor the response to treatment. ${B(1108)}</p>
  <p>The windows are in <a href="#/dersler/klinik/35a">35a</a>; tamponade, pulmonary embolism, and assessment of fluid responsiveness using the IVC are in <a href="#/dersler/klinik/35b">35b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb09-eit">
  <h2>Electrical impedance tomography: a map of the air</h2>
  <p class="intro">Electrical impedance tomography (EIT) shows regional ventilation at the bedside, without an invasive procedure, free of radiation and in real time. ${A(1372)} Its temporal resolution is high and its spatial resolution is moderate to low. ${A(1372)}</p>
  ${sekil('eit', 'Impedance throughout induction in a child', `Move the cursor along the time axis. The large oscillations of manual ventilation disappear during intubation. ${A(1372)}`, `The curve has been redrawn from an approximate reading of Figure 41.29. ${A(1372)}`)}
  <ul>
    <li><b>Principle:</b> impedance is the opposition a tissue offers to the passage of current when a voltage is applied. ${A(1372)} Typically 16–32 electrodes encircling the thorax measure impedance. ${A(1372)} The standard lung slice is at the fifth intercostal space. ${A(1372)}</li>
    <li><b>High impedance:</b> air, fat, bone; in pathology, pneumothorax and emphysema. ${A(1372)}</li>
    <li><b>Low impedance:</b> tissues rich in electrolytes, extracellular water, blood and muscle; in pathology, oedema, pleural or pericardial effusion, haemothorax and atelectasis. ${A(1372)} Foreign bodies such as chest drains, intrathoracic blood volume and fibrosis also change impedance. ${A(1372)} During the respiratory cycle both ventilation and perfusion affect the signal. ${A(1372)}</li>
    <li><b>Two types of image:</b> functional EIT shows the relative <em>change</em> in impedance, whereas absolute EIT (a-EIT) shows the actual value. ${A(1372)} The change in volume or perfusion in the slice can also be followed as a waveform. ${A(1372)}</li>
    <li><b>Use:</b> it has been compared successfully with standard methods, including CT. ${A(1372)} In children, regional ventilation can be monitored during induction and intubation. ${A(1372)} Other applications include ventilation distribution (spontaneous, controlled, high-frequency oscillation), the effect of PEEP in laparoscopy, lung recruitment and PEEP titration based on collapse and hyperdistension in patients with ARDS or obesity. ${A(1372)} It can detect pneumothorax in real time; measurement of regional perfusion and V̇/Q̇ is under development. ${A(1372)}</li>
  </ul>
  <p><b>Point-of-care tests (POCT)</b> can measure arterial blood gases (PaO₂, PaCO₂, pH), haemoglobin and lactate from a small blood sample with a portable analyser. ${A(1372)} Blood gas measurements have acceptable accuracy and precision; the aim is to recognise deterioration quickly and treat it. ${A(1372)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-diger">
  <h2>From the optic nerve to the stomach: areas under investigation and the evidence</h2>
  <p class="intro">Bedside ultrasound is being used to examine a wider range of organs; however, more clinical studies are needed to show the benefit of each of these techniques. ${B(1108)}</p>
  ${sekil('diger', 'Where should you place the probe and what question are you asking?', `Tap a point. ${B(1108)}`)}
  <ul>
    <li><b>Optic nerve:</b> assessing raised intracranial pressure. ${B(1108)}</li>
    <li><b>Diaphragm:</b> weaning from the ventilator. ${B(1108)}</li>
    <li><b>Lung:</b> guiding fluid resuscitation. ${B(1108)}</li>
    <li><b>Stomach, abdomen and airway:</b> other areas under investigation. ${B(1108)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> K8 only mentions gastric ultrasound. ${B(1108)} The Perlas model uses the antral cross-sectional area (CSA, cm²) measured in the right lateral position to estimate clear fluid volume (mL) ≈ 27 + 14.6 × CSA − 1.28 × age (years) (in the first validation study, 0–500 mL in non-pregnant adults with a body mass index below 40 kg/m²).
    ${sekil('perlas', 'Perlas grading · antral sections', 'Compare the two positions.', 'The sections are schematic. K8 gives no grading or volume thresholds. ' + B(1108))}
  </div>
  ${tablo('SCCM recommendation grades in the book (9th edition)', ['Application', 'Grade'], [
    ['Ultrasound guidance for central venous catheter insertion', `1B ${B(1105)}`],
    ['Internal jugular or femoral vein', `1A ${B('1105–1106')}`],
    ['Arterial cannulation', `2B ${B(1106)}`],
    ['DVT screening by the intensivist', `1B ${B(1106)}`],
    ['Diagnosis of pneumothorax', `1A ${B(1106)}`],
    ['Diagnosis of pleural effusion / guidance for thoracentesis', `1A / 1B ${B(1107)}`],
    ['Alveolar and interstitial disease', `2B ${B(1107)}`]
  ])}
  <p>K8 reports that, at the time of publication, there was no strong evidence of improvement in clinical outcomes. ${B(1108)} A prospective emergency department study following hypotensive patients could not show a benefit. ${B(1108)} A meta-analysis reported in the book, however, supports the accuracy of ultrasound in diagnosing pneumonia. ${B(1107)} Adhering to a particular protocol is secondary; ultrasound skills will probably become one of the core competencies of intensive care. ${B(1105)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately; the explanations open after you answer.</p>
  <div data-viz="mtf" data-q="yb09-1"></div>
  <div data-viz="mtf" data-q="yb09-2"></div>
  <div data-viz="mtf" data-q="yb09-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb09-p2">
  <h2>Part II · SOE · Intensive care</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>You suspect pneumothorax in a patient with acute respiratory failure and shock of unclear cause. Which findings do you look for with bedside ultrasound, and how do you interpret them? ${A(1371)} ${B(1108)}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Define the question (indication):</b> look for signs of pneumothorax, and also consider the other possible causes of shock. ${A(1370)} ${B(1108)}</li>
    <li><b>Examine the anterior zones:</b> rib shadows, the pleural line between them, sliding, B-lines; then M-mode. ${A('1370–1371')} ${B(1106)}</li>
    <li><b>Interpret the finding:</b> if both lung sliding and B-lines are absent and M-mode shows a barcode pattern, pneumothorax is likely. ${B(1106)} Look for absence of the lung pulse and for the lung point. ${A(1371)} ${B(1106)}</li>
    <li><b>Think of false positives:</b> Both adhesions in pneumonia and endobronchial intubation in an intubated patient can reduce sliding. ${B('1106–1107')}</li>
    <li><b>Examine the heart:</b> assess ventricular function with focused cardiac ultrasound and estimate fluid responsiveness. ${B(1107)}</li>
    <li><b>Complete the shock matrix:</b> in Table 83.3, in pneumothorax the IVC is plethoric, there is no sliding and no pericardial fluid; in tamponade there is an effusion and sliding is preserved; in hypovolaemia the IVC is collapsed. ${B(1108)}</li>
    <li><b>Decide:</b> combine the finding with the clinical picture and repeat the examination after treatment. ${B(1108)} If there is no sliding and A-lines are present, failure to find a lung point directs you to other diagnostic methods in BLUE. ${A(1371)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw two M-mode traces side by side: sky above the pleural line and seashore below; beside it, a barcode throughout. Mark the transition between them as the “lung point”. ${A(1370)} ${B(1106)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> In the BLUE protocol, what should you assess next if lung sliding is present, the profile is A and the veins are patent? ${A(1371)} What do confluent B-lines suggest? ${B(1107)} What would you suspect if the femoral vein failed to collapse under compression? ${B(1106)} How is PEEP titrated with EIT? ${A(1372)}</div>
</section>

<section class="wrap blk ders-sec" id="yb09-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>First the rib shadow, then the pleural line, then sliding. ${A("1370–1371")} In an emergency, assess at least six zones per hemithorax. ${A(1370)}</li>
    <li>If sliding is present, M-mode shows the seashore; if absent, a barcode; in some studies the lung point has shown high specificity for pneumothorax. ${B(1106)}</li>
    <li>1–2 B-lines between two ribs may be normal; according to C1, at least three lines in a longitudinal section define a positive zone. ${A(1371)} ${B(1106)}</li>
    <li>An effusion is mostly an anechoic space between the pleural layers; a distance from the anterior pleural line to the lung of more than 5 cm suggests more than 500 mL. ${A(1371)} ${B(1107)}</li>
    <li>BLUE: sliding, B-lines, PLAPS and veins; accuracy 90.5%. ${A(1371)}</li>
    <li>Clues in shock, to be interpreted with the clinical picture: collapsed IVC in hypovolaemia, pericardial fluid in tamponade, loss of sliding in pneumothorax, high output in distributive shock. ${B(1108)}</li>
    <li>EIT monitors regional aeration in real time and can be used for PEEP titration. ${A(1372)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="09"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/yogun/08">← Pathophysiology in brain-dead donors, donor management goals, DCD, retrieval surgery and living donors</a>
    <a href="#/dersler/yogun">Contents →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Intensive care', onermeler });

  VERI.sorular['yb09-1'] = soru(1, 'Regarding basic lung ultrasound appearances:', 'K8 C1 B41 + C2 B83 · Artefacts and pneumothorax', [
    { t: 'A 10–12 MHz linear probe is better suited than a 1–5 MHz probe for examining deep lung tissue.', d: false, n: 'False. High frequency shows the superficial pleura in detail and limits assessment of deep structures; 1–5 MHz is used for depth [[K8 C1 s. 1370]].' },
    { t: 'A B-line arises from the pleural line, moves with lung sliding and erases the A-lines.', d: true, n: 'True. It is a laser-like vertical artefact extending to the bottom of the screen without interruption [[K8 C1 s. 1371]].' },
    { t: 'Seeing a single B-line in one intercostal space is enough to diagnose interstitial syndrome.', d: false, n: 'False. A single B-line can occur in normal lung; for a positive zone, three or more lines between two ribs are needed [[K8 C1 s. 1371]].' },
    { t: 'In M-mode, the seashore appearance beneath the pleural line shows that lung sliding is present.', d: true, n: 'True. The motionless soft tissue above gives horizontal lines; the sliding lung below gives a granular pattern [[K8 C2 s. 1106]].' },
    { t: 'Loss of lung sliding can also be seen in endobronchial intubation.', d: true, n: 'True. Adhesions and endobronchial intubation can prevent sliding and cause a false positive for pneumothorax [[K8 C2 s. 1106]].' }
  ]);

  VERI.sorular['yb09-2'] = soru(2, 'On the BLUE protocol, consolidation and pleural effusion:', 'K8 C1 B41 + C2 B83 · Diagnostic patterns', [
    { t: 'In the algorithm, a B profile with lung sliding suggests pulmonary embolism.', d: false, n: 'False. A B profile with sliding suggests pulmonary oedema. An A profile with a thrombosed vein suggests pulmonary embolism [[K8 C1 s. 1371]].' },
    { t: 'If lung sliding is present with an A profile, the veins are patent and PLAPS is absent, the algorithm suggests COPD or asthma.', d: true, n: 'True. If PLAPS is found in the same branch, the result is pneumonia [[K8 C1 s. 1371]].' },
    { t: 'Anechoic pleural fluid excludes an exudate.', d: false, n: 'False. Most transudates are anechoic, but some exudates can also be anechoic [[K8 C1 s. 1371]].' },
    { t: 'In a patient with no sliding and only A-lines, if a lung point cannot be found the algorithm confirms the diagnosis of pneumothorax.', d: false, n: 'False. If there is no lung point, one moves on to other diagnostic methods [[K8 C1 s. 1371]].' },
    { t: 'Air bronchograms and blood vessels may become visible in consolidated lung.', d: true, n: 'True. When aeration is lost, sound is transmitted through the tissue and the lung looks like liver [[K8 C2 s. 1107]].' }
  ]);

  VERI.sorular['yb09-3'] = soru(3, 'On vascular ultrasound, shock assessment and electrical impedance tomography (EIT):', 'K8 C1 B41 + C2 B83 · ICU POCUS', [
    { t: 'Long-axis imaging may reduce posterior wall puncture.', d: true, n: 'True. Short-axis imaging, by contrast, shows the surrounding structures and requires less training [[K8 C2 s. 1106]].' },
    { t: 'In hypovolaemic shock the inferior vena cava is expected to be collapsed.', d: true, n: 'True. In the cardiogenic and obstructive shock rows it is plethoric [[K8 C2 s. 1108]].' },
    { t: 'In the book’s shock table, loss of lung sliding is expected in tamponade.', d: false, n: 'False. In tamponade there is a pericardial effusion and sliding is preserved; loss of sliding is in the pneumothorax row [[K8 C2 s. 1108]].' },
    { t: 'Proximal deep vein thrombosis can be recognised at the bedside by examining the compressibility of the vein under probe pressure.', d: true, n: 'True. In a study with inexperienced operators, sensitivity was 86% and specificity 96% [[K8 C2 s. 1106]].' },
    { t: 'In EIT, pneumothorax is represented by high impedance and pleural effusion by low impedance.', d: true, n: 'True. Air has high impedance and fluid has low impedance [[K8 C1 s. 1372]].' }
  ]);
})();
