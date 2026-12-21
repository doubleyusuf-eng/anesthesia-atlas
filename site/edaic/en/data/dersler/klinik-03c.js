VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03c-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Myocardial ischaemia and types of angina', kaynak: '[[K7 s. 724–726]]',
  onermeler: [
    {t:'In unstable angina, “new onset” describes angina that began within the last 6 months.', d:false, n:'The criterion is angina that began within the last 2 months with severe or frequent attacks (more than three per day). [[K7 s. 725]]'},
    {t:'More than 80% of patients with unstable angina have critical stenosis in at least one major coronary artery.', d:true, n:'In unstable angina, critical stenosis of one or more major coronary arteries is present in more than 80% of patients. [[K7 s. 725]]'},
    {t:'When the stenosis reaches 70%, the distal bed is usually at maximal compensatory dilatation.', d:true, n:'Flow may therefore be adequate at rest but becomes inadequate when demand rises. [[K7 s. 726]]'},
    {t:'Coronary spasm is seen most often in classic exertional angina with a fixed threshold.', d:false, n:'Spasm is more common in angina with a variable threshold and less common in classic exertional angina with a fixed threshold. [[K7 s. 726]]'},
    {t:'Silent ischaemia is more common in diabetic patients.', d:true, n:'The frequency of silent ischaemia is increased in diabetic patients. [[K7 s. 726]]'}
  ]
};
VERI.sorular['kl03c-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Antianginal drugs and anaesthetic interactions', kaynak: '[[K7 s. 727–731]]',
  onermeler: [
    {t:'With optimal β-blockade, the target resting heart rate is 60–70/min.', d:false, n:'The target resting heart rate is 50–60/min, with a rise on exercise of less than 20/min. [[K7 s. 727]]'},
    {t:'All calcium channel blockers potentiate the effect of depolarising and non-depolarising neuromuscular blockers.', d:true, n:'They also potentiate the circulatory effects of volatile agents. [[K7 s. 730]]'},
    {t:'Nitrates increase flow through a small widening of the stenosis because flow is proportional to the square of the radius.', d:false, n:'Flow is proportional to the fourth power of the radius. [[K7 s. 730]]'},
    {t:'In a patient with good ventricular function, treating ventricular ectopy other than sustained VT does not improve survival.', d:true, n:'This treatment does not improve survival and may increase mortality. [[K7 s. 731]]'},
    {t:'The selectivity of cardioselective β-blockers is independent of dose.', d:false, n:'Selectivity tends to be dose dependent; even these agents are used with caution in patients with reactive airways. [[K7 s. 728]]'}
  ]
};
VERI.sorular['kl03c-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Preoperative assessment in ischaemic heart disease', kaynak: '[[K7 s. 731–738]]',
  onermeler: [
    {t:'In an at-risk patient, starting a β-blocker on the day of surgery reduces perioperative risk.', d:false, n:'A β-blocker should not be started on the day of surgery; the guideline regards this as harmful. [[K7 s. 733]]'},
    {t:'After a drug-eluting stent, elective non-cardiac surgery is ideally delayed for 365 days.', d:true, n:'Surgery may be considered after 180 days, but the ideal wait is 365 days. [[K7 s. 733]]'},
    {t:'The overall sensitivity of the exercise ECG is 90% and its specificity is 65%.', d:false, n:'Overall sensitivity is 65% and specificity is 90%; in three-vessel or left main coronary disease, sensitivity rises to 85%. [[K7 s. 736]]'},
    {t:'The negative predictive value of a normal myocardial perfusion scan is about 99%.', d:true, n:'Perfusion studies have high sensitivity but only moderate specificity. [[K7 s. 737]]'},
    {t:'Polymorphic tachyarrhythmias associated with a long QT respond best to pacing or magnesium.', d:true, n:'Polymorphic ventricular arrhythmias with a normal QT respond to conventional antiarrhythmics. [[K7 s. 735]]'}
  ]
};

const KL03C_NAV = [
  ['neden','Causes of ischaemia'], ['angina','Types of angina'], ['darlik','Stenosis and flow'], ['tedavi','Principles of treatment'],
  ['bbloker','β-blockers'], ['kkb','Calcium channel blockers'], ['nitrat','Nitrates and other treatments'], ['risk','Risk and guidelines'],
  ['oyku','History, examination, ECG'], ['test','Special tests'], ['premed','Premedication'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
// Şekil öğelerinin metinleri: şekil kurulmadan da okunur, tasarımcı adım/nokta metni olarak kullanır.
const KL03C_OKUMA = {
  denge: [
    ['Supply falls','Coronary atherosclerosis, thrombosis or vasospasm, and severe hypotension, hypoxaemia or anaemia, restrict myocardial oxygen supply. [[K7 s. 724]]'],
    ['Demand rises','Severe hypertension or tachycardia, especially with ventricular hypertrophy, can precipitate ischaemia. [[K7 s. 724]]'],
    ['Valvular disease','Severe aortic stenosis or aortic regurgitation is also a common cause. [[K7 s. 724]]']
  ],
  angina: [
    ['Unstable','A sudden increase in the severity, frequency (more than three a day) or duration of attacks (crescendo angina); rest angina; or angina that began within the last 2 months with severe or frequent attacks (more than three a day). [[K7 s. 725]]'],
    ['Chronic stable','Pain is usually substernal, comes on with exertion, radiates to the neck or arm, and is relieved by rest or glyceryl trinitrate. [[K7 s. 725]] There may be epigastric, back or neck pain, or transient breathlessness due to ventricular dysfunction (an anginal equivalent). [[K7 s. 725–726]]'],
    ['Vasospastic','In Prinzmetal angina, most episodes occur at an existing stenosis in an epicardial vessel; emotional distress and hyperventilation trigger them. [[K7 s. 726]] Spasm is common in variable-threshold angina and uncommon in fixed-threshold exertional angina. [[K7 s. 726]]'],
    ['Silent','Both non-exertional ischaemia and silent ischaemia are fairly common, particularly after surgery, and are more frequent in patients with diabetes. [[K7 s. 726]]']
  ],
  darlik: [
    ['50–75%','Symptoms usually do not appear until lesions cause 50–75% obstruction of the coronary circulation. [[K7 s. 726]]'],
    ['70%','When the stenosis reaches 70%, the distal bed is usually at maximal compensatory dilatation: flow is adequate at rest but inadequate when demand rises. [[K7 s. 726]]'],
    ['Collateral','Extensive collateral circulation keeps some patients relatively asymptomatic despite severe disease. [[K7 s. 726]]']
  ],
  ilac: [
    ['β-blocker','Lowers demand by reducing heart rate, contractility and sometimes afterload through its antihypertensive effect. [[K7 s. 727]]'],
    ['Verapamil, diltiazem','Reduce afterload, increase supply by coronary vasodilatation, and slow the heart rate. [[K7 s. 729]]'],
    ['Nifedipine','Its strong systemic effect can provoke hypotension, reflex tachycardia or both; the fall in afterload usually offsets the negative inotropic effect. [[K7 s. 729]]'],
    ['Nitrate','Reduces venous and arteriolar tone, increases vascular capacitance, lowers ventricular wall tension and dilates the coronary arteries. [[K7 s. 730]]']
  ],
  bhedef: [
    ['Target','With optimal blockade, the resting heart rate is 50–60/min and the rise on exercise stays below 20/min. [[K7 s. 727]]']
  ],
  kkb: [
    ['Verapamil, diltiazem','May enhance the depressant effect of volatile anaesthetics on contractility and AV node conduction. [[K7 s. 730]]'],
    ['Nifedipine and similar agents','May enhance the systemic vasodilatation caused by volatile and intravenous agents. [[K7 s. 730]]'],
    ['Nicardipine, clevidipine','Similar to nifedipine but shorter acting; clevidipine is particularly useful as a vasodilator infusion. [[K7 s. 729]]'],
    ['Nimodipine','Used mainly to prevent cerebral vasospasm after subarachnoid haemorrhage. [[K7 s. 729]]']
  ],
  nitrat: [
    ['Fourth power','Because flow is proportional to the fourth power of the radius, even a small widening of the stenosis can increase flow. [[K7 s. 730]]'],
    ['Subendocardium','Coronary dilatation with nitrates preferentially increases subendocardial flow in the ischaemic area; this redistribution may depend on collaterals. [[K7 s. 730]]']
  ],
  pci: [
    ['Balloon angioplasty','Elective surgery is delayed for 14 days; if aspirin is to be stopped, elective surgery in the first 14 days is harmful. [[K7 s. 733]]'],
    ['Bare metal stent','Elective surgery is delayed for 30 days; if dual antiplatelet therapy (DAPT) is to be stopped, surgery is not done in the first 30 days. [[K7 s. 733]]'],
    ['Drug-eluting stent','The ideal wait is 365 days and surgery may be considered after 180 days; if DAPT is to be stopped, it is not done in the first 12 months. [[K7 s. 733]]']
  ],
  ekg: [
    ['Normal','In 25–50% of patients with CAD who have not had an MI, the baseline ECG is normal; ischaemia often appears only during angina. [[K7 s. 735]]'],
    ['ST–T','Non-specific ST-segment and T-wave changes are the most common baseline abnormalities. [[K7 s. 735]]'],
    ['Q wave','An old infarct may appear as a Q wave or loss of the R wave in the leads closest to the infarct. [[K7 s. 735]]'],
    ['Conduction','First-degree AV block, bundle branch block or hemiblock may be present. [[K7 s. 735]]'],
    ['Persistent ST elevation','Persistent ST elevation after an MI may suggest a left ventricular aneurysm. [[K7 s. 735]]'],
    ['Long QTc','QTc >0.44 s carries a risk of polymorphic VT (torsades de pointes) and ventricular fibrillation. [[K7 s. 735]]']
  ],
  test: [
    ['Holter','Assesses arrhythmias, antiarrhythmic therapy, and the frequency and severity of ischaemic episodes; finding no ischaemia has an excellent negative predictive value. [[K7 s. 736]]'],
    ['Exercise ECG','Sensitivity 65%, specificity 90%; in three-vessel or left main disease, sensitivity is 85%. [[K7 s. 736]]'],
    ['Perfusion scan','For a patient who cannot exercise or whose ECG cannot be interpreted; the negative predictive value of a normal result is about 99%. [[K7 s. 737]]'],
    ['Dobutamine stress echo','A reliable predictor of adverse cardiac events in a patient who cannot exercise; may be unreliable in left bundle branch block. [[K7 s. 737]]'],
    ['Coronary angiography','The definitive way to assess CAD; complication rate below 1%. [[K7 s. 737]]']
  ],
  devam: [
    ['β-blocker','Continued; abrupt withdrawal can cause a sudden rebound increase in ischaemic episodes. [[K7 s. 738]]'],
    ['Statin','Continued; acute perioperative withdrawal is associated with poor outcomes. [[K7 s. 732]]'],
    ['Prophylactic nitrate','Gives no benefit to a patient who is not on long-term nitrates and has no evidence of ongoing ischaemia. [[K7 s. 738]]'],
    ['Midazolam','Most clinicians limit premedication to a small intravenous dose of midazolam immediately before the procedure or before transfer to the operating theatre. [[K7 s. 738]]']
  ]
};
function kl03cSekil(id, baslik, cap, foot) {
  return `<div class="viz kl03c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03c_${id}"><dl>${KL03C_OKUMA[id].map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03c'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03c', baslik: 'Ischaemic heart disease: treatment and preoperative preparation',
  lede: 'Which medication should a patient with coronary artery disease continue until the morning of surgery? How long should surgery be delayed after each type of stent, and which test should be requested for each patient?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL03C_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03c-neden"><h2>Myocardial ischaemia: when demand exceeds supply</h2>
<p class="intro">Myocardial ischaemia occurs when metabolic oxygen demand exceeds oxygen supply; an increase in demand, a decrease in supply, or both can be the cause. [[K7 s. 724]]</p>
${kl03cSekil('denge','Is supply falling or demand rising?','Choose a cause: coronary flow, blood oxygen or cardiac work changes; the bars show the balance and the red band shows subendocardial ischaemia. [[K7 s. 724]]','Bar lengths are schematic; the causes are from the book.')}
<p>By far the most common cause is coronary artery atherosclerosis. [[K7 s. 724]] Coronary artery disease (CAD) accounts for about 25% of deaths in Western societies and is among the leading causes of perioperative morbidity and mortality. [[K7 s. 724]] The prevalence of CAD in surgical patients is estimated at 5–10%. [[K7 s. 724]]</p>
<ul><li><b>Major risk factors:</b> hyperlipidaemia, hypertension, diabetes, smoking, advanced age, male sex and family history. [[K7 s. 724]]</li>
<li><b>Others:</b> obesity, a history of cerebrovascular or peripheral vascular disease, menopause, high-oestrogen oral contraceptives in women who smoke, and a sedentary lifestyle. [[K7 s. 724–725]]</li></ul>
<p>CAD can present in three ways. [[K7 s. 725]] The first is symptoms, ECG or echo findings, or biochemical evidence of MI. [[K7 s. 725]] The second is symptoms of ischaemia (usually angina) or ECG or echo findings. [[K7 s. 725]] The third is an arrhythmia (including sudden death) or symptoms (orthopnoea, exertional dyspnoea), signs (crackles, dependent oedema, shock) or echo findings suggestive of ventricular dysfunction. [[K7 s. 725]] In an outpatient with risk factors and new symptoms, the diagnosis is usually confirmed with a stress test. [[K7 s. 725]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-angina"><h2>Types of angina: unstable, stable, vasospastic, silent</h2>
<p class="intro">Unstable angina is defined by rest angina or by rapidly worsening and new-onset attacks, and it often reflects severe coronary disease. [[K7 s. 725]]</p>
${kl03cSekil('angina','Touch a type of angina','Vessel lesion above, demand curve and supply threshold below; every point where the threshold is exceeded is an attack. The definition of the selected type appears. [[K7 s. 725–726]]','Curves are schematic; the defining criteria are from the book.')}
<p>Unstable angina can appear after an MI or be triggered by major surgery or a non-cardiac condition. [[K7 s. 725]] In a previously stable patient, severe anaemia, fever, infection, thyrotoxicosis, hypoxaemia and emotional distress are among the triggers. [[K7 s. 725]] If there is marked ST change at rest, an MI may follow. [[K7 s. 725]] Pathology commonly shows plaque rupture with platelet aggregates or thrombus, and vasospasm. [[K7 s. 725]] Critical stenosis is present in more than 80% of patients, so evaluation and treatment are needed, which may include coronary intervention. [[K7 s. 725]]</p><div class="viz"><div class="viz-head"><h3>Anginal pain and radiation</h3></div><div data-viz="kl03c_angina_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-darlik"><h2>Degree of stenosis, collaterals and prognosis</h2>
<p class="intro">Coronary stenosis does not impair resting flow for a long time; the deficit is revealed when demand rises. [[K7 s. 726]]</p>
${kl03cSekil('darlik','Adjust the percentage stenosis using the slider','The rest and exercise curves diverge at about 70%; when collaterals open, the exercise curve rises. [[K7 s. 726]]','The shape of the curves is schematic; only the 50%, 70% and 75% thresholds are from the book.')}
<p>Vasospasm also causes transient transmural ischaemia in some patients. [[K7 s. 726]] The overall prognosis of CAD depends on the number and severity of obstructions and the degree of ventricular dysfunction. [[K7 s. 726]] For the physiology of coronary flow, see <a href="#/dersler/fizik/08a">Flow: laminar and turbulent flow →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-tedavi"><h2>Components of treatment and drug classes</h2>
<p class="intro">Treatment works at several levels, from risk factors to the coronary lesion; drugs correct the balance between oxygen supply and demand. [[K7 s. 726–727]]</p>
<ol><li>Correct risk factors to slow the progression of disease. [[K7 s. 726]]</li>
<li>Lifestyle changes that reduce stress and improve exercise tolerance. [[K7 s. 726]]</li>
<li>Correct conditions that worsen ischaemia: hypertension, anaemia, hypoxaemia, hyperthyroidism, fever, infection, drug side effects. [[K7 s. 726]]</li>
<li>Adjust the oxygen supply–demand relationship with drugs. [[K7 s. 726]]</li>
<li>Anticoagulation. [[K7 s. 726]]</li>
<li>Correct the coronary lesion by percutaneous coronary intervention (angioplasty with or without a stent, atherectomy) or by coronary artery bypass surgery. [[K7 s. 727]]</li></ol>
${kl03cSekil('ilac','Choose a drug class','Heart rate, contraction, preload (vein), afterload (arteriole) and coronary calibre change in the model; the bars show the direction of supply and demand relative to no drug. [[K7 s. 727–730]]','The arrow counts come from the book’s comparison table (Table 21–6); bar lengths are schematic, and the AV conduction row is not shown.')}
<p>The drugs used most often in stable ischaemic heart disease are nitrates, β-blockers, calcium channel blockers and platelet inhibitors. [[K7 s. 727]] The book compares drugs with circulatory effects in terms of preload, afterload, contractility, SA node automaticity, AV conduction, and coronary and systemic vasodilatation. [[K7 s. 727]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-bbloker"><h2>β-blockers: first choice</h2>
<p class="intro">β-blockers are the first-choice drugs in stable ischaemic heart disease and, unlike the other classes, prolong survival. [[K7 s. 727]]</p>
${kl03cSekil('bhedef','Adjust the heart rate','Blockade is optimal if the resting rate stays in the green band (50–60/min) and the exercise peak stays below the dashed +20/min line. [[K7 s. 727]]','The time course of the curve is schematic; the targets are from the book.')}
<ul><li><b>Proven benefit:</b> improves survival in patients with impaired left ventricular function and after MI, and reduces the likelihood of a new infarct. [[K7 s. 727]] Bisoprolol, carvedilol and extended-release metoprolol improve survival in chronic heart failure. [[K7 s. 727–728]]</li>
<li><b>Differences between agents:</b> receptor selectivity, intrinsic sympathomimetic (partial agonist) activity and membrane stabilisation. [[K7 s. 727]] Membrane stabilisation gives an antiarrhythmic effect. [[K7 s. 727]] Patients with mild to moderate ventricular dysfunction tolerate agents with intrinsic sympathomimetic activity better. [[K7 s. 727]]</li>
<li><b>The price of β2 blockade:</b> in diabetic patients it masks the symptoms of hypoglycaemia, delays metabolic recovery from hypoglycaemia, and impairs handling of a large potassium load. [[K7 s. 728]]</li>
<li><b>Reactive airways:</b> although cardioselective (β1) agents are better tolerated than non-selective ones, they are used with caution because selectivity is dose dependent. [[K7 s. 728]]</li>
<li><b>Perioperative rule:</b> long-term β-blocker therapy is continued; acute withdrawal markedly increases the risk of cardiac morbidity and mortality. [[K7 s. 728]]</li></ul>
<p>The book compares 17 agents (acebutolol, atenolol, betaxolol, esmolol, metoprolol, bisoprolol, oxprenolol, alprenolol, pindolol, penbutolol, carteolol, labetalol, propranolol, timolol, sotalol, nadolol, carvedilol) for β1 selectivity, half-life, sympathomimetic activity, α-blockade and membrane stabilisation; the half-life of esmolol is measured in minutes and that of the others in hours, and sotalol also has its own antiarrhythmic properties. [[K7 s. 728]] For their pharmacology, see <a href="#/dersler/farmakoloji/14b">β-adrenoceptor antagonists →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-kkb"><h2>Calcium channel blockers and anaesthetic interaction</h2>
<p class="intro">Calcium channel blockers are chosen when a β-blocker cannot be used or is not enough. [[K7 s. 729]]</p>
${kl03cSekil('kkb','Choose an agent','Conduction system on the left (delay at the AV node), arteriole lumen in the middle, effects potentiated in anaesthesia on the right. [[K7 s. 729–730]]','Lumen diameters and conduction times are schematic.')}
<p>They lower demand by reducing afterload and raise supply by coronary vasodilatation. [[K7 s. 729]] Because of the strong effect of nifedipine on systemic pressure, long-acting verapamil, diltiazem, amlodipine or felodipine is preferred. [[K7 s. 729]] The book’s comparison table lists verapamil, nifedipine, diltiazem, nicardipine, nimodipine, bepridil, isradipine, felodipine and amlodipine by route, dose, half-life, and use in angina, hypertension, cerebral vasospasm or supraventricular tachycardia (e.g. IV verapamil 5–15 mg, IV diltiazem 0.25–0.35 mg/kg, IV nicardipine 5 mg/h, oral nimodipine 240 mg); unless stated otherwise, the doses in the table are the total daily oral dose divided into three, and bepridil also has antiarrhythmic properties. [[K7 s. 729]]</p>
<div class="note"><b>Caution in anaesthesia.</b> All calcium channel blockers potentiate depolarising and non-depolarising neuromuscular blockers and the circulatory effects of volatile agents. [[K7 s. 730]] <a href="#/dersler/farmakoloji/16b">Calcium channel antagonists →</a></div></section>

<section class="wrap blk ders-sec" id="kl03c-nitrat"><h2>Nitrates, antiplatelets, other treatments and combinations</h2>
<p class="intro">Nitrates lower demand by reducing wall tension and also increase flow through a small widening of the stenosis. [[K7 s. 730]]</p>
${kl03cSekil('nitrat','Increase the radius at the stenosis','Flow increases in proportion to the fourth power of the radius. At the top left, the narrowest part of the stenosis widens. The adjacent image shows blood flowing towards the ischaemic subendocardium. [[K7 s. 730]]','The flow axis is relative; only the fourth-power relation is from the book.')}
<p>Marked venodilatation makes nitrates an excellent choice when congestive heart failure coexists. [[K7 s. 730]] Nitrates are used both to treat acute ischaemia and for prophylaxis of frequent attacks of angina. [[K7 s. 730]]</p>
<ul><li><b>Aspirin:</b> reduces coronary events in CAD and prevents coronary and ischaemic cerebral events in patients at risk. [[K7 s. 730]] After a percutaneous coronary stent, other platelet antagonists are usually added. [[K7 s. 730]] Reviewing anticoagulant and antiplatelet drugs is mandatory, especially if neuraxial anaesthesia is being considered. [[K7 s. 730]] <a href="#/dersler/klinik/22b">Neuraxial block and anticoagulant guidelines →</a></li>
<li><b>ACE inhibitors:</b> prolong survival in congestive heart failure or left ventricular dysfunction. [[K7 s. 730]]</li>
<li><b>Ventricular ectopy:</b> in a patient with significant CAD and left ventricular dysfunction, an electrophysiological study guides the treatment of complex ectopy. [[K7 s. 730]] A patient with inducible sustained VT or VF is a candidate for an implantable cardioverter-defibrillator (ICD). [[K7 s. 730–731]] If ventricular function is good, treating ectopy other than sustained VT does not improve survival and may increase mortality. [[K7 s. 731]]</li>
<li><b>ICD:</b> in advanced cardiomyopathy with an ejection fraction <30%, it improves survival even when no arrhythmia has been shown. [[K7 s. 731]]</li>
<li><b>Combination:</b> moderate to severe angina often needs two or more classes. [[K7 s. 731]] In ventricular dysfunction, the combined negative inotropy of a β-blocker and a calcium channel blocker may not be tolerated; an ACE inhibitor or ARB is better tolerated and appears to improve survival. [[K7 s. 731]] The combined effect of β-blockers and calcium channel blockers on the AV node can precipitate heart block in a susceptible patient. [[K7 s. 731]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03c-risk"><h2>Preoperative risk and guideline recommendations</h2>
<p class="intro">Perioperative outcome depends on the severity of disease, ventricular function and the type of surgery. [[K7 s. 731]] Revascularisation is recommended only when it is indicated independently of the need for surgery. [[K7 s. 731]]</p>
${kl03cSekil('pci','Choose the intervention and the days elapsed','The upper diagram shows the intervention within the vessel. The colour below indicates whether elective non-cardiac surgery should be postponed or can be considered on the selected day. [[K7 s. 733]]')}
<p>The highest risk is in patients with extensive (three-vessel or left main) CAD, recent MI and ventricular dysfunction. [[K7 s. 731]] The importance of a history of MI as a risk factor is covered at the start of the chapter. [[K7 s. 731]] <a href="#/dersler/klinik/03a">Cardiac risk assessment →</a> Chronic stable (mild to moderate) angina, or an old bypass or angioplasty alone, does not markedly increase risk. [[K7 s. 731]]</p>
<p>In some studies continuing β-blocker therapy reduced perioperative mortality and cardiovascular complications, but starting one before surgery in an at-risk patient increased stroke and death. [[K7 s. 731]] Starting β-blocker therapy immediately before surgery in an at-risk patient is therefore no longer recommended. [[K7 s. 731–732]] A statin is continued in patients already taking one. [[K7 s. 732]]</p>
<table class="tablo"><caption>ACC/AHA 2014 perioperative management recommendations [[K7 s. 732–733]]</caption>
<thead><tr><th>Topic</th><th>Recommendation</th></tr></thead><tbody>
<tr><td>Revascularisation</td><td>Recommended if indicated by current guidelines; not recommended solely to reduce perioperative events (no benefit). [[K7 s. 733]]</td></tr>
<tr><td>Timing after PCI</td><td>Non-cardiac surgery is delayed; whether to stop or continue antiplatelet therapy can be decided by team consensus. [[K7 s. 733]]</td></tr>
<tr><td>β-blocker</td><td>Continued in chronic users; postoperative management follows the clinical situation. [[K7 s. 733]] May be started if preoperative testing shows moderate to high risk or there are ≥3 RCRI factors; benefit is uncertain when the only indication is long-term and there are no other RCRI factors. [[K7 s. 733]] If it is to be started, this is done early enough to assess safety and tolerance, preferably >1 day beforehand; it is not started on the day of surgery (harm). [[K7 s. 733]]</td></tr>
<tr><td>Statin</td><td>Continued in users; starting is appropriate in vascular surgery and may be considered in a patient with clinical risk factors undergoing a high-risk procedure. [[K7 s. 733]]</td></tr>
<tr><td>α2-agonist</td><td>Not recommended to prevent cardiac events (no benefit). [[K7 s. 733]]</td></tr></tbody></table>
<div class="note"><b>Atlas note.</b> The book reports the ACC/AHA 2014 recommendations. The current ESC 2022 guideline recommends delaying elective surgery for at least 6 months after elective PCI and ideally 12 months after an acute coronary syndrome.</div><div class="viz"><div class="viz-head"><h3>Balloon and coronary stents</h3></div><div data-viz="kl03c_pci_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-oyku"><h2>History, examination, laboratory tests and ECG</h2>
<p class="intro">The most important symptoms in the history are chest pain, dyspnoea, poor exercise tolerance, syncope or presyncope; symptoms are related to the level of activity, measured by daily tasks. [[K7 s. 734]]</p>
${kl03cSekil('ekg','Choose an ECG finding','For the selected finding, the display shows the ECG trace at a paper speed of 25 mm/s, the measurement and what the finding suggests. [[K7 s. 735]]','Traces are schematic; the QTc threshold is from the book. When the heart rate is 60/min (RR 1 s), QTc equals QT.')}
<ul><li><b>Activity:</b> described by daily tasks such as walking or climbing stairs; a sedentary patient may be relatively asymptomatic despite severe CAD, and a diabetic patient is especially prone to silent ischaemia. [[K7 s. 734]] Easy fatigue or breathlessness suggests impaired ventricular function. [[K7 s. 734]]</li>
<li><b>Old MI or unstable angina:</b> ask when it occurred and whether it was accompanied by arrhythmia, a conduction disorder or heart failure. [[K7 s. 734–735]] Arrhythmia and conduction disorders are more common in patients with a previous infarct and in those with poor ventricular function, and the latter group often has an ICD. [[K7 s. 735]]</li>
<li><b>Examination and laboratory:</b> the assessment is similar to that of a hypertensive patient. [[K7 s. 735]] In a patient with a recent history of unstable angina who requires an emergency procedure, cardiac enzymes are measured; normal levels of troponin, CK-MB and LDH-1 help exclude MI. [[K7 s. 735]] BNP or its prohormone can help identify ventricular dysfunction and screen for perioperative risk. [[K7 s. 735]]</li>
<li><b>Long QT:</b> may be due to ischaemia, drug toxicity (usually class Ia antiarrhythmics, antidepressants, phenothiazines), hypokalaemia or hypomagnesaemia, autonomic dysfunction, mitral valve prolapse or, more rarely, a congenital anomaly. [[K7 s. 735]] Unequal prolongation of repolarisation predisposes to re-entry; a polymorphic tachyarrhythmia with a long QT responds best to pacing or magnesium, and one with a normal QT to conventional antiarrhythmics. [[K7 s. 735]]</li>
<li><b>Chest X-ray:</b> excludes cardiomegaly or pulmonary vascular congestion due to ventricular dysfunction. [[K7 s. 735]]</li></ul>
<div class="note"><b>Atlas note.</b> The book also lists CK-MB and LDH isoenzymes for excluding MI. Today the standard marker of myocardial injury is high-sensitivity troponin.</div>
<p>For the basics of the ECG, see <a href="#/dersler/fizyoloji/58">Electrocardiogram →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-test"><h2>Special tests: which test for whom?</h2>
<p class="intro">Test selection depends on whether the patient can exercise and whether the baseline ECG can be interpreted. [[K7 s. 736–737]]</p>
${kl03cSekil('test','Which test for whom, and what does the test show?','Select a pathway. The corresponding branch of the decision tree is highlighted on the left. The right-hand diagram shows the test finding and its associated values. [[K7 s. 736–738]]','Images are schematic; the numbers are from the book.')}
<ul><li><b>Holter:</b> silent ischaemia is common in CAD; frequent ischaemia on preoperative Holter correlates well with intraoperative and postoperative ischaemia. [[K7 s. 736]]</li>
<li><b>Exercise ECG:</b> its value without imaging is limited if there is a baseline ST abnormality, or if the heart rate cannot exceed 85% of the predicted maximum because of fatigue, dyspnoea or drugs. [[K7 s. 736]] Circumflex disease can be missed on a standard ECG; a normal test does not exclude CAD but makes severe disease unlikely. [[K7 s. 736]] The degree, shape, and onset and recovery time of ST depression matter; ischaemia at low workload markedly increases the risk of perioperative and long-term events. [[K7 s. 736]] Blood pressure change and arrhythmia are also significant; ventricular ectopy provoked by exercise often indicates severe CAD with ventricular dysfunction. [[K7 s. 736]] Because risk seems to relate to the extent of myocardium at risk of ischaemia, the test is often combined with perfusion imaging or echo, but in an outpatient the exercise ECG alone is useful because it shows functional capacity and ischaemia. [[K7 s. 736]]</li>
<li><b>Perfusion scan:</b> done with thallium-201 or technetium-99m; examples are peripheral vascular disease and left bundle branch block. [[K7 s. 737]] In a patient who cannot exercise, dipyridamole or adenosine is given to produce hyperaemia similar to that induced by exercise. [[K7 s. 737]] It best demonstrates two- or three-vessel disease; it locates, measures and distinguishes ischaemia from scar: a defect that fills in during the redistribution phase is ischaemia, not an old infarct. [[K7 s. 737]] MRI, PET and CT are increasingly used to define coronary anatomy and myocardial viability. [[K7 s. 737]]</li>
<li><b>Echocardiography:</b> shows regional and global function at rest, after exercise or with dobutamine; wall motion abnormalities and ejection fraction correlate well with angiography. [[K7 s. 737]] A new or worsening wall motion abnormality after dobutamine indicates significant ischaemia; in a patient with EF <50%, disease is more severe and perioperative morbidity is higher. [[K7 s. 737]] It may be unreliable in left bundle branch block because septal motion can be abnormal without left anterior descending disease. [[K7 s. 737]]</li>
<li><b>Angiography:</b> shows the site and severity of stenosis and vasospasm; in a fixed stenosis, more than 50–75% is generally significant, and severity is described by the number of vessels involved (one, two or three). [[K7 s. 737–738]] Left main stenosis is a major concern because it threatens almost the entire left ventricle. [[K7 s. 738]] Ventriculography, EF and intracardiac pressures also give important information. [[K7 s. 738]]</li></ul>
<div class="card"><h3>Indicators of significant ventricular dysfunction</h3><ul><li>Ejection fraction <50% [[K7 s. 738]]</li><li>Left ventricular end-diastolic pressure >18 mmHg [[K7 s. 738]]</li><li>Cardiac index <2.2 L/min/m² [[K7 s. 738]]</li><li>Marked or multiple wall motion abnormalities [[K7 s. 738]]</li></ul></div><div class="viz"><div class="viz-head"><h3>Monitoring during exercise ECG</h3></div><div data-viz="kl03c_test_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-premed"><h2>Premedication and continuing drugs</h2>
<p class="intro">Premedication should relieve fear, anxiety and pain and reduce sympathetic activation, but must not depress respiration or blood pressure. [[K7 s. 738]]</p>
${kl03cSekil('devam','Choose a drug or situation','Drug effect and ischaemic/sympathetic load are followed from the previous day to after surgery. [[K7 s. 738]]','Curves are schematic.')}
<p>Sympathetic activation upsets the balance of myocardial oxygen supply and demand. [[K7 s. 738]] Excessive premedication is equally harmful because it can cause hypoxaemia, respiratory acidosis or hypotension. [[K7 s. 738]] Preoperative drugs are generally continued up to the time of surgery; abrupt withdrawal of antianginal drugs, especially β-blockers, can trigger a sudden rebound increase in ischaemic episodes. [[K7 s. 738]] In the perioperative period, absorption of transdermal glyceryl trinitrate can be erratic. [[K7 s. 738]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03c-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A patient with chronic stable angina who takes a β-blocker and a statin had a drug-eluting stent placed 4 months ago and is on dual antiplatelet therapy. [[K7 s. 731–733]] Elective non-cardiac surgery is planned. What would you advise about the timing of surgery, medications and additional tests?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I would say that chronic stable angina and previous revascularisation alone do not markedly increase risk, and that the risk is determined by the severity of disease, ventricular function and the type of surgery. [[K7 s. 731]]</li>
<li>I would postpone surgery because 180 days have not passed since the DES and, if DAPT would have to be stopped, elective surgery should not be done within 12 months; the ideal wait is 365 days. [[K7 s. 733]] I would weigh the risk of stopping or continuing antiplatelet therapy by team consensus. [[K7 s. 733]]</li>
<li>I would continue the β-blocker and statin until the morning of surgery; abrupt withdrawal is associated with rebound ischaemia and poor outcomes. [[K7 s. 728]][[K7 s. 732]][[K7 s. 738]] I would not start prophylactic nitrate if the patient is not taking a nitrate and has no ongoing ischaemia. [[K7 s. 738]]</li>
<li>I would ask how symptoms relate to activity, whether the patient has had an MI and whether they have symptoms of ventricular dysfunction. I would review the ECG and check BNP if needed. [[K7 s. 734–735]] I would consider an exercise ECG if the patient can exercise, or pharmacological stress perfusion imaging or dobutamine stress echocardiography if they cannot. [[K7 s. 736–737]]</li>
<li>I would limit premedication to a small intravenous dose of midazolam immediately before the procedure. [[K7 s. 738]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the balance of myocardial oxygen supply and demand and show which pan each drug class acts on; show the waiting times for balloon angioplasty, bare metal stent and drug-eluting stent on a timeline. [[K7 s. 724–733]]</div>
<h3>Follow-up questions</h3><ul><li>Define unstable angina; what can precipitate unstable angina in a previously stable patient?</li><li>How do the responses to volatile agents and muscle relaxants change in a patient taking a calcium channel blocker?</li><li>What would you do if polymorphic VT developed in a patient with a long QTc?</li><li>Which stress test would you choose in a patient with left bundle branch block, and why?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Ischaemia is demand exceeding supply; the most common cause is coronary atherosclerosis. [[K7 s. 724]]</li>
<li>Unstable angina often reflects critical stenosis and plaque rupture and requires evaluation and treatment. [[K7 s. 725]]</li>
<li>β-blockers are the first choice: target resting rate 50–60/min, long-term use is not stopped, and they are not started on the day of surgery. [[K7 s. 727–728]][[K7 s. 733]]</li>
<li>Calcium channel blockers potentiate muscle relaxants and the circulatory effects of volatile agents. [[K7 s. 730]]</li>
<li>Elective surgery is delayed 14 days after balloon angioplasty, 30 days after a bare metal stent and ideally 365 days after a drug-eluting stent. [[K7 s. 733]]</li>
<li>EF <50%, LVEDP >18 mmHg and cardiac index <2.2 L/min/m² indicate significant ventricular dysfunction. [[K7 s. 738]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03b">← Hypertension: pathophysiology and perioperative management</a><a href="#/dersler/klinik/03d">Next: Intraoperative management in ischaemic heart disease, arrhythmias, pacemakers and heart failure →</a></nav></section>`
};
