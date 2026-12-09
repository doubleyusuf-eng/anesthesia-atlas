VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03h-1'] = {
  no: 1, kok: 'Circulation after heart transplantation', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 790–792]]',
  onermeler: [
    { t: 'Coronary autoregulation is lost in the graft.', d: false, n: 'Coronary autoregulation is preserved after transplantation. [[K7 s. 791]]' },
    { t: 'The resting heart rate may be 100–120/min.', d: true, n: 'Loss of vagal influence raises the resting rate. [[K7 s. 790]]' },
    { t: 'Ephedrine is more effective than direct-acting vasopressors.', d: false, n: 'Because the myocardial nerve terminals contain no catecholamine stores, the effect of ephedrine is weaker. [[K7 s. 791]]' },
    { t: 'Myocardial infarction in the graft may be silent.', d: true, n: 'Because of denervation, ischaemia and infarction are almost always silent. [[K7 s. 791]]' },
    { t: 'Right ventricular failure increases the flow of the left ventricular assist device.', d: false, n: 'If left heart filling falls, pump flow may fall. [[K7 s. 792]]' }
  ]
};
VERI.sorular['kl03h-2'] = {
  no: 2, kok: 'Syncope and conduction disorder', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 796–798]]',
  onermeler: [
    { t: 'In sinus node dysfunction the initial ECG may be normal.', d: true, n: 'If the pause or exit block is intermittent, it may not be seen on the initial 12-lead recording. [[K7 s. 796]]' },
    { t: 'In Mobitz I block the PR interval lengthens before the non-conducted P wave.', d: true, n: 'The PR interval lengthens progressively until a P wave is not followed by a QRS complex. [[K7 s. 797]]' },
    { t: 'Mobitz II block is mostly confined to the AV node.', d: false, n: 'The block is almost always in the His bundle or lower. [[K7 s. 797]]' },
    { t: 'Under volatile anaesthesia, AV dissociation may occur without AV block.', d: true, n: 'Slowing of the sinus rhythm or acceleration of the junctional rhythm can lead to this dissociation. [[K7 s. 798]]' },
    { t: 'A prolonged PR interval pinpoints the site of the block on the surface ECG.', d: false, n: 'First-degree block may arise from different levels between the atrium and the distal His–Purkinje system. [[K7 s. 797]]' }
  ]
};
VERI.sorular['kl03h-3'] = {
  no: 3, kok: 'Perioperative pacemaker assessment', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 799–802]]',
  onermeler: [
    { t: 'Seeing a ventricular pacing spike confirms arterial perfusion.', d: false, n: 'After each spike, the QRS complex and the manually palpated arterial pulse must be checked separately. [[K7 s. 801]]' },
    { t: 'With transvenous electrodes the threshold current is usually below 2 mA.', d: true, n: 'The threshold is the lowest electrode current that depolarises the myocardium. [[K7 s. 800]]' },
    { t: 'Hyperkalaemia can cause loss of ventricular capture.', d: true, n: 'Both hyperkalaemia and hypokalaemia can alter the current required for the electrode to depolarise the myocardium. [[K7 s. 801]]' },
    { t: 'Monitor the arterial pulse waveform continuously during electrocautery.', d: true, n: 'Because cautery signals can suppress pacemaker output, it must be confirmed that perfusion continues. [[K7 s. 801]]' },
    { t: 'The response of a permanent pacemaker to a magnet should usually be determined before surgery.', d: true, n: 'In some devices, especially during electrocautery, the effect of the magnet may be unpredictable. [[K7 s. 802]]' }
  ]
};

(() => {
  const nav = [
    ['greft', 'Transplanted heart'], ['destek', 'Ventricular support'], ['vaka', 'Syncope case'],
    ['iletim', 'ECG and block'], ['zaman', 'Surgical decision'], ['elektrot', 'Temporary pacing'],
    ['mod', 'Pacemaker modes'], ['izlem', 'Pacemaker check'], ['ariza', 'Loss of pacing'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
  ];
  // Şekil kurulmadan da bütün dallar ve kaynakları okunabilir.
  const sekil = (id, baslik, dallar) => `<figure class="viz kl03h-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
    <div data-viz="kl03h_${id}">${dallar.map(([ad, metin]) => `<p><b>${ad}</b> <span>${metin}</span></p>`).join('')}</div>
    <figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
  SAYFALAR['dersler/klinik/03h'] = {
    grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03h',
    baslik: 'Anaesthesia in the heart transplant patient and perioperative assessment of syncope',
    lede: 'How does the transplanted heart respond to hypotension? How do a history of syncope and a prolonged PR interval change the anaesthetic plan in a patient presenting with a hip fracture?',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad]) => `<button type="button" data-scroll="kl03h-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl03h-greft"><h2>How does the transplanted heart respond to changes in load?</h2>
<p class="intro">Impulse formation and conduction are normal in the transplanted heart, but total denervation removes direct autonomic influences. [[K7 s. 790]]</p>
${sekil('greft','Change the condition and watch the graft\'s response', [
  ['Rest','With loss of vagal influence the resting rate is relatively high (100–120/min), while cardiac output is usually at the lower end of the normal range. [[K7 s. 790]]'],
  ['Exercise','Because the sympathetic fibres have been severed, cardiac output rises relatively slowly as it depends on an increase in circulating catecholamines. [[K7 s. 790]] Because of increased receptor density, the response to these catecholamines may be normal or even increased. [[K7 s. 790]]'],
  ['Filling','The Starling relationship between end-diastolic volume and cardiac output is preserved, so the graft is considered preload-dependent. [[K7 s. 790–791]]'],
  ['Vasodilatation','The absence of reflex tachycardia when vessels dilate rapidly may make the patient particularly sensitive to this change. [[K7 s. 791]]']
])}
<p>As transplantation becomes more common and recipients live longer, anaesthetists see these patients more often in the operating theatre. [[K7 s. 790]] Early on, mediastinal exploration or re-transplantation may be needed; later, incision and drainage of an infective focus, orthopaedic or other surgery. [[K7 s. 790]]</p>
<h3>Before surgery, assess the graft and the effects of treatment</h3><ul>
<li><b>Graft function and rejection.</b> Arrhythmia in the first 6 months, or reduced exercise tolerance as myocardial performance deteriorates over time, may herald rejection. [[K7 s. 791]] Periodic echocardiography is common in follow-up; the most reliable method is endomyocardial biopsy. [[K7 s. 791]]</li>
<li><b>Coronary circulation.</b> Coronary autoregulation is preserved, but accelerated atherosclerosis is common and limits graft life. [[K7 s. 791]] Because denervation makes ischaemia and infarction almost always silent, periodic assessment including angiography is required. [[K7 s. 791]]</li>
<li><b>Immunosuppression.</b> Ciclosporin, tacrolimus and prednisone may be used. [[K7 s. 791]] Look for nephrotoxicity, bone marrow suppression, hepatotoxicity, opportunistic infections and osteoporosis. [[K7 s. 791]] Hypertension and fluid retention are common and often need a diuretic and an angiotensin-converting enzyme inhibitor. [[K7 s. 791]]</li></ul>
<details><summary>If exercise tolerance falls, which two graft problems come to mind?</summary><p>In a patient who can no longer sustain an effort that was previously possible, progressive decline in myocardial performance may suggest rejection. [[K7 s. 791]] On the other hand, ischaemia caused by accelerated atherosclerosis of the graft coronaries may progress before the patient feels or reports it. [[K7 s. 791]] Thus echocardiography (and biopsy when needed) for rejection and angiographic assessment for coronary disease answer different clinical questions. [[K7 s. 791]]</p></details>
<h3>During anaesthesia</h3><ul>
<li>Almost any technique, including regional anaesthesia, has been used successfully; preload should be kept normal or high. [[K7 s. 791]] <a href="#/dersler/fizyoloji/30">Review the Starling relationship →</a></li>
<li>Because the myocardial nerve terminals contain no catecholamine stores, indirect vasopressors such as ephedrine are less effective than direct-acting agents. [[K7 s. 791]] An infusion of adrenaline or isoprenaline (now rarely available) should be ready if the heart rate needs to be increased. [[K7 s. 791]] Beta blockers must be used only with great care. [[K7 s. 791]]</li>
<li>Electrocardiographic monitoring for ischaemia is needed. [[K7 s. 791]] The ECG usually shows two sets of P waves, one from the donor’s sinus node and the other from the recipient’s sinus node, which remains in place. [[K7 s. 791]] Although the recipient's node may respond to autonomic stimuli, it does not determine graft function. [[K7 s. 791]]</li>
<li>Direct arterial pressure monitoring should be used in major surgery, with strict asepsis when the arterial line is placed. [[K7 s. 791–792]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-destek"><h2>From the right ventricle to the assist pump</h2>
<p class="intro">The right ventricle of a newly transplanted heart may be unable to overcome pulmonary vascular resistance. [[K7 s. 792]] Perioperative right ventricular failure that develops may require inhaled nitric oxide, inotropes and sometimes a right ventricular assist device. [[K7 s. 792]]</p>
${sekil('lvad','Trace the path of blood in the left ventricular assist device',[
  ['Apical inlet','The device takes oxygenated blood from the apex of the left ventricle. [[K7 s. 792–793]]'],
  ['Pump','The left ventricular assist device (LVAD) pumps blood forward with non-pulsatile flow. [[K7 s. 792]]'],
  ['Aortic connection','Blood leaving the pump reaches the aorta and the delivery of blood to the tissues is restored. [[K7 s. 792–793]]']
])}
<p>Because the number of hearts available for transplantation is limited, the use of LVADs is increasing. [[K7 s. 792]] Anticoagulation is needed to prevent pump thrombosis. [[K7 s. 792]]</p>
<p><b>If flow falls, assess filling.</b> The left heart depends on preserved right heart function for the blood it supplies to the pump. [[K7 s. 792]] Hypovolaemia, pulmonary hypertension or right heart failure can reduce left heart filling and therefore device flow. [[K7 s. 792]]</p>
<details><summary>Why can flow fall while the pump is running?</summary><p>This time read the figure backwards from the outlet. The amount of blood that can be sent to the aorta depends on how much blood reaches the apical inlet of the device from the left ventricle. [[K7 s. 792]] If the right heart cannot send enough blood to the pulmonary circulation, left-sided filling may fall, and device flow may fall as a result. [[K7 s. 792]] Hypovolaemia and pulmonary hypertension are likewise different starting points on this route to inadequate filling. [[K7 s. 792]]</p></details>
<p>Patients with an LVAD who present for non-cardiac surgery are usually cared for by cardiac anaesthetists who know how the device works and are experienced in advanced perioperative echocardiography. [[K7 s. 792]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-vaka"><h2>Case · The last moment before the fall</h2>
<div class="kl03h-vaka"><p>A 71-year-old woman presents for open reduction and internal fixation of a left hip fracture. [[K7 s. 793–794]] She had two episodes of light-headedness a few days ago. [[K7 s. 794]] She remembers brushing her teeth standing in the bathroom today, then waking on the floor with hip pain. [[K7 s. 794]]</p><p><b>ECG</b> · Sinus rhythm, PR 220 ms and right bundle branch block. [[K7 s. 794]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Group</th><th>Causes of syncope</th></tr></thead><tbody>
<tr><th>Arrhythmia</th><td>Tachyarrhythmia (usually &gt;180/min), bradyarrhythmia (usually &lt;40/min) [[K7 s. 794]]</td></tr>
<tr><th>Left ventricular ejection</th><td>Aortic stenosis, hypertrophic cardiomyopathy, massive myocardial infarction, atrial myxoma [[K7 s. 794]]</td></tr>
<tr><th>Right ventricular output</th><td>Tetralogy of Fallot, primary pulmonary hypertension, pulmonary embolism, pulmonary valve stenosis [[K7 s. 794–795]]</td></tr>
<tr><th>Both ventricles</th><td>Cardiac tamponade, massive myocardial infarction [[K7 s. 795]]</td></tr>
<tr><th>Exaggerated reflexes</th><td>Vasodepressor reflex (vasovagal syncope), carotid sinus hypersensitivity, neuralgias [[K7 s. 795]]</td></tr>
<tr><th>Postural hypotension</th><td>Hypovolaemia, sympathectomy, autonomic dysfunction [[K7 s. 795]]</td></tr>
<tr><th>Other</th><td>Prolonged Valsalva manoeuvre, cerebrovascular disease, seizures [[K7 s. 795]]</td></tr>
<tr><th>Metabolic</th><td>Hypoxia, marked hypocapnia, hypoglycaemia [[K7 s. 795]]</td></tr></tbody></table></div>
${sekil('senkop','Select where the circulation fails',[
  ['Rhythm','Cardiac syncope usually results from a sudden arrhythmia that abruptly reduces cardiac output and impairs cerebral perfusion. [[K7 s. 794]]'],
  ['Pump','Even when the rhythm is undisturbed, left ventricular ejection, right ventricular output or the function of both ventricles may be impaired. [[K7 s. 794–795]]'],
  ['Reflex and posture','The two main groups of non-cardiac causes are exaggerated reflexes and postural hypotension. [[K7 s. 795]]'],
  ['Other causes','The differential diagnosis also includes the Valsalva manoeuvre, cerebrovascular disease, seizures and metabolic causes. [[K7 s. 795]]']
])}
<p>A history of syncope in older age should raise the possibility of an arrhythmia and underlying structural heart disease. [[K7 s. 794]] An arrhythmia can occur alone, but the two conditions often coexist. [[K7 s. 794]] Light-headedness and presyncope may indicate a milder impairment of cerebral perfusion. [[K7 s. 794]]</p>
<details><summary>Which detail in the case history changes the assessment?</summary>
<p>As well as describing the fracture pain, she reports a gap in her memory between standing in the bathroom and coming round on the floor. [[K7 s. 794]] Together with the two earlier episodes of light-headedness, this history justifies a search for a rhythm disturbance that transiently reduces cardiac output. [[K7 s. 794]] Sinus rhythm on the presenting ECG does not exclude an intermittent bradyarrhythmia. [[K7 s. 795–796]]</p></details>
<h3>Where does the slow rhythm originate?</h3>
<p>Impulse formation in the sinus node may be impaired, or the impulse may be delayed or interrupted at any level from the sinus node to the distal His–Purkinje system. [[K7 s. 795]]</p>
<ul><li><b>Reversible causes.</b> Abnormal vagal tone, electrolyte disturbance, drug toxicity, hypothermia and myocardial ischaemia are sought. [[K7 s. 795]]</li>
<li><b>Permanent disorder.</b> It may be intermittent at first; it reflects either isolated conduction system disease or underlying heart disease, most commonly hypertensive, coronary or valvular disease. [[K7 s. 795]]</li></ul>
<p><b>Sinus arrest and exit block.</b> The first is a pause in impulse generation by the node; the second is intermittent failure of the generated impulse to be conducted to the surrounding tissue. [[K7 s. 796]] The initial 12-lead ECG may be normal. [[K7 s. 796]] Symptoms usually appear when the pause exceeds 3 seconds or the effective ventricular rate falls below 40/min. [[K7 s. 796]]</p>
<ul><li><b>Symptoms.</b> Intermittent dizziness, syncope, confusion, fatigue or dyspnoea may occur. [[K7 s. 796]]</li>
<li><b>Under what conditions does the disease become apparent?</b> Beta blockers, calcium channel blockers, digoxin or quinidine can unmask symptomatic sinus node dysfunction (sick sinus syndrome). [[K7 s. 796]]</li>
<li><b>Tachycardia–bradycardia syndrome.</b> Paroxysmal tachyarrhythmia, usually atrial flutter or fibrillation, is followed by a sinus pause or bradycardia. [[K7 s. 796]] One possible explanation is that the sinus node, suppressed by the tachyarrhythmia, cannot regain its normal automaticity immediately. [[K7 s. 796]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-iletim"><h2>Which QRS follows the P wave?</h2>
<p class="intro">The importance of a conduction disorder is determined by the level of the block, the likelihood of progression to complete block, and whether a focus lower down can provide a stable, adequate escape rhythm (>40/min). [[K7 s. 796]]</p>
${sekil('blok','Follow the same atrial impulses through different blocks', [
  ['First degree','Each P wave represents an atrial impulse that reaches the ventricles but the PR interval exceeds 200 ms. [[K7 s. 796–797]] Because the delay can be anywhere between the atrium and the distal His–Purkinje system, the surface ECG alone does not show its site. [[K7 s. 797]]'],
  ['Mobitz I','In second-degree block some atrial impulses fail to depolarise the ventricle. [[K7 s. 796]] In Mobitz I the PR lengthens progressively until no QRS follows a P wave. [[K7 s. 797]] The block is usually at the AV node, may develop with digitalis toxicity or myocardial ischaemia, and rarely progresses to complete block. [[K7 s. 797]]'],
  ['Mobitz II','Intermittently a P wave is not conducted to the ventricle, but the PR does not lengthen progressively beforehand. [[K7 s. 797]] The QRS is typically wide and the block is almost always in the His bundle or lower. [[K7 s. 797]] Progression to complete block is common, especially after acute anteroseptal infarction. [[K7 s. 797]]'],
  ['Complete block','In third-degree block none of the atrial impulses reaches the ventricle, and the atria and ventricles work independently of each other. [[K7 s. 797]]']
])}
<p class="viz-foot">The ECG strip is above the ladder diagram. A denotes the atrium, AV the conduction interval and V the ventricle. A dashed line ending in a bar represents a non-conducted impulse. [[K7 s. 796–797]] Time intervals are schematic. [[K7 s. 797]]</p>
<h3>Escape rhythm and QRS width</h3>
${sekil('kacis','When conduction is interrupted, what maintains the ventricular rhythm?', [
  ['Block above the His bundle','Even though atrial impulses do not reach the His bundle, an intact His bundle can take over the rhythm of the heart. [[K7 s. 796]] If the impulse can spread from there through normal intraventricular pathways, the QRS on the surface ECG keeps its usual form. [[K7 s. 796]]'],
  ['Block at the level of the His bundle','If the block also involves the His bundle, a more distal focus initiates ventricular depolarisation and the QRS widens. [[K7 s. 797–798]] Assess whether the escape rhythm is fast and stable enough to sustain the circulation. [[K7 s. 796]]'],
  ['Wide QRS as the only finding','The same surface finding has another explanation: with the His bundle intact, the impulse may meet a block in the right or left bundle branch further down. [[K7 s. 798]] Therefore, from a wide QRS alone we cannot say that the escape focus is definitely below the His bundle. [[K7 s. 796–798]]']
])}
<ul><li><b>Escape from the His bundle.</b> The lowest focus that can provide a stable rhythm is usually the His bundle (often 40–60/min). [[K7 s. 796]] If the block is higher up and distal conduction is intact, the His focus can maintain the rhythm with a normal QRS. [[K7 s. 796]] In complete block at the AV node level, the ventricular rate often rises when atropine is given. [[K7 s. 797]]</li>
<li><b>Distal escape.</b> In a block involving the His bundle, the rhythm arising lower down produces a wide QRS, is usually slow (&lt;40/min) and is often unstable. [[K7 s. 796–798]] A wide QRS does not exclude an intact His bundle; it may also arise from a more distal bundle branch block. [[K7 s. 798]]</li></ul>
<h3>Distinguish bundle branch block from fascicular involvement</h3>
<ul><li><b>Right bundle.</b> Delay or block in the right bundle produces an M-shaped or rSR′ QRS in V1; it may be congenital or may point to structural heart disease. [[K7 s. 797]]</li>
<li><b>Left bundle.</b> Block of the main left bundle gives a wide R wave with delayed upstroke in V5 and almost always indicates underlying heart disease. [[K7 s. 797]] Block of the left anterior or left posterior fascicle alone is called hemiblock. [[K7 s. 797]] If the PR interval is normal and there is no acute infarction, isolated right or left bundle branch block rarely progresses to complete block. [[K7 s. 797]]</li>
<li><b>Bifascicular block.</b> Bifascicular block partially or completely affects two of the following pathways: the right bundle branch, the left anterior fascicle and the left posterior fascicle. [[K7 s. 798]] When one fascicle is completely blocked and conduction in another is partly impaired, the bundle branch block may be accompanied by first- or second-degree AV block. [[K7 s. 798]]</li>
<li><b>Trifascicular block.</b> All three pathways are involved; partial block in all three may appear as PR prolongation or alternating right and left bundle branch block. [[K7 s. 798]] Complete interruption in all three pathways produces third-degree AV block. [[K7 s. 798]]</li></ul>
<h3>Is AV dissociation always complete block?</h3>
<p>Under volatile anaesthesia, sinus bradycardia or accelerated AV junctional rhythm can cause dissociation without AV block. [[K7 s. 798]] In the isorhythmic type the rates of the two independent rhythms are close, the P wave often lies just before or after the QRS, and this relationship is usually maintained. [[K7 s. 798]]</p>
<p>In the interference type the junctional rhythm is faster than the sinus rhythm, and each sinus impulse reaches the AV node while the node is still refractory. [[K7 s. 798]] <a href="#/dersler/fizyoloji/58">Basics of the electrocardiogram →</a></p></section>

<section class="wrap blk ders-sec" id="kl03h-zaman"><h2>How long can the hip fracture wait?</h2>
<p class="intro">First-degree AV block and right bundle branch block in the case suggest bifascicular involvement, but an intracardiac electrical recording is needed to pinpoint the site of the conduction delay. [[K7 s. 798]]</p>
${sekil('karar','Select the preparation according to the timing of surgery', [
  ['Urgent repair','The hip fracture must be repaired without delay. [[K7 s. 799]] In this symptomatic patient a temporary transvenous pacing catheter or a transcutaneous pacemaker is indicated before general or regional anaesthesia is started. [[K7 s. 799]]'],
  ['Can wait 24–48 hours','If surgery can be postponed for 24–48 hours, continuous ECG monitoring, echocardiography, serial 12-lead ECGs and cardiac biomarker measurements can be performed. [[K7 s. 799]] The aim is to look for ischaemia or infarction, valvular disease, congestive heart failure and other conditions that could worsen the surgical outcome. [[K7 s. 799]]']
])}
<p>Extensive conduction system disease is likely; episodes of syncope and presyncope suggest the risk of life-threatening third-degree block. [[K7 s. 798]] Symptomatic bifascicular block requires cardiac evaluation. [[K7 s. 799]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-elektrot"><h2>Which electrode for temporary pacing?</h2>
<p class="intro">Documented symptomatic bradyarrhythmia, Mobitz II and third-degree AV block are recommended indications for temporary pacing and generally require ventricular pacing. [[K7 s. 799]]</p>
${sekil('elektrot','Transvenous electrode and transcutaneous pacing pads', [
  ['Pacing wire','For temporary transvenous pacing a wire or balloon-tipped catheter can be used; the wire must be positioned under fluoroscopic guidance. [[K7 s. 799]]'],
  ['Right ventricle','A flow-directed catheter can be placed in the right ventricle under pressure monitoring. [[K7 s. 799]]'],
  ['Electrode tip','In a patient with an intrinsic rhythm, contact with the right ventricular endocardium produces ST-segment elevation on the intracardiac ECG. This confirms placement of either type of electrode. [[K7 s. 799]]'],
  ['Front pad','The adhesive pad on the front is in contact with the chest wall. [[K7 s. 799]]'],
  ['Back pad','The figure shows the second pad on the back; the book mentions only large adhesive pads placed on the chest. [[K7 s. 799]]'],
  ['Position of the heart','The cardiac silhouette shows the position of the ventricles relative to the front pad. [[K7 s. 799]]'],
  ['Leads','The leads carry the impulse from the external generator to the pads. [[K7 s. 799–800]]']
])}
<p>Refractory supraventricular tachyarrhythmia is also a recommended indication for temporary pacing, but it needs atrial electrodes and a programmable atrial generator able to deliver rapid pacing. [[K7 s. 799]]</p>
<ul><li><b>Transvenous.</b> Usually the most reliable route for temporary pacing. [[K7 s. 799]]</li>
<li><b>Transcutaneous.</b> Large pads applied to the chest can pace the ventricle; this route should be used if transvenous pacing cannot be provided immediately. [[K7 s. 799]]</li>
<li><b>Epicardial.</b> The electrodes are generally used during cardiac surgery. [[K7 s. 799]]</li>
<li><b>Transoesophageal.</b> Pacing the left atrium with an oesophageal electrode is simple and relatively non-invasive, but it is useful only in symptomatic sinus bradycardia and for terminating some supraventricular tachyarrhythmias. [[K7 s. 799]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-mod"><h2>What does the pacemaker pace, and what does it sense?</h2>
<p class="intro">The generator connected to the electrodes delivers impulses at the set rate and intensity, and most devices also sense the spontaneous electrical activity of the heart. [[K7 s. 800]]</p>
${sekil('mod','Change the pacing mode', [
  ['Asynchronous','The sensing threshold can be set to give fixed-rate (asynchronous) pacing. [[K7 s. 800]]'],
  ['Demand mode','When sensitivity is increased, the generator usually senses the ventricle\'s own electrical activity and suppresses its next impulse. [[K7 s. 800]]'],
  ['AV sequential','If only the ventricle is paced, the atrial contribution to filling is lost and cardiac output is often reduced. [[K7 s. 800]] In AV conduction system disease, pacing the atrium and ventricle in sequence through separate electrodes preserves atrial contraction. [[K7 s. 800]] The delay between the two impulses determines the PR interval and is usually set at 150–200 ms. [[K7 s. 800]]']
])}
<p>The <b>capture threshold</b> is the lowest current delivered through the electrode that can depolarise the myocardium; with a transvenous electrode it is usually below 2 mA. [[K7 s. 800]]</p>
<h3>Read the book's five-letter code from left to right</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Position</th><th>Meaning</th><th>Letters</th></tr></thead><tbody>
<tr><th>I</th><td>Chamber paced</td><td>O none · A atrium · V ventricle · D both [[K7 s. 800]]</td></tr>
<tr><th>II</th><td>Chamber sensed</td><td>O none · A atrium · V ventricle · D both [[K7 s. 800]]</td></tr>
<tr><th>III</th><td>Response to sensing</td><td>O none · T triggering · I inhibition · D both [[K7 s. 800]]</td></tr>
<tr><th>IV</th><td>Programmability</td><td>O none · P simple · M multiple · C communicating · R rate modulation [[K7 s. 800]]</td></tr>
<tr><th>V</th><td>Antitachyarrhythmia function</td><td>O none · P pacing · S shock · D both [[K7 s. 800]]</td></tr></tbody></table></div>
${sekil('kod','Use the heart diagram to decode VVI and DDD one letter at a time', [
  ['Pacing','VVI paces the ventricle only; DDD can pace both the atrium and the ventricle. [[K7 s. 800]]'],
  ['Sensing','In VVI the chamber sensed is the ventricle; in DDD, activity of both the atrium and the ventricle can be sensed. [[K7 s. 800]]'],
  ['Response','The I in VVI shows that a signal sensed in the ventricle inhibits the next impulse; the D in DDD means triggering or inhibition. [[K7 s. 800]]'],
  ['Programming','The fourth position shows programmability; when VVI and DDD are written, the last two letters are often omitted. [[K7 s. 800]]'],
  ['Antitachyarrhythmia','The fifth position is the antitachyarrhythmia function; here D means not two chambers but both pacing and shock. [[K7 s. 800]]']
])}
<p>The most commonly used modes are VVI and DDD; the last two letters are often omitted. [[K7 s. 800]] VVI paces and senses the ventricle and inhibits pacing when it senses ventricular activity. [[K7 s. 800]] DDD can pace and sense both chambers and can respond to sensing with triggering or inhibition. [[K7 s. 800]] <a href="#/dersler/fizik/21b">Electrical operating principles of the pacemaker →</a></p></section>

<section class="wrap blk ders-sec" id="kl03h-izlem"><h2>From the pacing spike on the ECG to the arterial pulse</h2>
<p class="intro">When assessing the function of a pacemaker in demand mode, first compare the patient's own rate with the set rate of the pacemaker. [[K7 s. 801]]</p>
${sekil('izlem','Select the interpretation according to the finding on the monitor', [
  ['Slow intrinsic rhythm','If the patient\'s rhythm is slower than the set rate, pacing spikes are expected on the ECG. [[K7 s. 801]] The spike rate should equal the setting of the temporary pacemaker or the programmed rate of the permanent pacemaker (generally 72/min in the book); a lower rate may indicate battery depletion. [[K7 s. 801]]'],
  ['Fast intrinsic rhythm','When the heart rate exceeds the set pacing rate and sensing is normal, no pacing spikes are seen. [[K7 s. 801]] In this case ventricular capture cannot be assessed unless the pacemaker rate is increased or the patient\'s rate falls. [[K7 s. 801]]'],
  ['Spike present','Each ventricular pacing spike should be followed by a QRS complex (100% capture) and a palpable arterial pulse. [[K7 s. 801]]']
])}
<p>The underlying escape rhythm can be established by temporarily slowing the rate of the temporary pacemaker. [[K7 s. 801]]</p>
<details><summary>If no pacing spike is seen, can you say that pacing has failed?</summary><p>First compare the spontaneous rhythm with the set rate: a fast spontaneous rhythm can appropriately inhibit the impulses of a generator working in demand mode. [[K7 s. 800–801]] Because the pacemaker is not firing at that time, the QRS complexes seen do not prove that the electrode can capture the ventricle. [[K7 s. 801]] Once the spontaneous rate falls below the set rate, the response can be read from three separate findings: the generator's spike, the ventricular QRS complex and the manually palpated arterial pulse. [[K7 s. 801]]</p></details>
<h3>What disturbs pacing or capture in the operating theatre?</h3>
<ul><li><b>Electrocautery.</b> The generator may mistake the electrical interference for myocardial activity and stop delivering impulses. [[K7 s. 801]] Short applications, low power, placing the return plate as far from the generator as possible and using bipolar cautery can reduce this problem. [[K7 s. 801]]</li>
<li><b>Perfusion.</b> During cautery, the arterial pressure wave, plethysmogram or oximeter pulse signal should be monitored continuously to confirm that circulation continues. [[K7 s. 801]]</li>
<li><b>Threshold change.</b> Hypokalaemia and hyperkalaemia can alter the threshold current and prevent ventricular pacing. [[K7 s. 801]] Myocardial ischaemia, infarction or scar can also raise the threshold and cause loss of capture. [[K7 s. 801]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-ariza"><h2>If the pacemaker fails during surgery</h2>
<p class="intro">When a temporary pacemaker loses function, raise the inspired oxygen concentration to 100% and check that the system can generate impulses and deliver them to the ventricle. [[K7 s. 801–802]]</p>
${sekil('ariza','Steps to regain capture with a temporary pacemaker', [
  ['Generator','Check all connections and the generator battery. [[K7 s. 801]] Most devices have an indicator showing battery level and a light that flashes with each impulse. [[K7 s. 801]]'],
  ['Setting and contact','Switch to asynchronous mode and set the ventricular output to maximum. [[K7 s. 801–802]] The most common cause of loss of capture with a temporary transvenous electrode is the tip moving away from the endocardium; carefully and slowly advancing the catheter or wire while pacing often restores capture. [[K7 s. 802]]'],
  ['Circulatory support','Atropine, isoprenaline or adrenaline may be useful until the problem is resolved. [[K7 s. 802]] If adequate arterial pressure cannot be achieved with adrenergic agonists, cardiopulmonary resuscitation should be given until a new electrode is placed or a new generator is obtained. [[K7 s. 802]] Transcutaneous pacing can also be used. [[K7 s. 802]]']
])}
${sekil('ariza_res','Connections, settings and electrode tip of the temporary pacemaker', [
  ['Connection terminals','Once in place, the electrodes are connected to the pulse generator. [[K7 s. 800]]'],
  ['Rate dial','Sets the number of impulses per minute. [[K7 s. 801]]'],
  ['Output dial','Sets the current (mA) delivered to the ventricle. [[K7 s. 800–802]]'],
  ['Sensitivity dial','Sets the threshold at which the generator senses the electrical activity of the heart. [[K7 s. 800]]'],
  ['Pacing light','Flashes each time the generator delivers an impulse. [[K7 s. 801]]'],
  ['Battery indicator','Shows the charge level of the battery. [[K7 s. 801]]'],
  ['Wire in the superior vena cava','The wire passes through the right atrium and reaches the right ventricle. [[K7 s. 799]]'],
  ['Tip touching the endocardium','Separation of the tip from the endocardium can cause loss of ventricular capture. [[K7 s. 802]]']
])}
<details><summary>The pacing light flashes, but a QRS complex does not follow every spike. Which two causes would you consider?</summary><p>If the temporary transvenous electrode has been displaced, the tip may have lost contact with the endocardium although the generator continues to produce impulses. [[K7 s. 801–802]] Even if the electrode stays in place, a potassium disturbance or myocardial damage may mean that the delivered current is no longer sufficient for depolarisation. [[K7 s. 801]] When capture returns, look for the electrical response on the ECG and the mechanical response in the arterial pulse corresponding to each impulse. [[K7 s. 801]]</p></details>
<p><b>With a permanent pacemaker</b>, if function is disturbed, for example during cautery, the pacemaker should usually be switched to asynchronous mode. [[K7 s. 802]] Some devices detect the fault and switch automatically; with others a magnet must be placed externally over the generator, or preferably a programmer used. [[K7 s. 802]]</p><p>Because the effect of a magnet is unpredictable in some pacemakers, especially during cautery, the response should usually be determined before surgery. [[K7 s. 802]]</p>
<p><b>Choice of anaesthetic.</b> All anaesthetic agents have been used safely in patients with pacemakers; even volatile agents appear not to affect the electrode threshold. [[K7 s. 802]] When a permanent pacemaker is inserted, local anaesthesia is usually accompanied by moderate or deep intravenous sedation. [[K7 s. 802]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03h-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03h-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03h-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl03h-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<p>A 71-year-old patient with a hip fracture does not remember the moment of the fall; the ECG shows PR 220 ms and right bundle branch block. [[K7 s. 794]] Which risk do you address before induction?</p>
<details><summary>Answer outline</summary><ol>
<li>I link the two previous presyncope episodes to the history of the fall, and look for an arrhythmia and accompanying structural heart disease. [[K7 s. 794]]</li>
<li>The ECG suggests bifascicular disease and the episodes suggest a risk of complete block; I cannot pinpoint the site of the delay from the surface ECG. [[K7 s. 798]]</li>
<li>I plan cardiac evaluation and, for urgent repair, provide temporary transvenous or transcutaneous pacing before general or regional anaesthesia. [[K7 s. 799]]</li>
<li>With ventricular pacing I look for a QRS and a manually palpated pulse after each spike, and I monitor the arterial pulse wave continuously during cautery. [[K7 s. 801]]</li></ol></details>
<p><b>Draw/Explain.</b> Draw the P and QRS sequences for Mobitz I and II. How does the PR change before the non-conducted P? If repair of the fracture could wait 24–48 hours, how would you extend the assessment?</p>
<h3>Further questions</h3><ul><li>From which escape focus would you expect a stable rhythm with a narrow QRS?</li><li>If the QRS disappears while the pacing light flashes on a transvenous pacemaker, what do you check?</li><li>How does the heart rate response change when rapid vasodilatation develops with induction in a patient with a transplanted heart?</li></ul></section>
<section class="wrap blk ders-sec" id="kl03h-ozet"><h2>Summary</h2><ul class="ozet">
<li>Denervation abolishes the reflex rise in heart rate, but the graft's response to filling and to circulating catecholamines is preserved. [[K7 s. 790–791]]</li>
<li>LVAD flow depends on adequate left ventricular filling, so right ventricular function matters. [[K7 s. 792]]</li>
<li>The syncope and possible bifascicular block in the case call for temporary pacing before urgent hip repair. [[K7 s. 798–799]]</li>
<li>Match the pacing spike with the QRS and the pulse, and monitor perfusion using the arterial waveform, especially during cautery. [[K7 s. 801]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03h"></div>
<nav class="kl03h-gecis" aria-label="Lesson navigation"><a href="#/dersler/klinik/03g">← Congenital heart disease</a><a href="#/dersler/klinik/04a">Next: Cardiopulmonary bypass: circuit, hypothermia, cardioplegia and physiological effects →</a></nav></section>`
  };
})();
