VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const K8A = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['olum', 'Maternal mortality'],
    ['htn', 'Hypertensive disorders'],
    ['trombosit', 'Thrombocytopenia'],
    ['vwd', 'vWD and thrombophilia'],
    ['heparin', 'Anticoagulation'],
    ['solunum', 'Obesity and lung disease'],
    ['kalp', 'Heart disease'],
    ['ppkmp', 'PPCM'],
    ['noro', 'Neurology and opioids'],
    ['makat', 'Breech and version'],
    ['acil', 'Obstetric emergencies'],
    ['cerrahi', 'Non-obstetric surgery'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/33c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 33 · Lesson 33c · Miller supplement',
    baslik: 'Rare comorbidities in pregnancy, coagulopathies, heart disease and peripartum cardiomyopathy (PPCM)',
    lede: `In a pregnant woman with a coexisting disease, two questions shape the plan: is a neuraxial block safe, and can the circulation cope with the demands of delivery? ${K8('469–471')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33c-olum">
  <h2>Why do mothers die?</h2>
  <p class="intro">During the period covered by Miller, haemorrhage, hypertensive disorders and sepsis were the leading causes worldwide. ${K8(472)} In the USA in 2006–2010, cardiovascular disease ranked first. ${K8(472)} The K7 data are in <a href="#/dersler/klinik/18a">Lesson 18a</a>.</p>
  ${sekil('olum', 'Causes of pregnancy-related deaths in the USA, 2006–2010', `The percentages come from the book. Only the causes listed there are shown. ${K8(472)}`)}
  <ul>
    <li><b>World:</b> In 2015 about 303,000 mothers died; about 99% were in developing regions. ${K8(472)} Measurement is difficult because many deaths are not counted. ${K8(472)}</li>
    <li><b>USA:</b> In the period studied the rate fell worldwide but rose in the USA. ${K8(472)} The cause is not fully known; advanced maternal age, obesity, caesarean delivery and pre-existing disease are possible factors. ${K8(472)} In this series the risk was highest in non-Hispanic Black women. ${K8(472)}</li>
    <li><b>Change over time (USA):</b> Deaths due to haemorrhage, hypertensive disease, embolism and anaesthetic complications fell. ${K8(472)} Deaths due to cardiovascular disease and infection rose. ${K8(472)}</li>
    <li><b>UK, 2014–2016:</b> 57% of deaths have indirect causes; the largest single cause is heart disease. ${K8(472)} Among direct deaths, thromboembolism, obstetric haemorrhage and suicide lead. ${K8(472)} The mortality rate in Asian women was twice that in White women and in Black women it was five times that in White women. ${K8(472)} Sepsis is among the leading causes both here and in the USA. ${K8(472)}</li>
    <li><b>Safety bundles:</b> They have been prepared for postpartum haemorrhage, venous thromboembolism and severe hypertension. ${K8(472)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-htn">
  <h2>Hypertensive disorders: review the diagnostic criteria</h2>
  <p class="intro">Pre-eclampsia can now be diagnosed without proteinuria. ${K8(469)} New hypertension accompanied by a single severe feature is enough. ${K8(469)} Pathophysiology, magnesium and the anaesthetic plan are in <a href="#/dersler/klinik/18d">Lesson 18d</a>.</p>
  ${sekil('tani', 'Hypertension after 20 weeks: which diagnosis?', `Confirmed measurements are assumed in a previously normotensive pregnant woman. For readings exactly at the cut-offs, see the current thresholds below. ${K8(469)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Term</th><th scope="col">Criterion</th></tr></thead>
    <tbody>
      <tr><td>Gestational hypertension</td><td>In a previously normotensive pregnant woman, after 20 weeks SBP &gt;140 or DBP &gt;90 mm Hg; no proteinuria and no severe features. ${K8(469)}</td></tr>
      <tr><td>Pre-eclampsia</td><td>The same pressure criterion + &gt;300 mg protein in 24 hours or protein/creatinine ≥0.3. If there is no proteinuria, new hypertension + one severe feature. ${K8(469)}</td></tr>
      <tr><td>Severe hypertension (Miller’s diagnostic criterion)</td><td>SBP ≥160 or DBP ≥110 mm Hg on two occasions at least 4 hours apart, while on bed rest. ${K8(469)}</td></tr>
      <tr><td>Severe features of organ dysfunction</td><td>Platelets &lt;100,000/µL; liver enzymes twice normal, right upper quadrant pain; creatinine &gt;1.1 mg/dL or doubling in the absence of other kidney disease; pulmonary oedema; new cerebral or visual disturbance. ${K8(469)}</td></tr>
      <tr><td>HELLP</td><td>Haemolysis + elevated liver enzymes + low platelets. ${K8(469)}</td></tr>
      <tr><td>Eclampsia</td><td>Pre-eclampsia + seizure. ${K8(469)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The table follows Miller’s edition. The interactive tool uses current thresholds (SBP ≥140 or DBP ≥90 mm Hg, proteinuria ≥300 mg/24 h). Persistent SBP ≥160 or DBP ≥110 mm Hg requires urgent treatment, without waiting four hours.</div>
  <p>In 2013 two criteria were removed from the definition of severity: massive proteinuria (&gt;5 g/24 h) and fetal growth restriction. The term “mild pre-eclampsia” was also abandoned. ${K8(469)} Pre-eclampsia may later be superimposed on chronic hypertension. ${K8(469)}</p>
  <ul>
    <li><b>Frequency:</b> Hypertensive disorders occur in 5–10% of pregnancies and pre-eclampsia in 3%. ${K8(469)} According to the World Health Organization, hypertensive disorders are the second most common cause of maternal death (14%). ${K8(469)}</li>
    <li><b>Trend:</b> Pre-eclampsia may be increasing with maternal age and obesity. ${K8(469)} Antenatal care and prophylactic magnesium, on the other hand, have reduced the risk of eclampsia. ${K8(469)}</li>
    <li><b>Cause:</b> The cause of pre-eclampsia is unknown. ${K8(469)} Placental insufficiency is thought to cause widespread endothelial dysfunction through anti-angiogenic factors such as sFlt. ${K8(469)} Fetal genetic and environmental factors may play a part. ${K8(469)}</li>
    <li><b>Danger:</b> Cerebral haemorrhage, pulmonary oedema, coagulopathy. ${K8(469)} To prevent intracranial haemorrhage, Miller lists IV labetalol, IV hydralazine or oral nifedipine. ${K8(469)}</li>
    <li><b>Anaesthetic caution:</b> Airway oedema makes intubation difficult; atony is more frequent after magnesium use. ${K8(469)} Methylergometrine can cause a hypertensive crisis. ${K8(469)} Because of catecholamine sensitivity, give adrenergic drugs with care. ${K8(469)}</li>
    <li><b>Neuraxial block:</b> Check the platelet count both before the block and before the catheter is removed. ${K8(469)} Coagulopathy is a contraindication. ${K8(469)} Despite the concern about hypotension, spinal anaesthesia is safe in pre-eclampsia. ${K8(469)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-trombosit">
  <h2>Thrombocytopenia: what should the count be for an epidural?</h2>
  <p class="intro">There is no platelet count that is accepted as universally safe. ${K8(470)} Most anaesthetists find a count above 100,000/mm³ safe; recent publications say that lower thresholds may also be safe. ${K8(470)}</p>
  ${sekil('trombosit', 'Platelet count and the upper limit of epidural haematoma risk', `The columns are not the observed haematoma rate but the upper limit of the 95% confidence interval. ${K8(470)}`)}
  <p>The data come from 1524 pregnant women with platelets below 100,000/mm³ (a systematic review and retrospective cases from 14 institutions). ${K8(470)} No epidural haematoma needing surgical decompression was found. ${K8(470)} The high upper limit at low counts shows that the risk cannot be excluded. ${K8(470)}</p>
  <p>The risk of spinal haematoma is lower in pregnant women than in older people. ${K8(469)} Even so, in one study 68% of patients who developed a spinal haematoma after neuraxial block had a pre-existing coagulopathy. ${K8(469)}</p>
  <div class="cols">
    <div class="card"><h3>Why has it fallen?</h3><p>Thrombocytopenia occurs in 10% of pregnancies; in normal pregnancy the count already falls by about 10%. ${K8(469)} Most cases arising in pregnancy are benign gestational thrombocytopenia. ${K8(469)} After 20 weeks, exclude HELLP. ${K8(469)} Autoimmune thrombocytopenia, antiphospholipid syndrome and liver disease are less common. ${K8(469)}</p></div>
    <div class="card"><h3>Can it be raised?</h3><p>In some types of severe disease, glucocorticoids and IV immunoglobulin can raise the count. ${K8('469–470')} The effect takes a few days; the delivery plan is made accordingly. ${K8('469–470')} ITP and TTP: <a href="#/dersler/klinik/33b">Lesson 33b</a>.</p></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> SOAP (2021) considers the haematoma risk very low at ≥70,000/µL in gestational thrombocytopenia, immune thrombocytopenia or thrombocytopenia due to hypertensive disorders when there is no additional bleeding risk. Contrary to Miller’s absolute statement, protamine partly reverses the anti-Xa effect of enoxaparin.</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-vwd">
  <h2>von Willebrand disease and thrombophilia</h2>
  <p class="intro">In pregnancy the von Willebrand factor (vWF) level generally rises. ${K8(470)} For this reason, in type 1 the problem often eases spontaneously in the third trimester, whereas in type 3 it does not. ${K8(470)} The threshold for prophylactic treatment is 50 IU/dL. ${K8(470)} A general account of the disease is in <a href="#/dersler/klinik/33b">Lesson 33b</a>.</p>
  ${sekil('vwf', 'vWF during pregnancy: types 1, 2 and 3', `The curves show pretreatment levels. The vessel diagram illustrates a possible response. The 50 IU/dL threshold and the patterns for each type come from the book. ${K8(470)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Type</th><th scope="col">Defect</th><th scope="col">Approach at delivery</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Partial reduction in the amount of vWF</td><td>In the third trimester the level is typically &gt;50 IU/dL; prophylaxis is generally not needed. ${K8(470)} Desmopressin can trigger vWF release. ${K8(470)}</td></tr>
      <tr><td>2</td><td>vWF dysfunction</td><td>Increased release does not correct the functional defect. ${K8(470)} The response is assessed according to the subtype. ${K8(470)}</td></tr>
      <tr><td>3</td><td>vWF almost absent</td><td>vWF replacement is almost always needed before delivery. ${K8(470)}</td></tr>
    </tbody></table></div>
  <p>The risk of bleeding is high both during and after delivery. ${K8(470)} Because the subtypes respond differently to treatment, haematological tests should guide the plan. ${K8(470)} If the factor level and platelet count are normal, regional anaesthesia can be used. ${K8(470)}</p>
  <h3>Predisposition to clotting</h3>
  <p>Hormonal changes make deep vein thrombosis and pulmonary embolism more frequent in pregnancy. ${K8(470)} The main risk factors are factor V Leiden, prothrombin G20210A, deficiencies of protein S, protein C or antithrombin, and antiphospholipid antibodies. ${K8(470)}</p>
  <p>Factor V is a cofactor for factor Xa in the formation of thrombin. ${K8(470)} Activated protein C cannot readily break down the Leiden variant; the cofactor persists, resulting in hypercoagulability. ${K8(470)} Long-term treatment may be needed in deep vein thrombosis or pulmonary embolism. ${K8(470)} Carriers of the Leiden variant may continue anticoagulation in pregnancy for prophylaxis or treatment. ${K8(470)} A brief interruption of treatment is planned for the block and delivery. ${K8(470)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-heparin">
  <h2>Timing of the block in a pregnant woman taking anticoagulants</h2>
  <p class="intro">A prosthetic heart valve, some forms of congenital heart disease, pulmonary hypertension and cardiomyopathy may require anticoagulation. ${K8(471)} Because its effect can be adjusted quickly, heparin is used late in pregnancy and until delivery. ${K8(471)} An interruption is planned to prevent new thrombosis. ${K8(471)} The general guideline is in <a href="#/dersler/klinik/22b">Lesson 22b</a>.</p>
  ${sekil('heparin', 'How many hours have passed since the last dose?', `According to the SOAP decision aid for urgent neuraxial procedures. The drug concentration in the vessel is schematic. ${K8(468)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Drug</th><th scope="col">Waiting time</th><th scope="col">Laboratory</th></tr></thead>
    <tbody>
      <tr><td>IV unfractionated heparin (UFH)</td><td>Stopped 4–6 hours before the procedure</td><td>PTT or ACT should be normal before the block and before catheter removal. ${K8(471)}</td></tr>
      <tr><td>Subcutaneous (SC) UFH, low dose: 5,000 U, 2–3×/day</td><td>4–6 hours</td><td>If the time has not elapsed, the block can be done when aPTT is normal or anti-Xa is undetectable. ${K8(468)}</td></tr>
      <tr><td>SC UFH, intermediate dose: 7,500 or 10,000 U, 2×/day (total ≤20,000 U/day)</td><td>≥12 hours</td><td>Once the time has elapsed, a normal aPTT or undetectable anti-Xa supports low risk. ${K8(468)} Otherwise weigh the risks. ${K8(468)}</td></tr>
      <tr><td>SC UFH, high dose: &gt;10,000 U per dose or &gt;20,000 U per day</td><td>≥24 hours</td><td>Once the time has elapsed, look for a normal aPTT or undetectable anti-Xa. ${K8(468)} Before 24 hours there is very little data. ${K8(468)}</td></tr>
      <tr><td>Low molecular weight heparin (LMWH), low dose: enoxaparin &lt;40 mg 1×/day or 30 mg 2×/day; dalteparin 5,000 U 1×/day</td><td>≥12 hours ${K8(468)}</td><td rowspan="3">Miller recommends deciding by dose and time rather than by routine testing. ${K8(471)} For protamine, see the thrombocytopenia note above. ${K8(471)}</td></tr>
      <tr><td>LMWH, intermediate dose: between the two</td><td>Data are insufficient to recommend a specific interval between 12 and 24 hours. ${K8(468)}</td></tr>
      <tr><td>LMWH, high dose: enoxaparin 1 mg/kg 2×/day or 1.5 mg/kg 1×/day; dalteparin 120 U/kg 2×/day or 200 U/kg 1×/day</td><td>≥24 hours ${K8(468)}</td></tr>
      <tr><td>Warfarin (if it was not possible to switch to IV heparin)</td><td>The drug is stopped; wait until values return to normal</td><td>PT normal, INR &lt;1.5. ${K8(471)}</td></tr>
    </tbody></table></div>
  <p>In Figure 62.5, to which Miller refers on p. 471, a once-daily dose of exactly 40 mg enoxaparin is not classified, and the intermediate-dose examples overlap. ${K8(468)} The interactive tool does not define these cut-offs. For the block and catheter removal, consider the single dose and the daily total together. ${K8(471)}</p>
  <p>If the condition is not met, the decision does not depend on a single number. ${K8(468)} Weigh the risk of spinal epidural haematoma against the risk of general anaesthesia and a difficult airway, taking clinical urgency and comorbidities into account. ${K8(468)}</p>
  <p>NSAIDs alone do not increase the risk of spinal haematoma, but may increase it together with another anticoagulant. ${K8(471)} If labour starts before the block is safe, IV remifentanil or nitrous oxide (N₂O) is considered (<a href="#/dersler/klinik/18a">Lesson 18a</a>). ${K8(471)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-solunum">
  <h2>Obesity and lung disease: a narrowing safety margin</h2>
  <p class="intro">Pregnancy increases minute ventilation, reduces oxygen reserve and makes the airway oedematous. ${K8('470–471')} Obesity and lung disease shrink this narrow margin further. ${K8('470–471')}</p>
  ${sekil('astim', 'What changes in a pregnant woman as asthma severity increases?', `Prospective follow-up of 1739 pregnant women with asthma. ${K8(471)}`)}
  <ul>
    <li><b>Asthma:</b> It is the most common respiratory disease in pregnancy. ${K8(471)} It is characterised by reversible obstruction, airway hyperresponsiveness and inflammation. ${K8(471)} Bronchodilators and anti-inflammatory drugs are generally safe for the fetus; do not stop them. ${K8(471)} Asthma is associated with caesarean delivery, gestational diabetes, abruption and bleeding. ${K8(471)} Anaesthetic management: <a href="#/dersler/klinik/05a">Lesson 05a</a>.</li>
    <li><b>Community-acquired pneumonia:</b> Among non-obstetric infections it is the most common cause of maternal death. ${K8(471)} It can lead to preterm birth even with antibiotic treatment. ${K8(471)} In the 2009 H1N1 epidemic, pregnant women had a high risk of hospital and intensive care admission and of death. ${K8(471)}</li>
    <li><b>Aspiration:</b> The gastro-oesophageal junction relaxes and the uterus enlarges. ${K8(471)} Before general anaesthesia, strict fasting, an antacid and rapid sequence intubation are recommended. ${K8(471)}</li>
    <li><b>Cystic fibrosis:</b> A mutation in the CFTR gene affects the lungs, pancreas, bowel and hepatobiliary system. ${K8(471)} In the reported series, 216 pregnancies were seen in 24,000 women. ${K8(471)} Multidisciplinary care is needed in pregnancy. ${K8(471)} Miller draws attention to respiratory limitation and diabetes in pregnancy. ${K8(471)} For autosomal recessive inheritance and the mechanism of the disease, see <a href="#/dersler/klinik/33a">Lesson 33a</a>.</li>
  </ul>
  <h3>Maternal obesity (pre-pregnancy body mass index, BMI ≥30 kg/m²)</h3>
  <ul>
    <li><b>Mother and baby:</b> It is associated, together with metabolic syndrome, with gestational diabetes, macrosomia, prolonged labour and caesarean delivery. ${K8(470)} The risk of death from caesarean delivery is higher in obese women. ${K8(470)}</li>
    <li><b>Airway:</b> Sleep apnoea is more common. ${K8(470)} There is a risk of hypoventilation after systemic opioids and of difficult intubation. ${K8(470)}</li>
    <li><b>Morbid obesity:</b> The first stage is prolonged and the risk of operative delivery increases. ${K8(470)} Request an anaesthetic consultation early, whatever the mode of delivery. ${K8(470)}</li>
    <li><b>Epidural:</b> Placement is more difficult and takes longer. ${K8(470)} Repeat placement is likely because of inadequate analgesia or failure to achieve a bilateral block. ${K8(470)}</li>
  </ul>

</section>

<section class="wrap blk ders-sec" id="kl33c-kalp">
  <h2>Heart disease: reduce the haemodynamic load of delivery</h2>
  <p class="intro">The plan takes into account three overlapping changes: the patient’s lesion, the physiology of pregnancy and delivery, and the effect of the anaesthetic itself. ${K8(470)} Grouping of lesions by circulatory resistance is in <a href="#/dersler/klinik/18d">Lesson 18d</a>.</p>
  ${sekil('kalp', 'Labour pain, epidural and α-agonist', `The curves show direction, not measurements. ${K8(470)}`)}
  <p>Epidural analgesia is recommended for pregnant women with heart disease. ${K8(470)} It reduces catecholamine release; it abolishes the pain-induced rise in cardiac output and the tachycardia. ${K8(470)} The cost is a fall in afterload. ${K8(470)} A carefully titrated α-adrenergic agonist may be needed to prevent tachycardia and ischaemia. ${K8(470)}</p>
  <div class="cols">
    <div class="card"><h3>Factors that raise risk</h3><ul>
      <li>Pulmonary hypertension ${K8(470)}</li><li>Severe left ventricular outflow tract obstruction ${K8(470)}</li><li>Moderate–severe mitral stenosis ${K8(470)}</li><li>Cyanotic congenital heart disease ${K8(470)}</li><li>Previous stroke, low ejection fraction, aortopathy, symptoms of heart failure ${K8(470)}</li></ul>
      <p>Valve regurgitation is generally better tolerated than valve stenosis. ${K8(470)}</p></div>
    <div class="card"><h3>Classify risk and assess the need for referral</h3><p>The system that best predicts maternal morbidity and mortality appears to be the modified WHO (mWHO) classification. ${K8(470)} The class helps determine the resources required and the need for referral to tertiary care. ${K8(470)}</p>
      <p><b>Monitoring:</b> If there is a history of tachyarrhythmia or haemodynamics are impaired, a 5-lead ECG or intra-arterial pressure monitoring may be added. ${K8(470)}</p></div>
  </div>
  <p>For caesarean delivery, the technique is chosen to suit the patient. ${K8(470)} Heart disease alone is not a barrier to regional anaesthesia; it should be considered in most patients. ${K8(470)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-ppkmp">
  <h2>Peripartum cardiomyopathy (PPCM): when the pump falls short</h2>
  <p class="intro">PPCM is one of the underlying causes of heart failure. ${K8A(979)} In the US series, cardiomyopathy accounted for 11.8% of pregnancy-related deaths. ${K8(472)}</p>
  ${sekil('ppkmp', 'The heart and its support as ejection fraction falls', `The heart failure model does not make a diagnosis of PPCM. Volumes and flows are schematic. The EF 41–49% range and the VA-ECMO criterion are taken from Miller. ${K8A(979)} ${K8(1139)}`)}
  <ul>
    <li><b>Suspect:</b> Dyspnoea, fatigue and fluid retention are the main clinical features of heart failure. ${K8A(979)}</li>
    <li><b>Classify:</b> In systolic failure (HFrEF), left ventricular function is markedly impaired. ${K8A(979)} Miller calls an EF of 41–49% “borderline preserved EF”. ${K8A(979)}</li>
    <li><b>Grade function (NYHA):</b> I, no limitation of ordinary activity; II, slight limitation; III, symptoms with little exertion but not at rest; IV, symptoms even at rest. ${K8A(979)}</li>
    <li><b>Perioperative implications:</b> In 174 heart failure patients undergoing non-cardiac surgery, EF &lt;30% was associated with an increased risk of death, myocardial infarction or exacerbation (adjusted odds ratio 4.88). ${K8A(979)}</li>
    <li><b>Delivery and anaesthesia:</b> The heart disease plan applies: epidural analgesia if appropriate, afterload monitoring and referral to tertiary care according to risk. ${K8(470)} If she is taking an anticoagulant, plan the timing of the block in advance. ${K8(471)}</li>
    <li><b>Cardiogenic shock:</b> If organ hypoperfusion persists despite two inotropes and substantial vasopressor support, venoarterial extracorporeal membrane oxygenation (VA-ECMO) is considered. ${K8(1139)} PPCM is explicitly on this list. ${K8(1139)}</li>
  </ul>
  <p>The absolute contraindications to VA-ECMO are acute intracranial haemorrhage or massive stroke, active bleeding and severe aortic regurgitation. ${K8(1139)} It should not be started if there is no prospect of recovery or permanent treatment. ${K8(1139)}</p>
  <div class="note plain"><b>Atlas note.</b> PPCM is heart failure that generally develops at the end of pregnancy or in the months after delivery without another cause being found, with a left ventricular EF below 45%. In mWHO 2.0, previous PPCM is classified as class III if residual left ventricular dysfunction is at most mild and as class IV if it is more severe (pulmonary arterial hypertension, severe mitral stenosis and severe ventricular dysfunction [EF &lt;30% or NYHA III–IV] are also class IV).</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-noro">
  <h2>Multiple sclerosis, neurofibromatosis and opioid dependence</h2>
  <p class="intro">In multiple sclerosis the question is the concentration of the drug; in neurofibromatosis it is whether there is a tumour in the path of the needle. ${K8(471)}</p>
  ${sekil('nf', 'The path of the epidural needle in neurofibromatosis', `Tumour and entry levels are schematic. ${K8(471)}`)}
  <p><b>Neurofibromatosis</b> is autosomal dominant, seen in 1 in 3000 people. ${K8(471)} It causes café-au-lait spots, cutaneous neurofibromas, Lisch nodules in the iris, bone abnormalities, and spinal and cranial nerve tumours. ${K8(471)} Under the influence of hormones, tumours may grow in pregnancy. ${K8(471)}</p>
  <p>Whether neuraxial anaesthesia is contraindicated because of vascular spinal tumours is debated. ${K8(471)} Epidural haematoma has been reported in a pregnant woman with a spinal tumour. ${K8(471)} Before the block, know the location of the lesion and the current symptoms; do not advance the needle into the tumour. ${K8(471)}</p>
  <p><b>Multiple sclerosis</b> is common in young women. ${K8(471)} Relapses decrease in pregnancy and increase in the first 3 months after delivery compared with the pre-pregnancy year. ${K8(471)} That demyelination may increase local anaesthetic toxicity is a theoretical concern. ${K8(471)} Worsening after a block has been reported, but relapses are part of the natural course of the disease. ${K8(471)}</p>
  <p>Give the lowest effective concentration and avoid vasoconstrictors. ${K8(471)} Some authors recommend the epidural route over the intrathecal route. ${K8(471)} Anaesthesia in multiple sclerosis: <a href="#/dersler/klinik/09b">Lesson 09b</a>.</p>
  <h3>Opioid dependence</h3>
  <ul>
    <li><b>Burden:</b> In one study, 14% of American women had been prescribed an opioid at least once during pregnancy. ${K8(472)} Misuse and dependence are associated with abruption, oligohydramnios, prolonged hospital stay and maternal death. ${K8(472)}</li>
    <li><b>Neonatal abstinence syndrome (NAS):</b> The central nervous system is overstimulated; autonomic, gastrointestinal and respiratory function is disturbed. ${K8(472)} Drug treatment and a long stay are often needed. ${K8(472)}</li>
    <li><b>Maintenance:</b> Both methadone and buprenorphine can cause NAS; symptoms may be milder with buprenorphine. ${K8(472)}</li>
    <li><b>Pain:</b> Peripartum control is difficult. ${K8(472)} Multimodal treatment is recommended for both vaginal delivery and caesarean delivery. ${K8(472)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-makat">
  <h2>Breech presentation, external version and twins</h2>
  <p class="intro">Breech presentation, in which the buttocks or lower limb present first, is the most common abnormal presentation. ${K8(472)} It is seen in about a quarter of pregnancies before 28 weeks; most fetuses turn to a cephalic presentation by 34 weeks, and 3–4% are breech at term. ${K8(472)}</p>
  ${sekil('ecv', 'External cephalic version: how does the fetus turn?', `The turn is schematic. ${K8(472)}`)}
  <p>Neuraxial anaesthesia increases the success of version. ${K8(472)} Unlike an analgesic concentration, an anaesthetic concentration relaxes the abdominal wall. ${K8(472)} Even so, in a randomised double-blind study, increasing the bupivacaine dose from 2.5 mg to 5, 7.5 and 10 mg did not change success. ${K8(472)}</p>
  <p>Overall success is about 60%. ${K8(472)} Because of the risk of abruption, fetal bradycardia, membrane rupture and emergency delivery, an anaesthetist should be on hand. ${K8(472)} K7 data: <a href="#/dersler/klinik/18d">Lesson 18d</a>.</p>
  <p><b>Multiple pregnancy:</b> Delivery is often by caesarean because of the possibility of cord entanglement and head entrapment. ${K8(472)} Twins may be delivered vaginally. ${K8(472)} If the second baby is not cephalic, an epidural provides relaxation and analgesia for version or manual extraction. ${K8(472)} It also eases the move to instrumental delivery and emergency caesarean. ${K8(472)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-acil">
  <h2>Obstetric emergencies and maternal arrest</h2>
  <p class="intro">In most emergencies the mother bleeds, the fetus becomes distressed, or both; preparation and team communication are essential. ${K8(472)} In uterine inversion, the anaesthetist first relaxes the uterus, then makes it contract once it is back in place. ${K8('475–476')}</p>
  ${sekil('inversiyon', 'Uterine inversion: first relax, then contract', `Tone and bleeding are schematic. ${K8('475–476')}`)}
  <p><b>Uterine inversion</b> occurs in about 0.04% of deliveries; it causes hypotension, pain and severe bleeding. ${K8(475)} Risk factors are pulling too hard on the cord before the placenta separates, atony, a fundal placenta and placenta accreta. ${K8(475)}</p>
  <ol>
    <li>Stop all uterotonics immediately and start fluid resuscitation. ${K8(475)}</li>
    <li>Depending on haemodynamics, relax the uterus with IV glyceryl trinitrate or a volatile anaesthetic. ${K8(475)}</li>
    <li>If it cannot be replaced, if relaxation is inadequate, or if there is pain or haemodynamic compromise, move to the operating theatre: rapid sequence intubation, then a volatile anaesthetic. ${K8('475–476')} Laparotomy is rarely needed. ${K8('475–476')}</li>
    <li>Once the uterus is back in place, explore the cavity for perforation, tears and retained products; restart the uterotonic. ${K8(476)}</li>
  </ol>

  <h3>Shoulder dystocia</h3>
  <p>After the head is delivered, the shoulders become stuck in the mother’s pelvis. ${K8(475)} It is associated with prolonged pregnancy, induction, obesity, a large fetus and slow progress through the 8–10 cm phase of cervical dilatation. ${K8(475)} The association with epidural analgesia is not causal. An epidural provides relaxation and analgesia for rescue manoeuvres. ${K8(475)}</p>
  ${sekil('mcroberts', 'McRoberts manoeuvre and suprapubic pressure', `The thighs are pressed against the abdomen and pressure is applied just above the pubis. ${K8(475)}`)}
  <p>In the Gaskin manoeuvre the mother is placed on her hands and knees; a dense epidural motor block may prevent this. ${K8(475)} If the manoeuvres fail, pushing the fetal head back and emergency caesarean delivery may be needed. ${K8(475)} The risk of postpartum haemorrhage and fourth-degree tear increases. ${K8(475)}</p>

  <h3>Other emergencies</h3>
  <p>For the management of postpartum haemorrhage, see <a href="#/dersler/klinik/18d">Lesson 18d</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Condition</th><th scope="col">What Miller adds</th></tr></thead>
    <tbody>
      <tr><td>Amniotic fluid embolism (AFE)</td><td>1.7–7.7 per 100,000 deliveries. ${K8(475)} Hypotension, respiratory distress, hypoxia, disseminated intravascular coagulation (DIC), altered consciousness, collapse. ${K8(475)} It is now thought to be an anaphylactoid reaction rather than an embolism. ${K8(475)} Fetal squamous cells are also found in healthy pregnant women; there is no diagnostic test, and the diagnosis is made by exclusion. ${K8(475)}</td></tr>
      <tr><td>AFE mimics and treatment</td><td>Venous air embolism, pulmonary embolism, cardiac dysfunction, massive haemorrhage, aspiration. ${K8(475)} The priorities are oxygenation, haemodynamic support and correction of coagulopathy. ${K8(475)} Early diagnosis and aggressive resuscitation can improve the outcome for mother and fetus. ${K8(475)} Details: <a href="#/dersler/klinik/18d">Lesson 18d</a>.</td></tr>
      <tr><td>Cord prolapse</td><td>0.1–0.6%. It may develop when the membranes rupture. ${K8(475)} In sudden fetal bradycardia, seeing or feeling the cord below the presenting part confirms the diagnosis. ${K8(475)} The risk increases with transverse lie, breech, multiple pregnancy, a long cord and polyhydramnios. ${K8(475)} The presenting part is pushed back until emergency caesarean delivery. ${K8(475)} If the fetal heart rate (FHR) is reassuring, epidural or spinal anaesthesia may be used. General anaesthesia is usually used if the fetus is at risk. ${K8(475)}</td></tr>
      <tr><td>Birth canal tear and haematoma</td><td>Vaginal, cervical and perineal tears are the most common injuries of vaginal delivery. ${K8(476)} A haematoma conceals bleeding; the first sign may be hypotension and tachycardia. ${K8(476)} Even a small unnoticed tear can bleed heavily. ${K8(476)} Retroperitoneal haematoma is rare but life-threatening and requires surgical exploration. ${K8(476)} Start resuscitation immediately. ${K8(476)} Choose local, neuraxial or general anaesthesia according to haemodynamics. ${K8(476)}</td></tr>
      <tr><td>Refractory obstetric haemorrhage</td><td>Uterine balloon, compression suture, vessel ligation, embolisation if the patient can be transported. ${K8(475)} Their success rates are similar (85–90%); if they fail or cannot be used, hysterectomy. ${K8(475)}</td></tr>
      <tr><td>Cell salvage</td><td>Especially useful when autologous blood is limited or the patient refuses blood products; cost-effective in massive haemorrhage. ${K8(475)} Variable numbers of fetal red cells enter the maternal circulation. Give anti-D to an Rh-negative mother as soon as possible in conjunction with the Kleihauer-Betke test. ${K8(475)}</td></tr>
    </tbody></table></div>

  <h3>Cardiac arrest in pregnancy</h3>
  <p>The protocol is the same as for other adults; the difference is compression of the great vessels by the uterus. ${K8(476)} Place the patient supine, push the uterus to the side by hand and establish vascular access above the diaphragm. ${K8(476)} Oxygenation and ventilation come before preventing aspiration. ${K8(476)} An experienced person performs the laryngoscopy. ${K8(476)}</p>
  <p>Miller aims for delivery within 5 minutes by caesarean at the scene if circulation does not return in 4 minutes. ${K8(476)} For calling the team at the moment of arrest and for preparation, see <a href="#/dersler/resus/02b">Resuscitation 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-cerrahi">
  <h2>Non-obstetric surgery in pregnancy: maintain appropriate CO₂ levels and maternal positioning</h2>
  <p class="intro">Non-obstetric surgery is needed in 0.75–2% of pregnant women; the most common causes are appendicitis, cholecystitis, trauma and cancer. ${K8(476)} The case and the teratogen timeline are in <a href="#/dersler/klinik/18e">Lesson 18e</a>.</p>
  ${sekil('etco2', 'What do hyperventilation and the supine position do to placental flow?', `The change in flow is schematic; the target of 28–32 mm Hg and the 20th week are from the book. ${K8(476)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Step</th><th scope="col">What to do</th></tr></thead>
    <tbody>
      <tr><td>Timing</td><td>Postpone elective surgery until after delivery; do not avoid necessary intervention because the woman is pregnant. ${K8(476)} The second trimester is preferred because organogenesis is complete and the risk of preterm labour is lower than in the third trimester. ${K8(476)}</td></tr>
      <tr><td>Technique</td><td>Regional if possible; the local anaesthetic requirement is reduced in pregnancy. ${K8(476)} The team must be experienced in the technique and the mother willing to stay awake. ${K8(476)}</td></tr>
      <tr><td>General anaesthesia</td><td>Aspiration prophylaxis, optimal preoxygenation, rapid sequence induction. ${K8(476)} Avoid hypoxia and hypotension. ${K8(476)} End-tidal CO₂ (ETCO₂) 28–32 mm Hg. ${K8(476)} Awake extubation. ${K8(476)}</td></tr>
      <tr><td>Uterus and fetus</td><td>Left uterine displacement after 20 weeks. ${K8(476)} Consider intraoperative fetal monitoring; monitor FHR and uterine tone after surgery. ${K8(476)} If there are contractions, tocolysis is sometimes appropriate. ${K8(476)}</td></tr>
      <tr><td>Analgesia</td><td>Provide adequate postoperative analgesia. ${K8(476)}</td></tr>
    </tbody></table></div>
  <h3>Do drugs harm the fetus?</h3>
  <p>All general anaesthetics cross the placenta, but at standard doses they have not been shown to be teratogenic in humans. ${K8(476)} Surgery has not been found to be associated with major birth defects. ${K8(476)} The risk of preterm labour or miscarriage may rise slightly, especially in abdominal surgery. ${K8(476)}</p>
  <p>In rodents and primates, volatile anaesthetics, propofol and ketamine have caused neuronal apoptosis and lasting behavioural disorders. ${K8(476)} In humans, rapid synapse development continues from before birth until 2 years of age, but the data are conflicting: the effect of anaesthesia cannot be separated from the effect of the disease that required it. ${K8(476)}</p>
  <p>In 2016 the FDA warned about repeated or prolonged general anaesthesia in children under 3 years and in the third trimester. ${K8(476)} There is also concern that the warning may delay necessary surgery and cause harm. ${K8(476)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on coagulopathy, anticoagulation, heart disease and obstetric emergencies.</p>
  <div data-viz="mtf" data-q="kl33c-1"></div>
  <div data-viz="mtf" data-q="kl33c-2"></div>
  <div data-viz="mtf" data-q="kl33c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A 33-year-old pregnant woman with a diagnosis of cardiomyopathy presents in labour at 37 weeks. She has breathlessness on exertion and an ejection fraction of 35%. She takes enoxaparin 1 mg/kg twice daily, the last dose 14 hours ago. The platelet count is 92,000/mm³. She wants labour analgesia. How do you assess her and what do you plan?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Name the risk:</strong> A low EF and symptoms of heart failure raise the risk of major morbidity and mortality. ${K8(470)} With cardiology, obstetrics and anaesthesia, I would determine the mWHO class and ask about tertiary care facilities. ${K8(470)}</li>
    <li><strong>Timing of the block:</strong> On this high-dose LMWH regimen, 14 hours is not enough. ${K8(468)} A further 10 hours are needed to reach at least 24 hours. ${K8(468)} I would not shorten the interval with routine testing or protamine. ${K8(471)}</li>
    <li><strong>Platelets:</strong> At 70,000–100,000/mm³ the upper limit of haematoma risk is 0.2%; these data do not exclude the risk of concurrent anticoagulation. ${K8(470)} If the count fell after 20 weeks, I would exclude pre-eclampsia and HELLP. ${K8(469)}</li>
    <li><strong>Analgesia now:</strong> Until the time has elapsed, I would assess whether IV remifentanil or nitrous oxide is suitable. ${K8(471)} If an emergency caesarean is needed, I would weigh the haematoma risk against the risks associated with general anaesthesia and airway management. ${K8(468)}</li>
    <li><strong>When 24 hours have elapsed:</strong> I would reassess coagulation and the other risks. ${K8(468)} ${K8(471)} If appropriate, epidural analgesia reduces tachycardia and the rise in cardiac output. ${K8(470)} I would titrate it slowly, monitor the fall in afterload and give an α-agonist if needed. ${K8(470)} I would consider a 5-lead ECG and arterial pressure monitoring. ${K8(470)}</li>
    <li><strong>If she deteriorates:</strong> In cardiogenic shock, if hypoperfusion persists despite two inotropes and substantial vasopressor support, I would call the VA-ECMO team; active bleeding is an absolute contraindication. ${K8(1139)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the decision tree for subcutaneous UFH: low dose 4–6, intermediate dose 12, high dose 24 hours; below it add the aPTT/anti-Xa step and the three outcomes (perform the block, weigh the risks, consider not performing the block). ${K8(468)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What would you give before delivery in a patient with type 3 von Willebrand disease? ${K8(470)} (2) How do you diagnose pre-eclampsia without proteinuria? ${K8(469)} (3) In uterine inversion, which drugs do you stop and which do you give? ${K8(475)} (4) What would you want to know before an epidural in a pregnant woman with neurofibromatosis? ${K8(471)} (5) When would you decide to deliver if a pregnant woman went into cardiac arrest? ${K8(476)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In US and UK series, heart disease is the leading cause of maternal deaths. ${K8(472)}</li>
    <li>If there is no proteinuria, new hypertension + one severe feature is pre-eclampsia; in severe hypertension there is a risk of intracranial haemorrhage. ${K8(469)}</li>
    <li>There is no universal platelet threshold for an epidural; at 70,000–100,000/mm³ the upper limit of risk is 0.2%. ${K8(470)}</li>
    <li>If vWF is &lt;50 IU/dL, give prophylaxis. ${K8(470)} Type 1 often improves, in type 2 function is impaired, and in type 3 replacement is needed. ${K8(470)}</li>
    <li>At least 24 hours are needed for high-dose LMWH and SC UFH, and at least 12 hours for low-dose LMWH. ${K8(468)} With high-dose SC UFH, also check the coagulation test result. ${K8(468)}</li>
    <li>In a cardiac patient an epidural is helpful; offset the fall in afterload with an α-agonist. ${K8(470)} In PPCM, consider VA-ECMO in refractory shock. ${K8(1139)}</li>
    <li>For uterine inversion, stop the uterotonic, relax and reposition the uterus, then restart the uterotonic. ${K8('475–476')}</li>
    <li>In arrest, push the uterus to the side by hand. ${K8(476)} If circulation does not return, aim for delivery within 5 minutes. ${K8(476)} In surgery, ETCO₂ 28–32 mm Hg. ${K8(476)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/33b">← Rare haematological disorders and toxicities of oncological chemotherapy and radiotherapy</a>
    <a href="#/dersler/klinik/34a">Next: Patient blood management (PBM): restrictive transfusion thresholds, component strategies and autologous blood conservation →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl33c-1'] = soru(1,
    'Which of the following are true about hypertensive disorders, thrombocytopenia and von Willebrand disease in pregnancy?',
    'K8 C2 B62 · Hypertension and coagulopathy', [
      { t: 'According to the ACOG definition, demonstrating proteinuria is mandatory for the diagnosis of pre-eclampsia.', d: false,
        n: 'False. If there is no proteinuria, new-onset hypertension together with one severe feature makes the diagnosis [[K8 C2 s. 469]].' },
      { t: 'In a study of 1,524 pregnant women, the upper limit of the 95% confidence interval for epidural haematoma risk was 0.2% in the subgroup with platelet counts of 70,000–100,000/mm³.', d: true,
        n: 'True. The upper limit was 3% at 50,000–69,000/mm³ and 11% at 0–49,000/mm³ [[K8 C2 s. 470]].' },
      { t: 'Pregnant women with type 3 von Willebrand disease almost always need vWF replacement before delivery.', d: true,
        n: 'True. These patients have almost no vWF of their own [[K8 C2 s. 470]].' },
      { t: 'In type 2 von Willebrand disease, increasing vWF release is effective treatment because it corrects the functional defect.', d: false,
        n: 'False. In type 2 the released vWF is dysfunctional; increased release does not remove the functional defect [[K8 C2 s. 470]].' },
      { t: 'Most thrombocytopenia developing in pregnancy is benign gestational thrombocytopenia.', d: true,
        n: 'True. Even so, thrombocytopenia developing after 20 weeks may be a sign of HELLP syndrome [[K8 C2 s. 469]].' }
    ]);

  VERI.sorular['kl33c-2'] = soru(2,
    'Which of the following are true about anaesthesia in a pregnant woman who takes anticoagulants and has heart disease?',
    'K8 C2 B62 · Anticoagulation and heart disease', [
      { t: 'In the SOAP decision aid, for a pregnant woman receiving subcutaneous heparin at more than 10,000 units per dose, at least 24 hours should pass before a neuraxial block, and a normal aPTT or undetectable anti-Xa is sought.', d: true,
        n: 'True. At a high dose, a coagulation test is requested even if the time has elapsed [[K8 C2 s. 468]].' },
      { t: 'Because the effect of low molecular weight heparin can be reliably measured with aPTT, no waiting time is needed if the aPTT is normal.', d: false,
        n: 'False. A normal aPTT does not exclude an LMWH effect. Miller recommends waiting for a specified interval instead of relying on routine testing [[K8 C2 s. 471]].' },
      { t: 'In pregnancy and labour, stenotic valve lesions are generally better tolerated than regurgitant valve lesions.', d: false,
        n: 'False. On the contrary, regurgitant valve lesions are generally better tolerated [[K8 C2 s. 470]].' },
      { t: 'Regional anaesthesia is contraindicated for caesarean delivery in a pregnant woman with heart disease.', d: false,
        n: 'False. Regional anaesthesia is not contraindicated and should be considered for most patients; the technique is adapted to the patient [[K8 C2 s. 470]].' },
      { t: 'Among the risk systems compared, the modified WHO classification appears to be the best predictor of maternal morbidity and mortality in pregnancy.', d: true,
        n: 'True. The class helps determine the resources required and the need for referral to tertiary care [[K8 C2 s. 470]].' }
    ]);

  VERI.sorular['kl33c-3'] = soru(3,
    'Which of the following are true about neurological disease, obstetric emergencies, cardiac arrest and non-obstetric surgery in pregnancy?',
    'K8 C2 B62 · Neurology, emergencies and surgery', [
      { t: 'In multiple sclerosis, relapses increase in pregnancy and fall below the pre-pregnancy level in the first 3 months after delivery.', d: false,
        n: 'False. Relapses decrease in pregnancy and increase in the first 3 months after delivery compared with the pre-pregnancy year [[K8 C2 s. 471]].' },
      { t: 'When uterine inversion is detected, all uterotonic drugs should be stopped immediately.', d: true,
        n: 'True. The uterus is first relaxed and replaced; uterotonics are started after replacement [[K8 C2 s. 475–476]].' },
      { t: 'There is no diagnostic laboratory test for amniotic fluid embolism; the diagnosis is made clinically by exclusion.', d: true,
        n: 'True. Fetal squamous cells are also present in the pulmonary circulation of healthy pregnant women, so their presence is not diagnostic [[K8 C2 s. 475]].' },
      { t: 'During general anaesthesia in a pregnant woman the target ETCO₂ is 28–32 mm Hg; hypocapnia may constrict uterine vessels and reduce placental blood flow.', d: true,
        n: 'True. For this reason hyperventilation is avoided [[K8 C2 s. 476]].' },
      { t: 'According to Miller, if spontaneous circulation does not return after 4 minutes of resuscitation in cardiac arrest in pregnancy, a caesarean section is considered with the aim of delivering the baby within 5 minutes of the arrest.', d: true,
        n: 'True. Immediate caesarean delivery at the site of the arrest is considered [[K8 C2 s. 476]].' }
    ]);
})();
