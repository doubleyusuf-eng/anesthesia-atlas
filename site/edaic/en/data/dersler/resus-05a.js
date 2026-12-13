VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, ...h) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;

  const NAV = [
    ['akim', 'Why does flow stop?'],
    ['basi', 'Number of compressions'],
    ['sok', 'Single shock vs stacked shocks'],
    ['izlem', 'Physiological monitoring'],
    ['havayolu', 'Ventilation and capnography'],
    ['ilac', 'PEA, asystole, drugs'],
    ['eko', 'Echo in arrest'],
    ['mekanik', 'Mechanical compression'],
    ['lvad', 'Patient with an LVAD'],
    ['tyk', 'Total artificial heart'],
    ['ekpr', 'ECPR and afterwards'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/resus/05a'] = {
    grup: 'dersler',
    eyebrow: 'Resuscitation · Chapter 5 · Lesson 05a · Miller supplement',
    baslik: 'Physiological monitoring of high-quality CPR (ETCO₂, CPP), management of arrest in the LVAD patient and ECPR (ECMO-CPR)',
    lede: `In the first minutes of a non-hypoxic arrest, blood flow is the main limit to tissue oxygen delivery. ${K8('1154')} This lesson explains how to assess flow at the bedside and what to do when chest compressions fail or are not enough.`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05a-akim">
  <h2>When does blood flow stop after the heart stops?</h2>
  <p class="intro">Blood flow does not stop the moment the heart stops; it continues until the pressure difference between the aorta and the right heart has gone. ${K8('1154')}</p>
  ${sekil('akim', 'The pressure gradient falls and compressions restore it', `The curves are schematic; the equalisation time and cardiac output during CPR are from the book. ${K8('1154')}`)}
  <p>The same process occurs between the pulmonary artery and the left atrium. As the difference falls, filling of the left heart decreases, filling of the right heart increases and the venous capacitance vessels dilate. After about 5 minutes the pressures equalise, and coronary and cerebral flow stop. ${K8('1154')}</p>
  <ul>
    <li><strong>During compression:</strong> Transoesophageal echo (TOE) shows the tricuspid and mitral valves closing, both ventricles shrinking and blood being ejected into the arteries. ${K8('1154')} The cardiac and thoracic pump theories are in <a href="#/dersler/resus/02a">Lesson 02a</a>; in the thoracic pump, the venous valves at the thoracic inlet prevent backward flow. ${K8('1154')}</li>
    <li><strong>During release:</strong> The pressure difference between the systemic veins and the thoracic cavity fills the heart. ${K8('1154')}</li>
    <li><strong>During over-ventilation:</strong> Even a small rise in intrathoracic pressure reduces venous return, coronary and cerebral perfusion, and the chance of return of spontaneous circulation (ROSC). ${K8('1154')}</li>
  </ul>
  <p>Even with uninterrupted and effective compressions, cardiac output is at best 25–30% of normal. If the cause is not hypoxia, the oxygen in the lungs is sufficient for the first few minutes; this is why compressions come before breaths. ${K8('1154')} The book recommends ventilation first in asphyxia and drowning. ${K8('1158')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Arrest outcomes reported in the book ${K8('1154')}</caption>
    <thead><tr><th scope="col">Group</th><th scope="col">Survival (to discharge in the USA)</th></tr></thead>
    <tbody>
      ${satir('USA, out-of-hospital (non-trauma, resuscitated adult)', '10.4%')}
      ${satir('USA, in-hospital adult', '22.3–25.5%')}
      ${satir('Europe, out-of-hospital', '2.6–10.7% (overall survival)')}
    </tbody></table></div>
  <p>In the USA, cardiac arrest causes more than 500,000 deaths a year. 70% of out-of-hospital arrests occur at home, and about 50% are unwitnessed. ${K8('1154')} Most deaths after sudden arrest occur within the first 24 hours. ${K8('1154')}</p>
  <p>The components of modern CPR came together from the 1950s: Elam and Safar introduced mouth-to-mouth ventilation, Kouwenhoven chest compression, and Beck and Zoll defibrillation. The first consensus standards were published in 1966. ${K8('1154')} The book's recommendations are based on the American Heart Association (AHA) 2015 guidelines and the 2017 update; the guidelines are now updated through continuous evidence review instead of every five years. ${K8('1154–1155')} The current European recommendations are in <a href="#/dersler/literatur/01">the ERC 2025 lesson</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-basi">
  <h2>How do rate and interruptions affect the number of compressions?</h2>
  <p class="intro">The total number of compressions is an important determinant of ROSC and is associated with the likelihood of survival with good neurological function. It is determined by two things: the compression rate and the compression fraction, that is, the proportion of CPR time spent on compressions. ${K8('1157')}</p>
  ${sekil('sayac', 'How many compressions did you give in two minutes?', `Number = rate × fraction × 2 min (the atlas's calculation). The depth drawing is schematic. ${K8('1157')}`)}
  <ul>
    <li><strong>Rate 100–120/min.</strong> The upper limit was added later, because in a large registry study rates above 140/min were accompanied by inadequate depth. ${K8('1157')}</li>
    <li><strong>Depth at least 5 cm, at most 6 cm.</strong> Feedback devices show that compressions are often too shallow rather than too deep. Without a device, depth is hard to estimate. ${K8('1157')}</li>
    <li><strong>Full recoil.</strong> Excessively fast and vigorous compressions impair chest recoil and venous return. ${K8('1157')}</li>
    <li><strong>Interruptions under 10 seconds.</strong> ${K8('1156')} Shortening pauses for airway management, ventilation and rhythm analysis by an automated external defibrillator (AED) increases the compression fraction. ${K8('1157')}</li>
    <li><strong>Change the rescuer giving compressions every 2 minutes,</strong> or sooner if they are tired. ${K8('1160')}</li>
  </ul>

  <div class="tbl-wrap"><table class="tbl"><caption>High-quality CPR by age (AHA 2015) ${K8('1156')}</caption>
    <thead><tr><th scope="col">Component</th><th scope="col">Adult and adolescent</th><th scope="col">Child (1 year to puberty)</th><th scope="col">Infant (&lt;1 year, excluding newborn)</th></tr></thead>
    <tbody>
      ${satir('Compressions/breaths without an advanced airway', '30:2 (1 or 2 rescuers)', '1 rescuer 30:2; 2 or more 15:2', '1 rescuer 30:2; 2 or more 15:2')}
      ${satir('Depth', 'At least 5 cm, at most 6 cm', 'At least 1/3 of the anteroposterior diameter, about 5 cm', 'At least 1/3 of the anteroposterior diameter, about 4 cm')}
      ${satir('Hands', 'Two hands, lower half of the sternum', 'Two hands on the lower half of the sternum; one hand may be used in a very small child', 'Single rescuer: two fingers. At least two rescuers: two thumbs with hands encircling the chest. In both, the centre of the chest, just below the nipple line')}
      ${satir('When to call for help if you are alone', 'If there is no telephone, first call for help and get an AED, then start CPR; if someone is with you, send them', 'Witnessed collapse: as for an adult. Unwitnessed: 2 min of CPR first, then call for help and an AED', 'Witnessed collapse: as for an adult. Unwitnessed: 2 min of CPR first, then call for help and an AED')}
    </tbody></table></div>
  <p>In the AHA 2015 table, once an advanced airway is in place, continuous compressions at 100–120/min and one breath every 6 seconds (10/min) are given at all ages. ${K8('1156')}</p>

  <div class="note plain"><b>Atlas note.</b> AHA 2025 recommends, for infants, the heel of one hand or the two-thumb encircling technique in place of the two-finger technique. During CPR with an advanced airway, the current AHA recommendation for infants and children is 20–30 breaths per minute.</div>
  <p>A lone rescuer follows the sequence circulation, airway, breathing (C-A-B) in an adult in whom asphyxia is not suspected. In hospital, compressions, airway, breaths, rhythm and shock proceed simultaneously, with pre-agreed tasks in a trained team. A pause in compressions may still be needed for correct rhythm analysis; return to compressions immediately after the analysis. ${K8('1156')}</p>

  <h3>Recognition and the bystander rescuer</h3>
  <p>First check scene safety and responsiveness. If the patient is unresponsive, call for help, activate the emergency system and have an AED brought. If normal breathing and a pulse are present, monitor until the team arrives. ${K8('1155')} Even professionals have difficulty finding a weak pulse. Check pulse and breathing at the same time, for at most 10 seconds; if there is no normal breathing and no definite pulse, start CPR. Do not be misled by seizure-like movements or agonal breathing: if the patient is unresponsive and breathing abnormally, assume arrest. ${K8('1156')} In the AHA 2015 adult algorithm, if there is a pulse but no normal breathing, give one breath every 5–6 seconds (10–12/min) and check the pulse every 2 minutes. If the pulse is lost, start CPR. ${K8('1155')} Suspected opioid overdose is in <a href="#/dersler/resus/05b">Lesson 05b</a>.</p>
  <p>Outside hospital, survival is determined by bystander CPR and by defibrillation of a shockable rhythm. In hospital, early recognition of deterioration before arrest also matters. ${K8('1157')} In adults with arrest of cardiac origin, survival is similar with compression-only CPR and CPR with rescue breaths. Compression-only CPR is also easy to explain over the phone. Trained rescuers also give breaths in cases of drowning, during prolonged CPR and when resuscitating children. ${K8('1157')} The bystander at least performs chest compressions and continues until the AED is ready, the team takes over or the patient moves. ${K8('1157')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-sok">
  <h2>Why a single shock followed immediately by compressions?</h2>
  <p class="intro">Even when a shock terminates ventricular fibrillation (VF), effective circulation may not begin immediately. There is typically a short period of asystole or pulseless electrical activity (PEA), during which compressions provide organ perfusion and circulation of drugs. ${K8('1158')}</p>
  ${sekil('sok', 'The first seconds after the shock', `The ECG, pressure traces and time scale are schematic. In the three-shock sequence VF continues until the last shock. ${K8('1158')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Evidence on shock strategy</caption>
    <thead><tr><th scope="col">Question</th><th scope="col">Answer</th></tr></thead>
    <tbody>
      ${satir('Compressions first or shock first?', `The old recommendation was compressions first in unwitnessed arrest or when CPR was delayed by more than 4 minutes. Two randomised trials showed no benefit. In witnessed arrest, use the defibrillator as soon as it arrives; compress until it arrives and is ready. ${K8('1157')}`)}
      ${satir('Single shock or three stacked shocks?', `There was no difference in 1-year survival or VF recurrence between a single shock followed by 2 min of CPR and sets of three stacked shocks separated by 1 min of CPR. The recommendation is a single shock. ${K8('1158')}`)}
      ${satir('Where stacked shocks fit', `They are considered only in cardiac surgery, or in the cardiac catheterisation laboratory in a patient with invasive monitoring and pads applied. ${K8('1158')} In one study, in monitored in-hospital VF/VT arrest, stacked shocks were associated with higher ROSC and survival. ${K8('1158')}`)}
      ${satir('Energy', `Monophasic: a single 360 J shock. ${K8('1157')} For biphasic shocks, 150–200 J is usually enough ${K8('1157')}; in the algorithm the manufacturer's recommendation takes priority (example first dose 120–200 J). ${K8('1160')} If you do not know the device, choose the highest energy. ${K8('1158')}`)}
      ${satir('Next shock', `Fixed or escalating energy is chosen according to the manufacturer. ${K8('1158')} In an escalating-energy strategy the energy is increased until VF ends; if the rhythm recurs, the energy that worked before is used. ${K8('1159')}`)}
    </tbody></table></div>
  <p>The AED sequence also applies with a manual defibrillator: compress while the pads are being applied, compress immediately after the shock, check the rhythm after 2 minutes, and deliver shocks only for VF and rapid pulseless ventricular tachycardia (VT). ${K8('1158')} If the first shock fails to restore circulation and there is no advanced airway, 2 minutes of CPR correspond to 5 cycles of 30:2. ${K8('1159–1160')} Do not wait that long if there is clear evidence of ROSC. ${K8('1159')} During this interval, peripheral venous access is obtained without interrupting compressions; a supraglottic device or intubation may be considered. ${K8('1160')}</p>
  <p>VF and pulseless VT are the most common ${K8('1157')} and most treatable rhythms in witnessed adult arrest. What improves survival is early shock, not drugs; this is why AEDs are placed in public places. ${K8('1159')} The AED was introduced in 1979; it analyses the rhythm itself, and a trained bystander applies the pads and presses the button when prompted. ${K8('1157')}</p>
  <p>CPR often does not correct VF; it delivers oxygen and energy to the myocardium, prolongs the duration of VF and buys time for the shock. ${K8('1157')} The superiority of one biphasic waveform over another has not been shown. ${K8('1158')} Devices, delay in the field and energy by rhythm are in <a href="#/dersler/resus/02b">Lesson 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-izlem">
  <h2>Are the compressions producing flow? Read it from the monitor</h2>
  <p class="intro">When minute ventilation and CO₂ production are constant, changes in end-tidal CO₂ (PETCO₂, ETCO₂) track pulmonary blood flow and therefore cardiac output. ${K8('1158')}</p>
  ${sekil('izlem', 'Poor compressions, good compressions, return of circulation', `The waveforms and monitor values are examples. The thresholds are from the book. ${K8('1158')} ${K8('1160')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>What does each number tell you?</caption>
    <thead><tr><th scope="col">Measurement</th><th scope="col">Threshold and meaning</th></tr></thead>
    <tbody>
      ${satir('PETCO₂', `&lt;10 mmHg: improve compression quality. ${K8('1160')} At each assessment between 5 and 10 minutes after intubation, the best predictor of ROSC in mathematical models was whether the highest PETCO₂ recorded so far exceeded 20 mmHg. ${K8('1158')}`)}
      ${satir('Arterial line, relaxation (diastolic) pressure', `&lt;20 mmHg: improve compression quality. ${K8('1160')}`)}
      ${satir('ROSC', `Pulse and blood pressure; a sudden and sustained rise in PETCO₂ (typically ≥40 mmHg); a spontaneous waveform on the arterial line. ${K8('1160')}`)}
      ${satir('Coronary perfusion pressure (CPP), central venous saturation', `Helpful, but they require a more complex catheter or device. ${K8('1158')} CPP = aortic diastolic pressure − right atrial diastolic pressure. Peripheral diastolic pressure reflects CPP indirectly. [[K7 s. 2392]] The 30% threshold for central venous oxygen saturation (ScvO₂) is in <a href="#/dersler/resus/02a">Lesson 02a</a>.`)}
    </tbody></table></div>
  <p>The advantage of PETCO₂ and arterial pressure is that they are read continuously without pausing compressions. A sudden rise in either measurement suggests ROSC. Interpret PETCO₂ with controlled ventilation. ${K8('1158')} The book presents this monitoring, in an adult with an endotracheal tube or supraglottic device, as a class I recommendation of AHA 2015. ${K8('1158')} At the time the book was published, no clinical study had been reported testing whether adjusting CPR to these targets improves survival or neurological outcome. ${K8('1158')}</p>
  <p><strong>Individualised CPR</strong> pursues the same idea. The change in amplitude spectrum area (AMSA), calculated from the VF waveform, predicted ROSC after the shock in 285 patients. Software that filters compression artefact out of the ECG aims at rhythm analysis without pausing compressions but has low specificity. Accelerometer feedback may improve adherence to the guidelines. In pigs, ventilation synchronised with compressions raised PaO₂ without lowering pressure. ${K8('1181')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-havayolu">
  <h2>If the capnogram is flat, where is the tube?</h2>
  <p class="intro">Continuous waveform capnography is the most reliable way to confirm tube position; even so, during CPR it can be wrong in either direction. ${K8('1159')}</p>
  ${sekil('tup', 'Right place, wrong waveform: when capnography can mislead', `The waveforms are schematic. ${K8('1159')}`)}
  <ul>
    <li><strong>False positive:</strong> If bag-mask ventilation has insufflated CO₂-containing gas into the stomach, an oesophageal tube may show CO₂ for the first few breaths. ${K8('1159')}</li>
    <li><strong>False negative:</strong> The tube is in the trachea, but no exhaled CO₂ is detected because of pulmonary embolism, low cardiac output or severe obstructive lung disease. ${K8('1159')}</li>
    <li><strong>If no waveform capnograph is available:</strong> a non-waveform CO₂ detector, a fibreoptic scope, an oesophageal detector, or ultrasound by an experienced person. Chest movement and auscultation of the lungs and stomach are added in every case. ${K8('1159')}</li>
  </ul>
  <p>Body habitus, low flow and attention divided by simultaneous tasks make clinical confirmation difficult in arrest. ${K8('1159')}</p>
  <p><strong>Choice of device.</strong> The first approach is often bag-mask ventilation with head tilt–chin lift or jaw thrust. There is insufficient evidence to show a difference in survival or neurological outcome between bag-mask ventilation and an advanced airway. The superiority of intubation over a supraglottic device has not been shown either. Base the choice on the operator's skill and the need to minimise interruptions to compressions. ${K8('1158')}</p>
  <p><strong>Ventilation.</strong> At low cardiac output, less oxygen is taken up from the lungs and the ventilation requirement falls. ${K8('1158')} With a bag-mask give 2 breaths of about 1 second each per 30 compressions; with an advanced airway give 1 breath every 6 seconds. ${K8('1159')}</p>
  <p><strong>Oxygen.</strong> Give the highest possible oxygen concentration while CPR continues. Data on harm from hyperoxia after arrest cannot be generalised directly to CPR, because at low flow delivery is not expected to exceed demand. ${K8('1158–1159')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-ilac">
  <h2>Non-shockable rhythm: find the cause, give adrenaline early</h2>
  <p class="intro">The benefit of adrenaline in arrest comes mainly from its α effect: it raises coronary and cerebral perfusion pressure. The β effect is debated; it may increase myocardial work and reduce subendocardial perfusion. ${K8('1160')}</p>
  ${sekil('adrenalin', 'Where does adrenaline direct the flow produced by compressions?', `Vessel diameters and pressure bars are schematic. ${K8('1160')}`)}
  <p><strong>Timing depends on the rhythm.</strong> In asystole and PEA, early adrenaline is associated with higher rates of ROSC, survival to discharge and survival with a favourable neurological outcome; give it at the start of the arrest. ${K8('1160–1161')} In VF/pulseless VT there is insufficient evidence for the best timing. ${K8('1161')} In the AHA 2015 algorithm the dose is 1 mg IV/IO every 3–5 minutes in both branches. In a shockable rhythm, venous or intraosseous access is obtained after the first shock; if the rhythm persists, adrenaline is given after the second shock and amiodarone after the third. Each shock is followed by 2 minutes of CPR. ${K8('1160')}</p>
  <p><strong>High-dose</strong> adrenaline is not given routinely. The exceptions are overdose of a β blocker or calcium channel blocker, and a patient in whom the dose is titrated to real-time physiological measurement. ${K8('1160')}</p>

  <h3>PEA: prioritise the 5Hs and 5Ts according to the patient</h3>
  <p>PEA means organised electrical activity on the ECG when no pulse can be felt. ${K8('1159')} The full list is in <a href="#/dersler/resus/02c">Lesson 02c</a>. The clinical setting guides which cause to suspect first.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>What to think of first, by setting ${K8('1159')}</caption>
    <thead><tr><th scope="col">Setting</th><th scope="col">Likely cause</th></tr></thead>
    <tbody>
      ${satir('Respiratory failure', 'Severe hypoxia')}
      ${satir('Trauma', 'Hypovolaemia, cardiac tamponade, tension pneumothorax')}
      ${satir('Unexpected arrest during or after surgery', 'Acute massive pulmonary thromboembolism, air embolism')}
      ${satir('Idioventricular rhythm', 'Severe hyperkalaemia, metabolic acidosis, overdose (digitalis, β blocker, calcium channel blocker, tricyclic antidepressant)')}
    </tbody></table></div>
  <p>Until definitive treatment, start compressions immediately and give 1 mg adrenaline; uncorrected PEA may turn into asystole or VF. ${K8('1159')} <strong>Asystole</strong> is the complete and sustained absence of electrical activity; it follows the same pathway and has a very poor prognosis. Distinguish it from agonal bradycardia and fine VF. Especially in witnessed arrest, begin resuscitation with compressions, oxygen and IV adrenaline. Atropine is no longer recommended. ${K8('1159')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Other drugs: what can you expect?</caption>
    <thead><tr><th scope="col">Drug</th><th scope="col">Role</th></tr></thead>
    <tbody>
      ${satir('Amiodarone', `May be considered in VF/pulseless VT unresponsive to chest compressions, defibrillation and vasopressor therapy. ${K8('1161')} 300 mg IV/IO, second dose 150 mg. ${K8('1160')}`)}
      ${satir('Lidocaine', `An alternative to amiodarone. ${K8('1161')}`)}
      ${satir('The purpose of antiarrhythmics', `They do not convert the rhythm themselves; together with the shock they make it easier for a perfusing rhythm to return and be maintained. Some increase ROSC and hospital admission, but none has been proven to increase survival with good neurological outcome or long-term survival. ${K8('1161')}`)}
      ${satir('Vasopressin', `In out-of-hospital arrest, 40 units IV, alone or with adrenaline, showed no additional benefit; it was removed from the algorithm. ${K8('1161')}`)}
      ${satir('Magnesium, bicarbonate', `Magnesium in VF/pulseless VT and bicarbonate in general arrest treatment are not given routinely. ${K8('1161')}`)}
      ${satir('Steroid', `Combined with vasopressors, it improved ROSC rates after in-hospital arrest. Further research is needed before routine use can be recommended. In out-of-hospital arrest, evidence of benefit from steroid therapy alone is inconsistent and routine use is not recommended. ${K8('1161')}`)}
    </tbody></table></div>
  <p>In the key points of the book, the benefit of steroid plus vasopressor is attributed to out-of-hospital arrest. ${K8('1153')} The table follows the chapter text, which describes the study as involving in-hospital cardiac arrest. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-eko">
  <h2>Echocardiography shows the cause and the movement of the heart</h2>
  <p class="intro">Bedside echo helps assess volume status, ventricular and valve function, tamponade, pulmonary embolism and tension pneumothorax. In a real arrest, performing and interpreting it is much harder. ${K8('1163')}</p>
  ${sekil('tee', 'Why does the TOE probe not interfere with chest compressions?', `Anatomical illustration produced for the atlas. ${K8('1163')}`)}
  <p><strong>The advantage of TOE</strong> is that it provides a continuous view of the heart during compressions. It gives information about contractility and compression quality; it is less affected by body position, subcutaneous air and chest movement. Its sensitivity and specificity for identifying the cause of arrest are moderate, and its effect on prognosis is uncertain. ${K8('1163')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>What does spontaneous cardiac movement on echo predict? (meta-analysis) ${K8('1164')}</caption>
    <thead><tr><th scope="col">Outcome</th><th scope="col">Sensitivity</th><th scope="col">Specificity</th></tr></thead>
    <tbody>
      ${satir('ROSC', '95%', '80%')}
      ${satir('Survival to hospital admission', '90%', '78%')}
    </tbody></table></div>
  <p>If there is no spontaneous movement, the likelihood of a good outcome is low; this finding is only an aid in the decision to stop. Interpretation is operator-dependent: in severe bradycardia, the interval between two contractions may be mistaken for a stopped heart. ${K8('1164')} Ultrasound is performed by a competent person and does not delay standard arrest treatment. ${K8('1163')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-mekanik">
  <h2>Mechanical compression device: you can lose the gain during set-up</h2>
  <p class="intro">Manual compression is affected by fatigue, differences in skill, and the pauses for shocks and rescuer changes; it is even harder during transport. ${K8('1161')} The promise of the device is uninterrupted compression at the same rate and depth. ${K8('1162')}</p>
  ${sekil('mekanik', 'Compressions lost during set-up', `In the study the mean set-up time was 36 seconds. ${K8('1162')} The bars are schematic. The loss calculation assumes that compressions are paused throughout the set-up.`)}
  <p>The first experimental studies showed better organ perfusion pressure, more cerebral flow and higher PETCO₂. The device also allows a shock to be given while compressions continue. However, in a large randomised trial, survival to 6 months and neurological outcome were the same as with manual compression. A possible explanation is the long pause while the device is being fitted. ${K8('1162')}</p>
  <p><strong>Manual compression is still the standard.</strong> A trained team may choose the device in the following situations, in which manual compression is difficult or dangerous: ${K8('1162')}</p>
  <ul>
    <li>few rescuers,</li>
    <li>prolonged CPR,</li>
    <li>hypothermic arrest,</li>
    <li>preparation for extracorporeal CPR. ${K8('1162')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05a-lvad">
  <h2>Is a patient with an LVAD and no pulse in arrest?</h2>
  <p class="intro">A continuous-flow left ventricular assist device (LVAD) may not generate a pulse wave. When the patient is haemodynamically stable, a rhythm on the ECG with no palpable pulse is called <strong>pseudo-PEA</strong>. ${K8('1161')} For this reason, absence of a pulse does not distinguish arrest from low flow. ${K8('1161')}</p>
  ${sekil('lvadresim', 'Identify the device first', `General view produced for the atlas; it varies with make and model.`)}
  <p>It may also be difficult to measure either blood pressure with a cuff or oxygen saturation. ${K8('1161')} The decision is guided mainly by tissue perfusion: skin colour and capillary refill are reasonable indicators. ${K8('1161')} Most patients discharged home with mechanical support have a durable LVAD; devices may also support the right ventricle or both ventricles. ${K8('1161')} Pump function is covered in the lessons <a href="#/dersler/klinik/04e">Clinical 04e</a> and <a href="#/dersler/klinik/03h">03h</a>.</p>
  <div class="note plain"><b>Atlas note.</b> The 2017 algorithm in the book places restarting the pump before compressions. AHA 2025 recommends chest compressions in an unresponsive patient with a durable LVAD and inadequate perfusion, and considers it reasonable to start compressions immediately while simultaneously searching for correctable device-related causes.</div>
  ${sekil('lvad', 'Unresponsive LVAD patient (AHA 2017): when to start chest compressions', `AHA 2017 expert-opinion algorithm, atlas drawing. ${K8('1162')}`)}
  <p><strong>When reading the book's algorithm</strong></p>
  <ul>
    <li>The PETCO₂ &gt;20 mmHg threshold applies only to patients ventilated through an endotracheal tube or tracheostomy. With a supraglottic device the value may be falsely high. ${K8('1162')}</li>
    <li>Compressions may be needed even if the device is working. If the pump is running but perfusion is poor, mean arterial pressure (MAP) is ≤50 mmHg and PETCO₂ is ≤20 mmHg, compressions are given. ${K8('1162')}</li>
    <li>The book recommends that bystander CPR for an LVAD patient with no signs of life should also include chest compressions. ${K8('1161')}</li>
  </ul>
  <p><strong>Arrhythmia.</strong> Many tachyarrhythmias impair right ventricular filling but are well tolerated. In VT or VF, as in a patient without an LVAD, the decision on cardioversion/defibrillation is guided by consciousness and perfusion. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-tyk">
  <h2>The standard algorithm harms patients with a total artificial heart</h2>
  <p class="intro">Patients with a total artificial heart (TAH) have had their native ventricles removed. There is no rhythm on the ECG, and the rigid mechanical ventricles are not compressed by chest compression. The only real treatment is to restart the device. ${K8('1161')}</p>
  ${sekil('tyk', 'Patient with a TAH: with or without a pulse', `AHA 2017 expert-opinion algorithm, atlas drawing. ${K8('1163')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Do not use in a TAH</caption>
    <thead><tr><th scope="col">Intervention</th><th scope="col">Why?</th></tr></thead>
    <tbody>
      ${satir('Manual or mechanical chest compressions', `The ventricles are rigid and cannot be compressed. ${K8('1161')} ${K8('1163')}`)}
      ${satir('ECG/telemetry, AED, defibrillation, pacing', `There is no myocardium to stimulate and no electrical depolarisation. ${K8('1161')} ${K8('1163')}`)}
      ${satir('Antiarrhythmics (lidocaine, amiodarone)', `Useless for the same reason. ${K8('1161')} ${K8('1163')}`)}
      ${satir('Adrenaline, vasopressin', `<b>Contraindicated.</b> They increase afterload and impair device function; they cause complete collapse with pulmonary oedema. ${K8('1161')}`)}
    </tbody></table></div>
  <p>For possible hypovolaemia give IV normal saline; the upper limit is 1 L. ${K8('1161')} ${K8('1163')} If needed, support ventilation and get the patient to hospital as soon as possible. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-ekpr">
  <h2>ECPR: shortening the low-flow time</h2>
  <p class="intro">Extracorporeal CPR (ECPR) means providing circulation with extracorporeal membrane oxygenation (ECMO) in an arrest unresponsive to conventional CPR. ${K8('1181')} It is temporary support: in selected patients it is a bridge to an intervention or to recovery. ${K8('1182')}</p>
  ${sekil('ekprresim', 'Femoral cannulation during compressions', `General view produced for the atlas; the cannula sites are detailed in <a href="#/dersler/yogun/06b">Intensive care 06b</a>.`)}
  <p>The arrest outcomes reported in the book depend on two periods. The <strong>no-flow time</strong> is the period when circulation has stopped and compressions have not yet begun. The <strong>low-flow time</strong> is the period spent in CPR. During this period the quality of compressions affects the outcome. ${K8('1181')}</p>
  ${sekil('sure', 'No-flow time, low flow, ECMO flow', `The output level for CPR is from the book ${K8('1154')}; the ECMO level and the times are schematic.`)}
  <div class="cols">
    <div class="card"><h3>Associated with a better outcome</h3>
      <ul>
        <li>Short low-flow time ${K8('1181')}</li>
        <li>Shockable rhythm ${K8('1181')}</li>
        <li>Higher arterial pH ${K8('1181')}</li>
        <li>Lower serum lactate ${K8('1181–1182')}</li>
      </ul>
      <p>The findings come from patients who received ECPR after out-of-hospital arrest. ${K8('1182')}</p>
    </div>
    <div class="card"><h3>What does the evidence say?</h3>
      <ul>
        <li>In a meta-analysis of 10 publications, ECPR showed a <em>trend</em> towards better survival and neurological outcome at 3–6 months. ${K8('1181')}</li>
        <li>Even among patients whose pre-ECMO lactate predicted death, a third reportedly survived with a good neurological outcome; this observation alone does not define an exclusion threshold. ${K8('1182')}</li>
      </ul>
    </div>
  </div>
  <p>A mechanical compression device is a reasonable option while preparing for ECPR. ${K8('1162')} In-hospital outcomes, the team requirement and the debate over the "end of the bridge" are in <a href="#/dersler/yogun/06a">Intensive care 06a</a>.</p>
  <div class="note plain"><b>Atlas note.</b> Three randomised trials have been published since the book: ARREST (2020) showed a benefit in survival to discharge in refractory VF, while Prague OHCA (2022) and INCEPTION (2023) found no significant difference in the primary outcome. ERC 2025 considers ECPR a rescue therapy in selected patients where it can be delivered (<a href="#/dersler/literatur/01">details</a>).</div>

  <h3>Two approaches that are still experimental</h3>
  <ul>
    <li><strong>CARL (controlled automated reperfusion of the whole body):</strong> An extracorporeal device that continuously adjusts pressure, flow, temperature, acid–base balance, oxygen content, osmolarity and electrolytes to the patient. The aim is to reduce ischaemia–reperfusion injury. One patient treated after 120 minutes of normothermic CPR survived; the only neurological deficit was leg weakness due to spinal cord injury. ${K8('1182')}</li>
    <li><strong>EPR (emergency preservation for delayed resuscitation):</strong> In a patient in arrest from haemorrhage, profound hypothermia to 10 °C within minutes aims to buy time for surgical haemostasis; circulation is then restored with cardiopulmonary bypass (CPB) or extracorporeal circulation. Full recovery from up to 2 hours of no-flow arrest has been reported in large animals. ${K8('1182')}</li>
  </ul>
  <p>Temperature management after arrest and prognostication at 72 hours are in <a href="#/dersler/resus/05b">Lesson 05b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-p1">
  <h2>Part I · Multiple true–false</h2>
  <p class="intro">Assess each statement separately.</p>
  <div data-viz="mtf" data-q="rs05a-1"></div>
  <div data-viz="mtf" data-q="rs05a-2"></div>
  <div data-viz="mtf" data-q="rs05a-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05a-p2">
  <h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A patient with a continuous-flow LVAD is unresponsive. No pulse can be felt and blood pressure cannot be measured with a cuff. ${K8('1161–1162')} How do you assess the patient, and how do you decide about chest compressions?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Help and interpretation:</strong> I call the team. With continuous flow, absence of a pulse does not by itself mean arrest. ${K8('1161')}</li>
    <li><strong>Breathing and perfusion:</strong> I support ventilation if needed; I check skin colour, temperature and capillary refill. ${K8('1162')}</li>
    <li><strong>If perfusion is adequate:</strong> I look for causes other than the LVAD: hypoxia, abnormal blood glucose, overdose or stroke. ${K8('1162')}</li>
    <li><strong>If perfusion is inadequate:</strong> According to the LVAD Atlas note, I start compressions while simultaneously assessing the device. I check the alarms and listen for the pump sound. ${K8('1162')}</li>
    <li><strong>If the pump is running in the book's 2017 scheme:</strong> If mean arterial pressure is &gt;50 mmHg and/or PETCO₂ is &gt;20 mmHg, I do not give compressions; otherwise I do. I trust PETCO₂ only with a tracheal tube or tracheostomy. ${K8('1162')}</li>
    <li><strong>If the pump is not running in the 2017 scheme:</strong> I check the lines and power supply and consider changing the controller. If it does not work, I start compressions. ${K8('1162')}</li>
    <li><strong>Afterwards:</strong> I follow the advanced life support protocol, call the ventricular assist device (VAD) centre and arrange transfer. ${K8('1162')} In VT/VF I decide on a shock according to consciousness and perfusion. ${K8('1161')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the four decision points of the 2017 scheme: "Is perfusion adequate?", "Is the LVAD running?", "Is MAP &gt;50 mmHg and/or PETCO₂ &gt;20 mmHg?", "Has the pump restarted?". Mark the two routes leading to compressions in bold. ${K8('1162')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What would you not do if the same patient had a total artificial heart? ${K8('1161')} What do you do if PETCO₂ is 8 mmHg during CPR? ${K8('1160')} Why might no CO₂ be seen with a tube in the trachea? ${K8('1159')} Why do you not check the rhythm immediately after a shock? ${K8('1158')} Which patient is more suitable for ECPR? ${K8('1181–1182')} Why might the mechanical compression device not have improved survival? ${K8('1162')}</div>
</section>

<section class="wrap blk ders-sec" id="rs05a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>About 5 minutes after arrest the pressures equalise and coronary flow stops. At best, compressions provide 25–30% of normal cardiac output. ${K8('1154')}</li>
    <li>Total compressions ≈ rate (/min) × compression fraction × time (min). Rates above 140/min are associated with shallow compressions. ${K8('1157')}</li>
    <li>PETCO₂ &lt;10 or diastolic pressure &lt;20 mmHg: improve compressions. A sudden, sustained rise in PETCO₂ (typically ≥40 mmHg) suggests ROSC. ${K8('1160')}</li>
    <li>In a non-shockable rhythm adrenaline is given early and a reversible cause is sought. ${K8('1159')} ${K8('1161')}</li>
    <li>Mechanical compression did not improve survival; it is an option where manual compression is difficult or dangerous. ${K8('1162')}</li>
    <li>In patients with an LVAD, assess perfusion rather than relying on the pulse. Compressions may be needed even when the pump is running. For current timing see the LVAD Atlas note. ${K8('1161–1162')}</li>
    <li>In patients with a total artificial heart, compressions, shocks and antiarrhythmics are useless and vasopressors are contraindicated. ${K8('1161')}</li>
    <li>In ECPR, short low-flow time, shockable rhythm, high pH and low lactate are associated with a good outcome. ${K8('1181–1182')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/resus/04b">← CBRN threats (nerve agents, vesicants, radiological/biological), decontamination, PPE and highly infectious pandemics</a>
    <a href="#/dersler/resus/05b">Next: Cardiac arrest in special circumstances (opioids, acute stroke), STEMI/arrhythmia pathways and multimodal neuroprognostication at 72 hours after arrest →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resuscitation', onermeler });

  VERI.sorular['rs05a-1'] = soru(1, 'Which of the following are true about the physiology of CPR and monitoring of CPR effectiveness?', 'K8 C2 B86 · Flow and monitoring', [
    { t: 'Effective and uninterrupted chest compression provides about 60% of normal cardiac output.', d: false, n: 'False. At best 25–30% of normal output is achieved [[K8 C2 s. 1154]].' },
    { t: 'When minute ventilation and CO₂ production are constant, changes in end-tidal CO₂ reflect pulmonary blood flow.', d: true, n: 'True. Under these conditions PETCO₂ is a reliable marker of pulmonary blood flow and cardiac output [[K8 C2 s. 1158]].' },
    { t: 'In the AHA 2015 algorithm, an arterial pressure below 20 mmHg during the relaxation phase indicates a need to improve compression quality.', d: true, n: 'True. In the same box the limit for PETCO₂ is 10 mmHg [[K8 C2 s. 1160]].' },
    { t: 'The 9th edition of Miller reports randomised clinical trials showing that guiding CPR by physiological targets improves survival.', d: false, n: 'False. The book states that there is no clinical study investigating whether this improves survival or neurological outcome [[K8 C2 s. 1158]].' },
    { t: 'With a tube correctly placed in the trachea, CO₂ may not be detected in expiration because of massive pulmonary embolism.', d: true, n: 'True. Pulmonary embolism, low cardiac output and severe obstructive disease can cause a false negative result [[K8 C2 s. 1159]].' }
  ]);

  VERI.sorular['rs05a-2'] = soru(2, 'According to the 2017 algorithms in the book, which of the following are true about resuscitation of a patient with mechanical circulatory support?', 'K8 C2 B86 · LVAD and total artificial heart', [
    { t: 'Adrenaline and vasopressin are contraindicated in a pulseless patient with a total artificial heart.', d: true, n: 'True. They increase afterload and impair device function, causing pulmonary oedema and complete collapse [[K8 C2 s. 1161]].' },
    { t: 'The absence of a pulse in a patient with a continuous-flow LVAD establishes the diagnosis of cardiac arrest.', d: false, n: 'False. Absence of a pulse is common in these patients and does not distinguish arrest from low flow [[K8 C2 s. 1161]].' },
    { t: 'In an unresponsive LVAD patient, the 20 mmHg threshold for PETCO₂ can be used safely even when measured through a supraglottic device.', d: false, n: 'False. The threshold is used only with an endotracheal tube or tracheostomy; a supraglottic device may give falsely high values [[K8 C2 s. 1162]].' },
    { t: 'If a non-working LVAD cannot be restarted in a patient with inadequate perfusion, external chest compressions are given.', d: true, n: 'True. The lines, power supply and controller are checked; if the device does not work, compressions are started [[K8 C2 s. 1162]].' },
    { t: 'In a patient with a total artificial heart, ECG monitoring is the first step in recognising VF.', d: false, n: 'False. Because the native ventricles have been removed, there is no detectable ECG; the algorithm says not to use ECG and telemetry [[K8 C2 s. 1161]] [[K8 C2 s. 1163]].' }
  ]);

  VERI.sorular['rs05a-3'] = soru(3, 'Which of the following are true about drugs, echocardiography, mechanical compression and ECPR in arrest?', 'K8 C2 B86 · Advanced methods', [
    { t: 'Early adrenaline in a non-shockable rhythm is associated with a greater likelihood of survival with a favourable neurological outcome.', d: true, n: 'True. In asystole and PEA, early administration is associated with higher rates of ROSC, survival to discharge and survival with a favourable neurological outcome [[K8 C2 s. 1160–1161]].' },
    { t: 'The sensitivity of spontaneous cardiac movement on echocardiography in predicting ROSC was 95% in one meta-analysis.', d: true, n: 'True. The specificity is 80% [[K8 C2 s. 1164]].' },
    { t: 'In a large randomised trial, mechanical compression improved 6-month survival compared with manual compression.', d: false, n: 'False. No difference was seen in survival or neurological outcome up to six months [[K8 C2 s. 1162]].' },
    { t: 'In patients with out-of-hospital arrest who receive ECPR, a short low-flow time is associated with a better outcome.', d: true, n: 'True. Shockable rhythm, high pH and low lactate are also associated with a good outcome [[K8 C2 s. 1181–1182]].' },
    { t: 'A mechanical chest compression device is a reasonable option for a trained team preparing for ECPR.', d: true, n: 'True. Other situations in this group include prolonged CPR, hypothermic arrest and a shortage of rescuers [[K8 C2 s. 1162]].' }
  ]);
})();
