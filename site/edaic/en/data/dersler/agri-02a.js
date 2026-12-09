VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag02a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['tanim', 'Palliative care and hospice'],
    ['cerrahi', 'Surgery and cancer'],
    ['iletisim', 'SUPPORT and communication'],
    ['protokol', 'VALUE / SPIKES / NURSE'],
    ['prognoz', 'CPR and prognosis'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/agri/02a'] = {
    grup: 'dersler',
    eyebrow: 'Pain · Chapter 2 · Lesson 02a · Miller supplement',
    baslik: 'Palliative and hospice care, surgical decisions in the seriously ill patient, cancer recurrence and structured communication (SPIKES/VALUE)',
    lede: `Palliative care is not limited to the last days of life: at every stage of serious illness it reduces symptoms and cost, and structured communication tools (Best Case/Worst Case, VALUE, SPIKES, NURSE) support care that is consistent with the patient’s goals. ${K8('62–75')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag02a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag02a-tanim">
  <h2>Palliative care and hospice: definitions, team, ICU integration and outcomes</h2>
  <p class="intro">The WHO and the Center to Advance Palliative Care (CAPC) define palliative care as an interdisciplinary approach that prevents and relieves physical, psychosocial and spiritual suffering in serious illness at any age and stage, alongside treatment intended to cure the disease. ${K8('62–63')}</p>

  ${sekil('palyatif', 'Who provides what during a home hospice visit?', `The points on the nurse, the patient, the adjustable bed and the carer identify the services available through home hospice care. ${K8(67)}`)}

  <h3>When does care begin in serious illness?</h3>
  <p>When patients first report pain, they may still be receiving treatment for the underlying disease. At this stage, investigating the symptom, understanding the carer’s concerns and asking about the patient’s expectations of treatment are part of palliative care. As the patient deteriorates, the balance between disease-modifying treatment and comfort care changes. After death, the team’s relationship with the family can continue as bereavement support. ${K8('62–64')}</p>
  <p>Palliative care describes work done by several professions. Palliative medicine, in contrast, is the specialty of a physician trained in this field, which also covers treating the symptoms of serious illness and supporting difficult decisions. There is no sharp transition between the first complaint and the final need for care. On the same day, a patient may receive both treatment for the disease and help for the distress that treatment causes. ${K8('62–64')}</p>
  <h3>Assessing the burden of illness on the patient and family</h3>
  <p>At the centre of Figure 52.1 is not only the diagnosis but also who the patient is. The same disease may require a different care plan in people of different age, developmental level, disability, language, education and health literacy. The person’s beliefs, strengths, living conditions and responsibilities within the family emerge in the conversation. ${K8('63')}</p>
  <ul>
    <li><strong>Disease and treatment.</strong> Identify the primary diagnosis and the findings that affect its course. Distinguish secondary problems such as dementia, psychiatric illness or substance use, and newly developed delirium, seizure or organ failure. Drug side effects, toxicity and allergy may also explain the patient’s distress. ${K8('63')}</li>
    <li><strong>Physical function.</strong> Ask about alertness, cognition, mobility, swallowing and toileting needs as well as pain and breathlessness. Hearing and vision loss, sexual function, fluid and food intake, wound care and the ability to move safely determine what support the patient needs in daily life. Smoking and alcohol habits are also part of the assessment. ${K8('63')}</li>
    <li><strong>Symptom screening.</strong> Respiratory and circulatory problems may appear as cough, oedema, hiccups, apnoea or agonal breathing. Nausea, vomiting, diarrhoea, abdominal distension, refractory constipation, obstruction, dyspepsia and dysphagia may impair nutrition. Ask specifically about dry mouth and mucositis. ${K8('63')}</li>
    <li><strong>Complaints that are easier to overlook.</strong> Dry skin, nodules, rash or itching may prevent the patient from resting. Anorexia, cachexia, fatigue, weakness, insomnia, agitation and drowsiness may accompany loss of function. Bleeding, fever or rigors, pleural or peritoneal fluid, lymphoedema, incontinence, myoclonus, odour, sweating, dizziness and fainting are also part of this screening. ${K8('63')}</li>
    <li><strong>Psychological burden.</strong> Explore anger, hopelessness, loneliness and guilt together with anxiety and depression. The patient may fear being a burden, being abandoned or losing control. How the patient sees himself or herself, how he or she coped with past difficulties and what preserves his or her sense of independence make it easier to understand the goals of care. ${K8('63')}</li>
    <li><strong>Social life and daily tasks.</strong> Find out who is able to provide personal care at home and whether the patient looks after a relative or a pet. Telephone and transport access, financial resources, working conditions and the safety of the environment affect whether a plan can be carried out at home. Social support, privacy, family roles and protection of the carer are addressed separately. ${K8('63')}</li>
    <li><strong>Spiritual and legal needs.</strong> Ask about the values that give the person’s life meaning, the community he or she belongs to and the rituals he or she wishes to continue. Matters such as power of attorney, advance directives, wills, inheritance, custody and guardianship may preoccupy the family. A meeting with a spiritual counsellor or a request for a special ceremony is arranged according to the patient’s own preference. ${K8('63')}</li>
    <li><strong>Loss and grief.</strong> Grief may begin before death. The patient may want to say goodbye, resolve unfinished matters in their relationships, or pass on an object or a thought. As death approaches, the later parts of care are preparing the family for the changes to be expected, support in the final hours, notification and documentation, transport of the body and memorial ceremonies. ${K8('63')}</li>
  </ul>
  <h3>The role of every clinician and the contribution of the specialist team</h3>
  <p>The primary palliative care skills in Figure 52.2 are the responsibility of every clinician, including anaesthetists. ${K8('62–65')} The physician who first assesses the patient’s pain and other symptoms starts treatment. Basic management of depression and anxiety, discussing prognosis and treatment goals, understanding the patient’s distress and learning resuscitation preferences are also primary skills. Referring to a specialist does not require handing over all care. For example, the team can continue to monitor pain while asking for specialist support for a disagreement about goals within the family. ${K8('62–64')}</p>
  <p>Problems that suggest the need for specialist support include refractory pain and other symptoms, complicated grief and existential distress. Disagreement may arise among family members, between the family and staff, or between two treating teams. When it is thought that continued treatment cannot provide the benefit the patient aims for, the specialist team helps to clarify what outcome each party is talking about. ${K8('64')}</p>
  <p>The disciplines in Box 52.1 prepare a shared care plan. The physician treats diseases and symptoms and gives counselling. Within the scope of their duties, the nurse takes part in symptom control, assesses psychosocial and spiritual needs and maintains communication between the patient and the team. The boundary of duties may vary with training and regional practice. ${K8('65')}</p>
  <p>The social worker meets the family and the team, identifies the social barriers to discharge and establishes links with community services. The spiritual counsellor explores the spiritual distress the patient is experiencing and makes it easier for him or her to reach the practices he or she wants and local sources of support. A pain specialist trained in anaesthesia, the pharmacist, the rehabilitation team and the psychiatrist join this core team as needed. ${K8('65')}</p>
  <h3>Access to services and the place where care is given</h3>
  <p>The word palliative derives from the Latin for “to cloak”. The hospice movement, started in England in the 1960s by Dr Cicely Saunders, reached the USA in the 1970s. The hospice principle of relieving suffering was in time applied to people with serious illness whatever their life expectancy. ${K8('62–63')}</p>
  <p>In the USA, palliative medicine was recognised as a separate specialty in 2006. The first certifying examination was held in 2008. Anaesthesiology is one of ten specialties whose practitioners can train in this field. Between 2008 and 2017, 125 anaesthetists were certified. In the period the book reports, there were over 7600 specialists in the USA, and 1–2% of those completing subspecialty training each year came from anaesthesiology. ${K8('62–63')}</p>
  <p>The ageing population and advances in treatment have contributed to the growth of the group living with several chronic diseases. In the US data reported in the book, medical care spending exceeds $600 billion, and 42% of the spending goes to 5% of patients. ${K8('62–65')} Frequent or prolonged admissions, multiple comorbidities and a life expectancy of under one year are common in the high-need group. Families complain about inadequate pain control as much as about being unable to discuss the prognosis in a way they can understand. ${K8('63–64')}</p>
  <p>In the period the book reports, about half of countries had at least one palliative care or hospice service. There was one palliative care physician per 1000 people in Niue, per 8.5 million in China and per 90 million in Pakistan. An estimated 80% of people with pain worldwide had no access to opioids. ${K8(64)} Access to opioids may be limited by fear of addiction and national regulations. The WHO’s public health approach therefore addresses education, drug availability and health policy together. ${K8('64–65')}</p>
  <p>In the USA, inpatient service is provided as a separate inpatient unit or as a consultation. A team was reported in about two-thirds of hospitals and in 85% of medium and large hospitals. By bed size, the rate is 90% in hospitals with more than 300 beds and 67% in those with at least 50 beds. Of cancer centres, 20–26% have provided inpatient palliative services. ${K8('62–65')} All the hospitals surveyed in New Hampshire and Vermont, 89% in Rhode Island and 88% in Massachusetts have a programme. Against this 88–100% range in the north-east, fewer than one in three hospitals in Arkansas, Mississippi and Alabama reported a programme. Reimbursement restrictions may make it difficult for a patient who is not yet eligible for hospice to receive the same service at home. ${K8('65')}</p>
  <h3>What can an inpatient consultation change?</h3>
  <p>In a retrospective study of six hospitals, the cost reduction associated with consultation per admission was $1700 for those discharged alive and $5000 for those who died in hospital. In a separate study of Medicaid beneficiaries, admission cost was on average $6900 lower. ${K8(65)} The dollar amounts from different studies cannot be added together to calculate the expected saving for a single patient. In advanced cancer with multiple comorbidities, requesting an opinion early in the admission has been found to be associated with lower cost. ${K8('65')}</p>
  <p>The benefit of consultation is not measured by expenditure alone. The team can help to build a shared view of whether invasive support will serve the patient’s goals. In a cohort of 41,000 patients, those who received consultation had lower emergency care cost, lower service use and a lower 30-day readmission rate. ${K8(65)} The studies also assessed quality of life, symptom burden and carer satisfaction. In some series, time spent in hospital and in-hospital death decreased, with no increase in hospital mortality. ${K8('65')}</p>
  <ul>
    <li><strong>Initial assessment.</strong> Recognise acute conditions such as major trauma, sepsis or multiple organ failure, and progressive diseases such as metastatic cancer, cirrhosis and chronic kidney failure. The team treating the patient performs the initial assessment. The team checks for needs beyond those arising from the underlying disease itself. ${K8('66')}</li>
    <li><strong>Specialist opinion.</strong> Returning to hospital with the same problem, losing daily functions or staying in the ICU for at least 7 days are additional indicators. A symptom that is hard to control, a difficult decision or the carer’s need for support clarifies what the consultation should address. ${K8('66')}</li>
    <li><strong>Delivery model.</strong> In the consultative model, the specialist team gives recommendations to the responsible physician. In the integrative model, the surgeon or intensivist does this within his or her usual care. The hybrid model combines the two routes. The book does not present any one model as superior for all hospitals. ${K8('66')}</li>
  </ul>
  <p>In the surgical ICU there are two different opportunities for early conversation. Some patients move back and forth between emergency procedures and intensive care, and the prognosis remains uncertain during a long stay. In a trauma or acute surgical patient, however, deterioration can be very rapid. In a trauma series, early preference assessment and a team meeting were accompanied, with no change in mortality, by decisions for DNR and withdrawal of life support, and by a shorter ICU stay in those who died. ${K8('66')}</p>
  <p>If screening produces only an alert, it is not certain that the consultation will actually take place. In a study of 10 triggers in the surgical ICU, the criteria included an ICU stay of more than one month, more than three ICU admissions in the same hospital stay, multiple organ failure and an expectation of death during the current admission. The final decision was left to the responsible physician and consultations did not increase. The general seven-day indicator in the book and the one-month criterion of this study have been used for different purposes. ${K8('66')}</p>
  <p>In another programme, screening was followed by direct contact between the intensivist and the palliative team. In one year, the number of consultations rose by 113% in the medical ICU and 51% in the surgical ICU. ${K8(66)} In a separate programme for liver transplant patients, a family meeting was held within 72 hours of admission to the surgical ICU. The time to a DNR decision and the ICU stay shortened, and mortality did not change. ${K8(66)} In this programme, patient preferences were documented more often and families were able to spend more time with their relatives before death. Hospital administrators, intensive care staff and the palliative team are advised to develop criteria together, using their own patient data. ${K8('66')}</p>
  <h3>Outpatient support and hospice eligibility</h3>
  <p>An outpatient clinic can continue follow-up after discharge, or provide symptom management and psychosocial support to a patient who has never been admitted. Staffing and accessibility of clinics vary from institution to institution. In the 2010 randomised study of Temel and colleagues, 151 patients with metastatic lung cancer were followed. When early outpatient palliative care was added to standard oncology treatment, patients reported better quality of life and had less depression. In this group, which received less aggressive treatment at the end of life, mean survival was 2.7 months longer. ${K8(67)} After a recommendation for early initiation in stage IV lung cancer or high symptom burden, in 2017 ASCO recommended early consultation for all advanced cancer types. ${K8('66–67')}</p>
  <p>Systematic reviews have reported less aggressive treatment at the end of life, fewer and shorter hospital admissions, better symptom control and higher carer satisfaction. In the Cochrane review of early interventions in advanced cancer, the differences in quality of life and symptom intensity are small in size. The survival difference in a single randomised study cannot be presented as a gain expected for all patients. ${K8('67')}</p>
  <p>The meaning of hospice varies by country. In the US model (Figure 52.4), on moving to hospice, comfort-focused care replaces curative treatment. Two physicians certify eligibility. ${K8('67–68')} The attending physician and the hospice medical director judge that, if the disease runs its usual course, life expectancy will not exceed six months. If a patient whose prognosis exceeds the initial estimate is still found eligible at a face-to-face examination, the service can be extended for a further sixty days. In non-cancer diseases it is harder to predict a six-month course. ${K8('67–68')}</p>
  <p>In chronic lung disease, a poor response to bronchodilators, hypoxaemia at rest, and recurrent emergency visits and hospital admissions are among the findings considered in assessing eligibility. Because the guidelines are open to interpretation, the same patient may be assessed differently in different units. Resuscitation preference is discussed separately. A patient does not need to have a written DNR order to be admitted to hospice. ${K8('67–68')}</p>
  <ul>
    <li><strong>What is provided at home.</strong> A physician chosen by the patient, nurses, assistant staff, a social worker, a spiritual counsellor and volunteers may take part in care. The family is offered bereavement counselling for 1 year after the patient’s death. Equipment such as a medical bed or walking frame, and consumables such as dressings and catheters, meet a significant need. ${K8('67')}</li>
    <li><strong>Limits of home care.</strong> Access to a nurse 24 hours a day, 7 days a week, continuous home care, and a short inpatient stay when symptoms cannot be controlled are separate services. Telephone access does not mean that a carer will be at the patient’s side continuously. The package does not cover routine supervision or custodial care. ${K8('67')}</li>
    <li><strong>Payment and treatments (Figure 52.5).</strong> Medicare covers about 80% of hospice care. In the US model, a per-person daily payment is made. Drugs, admissions and treatments unrelated to the hospice diagnosis are outside the scope of this payment. One hospice unit may cover some treatments, such as palliative radiotherapy, while another may not. Most private insurers use similar criteria. ${K8('67')}</li>
  </ul>
  <p>From 1990 to 2010, the share of non-cancer diagnoses among hospice patients rose from 16% to 69%, and the share of Medicare beneficiaries receiving hospice from 5.5% to 44%. However, in 2010 the mean length of stay was 18 days. About one-third of patients lived less than 1 week after admission. Of cancer patients, 14.3% were referred to hospice only in the last 3 days of life. ${K8(68)}</p>
  <p>98% of family members recommended hospice to others. In a separate survey of more than 1500 bereaved relatives, the proportion rating care as “excellent” was 70% in hospice and under 50% in usual home health care. ${K8(68)}</p>
  <p>In one study, a hospice stay of 53–107 days was associated with savings, and in another, shorter stays were as well. It was calculated that if hospice use in cancers with a poor prognosis rose from 60% to 80% and the length of stay from 2 weeks to 6 weeks, annual savings could reach $1.79 billion. ${K8('68')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02a-cerrahi">
  <h2>Surgical decisions in the seriously ill patient, anaesthetists’ concerns and cancer recurrence</h2>
  <p class="intro">Palliative surgery aims to reduce symptoms and distress in incurable illness; however, because an unspoken, implicit “maximum postoperative care agreement” is often assumed between surgeon and patient, clear decision tools are needed before surgery. ${K8('68–71')}</p>

  <h3>How does the patient define the success of an operation?</h3>
  <p>The surgeon may aim to remove the tumour, whereas the patient may aim to be able to go home free of pain. When planning an intervention in an incurable illness, one must first discuss which symptom the procedure will relieve and which activity the patient hopes to regain. A technically successful intervention may result, for the patient, in an unacceptable loss of function or a long period of intensive care. ${K8('68–69')}</p>
  <p>In a 2004 series covering more than 1000 patients with advanced cancer, 30-day morbidity was 29% and mortality 11%. Symptoms were relieved in 80% of patients. In a 227-patient series in 2011, the same outcomes were 20%, 4% and 90% respectively. ${K8(68)} Symptom relief, morbidity and mortality at thirty days are separate endpoints. While a patient’s symptom is decreasing, a complication related to the operation may also develop. The authors attributed part of the improvement between the series to shared decision-making and better patient selection. This interpretation is not based on a cause-and-effect comparison. ${K8('68')}</p>
  <p>In a risk discussion, merely listing the names of complications is not enough for patients to picture what each outcome would mean for them. The recovery process the operation will require, possible changes in cognitive and physical function, prolonged ventilation, the need for dialysis or a care home, and the possibility of returning home are made concrete. ${K8('68–69, 71')} In the same conversation, the care that would continue with non-operative treatment is also explained. The patient’s comorbidities and the specific risks of the procedure are taken into account for the outcomes of both options. ${K8('68–69')}</p>
  <p>In the Best Case/Worst Case tool, each line drawn with pen and paper is a separate treatment option. The ends show two possible life experiences, and the oval in between shows the course the clinician considers most likely according to evidence and experience. The oval does not always sit in the middle. While the physician describes the two lines, the patient can decide specifically which outcome is acceptable to him or her. ${K8('68–69')}</p>
  ${sekil('karar', 'Two ranges of outcomes for the same patient', `On each line, the star shows the best case, the oval the most likely case and the square the worst case. The rings show what the outcome you select corresponds to in the two treatments. The vertical distance is not a scale of probability or time. ${K8(69)}`)}

  <p>In focus groups, older patients and their relatives reported that seeing the different paths side by side made decision-making easier. Surgeons said that the drawing gave the conversation a structure and made it easier to explain that the patient’s care would continue in the non-operative option too. These are qualitative findings about how the tool is perceived. The tool is not a model that calculates how many weeks a particular patient will live. ${K8('68–69')}</p>
  <h3>Three time points in anaesthetic assessment</h3>
  <ul>
    <li><strong>Before consent.</strong> Decision-making capacity may change within the same admission. Assess cognitive status at the time consent is given. Review recent drugs and chemotherapy, metastases, wounds and the pre-procedure level of function. If you plan a neuraxial block, assess whether coagulopathy, thrombocytopenia or neutropenia would contraindicate the block. ${K8(69)} Knowing the prognosis affects both the anaesthetic plan chosen and the benefit and burden explained to the patient. ${K8('69')}</li>
    <li><strong>Moving into the operating theatre.</strong> Protect fragile skin intraoperatively and plan postoperative nausea and vomiting (PONV) prophylaxis. The team must know the perioperative resuscitation plan. If an existing limitation is temporarily suspended, clarify with the patient, surgeon and nurse when the previous plan will come back into force. In those on high-dose opioids, plan analgesic requirements in advance. Analgesia in chronic opioid therapy is covered in <a href="#/dersler/agri/01e">Pain 01e</a>. ${K8(69)} The ASA approach to perioperative limitations, consent and DNAR assessment is in <a href="#/dersler/klinik/41b">the relevant ethics lesson</a>. ${K8('69')}</li>
    <li><strong>Recovery and handover.</strong> For most patients, standard postoperative care is appropriate. The risk of pain, delirium, nausea and vomiting varies from patient to patient. The receiving team must learn what treatment limits are in place and when any temporary change should end. ${K8('69')}</li>
  </ul>
  <p>The pain specialist can adjust drug therapy in hospice and help deliver interventional treatments. An anaesthetist working in intensive care may be asked to assess the patient’s eligibility for hospice and to discuss with the family the possibility of care at home. In the operating theatre, these two perspectives make it easier for the team to discuss whether the intervention will meet the patient’s real goal. ${K8('64, 68')}</p>
  <h3>How should the evidence on anaesthesia in cancer surgery be read?</h3>
  <p>When reading Table 52.1, first determine the study model and then the outcome measured. An immune cell count and a measure of cell activity are distinct outcomes. A change in a cellular response in an animal does not, by itself, show that a tumour will recur in a patient. ${K8(70)}</p>
  <p>An experiment measuring proliferation in cell culture does not directly test the effect of a drug on a patient’s recurrence risk over the years. In a human study, too, one must look at which endpoint was followed. ${K8('69–70')}</p>
  <p>The cellular effect of a single drug and the effect of an anaesthetic technique on patient outcome are two separate research questions. In some studies of regional techniques, a possible benefit in terms of mortality has been reported. However, death and tumour recurrence are different endpoints. The meta-analyses reported in the book have not shown a definite benefit or harm between general and regional anaesthesia in terms of recurrence. ${K8(69)}</p>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Drug / Technique (Table 52.1)</th><th>Potential effects on antitumour host defence</th><th>Clinical summary and state of the evidence</th></tr></thead>
      <tbody>
        <tr><td><strong>Ketamine / Thiopental / Propofol</strong></td><td>In animal models, they reduce the number of natural killer (NK) cells (propofol) and both their number and activity (ketamine, thiopental). ${K8(70)}</td><td>Mostly in vivo/in vitro animal data. ${K8('69–70')}</td></tr>
        <tr><td><strong>Volatile agents</strong></td><td>In animals, they inhibit IFN stimulation of NK cytotoxicity; in humans, they reduce NK cell number; in melanoma excision, they have been associated with a worse outcome than local anaesthesia. ${K8(70)}</td><td>The melanoma finding is an association. It cannot be concluded from this that a volatile anaesthetic causes recurrence. ${K8('69–70')}</td></tr>
        <tr><td><strong>Nitrous oxide (N₂O)</strong></td><td>In animals, it accelerates lung/liver metastasis and suppresses haematopoietic cell formation. ${K8(70)}</td><td>No effect on the outcome of colorectal cancer surgery has been shown in humans. ${K8(70)}</td></tr>
        <tr><td><strong>Local anaesthetics and COX-2 inhibitors</strong></td><td>Lidocaine inhibits the EGF receptor and tumour proliferation in vitro, and ropivacaine inhibits cancer growth; COX-2 inhibitors show anti-angiogenic and antitumour effects in animals. ${K8(70)}</td><td>Favourable in vitro / preclinical effects are being investigated in further studies. ${K8('69–70')}</td></tr>
        <tr><td><strong>Opioids vs Tramadol</strong></td><td>Morphine inhibits cellular immunity/NK activity in animals and humans, and fentanyl inhibits NK activity in humans; in contrast, <strong>tramadol</strong> stimulates NK activity in animals and humans. ${K8(70)}</td><td>These cellular responses alone do not determine the recurrence risk. ${K8('69–70')}</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="ag02a-iletisim">
  <h2>Advance care planning, SUPPORT findings, surgical buy-in and spirituality</h2>
  <p class="intro">The American College of Physicians describes quality communication in seriously ill patients as a "low-cost, high-value intervention"; yet the SUPPORT study and surveys of residents and physicians have shown deep communication gaps in real clinical practice. ${K8('69–72')}</p>

  <h3>The difference between writing a directive and building a shared care plan</h3>
  <p>Advance care planning is an opportunity to discuss in advance what care a person would want if he or she later becomes unable to decide. As illness and living conditions change, a previously stated preference may also change. The Patient Self-Determination Act (PSDA), which came into force in the USA in 1991, obliged healthcare institutions to inform patients of their rights and to develop policy and education on this. The existence of a document does not, by itself, show that the team that will implement it understands the patient’s intention. ${K8('69–70')}</p>
  <p>The two-year SUPPORT study, published in 1995, enrolled 9105 patients from 5 centres across nine groups of advanced disease. Six-month mortality was 45–48%. In the observational part of the study, the researchers examined how closely the written order and the physician’s understanding matched the patient’s decision. In the intervention part, prognostic information was given to the clinician. A nurse facilitated information sharing, advance care planning and pain assessment. The study was therefore broader than simply giving patients a form and watching the outcome. ${K8('70')}</p>
  <p>Although more decisions were recorded, the expected improvement in communication, pain and resource use could not be shown. 49% of those who did not want CPR had no written DNR order. Only 14% of patients who completed an advance directive had discussed it with their physician. 1 week after admission, only 25% of physicians were aware of their patient’s directive. ${K8(70)} These percentages should not be read as successive steps or as losses from the same patient group. (Atlas note: the Turkish translation states that the intervention had “no adverse effect”; the original SUPPORT result is that there was no improvement in the outcomes measured.) ${K8('70')}</p>
  <p>Even in a conversation that seems successful, clinician and patient may understand different things by the word “treatment”. When systemic therapy, radiotherapy or surgery was offered for cancer in which cure was no longer possible, 50–75% of patients expected complete recovery from this treatment. ${K8(70)} The book stresses that it is not known how much of this gap arises from the explanation and how much from the difficulty of understanding or accepting the information. ${K8('70')}</p>
  <p>For an early conversation, it is recommended that a physician who knows the patient set aside time when life expectancy is about 1 year, while the patient is still being followed as an outpatient and able to take part in the conversation. In research, better communication has been associated with earlier hospice referral, fewer life-prolonging interventions at the end of life and care more consistent with preference. In contrast, when the conversation is postponed until mechanical ventilation is needed, it becomes harder to hear the patient’s voice directly. ${K8('69–70')}</p>
  <h3>What does accepting an operation mean?</h3>
  <p>A patient may think that an operation will correct the acute problem and return him or her to his or her previous life. The surgeon, on the other hand, may assume that accepting the operation means also accepting maximal life support for any complications that arise afterwards. This implicit surgical agreement (<em>buy-in</em>) was also seen in the national survey. More than half of surgeons had avoided operating on a patient who did not want indefinite life support after surgery. ${K8('70–71')} If these two expectations are not discussed openly at the time of consent for surgery, conflict may arise between teams when the family later wants to limit treatment. ${K8('70–71')}</p>
  <p>In records of high-risk surgical conversations, the phrase “major surgery” was most often followed by a technical description of the procedure. Even where the usual course of recovery was described, outcomes that change the patient’s daily life, such as long-term respiratory support or dialysis, were mentioned less. Patients undergoing high-risk surgery asked for clearer information on three matters. They wanted to know the necessity of the operation and its alternatives, what kind of recovery they could expect, and the treatment limitations during the perioperative period. The patient’s anxiety, difficulty understanding information, a short conversation time and the lack of any earlier discussion of goals of care may widen this gap. ${K8('71')}</p>
  <p>Observations in three intensive care units also covered different ways of working. One unit was run by trauma surgeons, one by surgeons and intensivists together, and another by intensivists. When surgeons focused on the patient’s postoperative recovery, the decision to withdraw life support could be delayed. The intensive care team, in contrast, took into account the overall prognosis and limited resources. The family could therefore hear conflicting messages from the two teams. ${K8(71)} These observations do not describe a fixed attitude for every surgeon or intensivist. ${K8('71')}</p>
  <h3>Hearing the voice of the patient and relative</h3>
  <p>Although communication training has become widespread in medical schools, the durability of the skills learned may be limited. Even a physician who asks for consent to an intervention may have difficulty asking about resuscitation preference. 40–75% of physicians felt inadequate in breaking bad news. Only 9% of surgical residents found their palliative training adequate, whereas 90% of internal medicine residents wanted additional training for DNR conversations. ${K8('70–71')} It is important that these conversations are often conducted by residents. The requirement of basic palliative knowledge in board examinations does not guarantee that a resident feels prepared to manage a difficult family meeting. ${K8('70–71')}</p>
  <p>A doctor’s own assessment of his or her clarity and what the patient understands can diverge. An oncologist may believe they have explained the situation clearly while the patient misunderstands the stage or the prognosis. In an ICU study, the proportion rating prognostic communication positively was 90% among surgeons, 23% among intensivists and 3% among nurses. In a separate study, physicians misunderstood the CPR preference of 30% of patients with metastatic cancer. ${K8(71)} Recording studies have found that physicians emphasised technical details, moved away from emotional topics and did most of the talking themselves. Satisfaction was reported to be higher in conversations in which the family could speak more and heard supportive statements. The book does not provide comparable data specific to anaesthetists. ${K8('71')}</p>
  <p>In Virdun’s qualitative meta-analysis, families gave priority to trust in the physician, understandable and honest information, shared decision-making and empathy. Shared decision-making does not mean leaving all the responsibility to the family. The physician uses clear language, provides the information needed for the decision, and asks the relative to speak in order to get to know the patient. Ask the patient how much information he or she wants, without trying to infer it from race or ethnic origin. If he or she wishes, the patient may choose a proxy to represent him or her. ${K8('71–72')} Some carers may want more detail than the patient wants. Because how much the patient wants to take part in decision-making may change as the illness progresses, it is necessary to return to his or her preference. ${K8('71–72')}</p>
  <p>Spirituality covers experiences that give a person’s life meaning and purpose and make him or her feel connected to his or her surroundings. Religion may be a part of this. In Swinton’s qualitative study of the care of 70 dying patients in intensive care, families and clinicians stated that this dimension mattered before, during and after death. A physician who wants to learn how beliefs affect treatment decisions can first ask whether the patient wants to discuss this subject. ${K8('72')} The question “What place do religion or spirituality have in your life?” can open this conversation. ${K8(72)}</p>
  <p>When a family wants the diagnosis withheld from the patient, first listen empathetically to the concern behind this request. Countries and families may differ in their customs about disclosing information. ${K8('72–73')} The approach recommended by experts is to make the decision depend on the patient’s preference. You can ask, “Would you like to receive this information directly yourself, or shall we first talk with a relative you choose?” ${K8(72)}</p>

  ${sekil('iletisim', 'When the family wants the diagnosis withheld', `First listen to the family’s concern. If the patient has capacity to make this decision, ask whom they want to include in the conversation. ${K8(72)}`)}
</section>

<section class="wrap blk ders-sec" id="ag02a-protokol">
  <h2>Structured communication protocols: VALUE, SPIKES, NURSE and the time-limited trial</h2>
  <p class="intro">All guidelines converge on the principles of active listening, validating emotion and checking understanding; VALUE guides family meetings, SPIKES helps clinicians break bad news, NURSE helps them respond to strong emotions and the Ariadne guide steers the serious illness conversation. ${K8('72–74')}</p>

  <h3>Moving from the patient’s priority to a recommendation in a serious illness conversation</h3>
  <p>In the Ariadne Serious Illness Conversation Guide (Figure 52.7), the purpose of the conversation is explained at the outset. Patients can consider how future care fits with what matters to them, without pressure to make a decision now. How the patient understands the stage the illness has reached and how much he or she wants to know about what lies ahead are asked separately. A person may know his or her diagnosis but may never yet have discussed possible loss of function. ${K8('72–73')}</p>
  <ol>
    <li><strong>Choose which aspect of the prognosis you will describe.</strong> If the course is very uncertain, say so openly and explain why you want to prepare for the possibility of rapid progression. ${K8(73)} If there is a reasonable estimate of time, use a range such as days to weeks or weeks to months. If function can be predicted better, describe how daily life may become difficult. ${K8('73')}</li>
    <li><strong>Explore goals, worries and sources of strength.</strong> Ask what the patient most wants to protect if health worsens. Spend time on the possibility he or she is most anxious about and the support that enables him or her to cope with it. The loss of an ability that is indispensable to the patient can change the meaning of a functional change that seems minor to the physician. ${K8('73')}</li>
    <li><strong>Find out the acceptable burden.</strong> Discuss how much treatment burden the patient could accept for the chance of gaining more time. Ask how well the family knows these preferences. These two topics help determine at what point a relative who may later need to decide in the patient’s place will join the conversation. ${K8('73')}</li>
    <li><strong>Take the recommendation back to the patient.</strong> Summarise the priority you have heard in your own words. Combine this priority with what you know about the illness and offer a care recommendation. Ask the patient whether the recommendation seems right for him or her, and say that support will continue. Document the conversation and pass it on to the clinicians who will take part in later decisions. ${K8('72–73')}</li>
  </ol>
  <p>When talking with the patient and family, it is not necessary to complete all the communication tools in sequence. The source states that no study has tested the superiority of the guides over one another, and that the effect of a particular guide on patient or family outcomes has rarely been examined. ${K8('72')}</p>
  <h3>Family meeting, bad news and responding to emotion</h3>
  ${sekil('protokol', 'Preparing the setting for a bad-news conversation', `The closed door shows the privacy of the conversation, and the points on the people show the information preference, the patient’s values and the empathic response. ${K8(74)}`)}

  <p>Explaining who is attending the family meeting and introducing the team and the family to one another is a useful start. The relative is asked to describe in his or her own words what the patient has been told so far. The purpose of the meeting is then summarised. This opening both reveals the information gap and ensures that the family’s real question is heard before a long clinical presentation. ${K8('72')} Family meetings held in the first 72 hours after ICU admission have been associated with a shorter hospital stay without an increase in mortality. ${K8('72, 74')}</p>
  <p><strong>A family meeting with VALUE (Box 52.2).</strong> When the relative describes what the patient has become unable to do over the past year, state the value of the information he or she has given (V). Acknowledge the distress (A) and listen to him or her silently (L). Try to get to know the patient as a person (U) and make room for the family’s questions (E). ${K8('74')} In the 2007 study of Lautrette and colleagues, this conversation was conducted together with a bereavement brochure. At three months, family members reported less psychological distress. ${K8('72, 74')}</p>
  <p><strong>Bad news with SPIKES (Baile, 2000, Box 52.3).</strong> Choose a spacious, quiet and private room for the conversation (Setting). Ask what the patient understands (Perception). Then find out whether he or she wants to hear the details or the general course (Invitation). Share the information without medical jargon (Knowledge). After the difficult news, allow silence and acknowledge the emotion (Empathy). Agree on the next step (Sequelae/Strategy). If the relative is not ready for the details at that moment, set a time to discuss the details together. Adapt the conversation to cultural preferences and the family’s reaction. ${K8('72, 74')}</p>
  <p><strong>Responding to emotion with NURSE (Back, 2005, Box 52.4).</strong> Anger may be part of coping with grief. Without personalising the reaction or becoming defensive, set the limit needed for safety. ${K8('72, 74')} Offer a name for the emotion you see, without assuming that you know for certain what the patient feels (N). Acknowledge how hard the experience is (U), state your respect for the effort shown (R) and say that your support will continue (S). Explore the emotion with an open question (E). In this way, the fear, loss or unmet expectation lying beneath the anger can be put into words. ${K8('72, 74')}</p>
  <p><strong>Time-limited trial.</strong> If the benefit of an intervention is uncertain, agree with the patient or family to evaluate the effect of the treatment together at the end of a defined period. ${K8('72–73')} The matter to be decided in this conversation is whether the intervention achieves the outcome that matters to the patient. ${K8('72–74')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02a-prognoz">
  <h2>Resuscitation outcomes, code status and prognostic uncertainty</h2>
  <p class="intro">Physicians tend to overestimate survival in patients near the end of life and to be pessimistic in the ICU; families want prognostic information in the form of ranges, even when the uncertainty is stated openly. ${K8('74–75')}</p>

  <h3>When we talk about resuscitation, which outcome do we mean?</h3>
  <p>CPR was first described in the 1960s for events arising during surgery and was later used outside the operating theatre. Surviving the initial resuscitation, being discharged alive from hospital, being alive one year later and being able to return to the patient’s previous level of function are different outcomes. More than half of those who have an in-hospital arrest survive the initial resuscitation, and about a quarter are discharged. ${K8(74)} When a family asks about the “chance of survival”, it is therefore important to find out which time point and which function matter. ${K8('73–74')}</p>
  <p>The initial rhythm and the time to defibrillation affect the outcome of in-hospital arrest. Survival has been reported as 37% with a shockable rhythm, 12% with pulseless electrical activity and 11% with asystole. ${K8('74')}</p>
  <p>In surgical patients, about 85% of arrests develop after surgery. Of elderly surgical patients discharged after CPR, about half had moderate or severe neurological impairment and 60% were alive at 1 year. The denominator of these rates is patients who were able to be discharged. In the studies reported in the book, the neurological benefit of mild hypothermia was more marked in out-of-hospital arrest. In the multivariate analysis of a study of those discharged, women’s cognitive, functional and psychiatric outcomes were worse. ${K8(74)}</p>
  <p>The code status conversation begins with the patient’s general health and goals. A person who gives priority to prolonging life may also accept an intervention with a low probability of success. Another person with the same disease may give priority to preserving independence and may not want an intervention that could result in a long intensive care stay. How the physician’s recommendation reflects this difference is a more meaningful topic of conversation than the abbreviation to be used. ${K8('74')}</p>
  <p>In a small simulation with cancer patients, no marked difference was shown in choice between asking the patient for his or her preference and directly recommending a “do not resuscitate” (DNR) order. ${K8(74)} In another study, “allow natural death” (AND) was not found to be superior to DNR. These studies do not identify a single best form of conversation. ${K8('74')}</p>
  <h3>On which outcome and which patient does the accuracy of prediction depend?</h3>
  <p>In 8 studies in which mean survival was 4 weeks, physicians’ estimates exceeded the actual time by about 30%. Accuracy increased in patients with a worse performance status. In a cohort in which 365 physicians assessed 504 patients, 63% of estimates were optimistic. Physicians had predicted survival about five times as long as patients actually lived. ${K8('74–75')} In this cohort, having known the patient for longer was associated with less accurate estimates. These findings relate to patients with a short life expectancy and do not give the direction of estimation error in every patient group. ${K8('74–75')}</p>
  <p>In intensive care, in contrast, a pessimistic estimate may be encountered. In a cohort of 851 mechanically ventilated patients, the subgroup in which physicians saw the chance of survival as under 10% had an ICU mortality of 71%. ${K8(75)} In a meta-analysis assessing mortality in the first 24 hours, physicians’ predictions appeared more accurate than algorithmic scores. Nevertheless, neither approach is reliable enough for a single patient. Tools that include clinical assessment may perform better than those based on purely objective data, and assessments on which several team members agree may also give better results than one person’s estimate. ${K8('75')}</p>
  <p>Predicting death is not the same as predicting that cognitive function will return or that the patient will be satisfied with his or her own quality of life. In a study following 521 medical ICU patients, physicians and nurses could not predict patients’ satisfaction with quality of life 6 months later. Nurses were more pessimistic and recommended withdrawing treatment more often. ${K8(75)} A person who feels well at six months may need help with some tasks. Figures 52.8 and 52.9 therefore show separately how the patient feels and how independent he or she is in daily life. ${K8('75')}</p>
  <ul>
    <li><strong>Treatment whose contribution to survival was doubted.</strong> Among those alive after six months, in the group formed according to the nurse’s assessment, the proportions who were independent, partly dependent and dependent are 45%, 42% and 13% respectively. In the physician group, the same order gives 17%, 83% and 0%. Their assessment of their own condition as good, poor or bad is in the first view of the chart. ${K8('75')}</li>
    <li><strong>Treatment whose contribution to quality of life was doubted.</strong> The proportions independent, partly dependent and dependent are 44%, 39% and 17% in the nurse group and 41%, 32% and 27% in the physician group. The self-assessment proportions in the second view answer a different question from these functional categories. ${K8('75')}</li>
  </ul>
  <p>87% of 179 surrogates wanted to learn the prognosis despite the uncertainty. ${K8(75)} Giving the family a time frame can make it easier to prepare for visits, leave and financial matters. Giving a range between hours and days, days and weeks, weeks and months, or months and years is an approach used for this purpose. Which range is appropriate is assessed together with the change in the patient’s function. ${K8('75')}</p>
  <p>Avoiding stating an exact time is different from avoiding the conversation altogether. The physician can explain why prediction is difficult and share the course he or she still considers possible. In a study using hypothetical statements, surrogates were able to interpret especially poor prognoses more optimistically than the physician intended. Asking the family to say in their own words what they heard can make this difference visible. The functional trajectories of diseases are covered in <a href="#/dersler/agri/02b">the next lesson</a>. ${K8('72, 75')}</p>

  ${sekil('prognoz', 'How did patients rate themselves six months after intensive care?', `Compare the two separate clinical questions in Figures 52.8 and 52.9. In each pair of columns, the left column shows patients grouped by the nurse’s assessment and the right column shows those grouped by the doctor’s assessment. ${K8(75)}`)}
</section>

<section class="wrap blk ders-sec" id="ag02a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on the palliative/hospice distinction, surgery and cancer recurrence in the seriously ill patient, SUPPORT and communication protocols, and the accuracy of prognostic predictions.</p>
  <div data-viz="mtf" data-q="ag02a-1"></div>
  <div data-viz="mtf" data-q="ag02a-2"></div>
  <div data-viz="mtf" data-q="ag02a-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag02a-p2">
  <h2>Part II · SOE 3 · Palliative surgery and family communication</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>For a patient offered high-risk surgery because of advanced cancer, palliative surgery or supportive treatment options are being discussed. The surgeon says, "The patient may need 2–6 weeks in intensive care after surgery. If they want the operation, they must agree to full resuscitation"; the patient’s spouse, meanwhile, requests, "Please don’t tell them that the cancer has spread or how serious it is." How would you integrate palliative care, explain the surgical risks, respond to the family’s request to withhold information from the patient and discuss prognosis?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>The palliative/hospice distinction and surgical goals:</strong> The goal of palliative surgery is to relieve symptoms. In one series, 20% morbidity and 4% mortality were reported; for a patient to receive palliative care, treatment does not have to be stopped (whereas hospice requires a prognosis of &lt;6 months, and a DNR is not mandatory). ${K8('67–68')}</li>
    <li><strong>Shared decision-making and addressing implicit surgical buy-in:</strong> Instead of the surgeon’s implicit assumption of "maximum ICU support", the best, worst and most likely outcomes of surgery and supportive care are visualised with the <strong>Best Case / Worst Case</strong> tool; the perioperative DNAR is reassessed (<a href="#/dersler/klinik/41b">Chapter 41b</a>). ${K8('68–69, 71')}</li>
    <li><strong>The family’s request to withhold information and structured communication:</strong> The family’s protective concern is heard with empathy, then the patient is asked whether he or she wants to receive the information directly or wants the family to receive it; in the family meeting, the steps of <strong>VALUE</strong>, for bad news <strong>SPIKES</strong>, and for anger/fear <strong>NURSE</strong> are applied. ${K8('72, 74')}</li>
    <li><strong>The prognostic framework and the time-limited trial:</strong> Knowing that 87% of surrogates want prognostic information even if uncertain, a time range (e.g. weeks to months) and the expected level of function are shared; for uncertain surgical/ICU interventions, a time-limited trial can be proposed, with reassessment after a defined period. ${K8('72–75')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw side by side the Best (★), Most Likely (⬭) and Worst (■) case range for surgery and supportive care, and explain the time-range approach of the Ariadne Guide. ${K8('69, 73')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following: (1) Why is automatic screening preferred to criteria left to physician discretion for increasing palliative care consultation in the surgical ICU? ${K8(66)} (2) What gap in advance care planning did the 9105-patient SUPPORT study reveal? ${K8(70)} (3) What is the state of the evidence on regional versus general anaesthesia and cancer recurrence? ${K8('69–70')}</div>
</section>

<section class="wrap blk ders-sec" id="ag02a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Palliative care is not limited to the end of life and can be given at every stage together with aggressive/curative treatment (early outpatient care in lung cancer has been associated with +2.7 months’ survival); it lowers hospital admission cost and ICU time without increasing mortality. ${K8('62, 65–67')}</li>
    <li>The US hospice model requires a life expectancy of ≤6 months (certification by 2 physicians), is comfort-focused and provides 1 year of bereavement support after death; a DNR directive is not required, and patients with non-cancer diagnoses came to account for 69% of hospice patients. ${K8('67–68')}</li>
    <li>The Best Case / Worst Case tool clarifies implicit surgical buy-in by illustrating surgery and supportive treatment in the seriously ill patient; meta-analyses have not definitively proved a difference between regional and general anaesthesia in cancer recurrence. ${K8('68–71')}</li>
    <li>In the SUPPORT study, 49% of those who did not want CPR lacked a written DNR; the structured communication protocols <strong>VALUE</strong>, <strong>SPIKES</strong> and <strong>NURSE</strong> address different communication needs. The reduction in family distress at three months is a finding of the study in which VALUE was used together with a bereavement brochure. ${K8('70–74')}</li>
    <li>In patients near the end of life, survival estimates may be optimistic and in some ICU subgroups pessimistic. Quality of life at six months must be assessed separately. In one study, 87% of surrogates wanted to learn the prognosis despite the uncertainty. ${K8('74–75')}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="02a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/agri/01h">← Intravenous regional block, neurolytic techniques, neuromodulation and multidisciplinary treatment</a>
    <a href="#/dersler/agri/02b">Next: Death trajectories, end-of-life symptom control, withdrawal of life support and paediatric palliative care →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['ag02a-1'] = soru(
    1,
    'Which of the following are true about palliative care, the hospice model and its integration into surgical ICU care?',
    'K8 C2 B52 · Palliative care and hospice',
    [
      {
        t: 'In the USA, a patient must have a written do-not-attempt-resuscitation (DNAR) directive to be admitted to hospice care.',
        d: false,
        n: 'False. Two physicians must certify a prognosis of 6 months or less for hospice enrolment, but there is no requirement to have a DNAR order [[K8 C2 s. 67–68]].'
      },
      {
        t: 'In metastatic lung cancer, early outpatient palliative care added to standard oncological care has been associated with survival that was 2.7 months longer on average, despite less aggressive care.',
        d: true,
        n: 'True. In the RCT of Temel et al. (2010), patients receiving early palliative care had better quality of life, less depression and lived 2.7 months longer [[K8 C2 s. 67]].'
      },
      {
        t: 'Inpatient palliative care consultations are associated with lower cost and fewer 30-day readmissions while not increasing in-hospital mortality.',
        d: true,
        n: 'True. Studies have shown that palliative care consultation reduces costs by $1700–6900, shortens ICU stays and reduces deaths in the ICU without increasing in-hospital mortality [[K8 C2 s. 65]].'
      },
      {
        t: 'Resolving disagreements about goals of care between the family and the treating team is among the primary palliative care skills expected of every clinician.',
        d: false,
        n: 'False. All clinicians are expected to manage pain and other symptoms at a basic level and discuss prognosis and resuscitation status. Managing refractory pain and resolving disagreements are specialist palliative care skills [[K8 C2 s. 62, 64]].'
      },
      {
        t: 'The proportion of US hospice patients with a non-cancer diagnosis (dementia, COPD, CHF) rose from 16% in 1990 to 69% in 2010.',
        d: true,
        n: 'True. Patients with non-cancer diagnoses came to account for 69% of hospice patients, and late referrals are common because of the uncertainty of prognosis [[K8 C2 s. 68]].'
      }
    ]
  );

  VERI.sorular['ag02a-2'] = soru(
    2,
    'Which of the following are true about surgical decision-making in the seriously ill patient, the tumour response to anaesthetics and communication gaps?',
    'K8 C2 B52 · Surgery and communication',
    [
      {
        t: 'The “Best Case / Worst Case” visual tool developed for high-risk surgery enables shared decision-making by comparing the best, worst and most likely outcomes of surgery and of supportive care.',
        d: true,
        n: 'True. The pen-and-paper diagram in Figure 52.6 helps patients make realistic choices by marking the best case with a star, the worst case with a box and the most likely case with an oval [[K8 C2 s. 68–69]].'
      },
      {
        t: 'Meta-analyses have definitively proved that, in cancer surgery, regional anaesthesia markedly reduces cancer recurrence compared with general anaesthesia.',
        d: false,
        n: 'False. Although a possible mortality difference between regional and general anaesthesia has been reported, meta-analyses have found no definite beneficial or harmful effect on cancer recurrence [[K8 C2 s. 69]].'
      },
      {
        t: 'According to Table 52.1, morphine and fentanyl suppress natural killer (NK) cell activity in humans, whereas tramadol stimulates NK activity.',
        d: true,
        n: 'True. Morphine and fentanyl inhibit human NK activity, whereas tramadol stimulates NK activity in both animals and humans [[K8 C2 s. 70]].'
      },
      {
        t: 'In the SUPPORT study, almost half (49%) of the patients who did not want CPR had no written DNR order, and physicians were insufficiently aware of directives.',
        d: true,
        n: 'True. In the 9105-patient SUPPORT study, 49% of those who did not want CPR had no written order, and only 25% of physicians were aware of the directive one week later [[K8 C2 s. 70]].'
      },
      {
        t: 'In the intensive care communication assessment, 90% of nurses but only 3% of surgeons rated the surgeons’ prognostic communication skills positively.',
        d: false,
        n: 'False; it is the opposite. 90% of surgeons were satisfied with their own communication, whereas only 23% of intensivists and 3% of nurses rated this skill positively [[K8 C2 s. 71]].'
      }
    ]
  );

  VERI.sorular['ag02a-3'] = soru(
    3,
    'Which of the following are true about structured communication protocols (VALUE/SPIKES/NURSE), CPR outcomes and prognostic estimation?',
    'K8 C2 B52 · Protocols and prognosis',
    [
      {
        t: 'In ICU family conferences, the use of the VALUE protocol with a bereavement brochure reduced psychological distress in family members at 3 months.',
        d: true,
        n: 'True. In the study of Lautrette et al. (2007), the VALUE approach (Value, Acknowledge, Listen, Understand, Elicit questions) reduced family distress at month 3 [[K8 C2 s. 72, 74]].'
      },
      {
        t: 'When responding to an angry patient or family member with the NURSE protocol, avoid taking the anger personally or becoming defensive, listen respectfully and set boundaries for safety.',
        d: true,
        n: 'True. Anger may be a coping mechanism in grief; NURSE (Name, Understand, Respect, Support, Explore) helps clinicians respond professionally [[K8 C2 s. 72, 74]].'
      },
      {
        t: 'Doctors who have known their patients for longer can predict more accurately how long they will live.',
        d: false,
        n: 'False. The longer a doctor has known a patient, the harder it is to estimate the prognosis; in a pooled analysis of eight studies, predicted survival exceeded actual survival by about 30%. Optimistic estimates also predominated in a separate cohort [[K8 C2 s. 74–75]].'
      },
      {
        t: 'Doctors and nurses in intensive care were able to predict accurately the patients’ satisfaction with quality of life 6 months after ICU admission.',
        d: false,
        n: 'False. In 521 ICU patients, doctors and nurses could not predict satisfaction with quality of life at 6 months, and nurses were more pessimistic than doctors [[K8 C2 s. 75]].'
      },
      {
        t: 'In one study, 87% of 179 surrogate decision-makers wanted the physician to provide prognostic information even if the estimate was uncertain.',
        d: true,
        n: 'True. 87% of 179 surrogates wanted prognostic information even if the estimate was uncertain. Expressing the time as a range is one of the conversation methods recommended in the book [[K8 C2 s. 75]].'
      }
    ]
  );
})();
