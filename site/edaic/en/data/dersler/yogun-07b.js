VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb07b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sak', 'SAH and rebleeding'],
    ['hidro', 'Acute hydrocephalus'],
    ['kalp', 'Neurogenic cardiac and pulmonary complications'],
    ['gsi', 'Delayed cerebral ischaemia'],
    ['na', 'Hyponatraemia'],
    ['inme', 'Ischaemic stroke'],
    ['isk', 'Intracerebral haemorrhage'],
    ['status', 'Status epilepticus'],
    ['gbs', 'Guillain–Barré'],
    ['mg', 'Myasthenic crisis'],
    ['ssse', 'Meningitis and encephalitis'],
    ['postop', 'After craniotomy'],
    ['bo', 'Brain death'],
    ['etik', 'Ethics and the donation pathway'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/yogun/07b'] = {
    grup: 'dersler',
    eyebrow: 'Intensive care · Chapter 7 · Lesson 07b · Miller supplement',
    baslik: 'SAH/vasospasm, ICH, status epilepticus, GBS and myasthenic crisis, CNS infections and diagnostic and ethical principles in brain death',
    lede: `The common question in neurological emergencies is this: when does each complication occur, and at what threshold do you intervene? The lesson follows this order, from subarachnoid haemorrhage to brain death. ${K8('1123–1131')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb07b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb07b-sak">
  <h2>Subarachnoid haemorrhage: prevent rebleeding first</h2>
  <p class="intro">Subarachnoid haemorrhage (SAH) brings a different danger every day. The danger of the first 24 hours is rebleeding; it raises mortality by up to 70%. ${K8(1123)}</p>
  ${sekil('zaman', 'SAH timeline: what do we expect on which day?', `The heights of the curves indicate relative risk qualitatively; days and percentages are from the book. ${K8('1123–1124')}`)}
  <p>80–90% of strokes are ischaemic and 10–20% are haemorrhagic. Haemorrhagic stroke has the longest intensive care stay and the highest morbidity and mortality. SAH accounts for less than 5% of all strokes and most cases are aneurysmal. ${K8(1123)}</p>
  ${tablo(['Aneurysmal SAH', 'Information'], [
    ['Annual incidence (per 100,000 people)', `China 2; Central and South America 4.2; USA 8–15; Finland and Japan 19–23 ${K8(1123)}`],
    ['Who?', `1.24 times as common in women; higher in Black and Hispanic people than in White people. Most are aged 40–60, mean 55 ${K8(1123)}`],
    ['Risk factors', `Smoking, hypertension, heavy alcohol use, sympathomimetic agents, family history of SAH, previous SAH ${K8(1123)}`],
    ['Death', `10–15% before reaching hospital; 25% in the first 48 hours. The main cause is the first bleed, then rebleeding. Case fatality is falling from 50% to 33% ${K8(1123)}`]
  ])}
  <p>The two strongest determinants of outcome are the neurological state and the amount of blood. High grades on the Hunt–Hess and World Federation of Neurosurgical Societies (WFNS) scales are associated with a poor outcome; the scales and Fisher tables are in <a href="#/dersler/yogun/07a">Lesson 07a</a>. ${K8(1123)}</p>
  <p><strong>Early brain injury</strong> develops in the first 72 hours: transient global ischaemia, raised intracranial pressure (ICP) and the toxicity of blood. Changes in cerebral blood flow and the microcirculation, oedema and the sympathetic response can lead to neurological and systemic complications. Blood pressure and oxygenation are critical in this period; the patient is managed in neurointensive care, ideally in a centre that treats many SAH patients. ${K8(1123)}</p>
  <h3>Securing the aneurysm</h3>
  ${sekil('anevrizma', 'How do the clip and the coil close the aneurysm?', K8(1123))}
  <ul>
    <li><strong>Rebleeding risk:</strong> 4–15% in the first 24 hours; 1–2% per day over the next 2–4 weeks; 2–4% per year after the first 6 months. ${K8(1123)}</li>
    <li><strong>Timing:</strong> a ruptured aneurysm is secured as early as possible, ideally within the first 24 hours. Whichever method is chosen, there must be no delay. ${K8(1123)}</li>
    <li><strong>Method:</strong> if location, size and morphology are suitable, the first choice is endovascular coiling. Some aneurysms are better suited to clipping. ${K8(1123)}</li>
    <li><strong>If delay is unavoidable:</strong> K8 recommends treatment with aminocaproic acid or tranexamic acid for less than 72 hours. ${K8(1123)}</li>
    <li><strong>Until secured:</strong> Box 84.3 recommends keeping the systolic pressure below 140 mmHg; seizure prophylaxis may be considered. ${K8('1123–1124')}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book recommends short-term antifibrinolytic therapy if securing the aneurysm is delayed; the 2023 AHA/ASA guideline does not recommend routine use because it does not improve functional outcome. ${K8(1123)}</div>
  <p>Anaesthetic management: <a href="#/dersler/klinik/08b">intracranial aneurysm</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-hidro">
  <h2>Acute hydrocephalus: the CSF pathway is blocked or absorption is impaired</h2>
  <p class="intro">After SAH, acute hydrocephalus develops in 25–30% of patients. Urgent ventriculostomy can be life-saving. ${K8(1123)}</p>
  ${sekil('hidro', 'Where does blood obstruct CSF flow?', `Schematic. ${K8(1123)}`)}
  <ul>
    <li><strong>Clinical picture:</strong> deterioration progressing to stupor and coma; more insidiously, gaze palsy, pupillary abnormality and cognitive slowing. ${K8(1123)}</li>
    <li><strong>Diagnosis:</strong> ventricular enlargement on CT prompts early drainage. ${K8(1123)}</li>
    <li><strong>When is the drain removed?</strong> When the need for external drainage has ended and ICP is stable. ${K8(1123)}</li>
    <li><strong>Late phase:</strong> in some patients hydrocephalus appears after 3–21 days. 20% of patients need a ventriculoperitoneal shunt for chronic hydrocephalus. ${K8(1123)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-kalp">
  <h2>Sympathetic storm: stunned myocardium and pulmonary oedema</h2>
  <p class="intro">In SAH cardiac and pulmonary function can deteriorate even without coronary disease. Increased catecholamines and sympathetic tone are held responsible. ${K8(1123)}</p>
  ${sekil('kalp', 'ECG in SAH: what is the next step for each finding?', `The waveforms are schematic. ${K8('1123–1124')}`)}
  <ul>
    <li><strong>ECG:</strong> sinus tachycardia, peaked or inverted T waves, QT prolongation, ST depression or elevation. They are common and transient, but do not appear to predict outcome. ${K8(1123)}</li>
    <li><strong>Troponin:</strong> raised in about 30% of patients. It is associated with more bleeding, haemodynamic fluctuation and a poor outcome; in a patient with atherosclerosis it can indicate true ischaemia. ${K8(1124)}</li>
    <li><strong>Neurogenic stunned myocardium:</strong> an abnormal echocardiogram is reported in as many as 8% of patients. In a poor-grade patient it can cause sudden hypoxaemia and cardiogenic shock, and pulmonary oedema may accompany it. Contractility can fall markedly, but the picture is reversible. ${K8(1123)}</li>
    <li><strong>Appearance:</strong> resembles <a href="#/dersler/klinik/35b">takotsubo</a>. In some adrenoceptor genotypes, catecholamine sensitivity is increased. The risk of cardiac injury and dysfunction is 3–4.8 times higher. ${K8('1123–1124')}</li>
    <li><strong>Lung:</strong> serious dysfunction, including ARDS, develops in about 17%; it is associated with a poor neurological outcome. In neurogenic pulmonary oedema vascular permeability is increased; infection is also common in ventilated patients. ${K8(1124)}</li>
  </ul>
  <h3>Cardiovascular strategy</h3>
  <p>Heart failure limits the treatment of both delayed ischaemia and raised ICP. Recommendations from Box 84.3 in the book: ${K8(1124)}</p>
  ${tablo(['Situation', 'What to do'], [
    ['Every patient', `Systolic blood pressure &lt;140 mmHg until the aneurysm is secured; euvolaemia (no place for prophylactic hypervolaemia); nimodipine ${K8(1124)}`],
    ['Aneurysm secured', `Reset the blood pressure and cardiac output targets ${K8(1124)}`],
    ['Prolonged QTc or ST-segment changes', `Check troponin; if raised, echocardiography ${K8(1124)}`],
    ['Haemodynamic instability or suspected heart failure', `Echocardiography; cardiac output monitoring; choose the vasopressor according to cardiac output and blood pressure ${K8(1124)}`],
    ['Aneurysm in an unstable patient', `Consider securing it by the most practical method ${K8(1124)}`],
    ['Isolated wall motion abnormality + rising troponin', `Coronary catheterisation only here; if possible, coil the aneurysm first ${K8(1124)}`],
    ['Delayed cerebral ischaemia', `Box 84.3: euvolaemia or mild hypervolaemia; main text: euvolaemia, vasopressor, cardiac output monitoring; titrate to the perfusion target ${K8(1124)}`],
    ['Transfusion', `In Box 84.3 the haematocrit target is &gt;25% ${K8(1124)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb07b-gsi">
  <h2>Delayed cerebral ischaemia: more than vasospasm</h2>
  <p class="intro">Delayed cerebral ischaemia (DCI) is one of the most serious complications of SAH. Vasospasm is one cause, but not the only one. ${K8(1124)}</p>
  <p>In about one third of patients, symptoms begin on days 3–5. Frequency peaks on days 5–7 and declines over 2–4 weeks. Angiographic vasospasm is seen in 70%, but only 30–40% are symptomatic. Some DCI patients have no vasospasm at all. ${K8(1124)}</p>
  <p>Other mechanisms under investigation: microcirculatory dysfunction, microthrombosis, cortical spreading depolarisation and neuroinflammation. ${K8(1124)}</p>
  ${sekil('damar', 'Refractory vasospasm: balloon or drug?', `Vessel calibres are schematic. ${K8(1124)}`)}
  <p><strong>Prediction and monitoring.</strong> The more blood, the higher the risk. In clinical practice the modified Fisher scale is used most often. Other radiological scales are the Hijdra sum score and the Fisher score; vasospasm is most frequent in grade 4. Monitoring is by serial examination, transcranial Doppler, perfusion CT and angiography. ${K8(1124)}</p>
  <ul>
    <li><strong>Nimodipine for everyone:</strong> for 21 days, started as soon as possible after diagnosis. It does not markedly change angiographic vasospasm, but moderately reduces ischaemic deficit. According to K8, nimodipine is the only treatment for SAH supported by level I evidence from randomised trials. Its pharmacology: <a href="#/dersler/farmakoloji/16b">16b</a>. ${K8(1124)}</li>
    <li><strong>When DCI develops:</strong> maintain euvolaemia and raise arterial pressure with a vasopressor. ${K8(1124)}</li>
    <li><strong>Triple-H abandoned:</strong> hypertension, hypervolaemia and haemodilution together are no longer recommended. Evidence of benefit is scant, and it may cause harm. ${K8(1124)}</li>
    <li><strong>Transfusion:</strong> its use to increase oxygen delivery is controversial; weigh the potential benefit against the risks. ${K8(1124)}</li>
    <li><strong>Endothelin antagonists and statins:</strong> in trials vasospasm was reduced, but clinical outcome did not change. ${K8(1124)}</li>
    <li><strong>Endovascular treatment for vasospasm refractory to medication:</strong> balloon angioplasty is effective in large arteries. Intra-arterial nicardipine or verapamil can reach small vessels, but its effect lasts less than 24 hours. ${K8(1124)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-na">
  <h2>In hyponatraemia, assess volume first</h2>
  <p class="intro">Hyponatraemia occurs in 30–40% of SAH patients. In cerebral salt wasting syndrome (CSW), volume is usually reduced. In euvolaemic patients, the syndrome of inappropriate antidiuretic hormone secretion (SIADH) must be distinguished from compensated CSW. ${K8('1124–1125')}</p>
  ${sekil('na', 'Look at volume, then at urine', `The decision path of Figure 84.7; the book gives no units for urine sodium and osmolality. ${K8(1125)}`)}
  ${tablo(['', 'CSW', 'SIADH'], [
    ['Mechanism', 'Sodium is excreted at high concentration; diuresis continues despite hypovolaemia and hyponatraemia', `ADH release is inappropriate ${K8('1124–1125')}`],
    ['Treatment', 'Sodium and volume with isotonic or hypertonic saline; if diuresis upsets the balance, consider fludrocortisone', `K8 mentions fluid restriction. In SAH the target is euvolaemia ${K8('1124–1125')}`]
  ])}
  <div class="note plain"><b>Atlas note.</b> In its sentence on fluid restriction, the book's translation describes the patient as "hypervolaemic with CSW"; the correct term is SIADH. In SAH avoid automatic fluid restriction; hypovolaemia may increase the risk of DCI. ${K8(1125)}</div>
  <p>Hyponatraemia that appears before DCI in particular can worsen outcome. ${K8(1124)} General approach and rate of correction: <a href="#/dersler/yogun/01b">hyponatraemia</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-inme">
  <h2>Acute ischaemic stroke: open the vessel, protect the penumbra</h2>
  <p class="intro">The penumbra is tissue that can survive a while longer on collateral and residual flow. The aim is to open the vessel before infarction develops and to protect the tissue at risk. ${K8(1125)}</p>
  ${sekil('penumbra', 'How the penumbra changes over time', `The tissue areas are schematic. The end of the graph is not an upper limit for treatment. ${K8(1125)}`)}
  <p>In the data cited by K8, stroke is the second leading cause of death worldwide and the fifth in the USA; it accounts for about 12% of deaths worldwide. The burden is heavier in low-income countries. ${K8(1125)}</p>
  <ul>
    <li><strong>Intravenous thrombolysis:</strong> within the first 4.5 hours in eligible patients. ${K8(1125)}</li>
    <li><strong>Thrombectomy:</strong> within the first 6 hours for large vessel occlusion. It is effective at later times in patients selected by perfusion imaging; in vertebrobasilar occlusion the window may be longer. ${K8(1125)}</li>
  </ul>
  <h3>Blood pressure</h3>
  ${sekil('kb', 'Same pressure, different decision', `The waveform and tissue changes are schematic. ${K8(1125)}`)}
  <ul>
    <li><strong>High blood pressure</strong> is not lowered aggressively in the acute phase because doing so reduces penumbral perfusion. ${K8(1125)}</li>
    <li><strong>Above 220/120 mmHg:</strong> in certain clinical situations it is lowered carefully by 15%. Hypertensive encephalopathy, aortic dissection and acute organ failure may require urgent treatment. ${K8(1125)}</li>
    <li><strong>Thrombolysis:</strong> ≤185/110 mmHg beforehand and &lt;180/105 mmHg for at least 24 hours afterwards. Targets are similar after intra-arterial thrombolysis and embolectomy. ${K8(1125)}</li>
    <li><strong>Hypotension</strong> is rare and is treated aggressively. A baseline pressure below 100/70 mmHg is associated with deterioration and increased mortality. Look for hypovolaemia, bleeding, low cardiac output, myocardial infarction and arrhythmia. ${K8(1125)}</li>
  </ul>
  <h3>Heart, airway, complications</h3>
  <p>Right insular damage can predispose to ECG changes and fatal arrhythmia. The most common arrhythmia is atrial fibrillation. A cardiac monitor is recommended for the first 24 hours; if there are signs of heart failure, additional cardiac monitoring is performed. ${K8(1125)}</p>
  <p>In stupor or coma, assess the airway and consider intubation. With brainstem involvement the risk of aspiration is higher. Although intubation is associated with a poor outcome, it is important to protect against hypoxia and aspiration pneumonia. Treat fever and correct abnormal blood glucose levels. Oedema, haemorrhagic transformation and reperfusion injury are treated early. ${K8('1125–1126')}</p>
  <p>If the examination findings change, obtain an urgent non-contrast CT: ${K8(1126)}</p>
  ${tablo(['Complication', 'How does it present?', 'What is done?'], [
    ['Thrombolysis-related bleeding', 'New deterioration on examination', `Urgent cryoprecipitate ${K8(1126)}`],
    ['Alteplase allergy', 'Anaphylaxis, angioedema (rare)', `Monitor after administration to recognise these reactions early ${K8(1126)}`],
    ['Retroperitoneal bleeding', 'Lower abdominal pain after embolectomy', `Look for signs of systemic bleeding ${K8(1126)}`],
    ['Cerebral hyperperfusion', 'Flow rises suddenly after revascularisation: headache, seizure, confusion; if severe, fatal oedema and haemorrhage. Rare', `Monitor and lower the pressure ${K8(1126)}`],
    ['Cerebral oedema', 'Appears on days 3–5 and declines over 2 weeks. The risk of serious oedema is generally low, and high in an infarct involving the whole territory of the distal carotid or middle cerebral artery. The malignant form can cause herniation within 24 hours and has the highest mortality', `Mannitol, hypertonic saline, temporary hyperventilation ${K8(1126)}`],
    ['Cerebellar infarct', 'Acute hydrocephalus and brainstem compression: rapid progression to coma, sudden respiratory failure', `External ventricular drainage; early suboccipital craniectomy can be life-saving ${K8(1126)}`]
  ])}
  <p>In anterior circulation stroke, hemicraniectomy is debated. In the pooled results of European randomised trials, early surgery reduced mortality and improved the outcome of survivors. Certified stroke centres also improve outcomes by using protocols for glucose control, thromboprophylaxis, nutrition and early rehabilitation. ${K8(1126)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-isk">
  <h2>Intracerebral haemorrhage: stop it before the haematoma grows</h2>
  <p class="intro">In intracerebral haemorrhage (ICH, abbreviated as ISK or ISH in the Turkish source), the first priorities are airway management and circulatory support. ${K8('1126–1127')} Blood pressure is then controlled and coagulopathy corrected rapidly; the aim is to prevent haematoma expansion and rebleeding. Hypoxaemia, hypercapnia and oedema also cause secondary injury. ${K8(1126)}</p>
  ${sekil('hematom', 'The site of the bleed changes the decision', `The section is schematic. ${K8('1126–1127')}`)}
  <p>The overall incidence is 24.6 per 100,000; case fatality is high, especially in low-income countries. In primary (spontaneous) haemorrhage, look for hypertension, smoking, alcohol and substance use, antithrombotic drugs, coagulopathy and, especially in lobar haemorrhage, amyloid angiopathy. Secondary causes are aneurysm, vascular malformation, haemorrhagic transformation of an ischaemic stroke and tumour. CT angiography rapidly narrows the differential diagnosis; angiography may be needed for an aneurysm, arteriovenous malformation or dural fistula. ${K8(1126)}</p>
  <ul>
    <li><strong>Blood pressure:</strong> in the trials cited by K8, lowering the systolic pressure to 120–140 mmHg did not improve outcome compared with 140–160 mmHg. This comparison is not a general treatment target. If an aneurysm or malformation is suspected, pressure is limited to guard against rebleeding. ICP monitoring allows a cerebral perfusion pressure target to be set. ${K8(1126)}</li>
    <li><strong>Posterior fossa or midbrain:</strong> consider early decompression and ventriculostomy. Because airway and breathing problems are common, early intubation may be needed. ${K8(1126)}</li>
    <li><strong>Monitoring:</strong> hourly examination with the NIH Stroke Scale and GCS; re-image if there is deterioration. In a patient on hyperosmolar therapy, volume and sodium are critical. ${K8(1126)}</li>
    <li><strong>Prognosis:</strong> the ICH score for mortality, the FUNC score for functional independence. ${K8(1126)}</li>
  </ul>
  <h3>Reversing coagulopathy</h3>
  <p>The options cited by K8 include reversal agents specific to the new oral anticoagulants (NOACs). ${K8('1126–1127')}</p>
  ${tablo(['The patient\'s drug', 'Option', 'Note'], [
    ['Vitamin K antagonist', 'Prothrombin complex concentrate (PCC)', `It corrected INR faster than fresh frozen plasma, and in the study haematoma growth and mortality were lower. No difference in thrombotic complications was found. The plasma-related volume load and risk of transfusion reaction are reduced. Use caution in patients with a history of thrombosis ${K8(1126)}`],
    ['Dabigatran', 'Idarucizumab', `An antibody-based antidote that binds dabigatran. In life-threatening bleeding it can rapidly reverse its effect ${K8(1127)}`],
    ['Factor Xa inhibitor', 'Andexanet alfa', `It was approved in the USA at the time K8 was published. This information does not reflect current licensing status ${K8(1127)}`],
    ['Antiplatelet', 'Platelet transfusion is highly controversial', `In patients with no planned surgery, transfusion within 6 hours was of no use; mortality and disability increased. Use before surgery has not been well studied ${K8(1127)}`]
  ])}
  <p>Pharmacology of the antidotes: <a href="#/dersler/farmakoloji/24c">24c</a>.</p>
  <h3>Treatments of unproven benefit and surgical options</h3>
  <ul>
    <li>Nimodipine has no demonstrated role in ICH, and corticosteroids are not indicated. ${K8(1127)}</li>
    <li>In a patient taking a statin, continuing it may be beneficial; the benefit of starting one in the acute phase is unproven. Long-term use and the risk of rebleeding are debated. Deferoxamine is at the investigational stage. ${K8(1127)}</li>
    <li>In the large trials in K8, routine evacuation of the haematoma has not been shown to help. The exception is <strong>cerebellar haemorrhage</strong>: if there is brainstem compression, acute deterioration or obstructive hydrocephalus, evacuation may be indicated. ${K8(1127)}</li>
    <li>Intraventricular thrombolysis reduced mortality but did not change functional outcome. ${K8(1127)}</li>
    <li>Decompression without evacuation of the haematoma, minimally invasive and endoscopic surgery, and catheter aspiration with thrombolysis are under investigation. ${K8(1127)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-status">
  <h2>Status epilepticus: the clock is running</h2>
  <p class="intro">A seizure lasting more than five minutes is unlikely to stop on its own. Along with stabilisation, end the seizure quickly, identify and treat the cause, and prevent recurrence. ${K8(1127)}</p>
  ${sekil('status', 'EEG and treatment as the minutes pass', `The EEG and time scale are schematic. Whether the seizure continues determines whether second-line treatment is needed. ${K8(1127)}`)}
  <p>The book's definition: continuous seizure activity or rapidly recurring seizures without intervening recovery; more strictly, continuous seizure activity of at least 30 minutes. The estimated annual incidence is 12.6 per 100,000; it affects children and adults. ${K8(1127)}</p>
  <div class="note plain"><b>Atlas note.</b> The book gives 30 minutes as the definition; in the current operational definition the limit for a generalised tonic–clonic seizure is 5 minutes. Treatment is not delayed for 30 minutes. ${K8(1127)}</div>
  ${tablo(['Time', 'Goal', 'Treatment'], [
    ['First 5 min', 'Stabilisation', `Rapid neurological assessment; airway, breathing, circulation ${K8(1127)}`],
    ['5–10 min', 'Emergency treatment', `Midazolam, lorazepam or diazepam ${K8(1127)}`],
    ['If it continues', 'Second phase: loading dose', `Fosphenytoin, valproic acid, levetiracetam; if these are unavailable, phenobarbital ${K8(1127)}`],
    ['&gt;40 min', 'Third phase', `Repeat second-line treatment or use anaesthetic doses of thiopental, midazolam, pentobarbital or propofol. Intubation and mechanical ventilation are usually required ${K8(1127)}`],
    ['Refractory', 'Alternative', `Inhalational anaesthetic, electroconvulsive therapy; evidence for routine use is lacking ${K8(1127)}`]
  ])}
  <ul>
    <li><strong>Classification:</strong> convulsive (typically generalised tonic–clonic) and non-convulsive. A psychogenic seizure can mimic it. ${K8(1127)}</li>
    <li><strong>Unexplained coma:</strong> obtain an EEG; the seizure can be silent. In status, continuous EEG is strongly recommended. ${K8(1127)}</li>
    <li><strong>Cause:</strong> vascular, infectious, mechanical, metabolic or toxic cortical injury. In a situation that lowers the threshold, such as alcohol withdrawal, a mild stimulus is enough. ${K8(1127)}</li>
    <li><strong>The paralysis trap:</strong> avoid prolonged neuromuscular blockade as it masks ongoing seizures. ${K8(1127)}</li>
    <li><strong>Complications:</strong> treat hypoxic respiratory failure and acid–base disturbance early. To prevent recurrence of seizures, correct glucose disturbance and recognise and treat infection early. In prolonged convulsion, monitor for trauma, rhabdomyolysis and renal dysfunction. ${K8(1127)}</li>
    <li><strong>The cost of treatment:</strong> myocardial depression may require additional cardiac monitoring and a vasopressor. Antiepileptics can cause ileus, hypomotility and possible bowel ischaemia. ${K8(1127)}</li>
  </ul>
  <p>Drugs: <a href="#/dersler/farmakoloji/18a">benzodiazepines</a>, <a href="#/dersler/farmakoloji/18c">anticonvulsants</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-gbs">
  <h2>Guillain–Barré syndrome: follow the vital capacity, do not wait for PaCO₂</h2>
  <p class="intro">Respiratory muscle weakness is the most common reason for intensive care admission in Guillain–Barré syndrome (GBS). Hypercapnia is a late sign; do not rely on it. ${K8(1128)}</p>
  ${sekil('vk', 'Forced vital capacity (FVC) and intubation', `Respiratory movements and curves are schematic. Thresholds ${K8('1128–1129')}`)}
  <ul>
    <li><strong>Forced vital capacity &lt;20 mL/kg:</strong> close observation. ${K8(1128)}</li>
    <li><strong>&lt;15 mL/kg</strong> together with a maximal inspiratory pressure whose absolute value falls below 30 cmH₂O, fatigue and loss of airway control: sensitive indicators of a possible need for intubation. ${K8(1128)}</li>
    <li><strong>Erasmus GBS Respiratory Insufficiency Score (EGRIS):</strong> using the severity of weakness, the timing of symptoms and bulbar signs, it predicts which patients will benefit from early intensive care. ${K8(1128)}</li>
    <li><strong>Weaning:</strong> success is expected in a young patient with mild symptoms who is improving rapidly. Where failure is clearly going to be prolonged, early tracheostomy is appropriate. ${K8(1128)}</li>
  </ul>
  <h3>Who, why, how long?</h3>
  <p>The annual incidence is 1–2 per 100,000; it increases with age and is higher in men. The mortality reported in K8 is 6.9% overall and 14.3% in those needing a ventilator. In these patients cardiorespiratory arrest before intensive care admission is more frequent, the intensive care stay is longer and disease severity scores are higher. ${K8(1127)}</p>
  <p>More than half of patients have a history of recent infection. Common causative agents include <em>Campylobacter jejuni</em>, cytomegalovirus, Epstein–Barr virus and herpes simplex virus. GBS is also associated with Zika and chikungunya outbreaks. The autoimmune response is directed at peripheral nerves and spinal roots. Sensory and autonomic involvement varies with the subtype. ${K8(1128)}</p>
  <p>Symptoms begin 1–2 weeks after exposure, peak at 2–4 weeks, then plateau. Recovery begins shortly afterwards. In about 5% weakness is most severe in the first 72 hours. ${K8(1128)}</p>
  ${sekil('gbs', 'Course of GBS over weeks', `The onset and peak intervals are from K8. The curve, plateau and recovery times are schematic. ${K8(1128)}`)}
  ${tablo(['Variant', 'Feature'], [
    ['AIDP (acute inflammatory demyelinating polyneuropathy)', `Classic and most common. Symmetrical, ascending weakness, flaccid paralysis; respiratory failure in 20–30% ${K8(1128)}`],
    ['AMAN (acute motor axonal neuropathy)', `Usually <em>C. jejuni</em>; severe limb weakness; GM1 and GD1a antibodies ${K8(1128)}`],
    ['AMSAN', `Acute motor and sensory axonal neuropathy ${K8('1127–1128')}`],
    ['Miller Fisher', `Anti-GQ1b; ophthalmoplegia, ataxia and areflexia ${K8(1128)}`]
  ])}
  <p><strong>Investigation:</strong> ECG, CSF (raised protein without a rise in cells), electrophysiology, antibody and pathogen screening. Axonal degeneration and GM1 antibody are associated with poor recovery. ${K8(1128)}</p>
  <h3>Dysautonomia, treatment, pain</h3>
  <ul>
    <li><strong>Dysautonomia</strong> in about 20%: arrhythmia, labile blood pressure, sweating, temperature disturbance, ileus and bladder dysfunction. It needs intensive care monitoring. ${K8(1128)}</li>
    <li><strong>Plasmapheresis or intravenous immunoglobulin (IVIG):</strong> limits symptoms and contributes to recovery. In K8 no superiority of single or combined treatments over one another has been shown. ${K8(1128)}</li>
    <li><strong>Corticosteroids and interferon</strong> do not improve outcome. New immunomodulators are being investigated. ${K8(1128)}</li>
    <li>If foot flexion is still absent when immunotherapy is finished, the likelihood of prolonged mechanical ventilation is increased. ${K8(1128)}</li>
    <li><strong>Pain</strong> is due to deafferentation, is located in the trunk and can be severe. It may respond better to an anticonvulsant than to an opioid. In a patient with intact cognition, immobility and inability to communicate worsen pain, and pain worsens depression. ${K8(1128)}</li>
    <li><strong>Support:</strong> deep vein thrombosis prophylaxis, early mobilisation and rehabilitation, nutrition, psychosocial support. ${K8(1128)}</li>
  </ul>
  <p>Risk of suxamethonium in anaesthesia: <a href="#/dersler/klinik/09b">09b</a>; perioperative management: <a href="#/dersler/klinik/10b">10b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-mg">
  <h2>Myasthenic crisis: find the trigger, restore neuromuscular transmission</h2>
  <p class="intro">Myasthenia gravis (MG) is rare, but rapid muscle weakening can lead to a crisis with respiratory failure. In a crisis that starts with acute weakness of the respiratory or pharyngeal muscles, monitor closely for respiratory failure. A fall in forced vital capacity to 15 mL/kg should prompt consideration of intubation. ${K8('1128–1129')}</p>
  ${sekil('mg', 'Three antibodies, three sites of therapeutic action', `The neuromuscular junction, contraction strength and timing of the treatment response are shown schematically. ${K8('1128–1129')}`)}
  <p>In most patients the antibody is directed against the muscle nicotinic acetylcholine receptor (AChR), in some against muscle-specific tyrosine kinase (MuSK) or LRP4. The incidence is 4–12 per million per year and the prevalence 40–180 per million. There are two peaks: women at an average age of 30 and men over 50. Thyroid disease, pernicious anaemia and rheumatoid arthritis may accompany it; it is associated with certain HLA types. Mortality is generally 2.2–4.5%, and 5.3% in intensive care. ${K8(1128)}</p>
  <div class="cols">
    <div class="card"><h3>Factors that can trigger a crisis</h3><ul>
      <li>Infection, recent surgery, withdrawal of immunosuppressive treatment or disease progression. ${K8(1128)}</li>
      <li>Drugs: aminoglycosides, fluoroquinolones, anticonvulsants (including phenytoin), steroids, β-blockers, calcium channel blockers, ketamine, lidocaine, neuromuscular blockers, anticholinergics. ${K8(1128)}</li>
    </ul></div>
    <div class="card"><h3>Diagnosis</h3><ul>
      <li>Variable weakness of respiratory, ocular and bulbar muscles. ${K8(1128)}</li>
      <li>To be excluded: GBS, brainstem stroke, organophosphate poisoning, botulism. ${K8(1128)}</li>
      <li>Electrophysiological testing helps in seronegative disease. CSF protein and AChR/MuSK/LRP4 antibody tests help distinguish between diagnoses. Edrophonium is now used less often. The antibody type also guides treatment. ${K8('1128–1129')}</li>
    </ul></div>
  </div>
  <ul>
    <li><strong>Acetylcholinesterase inhibitor:</strong> relieves symptoms. A response supports the diagnosis. Weigh the benefit against cholinergic adverse effects; distinguishing cholinergic crisis: <a href="#/dersler/klinik/10a">10a</a>. ${K8(1129)}</li>
    <li><strong>IVIG or plasmapheresis:</strong> start promptly if generalised symptoms are severe to prevent progression and crisis; its effect is time-limited. ${K8(1129)}</li>
    <li><strong>Corticosteroid:</strong> provides long-term control but may initially worsen weakness if given alone. For this reason it is given together with, or immediately after, IVIG or plasmapheresis. ${K8(1129)}</li>
    <li><strong>Chronic treatment:</strong> prednisone is tapered to a low dose; if needed azathioprine, mycophenolate mofetil, ciclosporin or tacrolimus is added. Complement inhibitors are a new option. ${K8(1129)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-ssse">
  <h2>Meningitis and encephalitis: do not delay antibiotics</h2>
  <p class="intro">In bacterial meningitis and herpes encephalitis, time determines outcome. Delay antibiotics only long enough to collect a sample for urgent Gram staining and culture. ${K8(1129)}</p>
  ${sekil('lp', 'Lumbar puncture or CT first?', K8(1129))}
  <h3>Meningitis</h3>
  <p>Meningitis is inflammation of the leptomeninges. About 3 million cases of bacterial meningitis occur worldwide each year; the incidence is 85 per 100,000 in low-income countries and 6 in high-income countries. It has become rare in high-income countries after vaccination; the highest incidence is under 1 year of age. ${K8(1129)}</p>
  ${tablo(['Context', 'Organism'], [
    ['Community-acquired', `<em>Streptococcus pneumoniae</em>, <em>Neisseria meningitidis</em>, <em>Haemophilus influenzae</em>, <em>Listeria monocytogenes</em>, group B streptococcus. In adults the first two are most frequent; meningococcus particularly in the young. In the USA <em>H. influenzae</em> mainly affects adults ${K8(1129)}`],
    ['Nosocomial (neurosurgery, ventricular device)', `Gram-negative bacilli, staphylococci ${K8(1129)}`],
    ['Immunosuppressed', `Also consider fungi ${K8(1129)}`],
    ['Viral', `Onset is typically more subacute ${K8(1129)}`]
  ])}
  <ul>
    <li><strong>Signs:</strong> neck stiffness and altered consciousness are the classic signs; less common features include photophobia, papilloedema and new-onset seizures. A rash suggests meningococcal infection. ${K8(1129)}</li>
    <li><strong>First priority:</strong> resuscitation, airway management if the GCS score is low, sepsis assessment. ${K8(1129)}</li>
    <li><strong>CSF:</strong> cell count, protein, glucose, Gram stain and culture. Measure opening pressure whenever possible. PCR can detect very small amounts of DNA, but according to K8 prior antibiotic treatment may reduce test sensitivity. If needed, viral PCR, immunoglobulin, fungal antigen and culture. ${K8(1129)}</li>
    <li><strong>CT before lumbar puncture:</strong> if there is a known mass, a history of stroke or focal infection, recent seizure, immunosuppression, papilloedema, reduced consciousness or a focal deficit. The aim is to avoid herniation. Do not delay the antibiotic while waiting for CT. ${K8(1129)}</li>
    <li><strong>Empirical treatment:</strong> if the Gram stain does not show the organism, vancomycin + a third-generation cephalosporin (ceftriaxone or cefotaxime) until the organism is identified and susceptibility results are available. It is adapted to the patient and the likely organism; the spectrum is broadened in nosocomial and trauma-related cases. ${K8(1129)}</li>
    <li><strong>Steroid:</strong> in bacterial meningitis it reduces complications but does not reduce overall mortality. ${K8(1129)}</li>
    <li><strong>Sudden decline in consciousness:</strong> consider cerebral oedema; ICP monitoring may be needed. ${K8(1129)}</li>
  </ul>
  <h3>Encephalitis</h3>
  <p>It presents with fever, headache and altered consciousness; other features include delirium, focal deficits and, frequently, seizures. Neck stiffness suggests meningoencephalitis and is not expected in isolated encephalitis. ${K8(1129)}</p>
  ${tablo(['Clue', 'Suggests'], [
    ['Vesicular rash', `Herpes zoster (absence of a rash does not rule it out) ${K8(1129)}`],
    ['Bilateral paralysis', `West Nile disease ${K8(1129)}`],
    ['Parotitis', `Mumps ${K8(1129)}`],
    ['Hyperactivity, hydrophobia, pharyngeal spasm', `Rabies ${K8(1129)}`]
  ])}
  <ul>
    <li><strong>Mimics:</strong> autoimmune encephalitis, vasculitis, systemic lupus, stroke, rickettsial and parasitic infection, drug-induced meningitis. ${K8(1129)}</li>
    <li><strong>Investigation:</strong> CSF biochemistry, culture, cells and viral DNA PCR. Contrast-enhanced MRI shows the oedema and demyelination that CT can miss. Serum serology for Epstein–Barr, measles and West Nile; if PCR is inconclusive, paired samples are taken for comparison. ${K8('1129–1130')}</li>
    <li><strong>Brain biopsy</strong> is regarded as the gold standard, but it is a last resort if PCR, culture and serology are negative. ${K8(1130)}</li>
    <li><strong>Intravenous aciclovir:</strong> given empirically until herpes is excluded; the course of untreated herpes simplex type 1 encephalitis is very poor. With other viruses, management centres on respiratory support and seizure control. The drug: <a href="#/dersler/farmakoloji/23d">23d</a>. ${K8(1130)}</li>
    <li><strong>Course:</strong> the causative agent is often not found. Persistent seizures and cerebral oedema are poor signs; a self-limiting seizure is a good sign. High-throughput DNA sequencing increases the chance of finding the agent in unexplained cases. Mosquito-borne infections such as West Nile and Zika are increasing worldwide. ${K8(1130)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-postop">
  <h2>After craniotomy: the best monitor is an awake patient</h2>
  <p class="intro">The best way to detect bleeding, oedema and seizure is a detailed neurological examination of the awake patient. If possible, the patient is extubated immediately after surgery. ${K8(1130)}</p>
  ${sekil('postop', 'Postoperative risks from hours to weeks', `The height of the peaks is qualitative. ${K8(1130)}`)}
  <ul>
    <li><strong>Bleeding:</strong> incidence 0.5%; most in the first 24 hours. It is associated with a systolic pressure &gt;160 or a mean arterial pressure (MAP) &gt;110 mmHg during and after surgery. ${K8(1130)}</li>
    <li><strong>Delay extubation:</strong> excessively long surgery, low preoperative GCS, major surgery in the posterior fossa or near the brainstem, high risk of oedema. Complications are common in patients with intraventricular tumours. ${K8(1130)}</li>
    <li><strong>CT:</strong> with close monitoring, early extubation makes routine CT unnecessary. If planned extubation is not possible within 1 hour, obtain an immediate CT scan. ${K8(1130)}</li>
    <li><strong>Pain</strong> is underestimated; opioids are avoided for fear that hypoventilation will raise ICP. Measure with a visual analogue scale; treat with NSAIDs and opioids. A scalp block reduces pain. ${K8(1130)}</li>
    <li><strong>Nausea and vomiting:</strong> the risk is high, and retching increases the risk of rebleeding. Prevent with ondansetron or granisetron + low-dose corticosteroid. ${K8(1130)}</li>
    <li><strong>Venous thromboembolism:</strong> 3% within 30 days, peaking on day 3. Prophylactic heparin can be started 1 day after surgery in most patients. ${K8(1130)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-bo">
  <h2>Brain death: confounders first, then examination, then apnoea testing</h2>
  <p class="intro">The diagnosis is made by clinical examination. Before moving to the examination, the cause and irreversibility must be clear and confounders corrected. ${K8(1130)}</p>
  ${sekil('bo', 'Determining brain death: at which gate do you stop?', `In this chapter the book gives no numerical PaCO₂ target for the apnoea test; consult your institution's protocol. ${K8(1130)}`)}
  <ol>
    <li><strong>Cause:</strong> the cause of the irreversible loss of neurological function must be known. ${K8(1130)}</li>
    <li><strong>Prerequisite:</strong> systemic oxygenation and perfusion must be adequate. ${K8(1130)}</li>
    <li><strong>Confounders:</strong> hypothermia, metabolic or endocrine disorders, and the continuing effects of sedatives and neuromuscular blockers are excluded. ${K8(1130)}</li>
    <li><strong>Examination:</strong> the responses of the brain and cranial nerves are tested one by one: hypercapnia, pain, light, change of head position and temperature change in the ear; blink, cough and gag reflexes. ${K8(1130)}</li>
    <li><strong>Apnoea test:</strong> performed in the presence of the responsible physician. It is confirmed that there is no respiratory response despite an adequate rise in PaCO₂. ${K8(1130)}</li>
    <li><strong>Ancillary test:</strong> if any test cannot be completed safely or to the satisfaction of the responsible physician, it is performed according to standard policy. ${K8(1130)}</li>
  </ol>
  ${sekil('refleks', 'Responses tested in the examination', K8(1130))}
  <p>The 1968 Harvard criteria were the first to systematise the declaration. Later changes distinguished brain death from death of the whole nervous system, including the spinal cord. ${K8(1130)}</p>
  <p>A hospital should have an approved protocol for declaration and ancillary tests, with regular review and quality improvement. Rules vary by hospital, region and country. The examination and the qualifications of the examining physician may be defined differently for adults and children. Communication with the family can be more important than the diagnosis itself. ${K8(1130)}</p>
  <p>Ethical basis of the definition of death: <a href="#/dersler/klinik/41b">41b</a>. Donor care: <a href="#/dersler/yogun/08">Lesson 08</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-etik">
  <h2>Ethical decisions and the critical pathway of organ donation</h2>
  <p class="intro">A patient may not accept a disability that would radically change their life. Preserving autonomy, together with non-maleficence, beneficence and justice, is an ethical obligation. ${K8(1130)}</p>
  <h3>A structure that reduces conflict</h3>
  <ul>
    <li><strong>Prognosis</strong> is based on the best evidence and is discussed within the team before the family meeting. Even if asked, personal anecdotes are not told. ${K8(1131)}</li>
    <li><strong>The team</strong> discusses the case openly, with all members participating as equals; the family hears one consistent message. ${K8(1131)}</li>
    <li><strong>An advance directive</strong> is very helpful. On admission, ask patients with decision-making capacity about their wishes. ${K8(1131)}</li>
    <li><strong>Regular meetings with the patient and family</strong> convey the prognosis, correct misunderstanding and prepare them for expected problems. ${K8(1131)}</li>
    <li><strong>Institutional pathway:</strong> for concerns there is an internal review mechanism and an ethics committee. ${K8(1131)}</li>
    <li><strong>Documentation:</strong> write down all decisions in full. Record clearly the instruction to limit or withdraw treatment and, where possible, follow institutional policy. ${K8(1131)}</li>
  </ul>
  <p>The book asks you to study three topics separately: donation after brain death or circulatory death; withdrawal of treatment in a patient with no family who cannot decide; and hospital and legal rules on documenting death by neurological or cardiovascular criteria. ${K8(1131)}</p>
  <h3>The World Health Organization donation pathway</h3>
  <p>The pathway begins with a <strong>possible donor</strong>: a person with devastating brain injury or circulatory failure who appears medically suitable. The duty of the treating physician is to recognise and report the potential donor. ${K8(1131)}</p>
  ${sekil('yolak', 'Two pathways from possible donor to utilised donor', K8(1131))}
  ${tablo(['Step', 'After circulatory death (DCD)', 'After brain death (DBD)'], [
    ['Potential', 'A person whose circulation and breathing have ceased and in whom resuscitation will not be attempted or continued; or a person whose circulation and breathing are expected to cease within a time frame suitable for organ recovery', `A person suspected of meeting brain death criteria ${K8(1131)}`],
    ['Eligible', 'A medically suitable person legally declared dead on the basis of irreversible absence of circulation and breathing, within a time frame suitable for organ recovery', `A medically suitable person legally declared dead on neurological criteria ${K8(1131)}`],
    ['Actual', 'An eligible donor for whom consent has been obtained in whom an incision has been made for transplantation or at least one organ has been recovered', `Same ${K8(1131)}`],
    ['Utilised', 'An actual donor from whom at least one organ has been transplanted', `Same ${K8(1131)}`]
  ])}
  <p><strong>Dead donor rule:</strong> on these two pathways organs are recovered only after death; organ recovery must not cause death. ${K8(1131)}</p>
  <p>Why is a potential donor lost? ${K8(1131)}</p>
  <ul>
    <li><strong>System:</strong> failure to identify or report; brain death diagnosis that is unconfirmed or incomplete for lack of resources; circulatory death not declared in time; logistic problems such as absence of a team; no suitable recipient. ${K8(1131)}</li>
    <li><strong>Donor/organ:</strong> positive serology or neoplasia; haemodynamic instability or unexpected arrest; anatomical, histological or functional abnormality of the organ; damage during recovery; inadequate perfusion or thrombosis. ${K8(1131)}</li>
    <li><strong>Consent:</strong> the person's wish not to be a donor; relatives' refusal of consent; refusal by the judicial authority. ${K8(1131)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately; the number of true statements varies from question to question.</p>
  <div data-viz="mtf" data-q="yb07b-1"></div>
  <div data-viz="mtf" data-q="yb07b-2"></div>
  <div data-viz="mtf" data-q="yb07b-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb07b-p2">
  <h2>Part II · SOE · Intensive care</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>In a patient whose aneurysm has been coiled after aneurysmal SAH, neurological deterioration, hyponatraemia and increased diuresis develop on days 5–7. How would you assess and treat this patient? ${K8('1123–1125')}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Stabilise first:</strong> airway, oxygenation and circulation; early on, pressure and oxygenation are critical. ${K8(1123)}</li>
    <li><strong>Differential diagnosis:</strong> DCI (peak on days 5–7), late hydrocephalus (days 3–21), rebleeding, hyponatraemia and seizure. ${K8('1123–1124')}</li>
    <li><strong>Imaging:</strong> CT to assess bleeding and ventricular size; CT perfusion for tissue perfusion; transcranial Doppler or angiography for vasospasm. ${K8('1123–1124')}</li>
    <li><strong>DCI treatment:</strong> complete a 21-day course of nimodipine. Maintain euvolaemia and raise blood pressure with a vasopressor while monitoring cardiac output and perfusion. Triple-H is not used. ${K8(1124)}</li>
    <li><strong>Assess cardiac function:</strong> troponin if the ECG shows QTc prolongation or ST change; echocardiography if it is raised. Choose the vasopressor according to cardiac output and blood pressure. ${K8('1123–1124')}</li>
    <li><strong>Hyponatraemia:</strong> if volume is low and urine sodium is &gt;20, consider CSW and adrenal insufficiency. In CSW, isotonic or hypertonic saline, and fludrocortisone if needed. Fluid is not restricted. ${K8('1124–1125')}</li>
    <li><strong>If there is no response:</strong> balloon angioplasty in a large artery; intra-arterial nicardipine or verapamil in small vessels. ${K8(1124)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Write the days on the horizontal axis. Mark rebleeding during the first 24 hours, early brain injury during the first 72 hours, DCI onset on days 3–5 and its peak on days 5–7. Show the 21-day course of nimodipine. ${K8('1123–1124')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What are your blood pressure limits before and after thrombolysis? ${K8(1125)} How do you manage cerebral haemorrhage in a patient taking warfarin? ${K8(1126)} What is the next step in a seizure that has lasted longer than forty minutes? ${K8(1127)} Which measurement guides your decision to intubate in GBS? ${K8(1128)} What do you correct before a brain death examination, and what do you do if the apnoea test cannot be completed? ${K8(1130)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>SAH: the aneurysm is ideally secured in the first 24 hours; in K8 the systolic target before securing is &lt;140 mmHg; nimodipine for everyone for 21 days. ${K8('1123–1124')}</li>
    <li>DCI peaks on days 5–7. Maintain euvolaemia and give a vasopressor; triple-H has been abandoned. ${K8(1124)}</li>
    <li>In CSW, replace sodium and fluid losses. In euvolaemic patients, distinguish SIADH from compensated CSW. ${K8('1124–1125')}</li>
    <li>Ischaemic stroke: in K8 the standard windows are 4.5 hours for IV thrombolysis and 6 hours for thrombectomy in a large vessel. Late thrombectomy is possible in a selected patient. Pressure ≤185/110 before thrombolysis and &lt;180/105 mmHg for at least 24 hours afterwards. ${K8(1125)}</li>
    <li>ICH: control pressure, correct coagulopathy rapidly. PCC for warfarin, idarucizumab for dabigatran. Platelet transfusion may cause harm in a patient on antiplatelet drugs. ${K8('1126–1127')}</li>
    <li>Status: benzodiazepine at minutes 5–10, then a loading dose; if the seizure exceeds 40 minutes, repeat second-line treatment or give an anaesthetic dose. Monitor with continuous EEG. ${K8(1127)}</li>
    <li>In GBS, forced vital capacity below 20 mL/kg warrants observation and below 15 mL/kg signals a possible need for intubation. In MG, consider intubation at 15 mL/kg. IVIG and plasmapheresis are used in both conditions. Corticosteroids offer no benefit in GBS. ${K8('1128–1129')}</li>
    <li>Do not delay antibiotics in meningitis or aciclovir if herpes is suspected. ${K8('1129–1130')}</li>
    <li>For brain death the irreversible cause must be known, confounders excluded, and brainstem reflexes and respiratory response absent. If a test cannot be completed, an ancillary test is required according to institutional protocol. ${K8(1130)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="07b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/yogun/07a">← Neurointensive care: ICP/CPP, severe traumatic brain injury and advanced neuromonitoring</a>
    <a href="#/dersler/yogun/08">Next: Brain death donor pathophysiology, donor management goals, DCD, procurement surgery and living donation →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Intensive care', onermeler });

  VERI.sorular['yb07b-1'] = soru(1, 'Which are true for the intensive care management of aneurysmal subarachnoid haemorrhage?', 'K8 C2 B84 · Subarachnoid haemorrhage', [
    { t: 'Nimodipine markedly reduces angiographic vasospasm, so it is given only to patients in whom vasospasm is shown.', d: false, n: 'False. It is given to all patients for 21 days; it reduces ischaemic deficit without markedly affecting angiographic vasospasm [[K8 C2 s. 1124]].' },
    { t: 'The risk of rebleeding is highest in the first 24 hours.', d: true, n: 'True. It is 4–15% in the first 24 hours and 1–2% per day over the next 2–4 weeks [[K8 C2 s. 1123]].' },
    { t: 'In delayed cerebral ischaemia, hypertension, hypervolaemia and haemodilution together are recommended.', d: false, n: 'False. Triple-H therapy is no longer recommended; in euvolaemia, pressure is raised with a vasopressor [[K8 C2 s. 1124]].' },
    { t: 'Neurogenic stunned myocardium is reversible.', d: true, n: 'True. Contractility may be markedly reduced, but the dysfunction is reversible and recovery is generally good [[K8 C2 s. 1123]].' },
    { t: 'The treatment of cerebral salt wasting syndrome is fluid restriction.', d: false, n: 'False. The lost volume and sodium are replaced with isotonic or hypertonic saline; if diuresis upsets the fluid balance, consider fludrocortisone [[K8 C2 s. 1124–1125]].' }
  ]);

  VERI.sorular['yb07b-2'] = soru(2, 'Which are true for stroke, intracerebral haemorrhage and status epilepticus?', 'K8 C2 B84 · Stroke, ICH and status epilepticus', [
    { t: 'According to K8, before intravenous thrombolysis the blood pressure must be no more than 185/110 mmHg.', d: true, n: 'True. Afterwards it is kept below 180/105 mmHg for at least 24 hours [[K8 C2 s. 1125]].' },
    { t: 'In a patient with intracerebral haemorrhage on an antiplatelet drug and with no planned surgery, platelet transfusion within 6 hours reduces mortality.', d: false, n: 'False. No benefit was seen in the randomised trial; mortality and disability increased [[K8 C2 s. 1127]].' },
    { t: 'In intracerebral haemorrhage due to a vitamin K antagonist, prothrombin complex concentrate corrects INR faster than fresh frozen plasma.', d: true, n: 'True. In the randomised trial cited by K8, INR corrected faster in the group given the concentrate [[K8 C2 s. 1126]].' },
    { t: 'In status epilepticus, prolonged neuromuscular blockade can mask an ongoing seizure.', d: true, n: 'True. For this reason prolonged use of paralytics is avoided; continuous EEG is recommended [[K8 C2 s. 1127]].' },
    { t: 'In cerebellar haemorrhage causing brainstem compression, surgical evacuation may be indicated.', d: true, n: 'True. Although the large trials in general showed no benefit from evacuation, this group is the exception [[K8 C2 s. 1127]].' }
  ]);

  VERI.sorular['yb07b-3'] = soru(3, 'Which are true for neuromuscular respiratory failure, CNS infection and brain death?', 'K8 C2 B84 · GBS, MG, CNS infection and brain death', [
    { t: 'In Guillain–Barré syndrome, hypercapnia is an early and reliable sign of respiratory failure.', d: false, n: 'False. It is a relatively late sign; monitor forced vital capacity, inspiratory pressure and clinical findings [[K8 C2 s. 1128]].' },
    { t: 'In Guillain–Barré syndrome, corticosteroids have not been shown to improve patient outcome.', d: true, n: 'True. No benefit has been shown either alone or together with immunotherapy [[K8 C2 s. 1128]].' },
    { t: 'In myasthenia gravis, a corticosteroid started alone can transiently increase weakness before improvement.', d: true, n: 'True. For this reason it is used together with, or immediately after, plasmapheresis or IVIG [[K8 C2 s. 1129]].' },
    { t: 'In suspected bacterial meningitis, the antibiotic is postponed until the culture result is available.', d: false, n: 'False. It may be delayed only long enough to collect a sample for urgent Gram staining and culture; empirical treatment starts at once [[K8 C2 s. 1129]].' },
    { t: 'In a brain death examination, if a test cannot be completed safely, an ancillary test is performed according to standard policy.', d: true, n: 'True. A test that cannot be completed to the satisfaction of the responsible physician also requires an ancillary test [[K8 C2 s. 1130]].' }
  ]);
})();
