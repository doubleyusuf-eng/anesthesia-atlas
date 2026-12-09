VERI.sorular = VERI.sorular || {};
VERI.sorular['rs02c-1'] = {
  no: 1, kok: 'Synchronised cardioversion', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 2406–2407]]',
  onermeler: [
    { t: 'Synchronisation delivers the energy just before the R wave.', d: false, n: 'The device delivers the energy just after the R wave. [[K7 s. 2406]]' },
    { t: 'Unstable atrial flutter is an indication for synchronised cardioversion.', d: true, n: 'Synchronised shock is recommended in unstable flutter and atrial fibrillation. [[K7 s. 2406]]' },
    { t: 'Use the energy setting recommended for the device for the first shock.', d: true, n: 'The manufacturer-recommended energy is used to increase the chance of success of the first shock. [[K7 s. 2407]]' },
    { t: 'A shock is expected to terminate multifocal atrial tachycardia with an automatic focus.', d: false, n: 'The focus depolarises rapidly and spontaneously; a shock may increase the rate. [[K7 s. 2406]]' },
    { t: 'Resynchronisation is needed after every synchronised shock.', d: true, n: 'Most devices return to unsynchronised mode after a shock. [[K7 s. 2407]]' }
  ]
};
VERI.sorular['rs02c-2'] = {
  no: 2, kok: 'Managing tachycardia with a pulse', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 2413–2414]]',
  onermeler: [
    { t: 'In the algorithm, a QRS of 0.12 seconds is considered wide.', d: true, n: 'The wide-QRS branch begins when the duration reaches 0.12 seconds. [[K7 s. 2413]]' },
    { t: 'Stable, irregular wide-complex tachycardia enters the adenosine branch.', d: false, n: 'In the wide-QRS branch, adenosine is considered only for a regular, monomorphic rhythm. [[K7 s. 2413]]' },
    { t: 'In stable wide-complex tachycardia, the upper limit of the procainamide loading dose is 17 mg/kg.', d: true, n: 'Loading stops when this total dose is reached, even if the arrhythmia has not been suppressed. [[K7 s. 2414]]' },
    { t: 'Prolonged QT is a reason to choose a sotalol infusion.', d: false, n: 'The source advises avoiding sotalol in prolonged QT. [[K7 s. 2414]]' },
    { t: 'The first dose of adenosine is 12 mg.', d: false, n: 'The first rapid IV dose is 6 mg; if needed, the second dose is 12 mg. [[K7 s. 2414]]' }
  ]
};
VERI.sorular['rs02c-3'] = {
  no: 3, kok: 'After return of circulation and in traumatic arrest', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 2415–2418]]',
  onermeler: [
    { t: 'In K7, the lower limit of the SpO₂ target after return of circulation is 98%.', d: false, n: 'The range in the figure is 92–98%. [[K7 s. 2415]]' },
    { t: 'In a patient who does not obey commands, the book includes brain CT in the assessment.', d: true, n: 'The algorithm includes brain CT and EEG monitoring for comatose patients. [[K7 s. 2415]]' },
    { t: 'In trauma, coexisting hypovolaemia may mask the signs of tamponade.', d: true, n: 'In hypovolaemic shock, many of the expected signs of tamponade may be hidden. [[K7 s. 2417]]' },
    { t: 'Hypotension may develop while the pneumatic antishock garment is being gradually deflated.', d: true, n: 'Even after haemodynamics have improved, pressure may fall markedly when the garment is deflated. [[K7 s. 2418]]' },
    { t: 'In traumatic arrest, ultrasound should not interrupt chest compressions.', d: true, n: 'Bedside ultrasound for pneumothorax and tamponade is performed without interrupting compressions. [[K7 s. 2417]]' }
  ]
};

// Her seçim üstteki bulguyu alttaki karar ve kaynaklı gerekçe ile eşler.
const RS02C_DALLAR = {
  arrest: [
    ['PEA', 'No pulse · no VT/VF', 'CPR + reversible cause', 'Absence of a pulse while the monitor shows a rhythm other than ventricular tachycardia (VT) or ventricular fibrillation (VF) is pulseless electrical activity (PEA). [[K7 s. 2408]] Give adrenaline as a 1 mg IV bolus and repeat every 3–5 min. [[K7 s. 2408]]'],
    ['Asystole', 'Asystole', 'CPR + assess its effectiveness', 'In the K7 asystole diagram, adrenaline 1 mg IV is given every 3–5 min. [[K7 s. 2410]] The same figure shows vasopressin 40 units as a single-dose alternative. [[K7 s. 2410]]'],
    ['Asystole persists', 'Asystole despite resuscitation', 'Quality, atypical features and support', 'Ask whether resuscitation should be stopped, and reassess the quality of CPR and atypical clinical features. [[K7 s. 2410]] If termination is being considered, ask whether the conditions supporting this decision are present. [[K7 s. 2410]]']
  ],
  bradi: [
    ['Perfusion maintained', 'No deterioration due to bradycardia', 'Monitor and observe', 'Interpret the heart rate together with the patient’s clinical state and treat the underlying cause. [[K7 s. 2412]]'],
    ['Perfusion impaired', 'Persistent bradycardia + deterioration', 'Atropine', 'Give atropine if bradycardia causes hypotension, an acute change in consciousness, signs of shock, ischaemic chest discomfort or acute heart failure. [[K7 s. 2412]]'],
    ['Atropine ineffective', 'Deterioration despite atropine', 'Pacing or infusion', 'Options are transcutaneous pacing, dopamine infusion or adrenaline infusion. [[K7 s. 2412]] Expert consultation and transvenous pacing are considered. [[K7 s. 2412]]']
  ],
  taki: [
    ['Unstable', 'Deterioration due to tachycardia', 'Synchronised cardioversion', 'Consider sedation and perform synchronised cardioversion. [[K7 s. 2413]] Adenosine may also be considered for a regular narrow-complex rhythm. [[K7 s. 2413]]'],
    ['Stable · narrow', 'QRS < 0.12 s', 'Vagal manoeuvre', 'Options are vagal manoeuvres, adenosine if the rhythm is regular, and a beta-blocker or calcium channel blocker. [[K7 s. 2413]] Consider expert consultation. [[K7 s. 2413]]'],
    ['Stable · wide', 'QRS ≥ 0.12 s', 'Assess morphology and regularity', 'Consider an antiarrhythmic infusion and expert consultation. [[K7 s. 2413]] In this branch, adenosine may be considered only if the rhythm is both regular and monomorphic. [[K7 s. 2413]]'],
    ['Refractory', 'Resistance to cardioversion', 'Review the cause and the shock energy', 'Consider the underlying cause, the need to increase the energy of the next shock, adding an antiarrhythmic, and expert consultation. [[K7 s. 2413]]']
  ],
  sync: [
    ['Preparation', 'Consciousness and clinical course', 'Sedation and monitoring', 'Sedate the conscious patient unless there is instability or rapid deterioration. [[K7 s. 2406]] Switch on the monophasic or biphasic defibrillator, connect the monitor leads, confirm that the rhythm is displayed correctly and apply the adhesive pads. [[K7 s. 2406]]'],
    ['R marker', 'Switch on synchronisation', 'Confirm the marker on every R wave', 'Turn on sync mode and look for R markers on the monitor. [[K7 s. 2406]] If necessary, adjust the gain until every R wave is marked. [[K7 s. 2407]]'],
    ['Charge and shock', 'Select the energy appropriate to the device', 'Warn the team → charge → stand clear → deliver shock', 'For the first shock, select the energy recommended for the device and warn the team to stand clear before charging. [[K7 s. 2407]] Press the charge button. Once the device is charged, confirm that everyone is clear of the patient, then press the shock button. [[K7 s. 2407]]'],
    ['After the shock', 'Check the rhythm on the monitor', 'Sync for the next synchronised shock', 'If tachycardia persists, increase the energy according to the manufacturer’s recommendation and switch sync mode on again after every synchronised shock. [[K7 s. 2407]] Because most devices return to unsynchronised mode, immediate defibrillation is possible if cardioversion causes VF. [[K7 s. 2407]]']
  ],
  bakim: [
    ['Initial stabilisation', 'Return of spontaneous circulation', 'Airway, ventilation and pressure', 'In a patient not yet intubated, place the endotracheal tube early. [[K7 s. 2415]] Initial targets are a respiratory rate of 10/min, SpO₂ 92–98%, PaCO₂ 35–45 mmHg, systolic pressure >90 mmHg and mean arterial pressure >65 mmHg. [[K7 s. 2415]]'],
    ['Heart', '12-lead ECG + haemodynamics', 'Assess for urgent cardiac intervention', 'Consider urgent cardiac intervention for ST-elevation myocardial infarction, cardiogenic instability or the need for mechanical circulatory support. [[K7 s. 2415]]'],
    ['Obeys commands', 'Awake and obeys commands', 'Intensive care and treatment of the cause', 'Continue intensive care management, treat rapidly reversible causes and obtain specialist support for ongoing care. [[K7 s. 2415]]'],
    ['Does not obey commands', 'Comatose', 'Temperature management + brain CT + EEG', 'In the 2020 diagram reproduced in K7, targeted temperature management is started as soon as possible. [[K7 s. 2415]] The target is 32–36 °C for 24 h using a cooling device with feedback; brain CT is obtained and EEG is monitored. [[K7 s. 2415]]']
  ]
};
const rs02cDipnot = {arrest:'The strips are schematic. [[K7 s. 2408]] [[K7 s. 2410]]', bradi:'The ECG example is schematic. [[K7 s. 2412]]', taki:'The ECG examples are schematic. [[K7 s. 2413]]', sync:'The traces are schematic. The onset of the energy trace shows the timing of the shock. [[K7 s. 2406–2407]]', bakim:'The heart and brain are assessed simultaneously. [[K7 s. 2415]]'};
const rs02cSekil = (id, baslik) => `<div class="viz rs02c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02c_${id}">${(id === 'sync' ? [] : RS02C_DALLAR[id] || []).map(([ad,,,metin]) => '<p><b>'+ad+'</b> · '+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${rs02cDipnot[id] ? '<p class="viz-foot">'+rs02cDipnot[id]+'</p>' : ''}</div>`;
const RS02C_NAV = [
  ['arrest','Pulseless rhythm'], ['bradi','Bradycardia'], ['taki','Tachycardia'], ['sync','Cardioversion'],
  ['bakim','Post-arrest'], ['vaka','Trauma case'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/resus/02c'] = {
  grup: 'dersler', eyebrow: 'Resuscitation · Chapter 2 · Lesson 02c', baslik: 'Resuscitation algorithms and post-cardiac arrest care',
  lede: 'There is a rhythm on the monitor. Is there a pulse too? The team leader uses the patient’s history, examination findings and ECG diagnosis to guide electrical and drug therapy. [[K7 s. 2405]]',
  html: `<nav class="wrap ders-nav" aria-label="Lesson sections">${RS02C_NAV.map(([id,ad]) => '<button type="button" data-scroll="rs02c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="rs02c-arrest"><h2>If there is no pulse, identify the rhythm on the monitor</h2>
<p class="intro">In PEA and asystole, the first steps are to check responsiveness, call the emergency team, start compressions and open the airway, giving 2 breaths for every 30 compressions. [[K7 s. 2408]] [[K7 s. 2410]]</p>
${rs02cSekil('arrest','Select the rhythm in the pulseless patient')}
<ul><li><b>Secondary assessment.</b> Obtain IV or intraosseous access, give drugs, and monitor the rhythm and the effectiveness of CPR. [[K7 s. 2408]] [[K7 s. 2410]] One of the book’s indicators of effectiveness is an end-tidal CO₂ pressure above 10 mmHg. [[K7 s. 2408]] [[K7 s. 2410]]</li>
<li><b>Airway.</b> In the diagrams, the time for placing an advanced airway is &lt;10 seconds. [[K7 s. 2408]] [[K7 s. 2410]] Check the position with clinical findings and a confirmation device, then secure the airway. [[K7 s. 2408]] [[K7 s. 2410]]</li>
<li><b>The Hs.</b> Look for hypovolaemia, hypoxia, hydrogen ion excess (acidosis), hyperkalaemia or hypokalaemia, and hypothermia. [[K7 s. 2408]]</li>
<li><b>The Ts.</b> Consider toxins (drug overdose, accidental exposure), cardiac tamponade, tension pneumothorax, coronary thrombosis and pulmonary thromboembolism. [[K7 s. 2408]]</li></ul>
<p>For the algorithm for shockable rhythms, return to the lesson on <a href="#/dersler/resus/02b">defibrillation and resuscitation drugs</a>. [[K7 s. 2405]]</p>
<p>The book discusses staff safety and the ethical limits of conversations about do-not-resuscitate decisions during the COVID-19 pandemic. [[K7 s. 2405]] At the time of writing, the book reported no accepted modifications to advanced cardiac life support specifically for infected patients. [[K7 s. 2405–2406]]</p>
<div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The asystole diagram in the book shows vasopressin (40 units) as an alternative to adrenaline. Since 2015, vasopressin has not been in the AHA algorithms; adrenaline is used as the vasopressor in cardiac arrest.</div></section>
<section class="wrap blk ders-sec" id="rs02c-bradi"><h2>Is the bradycardia with a pulse impairing perfusion?</h2>
<p class="intro">In bradyarrhythmia the rate is typically below 50/min, but the treatment branch is determined by the signs the persisting rhythm causes in the patient. [[K7 s. 2412]]</p>
${rs02cSekil('bradi','Select the clinical effect of the bradycardia')}
<p>Keep the airway open, support breathing when necessary and give oxygen in hypoxaemia. [[K7 s. 2412]] Monitor the rhythm, blood pressure and oxygen saturation, and obtain IV access. [[K7 s. 2412]] Look for hypoxia and toxic causes, and record a 12-lead ECG if available, but do not delay treatment. [[K7 s. 2412]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-taki"><h2>In tachycardia with a pulse, instability first, then the QRS</h2>
<p class="intro">In tachyarrhythmia the rate is typically ≥150/min. [[K7 s. 2413]] Assess whether hypotension, an acute change in consciousness, shock, ischaemic chest discomfort or acute heart failure is caused by the persisting tachycardia. [[K7 s. 2413]]</p>
${rs02cSekil('taki','Choose the pathway by perfusion and QRS width')}
<p>While investigating and treating the cause, protect the airway, support breathing if necessary and give oxygen in hypoxaemia. [[K7 s. 2413]] Monitor the rhythm, blood pressure and oxygen saturation by pulse oximetry, obtain IV access and record a 12-lead ECG if available. [[K7 s. 2413]]</p>
<h3>When a drug is chosen, check the dose and the stopping criterion</h3>
<ul class="rs02c-kartlar"><li><b>Adenosine.</b> The first dose is a rapid 6 mg IV bolus, followed by a saline flush. [[K7 s. 2414]] If needed, the second dose is 12 mg. [[K7 s. 2414]]</li>
<li><b>Stable wide QRS · procainamide.</b> Give the IV loading infusion at 20–50 mg/min. [[K7 s. 2414]] Stop the loading infusion if the arrhythmia is suppressed, hypotension develops, the QRS duration increases by more than 50%, or the total dose reaches 17 mg/kg. [[K7 s. 2414]] Maintenance is 1–4 mg/min; avoid using it in prolonged QT or congestive heart failure. [[K7 s. 2414]]</li>
<li><b>Stable wide QRS · amiodarone.</b> Give the first 150 mg IV over 10 min. [[K7 s. 2414]] If VT recurs, repeat if necessary, then switch to maintenance of 1 mg/min for the first 6 h. [[K7 s. 2414]]</li>
<li><b>Stable wide QRS · sotalol.</b> 100 mg (1.5 mg/kg) is given IV over 5 min; avoid in prolonged QT. [[K7 s. 2414]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02c-sync"><h2>Timing of the synchronised shock</h2>
<p class="intro">A defibrillator in synchronised mode delivers the energy through adhesive electrodes or hand-held paddles just after the R wave of the QRS. [[K7 s. 2406]]</p>
<ul>${RS02C_DALLAR.sync.map(([ad,,,metin]) => '<li><b>'+ad+'.</b> '+metin+'</li>').join('')}</ul>
${rs02cSekil('sync','Read the ECG and the shock output on the same timeline')}
${rs02cSekil('cihaz','Monitor and the pads that deliver the shock')}
<p>Synchronised cardioversion is preferred when a patient with a pulse has symptomatic, unstable re-entrant supraventricular tachycardia or symptomatic, unstable VT, and is also recommended in unstable atrial fibrillation and flutter. [[K7 s. 2406]] In junctional tachycardia and in ectopic or multifocal atrial tachycardia, the cells depolarise rapidly and spontaneously. [[K7 s. 2406]] A shock usually cannot silence this automatic focus and may increase the rate. [[K7 s. 2406]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-bakim"><h2>When circulation returns, assess the heart and brain together</h2>
<p class="intro">Return of spontaneous circulation (ROSC) begins the transition from initial stabilisation to intensive care management. [[K7 s. 2406]] Decisions on cardiac intervention and neuroprotection are addressed simultaneously. [[K7 s. 2415]]</p>
${rs02cSekil('bakim','Review the post-ROSC targets and how management depends on the level of consciousness')}
<p>Monitor core temperature continuously from the oesophagus, rectum or bladder. [[K7 s. 2415]] Maintain normoxia, normocapnia and euglycaemia, apply lung-protective ventilation, and monitor the EEG continuously or intermittently. [[K7 s. 2415]] Look again for reversible H and T causes whether or not the patient obeys commands. [[K7 s. 2415]]</p>
<div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives temperature management at 32–36 °C for 24 h. The current ERC-ESICM 2021 guideline recommends preventing fever (&gt;37.7 °C) for at least 72 h in the comatose patient.</div>
<p>Holding a debriefing with team members after the event aims to ease the emotional and psychological burden and to improve teamwork in later resuscitations. [[K7 s. 2406]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-vaka"><h2>Case · Sinus rhythm is present, arterial pressure cannot be measured</h2>
<div class="card"><p>A 16-year-old male patient with multiple penetrating wounds of the thorax and abdomen is brought for emergency laparotomy and thoracotomy. [[K7 s. 2416]] He was intubated at the scene, fluids were started through two large-bore lines and a pneumatic antishock garment was inflated. [[K7 s. 2416]] In the operating theatre he is ventilated with a bag-valve device; the rhythm is sinus tachycardia (128/min) and the blood pressure is too low to measure. [[K7 s. 2416]]</p></div>
${rs02cSekil('giysi','Compression zones of the pneumatic antishock garment')}
<ul><li><b>First response.</b> If arterial pressure is not enough to perfuse vital organs, start external chest compressions immediately. [[K7 s. 2416]] Confirm tube position by auscultation and, if available, quantitative waveform capnography, and give 100% oxygen. [[K7 s. 2416]] Capnography also helps to assess the effectiveness of CPR. [[K7 s. 2416]]</li>
<li><b>Absent pulse in sinus rhythm.</b> Consider severe hypovolaemia, tamponade, ventricular rupture, dissecting aortic aneurysm, tension pneumothorax, severe hypoxaemia and acidosis, or pulmonary embolism, and give adrenaline 1 mg IV. [[K7 s. 2416]]</li>
<li><b>Most likely cause.</b> The pattern of injury suggests hypovolaemia; in this case the book calls a collapsed vena cava on bedside abdominal ultrasound pathognomonic for hypovolaemia. [[K7 s. 2416]] While the team gives warmed fluid with a pump or rapid infusion device, additional access can be obtained. [[K7 s. 2416]] Until blood products are ready, 5% albumin or Ringer’s lactate can be used, and the <a href="#/dersler/klinik/25c">massive transfusion protocol</a> is activated. [[K7 s. 2416]]</li></ul>
<div class="rs02c-kartlar"><div class="card"><h3>Tension pneumothorax</h3><p>Air under positive pressure in the pleural space raises peak inspiratory pressure. Reduced venous return is associated with hypotension and tachycardia, and atelectasis with hypoxia. [[K7 s. 2417]] Look for distended neck veins, unequal breath sounds on the two sides, tracheal deviation and shift of the mediastinum to the opposite side. [[K7 s. 2417]]</p></div>
<div class="card"><h3>Pericardial tamponade</h3><p>The pericardial contents compress the heart, pulse pressure narrows and systolic pressure may fall by >10 mmHg on inspiration (pulsus paradoxus). [[K7 s. 2417]] Look for raised central venous pressure and distended neck veins, muffled heart sounds, tachycardia, hypotension, and equalisation of central venous, atrial and ventricular end-diastolic pressures. [[K7 s. 2417]] Hypovolaemia can mask these findings. [[K7 s. 2417]]</p></div></div>
<p>Bedside ultrasound can be used for both diagnoses, and compressions should not be interrupted. [[K7 s. 2417]] If carotid or femoral pulses remain inadequate despite fluid and correct external compressions, emergency thoracotomy is performed without delay, because external compression is often ineffective in trauma. [[K7 s. 2417]]</p>
<ul><li><b>Aims of thoracotomy.</b> To cross-clamp the thoracic aorta, relieve tension pneumothorax or tamponade, identify intrathoracic bleeding and perform open-chest cardiac compressions. [[K7 s. 2417]]</li>
<li><b>Response and patient selection.</b> Aortic clamping increases cerebral and myocardial perfusion and reduces bleeding below the diaphragm. [[K7 s. 2417]] Failure to respond to the clamp is a strong predictor of death; about 2% of those arriving at hospital without signs of life survive to discharge. [[K7 s. 2417]]</li>
<li><b>Deflating the garment.</b> Deflate gradually once haemodynamic values have improved. [[K7 s. 2418]] During this, marked hypotension and metabolic acidosis due to reperfusion of ischaemic tissues may develop. [[K7 s. 2418]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02c-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="rs02c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs02c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs02c-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs02c-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>An intubated young patient with thoracic and abdominal injuries has sinus rhythm at 128/min and an unmeasurable blood pressure. [[K7 s. 2416]] How do you direct your team in the first minute? If the patient does not respond to fluids and compressions, which causes would you consider in your differential diagnosis?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Recognise the inadequate perfusion and start chest compressions. [[K7 s. 2416]]</li><li>Confirm tube position by auscultation and, if available, waveform capnography, and give 100% oxygen. [[K7 s. 2416]]</li><li>If there is no pulse, follow the PEA branch and give adrenaline 1 mg IV. [[K7 s. 2408]] [[K7 s. 2416]]</li><li>Prioritise blood loss, and assign team members to administer warmed fluids rapidly and carry out massive transfusion. [[K7 s. 2416]]</li><li>Differentiate obstructive causes by examination and ultrasound that does not interrupt compressions. [[K7 s. 2417]]</li><li>If an adequate central pulse cannot be obtained, explain the aims of emergency thoracotomy in this case. [[K7 s. 2417]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Starting from pulseless sinus rhythm, draw the branches of hypovolaemia, tamponade and tension pneumothorax, and add to each the distinguishing finding in the case. [[K7 s. 2416–2417]]</div>
<div class="note plain"><b>Further questions.</b> How does hypovolaemia affect the examination for tamponade? [[K7 s. 2417]] When do you deflate the antishock garment? [[K7 s. 2418]] If ROSC is achieved, how does the ability to obey commands change care? [[K7 s. 2415]]</div></section>
<section class="wrap blk ders-sec" id="rs02c-ozet"><h2>Summary</h2><ul class="ozet">
<li>In PEA a rhythm is visible but there is no pulse; look for the reversible cause while performing CPR and giving adrenaline. [[K7 s. 2408]]</li>
<li>In a rhythm with a pulse, ask whether the rate explains the clinical deterioration. [[K7 s. 2412–2413]]</li>
<li>Every R wave must be marked, and sync must be re-enabled for repeated cardioversion. [[K7 s. 2406–2407]]</li>
<li>After ROSC, aim for the ventilation and blood pressure targets, and consider cardiac intervention and temperature management together. [[K7 s. 2415]]</li>
<li>In traumatic arrest, look for blood loss, tamponade and tension pneumothorax while compressions continue. [[K7 s. 2416–2417]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/resus/02b">← Defibrillation and resuscitation drugs</a><a href="#/dersler/resus">Contents →</a></nav></section>`
};
