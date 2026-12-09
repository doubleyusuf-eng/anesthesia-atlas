VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const ref = n => '[[L11 s. ' + n + ']]';
  function oner(id, derece, sayfa, metin) {
    return `<li id="lt05-r${id.replace('.', '-')}"><strong>R${id}</strong> <span class="lt05-derece">${derece}</span> ${metin} ${ref(sayfa)}</li>`;
  }
  function sekil(ad, baslik, aciklama) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt05_${ad}"></div><p class="viz-cap"></p><p class="viz-foot">${aciklama}</p></div>`;
  }
  const nav = [
    ['gorusme','Consultation'], ['kalp','Heart and kidney'], ['havayolu','Respiration and airway'],
    ['pihti','Haemostasis'], ['rezerv','Frailty and care'], ['ilac','Diabetes drugs'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];
  SAYFALAR['dersler/literatur/05'] = {
    grup:'dersler', eyebrow:'Current literature · ESAIC · 2025',
    baslik:'ESAIC 2024: preoperative evaluation of adults undergoing elective non-cardiac surgery',
    lede:'Before an elective procedure, which risk can be measured, which can be reduced by treatment, and how is the remaining risk explained to the patient? [[L11 s. 28]]',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad]) => `<button type="button" data-scroll="lt05-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="lt05-gorusme"><h2>From the first consultation to the day of surgery</h2>
<aside class="card"><h3>Guideline details</h3>
<p>The 2024 update, prepared by Massimo Lamperti, Carolina S. Romero, Fabio Guarracino and colleagues on behalf of the European Society of Anaesthesiology and Intensive Care (ESAIC), was published in the 2025 volume of the European Journal of Anaesthesiology (42, 1–35). [[L11 s. 1]]</p>
<p>The target group is adults being prepared for elective non-cardiac surgery. [[L11 s. 2]] Procedures that require sedation or anaesthesia outside the operating theatre, such as endoscopy and interventional radiology, are also included in the evaluation. [[L11 s. 3]]</p>
<p>In the GRADE system, 1 denotes a strong and 2 a weak recommendation; A denotes high-, B moderate- and C low-quality evidence. Clinical practice statements (CPS), based on very low-quality evidence, report the consensus of the panel. [[L11 s. 4]]</p>
<p>The 2018 version focused on how to perform the evaluation. [[L11 s. 5]] The update addresses timing and telemedicine, and combines organ assessment with optimisation, the management of new drugs and the planning of postoperative intensive care. [[L11 s. 5]] [[L11 s. 28]]</p></aside>
<ul><li>The first consultation takes place in the outpatient clinic. Telemedicine and standardised questionnaires can make access easier. [[L11 s. 6–7]]</li><li>Refer a patient who needs a diagnosis or a change in treatment to the relevant specialist. An experienced anaesthetist coordinates the evaluation. [[L11 s. 6]]</li></ul>
${sekil('zaman','The 30-day pre-operative window','The first consultation, the time set aside for treatment and the final check serve different purposes. [[L11 s. 6]]')}
<h3>Outpatient clinic and timing</h3><ul class="lt05-oneriler">
${oner('1.1','1C',6,'To reduce cancellations on the day of surgery and length of hospital stay, perform the anaesthetic evaluation early, in the outpatient clinic before the patient is admitted.')}
${oner('1.2','1B',6,'To make it easier for patients to access pre-anaesthetic care and to increase their satisfaction, use telemedicine and standardised questionnaires as part of the evaluation.')}
${oner('1.3','CPS',6,'Perform the initial evaluation before the day of surgery, preferably within the previous 30 days. [[L11 s. 6]] The anaesthetist responsible for the case should update the comprehensive assessment in the 48 hours before surgery.')}
${oner('1.4','CPS',6,'See a high-risk patient as early as possible within the 30 days before the planned procedure. [[L11 s. 6]] This leaves time to adjust the treatment of diseases and to increase the patient’s capacity to tolerate surgery.')}
</ul><h3>What do we expect from a consultation?</h3><ul class="lt05-oneriler">
${oner('2.1','CPS',6,'To make the correct diagnosis, refer to the relevant specialist, for example a cardiologist, chest physician or allergist. [[L11 s. 6]] If the underlying condition can be improved, determine the treatment plan and the time required. [[L11 s. 6]] The anaesthetist can estimate the risk only at the end of this process, when the patient is in the best attainable condition.')}
${oner('2.2','CPS',6,'An experienced anaesthetist should coordinate the pre-operative assessment and bring the case to a multidisciplinary team meeting if necessary.')}
</ul><p>The question to ask at the first consultation is how much of the patient’s risk comes from the procedure (for example, high-risk procedures with a mortality above 5%) and how much from the patient’s own diseases. [[L11 s. 5, 7]] In a high-risk patient, considering the probability of each adverse outcome separately, explaining it to the patient and documenting it helps to choose the appropriate level of perioperative care. [[L11 s. 7]]</p>
<p>Studies comparing telephone or video consultation with face-to-face evaluation found similar surgical cancellation rates. [[L11 s. 7]] Studies on early outpatient evaluation, in turn, reported fewer laboratory tests and consultations, shorter hospital stay and fewer cancellations. [[L11 s. 7]] Therefore, when the consultation takes place and by what means it is conducted are separate questions. [[L11 s. 5]]</p></section>

<section class="wrap blk ders-sec" id="lt05-kalp"><h2>Separating cardiac risk, functional capacity and renal risk</h2>
<p class="intro">The probability of a postoperative cardiac event, the patient’s exercise reserve and the independence the patient expects in daily life are assessed with different tools. [[L11 s. 6]]</p>
<ul><li>RCRI is used for cardiac events, DASI and natriuretic peptide for reserve in a high-risk patient, and WHODAS 2.0 for loss of function. [[L11 s. 6, 9–10]]</li><li>In chronic kidney disease, eGFR and proteinuria are assessed together. [[L11 s. 6, 16]]</li></ul>
${sekil('risk','From DASI score to estimated exercise capacity','The RCRI addresses event risk, the DASI addresses daily activity capacity, and the WHODAS 2.0 addresses loss of function. [[L11 s. 6]]')}
<h3>Cardiovascular evaluation</h3><ul class="lt05-oneriler">
${oner('3.1','2C',6,'Consider using the Revised Cardiac Risk Index (RCRI) score for pre-operative risk classification.')}
${oner('3.2','2C',6,'When requesting pre-operative blood tests, consider using natriuretic peptides as a biomarker if the patient is high risk (RCRI >2) and will also undergo high-risk surgery.')}
${oner('3.3','1A',6,'When making medical decisions, avoid basing functional capacity on the patient’s subjective estimate of metabolic equivalents (MET). [[L11 s. 6]] The relationship between the patient’s estimate and the MET measured on exercise stress testing is weak. [[L11 s. 6]] In selected individuals, subjective MET can be an indirect indicator of pre-operative performance, but it does not replace cardiopulmonary exercise testing.')}
${oner('3.4','1C',6,'When assessing cardiac reserve in a high-risk patient who will undergo high-risk surgery, combine natriuretic peptide measurement with the Duke Activity Status Index (DASI) questionnaire.')}
${oner('3.5','1C',6,'For a high-risk patient, complete the World Health Organization Disability Assessment Schedule 2.0 (WHODAS 2.0) before surgery. [[L11 s. 6]] The result can be useful when discussing the risk of postoperative loss of function with the patient.')}
</ul><p><b>How is the RCRI calculated?</b> High-risk surgery, a history of ischaemic heart disease, a history of congestive heart failure, a history of cerebrovascular disease, pre-operative insulin treatment and a serum creatinine above 2 mg/dL each score one point. [[L11 s. 9]] A total of 0 is low risk, 1–2 intermediate risk, and 3 or more points high risk. [[L11 s. 9]]</p>
<p><b>What does the DASI ask the patient?</b> The patient reports the ability to perform self-care, walk indoors and outdoors, climb stairs, run, do housework and gardening, engage in sexual activity, take part in recreational activities and play strenuous sports. [[L11 s. 10]] Each activity that can be performed has a different weight, an activity that cannot be performed scores zero, and the total score ranges from 0 to 58.2. [[L11 s. 10]]</p>
<p>The higher the score, the better the functional status. [[L11 s. 10]] In a study cited in the guideline, a score of 34 or lower was associated with the risk of myocardial injury, infarction, moderate or severe complications and new loss of function. [[L11 s. 10]] By contrast, cardiopulmonary exercise testing (CPET) on a cycle ergometer with increasing workload is the reference method for assessing the capacity to tolerate surgical stress. [[L11 s. 9]]</p>
<h3>Which question does bedside ultrasound answer?</h3><ul class="lt05-oneriler">
${oner('4.1','2B',6,'Before urgent or emergency surgery, if there is concern about cardiovascular comorbidity, consider having a trained anaesthetist perform focused point-of-care ultrasound (POCUS) of the heart and lungs. [[L11 s. 6]] The aim is to detect significant cardiac abnormalities, request a cardiology opinion and start more comprehensive cardiovascular monitoring. [[L11 s. 6]] The examination should not delay surgery.')}
${oner('4.2','2B',6,'There is no convincing evidence that focused cardiac POCUS before elective high-risk surgery reduces postoperative morbidity. [[L11 s. 6]] This statement covers patients with and without known chronic heart failure or coronary artery disease.')}
</ul><h3>Two axes in chronic kidney disease</h3><ul class="lt05-oneriler">
${oner('7.1','1C',6,'In known chronic kidney disease, quantify the estimated glomerular filtration rate (eGFR) and proteinuria before surgery. [[L11 s. 6]] Together, the two measurements serve to classify the risk of postoperative acute kidney injury and of worsening of the existing chronic disease.')}
${oner('7.2','2C',6,'Consider measuring NT-proBNP together with eGFR for additional prognostic information on the development of acute kidney injury after surgery and progression of chronic kidney disease.')}
</ul><p>eGFR helps to interpret what the same creatinine value means in different patients. [[L11 s. 16]] In the guideline table, function is mildly reduced when eGFR is 60–89 mL/min/1.73 m², mildly to moderately reduced at 45–59, moderately to severely reduced at 30–44, and severely reduced at 15–29. [[L11 s. 16]] When the value falls below 15, renal failure, a very high risk of postoperative complications and a very high risk of death within 30 days are identified. [[L11 s. 16]]</p>
</section>

<section class="wrap blk ders-sec" id="lt05-havayolu"><h2>From the respiratory history to the airway plan</h2>
<p class="intro">Screening for active SARS-CoV-2 infection and assessing the cardiorespiratory reserve of someone who has had severe infection are two separate clinical questions. [[L11 s. 12]]</p>
<ul><li>When screening for active infection, the antigen test is reserved for symptomatic patients. In an asymptomatic patient, thoracic CT is not used for screening. [[L11 s. 12]]</li><li>If COVID-19 required intensive or intermediate care, consider a comprehensive evaluation with echocardiography, thoracic CT and CPET. [[L11 s. 12]]</li></ul>
${sekil('solunum','Mouth opening and oropharynx in the airway examination','The airway plan also covers procedures outside the operating theatre and post-anaesthesia care. [[L11 s. 13]]')}
<h3>SARS-CoV-2</h3><ul class="lt05-oneriler">
${oner('5.1','1C',6,'Perform the pre-operative antigen test, which detects specific proteins on the surface of the virus, only in patients with symptoms.')}
${oner('5.2','1C',6,'Do not use thoracic computed tomography (CT) as a screening tool for the diagnosis of SARS-CoV-2 in patients without symptoms.')}
${oner('5.3','CPS',6,'Consider a more comprehensive cardiorespiratory evaluation in a hospitalised patient who was previously diagnosed clinically and radiologically with SARS-CoV-2 infection and therefore required intensive or intermediate care. [[L11 s. 6]] The guideline lists echocardiography, thoracic CT and CPET.')}
</ul><p>The prevalence of SARS-CoV-2 in asymptomatic patients is low (0.76%); false-positive findings of screening thoracic CT can lead to unnecessary postponement of surgery. [[L11 s. 12]]</p><h3>Minimum airway assessment</h3><ul class="lt05-oneriler">
${oner('6.1','1C',6,'Assess the patient’s airway before any procedure.')}
${oner('6.2','1A',6,'Use several tests together to improve both the positive and negative predictive values of the pre-procedure airway assessment.')}
${oner('6.3','2C',6,'Choose the minimum set of tests for airway assessment according to the patient. [[L11 s. 6]] The tests required may change as the specific underlying disease changes.')}
${oner('6.4','1C',6,'Include post-anaesthetic care in the overall risk assessment. Alongside the anatomical examination, the minimum assessment should cover physiology, the setting, available equipment and the experience of the practitioner and team.')}
${oner('6.5','CPS',6,'More evidence is needed to make a recommendation on the necessity of tests performed with tools such as ultrasound in airway assessment.')}
${oner('6.6','1C',6,'When a difficult airway is anticipated or has been experienced before, inform the patient adequately and obtain consent for special procedures such as awake intubation. [[L11 s. 6]] Give the patient an alert form so that they can show it at future procedures that require airway management.')}
</ul><p><b>Anatomy.</b> An inter-incisor distance of less than 3 cm, mandibular hypoplasia, the upper lip bite test, the Mallampati view, an intra-oral mass, and facial or neck scars are different parts of the examination. [[L11 s. 14]] Thyromental distance, palpability of the cricothyroid membrane, neck circumference and mobility, and previous neck surgery or radiotherapy are also assessed. [[L11 s. 14]]</p>
<p><b>Physiology and environment.</b> Existing hypoxaemia, shunt, shock, heart failure, anaemia, sepsis, increased oxygen consumption, obesity and obstructive sleep apnoea are part of the physiological assessment. [[L11 s. 14]] The risk of complications after extubation is also addressed at this stage. [[L11 s. 14]] The location, an airway shared with the surgeon, available devices, team training and experience with the chosen technique can give the same anatomical examination a different clinical meaning. [[L11 s. 14]]</p></section>
<section class="wrap blk ders-sec" id="lt05-pihti"><h2>What happens if antithrombotic therapy is continued or stopped?</h2>
<p class="intro">The bleeding risk of the procedure determines the first distinction. [[L11 s. 18]] If the thrombotic risk is high, the next question is whether the procedure can safely be postponed. [[L11 s. 20]]</p>
${sekil('antikoag','Patient taking an oral anticoagulant','In the algorithm, minor bleeding risk and low bleeding risk are separate branches. [[L11 s. 18]]')}
<h3>Drug decision before the procedure</h3><ul class="lt05-oneriler">
${oner('8.1','2C',6,'When deciding whether to continue antithrombotic therapy perioperatively in elective procedures, weigh together the bleeding risk of the surgery, patient-specific factors and the characteristics of the antithrombotic drug used.')}
${oner('8.2','1C',6,'Continue antiplatelet therapy for 6 months after elective percutaneous coronary intervention and for 12 months after emergency coronary intervention. [[L11 s. 6]] After drug-coated balloon angioplasty, dual antiplatelet therapy can last for a minimum of 1 and a maximum of 12 months. [[L11 s. 6]] The duration is determined by whether the disease is stable or unstable, chronic or acute, the calibre of the occluded vessel, the presence of in-stent restenosis, the type of stent in which stenosis developed, and the bleeding risk.')}
${oner('8.3','1A',6,'Before an emergency or urgent procedure, manage the anticoagulant according to the drug’s pharmacokinetics, access to a reversal agent, the patient’s renal function and the probability of major bleeding.')}
${oner('8.4','2C',6,'When deciding whether an anticoagulant or antiplatelet drug needs to be stopped, weigh the bleeding risk together with the thrombotic risk.')}
${oner('8.5','2C',6,'To plan perioperative antiplatelet therapy in a patient who has previously undergone percutaneous coronary intervention, carefully weigh the benefits and risks.')}
${oner('8.6','2C',7,'Add to the evaluation before non-cardiac surgery an education programme in which the patient and carers learn how to manage antithrombotic therapy perioperatively.')}
</ul>
${sekil('ikili','Four possibilities in dual antiplatelet therapy','In a patient at high thrombotic risk, the time sensitivity of the procedure separates the postponement and bridging branches. [[L11 s. 20]]')}
<p><b>How long to withhold treatment.</b> In a procedure with minor bleeding risk, the evening dose of twice-daily dabigatran or apixaban can be omitted 24 hours before surgery. [[L11 s. 18]] Once-daily rivaroxaban or edoxaban, in the same branch, is continued. [[L11 s. 18]] For procedures with low bleeding risk, all four drugs are withheld for 24 hours, and a vitamin K antagonist can be continued at a low INR or stopped for a short time. [[L11 s. 18]]</p>
<p>In procedures with high bleeding risk and low thrombotic risk, the direct oral anticoagulant is stopped for 48 hours. [[L11 s. 18]] If the patient has had a stroke within the last 3 months, a high risk of recurrent venous thromboembolism, thrombus in the left ventricular apex, or atrial fibrillation with a very high risk of stroke, whether the procedure can be postponed becomes decisive; if it cannot be postponed, the algorithm directs a patient taking either a vitamin K antagonist or a NOAC to bridging therapy. [[L11 s. 18]] Patients with a mechanical heart valve who take a vitamin K antagonist are linked directly to the bridging branch. [[L11 s. 18]]</p>
<p><b>Time since coronary intervention and bridging (Figure 2).</b> When high-bleeding-risk surgery is planned during dual antiplatelet therapy, the P2Y12 inhibitor is stopped and aspirin continued if none of the thrombotic risk factors are present (percutaneous intervention in the last 6 months, acute coronary syndrome in the last 12 months, or high risk of stent thrombosis); if the risk is high and the surgery is not time-sensitive, the procedure is postponed, and if it is time-sensitive, bridging is performed with a glycoprotein IIb/IIIa inhibitor or cangrelor. [[L11 s. 20]] After non-cardiac surgery in patients with coronary stents, the 90-day rate of major adverse cardiac and cerebrovascular events (MACCE) is reported as 15%, all-cause death 3% and acute myocardial infarction/cardiovascular death 2.8% (half after discharge); recent infarction (OR 6.10), chronic kidney disease (OR 2.98), insulin-dependent diabetes (OR 2.46) and major bleeding (OR 2.6) markedly increase the risk. [[L11 s. 19]] In hip fracture, pre-operative anticoagulant use (NOAC or VKA) did not increase 30-day mortality, but antiplatelet drugs were associated with transfusion and 30-day mortality; postoperative bleeding was found in 4% of 293 dental procedures, and combined anticoagulant plus antiplatelet therapy was reported to show an association with bleeding (P &lt; 0.001). [[L11 s. 19–20]] Likewise, in bariatric surgery, 30-day complication rates (8.73% versus 3.36%) and bleeding rates (3.78% versus 0.88%) are higher in those who used anticoagulants pre-operatively. [[L11 s. 20]]</p>
<h3>Coagulopathy and factor replacement</h3><ul class="lt05-oneriler">
${oner('8.7','2C',7,'In patients with cirrhosis and marked coagulopathy, and in hypercoagulability when tranexamic acid is given, consider using thromboelastometry and thromboelastography to assess perioperative coagulation.')}
${oner('8.8','2B',7,'In haemophilia, use pharmacokinetic-guided treatment in preference to dosing based on actual body weight to achieve the predefined perioperative target range for clotting factor levels.')}
${oner('8.9','1C',7,'Manage the care of patients with haemophilia, von Willebrand disease or factor X deficiency with a coordinated team involving several specialties.')}
</ul></section>

<section class="wrap blk ders-sec" id="lt05-rezerv"><h2>Frailty, prehabilitation and the place of postoperative care</h2>
<p class="intro">Even when a low-risk procedure is planned, the patient’s frailty provides information about postoperative outcomes, especially delirium. [[L11 s. 7]]</p>
<ul><li>When physical frailty is detected, cognition, nutrition and comorbidities are assessed with the geriatric team. [[L11 s. 7, 22–23]]</li><li>After elective major surgery in a stable cardiac patient, intensive care admission is selective. The monitoring facilities of the ward, intermediate care and a 24-hour recovery unit play a role in the decision. [[L11 s. 7, 25]]</li></ul>
${sekil('bakim','What is observed in the patient’s gait?','Frailty screening, treatment of correctable problems and the place of postoperative monitoring are separate decisions. [[L11 s. 7]]')}
<h3>When frailty is detected</h3><ul class="lt05-oneriler">
${oner('9.1','1C',7,'Use frailty testing as an effective tool for predicting postoperative outcomes, especially when assessing the risk of delirium.')}
${oner('9.2','1C',7,'If a frailty phenotype is seen on the pre-anaesthetic physical examination, use the Clinical Frailty Scale (CFS). [[L11 s. 7]] Request a geriatric assessment to improve cognitive status, nutrition and comorbidities, and, when possible, postpone the time-sensitive or elective procedure for this purpose.')}
${oner('9.3','1C',7,'Use the Clinical Frailty Scale because of its feasibility and high predictive value.')}
</ul><p>The CFS assesses the person’s general health and ability to perform daily tasks together with mobility, function, comorbidities and cognitive status. [[L11 s. 23]] Being based on clinical judgement makes it easy to apply, but it can also lead to different observers rating the same person differently. [[L11 s. 23]]</p>
<p>The Fried phenotype defines physical frailty through weakness, slowness, low physical activity, exhaustion and unintentional weight loss. [[L11 s. 23]] Each finding scores one point and the total score is 0–5. [[L11 s. 23]] The Edmonton scale, in turn, screens nine domains, from cognition to social support and from medication use to continence, but requires more time and resources than simpler tools. [[L11 s. 23]]</p>
<h3>Pre-operative preparation and monitoring decision</h3><ul class="lt05-oneriler">
${oner('10.1','2B',7,'The role of prehabilitation in patients undergoing non-cardiac surgery should be determined.')}
${oner('10.2','2C',7,'In patients being prepared for non-cardiac surgery, consider nutritional support before surgery.')}
${oner('11.1','1C',7,'Do not routinely admit to intensive care patients with stable heart disease who undergo elective major surgery. [[L11 s. 7]] In this group, selective intensive care admission after multidisciplinary assessment of benefits and risks may be more appropriate.')}
</ul><p>The results of prehabilitation studies vary by surgical group. [[L11 s. 24]] In a study comparing prehabilitation with standard care before pancreaticoduodenectomy, the total number of complications or serious complications did not differ. [[L11 s. 24]] In another study in which seven days of oral immunonutrition were given before pancreatic surgery, no difference could be shown in complications or length of hospital stay either. [[L11 s. 24]]</p>
<p>In patients being prepared for surgery for inflammatory bowel disease, individualised nutritional counselling and, when necessary, oral supplements improved pre-operative body composition. [[L11 s. 24]] Whether this translated into fewer postoperative complications is uncertain. [[L11 s. 24]] This distinction helps to explain why R10.2 does not specify a particular product or a fixed duration of treatment. [[L11 s. 7]]</p>
<p>When choosing the place of care, the staff and monitoring facilities on the ward, the possibility of escalating support in a deteriorating patient and access to early warning systems are taken into account. [[L11 s. 25]] Intermediate care or a 24-hour recovery unit managed by the anaesthesia team can be an option in suitable patients. [[L11 s. 25]] Because cardiovascular events and infections can also appear later, monitoring can be extended beyond the first 24–48 hours. [[L11 s. 25]]</p></section>

<section class="wrap blk ders-sec" id="lt05-ilac"><h2>GLP-1 agonists and SGLT2 inhibitors</h2>
<p class="intro">In this update, the decision for GLP-1 receptor agonists revolves around gastric contents and aspiration, and for SGLT2 inhibitors around fluid loss and euglycaemic ketoacidosis. [[L11 s. 25]]</p>
${sekil('mide','Last dose and day of the procedure in a patient taking a GLP-1 agonist','For a weekly injection, the purpose for which the drug is given matters; for daily treatment, omitting the dose on the day of the procedure matters. [[L11 s. 25]]')}
<h3>GLP-1 agonists · consensus statements of the 2024 panel</h3><ul class="lt05-oneriler">
${oner('12.1','CPS',7,'Because of its long half-life, stop a GLP-1 agonist given as a weekly injection at least 1 week before a planned procedure that requires sedation or anaesthesia. [[L11 s. 7]] If the drug is given for obesity treatment, the recommended interval is 2 weeks (three half-lives).')}
${oner('12.2','CPS',7,'Withhold the dose of a daily oral or subcutaneous GLP-1 agonist on the day of the procedure.')}
${oner('12.3','CPS',7,'Even if the usual fasting times for surgery are observed, there is no evidence that stopping the drug one week before the procedure eliminates the risk of delayed gastric emptying.')}
${oner('12.4','CPS',7,'In a patient taking a GLP-1 agonist, consider a diet of clear fluids for 24 hours before any procedure.')}
${oner('12.5','CPS',7,'Regard every patient taking a GLP-1 agonist as at risk of a full stomach, even without gastrointestinal complaints.')}
${oner('12.6','CPS',7,'Perform gastric ultrasound when possible. [[L11 s. 7]] If contents are detected and the patient is found to be at high risk of aspiration, inform the patient of this risk before deciding to proceed with sedation or general anaesthesia.')}
${oner('12.7','CPS',7,'If the procedure is too urgent to be postponed, rapid sequence induction and endotracheal intubation are recommended.')}
</ul><p>The slowing of gastric emptying by the drug contributes to earlier satiety and reduced food intake. [[L11 s. 26]] The same effect is the reason why solid contents can remain in the stomach despite prolonged fasting. [[L11 s. 26]] Case reports have described delayed gastric emptying even after 18 hours of fasting. [[L11 s. 26]]</p>
<p>The date of the last dose must not be confused with the date of the first omitted dose; with a daily oral or subcutaneous GLP-1 agonist the last dose is taken the day before the procedure and the dose is omitted on the day of the procedure, whereas with a weekly injection the last dose is given at least one week before for diabetes and at least two weeks (three half-lives) before for obesity management. [[L11 s. 26–27]] Figure 4 shows the weekly injection indications for glycaemic control and for obesity separately. [[L11 s. 27]] That the drug interruption has been planned does not remove the need to assess gastric contents and aspiration risk on the day of the procedure. [[L11 s. 25]]</p>
<h3>SGLT2 inhibitors · consensus statements of the 2024 panel</h3>
<ul><li>The SGLT2 inhibitor is stopped 3–4 days before an elective procedure. Fluid loss and reduced calorie intake during bowel preparation contribute to the risk of ketoacidosis. [[L11 s. 7, 27]]</li><li>If the drug was not stopped in time, the anion gap is checked using blood chemistry results on the day of the procedure. If the value is >12, the procedure is postponed and blood β-hydroxybutyrate is measured. In confirmed DKA the value is usually >2 mmol/L. [[L11 s. 28]]</li><li>If the anion gap is &lt;12, the decision is made according to the procedure, anaesthetic requirement, fasting time, comorbidities and diabetes management. [[L11 s. 28]]</li></ul>
${sekil('keton','How does SGLT2 inhibition change reabsorption?','The anion gap is used to screen for acidosis, and blood β-hydroxybutyrate to confirm ketosis. [[L11 s. 28]]')}
<ul class="lt05-oneriler">
${oner('12.8','CPS',7,'To reduce the risk of euglycaemic diabetic ketoacidosis, stop the sodium-glucose cotransporter 2 (SGLT2) inhibitor 3–4 days before an elective procedure.')}
${oner('12.9','CPS',7,'A patient taking an SGLT2 inhibitor should drink clear fluids about 2 hours before the procedure to maintain usual hydration.')}
${oner('12.10','CPS',7,'Suspect euglycaemic diabetic ketoacidosis in patients using these drugs. [[L11 s. 7]] Measurement of blood β-hydroxybutyrate can be used to confirm the diagnosis.')}
${oner('12.11','CPS',7,'If the SGLT2 inhibitor was not stopped in time, dehydration developing during bowel preparation for endoscopy can raise ketone levels. [[L11 s. 7]] Make sure the patient takes adequate fluids before leaving hospital.')}
</ul><p>SGLT2 inhibitors block the reabsorption of sodium and glucose in the proximal tubule. [[L11 s. 27]] Because ketone production and acidosis can develop while blood glucose stays close to normal, looking at glucose alone can miss this complication. [[L11 s. 27]] Reduced calorie intake during colonoscopy preparation, fluid loss due to bowel cleansing and reduced insulin doses can increase the risk even before the stress of the procedure. [[L11 s. 27]]</p>
<p>In a protocol discussed in the article, if the drug was not stopped in time, the anion gap is calculated on the day of the procedure from the basic metabolic panel (BMP). [[L11 s. 28]] In proven diabetic ketoacidosis, the blood β-hydroxybutyrate (BOHB) level is typically above 2 mmol/L; if the anion gap is above 12, the procedure is postponed, ketoacidosis is investigated with BOHB, and if confirmed, urgent medical treatment is required. [[L11 s. 28]] If the anion gap is below 12, the type of procedure, the anaesthesia required, fasting time, comorbidities and diabetes management are assessed together to decide whether the procedure can proceed without postponement. [[L11 s. 28]] In addition, the fact that a significant proportion of perioperative deaths in inpatients over 45 years of age occur after the patient has left the operating theatre shows the value of postoperative monitoring planning together with organ assessment. [[L11 s. 28]]</p>
<aside class="note"><h3>Difference from the book</h3><ul>
<li>ESAIC adds two time points to the initial assessment in the lesson <a href="#/dersler/klinik/01a">Clinical 01a · Consultation and examination</a>. The first consultation is preferably within the previous 30 days, and the responsible anaesthetist makes a comprehensive update in the last 48 hours. [[L11 s. 6]]</li>
<li>Complement the anatomical examination in the <a href="#/dersler/klinik/01a">Clinical 01a · Airway</a> section with physiological reserve, setting, devices and team experience, as in this guideline. [[L11 s. 6]]</li>
<li>In <a href="#/dersler/klinik/20a">Clinical 20a · Geriatric assessment</a>, the lesson covers the Makary criteria. ESAIC specifically recommends the CFS when the examination suggests a frailty phenotype and calls for geriatric assessment to identify correctable problems. [[L11 s. 7]]</li>
<li>This update adds a decision specific to GLP-1 agonists to the fasting plan in the lesson <a href="#/dersler/klinik/24a">Clinical 24a · ERAS and fasting</a>. Allow for the possibility of a full stomach even in an asymptomatic patient, and perform gastric ultrasound if possible. [[L11 s. 7]]</li>
</ul></aside></section>
<section class="wrap blk ders-sec" id="lt05-p1"><h2>Part I · Multiple true–false</h2><p>Answer each statement independently according to the ESAIC 2024 update.</p>
<div data-viz="mtf" data-q="lt05-1"></div><div data-viz="mtf" data-q="lt05-2"></div><div data-viz="mtf" data-q="lt05-3"></div></section>
<section class="wrap blk ders-sec" id="lt05-p2"><h2>Part II · SOE 3</h2>
<div class="card soe-soru"><h3>Case opening</h3><p>Your patient, who is scheduled for elective major abdominal surgery, has stable heart disease and chronic kidney disease. Daily activities are limited, and the patient takes a weekly GLP-1 agonist for obesity. Describe your plan from the first consultation to the place of postoperative care.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Schedule the first consultation at the start of the 30-day window, leave time for necessary treatment and consultations, and plan the responsible anaesthetist’s check in the last 48 hours. [[L11 s. 6]]</li>
<li>Calculate the RCRI and determine the risk of the procedure. [[L11 s. 6]] If both are high, combine natriuretic peptide and DASI for cardiac reserve. [[L11 s. 6]]</li>
<li>Measure eGFR and proteinuria for acute kidney injury and for progression of chronic disease. [[L11 s. 6]]</li>
<li>Look for a frailty phenotype. [[L11 s. 7]] If present, apply the CFS and identify cognitive, nutritional and medical problems that can be improved with geriatric assessment. [[L11 s. 7]]</li>
<li>Discuss stopping the weekly obesity treatment for two weeks, a clear-fluid diet in the previous 24 hours and, if possible, gastric ultrasound on the day of the procedure. [[L11 s. 7]]</li>
<li>Do not plan automatic intensive care admission for stable heart disease; choose the place of postoperative care by discussing risk and benefit as a team. [[L11 s. 7]]</li>
</ol><div class="note"><b>Draw/Explain.</b> Branch the daily and weekly GLP-1 treatments. In the weekly branch, mark the last dose according to the indication, and merge the two branches at the gastric assessment on the day of the procedure. [[L11 s. 25]]</div>
<h3>Possible follow-up questions</h3><ul><li>Which WHODAS 2.0 finding would you discuss with the patient? [[L11 s. 6]]</li><li>What do you discuss if you see contents on ultrasound that carry a high aspiration risk? [[L11 s. 7]]</li><li>If the patient also takes an SGLT2 inhibitor, which complication do you look for, and with which blood test? [[L11 s. 7]]</li></ul></section>
<section class="wrap blk ders-sec" id="lt05-ozet"><h2>Recommendations to remember</h2><ul class="ozet">
<li>Plan the first consultation so that there is time for treatment, and discuss the remaining risk with the patient after optimisation. [[L11 s. 6]]</li>
<li>When both the patient and the surgery are high risk, use DASI together with natriuretic peptides to assess cardiac reserve. [[L11 s. 6]]</li>
<li>In airway preparation, add the patient’s physiology, the team’s experience and the facilities of the setting to the anatomical findings. [[L11 s. 6]]</li>
<li>In antithrombotic therapy, weigh the risk of thrombosis if treatment is interrupted against the risk of bleeding if it is continued. [[L11 s. 6]]</li>
<li>Assess frailty for delirium risk, and individualise the intensive care decision in a stable cardiac patient as a team. [[L11 s. 7]]</li>
<li>In the 2024 consensus, a GLP-1 agonist requires special preparation for a full stomach, and an SGLT2 inhibitor for euglycaemic ketoacidosis. [[L11 s. 7]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="05"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/04">← ESICM 2023: ARDS definition, phenotyping and respiratory support</a><a href="#/dersler/literatur/06">Next: ESAIC 2023: management of severe perioperative bleeding →</a></nav></section>`
  };
  function soru(no, kok, sayfa, satirlar) {
    return {no, kok, kagit:'Paper B · Clinical anaesthesia', kaynak:ref(sayfa),
      onermeler:satirlar.map(([t,d,n,s]) => ({t,d,n:n + ' ' + ref(s)}))};
  }
  VERI.sorular['lt05-1'] = soru(1,'First consultation and cardiovascular evaluation',6,[
    ['The responsible anaesthetist’s comprehensive update should be completed one week before surgery.',false,'The panel places the update in the 48 hours before surgery.',6],
    ['Telemedicine and standardised questionnaires are recommended to improve access and satisfaction.',true,'R1.2 recommends these two tools as part of the evaluation at level 1B.',6],
    ['An RCRI score of 2 meets the >2 threshold given for high risk.',false,'High risk begins at three or more points.',9],
    ['A subjective MET estimate can be used instead of CPET.',false,'Subjective estimates and measured capacity are poorly correlated, and subjective MET does not replace CPET.',6],
    ['In a high-risk patient, WHODAS 2.0 helps guide discussion of postoperative loss of function.',true,'R3.5 recommends performing the assessment before surgery.',6]
  ]);
  VERI.sorular['lt05-2'] = soru(2,'Organ assessment and haemostasis','6–7',[
    ['Routine SARS-CoV-2 screening with thoracic CT is not recommended in an asymptomatic patient.',true,'R5.2 advises against the use of CT for asymptomatic screening.',6],
    ['The use of several airway tests is recommended at level 1A.',true,'The aim is to improve both positive and negative predictive values.',6],
    ['In chronic kidney disease, measuring proteinuria is unnecessary.',false,'R7.1 asks for pre-operative eGFR and proteinuria to be determined together.',6],
    ['The recommended duration of antiplatelet therapy after elective percutaneous coronary intervention is 6 months.',true,'R8.2 states 6 months for elective and 12 months for emergency intervention.',6],
    ['In haemophilia, when targeting the factor level, treatment based on actual body weight is preferred over pharmacokinetic guidance.',false,'R8.8 prefers pharmacokinetic guidance to reach the target range.',7]
  ]);
  VERI.sorular['lt05-3'] = soru(3,'Drugs and postoperative monitoring',7,[
    ['A daily oral GLP-1 agonist is withheld on the day of the procedure.',true,'R12.2 gives the same timing for oral and subcutaneous administration.',7],
    ['The absence of gastrointestinal symptoms in a patient taking a GLP-1 agonist excludes the risk of a full stomach.',false,'R12.5 advises clinicians to consider the patient at risk of a full stomach even in the absence of symptoms.',7],
    ['An SGLT2 inhibitor is stopped 3–4 days before an elective procedure.',true,'R12.8 gives this interval to reduce the risk of euglycaemic ketoacidosis.',7],
    ['When euglycaemic ketoacidosis is suspected, blood β-hydroxybutyrate can be measured.',true,'R12.10 specifies this measurement as the confirmatory test.',7],
    ['After elective major surgery in stable heart disease, intensive care admission should be selective.',true,'R11.1 advises against routine admission and recommends a team risk–benefit assessment.',7]
  ]);
})();
