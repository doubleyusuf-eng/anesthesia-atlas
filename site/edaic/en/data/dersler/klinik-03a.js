VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03a-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'History, examination and active cardiac conditions', kaynak: '[[K7 s. 705–707]]',
  onermeler: [
    {t:'According to the ACC/AHA guidelines, the main determinant of the need for additional cardiac evaluation is the resting ECG.', d:false, n:'The guidelines regard the patient\'s medical history as the main factor in this decision. [[K7 s. 705]]'},
    {t:'A myocardial infarction within the last 7 days is an active cardiac condition.', d:true, n:'An MI within 7 days, or within 1 month with myocardium at risk, counts as an active cardiac condition. [[K7 s. 707]]'},
    {t:'A preoperative creatinine concentration above 2 mg/dL is among the conditions associated with increased risk.', d:true, n:'Creatinine >2 mg/dL is on the risk list together with ischaemic heart disease, heart failure, cerebrovascular disease, high-risk surgery and diabetes. [[K7 s. 706–707]]'},
    {t:'An old MI without myocardium at risk is considered high risk for perioperative infarction.', d:false, n:'Such an old MI is considered low risk for perioperative infarction after non-cardiac surgery. [[K7 s. 707]]'},
    {t:'In a candidate for elective surgery, a harsh systolic murmur suggesting aortic stenosis may require additional ultrasound evaluation.', d:true, n:'Because aortic stenosis markedly increases the risk of non-cardiac surgery, additional ultrasound evaluation is most likely needed. [[K7 s. 706]]'}
  ]
};
VERI.sorular['kl03a-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Stepwise perioperative cardiac assessment', kaynak: '[[K7 s. 707–710]]',
  onermeler: [
    {t:'In a patient with an estimated MACE risk below 1%, a pharmacological stress test is performed before surgery.', d:false, n:'If the MACE risk is <1%, no further testing is needed and the patient proceeds to surgery. [[K7 s. 710]]'},
    {t:'A patient at increased risk with a functional capacity above 4 METs needs further testing.', d:false, n:'With moderate, good or excellent capacity (>4 METs), the patient proceeds to surgery without further evaluation. [[K7 s. 710]]'},
    {t:'An elective surgical candidate with acute coronary syndrome is referred to cardiology for guideline-directed therapy.', d:true, n:'If ACS is present at Step 2, the patient is sent to cardiology for evaluation according to the UA/NSTEMI and STEMI guidelines. [[K7 s. 710]]'},
    {t:'Very low-risk eye surgery carries a low MACE risk even in a patient with several risk factors.', d:true, n:'The book contrasts this example with major vascular surgery, which carries increased risk even with few risk factors. [[K7 s. 710]]'},
    {t:'In a patient with low capacity in whom further testing would not change decisions or care, a stress test should still be performed.', d:false, n:'In this case (Step 7), surgery proceeds with GDMT or alternative strategies are considered. [[K7 s. 710]]'}
  ]
};
VERI.sorular['kl03a-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Additional tests and timing after MI', kaynak: '[[K7 s. 711–712]]',
  onermeler: [
    {t:'A resting 12-lead ECG is appropriate in a patient with known coronary heart disease undergoing surgery other than a low-risk procedure.', d:true, n:'A preoperative resting ECG is appropriate in these patients except for low-risk surgery. [[K7 s. 711]]'},
    {t:'Routine preoperative assessment of left ventricular function is recommended.', d:false, n:'Routine LV assessment is not recommended; it is appropriate in dyspnoea of unknown cause or worsening heart failure. [[K7 s. 711]]'},
    {t:'Routine coronary angiography is recommended before high-risk surgery.', d:false, n:'Routine preoperative coronary angiography is not recommended. [[K7 s. 711]]'},
    {t:'After an MI managed without coronary intervention, a delay of at least 60 days before non-cardiac surgery is recommended.', d:true, n:'The ACC/AHA guidelines recommend waiting at least 60 days in this situation. [[K7 s. 712]]'},
    {t:'Asymptomatic troponin elevation after surgery is associated with markedly increased risk.', d:true, n:'Even without other evidence of MI it indicates myocardial injury, and the risk in these patients is markedly increased. [[K7 s. 712]]'}
  ]
};

const KL03A_NAV = [
  ['ana','Key concepts'], ['neden','Why it matters'], ['oyku','History and MET'], ['risk','Conditions associated with increased risk'],
  ['sinif','Classes of recommendation'], ['adim','Seven steps'], ['test','Additional tests'], ['kah','MI and troponin'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];

function kl03aSekil(id, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03a_${id}"></div><p class="viz-cap">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03a'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03a',
  baslik: 'Preoperative cardiac risk assessment in non-cardiac surgery',
  lede: 'Before non-cardiac surgery, cardiac risk is assessed with a stepwise algorithm that considers the history, functional capacity and the risk of the surgery together. [[K7 s. 705–710]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL03A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl03a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03a-ana"><h2>Key concepts of Chapter 3</h2>
<p class="intro">This chapter summarises the haemodynamic targets for each cardiac condition and the changes to avoid. Later lessons cover each condition in detail. [[K7 s. 702–704]]</p>
${kl03aSekil('hedefler', 'Haemodynamic targets by disease', 'Select a disease: on each variable\'s gauge, the range to maintain is shown in green and the fall or rise to avoid with a red arrow. [[K7 s. 702–704]]', 'Schematic summary; the gauges show direction, not quantity.')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Condition</th><th>Key point</th></tr></thead><tbody>
<tr><td>Hypertension (<a href="#/dersler/klinik/03b">03b</a>)</td><td>Regardless of how well blood pressure is controlled, exaggerated hypotension at induction and exaggerated hypertension at intubation may occur. [[K7 s. 702]]</td></tr>
<tr><td>Ischaemic heart disease (<a href="#/dersler/klinik/03c">03c</a>, <a href="#/dersler/klinik/03d">03d</a>)</td><td>Extensive coronary disease, a previous MI or ventricular dysfunction carries a risk of cardiovascular complications. [[K7 s. 702]] Abrupt withdrawal of antianginal drugs, especially β-blockers, may cause a rebound increase in ischaemic episodes. [[K7 s. 702]] The priority is myocardial supply–demand balance: autonomic increases in heart rate and blood pressure are controlled with deeper anaesthesia, adrenergic blockade, vasodilators or a combination of these. [[K7 s. 702–703]] In severe coronary disease and with major or multiple risk factors, intra-arterial pressure monitoring is reasonable except for the most minor procedures; in long procedures with large fluid shifts or bleeding, central venous (rarely pulmonary artery) pressure may be monitored. [[K7 s. 703]]</td></tr>
<tr><td>Mitral stenosis (<a href="#/dersler/klinik/03e">03e</a>)</td><td>Sinus rhythm is maintained if present; tachycardia, large increases in cardiac output, hypovolaemia and fluid overload are avoided. [[K7 s. 703]]</td></tr>
<tr><td>Mitral regurgitation (<a href="#/dersler/klinik/03e">03e</a>)</td><td>Management is adjusted to the severity of regurgitation and left ventricular function; a slow heart rate and an acute rise in afterload worsen regurgitation. [[K7 s. 703]]</td></tr>
<tr><td>Aortic stenosis (<a href="#/dersler/klinik/03f">03f</a>)</td><td>Normal sinus rhythm, heart rate, vascular resistance and intravascular volume are maintained; loss of well-timed atrial systole, especially with tachycardia, leads to rapid deterioration. [[K7 s. 703]]</td></tr>
<tr><td>Aortic regurgitation (<a href="#/dersler/klinik/03f">03f</a>)</td><td>Bradycardia and a rise in SVR increase the regurgitant volume and tachycardia may contribute to ischaemia; excessive myocardial depression is avoided. [[K7 s. 703]] The compensatory increase in preload is maintained, but excess fluid readily causes pulmonary oedema. [[K7 s. 703]]</td></tr>
<tr><td>Congenital heart disease (<a href="#/dersler/klinik/03g">03g</a>)</td><td>A rise in SVR relative to PVR increases left-to-right shunting, and a rise in PVR relative to SVR increases right-to-left shunting. [[K7 s. 703]] Whatever the direction, if a shunt is present, air bubbles and particles are meticulously excluded from intravenous fluids to prevent cerebral or coronary paradoxical embolism. [[K7 s. 704]]</td></tr>
<tr><td>Tetralogy of Fallot (<a href="#/dersler/klinik/03g">03g</a>)</td><td>Intravascular volume and SVR are maintained; factors that raise PVR, such as acidosis or excessive airway pressure, are avoided. [[K7 s. 704]] Right-to-left shunt slows the uptake of inhaled agents and may speed the onset of intravenous agents. [[K7 s. 704]]</td></tr>
<tr><td>Heart transplant (<a href="#/dersler/klinik/03h">03h</a>)</td><td>The heart is completely denervated; with no reflex rise in heart rate the patient is sensitive to rapid vasodilatation. [[K7 s. 704]] Because the myocardial neurones have no catecholamine stores, indirect vasopressors such as ephedrine are less effective than direct-acting agents. [[K7 s. 704]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03a-neden"><h2>Why is cardiac risk assessed separately?</h2>
<p class="intro">Hypertensive, ischaemic, congenital and valvular diseases are among the most common conditions encountered in anaesthesia and are a leading cause of perioperative morbidity and mortality. [[K7 s. 704]]</p>
${kl03aSekil('yuk', 'Loads that anaesthesia and surgery place on the circulation', 'Select a load: the animated model shows where in the circulation it acts; in the “Patient dependent on sympathetic tone”, when anaesthesia removes sympathetic tone the pressure trace collapses. [[K7 s. 704]]', 'The heart, lung and vessel circuit is schematic; the arterial pressure trace is not quantitative.')}
<p>The neuroendocrine response to surgery, the circulatory effects of anaesthetic agents, endotracheal intubation, positive-pressure ventilation, blood loss, fluid shifts and changes in body temperature often place an additional load on the weakened heart. [[K7 s. 704]] Most anaesthetics depress the heart, dilate the vessels, or both. [[K7 s. 704]]</p>
<p>In a patient dependent on increased sympathetic activity because of heart failure or acute blood loss, even an anaesthetic with no direct circulatory effect may cause marked circulatory depression. [[K7 s. 704]] A fall in sympathetic activity during anaesthesia may lead to acute circulatory collapse. [[K7 s. 704]]</p>
<div class="cols">
<div class="card"><h3>Numbers</h3><p>25–50% of deaths after non-cardiac surgery are due to cardiovascular complications. [[K7 s. 705]] The most common diagnoses in patients with heart disease are perioperative MI, pulmonary oedema, systolic and diastolic heart failure, arrhythmia, stroke and thromboembolism. [[K7 s. 705]] Acquired heart disease increases with age; the number of patients over 65 is expected to rise markedly over the next 20 years. [[K7 s. 705]]</p></div>
<div class="card"><h3>Cardiac risk</h3><p>Cardiac risk is the probability of a fatal or life-threatening cardiac complication intraoperatively or postoperatively. [[K7 s. 705]] The principles of treatment in a non-surgical patient also apply in the perioperative period. [[K7 s. 705]]</p></div>
<div class="card"><h3>Not the agent, but its use</h3><p>The choice of agent is often not very important; what matters is how the agent is used and how it interacts with the patient's pathophysiology. [[K7 s. 705]] This requires knowledge of normal cardiac physiology, the circulatory effects of the agents and the treatment of the disease. [[K7 s. 704]]</p></div>
<div class="card"><h3>Guidelines</h3><p>The ACC and AHA publish numerous guidelines that also concern sedation and anaesthesia. [[K7 s. 705]] Because guidelines change with new evidence, the current version and the guidelines of the country where you work should be followed. [[K7 s. 705]]</p></div>
</div></section>

<section class="wrap blk ders-sec" id="kl03a-oyku"><h2>History, functional capacity and examination</h2>
<p class="intro">According to the ACC/AHA guidelines, the main determinant of the need for additional cardiac evaluation is the patient's history. [[K7 s. 705]]</p>
${kl03aSekil('met', 'From daily activities to functional capacity', 'Select an activity: the ball rises to the step of that activity\'s energy requirement; the colour of the step shows the result in the algorithm. [[K7 s. 706]][[K7 s. 710]]', 'The step heights are drawn according to the 4 and 10 MET limits in the book (Table 21–1); the position of activities within a step is schematic.')}
${kl03aSekil('kapasite_res', '4 MET threshold · One flight of stairs and level walking', 'Examine the 4 MET limit of functional capacity with clinical examples. [[K7 s. 706]]', '')}
${kl03aSekil('muayene_res', 'Preoperative cardiac examination and device history', 'Auscultation over the aortic area, inspection of the left infraclavicular scar and assessment of the resting ECG. [[K7 s. 706]] [[K7 s. 711]]', '')}
<p>Ask about an implantable cardioverter-defibrillator, coronary stents and previous interventions when taking the history. The ability to perform activities of daily living is an indicator of functional capacity. [[K7 s. 706]] An elderly patient with heart disease who tolerates exercise well probably carries a lower risk than a similar patient who becomes breathless with little exertion. [[K7 s. 706]]</p>
<div class="cols cols-3">
<div class="card"><h3>Up to 4 METs</h3><p>Self-care (eating, dressing and using the toilet); walking around the house; walking 1–2 blocks on level ground at 3.2–4.8 km/h; light housework such as dusting or washing dishes. [[K7 s. 706]]</p></div>
<div class="card"><h3>4 METs and above</h3><p>Climbing one flight of stairs or a hill; walking on level ground at 6.4 km/h; running a short distance; scrubbing floors, lifting heavy furniture; golf, bowling, dancing, doubles tennis, throwing a ball. [[K7 s. 706]]</p></div>
<div class="card"><h3>More than 10 METs</h3><p>Strenuous sports such as swimming, singles tennis, American football, basketball and skiing. [[K7 s. 706]]</p></div>
</div>
<p>Ask about obstructive lung disease, reduced renal function and diabetes mellitus, all of which commonly accompany heart disease. [[K7 s. 706]] A physical examination is performed in every patient, with auscultation of the heart and lungs. [[K7 s. 706]] In a candidate for elective surgery, a harsh systolic murmur suggesting aortic stenosis most likely requires additional ultrasound evaluation, because aortic stenosis markedly increases the risk of non-cardiac surgery. [[K7 s. 706]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-risk"><h2>Conditions that increase risk and when to postpone surgery</h2>
<p class="intro">Some conditions increase perioperative risk; active cardiac conditions require cardiology assessment and intensive treatment before any non-emergency procedure. [[K7 s. 705–707]]</p>
${kl03aSekil('risk', 'Risk factor or active condition?', 'Select a condition: the branch it follows at the two decision points and its outcome (delay, MACE estimate or low risk) are shown. [[K7 s. 705–707]][[K7 s. 710]]', 'The condition lists are in the cards below.')}
<div class="cols">
<div class="card"><h3>Conditions associated with increased risk</h3><ul>
<li>Ischaemic heart disease: previous MI, ECG evidence, chest pain [[K7 s. 706]]</li>
<li>Congestive heart failure: dyspnoea, pulmonary oedema [[K7 s. 707]]</li>
<li>Cerebrovascular disease (stroke) [[K7 s. 707]]</li>
<li>High-risk surgery: vascular, thoracic [[K7 s. 707]]</li>
<li>Diabetes mellitus [[K7 s. 707]]</li>
<li>Preoperative creatinine &gt;2 mg/dL [[K7 s. 707]]</li></ul></div>
<div class="card"><h3>Active (major) cardiac conditions</h3><ul>
<li>Unstable coronary syndromes: recent MI, unstable angina [[K7 s. 707]]</li>
<li>Decompensated heart failure [[K7 s. 707]]</li>
<li>Significant arrhythmias [[K7 s. 707]]</li>
<li>Severe valvular disease [[K7 s. 707]]</li></ul>
<p>An MI is considered “active” if within the last 7 days, or within the last 1 month with myocardium at risk. [[K7 s. 707]]</p></div>
</div>
<p>An old MI with no myocardium at risk is considered low risk for perioperative infarction after non-cardiac surgery. [[K7 s. 707]] Use the risk factors to estimate MACE risk and proceed through the algorithm. An active condition requires cardiology assessment and treatment before surgery unless surgery is an emergency. [[K7 s. 705]][[K7 s. 707]][[K7 s. 710]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-sinif"><h2>Reading guideline recommendations</h2>
<p class="intro">ACC/AHA recommendations are divided into four classes according to the benefit–risk balance, and the evidence behind them into three levels. [[K7 s. 707]]</p>
${kl03aSekil('sinif', 'Class of recommendation and level of evidence', 'Select a class: the balance tips according to the benefit–risk balance and the beam takes its colour in the algorithm; select a level: the strength of evidence is shown in the pyramid. [[K7 s. 707]][[K7 s. 710]]', 'The numbers of weights on the balance are schematic; they show only the order >>>, >>, ≥ and “no benefit”.')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Class</th><th>Benefit–risk</th><th>Colour in the algorithm</th></tr></thead><tbody>
<tr><td>I</td><td>benefit &gt;&gt;&gt; risk</td><td>green</td></tr>
<tr><td>IIa</td><td>benefit &gt;&gt; risk</td><td>yellow</td></tr>
<tr><td>IIb</td><td>benefit ≥ risk</td><td>orange</td></tr>
<tr><td>III</td><td>no benefit or potential harm</td><td>red</td></tr>
</tbody></table></div>
<p>Levels of evidence: A multiple randomised trials, B limited trial data or non-randomised studies, C expert consensus or case studies. [[K7 s. 707]] The colours are used in the book's stepwise algorithm figure. [[K7 s. 710]] In the algorithm, the box “no further testing (class III: no benefit)” says that testing gives that patient no benefit; class I shows the action that should be taken. [[K7 s. 707]][[K7 s. 709–710]]</p>
<h3>Class I recommendations</h3><ol>
<li>A patient needing emergency non-cardiac surgery goes to the operating theatre with perioperative surveillance and postoperative management of risk factors. [[K7 s. 707]]</li>
<li>A patient with an active cardiac condition is evaluated by a cardiologist and treated according to the ACC/AHA guidelines. [[K7 s. 707]]</li>
<li>A patient undergoing a low-risk procedure proceeds to surgery. [[K7 s. 707]]</li>
<li>A patient with poor exercise tolerance (&lt;4 METs) and no known risk factors proceeds to surgery. [[K7 s. 707]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl03a-adim"><h2>Seven-step evaluation in coronary artery disease</h2>
<p class="intro">The algorithm uses the type of surgery and patient characteristics to estimate the risk of a major adverse cardiac event (MACE), such as perioperative death or MI. [[K7 s. 707–708]]</p>
${kl03aSekil('algoritma', 'Stepwise perioperative cardiac assessment', 'Select a patient pathway: the patient marker passes through the decision points (diamonds) to the relevant action. [[K7 s. 709–710]]', 'Colours show the class of recommendation: I green, IIa yellow, IIb orange, III red. [[K7 s. 710]]')}
<ol class="iskelet">
<li><b>Urgency.</b> In a patient with risk factors for coronary artery disease (CAD) or known CAD, the urgency of surgery is determined first; if it is an emergency, clinical risk factors that will affect management are identified and surgery proceeds with appropriate monitoring and management. [[K7 s. 710]] In symptomatic heart failure, valvular disease or arrhythmia, the relevant sections of the guidelines are consulted. [[K7 s. 710]]</li>
<li><b>Acute coronary syndrome.</b> If surgery is urgent or elective, assess the patient for ACS; if present, the patient is sent to cardiology for guideline-directed medical therapy (GDMT) according to the UA/NSTEMI and STEMI guidelines; after treatment, proceed to Step 3. [[K7 s. 709–710]]</li>
<li><b>MACE risk.</b> If risk factors for stable CAD are present, the combined clinical/surgical risk is estimated: assessment of the surgical risk together with the American College of Surgeons NSQIP risk calculator or the Revised Cardiac Risk Index (RCRI). [[K7 s. 708]][[K7 s. 710]] Very low-risk eye surgery carries a low risk even with several risk factors, whereas major vascular surgery carries increased risk even with few risk factors. [[K7 s. 710]]</li>
<li><b>Low risk (&lt;1%).</b> No further testing is needed (testing is class III: no benefit); the patient proceeds to surgery. [[K7 s. 709–710]]</li>
<li><b>Increased risk.</b> Functional capacity is determined with an objective measure or the Duke Activity Status Index (DASI). [[K7 s. 710]] With moderate, good or excellent capacity (&gt;4 METs) the patient proceeds to surgery without further evaluation: class IIa for excellent (&gt;10 METs), class IIb for moderate/good (4–10 METs). [[K7 s. 709–710]]</li>
<li><b>Low or unknown capacity (&lt;4 METs).</b> It is discussed with the patient and the perioperative team whether further testing would change decisions (performing the planned surgery, accepting CABG or PCI) or care. [[K7 s. 710]] If it would, a pharmacological stress test is appropriate (class IIa); in a patient of unknown capacity, an exercise stress test may be reasonable. [[K7 s. 709–710]] If the test is abnormal, coronary angiography and revascularisation are considered according to the extent of the abnormality on stress testing (revascularisation per guidelines is class I); then surgery with GDMT or an alternative strategy follows. [[K7 s. 709–710]] If the test is normal, surgery proceeds with GDMT. [[K7 s. 710]]</li>
<li><b>If the test would not change decisions.</b> Surgery proceeds with GDMT or an alternative strategy is considered: non-invasive treatment of the surgical indication (e.g. radiotherapy for cancer) or palliation. [[K7 s. 710]]</li></ol>
<p>The logic of the algorithm rests on two thresholds: no testing is done if the MACE risk is below 1% or the capacity is above 4 METs. [[K7 s. 710]] A test is requested only if its result will change the decision of the patient or the team; otherwise the patient goes to surgery with GDMT. [[K7 s. 710]]</p>
<p>The guidelines give separate recommendations for heart failure, valvular disease and arrhythmias; these are in lessons <a href="#/dersler/klinik/03d">03d</a>, <a href="#/dersler/klinik/03e">03e</a> and <a href="#/dersler/klinik/03f">03f</a>. [[K7 s. 710]]</p>
<div class="note plain"><b>Atlas note · Current guideline.</b> The book presents the 2014 ACC/AHA algorithm; this approach was updated by the 2024 AHA/ACC guideline. For the EDAIC, also know the European 2022 ESC guideline on non-cardiac surgery.</div></section>

<section class="wrap blk ders-sec" id="kl03a-test"><h2>Additional preoperative tests: when are they useful?</h2>
<p class="intro">Additional testing is done if its result will change management; routine screening before low-risk surgery gives no benefit. [[K7 s. 711]]</p>
${kl03aSekil('test', 'Additional testing by patient profile', 'Select a patient profile: that column is highlighted in the heat map; each test is coloured as appropriate, may be appropriate or no benefit. [[K7 s. 711]]', 'The strength of recommendation is shown in three tiers according to the wording of the book\'s table (Table 21–2); an empty cell means the table gives no recommendation for that profile.')}
${kl03aSekil('stres_res', 'Dobutamine stress echocardiography set-up', 'In patients at increased risk with poor functional capacity, perform pharmacological stress testing if the result will change the decision. [[K7 s. 710–711]]', '')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Test</th><th>Appropriate</th><th>May be appropriate / may be considered</th><th>No benefit</th></tr></thead><tbody>
<tr><td>Resting 12-lead ECG</td><td>Known coronary heart disease or significant structural heart disease (except low-risk surgery)</td><td>Asymptomatic patient (except low-risk surgery)</td><td>Routine ECG in an asymptomatic patient undergoing low-risk surgery</td></tr>
<tr><td>Left ventricular function</td><td>Dyspnoea of unknown cause; heart failure with worsening dyspnoea or changed clinical status</td><td>Reassessment in a clinically stable patient</td><td>Routine assessment</td></tr>
<tr><td>Exercise stress test (ischaemia and capacity)</td><td>Increased risk + excellent capacity: surgery without testing</td><td>Increased risk + unknown capacity: test for capacity if it will change management; moderate–good capacity: surgery without testing; low or unknown capacity: cardiac imaging test for ischaemia</td><td>Routine non-invasive stress test before low-risk surgery</td></tr>
<tr><td>Cardiopulmonary exercise test</td><td>–</td><td>Increased-risk procedure</td><td>–</td></tr>
<tr><td>Pharmacological stress test (dobutamine stress echocardiography or myocardial perfusion imaging)</td><td>Increased risk + low capacity, if it will change management</td><td>–</td><td>Routine screening before low-risk surgery</td></tr>
<tr><td>Coronary angiography</td><td>–</td><td>–</td><td>Routine preoperative angiography</td></tr>
</tbody></table></div>
<p>The table repeats two rules: in low-risk surgery, routine ECG and non-invasive stress testing give no benefit; at increased risk, capacity and the effect of the result on management determine the test. [[K7 s. 711]] A patient with excellent or moderate–good functional capacity can proceed to surgery without exercise testing, whereas in a patient with low capacity a pharmacological stress test is chosen if it will change management. [[K7 s. 711]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-kah"><h2>Coronary artery disease: how long after MI, and what does troponin elevation indicate?</h2>
<p class="intro">The shorter the interval between MI and non-cardiac surgery, the higher the perioperative risk. [[K7 s. 707]][[K7 s. 712]]</p>
${kl03aSekil('mi', 'Time since MI', 'Use the slider to select the day and indicate whether any myocardium is at risk. The left ventricular cross-section shows the infarct and any surrounding myocardium at risk. The strip shows the patient’s time interval. [[K7 s. 707]][[K7 s. 712]]', 'The section and time axis are schematic (axis not to scale); the thresholds are the book\'s 7 days, 1 month, 60 days and 6 months.')}
<p>After an MI managed without coronary intervention, a delay of at least 60 days before non-cardiac surgery is recommended; an MI within the 6 months before surgery is associated with increased perioperative mortality. [[K7 s. 712]] Advanced age and frailty also increase the risk of acute coronary syndrome and stroke. [[K7 s. 712]]</p>
<p>After surgery, troponin is found to be elevated in a surprising number of asymptomatic patients; even with no other evidence of MI this finding indicates myocardial injury and points to a markedly increased risk. [[K7 s. 712]] Whom to test for troponin and what to do with a patient whose test is “positive” are debated. [[K7 s. 712]] Treatment and preoperative preparation of patients with ischaemic heart disease are covered in lesson <a href="#/dersler/klinik/03c">03c</a>.</p>
<div class="note plain"><b>Atlas note · Troponin.</b> The book describes troponin screening as controversial. The 2022 ESC guideline recommends measuring high-sensitivity troponin before and at 24 and 48 hours after intermediate- and high-risk surgery in patients with cardiovascular disease or risk factors (including age 65 and over).</div></section>

<section class="wrap blk ders-sec" id="kl03a-p1"><h2>Part I · Multiple true–false</h2>
<p>Judge each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 72-year-old patient who had an MI four years ago, is diabetic and has a creatinine of 2.3 mg/dL is being prepared for elective open aortic surgery. The patient cannot climb one flight of stairs without resting. Describe your preoperative cardiac evaluation step by step.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>First I ask about the urgency of the surgery and whether there is an active condition such as ACS, decompensated heart failure, a significant arrhythmia or severe valvular disease. [[K7 s. 707]][[K7 s. 710]]</li>
<li>I ask about stents, an ICD and previous procedures. I listen to the heart and lungs, paying particular attention to a murmur suggestive of aortic stenosis. [[K7 s. 706]]</li>
<li>Ischaemic heart disease, diabetes, creatinine &gt;2 mg/dL and vascular surgery are risk factors; I estimate the MACE risk as increased, combining the surgical risk with NSQIP or RCRI. [[K7 s. 706–710]]</li>
<li>Being unable to climb one flight of stairs suggests a capacity below 4 METs; I therefore move to Step 6. [[K7 s. 706]][[K7 s. 710]]</li>
<li>I request a pharmacological stress test if the result would change the patient’s or the team’s decision. If the result is abnormal, I plan angiography and revascularisation. If it is normal, I plan surgery with GDMT. [[K7 s. 710]]</li>
<li>In known coronary disease a resting ECG is appropriate; I do not request routine LV assessment or routine angiography. [[K7 s. 711]]</li>
<li>I know that asymptomatic troponin elevation after surgery is associated with myocardial injury and increased risk, but that its management is debated. [[K7 s. 712]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the seven-step algorithm with the branches urgency → ACS → MACE risk → 1% threshold → 4 MET threshold → whether the test changes the decision; write the classes of recommendation on the branches. [[K7 s. 709–710]]</div>
<h3>Possible follow-up questions</h3><ul><li>What would you do if the patient had had an MI one week ago?</li><li>What do the classes of recommendation and levels of evidence mean?</li><li>How would your approach change in the same patient undergoing eye surgery?</li><li>What alternatives are there in a cancer patient whose stress test is abnormal?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03a-ozet"><h2>Summary</h2><ul class="ozet">
<li>25–50% of deaths after non-cardiac surgery are cardiovascular; the basis of assessment is the history, functional capacity and examination. [[K7 s. 705–706]]</li>
<li>Unstable coronary syndrome, decompensated heart failure, significant arrhythmia and severe valvular disease postpone non-emergency surgery. [[K7 s. 707]]</li>
<li>MACE risk is estimated together with surgical and patient characteristics; if the risk is &lt;1% or the capacity is &gt;4 METs, no further testing is needed. [[K7 s. 710]]</li>
<li>With low or unknown capacity, testing is done only if it will change decisions or care; routine LV assessment and angiography are not recommended. [[K7 s. 710–711]]</li>
<li>Wait at least 60 days after an MI managed without coronary intervention; postoperative asymptomatic troponin elevation indicates increased risk. [[K7 s. 712]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/02d">← Surgical airway, extubation, complications and difficult airway management</a><a href="#/dersler/klinik/03b">Next: Hypertension: pathophysiology and perioperative management →</a></nav></section>
`
};
