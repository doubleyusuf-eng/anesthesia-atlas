VERI.sorular = VERI.sorular || {};
VERI.sorular['ag03b-1'] = {
  no: 1, kok: 'Epidural infusion and safety', kagit: 'Paper B · Pain', kaynak: '[[K8 C2 s. 1065–1067]]',
  onermeler: [
    { t: 'Assessment of persistent motor block should be delayed for two hours.', d: false, n: 'Although most blocks resolve in about two hours, persistent or increasing block is investigated immediately. [[K8 C2 s. 1066]]' },
    { t: 'For thoracotomy, T4–8 is the recommended range of catheter levels.', d: true, n: 'Table 81.5 matches thoracic procedures to this range. [[K8 C2 s. 1065]]' },
    { t: 'In the general PCEA example containing epidural ropivacaine 0.2% and fentanyl 5 µg/mL, the lockout is 20 min.', d: true, n: 'In this row the basal rate is 5 mL/h and the lockout time is 20 min. [[K8 C2 s. 1067]]' },
    { t: 'The main cause of neuraxial opioid pruritus is peripheral histamine release.', d: false, n: 'Central mechanisms are emphasised, and peripheral histamine release is not held responsible. [[K8 C2 s. 1066]]' },
    { t: 'A naloxone infusion may be needed after a neuraxial opioid.', d: true, n: 'The clinical effect of naloxone may be shorter than the respiratory depression. [[K8 C2 s. 1067]]' }
  ]
};
VERI.sorular['ag03b-2'] = {
  no: 2, kok: 'Opioid tolerance and conversion', kagit: 'Paper B · Pain', kaynak: '[[K8 C2 s. 1071–1073]]',
  onermeler: [
    { t: 'Regular use of oral morphine 60 mg/day for one week meets the tolerance criterion given in the book.', d: true, n: 'This amount is the lower limit reported for oral morphine. [[K8 C2 s. 1071]]' },
    { t: 'Physical dependence alone proves compulsive use.', d: false, n: 'Withdrawal with abrupt discontinuation is a pharmacological property. [[K8 C2 s. 1071]]' },
    { t: 'In Table 81.7, parenteral hydromorphone 7.5 mg corresponds to oral morphine 30 mg.', d: false, n: 'For hydromorphone the values are 7.5 mg oral and 1.5 mg parenteral. [[K8 C2 s. 1072]]' },
    { t: 'Incomplete cross-tolerance may produce a stronger response than expected to a new opioid.', d: true, n: 'Because the conversion is approximate, individual titration is required. [[K8 C2 s. 1073]]' },
    { t: 'A high-rate basal IV opioid infusion is stopped abruptly when the first oral dose of a sustained-release opioid is given.', d: false, n: 'Allowing for the slow onset of action, the infusion is tapered gradually. [[K8 C2 s. 1073]]' }
  ]
};
VERI.sorular['ag03b-3'] = {
  no: 3, kok: 'Special groups and scope of service', kagit: 'Paper B · Pain', kaynak: '[[K8 C2 s. 1074–1076]]',
  onermeler: [
    { t: 'Supplemental oxygen rules out desaturation in a morbidly obese patient.', d: false, n: 'Desaturation may occur despite support, even without OSA. [[K8 C2 s. 1075]]' },
    { t: 'Evidence on adding a basal infusion to systemic PCA in OSA is limited.', d: true, n: 'Expert opinions differ on the outcomes of avoiding a basal infusion. [[K8 C2 s. 1075]]' },
    { t: 'In children, moderate pain is a level at which both oral and regional treatment can be considered.', d: true, n: 'Both routes are suitable for moderate pain. [[K8 C2 s. 1074]]' },
    { t: 'Acute pain due to pancreatitis may fall within the scope of the APS.', d: true, n: 'The APS also deals with acute pain unrelated to surgery. [[K8 C2 s. 1075]]' },
    { t: 'The bedside assessment chart is among the APS documents.', d: true, n: 'Box 81.2 includes this chart together with daily notes and protocol-based orders. [[K8 C2 s. 1076]]' }
  ]
};

SAYFALAR['dersler/agri/03b'] = {
  grup: 'dersler',
  eyebrow: 'Pain · Chapter 3 · Lesson 03b · Miller supplement',
  baslik: 'Continuous epidural/PCEA regimens, equianalgesic conversion in opioid tolerance, OSA safety and the Acute Pain Service (APS)',
  lede: 'How do you reduce pain on movement and meet the basal opioid requirement? How do respiratory risk and the discharge plan change these decisions?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="ag03b-vas"><span>01</span>Epidural analgesia</button>
<button type="button" data-scroll="ag03b-seviye"><span>02</span>Incision and catheter</button>
<button type="button" data-scroll="ag03b-akciger"><span>03</span>Organ functions</button>
<button type="button" data-scroll="ag03b-yan"><span>04</span>Side effects</button>
<button type="button" data-scroll="ag03b-solunum"><span>05</span>Respiratory monitoring</button>
<button type="button" data-scroll="ag03b-pompa"><span>06</span>PCEA device</button>
<button type="button" data-scroll="ag03b-rejim"><span>07</span>PCEA regimens</button>
<button type="button" data-scroll="ag03b-kateter"><span>08</span>Catheter safety</button>
<button type="button" data-scroll="ag03b-alternatif"><span>09</span>Other methods</button>
<button type="button" data-scroll="ag03b-tolerans"><span>10</span>Recognising tolerance</button>
<button type="button" data-scroll="ag03b-donusum"><span>11</span>Equianalgesia</button>
<button type="button" data-scroll="ag03b-gecis"><span>12</span>Switch to oral treatment</button>
<button type="button" data-scroll="ag03b-cocuk"><span>13</span>Analgesia in children</button>
<button type="button" data-scroll="ag03b-osa"><span>14</span>OSA and sleep</button>
<button type="button" data-scroll="ag03b-aps"><span>15</span>Acute Pain Service</button>
<button type="button" data-scroll="ag03b-p1"><span>16</span>Part I</button>
<button type="button" data-scroll="ag03b-p2"><span>17</span>Part II</button>
<button type="button" data-scroll="ag03b-ozet"><span>18</span>Summary</button>
</nav>
<section class="wrap blk ders-sec" id="ag03b-vas">
<h2>How does the pain score change from day to day?</h2>
<p class="intro">The outcome of continuous epidural analgesia depends on the drug, dose, catheter level, timing of initiation and duration of treatment. [[K8 C2 s. 1064]]</p>
<div class="viz"><div class="viz-head"><h3>Pain and number of observations from the day of surgery to the fourth day</h3></div><div data-viz="ag03b_vas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The VAS means were read approximately from Figure 81.2. The columns show the daily numbers of observations on the same scale. The routes of administration are schematic. [[K8 C2 s. 1064]]</p></div>
<p>An epidural catheter can relieve acute postoperative pain safely and effectively. [[K8 C2 s. 1064]] Patients given an epidural during surgery in addition to general anaesthesia may have less pain and recover faster than those given only general anaesthesia followed by systemic opioids. [[K8 C2 s. 1064]]</p>
<p>In the chart, read the visual analogue scale (VAS) mean for each day together with the number of observations contributing to that mean. [[K8 C2 s. 1064]] Open circles represent parenteral opioids and filled circles represent epidural analgesia. [[K8 C2 s. 1064]] The difference between the group means is more marked in the first days. [[K8 C2 s. 1064]]</p>
<h3>Choice of drug in continuous epidural infusion</h3>
<ul>
<li><b>Local anaesthetic alone.</b> The effect may be at the spinal nerve roots, the dorsal root ganglion or the spinal cord. [[K8 C2 s. 1064]] It avoids opioid side effects, but the sensory block may regress and analgesia may be inadequate. [[K8 C2 s. 1064]] Motor block and hypotension also limit its use alone. [[K8 C2 s. 1065]]</li>
<li><b>Opioid alone.</b> It generally does not cause motor block or hypotension from sympathetic block. [[K8 C2 s. 1065]] How much of the effect of continuous lipophilic fentanyl and sufentanil infusion is spinal and how much systemic is uncertain. [[K8 C2 s. 1065]] Some data suggest a benefit over the IV route, but their superiority when given epidurally alone has not been established. [[K8 C2 s. 1065]]</li>
<li><b>Hydrophilic opioid.</b> The effect of continuous epidural morphine and hydromorphone is mainly spinal. [[K8 C2 s. 1065]] They may be useful if the catheter does not match the incision or if the local anaesthetic causes hypotension or motor block. [[K8 C2 s. 1065]] Continuous morphine may give better analgesia with fewer side effects than intermittent epidural boluses. [[K8 C2 s. 1065]] Continuous hydrophilic opioid can also be more effective than systemic opioid given on demand. [[K8 C2 s. 1065]]</li>
<li><b>Combination.</b> When an opioid is added to a local anaesthetic, pain on movement is better controlled than with either agent alone and the sensory block regresses less. [[K8 C2 s. 1065]] The local anaesthetic requirement may fall, but the nature of the interaction and its contribution to the frequency of side effects are uncertain. [[K8 C2 s. 1065]] This infusion may also be superior to IV patient-controlled opioid analgesia. [[K8 C2 s. 1065]]</li>
</ul>
<p>Bupivacaine and ropivacaine are preferred because they give sensory block while largely preserving motor function. [[K8 C2 s. 1065]] Postoperative concentrations are lower than those used for surgical anaesthesia. [[K8 C2 s. 1065]] Lipophilic opioids are often chosen for rapid titration, but hydrophilic opioids can also be effective in combination. [[K8 C2 s. 1065]] The best dose for the surgery and catheter level, and the comparative efficacy with patient-controlled administration, have not yet been established. [[K8 C2 s. 1065]]</p>
<h3>Benefits and drawbacks of adjuvants</h3>
<p>Clonidine and adrenaline (epinephrine) are among the most studied additives, but no adjuvant has gained wide acceptance. [[K8 C2 s. 1065]] Epidural clonidine is generally used at <b>5–20 µg/h</b>. [[K8 C2 s. 1065]] It acts through α₂ receptors on primary afferents and interneurons in the dorsal horn and through the descending noradrenergic pathway. [[K8 C2 s. 1065]] Sedation, dose-dependent hypotension and bradycardia limit its use. [[K8 C2 s. 1065]]</p>
<p>NMDA antagonists such as ketamine could in theory reduce central sensitisation and enhance the epidural opioid effect. [[K8 C2 s. 1065]] More data are needed on the efficacy and safety of epidural administration. [[K8 C2 s. 1065]] <a href="#/dersler/agri/03a">Spread of neuraxial opioids in the cerebrospinal fluid and IV PCA</a></p>
</section>

<section class="wrap blk ders-sec" id="ag03b-seviye">
<h2>Which dermatomes should the catheter target?</h2>
<p class="intro">A catheter that matches the incision can give better analgesia with less drug and can reduce limb motor block and urinary retention. [[K8 C2 s. 1065]] [[K8 C2 s. 1066]]</p>
<div class="viz"><div class="viz-head"><h3>Select the surgical area and find the recommended level</h3></div><div data-viz="ag03b_seviye"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The spine and catheter are schematic. The highlighted range shows the recommended levels. [[K8 C2 s. 1065]]</p></div>
<table class="tbl"><thead><tr><th>Incision and level</th><th>Example procedures</th></tr></thead><tbody>
<tr><th scope="row">Thorax · T4–8</th><td>Lung resection, radical mastectomy, thoracotomy and thymectomy. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Upper abdomen · T6–8</th><td>Cholecystectomy, oesophagectomy, gastrectomy, liver resection and Whipple procedure. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Mid abdomen · T7–11</th><td>Cystoprostatectomy and nephrectomy. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Lower abdomen · T8–11</th><td>Abdominal aortic aneurysm repair, colectomy, radical prostatectomy and total abdominal hysterectomy. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Lower limb · L1–4</th><td>Femoropopliteal bypass, total hip or knee replacement. [[K8 C2 s. 1065]]</td></tr>
</tbody></table>
<p>If a low lumbar catheter is chosen for thoracotomy, pain may persist and the catheter may be removed early. [[K8 C2 s. 1065]] Leg motor block is more frequent with lumbar placement. [[K8 C2 s. 1066]] A high thoracic epidural preserves lower limb sympathetic activity and may reduce urinary retention and the need for a routine urinary catheter. [[K8 C2 s. 1066]] There is no documented increase in neurological complications with thoracic compared with lumbar placement. [[K8 C2 s. 1066]]</p>
<p>In chest and abdominal surgery, the reduction in morbidity is associated with thoracic placement that matches the incision. [[K8 C2 s. 1066]] With a matching catheter, pruritus, nausea, vomiting and hypotension may decrease, bowel function may return earlier and myocardial infarction may be less frequent. [[K8 C2 s. 1068]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-akciger">
<h2>Which outcomes can a thoracic epidural change?</h2>
<p class="intro">In chest and abdominal surgery, local anaesthetic-based epidural analgesia can reduce pulmonary complications. [[K8 C2 s. 1068]]</p>
<div class="viz"><div class="viz-head"><h3>Incisional pain, diaphragm and deep breathing</h3></div><div data-viz="ag03b_akciger"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Breath depth, bronchial flow and diaphragm movement are schematic. [[K8 C2 s. 1068]]</p></div>
<p>A patient whose pain increases on deep inspiration may limit the depth of breaths. [[K8 C2 s. 1068]] With pain control, deep breathing and coughing become easier, and the spinal reflex that restricts diaphragm movement may also ease. [[K8 C2 s. 1068]] These two mechanisms explain how a thoracic epidural may preserve lung function. [[K8 C2 s. 1068]]</p>
<h3>Matching the technique to the outcome</h3>
<p>The physiological response to surgery is suppressed most by local anaesthetic-based epidurals. [[K8 C2 s. 1068]] In an analysis of 141 randomised trials including a total of 9,559 people, overall mortality was found to be about 30% lower with perioperative neuraxial anaesthesia and analgesia. [[K8 C2 s. 1068]] The comparison was with general anaesthesia and systemic opioids, and the difference was seen mainly in orthopaedic patients. [[K8 C2 s. 1068]]</p>
<ul>
<li><b>Bowel.</b> A thoracic epidural can reduce sympathetic outflow, opioid consumption and the spinal reflexes that suppress motility. [[K8 C2 s. 1068]] It may increase motility without increasing the risk of anastomotic leakage. [[K8 C2 s. 1068]] In abdominal surgery, bowel function returns earlier with epidural local anaesthetic than with epidural opioid, and discharge criteria may be reached earlier. [[K8 C2 s. 1068]]</li>
<li><b>Lung.</b> An analysis of 48 randomised trials in total and one large study report a reduction in infection and pulmonary complications with thoracic local anaesthetic. [[K8 C2 s. 1068]] Pulmonary complications were not significantly reduced in those given epidural opioid, intercostal block, wound infiltration or intrapleural analgesia. [[K8 C2 s. 1068]] A later meta-analysis also supported the pulmonary benefit of a thoracic epidural. [[K8 C2 s. 1068]]</li>
<li><b>Heart.</b> Segmental thoracic block may reduce infarction by reducing the stress response and hypercoagulability and redistributing coronary flow. [[K8 C2 s. 1068]] In experiments, sympathetic vasoconstriction decreased, perfusion of the at-risk area improved, and ischaemia was less severe or the infarct was smaller. [[K8 C2 s. 1068]] In cardiac surgery, fewer supraventricular arrhythmias and respiratory complications have been reported. [[K8 C2 s. 1068]]</li>
<li><b>Limit of the evidence.</b> The independent benefit of a postoperative epidural is unclear for deep vein thrombosis, pulmonary embolism and vascular graft failure, which are reduced by intraoperative regional anaesthesia. [[K8 C2 s. 1068]] Effects on cognition and immunity are also uncertain. [[K8 C2 s. 1068]] The analgesic advantage is more consistent; satisfaction and health-related quality of life may improve but are difficult to measure. [[K8 C2 s. 1068]]</li>
</ul>
<p>Possible explanations are less immunosuppression and reduced use of inhalational agents and opioids with regional techniques, better tissue oxygenation with sympathectomy, and the effect of local anaesthetics on tumour cells. [[K8 C2 s. 1068]] Because of the many variables, the effect on cancer recurrence is uncertain. [[K8 C2 s. 1069]] In hip or knee replacement, a neuraxial technique may reduce surgical site infection compared with general anaesthesia. [[K8 C2 s. 1069]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-yan">
<h2>The first distinction in hypotension, motor block and pruritus</h2>
<p class="intro">In hypotension, volume loss, bleeding and low cardiac output are investigated; when breathing is impaired, cerebrovascular events, pulmonary oedema and sepsis are also investigated. [[K8 C2 s. 1066]]</p>
<div class="viz"><div class="viz-head"><h3>Frequency in the review and 95% confidence interval</h3></div><div data-viz="ag03b_yan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The point shows the mean and the ends show the 95% confidence interval. The device and sections are schematic. [[K8 C2 s. 1066]]</p></div>
<p>The analgesia regimen, neurological monitoring, treatment of side effects and the critical findings for which the physician should be notified should be included in written orders and nursing protocols. [[K8 C2 s. 1066]]</p>
<ul>
<li><b>Hypotension.</b> The local anaesthetic blocks sympathetic fibres. [[K8 C2 s. 1066]] In the review the mean frequency is 5.6% (95% confidence interval 3.0–10.2%). [[K8 C2 s. 1066]] In non-critical cases the cause is treated, and the infusion rate or concentration may be reduced. [[K8 C2 s. 1066]] Because neuraxial opioids have little effect on blood pressure, an opioid-only infusion may be considered. [[K8 C2 s. 1066]]</li>
<li><b>Motor block.</b> It occurs in the legs in about 2–3% and can lead to heel pressure sores. [[K8 C2 s. 1066]] In a meta-analysis of patient-controlled epidural analgesia (PCEA) the mean was 3.2%. [[K8 C2 s. 1066]] Low concentration and placement matching the incision can reduce the risk. [[K8 C2 s. 1066]] When the infusion is stopped, most blocks resolve in about 2 hours. [[K8 C2 s. 1066]] <b>Persistent or increasing block is assessed immediately.</b> [[K8 C2 s. 1066]] Spinal haematoma, abscess and migration of the catheter into the intrathecal space are considered. [[K8 C2 s. 1066]]</li>
</ul>
<h3>Nausea and vomiting</h3>
<p>The frequency may reach 50% with a single neuraxial opioid dose and a cumulative 80% with continuous infusion. [[K8 C2 s. 1066]] Overall, vomiting is similar in the epidural and systemic opioid groups and is more frequent in women irrespective of the method. [[K8 C2 s. 1066]] A dose effect is possible, but in one meta-analysis the risk did not increase when intrathecal morphine &gt;0.3 mg was compared with &lt;0.3 mg. [[K8 C2 s. 1066]]</p>
<p>The opioid reaching the area postrema in the medulla via the cerebrospinal fluid may play a role. [[K8 C2 s. 1066]] Less nausea and vomiting have been reported with epidural fentanyl, alone or with a local anaesthetic, than with morphine. [[K8 C2 s. 1066]] Naloxone, droperidol, metoclopramide, dexamethasone, ondansetron and transdermal hyoscine (scopolamine) have been used in treatment. [[K8 C2 s. 1066]]</p>
<h3>Pruritus and the bladder</h3>
<p>Pruritus occurs in about 60% of patients with epidural or intrathecal opioid and 15–18% with epidural local anaesthetic or systemic opioid. [[K8 C2 s. 1066]] In the review evaluating different regimens together, 16.1% (12.8–20%) was found for epidural analgesia and 13.8% (10.7–17.5%) for IV opioid PCA. [[K8 C2 s. 1066]]</p>
<p>Peripheral histamine release does not explain pruritus. [[K8 C2 s. 1066]] With cranial spread, a centre in the medulla, the trigeminal nucleus or opioid receptors in nerve roots may be stimulated. [[K8 C2 s. 1066]] The dose relationship is unclear. [[K8 C2 s. 1066]] IV naloxone, naltrexone, nalbuphine and droperidol appear effective, and serotonin receptor antagonists may be useful in prevention. [[K8 C2 s. 1066]] Epidural morphine after childbirth is associated with reactivation of herpes labialis. [[K8 C2 s. 1066]]</p>
<p>Detrusor contraction is weakened through spinal opioid receptors. [[K8 C2 s. 1067]] Retention is more frequent than by the systemic route and does not appear to depend on the opioid dose. [[K8 C2 s. 1067]] Although 23% has been reported, particularly with epidurals, a routine urinary catheter in major surgery may hide the true frequency. [[K8 C2 s. 1067]] Low-dose naloxone can relieve retention but may also reverse analgesia. [[K8 C2 s. 1067]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-solunum">
<h2>Why is the respiratory rate not enough?</h2>
<p class="intro">After a neuraxial opioid, the respiratory rate alone does not reliably show the patient's condition or impending respiratory depression. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Early effect and delayed risk window</h3></div><div data-viz="ag03b_solunum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The spread and respiratory traces are schematic. The horizontal axis does not show elapsed time to scale. [[K8 C2 s. 1067]]</p></div>
<p>With neuraxial opioids at suitable doses, respiratory depression is not more frequent than with the systemic route. [[K8 C2 s. 1066]] The typical frequency, which varies with dose, is 0.1–0.9%. [[K8 C2 s. 1066]] Defined by slow breathing alone, it is expected to be below 1%. [[K8 C2 s. 1067]] Studies also use oxygen saturation, partial pressure of carbon dioxide and the need for a drug to stimulate or restore breathing as criteria. [[K8 C2 s. 1067]]</p>
<ul>
<li><b>Early.</b> Lipophilic opioids can cause severe respiratory depression early on, but their delayed effects are less pronounced than those of hydrophilic opioids. [[K8 C2 s. 1067]]</li>
<li><b>Delayed.</b> It is associated with cranial spread of a hydrophilic opioid and mostly occurs within 12 hours after a morphine injection. [[K8 C2 s. 1067]]</li>
<li><b>Factors that raise the risk.</b> High dose, advanced age, concurrent systemic opioid or sedative, long or extensive surgery, and comorbidities such as obstructive sleep apnoea (OSA) are important. [[K8 C2 s. 1067]]</li>
<li><b>Intervention.</b> The book describes naloxone in increments of 0.1–0.4 mg together with airway management when needed. [[K8 C2 s. 1067]] Because its effect is shorter than that of the neuraxial opioid, a continuous infusion of 0.5–5 µg/kg/h may be needed. [[K8 C2 s. 1067]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-pompa">
<h2>How are patient-controlled doses added to the basal infusion?</h2>
<p class="intro">Compared with a fixed-rate continuous epidural infusion, PCEA can tailor dosing to individual needs, reduce drug consumption and increase satisfaction. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Pump, solution and patient control</h3></div><div data-viz="ag03b_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>PCEA can give better pain control than IV patient-controlled analgesia (PCA). [[K8 C2 s. 1067]] In PCEA a basal infusion is used more often than in IV PCA, and it can give better analgesia than the demand dose alone. [[K8 C2 s. 1067]]</p>
<p>In two observational series in routine surgical wards, each including more than 1,000 patients, analgesia was adequate in more than 90% of patients. [[K8 C2 s. 1067]] The median pain score out of ten was 1 at rest and 4 during activity. [[K8 C2 s. 1067]] The rates below were similar to those reported with continuous epidural infusion. [[K8 C2 s. 1067]]</p>
<table class="tbl"><thead><tr><th>During PCEA</th><th>Frequency reported in the two series</th></tr></thead><tbody>
<tr><th scope="row">Pruritus</th><td>1.8–16.7% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Nausea</th><td>3.8–14.8% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Sedation</th><td>13.2% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Hypotension</th><td>4.3–6.8% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Motor block</th><td>0.1–2% [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Respiratory depression</th><td>0.2–0.3% [[K8 C2 s. 1067]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec" id="ag03b-rejim">
<h2>Solution, basal rate, demand and lockout</h2>
<p class="intro">The optimal PCEA settings have not been established. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>How has the same mixture been used in different operations?</h3></div><div data-viz="ag03b_rejim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The pump and flow are schematic. The shading shows the range in which more than one lockout time is possible in the table. [[K8 C2 s. 1067]]</p></div>
<p>To limit motor block and respiratory depression, a low-concentration local anaesthetic is used together with an opioid. [[K8 C2 s. 1067]] Rapid-onset, shorter-acting lipophilic opioids are often chosen. [[K8 C2 s. 1068]] Dilute bupivacaine or ropivacaine can give strong analgesia without marked motor block. [[K8 C2 s. 1068]]</p>
<p>In the table, <b>B</b> is bupivacaine, <b>R</b> is ropivacaine, <b>F</b> is fentanyl and <b>S</b> is sufentanil. [[K8 C2 s. 1067]] Opioid concentrations are read as µg/mL, basal rate as mL/h and lockout time as min. [[K8 C2 s. 1067]] In the printed table no unit is given in the demand-dose column. [[K8 C2 s. 1067]]</p>
<table class="tbl"><thead><tr><th>Area and solution</th><th>Basal / demand / lockout</th></tr></thead><tbody>
<tr><th scope="row">General · B 0.05% + F 4</th><td>4 / 2 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">General · B 0.0625% + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">General · B 0.1% + F 5</th><td>6 / 2 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">General · R 0.2% + F 5</th><td>5 / 2 / 20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Thorax · B 0.0625% + F 5 †</th><td>3–4 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Abdomen · B 0.0625% + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Abdomen · B 0.125% + S 0.5</th><td>3–5 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Abdomen · R 0.1–0.2% + F 2</th><td>3–5 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Lower limb · B 0.0625–0.125% + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
</tbody></table>
<div class="note plain"><b>Atlas note.</b> The translated table omits the unit for the demand dose. In PCEA, the demand dose is programmed as a volume of the mixture in mL.</div>
<h3>Two different programmes with the same solution</h3>
<p>Compare the thorax and abdomen examples containing bupivacaine 0.0625% and fentanyl 5 µg/mL. [[K8 C2 s. 1067]] The basal rate is given as 3–4 mL/h for the thorax and 4–6 mL/h for the abdomen. [[K8 C2 s. 1067]] The demand doses are 2–3 and 3–4 respectively, while the lockout range is 10–20 min in both rows. [[K8 C2 s. 1067]]</p>
<p>In the general regimens, the lockout in the ropivacaine 0.2% and fentanyl 5 µg/mL row is shown as a single value, 20 min. [[K8 C2 s. 1067]] When you set the elapsed time in the figure to 10 min, the lockout in this row is still in force, whereas in the other examples the response depends on the selected lockout time. [[K8 C2 s. 1067]]</p>
<p>† The marked examples are regimens commonly used at Johns Hopkins Hospital. [[K8 C2 s. 1067]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-kateter">
<h2>If the catheter is not working or the block changes</h2>
<p class="intro">A non-functioning catheter, early termination and migration of the catheter to another space are different problems. [[K8 C2 s. 1069]]</p>
<div class="viz"><div class="viz-head"><h3>Catheter surface, colonisation and infection</h3></div><div data-viz="ag03b_kateter"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The sections and enlargements are schematic. The percentages refer to infusions shorter than four days. [[K8 C2 s. 1069]]</p></div>
<p>In one review, neurological complications are below 4 in 10,000 (0.04%) after central neuraxial block, and neuropathy is below 3 in 100 (3%) after peripheral block. [[K8 C2 s. 1069]] With both methods, permanent neurological damage is rare. [[K8 C2 s. 1069]]</p>
<h3>Anticoagulation and haematoma</h3>
<p>After low molecular weight heparin came into use in North America in 1993, reports of spinal haematoma increased. [[K8 C2 s. 1069]] Observational and retrospective studies do not demonstrate absolute safety. [[K8 C2 s. 1069]] Because haematoma is rare, the evidence is limited, and the obstetric risk may differ from that in surgical patients. [[K8 C2 s. 1069]]</p>
<ul>
<li>In the ASRA recommendations, the timing of needle or catheter placement and catheter removal is determined by the pharmacokinetics of each drug. [[K8 C2 s. 1069]] For details by drug, see <a href="#/dersler/klinik/22b">neuraxial block and anticoagulant guidelines</a>.</li>
<li>Using multiple anticoagulants together may increase the risk of bleeding. [[K8 C2 s. 1069]] The analgesia regimen should allow frequent neurological examination. [[K8 C2 s. 1069]] In some cases monitoring continues for 24 hours after the catheter is removed. [[K8 C2 s. 1069]]</li>
<li>There are also observational series in which the catheter was removed outside guideline limits, but these do not define a safe time interval. [[K8 C2 s. 1069]]</li>
</ul>
<h3>How is a catheter culture interpreted?</h3>
<p>Infection may be of internal or external origin. [[K8 C2 s. 1069]] Epidural-related infection is about 1 in 1,000, and serious infections such as meningitis and spinal abscess are fewer than 1 in 10,000. [[K8 C2 s. 1069]] In series reporting a higher abscess rate, prolonged catheterisation, immunosuppression, malignancy or trauma stand out. [[K8 C2 s. 1069]] In general surgery, use for about 2–4 days is generally not associated with abscess. [[K8 C2 s. 1069]]</p>
<p>In infusions shorter than four days, superficial inflammation or cellulitis may be 4–14% and catheter colonisation 20–35%. [[K8 C2 s. 1069]] Culture positivity increases as the duration lengthens, but colonisation is a poor predictor of epidural space infection. [[K8 C2 s. 1069]] The American Society of Anesthesiologists (ASA) has published recommendations for the prevention, diagnosis and management of neuraxial infection. [[K8 C2 s. 1069]]</p>
<h3>The measure of success</h3>
<p>When a non-working catheter and early termination for any reason are counted together, failure is about 6–25%, and 10–20% in many centres. [[K8 C2 s. 1069]] The mean for early termination alone is 5.7% (95% confidence interval 4.0–7.4%). [[K8 C2 s. 1069]] If adequate analgesia, mobilisation and rehabilitation while the catheter remains in place are also required for success, the centre can determine the true rate through its own audit. [[K8 C2 s. 1069]]</p>
<ul>
<li>The catheter may lose its effectiveness by slipping into the intrathecal, intravascular or subcutaneous space. [[K8 C2 s. 1069]] The first two forms of migration are less frequent than catheter failure overall. [[K8 C2 s. 1069]]</li>
<li>Aspiration before a bolus, a test dose containing adrenaline and administration of the local anaesthetic in divided doses may help prevent a high or total spinal block, seizures and neurotoxicity. [[K8 C2 s. 1069]]</li>
<li>Whether an epidural with local anaesthetic masks lower limb compartment syndrome for a long time is uncertain. [[K8 C2 s. 1069]] Delayed diagnosis has also been reported with systemic opioids. [[K8 C2 s. 1069]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-alternatif">
<h2>What can be expected from options other than the epidural?</h2>
<p class="intro">Single-injection or continuous peripheral analgesia can give better regional pain control than systemic opioid. [[K8 C2 s. 1069]]</p>
<div class="viz"><div class="viz-head"><h3>Compare the durations of effect reported in studies</h3></div><div data-viz="ag03b_alternatif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The sections are schematic. The durations refer to different studies and outcomes. [[K8 C2 s. 1070–1071]]</p></div>
<p><a href="#/dersler/klinik/23a">Peripheral catheter and ultrasound techniques</a> are among the postoperative options, together with wound infiltration, brachial or lumbar plexus, femoral, popliteal sciatic and scalp blocks. [[K8 C2 s. 1069]] [[K8 C2 s. 1070]] Compared with systemic opioid, opioid side effects may be reduced, and compared with the neuraxial method, haemodynamic fluctuation and the risk of spinal haematoma may be reduced. [[K8 C2 s. 1070]]</p>
<ul>
<li><b>Single injection.</b> It contributes to anaesthesia during surgery or to analgesia afterwards. [[K8 C2 s. 1070]] Compared with placebo, pain, opioid use and side effects decrease and satisfaction increases. [[K8 C2 s. 1070]] Analgesia may extend to 24 hours, and dexamethasone, clonidine or dexmedetomidine may increase the duration or the quality of the block. [[K8 C2 s. 1070]]</li>
<li><b>Catheter.</b> It can be placed with nerve stimulation or ultrasound. [[K8 C2 s. 1070]] Continuous or patient-controlled administration improves analgesia and satisfaction and reduces side effects compared with systemic opioid. [[K8 C2 s. 1070]] Passive joint movement may be regained earlier, and readiness for discharge and discharge from hospital or rehabilitation may be faster. [[K8 C2 s. 1070]] Home infusion with a portable pump is possible. [[K8 C2 s. 1070]] The choice of drug, concentration, opioid and adjuvant, and the best combination of continuous, intermittent or patient-controlled administration, are uncertain. [[K8 C2 s. 1070]]</li>
</ul>
<h3>Thorax and abdomen</h3>
<table class="tbl"><thead><tr><th>Method</th><th>Postoperative outcome</th></tr></thead><tbody>
<tr><th scope="row"><a href="#/dersler/klinik/23g">Thoracic paravertebral</a></th><td>Somatic, sympathetic or epidural effects are possible in pain of the chest, particularly the breast, upper abdomen and rib fractures. [[K8 C2 s. 1070]] With a single injection or infusion, analgesia equal to or better than a thoracic epidural, with less hypotension and fewer pulmonary complications, has been reported. [[K8 C2 s. 1070]] With a catheter, pain scores with continuous administration are lower than with intermittent boluses. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row"><a href="#/dersler/klinik/23h">Transversus abdominis plane (TAP)</a></th><td>Abdominal wall afferents are usually targeted with ultrasound. [[K8 C2 s. 1070]] Studies are mostly in adults, and some are in children. [[K8 C2 s. 1070]] Morphine consumption, nausea and vomiting, and probably pain, decrease. [[K8 C2 s. 1070]] The benefit is more marked in the first 24 hours, but the procedure, dose, technique and timing have not been clarified. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Other truncal techniques</th><td>Quadratus lumborum blocks, erector spinae plane blocks and cryoanalgesia are among the options. [[K8 C2 s. 1070]] Direct comparisons of the newer trunk blocks with established methods are lacking. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Interpleural</th><td>It can produce sensory or sympathetic block. [[K8 C2 s. 1070]] In thoracotomy it falls short of epidural and paravertebral methods in pain control, preserving lung function and reducing pulmonary complications. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Intercostal</th><td>It is short-acting and can be repeated, but the risk of pneumothorax rises with repetition, reported as 1.4% per nerve and 8.7% per patient. [[K8 C2 s. 1070]] As with the interpleural method, it does not reduce pulmonary complications compared with an epidural. [[K8 C2 s. 1070]]</td></tr>
</tbody></table>
<h3>Joint and wound</h3>
<p>The increase in opioid receptors on primary afferent endings in inflammation raised the expectation of analgesia for up to 24 hours with local opioid and less chronic pain. [[K8 C2 s. 1070]] However, a systematic review did not confirm the efficacy of intra-articular morphine after knee arthroscopy, and a systemic effect cannot be excluded. [[K8 C2 s. 1070]] Intra-articular non-steroidal anti-inflammatory drugs (NSAIDs) can provide significant peripheral analgesia. [[K8 C2 s. 1070]] The effect of local anaesthetics is of limited duration and their clinical benefit is uncertain. [[K8 C2 s. 1070]]</p>
<p>Although there are studies supporting wound infiltration, local anaesthetic given through wound catheters may not reduce pain severity. [[K8 C2 s. 1070]] High-volume infiltration is used, particularly in knee replacement, because of its simplicity and because it requires no additional management afterwards. [[K8 C2 s. 1071]] In a review of 27 randomised trials in hip and knee replacement, less pain and lower opioid requirements were reported for up to 72 hours after knee replacement. [[K8 C2 s. 1071]] Cases of glenohumeral chondrolysis with local anaesthetic infusion have also been reported. [[K8 C2 s. 1071]]</p>
<h3>Non-drug contribution</h3>
<ul>
<li>In transcutaneous electrical nerve stimulation (TENS), altered spinal nociceptive transmission or release of endogenous enkephalin may play a role. [[K8 C2 s. 1071]] TENS and acupuncture can reduce pain, opioid requirement, side effects and sympathoadrenal activation. [[K8 C2 s. 1071]] These non-invasive methods are relatively safe, but methodological problems in the studies make firm interpretation difficult. [[K8 C2 s. 1071]]</li>
<li>Early mobilisation improves function in orthopaedic surgery. [[K8 C2 s. 1071]] Evidence of reduced pain behaviour in surgical models of neuropathic pain comes from animal studies. [[K8 C2 s. 1071]] Exercise and activity are inexpensive and accessible options. [[K8 C2 s. 1071]]</li>
<li>Pain has sensory and emotional aspects. [[K8 C2 s. 1071]] Personality, sex, age, culture, fear, depression, anger and coping style can alter the response to incisional pain. [[K8 C2 s. 1071]] Cognitive and behavioural approaches can reduce distress and pain and increase the response to drugs. [[K8 C2 s. 1071]] Activation of endogenous opioids may play a role in the placebo response. [[K8 C2 s. 1071]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-tolerans">
<h2>Tolerance, physical dependence and use disorder</h2>
<p class="intro">Patients taking opioids for chronic pain, those using them because of a substance use disorder, and those with both conditions may develop tolerance. [[K8 C2 s. 1071]]</p>
<div class="viz"><div class="viz-head"><h3>The difference between the regular-use criterion and equianalgesia</h3></div><div data-viz="ag03b_tolerans"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The calendar and packages are schematic. The number of capsules does not indicate a dose. [[K8 C2 s. 1071–1072]]</p></div>
<p>There is no single duration or dose at which tolerance begins. [[K8 C2 s. 1071]] The FDA definition quoted in the book requires regular use for <b>at least one week</b> and exposure at least equivalent to one of the options below. [[K8 C2 s. 1071]]</p>
<table class="tbl"><thead><tr><th>Drug and route</th><th>Lower limit used in the definition</th></tr></thead><tbody>
<tr><th scope="row">Oral morphine</th><td>60 mg/day [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Transdermal fentanyl</th><td>25 µg/h [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oral oxycodone</th><td>30 mg/day [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oral hydromorphone</th><td>8 mg/day [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oral oxymorphone</th><td>25 mg/day [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Another opioid</th><td>Equianalgesic dose [[K8 C2 s. 1071]]</td></tr>
</tbody></table>
<ul>
<li><b>Tolerance</b> is the need for a higher amount to maintain the same analgesia. [[K8 C2 s. 1071]]</li>
<li><b>Physical dependence</b> is the development of withdrawal after abrupt discontinuation or administration of an antagonist. [[K8 C2 s. 1071]]</li>
<li><b>Addiction</b> is a chronic condition in which compulsive use continues despite physical, psychological or social harm. [[K8 C2 s. 1071]] The first two pharmacological properties alone do not establish this diagnosis. [[K8 C2 s. 1071]]</li>
</ul>
<h3>Assessing two distinct analgesic needs on the ward round</h3>
<p>Methods used to assess baseline pain and treatment response in opioid-naive patients may be less reliable in opioid-tolerant patients. [[K8 C2 s. 1071]] Patients are likely to report high pain scores, and there is a risk of undertreatment through concern about dependence or side effects. [[K8 C2 s. 1071]] Alongside the pain score, assess how well the patient can breathe deeply, cough and move. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]]</p>
<p>Not everyone with chronic pain is opioid tolerant. [[K8 C2 s. 1072]] In hospital the aim is to stabilise and, where necessary, optimise the outpatient regimen for <a href="#/dersler/agri/01a">chronic pain</a>. [[K8 C2 s. 1072]] Resolving refractory chronic pain is not expected during a short stay, and detoxification is generally not considered an appropriate perioperative goal. [[K8 C2 s. 1072]]</p>
<ul>
<li>Find out the expectations of the patient, family and surgeon, and share the plan early with the patient, the surgical team and the nurses. [[K8 C2 s. 1072]] Also look for non-nociceptive sources of distress. [[K8 C2 s. 1072]]</li>
<li>Meet the basal requirement and address incisional pain separately. [[K8 C2 s. 1072]] Anticipate an increased analgesic need, consider adjuvant drugs and regional techniques, and plan the oral transition. [[K8 C2 s. 1072]]</li>
<li>Adjuvants started during admission may have limited effect on chronic pain. [[K8 C2 s. 1072]] Regular NSAID use may strengthen acute analgesia and reduce opioid consumption. [[K8 C2 s. 1072]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-donusum">
<h2>How are doses compared when the route or opioid changes?</h2>
<p class="intro">Table 81.7 gives approximate starting equivalents, and the dose is titrated to the patient's response. [[K8 C2 s. 1072]]</p>
<div class="viz"><div class="viz-head"><h3>From oral morphine to the parenteral equivalent, then to the basal share</h3></div><div data-viz="ag03b_donusum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic plunger shows only the selected basal share. The calculation is a table exercise. [[K8 C2 s. 1072]]</p></div>
<p>In an opioid-tolerant patient, an as-needed-only regimen is not recommended because it leaves the basal requirement uncovered. [[K8 C2 s. 1072]] Meeting the basal requirement may improve analgesia and prevent withdrawal. [[K8 C2 s. 1072]] Until oral intake begins, this requirement can generally be met by the IV route. [[K8 C2 s. 1072]] In the book's IV PCA example, a basal infusion provides <b>50–100%</b> of the baseline requirement, and a separate demand dose is defined for incisional pain. [[K8 C2 s. 1072]] A higher demand dose may be needed, and the basal flow and demand dose can be reassessed at frequent intervals. [[K8 C2 s. 1072]]</p>
<h3>Read the route first, then the drug</h3>
<p>If only the route of administration changes, move along the same row. [[K8 C2 s. 1072]] For example, the ratio between the oral and parenteral equivalents is 30/10 for morphine and 7.5/1.5 for hydromorphone. [[K8 C2 s. 1072]] If the drug changes too, select the value for the current drug and route, then the value for the new drug and intended route. [[K8 C2 s. 1072]]</p>
<p>In the table, 20 mg oral oxycodone, 30 mg oral morphine and 1.5 mg parenteral hydromorphone are approximately equianalgesic. [[K8 C2 s. 1072]] The patient's response to treatment may differ from this approximate relationship. [[K8 C2 s. 1072]]</p>
<h3>Approximate equivalents</h3>
<p>Each row is compared with oral morphine 30 mg or parenteral morphine 10 mg. [[K8 C2 s. 1072]] The first value shows the oral dose and the second the parenteral dose, in mg. [[K8 C2 s. 1072]] A dash means that no value is given for that route. [[K8 C2 s. 1072]] Transdermal rates are stated separately. [[K8 C2 s. 1072]]</p>
<table class="tbl"><thead><tr><th>Opioid</th><th>Oral / parenteral</th></tr></thead><tbody>
<tr><th scope="row">Morphine</th><td>30 / 10 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Buprenorphine</th><td>— / 0.4 · transdermal 7.5 µg/h [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Butorphanol</th><td>— / 2 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Codeine</th><td>200 / 125 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Fentanyl</th><td>— / 0.1 · transdermal 16.5 µg/h [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Hydrocodone</th><td>30 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Hydromorphone</th><td>7.5 / 1.5 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Levorphanol</th><td>4 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Methadone</th><td>10 / 5 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Nalbuphine</th><td>— / 10 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Oxycodone</th><td>20 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Oxymorphone</th><td>10 / 1 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Pentazocine</th><td>150 / 60 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Tapentadol</th><td>100 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Tramadol</th><td>300 / — [[K8 C2 s. 1072]]</td></tr>
</tbody></table>
<p>Relative to morphine, the book places buprenorphine and fentanyl as much more potent, and butorphanol, hydromorphone, levorphanol, methadone, nalbuphine, oxycodone and oxymorphone in a more potent group. [[K8 C2 s. 1072]] Hydrocodone is classed as approximately equivalent or slightly weaker, codeine, pentazocine and tapentadol as weaker, and tramadol as markedly weaker. [[K8 C2 s. 1072]]</p>
<div class="note plain"><b>Atlas note.</b> The table gives a single fixed ratio for methadone; in fact, the relative potency of methadone rises as the previous opioid dose rises, and direct conversion with this ratio can lead to overdose. Butorphanol, nalbuphine and pentazocine, on the other hand, can precipitate withdrawal in an opioid-tolerant patient, and the table value does not make switching to these drugs safe.</div>
<h3>Worked example</h3>
<p>For oral morphine 60 mg/day, the calculation 60 × 10 / 30 gives the equivalent of about 20 mg/day of parenteral morphine. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]] Of this, 50–100% is the basal equivalent of 10–20 mg/day. [[K8 C2 s. 1072]] The demand dose for incisional pain is not included in this calculation. [[K8 C2 s. 1072]]</p>
<div class="card"><h3>Tell the two fentanyl values apart</h3>
<p>For transdermal fentanyl, the definition of tolerance lists 25 µg/h for at least one week of regular use. [[K8 C2 s. 1071]] The equianalgesic table lists 0.1 mg of parenteral fentanyl or 16.5 µg/h of transdermal fentanyl as equivalent to 30 mg of oral morphine. [[K8 C2 s. 1072]]</p></div>
<p>In a patient who cannot tolerate one opioid, another agent whose side effects may differ can be considered. [[K8 C2 s. 1072]] Assessing the approximate equianalgesic equivalent and the individual response matters more than the name of the drug chosen. [[K8 C2 s. 1072]] Neuraxial opioids may in theory prevent withdrawal as well as giving analgesia. [[K8 C2 s. 1072]] [[K8 C2 s. 1073]] Even so, one should be ready to recognise and treat perioperative withdrawal. [[K8 C2 s. 1072]] [[K8 C2 s. 1073]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-gecis">
<h2>Transition from IV treatment to the discharge regimen</h2>
<p class="intro">When oral intake begins, a regular controlled-release opioid and, when needed, a short-acting immediate-release opioid may be considered together. [[K8 C2 s. 1073]]</p>
<div class="viz"><div class="viz-head"><h3>Dividing the equivalent dose once pain is largely controlled</h3></div><div data-viz="ag03b_gecis"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are schematic. The ring shows the share that may be considered once pain is largely controlled. [[K8 C2 s. 1073]]</p></div>
<p>The transition can be completed in 24 hours but may take longer in difficult cases. [[K8 C2 s. 1073]] A high-rate basal IV infusion is tapered gradually to allow for the delayed onset of the sustained-release preparation. It is not stopped abruptly. [[K8 C2 s. 1073]]</p>
<ul>
<li>The response varies both between patients and over time in the same patient. [[K8 C2 s. 1073]] Because of incomplete cross-tolerance, the new opioid may act more strongly than expected, and early postoperative pain may fall rapidly. [[K8 C2 s. 1073]]</li>
<li>If pain is largely controlled, the book describes assigning 50–75% of the approximate equivalent to a sustained-release opioid or transdermal fentanyl and the remainder to a short-acting opioid when needed as a possible starting point. [[K8 C2 s. 1073]] Further titration may be needed. [[K8 C2 s. 1073]]</li>
<li>For low-dose ketamine, the inpatient pain service can be consulted if available. [[K8 C2 s. 1073]] The book mentions basal infusion, PCA with ketamine, PCA combined with opioid, and subcutaneous and oral administration. [[K8 C2 s. 1073]] Compared with continuous opioid, analgesia may be better, respiratory depression less frequent and gastrointestinal effects more limited. [[K8 C2 s. 1073]]</li>
</ul>
<h3>The patient taking buprenorphine</h3>
<p>Buprenorphine, a partial µ agonist, may limit the effect of full agonists. [[K8 C2 s. 1073]] Because the time to dissociation from the receptor varies, it is difficult to predict when the full effect of morphine, oxycodone or hydromorphone will appear. [[K8 C2 s. 1073]] A dose that seemed appropriate earlier may later cause respiratory depression and other dose-related problems. [[K8 C2 s. 1073]] <a href="#/dersler/farmakoloji/10b">Pharmacology of opioids and antagonists</a></p>
<ul>
<li><b>The risk of the decision to stop.</b> This edition discusses the option of stopping 3 days before surgery, but the first anaesthetic consultation may be very close to surgery. [[K8 C2 s. 1073]] In opioid use disorder, stopping may cause withdrawal and substitution with a full agonist may trigger relapse. [[K8 C2 s. 1073]]</li>
<li><b>Continued treatment.</b> The starting dose may be continued by the sublingual or transdermal route, and in an emergency perioperative setting an IV equivalent may be considered if needed. [[K8 C2 s. 1073]] A full agonist may be titrated alongside the stable buprenorphine dose, or adjuvants such as clonidine, ketamine, lidocaine and dexmedetomidine may be chosen. [[K8 C2 s. 1073]]</li>
<li><b>Major and painful surgery.</b> Some authors have discussed switching beforehand to a short-acting opioid, or to methadone, a full agonist with a long half-life, to prevent withdrawal. [[K8 C2 s. 1073]] Methadone may help to maintain medication-assisted treatment. [[K8 C2 s. 1073]]</li>
<li><b>Continuity.</b> The acute pain team, the surgeon and the physician prescribing buprenorphine plan together the patient's return to the prescribed dose. [[K8 C2 s. 1073]] Because of the difficulty of the switch, many anaesthetists prefer to continue buprenorphine and strengthen multimodal treatment. [[K8 C2 s. 1073]] Regional anaesthesia and local infiltration are added where possible. [[K8 C2 s. 1073]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-cocuk">
<h2>How is pain assessed if the child cannot report it?</h2>
<p class="intro">The assumption that an infant does not feel pain, does not remember it or is not harmed by it hinders treatment. [[K8 C2 s. 1073]]</p>
<div class="viz"><div class="viz-head"><h3>Route of administration by pain severity</h3></div><div data-viz="ag03b_cocuk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic ranges overlap at moderate severity. The administration devices are examples. [[K8 C2 s. 1074]]</p></div>
<p>Acute pain in children is often undertreated, and poor control may increase morbidity or mortality. [[K8 C2 s. 1073]] The effects of development, cognition and emotional state are added to anatomical, physiological and pharmacological differences. [[K8 C2 s. 1073]] In young children, special scales that facilitate self-report are used; in those who cannot speak, behavioural and physiological signs are used. [[K8 C2 s. 1074]] Intellectual disability can make assessment difficult, and regular reassessment is important. [[K8 C2 s. 1074]]</p>
<p>Discussing the plan with the child and family before surgery, addressing concerns about pain and drugs, and managing side effects make adherence easier. [[K8 C2 s. 1074]] The oral route is appropriate in mild and moderate pain, and IV or regional analgesia in moderate and severe pain. [[K8 C2 s. 1074]] Intramuscular injection is not recommended. [[K8 C2 s. 1074]] It is painful, absorption is variable, and fear of needles may lead the child to hide their pain. [[K8 C2 s. 1074]]</p>
<h3>Can the child use PCA?</h3>
<ul>
<li>Children with physical and cognitive competence can use IV PCA even at 4 years of age. [[K8 C2 s. 1074]] The child can manage analgesia according to their needs. [[K8 C2 s. 1074]] If they cannot use it, continuous infusion or intermittent IV opioid may be effective. [[K8 C2 s. 1074]]</li>
<li>Morphine is the comparison standard, but at equianalgesic doses it has no marked superiority over hydromorphone. [[K8 C2 s. 1074]] Because of its toxic metabolite and better alternatives, the book recommends avoiding pethidine (meperidine) in children and adults. [[K8 C2 s. 1074]]</li>
<li>In one meta-analysis, an increase in respiratory events when a basal infusion was added to IV PCA was seen in adults and not shown in children. [[K8 C2 s. 1074]] In selected cases, parent- or nurse-controlled administration may be effective. [[K8 C2 s. 1074]] Although some data show no extra side effects, significant respiratory depression has been reported in about 1.7% of patients, so close monitoring may be needed. [[K8 C2 s. 1074]]</li>
<li>Opioids can cause respiratory depression by any route, but clinically important depression is relatively infrequent in children. [[K8 C2 s. 1074]] The pattern of recurrent marked desaturation seen in adults after neuraxial, IV or intramuscular administration has not been reported in the same way in children. [[K8 C2 s. 1074]]</li>
</ul>
<h3>Reducing opioid requirement</h3>
<p>NSAIDs or paracetamol can increase analgesia and reduce opioid consumption, nausea and vomiting. [[K8 C2 s. 1074]] This edition reports that more suitable serum levels can be reached with rectal paracetamol 40 mg/kg followed by three doses of 20 mg/kg at 6-hour intervals. [[K8 C2 s. 1074]] The book also discusses ketamine and tramadol in selected cases. [[K8 C2 s. 1074]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives no age limit for tramadol; since 2017 the FDA has regarded its use as contraindicated in children aged under 12 and in patients aged under 18 following tonsillectomy or adenoidectomy.</div>
<ul>
<li>For <a href="#/dersler/klinik/36a">regional anaesthesia in children</a>, ultrasound-guided peripheral or neuraxial methods, single-dose or continuous epidural, may be used. [[K8 C2 s. 1074]] Thoracic, lumbar or caudal placement is generally performed under general anaesthesia. [[K8 C2 s. 1074]] The caudal approach is often used because the catheter can be advanced cranially towards the target dermatome. [[K8 C2 s. 1074]]</li>
<li>Local anaesthetic, opioid or both can be given through the needle or catheter, and clonidine can strengthen analgesia. [[K8 C2 s. 1074]] In the neonate, because of low α₁-acid glycoprotein and the limited capacity of the liver to metabolise amides, the maximum infusion dose may be lower. [[K8 C2 s. 1074]]</li>
<li>With continuous caudal epidural, colonisation is relatively frequent and infection is very rare. [[K8 C2 s. 1074]] Continuous peripheral catheters and topical local anaesthetics can also be used. [[K8 C2 s. 1074]] Hernia repair, orchidopexy, thoracotomy and orthopaedic procedures may benefit from regional methods. [[K8 C2 s. 1074]]</li>
<li>Although comparison data with systemic opioids are limited, early extubation, early return of bowel function and a shorter stay are possible with an epidural. [[K8 C2 s. 1074]] Larger randomised trials are needed to show the contribution of acupuncture. [[K8 C2 s. 1074]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-osa">
<h2>Why is a patient receiving supplemental oxygen still at risk?</h2>
<p class="intro">Patients with morbid obesity may experience frequent desaturation despite supplemental oxygen, with or without OSA. [[K8 C2 s. 1075]]</p>
<div class="viz"><div class="viz-head"><h3>Airflow and circulation during obstruction</h3></div><div data-viz="ag03b_osa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The pharyngeal section and traces are schematic. The circulatory changes show a possible response. [[K8 C2 s. 1075]]</p></div>
<p>Obesity and OSA are distinct conditions. OSA is more common in people with obesity, and both conditions can increase the risk of postoperative complications. [[K8 C2 s. 1074]] [[K8 C2 s. 1075]] Disturbed early postoperative sleep may affect morbidity and patient-reported outcomes. [[K8 C2 s. 1075]] The best analgesia and monitoring regimen has not been established. [[K8 C2 s. 1075]]</p>
<p>The book uses the definitions BMI &gt;30, &gt;40 and &gt;60 kg/m² for <a href="#/dersler/klinik/30a">obesity, morbid obesity and super-morbid obesity</a> respectively. [[K8 C2 s. 1075]] It reports a widespread increase in different ethnic, educational and income groups, including children and adolescents. [[K8 C2 s. 1075]] With OSA, the risk of pulmonary and systemic hypertension, cardiomyopathy and possibly myocardial infarction increases. [[K8 C2 s. 1075]]</p>
<h3>From sleep to the risk of arrest</h3>
<p>Particularly in rapid eye movement sleep, the pharynx behind the palate, tongue or epiglottis may collapse. [[K8 C2 s. 1075]] During an episode, hypoxia, bradyarrhythmia or tachyarrhythmia, myocardial ischaemia, a sudden fall in left ventricular stroke volume and cardiac output, and a rise in pulmonary and systemic pressure may be seen. [[K8 C2 s. 1075]]</p>
<p>OSA may increase the risk of respiratory arrest. [[K8 C2 s. 1075]] How much OSA adds to the risk of postoperative hypoxaemia in morbid obesity is unclear. [[K8 C2 s. 1075]] Sedative opioid doses and benzodiazepines can often cause hypoxaemia and apnoea. [[K8 C2 s. 1075]]</p>
<ul>
<li><b>Limit opioid consumption.</b> The book describes avoiding benzodiazepines and considering adjuncts such as NSAIDs, clonidine, ketamine and dexmedetomidine. [[K8 C2 s. 1075]] Tramadol is also among the agents discussed in the text. [[K8 C2 s. 1075]]</li>
<li><b>Consider regional options.</b> Epidural with local anaesthetic, peripheral block and local infiltration may reduce the risk of respiratory depression and arrest. [[K8 C2 s. 1075]]</li>
<li><b>Separate the recommendation from the evidence.</b> The ASA experts quoted in the book support regional techniques instead of systemic opioid in patients at increased perioperative risk, omitting the opioid in neuraxial analgesia, and using NSAIDs for opioid sparing. [[K8 C2 s. 1075]]</li>
<li><b>A basal infusion is debated.</b> The superiority of epidural opioids over intramuscular or IV opioid with respect to respiratory depression has not been established. [[K8 C2 s. 1075]] Experts have not agreed on whether avoiding a basal opioid in systemic PCA reduces adverse outcomes. [[K8 C2 s. 1075]] Randomised trial data are insufficient for strong recommendations. [[K8 C2 s. 1075]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-aps">
<h2>Which team takes responsibility for an inpatient's pain?</h2>
<p class="intro">The Acute Pain Service (APS, AAS in the book) also covers acute pain unrelated to surgery and acute flares of chronic pain. [[K8 C2 s. 1075]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the scope of the service by patient group</h3></div><div data-viz="ag03b_aps"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The case and documents are schematic. The rings show the scope of the services. The areas are not proportional to patient numbers. [[K8 C2 s. 1075–1076]]</p></div>
<table class="tbl"><thead><tr><th>Service</th><th>Which patients does it cover?</th></tr></thead><tbody>
<tr><th scope="row">Regional anaesthesiology pain service (RAPS)</th><td>It follows patients in whom the anaesthetist has placed a catheter for postoperative pain. [[K8 C2 s. 1075]]</td></tr>
<tr><th scope="row">Perioperative pain service (PPS)</th><td>It looks after perioperative pain only, with drugs or catheters. [[K8 C2 s. 1075]]</td></tr>
<tr><th scope="row">APS / Acute Pain Medicine (APM)</th><td>It deals with the acute pain of all inpatients. [[K8 C2 s. 1075]] Painful flares of sickle cell disease, pancreatitis or inflammatory bowel disease also fall within this. [[K8 C2 s. 1075]]</td></tr>
</tbody></table>
<p>A hospital's model depends on local expertise, budget and patient profile. [[K8 C2 s. 1075]] In services with a narrow scope, chronic pain teams can meet the remaining need. [[K8 C2 s. 1075]] As regional anaesthesia teams open up to all inpatients, the in-hospital burden on the outpatient chronic pain physician may decrease. [[K8 C2 s. 1075]]</p>
<h3>Setting up a service with Box 81.2</h3>
<ul>
<li><b>Education.</b> Education is planned for anaesthetists, specialty and subspecialty trainees where applicable, surgeons, nurses, pharmacists, patients and their families. [[K8 C2 s. 1076]] Insurers and hospital administrators are also an audience for education. [[K8 C2 s. 1076]]</li>
<li><b>Management.</b> Economics, equipment assessment, clinical staff and secretarial support, institutional duties, quality assurance and improvement, and research if any, are planned. [[K8 C2 s. 1076]]</li>
<li><b>Nursing.</b> Continuing and in-service education, patient care roles, and policies and procedures are defined. [[K8 C2 s. 1076]] This framework includes the pain service nurse, where available, and activities to assure and improve quality. [[K8 C2 s. 1076]]</li>
<li><b>Records.</b> Institutional policies and procedures, the bedside pain assessment chart, daily consultation notes, education packages and protocol-based order sets are prepared. [[K8 C2 s. 1076]]</li>
</ul>
<h3>Cost and outcomes</h3>
<p>Support and funding at national, institutional and departmental level are needed for establishment and continuity. [[K8 C2 s. 1075]] In the USA, the expectation of a more comprehensive service conflicts with declining reimbursement. [[K8 C2 s. 1075]] Large hospitals are more likely to have access to technological methods and regional analgesia, and teaching hospitals are more likely to establish a formal protocol-based service. [[K8 C2 s. 1075]]</p>
<p>Two systematic reviews suggest that pain scores may fall, but the effect on nausea, vomiting, satisfaction and total cost is uncertain. [[K8 C2 s. 1075]] There is no adequate pharmacoeconomic evidence covering staff, equipment and drug costs. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]] Epidural analgesia may reduce costs by reducing intensive care stay and complications. [[K8 C2 s. 1076]]</p>
<p>In one randomised trial, an anaesthetist-led nurse-based APS and PCA were compared with systemic bolus opioids. [[K8 C2 s. 1076]] A service extended to selected major surgery may be cost-effective, but there is no universal funding model. [[K8 C2 s. 1076]] Integrating acute and chronic care roles may reduce unnecessary cost and increase continuity. [[K8 C2 s. 1076]]</p>
<p>Training in regional anaesthesia also covers the management of chronic pain during admission, the preservation of long-term treatment and its interaction with acute treatment. [[K8 C2 s. 1076]] Block skills, knowledge of nociception and drugs, and experience of acute and chronic pain support the anaesthetist's leadership of the APS. [[K8 C2 s. 1076]] Together with preoperative assessment and intensive care, this role broadens the consultancy role outside the operating theatre. [[K8 C2 s. 1076]]</p>
</section>
<section class="wrap blk ders-sec" id="ag03b-p1"><h2>Part I · Multiple true / false</h2>
<p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="ag03b-1"></div>
<div data-viz="mtf" data-q="ag03b-2"></div>
<div data-viz="mtf" data-q="ag03b-3"></div></section>

<section class="wrap blk ders-sec" id="ag03b-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Ward round — oral treatment on hold</h3>
<p>Take the tolerance criterion in the book as an example. [[K8 C2 s. 1071]] A patient who has been taking regular oral morphine 60 mg/day for at least one week cannot yet take oral medication after surgery. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]] How do you separate the basal requirement from incisional pain, and how do you return the patient to oral treatment?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li>I confirm the route of the drug, the duration of regular use and the dose. [[K8 C2 s. 1071]] I do not equate tolerance with opioid use disorder. [[K8 C2 s. 1071]]</li>
<li>Along with the patient's pain score, I assess coughing, deep breathing and movement. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]]</li>
<li>Oral morphine 30 mg corresponds to about 10 mg of parenteral morphine, so for 60 mg/day the approximate equivalent is 20 mg/day. [[K8 C2 s. 1072]]</li>
<li>I explain the book's example of a 50–100% basal share and allocate a separate demand dose for incisional pain. [[K8 C2 s. 1072]] I reassess the need and the side effects. [[K8 C2 s. 1072]]</li>
<li>I discuss regional techniques and regular adjunct analgesic options with the team. [[K8 C2 s. 1072]] I monitor for withdrawal. [[K8 C2 s. 1073]]</li>
<li>When oral intake returns, I allow for the delayed onset of sustained-release treatment and taper the high IV basal infusion gradually. [[K8 C2 s. 1073]] I titrate according to the change in pain. [[K8 C2 s. 1073]]</li></ol>
<p class="note"><b>Draw/Explain.</b> Write the ratio from the oral dose to the parenteral equivalent and draw the basal and demand components separately. [[K8 C2 s. 1072]] Explain under what condition the 50–75% share in the oral transition is considered. [[K8 C2 s. 1073]]</p>
<h3>Follow-up questions</h3><ul><li>How do you limit the opioid requirement if OSA is also present?</li><li>Why might the effect of a full agonist change over time in a patient taking buprenorphine?</li><li>Which service may come into play if chronic pain flares during admission?</li></ul></section>

<section class="wrap blk ders-sec" id="ag03b-ozet"><h2>Summary</h2>
<ul class="ozet">
<li>An epidural that matches the incision can help control pain with less drug. [[K8 C2 s. 1065]] [[K8 C2 s. 1066]]</li>
<li>Persistent or increasing motor block is assessed immediately. [[K8 C2 s. 1066]]</li>
<li>In PCEA, the solution, basal rate, demand dose and lockout are read together. [[K8 C2 s. 1067]]</li>
<li>Equianalgesia gives an approximate starting point, and the basal requirement and incisional pain are addressed separately. [[K8 C2 s. 1072]]</li>
<li>A high-rate basal IV opioid infusion is tapered gradually during the switch to oral treatment. [[K8 C2 s. 1073]]</li>
<li>In OSA, opioid sparing is important, and supplemental oxygen does not rule out desaturation. [[K8 C2 s. 1075]]</li>
<li>The APS covers medical and surgical acute pain, and nursing and record-keeping arrangements are part of the service. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/03a">← Acute–chronic pain transition, preventive analgesia, NNT chart, IV PCA and neuraxial opioid CSF pharmacokinetics</a><a href="#/dersler/agri">Contents →</a></nav></section>`
};
