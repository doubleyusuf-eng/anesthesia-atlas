VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04g-1'] = {
  no:1, kok:'Anaesthesia and imaging in cardiac interventions', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 894–895]]',
  onermeler:[
    {t:'Impella draws blood from the left atrium.',d:false,n:'The inflow of the pump is in the left ventricle and its outflow in the aorta. [[K7 s. 894]]'},
    {t:'Spontaneous ventilation may be requested to monitor the phrenic nerve.',d:true,n:'Phrenic nerve injury is possible during atrial fibrillation ablation, and the proceduralist may request spontaneous ventilation. [[K7 s. 894]]'},
    {t:'General anaesthesia has been shown to be superior to sedation in atrial fibrillation ablation.',d:false,n:'Neither approach has been shown to be superior. [[K7 s. 894]]'},
    {t:'General anaesthesia and TEE are preferred for transapical aortic valve intervention.',d:true,n:'Most centres use sedation and transthoracic echocardiography for TAVR, whereas general anaesthesia and TEE remain the preferred method for the transapical approach. [[K7 s. 894–895]]'},
    {t:'TEE is of limited importance in percutaneous mitral valve repair.',d:false,n:'TEE is the key imaging method in both percutaneous mitral repair and valve replacement. [[K7 s. 895]]'}
  ]
};
VERI.sorular['kl04g-2'] = {
  no:2, kok:'Cerebral perfusion during carotid clamping', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 898–900]]',
  onermeler:[
    {t:'A shunt may be considered if the stump pressure is below 50 mmHg.',d:true,n:'The internal carotid pressure cranial to the clamp provides an estimate of collateral flow from the opposite side. [[K7 s. 899]]'},
    {t:'Marked hypocapnia increases cerebral perfusion.',d:false,n:'Excessive hypocapnia may reduce perfusion, whereas hypercapnia may cause intracerebral steal. [[K7 s. 898]]'},
    {t:'In the awake patient, contralateral grip strength is assessed.',d:true,n:'The minimum examination assesses level of consciousness, speech and contralateral grip strength. [[K7 s. 900]]'},
    {t:'Shunt insertion may cause atheromatous embolism.',d:true,n:'Plaque material may break off and embolise as the shunt is advanced. [[K7 s. 899]]'},
    {t:'EEG alone reliably predicts the need for a shunt.',d:false,n:'The sensitivity and specificity of EEG and somatosensory evoked potentials for this purpose are limited. [[K7 s. 899]]'}
  ]
};
VERI.sorular['kl04g-3'] = {
  no:3, kok:'Preparation, shock and recovery in elective cardioversion', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 901–904]]',
  onermeler:[
    {t:'A synchronised shock is timed to the T wave.',d:false,n:'The shock is delivered during the QRS complex. A shock delivered during the ST segment or T wave may trigger ventricular fibrillation. [[K7 s. 901–902]]'},
    {t:'Immediately before the procedure, an ECG confirms that the arrhythmia persists.',d:true,n:'The pre-procedure ECG documents the target rhythm and the ECG immediately afterwards documents the resulting rhythm. [[K7 s. 902]]'},
    {t:'A physician skilled in securing a patent airway should be present.',d:true,n:'At the site of an elective procedure there should be a physician able to manage the airway, and resuscitation facilities including pacing. [[K7 s. 902]]'},
    {t:'Transient apnoea may occur if more than one shock is needed.',d:true,n:'Transient airway obstruction or apnoea may occur, particularly when more than one shock is needed. [[K7 s. 903]]'},
    {t:'Delayed emergence may suggest cerebral embolism.',d:true,n:'Embolisation of a thrombus from the left heart may delay emergence. [[K7 s. 904]]'}
  ]
};

// Her dal seçilen durumu, ara bulguyu ve klinik sonucu birlikte gösterir.
const KL04G_DALLAR = {
  destek:[
    ['TandemHeart','Left atrium','Transseptal access','Femoral artery','The pump itself is extracorporeal. [[K7 s. 894]] The inflow cannula crosses the septum and drains the left atrium, and the pump returns the blood to the femoral artery. [[K7 s. 894]]'],
    ['Impella','Left ventricle','Pump across the aortic valve','Aorta','Impella takes blood from the left ventricle and delivers it to the aorta through a pump positioned across the aortic valve. [[K7 s. 894]]'],
    ['CentriMag','Left ventricle and femoral vein','External pump','Axillary artery','In the arrangement described in K7, the external pump takes blood from the left ventricle and the femoral vein, and the outflow is in the axillary artery. [[K7 s. 894]]']
  ],
  girisim:[
    ['Aortic valve','Transcatheter aortic valve','Transapical approach','General anaesthesia and TEE','Initially, intubation and TEE were routine in transcatheter aortic valve replacement (TAVR). [[K7 s. 894]] According to K7, most centres use sedation and transthoracic echocardiography except for the transapical procedure. [[K7 s. 895]]'],
    ['Mitral valve','Percutaneous repair or replacement','Monitoring the valve and its surroundings','TEE','TEE is critical for percutaneous mitral repair and replacement. [[K7 s. 895]] For paravalvular leaks remaining after surgical mitral valve replacement, percutaneous closure is one of the preferred treatments. [[K7 s. 895]]'],
    ['Left atrial appendage','Persistent atrial fibrillation','Inability to tolerate anticoagulants','Closure of the appendage with a device','WatchMan, Amulet or Lariat may be used. [[K7 s. 895]] As in edge-to-edge mitral repair, a transseptal puncture is made under TEE and fluoroscopic guidance, and then the device is placed. [[K7 s. 895]]'],
    ['Septal defect','ASD or PFO in an adult','Percutaneous closure','TEE often used for large defects','In adults, atrial septal defect (ASD) and patent foramen ovale (PFO) can be closed percutaneously. [[K7 s. 895]]']
  ],
  emboli:[
    ['Ophthalmic branch','Small embolus','Branches of the ophthalmic artery','Transient monocular blindness','Small emboli to the ophthalmic branches may cause transient monocular visual loss (amaurosis fugax). [[K7 s. 896]]'],
    ['Middle cerebral artery','Larger embolus','Middle cerebral artery territory','Marked deficit in the contralateral face and arm','Large emboli often reach the middle cerebral artery and cause marked motor and sensory loss in the contralateral face and arm. [[K7 s. 896]] If the dominant hemisphere is involved, aphasia also occurs. [[K7 s. 896]]'],
    ['Anterior cerebral artery','Anterior cerebral artery embolism','Contralateral motor and sensory loss','More severe deficit in the leg','In the anterior cerebral artery territory, the motor and sensory loss is more marked in the contralateral leg. [[K7 s. 896]]']
  ],
  darlik:[
    ['TIA','Transient ischaemic attack','Ipsilateral stenosis > 70%','Indication for surgical intervention','Both findings are required here. [[K7 s. 896]] A transient deficit and severe carotid stenosis should both implicate the same carotid territory. [[K7 s. 896]]'],
    ['Minor stroke','Incomplete stroke','Ipsilateral severe stenosis','Indication for surgical intervention','On this branch the criterion is severe ipsilateral stenosis. [[K7 s. 896]] K7 counts severe ipsilateral stenosis in a patient who has had a minor stroke as a separate indication for intervention. [[K7 s. 896]]'],
    ['Symptomatic moderate stenosis','Ipsilateral symptoms','30–70% stenosis','Indication for surgical intervention','In lower-grade stenosis, the side responsible for the symptoms matters. [[K7 s. 896]] K7 notes that the plaque is usually ulcerated in this group. [[K7 s. 896]]'],
    ['Asymptomatic stenosis','No symptoms in the relevant carotid territory','>60% stenosis','Approach in K7: stent','K7 reports that endarterectomy was formerly recommended for this group of patients. [[K7 s. 896]] K7 states that today a stent is recommended for this group. [[K7 s. 896]]']
  ],
  basinc:[
    ['Mild–moderate hypertension','Rise in arterial pressure','The coronary circulation is also considered','Intravenous glyceryl trinitrate','Hypertension is common during surgery and usually requires an intravenous vasodilator. [[K7 s. 898]] For a mild or moderate rise, glyceryl trinitrate is a suitable option because of its beneficial effect on the coronary circulation. [[K7 s. 898]]'],
    ['Marked hypertension','Marked rise in arterial pressure','Stronger vasodilatation','Nicardipine, nitroprusside or clevidipine','Beta blockade eases control of hypertension and prevents reflex tachycardia from the vasodilator, but should be used with caution. [[K7 s. 898]]'],
    ['Hypotension','Fall in arterial pressure','Need for a vasopressor','If using phenylephrine, give it in small increments','Many clinicians prefer phenylephrine and give it in small increments to avoid an excessive rise in pressure. [[K7 s. 898]]'],
    ['Bradycardia or block','Traction on the carotid baroreceptor','Marked or persistent reflex response','Atropine','Some surgeons infiltrate lidocaine around the carotid sinus to prevent the reflex, but the infiltration itself may also trigger bradycardia. [[K7 s. 898]]']
  ],
  klemp:[
    ['Oximeter','Temporary clamp','Hemispheric desaturation on NIRS','Assess perfusion and the need for a shunt','Near-infrared spectroscopy (NIRS) can help to detect desaturation of one hemisphere quickly under general anaesthesia. [[K7 s. 899]]'],
    ['Stump pressure','Internal carotid cranial to the clamp','Stump pressure < 50 mmHg','A temporary shunt may be considered','Assuming the circle of Willis is complete, the stump pressure gives information about the collateral flow from the contralateral side. [[K7 s. 899]]'],
    ['EEG / SSEP','After cross-clamping','Electrophysiological sign of ischaemia','Use of a shunt','Ischaemic changes lasting longer than 10 minutes may be associated with a new postoperative neurological deficit. [[K7 s. 899]]'],
    ['Awake examination','Keep talking to the patient','Consciousness, speech, contralateral hand grip','Assess a new deficit immediately','During the clamp, the neurological examination of the awake patient may be the most reliable assessment of the adequacy of perfusion. [[K7 s. 900]]']
  ],
  enerji:[
    ['Other SVT','Supraventricular tachycardia other than AF','Synchronised with QRS','25–50 J','According to K7, in supraventricular tachycardias other than atrial fibrillation this energy may restore sinus rhythm. [[K7 s. 901]]'],
    ['AF','Atrial fibrillation','Synchronised with QRS','Usually at least 50–100 J','The book states that higher energy is often used in atrial fibrillation. [[K7 s. 902]]'],
    ['Stable VT','Haemodynamically stable VT','Synchronised with QRS','25–50 J','Stable ventricular tachycardia can often be terminated within this energy range. [[K7 s. 902]]'],
    ['Unstable VT','Haemodynamically unstable VT','Synchronised with QRS','200–360 J','K7 gives 200–360 J for unstable ventricular tachycardia. [[K7 s. 902]]'],
    ['VF','Ventricular fibrillation','Synchronisation is not used','200–360 J','The book excludes ventricular fibrillation from the synchronisation rule and reports 200–360 J. [[K7 s. 901–902]]']
  ]
};
const kl04gSekil = (id, baslik, metin, foot) => `<div class="viz kl04g-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
<div data-viz="kl04g_${id}">${(KL04G_DALLAR[id] || []).map(([ad,ilk,ara,son,aciklama])=>`<p><b>${ad}</b> · ${ilk} → ${ara} → ${son}. ${aciklama}</p>`).join('') || metin}</div>
<p class="viz-cap" aria-live="polite">${metin}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
const KL04G_NAV = [['nora','Cardiac catheterisation laboratory'],['yapisal','Ablation and structural interventions'],['karotis','Carotid disease'],['genel','General anaesthesia'],['sant','Clamp and shunt'],['vaka','Cardioversion case'],['sok','Synchronisation and energy'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/04g'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 4 · Lesson 04g',
  baslik:'Cardiac NORA, carotid surgery and cardioversion',
  lede:'How do you tell that the brain is adequately perfused under carotid clamping? Which preparations should be completed before the shock in elective cardioversion?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL04G_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl04g-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl04g-nora"><h2>Revascularisation and temporary support in the cardiac catheterisation laboratory</h2>
<p class="intro">If acute coronary syndrome is accompanied by cardiogenic shock, the culprit lesion may be revascularised first and complete revascularisation left for later. [[K7 s. 894]]</p>
${kl04gSekil('destek','Select the pump and follow the path of the blood','The inflow and return sites depend on the temporary support device. [[K7 s. 894]]','Schematic anterior section of the heart; inflow, pump and outflow sites are drawn according to the descriptions on K7 p. 894, and cannula lengths are not to scale.')}
<p>Advances in interventional cardiology have changed the patient population encountered in non-operating-room anaesthesia (NORA). [[K7 s. 893–894]] Routine surgical revascularisation has decreased, the patients who come to surgery have more severe medical problems, and the number of complex patients treated with non-surgical interventions has increased. [[K7 s. 893–894]]</p>
<p>In both acute and chronic coronary syndromes, complete revascularisation is preferred. [[K7 s. 894]] In a patient in shock, temporary mechanical circulatory support may be needed during the two-stage treatment. [[K7 s. 894]] Options include the intra-aortic balloon pump, extracorporeal membrane oxygenation (ECMO) and the pumps shown in the figure. [[K7 s. 894]] ECMO and Impella can also be used together (ECMELLA). [[K7 s. 894]]</p></section>

<section class="wrap blk ders-sec" id="kl04g-yapisal"><h2>Ventilation in ablation, imaging in structural interventions</h2>
<p class="intro">In atrial fibrillation ablation, monitoring of the phrenic nerve may influence the choice of ventilation, whereas in structural heart interventions the target structure determines the imaging method. [[K7 s. 894–895]]</p>
${kl04gSekil('girisim','Select the target structure: catheter route, device and imaging','Transoesophageal echocardiography (TEE) can guide the procedure during structural heart intervention. [[K7 s. 894–895]]','Schematic section; the TEE probe lies in the oesophagus behind the left atrium. In a septal defect the venous route is schematic. [[K7 s. 895]]')}
<h3>Electrophysiology laboratory</h3>
<p>Atrial fibrillation (AF) is the most common sustained arrhythmia in adults and is associated with increased mortality, stroke, heart failure and dementia. [[K7 s. 894]] K7 reports a growing preference for endocardial ablation over drug therapy. [[K7 s. 894]] Ablation can be performed under sedation or under general anaesthesia with a laryngeal mask or an endotracheal tube, and neither method has been shown to be superior. [[K7 s. 894]]</p>
<ul><li><b>Atrio-oesophageal fistula.</b> The proceduralist may request an oesophageal temperature probe and an oesophageal retraction device placed through an orogastric tube. [[K7 s. 894]]</li>
<li><b>Tamponade.</b> Perforation of the atrial wall may lead to tamponade. [[K7 s. 894]]</li>
<li><b>Phrenic nerve injury.</b> Spontaneous ventilation may be requested so that nerve integrity can be monitored. [[K7 s. 894]]</li></ul>
<p>Interventional TEE is requested in many non-surgical procedures, and K7 lists TAVR as the most common of these. [[K7 s. 894]]</p>
<h3>Heart disease in pregnancy</h3>
<p>K7 names the USA as the country with the highest maternal mortality rate among developed countries and emphasises the major contribution of cardiovascular disease to maternal mortality. [[K7 s. 895]] Among acquired conditions, peripartum cardiomyopathy, pulmonary hypertension and ischaemic heart disease are common. [[K7 s. 895]] The pregnant patient may also present with uncorrected congenital heart disease or the sequelae of previous corrective surgery. [[K7 s. 895]]</p></section>

<section class="wrap blk ders-sec" id="kl04g-karotis"><h2>From carotid plaque to clinical finding</h2>
<p class="intro">The bifurcation of the common carotid, particularly the origin of the internal carotid, is a common site for atherosclerotic plaques that can cause a transient ischaemic attack or stroke. [[K7 s. 896]]</p>
${kl04gSekil('emboli','Select the vessel reached by the embolus','An embolus going to a territory without collateral supply is more likely to cause symptoms. [[K7 s. 896]]','Lateral view of the brain; the ACA territory is on the medial surface and is shown here as a strip along the upper edge. MCA: middle cerebral artery, ACA: anterior cerebral artery.')}
<p>Of strokes, 80% are ischaemic and 20% haemorrhagic. [[K7 s. 895]] Ischaemic stroke is usually caused by embolism, less often by thrombosis, and severe vasospasm after subarachnoid haemorrhage can also cause stroke. [[K7 s. 895]] Platelet-fibrin or plaque material may break off from the plaque, the vessel may narrow, or thrombosis or haemorrhage into the plaque may occlude the lumen completely. [[K7 s. 896]]</p>
<ul><li><b>Duration.</b> In the traditional definition cited by the book, a stroke is a deficit lasting longer than 24 hours, and its pathological correlate is usually a focal cerebral infarct. [[K7 s. 895–896]] In a transient ischaemic attack (TIA) the deficit resolves within 24 hours, and the cause may be low flow in severe stenosis or an embolus from an extracranial vessel or the heart. [[K7 s. 896]]</li>
<li><b>Course and extent.</b> Progressive worsening of signs and symptoms suggests a stroke in evolution. [[K7 s. 896]] In a complete stroke the relevant territory is entirely affected (for example hemiplegia), whereas in an incomplete stroke tissue at risk of ischaemia remains in the same territory (for example hemiparesis). [[K7 s. 896]] A TIA or minor stroke often precedes a major stroke. [[K7 s. 896]]</li></ul>
<h3>For which lesions should intervention be considered?</h3>
<table class="tbl"><thead><tr><th>Patient group</th><th>Stenosis</th><th>Approach in K7</th></tr></thead><tbody>
<tr><td>TIA</td><td>Ipsilateral, severe, &gt; 70%</td><td>Surgical intervention [[K7 s. 896]]</td></tr>
<tr><td>Minor (incomplete) stroke</td><td>Ipsilateral, severe</td><td>Surgical intervention [[K7 s. 896]]</td></tr>
<tr><td>Ipsilateral symptoms</td><td>30–70% (often ulcerated plaque)</td><td>Surgical intervention [[K7 s. 896]]</td></tr>
<tr><td>Asymptomatic</td><td>&gt; 60%</td><td>Formerly endarterectomy, stent in K7 [[K7 s. 896]]</td></tr></tbody></table>
${kl04gSekil('darlik','Adjust the degree of stenosis and select the patient group','K7 defines the indications for surgical intervention by the degree of stenosis together with ipsilateral symptoms. [[K7 s. 896]]','Longitudinal section of the carotid bifurcation and section of the internal carotid are schematic; the ranges are taken from K7 p. 896.')}
<div class="note plain"><b>Atlas note.</b> The book now recommends a stent for asymptomatic stenosis &gt; 60%. Current European (ESVS) and AHA/ASA guidelines recommend endarterectomy first in selected asymptomatic patients; a stent is an option, particularly in patients at high surgical risk.</div>
<h3>Assessing risk in the individual patient</h3>
<p>When assessing the patient, consider the risk of death and the risk of developing a new neurological deficit separately. [[K7 s. 896]] Mortality in open surgery is 1–4%, and deaths are mainly due to cardiac complications, particularly myocardial infarction. [[K7 s. 896]] Perioperative morbidity is 4–10% and mainly neurological, and patients with a preoperative deficit carry the highest risk of a neurological event. [[K7 s. 896]]</p>
<p>In studies, age over 75 years, a symptomatic lesion, uncontrolled hypertension, angina, carotid thrombus and occlusion close to the carotid siphon have been associated with increased surgical risk. [[K7 s. 896]] The book reports that complications have decreased markedly over the previous two decades, but that the choice between cervical plexus block with sedation and general anaesthesia with intubation and neuromonitoring remains controversial. [[K7 s. 896–897]]</p></section>

<section class="wrap blk ders-sec" id="kl04g-genel"><h2>Protecting the brain and heart in carotid endarterectomy</h2>
<p class="intro">Keeping the mean arterial pressure at the patient's usual level or slightly above it, and avoiding tachycardia, are the basis of preserving brain and heart perfusion. [[K7 s. 897]]</p>
${kl04gSekil('basinc','Select the monitor finding, follow the response to treatment','The choice of vasodilator depends on the degree of hypertension. [[K7 s. 898]]','Schematic ECG and intra-arterial pressure trace; amplitudes are not to scale, and the book gives no numerical threshold for these findings.')}
<ul><li><b>Record the baseline.</b> Most endarterectomy patients are elderly, hypertensive and have widespread arteriosclerosis, and many also have diabetes. [[K7 s. 897]] Define existing neurological deficits and bring coexisting diseases under control. [[K7 s. 897]] Most new postoperative deficits appear to be related to surgical technique. [[K7 s. 897]]</li>
<li><b>Cardiac status and glycaemia.</b> Continue the usual cardiac drugs on time until surgery, and control blood pressure and glycaemia. [[K7 s. 897]] Angina should be stable and controlled, and there should be no overt signs of congestive heart failure. [[K7 s. 897]] Uncontrolled hyperglycaemia can worsen ischaemic brain injury and increase morbidity, and the elderly patient may be more sensitive to premedication. [[K7 s. 897]]</li>
<li><b>Monitoring.</b> Intra-arterial pressure is monitored in almost every patient, ECG monitoring includes lead V5 to detect ischaemia, and computerised continuous ST analysis is preferred. [[K7 s. 897]] Significant blood loss or fluid shifts are not usual. [[K7 s. 897]] <a href="#/dersler/fizik/06b">Measurement of arterial pressure</a></li>
<li><b>Induction and maintenance.</b> Propofol and etomidate are often chosen because they reduce the cerebral metabolic rate proportionally more than blood flow. [[K7 s. 897]] The hypertensive response to intubation can be attenuated with small doses of an opioid or a beta blocker. [[K7 s. 897–898]] Despite the theoretical advantage of isoflurane against ischaemia, the authors do not consider the difference between inhalational agents clinically important, and some clinicians choose remifentanil for rapid emergence. [[K7 s. 898]]</li>
<li><b>Before the clamp.</b> Adjust ventilation for normocapnia, because hypercapnia may cause intracerebral steal and excessive hypocapnia may reduce perfusion. [[K7 s. 898]] Because of the adverse effect of hyperglycaemia on ischaemic neurons, glucose-free fluids are used for maintenance. [[K7 s. 898]] Before the carotid is occluded, 5,000–7,500 units of heparin are usually given intravenously, and this is often reversed with protamine before skin closure. [[K7 s. 898]]</li></ul>
<h3>Emergence and airway</h3>
<p>Rapid emergence allows an immediate neurological examination, but one should be prepared to treat tachycardia and hypertension. [[K7 s. 898]] Ipsilateral baroreceptor denervation may contribute to postoperative hypertension, and denervation of the carotid body blunts the ventilatory response to hypoxaemia. [[K7 s. 898]]</p>
<div class="note"><b>Watch the neck after extubation.</b> If an expanding wound haematoma threatens the airway, the first manoeuvre may be to open the wound and evacuate the haematoma. [[K7 s. 898–899]] Transient hoarseness may be related to surgical retraction of the recurrent laryngeal nerve, and deviation of the tongue towards the operated side to retraction of the hypoglossal nerve. [[K7 s. 899]]</div></section>

<section class="wrap blk ders-sec" id="kl04g-sant"><h2>Assessing the need for a shunt during carotid clamping</h2>
<p class="intro">A temporary shunt can prevent inadequate cerebral oxygenation, but during insertion it may dislodge atheroma and cause embolism. [[K7 s. 899]]</p>
${kl04gSekil('klemp','Trace blood flow from the contralateral side during clamping','Some surgeons use a shunt routinely, but the data on the effect of a shunt on outcome are not conclusive. [[K7 s. 899]]','Schematic drawing; stump pressure is measured in the internal carotid cranial to the clamp, assuming the circle of Willis is complete. The only numerical threshold is 50 mmHg. [[K7 s. 899]]')}
<p>Routine shunting may increase the risk of postoperative neurological deficits. [[K7 s. 899]] Multichannel recording and computerised processing may improve the sensitivity of electroencephalography (EEG). [[K7 s. 899]] Even so, neither EEG nor somatosensory evoked potentials (SSEP) predict the need for a shunt or the later development of a deficit with adequate sensitivity and specificity. [[K7 s. 899]]</p>
<p>The question asked in the shunt decision is whether, once the clamp is applied, the blood arriving from the contralateral side is enough for the relevant hemisphere. [[K7 s. 899]] Stump pressure addresses this question through intravascular pressure, and NIRS through oxygenation of the hemisphere. [[K7 s. 899]]</p><p>Regional cerebral blood flow with xenon-133, middle cerebral artery flow velocity with transcranial Doppler, jugular venous oxygen saturation and transconjunctival oxygen tension are also not reliable enough on their own. [[K7 s. 899]]</p>
${kl04gSekil('cea', 'Awake carotid endarterectomy: regional anaesthesia and monitoring', 'Superficial cervical plexus block, operative field in the head and neck and contralateral hand examination during CEA. [[K7 s. 897–900]]')}
<h3>Regional anaesthesia and the awake patient</h3>
<ul><li>A superficial cervical plexus block anaesthetises the C2–C4 nerves so that the patient stays comfortable and awake; a deep block is not required. [[K7 s. 899–900]] Whether or not a deep block is performed, in a considerable proportion of patients the surgeon needs to give local anaesthetic into the carotid sheath. [[K7 s. 900]]</li>
<li>Keeping up a conversation with the patient under minimal sedation makes it possible to notice a change in speech and consciousness during the procedure. [[K7 s. 900]] Together with contralateral hand grip, this examination serves to recognise a new neurological deficit and to assess the need for a shunt on the spot. [[K7 s. 900]]</li>
<li>Some studies suggest that haemodynamics are more stable under regional anaesthesia, but outcomes appear similar with either technique. [[K7 s. 900]] The method requires the cooperation of both the surgeon and the patient. [[K7 s. 900]]</li></ul>
<p><b>Carotid stenting.</b> The patient is usually awake and receives minimal sedation, and the operator also often wants to talk with them during the procedure. [[K7 s. 900]] Reliable intravenous access and invasive arterial pressure monitoring are needed. [[K7 s. 900]] The stent is placed under cerebral arteriographic guidance, and pressure problems both during and after the procedure are similar to those in open endarterectomy. [[K7 s. 900]]</p></section>
<section class="wrap blk ders-sec" id="kl04g-vaka"><h2>Case · Elective cardioversion in the recovery unit</h2>
<div class="card"><b>55-year-old man</b><p>Elective cardioversion is planned for new-onset atrial fibrillation. [[K7 s. 900]] The cardiologist wants to perform the procedure in the post-anaesthesia care unit. [[K7 s. 902]] Are the patient and the setting ready?</p></div>
${kl04gSekil('ped','Locate the two pads in the anteroposterior position','The anterior pad is placed over the ventricular apex and the posterior pad beneath the patient in the left infrascapular region. [[K7 s. 901]]')}
<h3>Will this arrhythmia respond to a shock?</h3>
<p>A direct-current shock depolarises the myocardium simultaneously and, probably, also prolongs the refractory period, so that it can terminate supraventricular or ventricular tachyarrhythmias due to re-entry. [[K7 s. 900–901]] Examples are AF, atrial flutter, atrioventricular nodal re-entry, reciprocating tachycardia due to pre-excitation syndromes, ventricular tachycardia (VT) and ventricular fibrillation (VF). [[K7 s. 901]] It is not effective in increased automaticity (multifocal atrial tachycardia) or triggered activity (digitalis toxicity). [[K7 s. 901]]</p>
<ul><li><b>Elective cardioversion for AF.</b> Symptoms, recent onset and failure to respond to drugs are the listed reasons for cardioversion. [[K7 s. 901]] Recurrence is common if AF has been long-standing, the atrium is enlarged, or there is chronic obstructive pulmonary disease, congestive heart failure or mitral regurgitation. [[K7 s. 901]]</li>
<li><b>Emergency.</b> A tachyarrhythmia accompanied by hypotension, heart failure or angina requires emergency cardioversion. [[K7 s. 901]] Although the cardiologist usually performs the procedure, the anaesthetist may have to perform it urgently in the operating theatre, in intensive care or during resuscitation. [[K7 s. 901]]</li>
<li><b>Thrombus in the left atrium.</b> TEE is often performed shortly before the procedure, because a clot, usually located in the appendage, may embolise with the shock or when sinus rhythm returns. [[K7 s. 901]] If AF has lasted longer than a few hours, the patient is expected to have received anticoagulation before the procedure for a period that reduces the likelihood of thrombus. [[K7 s. 902]]</li></ul>
<h3>Procedure site and patient preparation</h3>
<p>The intensive care unit, emergency department, recovery unit, procedure room or cardiac catheterisation laboratory may be suitable. [[K7 s. 902]] The setting must allow immediate cardiopulmonary resuscitation with full facilities, including pacing. A doctor skilled in airway management must be present. [[K7 s. 902]]</p>
<p>Fasting and assessment of the elective patient are the same as for a patient receiving general anaesthesia in the operating theatre. [[K7 s. 902]] Confirm with an ECG immediately beforehand that the arrhythmia persists, and use a second ECG immediately afterwards to document whether sinus rhythm has been restored. [[K7 s. 902]] Review laboratory values and correct electrolyte or acid–base disturbances in particular, otherwise the cause that triggered the tachycardia may act again after the procedure. [[K7 s. 902]] In AF, an antiarrhythmic is often started 1–2 days before the procedure to help maintain sinus rhythm. [[K7 s. 902]]</p>
${kl04gSekil('kardiyoversiyon', 'Elective cardioversion unit and preparation', 'Defibrillator, anterolateral pads, minimum monitoring and complete airway/resuscitation preparation. [[K7 s. 901–903]]')}
<div class="kl04g-kartlar"><div class="card"><h3>Monitor and circulation</h3><ul>
<li>Minimum monitoring includes ECG, blood pressure and pulse oximetry. [[K7 s. 903]] A precordial stethoscope helps to assess breath sounds before and after the procedure. [[K7 s. 903]]</li>
<li>Reliable intravenous access is in place, and a direct-current defibrillator capable of delivering synchronised or unsynchronised shocks up to 400 J and transcutaneous pacing is available. [[K7 s. 903]]</li></ul></div>
<div class="card"><h3>Airway, drugs and rescue</h3><ul>
<li>A working bag-valve-mask able to deliver 100% oxygen, wall oxygen or a full cylinder, and working suction are required. [[K7 s. 903]]</li>
<li>The set includes oral and nasal airways, a suitable laryngoscope and endotracheal tubes. [[K7 s. 903]]</li>
<li>The anaesthetic drug kit should contain at least one sedative-hypnotic and suxamethonium, and the resuscitation trolley all necessary drugs and equipment. [[K7 s. 903]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl04g-sok"><h2>Timing the shock and monitoring recovery</h2>
<p class="intro">The energies given by K7 according to rhythm are below, and the aim is to use the lowest effective energy, which limits myocardial damage. [[K7 s. 901–902]]</p>
<table class="tbl"><thead><tr><th>Rhythm</th><th>Synchronisation</th><th>Energy</th></tr></thead><tbody>
<tr><td>SVT other than AF</td><td>With QRS</td><td>25–50 J [[K7 s. 901]]</td></tr>
<tr><td>AF</td><td>With QRS</td><td>At least 50–100 J, often higher [[K7 s. 902]]</td></tr>
<tr><td>Stable VT</td><td>With QRS</td><td>25–50 J [[K7 s. 902]]</td></tr>
<tr><td>Unstable VT</td><td>With QRS</td><td>200–360 J [[K7 s. 902]]</td></tr>
<tr><td>VF</td><td>None</td><td>200–360 J [[K7 s. 902]]</td></tr></tbody></table>
${kl04gSekil('enerji','Select the rhythm · read the synchronisation and energy','If the first shock is ineffective, higher energy is needed regardless of rhythm. [[K7 s. 902]]','Schematic ECG strips; the scale is drawn according to the 400 J upper limit of the defibrillator. [[K7 s. 903]]')}
<ol><li><b>Preoxygenation and hypnosis.</b> Premedication is not needed, and 1–2 minutes of light general anaesthesia is sufficient. [[K7 s. 903]] Short-acting propofol or methohexital is usually chosen. [[K7 s. 903]] Etomidate can also be used but may cause the patient to vocalise (phonation). [[K7 s. 903]] After 3–5 minutes of preoxygenation with 60–100% oxygen, give the sedative-hypnotic in small increments every 30–60 seconds while continuing to talk with the patient. [[K7 s. 903]]</li>
<li><b>Ready for the shock.</b> Continuous verbal contact may be the best way to assess the adequacy of the dose for amnesia, usually provided by propofol. [[K7 s. 903]] The shock is given when the verbal response stops, and some clinicians take loss of the eyelid reflex as the end point. [[K7 s. 903]]</li>
<li><b>Electrode and contact.</b> After deep sedation or light general anaesthesia, self-adhesive pads or paddles of 8–13 cm can be used. [[K7 s. 901]] A large paddle helps to reduce shock-related myocardial necrosis by spreading the current over a wide area. [[K7 s. 901]] In the anterolateral position, one electrode is placed on the right beside the sternum in the second intercostal space and the other on the left at the midclavicular line in the fifth intercostal space. [[K7 s. 901]] In the anteroposterior option, the anterior pad lies over the apex in the fifth intercostal space and the posterior pad beneath the left scapula. [[K7 s. 901]]</li>
<li><b>Timing and safety.</b> If the first shock does not terminate the arrhythmia, a higher energy is needed for the next shock. [[K7 s. 902]] Synchronisation times the shock to the QRS complex, and a shock falling on the ST segment or T wave may start a more serious arrhythmia, including VF. [[K7 s. 901–902]] During the shock all personnel must stand clear of both the patient and the bed. [[K7 s. 902]] <a href="#/dersler/fizik/21a">Principle of operation of the defibrillator</a></li></ol>
${kl04gSekil('zaman','What happens if the shock falls on the ST segment or T wave instead of the QRS complex?','The timing is shown on a schematic ECG; amplitudes and durations are not to scale. [[K7 s. 901–902]]')}
<h3>What to look for after the shock</h3>
<ul><li>The shock usually wakes the patient, but transient airway obstruction or apnoea may occur, particularly if several shocks are needed. [[K7 s. 903]]</li>
<li>Transient myocardial depression, post-shock arrhythmias and arterial embolism are possible. [[K7 s. 904]] The arrhythmias are mostly related to inadequate synchronisation and resolve spontaneously, but even a correctly timed shock may occasionally start VF. [[K7 s. 904]] Even if ST elevation develops, the serum creatine phosphokinase MB fraction is usually normal. [[K7 s. 904]]</li>
<li>Consciousness usually returns quickly, and the usual recovery monitoring after general anaesthesia is applied. [[K7 s. 904]] Watch in particular for recurrence of the arrhythmia and for signs of cerebral embolism, because embolisation of a thrombus in the left heart may cause delayed emergence. [[K7 s. 904]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04g-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04g-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl04g-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>Elective cardioversion is planned for a 55-year-old man with newly diagnosed AF. [[K7 s. 900]] Under what conditions would you accept this procedure in the recovery unit? [[K7 s. 902]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>First I confirm the indication and a current ECG, and assess fasting, anticoagulation, the possibility of left atrial thrombus, and electrolyte and acid–base status. [[K7 s. 901–902]]</li>
<li>I confirm the presence of a physician able to manage the airway, oxygen, bag-valve-mask, suction, intravenous access, drugs, and resuscitation equipment including defibrillation and pacing. [[K7 s. 902–903]]</li>
<li>With ECG, pressure and oximetry monitoring, I preoxygenate and titrate the hypnotic until the verbal response stops. [[K7 s. 903]]</li>
<li>For AF I choose a shock synchronised with the QRS and tell the staff to stand clear of the patient and the bed. [[K7 s. 901–902]] I confirm the new rhythm and, in recovery, monitor the airway and watch for recurrent arrhythmia and signs of cerebral embolism. [[K7 s. 902–904]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the chest and back side by side and mark the pads over the apex and in the left infrascapular region. [[K7 s. 901]] On one ECG cycle, show the QRS and the ST–T period in which the shock is hazardous. [[K7 s. 901–902]]</div>
<div class="note plain"><b>Further questions.</b> In whom is recurrence after cardioversion more likely? [[K7 s. 901]] How does the choice of energy change if the first shock is ineffective? [[K7 s. 902]] If the patient wakes late, which embolic complication would you look for? [[K7 s. 904]]</div></section>
<section class="wrap blk ders-sec" id="kl04g-ozet"><h2>Summary</h2><ul class="ozet">
<li>In cardiogenic shock the culprit lesion may be revascularised first, and temporary mechanical support may be needed until complete revascularisation. [[K7 s. 894]]</li>
<li>In carotid surgery, protect heart and brain perfusion together, and during carotid clamping assess consciousness, speech and contralateral hand strength in the awake patient. [[K7 s. 897–900]]</li>
<li>In cardioversion, confirm the rhythm with an ECG before and after, and monitor in recovery for recurrence and cerebral embolism. [[K7 s. 902–904]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04g"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/04f">← Aortic surgery: aneurysm, dissection and organ protection</a><a href="#/dersler/klinik/05a">Next: Pulmonary risk factors and asthma →</a></nav></section>`
};
