VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Definition and pathophysiology of hypertension', kaynak: '[[K7 s. 713–714]]',
  onermeler: [
    {t:'Essential hypertension accounts for about half of cases.', d:false, n:'Essential hypertension accounts for 80–95% of cases; secondary hypertension is less common. [[K7 s. 714]]'},
    {t:'According to the 2017 ACC guideline, 125/75 mm Hg falls in the “elevated blood pressure” category.', d:true, n:'A systolic pressure of 120–129 mm Hg with a diastolic pressure below 80 mm Hg is classified as elevated blood pressure. [[K7 s. 713]]'},
    {t:'What separates a hypertensive emergency from urgency is a pressure above 220/130 mm Hg.', d:false, n:'In both, pressure is above 180/120 mm Hg; what defines an emergency is papilloedema, encephalopathy or other end-organ damage. [[K7 s. 713]]'},
    {t:'In the course of essential hypertension, cardiac output rises progressively while systemic vascular resistance returns to normal.', d:false, n:'On the contrary, output returns to normal or stays normal, while systemic vascular resistance is abnormally high. [[K7 s. 714]]'},
    {t:'In long-standing hypertension, the limits of cerebral autoregulation may lie in the mean pressure range of 110–180 mm Hg.', d:true, n:'Autoregulation shifts to the right; normal cerebral blood flow is maintained at higher pressures. [[K7 s. 714]]'}
  ]
};
VERI.sorular['kl03b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Preoperative assessment of the hypertensive patient', kaynak: '[[K7 s. 712–720]]',
  onermeler: [
    {t:'Pressures below 180 mm Hg systolic and 110 mm Hg diastolic have not been associated with increased perioperative risk.', d:true, n:'The book states that no increase in perioperative risk has been reported below these thresholds. [[K7 s. 712]]'},
    {t:'The diagnosis of hypertension can be made from a single preoperative measurement.', d:false, n:'The diagnosis should be confirmed by a history of persistently elevated measurements. [[K7 s. 713]]'},
    {t:'In an asymptomatic patient taking a diuretic and not taking digoxin, a potassium of 3.2 mEq/L does not require replacement.', d:true, n:'Hypokalaemia of 3–3.5 mEq/L is common with diuretics and does not worsen outcome; replacement is given if the patient is symptomatic or taking digoxin. [[K7 s. 720]]'},
    {t:'Pulmonary crackles and an S3 gallop are late signs indicating congestive heart failure.', d:true, n:'An S4 gallop is common in LVH; crackles and an S3 gallop are late findings and indicate heart failure. [[K7 s. 719]]'},
    {t:'A normal ECG excludes left ventricular hypertrophy.', d:false, n:'A normal ECG excludes neither coronary artery disease nor LVH; the sensitive test for LVH is echocardiography. [[K7 s. 720]]'}
  ]
};
VERI.sorular['kl03b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Intraoperative and postoperative blood pressure management', kaynak: '[[K7 s. 721–724]]',
  onermeler: [
    {t:'Ketamine alone is the preferred induction agent in a hypertensive patient.', d:false, n:'Ketamine alone can cause marked hypertension; a small dose of a benzodiazepine or propofol blunts its sympathetic effect. [[K7 s. 722]]'},
    {t:'A patient taking a preoperative sympatholytic may respond less to ephedrine.', d:true, n:'In this patient, a small dose of phenylephrine (25–50 mcg), a direct-acting vasopressor, may be useful for hypotension. [[K7 s. 722]]'},
    {t:'In bronchospastic disease, nicardipine or clevidipine may be preferred to a β-blocker.', d:true, n:'β-blockade is relatively contraindicated in reactive airway disease. [[K7 s. 723]]'},
    {t:'Labetalol does not cause reflex tachycardia.', d:true, n:'Combined α- and β-adrenergic blockade prevents reflex tachycardia, whereas hydralazine can cause reflex tachycardia. [[K7 s. 723]]'},
    {t:'In a hypertensive patient with renal impairment undergoing a procedure expected to last more than 2 hours, monitoring urine output via a urinary catheter is generally recommended.', d:true, n:'The book recommends monitoring urine output via an indwelling catheter in patients with pre-existing renal impairment undergoing procedures lasting more than 2 hours. [[K7 s. 721]]'}
  ]
};

const KL03B_NAV = [
  ['tanim','Definition'], ['pato','Pathophysiology'], ['ilac','Long-term treatment'], ['preop','Preoperative'],
  ['induksiyon','Induction'], ['hiper','Intraoperative HT'], ['postop','Postoperative'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];

SAYFALAR['dersler/klinik/03b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03b', baslik: 'Hypertension: pathophysiology and perioperative management',
  lede: 'On the morning of surgery the pressure is 185/115 mm Hg: is it safer to postpone or to proceed? Why does pressure first fall and then surge at induction? [[K7 s. 712]][[K7 s. 721]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL03B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03b-tanim"><h2>How common is it, and how is it classified?</h2>
<p class="intro">Hypertension is the most common preoperative medical abnormality in surgical patients; its overall prevalence is 20–25%. [[K7 s. 712]]</p>
<div class="viz"><div class="viz-head"><h3>Enter a pressure, see the category</h3></div><div data-viz="kl03b_evre"></div><p class="viz-cap">Change the systolic and diastolic values; the dot falls into the 2017 ACC category, and the dashed lines show the perioperative risk threshold (180/110 mm Hg). [[K7 s. 712–713]]</p><p class="viz-foot">Category limits are from the book; use whichever reading places the patient in the higher category (see the note below).</p></div>
<p>It is among the leading causes of death and disability in most Western societies; some of those presenting for elective surgery are well treated, and many are not. [[K7 s. 712]] Long-standing uncontrolled hypertension accelerates atherosclerosis and organ damage; it is a major risk factor for heart, brain, kidney and vascular disease. [[K7 s. 712]]</p>
<ul><li><b>Complications.</b> Myocardial infarction (MI), congestive heart failure, stroke, renal failure, peripheral occlusive disease and aortic dissection. [[K7 s. 712]] Concentric left ventricular hypertrophy (LVH) can be an important predictor of cardiac mortality. [[K7 s. 712]]</li>
<li><b>Measurement.</b> Blood pressure is affected by posture, time of day, emotional state, recent activity, drugs, and the device and technique. [[K7 s. 713]] The diagnosis is not made from a single preoperative measurement; it is confirmed by a history of persistently elevated readings. [[K7 s. 713]]</li>
<li><b>Anxiety and pain.</b> They can raise pressure slightly even in a normal person; in those with a history of hypertension the preoperative rise is usually greater. [[K7 s. 713]]</li></ul>
<p>There is a direct and continuous relationship between diastolic and systolic pressure and mortality; the definition is therefore arbitrary and varies with the guideline. [[K7 s. 713]] The book uses the 2017 ACC guideline:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Category</th><th>Systolic (mm Hg)</th><th>Diastolic (mm Hg)</th></tr></thead><tbody>
<tr><td>Normal</td><td>&lt; 120</td><td>&lt; 80</td></tr>
<tr><td>Elevated blood pressure</td><td>120–129</td><td>&lt; 80</td></tr>
<tr><td>Stage 1 hypertension</td><td>130–139</td><td>80–89</td></tr>
<tr><td>Stage 2 hypertension</td><td>&gt; 140</td><td>&gt; 90</td></tr>
<tr><td>Hypertensive urgency</td><td colspan="2">&gt; 180/120; no evidence of end-organ damage (e.g. hypertensive encephalopathy, heart failure) [[K7 s. 713]]</td></tr>
<tr><td>Hypertensive emergency</td><td colspan="2">&gt; 180/120; often papilloedema, encephalopathy or other end-organ damage [[K7 s. 713]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book gives the stages with “and”, and stage 2 as &gt; 140/&gt; 90 mm Hg. In the 2017 ACC/AHA guideline either the systolic or the diastolic criterion is sufficient, and stage 2 is ≥ 140 or ≥ 90 mm Hg.</div></section>

<section class="wrap blk ders-sec" id="kl03b-pato"><h2>Pathophysiology: resistance, hypertrophy, shifted autoregulation</h2>
<p class="intro">80–95% of cases are essential (idiopathic) hypertension; the rest are secondary to another disease. [[K7 s. 713–714]]</p>
<div class="viz"><div class="viz-head"><h3>The cerebral autoregulation curve shifts to the right</h3></div><div data-viz="kl03b_otoreg"></div><p class="viz-cap">Adjust the mean arterial pressure slider: in the long-standing hypertensive patient the plateau shifts to 110–180 mm Hg, and flow falls once pressure drops below the lower limit. [[K7 s. 714]][[K7 s. 718]]</p><p class="viz-foot">The shape of the curves and the position of the normotensive curve are schematic; for normal limits see Physiology 48.</p></div>
<p>In the hypertensive patient normal cerebral blood flow is maintained at higher pressures; that is, the brain has become accustomed to high pressure. [[K7 s. 714]] Lowering pressure rapidly to “normal” can therefore impair cerebral perfusion. [[K7 s. 718]] Effective treatment can delay this shift and sometimes reverse it; in a patient with well-controlled hypertension the curve moves back towards the left. [[K7 s. 714]] Physiology of autoregulation: <a href="#/dersler/fizyoloji/48">Cerebral blood flow →</a></p>
<ul><li><b>Secondary causes.</b> Renal disease, renal artery stenosis, primary hyperaldosteronism, Cushing’s disease, acromegaly, phaeochromocytoma, pregnancy and oestrogen therapy. [[K7 s. 713–714]]</li>
<li><b>Haemodynamics.</b> Initially cardiac output, systemic vascular resistance (SVR) or both may be abnormally high. [[K7 s. 714]] With time, output returns to normal or stays normal, while SVR is abnormally high. [[K7 s. 714]]</li>
<li><b>Heart.</b> Chronic increase in afterload leads to concentric LVH and impaired diastolic function. [[K7 s. 714]]</li>
<li><b>Cellular mechanisms.</b> Vascular hypertrophy, hyperinsulinaemia, abnormal increase in intracellular calcium, and increased intracellular sodium in vascular smooth muscle and renal tubular cells. [[K7 s. 714]]</li>
<li><b>Neurohumoral.</b> Some patients have sympathetic overactivity and increased responsiveness to sympathetic agonists; exaggerated responses to vasopressors and vasodilators may be seen. [[K7 s. 714]] Overactivity of the renin–angiotensin–aldosterone system appears important in accelerated hypertension. [[K7 s. 714]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-ilac"><h2>Long-term treatment and side effects relevant to anaesthesia</h2>
<p class="intro">Effective drug therapy reduces the progression of hypertension and the frequency of stroke, congestive heart failure, coronary artery disease (CAD) and renal damage. [[K7 s. 714]]</p>
<div class="viz"><div class="viz-head"><h3>Where do the drugs act, and which causes which side effect?</h3></div><div data-viz="kl03b_ilac"></div><p class="viz-cap">Select a problem you found at the preoperative examination; the site of action of the class that can cause it lights up in the nephron, sympathetic terminal–arteriole, heart and renin–angiotensin system. [[K7 s. 716–720]]</p><p class="viz-foot">Sites of action are from the book’s drug summary table, and the pairings from the long-term side-effect table [[K7 s. 716–719]]; the drawing is schematic.</p></div>
<p>Effective treatment can delay, and sometimes reverse, accompanying changes such as LVH and altered cerebral autoregulation. [[K7 s. 714]]</p>
<ol><li><b>Non-drug measures.</b> Measures such as diet and weight loss are tried first. [[K7 s. 713]]</li>
<li><b>Primary agent.</b> A thiazide, angiotensin-converting enzyme inhibitor (ACEI), angiotensin receptor blocker (ARB) or calcium channel blocker (CCB). [[K7 s. 713]] In stage 1 a single drug is sometimes sufficient; guidelines and outcome studies support the first three, and comorbid disease guides the choice. [[K7 s. 714]]</li>
<li><b>Additional agent.</b> If needed, secondary agents such as a β-blocker are added. [[K7 s. 713]] Moderate to severe hypertension often needs two or three drugs; if one drug is not enough, a diuretic + β-blocker + ACEI is often effective. [[K7 s. 714]]</li></ol>
<p>An ACEI (or ARB) prolongs survival in patients with heart failure, left ventricular dysfunction or a previous MI. [[K7 s. 714–715]] The anaesthesia provider should know the names, mechanisms of action and side effects of commonly used drugs. [[K7 s. 715]] Detailed pharmacology: <a href="#/dersler/farmakoloji/17">Antihypertensives →</a></p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Class (example)</th><th>Action</th><th>Toxicity and long-term side effects</th></tr></thead><tbody>
<tr><td>Thiazide (hydrochlorothiazide, chlortalidone)</td><td>Blocks the Na/Cl transporter in the distal convoluted tubule; blood volume falls, vascular effects are not fully understood; used in hypertension and mild heart failure. [[K7 s. 716]]</td><td>Hypokalaemia, hyponatraemia, hyperglycaemia, hyperuricaemia, hypomagnesaemia, hyperlipidaemia, hypercalcaemia. [[K7 s. 719]]</td></tr>
<tr><td>Loop diuretic (furosemide)</td><td>Blocks the Na/K/Cl transporter in the loop of Henle; similar to a thiazide but more potent, in severe hypertension and heart failure. [[K7 s. 716]]</td><td>Hypokalaemia, hyperglycaemia, hypocalcaemia, hypomagnesaemia, metabolic alkalosis. [[K7 s. 719]]</td></tr>
<tr><td>Potassium-sparing (spironolactone, eplerenone)</td><td>Blocks the aldosterone receptor in the collecting tubule; Na excretion increases and K excretion decreases; reduces mortality in heart failure. [[K7 s. 716]]</td><td>Hyperkalaemia. [[K7 s. 719]]</td></tr>
<tr><td>Central α₂-agonist (clonidine, methyldopa)</td><td>Reduces central sympathetic outflow and noradrenaline release; clonidine is also available as a patch and is also used in substance withdrawal. [[K7 s. 716]]</td><td>Postural hypotension, sedation, dry mouth, depression, reduced anaesthetic requirement, bradycardia, rebound hypertension; with methyldopa positive Coombs test, haemolytic anaemia and hepatitis. [[K7 s. 716]][[K7 s. 719]]</td></tr>
<tr><td>Nerve terminal blockers (reserpine, guanethidine)</td><td>Reserpine depletes neurotransmitter stores, its effect lasts days, and it is rarely used; guanethidine prevents amine release. [[K7 s. 716]]</td><td>Psychiatric depression, gastrointestinal disturbance (reserpine); severe orthostatic hypotension, sexual dysfunction (guanethidine). [[K7 s. 716]] In this group, postural hypotension, diarrhoea, fluid retention. [[K7 s. 719]]</td></tr>
<tr><td>α₁-blocker (prazosin, terazosin, doxazosin)</td><td>Prevents sympathetic vasoconstriction and reduces prostatic tone; also used in benign prostatic hyperplasia. [[K7 s. 716]]</td><td>Postural hypotension, tachycardia, fluid retention. [[K7 s. 716]][[K7 s. 719]]</td></tr>
<tr><td>β-blocker (β₁-selective metoprolol, atenolol; non-selective propranolol; carvedilol also blocks α; nebivolol releases NO)</td><td>Reduces sympathetic cardiac stimulation and renin secretion; hypertension, heart failure, coronary disease. [[K7 s. 716]]</td><td>Bradycardia, conduction block, myocardial depression, increased bronchial tone, sedation, fatigue, depression. [[K7 s. 719]]</td></tr>
<tr><td>CCB (verapamil, diltiazem; nifedipine, amlodipine)</td><td>Verapamil and diltiazem also reduce heart rate and output; dihydropyridines block vascular channels more than cardiac ones. [[K7 s. 717]]</td><td>Cardiac depression, bradycardia, conduction block (verapamil, diltiazem); peripheral oedema, tachycardia (nifedipine); increase in nondepolarising block. [[K7 s. 719]]</td></tr>
<tr><td>Direct vasodilator (hydralazine, minoxidil)</td><td>Hydralazine via NO release, minoxidil via K channel opening; dilate arterioles more than veins. [[K7 s. 717]]</td><td>Reflex tachycardia, angina, fluid retention, headache; lupus-like syndrome (hydralazine); pleural or pericardial effusion, hypertrichosis (minoxidil). [[K7 s. 717]][[K7 s. 719]]</td></tr>
<tr><td>ACEI (captopril etc.)</td><td>Reduces angiotensin II, vasoconstriction and aldosterone, and increases bradykinin; hypertension, heart failure, diabetes. [[K7 s. 717]]</td><td>Cough, angioedema, reflex tachycardia, fluid retention, renal dysfunction, hyperkalaemia, bone marrow depression (captopril); teratogenic. [[K7 s. 717]][[K7 s. 719]]</td></tr>
<tr><td>Renin inhibitor (aliskiren)</td><td>Inhibits the enzyme renin; reduces angiotensin I, II and aldosterone. [[K7 s. 717]]</td><td>Hyperkalaemia, renal dysfunction; possible teratogen. [[K7 s. 717]]</td></tr>
<tr><td>ARB (losartan etc.)</td><td>Blocks the AT₁ receptor; bradykinin does not increase. [[K7 s. 717]]</td><td>Hypotension, renal failure in bilateral renal artery stenosis, hyperkalaemia; cough is less than with an ACEI. [[K7 s. 717]][[K7 s. 719]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03b-preop"><h2>Before surgery: postpone or proceed?</h2>
<p class="intro">Pressures below 180 mm Hg systolic and 110 mm Hg diastolic have not been associated with increased perioperative risk. [[K7 s. 712]]</p>
<div class="viz"><div class="viz-head"><h3>High pressure on the morning of surgery: decision algorithm</h3></div><div data-viz="kl03b_karar"></div><p class="viz-cap">Select the patient’s situation; the branch to follow in the algorithm lights up. [[K7 s. 712–713]][[K7 s. 718]]</p><p class="viz-foot">The book gives no firm threshold for postponement; the branches show the criteria the book weighs.</p></div>
<p>Apart from those who are optimally controlled, most patients come to the operating theatre with some hypertension. [[K7 s. 717]] A moderate preoperative elevation (diastolic &gt; 90–110 mm Hg) is not clearly associated with postoperative complications. [[K7 s. 717]] However, intraoperative ischaemia, arrhythmia and haemodynamic instability are more likely in an untreated or poorly controlled patient; careful adjustment of anaesthetic depth and use of vasoactive drugs should reduce postoperative complications related to poor preoperative control. [[K7 s. 718]]</p>
<p>If the pressure exceeds 180/110 mm Hg a dilemma arises: postponing to optimise oral therapy adds the risk of delay, while proceeding requires control with rapidly acting intravenous agents. [[K7 s. 712]] The frequency of cardiac events in those treated and operated on may be similar to that in those postponed. [[K7 s. 712–713]] Intraoperative hypotension is also more likely in a patient with preoperative hypertension. [[K7 s. 713]]</p>
<ul><li><b>Rapid normotension is not the goal.</b> Because autoregulation is altered, an excessive fall can impair cerebral perfusion; lowering pressure to normal in a short time is not always possible or desirable. [[K7 s. 718]]</li>
<li><b>Postponement.</b> In a patient with a sustained diastolic pressure above 110 mm Hg, surgery is postponed when the expected benefit outweighs the risk; few studies guide the decision. [[K7 s. 718]]</li>
<li><b>Drugs.</b> With rare exceptions, antihypertensives are continued up to surgery. [[K7 s. 718]] Some clinicians omit ACEIs and ARBs on the morning of surgery because of intraoperative hypotension; this increases the risk of marked perioperative hypertension and the need for parenteral drugs, and requires remembering to restart the drug after surgery. [[K7 s. 718]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book favours continuing ACEIs and ARBs. The 2022 ESC guideline says that omitting these drugs on the day of surgery may be considered in a hypertensive patient without heart failure.</div>
<h3>History, examination and investigations</h3>
<div class="cols">
<div class="card"><h4>History</h4><p>Ask about the severity and duration of hypertension, drugs, adherence and complications. [[K7 s. 718]] Assess exercise tolerance and ask about chest pain, dyspnoea (especially at night), dependent oedema, postural dizziness, syncope, episodic visual or neurological symptoms and claudication; identify drug side effects. [[K7 s. 718–719]]</p></div>
<div class="card"><h4>Examination</h4><p>On ophthalmoscopy, retinal vascular changes generally parallel arteriosclerosis and other organ damage. [[K7 s. 719]] An S4 gallop is common in LVH; crackles and an S3 gallop are late findings and indicate heart failure. [[K7 s. 719]] Pressure can be measured lying and standing; an orthostatic change may be due to volume depletion, excessive vasodilatation or a sympatholytic drug. [[K7 s. 719]]</p></div>
<div class="card"><h4>Carotid bruit</h4><p>An asymptomatic bruit is usually haemodynamically insignificant, but may reflect atherosclerosis that also affects the coronaries. [[K7 s. 719–720]] Further investigation depends on the urgency of surgery and the likelihood that the result will change management; carotid Doppler shows the extent. [[K7 s. 720]]</p></div>
<div class="card"><h4>ECG and imaging</h4><p>The ECG is often normal; with a long history it may show ischaemia, a conduction abnormality, an old infarct, LVH or strain. [[K7 s. 720]] A normal ECG does not exclude CAD or LVH, and a normal heart size on the chest film does not exclude hypertrophy. [[K7 s. 720]] Echocardiography is sensitive for LVH and assesses systolic and diastolic function in a patient with signs of heart failure; a chest film is rarely useful in an asymptomatic patient, and may show cardiomegaly or pulmonary vascular congestion. [[K7 s. 720]]</p></div>
<div class="card"><h4>Laboratory</h4><p>Renal function is assessed with serum creatinine; potassium is measured in those taking a diuretic or digoxin and in renal impairment. [[K7 s. 720]] Hypokalaemia of 3–3.5 mEq/L is common with diuretics and does not worsen outcome; replacement is given only if the patient is symptomatic or taking digoxin. [[K7 s. 720]] Hypomagnesaemia is common and can cause perioperative arrhythmia; hyperkalaemia is seen in those taking a potassium-sparing diuretic or an ACEI, especially with renal impairment. [[K7 s. 720]]</p></div>
<div class="card"><h4>Preparation and premedication</h4><p>A carbohydrate drink given the night before and on the morning of surgery may support haemodynamic stability after induction. [[K7 s. 719]] Mild to moderate “white-coat” hypertension often resolves with an anxiolytic such as midazolam. [[K7 s. 720]]</p></div>
</div><div class="viz"><div class="viz-head"><h3>Blood pressure measurement and examination</h3></div><div data-viz="kl03b_karar_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03b-induksiyon"><h2>Intraoperative target and induction</h2>
<p class="intro">Arterial pressure should generally be kept within 20% of the preoperative level. [[K7 s. 721]]</p>
<div class="viz"><div class="viz-head"><h3>Arterial pressure wave from induction to intubation</h3></div><div data-viz="kl03b_induksiyon"></div><p class="viz-cap">Follow the steps: the exaggerated fall at induction, the exaggerated rise at laryngoscopy, and the wave staying within the 20% band with preventive drugs. [[K7 s. 721–722]]</p><p class="viz-foot">The wave and time axis are schematic; the doses are from the book.</p></div>
<p>A patient with borderline hypertension can be managed as if normotensive. [[K7 s. 720–721]] In a patient with long-standing or poorly controlled hypertension, because autoregulation is altered, adequate cerebral flow may require a mean pressure higher than normal. [[K7 s. 721]] Hypertension, especially with tachycardia, can start or worsen myocardial ischaemia or ventricular dysfunction. [[K7 s. 721]]</p>
<ul><li><b>Monitoring.</b> Most patients need no special monitor. [[K7 s. 721]] Intra-arterial pressure monitoring is reserved for patients undergoing major surgery with wide pressure swings and with rapid, marked changes in preload or afterload expected; ECG monitoring focuses on signs of ischaemia. [[K7 s. 721]]</li>
<li><b>Urine and fluids.</b> In a patient with pre-existing renal impairment and a procedure lasting more than 2 hours, urine output is monitored with an indwelling catheter. [[K7 s. 721]] The hypertrophied ventricle has low compliance; excessive intravenous fluid can raise pulmonary artery pressure and cause congestion. [[K7 s. 721]]</li></ul>
<p>Whatever the preoperative control, many patients respond to induction with exaggerated hypotension and to intubation with exaggerated hypertension. [[K7 s. 721]] Reasons for the fall: most antihypertensives and general anaesthetics are vasodilators, cardiac depressants or both; many patients arrive volume-depleted; sympatholytics weaken protective reflexes and leave vagal activity unopposed. [[K7 s. 721]]</p>
<p>Severe hypertension can develop during airway manipulation; to reduce it, one of the following techniques can be used before intubation. [[K7 s. 721–722]] This step is the third in the figure: preventing the rise is easier than treating it once it has appeared.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Attenuating the intubation response (choose one)</th><th>Dose</th></tr></thead><tbody>
<tr><td>Deepening anaesthesia with a potent volatile agent</td><td>—</td></tr>
<tr><td>Opioid bolus</td><td>Fentanyl 2.5–5 mcg/kg; alfentanil 15–25 mcg/kg; sufentanil 0.5–1.0 mcg/kg; remifentanil 0.5–1 mcg/kg</td></tr>
<tr><td>Lidocaine (intravenous, intratracheal or topical to the airway)</td><td>1.5 mg/kg</td></tr>
<tr><td>β-adrenergic blockade</td><td>Esmolol 0.3–1.5 mg/kg; metoprolol 1–5 mg; labetalol 5–20 mg</td></tr>
</tbody></table></div>
<p class="viz-foot">Table: [[K7 s. 721–722]]</p>
<ul><li><b>Induction agent.</b> No agent has been shown to be superior; propofol, barbiturates, benzodiazepines and etomidate are equally safe in most patients. [[K7 s. 722]] Ketamine alone can cause marked hypertension, but it is almost never used alone; a small dose of a benzodiazepine or propofol blunts or removes its sympathetic effect. [[K7 s. 722]]</li>
<li><b>Maintenance.</b> Can safely be continued with a volatile or intravenous agent; adding a volatile agent or an intravenous vasodilator makes pressure control easier. [[K7 s. 722]]</li>
<li><b>Vasopressor.</b> In hypotension a small dose of phenylephrine (25–50 mcg), a direct-acting vasopressor, may be useful; the response to ephedrine may be reduced in a patient taking a sympatholytic. [[K7 s. 722]] A vasopressin bolus or infusion, or a noradrenaline infusion, restores vascular tone. [[K7 s. 722]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-hiper"><h2>Intraoperative hypertension: first the cause, then the agent</h2>
<p class="intro">Hypertension that does not respond to deepening anaesthesia (especially with a volatile agent) is treated with parenteral agents; easily reversible causes are excluded first. [[K7 s. 723]]</p>
<div class="viz"><div class="viz-head"><h3>Which agent for which patient, how fast, and for how long?</h3></div><div data-viz="kl03b_ajan"></div><p class="viz-cap">First exclude inadequate depth, hypoxaemia and hypercapnia; then select the patient profile: the bars of recommended agents light up green, and those to avoid light up as dashed red. [[K7 s. 723]]</p><p class="viz-foot">Onset and durations are from the table below (Table 21–5), and the time axis is logarithmic [[K7 s. 723]]. Selection by heart rate also applies in recovery [[K7 s. 724]].</p></div>
<p>The first gate in the figure is the step most often skipped: starting an antihypertensive while anaesthetic depth is inadequate, or with hypoxaemia or hypercapnia, hides the cause. [[K7 s. 723]] The choice is determined by the severity, acuteness and cause of the hypertension; baseline ventricular function; heart rate; and bronchospastic lung disease. [[K7 s. 723]]</p>
<ul><li><b>β-blockade (metoprolol, esmolol, labetalol).</b> Alone or as an addition, a good choice in a patient with good ventricular function and a high heart rate; relatively contraindicated in reactive airway disease. [[K7 s. 723]]</li>
<li><b>Nicardipine, clevidipine.</b> May be preferred to a β-blocker in a bronchospastic patient. [[K7 s. 723]]</li>
<li><b>Nitroprusside.</b> The fastest and most effective agent in moderate to severe hypertension, but largely replaced by other agents. [[K7 s. 723]]</li>
<li><b>Glyceryl trinitrate.</b> May be less effective, but is useful in treating and preventing myocardial ischaemia. [[K7 s. 723]]</li>
<li><b>Fenoldopam.</b> A dopaminergic (D₁) agonist that increases renal blood flow. [[K7 s. 717]][[K7 s. 723]]</li>
<li><b>Hydralazine.</b> Gives sustained control, but its effect is delayed and it can cause reflex tachycardia; labetalol does not cause reflex tachycardia because of combined α- and β-blockade. [[K7 s. 723]]</li></ul>
<p>The parenteral group (nitroprusside releases NO, fenoldopam stimulates the D₁ receptor, diazoxide opens K channels, labetalol blocks α and β receptors) is used in hypertensive emergency through potent vasodilatation; the effect is short, and the toxicity is excessive hypotension and shock. [[K7 s. 717]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agent</th><th>Dose range</th><th>Onset</th><th>Duration</th></tr></thead><tbody>
<tr><td>Nitroprusside</td><td>0.5–10 mcg/kg/min</td><td>30–60 s</td><td>1–5 min</td></tr>
<tr><td>Glyceryl trinitrate</td><td>0.5–10 mcg/kg/min</td><td>1 min</td><td>3–5 min</td></tr>
<tr><td>Esmolol</td><td>0.5 mg/kg over 1 min; 50–300 mcg/kg/min</td><td>1 min</td><td>12–20 min</td></tr>
<tr><td>Labetalol</td><td>5–20 mg</td><td>1–2 min</td><td>4–8 h</td></tr>
<tr><td>Metoprolol</td><td>2.5–5 mg</td><td>1–5 min</td><td>5–8 h</td></tr>
<tr><td>Hydralazine</td><td>5–20 mg</td><td>5–20 min</td><td>4–8 h</td></tr>
<tr><td>Clevidipine</td><td>1–32 mg/h</td><td>1–3 min</td><td>5–15 min</td></tr>
<tr><td>Nicardipine</td><td>5–15 mg/h</td><td>1–5 min</td><td>3–4 h</td></tr>
<tr><td>Enalaprilat</td><td>0.625–1.25 mg</td><td>6–15 min</td><td>4–6 h</td></tr>
<tr><td>Fenoldopam</td><td>0.1–1.6 mcg/kg/min*</td><td>5 min</td><td>5 min</td></tr>
</tbody></table></div>
<p class="viz-foot">Parenteral agents in acute treatment [[K7 s. 723]]. *Atlas note: the book’s table prints the fenoldopam unit as mg/kg/min; the unit in the product information is mcg/kg/min (a 1000-fold difference).</p></section>

<section class="wrap blk ders-sec" id="kl03b-postop"><h2>The recovery unit and afterwards</h2>
<p class="intro">Postoperative hypertension is common and should be expected in a patient with poor baseline control. [[K7 s. 724]]</p>
<div class="viz"><div class="viz-head"><h3>Rising pressure in recovery</h3></div><div data-viz="kl03b_postop"></div><p class="viz-cap">Select the heart rate, correct the causes one by one with the step slider, and add the parenteral agent at the fifth step; the arterial pressure trace and the haematoma at the suture line change accordingly. [[K7 s. 724]]</p><p class="viz-foot">Pressure and heart rate values and haematoma size are schematic; causes, risks and drug choice are from the book [[K7 s. 724]].</p></div>
<p>Pressure is closely monitored in the recovery unit and in the early postoperative period. [[K7 s. 724]] A marked and sustained rise can contribute to wound haematoma and disruption of a vascular suture line. [[K7 s. 724]]</p>
<ul><li><b>Causes.</b> Often multifactorial: respiratory abnormalities, anxiety and pain, volume overload, bladder distension, or a combination of these. [[K7 s. 724]]</li>
<li><b>Treatment.</b> Contributing causes are corrected, and a parenteral antihypertensive is given if necessary. [[K7 s. 724]] Intravenous labetalol is useful in hypertension with tachycardia, and vasodilators with a slow heart rate. [[K7 s. 724]]</li>
<li><b>Oral drugs.</b> Preoperative antihypertensives are restarted once the patient can take drugs by mouth. [[K7 s. 724]]</li></ul><div class="viz"><div class="viz-head"><h3>High blood pressure in recovery</h3></div><div data-viz="kl03b_postop_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03b-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A patient with long-standing hypertension taking an ACE inhibitor and a thiazide presents for an elective procedure; on the morning of surgery the pressure is 185/115 mm Hg. [[K7 s. 712]] Would you proceed? If you do, how would you plan induction and your pressure target?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I repeat the measurement, rule out anxiety and pain, and check the history for persistently high readings. [[K7 s. 713]]</li>
<li>Above 180/110 mm Hg I weigh the dilemma: the risk of delay from postponing against control with intravenous agents; outcomes may be similar. [[K7 s. 712–713]]</li>
<li>I individualise the decision according to severity; the likelihood of ischaemia, ventricular dysfunction, and cerebrovascular or renal involvement; and the nature and urgency of the procedure. [[K7 s. 718]]</li>
<li>I look for organ damage with history, ophthalmoscopy, S3–S4, orthostatic measurement, ECG, creatinine and potassium; I watch for hyperkalaemia and hypomagnesaemia. [[K7 s. 718–720]]</li>
<li>I do not aim for rapid normotension; I keep pressure within 20% of the preoperative level. [[K7 s. 718]][[K7 s. 721]]</li>
<li>At induction I prepare for hypotension with phenylephrine, and for the intubation response with an opioid, lidocaine, a β-blocker or a volatile agent. [[K7 s. 721–722]]</li>
<li>In recovery I treat pain and hypoxia and address volume overload and bladder distension, give labetalol if necessary, and restart oral drugs. [[K7 s. 724]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the rightward shift of the cerebral autoregulation curve in the hypertensive patient, and the pressure first falling below and then rising above the 20% band during induction and intubation. [[K7 s. 714]][[K7 s. 721]]</div>
<h3>Follow-up questions</h3><ul><li>Would you omit the ACE inhibitor on the morning of surgery? What is the rationale?</li><li>Which agent would you use to treat intraoperative hypertension in a bronchospastic patient?</li><li>What would you do if the potassium is 3.2 mEq/L in a patient taking a diuretic?</li><li>In which patient would you place an arterial line and a urinary catheter?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Hypertension is the most common preoperative medical problem; the diagnosis is made from repeated high measurements. [[K7 s. 712–713]]</li>
<li>In long-standing disease SVR is high, the ventricle is hypertrophied and autoregulation has shifted to the right. [[K7 s. 714]]</li>
<li>Blood pressure below 180/110 mm Hg has not been associated with increased perioperative risk; above it, the decision to postpone is individual. [[K7 s. 712]][[K7 s. 718]]</li>
<li>Antihypertensives are generally continued up to surgery; both omitting and continuing ACEIs and ARBs carry a cost. [[K7 s. 718]]</li>
<li>Pressure is kept within 20% of the preoperative level; a fall at induction and a rise at intubation are to be expected. [[K7 s. 721]]</li>
<li>In intraoperative and recovery hypertension the cause is corrected first, and the agent is chosen by heart rate, ventricular function and bronchospasm. [[K7 s. 723–724]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03a">← Preoperative cardiac risk assessment in non-cardiac surgery</a><a href="#/dersler/klinik/03c">Next: Ischaemic heart disease: treatment and preoperative preparation →</a></nav></section>`
};
