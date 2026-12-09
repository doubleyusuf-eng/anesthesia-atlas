VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag02b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['yorunge', 'Death trajectories'],
    ['agri', 'Pain and adjuvants'],
    ['semptom', 'Symptom management'],
    ['olum', 'Withdrawal of support'],
    ['pediatri', 'Paediatric palliative care'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/agri/02b'] = {
    grup: 'dersler',
    eyebrow: 'Pain · Chapter 2 · Lesson 02b · Miller supplement',
    baslik: 'Death trajectories, end-of-life symptom control, withdrawal of life support and paediatric palliative care',
    lede: `Changes in functional status over time guide discussions about prognosis. Treatment of pain and dyspnoea continues as death approaches, including when ventilatory support is withdrawn. ${K8('75–85')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag02b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag02b-yorunge">
  <h2>How does function change as disease progresses?</h2>
  <p>In advanced disease, families often want to know what lies ahead for the patient. Changes in the patient’s functional status so far provide a starting point for this conversation. In heart failure and chronic obstructive pulmonary disease (COPD) in particular, an exacerbation can cause severe loss of function followed by partial recovery. ${K8('75–76')}</p>
  ${sekil('yorunge', 'Level of function across the illness', `The qualitative axes of Figure 52.10 are preserved. Each curve is read on its own timeline. ${K8('76')}`)}
  <h3>Reading the four trajectories</h3>
  <ul>
    <li>In the sudden death trajectory, a person at a high level of function may suddenly develop severe disability or die. ${K8('75–76')}</li>
    <li>In the terminal illness trajectory, function is relatively well preserved at first. Loss of function then accelerates and progresses steadily. This is why the change in performance over time matters in advanced cancer. ${K8('75–76')}</li>
    <li>In the organ failure trajectory, there are periods of recovery between declines. In COPD or congestive heart failure (CHF), the level of function measured during an admission has to be interpreted within these fluctuations. ${K8('75–77')}</li>
    <li>In the frailty trajectory, the baseline level is already low. The slower loss that develops over time looks different from the rapid end-stage decline in a patient whose baseline function is high. ${K8('75–76')}</li>
  </ul>
  <h3>Which factors become more important in predicting cancer survival?</h3>
  <p>In a localised tumour, the features of the primary site, secondary sites, tumour burden and the effect of anticancer treatment matter when assessing survival. With recurrence, metastatic disease and the final phase, the relationship between patient, tumour and treatment changes. In Figure 52.11, the patient's baseline features include age, sex and comorbidity. Tumour features and treatment effects are assessed separately from these. In the later stages, the figure shows the increasing importance of performance status, symptoms and laboratory findings. ${K8('76')}</p>
  <p>Cancer-specific prediction tools exist. In advanced disease, however, it is important to ask how the patient spends the day. For example, a patient with a locally advanced or metastatic solid tumour who spends more than half of the day in bed has one of the features seen in groups with a median survival of six months or less. ${K8('76–77')}</p>
  <ul>
    <li>Other markers in Box 52.5 for advanced solid tumours include a calcium disturbance, venous thromboembolism in a limb or pulmonary embolism, two or more brain metastases, impaired walking due to spinal cord compression and malignant pericardial effusion. Patients in this group may have one or more of the listed features. In the spinal cord compression example, the prognostic marker is that the compression affects the patient's ability to walk. ${K8('77')}</li>
    <li>In metastatic adenocarcinoma of unknown primary or undifferentiated carcinoma, a patient may be able to care for himself or herself but unable to work. Liver, bone or adrenal metastases, recurrence of disease after chemotherapy, low albumin or weight loss in the last six months are other indicators. ${K8('77')}</li>
  </ul>
  <div class="note ag02b-uyari"><b>Atlas note · Box 52.5 and Table 52.2.</b> In the Turkish edition, a "less than" sign is printed for calcium and for creatinine in patients with cirrhosis; in the English original of the same edition, these values are &gt;11.2 mg/dL and &gt;1.5 mg/dL respectively. Because the albumin unit and the direction of weight loss in Box 52.5 are doubtful in both languages, these two were not used as numerical clinical thresholds. ${K8('77–78')}</div>
  <h3>Prognosis in organ failure</h3>
  <p>ICU mortality scores are more useful for assessing patient groups in clinical studies. Patients with the same score may follow different courses. If a group's median survival is six months, this describes the middle of the distribution. It does not mean that an individual will necessarily die within this period. Table 52.2 also describes groups with non-cancer diseases whose median survival is six months or less. The predictive accuracy of these features in an individual patient is unknown. ${K8('76–78')}</p>
  <ul>
    <li><b>Heart failure.</b> The Seattle model predicts survival at one to three years. It is harder to determine that an individual patient has entered the last year of life. Need for admission, tachycardia, hypotension, low ejection fraction and raised creatinine are adverse markers. In patients admitted with acute decompensation, older age and coexisting COPD are associated with reduced one-year survival. ${K8('76–77')}</li>
    <li><b>Dementia.</b> Older age, immobility, breathlessness and difficulty with oral intake increase the likelihood of death within six months. The development of infection or inability to eat is an important change in the course of the disease. ${K8('77')}</li>
    <li><b>COPD.</b> The BODE index assesses body mass index, airflow obstruction, dyspnoea and exercise capacity together. The need for a six-minute walk makes it difficult to use at the bedside. Mechanical ventilation lasting more than three days and failure to achieve successful extubation are adverse markers. ${K8('77')}</li>
    <li><b>Liver failure.</b> In decompensated cirrhosis, MELD is one of the tools used to estimate prognosis. The development of hepatic encephalopathy or hepatorenal syndrome is also associated with a poor prognosis. ${K8('77')}</li>
    <li><b>Dialysis.</b> In chronic kidney disease patients on dialysis, the reported life expectancy is 16–33% of that of an age- and sex-matched comparison group. In dialysis patients over sixty-five years, ten-year survival is 3.1%. Loss of function, undernutrition and comorbid diseases worsen the prognosis. ${K8('77')}</li>
    <li><b>Dialysis withdrawal.</b> About 20% of annual deaths among dialysis patients follow the discontinuation of support. After dialysis is stopped, the reported mean survival is 8–12 days. ${K8('77')}</li>
  </ul>
  <h3>Reading Table 52.2 at the bedside</h3>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Diagnosis and entry criterion</th><th>Accompanying features</th></tr></thead><tbody>
      <tr><th scope="row">Admission with NYHA III–IV heart failure; at least three additional features</th><td>Age >70, left ventricular ejection fraction ≤20%, CRP >3.5 mg/L, BNP >950 pg/mL, troponin I >0.4 ng/mL, four admissions or readmission within two months, dependence in at least two activities of daily living or need for home care after discharge, weight loss over two months or albumin &lt;2.5 g/dL. A history of shock, arrhythmia, arrest, resuscitation or ventilation is also considered. ${K8('78')}</td></tr>
      <tr><th scope="row">Other indicators in heart failure</th><td>Systolic pressure &lt;110 mmHg, creatinine >2 mg/dL or BUN >40 mg/dL, sodium &lt;135 mEq/L, peripheral or cerebrovascular disease. Diabetes, dementia, COPD, cirrhosis and cancer may coexist. ${K8('78')}</td></tr>
      <tr><th scope="row">Admission to hospital or a care facility with advanced dementia; at least one additional feature</th><td>Complete dependence in daily activities, being bed-bound, urinary and faecal incontinence and loss of verbal communication form the basic picture. Additional features include BMI &lt;18.5 kg/m², reduced intake or marked weight loss, pressure ulcer, comorbidity, age over 90 years, male sex and a history of feeding tube or aspiration. ${K8('78')}</td></tr>
      <tr><th scope="row">Decompensated cirrhosis; distinguish the context of acute admission</th><td>MELD ≥21 is reported for decompensated cirrhosis. In a decompensated patient admitted with acute liver disease, MELD ≥18, need for intensive care with severe decompensation, hepatopulmonary syndrome or rapidly progressive hepatorenal syndrome are considered. Reasons for intensive care include hypotension requiring vasopressors and jaundice. ${K8('78')}</td></tr>
      <tr><th scope="row">Admission with severe COPD exacerbation, new oxygen dependence, PaO₂ ≤55 and PaCO₂ ≥50 mmHg; at least three additional features</th><td>Age >70, right heart failure, readmission within two months or a history of previous intubation and ventilation. Need for intensive help and care before admission, dependence in at least three activities of daily living or need for home care after discharge are important. ${K8('78')}</td></tr>
      <tr><th scope="row">Nutritional and renal findings in COPD</th><td>Weight loss of at least 2.3 kg, albumin &lt;2.5 g/dL or BMI &lt;18 kg/m² suggests malnutrition. Creatinine >2 mg/dL is also one of the additional features in the table. ${K8('78')}</td></tr>
    </tbody></table>
  </div>
</section>

<section class="wrap blk ders-sec" id="ag02b-agri">
  <h2>Choosing the drug route and pain treatment</h2>
  <p>A mouth lesion, nausea or impaired swallowing in the dying process can prevent oral drug use. Frequent vascular procedures and dehydration also make venous access difficult. The route of administration is chosen by considering these two problems together. ${K8('77')}</p>
  <ul>
    <li>Subcutaneous infusion can reduce repeated vascular access attempts, particularly for opioid administration. The observation that some intramuscular injections in fact reach the subcutaneous tissue has also been reported in discussions of the safety of this route. ${K8('77')}</li>
    <li>Benzodiazepines, some antiemetics, antibiotics, neuroleptics and fluids can also be given subcutaneously. The most appropriate conversion ratio when changing the route of opioid administration is debated. ${K8('77')}</li>
    <li>There are studies supporting mucosal, sublingual and rectal administration of opioids. Continuous epidural infusion or an intrathecal pump is another option, particularly in refractory pain. ${K8('77')}</li>
  </ul>
  ${sekil('agri', 'In which tissue does the tip of a subcutaneous infusion cannula lie?', `The cannula tip lies in adipose tissue above the muscle layer. ${K8('77')}`)}
  <h3>Identifying the source of pain</h3>
  <p>Pain is reported in 15–90% of patients with solid tumours. The type and stage of the tumour, the patient's age and sex and the population studied contribute to this wide range. The most common cause is the tumour itself. In about one fifth of patients, cancer treatment also causes pain. ${K8('77')}</p>
  <p>In a prospective follow-up of 2118 cancer patients using the WHO analgesic ladder, relief with few side effects was reported in 76%. In contrast, in advanced disease 60–90% of patients describe pain that impairs daily function, sleep or mood. Psychological support, palliative chemotherapy, radiotherapy and interventions by a pain specialist can complement treatment in selected patients. ${K8('77')}</p>
  <p>Breast, lung, kidney and prostate tumours frequently metastasise to bone. Both osteoblastic lesions, in which bone formation predominates, and osteolytic lesions, in which bone destruction predominates, can cause severe pain. In breast, prostate or endometrial cancer, hormonal therapy may also be beneficial. ${K8('77')}</p>
  <p>The analgesic effect of palliative radiotherapy for bone metastases may take several weeks. The use of dexamethasone orally, subcutaneously or intravenously rests on expert opinion and a few small studies. Zoledronic acid or pamidronate may be considered where there is an appropriate oncological indication. ${K8('79–80')}</p>
  <p>Non-steroidal anti-inflammatory drugs (NSAIDs) may be useful in bone pain. There is no consensus on the added benefit of using them with an opioid. Options for some patients include epidural steroids, vertebroplasty, kyphoplasty, surgery or an intrathecal catheter. ${K8('77–80')}</p>
  <h3>Which feature changes the choice of adjuvant?</h3>
  <p>The frequency of neuropathic pain in advanced cancer is 17–28%. Expected survival matters when choosing treatment. There may not be enough time to reach the effective dose of a drug that has to be titrated up slowly. For details of neuropathic and cancer pain, see the lesson <a href="#/dersler/agri/01d">Pain 01d</a>. ${K8('80')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Clinical situation</th><th>Option in Table 52.3 and its limitation</th></tr></thead><tbody>
      <tr><th scope="row">More than one pain mechanism</th><td>Dexamethasone or prednisone can be used in bone and neuropathic pain, lymphoedema-related pain, headache and bowel obstruction. ${K8('78')}</td></tr>
      <tr><th scope="row">Neuropathic pain and depression</th><td>Among the tricyclic antidepressants, amitriptyline or desipramine may be considered. Desipramine, a secondary amine, may cause fewer side effects. SNRIs such as duloxetine and milnacipran, although less effective than tricyclics, may be the first choice because of their better side-effect profiles. Evidence for an analgesic effect of SSRIs such as paroxetine and citalopram is more limited. ${K8('78')}</td></tr>
      <tr><th scope="row">Fatigue or drowsiness</th><td>There is little evidence of analgesic efficacy for bupropion. That it is less sedating than some other antidepressants may justify considering it in a fatigued or drowsy patient. ${K8('79')}</td></tr>
      <tr><th scope="row">Other systemic adjuvants</th><td>Side effects limit the systemic use of tizanidine and clonidine. The book mentions limited study support for tizanidine and the neuraxial use of clonidine. The evidence reported for a THC/cannabidiol combination in cancer pain cannot be generalised to other cannabinoid preparations, including nabilone and THC alone. ${K8('79')}</td></tr>
      <tr><th scope="row">Localised pain</th><td>Topical local anaesthetics, a high-concentration 8% capsaicin patch in postherpetic neuralgia, and topical NSAIDs such as diclofenac in focal musculoskeletal pain may be considered. The table also lists 0.25–0.75% capsaicin creams separately from the 8% patch. A topical tricyclic antidepressant is used for itch and may also be tried for pain. The analgesic efficacy of creams combining several drugs has not been demonstrated. ${K8('79')}</td></tr>
      <tr><th scope="row">Opioid-refractory neuropathic pain</th><td>If depression is not present, gabapentin or pregabalin may be among the first adjuvant options. Response to these drugs, which act through central N-type calcium channels, varies from patient to patient. ${K8('79')}</td></tr>
      <tr><th scope="row">Inadequate response to first adjuvants</th><td>Evidence is limited for oxcarbazepine, lamotrigine, topiramate, lacosamide, valproate, carbamazepine and phenytoin. The side-effect profile of newer drugs may influence the choice. ${K8('79')}</td></tr>
      <tr><th scope="row">Pain crisis or accompanying anxiety</th><td>Drugs acting on the sodium channel include mexiletine and intravenous lidocaine. Evidence is stronger for intravenous lidocaine. Analgesic data for lacosamide are scarce. In neuropathic pain accompanied by anxiety, evidence for clonazepam is limited. Part of the baclofen data comes from trigeminal neuralgia. ${K8('79')}</td></tr>
      <tr><th scope="row">Agents acting on the NMDA receptor</th><td>Ketamine and memantine belong to this group. Favourable clinical experience with intravenous ketamine in severe pain crisis in advanced disease has been reported. Evidence for oral use and for general analgesic efficacy is limited. ${K8('79')}</td></tr>
      <tr><th scope="row">Bone pain</th><td>Bisphosphonates such as pamidronate, ibandronate and clodronate can reduce pain and skeletal-related events. Osteonecrosis of the jaw and renal failure are important in the choice. Calcitonin may be well tolerated, but the evidence is scarce. The use of strontium-89 and samarium-153 is limited by bone marrow effects and the need for specialist expertise. ${K8('79')}</td></tr>
    </tbody></table>
  </div>
  <h3>Assessment in intensive care and opioid safety</h3>
  <p>Surgical wounds, invasive monitoring devices and immobility contribute to pain in intensive care. An intubated patient may not be able to report pain verbally. The Behavioral Pain Scale (BPS) and the Critical-Care Pain Observation Tool (CPOT) share items assessing facial expression, body movement and compliance with the ventilator. ${K8('80')}</p>
  <p>In the SUPPORT study, according to caregivers' reports, half of the patients who died in hospital had experienced moderate or severe pain for at least half of their last three days. A later study reported that assessment and treatment improved in intensive care. ${K8('80')}</p>
  <ul>
    <li>Of 1068 patients in six US centres, 70% had received an opioid in the last week and 47% in the last 24 hours. The frequency of use varies between countries. This frequency alone does not show the effect of opioids on survival. ${K8('80')}</li>
    <li>In Morita's retrospective study of 209 patients, no association was found between opioid or sedative use in the last 48 hours and survival. In a smaller study, no association was seen between the rate of dose increase and time of death. In that study, total morphine doses were low. ${K8('80')}</li>
    <li>In Portenoy's study, there was a weak association between total opioid dose and time to death. Even when assessed together with other variables, less than 10% of the variability could be explained. The general view of experts is that opioids titrated to pain do not hasten death. For this reason, it is generally unnecessary to invoke the principle of double effect, in which an intended benefit is accompanied by a foreseen harm, to justify appropriate opioid therapy. ${K8('80')}</li>
    <li>If a patient with cancer has an uncertain prognosis and may live a long time after treatment, assess the risk of opioid addiction and misuse as well. The severity of pain and the response to treatment guide titration. ${K8('80')}</li>
  </ul>
  <h3>Who can benefit from an intervention?</h3>
  <p>In 10–20% of cancer patients, pain persists despite parenteral treatment. For abdominal pain due to pancreatic cancer, coeliac plexus block or neurolysis may be considered, and for pelvic pain, superior hypogastric plexus block or neurolysis. Peripheral nerve block or trigger point injection are less invasive options. Technical details are in the lesson <a href="#/dersler/agri/01g">Pain 01g</a>. ${K8('80')}</p>
  <p>When planning an intervention, the risk of bleeding due to coagulopathy or thrombocytopenia and of infection due to immunosuppression is assessed. Epidural or intrathecal analgesia can reduce the pain score and oral opioid requirement. In this way, systemic side effects such as constipation and sedation may be lessened. ${K8('80')}</p>
  <p>In 202 cancer patients with refractory pain, an implanted intrathecal system was compared with comprehensive medical management. In the intrathecal group, patients experienced less fatigue and less impairment of consciousness. The proportions surviving at six months were 53.9% and 37.2%, respectively. The book reports this difference as a trend favouring survival. ${K8('80')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-semptom">
  <h2>Assessing end-of-life symptoms from nausea to delirium</h2>
  <p>When assessing nausea, the first step is to find out which stimulus triggers the complaint. Chemotherapy, motion, anxiety and gastrointestinal stasis can affect the vomiting centre through different pathways. Raised intracranial pressure is also a possible cause. ${K8('80–81')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Stimulus</th><th>Relevant pathway and transmitters</th></tr></thead><tbody>
      <tr><th scope="row">Anxiety</th><td>GABA is involved in the input arriving via the cerebral cortex. ${K8('81')}</td></tr>
      <tr><th scope="row">Motion</th><td>Histamine and acetylcholine play a role in the vestibular nuclei. ${K8('81')}</td></tr>
      <tr><th scope="row">Drugs or biochemical changes</th><td>Dopamine and serotonin are involved in the chemoreceptor trigger zone. ${K8('81')}</td></tr>
      <tr><th scope="row">Gastric stasis, constipation or obstruction</th><td>Dopamine- and serotonin-mediated inputs arrive via the gastrointestinal tract. Histamine, acetylcholine and serotonin play a role in the vomiting centre. ${K8('81')}</td></tr>
    </tbody></table>
  </div>
  ${sekil('semptom', 'Where does the stimulus that triggers nausea come from?', `Anatomical context of the pathways in Figure 52.12. The brainstem point marks the relevant region; individual nuclei cannot be distinguished in the picture. ${K8('81')}`)}
  <h3>Choice of antiemetic and malignant bowel obstruction</h3>
  <p>A patient receiving chemotherapy may expect nausea and vomiting with the next administration. In the 2011 ASCO approach reported by Miller, a 5-HT₃ antagonist such as ondansetron, dexamethasone and an NK₁ antagonist such as aprepitant are used together for regimens with the highest emetogenic potential. Benzodiazepines may also be useful. ${K8('80')}</p>
  <p>For nausea in palliative care unrelated to chemotherapy or radiotherapy, no level 1a or 1b evidence has been reported to guide the choice of agent. If the symptom persists, regularly scheduled antiemetic therapy with additional medication as needed may be helpful. ${K8('80')}</p>
  <ul>
    <li>An abdominal tumour can partially or completely obstruct bowel transit. In obstruction not managed surgically, first-line adjuvant options include a glucocorticoid combined with either octreotide or an anticholinergic such as a hyoscine derivative or glycopyrronium. Octreotide is a somatostatin analogue. The place of these drugs in the table is to accompany a glucocorticoid in a patient not managed surgically. ${K8('79, 81')}</li>
    <li>In patients with a life expectancy of less than two months, surgical results are poor. A gastrointestinal stent may be considered. While other options are discussed, nasogastric decompression aims to relieve the patient quickly. ${K8('81')}</li>
    <li>In a patient whose symptoms are refractory to treatment, a decompression gastrostomy is an option. This method can allow the stomach contents to be drained and the patient to continue tasting food. ${K8('81')}</li>
  </ul>
  <h3>Discussing nutrition and fluids with the family</h3>
  <p>Difficulty swallowing, nausea and obstruction can reduce both food and fluid intake. The fear of starvation felt by the patient and relatives, and their cultural or religious values, are addressed in the discussion. In advanced disease, the sensation of hunger may diminish. Mouth care, ice chips or moist mouth swabs may relieve thirst. ${K8('81')}</p>
  <p>Enteral or parenteral nutrition and hydration are medical interventions. What benefit is expected and which problem would complicate treatment are discussed with the family. Fluid overload can cause breathlessness and oedema. Diarrhoea and nausea may occur. A gastrostomy tube may become displaced or blocked. ${K8('81')}</p>
  <p>The book lists acute stroke or head trauma, short-term critical illness, oropharyngeal cancer and persistent vegetative state among the conditions in which benefit from support has been reported. It mentions possible benefit in bulbar amyotrophic lateral sclerosis. The patient's diagnosis and the expected clinical outcome are assessed together. ${K8('81')}</p>
  <p>In advanced cancer, fluid support may relieve signs of delirium in some patients. A survival benefit has not been shown in most patients with advanced cancer. If there is a specific goal, fluid or nutritional support can be tried for a limited period. During this time, the targeted improvement and possible side effects are monitored together. In advanced dementia, a percutaneous feeding tube does not prevent pneumonia and does not prolong survival. ${K8('81')}</p>
  <h3>Breathlessness as reported by the patient</h3>
  <p>Dyspnoea is the respiratory discomfort felt by the person. Counting the respiratory rate or looking at respiratory effort is not enough to measure the severity of this experience. ICU patients able to express themselves reported dyspnoea as the most distressing symptom, regardless of whether they were receiving mechanical ventilation. It may increase as death approaches, even in those with no known heart or lung disease. ${K8('81')}</p>
  <p>If there is a pleural effusion, an intervention such as thoracentesis can remove the cause. Airflow from a fan and pulmonary rehabilitation are other options that may relieve the symptom. Draining an effusion and directing airflow to the face have different aims. The former is an intervention directed at the pathology contributing to breathlessness, the latter at the discomfort the patient feels. There are studies supporting low-dose opioids in refractory dyspnoea. ${K8('81')}</p>
  <p>In a double-blind, crossover study of 48 COPD patients, 20 mg per day of sustained-release morphine was reported to give few side effects and a marked improvement in dyspnoea. This figure is the daily dose used in the study. Studies investigating the effect of benzodiazepines alone or with an opioid are small and their results are inconsistent. ${K8('81')}</p>
  <h3>Grief, depression and anxiety</h3>
  <p>In the last phase of life, the frequency of depression has been reported as 5–30% and of anxiety as 7–13%. The social, economic, spiritual and physical burdens of serious illness contribute to psychological distress. In a withdrawn patient, depression, grief and delirium are each considered separately. ${K8('81–82')}</p>
  <p>The patient may be asked whether they feel depressed and whether they feel less interested in activities they previously enjoyed. In palliative care, this two-question screen has a sensitivity of 91% and a specificity of 68%. In other words, most patients with depression are detected on screening, but patients without depression may also answer positively. A positive result is therefore a starting point for a detailed interview. Refer the patient to psychiatry or to a centre with relevant expertise if the screen is positive or the patient reports thoughts of harming themselves or others. ${K8('82')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Feature explored in the interview</th><th>Expected pattern in grief and in depression</th></tr></thead><tbody>
      <tr><th scope="row">Focus of the loss and change over time</th><td>In grief, distress may focus on a specific loss. It comes in waves and may ease over time. In depression, low mood is constant and spreads to many areas of life. ${K8('82')}</td></tr>
      <tr><th scope="row">Interest and hope</th><td>A grieving person may care about and enjoy an activity even if unable to take part physically. Hope may change direction over time. In depression, pervasive loss of interest, anhedonia and persistent hopelessness stand out. ${K8('82')}</td></tr>
      <tr><th scope="row">Self-worth and guilt</th><td>In grief, self-worth may be preserved even if there is helplessness or regret about specific events. In depression, the person may see themselves as worthless and feel pervasive, excessive guilt. ${K8('82')}</td></tr>
      <tr><th scope="row">Thoughts of death</th><td>A transient, passive wish for death to come quickly may be seen during grief. Being preoccupied with a constant wish to die requires assessment for depression. ${K8('82')}</td></tr>
    </tbody></table>
  </div>
  <p>In a patient with a longer life expectancy, an SSRI or a monoamine oxidase inhibitor may be considered. The book gives the onset of action of these drugs as one to two months. In a cancer patient with weeks or a few months to live, the effect of methylphenidate may begin in one to three days. It has generally been reported to be well tolerated in depression and fatigue. ${K8('82')}</p>
  <h3>Setting the limit of investigation in delirium</h3>
  <p>Delirium has been reported in 28–88% of those with terminal illness, and its frequency increases as death approaches. The Confusion Assessment Method (CAM) has been studied in palliative care. Delirium can impair the ability to take part in treatment decisions, including surgery. Most patients who recover remember the episode and find what they experienced distressing. ${K8('82')}</p>
  <p>In about half, delirium may resolve. Younger age, milder impairment and absence of organ failure are associated with a greater likelihood of resolution. In a patient who previously had an acceptable quality of life, investigating reversible factors may be a goal of care. In a patient expected to die within hours or days who was already nearly comatose, the burden of further investigation is judged differently. ${K8('82–83')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Possible cause</th><th>History, examination and selected investigations</th></tr></thead><tbody>
      <tr><th scope="row">Metabolic or haematological disturbance</th><td>Hypercalcaemia, hypo-/hypernatraemia, dehydration and glycaemic disturbances are sought. Anaemia or disseminated intravascular coagulation may also be considered. A full blood count and metabolic panel contribute to the initial assessment. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Organ failure and hypoxia</th><td>Renal, hepatic and respiratory failure are possible causes. Oxygen saturation is assessed. Because more than one cause may be present in a patient at the same time, the drug history should still be reviewed if a metabolic disturbance is found. Depending on the clinical question, arterial blood gas analysis, coagulation tests or thyroid-stimulating hormone measurement may be chosen. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Drugs or withdrawal</th><td>The use of opioids, benzodiazepines, anticholinergics and steroids is reviewed. Alcohol or benzodiazepine withdrawal can also cause delirium. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Infection or central nervous system disease</th><td>Pneumonia, urinary infection and sepsis may be sought. Leptomeningeal disease or non-convulsive status epilepticus is also considered. The choice of urinalysis, chest X-ray, EEG or brain CT/MRI depends on the suspicion and the goals of care. ${K8('82–83')}</td></tr>
    </tbody></table>
  </div>
  <p>In hypoactive delirium, the prominent finding may be inattention and reduced interaction with the surroundings rather than agitation. A patient who appears quiet may also be distressed. There is no consensus on the treatment of the hypoactive type. Evidence for drug recommendations specific to the palliative care setting is limited. ${K8('83')}</p>
  <p>The book states that typical and atypical antipsychotics can be used and that, in refractory terminal delirium, palliative sedation may be needed as a last resort. For the general delirium framework, see the lesson <a href="#/dersler/klinik/20b">brain function and delirium in the older patient</a>. ${K8('83')}</p>
  <h3>Two separate aims in bleeding</h3>
  <p>Coagulopathy or a tumour can cause bleeding. If it fits the patient's goals and expected survival, tranexamic acid, embolisation or surgery can be considered. Massive blood loss is rare. It can be very distressing for the patient and relatives, and no randomised study shows the best way to manage the crisis. ${K8('83')}</p>
  <p>During a crisis, the patient is not left alone. Pressure, suction and dark-coloured towels are practical measures. A benzodiazepine, opioid or ketamine is among the drugs used for sedation and amnesia. The aim of these measures is to reduce the patient's distress. ${K8('83')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-olum">
  <h2>Recognising the dying process and withdrawing ventilatory support</h2>
  <p>In the US data reported by Miller, more than 500,000 people die in the ICU each year. The family may ask how breathing will change or whether the patient will respond. The timing of these signs varies from person to person. Drowsiness or coma was reported in 84% of patients 24 hours before death. Acrocyanosis and loss of the radial pulse were observed on average one hour before death. ${K8('83')}</p>
  <h3>Changes that may be observed in the last hours</h3>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Observation</th><th>How can it be explained to the family?</th></tr></thead><tbody>
      <tr><th scope="row">Function and skin</th><td>Weakness, inability to maintain hygiene, to turn in bed and to lift the head from the pillow may be seen. Redness, loss of skin integrity or sores may develop over bony prominences. Grimacing and tension around the forehead and brows may be a sign of pain. ${K8('84')}</td></tr>
      <tr><th scope="row">Nutrition, fluids and eyes</th><td>Reduced intake may be accompanied by weight and muscle loss and thinning at the temples. The mouth and conjunctiva may dry. Peripheral oedema due to hypoalbuminaemia may also be seen. If the eyelids do not close completely, the white of the eye may remain visible. ${K8('84')}</td></tr>
      <tr><th scope="row">Circulation and renal function</th><td>Tachycardia and coolness of the extremities may develop. Urine may darken and its volume may fall, or urine output may stop. Peripheral or central cyanosis, mottling of the skin and pooling in superficial veins may be seen. These findings are interpreted together and within the patient's overall course. ${K8('83–84')}</td></tr>
      <tr><th scope="row">Consciousness and communication</th><td>The patient may have difficulty finding words. Short, monosyllabic or delayed replies may be followed by loss of verbal response. Response to verbal or tactile stimuli may gradually decline. When roused, the patient may have difficulty staying alert. Restlessness, moaning or terminal delirium may be observed. The sleep–wake cycle may be reversed, or purposeless repetitive movements may be seen. ${K8('84')}</td></tr>
      <tr><th scope="row">Breathing and swallowing</th><td>Breathing, which at first speeds up, may slow, and the volume of each breath may fall. Apnoea, Cheyne–Stokes or agonal breathing may develop. Difficulty swallowing, coughing, choking and loss of the gag reflex make it harder to clear secretions. ${K8('83–84')}</td></tr>
      <tr><th scope="row">Sphincter control and unexpected changes</th><td>Urinary or faecal incontinence may accompany skin maceration and perineal candidiasis. Rarely, a brief and unexpected revival is seen before death. ${K8('84')}</td></tr>
    </tbody></table>
  </div>
  <h3>When noisy breathing worries the family</h3>
  <p>When the patient cannot cough or swallow adequately, secretions accumulating in the mouth, pharynx and airways can make breathing audible. Family members interpret the same sound differently. There is no evidence directly supporting the view that an unconscious patient is not troubled by this sound. ${K8('83')}</p>
  <p>In a study comparing atropine, hyoscine butylbromide and scopolamine, improvement in findings was reported, and no difference was found between the drugs. Sublingual atropine was also not found superior to placebo. The methodological limitations of the studies make it difficult to reassure the family that the sound they hear will be removed by a single drug. ${K8('83')}</p>
  <h3>When the decision to withdraw support has been made</h3>
  <ul>
    <li>The patient's wish to discontinue mechanical ventilation or other life support is respected. This decision is ethically acceptable. The anaesthetist contributes to the team on discontinuing ventilatory support and on managing pain and anxiety. ${K8('83')}</li>
    <li>There are protocols that include an opioid for pain or dyspnoea and a benzodiazepine for agitation or anxiety. Giving a new neuromuscular blocker immediately before extubation can make distress invisible. Assessing the existing block is therefore a separate decision. ${K8('83, 85')}</li>
  </ul>
  <ul>
    <li>If neuromuscular blockade persists, wait for neuromuscular function to recover before extubation unless the delay would place an excessive burden on the patient. ${K8('85')}</li>
  </ul>
  ${sekil('olum', 'When did death occur after extubation?', `The study included intensive care patients expected to die shortly after extubation. ${K8('84')}`)}
  <p>In studies using a protocol, no significant improvement was shown in the quality of dying as perceived by caregivers. In a pilot study, symptoms were generally under control during extubation. In contrast, documentation of family meetings and provision of emotional or spiritual support to the family and staff were areas for improvement. Therefore, recording only whether the patient's symptoms were controlled during extubation may be insufficient for assessing the experience of the family and the care team. ${K8('83')}</p>
  <p>Who will be at the patient's bedside, whether the family wants a ceremony, and the involvement of a spiritual counsellor or chaplain can be discussed with the family. These needs are addressed separately from relieving dyspnoea or anxiety during extubation. ${K8('83')}</p>
  <h3>Time from extubation to death</h3>
  <p>In 74 intensive care patients expected to die soon after extubation, the mean morphine dose was 5.3 mg/h in the last hour of ventilation and 10.6 mg/h in the last hour before death. The mean time from extubation to death was 153 minutes. That the distribution ranged from 4 to 934 minutes shows how difficult it is to give the family an exact time. ${K8('84')}</p>
  <p>In the same series, each 1 mg/h higher morphine rate was associated with death occurring on average eight minutes later. In a separate study, an association of 13 minutes was reported for a 1 mg/h difference in benzodiazepine rate. These are means and associations measured in the studies. They do not provide an infusion rate to start in a patient. Even if two patients receive drugs at the same rate after extubation, their times to death may differ. In another study, a longer interval was associated with higher family satisfaction. ${K8('84–85')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-pediatri">
  <h2>Palliative care conversation with the child and family</h2>
  <p>Children with chronic, serious illness can benefit from palliative care. The WHO emphasises that this care can also be delivered in resource-limited settings. What a child can understand about illness and death varies with developmental level. ${K8('85')}</p>
  <ul>
    <li>In a child younger than two years, the concept of death has not yet developed. A ten-year-old, however, may ask about the details of the dying process. The scope of the explanation is determined by the child's developmental stage. ${K8('85')}</li>
    <li>Paediatric hospice and palliative care are similar to those in adults, but the child's developmental stage is part of the care plan. ${K8('85')}</li>
  </ul>
  ${sekil('pediatri', 'What information do the child, parent and clinician each bring?', `In the schematic interview, select each person to read their contribution to the assessment. ${K8('85')}`)}
  <h3>Patients encountered in consultations</h3>
  <p>In paediatric palliative care, diagnoses are more varied than in adults. Congenital and neuromuscular diseases are the most common. Chromosomal disorders and severe developmental anomalies are examples that adult palliative care physicians rarely encounter. ${K8('85')}</p>
  <p>In a large observational series, more than a third of the children referred for consultation were 1–9 years old. About a third were in the 10–18 age group. Those under one year made up less than 20% of the whole group. This distribution describes the consultation group. ${K8('85')}</p>
  <p>After the first palliative care consultation, children generally live longer than adults. Even so, it is difficult to predict the prognosis of an individual child. Stopping treatment aimed at curing the disease is a difficult decision for the family. Limiting treatment in a child also raises legal questions different from those in adults. ${K8('85')}</p>
  <h3>Symptoms reported by the family and evidence for treatment</h3>
  <p>In retrospective interviews with parents who had lost a child, pain, fatigue and breathlessness were reported to cause severe distress. In a 2011 study, however, the prominence of neurological findings was notable. Assessment therefore also covers the child's neurological complaints. ${K8('85')}</p>
  <p>Child-specific drug studies are limited. Some drug choices are adapted from adult data. Because benefit from regional anaesthesia has been reported in children whose pain cannot be controlled with systemic treatment, this option can also be considered in the pain assessment. ${K8('85')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on death trajectories, prognostic tools, cancer pain and opioid safety, end-of-life symptoms, withdrawal of support and paediatric palliative care.</p>
  <div data-viz="mtf" data-q="ag02b-1"></div>
  <div data-viz="mtf" data-q="ag02b-2"></div>
  <div data-viz="mtf" data-q="ag02b-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag02b-p2">
  <h2>Part II · SOE 3 · End of life and withdrawal of support in intensive care</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A 78-year-old patient has received mechanical ventilation for 9 days following an exacerbation of advanced COPD. The patient has a PaO₂ ≤55 mmHg, a PaCO₂ ≥50 mmHg, right heart failure and a serum albumin concentration &lt;2.5 g/dL, and is receiving a continuous cisatracurium infusion. Following a shared decision, the family wishes to withdraw ventilatory support and keep the patient comfortable. Explain this patient's prognosis, the management of neuromuscular blockade before extubation, the control of dyspnoea/anxiety during extubation and the information you would give the family about the dying process.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Trajectory and prognostic framework:</strong> This course fits the organ failure trajectory. Prolonged ventilation, older age, right heart failure and low albumin are adverse prognostic markers. New oxygen dependence and extubation failure are not stated in the case. An individual survival time cannot be derived from a group median. ${K8('75–78')}</li>
    <li><strong>Stopping the neuromuscular blocker infusion:</strong> Do not induce paralysis before extubation. Stop the cisatracurium infusion and wait for neuromuscular function to recover before extubation unless the delay would place an excessive burden on the patient. Residual blockade masks dyspnoea and distress. ${K8(85)}</li>
    <li><strong>Symptom control and drug safety:</strong> An opioid (e.g. morphine) for pain and breathlessness and a benzodiazepine for agitation and anxiety are titrated; the aim is the patient's comfort. In separate studies, a higher drug rate has been reported to be associated with a longer time from extubation to death. ${K8('83–85')}</li>
    <li><strong>Dying process and informing the family:</strong> The family is told about acrocyanosis, loss of the radial pulse (~1 hour before), irregular breathing/Cheyne–Stokes and terminal secretions ("death rattle"; it is difficult to infer the patient's distress from the sound alone; the evidence for antimuscarinics is weak), and religious/spiritual support is offered. ${K8('83–84')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw Lunney's 4 death trajectories (function vs time) side by side and distinguish the exacerbation–recovery steps in a COPD/CHF patient from the cancer trajectory. ${K8('75–76')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following. (1) If the family of a patient with advanced dementia asks for a feeding tube (PEG), how would you respond on the basis of evidence? ${K8(81)} (2) Why would methylphenidate be considered instead of an SSRI in a depressed cancer patient whose life expectancy is weeks to months? ${K8(82)} (3) How do the diagnostic profile and symptoms of paediatric palliative care patients differ from those of adults? ${K8(85)}</div>
</section>

<section class="wrap blk ders-sec" id="ag02b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The four death trajectories are sudden death, terminal illness, organ failure with decompensation (COPD/CHF) and frailty with slow decline (Fig. 52.10); once dialysis is withdrawn, patients live a mean of 8–12 days. ${K8('75–77')}</li>
    <li>In a patient who cannot take drugs orally, SC infusion is safe; 76% of patients reported relief with the WHO analgesic ladder. Pain remains refractory in 10–20% of cases. In a trial of intrathecal analgesia for refractory pain (n=202), the intrathecal group experienced less fatigue and showed a trend towards higher 6-month survival (53.9% vs 37.2%). ${K8('77–80')}</li>
    <li>Low-dose morphine (COPD RCT, 20 mg/day SR) improves dyspnoea, and appropriate opioid titration does not hasten death; in malignant bowel obstruction, steroid + octreotide is step 1, and PEG is not recommended in advanced dementia. ${K8('80–82')}</li>
    <li>Methylphenidate acts in 1–3 days in a depressed patient with a short life expectancy; end-of-life delirium (28–88%) may resolve in about half, and dark towels and sedation are used during a major bleed. ${K8('82–83')}</li>
    <li>When life support is withdrawn, a neuromuscular blocker is not started for the purpose of extubation; in paediatric consultations congenital and neuromuscular diagnoses predominate, survival after the first consultation is generally longer and neurological findings are more common. ${K8('84–85')}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/agri/02a">← Palliative and hospice care, surgical decisions in the seriously ill patient, cancer recurrence and structured communication (SPIKES/VALUE)</a>
    <a href="#/dersler/agri/03a">Next: Acute–chronic pain transition, preventive analgesia, NNT chart, IV PCA and neuraxial opioid CSF pharmacokinetics →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['ag02b-1'] = soru(
    1,
    'Which of the following are true about death trajectories, prognostic measures and non-cancer end-of-life indicators?',
    'K8 C2 B52 · Death trajectories and prognosis',
    [
      {
        t: 'Patients with COPD and congestive heart failure typically follow the "terminal illness" trajectory, with a uniform, rapid decline after a good functional period.',
        d: false,
        n: 'False. Patients with COPD and CHF generally follow the "organ failure" trajectory, with alternating episodes of decompensation and recovery [[K8 C2 s. 75–76]].'
      },
      {
        t: 'About 20% of the deaths each year in patients with end-stage renal failure on dialysis are due to discontinuation of dialysis, and survival after discontinuation averages 8–12 days.',
        d: true,
        n: 'True. 20% of annual deaths in dialysis patients are due to withdrawal of support; after withdrawal, patients survive a mean of 8–12 days [[K8 C2 s. 77]].'
      },
      {
        t: 'As cancer progresses, the patient\'s performance status and laboratory values become more decisive than the primary tumour type in predicting survival.',
        d: true,
        n: 'True. According to Figure 52.11, the importance of cancer type decreases as disease progresses; functional status, symptoms and laboratory findings become more important [[K8 C2 s. 76]].'
      },
      {
        t: 'The BODE index in COPD, which includes the 6-minute exercise test, is always the most practical daily tool for bedside anaesthetic assessment.',
        d: false,
        n: 'False. Because it requires a 6-minute walk test, the BODE index is not practical for the anaesthetist at the bedside [[K8 C2 s. 77]].'
      },
      {
        t: 'In patients over 65 years on dialysis for chronic renal failure, the 10-year survival probability is only about 3.1%.',
        d: true,
        n: 'True. Life expectancy is 16–33% of that of age- and sex-matched peers, and 10-year survival at >65 years is 3.1% [[K8 C2 s. 77]].'
      }
    ]
  );

  VERI.sorular['ag02b-2'] = soru(
    2,
    'Which of the following are true about end-of-life pain treatment, adjuvants and symptom management?',
    'K8 C2 B52 · Pain and symptom control',
    [
      {
        t: 'In a randomised controlled trial of 202 patients with refractory cancer pain, an intrathecal drug delivery system reduced fatigue/sedation compared with the control group and showed a trend towards higher 6-month survival (53.9% vs 37.2%).',
        d: true,
        n: 'True. Intrathecal analgesia reduced the pain score and systemic opioid side effects and showed a favourable trend in 6-month survival [[K8 C2 s. 80]].'
      },
      {
        t: 'Clinical studies have consistently proved that appropriately titrated opioids in the last 48 hours before death hasten the patient\'s death.',
        d: false,
        n: 'False. Morita (n=209) found no effect on survival, and Portenoy reported a weak association explaining less than 10% of the variability when assessed with other variables; appropriate opioid use does not hasten death [[K8 C2 s. 80]].'
      },
      {
        t: 'In patients with advanced dementia, placement of a percutaneous feeding tube (PEG) does not prevent pneumonia and does not improve survival; it is therefore not recommended.',
        d: true,
        n: 'True. According to the book, in advanced dementia a percutaneous feeding tube does not prevent pneumonia, does not improve survival and is not recommended [[K8 C2 s. 81]].'
      },
      {
        t: 'In malignant bowel obstruction not suitable for surgery, steroids with octreotide or anticholinergic agents are regarded as first-line adjuvant treatments.',
        d: true,
        n: 'True. Table 52.3 and the text recommend octreotide or hyoscine/glycopyrronium together with glucocorticoids as first-line treatment in MBO [[K8 C2 s. 79, 81]].'
      },
      {
        t: 'In depressed palliative care patients with a life expectancy of weeks to a few months, SSRIs act in 1–3 days and are therefore faster than methylphenidate as the first choice.',
        d: false,
        n: 'False. SSRIs and MAOIs take 1–2 months to act, whereas methylphenidate takes effect in 1–3 days and has been well studied in patients with a short life expectancy [[K8 C2 s. 82]].'
      }
    ]
  );

  VERI.sorular['ag02b-3'] = soru(
    3,
    'Which of the following are true about the dying process, withdrawal of life support and paediatric palliative care?',
    'K8 C2 B52 · Dying process and paediatrics',
    [
      {
        t: 'Before withdrawing mechanical ventilation (extubation) in intensive care, wait for any residual neuromuscular blockade to wear off unless the delay would place an excessive burden on the patient.',
        d: true,
        n: 'True. Patients should not be paralysed before extubation, because neuromuscular blockade prevents assessment of distress and leaves suffering unrecognised [[K8 C2 s. 85]].'
      },
      {
        t: 'Large placebo-controlled studies have definitively proved the clear superiority of sublingual atropine against terminal secretions ("death rattle").',
        d: false,
        n: 'False. No difference was found between atropine, hyoscine butylbromide and scopolamine, and sublingual atropine showed no superiority over placebo [[K8 C2 s. 83]].'
      },
      {
        t: 'In 74 patients followed after extubation, the same study showed that increases in both morphine and benzodiazepine infusion rates prolonged the time to death.',
        d: false,
        n: 'False. In separate studies, a 1 mg/h difference in infusion rate was associated with a difference in time to death of 8 minutes for morphine and 13 minutes for benzodiazepines. Causality has not been shown [[K8 C2 s. 84–85]].'
      },
      {
        t: 'The most common diagnoses in children referred to palliative care are advanced solid organ cancers, as in adults, and neurological findings are rare.',
        d: false,
        n: 'False. The most common disorders in paediatric palliative care are congenital and neuromuscular in origin, and neurological findings are more common than in adults [[K8 C2 s. 85]].'
      },
      {
        t: 'Regional anaesthesia techniques have been reported to be useful in paediatric palliative care patients whose pain cannot be controlled with systemic treatment.',
        d: true,
        n: 'True. Although specific paediatric drug data are limited, regional anaesthesia has been reported to be useful in refractory paediatric pain [[K8 C2 s. 85]].'
      }
    ]
  );
})();
