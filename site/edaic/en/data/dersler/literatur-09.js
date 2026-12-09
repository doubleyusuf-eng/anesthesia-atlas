VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const ref = n => '[[L10 s. ' + n + ']]';
  const p = (n, s) => '<p>' + s + ' ' + ref(n) + '</p>';
  const liste = (n, satirlar) => '<ul>' + satirlar.map(s => '<li>' + s + ' ' + ref(n) + '</li>').join('') + '</ul>';
  function tablo(n, basliklar, satirlar) {
    return '<table class="lt09-tablo"><thead><tr>' + basliklar.map(s => '<th scope="col">' + s + '</th>').join('') +
      '</tr></thead><tbody>' + satirlar.map(s => {
        const hucreler = s.split('|');
        return '<tr>' + hucreler.map((v,i) => i === 0 ? '<th scope="row">' + v + '</th>' : '<td>' + v + (i === hucreler.length - 1 ? ' ' + ref(n) : '') + '</td>').join('') + '</tr>';
      }).join('') + '</tbody></table>';
  }
  const bolumler = [
    ['risk','Identify the risk'], ['azalt','Reduce the risk'], ['koru','Prophylaxis in adults'], ['tedavi','Rescue and discharge'],
    ['cocuk','Decision-making in children'], ['kurum','Institutional implementation'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];
  function sekil(ad, baslik) {
    return '<div class="viz"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="lt09_' + ad + '"></div><p class="viz-cap"></p></div>';
  }
  VERI.sorular['lt09-1'] = {
    no:1, kagit:'Paper B · Perioperative medicine', kok:'Assess risk and prophylaxis in adults.', kaynak:ref(2),
    onermeler:[
      {t:'Two Apfel factors place the patient in the high-risk group.',d:false,n:'One or two factors indicate moderate risk, and three or four indicate high risk. [[L10 s. 2]]'},
      {t:'Nausea in the recovery unit adds one point to the PDNV score.',d:true,n:'The five-component post-discharge risk score includes nausea in recovery. [[L10 s. 3]]'},
      {t:'The recommended time for prophylactic dexamethasone in adults is induction.',d:true,n:'4–8 mg IV is given at induction; the evidence for dose and timing is A1. [[L10 s. 4]]'},
      {t:'A carbohydrate drink offers greater protection against PONV than clear fluid.',d:false,n:'No additional benefit was shown in this comparison (C1). [[L10 s. 4]]'},
      {t:'The half-life of palonosetron is about 40 hours.',d:true,n:'The long half-life helps explain the late effect of a single dose. [[L10 s. 4]]'}
    ]
  };
  VERI.sorular['lt09-2'] = {
    no:2, kagit:'Paper B · Perioperative medicine', kok:'Decide how to manage PONV that develops after prophylaxis.', kaynak:ref(7),
    onermeler:[
      {t:'For rescue, a pharmacological class different from the one used for prophylaxis is chosen.',d:true,n:'The panel\'s first choice is rescue treatment from a different class. [[L10 s. 7]]'},
      {t:'A scopolamine patch is suitable for rapid rescue treatment.',d:false,n:'The patch has a slow onset of action, so it is unsuitable for acute rescue treatment. [[L10 s. 7]]'},
      {t:'If an alternative drug is available, repeating the same short-acting drug takes priority once six hours have elapsed.',d:false,n:'A repeat dose may be considered only if more than six hours have passed and there is no alternative. [[L10 s. 7]]'},
      {t:'Amisulpride 10 mg was found effective when ondansetron prophylaxis had failed.',d:true,n:'The level of evidence for this use is A3. [[L10 s. 8]]'},
      {t:'Giving a second dose of palonosetron in the PACU is recommended.',d:false,n:'The panel advises against repeating long-acting palonosetron in the recovery unit. [[L10 s. 7]]'}
    ]
  };
  VERI.sorular['lt09-3'] = {
    no:3, kagit:'Paper B · Paediatric anaesthesia', kok:'Assess the approach to preventing vomiting in children.', kaynak:ref(11),
    onermeler:[
      {t:'In a child with no risk factors the panel recommends observation without drugs.',d:false,n:'For this group the panel recommends single-agent prophylaxis, preferably with ondansetron or dexamethasone. [[L10 s. 11]]'},
      {t:'In the POVOC calculation, strabismus surgery counts as one point.',d:true,n:'The type of surgery is one of the four criteria. [[L10 s. 9]]'},
      {t:'When prophylactic ondansetron 0.1 mg/kg is given to a child, the upper limit is 4 mg.',d:true,n:'In the paediatric dose table the evidence level for this regimen is A1. [[L10 s. 10]]'},
      {t:'In a child with one or two risk factors, ondansetron and dexamethasone can be used together.',d:true,n:'The panel recommends two agents in this risk group. [[L10 s. 11]]'},
      {t:'With three or more risk factors, priority is given to reducing the baseline risk.',d:true,n:'Risk reduction is intensified together with two agents; data supporting a routine third agent are limited. [[L10 s. 11]]'}
    ]
  };
  SAYFALAR['dersler/literatur/09'] = {
    grup:'dersler', eyebrow:'Current literature · International PONV consensus group (supported by ASER, endorsed by SAMBA and other societies) · 2026',
    baslik:'Fifth consensus guidelines for PONV',
    lede:'Which drug do you choose for a patient who develops nausea in recovery despite prophylaxis? The answer is determined by the preoperative risk assessment and the class of the antiemetics already given. [[L10 s. 7]]',
    html:`
<nav class="wrap ders-nav" aria-label="Lesson sections">${bolumler.map(([id,ad]) => '<button type="button" data-scroll="lt09-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt09-risk"><h2>1. Identify the patient's PONV risk</h2>
<div class="note"><b>Guideline details</b>
${p(1,'The executive summary, by Gan TJ, Jin Z, Ayad S and colleagues from an international multidisciplinary consensus group, was published in Anesthesia &amp; Analgesia, 2026, volume 143, issue 3 (497–513).')}
${p(1,'The scope extends from the prevention of postoperative nausea and vomiting (PONV) to post-discharge nausea and vomiting (PDNV) in adults and children undergoing surgery.')}
${p(2,'The literature search followed Cochrane principles, reporting followed PRISMA 2020 and PRISMA-S, and the evidence was graded using the ASA acute pain system from the previous edition.')}
${p(2,'The seven main headings report the panel consensus, while the grades made up of a letter and a number refer to the relevant finding in the text or to the dose and timing in the table.')}
${p(1,'The update addresses new risk factors, choice of combination, paediatric management, cost of care and enhanced recovery programmes together.')}
</div>
<ul>
<li>One point each for PONV: female sex, non-smoking, history of PONV or motion sickness, postoperative opioid use. [[L10 s. 2]]</li>
<li>One point each for PDNV: female sex, age under 50 years, history of PONV, opioid use in the PACU, nausea in the PACU. [[L10 s. 3]]</li>
</ul>
${sekil('risk','How do the risks of PONV and PDNV change as the Apfel score rises?')}
${p(2,'For Recommendation 1, risk assessment tools and risk-stratified protocols reduce the incidence of PONV (B1).')}
${p(2,'In the Apfel calculation, female sex, non-smoking, previous PONV or motion sickness, and postoperative opioid use are one point each.')}
${p(2,'A patient with a score of zero is at low risk, one or two at moderate risk, and at least three at high risk.')}
${p(2,'Scores rising from zero to four correspond to a PONV probability of about 10%, 20%, 40%, 60% and 80%.')}
${p(2,'Reminder systems can improve adherence to the risk-based algorithm, but overlooked risk factors and different interpretation of the criteria can lead to incomplete prophylaxis.')}
${p(2,'Wider use of multimodal prophylaxis makes sense especially as data on antiemetic safety in perioperative doses increase, and is compatible with a well-implemented risk protocol.')}
<h3>What information completes the patient's score?</h3>
${liste(2,[
'Bariatric surgery, laparoscopic cholecystectomy, urological procedures and knee arthroplasty are associated with increased risk (B1).',
'Breast surgery and gynaecological and obstetric procedures are also taken into account in risk assessment.',
'In observational series, ASA physical status III has been associated with a lower probability of PONV, and high haemoglobin and haematocrit with less PONV (B1).',
'For haematocrit, the most discriminating value found in one study is >39.3%; higher risk was observed as the neutrophil/lymphocyte and platelet/lymphocyte ratios increased (B1).',
'In a matched analysis PONV was lower in those with a body mass index >25 and >30 kg/m², whereas patients undergoing bariatric surgery form a high-risk group (B1).',
'Avoiding intraoperative hypotension (B1) and goal-directed haemodynamic management (A1) may reduce the risk.'
])}
${p(3,'Adding new variables to the population-level model is not expected to improve prediction, but raised intracranial pressure or wiring of the jaw may worsen the individual consequences of vomiting.')}
${p(3,'Genetic differences related to CYP2D6 and to serotonin, dopamine and acetylcholine receptors may be related to risk and drug response; how they would be included in scoring is unclear.')}
${p(3,'Patients of low socioeconomic status have been observed to receive fewer antiemetics even after other factors are taken into account; standard care may reduce differences in access to treatment.')}
${p(3,'Although the incidence of PONV in pregnant women receiving general anaesthesia for non-obstetric surgery was similar to that in non-pregnant women, they were given less prophylaxis.')}
<h3>How does the risk change after discharge?</h3>
${p(3,'Because a discharged patient has no access to a rapid-acting intravenous (IV) antiemetic or to direct care, PDNV is an important risk.')}
${p(3,'The PDNV score gives one point each for female sex, age under 50 years, history of PONV, opioid use in the PACU and nausea in the PACU.')}
${p(3,'The approximate PDNV probabilities for scores of zero to five are 10%, 20%, 30%, 50%, 60% and 80%, respectively.')}
${p(3,'Previous nausea after discharge, duration of surgery, antiemetic use in the PACU and pain after going home may also be related.')}
</section>
<section class="wrap blk ders-sec" id="lt09-azalt"><h2>2. Reduce the baseline risk with the anaesthetic plan</h2>
${p(3,'Recommendation 2 aims to reduce the risk created by anaesthetic maintenance and analgesia before choosing an antiemetic.')}
<ul>
<li>Options for maintenance and analgesia include propofol TIVA, multimodal analgesia that reduces opioid consumption, and regional techniques. [[L10 s. 3]]</li>
<li>Other options are additional crystalloid and the use of sugammadex when reversing neuromuscular block. [[L10 s. 3–4]]</li>
</ul>
${sekil('azalt','Propofol maintenance and crystalloid support')}
${p(3,'The risk of a patient given total intravenous anaesthesia (TIVA) with propofol alone is comparable to that of a patient given volatile anaesthesia plus a 5-HT₃ antagonist or droperidol (A1).')}
${p(3,'Propofol TIVA or a subhypnotic propofol infusion is also effective when combined with another antiemetic (A2).')}
<h3>Under what conditions is an analgesic technique useful?</h3>
${liste(3,[
'Paracetamol (A1), intraoperative ketamine (A1) and an esmolol infusion (A2) are options in the analgesic plan that reduce the PONV risk.',
'The benefit of lidocaine infusion has been shown in laparoscopic abdominal procedures and cannot be generalised to other surgery (A1).',
'Non-steroidal anti-inflammatory drugs and cyclo-oxygenase-2 inhibitors reduce the risk (A1), but when choosing a non-selective agent in gastrointestinal surgery the possibility of anastomotic leak is considered.',
'Low-dose gabapentinoids, with pregabalin <300 mg or gabapentin <900 mg daily, reduced the PONV risk even when significant analgesia was not shown (A1).',
'Opioid-free anaesthesia reduces PONV compared with opioid-based anaesthesia (A1), but its relative benefit against multimodal analgesia that reduces opioid consumption is uncertain.',
'Epidural analgesia reduces the risk (A1), but compared with an epidural using local anaesthetic alone, the risk is higher with a mixture that also contains an opioid (B1).',
'Transversus abdominis plane block (A1), quadratus lumborum block (A1) and continuous wound infiltration (A3) before abdominal surgery are other options.'
])}
${p(3,'Maintenance with nitrous oxide increases the PONV risk (A1); when used only during emergence, no change in risk has been shown (A3).')}
${p(4,'Using sugammadex when reversing neuromuscular block reduces the incidence and severity of PONV, especially in the PACU (A1).')}
${p(4,'Additional crystalloid reduces early and late PONV (A1); in major surgery lasting longer than three hours, colloid may be more effective (A1).')}
${p(4,'In gastrectomy patients, stroke-volume-guided fluid therapy reduced both PONV and antiemetic requirement (A3).')}
${p(4,'A carbohydrate drink gave no additional benefit over clear fluid (C1), and perioperative supplemental oxygen also did not reduce the risk in a review of randomised trials (C1).')}
</section>
<section class="wrap blk ders-sec" id="lt09-koru"><h2>3. Give prophylaxis with two interventions to an adult at risk</h2>
${p(4,'Recommendation 3 asks for two interventions in an adult with any risk of PONV.')}
<ul>
<li>Example combination: dexamethasone 4–8 mg at induction and ondansetron 4 mg at the end of surgery. [[L10 s. 4–5]]</li>
</ul>
${sekil('koru','How many agents are chosen in an adult at risk?')}
${p(8,'Figure 2 shows two agents plus measures to reduce baseline risk for patients with one or two risk factors. For those with at least three factors, it shows three or four agents plus measures to maximise risk reduction.')}
${p(6,'The panel finds the clinical evidence for adding a third or fourth agent limited, and particularly emphasises addressing all modifiable risk factors in a high-risk patient.')}
${p(7,'In this decision, staffing and equipment requirements and cost are weighed together with the consequences vomiting would have for that patient.')}
<h3>Dose and timing in adult prophylaxis</h3>
${p(4,'In Table 1 the dose and the time of administration are graded separately, for some drugs only the dose is graded, and not every evidence-based option has an FDA-approved PONV indication.')}
${tablo(4,['Drug','Prophylactic dose · evidence','Time of administration'],[
'Aprepitant|40–80 mg orally or 32 mg IV · A1|Induction · A2',
'Amisulpride|5 mg IV · A2|According to product information',
'Dexamethasone|4–8 mg IV · A1|Induction · A1',
'Dimenhydrinate|25–50 mg IV · A1|Time not specified; 62.5 mg may be considered depending on the available preparation',
'Droperidol|0.625 mg IV · A1|End of surgery · A1',
'Ephedrine|0.5 mg/kg intramuscular (IM) · A2|Not specified in the table',
'Granisetron|0.1–3 mg IV · A1|End of surgery · A1',
'Haloperidol|0.5 mg to below 2 mg, IM or IV · A1|Not specified',
'Metoclopramide|10 mg · A1|According to product information',
'Ondansetron|4 mg IV or 16 mg orally disintegrating tablet · A1|IV at the end of surgery (A1), oral tablet 1 hour before induction',
'Palonosetron|0.075 mg IV · A1|According to product information',
'Promethazine|6.25 mg · A2|Not specified',
'Ramosetron|0.3 mg IV · A1|End of surgery · A2',
'Rolapitant|70–200 mg orally · A3|Induction',
'Scopolamine|Transdermal patch · A1|The evening before or 2 hours before surgery · A1',
'Tropisetron|2 mg IV · A1|Before induction'
])}
<h3>Duration of action and side effects when choosing a drug</h3>
${p(4,'Serotonin 5-HT₃ receptor antagonists generally prevent vomiting better than nausea, and headache is a common side effect.')}
${p(4,'Ondansetron is given by slow IV administration; as a single agent it has been found more effective than dexamethasone and to have fewer side effects than prochlorperazine or droperidol.')}
${p(4,'In a retrospective series of 32,737 patients given ondansetron, including 4,331 patients with a baseline QTc >450 ms, no torsades de pointes or death directly attributable to the drug was seen.')}
${p(4,'The half-life of palonosetron is 40 hours; it prevents 24-hour PONV better than a single dose of ondansetron and has an effect similar to ondansetron repeated every eight hours.')}
${p(4,'In obese patients, palonosetron 1 microgram/kg has been reported to be possibly more effective, but the recommended standard dose is 0.075 mg.')}
${p(4,'Granisetron 2–3 mg was found more effective than ondansetron, especially in late PONV, while ramosetron 0.3 mg was superior to ondansetron 4 mg and similar or superior to 8 mg.')}
${p(4,'Tropisetron is superior to ondansetron in preventing postoperative vomiting (POV) (A1), while palonosetron is more effective in late PONV.')}
${p(5,'Dexamethasone is one of the five most effective single agents for preventing vomiting (A1), and the antiemetic and analgesic benefit of the 8 mg dose appears the most favourable.')}
${p(5,'A single dose of dexamethasone up to 8 mg did not increase the risk of wound or systemic infection, including in patients with diabetes (A1).')}
${p(5,'In diabetes the transient rise in glucose is about 2 mmol/L (36 mg/dL), and no association has been shown between this rise and impaired wound healing.')}
${p(5,'Amisulpride is effective in prophylaxis at 5 mg (A2); 10 mg is the rescue dose recommended by the FDA and is effective in patients who received prophylaxis other than a dopamine antagonist (A3).')}
${p(5,'Up to an IV dose of 10 mg, alone or in combination, no clinically significant QTc prolongation or extrapyramidal side effects were seen.')}
${p(5,'Droperidol carries a boxed warning for the risk of sudden cardiac death, but in a retrospective evaluation of more than 20,000 patients no increase in polymorphic ventricular tachycardia or death was seen with 0.625 mg.')}
${p(5,'At antiemetic doses the effect of droperidol on the QT interval is similar to that of ondansetron, and giving the two drugs together did not increase the reported risk of QT prolongation.')}
${p(5,'In the 0.5–2 mg IV range the efficacy and QT effect of haloperidol are similar to those of 5-HT₃ antagonists (A1) and it is more effective than dexamethasone (A3); giving it at induction or at the end of surgery did not change 24-hour efficacy.')}
${p(5,'Although metoclopramide 10 mg is effective alone (A1), it is weaker than the other antiemetics, adds little to a combination, and the panel recommends its use in prophylaxis only when no other dopamine antagonist is available.')}
${p(5,'In caesarean section under spinal anaesthesia, the intraoperative antiemetic effect of metoclopramide given after cord clamping started more quickly than that of dexamethasone.')}
${p(5,'Oral olanzapine 10 mg is effective when added to multimodal prophylaxis (A1), but its sedative effect is taken into account in the discharge plan. [[L10 s. 9]]')}
${p(5,'The half-life of aprepitant is about 40 hours and it is particularly effective against vomiting; there is no study directly comparing 40 mg with 80 mg.')}
${p(5,'Fosaprepitant, given by slow infusion, is a prodrug, whereas the 32 mg IV lipid emulsion of aprepitant is given over 30 seconds and occupies 97% of receptors within 5 minutes.')}
${p(5,'For POV, aprepitant alone has been found superior to 5-HT₃ antagonists and similar to some combinations (A1); clinical data for rolapitant, with a half-life of 180 hours, are limited.')}
${p(5,'Vestipitant is expected to show efficacy similar to the agents in its class, while casopitant was removed from the recommendations because it is not widely available worldwide.')}
${p(5,'Dimenhydrinate is an effective prophylactic (A1), but the optimal dose and timing are not certain; drowsiness, dizziness, headache and dry mouth have been reported.')}
${p(5,'Promethazine 6.25 mg shows benefit in both prophylaxis and rescue; sedation and, especially, skin necrosis with IV extravasation of concentrated solutions matter in the choice.')}
${p(6,'The scopolamine patch reduces the PONV risk in the first 24 hours (A1); it can cause visual disturbance, dry mouth and dizziness, and the risk of urinary retention may increase, especially after urogynaecological surgery.')}
<h3>How is a combination chosen?</h3>
${p(6,'Efficacy in preventing vomiting in the first 24 hours has been shown for an NK₁ antagonist with a 5-HT₃ antagonist, an NK₁ antagonist with dexamethasone, and a 5-HT₃ antagonist with dexamethasone.')}
${p(6,'Not every pair targeting different receptors gives the same result, and data showing that the dose can be reduced when drugs are used together are limited.')}
${tablo(7,['Drug combination','Evidence for the combination'],[
'Dexamethasone + 5-HT₃ antagonist|Ondansetron, granisetron and palonosetron A1, ramosetron and tropisetron A2. Dexamethasone 4–8 mg was used with palonosetron; evidence for a reduced need for rescue was found to be weak.',
'Methylprednisolone + 5-HT₃ antagonist|A3 with tropisetron or palonosetron.',
'Aprepitant + 5-HT₃ antagonist|A1 with ondansetron, ramosetron or palonosetron.',
'Other NK₁-based regimens|With aprepitant and dexamethasone, the number needed to treat (NNT) to prevent one PONV event in the first 24 hours is 3.8 (A1). For aprepitant 80 mg orally or fosaprepitant 150 mg the NNT is 6 (A1); use as a fourth antiemetic is A3.',
'Droperidol + 5-HT₃ antagonist|A3 with ondansetron, granisetron, tropisetron or palonosetron.',
'Other serotonin antagonist regimens|Ondansetron + haloperidol A1, ondansetron + betahistine A2, midazolam + ramosetron A3, haloperidol + dexamethasone + ondansetron A2.',
'Regimens containing a dopamine antagonist|Amisulpride (5 mg IV or 25 mg orally) + a non-dopaminergic antiemetic A2, droperidol + dexamethasone A2, droperidol + propofol A3.',
'Haloperidol or olanzapine|Haloperidol + dexamethasone A2, haloperidol + midazolam A3; with oral olanzapine 10 mg as the third agent the NNT for 24-hour PONV is 4 (A2).',
'Other options|Diphenhydramine 0.4 mg/kg + ondansetron 4 mg A3, dexamethasone + dimenhydrinate A3, propofol + dexamethasone A2.',
'Acupoint stimulation with drugs|Stimulation of PC6, LI4 or ST36, or acupuncture, added to 1–3 antiemetics A2; the number needed to treat varies.'
])}
${p(6,'Dexmedetomidine reduces PONV (A1) and postoperative pain, but bradycardia, hypotension and sedation may delay discharge from the recovery unit.')}
${p(6,'Ephedrine 0.5 mg/kg IM given towards the end of surgery is effective, especially early, and may be less protective than dexamethasone.')}
${p(6,'Although perioperative benzodiazepines reduce the risk (A1), the optimal dose and timing are not known, and because of sedation the panel does not recommend their use solely for PONV prophylaxis.')}
${p(6,'Stimulation of the sixth point on the pericardium meridian (PC6) may show a benefit similar to pharmacological prophylaxis, and efficacy has been shown when added to a 5-HT₃ antagonist and dexamethasone (A1).')}
${p(6,'Placing neuromuscular monitor electrodes over the median nerve may reduce early PONV, especially with tetanic stimulation.')}
${p(6,'Peppermint aromatherapy was not found superior to placebo, isopropyl alcohol reduced the need for additional rescue (A1), and lemon aromatherapy started on the morning of surgery showed benefit in one study (A3).')}
${p(6,'Although ginger preparations may reduce nausea, no benefit has been shown for vomiting; data for chewing gum as rescue are limited, and it does not appear effective in prophylaxis.')}
</section>
<section class="wrap blk ders-sec" id="lt09-tedavi"><h2>4. Treat PONV if prophylaxis was not given or has failed</h2>
${p(7,'Recommendation 4 asks for antiemetic treatment for a patient with PONV who has had no prophylaxis or whose prophylaxis has failed; there is little published evidence on rescue treatment.')}
<ul>
<li>Palonosetron, aprepitant and fosaprepitant are not repeated in the PACU. Because of its slow onset, the scopolamine patch is not suitable for rescue. [[L10 s. 7]]</li>
</ul>
${sekil('tedavi','First rescue choice if PONV develops in recovery')}
${p(7,'In a patient in whom prophylaxis has failed, a switch is made to another pharmacological class; it cannot be assumed that every drug effective in prophylaxis will be equally successful in rescue.')}
${p(7,'Only if no alternative exists and more than six hours have passed since the last dose may a second dose of a 5-HT₃ antagonist or butyrophenone be considered.')}
${p(7,'Long-acting aprepitant, fosaprepitant and palonosetron should not be given again in the PACU, and transdermal scopolamine is unsuitable for acute rescue treatment because of its slow onset.')}
${p(7,'For patients who have received no prior antiemetic, effective options include ondansetron 4–8 mg or droperidol 1–1.25 mg (A3).')}
${p(8,'In this situation the efficacy of metoclopramide 10 mg is limited (A2), whereas propofol 20–40 mg is effective in established PONV (A3).')}
${p(8,'When symptoms develop despite ondansetron, switching to another 5-HT₃ antagonist showed no additional benefit over either a repeat dose of ondansetron or placebo (A3, low certainty).')}
${p(8,'In the same situation promethazine 6.25 mg (B1, low certainty) or amisulpride 10 mg (A3) is effective, and sedation that may delay discharge is also taken into account in the choice.')}
${p(5,'As rescue, haloperidol 1 mg and ondansetron 4 mg showed a similar effect, but sedation was greater in the haloperidol group.')}
<h3>The first two days at home</h3>
${p(8,'A patient at high risk of PDNV should be given a long-acting prophylactic antiemetic before discharge (B1).')}
${p(9,'With palonosetron, both PDNV and the need for additional antiemetics decreased on the first and second days after surgery.')}
${p(9,'Oral olanzapine may reduce the risk after discharge, but sedation is more frequent, while orally disintegrating tablets are an option the patient can use at home.')}
${p(9,'Orally disintegrating ramosetron taken regularly on the first and second days at home reduced PDNV (A3).')}
</section>
<section class="wrap blk ders-sec" id="lt09-cocuk"><h2>5. Predict vomiting risk in children, reduce it and choose prophylaxis</h2>
${p(9,'Recommendation 5 covers risk prediction, risk reduction and prophylaxis in children. In young children who find it difficult to report nausea, the main focus is postoperative vomiting (POV).')}
<ul>
<li>Figure 4 shows a single agent for a child with no risk factors and two agents for one or two factors. [[L10 s. 12]]</li>
<li>With three or more factors, give two agents and minimise modifiable risks. [[L10 s. 12]]</li>
</ul>
${sekil('cocuk','What vomiting risk do the VPOP and POVOC scores correspond to?')}
<h3>Criteria of the two paediatric models</h3>
${p(9,'In the POVOC model, surgery lasting ≥30 minutes, age ≥3 years, strabismus surgery, and a history of POV in the child or PONV in the family each add one point.')}
${p(9,'As the POVOC total rises from zero to four, the predicted probability of vomiting is 9%, 10%, 30%, 55% and 70%, respectively.')}
${p(9,'In the VPOP model, age >3 but <6 years scores one point, age 6–13 years inclusive scores two points, and age >13 years scores one point. All other ages score zero.')}
${p(9,'Vomiting or motion sickness in the child or a family history of PONV, anaesthesia >45 minutes, more than one opioid dose and high-risk surgery are one point each.')}
${p(9,'The high-risk surgeries for VPOP are tympanoplasty, tonsillectomy and strabismus surgery; scores of 0–6 correspond to vomiting probabilities of about 5%, 6%, 13%, 21%, 36%, 48% and 52%, respectively.')}
${p(9,'Post-pubertal female sex, use of anticholinesterases and use of a volatile anaesthetic instead of TIVA are assessed separately; individual classification made with these additional factors does not give a definite percentage.')}
<h3>From risk to prophylaxis</h3>
${liste(11,[
'In a child with no risk factors, single-agent prophylaxis, preferably with ondansetron or dexamethasone, is recommended; in both models the absolute risk difference between zero and one factor is small.',
'Use two agents for children with one or two risk factors. The best-studied combination is ondansetron and dexamethasone.',
'For children with at least three risk factors, give two agents and reduce baseline risk as far as possible. Evidence for routinely adding a third drug is inconclusive.',
'The possible benefit of adding scopolamine or diphenhydramine to ondansetron and dexamethasone in a high-risk child rests on a single retrospective study that used historical controls.'
])}
${p(12,'The paediatric algorithm shows a 5-HT₃ antagonist, dexamethasone and propofol TIVA among the first options, and aprepitant, droperidol, anticholinergics and antihistamines among the other options.')}
${p(12,'If a child vomits despite prophylaxis, choose a rescue antiemetic from a different class from the drug used for prophylaxis.')}
${p(8,'The FDA warns against cutting the transdermal scopolamine patch for use in children.')}
${tablo(10,['Prophylaxis in children','Dose by body weight and maximum single dose','Evidence'],[
'Ondansetron|0.1 mg/kg, maximum 4 mg|A1','Dolasetron|0.35 mg/kg, maximum 12.5 mg|A2','Granisetron|0.04 mg/kg, maximum 0.6 mg|A2',
'Palonosetron|0.5–1.5 micrograms/kg|A2','Tropisetron|0.1 mg/kg, maximum 2 mg|A1','Droperidol|10–15 micrograms/kg, maximum 1.25 mg|A1',
'Dimenhydrinate|0.5 mg/kg, maximum 25 mg|A1','Dexamethasone|0.15 mg/kg, maximum 4 mg|A1','Aprepitant|3 mg/kg, maximum 125 mg|A3'
])}
${p(10,'Safety and efficacy are well defined for ondansetron 0.05–0.1 mg/kg (A1); caution is needed in children with pre-existing cardiac conduction abnormalities.')}
${p(10,'The range of dexamethasone studied is 0.1–0.5 mg/kg (A1), but going above 0.15 mg/kg and a maximum of 4 mg has not been shown to give additional clinical benefit.')}
${p(10,'Clinical data for aprepitant in children are scarce; in adolescents, weight-based dosing produced plasma concentrations similar to those achieved with the fixed adult dose (A3).')}
${p(10,'The ondansetron and dexamethasone pair is more effective than a single agent (A1); data are more limited for tropisetron with dexamethasone or ondansetron with droperidol (A3).')}
${p(11,'Droperidol with dexamethasone was found less effective than ondansetron with dexamethasone (A3).')}
<h3>Evidence for modifiable factors in children</h3>
${p(9,'Propofol TIVA reduces both POV and PONV rates compared with inhalational anaesthesia combined with single-agent prophylaxis (A1); with volatile maintenance, a subhypnotic propofol infusion of <100 micrograms/kg/min may also be considered.')}
${p(9,'More liberal fluid administration was found beneficial compared with standard fluid (A1), but because the volumes used in studies differed, the optimal regimen could not be determined.')}
${p(9,'A carbohydrate drink reduced the risk compared with standard fasting and showed no difference when compared with flavoured water of the same volume.')}
${p(9,'Intraoperative maintenance infusion of 5% dextrose is less effective than ondansetron (A3); in a small randomised study, early oral fluids in the PACU reduced both opioid requirement and PONV (A3).')}
${p(10,'Studies on the protective effect of neuraxial and regional techniques are heterogeneous; the choice is made according to the type of surgery and the individual risk of the child.')}
${p(10,'The certainty of the evidence that lidocaine may reduce POV is very low, no benefit has been shown for PONV, and the effect of a bolus plus infusion may be similar to dexamethasone monotherapy.')}
${p(10,'In strabismus surgery IV paracetamol reduces PONV (A2); data for other paediatric surgery are limited.')}
${p(10,'Intranasal dexmedetomidine premedication reduces PONV compared with intranasal midazolam or clonidine (A1), and in strabismus surgery IV dexmedetomidine also reduces the oculocardiac reflex (A1).')}
${p(10,'Oral clonidine premedication is superior to midazolam or placebo (A1); most of these findings come from strabismus surgery.')}
${p(10,'Increasing the inspired oxygen fraction, giving fentanyl 10–15 minutes before the end of adenotonsillectomy rather than at the end, or placing a pack in the hypopharynx showed no benefit for PONV.')}
${p(11,'Acupuncture and acupressure may reduce early vomiting, especially when acupuncture is applied before surgery; although the review was classed as A1, the certainty of the evidence is very low.')}
${p(10,'Early nausea may decrease with PC6 stimulation, long-term effects are variable (A1), and isopropyl alcohol aromatherapy has been reported to give short-term relief (B2).')}
</section>
<section class="wrap blk ders-sec" id="lt09-kurum"><h2>6–7. Build prophylaxis and timely rescue into the care pathway</h2>
${p(11,'Recommendation 6 calls for clinical teams to implement multimodal prevention and ensure timely rescue treatment when symptoms develop (panel consensus).')}
<ul>
<li>In the clinical care pathway, multimodal prevention and timely rescue treatment are planned together. [[L10 s. 11]]</li>
<li>In an enhanced recovery programme, in addition to antiemetics, propofol TIVA, hydration, opioid-sparing analgesia and regional techniques are considered. [[L10 s. 11]]</li>
</ul>
${sekil('kurum','Timely rescue in the recovery unit')}
${p(11,'When assessing cost, the institution considers patient safety, care experience, quality of life, functional recovery, and staff and space utilisation together.')}
${p(11,'For the patient, an additional visit fee is a direct cost, while lost income and the resources spent by the carer are indirect costs; inequalities in access to treatment may increase both.')}
${p(11,'Sharing department-level cost data with the team makes it easier to take cost into account when choosing drugs, and availability also shapes the practitioner\'s habits.')}
${p(11,'Although the clinical effect of non-drug interventions is in most cases modest, they may be cost-effective and may be underused in practice.')}
${p(11,'Recommendation 7 asks that general multimodal antiemetic prophylaxis be included in the enhanced recovery programme, and that propofol TIVA, adequate hydration, analgesia that reduces opioid consumption and regional anaesthesia also be considered (panel consensus).')}
${p(11,'An institutional recovery protocol can facilitate adherence to the PONV algorithm, so that both the incidence of PONV and the cost of care may fall.')}
<h3>Which questions are on the research agenda?</h3>
${p(13,'The panel identifies the relationship between individual risk and each of the following as a research topic: genetic predisposition, inflammatory markers, GLP-1 receptor agonists and surgical techniques.')}
${p(13,'When new combinations are studied, drug interactions and side effects should be monitored along with synergy; the lack of data in the elderly, children and pregnant women is particularly emphasised.')}
${p(13,'Home symptom monitoring with wearable devices, patient-reported recovery measures and cost-effectiveness in resource-limited settings are suggested topics for future studies.')}
<div class="note"><h3>How it differs from the book</h3><p><a href="#/dersler/klinik/28b">Clinical 28b · Routine recovery and PONV</a></p>
${p(4,'Where the clinical lesson discusses routine prophylaxis, this guideline defines protection with two interventions in an adult at risk as an explicit recommendation.')}
${p(4,'In place of the 4–10 mg IV dexamethasone range in the clinical lesson, the guideline gives 4–8 mg IV at induction for adult prophylaxis (dose and timing A1).')}
${p(4,'In place of the 0.625–1.25 mg IV droperidol range in the clinical lesson, the prophylaxis table specifies a 0.625 mg IV dose at the end of surgery (dose and timing A1).')}
${p(7,'A decision criterion is added to the PACU drug options in the clinical lesson: after failed prophylaxis the class is changed, and a short-acting drug from the same class may be considered only if there is no alternative and more than six hours have passed.')}
${p(11,'The separate algorithm for children defines a single agent when there is no risk factor, two agents with one or two factors, and with three or more, intensive risk reduction together with two agents.')}
</div></section>
<section class="wrap blk ders-sec" id="lt09-p1"><h2>Part I · True or false?</h2>
<div data-viz="mtf" data-q="lt09-1"></div><div data-viz="mtf" data-q="lt09-2"></div><div data-viz="mtf" data-q="lt09-3"></div></section>
<section class="wrap blk ders-sec" id="lt09-p2"><h2>Part II · SOE 3</h2>
<div class="card soe-soru"><h3>Nausea after day-case surgery</h3><p>Consider a 42-year-old non-smoking woman who vomited after a previous operation and for whom you plan postoperative opioids. Despite dexamethasone at induction and ondansetron at the end of surgery, she develops nausea in the PACU. How do you change your plan?</p></div>
<ol class="iskelet">
<li>She has four Apfel risk factors, so I use the high-risk branch. Her estimated risk is about 80%. [[L10 s. 2]]</li>
<li>I lower the baseline risk with propofol TIVA, multimodal analgesia that reduces opioid consumption, and a suitable regional technique. [[L10 s. 3]]</li>
<li>The adult algorithm shows 3–4 agents for patients with ≥3 risk factors. [[L10 s. 8]] Because the evidence for a third or fourth agent is limited, I intensify risk reduction. [[L10 s. 6]]</li>
<li>I check the classes already given; for example, after failed ondansetron prophylaxis I consider amisulpride 10 mg IV (A3). [[L10 s. 8]]</li>
<li>I include opioid use and nausea in the PACU in the PDNV calculation, and if the risk is high I plan long-acting protection before discharge (B1). [[L10 s. 3]][[L10 s. 8]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the adult risk branches; next to the arrow from failed prophylaxis to rescue, write the previous drug class and the six-hour condition. [[L10 s. 7]][[L10 s. 8]]</div>
<h3>Possible follow-up questions</h3><ul><li>Which two rescue doses can you name for a patient who has had no prophylaxis?</li><li>What is your decision on a repeat dose in the PACU if palonosetron has been given?</li><li>In the same algorithm, if the patient were a child, how many agents would you choose with ≥3 risk factors?</li></ul></section>
<section class="wrap blk ders-sec" id="lt09-ozet"><h2>Key recommendations to remember</h2>
<ul class="ozet"><li>In adults, predict PONV using the Apfel score and PDNV with a separate score that also uses recovery information. [[L10 s. 2]][[L10 s. 3]]</li>
<li>Choose the anaesthetic technique and analgesia so as to reduce the baseline risk. [[L10 s. 3]]</li>
<li>In an adult at risk use two interventions; in high risk, keep in mind the limited evidence for additional agents. [[L10 s. 4]][[L10 s. 6]]</li>
<li>If prophylaxis fails, give rescue treatment from a different class and do not repeat a long-acting drug in the PACU. [[L10 s. 7]]</li>
<li>In children give one agent with zero factors, two agents with one or two factors, and with three or more give two agents and maximise risk reduction. [[L10 s. 12]]</li>
<li>Build multimodal prophylaxis into the enhanced recovery protocol and ensure timely access to rescue treatment. [[L10 s. 11]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="09"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/08">← ESAIC 2024: postoperative delirium</a><a href="#/dersler/literatur/10">Next: PROSPECT 2026: pain management after caesarean section →</a></nav></section>`
  };
})();
