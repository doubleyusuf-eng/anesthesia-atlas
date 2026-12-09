VERI.sorular = VERI.sorular || {};
VERI.sorular['kl24a-1'] = {
  no: 1, kok: 'Evaluate the outcomes of ERAS programmes.', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2093–2099]]',
  onermeler: [
    {t:'The discharge date directly measures the patient\'s functional recovery.', d:false, n:'Length of stay is also determined by administrative decisions and the organisation of care. [[K7 s. 2098]]'},
    {t:'Interventions that each give only limited benefit on their own can reinforce one another\'s effects when combined.', d:true, n:'The aggregation of marginal gains underpins coordinated care. [[K7 s. 2096]]'},
    {t:'The perioperative surgical home model ends when the patient leaves the ward.', d:false, n:'The model continues after full recovery until care is handed back to primary care. [[K7 s. 2093]]'},
    {t:'The readmission rate can be used to monitor the success of the programme.', d:true, n:'Together with readmission, the frequency and severity of complications are monitored. [[K7 s. 2098]]'},
    {t:'It is established that ERAS improves oncological outcomes.', d:false, n:'The data point to a possible benefit. [[K7 s. 2098]]'},
  ],
};
VERI.sorular['kl24a-2'] = {
  no: 2, kok: 'Which statements about the preoperative consultation are true?', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2099–2102]]',
  onermeler: [
    {t:'Patients already taking a beta blocker should continue treatment throughout the perioperative period.', d:true, n:'The recommendation applies to patients already taking a beta blocker. [[K7 s. 2101]]'},
    {t:'Abrupt discontinuation of a statin in the perioperative period is recommended.', d:false, n:'Statins appear to reduce cardiovascular complications and should not be stopped abruptly. [[K7 s. 2101]]'},
    {t:'Nicotine replacement can be added to smoking cessation counselling.', d:true, n:'K7 gives nicotine replacement as an example of pharmacological support in an intensive cessation programme. [[K7 s. 2101]]'},
    {t:'Family involvement is important for patient education.', d:true, n:'For the programme to be effective, the patient and family must take an active role in care. [[K7 s. 2100]]'},
    {t:'The incidence of persistent postsurgical pain can exceed 30% after some operations.', d:true, n:'Thoracotomy and amputation are among these procedures. [[K7 s. 2099]]'},
  ],
};
VERI.sorular['kl24a-3'] = {
  no: 3, kok: 'Evaluate preoperative fluid and carbohydrate intake.', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2102–2103]]',
  onermeler: [
    {t:'The effect of maltodextrin on insulin resistance has also been shown in minimally invasive surgery.', d:false, n:'The data reported in the book did not show a reduction in insulin resistance in this group. [[K7 s. 2102]]'},
    {t:'Spreading the drink over several hours weakens the intended insulin response.', d:true, n:'Sipping over hours does not produce an adequate response to reduce insulin resistance. [[K7 s. 2102]]'},
    {t:'The two-hour limit for clear fluids applies to patients at low risk of aspiration.', d:true, n:'Guidelines allow clear fluids up to two hours before induction in patients at low risk of pulmonary aspiration. [[K7 s. 2102]]'},
    {t:'Drinks containing simple carbohydrates reduce insulin resistance as much as maltodextrin.', d:false, n:'The same reduction was not observed with simple carbohydrates. [[K7 s. 2102]]'},
    {t:'In the volunteer study of gastric volume, the comparison was made with overnight fasting.', d:true, n:'The residual gastric volume two hours after the drink was found to be similar to the volume after overnight fasting. [[K7 s. 2102–2103]]'},
  ],
};

// Her seçim için klinik gerekçe hem bileşenin açıklamasında hem de ilk HTML'de bulunur.
const KL24A_DALLAR = {
  program: [
    ['Length of stay','Discharge date','Clinical and administrative factors','Length of stay is an easily monitored outcome, but in many systems administrative processes and the way the hospital is organised influence the discharge date more than clinical recovery does. [[K7 s. 2098]]'],
    ['Complications','Frequency and severity','Clinical outcome of the programme','Monitoring how many patients develop complications and how severe they are helps to assess the programme\'s effect on outcomes of care. [[K7 s. 2098]]'],
    ['Readmission','Return to hospital','Outcome after discharge','A fall in the frequency of hospital readmission after the programme is introduced is also one of the indicators of success. [[K7 s. 2098]]'],
    ['Oncological outcome','Promising findings','Possible benefit','There are data suggesting that oncological outcomes after surgery may improve, but the book presents this as a possible benefit. [[K7 s. 2098]]'],
  ],
  ekip: [
    ['Decision','Decision to operate','Preparation with patient and family','In the perioperative surgical home (PSH) model, care begins with the surgical diagnosis and the decision to operate, and includes preparation for the procedure. [[K7 s. 2093]] [[K7 s. 2099]]'],
    ['Procedure','Across care units','Coordination','The anaesthetist often takes on coordination between teams, bringing together the patient\'s medical treatment, anaesthetic management and surgical care. [[K7 s. 2099]]'],
    ['Handover','Full recovery','Return to primary care','When the patient\'s recovery is complete, care is handed over to the patient’s usual primary care doctor, completing the PSH process. [[K7 s. 2093]]'],
  ],
  stres: [
    ['Neuraxial block','Nociceptive transmission decreases','Stress response is attenuated','Blocking nociceptive transmission with spinal or epidural local anaesthetic attenuates the metabolic, inflammatory and neuroendocrine responses to surgery. [[K7 s. 2094]]'],
    ['Peripheral block','Afferent pathway is blocked','Opioid requirement decreases','Local anaesthetic given as a single injection or continuous infusion interrupts afferent nociceptive transmission in the peripheral nerve and reduces systemic opioid requirement and the associated side effects. [[K7 s. 2094]]'],
    ['Fluid management','Fluid overload or excessive fluid restriction','Risk and severity of ileus increase','Goal-directed fluid therapy may be useful in major surgery where large fluid shifts are expected or in patients at high risk of gastrointestinal complications. [[K7 s. 2095]]'],
  ],
  risk: [
    ['Assess the patient','Comorbidity and type of surgery','Biochemical data','Procedure-specific scoring systems combine coexisting diseases, the type of surgery and biochemical data to predict postoperative morbidity and mortality. [[K7 s. 2101]]'],
    ['Compare institutions','Risk adjustment','Outcomes across centres','Systems such as the American College of Surgeons NSQIP and the Society of Thoracic Surgeons National Database allow centres\' outcomes to be compared while taking patients\' risk into account. [[K7 s. 2101]]'],
    ['Review treatment','Ongoing treatment','Beta blocker and statin','In a patient already taking a beta blocker, treatment should be continued in the perioperative period. [[K7 s. 2101]] Statins appear to reduce postoperative cardiovascular complications and should not be stopped abruptly in the perioperative period. [[K7 s. 2101]]'],
  ],
  aliskanlik: [
    ['Smoking','Counselling and pharmacological support','Intensive 3–4-week programme','Intensive 3–4-week programmes that combine pharmacological support, such as nicotine replacement, with patient counselling give better results than brief, one-off preoperative interventions. [[K7 s. 2101–2102]]'],
    ['Alcohol','Psychological and pharmacological support','Reducing the risk of withdrawal','Psychological and pharmacological methods can be used to help a patient who drinks excessively to stop and to reduce the risk of alcohol withdrawal. [[K7 s. 2102]]'],
  ],
  icecek: [
    ['Open surgery','Marked surgical stress','Resistance may decrease','Favourable results with maltodextrin have been obtained mainly in operations that provoke a strong stress response, such as open abdominal procedures. [[K7 s. 2102]]'],
    ['Minimally invasive','Maltodextrin','No reduction in resistance seen','In patients undergoing minimally invasive surgery, giving maltodextrin before the operation did not attenuate insulin resistance in the studies reported in the book. [[K7 s. 2102]]'],
    ['Simple sugar','Simple carbohydrate','Same effect not seen','The composition of the drink matters; drinks containing simple carbohydrates do not achieve the reduction in insulin resistance seen with maltodextrin. [[K7 s. 2102]]'],
    ['Drinking over several hours','Slow sipping','Inadequate insulin response','The patient should be taught to finish the carbohydrate drink within a short time. Sipping it over several hours does not produce an insulin response sufficient to reduce insulin resistance. [[K7 s. 2102]]'],
  ],
  zaman: [
    ['Maltodextrin example','2–3 h before','50 g maltodextrin','In the example in the book, 50 g of maltodextrin is given 2–3 hours before induction of anaesthesia. [[K7 s. 2102]] This interval reflects the practice in the studies that examined the metabolic effects of carbohydrate. [[K7 s. 2102]]'],
    ['Clear fluid limit','2 h before','Low aspiration risk','In the fasting recommendation reported by K7, two hours is the interval between drinking clear fluids and induction in a patient at low risk of aspiration. [[K7 s. 2102]] When interpreting this recommendation, the patient\'s risk of pulmonary aspiration must be stated. [[K7 s. 2102]]'],
  ],
  mide: [
    ['Overnight fasting','Overnight fasting','Comparison volume','In healthy volunteers, the residual gastric volume after overnight fasting was assessed by magnetic resonance imaging and averaged 21 mL. [[K7 s. 2102–2103]]'],
    ['Carbohydrate drink','400 mL · 12.5% maltodextrin','Similar volume after 2 h','The volume remaining in the stomach two hours after 400 mL of 12.5% maltodextrin was taken by mouth was similar to the volume measured after overnight fasting. [[K7 s. 2102–2103]]'],
  ],
};

function kl24aSekil(ad, baslik, dip) {
  const dallar = KL24A_DALLAR[ad].map(([etiket, , , metin]) => '<p><b>' + etiket + '</b> · ' + metin + '</p>').join('');
  return '<div class="viz kl24a-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl24a_' + ad + '">' + dallar + '</div><p class="viz-cap" aria-live="polite"></p>' + (dip ? '<p class="viz-foot">' + dip + '</p>' : '') + '</div>';
}

SAYFALAR['dersler/klinik/24a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 24 · Lesson 24a', baslik:'Development of ERAS and preoperative optimisation',
  lede:'How do you plan a patient\'s preparation for surgery? Which outcomes do you use to judge whether recovery continues after discharge?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">
<button data-scroll="kl24a-program">ERAS and its outcomes</button><button data-scroll="kl24a-ekip">Continuity of care</button><button data-scroll="kl24a-stres">Pain and ileus</button><button data-scroll="kl24a-risk">Risk and treatments</button><button data-scroll="kl24a-aliskanlik">Smoking and alcohol</button><button data-scroll="kl24a-icecek">Carbohydrate</button><button data-scroll="kl24a-mide">Clear fluids</button><button data-scroll="kl24a-p1">Part I</button><button data-scroll="kl24a-p2">Part II</button><button data-scroll="kl24a-ozet">Summary</button></nav>
<section class="wrap blk ders-sec" id="kl24a-program"><h2>How is the success of ERAS measured?</h2>
<p class="intro">Enhanced recovery after surgery (ERAS) combines interventions that may each give only small benefits into a shared care plan. [[K7 s. 2096]]</p>
${kl24aSekil('program','ERAS wheel: components of the three periods and outcome measures','Our diagram shows the components in K7 Figure 48–1. The moving dots show how the components add up. [[K7 s. 2096–2098]]')}
<p>Advances in surgery and anaesthesia have, once patient risk is taken into account, reduced perioperative mortality and morbidity over time. [[K7 s. 2095–2096]] Fewer complications and faster recovery require different disciplines to work together throughout perioperative care. [[K7 s. 2096]]</p>
<ul><li><b>Aggregation of marginal gains.</b> Analgesia, nutritional support and physiotherapy may each be of limited benefit alone; applied in a coordinated way, their effects can add to or reinforce one another. [[K7 s. 2096]]</li>
<li><b>A common pathway.</b> Enhanced recovery programme (ERP), fast-track surgery and ERAS are the names of this multidisciplinary approach. [[K7 s. 2096]] Evidence-based practices ensure continuity of care and speed recovery by reducing variation in practice, organ dysfunction and postoperative complications. [[K7 s. 2093]] [[K7 s. 2096]]</li>
<li><b>Compliance with the programme.</b> High compliance with the care pathway is associated with better postoperative outcomes, faster recovery and lower cost. [[K7 s. 2096]] The first programmes were developed for colorectal and cardiac surgery and then spread to most areas of major surgery. [[K7 s. 2099]] Surgical specialty societies have published procedure-specific guidelines and consensus documents. [[K7 s. 2099]]</li></ul>
<div class="tbl-wrap"><table class="tbl"><caption>Components of ERAS (K7 Figure 48–1) [[K7 s. 2097]]</caption><tr><th>Period</th><th>Components</th></tr>
<tr><td>Preoperative</td><td>Patient education and medical optimisation; avoiding routine bowel preparation; carbohydrate loading, shortened fasting; smoking cessation</td></tr>
<tr><td>Intraoperative</td><td>No or short-acting premedication; fast-acting anaesthetics; normothermia; regional anaesthesia; minimally invasive surgery; PONV prophylaxis; fluid and blood management</td></tr>
<tr><td>Postoperative</td><td>DVT prophylaxis; early feeding and mobilisation; opioid-sparing multimodal analgesia; reviewing the need for catheters and drains; preventing ileus, prokinetics; audit of compliance and outcomes; discharge criteria and follow-up plan</td></tr></table></div>
<p>Few studies define when recovery is complete for a given surgical condition, and consensus on appropriate outcome measures is limited. [[K7 s. 2098]]</p>
<details class="kl24a-yorum"><summary>A ward has started discharging patients earlier. Which outcomes would you assess together?</summary><p>When interpreting the day of discharge, separate the hospital's way of working from the steps of surgical and medical recovery. [[K7 s. 2098]] Assess the frequency and severity of complications, along with hospital readmissions over the same period. [[K7 s. 2098]] Also ask how closely patients follow the care pathway; one of the features associated with good outcomes is that the planned interventions are delivered together. [[K7 s. 2096]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-ekip"><h2>From the decision to operate to primary care</h2>
<p class="intro">The perioperative surgical home is a patient-centred team model, regarded as an evolution of ERPs, which adapts some components of ERAS to local conditions of care. [[K7 s. 2093]] [[K7 s. 2099]]</p>
${kl24aSekil('ekip','The patient\'s path through the perioperative surgical home','Schematic. The anaesthetist takes on coordination between care units. [[K7 s. 2093]] [[K7 s. 2099]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Preoperative education and consultation</h3></div><div data-viz="kl24a_gorusme"></div><p class="viz-cap">Patient and family involvement, materials and team coordination. [[K7 s. 2099–2101]]</p></div>
<p>The anaesthetist's role begins with optimising the patient’s medical condition before surgery and avoiding unnecessary fasting. [[K7 s. 2099]] Attenuating the neuroendocrine stress response during the operation and treating pain and other symptoms afterwards by several methods are parts of the same plan. [[K7 s. 2099]] Less pain, earlier mobilisation and a return to oral feeding speed recovery. [[K7 s. 2099]]</p>
<p>This role of linking care units requires specialty and subspecialty training in anaesthesia to cover the whole of perioperative care. [[K7 s. 2099]]</p>
<h3>How do the patient and family take part in the consultation?</h3>
<ul><li>For the programme to be effective, the patient and family must cooperate with the team and take an active role in care. [[K7 s. 2100]]</li><li>Explain the programme in the patient's own language and avoid medical jargon; well-prepared printed material, video and online content make it easier to introduce the programme. [[K7 s. 2100]]</li><li>Text messages and patient-navigation applications suggested in the book help to organise care and to assess the quality of care and team performance. [[K7 s. 2100–2101]]</li></ul>
<details class="kl24a-yorum"><summary>The patient was discharged early. How far does coordination of care extend?</summary><p>Follow the same care plan from the team that prepares the patient for surgery, to the team that performs the procedure, to the unit that monitors recovery. [[K7 s. 2093]] Hand care back to primary care once the patient has fully recovered. [[K7 s. 2093]] Guidance reaching the patient and family is also part of this continuity; materials prepared in the native language support face-to-face education. [[K7 s. 2100–2101]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-stres"><h2>Analgesia, movement and bowel function</h2>
<p class="intro">The magnitude of the surgical stress response depends on the intensity of the stimulus, hypothermia and psychological stress; neural block and less invasive surgery can attenuate it. [[K7 s. 2094]]</p>
${kl24aSekil('stres','Nociceptive transmission, site of block and stress response','The bars and the ileus curve are schematic, not measured values; interventions that attenuate the stress response are in K7 Figure 48–2. [[K7 s. 2094–2095]] [[K7 s. 2098]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Early mobilisation and thoracic epidural</h3></div><div data-viz="kl24a_mobilizasyon"></div><p class="viz-cap">Early walking without a nasogastric tube, with a thoracic epidural pump. [[K7 s. 2094–2095]]</p></div>
<ul><li><b>Stress response and ways of attenuating it (Figure 48–2).</b> Surgical stress causes pain, catabolism, immune dysfunction, nausea and vomiting, ileus, impaired lung function, increased cardiac demand, coagulation-fibrinolysis disturbance, cerebral dysfunction, change in fluid balance, sleep disturbance and fatigue. [[K7 s. 2098]] Attenuating measures: minimally invasive surgery; afferent neural block (local infiltration, peripheral nerve blocks, epidural/spinal); pharmacological interventions (non-opioid multimodal analgesia, antiemetics, glucocorticoids, statins, β-blockade, α<sub>2</sub> agonists, insulin and anabolic agents, nutrition, systemic local anaesthetics); prevention of hypothermia, pre- and intraoperative fluid optimisation, preoperative carbohydrate. [[K7 s. 2098]]</li>
<li><b>Thoracic epidural.</b> In major open abdominal and thoracic procedures, thoracic epidural block with local anaesthetic gives strong analgesia, facilitates mobilisation and reduces the frequency and severity of ileus. [[K7 s. 2094]]</li>
<li><b>Pain at rest and on movement.</b> Adding a low-dose opioid to epidural local anaesthetic gives better analgesia than a systemic opioid in both situations. [[K7 s. 2094]] When systemic opioid consumption and its side effects fall, patients can mobilise earlier, resume oral intake and return to exercise sooner, with less loss of body mass. [[K7 s. 2094]]</li>
<li><b>Orthopaedic surgery.</b> In day-case and inpatient procedures aimed at rapid recovery, single-injection or continuous peripheral blocks are commonly used; they may speed recovery and improve analgesia and patient satisfaction. [[K7 s. 2095]]</li>
<li><b>Multimodal analgesia.</b> The aim of combining drug classes with different mechanisms is to reduce pain and its consequences through additive or synergistic effects. [[K7 s. 2094]]</li>
<li><b>Intravenous lidocaine.</b> For analgesic, antihyperalgesic and anti-inflammatory effects, the book reports an IV bolus of 100 mg or 1.5–2 mg/kg, followed by a continuous IV infusion of 1.5–3 mg/kg/h or 2–3 mg/min. [[K7 s. 2094]] <a href="#/dersler/farmakoloji/11b">Pharmacology of local anaesthetics</a></li>
<li><b>Adding an NSAID.</b> Adding a non-steroidal anti-inflammatory drug to a systemic opioid reduces pain and opioid requirement; nausea and vomiting, sedation and urinary retention are less frequent. [[K7 s. 2094–2095]] On the other hand, the risk of gastrointestinal and wound bleeding may increase, and renal function and wound healing may be impaired. [[K7 s. 2095]] <a href="#/dersler/farmakoloji/10c">Pharmacology of NSAIDs</a></li>
<li><b>Who gives the opioid.</b> Compared with a parenteral opioid given by the nurse on request, patient-controlled analgesia gives better pain control, higher satisfaction and fewer opioid side effects. [[K7 s. 2095]]</li></ul>
<h3>Two problems that delay recovery</h3>
<p><b>Ileus.</b> Postoperative ileus delays the return to enteral feeding, causes the patient marked discomfort and is among the most frequent causes of prolonged stay and avoidable hospital costs. [[K7 s. 2095]] Even in gastrointestinal surgery, a nasogastric tube should be avoided if possible and, if needed, used for a very short time. [[K7 s. 2095]] By reducing opioid requirement, multimodal analgesia can shorten ileus or even prevent it altogether. [[K7 s. 2095]]</p>
<p><b>Persistent postsurgical pain.</b> Pain becomes a chronic problem when it clearly exceeds the usual 1–2-month recovery period or the usual postoperative follow-up period. [[K7 s. 2093]] [[K7 s. 2099]] After amputation, thoracotomy, mastectomy and inguinal hernia repair, its frequency can exceed 30%. [[K7 s. 2099]] Although the cause is not exactly known, risk factors have been described; perioperative multimodal pain control is often recommended as a preventive approach. [[K7 s. 2099–2100]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Risk factors for persistent postsurgical pain (K7 Figure 48–3) [[K7 s. 2100]]</caption><tr><th>Period</th><th>Risk factors</th></tr>
<tr><td>Preoperative</td><td>Anxiety, catastrophising, depression, genetics, impaired pain modulation, life trauma, other pain conditions, sleep deprivation, stress</td></tr>
<tr><td>Operation and recovery period</td><td>Nerve damage, tissue ischaemia, surgical technique, anaesthetic technique, facilitation or amplification of pain, proinflammatory state</td></tr>
<tr><td>Late postoperative period</td><td>Postoperative pain/hyperalgesia, chemotherapy or radiotherapy, reoperation, psychosocial factors</td></tr></table></div>
<details class="kl24a-yorum"><summary>Once pain has eased after abdominal surgery, which functions do you monitor separately?</summary><p>Assess pain control during movement as well as comfort at rest; the benefit of combining epidural local anaesthetic with a low-dose opioid has been reported for both. [[K7 s. 2094]] Being able to stand and resume oral intake reflects the functional benefit of a lower systemic opioid requirement. [[K7 s. 2094]] If feeding is delayed, consider ileus and the effect of fluid therapy that is either excessive or too restricted. [[K7 s. 2095]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-risk"><h2>The patient's risk and ongoing treatments</h2>
<p class="intro">Reducing the likelihood of complications supports surgical recovery; for this purpose the preoperative assessment also addresses the patient's functional and physiological status. [[K7 s. 2101]]</p>
${kl24aSekil('risk','Choose the purpose of the assessment','The comparison between centres illustrates risk adjustment using schematic data rather than data from the book. [[K7 s. 2101]]')}
<p>International guidelines assessing the risk of cardiovascular, respiratory and metabolic complications have been studied in detail. [[K7 s. 2101]] How to measure and improve a patient's preoperative functional and physiological status has received comparatively less attention. [[K7 s. 2101]]</p>
<details class="kl24a-yorum"><summary>Two centres have different complication rates. How do you interpret this?</summary><p>Using a procedure-specific score to predict one patient's postoperative risk and comparing the outcomes of centres answer different questions. [[K7 s. 2101]] In the first, the patient's comorbidities, the planned operation and biochemical data come to the fore; the second requires a system that adjusts the comparison for patients' risk. [[K7 s. 2101]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-aliskanlik"><h2>Planning the consultation on smoking and alcohol</h2>
<p class="intro">Smoking, substance misuse and excessive alcohol consumption are risk factors for postoperative complications. [[K7 s. 2101]]</p>
${kl24aSekil('aliskanlik','Timing and benefits of a cessation programme','The diagram shows a 41% relative reduction (100 → 59). The alcohol curve is schematic. [[K7 s. 2101–2102]]')}
<p>While surgical risk and coexisting diseases are being assessed, an opportunity arises to change habits that affect the patient's short- and long-term health and quality of life. [[K7 s. 2101]] Perioperative interventions can reduce the risk of complications and cost and speed recovery. [[K7 s. 2101]]</p>
<p><b>What does 41% mean?</b> In the meta-analysis reported by the book, stopping smoking before surgery was associated with a 41% reduction in postoperative complications, regardless of the type of surgery. [[K7 s. 2101]] This gain was seen particularly in wound-healing problems and pulmonary complications. [[K7 s. 2101]]</p>
<details class="kl24a-yorum"><summary>If the patient asks, "Is brief advice enough?", what do you say?</summary><p>In the consultation, explain how stopping smoking can reduce wound and pulmonary complications. [[K7 s. 2101]] Then explain to the patient the programme in which patients receive counselling and pharmacological support together over several weeks. [[K7 s. 2101–2102]] If there is also excessive alcohol consumption, a separate goal of the consultation is to reduce the risk of withdrawal during cessation. [[K7 s. 2102]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-icecek"><h2>What can be expected from a carbohydrate drink?</h2>
<p class="intro">Preoperative fasting and surgical stress cause insulin resistance; providing adequate fluid and energy may attenuate postoperative insulin resistance. [[K7 s. 2102]]</p>
${kl24aSekil('icecek','Change the type of surgery, the drink or how quickly it is consumed','The insulin curve and resistance bars are schematic; the direction of each change is based on K7. [[K7 s. 2102]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Preoperative carbohydrate drink</h3></div><div data-viz="kl24a_karbonhidrat"></div><p class="viz-cap">A clear carbohydrate drink up to 2 hours before induction. [[K7 s. 2102]]</p></div>
<p>In preliminary findings, preoperative carbohydrate intake, for example 50 g of maltodextrin given 2–3 hours before induction, was found to be safe. [[K7 s. 2102]] In these studies insulin resistance, hunger, fatigue and postoperative nausea and vomiting were reduced. [[K7 s. 2102]] A favourable effect of carbohydrate drinks on the recovery of bowel and immune function has also been reported. [[K7 s. 2102]]</p>
${kl24aSekil('zaman','Duration without fluids relative to induction time','Durations are calculated from the 2-hour and 2–3-hour intervals in the book. [[K7 s. 2102–2103]]')}
<details class="kl24a-yorum"><summary>"Does any drink containing carbohydrate do the same job?"</summary><p>First state the drink that was studied and the magnitude of the surgical stress response. [[K7 s. 2102]] Then tell the patient how to drink it; sipping the same drink over hours does not produce the response that reduces insulin resistance. [[K7 s. 2102]] The reduction in hunger or fatigue and the change in insulin resistance are separate outcomes examined in the studies. [[K7 s. 2102]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-mide"><h2>Aspiration risk and the cost of prolonged fasting</h2>
<p class="intro">The possible benefit of the fasting recommended to reduce pulmonary aspiration at induction must be weighed against the harms of going without fluids for a long time. [[K7 s. 2102]]</p>
${kl24aSekil('mide','Residual gastric volume in the MRI study','The emptying rate is schematic; the figures shown (400 mL, 12.5%, 2 h, mean 21 mL) are from K7. [[K7 s. 2102–2103]]')}
<ul><li><b>Overnight fasting.</b> Giving no fluids after the overnight fast leads to dehydration, especially in those who have had mechanical bowel preparation; the patient may experience discomfort, drowsiness and dizziness on standing. [[K7 s. 2102]]</li>
<li><b>Time before induction.</b> The US and other national guidelines reported by K7 allow clear fluids up to two hours before induction of anaesthesia in patients at low risk of pulmonary aspiration. [[K7 s. 2102]] In healthy volunteers, magnetic resonance studies have supported the safety of giving clear fluids, carbohydrate drinks or both at this time. [[K7 s. 2102–2103]]</li>
<li><b>The diabetic group studied.</b> This practice has also been tried in patients with uncomplicated type 2 diabetes mellitus, and no finding suggesting an increase in aspiration risk was identified. [[K7 s. 2103]]</li>
<li><b>Difficulty in practice.</b> Despite clinical studies showing that prolonged fasting impairs recovery, orders to take nothing by mouth (NPO) after midnight persist, and compliance with evidence-based fasting recommendations remains low. [[K7 s. 2103]]</li></ul>
<details class="kl24a-yorum"><summary>Is the stomach expected to hold no fluid at all after two hours?</summary><p>The result measured in the MRI study is the volume of fluid remaining in the stomach; the comparison point is the gastric volume of volunteers after overnight fasting. [[K7 s. 2102–2103]] That the volume found two hours after the drink was similar to this value contributes to the safety assessment. [[K7 s. 2102–2103]] When explaining the interval to the patient, instead of taking midnight as the starting point, count backwards from the planned induction of anaesthesia. [[K7 s. 2102–2103]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl24a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl24a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>You are at the consultation before open colorectal surgery. The patient asks, "Can't I even drink water after midnight?" How do you explain the aspiration risk, the nutrition plan and the other preparations to the patient and family? [[K7 s. 2099–2103]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Assess the aspiration risk; if it is low, explain that clear fluids are allowed up to two hours before induction. [[K7 s. 2102]]</li>
<li>If bowel preparation is planned, explain the possibility of dehydration and dizziness on standing. [[K7 s. 2102]]</li>
<li>If maltodextrin is planned, state the amount, the timing relative to induction and the reason for drinking it quickly. [[K7 s. 2102]]</li>
<li>Review functional status, ongoing beta blocker or statin treatment, and support for stopping smoking or giving up alcohol. [[K7 s. 2101–2102]]</li>
<li>Discuss with the patient and family, in their own language, the goals of early mobilisation, pain control and return to oral feeding. [[K7 s. 2099–2100]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Place induction at the end of the timeline; mark separately the cut-off for clear fluids in patients at low risk of aspiration and the maltodextrin example from the book. [[K7 s. 2102]]</div>
<div class="note plain"><b>Follow-up questions.</b> Would you expect the same metabolic benefit in minimally invasive surgery? [[K7 s. 2102]] Apart from the discharge date, which two clinical outcomes would you monitor? [[K7 s. 2098]]</div></section>
<section class="wrap blk ders-sec" id="kl24a-ozet"><h2>Summary</h2><ul class="ozet">
<li>ERAS rests on the accumulation of small gains at different stages of care. [[K7 s. 2096]]</li>
<li>The severity of complications and readmission provide information that the discharge date alone cannot. [[K7 s. 2098]]</li>
<li>In the preoperative consultation, involve the patient and family in the plan, and assess functional status, treatments and habits. [[K7 s. 2100–2102]]</li>
<li>Judge the clear fluid limit by aspiration risk, and the metabolic benefit expected from a carbohydrate drink by the type of surgery. [[K7 s. 2102]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/23h">← Abdominal wall blocks (TAP, rectus sheath and quadratus lumborum)</a><a href="#/dersler/klinik/24b">Next: Intraoperative ERAS strategies: stress response, regional anaesthesia and goal-directed fluid therapy →</a></nav></section>`,
};
