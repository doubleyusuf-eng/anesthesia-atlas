VERI.sorular = VERI.sorular || {};
VERI.sorular['rs02a-1'] = {
  no: 1, kok: 'Recognising cardiac arrest and taking initial action', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 2377–2383]]',
  onermeler: [
    {t:'A lay rescuer without healthcare training should look for a carotid pulse before compressions.', d:false, n:'A lay rescuer does not delay compressions to look for a pulse in an unresponsive person. [[K7 s. 2377–2378]]'},
    {t:'In a pulseless patient, chest compressions come before the first rescue breath.', d:true, n:'During low flow, blood flow is the main factor limiting oxygen delivery to the heart and brain. [[K7 s. 2381–2382]]'},
    {t:'If cervical injury is possible, the jaw-thrust manoeuvre requires neck hyperextension.', d:false, n:'The angles of the mandible are lifted forward without hyperextending the neck. [[K7 s. 2383]]'},
    {t:'The pre-shock pause is the time between the last compression and the shock.', d:true, n:'Shortening this interval helps minimise interruptions to chest compressions. [[K7 s. 2378]]'},
    {t:'Ultrasound use during arrest is mandatory.', d:false, n:'A competent practitioner may use ultrasound without interrupting standard resuscitation. [[K7 s. 2381]]'}
  ]
};
VERI.sorular['rs02a-2'] = {
  no: 2, kok: 'Ventilation and confirmation of airway device placement', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 2384–2390]]',
  onermeler: [
    {t:'The stomach may be inflated even when a small tidal volume is given by mask.', d:true, n:'Positive pressure can force air into the stomach, and regurgitation and aspiration may follow. [[K7 s. 2384]]'},
    {t:'Continuous waveform capnography is preferred for confirming tube position.', d:true, n:'End-tidal carbon dioxide measurement complements clinical confirmation. [[K7 s. 2385]]'},
    {t:'A self-inflating bag provides reliable ventilation through a 14 G catheter.', d:false, n:'Adequate ventilation cannot be reliably delivered with a bag through this narrow catheter. [[K7 s. 2387]]'},
    {t:'After the catheter is advanced in the trachea, its intraluminal position is confirmed again.', d:true, n:'After the needle is withdrawn, a syringe is attached to the catheter and air is aspirated again. [[K7 s. 2387]]'},
    {t:'Agonal breaths indicate effective spontaneous breathing.', d:false, n:'Agonal breathing is common in arrest and does not represent effective respiratory effort. [[K7 s. 2389]]'}
  ]
};
VERI.sorular['rs02a-3'] = {
  no: 3, kok: 'Assessing perfusion during compressions', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 2391–2392]]',
  onermeler: [
    {t:'A pulse palpated in time with compressions reliably shows that compressions are adequate.', d:false, n:'A spontaneous arterial pulsation suggests return of circulation, whereas a pulsation produced by compressions does not reliably indicate whether compressions are adequate. [[K7 s. 2391–2392]]'},
    {t:'The relaxation phase allows blood to return to the chest and heart.', d:true, n:'The book specifies that the relaxation phase takes up half of each cycle. [[K7 s. 2391]]'},
    {t:'Coronary perfusion pressure is calculated by subtracting right atrial diastolic pressure from aortic diastolic pressure.', d:true, n:'The difference used to assess coronary perfusion is that between these two diastolic pressures. [[K7 s. 2392]]'},
    {t:'End-tidal carbon dioxide may rise transiently after bicarbonate is given.', d:true, n:'Unlike the brief rise due to bicarbonate, a sudden, sustained rise suggests return of spontaneous circulation. [[K7 s. 2392]]'},
    {t:'If central venous oxygen saturation measured in the jugular vein is below 30%, the quality of CPR should be reassessed.', d:true, n:'Low saturation is associated with a poor outcome and calls for a review of compressions or drug support. [[K7 s. 2392]]'}
  ]
};

const RS02A_NAV = [
  ['ilk','Recognising arrest'], ['ritim','Rhythm and team'], ['aciklik','Opening the airway'], ['soluk','Giving breaths'],
  ['jet','Front-of-neck access'], ['basi','Chest compressions'], ['izlem','Perfusion'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
// Aynı kaynaklı okumalar hem ilk HTML'de hem seçilen şeklin açıklamasında yer alır.
const RS02A_OKUMA = {
  ilk: [
    'If you are a lay rescuer, do not spend time looking for a pulse; in an unresponsive person, activate the emergency response system and start compressions. [[K7 s. 2377–2378]] [[K7 s. 2381]] In the first minutes, compressions without added ventilation can also be effective. [[K7 s. 2377–2378]]',
    'If a second rescuer can give mouth-to-mask breaths, share the tasks; if there is no such person, it is preferable for the rescuer doing compressions to continue them rather than take on both jobs. [[K7 s. 2378]]',
    'A healthcare provider assesses the carotid pulse of an unresponsive adult in under 10 seconds. [[K7 s. 2380]] [[K7 s. 2390]] If there is no pulse, start chest compressions to support circulation, then assess the airway. [[K7 s. 2381–2382]]',
    'If pulse or blood pressure is adequate, assess the state of circulation and of breathing separately; an apnoeic patient still needs respiratory support. [[K7 s. 2389–2390]] Feeling a pulse does not confirm that a breath was effective. Observe chest movement and check for airflow during expiration. [[K7 s. 2389–2390]]'
  ],
  ritim: [
    'When you see VF or pulseless VT, the step immediately after a shock is a two-minute CPR cycle; check the rhythm again when the cycle ends. [[K7 s. 2380]] In a rhythm refractory to the first shocks, check the intravenous access while compressions continue and consider drug therapy. [[K7 s. 2379–2380]]',
    'If electrical activity is seen on the monitor but no pulse is felt, distinguish a shockable rhythm from pulseless electrical activity. [[K7 s. 2379–2380]] For pulseless electrical activity or asystole, give adrenaline as early as possible during two minutes of CPR and look for a reversible cause. [[K7 s. 2379–2380]]'
  ],
  cene: [
    'The rescuer\'s hands grip the angles of the mandible on either side of the head; the structure being lifted is the mandible. [[K7 s. 2382–2383]] This manoeuvre can relieve airway obstruction caused by the tongue when the submandibular muscles lose tone in an unconscious patient. [[K7 s. 2383]]',
    'If cervical spine injury is possible, do not hyperextend the neck while lifting the angles of the mandible forward. [[K7 s. 2383]] If patency has been achieved with a jaw thrust, do not delay ventilation and compressions because of preparations for intubation. [[K7 s. 2389]]'
  ],
  maske: [
    'While squeezing the bag, watch the patient\'s chest: the delivered breath should raise the chest, and the chest should fall again on expiration. [[K7 s. 2389]] Because excessively frequent ventilation during CPR can reduce cardiac output, assess the rate of bag ventilation alongside the patient\'s circulatory status. [[K7 s. 2390]]',
    'If you cannot raise the chest with the mask, review the position of the airway and the contact of the mask with the face. [[K7 s. 2389]] Even when contact is adequate, positive pressure may inflate the stomach and aspiration may follow. [[K7 s. 2384]]'
  ],
  boyun: [
    'For front-of-neck access, the target is the midline of the cricothyroid membrane; the catheter-over-needle is advanced through it while the other hand stabilises the trachea. [[K7 s. 2385]] [[K7 s. 2387]] Easy aspiration of air into the syringe is the first check of position. [[K7 s. 2387]]',
    'After the needle is removed, the catheter tip must remain in the tracheal lumen; this is why air is aspirated a second time with a syringe attached to the catheter. [[K7 s. 2387]] Securing the catheter to the skin follows confirmation, to prevent displacement under pressure. [[K7 s. 2385]]'
  ],
  jet: [
    'Gas from a high-pressure oxygen source reaches the narrow catheter through a low-compliance line. [[K7 s. 2387–2388]] A jet ventilator with a pressure regulator controls inspiration better, while chest fall and auscultation help assess the adequacy of expiration. [[K7 s. 2388]]',
    'In the circle system, the corrugated breathing tubing and bag are highly compliant; connecting this system directly to a 12 or 14 G catheter cannot deliver the required ventilation. [[K7 s. 2387]] Connecting a self-inflating bag to the same narrow catheter also fails to deliver breaths reliably. [[K7 s. 2387]]',
    'Even when the connections are secure, the catheter must be fixed to the skin: jet pressure can push the catheter back. [[K7 s. 2385]] If the tip leaves the trachea and lies in the subcutaneous tissue, the subsequent gas flow may cause massive subcutaneous emphysema. [[K7 s. 2385]]'
  ],
  basi: [
    'The rescuer brings the shoulders over the hands and keeps the elbows straight; this allows the rescuer to use the weight of the upper body as well as the strength of the arms. [[K7 s. 2391]] After pressing the sternum downward, the rescuer allows the chest to return to its starting position during relaxation. [[K7 s. 2391]]',
    'When choosing the compression site, the xiphoid process is a landmark; the heel of the lower hand rests on the lower half of the sternum. [[K7 s. 2391]] The upper hand lies on top of the lower one, and the force is transmitted to the chest through the heel of the hand while the fingers do not touch the chest. [[K7 s. 2391]]'
  ],
  solunum: [
    'As soon as you open the airway, assess spontaneous breathing; irregular agonal breathing is not accepted as a genuine respiratory effort. [[K7 s. 2389]] If the airway stays open but spontaneous breathing is inadequate, support is given with a bag-mask. [[K7 s. 2384]]',
    'When the first breath fails to raise the chest, look for a cause preventing the delivered gas from reaching the lungs. [[K7 s. 2389]] You may need to correct the head and neck position, use an oral airway, or remove a foreign body visible in the mouth. [[K7 s. 2383]] [[K7 s. 2389]]',
    'Once an advanced airway is in place, two separate questions are answered when monitoring ventilation: tube position is confirmed with end-tidal CO₂, while the effectiveness of each breath is assessed by observing chest movement and checking for expired airflow. [[K7 s. 2385]] [[K7 s. 2389]]'
  ],
  pompa: [
    'During compressions, blood moves forward through direct compression of the heart and a rise in intrathoracic pressure. [[K7 s. 2390–2391]] Especially in short-duration CPR, force transmitted directly to the heart contributes more to flow. [[K7 s. 2391]]',
    'Allowing the sternum to return to its former position when compression is released lets blood flow back into the chest and heart. [[K7 s. 2391]] When half of the cycle is set aside for this return, compression and relaxation times are equal. [[K7 s. 2391]]',
    'As CPR is prolonged, the heart becomes less compliant and intrathoracic pressure contributes more to moving blood forward. [[K7 s. 2391]] Monitoring the compression rate, which may change with fatigue, using real-time feedback can improve the quality of performance. [[K7 s. 2391]]'
  ],
  izlem: [
    'In an intubated patient, when end-tidal CO₂ is above 10 mmHg, the measurement is consistent with good compressions. [[K7 s. 2392]] A low value in CPR lasting longer than twenty minutes indicates a poor prognosis but does not, on its own, justify stopping resuscitation. [[K7 s. 2392]]',
    'When a new rise is seen on the capnogram, look at its course over time: bicarbonate may produce a transient rise, whereas a rise that starts suddenly and persists favours return of circulation. [[K7 s. 2392]]',
    'Instead of the arterial pulsation produced during compressions, read the diastolic pressure during relaxation. [[K7 s. 2391–2392]] A pressure above 20 mmHg suggests that compressions are adequate; arterial measurement gives indirect information about coronary perfusion pressure. [[K7 s. 2392]]',
    'A central venous oxygen saturation in a jugular vein sample that remains below 30% is associated with a poor outcome. [[K7 s. 2392]] This finding is a signal to reassess the effectiveness of compressions and the drugs given. [[K7 s. 2392]]'
  ]
};
const rs02aSekil = (ad, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02a_${ad}">${RS02A_OKUMA[ad].map(m => '<p>' + m + '</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
SAYFALAR['dersler/resus/02a'] = {
  grup:'dersler', eyebrow:'Resuscitation · Chapter 2 · Lesson 02a', baslik:'CPR: airway, breathing and circulation',
  lede:'When is the first compression given in an unresponsive patient? After the airway is opened, which findings indicate adequate ventilation and which adequate circulation?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${RS02A_NAV.map(([id,ad]) => `<button type="button" data-scroll="rs02a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs02a-ilk"><h2>Recognising arrest and starting chest compressions</h2>
<p class="intro">When insufficient oxygen or blood reaches the vital organs, cardiopulmonary resuscitation (CPR) and emergency cardiovascular care are considered without waiting for complete respiratory or circulatory arrest. [[K7 s. 2376–2377]]</p>
${rs02aSekil('ilk','Who is with the unresponsive patient?','The initial assessment and division of tasks vary with the rescuer\'s training. [[K7 s. 2377–2378]]')}
<p>K7 presents the 2020 approach of the American Heart Association: circulation (C), airway (A), breathing (B) and defibrillation (D) complement one another. [[K7 s. 2377]] Since 2010, the ABC order, which put airway and breathing first, has been replaced by CAB, which begins with compressions. [[K7 s. 2380]]</p>
<p>In arrest, the factor that most limits oxygen delivery to the heart and brain is the blood flow reaching these organs rather than the oxygen content of arterial blood. [[K7 s. 2381–2382]] Establish unresponsiveness, activate the emergency response system, call for a defibrillator and lay the patient supine on a firm surface. [[K7 s. 2380–2382]]</p>
<div class="cols"><div class="card"><h3>The bystander</h3><p>A person without healthcare training assumes arrest in an unresponsive patient and does not look for a pulse. [[K7 s. 2377]] [[K7 s. 2390]] In the first minutes, compressions alone can be as effective as compressions with ventilation. [[K7 s. 2377–2378]] If there is no second person to give mouth-to-mask ventilation, a single rescuer continues compressions. [[K7 s. 2378]]</p></div>
<div class="card"><h3>The healthcare provider</h3><p>Assesses the presence of a pulse in under 10 seconds and, in a pulseless patient, starts compressions before giving breaths. [[K7 s. 2376]] [[K7 s. 2380]] Checks the carotid artery in adults and children and the brachial or femoral artery in infants. [[K7 s. 2390]]</p></div></div>
<p>Emergency cardiac care as a whole covers recognising the impending event, activating the emergency response system, basic life support, defibrillation, ventilation and drug therapy. [[K7 s. 2378]] Basic life support requires no special equipment, whereas advanced cardiac life support also includes special tools and drugs. [[K7 s. 2381]]</p>
</section>

<section class="wrap blk ders-sec" id="rs02a-ritim"><h2>How does the rhythm guide treatment once the monitor is attached?</h2>
<p class="intro">Inadequate peripheral perfusion is an indication to start chest compressions; the rhythm diagnosis guides drug choice and, when needed, shock energy. [[K7 s. 2390]]</p>
${rs02aSekil('ritim','Two rhythms, a two-minute CPR cycle','In both branches of the algorithm, the rhythm is reassessed after the CPR cycle. [[K7 s. 2379–2380]]')}
<p>When attaching the monitor or defibrillator, check the position of the electrodes and their contact with the skin. [[K7 s. 2379]] Pulseless ventricular tachycardia (VT) and ventricular fibrillation (VF) follow the shockable branch of the algorithm. For pulseless electrical activity or asystole, proceed directly to CPR. [[K7 s. 2379–2380]] The book's general algorithm mentions the precordial thump only for the situation in which immediate defibrillation is not available. [[K7 s. 2379]]</p>
<ul>
<li><b>Shockable rhythm.</b> After one shock, give two minutes of CPR and reassess the rhythm. [[K7 s. 2380]] For a competent practitioner a biphasic waveform is preferred; the quality and continuity of compressions come first, and the interval between the last compression and the shock is kept as short as possible. [[K7 s. 2378]] In VF, the most important determinant of survival is the time from collapse to shock. [[K7 s. 2377]] It is important that VF can be shocked early in hospitals and ambulatory care units; the book reports that the chance of survival falls by 7–10% for every minute without a shock. [[K7 s. 2377]]</li>
<li><b>Timing of drugs.</b> In VF/VT refractory to the first shocks, adrenaline 1 mg IV is given every 3–5 minutes; in a non-shockable rhythm, the first dose is given as early as possible. [[K7 s. 2379–2381]] In refractory VF/VT, amiodarone or lidocaine may be considered. [[K7 s. 2380–2381]] Vasopressin, alone or combined with adrenaline, offers no advantage over standard-dose adrenaline. [[K7 s. 2381]]</li>
<li><b>Tasks within the cycle.</b> Insert the airway device, confirm its position with waveform capnography, secure it and check that the intravenous line is patent. [[K7 s. 2379–2380]] In every cycle, look for and treat reversible causes. [[K7 s. 2379–2380]] If IV cannulation is difficult in a child or an adult, the intraosseous route can provide emergency access. [[K7 s. 2377]]</li>
</ul>
<details class="card"><summary>Other routes and indicators mentioned in the book's chapter introduction</summary>
<p>K7 states that in adults lidocaine, adrenaline, atropine, naloxone and vasopressin can be given through a catheter passed beyond the tip of the endotracheal tube, whereas sodium bicarbonate is not given by this route. [[K7 s. 2377]] The amount it gives for this route is 2–2.5 times the IV dose, and the drug is diluted in 5–10 mL of normal saline or distilled water. [[K7 s. 2377]]</p><p>Arterial hypercapnia causes intracellular acidosis in the tissues; unlike bicarbonate, CO₂ readily crosses cell membranes and the blood–brain barrier. [[K7 s. 2377]] A wide QRS following the pacing spike indicates electrical capture; mechanical capture is confirmed by an improvement in pulse or blood pressure. [[K7 s. 2377]]</p></details>
<p>CPR with extracorporeal membrane oxygenation (ECPR) has become more accessible; routine use is not recommended, but it may be considered if there is a reversible cause. [[K7 s. 2381]] Bedside ultrasound is optional; a competent practitioner should perform the examination without disrupting standard resuscitation. [[K7 s. 2381]] The use of ultrasound has been found to increase interruptions to compressions. [[K7 s. 2381]]</p>
</section>

<section class="wrap blk ders-sec" id="rs02a-aciklik"><h2>If the tongue, epiglottis or a foreign body obstructs the airway</h2>
<p class="intro">After starting compressions, assess the airway; with loss of consciousness the submandibular muscle tone may fall and the tongue or epiglottis may fall back. [[K7 s. 2382–2383]]</p>
${rs02aSekil('cene','Jaw thrust','If cervical injury is possible, the angles of the mandible are lifted without hyperextending the neck. [[K7 s. 2383]]')}
<p>If there are no signs of cervical instability, the first manoeuvre is head tilt–chin lift. [[K7 s. 2382]] Place the palm of one hand on the forehead to tilt the head back and use the fingers of the other hand to lift the chin. [[K7 s. 2382]] The jaw thrust may be more effective: the rescuer grips the angles of the mandible with both hands on either side of the head and lifts it forward. [[K7 s. 2382–2383]]</p>
<div class="cols"><div class="card"><h3>Visible obstruction in the mouth</h3><p>Vomit or a foreign body visible in the mouth of an unconscious patient is removed. [[K7 s. 2383]] K7 describes the Heimlich manoeuvre for a conscious person, or when the visible object cannot be removed with a finger. [[K7 s. 2383]]</p></div>
<div class="card"><h3>Abdominal thrusts</h3><p>In a standing or lying person, the hands are placed just above the umbilicus and clearly below the xiphoid. [[K7 s. 2383]] A rapid upward thrust elevates the diaphragm; air leaving the lungs dislodges the foreign body, and the manoeuvre may need to be repeated. [[K7 s. 2383]]</p></div></div>
<p>Rib fracture, visceral injury, and regurgitation with aspiration are complications of abdominal thrusts. [[K7 s. 2383]] For a foreign body in an infant, back blows are followed by chest thrusts; the K7 table lists the Heimlich manoeuvre in children and adults. [[K7 s. 2383–2384]]</p>
<p>Related lessons · <a href="#/dersler/klinik/02a">Airway assessment and mask ventilation</a> · <a href="#/dersler/resus/01b">The cervical spine in trauma</a></p>
</section>

<section class="wrap blk ders-sec" id="rs02a-soluk"><h2>Assess breathing after opening the airway</h2>
<p class="intro">As soon as the airway is open, look for chest movement, breath sounds and airflow; the absence of all three supports apnoea, whereas agonal breathing is common in arrest. [[K7 s. 2389]]</p>
${rs02aSekil('maske','From bag to face mask','Success is recognised by the chest rising and falling and by hearing and feeling the air leaving on expiration. [[K7 s. 2389]]')}
<p>In apnoea, if a bag and mask are ready, begin rescue breathing; use supplemental oxygen if available, preferably 100% oxygen. [[K7 s. 2389]] In hospital, devices that do not require the rescuer to use their own mouth should be immediately accessible everywhere. [[K7 s. 2389]]</p>
${rs02aSekil('solunum','What did you observe when you tried to give a breath?','After the airway is opened, breathing is assessed, and if a breath cannot be delivered, obstruction is sought again. [[K7 s. 2389]]')}
<ul><li><b>The first breaths.</b> In the book's account of apnoea, two slow breaths are initially given; each lasts 2 seconds in adults and 1–1.5 seconds in infants and children. [[K7 s. 2389]] If a breath cannot be delivered, reassess the position of the head and neck, use an oral airway if necessary and check for a foreign body. [[K7 s. 2389]] If the patient cannot be ventilated with a mask, reopening the airway or improving the mask seal is often sufficient. [[K7 s. 2389]]</li>
<li><b>Assisted ventilation.</b> If the airway is open but breathing is inadequate, check that the lungs inflate with each breath delivered via the bag and mask. [[K7 s. 2384]] Here the book describes a small tidal volume, an inspiration of 0.5–1 second and about 10 breaths/min to limit the adverse effect on cardiac preload. [[K7 s. 2384]] In the account of two-rescuer CPR, it states that compressions should not be paused if ventilation can be given during compressions. [[K7 s. 2384]]</li>
<li><b>Securing the airway.</b> In an adult, a tidal volume of 500–600 mL is given for rescue breaths; without an advanced airway, two breaths are given per 30 compressions. [[K7 s. 2389]] After intubation, a high concentration of oxygen may be given; overventilation during arrest can reduce cardiac output. [[K7 s. 2390]]</li></ul>
<aside class="note"><b>Read the ventilation rates in K7 in context.</b> Table 55–2 gives 6 breaths/min for adults, while the endotracheal tube footnote gives 8–10 breaths/min. [[K7 s. 2384]] The approximately 10 breaths/min in the bag-mask paragraph and the 6 breaths/min for a secured airway in the breathing section are not the same rate. [[K7 s. 2384]] [[K7 s. 2389–2390]] For those with adequate pulse or blood pressure, the text gives 6 breaths/min for adults and children older than 8 years, and 20–30 breaths/min for infants and children younger than 8 years. [[K7 s. 2390]]</aside>
<aside class="note plain"><b>Atlas note.</b> The book specifies 6 breaths/min for an adult with a secured airway and 2 seconds per breath in apnoea. The current AHA 2020 and ERC 2021 guidelines recommend one breath every 6 seconds (10/min) with an advanced airway in place and a breath of about 1 second.</aside>
<p>Even with a small tidal volume, positive-pressure mask ventilation can inflate the stomach; regurgitation and aspiration may develop. [[K7 s. 2384]] Although cricoid pressure may be considered for this purpose, the authors do not recommend its routine use because there are no data supporting its effectiveness. [[K7 s. 2389]]</p>
<h3>When to move to an advanced airway?</h3>
<p>The choice depends on the team's skill and on how much compressions will be interrupted during placement; studies comparing bag-mask with an advanced airway have not shown a consistent advantage. [[K7 s. 2384]] Although the optimal timing is unknown, a competent practitioner places an endotracheal tube (ETT) when conditions allow, and an alternative airway if this is not possible. [[K7 s. 2384]] [[K7 s. 2389]]</p>
<p>If a jaw thrust is keeping the airway open, do not delay compressions and ventilation while awaiting intubation; the procedure can be performed while CPR continues or during a pulse check. [[K7 s. 2389]] The interruption of compressions for an advanced airway and the interruption of ventilation for an intubation attempt should not exceed 10 seconds. [[K7 s. 2384]] [[K7 s. 2389–2390]]</p>
<ul><li><b>Choice of device.</b> K7 lists the oesophageal-tracheal Combitube, the laryngeal mask, the pharyngotracheal lumen airway, the King laryngeal tube and the cuffed oropharyngeal airway. [[K7 s. 2384]] It reports that the laryngeal mask is increasingly preferred in in-hospital arrest. [[K7 s. 2384]] <a href="#/dersler/klinik/02b">Supraglottic devices and laryngoscopes</a></li>
<li><b>Confirmation.</b> When an ETT is placed, use an end-tidal CO₂ indicator, capnometer or capnograph; continuous quantitative waveform capnography is preferred. [[K7 s. 2378]] [[K7 s. 2385]] These tools complement clinical checks such as auscultation. [[K7 s. 2385]]</li>
<li><b>Transport.</b> Carefully secure the confirmed airway with a tie or tape; the book reports that during transport airways may be displaced in up to 25% of cases. [[K7 s. 2385]]</li></ul>
<p>The physiological dead space/tidal volume ratio reflects the efficiency of carbon dioxide elimination; during CPR, low pulmonary blood flow and high alveolar pressures increase this ratio. [[K7 s. 2390]] When circulation returns, carbon dioxide accumulated in the periphery is carried to the lungs; minute ventilation may need to be increased by 50–100%. [[K7 s. 2390]] <a href="#/dersler/fizyoloji/11">Ventilation and dead space</a></p></section>

`
};
SAYFALAR['dersler/resus/02a'].html += `
<section class="wrap blk ders-sec" id="rs02a-jet"><h2>Front-of-neck airway and jet ventilation</h2>
<p class="intro">Cricothyrotomy or tracheotomy may be required when obstruction cannot be relieved by the usual manoeuvres, when intubation is impossible in severe facial trauma, or when repeated attempts are inadvisable in cervical trauma. [[K7 s. 2385]]</p>
${rs02aSekil('boyun','Find the midline of the cricothyroid membrane','A large-bore intravenous catheter or a purpose-built cannula is passed through the midline of the cricothyroid membrane into the trachea. [[K7 s. 2385]]')}
<ol class="iskelet"><li><b>Site and first confirmation.</b> Identify the cricothyroid membrane; while holding the trachea steady with one hand, enter in the midline with the other. [[K7 s. 2387]] In the example of a 14 G catheter-over-needle, easy aspiration of air shows that the tip is within the lumen. [[K7 s. 2387]]</li>
<li><b>Position of the catheter.</b> Advance the catheter and remove the needle; now attach the syringe to the catheter and confirm that the tip remains in the trachea by aspirating air again. [[K7 s. 2387]] Fix the catheter firmly to the skin; jet pressure may push the catheter out of the trachea, and if the tip remains in the subcutaneous tissue, massive subcutaneous emphysema may develop. [[K7 s. 2385]]</li>
<li><b>Pressure source.</b> The source text gives a driving pressure of 50 psi to provide adequate flow through a 12 or 14 G catheter. [[K7 s. 2385]] Wall oxygen, an oxygen cylinder or the fresh gas outlet of the anaesthetic machine are described as high-pressure sources. [[K7 s. 2387]]</li>
<li><b>Controlling flow.</b> A hand-operated jet injector or the oxygen flush valve of the anaesthetic machine governs inspiration; a pressure regulator reduces the risk of barotrauma. [[K7 s. 2387]] Using a jet ventilator together with a regulator improves control of the inspiratory cycle. [[K7 s. 2388]]</li></ol>
${rs02aSekil('jet','Where is flow lost in the jet system?','Ventilation through a narrow catheter requires high pressure, low compliance and secure connections. [[K7 s. 2385]] [[K7 s. 2387]]')}
<p>The chosen system must be immediately available, with secure connections and a low-compliance hose. [[K7 s. 2376]] Connecting a circle system, with its highly compliant corrugated breathing tubing and breathing bag, directly to a 12 or 14 G catheter does not provide adequate ventilation. [[K7 s. 2387]] A self-inflating resuscitation bag is also unreliable with the same catheter. [[K7 s. 2387]]</p>
<p>The connection the book describes for use outside the operating theatre or when no jet ventilator is available uses a 7.0 ETT connector, a 3 mL syringe and a 14 G catheter. [[K7 s. 2388]] Monitor the adequacy of ventilation, especially expiration, by chest wall movement and breath sounds. [[K7 s. 2388]]</p>
<div class="cols"><div class="card"><h3>Acute complications</h3><p>Pneumothorax, subcutaneous or mediastinal emphysema, bleeding, oesophageal puncture, aspiration and respiratory acidosis may develop. [[K7 s. 2388]]</p></div><div class="card"><h3>Late effects and limits</h3><p>Tracheomalacia, subglottic stenosis and vocal cord changes are late complications. [[K7 s. 2388]] Cricothyrotomy is generally not recommended in children younger than 10 years. [[K7 s. 2388]] Once oxygenation has been restored, a tracheotomy can be performed under more controlled conditions. [[K7 s. 2389]]</p></div></div>
<p>Related lesson · <a href="#/dersler/klinik/02d">Surgical airway and difficult airway management</a></p></section>

<section class="wrap blk ders-sec" id="rs02a-basi"><h2>Force, depth and relaxation in chest compressions</h2>
<p class="intro">If there is no pulse or the patient is severely hypotensive, support circulation with external chest compressions; add drugs and, for an appropriate rhythm, defibrillation to this support. [[K7 s. 2390]]</p>
${rs02aSekil('pompa','Where does the blood go in one compression cycle?','For heart and brain perfusion, equal time is given to compression and relaxation. [[K7 s. 2391]]')}
<p>Compression moves blood by two mechanisms: direct compression of the heart forms the cardiac pump, and the rise in intrathoracic pressure forms the thoracic pump. [[K7 s. 2390–2391]] In short CPR the cardiac pump predominates; as CPR is prolonged, the compliance of the heart falls and the contribution of the thoracic pump increases. [[K7 s. 2391]]</p>
${rs02aSekil('basi','Hand position and direction of force','The weight of the upper body is transmitted perpendicularly to the sternum through straight arms. [[K7 s. 2391]]')}
<p>In an adult, locate the xiphoid, place the heel of one hand on the lower half of the sternum and the other hand on top of it. [[K7 s. 2391]] The fingers may be interlocked or extended, but they must not touch the chest. [[K7 s. 2391]] With the shoulders directly over the hands, the elbows locked and the arms straight, press vertically with the weight of the upper body; then allow the sternum to return to its starting position. [[K7 s. 2391]]</p>
<h3>K7's basic life support comparison by age</h3>
<div class="rs02a-yas">
<article class="card"><h4>Infant · 1–12 months</h4>
<p><b>Site and method.</b> The table describes compression with two or three fingers, or encircling the chest with the hands and pressing with the thumbs. [[K7 s. 2384]] In the two-finger technique in the text, the middle and ring fingers are placed on the sternum one finger's breadth below the nipple line. [[K7 s. 2391]]</p>
<p><b>Depth and rate.</b> K7 gives a depth of ½–1 inch (1.5–2.5 cm), more than 100 compressions per minute and two breaths per 30 compressions. [[K7 s. 2391]] The table lists a brachial pulse and 20–30 breaths/min. [[K7 s. 2384]]</p></article>
<article class="card"><h4>Child · older than 12 months</h4>
<p><b>Site and method.</b> The table shows compression with the heel of one hand and a carotid check for the pulse. [[K7 s. 2384]] In the text, the compression depth is given as 1–1.5 inches (2–4 cm). [[K7 s. 2391]]</p>
<p><b>Rate.</b> The child column contains 100 compressions/min, a compression-to-breath ratio of 30:2 and 20–30 breaths/min. [[K7 s. 2384]] For a child with an adequate pulse, the respiratory rate in the text is further divided by age. [[K7 s. 2390]]</p></article>
<article class="card"><h4>Adult</h4>
<p><b>Site and method.</b> With the hands placed one over the other, the sternum is depressed by about 2 inches (5 cm); the carotid pulse is assessed. [[K7 s. 2390–2391]]</p>
<p><b>Rate.</b> With one or two rescuers, 3–4 seconds in total are allowed for the two breaths given after every 30 compressions. [[K7 s. 2376]] The book's key concepts and basic life support table give 100–120 compressions/min, whereas the external compression paragraph gives 100 compressions/min. [[K7 s. 2376]] [[K7 s. 2384]] [[K7 s. 2391]]</p></article></div>
<aside class="note plain"><b>Atlas note.</b> The book gives a compression depth of 1.5–2.5 cm for infants and 2–4 cm for children. Current guidelines recommend at least one third of the anteroposterior chest diameter (about 4 cm in infants and about 5 cm in children) and a rate of 100–120/min at all ages.</aside>
<p>As the rescuer tires, the compression rate may vary considerably; a metronome, verbal prompts or real-time audiovisual feedback can improve performance and survival. [[K7 s. 2391]] Resuscitation of the newborn is covered separately. [[K7 s. 2381]] <a href="#/dersler/klinik/18e">Fetal and neonatal resuscitation</a></p>
</section>

<section class="wrap blk ders-sec" id="rs02a-izlem"><h2>Are the compressions providing perfusion?</h2>
<p class="intro">An arterial pulsation felt during compressions does not by itself show the quality of compressions; a spontaneous pulsation independent of compressions suggests return of spontaneous circulation (ROSC). [[K7 s. 2391–2392]]</p>
<table class="tbl"><thead><tr><th>Monitored finding</th><th>Interpretation in K7</th></tr></thead><tbody>
<tr><td>End-tidal CO₂</td><td>&gt; 10 mmHg is consistent with good compressions. When CPR exceeds 20 minutes, &lt; 10 mmHg suggests that the likelihood of return of circulation is reduced. [[K7 s. 2392]]</td></tr>
<tr><td>Arterial pressure</td><td>A diastolic pressure &gt; 20 mmHg during relaxation suggests that compressions are adequate. [[K7 s. 2392]]</td></tr>
<tr><td>Jugular central venous saturation</td><td>If &lt; 30%, the adequacy of compressions and drug support is reassessed. [[K7 s. 2392]]</td></tr>
</tbody></table>
${rs02aSekil('izlem','How long does the rise on the capnogram last?','End-tidal CO₂, arterial diastolic pressure and central venous saturation are indirect indicators of compression adequacy. [[K7 s. 2391–2392]]')}
<p>K7 reports that earlier guidelines found no improvement in outcomes when resuscitation was adjusted to physiological targets; even so, monitoring helps assess the quality of CPR and recognise the return of circulation. [[K7 s. 2380]] In the book's "rule of tens and multiples", the aim is to take less than 10 seconds for each task: checking the pulse, and placing and securing the airway device. [[K7 s. 2380]]</p>
<ul><li><b>End-tidal carbon dioxide pressure (P<sub>ET</sub>CO₂).</b> In an intubated patient, a value above 10 mmHg is consistent with good compressions; in CPR lasting longer than 20 minutes, a value below 10 mmHg is associated with a low likelihood of return of circulation. [[K7 s. 2392]] The guideline associates a failure to rise above 10 mmHg after 20 minutes in an intubated patient with a reduced likelihood of ROSC. [[K7 s. 2381]] A transient rise may be seen after bicarbonate; a sudden, sustained rise favours ROSC. [[K7 s. 2392]]</li>
<li><b>Diastolic arterial pressure.</b> Coronary perfusion pressure is the difference between the diastolic pressure of the aorta and the diastolic pressure of the right atrium. [[K7 s. 2392]] Diastolic pressure measured from a radial, brachial or femoral artery gives an idea of this difference; a value above 20 mmHg during relaxation suggests that compressions are adequate. [[K7 s. 2391–2392]]</li>
<li><b>Central venous oxygen saturation (ScvO₂).</b> The target is above 30%; below 30% in the jugular vein is associated with a poor outcome. [[K7 s. 2381]] [[K7 s. 2392]] When you see such a value, consider improving compression technique and reviewing drug support. [[K7 s. 2392]]</li></ul>
<p>In a non-intubated patient, no specific P<sub>ET</sub>CO₂ threshold should be used to help decide to terminate CPR. [[K7 s. 2381]] Even in an intubated patient, none of these three physiological measurements alone should prompt a decision to terminate CPR. [[K7 s. 2392]]</p></section>

<section class="wrap blk ders-sec" id="rs02a-p1"><h2>Part I · Multiple true/false</h2><p>Assess each statement separately.</p>
<div data-viz="mtf" data-q="rs02a-1"></div><div data-viz="mtf" data-q="rs02a-2"></div><div data-viz="mtf" data-q="rs02a-3"></div></section>
<section class="wrap blk ders-sec" id="rs02a-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>An adult in front of you collapses and does not respond when called. [[K7 s. 2380]] You cannot feel a pulse. Describe your first intervention, the tasks you will assign to the team and how you will monitor the effect of compressions.</p></div>
<ol class="iskelet"><li>Recognise unresponsiveness, call for help and a defibrillator, and complete the pulse check in under 10 seconds. [[K7 s. 2380]]</li>
<li>With the patient supine on a firm surface, start with compressions; depress the lower half of the sternum by about 5 cm and allow full chest recoil. [[K7 s. 2382]] [[K7 s. 2391]]</li>
<li>Open the airway, distinguish agonal breathing from effective breathing and use a compression-to-ventilation ratio of 30:2 when there is no advanced airway. [[K7 s. 2382–2383]] [[K7 s. 2389]]</li>
<li>If there is a shockable rhythm on the monitor, give one shock and return to two minutes of CPR; in asystole and pulseless electrical activity, continue CPR directly. [[K7 s. 2380]]</li>
<li>Do not let intubation delay compressions; confirm tube position with waveform capnography and secure it. [[K7 s. 2385]] [[K7 s. 2389]]</li>
<li>Assess CPR quality using capnography, diastolic arterial pressure and ScvO₂ together; look for a sustained rise in CO₂ suggesting return of circulation. [[K7 s. 2391–2392]]</li></ol>
<p class="note"><b>Draw/Explain.</b> Draw the two branches of the algorithm at the rhythm check. For each branch, mark the first intervention, the point at which you will re-check the rhythm and the tasks to be done while compressions continue. [[K7 s. 2379–2380]]</p>
<h3>Possible follow-up questions</h3><ul><li>How does the possibility of cervical injury change your airway-opening manoeuvre?</li><li>Why is a low-compliance hose needed in jet ventilation?</li><li>What finding would you distinguish from a brief rise in CO₂ after bicarbonate administration?</li></ul></section>
<section class="wrap blk ders-sec" id="rs02a-ozet"><h2>Summary</h2><ul class="ozet">
<li>In a pulseless patient, start circulatory support before airway intervention. [[K7 s. 2376]]</li>
<li>Watch both the rise and the fall of the chest and check the expired air. [[K7 s. 2389]]</li>
<li>Limit interruptions during intubation and confirm placement with continuous waveform capnography. [[K7 s. 2384–2385]]</li>
<li>In jet ventilation, the pressure source, the hose and the fixation of the catheter are important together. [[K7 s. 2385]] [[K7 s. 2387]]</li>
<li>Give half of the cycle to compression and half to relaxation. [[K7 s. 2391]]</li>
<li>Interpret perfusion indicators together; a single low value alone is not a criterion for termination. [[K7 s. 2392]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02a"></div><nav class="ders-gec"><a href="#/dersler/resus/01c">← New approaches to burns and trauma care</a><a href="#/dersler/resus/02b">Next: Defibrillation and resuscitation drugs →</a></nav></section>`;
