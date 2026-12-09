VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03d-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Intraoperative ischaemia monitoring in coronary artery disease', kaynak: '[[K7 s. 739–744]]',
  onermeler: [
    {t:'Upsloping ST depression is more specific for ischaemia than downsloping ST depression.', d:false, n:'Downsloping and horizontal ST depression are more specific than upsloping depression. [[K7 s. 741]]'},
    {t:'If only one lead can be monitored, the most sensitive choice is modified V5.', d:true, n:'Modified V5 gives the highest sensitivity in a single lead; ideally at least two leads are monitored together. [[K7 s. 742]]'},
    {t:'Hypotension is the earliest and most common haemodynamic sign of an ischaemic episode.', d:false, n:'The most common findings are hypertension and tachycardia; hypotension is a late and ominous sign of progressive ventricular dysfunction. [[K7 s. 743]]'},
    {t:'A new regional wall motion abnormality shows ischaemia earlier than an ECG change.', d:true, n:'In animal studies in which coronary flow is reduced, wall motion abnormalities develop before ECG changes. [[K7 s. 744]]'},
    {t:'Routine intraoperative TEE is recommended in non-cardiac surgery.', d:false, n:'In the ACC/AHA recommendations, routine intraoperative TEE gives no benefit; TEE is appropriate in haemodynamic instability when expertise is available. [[K7 s. 740]]'}
  ]
};
VERI.sorular['kl03d-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Perioperative supraventricular and ventricular arrhythmias', kaynak: '[[K7 s. 744–749]]',
  onermeler: [
    {t:'In known WPW syndrome, SVT can be treated with procainamide or ibutilide.', d:true, n:'In known WPW these two drugs can be used; amiodarone, adenosine, digoxin and non-dihydropyridine calcium channel blockers fall under class III when used in WPW. [[K7 s. 745]]'},
    {t:'In AF of unknown duration, one week of anticoagulation before cardioversion is sufficient.', d:false, n:'If the duration exceeds 48 hours or is unknown, anticoagulation is recommended for 3 weeks before and 4 weeks after cardioversion. [[K7 s. 746]]'},
    {t:'Non-sustained VT lasts less than 30 seconds and terminates spontaneously.', d:true, n:'Sustained VT lasts longer than 30 seconds. [[K7 s. 748]]'},
    {t:'In pause-dependent torsades de pointes, pacing or an isoprenaline infusion may be useful.', d:true, n:'In torsades that develops with pauses, pacing may be effective, and some patients benefit from an isoprenaline infusion. [[K7 s. 749]]'},
    {t:'If AF develops in a patient with an accessory pathway, verapamil slows conduction through the accessory pathway.', d:false, n:'Digitalis, verapamil and diltiazem slow AV nodal conduction but do not slow conduction through the accessory pathway; haemodynamic collapse may develop. [[K7 s. 746]]'}
  ]
};
VERI.sorular['kl03d-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Patient with an ICD, heart failure and hypertrophic cardiomyopathy', kaynak: '[[K7 s. 749–754]]',
  onermeler: [
    {t:'Placing a magnet over an ICD converts the device to an asynchronous pacemaker.', d:false, n:'A magnet can switch off the antitachycardia function of the ICD but does not convert it to an asynchronous pacemaker. [[K7 s. 750]]'},
    {t:'If monopolar diathermy is used, the grounding pad is placed as close as possible to the ICD.', d:false, n:'The grounding pad is placed away from the ICD; bipolar diathermy and short bursts also reduce the likelihood of problems. [[K7 s. 750]]'},
    {t:'A sudden fall in blood pressure during an electrophysiology procedure suggests pericardial tamponade.', d:true, n:'In this situation tamponade is suspected; urgent drainage may be needed. [[K7 s. 749]]'},
    {t:'In hypertrophic cardiomyopathy, vasodilatation and increased contractility are desired to reduce outflow tract obstruction.', d:false, n:'The aim is to maintain adequate intravascular volume, avoid vasodilatation and reduce contractility with a beta-blocker. [[K7 s. 754]]'},
    {t:'In a heart failure patient taking diuretics, electrolytes should be measured before surgery.', d:true, n:'Diuretics often cause hypokalaemia. [[K7 s. 753]]'}
  ]
};

const KL03D_NAV = [
  ['denge','Supply–demand'], ['izlem','Monitoring and recommendations'], ['ekg','ECG'], ['stent','Stent'], ['tee','Haemodynamics and TEE'],
  ['svt','SVT and WPW'], ['af','AF'], ['vt','Ventricular arrhythmias'], ['crt','ICD and CRT'], ['icd','ICD in theatre'],
  ['ky','Heart failure'], ['diyastol','Diastolic function'], ['hkm','HCM'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function KL03D_SEKIL(id, baslik, cap, foot, ic) {
  return `<div class="viz kl03d-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03d_${id}">${ic || ''}</div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03d'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03d', baslik: 'Intraoperative management in ischaemic heart disease, arrhythmias, pacemakers and heart failure',
  lede: 'In a patient with coronary artery disease, what triggers ischaemia during surgery and where do you see it first? How do arrhythmia, an ICD, heart failure or hypertrophic cardiomyopathy change the plan?',
  html: `<nav class="wrap ders-nav" aria-label="In this lesson">${KL03D_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03d-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03d-denge"><h2>Intraoperative goal: supply–demand balance</h2>
<p class="intro">In ischaemic heart disease the undisputed priority is to keep the myocardial oxygen supply–demand balance favourable. [[K7 s. 739]]</p>
${KL03D_SEKIL('denge', 'Choose a disturbance: which way does the balance tip?', 'Shows whether the selected event disturbs demand, supply or both, and the countermeasure recommended by the book. [[K7 s. 739]]', 'Schematic · The balance shows direction only, with no magnitude scale. [[K7 s. 739]]')}
<p>The operative period is full of factors and events that upset this balance; sympathetic activation plays the main role. [[K7 s. 738–739]] Hypertension and increased contractility raise demand, whereas tachycardia both increases demand and reduces supply. [[K7 s. 739]] Ischaemia is often accompanied by tachycardia, but it can also develop without a marked haemodynamic disturbance. [[K7 s. 739]]</p>
<ul>
<li><b>Heart rate and blood pressure.</b> Autonomically driven increases are controlled with deeper general anaesthesia, adrenergic blockade, vasodilators or a combination of these. [[K7 s. 739]]</li>
<li><b>Supply.</b> Excessive falls in coronary perfusion pressure and arterial oxygen content are avoided. [[K7 s. 739]] In high-grade coronary stenosis a higher diastolic pressure may be preferred. [[K7 s. 739]]</li>
<li><b>LVEDP.</b> Excessive increases, for example from fluid overload, are prevented; an increase raises wall tension (afterload) and may reduce subendocardial perfusion. [[K7 s. 739]] <a href="#/dersler/fizyoloji/30">Starling's law and cardiac dysfunction →</a></li>
<li><b>Haemoglobin.</b> Because transfusion carries its own risks, there is no established transfusion threshold in CAD; even so, most clinicians do not want haemoglobin to fall below 7 g/dL. [[K7 s. 739]] Anaemia can cause tachycardia and upset the balance further. [[K7 s. 739]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-izlem"><h2>Choice of monitoring and ACC/AHA intraoperative recommendations</h2>
<p class="intro">More extensive invasive monitoring is used as the severity of coronary disease and the scale of surgery increase. [[K7 s. 740]]</p>
${KL03D_SEKIL('izlem', 'Choose the patient and procedure: which channel is added to the monitor?', 'Depending on the selected patient risk and scale of surgery, arterial pressure, central venous pressure and TEE channels are added to the monitor. [[K7 s. 740]]', 'Schematic monitor · Waveforms are stylised and contain no numbers; II and V5 are the leads recommended by the book. [[K7 s. 740–742]]')}
${KL03D_SEKIL('izlem_res', 'Monitor and catheter placement on the patient', 'Radial artery line, right IJV catheter, TEE probe, V5 and II ECG electrodes. [[K7 s. 740–742]] [[K7 s. 751]]', '')}
<p>In a patient with severe CAD and major or multiple cardiac risk factors, intra-arterial pressure monitoring is appropriate except for the most minor procedures. [[K7 s. 740]] In long or complex procedures with large fluid shifts or blood loss, central venous and, rarely, pulmonary artery pressure may be monitored. [[K7 s. 740]] The book recommends non-invasive methods of assessing cardiac output and volume. [[K7 s. 740]] TEE and TTE give qualitative and quantitative information on contractility and ventricular size (preload). [[K7 s. 740]]</p>
<table class="tbl"><caption>ACC/AHA (2014): recommendations on anaesthesia and intraoperative management [[K7 s. 739–740]]</caption>
<thead><tr><th>Topic</th><th>Recommendation</th></tr></thead><tbody>
<tr><td>Volatile agent or TIVA</td><td>Either is appropriate in non-cardiac surgery. [[K7 s. 740]]</td></tr>
<tr><td>Perioperative pain</td><td>In abdominal aortic surgery, neuraxial anaesthesia for postoperative analgesia may be effective in reducing MI. In hip fracture, preoperative epidural analgesia may be considered to reduce preoperative cardiac events. [[K7 s. 740]]</td></tr>
<tr><td>Prophylactic glyceryl trinitrate</td><td><b>No benefit:</b> prophylactic intravenous glyceryl trinitrate does not reduce myocardial ischaemia. [[K7 s. 740]]</td></tr>
<tr><td>TEE</td><td>Emergency perioperative TEE is appropriate in haemodynamic instability if expertise is readily available. <b>No benefit:</b> routine intraoperative TEE. [[K7 s. 740]]</td></tr>
<tr><td>Body temperature</td><td>Maintaining normothermia may be appropriate to reduce perioperative cardiac events. [[K7 s. 740]]</td></tr>
<tr><td>Haemodynamic assist device</td><td>May be considered when urgent or emergency non-cardiac surgery is required in acute severe cardiac dysfunction. [[K7 s. 740]]</td></tr>
<tr><td>Pulmonary artery catheter</td><td>May be considered in conditions that markedly affect haemodynamics and cannot be corrected before surgery. <b>No benefit:</b> routine catheterisation. [[K7 s. 740]]</td></tr>
</tbody></table>
<p>In a patient who has not previously taken long-term nitrates and has no evidence of ongoing ischaemia, prophylactic nitrate is of no use; this topic and premedication are covered in the previous lesson. [[K7 s. 738]] <a href="#/dersler/klinik/03c">Ischaemic heart disease: treatment and preoperative preparation →</a></p></section>

<section class="wrap blk ders-sec" id="kl03d-ekg"><h2>Ischaemia on the ECG: waveform and lead</h2>
<p class="intro">The first ECG signs of ischaemia are subtle T-wave changes; as ischaemia becomes more marked, progressive ST depression appears. [[K7 s. 741]]</p>
${KL03D_SEKIL('ekg', 'Choose a waveform', 'Moves from the normal complex to T-wave changes, the three types of ST depression and ST elevation; the significance of each pattern for ischaemia is written out. [[K7 s. 741]]', 'Schematic · The book gives no millimetre values; the waveform shapes are for comparison. [[K7 s. 741]]')}
<p>The T-wave change may be inversion, tenting or both. [[K7 s. 741]] Downsloping and horizontal ST depression are more specific for ischaemia than upsloping depression. [[K7 s. 741]] New ST elevation is rare in non-cardiac surgery; it indicates severe ischaemia, vasospasm or infarction. [[K7 s. 741]] In young people, mild ST elevation in V3–V4 alone may be a normal variant. [[K7 s. 741]] Ischaemia may also present as an unexplained atrial or ventricular arrhythmia or a new conduction abnormality. [[K7 s. 741]]</p>
<div class="cols"><div class="card"><h3>Lead sensitivity</h3><p>Sensitivity increases with the number of leads monitored. The order of decreasing sensitivity is V5, V4, II, V2, V3; ideally at least two leads are monitored at the same time. [[K7 s. 742]]</p></div>
<div class="card"><h3>Usual arrangement</h3><p>II is monitored for inferior wall ischaemia and arrhythmia, V5 for anterior wall ischaemia. If only one lead can be monitored, the most sensitive is modified V5. [[K7 s. 742]] <a href="#/dersler/fizyoloji/58">Electrocardiogram →</a></p></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-stent"><h2>Antiplatelet therapy and timing of surgery in a patient with a coronary stent</h2>
<p class="intro">In a patient with a drug-eluting stent (DES), stopping antiplatelet therapy greatly increases the risk of stent thrombosis and perioperative MI. [[K7 s. 742]]</p>
${KL03D_SEKIL('stent', 'Choose the stent type and the time elapsed since it was placed', 'As the slider advances, the path followed through the algorithm lights up and the recommendation class for elective surgery changes. [[K7 s. 743]]', 'Built from the 2016 ACC/AHA algorithm · Thresholds are 30 days, 3 months and 6 months; the timeline is not to scale. [[K7 s. 742–743]]')}
<p>As the number of patients with DES grows, situations in which antiplatelet therapy must be stopped, as in urgent spinal surgery, become a problem. [[K7 s. 742]] The anaesthetist never stops an antiplatelet or antithrombotic drug on their own for a non-surgical reason, for example to be able to give spinal anaesthesia. [[K7 s. 742]] They first discuss the risks and benefits of stopping with the patient and the cardiologist. [[K7 s. 742]] The 2016 ACC/AHA focused update addresses the approach to taking a patient to surgery after PCI and the type of intervention to choose in a patient in whom surgery is expected later. [[K7 s. 742]]</p>
<ul>
<li><b>BMS, &lt;30 days:</b> class III, harm; surgery is deferred. [[K7 s. 743]]</li>
<li><b>BMS, ≥30 days:</b> class I; surgery is performed. [[K7 s. 743]]</li>
<li><b>DES, &lt;3 months:</b> class III, harm; surgery is deferred. [[K7 s. 743]]</li>
<li><b>DES, 3–6 months:</b> class IIb if DAPT is to be stopped and the risk of further delaying surgery outweighs the risk of stent thrombosis; surgery may be considered. [[K7 s. 743]]</li>
<li><b>DES, ≥6 months:</b> class I even if DAPT is to be stopped; surgery is performed. [[K7 s. 743]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-tee"><h2>Haemodynamic clues and early diagnosis with TEE</h2>
<p class="intro">In an ischaemic episode the most common haemodynamic disturbances are hypertension and tachycardia; almost always they are the cause of the ischaemia, not its result. [[K7 s. 743]]</p>
${KL03D_SEKIL('tee', 'As coronary flow falls, in which order do the findings appear?', 'At each stage, the transgastric short-axis view shows the failure of the ischaemic segment to thicken in systole, alongside the ECG, arterial pressure and PCWP traces. [[K7 s. 743–744]]', 'Schematic · The wall motion abnormality preceding the ECG change is based on animal studies; the traces contain no numbers; the order of the PCWP rise and late hypotension is schematic. [[K7 s. 743–744]]')}
<p>Hypotension is a late and ominous sign of progressive ventricular dysfunction. [[K7 s. 743]] Ischaemia is often, but not always, accompanied by a sudden rise in pulmonary capillary wedge pressure; measuring this pressure is now rare during general anaesthesia. [[K7 s. 743–744]]</p>
<p>TEE shows global and regional dysfunction and valve function. [[K7 s. 744]] A new regional wall motion abnormality is a more sensitive and earlier indicator of ischaemia than the ECG. [[K7 s. 744]]</p>
<div class="card"><h3>Interpretation pitfalls</h3><ul>
<li>New intraoperative abnormalities are associated with postoperative MI in some studies, but not all are ischaemic. [[K7 s. 744]]</li>
<li>Changes in heart rate, conduction, preload and afterload, or drug-altered contractility, can also cause regional and global abnormalities. [[K7 s. 744]]</li>
<li>A reduction in systolic wall thickening may be a more reliable indicator of ischaemia than endocardial wall motion alone. [[K7 s. 744]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-svt"><h2>Arrhythmias and supraventricular tachycardias</h2>
<p class="intro">The anaesthetist must be prepared to treat both chronic and new-onset rhythm disturbances. [[K7 s. 744]]</p>
${KL03D_SEKIL('svt', 'Decision pathway in SVT: choose the branches', 'The ECG strip and the re-entry circuit in the AV node change according to the selected branch; the decision points are collapse, QRS width and WPW. [[K7 s. 744–745]]', 'The decision tree is built from the recommendations in the book. [[K7 s. 744–745]]')}
<p>Electrolyte disturbances, structural heart defects, inflammation, myocardial ischaemia, cardiomyopathies and conduction disorders may contribute to perioperative arrhythmia and heart block. [[K7 s. 744]] SVT can impair haemodynamics through loss of AV synchrony and shortening of diastolic filling time. [[K7 s. 744]] Loss of the P wave and a rapid ventricular response on the ECG are consistent with SVT. [[K7 s. 744]]</p>
<p>Most SVTs arise by a re-entry mechanism. [[K7 s. 744]] When conduction tissues depolarise or repolarise at different rates, a self-sustaining circuit forms in the conduction pathways, in the AV node or in both. [[K7 s. 744]]</p>
<div class="card"><h3>Treatment options</h3><ul>
<li><b>Haemodynamic collapse:</b> synchronised cardioversion. [[K7 s. 744]]</li>
<li><b>Adenosine:</b> slows AV node conduction and can break the re-entry circuit. [[K7 s. 744]]</li>
<li><b>No accessory pathway:</b> beta-blockers and calcium channel blockers. [[K7 s. 744–745]]</li>
<li><b>Known WPW:</b> procainamide or ibutilide. [[K7 s. 745]]</li>
<li><b>Class III (harmful) in WPW:</b> intravenous amiodarone, adenosine, digoxin and non-dihydropyridine calcium channel blockers; in pre-excitation they may dangerously increase the ventricular response. [[K7 s. 745]]</li>
<li><b>SVT with wide QRS:</b> may resemble VT; treated as VT until proven otherwise. [[K7 s. 745]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-af"><h2>Atrial fibrillation</h2>
<p class="intro">AF can complicate the perioperative period; postoperative AF develops in up to 35% of cardiac surgery patients. [[K7 s. 745]]</p>
${KL03D_SEKIL('af', 'How does AF start and persist? Choose a mechanism', 'In atria seen from behind, the focal trigger, multiple wavelet re-entry and rapid ventricular response via an accessory pathway are played separately. [[K7 s. 745–746]]', 'Schematic · The paths of the wavelets change with every cycle. [[K7 s. 745]]')}
<p>AF is most often associated with atrial muscle loss and fibrosis. [[K7 s. 746]] Fibrosis makes depolarisation and repolarisation non-homogeneous and can thereby contribute to re-entry. [[K7 s. 746]] AF often also starts from a focal source in the pulmonary veins. [[K7 s. 746]]</p>
<p>In a patient with an accessory bundle, AF can cause a very rapid ventricular response and haemodynamic collapse. [[K7 s. 746]] Drugs that slow AV nodal conduction, such as digitalis, verapamil and diltiazem, do not slow conduction through the accessory pathway and can lead to collapse. [[K7 s. 746]] The ACC/AHA recommends caution with beta-blockers as well in pre-excitation. [[K7 s. 746]]</p>
<div class="cols"><div class="card"><h3>Presenting for surgery</h3><ul>
<li>In long-standing AF an anticoagulant is recommended to prevent thromboembolic stroke; most patients present taking warfarin, a direct thrombin inhibitor or a factor Xa inhibitor. [[K7 s. 745]]</li>
<li>The oral anticoagulant may be stopped before an invasive procedure. [[K7 s. 745]] In high thromboembolic risk, such as a mechanical heart valve, bridging with heparin is often used. [[K7 s. 745]]</li>
</ul></div>
<div class="card"><h3>If it develops perioperatively</h3><ul>
<li>Rate control is most often achieved with a beta-blocker; chemical cardioversion can be tried with amiodarone or procainamide. [[K7 s. 746]]</li>
<li>If the duration exceeds 48 hours or is unknown, anticoagulation is recommended for 3 weeks before and 4 weeks after electrical or chemical cardioversion. [[K7 s. 746]] TEE can also exclude thrombus in the left atrium and left atrial appendage. [[K7 s. 746]]</li>
<li>In postoperative AF the ventricular rate is controlled with AV node blockers if there is no contraindication. [[K7 s. 746]] In haemodynamic instability, synchronised cardioversion is attempted. [[K7 s. 746]]</li>
<li>Prophylactic amiodarone may be given to a patient at high risk of AF after cardiac surgery. [[K7 s. 746]] Many centres give every coronary surgery patient a beta-blocker or amiodarone. [[K7 s. 746]]</li>
</ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-vt"><h2>Ventricular arrhythmias: classification and treatment</h2>
<p class="intro">Sudden cardiac death is estimated at 1–2 per 1000 people per year; every anaesthetist must therefore be prepared to treat non-sustained and sustained VT and VF. [[K7 s. 748]]</p>
<table class="tbl"><caption>Classification by ECG [[K7 s. 747–748]]</caption>
<thead><tr><th>Rhythm</th><th>ECG criterion</th></tr></thead><tbody>
<tr><td>Non-sustained VT</td><td>VT is at least three consecutive complexes arising from the ventricles at a rate &gt;100/min (cycle length &lt;600 ms). Non-sustained VT lasts at least three beats and terminates spontaneously in less than 30 seconds; it is monomorphic if the QRS has a single form, and polymorphic if the cycle length is 600–180 ms and the QRS form varies. [[K7 s. 747–748]]</td></tr>
<tr><td>Sustained VT</td><td>VT lasting longer than 30 seconds, or needing termination before 30 seconds because of haemodynamic compromise; may be monomorphic or polymorphic. [[K7 s. 747–748]]</td></tr>
<tr><td>Bundle branch re-entrant tachycardia</td><td>VT due to re-entry involving the His–Purkinje system, usually with an LBBB morphology; most often seen in cardiomyopathy. [[K7 s. 747]]</td></tr>
<tr><td>Bidirectional VT</td><td>The frontal QRS axis changes direction from beat to beat; often associated with digitalis toxicity. [[K7 s. 747]]</td></tr>
<tr><td>Torsades de pointes</td><td>VT associated with a long QT or QTc; the QRS peaks appear to twist around the isoelectric line, resembling a sine wave. The typical form starts after short–long–short coupling intervals, and the short-coupled form after normal–short coupling. [[K7 s. 747–748]]</td></tr>
<tr><td>Ventricular flutter</td><td>About 300/min (cycle length 200 ms), regular (variability ≤30 ms), monomorphic in appearance; there is no isoelectric interval between QRS complexes. [[K7 s. 747]]</td></tr>
<tr><td>Ventricular fibrillation</td><td>Usually faster than 300/min (cycle length ≤180 ms), a highly irregular rhythm with markedly variable cycle length, form and amplitude. [[K7 s. 748]]</td></tr>
</tbody></table>
${KL03D_SEKIL('vt', 'Classification by ECG: choose a rhythm', 'The selected rhythm is drawn on ECG paper; the callipers show the cycle length or QT interval, and the scale below shows the rate limits. [[K7 s. 747–749]]', 'Schematic strips · Rate and cycle length limits are from the book\'s table. [[K7 s. 747–748]]')}
<table class="tbl"><caption>Classification by clinical presentation [[K7 s. 747]]</caption>
<thead><tr><th>Situation</th><th>Definition</th></tr></thead><tbody>
<tr><td>Stable · asymptomatic</td><td>There are no symptoms attributable to the arrhythmia. [[K7 s. 747]]</td></tr>
<tr><td>Stable · minimal symptoms (e.g. palpitations)</td><td>Strong or rapid pounding in the chest, throat or neck, uncomfortable awareness of heartbeats, a feeling of skipped beats or pauses. [[K7 s. 747]]</td></tr>
<tr><td>Unstable · presyncope</td><td>Dizziness, light-headedness, feeling about to faint, dimming of vision. [[K7 s. 747]]</td></tr>
<tr><td>Unstable · syncope</td><td>Sudden loss of consciousness with loss of postural tone, unrelated to anaesthesia; recovery is spontaneous, and syncope can also occur while the patient is supine. [[K7 s. 747]]</td></tr>
<tr><td>Sudden cardiac death</td><td>Death from unexpected circulatory arrest due to an arrhythmia, usually within 1 hour of the onset of symptoms. [[K7 s. 747]]</td></tr>
<tr><td>Sudden cardiac arrest</td><td>The same picture, but a medical intervention such as defibrillation reverses the event. [[K7 s. 747]]</td></tr>
</tbody></table>
<p>Classification by underlying condition distinguishes chronic coronary heart disease, heart failure, congenital heart disease, neurological disorders, the structurally normal heart, sudden infant death syndrome and the cardiomyopathies (dilated, hypertrophic, arrhythmogenic right ventricular). [[K7 s. 748]]</p>
<p>Ventricular premature contractions (VPCs) may arise from electrolyte disturbances (hypokalaemia, hypomagnesaemia, hypocalcaemia), acidosis, ischaemia, embolic events, mechanical stimulation by a central catheter, cardiac manipulation and drugs. [[K7 s. 746]] Various cardiomyopathies also cause VPCs; in every arrhythmia the underlying cause is corrected. [[K7 s. 746]]</p>
<p>A patient with ventricular ectopy and episodes of non-sustained VT is routinely investigated before surgery, but the risk of perioperative non-fatal MI or cardiac death may not be increased. [[K7 s. 748]] Supraventricular and ventricular arrhythmias are active cardiac conditions that require evaluation and treatment before elective non-cardiac surgery. [[K7 s. 748]] An electrophysiological study determines whether VT can be treated by catheter ablation. [[K7 s. 748]]</p>
<div class="card"><h3>Perioperative treatment</h3><ul>
<li><b>VT:</b> cardioversion if there is haemodynamic compromise; if not, amiodarone or procainamide is tried. [[K7 s. 748–749]] The cause of the arrhythmia is always sought. [[K7 s. 749]]</li>
<li><b>Beta-blockers:</b> useful in VT, especially when ischaemia is suspected; their use after MI has reduced the incidence of VF after MI. [[K7 s. 749]]</li>
<li><b>Torsades:</b> associated with conditions that prolong the QT. If it develops with pauses, pacing may be effective, and an isoprenaline infusion may be useful in the pause-dependent form. Magnesium sulphate may be useful in long QT syndrome and torsades episodes. [[K7 s. 749]]</li>
<li><b>VF:</b> immediate resuscitation, defibrillation and resuscitation algorithms; after successful defibrillation, amiodarone can stabilise the rhythm. [[K7 s. 748–749]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-crt"><h2>ICD, cardiac resynchronisation and the electrophysiology laboratory</h2>
<p class="intro">An ICD is implanted in selected patients to prevent sudden cardiac death; in heart failure with a wide QRS, resynchronisation improves left ventricular contraction. [[K7 s. 749]]</p>
${KL03D_SEKIL('crt', 'Compare wide QRS with CRT', 'The dyssynchrony between the late-contracting lateral wall and the septum, and the synchronous contraction with biventricular pacing, are played side by side. [[K7 s. 749]]', 'Schematic · The QRS threshold of 120 ms is from the book; the size of the wall motion is schematic. [[K7 s. 749]]')}
<div class="cols"><div class="card"><h3>ICD indications</h3><ul>
<li>Having survived sudden cardiac death. [[K7 s. 749]]</li>
<li>Reduced ventricular function after MI. [[K7 s. 749]]</li>
<li>Left ventricular EF below 35%. [[K7 s. 749]]</li>
<li>Dilated, hypertrophic, arrhythmogenic right ventricular and genetic cardiomyopathies. [[K7 s. 749]]</li>
</ul></div>
<div class="card"><h3>Resynchronisation</h3><p>In HF patients the QRS is often wider than 120 ms; because of the conduction delay the lateral and septal walls do not contract effectively and systole becomes inefficient. [[K7 s. 749]] Most ICDs have a biventricular pacing function that makes contraction more effective; CRT has been shown to improve functional status. [[K7 s. 749]]</p></div></div>
<p class="note plain"><b>Atlas note.</b> The book says that most ICDs have biventricular pacing; in fact, biventricular pacing is found only in CRT-D devices, not in single- or dual-chamber ICDs.</p>
<p>In electrophysiological procedures such as ICD implantation and catheter ablation, the anaesthetic plan is made according to the underlying condition. [[K7 s. 749]] Many patients have both systolic and diastolic HF, and blood pressure depends on sympathetic tone. [[K7 s. 749]] Some patients tolerate ICD implantation under deep sedation rather than general anaesthesia. [[K7 s. 749]]</p>
<p>Catheter electrophysiology studies can be long; because atelectasis and airway obstruction may develop, general anaesthesia is often given in the laboratory. [[K7 s. 749]] If blood pressure falls suddenly during the procedure, pericardial tamponade is considered; urgent drainage may be needed. [[K7 s. 749]] <a href="#/dersler/fizik/21b">Biological potentials: ECG, EMG, EEG and pacemakers →</a></p></section>

<section class="wrap blk ders-sec" id="kl03d-icd"><h2>The patient with an ICD in theatre: three-step management</h2>
<p class="intro">The ASA guideline addresses the management of a patient with an ICD in three steps: before, during and after surgery. [[K7 s. 750]]</p>
<ol>
<li><b>Before surgery.</b> The type of device and whether it is used for its antibradycardia function are determined; its function and history of use are discussed with the cardiologist. [[K7 s. 750]] Most patients carry a card showing the model and manufacturer; calling the manufacturer gives information about device performance and the choice of reprogramming or magnet. [[K7 s. 750]]</li>
<li><b>During surgery.</b> Possible electromagnetic interference is identified and bipolar diathermy is recommended if possible; temporary pacing and defibrillation equipment is made ready and, if needed, pads are applied. [[K7 s. 750]] In a pacemaker-dependent patient, the device can be programmed to asynchronous mode. [[K7 s. 750]] A magnet suspends the antitachycardia function in most ICDs but does not convert it to an asynchronous pacemaker; interrogation of the device is usually necessary. [[K7 s. 750]]</li>
<li><b>If the risk of stray current is high.</b> The defibrillator function is switched off just before surgery and switched on just after; the external defibrillation pads remain attached and connected to the defibrillator. [[K7 s. 751]] During diathermy artefact, pulse oximetry or an arterial pressure waveform is used to confirm continued pacing and perfusion. [[K7 s. 751]]</li>
<li><b>After surgery.</b> The device is interrogated to confirm that the therapy functions have returned; the patient is continuously monitored until the antitachycardia function has returned and been confirmed. [[K7 s. 750]]</li></ol>
${KL03D_SEKIL('icd', 'How does diathermy affect the ICD? Choose the diathermy type and the defibrillator function', 'The path of the diathermy current, the artefact seen by the device and the pulse waveform are played together; if the artefact suppresses pacing, the pulse waveform disappears. [[K7 s. 750–751]]', 'Schematic · The current path, the size of the artefact and the effects according to pad distance are schematic. [[K7 s. 750–751]]')}
${KL03D_SEKIL('icd_res', 'Placement of the ICD, diathermy, grounding pad and external pads', 'The pad is placed away from the ICD; the external defibrillation pads are kept connected. [[K7 s. 749–751]]', '')}
<div class="cols"><div class="card"><h3>How does diathermy confuse the ICD?</h3><ol>
<li>It may interpret the diathermy as VF. [[K7 s. 750]]</li>
<li>It may suppress pacemaker function because of diathermy artefact. [[K7 s. 750]]</li>
<li>The rate-responsive sensor may be activated and increase the pacing rate. [[K7 s. 750]]</li>
<li>It may revert, temporarily or permanently, to a backup or reset mode. [[K7 s. 750]]</li></ol></div>
<div class="card"><h3>What reduces the risk</h3><p>Bipolar diathermy, placing the grounding pad away from the ICD and limiting diathermy to short bursts reduce the likelihood of problems but do not eliminate it. [[K7 s. 750]] <a href="#/dersler/fizik/21a">Capacitance and defibrillators →</a></p></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-ky"><h2>Heart failure: stages and preoperative drugs</h2>
<p class="intro">The number of patients presenting for surgery with systolic or diastolic heart failure is increasing, and every type of HF raises the risk of perioperative morbidity. [[K7 s. 751]] [[K7 s. 753]]</p>
<table class="tbl"><caption>2013 ACCF/AHA heart failure stages [[K7 s. 752]]</caption>
<thead><tr><th>Stage</th><th>Definition, goal and treatment</th></tr></thead><tbody>
<tr><td>Stage A · at risk, no structural disease</td><td>High risk without structural heart disease or HF symptoms: hypertension, atherosclerotic disease, diabetes, obesity, metabolic syndrome; use of cardiotoxins or a family history of cardiomyopathy. The goal is a healthy lifestyle and prevention of vascular and coronary disease and of left ventricular structural abnormality; in the appropriate patient an ACEI or ARB and a statin are given for vascular disease or diabetes. [[K7 s. 752]]</td></tr>
<tr><td>Stage B · structural disease, no symptoms</td><td>Previous MI, remodelling including left ventricular hypertrophy and low EF, or asymptomatic valve disease. The goal is to prevent symptoms and progression of remodelling; where appropriate an ACEI or ARB and a beta-blocker are used, and in selected patients an ICD, revascularisation or valve surgery. The onset of HF symptoms marks the transition to stage C. [[K7 s. 752]]</td></tr>
<tr><td>Stage C · structural disease and symptoms</td><td>Structural disease with current or previous signs and symptoms of HF. In HFpEF the goals are symptom control, quality of life and prevention of hospitalisation and death; comorbidities are identified, diuretics are given for congestion, and guidelines are followed for hypertension, AF, CAD and diabetes. In HFrEF, patient education is added; routine drugs are a diuretic, an ACEI or ARB, a beta-blocker and an aldosterone antagonist. In selected patients hydralazine/isosorbide dinitrate, digitalis, CRT, an ICD, revascularisation or valve surgery are used. [[K7 s. 752]]</td></tr>
<tr><td>Stage D · refractory HF</td><td>Marked symptoms at rest or recurrent hospitalisation despite guideline-directed treatment. The goals are symptom control, quality of life, fewer readmissions and establishing end-of-life goals. Options are advanced care measures, heart transplantation, chronic inotropes, temporary or permanent mechanical circulatory support, experimental surgery or drugs, palliative care and hospice, and deactivation of the ICD. [[K7 s. 752]]</td></tr>
</tbody></table>
${KL03D_SEKIL('evre', 'HF stages: touch a stage', 'For each stage, left ventricular remodelling, symptom level and recommended treatments are shown as a matrix; details of the selected stage are written below. [[K7 s. 751–752]]', '2013 ACCF/AHA staging · Ventricle shapes are schematic. [[K7 s. 751–752]]')}
<p>HF may be due to ischaemia, valve disease, infectious agents or various cardiomyopathies; EF may be preserved or reduced. [[K7 s. 751]] Most patients present with dyspnoea and fatigue, and symptoms worsen over time. [[K7 s. 751]] Echocardiography shows structural defects, remodelling, LVEF and diastolic function. [[K7 s. 751]] BNP, released from the heart, is measured to distinguish HF from other causes of dyspnoea; its elevation is associated with ventricular dysfunction. [[K7 s. 751]]</p>
<p>In left ventricular systolic failure the body activates the sympathetic system and the renin–angiotensin–aldosterone system; salt retention, volume expansion, sympathetic stimulation and vasoconstriction develop. [[K7 s. 752]] The heart dilates to maintain stroke volume despite reduced contractility. [[K7 s. 752]] Over time compensation is exhausted and contributes to dyspnoea, dependent oedema, tachycardia and reduced tissue perfusion. [[K7 s. 752–753]]</p>
<div class="card"><h3>The patient with systolic HF presenting for surgery</h3><ul>
<li>Usually takes a diuretic, a beta-blocker, an ACE inhibitor or ARB and possibly an aldosterone antagonist. [[K7 s. 753]]</li>
<li>Because diuretics often cause hypokalaemia, electrolytes are measured. [[K7 s. 753]]</li>
<li>An ARB or ACE inhibitor may contribute to hypotension in the surgical patient. [[K7 s. 753]]</li>
<li>ACE inhibitors are rarely associated with angioedema requiring emergency airway management. [[K7 s. 753]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-diyastol"><h2>Diastolic dysfunction: relaxation is an active process</h2>
<p class="intro">Myocardial relaxation is not passive but a dynamic process. [[K7 s. 753]]</p>
${KL03D_SEKIL('diyastol', 'Increase diastolic filling: how does LVEDP change?', 'With the same filling volume, pressure rises much more in a poorly relaxing ventricle and is transmitted to the left atrium and lungs. [[K7 s. 753]]', 'Schematic curve · The book gives no axis values; only the shapes of the curves are compared. [[K7 s. 753]]')}
<p>A heart with preserved diastolic function accepts the volume arriving in diastole with only a small increase in LVEDP. [[K7 s. 753]] In diastolic dysfunction the ventricle relaxes poorly and LVEDP rises. [[K7 s. 753]] The high LVEDP is transmitted to the left atrium and pulmonary vessels; signs of congestion appear. [[K7 s. 753]]</p></section>

<section class="wrap blk ders-sec" id="kl03d-hkm"><h2>Hypertrophic cardiomyopathy and systolic anterior motion of the mitral valve</h2>
<p class="intro">In HCM the aim of perioperative management is to minimise left ventricular outflow tract (LVOT) obstruction. [[K7 s. 754]]</p>
${KL03D_SEKIL('hkm', 'Change volume, vascular tone and contractility', 'In the mid-oesophageal long-axis diagram, the approach of the anterior mitral leaflet towards the septum and the narrowing of the outflow tract are shown according to the selections. [[K7 s. 753–754]]', 'Schematic · The septal thickness of 20–30 mm is from the book; the degree of narrowing is schematic. [[K7 s. 753–754]]')}
${KL03D_SEKIL('hkm_res', 'Anatomical section in hypertrophic cardiomyopathy', 'LVOT narrowed by the hypertrophic septum and systolic anterior motion (SAM). [[K7 s. 753–754]]', '')}
<ul>
<li><b>Definition and frequency.</b> HCM is inherited as an autosomal dominant trait and affects 1 in 500 adults; many genetic variants have been found responsible. [[K7 s. 753]]</li>
<li><b>Presentation.</b> Many patients are unaware of their condition; in some the first sign is sudden cardiac death. [[K7 s. 753]] Symptoms are dyspnoea, exercise intolerance, palpitations and chest pain. [[K7 s. 753]]</li>
<li><b>Examination and structure.</b> Clinically it is recognised by the murmur of dynamic LVOT obstruction in late systole; in symptomatic patients the septum is often 20–30 mm thick. [[K7 s. 753]] The septal myocardium is abnormal; diastolic dysfunction can develop even without a marked dynamic gradient. [[K7 s. 753]]</li>
<li><b>SAM.</b> The hypertrophic septum alters flow, and the anterior mitral leaflet is drawn into the outflow tract in systole and abuts the septum; obstruction and a late systolic murmur result. [[K7 s. 753–754]]</li>
<li><b>Anaesthetic goals.</b> Adequate intravascular volume is maintained, vasodilatation is avoided and contractility is reduced with beta-blockers. [[K7 s. 754]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03d-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A patient with severe coronary artery disease who has an ICD is to undergo major abdominal surgery. After induction the heart rate rises and horizontal ST depression appears in V5. How do you interpret the finding and what do you do?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I regard tachycardia and hypertension as the cause of the ischaemia; I deepen anaesthesia, use adrenergic blockade or a vasodilator, and maintain perfusion pressure and oxygen content. [[K7 s. 739]] [[K7 s. 743]]</li>
<li>Horizontal depression is more specific than upsloping; I monitor II and V5 together, and if instability develops and expertise is available I look with emergency TEE for a new wall motion abnormality and loss of systolic thickening. [[K7 s. 740–744]]</li>
<li>If hypotension develops I regard it as a late and ominous sign of progressive ventricular dysfunction. [[K7 s. 743]]</li>
<li>For the ICD, before surgery I have the device interrogated, switch off the antitachycardia function and keep the external pads connected; I use bipolar diathermy, a remote grounding pad and arterial waveform monitoring. [[K7 s. 750–751]]</li>
<li>If VT develops and haemodynamics deteriorate I cardiovert; if they do not, I give amiodarone or procainamide, and add a beta-blocker if ischaemia is suspected; after surgery I have the device interrogated again. [[K7 s. 748–750]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the factors that determine myocardial oxygen supply and demand on a two-pan balance; then describe the steps before, during and after surgery in a patient with an ICD. [[K7 s. 739]] [[K7 s. 750]]</div>
<h3>Additional questions</h3><ul><li>How would you plan elective surgery if the patient had had a DES placed four months ago?</li><li>What do you do before cardioversion in perioperative AF of unknown duration?</li><li>Which drugs do you avoid for SVT in known WPW?</li><li>In which four ways can diathermy disrupt ICD function?</li><li>What are your management goals for reducing outflow tract obstruction in a patient with HCM?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03d-ozet"><h2>Summary</h2><ul class="ozet">
<li>Tachycardia increases demand and reduces supply; increases in rate and pressure are controlled with anaesthetic depth, adrenergic blockade and vasodilators, and haemoglobin is generally kept above 7 g/dL. [[K7 s. 739]]</li>
<li>Downsloping and horizontal ST depression are specific; the most sensitive single lead is modified V5, and on TEE a new wall motion abnormality is seen before the ECG change. [[K7 s. 741–744]]</li>
<li>Antiplatelet drugs are not stopped for a non-surgical reason without consulting the cardiologist; 6 months after a DES (3–6 months class IIb) and 30 days after a BMS are the time thresholds for proceeding with elective surgery. [[K7 s. 742–743]]</li>
<li>In WPW, amiodarone, adenosine, digoxin and non-dihydropyridine calcium channel blockers are avoided; in AF lasting more than 48 hours or of unknown duration, anticoagulation is needed for 3 weeks before and 4 weeks after cardioversion. [[K7 s. 745–746]]</li>
<li>In an ICD, a magnet switches off the antitachycardia function but does not produce asynchronous pacing; the patient is monitored continuously until the device is interrogated after surgery. [[K7 s. 750]]</li>
<li>In HCM, volume is maintained, vasodilatation is avoided and contractility is reduced with a beta-blocker. [[K7 s. 754]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03c">← Ischaemic heart disease: treatment and preoperative preparation</a><a href="#/dersler/klinik/03e">Next: Valvular heart disease: mitral stenosis, mitral regurgitation and mitral valve prolapse →</a></nav></section>`
};
