/* Kitap rehberi · bölüm bölüm deneme soruları, paket B (Gemini): Part I bölüm 10–15 (Paper B) MTF + Part II bölüm 20–23 SOE.
   Sayfalar: SAYFALAR['rehber/sorular/NN']; sorular: VERI.sorular['htp-NN-k'].
   Bütün sorular bu atlas için yazılmıştır; kitaptaki hiçbir sorunun kökü, senaryosu ya da önermesi kullanılmaz. */
VERI.sorular = VERI.sorular || {};

VERI.sorular['htp-10-1'] = {
  no: 1, kagit: 'Paper B · General anaesthesia',
  kok: 'At preoperative assessment, postoperative opioids are planned for a non-smoking female patient with a previous history of motion sickness. The team calculates the simplified Apfel score.', kaynak: '[[K4 s. 214]]',
  onermeler: [
    { t: 'This patient\'s simplified Apfel score is 4.', d: true, n: 'Female sex, non-smoking status, history of motion sickness and postoperative opioids each score 1 point. [[K4 s. 214]]' },
    { t: 'If the patient also reports vomiting after a previous operation, the score rises to 5.', d: false, n: 'Motion sickness and previous postoperative vomiting meet the same criterion. This patient has already scored a point for that history. [[K4 s. 214]]' },
    { t: 'The predicted PONV risk corresponding to this calculated score is 80%.', d: true, n: 'This value is the approximate risk estimate for the four-point group. [[K4 s. 214]]' },
    { t: 'If opioid-free analgesia had been planned instead of postoperative opioids, the score would have fallen to 2.', d: false, n: 'When a single criterion is removed, the score falls from 4 to 3. [[K4 s. 214]]' },
    { t: 'In a patient scoring zero, the probability of PONV is taken to be 0%.', d: false, n: 'Even at a score of zero, the baseline risk is 10%. [[K4 s. 214]]' },
  ],
};

VERI.sorular['htp-10-2'] = {
  no: 2, kagit: 'Paper B · General anaesthesia',
  kok: 'The malignant hyperthermia event record of an 80 kg patient is being reviewed. The team compares the amounts given with the dosing scheme reported in K4 and prepares a warning for future anaesthetics.', kaynak: '[[K4 s. 204]]',
  onermeler: [
    { t: 'A total of 80 mg dantrolene as the first bolus is sufficient to reach the target range.', d: false, n: 'Because the initial dose is 2–3 mg/kg, 160–240 mg is needed for 80 kg. [[K4 s. 204]]' },
    { t: 'If the record shows a 200 mg first bolus followed by a further 80 mg dose, both amounts conform to the scheme in the book.', d: true, n: 'At this weight the first amount equals 2.5 mg/kg and the second 1 mg/kg. K4 gives 2–3 mg/kg for the first administration and 1 mg/kg for supplementary doses. [[K4 s. 204]]' },
    { t: 'The result of a muscle sample taken in the sixth week can be interpreted independently of the acute muscle injury.', d: false, n: 'Damaged muscle may respond unreliably during testing. K4 advises waiting four months after the episode before taking a biopsy. [[K4 s. 204]]' },
    { t: 'Suxamethonium should also be avoided in a later procedure in the same patient.', d: true, n: 'Besides volatile anaesthetics, suxamethonium is also a known trigger. [[K4 s. 204]]' },
    { t: 'If genetic testing finds no variant associated with susceptibility, further muscle testing remains an option to record in this adult patient’s notes.', d: true, n: 'A negative genetic investigation alone does not exclude susceptibility. A muscle contracture test may be considered at a suitable time. [[K4 s. 204]]' },
  ],
};

VERI.sorular['htp-10-3'] = {
  no: 3, kagit: 'Paper B · General anaesthesia',
  kok: 'In a teaching record, direct laryngoscopy views of three different patients are compared. In the first record the glottis is fully seen, in the second only the posterior margin of the glottis is seen, and in the third only the epiglottis is visible.', kaynak: '[[K4 s. 203]]',
  onermeler: [
    { t: 'In the first record the view is recorded as Grade 1 even if a bougie was used.', d: true, n: 'Grading describes the anatomy that can be seen. If the whole glottis is seen, the device used does not change the grade. [[K4 s. 203]]' },
    { t: 'The view in the second record may require an aid such as a bougie for intubation.', d: true, n: 'When most of the glottis remains covered (Grade 2b), an additional aid is usually needed. [[K4 s. 203]]' },
    { t: 'The third record is coded as Grade 4 in the modified classification.', d: false, n: 'A view in which only the epiglottis is seen is Grade 3; in Grade 4 the epiglottis is not seen either. [[K4 s. 203]]' },
    { t: 'Marking the record in which only the epiglottis is seen as 2a also describes the same anatomical finding.', d: false, n: 'In a 2a record part of the glottis is seen. Because the glottis is not seen in the third record, this label cannot be used. [[K4 s. 203]]' },
    { t: 'The distinction between the second and third records rests on whether any glottic structures are seen at all.', d: true, n: 'In Grade 2b part of the glottis can be made out, whereas in Grade 3 only the epiglottis is visible. [[K4 s. 203]]' },
  ],
};

VERI.sorular['htp-10-4'] = {
  no: 4, kagit: 'Paper B · General anaesthesia',
  kok: 'The laboratory results of three siblings with different recovery times after suxamethonium are being reviewed. A\'s dibucaine number is 80, B\'s is 60 and C\'s is 20.', kaynak: '[[K4 s. 207]]',
  onermeler: [
    { t: 'C\'s enzyme is inhibited by dibucaine to a greater degree than A\'s.', d: false, n: 'The dibucaine number is the percentage inhibition; the number 20 indicates only 20% inhibition. [[K4 s. 207]]' },
    { t: 'The laboratory results are consistent with C being the sibling whose block lasts for hours.', d: true, n: 'Of the three results, C\'s is the most consistent with homozygosity for the atypical enzyme variant. K4 reports 4–8 hours of paralysis in this phenotype. [[K4 s. 207]]' },
    { t: 'In B, about 40% of the initial enzyme activity remains after dibucaine is added.', d: true, n: 'The number 60 shows the percentage inhibited. The remaining activity is 40% of the starting value. [[K4 s. 207]]' },
    { t: 'In a patient whose cholinesterase level is low for acquired reasons, the dibucaine number must also fall to 20.', d: false, n: 'Because the enzyme structure remains normal, the dibucaine number is measured as 80 in acquired deficiency. [[K4 s. 207]]' },
    { t: 'If low plasma cholinesterase activity is also measured in A, the two laboratory results can be reconciled.', d: true, n: 'Total activity and the proportion inhibited by dibucaine are separate measurements. A patient with a normal phenotype may have an acquired reduction in enzyme levels. [[K4 s. 207]]' },
  ],
};

VERI.sorular['htp-10-5'] = {
  no: 5, kagit: 'Paper B · General anaesthesia',
  kok: 'During major surgery, plasma fibrinogen is measured as 1.2 g/L in a 70 kg patient with serious bleeding. The team plans goal-directed replacement according to the 2013 European guideline reported in K4.', kaynak: '[[K4 s. 217]]',
  onermeler: [
    { t: 'Because plasma fibrinogen has fallen below the 1.5 g/L limit, starting fibrinogen concentrate is appropriate.', d: true, n: 'The ESAIC guideline recommends an initial dose of 20–50 mg/kg at a threshold of <1.5–2 g/L. [[K4 s. 217]]' },
    { t: 'In this patient, 500 mg fibrinogen concentrate for 70 kg is within the recommended initial range.', d: false, n: 'The 20–50 mg/kg range corresponds to 1400–3500 mg at 70 kg. [[K4 s. 217]]' },
    { t: 'When concentrate is not available, delaying fibrinogen replacement is the only option in this patient.', d: false, n: 'In the scheme reported in K4, cryoprecipitate can be used as a source of fibrinogen in this situation. [[K4 s. 217]]' },
    { t: 'If the fibrinogen level has been corrected, the clot is still weak and factor XIII activity is below 60%, the 30 IU/kg in the K4 scheme amounts to 2100 IU for this patient.', d: true, n: 'Factor XIII stabilises fibrin. With the dose in the book the calculation is 70 × 30 = 2100 IU. [[K4 s. 217]]' },
    { t: 'In a bleeding warfarin user, correcting fibrinogen alone also remedies the deficiency of vitamin K-dependent factors.', d: false, n: 'Correcting fibrinogen and reversing the effect of warfarin are separate treatment goals. For the latter, K4 lists vitamin K together with prothrombin complex concentrate. [[K4 s. 217]]' },
  ],
};

VERI.sorular['htp-11-1'] = {
  no: 1, kagit: 'Paper B · Regional anaesthesia',
  kok: 'For five unilateral rib fractures, intercostal nerve blocks are planned at five consecutive levels. 4 mL of 0.25% bupivacaine will be given at each level.', kaynak: '[[K4 s. 225]] [[K4 s. 487]]',
  onermeler: [
    { t: 'The total volume given at the five levels is 20 mL and the total mass of bupivacaine is 50 mg.', d: true, n: 'With 4 mL per level, a total of 20 mL is used; each mL of 0.25% solution contains 2.5 mg. [[K4 s. 225]] [[K4 s. 487]]' },
    { t: 'If skin pain is reduced after the block, the visceral pain of a coexisting liver injury is necessarily masked as well.', d: false, n: 'Somatic sensation from the wall and visceral sensation from the organs are carried by different pathways. [[K4 s. 225]]' },
    { t: 'Local anaesthetic is rapidly absorbed from the intercostal space, so monitor the patient closely for local anaesthetic systemic toxicity.', d: true, n: 'Multilevel injections and rapid systemic absorption increase the risk of toxicity. [[K4 s. 225]]' },
    { t: 'When the block is performed bilaterally, the possibility of pneumothorax is eliminated.', d: false, n: 'Bilateral block carries a high risk of bilateral pneumothorax, which can have serious consequences. [[K4 s. 225]]' },
    { t: 'If skin analgesia is inadequate and the same volume is repeated at the same five levels, the total bupivacaine remains 50 mg.', d: false, n: 'The repeated series also contains 50 mg. The total amount given to the patient over the two series is 100 mg. [[K4 s. 225]] [[K4 s. 487]]' },
  ],
};

VERI.sorular['htp-11-2'] = {
  no: 2, kagit: 'Paper B · Regional anaesthesia',
  kok: 'Before spinal anaesthesia in a morbidly obese adult with scoliosis, a lumbar ultrasound scan is performed with a curved-array probe. The operator marks the midline and the target interspace.', kaynak: '[[K4 s. 228–229]]',
  onermeler: [
    { t: 'Pressing the probe firmly into the skin overestimates the depth of the ligamentum flavum.', d: false, n: 'Excessive pressure that compresses the soft tissue leads to underestimation of the true needle depth. [[K4 s. 228]]' },
    { t: 'Palpating Tuffier’s line alone does not reliably identify the L3/4 interspace.', d: true, n: 'The intercristal line is often misleading and may lead to selection of a higher interspace than intended. [[K4 s. 229]]' },
    { t: 'Even if the conus is not seen in an adult scan, bony landmarks can be used for lower lumbar entry.', d: true, n: 'Counting interspaces upward from the sacrum does not require the conus to be seen directly. [[K4 s. 228]]' },
    { t: 'If the site marked by palpation as L3/4 is found to be higher on ultrasound, keeping the first mark guarantees a safe level.', d: false, n: 'The intercristal line can mislead. Especially in difficult anatomy, the entry level is verified by counting the interspaces upward from the sacrum. [[K4 s. 228–229]]' },
    { t: 'In severe spinal stenosis, the same volume of local anaesthetic may produce a higher block than expected.', d: true, n: 'A narrow canal and reduced CSF volume predispose to higher spread of the drug. [[K4 s. 229]]' },
  ],
};

VERI.sorular['htp-11-3'] = {
  no: 3, kagit: 'Paper B · Regional anaesthesia',
  kok: 'An epidural catheter is planned for the next day in a patient given prophylactic low-molecular-weight heparin (LMWH) at 22.00. LMWH will be restarted after the catheter is removed postoperatively.', kaynak: '[[K4 s. 227]] [[K4 s. 230]]',
  onermeler: [
    { t: 'At 08.00, the recommended waiting period for the epidural procedure has yet to elapse.', d: true, n: 'In the scheme reported in K4, one waits more than 12 hours after the last prophylactic dose; at 08.00 only 10 hours have elapsed. [[K4 s. 230]]' },
    { t: 'If the epidural catheter is removed at 14.00, the first postoperative LMWH dose can be given safely at 16.00.', d: false, n: 'LMWH should not be given for at least 4 hours after catheter removal. [[K4 s. 230]]' },
    { t: 'Once the required waiting time has elapsed, an epidural can be performed on a patient with decision-making capacity who has explicitly refused it.', d: false, n: 'Suitability of anticoagulant timing does not replace consent for the procedure. [[K4 s. 227]] [[K4 s. 230]]' },
    { t: 'If there is also raised intracranial pressure due to a mass effect, reaching the appropriate time with respect to LMWH does not make a spinal procedure safe.', d: true, n: 'With a pressure gradient present, dural puncture carries a risk of herniation. This risk is independent of the last dose of LMWH. [[K4 s. 227]]' },
    { t: 'When placing an epidural at the mid-thoracic level, a paramedian approach may offer an advantage over the midline.', d: true, n: 'In the mid-thoracic region the paramedian technique is considered easier and more reliable. [[K4 s. 230]]' },
  ],
};

VERI.sorular['htp-11-4'] = {
  no: 4, kagit: 'Paper B · Regional anaesthesia',
  kok: 'Ultrasound-guided peripheral blocks are planned in two obese patients, one for forearm surgery and the other for ankle surgery. An axillary approach is chosen for the first patient and a popliteal sciatic approach for the second.', kaynak: '[[K4 s. 233–234]]',
  onermeler: [
    { t: 'In both patients the linear probe should be put aside because of body mass index alone, even if the nerves are seen close to the skin.', d: false, n: 'In probe selection, the true depth of the target matters. In both approaches superficial targets can be imaged with a linear probe. [[K4 s. 233–234]]' },
    { t: 'If there is a mild coagulation disorder, the axillary approach offers a compressibility advantage over the infraclavicular approach in the first patient.', d: true, n: 'Axillary vessels can be compressed, in contrast to the subclavian vessels behind the clavicle. [[K4 s. 233]]' },
    { t: 'Preserved sensation around the medial malleolus while the dorsum of the foot is numb proves that the sciatic block has failed.', d: false, n: 'The saphenous nerve also supplies sensation to the medial ankle. This area, which lies outside the sciatic block, is assessed separately. [[K4 s. 234]]' },
    { t: 'To anaesthetise the anterolateral skin of the forearm in the first patient, the musculocutaneous nerve must be targeted separately.', d: true, n: 'Even if the main branches within the axillary sheath are blocked, the musculocutaneous nerve must be blocked separately. [[K4 s. 233]]' },
    { t: 'Seeing dorsiflexion of the foot shows that the femoral nerve is being stimulated.', d: false, n: 'This movement is consistent with the common peroneal component of the sciatic nerve. Femoral nerve stimulation produces knee extension. [[K4 s. 234]]' },
  ],
};

VERI.sorular['htp-11-5'] = {
  no: 5, kagit: 'Paper B · Regional anaesthesia',
  kok: 'In the outpatient clinic, the suitability of four patients for regional anaesthesia is being discussed: a patient with multiple sclerosis who will give birth, a patient with severe diabetic polyneuropathy, a patient with a high cervical spinal cord injury and a patient who is a candidate for thyroid surgery.', kaynak: '[[K4 s. 233]] [[K4 s. 235]]',
  onermeler: [
    { t: 'There is no evidence that epidural analgesia in labour increases the risk of relapse in women with multiple sclerosis.', d: true, n: 'An increase in relapse has not been demonstrated in patients with multiple sclerosis who receive epidural analgesia in labour. [[K4 s. 235]]' },
    { t: 'In a patient with a cervical injury, interrupting the surgical stimulus with a neuraxial block can reduce the risk of autonomic dysreflexia.', d: true, n: 'Blocking the stimulus arising below the level of injury helps to prevent intraoperative dysreflexia. [[K4 s. 235]]' },
    { t: 'In a person with diabetic neuropathy, adding a vasoconstrictor is a protective measure for the nerve\'s blood supply.', d: false, n: 'Endoneurial microcirculation may already be impaired. For this reason K4 advises avoiding the addition of adrenaline. [[K4 s. 235]]' },
    { t: 'After thyroid surgery, a superficial cervical plexus block carries a higher risk of life-threatening complications than a deep block.', d: false, n: 'The likelihood of vertebral artery puncture, intrathecal spread and serious complications is greater with a deep cervical block. [[K4 s. 233]]' },
    { t: 'The development of unilateral ptosis and miosis after a neck block is consistent with spread to sympathetic fibres.', d: true, n: 'Involvement of the stellate ganglion may explain Horner syndrome. [[K4 s. 233]]' },
  ],
};

VERI.sorular['htp-12-1'] = {
  no: 1, kagit: 'Paper B · Special anaesthesia',
  kok: 'In a postpartum woman who develops tachycardia 6 hours after delivery, there is little visible vaginal bleeding. In the same unit, a magnesium infusion has been started in another pregnant woman with severe pre-eclampsia.', kaynak: '[[K4 s. 249]] [[K4 s. 251]]',
  onermeler: [
    { t: 'If the first patient\'s blood loss is calculated from the amount on the pads alone, the blood collecting within the uterus is also taken into account.', d: false, n: 'An atonic uterus can retain blood within it. The externally visible amount may understate the true loss that is causing the tachycardia. [[K4 s. 251]]' },
    { t: 'Uterine blood loss that causes signs of hypovolaemia at the sixth hour counts as primary postpartum haemorrhage.', d: true, n: 'The blood loss is clinically significant and began within the first 24 hours after delivery. [[K4 s. 251]]' },
    { t: 'In pre-eclampsia, platelet function may be impaired even if the platelet count is close to normal limits.', d: true, n: 'Pre-eclampsia can cause platelet dysfunction independently of the platelet count. [[K4 s. 249]]' },
    { t: 'Vasogenic oedema in the posterior brain regions in the second patient, who develops visual disturbance, is incompatible with pre-eclampsia.', d: false, n: 'Autoregulation in the posterior circulation may be disrupted. These findings are consistent with PRES. [[K4 s. 249]]' },
    { t: 'When salvaged blood is washed and passed through a leucocyte filter in an RhD-negative pregnant woman, anti-D immunoglobulin can prevent alloimmunisation.', d: true, n: 'Washing and the leucocyte filter remove harmful particles; anti-D provides protection against fetal red cells. [[K4 s. 251]]' },
  ],
};

VERI.sorular['htp-12-2'] = {
  no: 2, kagit: 'Paper B · Special anaesthesia',
  kok: 'Synchronised cardioversion is being prepared for a narrow-complex tachycardia with a pulse in a 20 kg child. The team checks the energy selection against the AHA 2020 scheme reported in K4.', kaynak: '[[K4 s. 257]] [[K4 s. 372]]',
  onermeler: [
    { t: 'Setting 10–20 J for the first synchronised cardioversion and 40 J for the second attempt if it fails is appropriate.', d: true, n: 'In a child the first energy is 0.5–1 J/kg (10–20 J) and the second dose is 2 J/kg (40 J). [[K4 s. 257]]' },
    { t: 'If 20 J was used at the first attempt, repeating the same energy delivers the energy per kilogram of the second step of the scheme.', d: false, n: 'In this child 20 J equals 1 J/kg. For 2 J/kg in the second step, 40 J is needed. [[K4 s. 257]]' },
    { t: 'If the rhythm later turns into pulseless VT refractory to three shocks, the weight-based amount of amiodarone is 100 mg.', d: true, n: 'In this separate arrest scenario, 5 mg/kg is multiplied by 20 kg. [[K4 s. 257]] [[K4 s. 372]]' },
    { t: 'When the pulse is lost, the synchronisation setting used for SVT with a pulse should be kept for polymorphic VT.', d: false, n: 'Pulseless polymorphic VT is a shockable arrest rhythm and requires defibrillation without waiting for synchronisation. [[K4 s. 257]] [[K4 s. 372]]' },
    { t: 'With a tracheal tube in place providing effective ventilation, compressions must be paused for each breath.', d: false, n: 'With an advanced airway, breaths can be given during continuous compressions. [[K4 s. 257]]' },
  ],
};

VERI.sorular['htp-12-3'] = {
  no: 3, kagit: 'Paper B · Special anaesthesia',
  kok: 'In a thoracic surgery and difficult airway workshop, two physiological mechanisms are discussed: pulmonary vascular resistance during one-lung ventilation (OLV) and apnoeic oxygenation with an open airway.', kaynak: '[[K4 s. 260]] [[K4 s. 264]]',
  onermeler: [
    { t: 'When 230 mL of oxygen per minute is consumed during apnoea while 20 mL of CO₂ enters the alveolus, the net difference of 210 mL/min draws oxygen down the trachea.', d: true, n: 'Because most of the CO₂ produced is buffered, the net reduction in gas in the alveoli creates a pressure gradient. [[K4 s. 264]]' },
    { t: 'To limit hypoxaemia during OLV, PVR should be kept high in the non-ventilated lung and low in the ventilated lung.', d: true, n: 'This difference in resistance directs blood flow towards the lung where gas exchange takes place. [[K4 s. 260]]' },
    { t: 'Overinflating the ventilated lung continuously reduces vascular resistance.', d: false, n: 'Stretching of the alveolar capillaries can raise resistance. Pulmonary vascular resistance is lowest around functional residual capacity. [[K4 s. 260]]' },
    { t: 'Removing nitrogen with 100% oxygen during preoxygenation prevents the formation of atelectasis.', d: false, n: 'When poorly soluble nitrogen is replaced by rapidly absorbed oxygen, absorption atelectasis is facilitated. [[K4 s. 264]]' },
    { t: 'Reperfusion injury may develop when the non-ventilated lung is re-expanded.', d: true, n: 'The perfusion and ventilation that follow the period of collapse can also cause injury in the operated lung. [[K4 s. 260]]' },
  ],
};

VERI.sorular['htp-12-4'] = {
  no: 4, kagit: 'Paper B · Special anaesthesia',
  kok: 'In a patient monitored for severe traumatic brain injury, mean arterial pressure (MAP) is measured as 85 mmHg and intracranial pressure (ICP) as 20 mmHg. The team reviews the cerebral perfusion pressure (CPP) and the PaCO₂ target.', kaynak: '[[K4 s. 266]]',
  onermeler: [
    { t: 'The CPP calculated from these values is 65 mmHg, which lies within the recommended target range of 60–70 mmHg.', d: true, n: 'CPP = MAP − ICP = 85 − 20 = 65 mmHg. The target given in K4 for adults is 60–70 mmHg. [[K4 s. 266]]' },
    { t: 'Routinely forcing CPP above 70 mmHg with fluids and vasopressors carries no additional respiratory risk.', d: false, n: 'Attempts to aggressively maintain CPP at >70 mmHg carry a risk of adult respiratory failure. [[K4 s. 266]]' },
    { t: 'In this patient with no sign of herniation, routine hyperventilation on the first day may reduce cerebral perfusion further.', d: true, n: 'Cerebral blood flow may be low in the early period. Prophylactic hypocapnia increases this risk. [[K4 s. 266]]' },
    { t: 'To lower ICP, PaCO₂ should be kept at ≤25 mmHg (3.3 kPa) for a prolonged period as a prophylactic measure.', d: false, n: 'Prolonged prophylactic hyperventilation that keeps PaCO₂ at ≤25 mmHg (3.3 kPa) for ICP control is avoided. [[K4 s. 266]]' },
    { t: 'If ICP rises while MAP is unchanged, the calculated perfusion pressure falls.', d: true, n: 'ICP is subtracted in calculating CPP. A narrowing pressure difference does not by itself establish a diagnosis of herniation. [[K4 s. 266]]' },
  ],
};

VERI.sorular['htp-12-5'] = {
  no: 5, kagit: 'Paper B · Special anaesthesia',
  kok: 'At a discharge interview after a coeliac plexus procedure, the patient wants to distinguish two complaints. The deep pain from an upper abdominal tumour has decreased, while the previously diagnosed painful diabetic neuropathy continues.', kaynak: '[[K4 s. 281]] [[K4 s. 283]]',
  onermeler: [
    { t: 'Diarrhoea following this procedure is a finding against involvement of the sympathetic fibres.', d: false, n: 'Reduced sympathetic activity after a coeliac block can increase intestinal motility. [[K4 s. 281]]' },
    { t: 'If dizziness after the procedure is accompanied by low blood pressure, sympathetic block is among the possible explanations.', d: true, n: 'A procedure directed at the coeliac plexus can cause hypotension by reducing sympathetic tone. [[K4 s. 281]]' },
    { t: 'Persistence of foot pain shows that the coeliac procedure did not reach its target in the upper abdomen.', d: false, n: 'Visceral pain from the upper abdomen and diabetic nerve damage rest on different mechanisms. Coeliac block does not treat foot neuropathy. [[K4 s. 281]] [[K4 s. 283]]' },
    { t: 'Pregabalin and duloxetine are among the first-line options for the foot pain.', d: true, n: 'In painful diabetic neuropathy, pregabalin and duloxetine are first-line treatments. [[K4 s. 283]]' },
    { t: 'After the procedure, paraplegia due to injury to the artery of Adamkiewicz and pneumothorax due to proximity to the pleura have been reported, although rarely.', d: true, n: 'Proximity of the needle to the pleura can lead to pneumothorax, and injury to the artery of Adamkiewicz can rarely lead to paraplegia. [[K4 s. 281]]' },
  ],
};

VERI.sorular['htp-13-1'] = {
  no: 1, kagit: 'Paper B · Intensive care',
  kok: 'A spontaneous breathing trial is being performed in a patient who has been on controlled mechanical ventilation for seven days. Respiratory rate is 30/min and mean tidal volume is 250 mL (0.25 L). Airway secretions are heavy and the cough is weak.', kaynak: '[[K4 s. 312]]',
  onermeler: [
    { t: 'In this measurement the rapid shallow breathing index is 120 breaths/min/L, which supports the likelihood of difficulty in weaning.', d: true, n: '30 divided by 0.25 is 120. K4 reports cut-off values that vary between 80 and 105 according to the studies. [[K4 s. 312]]' },
    { t: 'If tidal volume doubles at the same respiratory rate, f/VT also doubles.', d: false, n: 'The denominator of the ratio becomes larger. If tidal volume is 0.5 L, the index falls to 60. [[K4 s. 312]]' },
    { t: 'Even if the index falls in a later trial, a weak cough and heavy secretions affect the extubation decision.', d: true, n: 'Breathing pattern and the ability to clear the airway are different functions. Retention of secretions increases the risk of extubation failure. [[K4 s. 312]]' },
    { t: 'By entering the tidal volume directly as 250 mL in the denominator, we can compare the 0.12 we obtain with the cut-off values in the book.', d: false, n: 'These thresholds apply when tidal volume is used in litres. Without unit conversion, the index appears a thousand times smaller. [[K4 s. 312]]' },
    { t: 'Prolonged exposure to steroids, neuromuscular blockers and aminoglycosides is associated with critical illness neuromyopathy.', d: true, n: 'Prolonged use of these drug groups contributes to acquired muscle weakness in intensive care. [[K4 s. 312]]' },
  ],
};

VERI.sorular['htp-13-2'] = {
  no: 2, kagit: 'Paper B · Intensive care',
  kok: 'In a patient with bilateral pulmonary emboli found on CTPA, systolic blood pressure has fallen from 135 mmHg to 85 mmHg and has not recovered for 20 minutes. There is no new arrhythmia, sepsis or hypovolaemia. Central venous pressure (CVP) is progressively rising.', kaynak: '[[K4 s. 300–301]]',
  onermeler: [
    { t: 'It can be concluded that in this patient cardiac output is also rising while CVP rises.', d: false, n: 'Right ventricular failure due to embolism can raise filling pressure while reducing forward flow. [[K4 s. 300]]' },
    { t: 'Both the latest value of 85 mmHg and the fall of 50 mmHg, together with the stated duration and the exclusions, meet the criterion for sustained hypotension.', d: true, n: 'When other causes are excluded, systolic hypotension lasting more than 15 minutes places confirmed embolism in the high-risk group. [[K4 s. 300]]' },
    { t: 'When the right ventricle decompensates, pulmonary artery pressure falls while CVP may continue to rise.', d: true, n: 'When PVR exceeds the compensation threshold, cardiac output and PAP fall while CVP continues to increase. [[K4 s. 300]]' },
    { t: 'If the troponin result comes back normal, the patient is considered low risk despite ongoing hypotension.', d: false, n: 'Imaging has confirmed the diagnosis. A normal biomarker does not change the high-risk class when there is haemodynamic compromise. [[K4 s. 300–301]]' },
    { t: 'Even if the pressure drop continued for the same duration but was due to blood loss, this observation alone is not enough to regard the embolism as high risk.', d: true, n: 'Hypovolaemia is one of the causes that must be excluded before sustained hypotension can be attributed to PE. [[K4 s. 300]]' },
  ],
};

VERI.sorular['htp-13-3'] = {
  no: 3, kagit: 'Paper B · Intensive care',
  kok: 'A person with reduced oral intake before an elective procedure has omitted basal insulin and continued empagliflozin. Blood gas shows metabolic acidosis, blood ketones are raised and glucose is 180 mg/dL. When urea and creatinine are converted to the same molar unit, the ratio is 130:1.', kaynak: '[[K4 s. 315]] [[K4 s. 317]]',
  onermeler: [
    { t: 'A blood glucose below 250 mg/dL does not exclude diabetic ketoacidosis in this patient.', d: true, n: 'In those taking an SGLT-2 inhibitor, euglycaemic DKA can develop with normal or mildly raised glucose. [[K4 s. 317]]' },
    { t: 'Omission of insulin when oral intake fell helps to explain this acid–base disturbance.', d: true, n: 'In patients taking an SGLT-2 inhibitor, missed insulin doses and reduced food intake increase the risk of ketosis. [[K4 s. 317]]' },
    { t: 'Because glucose is not very high, the raised ketones found should be removed from the differential diagnosis of the acidosis.', d: false, n: 'Urinary glucose loss can limit serum glucose. The raised ketones and the acidosis should still be interpreted together. [[K4 s. 317]]' },
    { t: 'A high urea/creatinine ratio of 130:1 is a typical finding of severe liver failure.', d: false, n: 'Because urea is synthesised in the liver, in severe hepatic dysfunction the ratio does not rise and may be low. [[K4 s. 315]]' },
    { t: 'Renal hypoperfusion due to dehydration can increase urea reabsorption and raise the urea/creatinine ratio.', d: true, n: 'When both concentrations are in the same molar unit, the reference ratio lies between 40:1 and 100:1; in volume depletion urea rises disproportionately. [[K4 s. 315]]' },
  ],
};

VERI.sorular['htp-13-4'] = {
  no: 4, kagit: 'Paper B · Intensive care',
  kok: 'At an intensive care handover, two procedures have been postponed. In one patient gastric feeding was planned while shock was worsening. In the other, testing to diagnose death by neurological criteria was requested after cooling and muscle relaxant administration.', kaynak: '[[K4 s. 321–322]]',
  onermeler: [
    { t: 'While uncontrolled shock and acidosis persist, enteral feeding should be started immediately without delay.', d: false, n: 'European intensive care nutrition guidelines (ESICM/ESPEN) advise withholding enteral feeding until shock and acidosis are controlled. [[K4 s. 321]]' },
    { t: 'After the first patient is stabilised, the benefit of erythromycin started for gastric intolerance may diminish within days.', d: true, n: 'K4 reports the marked reduction in prokinetic response after 72 hours. Starting feeding before shock has resolved is a separate decision. [[K4 s. 321]]' },
    { t: 'The absence of a response on examination during active cooling can be interpreted independently of the effects of hypothermia.', d: false, n: 'Hypothermia suppresses neurological responses. Without adequate rewarming and the other preconditions being met, the examination cannot be used for a definitive diagnosis. [[K4 s. 322]]' },
    { t: 'Even once the patient has warmed, a persisting muscle relaxant effect prevents interpretation of motor unresponsiveness.', d: true, n: 'Pharmacological paralysis can make the patient appear motionless. This effect is excluded before the examination. [[K4 s. 322]]' },
    { t: 'Measuring blood pressure is sufficient to show that the effect of sedative drugs has worn off.', d: false, n: 'Haemodynamics and sedative effect are assessed separately. It must be shown that the drugs are not suppressing responses during the examination. [[K4 s. 322]]' },
  ],
};

VERI.sorular['htp-13-5'] = {
  no: 5, kagit: 'Paper B · Intensive care',
  kok: 'An intubated intensive care patient opens their eyes to voice and makes eye contact for 5 seconds. The Critical-Care Pain Observation Tool (CPOT) score is calculated as 4. The team is planning CAM-ICU screening and sedation.', kaynak: '[[K4 s. 323]]',
  onermeler: [
    { t: 'Five seconds of eye contact is consistent with RASS −2, and in this patient one can proceed to delirium screening.', d: true, n: 'Brief eye contact to voice indicates light sedation. CAM-ICU is applied separately to determine the screening result. [[K4 s. 323]]' },
    { t: 'A CPOT of 4 shows that the CAM-ICU result is also positive.', d: false, n: 'CPOT measures pain behaviours. This score calls for an intervention for pain; it does not give the delirium result. [[K4 s. 323]]' },
    { t: 'If the patient had been at RASS −4, delirium could have been safely excluded with CAM-ICU.', d: false, n: 'RASS −4 and −5 are the levels of coma/stupor; CAM-ICU cannot be applied at this depth. [[K4 s. 323]]' },
    { t: 'If the next day the patient opens their eyes only to voice and makes no eye contact at all, the RASS record shows deeper sedation than on the previous day.', d: true, n: 'This response corresponds to −3, whereas the brief eye contact on the first day corresponds to −2. [[K4 s. 323]]' },
    { t: 'If CAM-ICU becomes positive, reassessing the drug chosen for routine sedation addresses a modifiable risk.', d: true, n: 'Benzodiazepine exposure is among the factors associated with delirium. The need for sedation and the alternatives are reviewed. [[K4 s. 323]]' },
  ],
};

VERI.sorular['htp-14-1'] = {
  no: 1, kagit: 'Paper B · Internal medicine',
  kok: 'In preoperative pulmonary function testing, the data of two patients are compared. Patient X has FEV₁ 1.8 L and FVC 3.6 L; Patient Y (with advanced kyphoscoliosis) has FEV₁ 1.6 L and FVC 2.0 L.', kaynak: '[[K4 s. 338]]',
  onermeler: [
    { t: 'Patient X\'s FEV₁/FVC ratio is 50%, consistent with an obstructive pattern.', d: true, n: '1.8 / 3.6 = 0.50 (50%) is low; in obstructive disease FEV₁/FVC is reduced. [[K4 s. 338]]' },
    { t: 'Patient Y\'s ratio of 80% is consistent with the restrictive pattern expected in kyphoscoliosis.', d: true, n: 'Kyphoscoliosis produces a restrictive pattern; with 1.6 / 2.0 = 80%, the ratio does not fall. [[K4 s. 338]]' },
    { t: 'A low FEV₁/FVC like that of Patient X is also expected in a patient after pneumonectomy with no additional lung disease.', d: false, n: 'Pneumonectomy alone creates a restrictive picture by reducing total lung capacity; it does not reduce the FEV₁/FVC ratio. [[K4 s. 338]]' },
    { t: 'Patient Y\'s ratio alone shows that total lung capacity has been measured and found to be low.', d: false, n: 'FEV₁ and FVC are obtained from forced expiration. Although a preserved ratio is consistent with restriction, it does not give the value of total capacity. [[K4 s. 338]]' },
    { t: 'Asthma and COPD are among the diseases that could explain the low ratio in Patient X.', d: true, n: 'In both diseases FEV₁/FVC falls because of airflow limitation. [[K4 s. 338]]' },
  ],
};

VERI.sorular['htp-14-2'] = {
  no: 2, kagit: 'Paper B · Internal medicine',
  kok: 'Blood potassium of a patient undergoing dialysis for end-stage renal failure comes back at 6.8 mmol/L. The preoperative ECG and bleeding risk are being assessed.', kaynak: '[[K4 s. 334]] [[K4 s. 345]]',
  onermeler: [
    { t: 'A prominent U wave on a previous ECG proves that today\'s high potassium was also present on that day.', d: false, n: 'U waves are associated more with low potassium. A single previous ECG cannot establish how long the current hyperkalaemia has been present. [[K4 s. 334]]' },
    { t: 'PR interval prolongation, QRS widening and bundle branch blocks are consistent with the effects of hyperkalaemia on conduction.', d: true, n: 'Excess potassium slows atrial and ventricular conduction and can produce conduction blocks of varying degrees. [[K4 s. 334]]' },
    { t: 'Even if the platelet count remains normal, uraemic platelet dysfunction can prolong the bleeding time.', d: true, n: 'In renal failure, platelet adhesion and aggregation are impaired. [[K4 s. 345]]' },
    { t: 'Reduced renal synthesis of active vitamin D typically causes hypercalcaemia in this patient.', d: false, n: 'Reduced 1,25-dihydroxycholecalciferol leads to hypocalcaemia, which in turn leads to secondary hyperparathyroidism. [[K4 s. 345]]' },
    { t: 'If diabetes coexists, autonomic and peripheral neuropathy are more frequent and more severe in this patient.', d: true, n: 'Neuropathy is common in chronic kidney disease and worsens in the presence of diabetes. [[K4 s. 345]]' },
  ],
};

VERI.sorular['htp-14-3'] = {
  no: 3, kagit: 'Paper B · Internal medicine',
  kok: 'In a patient presenting to the emergency department with new-onset atrial fibrillation (AF) of 72 hours\' duration, cardioversion and drug choice are being discussed. The team also considers how the strategy would change if pre-excitation were found on the ECG.', kaynak: '[[K4 s. 336]]',
  onermeler: [
    { t: 'In this stable patient, if atrial thrombus will not be excluded by imaging, elective cardioversion after three weeks of therapeutic anticoagulation, followed by at least four weeks of anticoagulation, is an appropriate route.', d: true, n: 'In a 72-hour episode, both the periods before and after the procedure are part of the thromboembolism plan. The need for longer treatment is assessed separately. [[K4 s. 336]]' },
    { t: 'If pre-excited AF is found, digoxin or verapamil is the first choice for slowing the ventricular rate.', d: false, n: 'In AF with WPW, digoxin, verapamil and adenosine are contraindicated because they may dangerously accelerate the ventricular response. [[K4 s. 336]]' },
    { t: 'Mitral stenosis and thyroid dysfunction are among the causes of new-onset AF that should be investigated.', d: true, n: 'Valve disease causing atrial dilatation, and hypothyroidism and hyperthyroidism, can cause AF. [[K4 s. 336]]' },
    { t: 'Procainamide, a class Ia agent, must absolutely not be used in AF with WPW syndrome.', d: false, n: 'In haemodynamically stable pre-excited AF, procainamide is an option. [[K4 s. 336]]' },
    { t: 'If cardioversion is performed as an emergency, no anticoagulation is required after the procedure.', d: false, n: 'When emergency cardioversion is required, anticoagulation is started as soon as possible and continued for at least 4 weeks. [[K4 s. 336]]' },
  ],
};

VERI.sorular['htp-14-4'] = {
  no: 4, kagit: 'Paper B · Internal medicine',
  kok: 'Of two patients for whom an endocrinology consultation has been requested, one has newly diagnosed Addison’s disease and the other has long-standing diabetes (HbA1c 8.2%).', kaynak: '[[K4 s. 341]] [[K4 s. 343–344]]',
  onermeler: [
    { t: 'Normal routine urea and electrolyte tests in the early stage of Addison’s disease exclude the diagnosis.', d: false, n: 'In the early period of gradual adrenal destruction, routine electrolytes may remain normal; findings become evident when >90% of the gland is affected. [[K4 s. 343–344]]' },
    { t: 'When discussing the effect of the induction drug on adrenal reserve, the suppression of cortisol synthesis by etomidate should be taken into account.', d: true, n: 'Transient suppression of synthesis is important for a patient with pre-existing adrenal insufficiency. [[K4 s. 344]]' },
    { t: 'The second patient\'s HbA1c result shows that newly developing myocardial ischaemia during anaesthesia will necessarily cause chest pain.', d: false, n: 'HbA1c is not a sign of ischaemia. If diabetic autonomic neuropathy is present, myocardial ischaemia may be painless. [[K4 s. 341]]' },
    { t: 'In a diabetic patient, autonomic neuropathy can lead both to silent myocardial ischaemia and to an aspiration risk due to gastroparesis.', d: true, n: 'Autonomic dysfunction causes ischaemia without chest pain and delayed gastric emptying. [[K4 s. 341]]' },
    { t: 'In uncompensated Addison’s disease, hyperpigmentation, postural hypotension and hypermagnesaemia may be found.', d: true, n: 'Hypovolaemia, postural hypotension, hyperpigmentation, hyponatraemia, hyperkalaemia and hypermagnesaemia are the reported findings. [[K4 s. 344]]' },
  ],
};

VERI.sorular['htp-14-5'] = {
  no: 5, kagit: 'Paper B · Internal medicine',
  kok: 'A patient with acute intermittent porphyria is moved to the end of the operating list. After the abdominal pain of the previous attack had passed, ankle weakness persisted. The team reviews the fasting plan and the recovery examination.', kaynak: '[[K4 s. 343]]',
  onermeler: [
    { t: 'Because calorie restriction can trigger an attack, the preoperative fasting period should be kept to a minimum.', d: true, n: 'Fasting facilitates an acute porphyric crisis; adequate hydration and carbohydrate support are important. [[K4 s. 343]]' },
    { t: 'A history of weakness accompanying the previous attack is a reason to restrict fluid and carbohydrate intake this time.', d: false, n: 'A calorie deficit can facilitate an attack. Removal of triggers and appropriate fluid and carbohydrate support serve the same aim. [[K4 s. 343]]' },
    { t: 'In recovery, it is appropriate to record the disappearance of abdominal pain as evidence that the motor examination has also returned to normal.', d: false, n: 'Pain and paresis may resolve at different rates. Motor power must be examined separately. [[K4 s. 343]]' },
    { t: 'Seeing sevoflurane on the anaesthetic record does not by itself show that an inappropriate agent was chosen for porphyria.', d: true, n: 'K4 lists sevoflurane among the inhalational agents that can be used in acute porphyria. [[K4 s. 343]]' },
    { t: 'That nobody in the family has had an attack of the same severity excludes a hereditary diagnosis in this patient.', d: false, n: 'Acute intermittent porphyria is inherited in an autosomal dominant manner. Variability of clinical expression can result in different clinical presentations within a family. [[K4 s. 343]]' },
  ],
};

VERI.sorular['htp-15-1'] = {
  no: 1, kagit: 'Paper B · Emergency medicine',
  kok: 'In the emergency department, peaked T waves are found on the ECG of a patient whose serum potassium is 5.7 mmol/L. The team is evaluating 10% calcium gluconate (2.3 mmol Ca²⁺ in 10 mL) and 10% calcium chloride (6.8 mmol Ca²⁺ in 10 mL) preparations, along with other treatments.', kaynak: '[[K4 s. 371]]',
  onermeler: [
    { t: 'About 30 mL of 10% calcium gluconate is needed to approach the amount of elemental calcium provided by 10 mL of 10% calcium chloride.', d: true, n: 'Since 6.8 / 2.3 ≈ 2.96, about three times the volume of calcium gluconate is needed for equal calcium. [[K4 s. 371]]' },
    { t: 'In this patient, a new ECG change can be disregarded because the laboratory result alone lies in the mild range.', d: false, n: 'Peaked T waves suggest cardiac involvement. The assessment cannot be limited to a numerical potassium range. [[K4 s. 371]]' },
    { t: 'If equal volumes are drawn from both preparations, the chloride syringe contains about three times as much elemental calcium.', d: true, n: 'For equal volumes, the ratio of elemental calcium content is 6.8/2.3. The same percentage on both labels does not imply equal amounts of elemental calcium. [[K4 s. 371]]' },
    { t: 'By converting volume between these two ampoules, one has also calculated how many mmol/L the patient\'s serum potassium will fall.', d: false, n: 'The conversion only compares the calcium given. Treatments that shift potassium into cells or remove it from the body are planned separately. [[K4 s. 371]]' },
    { t: 'In severe hyperkalaemia (potassium ≥6.5 mmol/L), sodium zirconium cyclosilicate can be added as an oral potassium binder alongside salbutamol and the insulin–glucose protocol.', d: true, n: 'When potassium is ≥6.5 mmol/L, the oral binders added to insulin–glucose and salbutamol include sodium zirconium cyclosilicate and patiromer. [[K4 s. 371]]' },
  ],
};

VERI.sorular['htp-15-2'] = {
  no: 2, kagit: 'Paper B · Emergency medicine',
  kok: 'A 60 kg adult took a total of 10 g paracetamol on four separate occasions within 12 hours. 8 hours after the last dose, liver enzymes measured in the emergency department are normal.', kaynak: '[[K4 s. 359]]',
  onermeler: [
    { t: 'Normal ALT and AST at 8 hours exclude clinically significant liver injury.', d: false, n: 'Routine liver enzymes may remain normal for the first 18 hours after an overdose; in later measurements the course of ALT, AST and INR is assessed. [[K4 s. 359]]' },
    { t: 'Because the total dose taken reaches 167 mg/kg, acetylcysteine treatment is indicated for staggered ingestion.', d: true, n: '10,000 mg / 60 kg ≈ 167 mg/kg; acetylcysteine should be given for staggered ingestion of ≥150 mg/kg in the last 24 hours. [[K4 s. 359]]' },
    { t: 'In this ingestion spread over several doses, the single-ingestion treatment nomogram is not reliable.', d: true, n: 'The nomogram is valid only for acute overdose taken at a single time; it is unreliable for staggered or modified-release ingestion. [[K4 s. 359]]' },
    { t: 'In paracetamol poisoning, acute kidney failure occurs only when severe liver failure develops.', d: false, n: 'Because of direct renal tubular toxicity, acute kidney failure can be seen even without liver injury. [[K4 s. 359]]' },
    { t: 'In this patient, informing the laboratory of the time of the last dose alone makes the single-dose nomogram usable.', d: false, n: 'The time of the last dose does not represent the earlier doses. Because the single-ingestion assumption is not met, plotting a level on the nomogram can mislead. [[K4 s. 359]]' },
  ],
};

VERI.sorular['htp-15-3'] = {
  no: 3, kagit: 'Paper B · Emergency medicine',
  kok: 'At shift handover, serial ECGs of a patient taking amitriptyline are reported to show QRS width increasing from 90 ms to 120 ms. The second patient has tinnitus, rapid breathing and an acid–base disturbance. Which inferences are correct?', kaynak: '[[K4 s. 370]]',
  onermeler: [
    { t: 'The first patient\'s second ECG is more worrying than the first recording with respect to a toxic conduction disturbance.', d: true, n: 'Tricyclics block sodium channels. A QRS duration above 100 ms indicates a risk of neurological and cardiac complications. [[K4 s. 370]]' },
    { t: 'The duration reported as 120 ms in the first patient\'s second ECG shows that QTc was also measured.', d: false, n: 'QRS and corrected QT are different intervals. In tricyclic toxicity these measurements are assessed separately. [[K4 s. 370]]' },
    { t: 'Finding respiratory alkalosis in the second patient excludes salicylate toxicity if a concurrent metabolic acidosis is present.', d: false, n: 'Salicylates can cause metabolic acidosis together with hyperventilation. The two disturbances can be seen in the same patient. [[K4 s. 370]]' },
    { t: 'The second patient\'s hearing complaint and tachypnoea can be explained by a common toxic cause.', d: true, n: 'Tinnitus and hyperventilation can be seen together in salicylate toxicity. [[K4 s. 370]]' },
    { t: 'If the second patient develops confusion, it is unsafe to attribute it solely to the distress caused by tinnitus.', d: true, n: 'In salicylate toxicity, neurological deterioration can herald cerebral oedema. [[K4 s. 370]]' },
  ],
};

VERI.sorular['htp-15-4'] = {
  no: 4, kagit: 'Paper B · Emergency medicine',
  kok: 'In a drill for traumatic arrest in late pregnancy, the team simultaneously plans chest compressions, the position of the uterus and preparation for an intervention at the patient\'s location.', kaynak: '[[K4 s. 376]]',
  onermeler: [
    { t: 'The aim of manually displacing the uterus to the left is to hold the compressing uterus in place and only turn the mother\'s shoulders.', d: false, n: 'The manoeuvre moves the uterus away from the great vessels. The torso\'s suitable position for compressions can be maintained. [[K4 s. 376]]' },
    { t: 'When planning the site of a thoracic intervention, proximity to the abdominal organs due to the raised diaphragm must be taken into account.', d: true, n: 'Anatomical relations change in pregnancy. K4 describes a site more cranial than usual for a lateral thoracic intervention. [[K4 s. 376]]' },
    { t: 'If the hysterotomy team is ready, transferring the patient to another unit is a mandatory part of the preparation.', d: false, n: 'If indicated, the team prepares to intervene at the site of the arrest. The time spent on transfer delays the intervention. [[K4 s. 376]]' },
    { t: 'After the 20th week of pregnancy, aortocaval compression in the supine position can impair haemodynamics.', d: true, n: 'From the 20th week onward the enlarging uterus causes aortocaval compression. [[K4 s. 376]]' },
    { t: 'In this drill, uterine displacement is directed only at the fetal circulation; no effect on the mother\'s venous return is expected.', d: false, n: 'Reduced pressure on the great vessels supports the mother\'s circulation. [[K4 s. 376]]' },
  ],
};

VERI.sorular['htp-15-5'] = {
  no: 5, kagit: 'Paper B · Emergency medicine',
  kok: 'At an emergency department teaching meeting, two separate emergency practices are being reviewed: follow-up of a stable spontaneous pneumothorax and cardiopulmonary resuscitation of a 6-year-old (20 kg) child.', kaynak: '[[K4 s. 356]] [[K4 s. 372]]',
  onermeler: [
    { t: 'In a hypoxaemic pneumothorax patient, a rise in saturation after oxygen is given does not show that the pleural air has disappeared completely.', d: true, n: 'Oxygenation can improve while pleural air is still present. Clinical response and pneumothorax size are assessed separately. [[K4 s. 356]]' },
    { t: 'If adult AED pads touch each other on the chest of a 6-year-old child, anteroposterior placement can be chosen.', d: true, n: 'In children younger than 8 years, the pads may touch in the standard anterolateral placement, so the anterior chest and back position is used. [[K4 s. 372]]' },
    { t: 'A small pneumothorax being described on the radiograph proves that severe dyspnoea necessarily has another cause.', d: false, n: 'Radiographic size and dyspnoea do not correspond exactly. An erect radiograph may also underestimate the amount of air. [[K4 s. 356]]' },
    { t: 'In a child with VF refractory to three shocks, 100 mg amiodarone (5 mg/kg) must absolutely not be given by the intraosseous route.', d: false, n: 'Amiodarone 5 mg/kg (maximum 300 mg) can be given safely by the intraosseous route. [[K4 s. 372]]' },
    { t: 'After return of spontaneous circulation (ROSC) in a child, supplemental oxygen can be titrated to a saturation of 94–98% to avoid hyperoxia.', d: true, n: 'Unnecessarily high oxygen levels can increase free oxygen radicals and trigger reperfusion-induced tissue injury. [[K4 s. 372]]' },
  ],
};

SAYFALAR['rehber/sorular/10'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 10 · Paper B',
  baslik: 'General anaesthesia · practice questions',
  lede: 'Use five independent cases to test your understanding of PONV risk scoring, dantrolene dosing, laryngoscopy grading, the dibucaine number and perioperative clotting factor replacement. [[K4 s. 194–217]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-10-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-10-5"></div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/sinav/part1">Part I exam format</a> · <a href="#/dersler/farmakoloji/12b">Depolarising muscle relaxants</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/11">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/11'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 11 · Paper B',
  baslik: 'Regional anaesthesia · practice questions',
  lede: 'Assess intercostal block dose calculation, lumbar ultrasound depth, LMWH timing, upper- and lower-limb block boundaries and neuraxial decisions in neurological disease. [[K4 s. 218–235]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-11-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-11-5"></div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/dersler/farmakoloji/11a">Local anaesthetics</a> · <a href="#/dersler/farmakoloji/24b">Heparins and anticoagulants</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/12">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/12'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 12 · Paper B',
  baslik: 'Special anaesthesia · practice questions',
  lede: 'Make clinical decisions in cases involving obstetric haemorrhage and pre-eclampsia, paediatric arrhythmias, one-lung ventilation, perfusion pressure after head injury and chronic pain management. [[K4 s. 236–283]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-12-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-12-5"></div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/dersler/fizyoloji/82">Maternal physiology in pregnancy</a> · <a href="#/dersler/fizyoloji/84">Paediatric physiology</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/13">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/13'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 13 · Paper B',
  baslik: 'Intensive care · practice questions',
  lede: 'Review ventilator weaning indices, high-risk pulmonary embolism, euglycaemic ketoacidosis, the prerequisites for starting nutritional support and for testing for brain death, and delirium assessment. [[K4 s. 284–327]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-13-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-13-5"></div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/sinav/part1">Part I exam format</a> · <a href="#/dersler/farmakoloji/25b">Perioperative care of diabetes</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/14">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/14'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 14 · Paper B',
  baslik: 'Internal medicine · practice questions',
  lede: 'Interpret spirometry ratios, the findings of chronic kidney disease and hyperkalaemia, atrial fibrillation with WPW, Addison’s disease and the management of acute porphyria. [[K4 s. 328–347]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-14-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-14-5"></div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/dersler/farmakoloji/26a">Corticosteroids</a> · <a href="#/dersler/fizyoloji/81">Endocrine glands</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/15">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/15'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 15 · Paper B',
  baslik: 'Emergency medicine · practice questions',
  lede: 'Work through questions on calcium preparation equivalence in hyperkalaemia, staggered paracetamol ingestion, findings in acute poisoning, trauma in pregnancy and paediatric resuscitation priorities. [[K4 s. 348–378]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-15-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-15-5"></div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/sinav/part1">Part I exam format</a> · <a href="#/dersler/farmakoloji/10c">Paracetamol and NSAIDs</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/16">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/20'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 20 · SOE',
  baslik: 'General anaesthesia · oral exam practice',
  lede: 'Justify the extubation decision after laparoscopy and the anaesthetic plan for a patient whose platelets fall after delivery. [[K4 s. 473–487]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-20-1">
<h3>Extubation decision in a patient whose respiratory values have improved</h3>
<p><b>Opening question.</b> At handover after laparoscopy, PaCO₂ is reported to have returned to normal. The patient is now lying flat, but the eyelids are oedematous and no marked air leak is heard when the tube cuff is deflated. How do you weigh these findings in the extubation decision?</p>
<h4>Follow-up questions</h4>
<ol>
<li>What function does the improvement in PaCO₂ tell you about?</li>
<li>Why might oxygenation and CO₂ elimination have required different interventions during the operation?</li>
<li>How do you communicate the cuff-leak finding to the team taking over?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>PaCO₂ reflects ventilation. During the operation, minute ventilation may have needed to be increased to eliminate the absorbed CO₂. A normalised blood gas does not show that the upper airway is patent. [[K4 s. 479–480]]</li>
<li>In the head-down position, compression of the basal lung zones can increase shunt. When atelectasis is considered, in addition to oxygen support, appropriate PEEP and a tolerated recruitment manoeuvre are considered. [[K4 s. 479]]</li>
<li>Airway oedema may accompany facial oedema. Not hearing a leak with the cuff deflated is a warning of possible narrowing. Safe extubation conditions are reassessed. [[K4 s. 480]]</li>
<li>At handover I report the position, the course of the blood gas, the oedema and the leak test together. I state a plan for close monitoring and reassessment of the airway. [[K4 s. 479–480]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-20-2">
<h3>New headache after delivery and bleeding risk</h3>
<p><b>Opening question.</b> A patient awaiting perineal repair after vaginal delivery has a worsening headache. Blood pressure is in the severe hypertension range and her platelets have fallen compared with the previous sample. The order includes spinal anaesthesia and postoperative NSAIDs. Which findings change the plan?</p>
<h4>Follow-up questions</h4>
<ol>
<li>What risk is overlooked by relying on the previous platelet count?</li>
<li>With which separate treatments do you address the high blood pressure and the risk of seizures?</li>
<li>How do you hand over the post-repair bleeding and analgesia plan?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>A persisting headache and severe hypertension require urgent evaluation for postpartum pre-eclampsia. Monitoring is started, intravenous access is obtained and blood pressure is monitored. [[K4 s. 249]] [[K4 s. 481–483]]</li>
<li>The platelet trend, clinical bleeding, liver tests and the urgency of the procedure are assessed together. With a falling count, I do not proceed to a spinal procedure relying on the old result. [[K4 s. 480–483]]</li>
<li>For severe hypertension, IV labetalol or hydralazine is considered. The purpose of magnesium sulphate here is to prevent seizures. [[K4 s. 483]]</li>
<li>Because thrombocytopenia and a bleeding tendency persist, the NSAID order is reassessed. If the liver is affected, the paracetamol dose is also reviewed. The bleeding and blood pressure monitoring plan is handed over. [[K4 s. 483–484]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part2">Preparing for the oral exam</a> · <a href="#/sinav/part2">Part II exam format</a> · <a href="#/dersler/fizyoloji/82">Maternal physiology in pregnancy</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/21">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/21'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 21 · SOE',
  baslik: 'Critical events · oral exam practice',
  lede: 'Present, as emergency steps, weight-based lipid therapy in local anaesthetic systemic toxicity and the management of awareness under TIVA with muscle relaxation. [[K4 s. 488–511]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-21-1">
<h3>Metallic taste and arrhythmia during a brachial plexus block</h3>
<p><b>Opening question.</b> In a 70 kg patient who had an awake block before shoulder surgery, tinnitus, a metallic taste in the mouth and then loss of consciousness with a regular wide-QRS tachycardia develop at the end of the procedure. A pulse is palpable, but blood pressure falls rapidly. Which interventions do you start simultaneously?</p>
<h4>Follow-up questions</h4>
<ol>
<li>For a 70 kg patient, what initial bolus volume of 20% lipid emulsion would you give, when would you repeat it, and how would you calculate the infusion rate and dose limit?</li>
<li>If the tachyarrhythmia persists, which antiarrhythmic do you choose instead of lidocaine?</li>
<li>If cardiac arrest develops, how long might resuscitation be needed, and what would you monitor in intensive care?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>The injection is stopped, help is called, the airway is protected and oxygen is given, and seizures, if they occur, are controlled with a benzodiazepine. [[K4 s. 498–499]]</li>
<li>In the K4 scheme, 20% lipid emulsion 1.5 mL/kg (105 mL) is given as a bolus over 1 minute; if instability persists, up to 2 further boluses are given at 5-minute intervals. The initial infusion is 15 mL/kg/h. If instability persists after five minutes, the rate can be increased to 30 mL/kg/h; the total ceiling of 12 mL/kg (840 mL) is not exceeded. [[K4 s. 499]]</li>
<li>In haemodynamically unstable regular broad-complex tachycardia with a pulse, synchronised cardioversion is not delayed. If an antiarrhythmic is needed, amiodarone is chosen. [[K4 s. 499]]</li>
<li>In arrest due to local anaesthetic, return of circulation can take more than 1 hour, so prolonged CPR may be required. While lipid is given, the total dose limit is respected; the patient is monitored for pancreatitis in intensive care. [[K4 s. 499]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-21-2">
<h3>Suspected awareness under TIVA in emergency trauma</h3>
<p><b>Opening question.</b> In an emergency trauma patient receiving a muscle relaxant and total intravenous anaesthesia (TIVA), unexplained tachycardia, hypertension, sweating and lacrimation are noticed in the middle of the operation. The next day the patient reports hearing the surgical conversation and being unable to move. How should both intraoperative and postoperative management proceed?</p>
<h4>Follow-up questions</h4>
<ol>
<li>Why does the combination of TIVA, a muscle relaxant and emergency trauma increase the risk of awareness?</li>
<li>Which equipment checks and depth monitoring do you use to reduce the risk?</li>
<li>What are your steps for the postoperative interview with the patient, documentation and referral?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>Low-dose hypnotic because of haemodynamic instability, masking of movement responses by the muscle relaxant, and disconnections of the TIVA pump or line are the main risk factors. [[K4 s. 505–506]]</li>
<li>I immediately check the line from the pump to the cannula and the patency of the vascular access. If delivery has been interrupted, I restore hypnotic delivery by a reliable route and adjust the dose to the circulation. Processed EEG monitoring helps the assessment. [[K4 s. 506]]</li>
<li>The patient is listened to with empathy, the anaesthetic record and drug timings are reviewed to explain the symptoms, and a detailed record is kept in the file. [[K4 s. 506–507]]</li>
<li>The head of department, the responsible anaesthetist and the ward team are informed; the patient is referred for regular follow-up with a psychologist or psychiatrist. [[K4 s. 507]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part2">Preparing for the oral exam</a> · <a href="#/sinav/part2">Part II exam format</a> · <a href="#/dersler/farmakoloji/11a">Local anaesthetics</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/22">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/22'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 22 · SOE',
  baslik: 'Intensive care medicine · oral exam practice',
  lede: 'Discuss rising intra-abdominal pressure and oliguria in pancreatitis, then the choice of dialysis in acute kidney injury in different clinical settings. [[K4 s. 512–520]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-22-1">
<h3>Distended abdomen and fluid balance at handover after pancreatitis</h3>
<p><b>Opening question.</b> In a patient who has received large volumes of fluid for pancreatitis, abdominal tension is increasing and urine output is falling. The pleural fluid is the same as on the previous examination and oxygen requirement is unchanged. The team proposes a new fluid bolus and a chest drain. What information would you use to reassess these decisions?</p>
<h4>Follow-up questions</h4>
<ol>
<li>Which measurement do you request for the rise in abdominal pressure?</li>
<li>In assessing oliguria, which reversible cause do you check at the bedside?</li>
<li>If CRP stays high on monitoring, how do you use it together with the CT findings?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>Before giving fluid again, I assess the circulation and fluid balance. Abdominal tension together with organ dysfunction suggests abdominal compartment syndrome. I measure intra-abdominal pressure. [[K4 s. 516–517]]</li>
<li>Catheter obstruction can cause apparent oliguria. I check drainage and, if necessary, look for upper urinary tract obstruction with ultrasound. [[K4 s. 518–519]]</li>
<li>Unchanged pleural fluid that does not impair breathing is not in itself a reason for drainage. I monitor it together with work of breathing and oxygen requirement. [[K4 s. 516–517]]</li>
<li>Inflammation can keep CRP high. I do not regard a single result as proof of infection. Together with the clinical course and serial values, if there is deterioration I look for necrosis or collections on CT. [[K4 s. 517–518]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-22-2">
<h3>Choice of renal replacement in two different AKI cases</h3>
<p><b>Opening question.</b> Two patients in intensive care develop acute kidney injury. Patient A is in septic shock on noradrenaline with marked fluid overload; Patient B is haemodynamically stable but has severe metabolic acidosis due to metformin accumulation and a potassium of 7.1 mmol/L. How do you differentiate your renal replacement and investigation plan for the two patients?</p>
<h4>Follow-up questions</h4>
<ol>
<li>Why is creatinine alone inadequate for monitoring severity in intensive care patients with low muscle mass?</li>
<li>On which laboratory and clinical criteria is the decision to start dialysis based?</li>
<li>How do you choose between continuous renal replacement therapy (CRRT) and intermittent haemodialysis (IHD) for Patient A and Patient B?</li>
<li>Which imaging and drug level tests do you request first to identify reversible causes?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>In patients with muscle loss, serum creatinine may understate severity; urea, potassium and the metabolic acidosis on the blood gas are more informative. [[K4 s. 519]]</li>
<li>In an urgent decision, the severity of hyperkalaemia and acidosis, the response to treatment and clinical evidence of fluid overload are assessed together. [[K4 s. 518]] [[K4 s. 519]]</li>
<li>In Patient A, CRRT is appropriate because of continuous fluid management and a lower risk of hypotension; in Patient B, intermittent haemodialysis is preferred initially to correct severe hyperkalaemia rapidly and remove metformin. [[K4 s. 519]]</li>
<li>Request renal ultrasound to exclude obstructive uropathy, with CT if necessary. If vancomycin or an aminoglycoside has been given, check its plasma concentration. [[K4 s. 519]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part2">Preparing for the oral exam</a> · <a href="#/sinav/part2">Part II exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/23">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/23'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 23 · SOE',
  baslik: 'Image interpretation · oral exam practice',
  lede: 'Interpret radiographic and CT findings in pneumonia. After a cerebellar stroke, interpret serial MRI findings and previous echocardiography reports in light of changes in the patient’s condition. [[K4 s. 521–536]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-23-1">
<h3>Unilateral opacity on the radiograph, loculated fluid on CT</h3>
<p><b>Opening question.</b> The bedside radiograph of a patient being treated for pneumonia shows right basal opacity. The first interpretation is atelectasis. A CT taken while fever persists describes loculated fluid between the right pleural layers. Having put the findings together, how does your decision to monitor with chest physiotherapy alone change?</p>
<h4>Follow-up questions</h4>
<ol>
<li>Which mediastinal finding on the radiograph supports volume loss?</li>
<li>How do you verify the location and side of the collection on CT?</li>
<li>How does loculation of infected pleural fluid affect treatment?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>On the radiograph I examine the trachea, mediastinum and lung fields in turn. Mediastinal shift towards the side of the opacity supports volume loss. [[K4 s. 339]] [[K4 s. 526]]</li>
<li>On axial CT I check the orientation marker and compare the two hemithoraces. Fluid seen between thickened pleural layers places the collection in the pleural space. [[K4 s. 530]]</li>
<li>With fever and pneumonia, this appearance suggests empyema. Although atelectasis may coexist, it does not by itself explain a pleural collection. [[K4 s. 530–532]]</li>
<li>I adjust antibiotic therapy according to microbiology. For loculated infected fluid, I plan the drain route with imaging and assess which loculations are drained. [[K4 s. 532]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-23-2">
<h3>Limits of two imaging reports at handover</h3>
<p><b>Opening question.</b> A patient handed over to intensive care has recently had a cerebellar stroke. The first MRI report shows a patent fourth ventricle, and the latest report shows it narrowed by adjacent oedema. Consciousness is now deteriorating. The handover note also mentions a small pericardial effusion on an earlier echo. Which change do you investigate urgently?</p>
<h4>Follow-up questions</h4>
<ol>
<li>Which fluid spaces do you compare on serial MRI?</li>
<li>When comparing standard T1 and T2 slices, how do you use the CSF signal?</li>
<li>From the old echo frame, what conclusion about today's circulation can you not draw?</li>
</ol>
<details><summary>Expected answer outline</summary>
<ul class="iskelet">
<li>New narrowing of the fourth ventricle may obstruct CSF flow. With deteriorating consciousness, urgent assessment for obstructive hydrocephalus is required. [[K4 s. 533]]</li>
<li>I compare ventricular widths with the earlier study. If hydrocephalus has developed, I discuss the need for ventricular drainage with neurosurgery. [[K4 s. 533]]</li>
<li>On a standard T2 slice CSF is bright, and on a T1 slice it is dark. I would not interpret a difference in brightness between different sequences as increased oedema on its own. [[K4 s. 532]]</li>
<li>On the old apical view, fluid and any compression of the chambers can be described. The small effusion in that record neither proves nor excludes tamponade today. Current clinical assessment and echo are needed. [[K4 s. 534–535]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the Atlas</h2>
<p><a href="#/hazirlik/part2">Preparing for the oral exam</a> · <a href="#/sinav/part2">Part II exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a></p></section>`,
};
