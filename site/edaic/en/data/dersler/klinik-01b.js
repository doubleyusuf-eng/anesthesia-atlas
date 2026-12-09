VERI.sorular = VERI.sorular || {};
VERI.sorular['kl01b-1'] = {
  no: 1, kok: 'Clinical aim in choosing premedication', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 554]]',
  onermeler: [
    { t: 'In elective surgery, a sedative is usually given before the patient reaches the holding area.', d: false, n: 'As day-case surgery and same-day admission have become more common, giving a sedative before arrival in this area is very rare. [[K7 s. 554]]' },
    { t: 'Nasal dexmedetomidine is an option for a child expected to have separation anxiety.', d: true, n: 'Options used in the holding area include nasal dexmedetomidine and oral or intravenous midazolam. [[K7 s. 554]]' },
    { t: 'The purpose of giving fentanyl to an awake patient before a painful block is to reduce secretions.', d: false, n: 'A small dose of opioid is given to relieve procedural pain. [[K7 s. 554]]' },
    { t: 'Glycopyrronium bromide can reduce secretions before airway surgery.', d: true, n: 'Glycopyrronium bromide or atropine can be given before surgery to reduce airway secretions. [[K7 s. 554]]' },
    { t: 'Starting an opioid in the holding area is mandatory for multimodal analgesia.', d: false, n: 'If significant pain is expected, the book describes different combinations of nonsteroidal anti-inflammatory drugs, paracetamol, gabapentinoids and antiemetics. [[K7 s. 554]]' }
  ]
};
VERI.sorular['kl01b-2'] = {
  no: 2, kok: 'Content and timing of the perioperative record', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 555–558]]',
  onermeler: [
    { t: 'When a consultant\'s recommendation will not be followed, it is particularly important to write an explanation in the assessment note.', d: true, n: 'Document the consultant’s recommendation and explain your reasoning if you plan to take a different course. [[K7 s. 555]]' },
    { t: 'In an electronic anaesthesia record, an artefact can be stored as if it were a real measurement.', d: true, n: 'With automatic data transfer, an artefact can enter the record unnoticed. [[K7 s. 556]]' },
    { t: 'In the intraoperative drug record, if the dose and time are given, the route of administration may be omitted.', d: false, n: 'The route, dose and time are documented together. [[K7 s. 556]]' },
    { t: 'In US practice, arterial pressure and heart rate are charted at least every five minutes.', d: true, n: 'The interval between consecutive charted recordings must not exceed five minutes. [[K7 s. 557]]' },
    { t: 'In an inpatient, the 48-hour recovery assessment period starts at induction.', d: false, n: 'The period starts at discharge from the post-anaesthesia care unit. [[K7 s. 557]]' }
  ]
};
VERI.sorular['kl01b-3'] = {
  no: 3, kok: 'Evaluating a malpractice case in the USA', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 558–560]]',
  onermeler: [
    { t: 'When permanent harm is shown, the link between breach of duty and harm is also proven.', d: false, n: 'Harm and causation are separate elements, and the plaintiff must demonstrate the link between them. [[K7 s. 559]]' },
    { t: 'When the standard of care is assessed, the specific circumstances of the case are taken into account.', d: true, n: 'The criterion is the care that a reasonable and prudent physician would provide in similar circumstances, and the particular circumstances of each case are taken into account. [[K7 s. 559]]' },
    { t: 'Loss of income in a patient who cannot work is an example of special damages.', d: true, n: 'Loss of income is given as an example of special damages, and pain and suffering as an example of general damages. [[K7 s. 559]]' },
    { t: 'In a civil lawsuit in the USA, a preponderance of the evidence is sufficient for causation.', d: true, n: 'The alleged cause must be found more likely to be true than the alternative. [[K7 s. 560]]' },
    { t: 'If the standard of care has been breached, signed consent alone does not remove liability.', d: true, n: 'The patient\'s informed consent does not relieve a physician who practises below the standard from liability. [[K7 s. 560]]' }
  ]
};

// Her seçim bir klinik soruyu, kısa karar yolunu ve kaynaklı gerekçesini taşır.
const KL01B_DALLAR = {
  ilac: [
    ['Child', 'Separation from the parents', 'Separation anxiety', 'Premedication in the holding area', 'Children aged 2–10 years in particular, and their parents, may experience separation anxiety. [[K7 s. 554]] These children may benefit from premedication given in the preoperative holding area. [[K7 s. 554]] Commonly used options are oral or intravenous midazolam and nasal dexmedetomidine. [[K7 s. 554]]'],
    ['Adult', 'Adult with intravenous access', 'Sedation', 'Intravenous midazolam', 'In an adult, 1–5 mg of intravenous midazolam is often given once intravenous access has been established. [[K7 s. 554]]'],
    ['Procedure in an awake patient', 'Regional block or central line', 'Procedure-related pain', 'Small dose of an opioid', 'If a painful procedure will be performed on an awake patient, for example a regional block or insertion of a central venous catheter, a small dose of opioid is often given. [[K7 s. 554]] The typical choice is fentanyl. [[K7 s. 554]]'],
    ['Airway', 'Airway surgery or manipulation', 'Reducing secretions', 'Glycopyrronium bromide or atropine', 'A patient in whom airway surgery or extensive airway manipulation is expected benefits from an antimuscarinic given before surgery. [[K7 s. 554]] The aim is to reduce airway secretions before and during surgery. [[K7 s. 554]]'],
    ['Postoperative pain', 'Significant pain expected', 'Multimodal analgesia', 'Drug choice in the holding area', 'If significant postoperative pain is expected, multimodal analgesia is often planned in the holding area. [[K7 s. 554]] Nonsteroidal anti-inflammatory drugs, paracetamol and gabapentinoids can be used in different combinations, and antiemetics can also be added to the plan. [[K7 s. 554]]']
  ],
  once: [
    ['Findings', 'History and examination', 'Findings that influence the anaesthetic decision', 'Permanent patient record', 'Record the medical and surgical history, previous anaesthetics, the patient\'s current medications and allergies. [[K7 s. 555]] State separately which medications were taken on the day of surgery. [[K7 s. 555]] Examination findings, the ASA physical status class, relevant laboratory and imaging results and the electrocardiogram are included in the assessment note. [[K7 s. 555]]'],
    ['Consultation', 'Consultant\'s opinion', 'Will the recommendation be followed?', 'Recommendation and clinical reasoning', 'Record the recommendations of the specialists who give an opinion. [[K7 s. 555]] In particular, if you will follow a course different from the one the consultant recommended, the explanation for this decision must be in the record. [[K7 s. 555]]'],
    ['Plan and consent', 'Anaesthetic plan and options', 'Discussion with the patient or legal representative', 'Plan understood and accepted', 'State the choice of general anaesthesia, regional anaesthesia or sedation. [[K7 s. 555]] If invasive monitoring or an advanced technique will be used, add this to the plan. [[K7 s. 555]] You may write a short note stating that you explained the benefits, drawbacks and relative risks of the proposal and its alternatives, and that the patient understood and accepted them. [[K7 s. 555]]'],
    ['Final check', 'After the initial assessment', 'Has the patient\'s condition changed?', 'Record immediately before induction', 'In the USA, the Joint Commission (TJC) requires the patient to be reassessed immediately before anaesthesia. [[K7 s. 555]] If the patient was seen on another day, tests and consultations that have been added to the record since can be reviewed. [[K7 s. 555]] Even if less than a minute has passed since the initial assessment, the absence of change must be documented. [[K7 s. 555]]']
  ],
  sira: [
    ['Start', 'Preparation before anaesthesia', 'Checking the equipment and the patient', 'Record that the checks were done', 'Document that the anaesthesia machine and the other equipment to be used were checked before surgery. [[K7 s. 556]] The reassessment of the patient immediately before induction should also appear in the intraoperative record. [[K7 s. 556]]'],
    ['Drugs and fluids', 'What was given to the patient?', 'Drugs, intravenous fluids, blood products', 'Time, dose and route for drugs', 'For every intraoperative drug, write the time of administration, the dose and the route. [[K7 s. 556]] Record the intravenous fluids and blood products given, together with the estimated blood loss and urine output. [[K7 s. 556]]'],
    ['Procedure', 'Which technique was used?', 'Procedure note and special technique', 'Timing and manner of the event', 'For procedures such as tracheal intubation and placement of invasive monitors, add the relevant procedure note. [[K7 s. 556]] State whether hypotensive anaesthesia, one-lung ventilation, high-frequency jet ventilation or cardiopulmonary bypass was used. [[K7 s. 556]] Record when and how induction, positioning, surgical incision and extubation took place. [[K7 s. 556]]'],
    ['Monitoring', 'Monitors and laboratory', 'Measurements over time', 'Pressure and heart rate at least every 5 min', 'According to practice guidelines and established practice in the USA, arterial pressure and heart rate are charted at least every five minutes. [[K7 s. 557]] Other monitor data are also usually shown graphically, while techniques and complications are described in text. [[K7 s. 557]] Laboratory results obtained during surgery enter the record; with a linked electronic system, the results may be found in another part of the file. [[K7 s. 556]]'],
    ['Critical event', 'Arrhythmia or cardiac arrest', 'Timing and sequence of events', 'Separate event note if needed', 'Describe unusual events and complications. [[K7 s. 556]] A standard handwritten anaesthesia form may not be sufficient to describe the course of an arrest. [[K7 s. 557]] In such a case, it may be necessary to add a separate note describing the sequence of events to the record. [[K7 s. 557]]']
  ],
  sonra: [
    ['Handover', 'Leaving the operating theatre', 'Accompany the patient', 'Clinical status at handover', 'Write the patient\'s condition at the time of handover to the post-anaesthesia care unit (PACU) or intensive care nurse in the intraoperative record. [[K7 s. 557]] If you take a patient to the PACU, stay with them until normal vital signs have been measured and you have judged their condition to be stable. [[K7 s. 557]] Care of an unstable patient may need to be handed over to another physician. [[K7 s. 557]]'],
    ['Leaving the unit', 'Before leaving the PACU', 'Recovery from anaesthesia and complications', 'Final status and destination', 'Before the patient leaves the unit, the anaesthetist should record the recovery, any apparent anaesthesia-related complications and the early postoperative condition. [[K7 s. 557]] They should state whether the destination is the day-case care area, an inpatient ward, the intensive care unit or home. [[K7 s. 557]]'],
    ['Inpatient', 'After leaving the PACU', 'At least one assessment within 48 hours', 'General condition, complications and their treatment', 'In every inpatient, recovery from anaesthesia should be assessed at least once within the 48 hours following discharge from the PACU. [[K7 s. 557]] Record the patient\'s general condition, whether there are any anaesthesia-related complications and, if so, which measures were taken. [[K7 s. 557–558]]']
  ],
  olgu: [
    ['Duty', 'Has a doctor–patient relationship been established?', 'Professional duty', 'Duty to meet the standard of care', 'When a professional relationship is established between a physician and a patient, the physician takes on duties towards the patient. [[K7 s. 558–559]] One of these duties is to meet the standard of care. [[K7 s. 559]]'],
    ['Breach', 'Did the physician fulfil the duty?', 'Care expected and care provided', 'Breach of duty', 'If the duty that has been undertaken is not fulfilled, there is a breach. [[K7 s. 559]] The level expected of an anaesthetist in anaesthesia-specific knowledge and skills is higher than that expected of a general practitioner or a physician in another specialty. [[K7 s. 559]]'],
    ['Harm', 'How was the patient affected?', 'Resulting harm', 'General damages or special damages', 'The plaintiff must show that harm has occurred. [[K7 s. 559]] Pain and suffering are examples of general damages, and loss of income is an example of special damages. [[K7 s. 559]] In this case, the patient was unable to return to work because of permanent neuropsychological deficits. [[K7 s. 558]]'],
    ['Causation', 'Are the breach and the harm connected?', 'Would the harm have occurred without the breach?', 'Proximate cause of the harm', 'The plaintiff must show that the breach of duty was the proximate cause of the harm. [[K7 s. 559]] The burden of proving that the harm would not have occurred without the negligence, or that the physician\'s action was a substantial factor in causing the harm, generally lies with the plaintiff. [[K7 s. 559]]']
  ],
  kanit: [
    ['Key on the radiograph', 'Chest radiograph after thoracotomy', 'A key seen inside the patient', 'Res ipsa loquitur', 'A bunch of keys seen inside the patient on a radiograph taken after thoracotomy is an example of the res ipsa loquitur doctrine. [[K7 s. 559]] This doctrine, meaning “the thing speaks for itself”, allows negligence to be inferred from the available finding alone. [[K7 s. 559]]'],
    ['Arrest', 'Arrest during laparoscopic cholecystectomy', 'Is another cause possible?', 'Causation must be shown separately', 'In this case, the arrest itself is not enough to apply the res ipsa loquitur doctrine. [[K7 s. 559–560]] For this, the plaintiff would have to show that the arrest could not have occurred without negligence and that the event cannot be attributed to a cause outside the anaesthetist\'s control. [[K7 s. 560]]']
  ]
};

(function () {
  const nav = [
    ['ilac', 'Premedication'], ['once', 'Preoperative note'], ['sira', 'Operative record'],
    ['sonra', 'Recovery'], ['olgu', 'Arrest case'], ['kanit', 'Causation and consent'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
  ];
  function sekil(id, baslik, foot) {
    const secimler = KL01B_DALLAR[id].map(([ad, , , , metin]) => '<p><b>' + ad + '</b> · ' + metin + '</p>').join('');
    return '<div class="viz kl01b-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl01b_' + id + '">' + secimler + '</div><p class="viz-cap" aria-live="polite"></p>' + (foot ? '<p class="viz-foot">' + foot + '</p>' : '') + '</div>';
  }
  SAYFALAR['dersler/klinik/01b'] = {
    grup: 'dersler', eyebrow: 'Clinical · Chapter 1 · Lesson 01b',
    baslik: 'Premedication, perioperative documentation and case discussion',
    lede: 'What problem are you trying to solve when preparing the patient? What should the next physician be able to see when they open the record?',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad]) => '<button type="button" data-scroll="kl01b-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl01b-ilac"><h2>What purpose will premedication serve?</h2>
<p class="intro">In a classic study, a preoperative visit by the anaesthetist reduced the patient's anxiety more than sedative drugs did. [[K7 s. 554]]</p>
${sekil('ilac','Premedication: where, by which route and for what purpose?','As the patient moves from the ward to the operating theatre, the drug is now given in the holding area, according to the intended effect. The effect meters are schematic; drug, route and dose [[K7 s. 554]].')}
<div class="viz kl01b-sekil"><div class="viz-head"><h3>Premedication in the holding area</h3></div><div data-viz="kl01b_ilac_res"></div><p class="viz-cap" aria-live="polite">In day-case surgery, sedative drugs are given in the holding area according to the intended effect, not on the ward. [[K7 s. 554]]</p></div>
<details class="kl01b-soru"><summary>How do pain during an awake procedure and expected postoperative pain change the choice?</summary><p>An awake patient may experience pain from needle insertion for a regional block. This is why a small dose of fentanyl is given during preparation. [[K7 s. 554]] In a patient in whom significant pain is expected after surgery, the target extends to the early recovery period, and different drug groups can be combined in the holding area. [[K7 s. 554]]</p></details>
<h3>Where and when the drug is given</h3>
<p>It used to be thought that sedatives and antimuscarinics benefited all patients, and an opioid was often added to them. [[K7 s. 554]] With this approach, almost every patient was given premedication before reaching the preoperative holding area. [[K7 s. 554]]</p>
<p>When day-case surgery and same-day hospital admission became widespread, the timing of administration changed. [[K7 s. 554]] Giving a sedative-hypnotic or an opioid to a patient coming for elective surgery before reaching the holding area is now very rare. [[K7 s. 554]] The decision to give premedication should depend on the intended effect in that patient. [[K7 s. 554]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-once"><h2>What decision does the preoperative note document?</h2>
<p class="intro">The preoperative assessment goes into the patient's permanent record and shows which findings the anaesthetic plan is based on. [[K7 s. 555]] <a href="#/dersler/klinik/01a">History, examination, ASA class and choice of tests →</a></p>
${sekil('once','Assessment record: from the findings to the check before induction','A page is added to the record at each step; the final check is immediately before induction [[K7 s. 555]].')}
<h3>Documenting informed consent</h3>
<p>Document the informed consent discussion with the patient or their legal representative in the assessment note. [[K7 s. 555]] In some centres, consent for anaesthesia is included in the consent form for the surgical procedure. [[K7 s. 555]] Another practice is for the patient to read and sign a separate anaesthesia consent form containing the same information. [[K7 s. 555]]</p>
<details class="kl01b-soru"><summary>With the earlier assessment in the record, which question do you return to at the final check?</summary><p>The earlier note shows the findings of that day and the agreed plan. [[K7 s. 555]] The question to be answered immediately before anaesthesia is whether the patient's condition has changed between the first interview and induction. [[K7 s. 555]] A newly available result of a test requested on an earlier date, or a specialist opinion added to the record later, may be part of this check. [[K7 s. 555]]</p></details>
<h3>Who is the record kept for?</h3>
<ul><li><b>The team taking over care.</b> The physician's duty includes providing safe, high-quality and cost-effective care and documenting what has been done. [[K7 s. 554]] A team that later encounters the patient can trace the earlier care from the records and assess the quality of the service provided. [[K7 s. 554]]</li>
<li><b>The physician and the hospital.</b> In the payment system described in the book, a physician cannot be paid if the service is not documented, and incomplete documentation may not support the full payment that is due. [[K7 s. 554]] The hospital may find it harder to recover its costs, and the records may give the impression that the admission was unnecessary or longer than needed. [[K7 s. 554–555]]</li>
<li><b>Those who review the record later.</b> In a malpractice claim, scattered or inadequate documentation offers limited support to the defence. [[K7 s. 555]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01b-sira"><h2>Can the sequence of events be read from the operative record?</h2>
<p class="intro">The anaesthetic record documents intraoperative monitoring, guides later anaesthetics for the same patient, and provides data for quality assessment and billing. [[K7 s. 556]]</p>
${sekil('sira','Anaesthetic record: what information goes where?','The chart grid is drawn at 5-minute intervals; the BP (∨ ∧) and HR (•) values are schematic. Content of the record [[K7 s. 556–557]].')}
<div class="viz kl01b-sekil"><div class="viz-head"><h3>Anaesthesia workstation: monitor, AIMS and paper record</h3></div><div data-viz="kl01b_sira_res"></div><p class="viz-cap" aria-live="polite">In an electronic record, an artefact can pass as a real measurement, and attention can shift from the patient to the screen. [[K7 s. 556–557]]</p></div>
<h3>Electronic record and the bedside</h3>
<p>The record, whether kept on paper or electronically, should contain brief, accurate and clinically relevant information. [[K7 s. 556]] Anaesthesia information management systems (AIMS) generate some parts of the record automatically. [[K7 s. 556]] Although they have theoretical and practical advantages over the paper record, these systems have problems of their own. [[K7 s. 556]]</p>
<ul><li>An artefact can enter the record like a real measurement, and this error can go unnoticed. [[K7 s. 556]]</li><li>Attention directed to the computer can be drawn away from the patient. [[K7 s. 556]]</li><li>The device or software can stop working, and an electronic system increases cost. [[K7 s. 556]]</li></ul>
<details class="kl01b-soru"><summary>Where does the next anaesthetist learn how the intubation was performed?</summary><p>The chart of arterial pressure and heart rate provides timed data on the patient's monitoring. [[K7 s. 557]] Information on how the intubation was performed is in the relevant procedure note. [[K7 s. 556]] If a complication developed during the procedure, an account of the event is also entered in the record as text. [[K7 s. 557]] This record is a reference source for whoever will give the same patient an anaesthetic in future. [[K7 s. 556]]</p></details>
<p><a href="#/dersler/fizik/06b">How is arterial pressure measured? Lesson on cuff and invasive measurement →</a></p>
<h3>Consistency of times in cardiac arrest</h3>
<p>During an arrest, the anaesthesia record, nursing notes, resuscitation form and entries by other physicians in the record can be kept at the same time. [[K7 s. 557]] Recording the timing of events carefully prevents different times being reported for the same intervention. [[K7 s. 557]]</p>
<p>Plaintiffs' lawyers may put forward discrepancies in times as evidence of incompetence, inaccurate record-keeping or deception. [[K7 s. 557]] Missing, incorrect or illegible records make the physician's defence harder even against an unfounded claim. [[K7 s. 557]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-sonra"><h2>When is the recovery record complete?</h2>
<p class="intro">Handing the patient over to the recovery unit, assessing readiness for discharge from the unit and reassessing an inpatient’s recovery each require a separate entry. [[K7 s. 557]]</p>
${sekil('sonra','Timeline from handover to ward assessment','Operating theatre and PACU durations are not to scale; the ward axis shows the hours after leaving the PACU [[K7 s. 557–558]].')}
<details class="kl01b-soru"><summary>In a patient going to the ward, which two time points do you distinguish?</summary><p>The first is the discharge note written while the patient is still in the PACU; it reports the patient's condition at that moment and where care will continue. [[K7 s. 557]] The second is reassessment of the inpatient's recovery from anaesthesia on the ward. [[K7 s. 557]] There is no need to wait for the 48 hours to pass; the assessment is made at least once within this period following discharge from the unit. [[K7 s. 557]]</p></details>
<h3>Content of the postoperative note</h3>
<p>In the USA, the Centers for Medicare and Medicaid Services (CMS) have required the following fields in every postoperative note since 2009. [[K7 s. 557–558]]</p>
<dl class="kl01b-liste">
<dt>Respiration</dt><dd>Record the respiratory rate, airway patency and oxygen saturation. [[K7 s. 558]]</dd>
<dt>Circulation</dt><dd>State the pulse rate and blood pressure. [[K7 s. 558]]</dd>
<dt>Consciousness and temperature</dt><dd>Record mental status and body temperature separately. [[K7 s. 558]]</dd>
<dt>Symptoms and hydration</dt><dd>Assess pain, nausea and vomiting, and the patient's postoperative hydration status. [[K7 s. 558]]</dd></dl>
<p>If the anaesthetist is part of a perioperative care programme that provides continuity, or treats postoperative pain, they can continue the patient's care in the early recovery period. [[K7 s. 558]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-olgu"><h2>Case discussion · Cardiac arrest during elective surgery</h2>
<div class="kl01b-vaka"><strong>Case card</strong>
<p>A healthy 45-year-old man has a cardiac arrest during elective laparoscopic cholecystectomy. [[K7 s. 558]] Cardiopulmonary resuscitation is successful, but permanent neuropsychological deficits prevent the patient from returning to work. [[K7 s. 558]] One year later, the patient files a complaint against the anaesthetist, the surgeon and the hospital. [[K7 s. 558]]</p></div>
${sekil('olgu','Malpractice claim: a chain with four links','If one link cannot be shown, the claim cannot be established; positions on the scale are schematic [[K7 s. 558–559]].')}
<details class="kl01b-soru"><summary>Which of the four elements does the patient's inability to return to work illuminate?</summary><p>The permanent neuropsychological deficits and the inability to return to working life show how the patient was affected after the arrest. [[K7 s. 558]] If loss of income is claimed, this is the economic aspect of the harm. [[K7 s. 559]] Which duty was not fulfilled, and how this failing led to the harm, are assessed separately. [[K7 s. 559]] Even in this initially healthy patient, the possibility that the arrest arose from a cause outside the anaesthetist's control must be considered. [[K7 s. 558–560]]</p></details>
<h3>Who determines the standard of care?</h3>
<p>The criterion is the minimum level of care that a reasonable and prudent physician would provide in similar circumstances. [[K7 s. 559]] The physician is not expected to achieve the best or ideal result possible. [[K7 s. 559]] In court, this standard is usually explained by expert witnesses. [[K7 s. 559]]</p>
<p>In the USA, the law of the state or jurisdiction where the event took place applies. [[K7 s. 559]] Some states require the expert witness to have practised medicine recently in the same state or a neighbouring state, while others have no residency requirement. [[K7 s. 559]]</p>
<p>Each case is assessed in its own circumstances. [[K7 s. 559]] The law recognises that physicians may disagree and that different medical approaches may exist. [[K7 s. 559]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-kanit"><h2>Does an arrest alone indicate negligence?</h2>
<p class="intro">The plaintiff generally has to show the link between the harm and the physician's negligence, but some findings may by themselves allow negligence to be inferred. [[K7 s. 559]]</p>
${sekil('kanit','Does the finding speak for itself? Preponderance of the evidence','The scale shows the criterion in a civil lawsuit: the existence of the link must be more likely than its absence; the slider percentages are illustrative. For the example involving the keys and the doctrine of res ipsa loquitur, see [[K7 s. 559–560]].')}
<div class="viz kl01b-sekil"><div class="viz-head"><h3>Res ipsa loquitur on a radiograph after thoracotomy</h3></div><div data-viz="kl01b_kanit_res"></div><p class="viz-cap" aria-live="polite">A bunch of keys seen on a postoperative chest radiograph is the classic example that allows negligence to be inferred without seeking other evidence. [[K7 s. 559]]</p></div>
<p>In a civil lawsuit in the USA, a preponderance of the evidence is sufficient for causation, that is, the existence of the alleged link must be found more likely than its absence. [[K7 s. 560]] In a criminal case, however, each element of the alleged offence must be proven beyond reasonable doubt. [[K7 s. 560]]</p>
<details class="kl01b-soru"><summary>How are the family and the consent record assessed in the discussion after a complication?</summary><p>Seeing again a patient who was unconscious during surgery is one of the limited opportunities the anaesthetist has to build a relationship with the patient. [[K7 s. 560]] If the patient does not object, the family can take part in this discussion. [[K7 s. 560]] When previously obtained consent is assessed, the questions are whether the patient was told about the foreseeable risk and the treatment options, and how a reasonable person would have decided if appropriate information had been given. [[K7 s. 560]]</p></details>
<h3>Factors affecting the likelihood of a lawsuit</h3>
<dl class="kl01b-liste"><dt>Relationship with the patient and family</dt><dd>The anaesthetist often meets the patient just before anaesthesia, and the patient is unconscious for a large part of the care. [[K7 s. 560]] Therefore, preoperative and postoperative visits may be the only opportunities to build a good relationship. [[K7 s. 560]] If the patient does not object, include family members in the discussion, especially after an intraoperative complication. [[K7 s. 560]]</dd>
<dt>Informed consent</dt><dd>In the US law addressed in the book, intervening in a patient with decision-making capacity without their consent counts as assault and battery (unauthorised physical contact). [[K7 s. 560]] The patient must know the procedure under consideration, the reasonably foreseeable risks, the possible benefits and the treatment alternatives. [[K7 s. 560]]</dd>
<dt>Limits of consent</dt><dd>If the jury concludes that a reasonable person, appropriately informed, would have refused treatment, the physician can be held liable for that complication even if the procedure was performed flawlessly. [[K7 s. 560]] Documented consent also does not relieve a physician who breaches the standard of care of liability. [[K7 s. 560]]</dd>
<dt>Quality of documentation</dt><dd>Perioperative visits, the consent discussion, specialist consultations, intraoperative events and postoperative care must be recorded carefully. [[K7 s. 560]] Many courts and juries may regard a procedure that was not documented as not having been done. [[K7 s. 560]] Medical records must not be deliberately destroyed or altered. [[K7 s. 560]]</dd></dl></section>

<section class="wrap blk ders-sec" id="kl01b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl01b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<p>A 45-year-old patient who had an arrest during elective laparoscopic cholecystectomy cannot return to work because of permanent neuropsychological deficits despite successful resuscitation. [[K7 s. 558]] How do you document the event, and what questions must be addressed in the lawsuit the patient files one year later? [[K7 s. 558–559]]</p>
<h3>Answer outline</h3>
<ol><li>I state the time of the arrest, the course of the resuscitation and the condition at handover, and where the standard form is insufficient I write a separate event note. [[K7 s. 557]]</li>
<li>I ensure the times in the anaesthesia, nursing and resuscitation records are consistent. [[K7 s. 557]] In the postoperative note I state the complication, the general condition and the measures taken. [[K7 s. 557–558]]</li>
<li>I define the duty arising from the doctor–patient relationship, and compare the practice with the standard of care expected of an anaesthetist in similar circumstances. [[K7 s. 558–559]]</li>
<li>I assess the permanent loss of function and the breach of duty separately, and ask whether the alleged breach was the proximate cause of the harm. [[K7 s. 558–559]]</li></ol>
<h3>Draw/Explain</h3><p>Draw the sequence duty → breach → harm → causation, and explain the loss of work in this case under the appropriate heading. [[K7 s. 558–559]] Explain why an arrest alone cannot be regarded as evidence of negligence. [[K7 s. 559–560]]</p>
<h3>Additional questions</h3><ul><li>When defining the standard of care, why do the expert witness's expertise and the state where the event took place matter? [[K7 s. 559]]</li><li>How can inadequate information affect liability in a procedure performed with correct technique? [[K7 s. 560]]</li><li>If the patient goes to the ward, within what period do you reassess recovery from anaesthesia? [[K7 s. 557]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In premedication, anxiety, procedure-related pain, secretions or expected postoperative pain guide the choice of drug. [[K7 s. 554]]</li>
<li>The preoperative note documents the findings, plan, consent and final assessment. [[K7 s. 555]]</li>
<li>The intraoperative record must show the interventions and the timing of events, and the patient's condition at handover. [[K7 s. 556–557]]</li>
<li>In an inpatient, recovery is assessed at least once within 48 hours after leaving the PACU. [[K7 s. 557]]</li>
<li>For a negligence claim, duty, breach, harm and causation must be shown. [[K7 s. 558–559]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="01b"></div>
<nav class="kl01b-gecis" aria-label="Lesson navigation"><a href="#/dersler/klinik/01a">← Preoperative assessment, history, examination and laboratory tests</a><a href="#/dersler/klinik/02a">Next: Airway anatomy, assessment, preoxygenation and mask ventilation →</a></nav></section>`
  };
})();
