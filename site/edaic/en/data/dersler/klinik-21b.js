VERI.sorular = VERI.sorular || {};
VERI.sorular['kl21b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'NORA standards, risks and the sedation continuum', kaynak: '[[K7 s. 1772–1775]]',
  onermeler: [
    {t: 'Patients presenting for anaesthesia outside the operating theatre are generally healthier than those in day surgery centres.', d: false, n: 'False. Unlike office-based or day surgery patients, NORA patients are often among the sickest inpatients. [[K7 s. 1772]]'},
    {t: 'In the ASA Closed Claims database, injuries in NORA claims are more severe than in operating theatre claims.', d: true, n: 'True. In claims related to NORA care, injury severity was higher than in the operating theatre, and in more than half the underlying technique was monitored anaesthesia care. [[K7 s. 1773]]'},
    {t: 'At the level of deep sedation the patient\'s spontaneous ventilation is always adequate and no airway intervention is needed.', d: false, n: 'False. In deep sedation spontaneous ventilation may be inadequate and airway intervention may be required; these features are characteristic of deep, not moderate, sedation. [[K7 s. 1774]]'},
    {t: 'Policies for sedation by non-anaesthesia personnel should require practitioners to be able to reverse the effects of benzodiazepines and opioids if sedation deepens unintentionally.', d: true, n: 'True. Sedation practitioners must be able to reverse benzodiazepines and opioids if light/moderate sedation deepens, and to provide bag–mask support and use airway adjuncts. [[K7 s. 1774]]'},
    {t: 'In the United States, non-anaesthesia practitioners administer sedation and analgesia in fewer than about 10% of such procedures.', d: false, n: 'False. According to some reports, in about 40% of procedures performed in the USA, sedation and analgesia are given by practitioners outside anaesthesia. [[K7 s. 1773]]'}
  ]
};
VERI.sorular['kl21b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Endoscopy, cardiology, ECT and intensive care practice', kaynak: '[[K7 s. 1776–1778]]',
  onermeler: [
    {t: 'Sudden hypotension during arrhythmia ablation in the electrophysiology laboratory may herald pericardial tamponade due to cardiac perforation by the catheter.', d: true, n: 'True. During catheter-based arrhythmia ablation, sudden hypotension may indicate the development of pericardial tamponade secondary to perforation of the heart by the catheter. [[K7 s. 1777]]'},
    {t: 'Minimal sedation alone is sufficient during device testing after an implantable cardioverter-defibrillator (ICD) is placed.', d: false, n: 'False. After ICD placement, testing is done by inducing ventricular fibrillation, and because the defibrillation shock is frightening and very uncomfortable, deeper sedation is required during testing. [[K7 s. 1777]]'},
    {t: 'Patients undergoing transcatheter aortic valve replacement (TAVR) are increasingly managed with local anaesthesia and sedation rather than general anaesthesia.', d: true, n: 'True. TAVR cases are increasingly managed with local anaesthesia and sedation instead of general anaesthesia, the technique being determined by institutional protocol and patient characteristics. [[K7 s. 1777]]'},
    {t: 'During bedside tracheostomy in the intensive care unit, the endotracheal tube should not be removed until end-tidal CO₂ has been measured from the new tracheostomy tube.', d: true, n: 'True. During bedside tracheostomy, the endotracheal tube should not be withdrawn from the trachea until end-tidal CO₂ is measured from the newly placed tracheostomy tube. [[K7 s. 1778]]'},
    {t: 'Transoesophageal echocardiography before cardioversion in atrial fibrillation aims to exclude a clot at the left ventricular apex.', d: false, n: 'False. TOE before cardioversion is usually performed to exclude a clot in the left atrial appendage. [[K7 s. 1777]]'}
  ]
};
VERI.sorular['kl21b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'MRI safety and TIPS management in the radiology unit', kaynak: '[[K7 s. 1777–1780]]',
  onermeler: [
    {t: 'Deep sedation can be used for MRI scanning in adults, but general anaesthesia with supraglottic airways is not appropriate in this setting.', d: false, n: 'False. Depending on practitioner preference and patient needs, in addition to deep sedation, general anaesthesia with intubation or supraglottic airways can also be used for MRI. [[K7 s. 1778]]'},
    {t: 'Coil occlusion of cerebral aneurysms and clot retrieval in acute stroke often require general anaesthesia and tight blood pressure control.', d: true, n: 'True. In neurointerventional radiology, general anaesthesia with tight blood pressure control is often used for aneurysm/AVM embolisation and acute stroke interventions. [[K7 s. 1778]]'},
    {t: 'Congestive heart failure and severe pulmonary hypertension are among the contraindications to transjugular intrahepatic portosystemic shunt (TIPS) procedures.', d: true, n: 'True. CHF, severe pulmonary hypertension and tricuspid regurgitation, primary prevention of variceal bleeding, severe liver failure, HCC, active infection and severe coagulopathy are contraindications to TIPS. [[K7 s. 1779]]'},
    {t: 'Draining a large volume of ascites before a TIPS procedure can markedly activate the renin–angiotensin axis and cause circulatory dysfunction.', d: true, n: 'True. Large-volume paracentesis can cause circulatory dysfunction characterised by marked activation of the renin–angiotensin axis and worsening of the existing arteriolar vasodilatation. [[K7 s. 1780]]'},
    {t: 'Albumin can be given to reduce the haemodynamic effects that large-volume paracentesis may cause.', d: true, n: 'True. Administering albumin can mitigate the haemodynamic effects associated with large-volume paracentesis. [[K7 s. 1780]]'}
  ]
};

const KL21B_NAV = [
  ['ilke', 'NORA principles and the ASA'],
  ['sedasyon', 'Sedation continuum'],
  ['birimler', 'Special units'],
  ['mrg', 'MRI and neurointerventional radiology'],
  ['tips', 'TIPS and case discussion'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl21bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl21b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/21b'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 21 · Lesson 21b',
  baslik: 'Non-operating room anaesthesia (NORA): MRI, endoscopy and interventional units',
  lede: 'When working with seriously ill patients in cramped, unfamiliar units outside the operating theatre, the standard of care must remain the same as in the theatre; unintended deepening of sedation, cardiac perforation and MRI ferromagnetic hazards are the main pitfalls. [[K7 s. 1772–1778]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL21B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl21b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl21b-ilke"><h2>NORA principles, ASA standards and risk assessment</h2>
<p class="intro">Demand for non-operating room anaesthesia (NORA) continues to grow, and the standard of care must be the same as in the operating theatre regardless of location. [[K7 s. 1772]]</p>
${kl21bSekil('standart', 'Remote procedure room: patient, environment and procedure risks', 'Bird\'s-eye schematic of a remote procedure room, far from the operating theatre, with limited space for anaesthesia. Select a focus to see the patient, environment and procedure risks; ASA Closed Claims findings are on the left. [[K7 s. 1772–1773]]', 'Schematic drawing. The Closed Claims bars and ring show direction only (more severe injury in NORA, MAC in more than half of claims); the book gives no numerical proportions. [[K7 s. 1773]]')}
${kl21bSekil('oda', 'Access to the head of the patient in the endoscopy suite', 'Start at the head of the patient and locate the equipment. [[K7 s. 1772–1773]]')}
<p>NORA covers all sedation and anaesthesia provided by anaesthesia services outside the operating theatre environment. [[K7 s. 1772]] Requests from remote units are continually increasing; in some hospitals today the number of anaesthetics given for procedures outside the operating theatre exceeds that in the theatre complex. [[K7 s. 1772]] For this reason, just as in surgical units, dedicated time slots (block time) are being defined, and centralised procedure units combining bronchoscopy, gastrointestinal endoscopy and other procedures are being established to improve safety and efficiency. [[K7 s. 1772]]</p>
<p>In the figure you can select the three basic risk categories on which NORA safety rests one by one and compare them with the ASA standards. [[K7 s. 1772–1773]] Patients also expect the same standard of care in units outside the operating theatre as in the theatre; unfamiliar environments remote from the theatre require planning in advance. [[K7 s. 1772]]</p>
<div class="cols">
<div class="card"><h4>Challenges of the NORA environment</h4><ul>
<li>Unlike patients in office-based practice and day surgery centres, NORA patients are often among the sickest inpatients. [[K7 s. 1772]]</li>
<li>Endoscopy, cardiac catheterisation, electrophysiology, radiology and radiotherapy units are often designed without anaesthesia services in mind, so the working space is cramped and access to the patient is limited. [[K7 s. 1772]]</li>
<li>Physicians and support staff performing procedures in these areas often fail to appreciate the conditions required for safe anaesthesia (the request “just give a little propofol”) and do not know how to help the anaesthesia team when difficulties arise. [[K7 s. 1772]]</li>
</ul></div>
<div class="card"><h4>ASA Closed Claims findings</h4><ul>
<li>Injury severity in closed claims related to NORA care is higher than in operating theatre claims. [[K7 s. 1773]]</li>
<li>In more than half of the claims reviewed, the underlying technique was monitored anaesthesia care (MAC). [[K7 s. 1773]]</li>
<li>A substantial proportion of claims arose from injuries due to inadequate oxygenation and ventilation during endoscopy. [[K7 s. 1773]]</li>
</ul></div>
</div>
<h3>Three risk categories and the ASA NORA guideline</h3>
<p>The principles for assessing and reducing NORA risk fall under three headings: <b>patient factors</b> (comorbidities, airway assessment, fasting status, monitoring), <b>environment-related issues</b> (anaesthesia equipment, emergency equipment, magnetic field and radiation hazards) and <b>procedure-related characteristics</b> (duration, level of discomfort, patient position, surgical support). [[K7 s. 1773]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Infrastructure and equipment standards (Table 44–9) [[K7 s. 1773]]</th><th>Space, emergency preparedness and management standards [[K7 s. 1773]]</th></tr></thead><tbody>
<tr><td>Reliable oxygen source with backup</td><td>Adequate space for anaesthesia personnel and equipment</td></tr>
<tr><td>Suction device</td><td>Resuscitation trolley, defibrillator and emergency drugs</td></tr>
<tr><td>Scavenging system for waste gases</td><td>Reliable means of two-way communication</td></tr>
<tr><td>Adequate monitoring equipment</td><td>Compliance with applicable facility and safety regulations</td></tr>
<tr><td>Safe electrical sockets</td><td>Appropriate post-anaesthesia management</td></tr>
<tr><td>Adequate lighting and battery backup</td><td>The same standard of care as in the operating theatre everywhere [[K7 s. 1772]]</td></tr>
</tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl21b-sedasyon"><h2>The sedation depth continuum, practitioners without anaesthesia qualifications and complications</h2>
<p class="intro">Non-anaesthesia personnel are providing sedation more frequently. They must be able to rescue patients if light or moderate sedation deepens unintentionally. [[K7 s. 1773–1774]]</p>
${kl21bSekil('sedasyon', 'Depth-of-sedation continuum and rescue threshold', 'Select a level: the stimulus required, pharyngeal lumen, capnogram and arterial pressure trace change with depth; rescue skills come into play in deep sedation and general anaesthesia. [[K7 s. 1774]]', 'Definitions of the levels are from Table 44–10 [[K7 s. 1774]]; the lumen size and waveform amplitudes are schematic, and the book gives no numerical values.')}
<p>In the endoscopy unit and the emergency department, personnel without specialist qualifications in anaesthesia increasingly give sedation with a variety of agents; according to some reports, in about 40% of procedures in the USA, sedation and analgesia are given by non-anaesthesia practitioners. [[K7 s. 1773]] The ASA guidelines and the Joint Commission define the process from minimal sedation to general anaesthesia as a continuum of depth. [[K7 s. 1774]] The Centers for Medicare and Medicaid Services (CMS) requires that all sedation practice in a hospital be directed by a physician, usually the chief of anaesthesia services. [[K7 s. 1774]]</p>
<p>Anaesthetists therefore not only give anaesthesia themselves in remote units, but also establish policies and quality assurance review mechanisms so that non-anaesthesia practitioners can work safely and lawfully. [[K7 s. 1774]] These policies ensure rescue skills if light or moderate sedation progresses unintentionally to deep sedation or general anaesthesia: practitioners must know how to reverse benzodiazepines and opioids, provide airway support with bag and mask and use airway adjuncts; the anaesthesia team who can rescue the airway must be able to arrive in time. [[K7 s. 1774]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Level [[K7 s. 1774]]</th><th>Responsiveness</th><th>Airway</th><th>Spontaneous ventilation</th><th>Cardiovascular function</th></tr></thead><tbody>
<tr><td><b>Minimal</b></td><td>Normal response to verbal stimulation</td><td>Unaffected</td><td>Unaffected</td><td>Unaffected</td></tr>
<tr><td><b>Moderate</b></td><td>Purposeful response to verbal or tactile stimulation</td><td>No intervention required</td><td>Adequate</td><td>Usually maintained</td></tr>
<tr><td><b>Deep</b></td><td>Purposeful response after repeated or painful stimulation</td><td>Intervention may be required</td><td>May be inadequate</td><td>Usually maintained</td></tr>
<tr><td><b>General anaesthesia</b></td><td>Not rousable, even to painful stimulation</td><td>Intervention often required</td><td>Frequently inadequate</td><td>May be impaired</td></tr>
</tbody></table></div>
<h3>Complications associated with sedation and analgesia (Table 44–11)</h3>
<div class="cols-3">
<div class="card"><h4>Airway</h4><ul>
<li>Airway obstruction [[K7 s. 1774]]</li>
<li>Aspiration [[K7 s. 1774]]</li>
<li>Regurgitation [[K7 s. 1774]]</li>
<li>Dental and soft tissue injury [[K7 s. 1775]]</li>
</ul></div>
<div class="card"><h4>Respiratory and cardiovascular</h4><ul>
<li>Respiratory depression [[K7 s. 1775]]</li>
<li>Hypoxaemia, hypercarbia and apnoea [[K7 s. 1775]]</li>
<li>Hypotension [[K7 s. 1775]]</li>
<li>Cardiac arrhythmias [[K7 s. 1775]]</li>
</ul></div>
<div class="card"><h4>Neurological and other</h4><ul>
<li>Deeper level of sedation and unresponsiveness [[K7 s. 1775]]</li>
<li>Unwanted patient movement [[K7 s. 1775]]</li>
<li>Drug interactions and adverse reactions [[K7 s. 1775]]</li>
<li>Unanticipated hospital admission [[K7 s. 1775]]</li>
</ul></div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl21b-birimler"><h2>Endoscopy, invasive cardiology, ECT and intensive care units</h2>
<p class="intro">Each NORA unit has a different patient profile and procedure-specific hazard; discharge or admission after the procedure and safe transfer must be coordinated by the anaesthetist. [[K7 s. 1775–1778]]</p>
${kl21bSekil('birimler', 'Hazards specific to NORA units', 'Select a unit: the airway narrowing with sedation in endoscopy, the TAVR catheter, perforation and tamponade during ablation, ICD testing, cardioversion with TOE and the ETCO₂ rule in bedside tracheostomy are shown with the monitor trace. [[K7 s. 1776–1778]]', 'Schematic sections and monitor traces; waveform amplitudes and durations are representative. For ECT, see the card in the text. [[K7 s. 1778]]')}
<p>Requests for anaesthesia come from different units throughout the hospital; discharge or admission of the patient to the ward after the procedure requires appropriate coordination in terms of post-anaesthesia care or safe transfer from the remote unit. [[K7 s. 1775]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>NORA unit (Table 44–12) [[K7 s. 1776]]</th><th>Commonly performed procedures [[K7 s. 1776]]</th></tr></thead><tbody>
<tr><td>Radiology</td><td>Neurointerventional radiology, vascular radiology, MRI/CT, PET scan</td></tr>
<tr><td>Endoscopy unit</td><td>Gastrointestinal endoscopy, bronchoscopy</td></tr>
<tr><td>Intensive care unit (ICU)</td><td>Tracheostomy, percutaneous gastrostomy, intracranial/other catheter placement, abdominal/pelvic explorations</td></tr>
<tr><td>Invasive cardiology</td><td>Cardiac catheterisation laboratory, cardioversion, electrophysiology unit</td></tr>
<tr><td>Radiotherapy</td><td>Radiotherapy procedures</td></tr>
<tr><td>Emergency medicine unit</td><td>Emergency department procedures</td></tr>
<tr><td>Psychiatry</td><td>Electroconvulsive therapy (ECT) unit</td></tr>
<tr><td>Urology</td><td>Lithotripsy</td></tr>
<tr><td>Dental surgery</td><td>Dental surgical procedures</td></tr>
</tbody></table></div>
<div class="cols">
<div class="card"><h4>GI endoscopy and cardiac catheterisation</h4><ul>
<li><b>GI endoscopy:</b> In addition to healthy individuals attending for routine diagnostic screening, there are seriously ill patients with fulminant cholangitis, sepsis, gastrointestinal bleeding or obstruction; the patient's current illness, comorbidities and the type of procedure determine both the anaesthetic technique (sedation or general anaesthesia) and the monitoring. [[K7 s. 1776]]</li>
<li><b>Catheterisation laboratories and hybrid theatres:</b> Cardiologists give sedation for routine catheterisation without an anaesthetist; for significant comorbidities such as morbid obesity, a qualified anaesthesia practitioner is required. [[K7 s. 1776–1777]] Aortic stents sometimes require general anaesthesia; hybrid operating theatres allow open and catheter-based vascular repairs. [[K7 s. 1777]] Transcatheter aortic valve replacement (TAVR) is increasingly managed with local anaesthesia + sedation; the choice is determined by institutional protocols and patient characteristics. [[K7 s. 1777]]</li>
</ul></div>
<div class="card"><h4>EP, ICD testing and cardioversion</h4><ul>
<li><b>EP ablation:</b> Catheter-based arrhythmia ablation often requires general anaesthesia or deep sedation; heart failure creates haemodynamic difficulty, and <b>sudden hypotension may herald pericardial tamponade due to cardiac perforation by the catheter</b>. [[K7 s. 1777]] Because anaesthetic agents can affect arrhythmia inducibility, most units have established protocols according to the rhythm to be ablated. [[K7 s. 1777]]</li>
<li><b>ICD and cardioversion:</b> After ICD placement, testing is done by inducing ventricular fibrillation; because the defibrillation shock is frightening and very uncomfortable, deeper sedation is required for testing. [[K7 s. 1777]] For cardioversion in atrial fibrillation, short-acting IV anaesthetics are given; TOE is often required beforehand to exclude a left atrial appendage clot, and the anaesthesia team may also provide sedation for this; whether the patient needs sedation or general anaesthesia with or without intubation is decided by routine patient assessment. [[K7 s. 1777]]</li>
</ul></div>
</div>
<div class="cols">
<div class="card"><h4>Electroconvulsive therapy (ECT)</h4><p>ECT anaesthesia is provided in a separate unit within the psychiatry department or in a monitored area such as the PACU. [[K7 s. 1778]] Patient comorbidities, interactions with various psychotropic drugs, repeated multiple anaesthetics and the effects of anaesthetic agents on the quality of ECT must be considered together. [[K7 s. 1778]]</p></div>
<div class="card"><h4>Intensive care unit (ICU)</h4><p>Bedside tracheostomy, urgent chest/abdominal exploration and GI endoscopy are performed for patients too critically ill to tolerate transfer to the operating theatre. [[K7 s. 1778]] The ICU ventilator and monitors are generally used; IV agents with muscle relaxants are typically chosen. [[K7 s. 1778]] In bedside tracheostomy, <b>the endotracheal tube is not withdrawn from the trachea until end-tidal CO₂ is measured from the newly placed tracheostomy tube</b>. [[K7 s. 1778]]</p></div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl21b-mrg"><h2>Safety in MRI, CT and neurointerventional radiology</h2>
<p class="intro">Excluding ferromagnetic objects from the MRI environment, choosing MR-compatible anaesthesia equipment and screening for implants are the basic safety requirements. [[K7 s. 1778]]</p>
${kl21bSekil('mrg', 'Successive safety zones and equipment layout in the MRI unit', 'Schematic drawing. Touch the numbered rooms and equipment to explore MRI and NORA safety principles. [[K7 s. 1773]][[K7 s. 1778]]', 'Schematic floor plan; room and equipment sizes are not to scale.')}
<p>Children, and adults with claustrophobia, developmental disability, or inability to remain still or lie flat, require sedation or anaesthesia for MRI and CT imaging; painful CT-guided biopsies and ablative procedures may also require anaesthetic management. [[K7 s. 1777]] The anaesthetic technique depends on the procedure and the patient's comorbidities. [[K7 s. 1778]] The scanner magnet, RF coils and quench physics are covered in a separate physics lesson and are not repeated here; on the floor plan you can follow the layout of the outer reception, pre-scan preparation, control/monitoring and scan room. <a href="#/dersler/fizik/25">MRI physics and quench safety →</a></p>
<ul>
<li><b>Ferromagnetic hazard:</b> All ferromagnetic materials must be kept away from the magnetic field, and institutional policies and training protocols must be applied to prevent disasters such as oxygen cylinders being projected into the scanner. [[K7 s. 1778]]</li>
<li><b>Equipment compatibility and airway:</b> All anaesthesia equipment must be compatible with the magnet used; depending on the patient's comorbidities and practitioner preference, in addition to deep sedation, general anaesthesia with intubation or supraglottic airway approaches may be used. [[K7 s. 1778]]</li>
<li><b>Implant screening:</b> Patients should not have implants that could interact with the magnet, such as pacemakers, vascular clips, ICDs and infusion pumps. [[K7 s. 1778]]</li>
<li><b>Neurointerventional radiology:</b> Coil occlusion/embolisation of cerebral aneurysms and arteriovenous malformations, and stent placement and clot retrieval in acute ischaemic stroke, often require general anaesthesia and tight blood pressure control. [[K7 s. 1777–1778]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book states that the patient should not have a pacemaker, vascular clip, ICD or infusion pump that could interact with the magnet; current safety standards, however, rather than treating an implant alone as an absolute prohibition, are based on verifying the device's <i>MR Safe</i> or <i>MR Conditional</i> class, meeting the manufacturer's conditions for a conditional device, and not assuming a device of unknown status to be safe.</div>
</section>

<section class="wrap blk ders-sec" id="kl21b-tips"><h2>TIPS in the radiology unit and case discussion</h2>
<p class="intro">Patients scheduled for TIPS for portal hypertension are often hypovolaemic with marked ascites and at risk of oesophageal variceal bleeding and aspiration, so general anaesthesia with intubation is preferred. [[K7 s. 1778–1779]]</p>
${kl21bSekil('tips', 'Portal flow before and after TIPS', 'Compare flow through the sinusoidal network with flow through the stent. [[K7 s. 1779–1780]]', 'IVC denotes the inferior vena cava. Flow velocities and vessel diameters are schematic. [[K7 s. 1779]] Approximately 8 L of ascitic fluid was drained in this case. [[K7 s. 1780]]')}
<div class="card"><h4>Case summary: urgent TIPS and 8 L paracentesis in decompensated cirrhosis</h4>
<p>A 58-year-old woman on the liver transplant list, with decompensated cryptogenic cirrhosis and refractory ascites, is scheduled for urgent TIPS. [[K7 s. 1779]] In TIPS, a catheter, usually advanced through the internal jugular vein, is directed to the liver, and an intrahepatic expandable stent creates a low-resistance channel between the portal vein and the hepatic vein. [[K7 s. 1779]] Haemodynamically, this channel diverts portal flow partly or completely past the hepatic sinusoids into the inferior vena cava and the systemic circulation, immediately reducing portal pressure. [[K7 s. 1779]] In the case, rapid sequence induction with etomidate, fentanyl and suxamethonium was performed and atraumatic intubation achieved; before the stent was placed, the radiologist drained about 8 L of ascitic fluid. [[K7 s. 1780]]</p>
</div>
<div class="cols">
<div class="card"><h4>Indications for TIPS [[K7 s. 1779]]</h4><ul>
<li>Variceal bleeding not controlled by endoscopic/medical treatment</li>
<li>Refractory ascites and hepatic hydrothorax</li>
<li>Budd–Chiari syndrome</li>
<li>Hepatorenal syndrome and hepatopulmonary syndrome</li>
<li>Bridge to liver transplantation</li>
</ul></div>
<div class="card"><h4>Contraindications to TIPS [[K7 s. 1779]]</h4><ul>
<li>Primary prevention of variceal bleeding</li>
<li>Congestive heart failure, severe pulmonary hypertension and tricuspid regurgitation</li>
<li>Severe liver failure and hepatocellular carcinoma</li>
<li>Active intrahepatic or systemic infection</li>
<li>Severe coagulopathy or thrombocytopenia</li>
</ul></div>
</div>
<p>TIPS can be performed under moderate sedation, MAC or general anaesthesia; however, because of the need for prolonged immobility, the possible risk of aspiration and significant comorbidities, general anaesthesia is often recommended. [[K7 s. 1779]] Preoperative assessment considers the risk of aspiration, GI bleeding, reduced functional residual capacity (FRC) due to ascites, pleural effusions, coagulopathy, thrombocytopenia and hepatic encephalopathy; intraoperatively, careful haemodynamic monitoring, usually with an arterial catheter, frequent blood gas, electrolyte and coagulation measurements, and the altered drug pharmacokinetics due to liver failure are taken into account. [[K7 s. 1779–1780]] <a href="#/dersler/klinik/13b">Anaesthesia in liver disease →</a></p>
<div class="note"><b>Warning on large-volume paracentesis.</b> Although a large-volume paracentesis such as 8 L is considered relatively safe and effective, it can cause paracentesis-induced circulatory dysfunction, characterised by marked activation of the renin–angiotensin axis and worsening of the existing arteriolar vasodilatation in cirrhotic patients; administering albumin can reduce these haemodynamic effects. [[K7 s. 1780]]</div>
</section>

<section class="wrap blk ders-sec" id="kl21b-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl21b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl21b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl21b-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="kl21b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A patient with claustrophobia and a history of heart failure is referred for an MRI scan, and the next day a cirrhotic patient with refractory ascites is referred for an urgent TIPS procedure in the radiology unit. [[K7 s. 1777–1780]] What basic safety standards would you look for in NORA units, and how would you manage these two patients?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li>Knowing that NORA patients are often seriously ill inpatients and that the working space is cramped, I would bring the standard of care to the level of the operating theatre: I would ensure an O₂ source with backup, suction, scavenging of waste gases, adequate monitoring, safe electrical sockets, battery-backed lighting, a resuscitation trolley/defibrillator and two-way communication. [[K7 s. 1772–1773]]</li>
<li>I would perform the risk assessment under the headings of patient (comorbidity, airway, fasting, monitoring), environment (anaesthesia/emergency equipment, magnetic/radiation hazards) and procedure (duration, discomfort, position, surgical support). [[K7 s. 1773]]</li>
<li>For the MRI patient, I would keep all ferromagnetic materials (e.g. oxygen cylinders) away from the magnetic field, use MR-compatible anaesthesia equipment and ask about implants that could interact with the magnet; I would choose deep sedation or general anaesthesia with intubation/a supraglottic airway. [[K7 s. 1778]]</li>
<li>For the TIPS patient, I would assess aspiration, variceal bleeding, low FRC due to ascites, pleural effusion, coagulopathy, thrombocytopenia and encephalopathy; I would plan general anaesthesia with intubation (rapid sequence induction), arterial catheter monitoring and frequent blood gas/electrolyte/coagulation checks. [[K7 s. 1778–1780]]</li>
<li>If a large-volume paracentesis (e.g. 8 L) is performed before the procedure, I would plan albumin support to mitigate the circulatory dysfunction due to renin–angiotensin activation and increased vasodilatation. [[K7 s. 1780]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw the ASA sedation depth continuum (Minimal → Moderate → Deep → General anaesthesia) as a table with the columns responsiveness, airway, spontaneous ventilation and cardiovascular function; then explain exclusion of ferromagnetic objects, MR-compatible equipment and implant screening in the MRI unit on a schematic layout. [[K7 s. 1774]][[K7 s. 1778]]</div>
<h3>Follow-up questions</h3>
<ul>
<li>What rescue requirements are mandatory for non-anaesthesia personnel giving sedation in endoscopy?</li>
<li>Which complication comes to mind first when sudden hypotension develops during EP ablation?</li>
<li>When can the endotracheal tube be withdrawn during bedside tracheostomy in the ICU?</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="kl21b-ozet"><h2>Summary</h2>
<ul class="ozet">
<li>In NORA the standard of care is the same as in the operating theatre; because of the cramped space, limited access to the patient and untrained staff, planning in advance is essential. [[K7 s. 1772–1773]]</li>
<li>In ASA Closed Claims data, NORA injuries are more severe, and more than half occur during MAC, especially with inadequate oxygenation/ventilation in endoscopy. [[K7 s. 1773]]</li>
<li>Non-anaesthesia sedation practitioners must know how to reverse benzodiazepines/opioids if sedation deepens unintentionally, provide bag–mask support and use airway adjuncts. [[K7 s. 1774]]</li>
<li>Sudden hypotension in EP ablation suggests pericardial tamponade; deeper sedation is needed during VF and shock in ICD testing, and in bedside tracheostomy the ETT must be left in place until ETCO₂ is seen from the new tube. [[K7 s. 1777–1778]]</li>
<li>In MRI, ferromagnetic objects are excluded, compatible anaesthesia equipment is used and implants are screened; neurointerventional procedures require tight blood pressure control. [[K7 s. 1778]]</li>
<li>In TIPS, general anaesthesia with intubation, arterial monitoring and albumin support against the circulatory dysfunction due to large-volume paracentesis are important. [[K7 s. 1778–1780]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="21b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/21a">← Day-case anaesthesia: patient selection (OSA/obesity), management and discharge</a><a href="#/dersler/klinik/22a">Next: Role of neuraxial blocks and vertebral canal–spinal cord anatomy →</a></nav>
</section>`
};
