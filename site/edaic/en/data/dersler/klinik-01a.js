VERI.sorular = VERI.sorular || {};

const KL01A = {
  // Her dalın kısa etiketleri şemaya, açıklaması hem şekle hem metin görünümüne gider.
  karar_res: [
    ['Anaesthetist', 'Explains the anaesthetic plan to the patient. [[K7 s. 546]]'],
    ['Patient', 'Describes previous anaesthetic experiences. [[K7 s. 547]]'],
    ['Stethoscope', 'Heart and lung sounds are auscultated. [[K7 s. 551]]'],
    ['Patient record', 'Current medications and allergies are recorded. [[K7 s. 544]]'],
  ],
  karar: [
    ['Hip arthroplasty', 'Unstable angina', 'Coronary treatment first', 'A 60-year-old patient awaiting elective total hip arthroplasty has unstable angina due to left main coronary artery disease. [[K7 s. 544]] Performing coronary bypass before the orthopaedic procedure may improve this patient\'s chance of survival. [[K7 s. 544]]'],
    ['Spinal fusion', 'Multiple organ disease', 'Weigh the expected benefit', 'Severe chronic lung disease is accompanied by end-stage renal disease, liver failure and chronic heart failure. [[K7 s. 544]] The patient may not live long enough to benefit from an eight-hour, complex, multilevel spinal fusion requiring instrumentation. [[K7 s. 544]]'],
    ['Anaesthetic technique', 'History or examination finding', 'Change the anaesthetic plan', 'Anticipated difficulty with tracheal intubation, a family history of malignant hyperthermia, or infection near the planned site of a regional procedure may change the anaesthetic plan. [[K7 s. 544]] The question to answer on this branch is not the timing of the proposed operation but which anaesthetic technique and airway approach suit the patient. [[K7 s. 544–545]]'],
  ],
  asa: [
    ['1', 'Healthy', 'ASA 1', 'A healthy person with no systemic disease is in ASA class I. [[K7 s. 546]]'],
    ['2', 'Mild systemic disease', 'ASA 2', 'Mild systemic disease is present, but the patient is not functionally limited. [[K7 s. 546]]'],
    ['3', 'Severe systemic disease', 'ASA 3', 'Severe systemic disease limits function to some extent. [[K7 s. 546]]'],
    ['4', 'Constant threat to life', 'ASA 4', 'Severe systemic disease is a constant threat to life and leaves the patient incapacitated. [[K7 s. 546]]'],
    ['5', 'Not expected to survive without surgery', 'ASA 5', 'A moribund patient is not expected to survive without an operation. [[K7 s. 546]]'],
    ['6', 'Organ donation', 'ASA 6', 'Organs will be retrieved for donation from a patient who has been declared brain dead. [[K7 s. 546]]'],
    ['E', 'Emergency procedure', 'For example ASA 2E', 'For an emergency procedure, E is added to the end of the assigned physical status class. [[K7 s. 547]]'],
  ],
  oyku: [
    ['Heart', 'Candidate for further investigation', 'Weigh the effect of delay', 'The question in cardiac assessment is whether further investigation or treatment would benefit the patient before the planned procedure. [[K7 s. 547]] Delaying knee arthroplasty may have little clinical impact, whereas delaying resection of pancreatic cancer can be fatal. [[K7 s. 547]]'],
    ['Lung', 'Respiratory risk', 'Make a prevention plan', 'In a patient at risk, stopping smoking a few weeks before surgery and using lung expansion techniques after surgery are recommended. [[K7 s. 548]] Incentive spirometry is one example of these techniques. [[K7 s. 548]]'],
    ['Glucose', 'Marked hyperglycaemia', 'Postpone the elective procedure', 'Elective surgery is postponed in marked hyperglycaemia. [[K7 s. 549]] In a patient whose type 1 diabetes is otherwise well controlled, this delay may amount to no more than changing the order of the operating list. [[K7 s. 549]] This buys time to bring blood glucose close to normal with an insulin infusion. [[K7 s. 549]]'],
  ],
  pihti: [
    ['High thrombosis risk', 'Interrupting anticoagulant therapy', 'Consider bridging', 'Some mechanical heart valves, or atrial fibrillation with a previous thromboembolic stroke, are examples of high risk in the book. [[K7 s. 549]] In this group, the decision to bridge with a short-acting agent may require discussion with the prescribing physician and the surgeon. [[K7 s. 549]]'],
    ['Lower risk', 'Interrupting anticoagulant therapy', 'Restart after surgery', 'If the thrombosis risk is lower, the anticoagulant can be stopped before surgery and restarted after a successful operation. [[K7 s. 550]] The authors stress that the indications for bridging are becoming ever narrower. [[K7 s. 550]]'],
    ['Coronary stent', 'Dual antiplatelet therapy', 'Review the timing of the procedure', 'Abruptly stopping dual therapy with aspirin plus clopidogrel or a similar antiplatelet agent soon after stent placement increases the risk of acute myocardial infarction. [[K7 s. 550]] Because drugs, treatment options and consensus recommendations change often, the authors consult cardiology when in doubt. [[K7 s. 550]] When assessing risk here, consider both which coronary intervention prompted dual therapy and whether surgery is essential. [[K7 s. 550]]'],
    ['Neuraxial procedure', 'Perioperative anticoagulation', 'Determine the safe timing', 'The safe time for a neuraxial procedure is assessed both in the patient who is still taking an anticoagulant and in the patient in whom perioperative anticoagulation will be started. [[K7 s. 549–550]] The regularly updated consensus statement of the American Society of Regional Anesthesia and Pain Medicine and the recommendations of the European Society of Anaesthesiology address this decision. [[K7 s. 550]]'],
  ],
  mide_res: [
    ['Trachea', 'Frequent reflux symptoms may influence the decision to protect the airway with tracheal intubation. [[K7 s. 551]]'],
    ['Oesophagus', 'If the patient reports gastro-oesophageal reflux, ask how often symptoms occur. [[K7 s. 551]]'],
    ['Lower oesophageal sphincter', 'Patients with severe gastro-oesophageal reflux disease are one of the groups at increased risk of aspiration. [[K7 s. 550]]'],
    ['Stomach', 'If a full meal was eaten recently, the stomach may not yet have emptied. [[K7 s. 550]]'],
  ],
  mide: [
    ['Full meal', 'Full meal in the last 6 h', 'Assume a full stomach', 'The risk of aspiration is increased in a patient who has recently eaten a full meal and whose stomach has not yet emptied. [[K7 s. 550]] There is consensus that those who have eaten a full meal within the last six hours, and pregnant women, should be assumed to have a full stomach. [[K7 s. 550]]'],
    ['Elective procedure', 'Healthy patient', 'Question the fluid restriction', 'According to the book, in a healthy patient undergoing an elective non-gastric procedure there are no good data supporting stopping fluids more than two hours before induction of general anaesthesia. [[K7 s. 551]] The authors also note this lack of data with regard to the type and amount of fluid. [[K7 s. 551]]'],
    ['Infrequent reflux', 'Occasional symptoms', 'Usual approach', 'The authors assess a patient with only occasional reflux symptoms in the same way as a patient who reports no reflux disease. [[K7 s. 551]]'],
    ['Frequent reflux', 'Symptoms several times a week', 'Increased aspiration risk', 'With persistently recurring symptoms, the authors choose the drug and the airway technique according to the increased risk. [[K7 s. 551]] Examples are a non-particulate antacid such as sodium citrate, and tracheal intubation instead of a laryngeal mask. [[K7 s. 551]]'],
  ],
  lab: [
    ['Sensitivity', 'Disease present', 'TP / (TP + FN)', 'Put everyone who has the disease in the denominator. [[K7 s. 553]] Sensitivity is the proportion of this group who test positive, and as sensitivity rises the rate of missing the disease falls. [[K7 s. 552–553]]'],
    ['Specificity', 'Disease absent', 'TN / (TN + FP)', 'Put everyone who does not have the disease in the denominator. [[K7 s. 553]] Specificity is the proportion of these people who test negative, and as specificity rises the false-positive rate falls. [[K7 s. 552–553]]'],
    ['Positive predictive value', 'Test positive', 'TP / (TP + FP)', 'This time the starting information is a positive test result. [[K7 s. 553]] The positive predictive value gives the probability that a patient with a positive result truly has the disease. [[K7 s. 553]]'],
    ['Negative predictive value', 'Test negative', 'TN / (TN + FN)', 'In the negative predictive value, the denominator includes everyone with a negative result. [[K7 s. 553]] This value is the probability that a person with a negative result does not have the disease. [[K7 s. 553]]'],
  ],
  agiz: [
    ['Upper incisors', 'Prominent upper incisors suggest that tracheal intubation by direct laryngoscopy may be difficult. [[K7 s. 552]]'],
    ['Tongue', 'The size of the tongue within the mouth is assessed; a large tongue may make direct laryngoscopy difficult. [[K7 s. 552]]'],
  ],
};

(function () {
  const nav = [['karar','Assessment'],['asa','Physical status'],['oyku','Review of systems'],['pihti','Antithrombotics'],['mide','Aspiration'],['agiz','Examination'],['lab','Laboratory'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  function sekil(id, baslik) {
    const satirlar = KL01A[id].map(s => '<p><b>'+s[0]+'</b> · '+s[s.length-1]+'</p>').join('');
    return '<div class="viz"><div class="viz-head"><h3>'+baslik+'</h3></div><div data-viz="kl01a_'+id+'">'+satirlar+'</div><p class="viz-cap" aria-live="polite"></p></div>';
  }
  SAYFALAR['dersler/klinik/01a'] = {
    grup:'dersler', eyebrow:'Clinical · Chapter 1 · Lesson 01a', baslik:'Preoperative assessment, history, examination and laboratory tests',
    lede:'Which finding would change the order of operations, the anaesthetic technique or the test you would request?',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad])=>'<button type="button" data-scroll="kl01a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl01a-karar"><h2>Which decisions may change at the preoperative interview?</h2>
<p class="intro">The history and physical examination show which patient will benefit from treatment before the procedure and which finding will change the anaesthetic plan. [[K7 s. 542]] [[K7 s. 544]]</p>
${sekil('karar','Follow the decision in three clinical situations')}
${sekil('karar_res','Preoperative interview and examination')}
<h3>Starting the interview</h3>
<p>Record an up-to-date list of all recently used medications, relevant allergies and responses to previous anaesthetics. [[K7 s. 542]] If the clinical findings require it, diagnostic tests, imaging or another physician's opinion complete the assessment. [[K7 s. 544]]</p>
<p>This visit is the ideal time for first contact with the perioperative care team or the enhanced recovery after surgery (ERAS) programme. [[K7 s. 544]] Preparing for surgery may require nutritional support, an exercise programme or adjustment of medications, as well as stopping smoking. [[K7 s. 544]] Inadequate preparation leads to avoidable delays, cancellations, complications and extra cost. [[K7 s. 544]]</p>
<h3>Deciding whether to postpone an elective procedure</h3>
<p>In the hip example, the key question of the interview is this: which treatment given before the hip operation could give the patient a better outcome? [[K7 s. 544]] The authors note that changing the date of surgery for specific treatment of a disease found at assessment is only rarely necessary. [[K7 s. 544]]</p>
<p>In the spine example, the decision depends on whether a person living with severe organ disease can benefit from the fusion. [[K7 s. 544]] If the proposed procedure could hasten death without improving quality of life, this possibility must be recognised at the preoperative assessment. [[K7 s. 544]]</p>
<h3>Build the anaesthetic plan</h3>
<ul><li><b>Before the procedure.</b> Consider the benefit that sedative-hypnotic premedication would give this patient. [[K7 s. 545]] Also take into account, when building the plan, the responses and reactions to previous anaesthetics recorded at the interview. [[K7 s. 544]]</li>
<li><b>General anaesthesia.</b> Decide how you will manage the airway, which drugs you will use for induction and maintenance, and whether muscle relaxation is needed or must be specifically avoided. [[K7 s. 545]]</li>
<li><b>Regional anaesthesia or sedation.</b> For a regional approach, choose the technique and the agents. [[K7 s. 545]] For sedation and monitored anaesthesia care, plan both supplemental oxygen and the choice of sedatives. [[K7 s. 545]]</li>
<li><b>During the operation.</b> Is there a need for a non-standard monitor, a position other than supine, a special technique or a requirement specific to the site? [[K7 s. 545]] Review fluid management and the relative or absolute contraindications to particular anaesthetic drugs. [[K7 s. 545]] The procedure location and the planned patient position help you decide what to prepare in addition to standard monitoring. [[K7 s. 545]]</li>
<li><b>After the operation.</b> Think ahead about acute pain management and the need for intensive care. [[K7 s. 545]] Ventilatory support and haemodynamic monitoring needs are part of this plan. [[K7 s. 545]]</li></ul>
<p>The book's two warnings at the start of the chapter concern how this plan is applied. [[K7 s. 543]] Premedication is chosen for a specific purpose and is not given habitually to every patient. [[K7 s. 543]] Missing, wrong or illegible records needlessly make it harder for the physician to defend against an unjustified malpractice claim. [[K7 s. 543]] <a href="#/dersler/klinik/01b">Lesson on premedication and perioperative records →</a></p>
<h3>Discussion with the patient and consent</h3>
<p>The anaesthetist estimates the anaesthetic risk and explains the plan in relation to the operation and subsequent care. [[K7 s. 545–546]] The interview is also an opportunity to give the patient psychological support and to obtain informed consent. [[K7 s. 546]]</p>
<p>Responsibility for discussing the benefits and risks of the procedure itself rests with the surgeon or the physician who will perform it. [[K7 s. 542]] For example, choosing between robot-assisted laparoscopic prostatectomy, open surgery, radiotherapy and surveillance requires knowledge of the current literature and of what the individual urologist can offer. [[K7 s. 545–546]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-asa"><h2>ASA physical status classification</h2>
<p class="intro">In many countries, the American Society of Anesthesiologists (ASA) physical status classification is used to express relative risk before conscious sedation or surgical anaesthesia. [[K7 s. 542]] [[K7 s. 546]]</p>
${sekil('asa','Change the class and try the emergency suffix')}
<h3>Questions that separate the classes</h3>
<ul><li>Can a person with mild systemic disease carry on daily activities, or does severe systemic disease limit some of these functions? [[K7 s. 546]] The answer helps determine whether the patient is in ASA class II or III. [[K7 s. 546]]</li>
<li>Is the threat posed by the severe systemic disease constant, and is the patient incapacitated by this disease? [[K7 s. 546]] Look for both features together when assigning ASA class IV. [[K7 s. 546]]</li>
<li>Is the patient moribund and not expected to survive without surgery, or brain dead with the procedure planned for organ retrieval? [[K7 s. 546]] State the purpose of the procedure when separating the last two classes. [[K7 s. 546]]</li></ul>
<p>The classification has long been in use, is simple and reproducible, and shows a strong relationship with perioperative risk. [[K7 s. 546]] Other tools exist, particularly for assessing cardiovascular risk. [[K7 s. 546]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-oyku"><h2>Which findings matter in a focused history?</h2>
<p class="intro">Before elective surgery, ask about the patient's exercise tolerance, nutrition and daily function, and find out how they recovered from previous anaesthesia. [[K7 s. 547]]</p>
${sekil('oyku','Select a finding to see the purpose of the intervention')} 
<p>The history covers cardiac, pulmonary, endocrine, renal and hepatic function, and electrolyte and metabolic disorders. [[K7 s. 547]] Ask separately about anatomical features that matter for airway management or regional anaesthesia. [[K7 s. 547]] The ASA and other professional bodies regularly update their recommendations for general assessment. [[K7 s. 547]]</p>
<h3>Questions that open up the history</h3>
<ul><li><b>Function.</b> "Has your capacity for physical activity declined? Can you manage your daily tasks on your own?" [[K7 s. 547–548]] Asking separately about exercise tolerance and functional dependence also helps to identify patients at respiratory risk. [[K7 s. 548]]</li>
<li><b>Previous anaesthesia.</b> "Did you have any reaction during anaesthesia? How did you recover after the anaesthetic?" [[K7 s. 544]] [[K7 s. 547]] In addition to the patient's own experience, a family history of malignant hyperthermia is a separate piece of information that may affect the plan. [[K7 s. 544]]</li>
<li><b>Preparation.</b> "How well are you eating and managing your daily activities? Which medications have you taken recently?" [[K7 s. 544]] [[K7 s. 547]] The answers form a starting point for judging the need for preoperative nutritional support, exercise or medication adjustment. [[K7 s. 544]]</li></ul>
<h3>Cardiovascular assessment</h3>
<p>The decision to operate electively does not by itself change the indication for investigating coronary artery disease. [[K7 s. 547–548]] Use the same approach as for any patient in a similar clinical situation. [[K7 s. 542]] The American College of Cardiology and American Heart Association, and the European Society of Cardiology, regularly update their recommendations on preoperative cardiac assessment. [[K7 s. 547]] When requesting a consultation, state the expected contribution: do the present findings require further evaluation, and if so, would performing an intervention before surgery improve the patient's outcome? [[K7 s. 547]]</p>
<h3>Who is at risk of respiratory complications?</h3>
<ul><li><b>Patient characteristics.</b> Among the groups identified by the American College of Physicians are those aged 60 and over and those with chronic obstructive pulmonary disease or heart failure. [[K7 s. 548]] Patients with markedly reduced exercise tolerance or who depend on others for daily tasks may also need precautions before and after surgery. [[K7 s. 548]]</li>
<li><b>Patient and procedure together.</b> ASA 3 or 4, smoking and operations longer than four hours are associated with postoperative respiratory complications. [[K7 s. 548]] Abdominal, thoracic, aortic aneurysm, head and neck and emergency surgery, and the use of general anaesthesia, are also associated with risk. [[K7 s. 548]]</li>
<li><b>Airway manipulation.</b> In an asthmatic patient, especially if treatment is inadequate, the risk of bronchospasm during manipulation is increased. [[K7 s. 548]]</li>
<li><b>Breathing during recovery.</b> Obesity and obstructive sleep apnoea are associated with postoperative respiratory depression and respiratory failure. [[K7 s. 548]] In sleep apnoea, appropriate analgesia and monitoring are the main tools for preventing respiratory depression. [[K7 s. 548]] When assessing risk before surgery, also plan how the patient's pain will be relieved and how their breathing will be monitored after the operation. [[K7 s. 545]] [[K7 s. 548]]</li></ul>
<h3>Assessing short- and long-term glucose control</h3>
<p>In a diabetic patient presenting for elective surgery, blood glucose is usually measured on the morning of surgery. [[K7 s. 548]] In known diabetes the value may be off target, or a high reading may be found in a person unaware of having type 2 diabetes. [[K7 s. 549]]</p>
<p>Haemoglobin A1c (HbA1c) is used to assess quickly the adequacy of long-term glucose control. [[K7 s. 542]] When it is high, referral to a diabetes unit for diabetes education and adjustment of diet and medication may be useful. [[K7 s. 549]] The aim of this consultation is for the patient to understand the disease and to improve metabolic control through day-to-day treatment. [[K7 s. 549]]</p>
<p>In outpatients with type 1 diabetes, tight control aimed at keeping glucose in the normal range has improved outcomes. [[K7 s. 548]] Studies in critically ill patients have shown that the same degree of glucose control should not be the target in this group. [[K7 s. 548]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-pihti"><h2>How does antithrombotic therapy change the plan?</h2>
<p class="intro">In the history, consider separately the use of oral anticoagulants, antiplatelet therapy for coronary disease, and the bleeding risk associated with a neuraxial procedure. [[K7 s. 549]]</p>
${sekil('pihti','Open the decision branch according to treatment status')}
<h3>When should the drug be interrupted?</h3>
<p>Record oral anticoagulants such as warfarin, or rivaroxaban, apixaban and dabigatran. [[K7 s. 549]] For procedures more extensive than minor surgery, most patients need the anticoagulant stopped beforehand to prevent excessive blood loss. [[K7 s. 549]] Assess when to stop it and whether a shorter-acting drug is needed in the interim. [[K7 s. 549]]</p>
<p>In high-risk patients, the book describes bridging with low-molecular-weight heparin (for example enoxaparin) or intravenous unfractionated heparin. [[K7 s. 549]] In the authors' comparison for this group, the risk of death from excessive bleeding during bridging is about an order of magnitude lower than the risk of death or disability from stroke without bridging. [[K7 s. 549–550]]</p>
<div class="note plain"><b>Atlas note · Route of administration.</b> The book says "intramuscular" for bridging with enoxaparin; the correct route of administration is subcutaneous. [[K7 s. 543]] [[K7 s. 549]]</div>
<h3>Order of coronary intervention and surgery</h3>
<p>In the recommendation the book cites, except for essential emergency operations, surgery is delayed for at least one month after any coronary intervention. [[K7 s. 543]] If surgery is expected within 12 months of the intervention, it is recommended to consider an alternative to a drug-eluting stent, which requires prolonged dual antiplatelet therapy. [[K7 s. 550]]</p>
<p>If the interventions are still at the planning stage, first ask this question: will another operation be needed in the period following coronary treatment? [[K7 s. 550]] In the authors' example, the choice of stent type also affects the duration of dual therapy, which may be hazardous to stop later. [[K7 s. 550]]</p>
<p>A patient with coronary disease and a resectable colon cancer is an example of this timing problem. [[K7 s. 550]]</p><p><a href="#/dersler/fizyoloji/72">Related physiology lesson · Haemostasis</a></p></section>

<section class="wrap blk ders-sec" id="kl01a-mide"><h2>Fasting and reflux history</h2>
<p class="intro">Since Mendelson's report of 1946, aspiration of gastric contents has been recognised as a lung complication of surgical anaesthesia that can have serious consequences. [[K7 s. 550]]</p>
${sekil('mide','Change the history to compare the approach to aspiration')}
${sekil('mide_res','Structures related to aspiration')}
<p>Pregnant women, especially in the second and third trimesters, people whose stomach has not emptied after a recent meal, and those with severe gastro-oesophageal reflux disease are at increased risk. [[K7 s. 550]] There is no similar consensus on all the details of the fasting time required before elective surgery. [[K7 s. 550–551]]</p>
<p>The ASA fasting recommendation was approved by a majority only after being rejected for several successive years in the House of Delegates. [[K7 s. 551]] Some anaesthetists prefer stricter fluid restriction, and the practice of many centres is more restrictive than the ASA recommendation. [[K7 s. 551]]</p>
<p>The book cites strong evidence that, among people without diabetes, those who drink fluids containing carbohydrate and protein up to two hours before induction experience less perioperative nausea and dehydration than those who fast for longer. [[K7 s. 551]]</p>
<h3>Interpret the fluid history in the right group</h3>
<p>Before using the book's two-hour comparison, determine whether the patient is healthy and whether the procedure is an elective non-gastric one. [[K7 s. 551]] If the basis for stopping fluids earlier is being questioned, assess this group separately from patients who have eaten a full meal in the last six hours. [[K7 s. 550–551]]</p>
<p>When the outcome asked about is nausea and dehydration, the comparison is even more specific: the authors compare drinks containing carbohydrate and protein with longer fasting in people without diabetes. [[K7 s. 551]]</p>
<p>Ask a patient who reports reflux about the frequency of symptoms. [[K7 s. 551]] Do not settle for the answer to "Do you have reflux?"; distinguish infrequent symptoms from symptoms that recur again and again within the same week. [[K7 s. 551]] The patient may have diagnosed themselves from advertisements or an internet search, and a diagnosis made by a physician may also fail to meet standard criteria. [[K7 s. 551]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-agiz"><h2>Physical examination and airway</h2>
<p class="intro">The history guides the examination, and the examination may reveal a finding that did not emerge in the history. [[K7 s. 551]]</p>
${sekil('agiz','Airway examination · Find two points in the mouth')}
<h3>Before every anaesthetic</h3>
<p>Measure blood pressure, heart rate, respiratory rate and body temperature even in a healthy patient without complaints. [[K7 s. 551]] Use inspection, palpation, percussion and auscultation as appropriate to assess the airway, heart and lungs. [[K7 s. 551]] Examine the airway before every anaesthetic. [[K7 s. 552]]</p>
<ul><li><b>Teeth and mask fit.</b> Record loose or broken teeth, crowns, bridges and dentures. [[K7 s. 552]] In an edentulous patient or in the presence of a marked facial abnormality, the anaesthetic mask may not fit the face well. [[K7 s. 552]]</li>
<li><b>Jaw and neck.</b> A short distance between the chin and the hyoid bone suggesting micrognathia, or limited movement of the temporomandibular joint or cervical spine, may point to difficult direct laryngoscopy. [[K7 s. 552]] A short or thick neck is also important in this respect, and the Mallampati score is often recorded in the assessment. [[K7 s. 552]]</li>
<li><b>Site of the procedure.</b> Examine the relevant anatomy before performing regional anaesthesia or placing invasive monitors. [[K7 s. 551]] Nearby infection or an anatomical abnormality may be a contraindication to the procedure. [[K7 s. 551]] Before regional anaesthesia, document pre-existing deficits with a brief, focused neurological examination. [[K7 s. 551–552]]</li></ul>
<h3>Carry the examination finding into the plan</h3>
<p>In the record about the teeth, answer two separate questions: are any teeth already loose or damaged, and could prominent upper incisors make tracheal intubation difficult? [[K7 s. 552]] When assessing mask fit, consider edentulousness and the shape of the face. [[K7 s. 552]]</p>
<p>If you are considering a regional technique, answer separately "Is there a finding near the site of the procedure that could prevent the technique?" and "What neurological deficit is present before the procedure?" [[K7 s. 551–552]] The first documents the suitability of the planned procedure, the second the baseline neurological status. [[K7 s. 551–552]]</p>
<p><a href="#/dersler/anatomi/01a">Anatomy · Mouth, palate and nose</a></p></section>

<section class="wrap blk ders-sec" id="kl01a-lab"><h2>Which question does a laboratory result answer?</h2>
<p class="intro">The history, examination and planned procedure determine which test result could change perioperative management. [[K7 s. 552–553]]</p>
<p>Sensitivity = TP/(TP + FN); specificity = TN/(TN + FP); positive predictive value = TP/(TP + FP); negative predictive value = TN/(TN + FN). [[K7 s. 553]]</p>
${sekil('lab','Shift the threshold · Which measure changes?')}
<h3>The four possible results</h3>
<div class="tbl-wrap"><table class="tbl kl01a-tablo"><thead><tr><th>Test result</th><th>Disease present</th><th>Disease absent</th></tr></thead><tbody>
<tr><th>Positive</th><td>True positive (TP) [[K7 s. 553]]</td><td>False positive (FP) [[K7 s. 553]]</td></tr>
<tr><th>Negative</th><td>False negative (FN) [[K7 s. 553]]</td><td>True negative (TN) [[K7 s. 553]]</td></tr></tbody></table></div>
<p>A worthwhile test identifies a preventable increase in risk that would otherwise go undetected. [[K7 s. 543]] In the group in whom no abnormality is found, or in whom it is found and corrected, the risk is expected to be lower. [[K7 s. 552]] Therefore a value outside the reference range does not by itself show that the test benefits the patient; what matters is whether the result distinguishes a preventable perioperative risk. [[K7 s. 552]] Few false positives and few false negatives are both desirable. [[K7 s. 552]]</p>
<p>The prevalence of a disease or abnormal result varies with the population in which the test is applied. [[K7 s. 553]] A sensitive and specific test is used most efficiently when the disorder sought is common enough to justify the cost and inconvenience of the procedure. [[K7 s. 553]]</p>
<h3>Where does a wrong result go?</h3>
<p>Find the person who tests positive but does not have the disease in the table. [[K7 s. 553]] This person falls among those without the disease in the specificity calculation, and among those with a positive result in the positive predictive value calculation. [[K7 s. 553]] They contribute to the denominator in both calculations. [[K7 s. 553]]</p>
<p>Now follow the person who has the disease but tests negative. [[K7 s. 553]] In the sensitivity calculation this person is among those with the disease, and in the negative predictive value among those with a negative result. [[K7 s. 553]] So read the question first as "Do I know the disease status, or the test result?" [[K7 s. 553]]</p>
<p>When defending a test request, explain which risk could be reduced if the result is abnormal, and which risk would remain unknown if the investigation is not done. [[K7 s. 543]] For example, in an operation where blood loss is expected, finding anaemia with a baseline measurement changes a decision if there is time for treatment before surgery. [[K7 s. 553]]</p>
<h3>Before requesting a test</h3>
<ul><li><b>Healthy patient without complaints.</b> Routine laboratory testing is not recommended, because routine tests rarely change management, and a trivial deviation may lead to further investigations, delay and expense. [[K7 s. 552]] Some physicians request blood tests, an electrocardiogram and a chest radiograph for everyone in the hope of reducing legal liability, but there is no evidence of benefit. [[K7 s. 552]]</li>
<li><b>Expected blood loss.</b> Knowing the baseline haemoglobin or haematocrit before a procedure in which major blood loss and transfusion are expected is useful. [[K7 s. 553]] The measurement is especially valuable if there is time before surgery to correct the anaemia, for example with iron supplementation. [[K7 s. 553]]</li>
<li><b>Possibility of pregnancy.</b> Routine pregnancy testing in women of childbearing age is controversial; it is performed in many centres and requires the patient's permission. [[K7 s. 553]] Whether the test is usual practice in this centre and whether the patient has consented to it are different questions. [[K7 s. 553]] The test detects chorionic gonadotropin in urine or serum. [[K7 s. 553]]</li>
<li><b>Other screening.</b> Routine HIV testing and routine coagulation tests are not indicated. [[K7 s. 553]] Urinalysis is not cost-effective in a healthy patient without complaints, but the book reports that preoperative urinalysis is a legal requirement in at least one US jurisdiction. [[K7 s. 553]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01a-p1"><h2>Part I · Multiple true–false</h2><p>Answer each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="kl01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl01a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Case · Elective hip arthroplasty</h3><p>A 60-year-old patient awaiting total hip arthroplasty is found to have unstable angina due to left main coronary artery disease. [[K7 s. 544]] How do you discuss the order of the operations, and how do you complete the interview?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I find out the current medications, allergies and responses to previous anaesthetics, and focus the examination according to the history. [[K7 s. 544]]</li>
<li>I determine the indication for further cardiac assessment according to the patient's clinical condition. [[K7 s. 547–548]]</li>
<li>I weigh the cost of delaying the elective procedure; in this example, performing coronary bypass first may improve survival. [[K7 s. 544]]</li>
<li>I combine the airway, technique, drug, monitoring and postoperative care requirements in the anaesthetic plan. [[K7 s. 545]]</li>
<li>I explain the anaesthetic risk and the care plan, support the patient and obtain consent. [[K7 s. 545–546]] The physician who will perform the procedure discusses the benefits and risks of the surgical options. [[K7 s. 545]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Starting from elective hip surgery, show with arrows the cardiac finding and the decision that changes the order of procedures. [[K7 s. 544]]</div>
<div class="note plain"><b>Follow-up questions.</b> How would the clinical impact of a delay differ for a patient awaiting resection of pancreatic cancer? [[K7 s. 547]] How does expected blood loss affect your choice of baseline test? [[K7 s. 553]] Which examination findings affect mask fit, and which affect direct laryngoscopy? [[K7 s. 552]]</div></section>
<section class="wrap blk ders-sec" id="kl01a-ozet"><h2>Summary</h2><ul class="ozet">
<li>First assess whether the patient will benefit from preoperative treatment and the expected benefit of the procedure. [[K7 s. 544]]</li>
<li>The ASA class gives information about relative risk; an emergency procedure is shown by adding E to the class. [[K7 s. 546–547]]</li>
<li>For the risk of respiratory complications, plan for smoking cessation before surgery and lung expansion techniques after surgery. [[K7 s. 548]]</li>
<li>Stopping an anticoagulant, bridging and the timing of a neuraxial procedure require different decisions. [[K7 s. 549–550]]</li>
<li>Assess the risk of aspiration together with the last meal, pregnancy and the pattern of reflux symptoms. [[K7 s. 550–551]]</li>
<li>Examine the airway before every anaesthetic, and base the choice of tests on the history, examination and procedure. [[K7 s. 552–553]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik">← Contents</a><a href="#/dersler/klinik/01b">Next: Premedication, perioperative documentation and case discussion →</a></nav></section>`
  };

  function soru(no,kok,kaynak,veriler) {
    return {no,kok,kaynak,kagit:'Paper B · Clinical anaesthesia',onermeler:veriler.map(([t,d,n])=>({t,d,n}))};
  }
  VERI.sorular['kl01a-1'] = soru(1,'Preoperative interview and ASA class','[[K7 s. 544–547]]',[
    ['Discussing the benefits and risks of surgical options is the anaesthetist\'s responsibility.',false,'The surgeon or the physician performing the procedure discusses the procedural options. [[K7 s. 545]]'],
    ['An up-to-date list of recently used medications is part of the assessment.',true,'The medication list, allergies and responses to previous anaesthesia are recorded together. [[K7 s. 544]]'],
    ['ASA 3 describes severe systemic disease that limits function to some extent.',true,'A patient with severe systemic disease and some functional limitation is in ASA class III. [[K7 s. 546]]'],
    ['ASA 5 describes a brain-dead organ donor.',false,'A brain-dead patient whose organs will be retrieved for donation is ASA 6. [[K7 s. 546]]'],
    ['The E suffix in the ASA class indicates an elective procedure.',false,'The E suffix denotes an emergency procedure. [[K7 s. 547]]']
  ]);
  VERI.sorular['kl01a-2'] = soru(2,'Organ systems and perioperative risk','[[K7 s. 547–551]]',[
    ['The decision to operate electively does not by itself change the indication for investigating coronary disease.',true,'The indication is the same as for other patients in a similar clinical situation. [[K7 s. 547–548]]'],
    ['Surgery lasting longer than four hours is associated with postoperative respiratory complications.',true,'A surgical duration of more than four hours is among the risk factors listed in the book. [[K7 s. 548]]'],
    ['HbA1c reflects only the blood glucose level on the morning of surgery.',false,'HbA1c is used to assess the adequacy of long-term glucose control. [[K7 s. 549]]'],
    ['Abruptly stopping dual antiplatelet therapy soon after a coronary stent increases the risk of infarction.',true,'Stopping treatment suddenly in the period soon after a stent raises the risk of acute myocardial infarction. [[K7 s. 550]]'],
    ['The authors treat a patient with reflux symptoms several times a week as having an increased aspiration risk.',true,'With recurring symptoms, the authors choose the drug and airway technique according to the increased risk. [[K7 s. 551]]']
  ]);
  VERI.sorular['kl01a-3'] = soru(3,'Examination and test interpretation','[[K7 s. 551–553]]',[
    ['In an edentulous patient, the anaesthetic mask fits the face more easily.',false,'Edentulousness suggests that mask fit may be inadequate. [[K7 s. 552]]'],
    ['A focused neurological examination before regional anaesthesia documents baseline deficits.',true,'The examination serves to record a deficit that existed before the procedure. [[K7 s. 551–552]]'],
    ['In the calculation of sensitivity, the denominator is all positive tests.',false,'The denominator of sensitivity is everyone who actually has the disease. [[K7 s. 553]]'],
    ['A test with high specificity has a low false-positive rate.',true,'With high specificity, people without the disease rarely get a positive result. [[K7 s. 552]]'],
    ['The patient\'s permission is required for preoperative pregnancy testing.',true,'Routine practice in many centres does not remove the need to obtain the patient\'s permission. [[K7 s. 553]]']
  ]);
})();
