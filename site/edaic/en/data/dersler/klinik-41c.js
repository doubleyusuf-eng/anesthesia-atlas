VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['adlandirma', '2018 PND nomenclature'],
    ['risk', 'Risk and CAM screening'],
    ['yonetim', 'Prevention and treatment'],
    ['mekanizma', 'Mechanism and biomarkers'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/41c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 41 · Lesson 41c · Miller supplement',
    baslik: 'Perioperative neurocognitive disorders (PND, 2018 nomenclature), diagnosis using CAM, preventive strategies and biomarkers',
    lede: `The 2018 international consensus replaced the old POCD definition with the Perioperative Neurocognitive Disorders (PND) framework, aligned with DSM-5 and NIA-AA; advanced age and pre-existing cognitive impairment are the strongest risk factors, and surgery-induced neuroinflammation is the best-supported mechanistic hypothesis. ${K8('1079–1080, 1088')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41c-adlandirma">
  <h2>Diagnosing PND: timing, daily function and measured change</h2>
  <p class="intro">When an older patient says after surgery, “I can’t think as well as I used to”, first ask when the change began. Then determine which activities the complaint affects and in which cognitive domain it can be measured. Perioperative neurocognitive disorders (PND) is the umbrella term covering the different cognitive presentations identified around surgery. ${K8('1079–1080')}</p>
  <h3>Why did the nomenclature change?</h3>
  <p>Older patients and their relatives have reported changes in memory and thinking after surgery for more than a hundred years. In the late 1990s the ISPOCD study addressed these observations with systematic testing. Studies called the measurable decline that persists after the early physiological effects of anaesthetics and surgery have passed postoperative cognitive dysfunction (POCD). ${K8('1079–1081')}</p>
  <p>Researchers could use the term POCD one day after surgery or 7.5 years later. The patient did not need to have a complaint or to be unable to do things they previously did in order to make the diagnosis. Two studies using the same name could therefore have measured both a different time interval and a different severity of change. ${K8('1080–1081')}</p>
  <p>In older research, low preoperative performance was recorded as “pre-existing cognitive impairment”. This finding relied on comparison with age norms. Yet the same impairment could have been diagnosed in the community even if the patient had not had surgery. The new nomenclature gives the preoperative finding the same name used in the community: mild or major neurocognitive disorder (NCD). ${K8('1080')}</p>
  <p>The DSM-5 categories of mild and major NCD correspond roughly to mild cognitive impairment (MCI) and dementia in the NIA-AA classification. NIA-AA also addresses biochemical and imaging markers. Miller emphasises the importance of this detail particularly for research. Both systems take account of the clinical complaint and of how the person manages daily activities. ${K8('1080')}</p>
  <h3>In which period was the first diagnosis made?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Time</th><th>Term used</th><th>Finding that determines the decision</th></tr></thead><tbody>
    <tr><td>Preoperative</td><td>Mild or major NCD</td><td>Impairment relative to norms is present before the intervention. Assess independence when determining its level. ${K8('1080–1081')}</td></tr>
    <tr><td>In hospital, within the first week or until earlier discharge</td><td>Postoperative delirium (POD)</td><td>Acute and fluctuating inattention accompanied by cognitive impairment. Evaluate DSM-5 criteria and other possible causes. ${K8('1080')}</td></tr>
    <tr><td>Days 1–30 after surgery</td><td>Delayed neurocognitive recovery (dNCR)</td><td>Describes cognitive decline detected while recovery is under way, separate from delirium. NCD criteria may be applied. ${K8('1080–1081')}</td></tr>
    <tr><td>After day 30 and before month 12</td><td>Mild or major NCD (postoperative)</td><td>When the criteria are first met in this interval, state the temporal relationship in the name. ${K8('1080–1081')}</td></tr>
    <tr><td>First diagnosis at month 12 or later</td><td>Mild or major NCD</td><td>The qualifier “postoperative” is not added to a new diagnosis. The date of a previously made diagnosis is assessed separately. ${K8('1080–1081')}</td></tr>
  </tbody></table></div>
  <p>The qualifier postoperative reports the temporal relationship. It is not in itself evidence of causation. For example, about 30% of people aged 65 and over undergo a surgical procedure within a year. This figure shows how common surgery is in older people. The frequency of POD, on the other hand, depends on how, and how actively, you look for delirium. ${K8('1080–1081')}</p>
  <p>A person who has just left hospital may not yet have returned to their usual life. The family may also not yet have observed small losses in skills such as shopping or managing money. This uncertainty is important in choosing the term “delayed recovery” for the first 30 days. A meaningful complaint from a person with a very high baseline performance is examined in its clinical context even if the test result still looks normal. ${K8('1081')}</p>
  <h3>Three pieces of information that support the diagnosis</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Source of information</th><th>What is sought at interview or testing</th></tr></thead><tbody>
    <tr><td>Subjective change</td><td>The patient, a relative, a carer or the clinician may report a change compared with previous function. Record who noticed which change, and when. ${K8('1081')}</td></tr>
    <tr><td>Independence in daily life</td><td>Basic activities of daily living cover personal care. Instrumental activities such as shopping, driving and managing finances reveal subtler losses. In mild NCD independence is preserved; in major NCD it declines. ${K8('1080–1081')}</td></tr>
    <tr><td>Objective performance</td><td>A decline of between 1 and 2 standard deviations (1 included, 2 excluded) from the norm or from controls in at least one cognitive domain supports mild NCD. For major NCD the threshold is 2 standard deviations or more. ${K8('1080–1081')}</td></tr>
  </tbody></table></div>
  <p>The domains examined are complex attention, executive function, learning and memory, language, perceptual-motor function and social cognition. DSM-5 and NIA-AA do not require a particular battery of tests or a fixed number of tests. The psychometric instrument chosen should directly assess the domain thought to have changed. ${K8('1081')}</p>
  <p>The MMSE and MoCA are brief screening tools. At the preoperative interview they may indicate the need for a more detailed assessment. An unchanged total score does not exclude a subtle loss in memory or executive function. It is therefore misleading to take a screening score alone as proof of normal baseline cognition or of full postoperative recovery. ${K8('1081')}</p>
  ${sekil('zaman', 'Individual cognitive trajectory around surgery', `Qualitative model of Figure 82.1. Line thickness is a rough indicator of how likely that trajectory is. Time intervals are not on a uniform scale and vertical distance does not correspond to a test score. ${K8('1082')}`)}
  <h3>Reading the curves together with clinical information</h3>
  <p>Of two people following a horizontal line in the figure, one may enter surgery with normal cognition and the other with already reduced function. Even if these two people are similar in terms of postoperative change, they need not share the same diagnosis at baseline. Looking at the postoperative score alone does not reveal this distinction. Learning previous function from a relative and obtaining a preoperative measurement therefore provide different information. ${K8('1081–1082')}</p>
  <p>The shape of the curve showing an acute decline also does not by itself establish a diagnosis. In a person with fluctuating attention disturbance in hospital, the early problem may be delirium. A persisting complaint in a person trying to return to daily life is addressed within the framework of delayed recovery according to its timing and the assessment findings. Two low scores measured in the same period should not be put in a single group without knowing the clinical findings. ${K8('1080–1082')}</p>
  <p>If a patient improves in the first few months and then declines again, the later decline may reflect a return to their preoperative trajectory of cognitive decline. The long-term interval in the figure is a follow-up horizon. The decline shown on the line between one and five years does not require that an impairment first recognised in that interval automatically be called “postoperative”. The time of the first diagnosis determines the naming. ${K8('1081–1082')}</p>
  <h3>Why do the same test scores give different results?</h3>
  <p>A comparison made with a single baseline measurement carries three assumptions. A person whose brief screen was unremarkable is assumed to have normal baseline cognition. That single measurement is assumed to represent a stable level. Finally, it is assumed that the same score would be obtained on retesting if no intervention had taken place. Internal and external factors can violate the last assumption, and pre-existing cognitive decline can violate the first two. ${K8('1081')}</p>
  <p>In some of the older POCD studies, a decline of 1.96 standard deviations relative to controls was required in at least two of eight to ten tests. The older pre-existing impairment criterion was a baseline at least two standard deviations below the norm in at least two tests. In the new classification, impairment in a single domain may be sufficient. However, how the person experiences this impairment in daily life is also assessed. ${K8('1080–1082')}</p>
  <p>As the number of tests increases, the probability of finding two results below the threshold in a single person changes. In the example in the source, the criterion is a decline of two standard deviations in two tests. Increasing the battery from eight tests to ten doubles the probability of meeting this criterion, bringing it to 0.10. This effect must be taken into account when comparing frequencies obtained with different batteries. ${K8('1082')}</p>
  <p>In one study the same results were evaluated in three ways. The proportion meeting the POCD criterion was 10.5% with the one-standard-deviation rule, 31% with the 20% change rule and 7.7% with the reliable change index (RCI). The patient group and test results were fixed. What changed was which score difference was accepted as meaningful decline. ${K8('1081–1082')}</p>
  <p>The RCI uses the change in the scores of a control group followed for a similar period. This allows the change a person shows on the second test simply because they recognise the task, or because time has passed, to be accounted for. That the RCI can be related to control or normative data is consistent with the comparison approach of DSM-5. The reliability of the result depends on how well the comparison group is matched. ${K8('1081–1082')}</p>
  <p>Instead of searching for a separate threshold in many tests, a composite z score can also be calculated. This approach may make it easier to notice small declines in several tests or a very large decline in a single test. Computerised batteries may be shorter, easier to administer and standardised. They have the potential to reduce language and cultural differences. In the period reviewed by Miller, validation data in PND research were limited. ${K8('1082')}</p>
  <p>Individual analysis asks “Has this person declined?” Group analysis most often compares the mean of a previously selected continuous measure. The scores of patients whose pain eases and whose mobility increases may improve. When scores are averaged, this improvement may mask a marked decline in a few patients in the same group. The person who most needs clinical follow-up may be in this group. ${K8('1082')}</p>
  <p>Serial measurements show the person’s trend, but a ceiling or floor effect may limit the visibility of change. A learning effect has been detected even after 2.5 years. Age, sex, education, culture, language, comorbid diseases and baseline cognition can affect performance. Anxiety, pain and medication on the day of testing are also taken into account in interpretation. ${K8('1082')}</p>
  <p>Parallel test forms that examine the same skill help to reduce the effect of repetition. A control group of similar age may not be sufficient on its own. To isolate the effect of surgery, similarity in comorbid diseases and, as far as possible, in the need for surgery is also desired. Otherwise part of the observed difference may be due to the patients being different from the outset. ${K8('1082')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41c-risk">
  <h2>Risk assessment, consent and CAM</h2>
  <p class="intro">Recording baseline cognition preoperatively in an older patient helps two decisions. You can recognise a pre-existing loss and later compare any new change. Advanced age and pre-existing cognitive impairment are the most consistent risk factors. For the general features of the ageing brain see the <a href="#/dersler/klinik/20b">geriatric anaesthesia lesson</a>. ${K8('1079, 1082–1083')}</p>
  <p>The type of surgical procedure, the complications accompanying it and the patient’s vulnerability matter together. The same intervention is not expected to produce the same cognitive outcome in all patients. Previous delirium, frailty, psychotropic drug use, ASA physical status, number of medications, impaired daily function and smoking are other factors reported in studies. ${K8('1082–1083')}</p>
  <p>Age and a history of delirium cannot be modified. By contrast, identifying depression, loss of function and medication burden preoperatively can influence the care plan. The search for modifiable factors, multidisciplinary assessment and rehabilitation are built on this distinction. A statistical association with a risk factor does not show that correcting that factor will necessarily change the outcome. ${K8('1082–1083')}</p>
  <p>The apolipoprotein E ε4 genotype was not found to be associated with the development of POD in the studies reviewed. For delayed recovery or later postoperative NCD, studies have not given results in the same direction. Using genetic results obtained for delirium, early recovery and late impairment as a single risk estimate loses this distinction. ${K8('1082–1083')}</p>
  <h3>The preoperative interview of the older patient</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Assessment domain</th><th>Contribution of the interview to care</th></tr></thead><tbody>
    <tr><td>Cognition</td><td>Assess how the patient understands the planned procedure, the anaesthetic and their possible consequences. Previously unrecognised MCI may predispose both to difficulty in understanding and to postoperative cognitive problems. ${K8('1083')}</td></tr>
    <tr><td>Depression</td><td>Specifically look for depression. Its presence together with cognitive problems is a reason to consider a preoperative mental health assessment. ${K8('1083')}</td></tr>
    <tr><td>Function</td><td>Assess their ability to carry on daily activities and which activities they need help with. This information indicates the baseline when interpreting later change. ${K8('1083')}</td></tr>
    <tr><td>Frailty</td><td>Include frailty in the baseline assessment. Review options for optimisation and rehabilitation with the primary care physician or geriatrician. ${K8('1083')}</td></tr>
    <tr><td>Medications</td><td>Ask about over-the-counter drugs as well as prescribed ones. Identifying psychotropic drugs and drugs that may be inappropriate in older people also prepares the ground for the postoperative medication review. ${K8('1083–1084')}</td></tr>
  </tbody></table></div>
  <p>The American College of Surgeons and the American Geriatrics Society recommend assessing these domains together. If high risk is identified, the patient and their relatives can discuss in advance the problems that may be expected. The team can also allocate counselling, rehabilitation and follow-up resources to those who need them most. Depending on need, the referral may be to primary care, geriatrics or mental health. ${K8('1083')}</p>
  <p>Up to 70% of older people in the community may have some degree of cognitive impairment. Among those presenting for elective surgery the frequency appears lower. The community rate should therefore not be conveyed as the probability of POD for an individual about to have surgery. The aim of the interview is to establish the patient’s own baseline function, capacity to understand and care needs. ${K8('1083')}</p>
  <p>Although PND is a common perioperative complication in older people, it is rarely addressed in consent discussions. Include the patient directly in the risk discussion. Assess whether they can understand the planned procedure and the possibility of cognitive change. Include in the discussion that forgoing a potentially beneficial operation also carries risk. For the general framework of consent see the <a href="#/dersler/klinik/27a">relevant lesson</a>. ${K8('1079, 1083')}</p>
  <h3>Recognising a new change at the bedside</h3>
  <p>Preoperative risk screening and postoperative delirium screening answer different questions. The first assesses the patient’s vulnerability and baseline function. The second looks for an acute change and fluctuation. The Confusion Assessment Method (CAM, abbreviated to KDM in Turkish) structures this second assessment around four features. ${K8('1080–1081')}</p>
  ${sekil('cam', 'Which combination of findings leads to a positive CAM result?', `Decision pathway of Box 82.1. Select a feature combination; the cursor follows the decisions at the diamonds. The course trace on the left is schematic. ${K8('1081')}`)}
  <p>A and B, which are required together, are acute onset and fluctuating course, and inattention. C and D are disorganised thinking and an altered level of consciousness. One of the last two features is sufficient. For example, even if the flow of thought does not look disorganised, the final condition may be met if the level of consciousness is altered. For this interpretation to be valid, both of the first two conditions must be present. ${K8('1081, 1084')}</p>
  <p>Expecting agitation in a quiet or minimally interacting patient misses hypoactive delirium. If POD is not sought with a structured tool, some cases go undetected and it is also impossible to assess whether prevention measures have succeeded. After a positive screen, treatable causes must be sought. ${K8('1084')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41c-yonetim">
  <h2>Reducing delirium risk and assessing new delirium</h2>
  <p class="intro">Evaluate separately the intraoperative decisions that affect brain function. The anaesthetic technique used, how far the brain is suppressed under sedation and the duration of this state do not measure the same thing. When examining an intervention thought to prevent delirium, check whether the study actually measured POD or later test performance. ${K8('1083–1084')}</p>
  <h3>How to read a prevention study</h3>
  <p>First determine what care the comparison groups actually received. If deep sedation was given in the regional anaesthesia group, knowing only the name of the technique is not enough to show that the two groups differed in brain suppression. The second question is what the real outcome was. A reduced need for rescue analgesia does not show that CAM-defined delirium in the patient was also reduced. ${K8('1083–1084')}</p>
  <p>In brain monitoring it is especially important to separate observation from intervention. A study reporting more delirium in patients with low cerebral oxygen saturation suggests that a low value may be a risk marker. The same observation does not test whether an intervention aimed at raising the monitor value improves the patient’s cognitive outcome. Answering this second question requires the treatment given and the outcome to be evaluated together. ${K8('1084')}</p>
  <h3>Technique, sedative and brain monitoring</h3>
  <p>Because the target of general anaesthesia is the central nervous system, it was thought that a regional technique might protect cognition better. However, in most comparisons no difference in POD or POCD has been shown after general and regional anaesthesia. One explanation is that the sedation accompanying the regional technique sometimes reaches a depth similar to general anaesthesia on processed EEG. ${K8('1083')}</p>
  <p>In the few regional anaesthesia studies in which sedation was limited or its depth was randomly assigned, the difference is also small. These results support the hypothesis that pre-existing brain vulnerability and the surgical response may act together. The data are not sufficient to say that choosing a regional technique alone provides postoperative cognitive protection. ${K8('1083')}</p>
  <p>For sedation in intensive care, patients receiving dexmedetomidine have shown less delirium than those receiving a benzodiazepine or propofol. This observation has led to the drug being studied in older people as an addition to regional or general anaesthesia. In most studies covering cardiac and non-cardiac surgery, perioperative dexmedetomidine has been found to be associated with a lower incidence of PND than propofol. ${K8('1083')}</p>
  <p>Whether this association arises from a drug-specific effect or from less, or briefer, suppression of the brain has not been clarified. That dexmedetomidine reduces opioid requirement through its analgesic effect is another possible explanation. For clonidine, which acts on the same receptor family, evidence of reduced POD in older surgical patients is scant. It would not be correct to extend the result observed for one drug to the whole class. ${K8('1083–1084')}</p>
  <p>Ketamine can be used to reduce postoperative pain and opioid requirement. In most of the studies reviewed, intraoperative ketamine did not reduce the incidence of POD. In some it has been suggested that it may increase risk, and in at least one an association with hallucinations and nightmares was reported. Opioid sparing therefore does not mean that delirium is also prevented in the same patient. ${K8('1083–1084')}</p>
  <p>Guiding anaesthesia with processed EEG may reduce the risk of POD and, with more limited evidence, of other cognitive disorders. There are two different explanations here. One is that the amount of anaesthetic given matters, the other that the pattern of brain suppression matters. The failure to show a strong relationship between dose and PND has drawn attention to burst suppression, in which bursts of activity are interspersed between periods of suppression on the EEG. ${K8('1084')}</p>
  <p>That EEG monitoring carries low risk in most interventions has led some authors to recommend EEG-guided management in older patients. Miller conveys this approach in terms of probability and level of evidence. The chapter gives no threshold stating that a single numerical depth target or a specific anaesthetic dose provides cognitive protection in all patients. ${K8('1084')}</p>
  <p>There are two separate questions for cerebral oximetry. POD may be less frequent in patients with higher oxygen saturation. However, correcting regional cerebral desaturation by intervention has not been shown to reduce POD. The findings supporting oximetry are relatively more numerous for POCD, and most studies are in cardiac surgery. It is difficult to derive a recommendation for routine surgery from these data. ${K8('1084')}</p>
  <p>In early studies in which patients were randomly assigned to higher or lower blood pressure targets, cognitive outcomes did not differ. In observational studies, however, associations have been reported between PND and hypotension, hypertension, pressure variability, vasopressor use and postoperative hypertension. These two types of study answer different questions. That a vasopressor was given does not by itself show that the drug caused cognitive harm. ${K8('1084')}</p>
  <p>No universal optimal pressure target has been established for the older patient. The practical approach supported by Miller is to maintain normal pressures without marked variability. ${K8('1084')} The associations found with duration of surgery, anaesthetic management, hypotension or hypoxaemia are also not as consistent as those with baseline age and pre-existing cognitive impairment. This limitation is also important in interpreting mechanism studies. [[K8 C2 s. 1085]]</p>
  <h3>Does delirium also decrease when pain is relieved?</h3>
  <p>Both postoperative pain and opioid use are associated with the development of POD. Looking only at the opioid dose is therefore inadequate for assessing the cognitive outcome of an older patient’s analgesia. In a multimodal study, pain intensity, opioid consumption and structured delirium assessment should be read as separate outcomes. For general postoperative pain care, the <a href="#/dersler/klinik/28b">recovery lesson</a> can be used. ${K8('1084')}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Intervention</th><th>Result seen in the study and its limits</th></tr></thead><tbody>
    <tr><td>Regional analgesia</td><td>Opioid consumption may decrease. Whether it prevents the development of POD has not been clarified. This result of regional analgesia is considered separately from comparisons of anaesthetic technique. ${K8('1084')}</td></tr>
    <tr><td>Gabapentin</td><td>Early findings suggested there might be less POD. In later studies POD did not decrease even when opioid use decreased, and the findings suggested that respiratory adverse effects could increase. ${K8('1084')}</td></tr>
    <tr><td>Paracetamol</td><td>An association with reduced postoperative opioid use has been reported. In the same studies no reduction in the incidence of POD has been shown. ${K8('1084')}</td></tr>
    <tr><td>COX-2 inhibitors</td><td>In patients over 60 undergoing lower limb joint replacement, pain intensity, opioid consumption and POD decreased. The age and procedure limits of the study must be respected. A multimodal approach may increase cost. ${K8('1084')}</td></tr>
    <tr><td>Parecoxib</td><td>In separate studies reported in older people, dNCR decreased together with pain and proinflammatory cytokines. This result describes a different outcome from the joint replacement study, which measured early delirium. ${K8('1090')}</td></tr>
  </tbody></table></div>
  <h3>Protective care at the bedside</h3>
  <p>Support sleep and nutrition, make it easier for the patient to mobilise and ensure early contact with people they know. An older patient may need their own glasses and hearing aid to recognise their surroundings. Ensuring postoperative access for a patient who used these before surgery is a concrete part of orientation support. ${K8('1084')}</p>
  <p>To reduce the risk of urinary tract infection, remove an unnecessary Foley catheter, support normal bowel function and review drugs considered inappropriate in the Beers criteria. These measures are applied as a care bundle. In assessing the result, instead of counting the absence of agitation as success, look for delirium with a validated tool such as CAM. ${K8('1084')}</p>
  ${sekil('onlem', 'Reorienting the patient to their surroundings', `Glasses and a hearing aid support sensory access, and a clock supports orientation to time. ${K8('1084')}`)}
  <h3>If delirium is detected</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Clinical decision</th><th>Condition to investigate or correct</th></tr></thead><tbody>
    <tr><td>Respiration and infection</td><td>Unrecognised hypoxia, pneumonia and urinary tract infection can present as delirium. Look for the underlying cause without attributing the behavioural change solely to the expected effect of surgery. ${K8('1084')}</td></tr>
    <tr><td>Metabolism and circulation</td><td>Consider electrolyte disturbance, hypoglycaemia, acute kidney injury and dysrhythmia. Treating a recognised physiological problem takes precedence over suppressing behaviour. ${K8('1084')}</td></tr>
    <tr><td>Bladder, bowel and medications</td><td>Look for urinary retention and faecal impaction. Review the drug chart together with the new symptoms. If possible, stop any drug that may be associated with delirium. ${K8('1084')}</td></tr>
    <tr><td>Environmental support</td><td>Provide a calm environment. Help the patient reorient with a clock, a calendar, familiar objects and family support. Consider removing physical restraints. ${K8('1084')}</td></tr>
    <tr><td>Safety</td><td>Drugs may mask the presentation of delirium. Reserve a pharmacological intervention for the patient who poses a threat to themselves or others. When used, dexmedetomidine or haloperidol is started low and increased slowly. ${K8('1084')}</td></tr>
    <tr><td>Follow-up</td><td>PND or POD may herald later cognitive decline. Ensure continuity of follow-up by referring a patient who develops any form of PND to the primary care physician, a geriatrician or a mental health specialist. ${K8('1085')}</td></tr>
  </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl41c-mekanizma">
  <h2>The vulnerable brain, surgical inflammation and biomarkers</h2>
  <p class="intro">Advanced age and baseline cognitive impairment are consistent risk factors in the clinic. This observation alone does not explain why a given patient declines. The best-supported hypothesis in Miller is that the inflammatory response to surgery alters synaptic function in an already vulnerable brain. Amyloid, tau, intracellular calcium and the immune response may act together in the same person. ${K8('1079, 1085, 1090')}</p>
  <h3>From experimental finding to clinical question</h3>
  <p>The advantage of a cell experiment is that it can isolate the effect of a single agent on a particular molecular step. For example, increasing peptide production and accelerating aggregation of existing peptide can be tested separately. Observing increased plaque with the same agent in a living animal supports this step. If a learning deficit cannot be shown together with the increased plaque, the experiment does not carry the same weight for cognitive outcome. ${K8('1085–1087')}</p>
  <p>Another distinction is the compartment in which the measurement is made. A rise in a damage marker in blood, to which the surgical site may also contribute, a rise in a marker related to central cell stress in the CSF, and a change in the glial PET signal in the brain are different observations. To use one in place of another, one must know how the samples are related to the same process and whether this relationship changes over time. ${K8('1085, 1087–1089')}</p>
  <p>Assessing risk and tracking the course of disease also require different comparisons. Later cognitive impairment in a person who enters surgery with a low CSF Aβ level may point to baseline susceptibility. This single example does not show whether surgery causes new amyloid deposition in the brain. For this question, preoperative and postoperative measurements, and the change over the same period in appropriate controls without surgery, become important. ${K8('1085–1087')}</p>
  <h3>What information is expected from a biomarker?</h3>
  <p>A sample taken before surgery may show the person’s underlying susceptibility. Such a risk marker need not be directly involved in the pathway initiated by surgery. A marker measured serially before and after surgery, on the other hand, may show the course of new injury or of an ongoing process. Some markers are studied for both purposes. ${K8('1085')}</p>
  <p>When evaluating a marker, ask when the sample was taken, which tissue it represents and against which clinical outcome it was compared. That a molecule changes after surgery does not prove that it predicts later cognitive function. In the period Miller reports, there was no validated imaging or biofluid marker for clinical risk classification or follow-up. Clinical cognitive assessment therefore retains its central place. ${K8('1079, 1085')}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pathway and anaesthetic effects in experimental studies</th><th>Biofluid and purpose</th><th>Imaging</th></tr></thead><tbody>
    <tr><td>Amyloid deposition: halothane > isoflurane > desflurane > propofol</td><td>Aβ₁₋₄₂ and Aβ₁₋₄₀ in plasma or CSF are examined for risk classification.</td><td>PET with amyloid-binding ligands, for example ¹⁸F-florbetapir. ${K8('1085')}</td></tr>
    <tr><td>Tau pathology: isoflurane > propofol</td><td>Total tau and phospho-tau in plasma or CSF are investigated for both risk and course.</td><td>One of the PET ligands that bind tau is ¹⁸F-AV1451. ${K8('1085')}</td></tr>
    <tr><td>Apoptosis, necrosis and lysis: isoflurane > propofol</td><td>S100B, neurofilament light chain (NFL) and neuron-specific enolase (NSE) are markers of disease progression. Total tau may be examined for risk or course.</td><td>Loss of tissue thickness or ventricular enlargement may be sought on structural MRI. ${K8('1085')}</td></tr>
    <tr><td>Calcium dysregulation: isoflurane > sevoflurane = desflurane > propofol</td><td>No biofluid marker is defined in the table for this pathway.</td><td>No imaging method that directly follows it is given. ${K8('1085')}</td></tr>
    <tr><td>Neuroinflammation: variable effect of sevoflurane and isoflurane, reduction reported with propofol</td><td>Candidates examined in plasma, CSF or urine include cytokines, chemokines and CRP (risk or course) and prostanoids and resolvins (course).</td><td>One of the PET ligands directed at activated glia is ¹¹C-PBR28. ${K8('1085')}</td></tr>
  </tbody></table></div>
  <h3>The time gap between pathology in the brain and observed cognition</h3>
  <p>There are similarities between Alzheimer’s disease and PND in both complaints and risk profile. This similarity has led to investigation of the amyloid and tau pathways. In a patient, cognition that looks normal before surgery can coexist with a considerable amount of underlying pathology. Taking the date when the clinical symptom appears as the start of the pathology misses this long silent period. ${K8('1085–1086')}</p>
  ${sekil('belirtec', 'Do amyloid, tau and cognition change at the same time?', `Hypothetical model in Figure 82.2. The vertical axis is the abnormality of the marker. All curves meeting at the upper limit does not mean equal concentrations. The grey band is the range of cognitive impairment from high risk to low risk. The slider moves the time of surgery across the stages. ${K8('1086')}`)}
  <p>In the model, CSF Aβ₄₂ abnormality and accumulation on amyloid PET appear early. CSF tau change follows them. Structural MRI and FDG PET provide information on neurodegeneration. Impairment of cognitive function may become evident later. The horizontal axis for this sequence is on the order of decades. Because of variability between individuals, a fixed stage duration cannot be read from it. ${K8('1086')}</p>
  <p>The meaning of the vertical axis matters especially when interpreting CSF amyloid. The degree of abnormality may increase while the amount of peptide in the CSF falls. On the other hand, the signal of a PET ligand binding to plaques may rise. Both are drawn upward in the model. This does not mean that the two methods measure the same sample or the same pool of peptide. ${K8('1086')}</p>
  <h3>Amyloid: from culture to human studies</h3>
  <p>Aβ arises from cleavage of amyloid precursor protein (APP) in the cell membrane. Alzheimer plaques contain accumulated peptide. Smaller, more unstable and soluble aggregates, oligomers of about twelve subunits, are thought to be more important for neurotoxicity. The form retained in the plaque may be relatively less toxic. Some of the oligomers that form long before symptoms appear are cleared. ${K8('1085')}</p>
  <p>How the oligomer injures the cell is uncertain. One proposed explanation is that the peptide, which can interact with both aqueous and lipid environments, enters the cell membrane and disrupts its integrity. Deposition in the plaque, clearance and the amount of soluble oligomer are separate processes. This distinction helps in understanding why a high plaque burden may not at the same time indicate severe cognitive loss. ${K8('1085')}</p>
  <p>In experiments in which Aβ was added from outside the cell, halothane increased aggregation of the peptide and its toxic effect on cells. Isoflurane, on the other hand, can also affect production by increasing the activity of the enzyme responsible for cleaving and releasing the peptide. Thus apoptosis can be seen in cell culture even without adding peptide from outside. Production, aggregation and toxicity are separate experimental outcomes. ${K8('1085–1086')}</p>
  <p>Presenilin-1 regulates the secretase complex. Cytotoxicity with isoflurane was increased in neurons carrying a presenilin-1 mutation that increases Aβ production. Halothane and isoflurane markedly affected Aβ production and aggregation, whereas Aβ production and apoptosis were lower with desflurane. Propofol at about 1 µM, close to the clinical level, suppressed aggregation in vitro and showed no cytotoxicity in these cultures. ${K8('1086')}</p>
  <p>In aged wild-type rats, learning and memory impairment was more marked after isoflurane. The Tg2576 model carries the Swedish mutation of APP. These animals produce excess Aβ and develop cognitive deficits at 10–12 months of age. Exposing aged animals to halothane or isoflurane for two hours several times increased the number and density of plaques in the brain. ${K8('1086')}</p>
  <p>In the same animals, learning and memory that were already impaired did not worsen further despite more plaques. In other experiments, anaesthetic exposure also increased Aβ in the brain of wild-type animals. The effect of halothane on plaque was greater than that of isoflurane, and that of propofol was small in a different transgenic model (3xTgAD). Without stating the model and outcome measure, no clinical recommendation can be drawn from this ranking. ${K8('1086')}</p>
  <p>In humans, amyloid pathology can be assessed after death, and in the living person by ELISA of the CSF or by amyloid PET. Retention of the peptide in the plaque may lead to less of it passing into the CSF. Because APP is abundant at synapses, low CSF Aβ may also reflect fewer active synapses. High PET ligand binding and low CSF Aβ can therefore be seen together. ${K8('1086–1087')}</p>
  <p>Taking a CSF sample at the start of spinal anaesthesia is relatively easy. Analysis of the sample, however, requires a standardised laboratory. In one study, low preoperative CSF amyloid predicted cognitive impairment at the third month. It is important to preserve the timing of this finding. In the new terminology, the third month lies outside the delayed recovery window of the first 30 days. ${K8('1086–1087')}</p>
  <p>In patients having cardiac surgery, amyloid PET was compared 6 weeks and 1 year after surgery. At neither measurement was an association shown between amyloid burden and PND. By contrast, the increase in burden between the two measurements was greater than in matched controls without surgery. This is an example from human data that a change in a disease marker and the cognitive outcome need not move in the same direction. ${K8('1087')}</p>
  <p>In patients with a lumbar drain, Aβ did not change markedly in CSF samples repeated up to two days after surgery. In a cardiac surgery study without a control group, CSF Aβ decreased at the sixth month, and in another study an increase was seen immediately after anaesthesia and surgery. With measurement times this different, a single postoperative amyloid response cannot be defined. ${K8('1087')}</p>
  <p>Clinical and experimental findings limit the likelihood that amyloidopathy is the main cause of early delayed recovery. Its contribution to later mild or major NCD is still possible. Baseline CSF samples or PET scans may be valuable in susceptibility research. In the period Miller evaluated, the sensitivity and specificity of blood Aβ tests were not considered adequate for this purpose. ${K8('1087')}</p>
  <h3>Tau: from microtubule to CSF sample</h3>
  <p>Tau stabilises microtubules and supports their remodelling. These properties are important for the neuron to preserve its structure and to transport material within the cell. When phosphorylated at multiple sites, tau detaches from the microtubule. When the detached amount increases, microtubule function may be impaired. Concentrated phosphorylated tau can form ordered filaments and, within the cell, neurofibrillary tangles. ${K8('1087')}</p>
  <p>Tangles may contribute directly to cell stress or may keep tau away from the microtubule. The extent of neurofibrillary tangles shows a closer relationship with neurodegeneration and cognitive loss than amyloid plaque burden does. A possible explanation is that this finding is closer in time to cell injury and death. It is also thought that tau released from an injured cell may trigger a similar change in neighbouring cells. ${K8('1087')}</p>
  <p>In cell culture, tau hyperphosphorylation was observed with about 2% isoflurane. One possible mechanism is increased activity of the kinase GSK-3β. In a neuronal cell line, propofol and dexmedetomidine also caused tau phosphorylation. The other explanation is inhibition of the phosphatase PP2A, which removes phosphates from tau. Temperature and possible direct drug interactions may affect this step. ${K8('1087')}</p>
  <p>In mice given isoflurane, a significant part of the hyperphosphorylation that initially appeared marked was attributed to the animals cooling during anaesthesia. PP2A is very sensitive to temperature. In later experiments, when temperature was maintained, the effect was seen to be smaller, but some phosphorylation that could last several days still remained. When interpreting samples, how temperature was controlled should therefore be asked as well as which anaesthetic was used. ${K8('1087')}</p>
  <p>In mice carrying human genes predisposing to amyloid and tau pathology, tau accumulation together with learning and behavioural deficits was seen after abdominal surgery under desflurane. When propofol was used for a short surgical procedure, the same increase and cognitive deficits were not observed. This finding is specific to the susceptibility of the animals studied and the surgical model used. ${K8('1087')}</p>
  <p>In humans, serial samples from the subarachnoid catheter required for the procedure, or separate CSF procedures, were used. The common finding of the studies is that total tau increases after surgery and that the rise continues up to the first one or two days when sampling was stopped. The same pattern has not been shown for phospho-tau. A rise in total tau suggests central cell stress. How it predicts future cognitive function is uncertain. ${K8('1087–1088')}</p>
  <p>Although PET ligands that bind neurofibrillary tangles have been developed, there were no tau PET studies comparing before and after surgery in the literature Miller surveyed. Tau, NFL and S100B can also be measured in blood. A blood sample is easier to obtain than CSF, but peripheral tissues injured during surgery may contribute to the signal. It is therefore difficult to attribute a high blood value to central injury alone. ${K8('1087–1088')}</p>
  <h3>Calcium: the distance between cellular finding and treatment</h3>
  <p>Intracellular calcium is a regulator of normal cellular function. Its excessive rise can result in stress, apoptosis, autophagy or necrosis. It has thus been thought to be able to form a link between amyloid and tau pathologies and cell death. The main store in the neuron is the endoplasmic reticulum. Calcium can be released from this store through the ryanodine receptor (RyR) and the inositol trisphosphate receptor (InsP₃R). ${K8('1088')}</p>
  <p>In electrophysiology and culture experiments, volatile anaesthetics increased opening of both channels. The rising cytosolic calcium was accompanied by activation of apoptotic pathways. In cell lines lacking InsP₃R the same effect is not marked. In normal cells, giving the RyR antagonist dantrolene or the InsP₃R antagonist xestospongin-C suppressed the effect. These experiments test the role of the channel in the process. ${K8('1088')}</p>
  <p>Producing the damage in question in cell culture required a high concentration of volatile anaesthetic for a long time. Reaching cytotoxic calcium levels with propofol requires an even higher concentration. Showing that the channels open under these conditions is therefore not sufficient to show that the same degree of neuronal loss occurs with usual clinical exposure. ${K8('1088')}</p>
  <p>With usual parenteral administration, dantrolene reaches the brain poorly and causes skeletal muscle weakness. In a few rodent studies, long-term administration slowed cognitive decline and neurodegeneration to a limited extent. However, whether acute administration prevents POD or memory loss has not been investigated, and no perioperative human data have been reported. The intraoperative use discussed in the chapter is a research idea. ${K8('1088')}</p>
  <h3>How can surgical inflammation reach the brain?</h3>
  <p>In animals, behavioural changes seen after anaesthesia alone are generally small. When a brief surgical procedure is added, the effects may be stronger and longer lasting. Molecular signals released by tissue injury stimulate innate immunity. Cytokines and chemokines carry this response through the circulation. The same response also has a role in wound healing and defence against microbes. ${K8('1088–1090')}</p>
  ${sekil('mekanizma', 'From the circulation to the synapse: the neuroinflammation hypothesis', `The diagram shows the relative positions of the capillary wall, microglia and a neuron. It does not measure barrier permeability or activation in a patient sample. ${K8('1088–1090')}`)}
  <p>An intact blood–brain barrier limits the effect of circulating immune cells and messengers on the brain. In old age, or when neuroinflammation is already present, barrier permeability may increase. This is a possible explanation for the association of PND with age, previous cognitive loss, cardiovascular disease, diabetes and frailty. In animals, old age, metabolic syndrome and disease-predisposing transgenes have strengthened the surgical response. ${K8('1088–1089')}</p>
  <p>It is not possible to mimic all the effects of surgery in culture. In a microglial cell line, sevoflurane or isoflurane at 1 and 2 MAC, and propofol at 1 and 2 ED₅₀, produced very little cytokine response on their own. When low-dose lipopolysaccharide (LPS) was added, the response of the same cells became marked. The initial inflammatory stimulus changes the observed effect of the drug. ${K8('1088')}</p>
  <p>In LPS-stimulated culture, volatiles amplified the response, and the effect of sevoflurane was more marked than that of isoflurane. At clinical concentration, propofol suppressed the cytokine response to LPS in this experiment. This ranking belongs to a different outcome from the halothane-weighted ranking given for amyloid aggregation. A protective anaesthetic choice for humans cannot be made from cell culture. ${K8('1088')}</p>
  <p>In rodents, peripheral and central cytokine rises are accompanied by astrocyte and microglial activation. Signalling between glia and neurons may be disrupted. In some experiments with antibodies against IL-6 or TNF-α, dexamethasone or statins, behavioural and pathological changes were partly reduced. However, cytokine blockade has also impaired wound healing in some models. ${K8('1089')}</p>
  <p>The drawback of suppressing inflammation entirely has led to research into the natural pathways that ensure the response ends. Cholinergic signals, small lipid mediators called resolvins, and IL-4 and IL-10 are studied in this context. In two rodent studies, positive results were reported with cholinergic agonists or resolvin treatment. Although the bidirectional relationship of pain and analgesia with neuroinflammation is known, their roles in PND have not been systematically studied. ${K8('1089')}</p>
  <p>Using propofol instead of desflurane in a transgenic animal reduced pathological and behavioural changes after surgery. In a mouse model of Alzheimer’s disease, chronic subanaesthetic propofol attenuated the slope of decline. In humans, however, most patients receive both propofol and a volatile agent. It is therefore harder to separate the contribution of a single drug to the size or duration of the response. ${K8('1089')}</p>
  <h3>Testing the primed brain hypothesis</h3>
  <p>When testing the vulnerability hypothesis, a system without inflammation at baseline must be distinguished from one already stimulated. In culture, the same drugs elicit a small cytokine response before LPS is added and a marked response in its presence. If age or metabolic syndrome in animals, and pre-existing cognitive impairment in humans, are not included in the assessment, the effect of the surgical stimulus may be confounded by differences between individuals. ${K8('1088–1090')}</p>
  <h3>Check when samples were taken in human studies</h3>
  <p>When interpreting serial examinations, answer three questions in order. Was the baseline sample taken before surgery? Does the latest sample represent the possible early response or a later period? Was cognitive performance assessed in the same person and in the same period? This distinction explains why CSF cytokines that rise in the first days and a glial PET signal that is suppressed on day four can be seen together. ${K8('1089')}</p>
  <p>There is evidence that surgery causes systemic inflammation, but the size and duration of the response vary between individuals. In studies in which CSF was taken before surgery and 24 or 48 hours afterwards, both proinflammatory and anti-inflammatory cytokines increased. In some measurements the increase still appears to be continuing at 48 hours. Seeing a rise in the last sample does not establish when the response peaked. ${K8('1089')}</p>
  <p>An early and transient rise in the CSF/plasma albumin ratio after orthopaedic surgery supports the view that barrier integrity may change. In a non-randomised study, CSF proinflammatory cytokines were lower with total intravenous anaesthesia. In a larger randomised study, however, no difference was found between isoflurane-based and propofol-based management. ${K8('1089')}</p>
  <p>In both comparisons, the isoflurane group received propofol for induction. The dose–response relationship of the possible anti-inflammatory effect of propofol has also not been determined. These studies therefore do not compare two entirely separate drug exposures. That the surgical stimulus, the patients and the actual drug exposure all vary helps in understanding why animal results are not seen as clearly in humans. ${K8('1089')}</p>
  <p>Figure 82.3 compares ¹¹C-PBR28 PET images of two people undergoing abdominal surgery. The signal of the ligand, which is associated with immune activity in glia, was suppressed on day 4 compared with before surgery. At the third month, the signal, which in both people had risen above baseline, was accompanied by a decrease in cognitive performance. These observations compare each patient with their own baseline over time. A frequency for all patients cannot be derived from two examples. ${K8('1089')}</p>
  <p>Suppression on day four does not exclude a brief activation that may have occurred in the first one or two days. In primate and human studies examining the LPS response with the same probe, an early proinflammatory signal was seen at 4 hours and suppression at 22 hours. This experiment, measured in hours, should not be confused with PET follow-up measured in postoperative days and months. ${K8('1089')}</p>
  <p>The results of anti-inflammatory drugs given just before surgery or after induction are variable. In two randomised studies dexamethasone reduced inflammation and the incidence of POCD, whereas in two other clinical studies no benefit was shown or worse outcomes were reported. The appropriate dose and timing have not been established. Supporting the resolution of inflammation is a different research question from preventing the proinflammatory response from the outset. ${K8('1090')}</p>
  <p>Multi-omic approaches jointly investigate how different immune cells respond after surgery. The aim is not only to find a high cytokine value but to understand which response is seen in which time interval and with which cognitive outcome. Serial sampling and imaging are valuable for these questions, but laborious and expensive. ${K8('1089–1090')}</p>
  <p>In a patient, amyloid and tau pathology may form a basis of mild, ongoing neuroinflammation before surgery. When the acute response to surgery interacts with this primed background, synaptic function may be transiently impaired and delayed recovery may be seen. Another possibility is acceleration of the underlying neurodegeneration and persistence of cognitive impairment. This model brings different clinical courses together; it does not predict a definite outcome for an individual. ${K8('1090')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on the 2018 PND nomenclature, CAM criteria, protective strategies and biomarkers.</p>
  <div data-viz="mtf" data-q="kl41c-1"></div>
  <div data-viz="mtf" data-q="kl41c-2"></div>
  <div data-viz="mtf" data-q="kl41c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A frail 78-year-old patient with known mild cognitive impairment is scheduled for elective total knee arthroplasty. How would you obtain informed consent and screen for risk before surgery? Which evidence-based strategies would you choose to reduce the risk of cognitive complications intraoperatively, and how would you manage hypoactive delirium if it develops on postoperative day 2?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Preoperative screening and informed consent:</strong> According to the ACS/AGS guideline, cognitive performance, depression, ADL/IADL, frailty and medications are screened; because the patient is high risk, optimisation by a geriatrician/primary care is considered and the risk of PND is always included in the informed consent discussion. ${K8('1079, 1083')}</li>
    <li><strong>Definition with the 2018 terminology:</strong> Baseline complaint and mild cognitive decline (1–&lt;2 SD, preserved IADL) are no longer called pre-existing impairment but preoperative <em>mild NCD</em>; delirium developing in hospital in week 1 is <em>POD</em>, cognitive decline other than delirium in the first 30 days is <em>dNCR</em>, and that between day 30 and month 12 counts as <em>postoperative NCD</em>. ${K8('1080–1081')}</li>
    <li><strong>Intraoperative strategy:</strong> Although regional anaesthesia alone does not definitely reduce the risk of POD/POCD, processed EEG guidance is used to avoid deep sedation and EEG burst suppression; normotension is maintained without large fluctuations, and ketamine is not chosen for POD prophylaxis. Dexmedetomidine and COX-2 inhibitors are evaluated in the context of the patient and the procedure. ${K8('1083–1084')}</li>
    <li><strong>CAM screening and postoperative management:</strong> Use routine CAM screening to detect hypoactive delirium. A positive screen requires both A and B plus at least one of C or D; when delirium is detected, reversible causes such as hypoxia, infection, electrolyte disturbance, urinary retention and medications are corrected first. ${K8('1081, 1084')}</li>
    <li><strong>Non-pharmacological care and follow-up:</strong> Sleep/nutrition hygiene, glasses/hearing aid, clock/calendar/family orientation, early mobilisation and removal of the Foley catheter are applied; haloperidol/dexmedetomidine is given only in situations of danger on a "start low, go slow" basis, and the patient is referred for cognitive follow-up after discharge. ${K8('1084–1085')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the 2018 PND timeline (Preop baseline → ≤1 week/discharge POD → ≤30 days dNCR → 30 days–12 months postop NCD → ≥12 months NCD) and the Box 82.1 CAM algorithm. ${K8('1080–1081')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following: (1) Why can we not yet use an approved biomarker for routine PND risk prediction in clinical practice? ${K8('1079, 1087')} (2) What advantage does the Reliable Change Index (RCI) offer over other POCD analysis rules? ${K8('1081–1082')} (3) How would you explain the “primed brain” and surgical neuroinflammation hypothesis? ${K8('1088, 1090')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The 2018 PND classification, aligned with DSM-5, requires a subjective complaint, assessment of instrumental activities of daily living and psychometric testing (mild NCD 1–&lt;2 SD, major NCD ≥2 SD); ≤30 days is termed dNCR and 30 days–12 months postoperative NCD. ${K8('1080–1081')}</li>
    <li>A positive CAM requires acute onset/fluctuating course (A) and inattention (B) together with disorganised thinking (C) or an altered level of consciousness (D); without formal screening, hypoactive delirium is missed. ${K8('1081, 1084')}</li>
    <li>The strongest risk factors are advanced age and pre-existing cognitive impairment; the ACS/AGS guideline includes preoperative cognitive screening; the risk of PND should be discussed in the consent interview. ${K8('1079, 1082–1083')}</li>
    <li>In reducing POD risk, multicomponent non-pharmacological care stands out. Processed EEG may be useful. The optimal blood pressure target in older patients is uncertain. ${K8('1083–1084')}</li>
    <li>Surgery-triggered neuroinflammation in a vulnerable brain is the best-supported mechanistic hypothesis; although CSF total tau and Aβ₄₂ are being investigated, there is as yet no clinically validated imaging or biofluid marker. ${K8('1079, 1087–1090')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/41b">← Advance directives, surrogate decision-makers, reconsideration of DNAR in the operating theatre, end of life and conscientious objection</a>
    <a href="#/dersler/klinik">Contents →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl41c-1'] = soru(
    1,
    'Which of the following are true about the 2018 Perioperative Neurocognitive Disorders (PND) nomenclature and measurement principles?',
    'K8 C2 B82 · 2018 PND nomenclature',
    [
      {
        t: 'Under the 2018 PND nomenclature, diagnosing mild or major NCD requires a subjective complaint, an assessment of everyday functioning and objective evidence of decline on neuropsychological testing.',
        d: true,
        n: 'True. Unlike the old POCD, the new DSM-5-aligned PND nomenclature requires subjective complaint and assessment of ADL/IADL [[K8 C2 s. 1079–1081]].'
      },
      {
        t: 'Cognitive impairment that meets NCD criteria in the recovery period up to 30 days after surgery is termed “delayed neurocognitive recovery (dNCR)”.',
        d: true,
        n: 'True. According to Table 82.1, the term dNCR is used up to postoperative day 30, and mild/major NCD (postoperative) between day 30 and month 12 [[K8 C2 s. 1080–1081]].'
      },
      {
        t: 'Cognitive decline first detected 18 months after surgery is classified in the new terminology as “postoperative major NCD”.',
        d: false,
        n: 'False. If the first diagnosis is made 12 months or more after surgery, the qualifier “postoperative” is not used [[K8 C2 s. 1080–1081]].'
      },
      {
        t: 'Brief screening tools such as the MMSE and MoCA are sensitive enough to replace full psychometric tests in measuring perioperative change in specific cognitive domains.',
        d: false,
        n: 'False. Although brief screening tools are useful for preoperative risk assessment, they are not sensitive enough to detect change in specific domains [[K8 C2 s. 1081]].'
      },
      {
        t: 'The Reliable Change Index (RCI) attempts to correct for practice and time effects by accounting for change in a control group followed over a similar period.',
        d: true,
        n: 'True. The RCI accounts for the change that occurs in controls with time and repeated testing; because it can be related to control or normative data, it is also compatible with DSM-5 criteria [[K8 C2 s. 1081]].'
      }
    ]
  );

  VERI.sorular['kl41c-2'] = soru(
    2,
    'Which of the following are true about PND risk factors, CAM diagnosis and perioperative prevention strategies?',
    'K8 C2 B82 · Risk, CAM and protective strategies',
    [
      {
        t: 'When screening with the Confusion Assessment Method (CAM), acute onset and fluctuating course alone, without inattention, are sufficient for a positive result.',
        d: false,
        n: 'False. According to Box 82.1, both A (acute onset/fluctuating course) and B (inattention) must be present, accompanied by either C or D [[K8 C2 s. 1081]].'
      },
      {
        t: 'Most clinical studies have shown that, in suitable surgical cases, regional anaesthesia markedly reduces the incidence of postoperative delirium and POCD compared with general anaesthesia.',
        d: false,
        n: 'False. Contrary to intuitive expectation, most studies (including those with limited sedation) have failed to show a difference in POD/POCD risk between regional and general anaesthesia [[K8 C2 s. 1083]].'
      },
      {
        t: 'Intraoperative ketamine has been proven to reduce the incidence of postoperative delirium consistently.',
        d: false,
        n: 'False. Although ketamine reduces opioid requirements, it has not been shown to reduce POD. Some studies suggest it may increase POD risk and may be associated with hallucinations and nightmares [[K8 C2 s. 1083–1084]].'
      },
      {
        t: 'Using processed EEG to guide anaesthetic management may reduce the risk of POD and PND, particularly by avoiding burst suppression.',
        d: true,
        n: 'True. The evidence suggests that avoiding EEG burst suppression and excessive brain depression, rather than the drug dose itself, may reduce risk [[K8 C2 s. 1084]].'
      },
      {
        t: 'When delirium is diagnosed, pharmacological agents (haloperidol or dexmedetomidine) should be reserved for patients who pose a threat to themselves or others.',
        d: true,
        n: 'True. Drugs may mask delirium. Reserve them for situations where the patient poses a threat, following the “start low, go slow” principle. Non-pharmacological measures are the mainstay of care [[K8 C2 s. 1084]].'
      }
    ]
  );

  VERI.sorular['kl41c-3'] = soru(
    3,
    'Which of the following are true about the pathophysiological mechanisms and biomarkers of PND?',
    'K8 C2 B82 · Mechanisms and biomarkers',
    [
      {
        t: 'At present, apart from cognitive screening, there is no clinically validated biofluid or imaging biomarker for risk classification or disease monitoring.',
        d: true,
        n: 'True. CSF Aβ₄₂, tau and PET ligands are at the research stage; there is as yet no clinically validated imaging or biofluid biomarker [[K8 C2 s. 1079]].'
      },
      {
        t: 'In cell-culture studies, clinical propofol concentrations increased amyloid-β aggregation and the LPS-induced microglial cytokine response.',
        d: false,
        n: 'False. Amyloid aggregation and the cytokine response to LPS were studied in separate experiments. Propofol at clinical concentrations suppressed both responses in vitro [[K8 C2 s. 1086, 1088]].'
      },
      {
        t: 'In humans, total tau in the CSF rises consistently after surgery, whereas phospho-tau does not show a similarly consistent increase.',
        d: true,
        n: 'True. In clinical studies, CSF total tau (but not phospho-tau) rises after surgery and continues to rise for at least 1–2 days after sampling ends [[K8 C2 s. 1087]].'
      },
      {
        t: 'In a vulnerable, previously “primed” brain, surgery-induced neuroinflammation is currently the best-supported mechanism contributing to PND.',
        d: true,
        n: 'True. Animal and human studies support systemic inflammation and neuroinflammation in the CNS initiated by surgery, rather than anaesthesia alone, as the main mechanism [[K8 C2 s. 1079, 1088, 1090]].'
      },
      {
        t: 'The degree of cognitive loss and neurodegeneration correlates better with the prevalence of neurofibrillary tangles (tau) than with amyloid-β plaque burden.',
        d: true,
        n: 'True. Neurofibrillary tangles may reflect an event closer in time to cell death. Tangle burden correlates more closely with cognitive loss than Aβ burden does [[K8 C2 s. 1087]].'
      }
    ]
  );
})();
