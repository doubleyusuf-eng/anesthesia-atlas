VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const L02 = (s) => `[[L02 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt02_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const oneri = (n, ad, duzey, icerik) =>
    `<div class="card lt02-oneri" id="lt02-oneri-${n}"><h3>Recommendation group ${n} · ${ad}</h3><small>${duzey}</small>${icerik}</div>`;

  const NAV = [
    ['kunye', 'Source and changes'],
    ['tani', 'Immediate assessment at ROSC and diagnosis'],
    ['hemodinami', 'CAG, MAP and steroids'],
    ['sicaklik', 'Temperature, seizures, ICU'],
    ['prognoz', 'Multimodal prognostication'],
    ['uzun', 'Rehab, genetics, donation'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/literatur/02'] = {
    grup: 'dersler',
    eyebrow: 'Current literature · ERC–ESICM · 2025',
    baslik: 'ERC–ESICM 2025: post-resuscitation care',
    lede: `The joint 2025 ERC and ESICM Post-Resuscitation Care guideline describes early whole-body CT and delayed angiography in non-STE cases, a MAP target of >60–65 mmHg, fever prevention at ≤37.5 °C for 36–72 h, multimodal neuroprognostication with favourable markers when GCS-M is <6, and 3-month rehabilitation follow-up. ${L02('1–9')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="lt02-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt02-kunye">
  <h2>Guideline citation, methods and differences from 2021</h2>
  <div class="card lt02-kunye">
    <h3>Source citation and method of evidence appraisal</h3>
    <p>This guideline was published simultaneously in <em>Resuscitation</em> 215 (Suppl 1): 110809 and <em>Intensive Care Medicine</em> by Jerry P. Nolan, Claudio Sandroni and the 14-member joint Post-Resuscitation Care Writing Group of the European Resuscitation Council (ERC) and the European Society of Intensive Care Medicine (ESICM); it covers all adult patients with sustained ROSC (children are covered in the ERC Paediatric Life Support guideline). ${L02('1–3')}</p>
    <p>Only ILCOR 2025 CoSTR systematic reviews using GRADE informed new or revised treatment recommendations, with the strength of recommendation (<strong>strong</strong> / <strong>weak</strong>) and the certainty of evidence (<strong>high</strong> / <strong>moderate</strong> / <strong>low</strong> / <strong>very low</strong>) stated; for topics without an ILCOR recommendation, the unanimous consensus of the writing group and <em>good practice statements</em> were used. ${L02('2–4')}</p>
    <p><strong>Main changes compared with 2021 (Table 1):</strong> (1) priority of whole-body CT in cases without STE, and deferral of CAG unless there is a high suspicion of occlusion; (2) warnings about SpO₂ error in dark skin and about hypocapnia in hypothermia; (3) setting the MAP target as <strong>&gt;60–65 mmHg</strong>; (4) addition of a post-ROSC arrhythmia section; (5) a wake-up trial in myoclonus with a benign EEG; (6) <strong>temperature control (preventing fever, ≤37.5 °C)</strong> instead of "targeted temperature", and avoidance of routine NMB; (7) <strong>favourable outcome markers</strong>, CT/SSEP timing and a <strong>GCS-M &lt;6</strong> entry threshold in neuroprognostication; (8) structured ICU/3-month rehabilitation, co-survivor support, work-up of unexplained arrest and registration of organ donation. ${L02('3, 30')}</p>
  </div>

  <div class="card lt02-fark">
    <h3>Difference from the book (Resuscitation 02c · K7/AHA 2020 vs ERC–ESICM 2025)</h3>
    <p>The textbook approach to post-arrest care is covered in <a href="#/dersler/resus/02c">Resuscitation 02c</a>; the five main points on which the 2025 ERC–ESICM guideline departs from the book are below:</p>
    <ul>
      <li><strong>Fever prevention at ≤37.5 °C instead of active hypothermia at 32–36 °C:</strong> Based on the 2020 scheme, <a href="#/dersler/resus/02c">Resuscitation 02c</a> aims for active cooling at 32–36 °C for ≥24 h, whereas the 2025 guideline (after TTM2) recommends <strong>active fever prevention at ≤37.5 °C for 36–72 hours</strong> instead of routine hypothermia (a patient who is spontaneously at 32–36 °C is not warmed; there is a strong recommendation against routine use of cold IV fluid in the prehospital setting). ${L02('3, 7, 18')}</li>
      <li><strong>SpO₂, MAP and timing of coronary angiography:</strong> The book gives SpO₂ 92–98% and MAP &gt;65 mmHg; the 2025 guideline (after BOX and COACT/TOMAHAWK) recommends <strong>SpO₂ 94–98%</strong> (with a warning about dark skin), <strong>MAP &gt;60–65 mmHg</strong>, <strong>delayed CAG</strong> rather than emergency CAG if there is no STE, and priority <strong>whole-body CT</strong>. ${L02('3–4, 6, 10–14')}</li>
      <li><strong>Entry to prognostication (GCS-M &lt;6) and 4 favourable markers:</strong> The book mentions only brain CT and EEG monitoring in general terms; ERC–ESICM 2025 widens the 2021 entry threshold of GCS-M ≤3 to <strong>GCS-M &lt;6</strong> and, alongside ≥2 unfavourable markers, includes for the first time <strong>4 favourable recovery markers</strong> (GCS-M 4–5, continuous normal EEG, NSE ≤17 µg/L, no diffusion restriction on MRI on days 2–7) in the algorithm (Fig. 5). ${L02('3, 8–9, 29–30')}</li>
      <li><strong>Rejection of routine antibiotics, steroids, seizure prophylaxis and NMB:</strong> The guideline does not recommend routine prophylactic antibiotics, routine steroids, routine seizure prophylaxis, routine post-ROSC antiarrhythmics or systematic NMB use; it defines a wake-up trial in myoclonus with a benign EEG. ${L02('6–7, 15, 19')}</li>
      <li><strong>Rehabilitation, unexplained arrest and organ donation:</strong> ICU diaries/early mobilisation, follow-up within 3 months that also includes co-survivors, genetic/cardiac MRI/Na⁺-channel testing in unexplained arrest, and DBD/DCD organ donation, none of which appear in the book, are included as mandatory topics. ${L02('3, 8–9')}</li>
    </ul>
  </div>

  <ul>
    <li><strong>Circulation.</strong> With persistent ST elevation or a high suspicion of occlusion, emergency CAG takes priority. The MAP target is >60–65 mmHg. ${L02('3–6')}</li>
    <li><strong>Intensive care and follow-up.</strong> Prevent fever in coma for 36–72 hours. In prognostication, evaluate favourable and unfavourable markers. Invite the patient and relatives for review within three months after discharge. ${L02('3, 7–9')}</li>
  </ul>
  ${sekil('yenilik', 'Reliable SpO₂ measurement with a finger probe', `Assess the reliability of the measurement before titrating oxygen. ${L02('3–4')}`)}
</section>

<section class="wrap blk ders-sec" id="lt02-tani">
  <h2>Emergency assessment after ROSC, diagnostic strategy and oxygen–ventilation</h2>
  <p class="intro">In post-cardiac arrest syndrome (PCAS), hypoxic–ischaemic brain injury (HIBI) and the systemic ischaemia–reperfusion response develop in four phases; as soon as ROSC is achieved, airway management, controlled oxygenation, maintenance of normocapnia and rapid identification of the underlying cardiac versus non-cardiac cause prevent secondary brain injury. ${L02('4–5, 10–11')}</p>

  <p>In the pathophysiology of PCAS, during the <em>no-flow</em> phase cerebral blood flow stops, ATP is rapidly depleted, Na⁺/K⁺ pumps fail and intracellular calcium accumulates; on reperfusion after ROSC, secondary neuronal and multi-organ injury develops through glutamate release, protease/phospholipase activation, an inflammatory cytokine storm and triggering of the coagulation cascade. ${L02('10')} ILCOR divides this process into four overlapping phases: ischaemic depolarisation, reperfusion repolarisation, dysregulation, and recovery/repair; PCAS severity increases as the no-flow and low-flow duration lengthens, HIBI is the most common cause of in-hospital death, and most late deaths are due to withdrawal of life-sustaining treatment (WLST) after multimodal assessment indicates a poor prognosis. ${L02('10')}</p>

  <ul>
    <li><strong>At the time of ROSC.</strong> Support the airway and ventilation. Confirm intubation with waveform capnography. Assess the circulation with ECG, vascular access and arterial pressure monitoring. ${L02('4–5')}</li>
    <li><strong>In the ICU.</strong> Prevent fever and hypotension. Guide treatment with echocardiography, EEG and clinical examination. ${L02('5–7')}</li>
  </ul>
  ${sekil('tani', 'Order of CAG and CT when investigating the cause of arrest', `Persistent ST elevation or a high suspicion of acute coronary occlusion is an indication for emergency CAG. Follow the branch that your chosen case takes. ${L02('4–5, 10')}`)}

  ${oneri(1, 'Diagnosis of the cause of arrest and screening for complications', 'ERC–ESICM Consensus · CT Data in the First 6 Hours After Arrival at Hospital', `<ul>
    <li><strong>ST elevation or high suspicion of coronary occlusion:</strong> If there is marked ST elevation on the ECG or other findings strongly suggest coronary occlusion (e.g. haemodynamic and/or electrical instability), give priority to emergency coronary angiography; if angiography does not show a culprit lesion, obtain head-to-pelvis CT (including CT pulmonary angiography [CTPA]). ${L02('3–4, 10')}</li>
    <li><strong>Non-cardiac findings or absence of STE:</strong> If there are findings suggesting a non-cardiac cause before arrest (headache, seizure/neurological deficit, dyspnoea/hypoxaemia in respiratory disease, abdominal pain), or if a comatose patient has no STE and no obvious cardiac sign, obtain a biphasic <strong>whole-body CT (head, neck, chest, abdomen, pelvis + CTPA)</strong> to detect both extracardiac causes such as PE/haemorrhage/dissection (~1/3 of adult OHCAs) and CPR-related rib injuries, pneumothorax or organ injuries (5–22%) (systematic early CT increased the diagnostic yield from 75% to 92% and shortened the time to diagnosis from 14 hours to 3 hours). ${L02('3–4, 10')}</li>
    <li><strong>Cardiac arrest centres (CAC):</strong> Transport of adult patients with non-traumatic OHCA to a cardiac arrest centre for care, according to local protocols and regional arrest networks, should be considered; healthcare networks should establish local protocols to set up and maintain a cardiac arrest network. ${L02('9')}</li>
  </ul>`)}

  ${oneri(2, 'Airway, oxygenation and ventilation targets after ROSC', 'ILCOR Strong / Weak Recommendations & Good Practice Statements', `<ul>
    <li><strong>Airway and intubation:</strong> Patients who remain comatose after ROSC or who need sedation/MV should be tracheally intubated by experienced operators with a high success rate, if this was not done during CPR, and the tube position should be confirmed continuously with <strong>waveform capnography</strong> (if no experienced person is available, SGA/basic techniques are continued until one arrives). ${L02('4, 10')} In drug-assisted intubation, critical airway principles (low-dose sedative + analgesic + fast-acting NMB, avoiding profound hypotension) are applied; in those who wake immediately and breathe normally after a short arrest, mask O₂ is given only if SpO₂ is &lt;94%. ${L02('4, 10')}</li>
    <li><strong>Oxygenation targets:</strong> Immediately after ROSC, give <strong>100% (maximum) FiO₂</strong> until a reliable SpO₂ or PaO₂ is measured; as soon as it can be measured, titrate FiO₂ to target <strong>SpO₂ 94–98%</strong> or <strong>PaO₂ 10–13 kPa (75–100 mmHg)</strong> (100% O₂: <em>prehospital strong/moderate, in-hospital strong/low</em>; target range: <em>good practice statement</em>; preventing hypoxaemia [PaO₂ &lt;8 kPa / 60 mmHg]: <em>strong/very low</em>; preventing hyperoxaemia: <em>weak/low</em>; note that pulse oximetry may overestimate SpO₂ in people with dark skin: <em>good practice statement</em>; low flow impairs signal quality). ${L02('3–4, 11')}</li>
    <li><strong>Ventilation targets:</strong> In mechanical ventilation, monitor arterial blood gases and ETCO₂; aim for <strong>normocapnia (PaCO₂ 4.7–6.0 kPa / ~35–45 mmHg)</strong>. ${L02('3–4, 11')} Because <strong>hypocapnia</strong> frequently develops in therapeutic or accidental hypothermia, check PaCO₂ often and use the temperature-corrected or uncorrected blood gas method consistently; in lung-protective ventilation, aim for a tidal volume of <strong>6–8 mL/kg ideal body weight</strong>. ${L02('3–4, 11')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-hemodinami">
  <h2>Coronary reperfusion, haemodynamics (Fig. 3), MCS and post-ROSC arrhythmias</h2>
  <p class="intro">After the COACT and TOMAHAWK trials, emergency CAG is deferred in OHCA patients without STE; the BOX trial supports a MAP target of &gt;60–65 mmHg instead of routinely high MAP, the priority of noradrenaline, and the rejection of routine steroids. ${L02('3, 6, 12–15')}</p>

  <ul>
    <li><strong>Gas exchange.</strong> The targets are SpO₂ 94–98%, PaO₂ 10–13 kPa and PaCO₂ 4.7–6.0 kPa. ${L02('4, 6')}</li>
    <li><strong>Perfusion.</strong> MAP >60–65 mmHg, urine output >0.5 mL/kg/h and the trend of lactate are monitored together. In arrhythmia, look for ischaemia and electrolyte disturbances. ${L02('6, 14–15')}</li>
  </ul>
  ${sekil('hemodinami', 'Tidal volume by ideal body weight', `The two lines show the 6 and 8 mL/kg limits. Read the volume range by changing the ideal weight of the example patient. ${L02('4, 6')}`)}

  ${oneri(3, 'Coronary reperfusion strategy', 'ILCOR Weak Recommendation (Low Certainty) & ERC–ESICM Consensus', `<ul>
    <li><strong>ROSC with ST elevation:</strong> In adult ROSC patients in whom a cardiac origin is suspected and who have persistent ST elevation on the ECG, emergency cardiac catheterisation laboratory assessment (and primary PCI if required) should be performed. ${L02('4')}</li>
    <li><strong>OHCA without ST elevation:</strong> If there is no ST elevation on the ECG, catheterisation assessment should be deferred unless the clinical picture (e.g. recurrent/refractory ischaemia or shock) clearly indicates a high likelihood of acute coronary occlusion (the COACT and TOMAHAWK RCTs showed that early routine CAG was not superior to a delayed strategy; ILCOR: if there is no STE, early or delayed CAG is reasonable, <em>weak recommendation, low certainty</em>). ${L02('3–4, 12')}</li>
  </ul>`)}

  ${oneri(4, 'Haemodynamic monitoring, vasopressors, steroids, potassium, MCS and arrhythmias', 'ERC–ESICM Recommendations · ILCOR Weak Recommendation & Good Practice Statements', `<ul>
    <li><strong>Monitoring and MAP target:</strong> An <strong>arterial line</strong> should be placed in all patients for continuous blood pressure monitoring, cardiac output monitoring should be considered in haemodynamically unstable patients, and <strong>echocardiography</strong> should be performed as soon as possible to identify the underlying pathology and myocardial dysfunction. ${L02('6, 14')} Aim for a <strong>MAP &gt;60–65 mmHg</strong>, avoiding hypotension (the BOX trial found no survival difference between high and low MAP; Fig. 3: falling lactate and urine output &gt;0.5 mL/kg/h). ${L02('3, 6, 14')}</li>
    <li><strong>Fluid, vasopressor and inotrope:</strong> If there is hypovolaemia, restore normovolaemia with carefully titrated crystalloid fluids (AKI occurs in 34–52%, CRRT was needed in 77/759 [10.1%] patients in a BOX substudy, and MAP &lt;70 mmHg was associated with a higher incidence of AKI); use <strong>noradrenaline</strong> as the first-line vasopressor (it can be given safely via a peripheral IV in a diluted form of 8–40 µg/mL if there is no central access; dopamine is not preferred because it increased 28-day mortality in the cardiogenic shock subgroup) and, in myocardial dysfunction, <strong>dobutamine</strong> when needed after MAP is corrected (in the NEUROPROTECT trial, high MAP + dobutamine did not increase myocardial injury, but did not reduce neurological injury either; the BOX trial also found no additional difference in arrhythmia between the different MAP targets). ${L02('6, 14–15')}</li>
    <li><strong>Steroids and electrolytes:</strong> <strong>Do not give steroids</strong> routinely after cardiac arrest (despite the improvement in the first two small IHCA trials, the third trial that gave steroids only after ROSC, an individual patient data meta-analysis of 869 patients and the 184-patient CORTICA trial found no difference in 30–90-day survival, EQ-5D-5L quality of life or haemodynamics, and a <em>weak recommendation against routine use of vasopressin + steroids, low–moderate certainty</em> was given). ${L02('6, 15')} To prevent ventricular arrhythmia, avoid hypokalaemia and hyperkalaemia; keep serum potassium within the range <strong>4.0–4.5 mmol/L</strong> (best practice based on observational data; IV insulin + glucose in acute hyperkalaemic arrest: <em>weak/very low</em>). ${L02('6, 15')}</li>
    <li><strong>Mechanical circulatory support (MCS):</strong> Routine early MCS is not recommended (no mortality difference in pooled data from 14 RCTs and an individual patient data meta-analysis of 9 RCTs, major bleeding ↑); IABP, LVAD or VA-ECMO may be considered only in selected patients with shock due to left ventricular failure that is refractory to fluids, inotropes and vasoactive agents (e.g. <strong>GCS ≥8 on arrival, STEMI and arrest duration &lt;10 min</strong>) or in ACS patients with recurrent VT/VF despite optimal treatment (against routine use: <em>weak/low</em>; may be considered in selected patients: <em>weak/low</em>; close monitoring of complications: <em>good practice statement</em>). ${L02('6, 15')}</li>
    <li><strong>Post-ROSC arrhythmias:</strong> If an arrhythmia develops immediately after ROSC, follow the ERC 2025 Adult ALS peri-arrest algorithm (<a href="#/dersler/literatur/01">Lesson 01</a>) and correct causes such as coronary occlusion or electrolyte disturbance; do not give routine antiarrhythmic prophylaxis to patients <strong>without</strong> post-ROSC arrhythmia. ${L02('6')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-sicaklik">
  <h2>Seizure control, temperature control (≤37.5 °C) and general intensive care</h2>
  <p class="intro">After the TTM2 trial, the 2025 guideline chooses the term <strong>temperature control</strong> instead of "targeted temperature management" and recommends active fever prevention at ≤37.5 °C for 36–72 hours in comatose patients; in myoclonus, if there is a benign EEG background, it asks for a wake-up trial instead of an early decision. ${L02('3, 7, 18–19')}</p>

  <ul>
    <li><strong>Fever prevention.</strong> In a comatose patient the target is ≤37.5 °C and the recommended duration is 36–72 hours. Do not actively warm a patient who is spontaneously at 32–36 °C after ROSC to reach normothermia. ${L02('7')}</li>
    <li><strong>Seizures and myoclonus.</strong> Monitor seizures with EEG. The first-choice agents in addition to sedatives are levetiracetam or sodium valproate. In myoclonus with a benign EEG background, perform a wake-up trial days later. ${L02('6–7')}</li>
  </ul>
  ${sekil('sicaklik', 'Surface temperature control and feedback', `The device adjusts heat exchange at the surface while continuously monitoring core temperature. ${L02('7, 18–19')}`)}

  ${oneri(5, 'Seizure and myoclonus control', 'ILCOR Update & ERC–ESICM Consensus', `<ul>
    <li><strong>EEG and first-line treatment:</strong> In patients with clinical convulsions, use <strong>EEG</strong> to identify electrographic seizures and to monitor the response to treatment. ${L02('6')} In the treatment of post-arrest seizures, use <strong>levetiracetam</strong> or <strong>sodium valproate</strong> as a first-line antiepileptic drug in addition to sedatives. ${L02('7')} Treat clinical and EEG seizures (<em>good practice statement</em>); also treat rhythmic/periodic EEG patterns on the ictal–interictal continuum (<em>weak/low</em>). ${L02('16')}</li>
    <li><strong>No prophylaxis and the wake-up trial:</strong> Do <strong>not give routine seizure prophylaxis</strong> to post-cardiac arrest patients (<em>weak recommendation, very low certainty</em>). ${L02('7')} In patients who have myoclonus but a <strong>benign EEG background</strong> (continuous/reactive normal voltage), perform a <strong>wake-up trial</strong> days after the arrest. ${L02('3, 7')}</li>
  </ul>`)}

  ${oneri(6, 'Temperature control and neuroprotective drugs', 'ILCOR Weak/Strong Recommendations & Good Practice Statements', `<ul>
    <li><strong>Active fever prevention (≤37.5 °C):</strong> In patients who remain comatose after ROSC, active prevention of fever with a target of <strong>≤37.5 °C</strong> is recommended (<em>weak recommendation, low certainty</em>); fever prevention should be continued for <strong>36–72 hours</strong> (<em>good practice statement</em>; the STEPCARE trial is ongoing). ${L02('7, 18')}</li>
    <li><strong>Mild hypothermia, cold fluid and devices:</strong> Comatose patients with mild hypothermia (32–36 °C) after ROSC <strong>should not be actively warmed</strong> to achieve normothermia (<em>good practice statement</em>). Routine use of an infusion of a large volume of <strong>cold IV fluid</strong> immediately after prehospital ROSC is not recommended (<em>strong recommendation, moderate certainty</em>). For temperature control, surface or endovascular methods (<em>weak/low</em>) and a <strong>feedback-controlled</strong> device with continuous temperature monitoring (<em>good practice statement</em>) are recommended. ${L02('7, 18')}</li>
    <li><strong>Neuroprotective drugs:</strong> In comatose arrest survivors, there is insufficient evidence to recommend a specific neuroprotective drug (44 RCTs, n=5640, including thiopental, xenon, erythropoietin and magnesium) (<em>weak recommendation, low–very low certainty</em>). ${L02('7, 19')}</li>
  </ul>`)}

  ${oneri(7, 'General intensive care management', 'ILCOR Weak Recommendations & ERC–ESICM Standards', `<ul>
    <li><strong>Antibiotics, sedation and NMB:</strong> Do not use routine <strong>prophylactic antibiotics</strong> after ROSC (<em>weak recommendation, low certainty</em>); however, keep a low threshold for starting antibiotics if pneumonia is suspected. ${L02('7, 19')} In mechanically ventilated patients, use <strong>short-acting sedatives</strong> (with RASS monitoring) and <strong>daily sedation interruption</strong> so as not to confound neurological assessment. <strong>Systematic NMB use is not recommended</strong> in a comatose patient; it may be considered only in critical hypoxaemia/ARDS or to reduce artefact in SSEP recording. ${L02('3, 7, 19')}</li>
    <li><strong>Nutrition, ulcer, coagulation and glucose:</strong> Nurse patients <strong>head-up at 30°</strong>; start gastric (trophic) feeding at a low rate and increase as tolerated; give <strong>stress ulcer prophylaxis</strong>, particularly to those with coagulopathy, because of the high risk of upper GI ulcer and the use of anticoagulants/antiplatelets; individualise anticoagulation and apply the standard ICU <strong>glucose management</strong> protocol unchanged (<em>weak recommendation, moderate certainty</em>). ${L02('7, 20')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-prognoz">
  <h2>Multimodal neurological prognostication algorithm (Fig. 4–5)</h2>
  <p class="intro">No single test is 100% certain; in a comatose patient with a GCS motor score &lt;6 (M ≤5) at ≥72 hours, the 2025 algorithm (Fig. 5) first excludes sedation and metabolic confounders and then weighs both ≥2 unfavourable markers and 4 favourable recovery markers together. ${L02('7–9, 29–30')}</p>

  <ul>
    <li><strong>Unfavourable markers.</strong> The following are evaluated: bilateral absence of pupillary and corneal reflexes at ≥72 hours, bilateral absence of N20 responses at ≥24 hours, EEG suppression or burst-suppression at &gt;24 hours, NSE >60 µg/L at 48 or 72 hours, status myoclonus in the first 72 hours, or diffuse anoxic injury on imaging. ${L02('9')}</li>
    <li><strong>Favourable markers.</strong> Any of the following supports a good outcome: GCS-M 4–5, a continuous normal-voltage EEG or NSE ≤17 µg/L within the first 72 hours, or no diffusion changes on MRI on days 2–7. ${L02('9')}</li>
  </ul>
  ${sekil('prognoz', 'How is neurological outcome predicted in coma?', `Use the decision tree ≥72 hours after ROSC if confounders have been excluded and the patient’s GCS motor score is ≤5. ${L02('8–9, 29–30')}`)}

  ${oneri(8, 'Multimodal examination, neurophysiology, biomarkers and imaging', 'ILCOR Strong / Weak Recommendations & ERC–ESICM Figure 5 Criteria', `<ul>
    <li><strong>Clinical examination and exclusion of confounders:</strong> Perform a neurological examination every day; before assessment, exclude the effects of sedatives, opioids and NMB (wait for <strong>≥5 elimination half-lives</strong> of the drug with the longest half-life; even with propofol, ≥24 hours in most cases and longer in organ failure; if necessary, consider an antidote, paying attention to the seizure risk with flumazenil; in addition, hypothermia, shock, hypoglycaemia and sepsis must be excluded). ${L02('7, 9, 30')} Because no single test is specific enough to exclude a false positive, prognostication is always multimodal (<em>strong/very low</em>). ${L02('7, 22')} In a patient who is not awake at ≥72 hours (<strong>GCS-M &lt;6</strong>), bilateral absence of the <strong>pupillary light reflex (PLR)</strong> (with a pupillometer if possible), bilateral absence of the <strong>corneal reflex</strong>, and myoclonus at ≤96 h / particularly <strong>status myoclonus</strong> at ≤72 h (continuous and generalised for ≥30 min) are recorded; the level for PLR, corneal reflex, myoclonus and EEG recording in myoclonus is <em>weak/very low</em>. ${L02('7–9, 22')}</li>
    <li><strong>Neurophysiology (EEG and SSEP):</strong> Obtain an EEG (routine or continuous) from day 1 after ROSC (for seizures and prognostication). A <strong>highly malignant EEG</strong> according to ACNS terminology at <strong>&gt;24 hours</strong> (suppressed background ± periodic discharges or burst-suppression; high specificity in 845 patients in TTM2) and <strong>bilateral absence of the N20 SSEP wave at ≥24 hours</strong> (Fig. 7: with median nerve stimulation, Erb/EP and cervical N13 and cervicomedullary P14/N18 are preserved while the contralateral cortical N20/P25 response is bilaterally abolished; consider NMB to remove muscle artefact and improve readability) are markers of poor prognosis; use the ACNS classification instead of the term 'status epilepticus'. In a patient without sedation, the level for suppression/burst-suppression and absence of N20 at 24 hours is <em>weak/very low</em>; absence of EEG reactivity is not used alone (<em>weak/very low</em>). ${L02('7–9, 23, 25–26, 30')}</li>
    <li><strong>Biomarkers (NSE versus those not recommended):</strong> To predict poor prognosis, measure <strong>serial NSE at 24, 48 and 72 hours</strong>: an <strong>NSE &gt;60 µg/L</strong> at 48 and/or 72 hours (and a rising trend from 24→48/72 hours) indicates poor prognosis with 94–100% specificity (ILCOR: NSE within 72 hours, together with other tests, <em>weak/very low</em>) (in a TTM substudy, thresholds of 48 µg/L at 48 h and 38 µg/L at 72 h were found with a 2% false-positive rate; in a 660-patient validation study, NSE &gt;60 µg/L gave 100% specificity in patients with M≤3). ${L02('8–9, 25–27')} Because erythrocytes contain NSE, and the half-life of free haemoglobin (~2–4 hours) is much shorter than the 30-hour half-life of NSE, free haemoglobin/haemolysis must be measured and haemolysed samples excluded; in addition, because of differences in analysis methods, thresholds should be determined together with the local laboratory. ${L02('9, 26–27')} In contrast, because there are no consistent clinical thresholds and research-based kits are used, <strong>S100B</strong> (<em>weak/low</em>), <strong>GFAP, serum tau protein and neurofilament light chain (NfL) are not recommended</strong> (<em>weak/very low</em>). ${L02('8, 25')}</li>
    <li><strong>Brain imaging:</strong> Diffuse cerebral oedema / reduced grey–white matter ratio (GWR) on brain CT (at any time) or <strong>extensive diffusion restriction after day 2</strong> on MRI, assessed by an experienced specialist (or by telemedicine if none is available), indicates poor prognosis (ILCOR: reduced GM/WM ratio on CT within 72 hours or extensive diffusion restriction on MRI on days 2–7, together with other markers, <em>weak/very low</em>); if the patient remains comatose at ≥72–96 h and the first CT is normal, <strong>repeat the brain CT</strong>. ${L02('8–9, 28')}</li>
    <li><strong>Multimodal decision rule (Fig. 5):</strong> If a patient with GCS-M ≤5 at ≥72 h after confounders are excluded has <strong>≥2 of the 6 unfavourable markers</strong> (absent PLR + corneal reflex at ≥72 h, absent N20 SSEP at ≥24 h, malignant EEG at &gt;24 h, NSE &gt;60 µg/L at 48/72 h, status myoclonus at ≤72 h, diffuse anoxic injury on CT or on MRI performed at &gt;2 d), a poor neurological outcome is very likely; even if they were recorded early, the decision is made at ≥72 hours. ${L02('8–9')} If the unfavourable criteria are not met, <strong>any one of the 4 favourable markers</strong> (<strong>GCS-M 4–5</strong> in the first 4 days, <strong>continuous normal-voltage EEG</strong> at ≤72 h, <strong>NSE ≤17 µg/L</strong> at ≤72 h, or <strong>no diffusion changes on MRI</strong> on days 2–7) supports a good prognosis; if there is none, the result is regarded as <strong>uncertain</strong> and the patient is observed and reassessed (if favourable and unfavourable findings conflict, the recovery rate is 11–32%). ${L02('9, 29')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-uzun">
  <h2>WLST, long-term rehabilitation, unexplained arrest and organ donation</h2>
  <p class="intro">Neurological prognostic assessment is kept separate from the discussion of withdrawal of life-sustaining treatment (WLST); patients who are discharged and their relatives should be screened within 3 months for physical, cognitive and psychosocial problems. ${L02('8–9')}</p>

  <ul>
    <li><strong>Recovery and follow-up.</strong> Assess function before discharge. Screen the patient and relatives within three months for physical, cognitive and emotional problems. ${L02('8–9, 37')}</li>
    <li><strong>Unexplained arrest.</strong> Make use of toxicology, genetic testing, device records, ECG, cardiac MRI and provocation tests. Long-term follow-up for arrhythmia recurrence is recommended. ${L02('9')}</li>
  </ul>
  ${sekil('uzun', 'At what stage is organ donation considered?', `In coma after ROSC, confounders are excluded. The decision to withdraw life-sustaining treatment (WLST) is independent of the assessment for organ donation. ${L02('8–9, 34')}`)}

  ${oneri(9, 'WLST, rehabilitation, unexplained arrest and organ donation', 'ERC–ESICM Recommendations', `<ul>
    <li><strong>Withdrawal of life-sustaining treatment (WLST):</strong> <strong>Discuss WLST decisions separately</strong> from the neurological prognostic assessment; in these decisions, take into account, besides brain injury, age, comorbidities, overall organ function and the patient's preferences. Allow enough time in communication with the family and team about the level of treatment; once a WLST decision is made, follow a structured approach to move from curative care to end-of-life palliative care and consider organ donation. ${L02('8')}</li>
    <li><strong>In-hospital and 3-month rehabilitation/follow-up:</strong> In hospital, apply <strong>early mobilisation, delirium management and ICU diaries</strong> (delirium occurs in up to 92% of survivors; in TTM2, one third of survivors reported low physical activity; screening is supported with scales such as HADS and FSS); give written information to the patient and co-survivors (carers); before discharge, screen physical and non-physical function and refer to rehabilitation and, if indicated, cardiac rehabilitation. ${L02('3, 8, 35, 38')} Within <strong>3 months</strong> of discharge, arrange structured follow-up that includes <strong>both the patient and the co-survivor relative</strong> for cognitive, physical and emotional problems (anxiety/depression), fatigue and effects on life roles, and refer to a specialist if needed. ${L02('3, 9')}</li>
    <li><strong>Work-up of unexplained cardiac arrest (2025 New):</strong> In patients with unexplained arrest, collect blood for toxicology and <strong>genetic tests</strong>, review data from implanted or wearable devices, repeat the 12-lead ECG, monitor continuously and perform <strong>cardiac MRI</strong>, a <strong>sodium channel blocker provocation test</strong> and an <strong>exercise test</strong>; if an inherited diagnosis is made, targeted genetic screening is offered to the family, and long-term follow-up is recommended because of the high rate of arrhythmia recurrence. ${L02('3, 9')}</li>
    <li><strong>Organ donation:</strong> We recommend that <strong>all patients</strong> whose circulation returns after CPR and who then progress to death be assessed for organ donation; while awakening from coma typically occurs within the first 3–4 days after ROSC, brain death develops, mostly in the first 3–4 days, in 5–10% of those who die in hospital after conventional CPR and in about 25% of those who die after ECPR. ${L02('9, 29')} In ventilator-supported patients who are not expected to recover from brain injury, if neurological criteria for death are not met, donation after circulatory death (<strong>DCD</strong>) should be considered after an end-of-life care/WLST decision; survival of transplanted kidneys, livers, hearts and lungs is similar to that from donors with other causes, the process must comply with local law and ethical rules, and arrest registries should report donation. ${L02('3, 9, 34')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on the ERC–ESICM 2025 Post-Resuscitation Care guideline recommendations on early diagnosis/CAG, haemodynamics/temperature, neurological prognostication (Fig. 5) and long-term follow-up/organ donation.</p>
  <div data-viz="mtf" data-q="lt02-1"></div>
  <div data-viz="mtf" data-q="lt02-2"></div>
  <div data-viz="mtf" data-q="lt02-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt02-p2">
  <h2>Part II · SOE 3 · ICU management and 72-hour prognosis in a comatose patient after ROSC</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A 59-year-old comatose patient who had a witnessed out-of-hospital cardiac arrest and achieved ROSC after 22 minutes of CPR has no ST elevation on the ECG, and haemodynamics are stabilised with moderate-dose noradrenaline. 48 hours after ICU admission, body temperature rises to 37.9 °C and intermittent myoclonic jerks develop; at 72 hours the GCS motor response is M3, and all sedatives were stopped 30 hours earlier. According to the ERC–ESICM 2025 guideline, describe your initial diagnostic imaging, your MAP/temperature/seizure targets and your approach to multimodal neuroprognostication at 72 hours.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Emergency diagnosis and timing of CAG:</strong> First obtain a 12-lead ECG, insert an arterial line and perform echocardiography; if there is no ST elevation and no high suspicion of acute coronary occlusion (COACT/TOMAHAWK data), emergency CAG is deferred and an urgent biphasic <strong>whole-body CT (+CTPA)</strong> is obtained to detect pulmonary embolism, intracranial haemorrhage or CPR trauma. ${L02('3–4, 10, 12')}</li>
    <li><strong>Oxygenation, ventilation and haemodynamic targets:</strong> The targets are SpO₂ <strong>94–98%</strong> (PaO₂ 10–13 kPa), PaCO₂ <strong>4.7–6.0 kPa</strong> and a protective tidal volume of <strong>6–8 mL/kg</strong> IBW; with an arterial cannula and first-line <strong>noradrenaline</strong>, <strong>MAP &gt;60–65 mmHg</strong> is maintained, potassium is kept at 4.0–4.5 mmol/L and routine steroids are not given. ${L02('4, 6, 14–15')}</li>
    <li><strong>Temperature control and management of myoclonus:</strong> As a fever of 37.9 °C has been detected, fever prevention at <strong>≤37.5 °C</strong> is continued for the first 36–72 hours with feedback-controlled surface/endovascular cooling; in myoclonus, an <strong>EEG</strong> is obtained for epileptiform activity and background rhythm (in a seizure, levetiracetam/valproate + a sedative is added; if there is a benign continuous/reactive EEG, a wake-up trial is performed days later without making an early poor-outcome decision). ${L02('3, 6–7, 18')}</li>
    <li><strong>Multimodal prognostication at 72 hours (Fig. 5):</strong> Once sedation (≥5 half-lives) and metabolic confounders are excluded, the following 6 markers are evaluated using the GCS-M &lt;6 criterion: bilateral absence of both PLR and corneal reflexes at ≥72 h, bilateral absence of N20 SSEP responses at ≥24 h (under NMB), highly malignant EEG at &gt;24 h, NSE &gt;60 µg/L at 48/72 h (haemolysis excluded, serial rise), status myoclonus at ≤72 h, or anoxia on CT/MRI (&gt;2 d); <strong>≥2 of these</strong> indicate a poor outcome; if not met, <strong>4 favourable markers</strong> (GCS-M 4–5, continuous normal EEG, NSE ≤17 µg/L, absence of diffusion restriction on MRI on days 2–7) are sought, and if they conflict or are absent the patient is observed and reassessed. ${L02('8–9, 29–30')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the 2025 prognostication decision tree in Figure 5, with entry at ≥72 hours GCS-M &lt;6 (≥2 unfavourable markers ↔ 4 favourable markers ↔ uncertain outcome). ${L02('9')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following: (1) Why is serial NSE measurement recommended instead of new biomarkers such as NfL, GFAP, S100B or serum tau? ${L02('8, 25–27')} (2) If the decision for withdrawal of treatment (WLST) is finalised, when and how is the DBD or DCD organ donation process started? ${L02('8–9')} (3) If angiography is normal in a young survivor, which further diagnostic tests are requested? ${L02('9')}</div>
</section>

<section class="wrap blk ders-sec" id="lt02-ozet">
  <h2>Summary · Recommendations to remember</h2>
  <ul class="ozet">
    <li><strong>Without STE, whole-body CT and delayed CAG:</strong> Emergency CAG for STE+ or instability; in a comatose OHCA patient without STE, emergency CAG is deferred and head-to-pelvis CT + CTPA is obtained first. ${L02('3–4, 10, 12')}</li>
    <li><strong>Gas and haemodynamics (Fig. 3):</strong> SpO₂ <strong>94–98%</strong> (warning of overestimation in dark skin), normocapnia 4.7–6.0 kPa (warning of hypocapnia in hypothermia), TV 6–8 mL/kg IBW and <strong>MAP &gt;60–65 mmHg</strong> with noradrenaline; routine steroids and routine MCS are not recommended. ${L02('4, 6, 14–15')}</li>
    <li><strong>Temperature and seizures:</strong> In comatose patients, fever is prevented at <strong>≤37.5 °C</strong> for 36–72 hours, patients with mild hypothermia are not actively rewarmed, and routine prehospital cold IV fluid is not recommended; levetiracetam/valproate is used for seizures, and a wake-up trial is performed in myoclonus with a benign EEG. ${L02('3, 7, 18')}</li>
    <li><strong>Prognostication (Fig. 5):</strong> After confounders (≥5 half-lives) are excluded, in patients with <strong>GCS-M &lt;6</strong> at ≥72 hours, ≥2 unfavourable markers support a poor outcome and any one of the 4 favourable markers supports a good outcome; NfL/GFAP/S100B are not recommended and haemolysis is excluded for NSE. ${L02('8–9, 25–30')}</li>
    <li><strong>Follow-up, unexplained arrest and donation:</strong> Screen both the patient and their relative (co-survivor) ≤3 months after discharge. Investigate unexplained arrest with genetic testing, cardiac MRI and Na⁺-channel testing. Assess every patient who dies after ROSC for organ donation (DBD/DCD). ${L02('8–9')}</li>
  </ul>
  <div data-viz="tamam" data-modul="literatur" data-bolum="02"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/literatur/01">← ERC 2025: adult advanced life support</a>
    <a href="#/dersler/literatur/03">Next: Surviving Sepsis Campaign: sepsis and septic shock →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Current literature', onermeler };
  }

  VERI.sorular['lt02-1'] = soru(
    1,
    'Which of the following are true regarding the recommendations of the ERC–ESICM 2025 Post-Resuscitation Care guideline on early diagnosis, haemodynamics and temperature control?',
    'L02 · ERC–ESICM 2025 · Diagnosis, MAP and temperature',
    [
      {
        t: 'In comatose OHCA patients with no ST elevation on the ECG and no high suspicion of acute coronary occlusion, emergency coronary angiography should be deferred and whole-body CT (including CTPA) should be considered beforehand.',
        d: true,
        n: 'True. After the COACT/TOMAHAWK trials, angiography is deferred in patients without STE and without a clear suspicion of occlusion, and whole-body CT takes priority for extracardiac causes [[L02 s. 3–4, 10, 12]].'
      },
      {
        t: 'After ROSC, rapid high-volume cold intravenous fluid infusion should be given routinely in the prehospital setting to improve neurological outcome.',
        d: false,
        n: 'False. ERC–ESICM 2025 and ILCOR gave a strong recommendation (moderate certainty) against routine cooling with a large volume of cold IV fluid immediately after prehospital ROSC [[L02 s. 7, 18]].'
      },
      {
        t: 'In patients who remain comatose after cardiac arrest, active fever prevention should be applied to keep body temperature ≤37.5 °C for 36–72 hours.',
        d: true,
        n: 'True. The 2025 guideline recommends active fever prevention at ≤37.5 °C (36–72 hours), and patients who are spontaneously mildly hypothermic are not actively warmed [[L02 s. 3, 7, 18]].'
      },
      {
        t: 'In every patient who develops shock after cardiac arrest, routine high-dose steroids and early temporary mechanical circulatory support (MCS) markedly reduce mortality.',
        d: false,
        n: 'False. Routine steroids (after CORTICA) and routine early MCS are not recommended; MCS is considered only in selected patients with refractory shock, for example those with GCS ≥8 on arrival, STEMI and an arrest lasting <10 min [[L02 s. 6, 15]].'
      },
      {
        t: 'In post-ROSC haemodynamic management, a mean arterial pressure (MAP) target of >60–65 mmHg under continuous monitoring with an arterial line is recommended.',
        d: true,
        n: 'True. The 2025 guideline states the MAP target as >60–65 mmHg in Figure 3 and Table 1 [[L02 s. 3, 6, 14]].'
      }
    ]
  );

  VERI.sorular['lt02-2'] = soru(
    2,
    'Which of the following are true regarding the recommendations of the ERC–ESICM 2025 guideline on seizure management, intensive care and multimodal neuroprognostication?',
    'L02 · ERC–ESICM 2025 · Seizures, ICU and prognosis',
    [
      {
        t: 'The entry threshold for the 2025 prognostication algorithm (Fig. 5) was set as not being awake and not obeying commands (GCS-M <6) at ≥72 hours after ROSC, instead of GCS-M ≤3 in 2021.',
        d: true,
        n: 'True. The GCS-M <6 threshold was updated in 2025 so that both poor and good outcome markers can be assessed [[L02 s. 7–9, 30]].'
      },
      {
        t: 'Because serum NfL, GFAP, S100B and tau levels currently have clinically validated definitive thresholds, they should be used in routine neuroprognostication instead of NSE.',
        d: false,
        n: 'False. The guideline does not recommend S100B, GFAP, tau and NfL because of the lack of consistent thresholds and the use of research kits; it recommends only serial NSE measurement (>60 µg/L at 48/72 h poor, ≤17 µg/L good) [[L02 s. 8–9, 25–27]].'
      },
      {
        t: 'In patients who have myoclonus but whose EEG background is continuous and reactive (benign), a wake-up trial should be performed days after the arrest without making an early poor-prognosis decision.',
        d: true,
        n: 'True. Table 1 and the text clearly emphasise a wake-up trial days later in patients with myoclonus and a benign EEG background [[L02 s. 3, 7]].'
      },
      {
        t: 'A GCS motor score of 4 or 5, a continuous normal-voltage EEG background at ≤72 hours, NSE ≤17 µg/L at ≤72 hours and the absence of diffusion restriction on MRI on days 2–7 are markers of good neurological recovery.',
        d: true,
        n: 'True. In Figure 5, the presence of any one of these four favourable markers supports the likelihood of a good neurological outcome [[L02 s. 9, 29]].'
      },
      {
        t: 'In comatose post-cardiac arrest patients, at least 7 days of routine prophylactic antibiotics and a routine neuromuscular blocker infusion should be given to prevent ventilator-associated pneumonia.',
        d: false,
        n: 'False. Neither routine prophylactic antibiotics (weak/low) nor systematic NMB use is recommended; NMB is considered only in severe ARDS or in SSEP recording [[L02 s. 3, 7, 19]].'
      }
    ]
  );

  VERI.sorular['lt02-3'] = soru(
    3,
    'Which of the following are true regarding the recommendations of the ERC–ESICM 2025 guideline on WLST, rehabilitation, unexplained arrest and organ donation?',
    'L02 · ERC–ESICM 2025 · WLST, follow-up and donation',
    [
      {
        t: 'The decision for withdrawal of life-sustaining treatment (WLST) should be based solely on the neurological prognostic score, and the prognostic assessment should be settled with the family at the same time.',
        d: false,
        n: 'False. The guideline recommends that WLST discussions be kept separate from the neurological prognostic assessment and that age, comorbidity, organ function and patient preferences also be taken into account [[L02 s. 8]].'
      },
      {
        t: 'In the structured follow-up within 3 months after discharge, both patients and their relatives (co-survivors) should be asked about emotional problems and how their roles in daily life have been affected.',
        d: true,
        n: 'True. The 2025 guideline recommends inviting co-survivors to the follow-up at ≤3 months and asking about emotional/role effects; the emphasis on co-survivors has been strengthened compared with 2021 [[L02 s. 3, 9]].'
      },
      {
        t: 'In patients with cardiac arrest of unexplained cause, a comprehensive work-up including toxicology and genetic blood samples, cardiac MRI, a sodium channel blocker test and an exercise test, together with long-term follow-up, is recommended.',
        d: true,
        n: 'True. This recommendation was added in 2025 because of the high risk of recurrent arrhythmia and the need to screen relatives for inherited conditions [[L02 s. 3, 9]].'
      },
      {
        t: 'All patients whose circulation returns after CPR and who then progress towards death should be assessed for organ donation, including donation after circulatory death (DCD) following WLST, even if brain death has not occurred.',
        d: true,
        n: 'True. Assess all patients for donation after brain death (DBD) or, following a WLST decision, for donation after circulatory death (DCD). Document the assessment [[L02 s. 9]].'
      },
      {
        t: 'If the first brain CT taken at 24 hours after ROSC in a comatose patient is normal, no new CT or MRI is needed even if the patient is still comatose at ≥72–96 hours.',
        d: false,
        n: 'False. If the patient is still unconscious at 72–96 hours and the first brain CT shows no signs of HIBI, repeating the brain CT is explicitly recommended [[L02 s. 8]].'
      }
    ]
  );
})();
