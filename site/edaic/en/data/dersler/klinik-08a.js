VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08a-1'] = {
  no: 1, kok: 'Intracranial pressure and oedema', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1108–1110]]',
  onermeler: [
    {t:'In vasogenic oedema, the fundamental cause of water accumulation is the cell\'s inability to expel sodium.',d:false,n:'This mechanism explains cytotoxic oedema. [[K7 s. 1109]]'},
    {t:'Obstructive hydrocephalus can cause interstitial oedema.',d:true,n:'CSF can pass from the ventricle into the brain interstitium. [[K7 s. 1109]]'},
    {t:'Early effects of mannitol include an increase in intravascular volume.',d:true,n:'The transient volume increase can trigger pulmonary oedema in a patient with limited cardiac or renal reserve. [[K7 s. 1110]]'},
    {t:'Traumatic vasogenic oedema typically responds to dexamethasone.',d:false,n:'The steroid response is seen especially in tumour oedema and is not typical in traumatic oedema. [[K7 s. 1109]]'},
    {t:'In the Cushing response, reflex tachycardia develops as arterial pressure rises.',d:false,n:'The reflex response accompanying a sudden pressure wave is slowing of the heart rate. [[K7 s. 1108–1109]]'}
  ]
};
VERI.sorular['kl08a-2'] = {
  no: 2, kok: 'Monitoring and recovery in craniotomy', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1112–1116]]',
  onermeler: [
    {t:'The same zero level is chosen for the arterial and intracranial pressure transducers.',d:true,n:'The authors use the level of the external auditory meatus to assess cerebral perfusion. [[K7 s. 1112–1113]]'},
    {t:'In hemiparesis, the paretic side is preferred for neuromuscular monitoring.',d:false,n:'Because the twitch response on the paretic side may resist the block, the intact side is monitored. [[K7 s. 1112]]'},
    {t:'A ventriculostomy allows both pressure measurement and CSF drainage.',d:true,n:'Removing fluid through the measurement catheter can lower the pressure. [[K7 s. 1112–1113]]'},
    {t:'Bucking on the tube while the Mayfield pins are in place can cause neck injury.',d:true,n:'Patient movement while the head is fixed carries a risk of cranial and cervical injury. [[K7 s. 1115]]'},
    {t:'Electromyographic monitoring of the facial nerve requires complete neuromuscular block.',d:false,n:'The block must be partial so that the muscle response can be recorded. [[K7 s. 1116]]'}
  ]
};
VERI.sorular['kl08a-3'] = {
  no: 3, kok: 'Recognising venous air embolism', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1118–1120]]',
  onermeler: [
    {t:'Detecting hypoxaemia before sudden hypotension is required for the diagnosis.',d:false,n:'Haemodynamic deterioration can develop before a fall in oxygen saturation. [[K7 s. 1119]]'},
    {t:'As pulmonary dead space increases, end-tidal carbon dioxide pressure may fall.',d:true,n:'Alveoli with reduced perfusion continue to be ventilated. [[K7 s. 1118–1120]]'},
    {t:'Transoesophageal echocardiography can show the passage of air between the atria.',d:true,n:'Passage of bubbles through a patent foramen ovale and cardiac function can be monitored. [[K7 s. 1120]]'},
    {t:'The mill-wheel murmur is a late finding.',d:true,n:'The Doppler signal and changes in expired gases can lead to the diagnosis before this murmur. [[K7 s. 1120]]'},
    {t:'In a patient with a right-to-left shunt, reversal of the normal transatrial pressure difference facilitates paradoxical embolism.',d:true,n:'A right atrial pressure exceeding left atrial pressure favours right-to-left passage. [[K7 s. 1119]]'}
  ]
};

const KL08A_NAV = [
  ['basinc','Pressure and oedema'],['tedavi','Management of raised ICP'],['kitle','Assessing the mass'],['induksiyon','Induction'],
  ['idame','Maintenance and emergence'],['arka','Posterior fossa'],['hava','Venous air'],['kateter','Catheter and diagnosis'],
  ['mudahale','Response to embolism'],['stereo','Stereotaxy'],['p1','Part I'],['p2','Part II'],['ozet','Summary']
];
// Şema açıklamaları, etkileşim kurulmadan önce de okunabilir.
const KL08A_SEMALAR = {
  basinc: [
    ['Pressure','ICP above 30 mmHg','Reduced blood flow','When intracranial pressure exceeds 30 mmHg, cerebral blood flow falls progressively and tissue ischaemia develops. [[K7 s. 1108]]'],
    ['Tissue response','Ischaemic tissue','Water accumulation in the cell','When the ischaemic cell loses its ability to pump out sodium, water accumulates in the cell and the volume of the swollen tissue increases. [[K7 s. 1109]]'],
    ['Feedback','Increasing oedema','ICP rises again','Increasing oedema raises intracranial pressure further, further reducing blood flow and worsening ischaemia. [[K7 s. 1108]]'],
    ['Outcome','Persistent ischaemia and acidosis','Vasomotor paralysis','The autoregulatory response of the early phase is lost as severe ischaemia and acidosis persist, and the vascular bed loses its ability to regulate flow. [[K7 s. 1109]]']
  ],
  tedavi: [
    ['Tumour oedema','Barrier damage','Dexamethasone','In tumour oedema, in which plasma-like fluid passes into the tissue, steroids may be useful; the rise in blood glucose is monitored during treatment. [[K7 s. 1109]]'],
    ['Herniation imminent','PaCO₂ 30–33 mmHg','Cerebral blood volume ↓','While other treatments are being prepared, increasing ventilation can lower the pressure rapidly, but cerebral vasoconstriction may reduce blood flow. [[K7 s. 1109–1110]]'],
    ['Osmotic therapy','Mannitol','Water leaving normal tissue','The main source of the water responsible for the rapid fall in pressure is normal brain tissue; an early increase in intravascular volume can be expected. [[K7 s. 1109–1110]]'],
    ['CSF obstruction','Compression of the fourth ventricle','Ventriculostomy','If a posterior fossa mass obstructs CSF flow, draining CSF under local anaesthesia before induction of general anaesthesia can lower the pressure. [[K7 s. 1116]]']
  ],
  kitle: [
    ['Hemisphere','Supratentorial mass','Seizure · hemiplegia · aphasia','Presentation with a seizure, unilateral motor loss or aphasia suggests that the mass may lie above the tentorium. [[K7 s. 1111]]'],
    ['Cerebellum','Loss of cerebellar function','Ataxia · nystagmus · dysarthria','Ataxia caused by an infratentorial mass may be accompanied by nystagmus or impaired articulation of speech. [[K7 s. 1111]]'],
    ['Brainstem','Brainstem compression','Cranial nerve palsy','Cranial nerve palsy accompanied by changes in consciousness or breathing pattern suggests that a posterior fossa mass is compressing the brainstem. [[K7 s. 1111]]']
  ],
  induksiyon: [
    ['Hypertension','Cerebral blood volume ↑','ICP ↑ and oedema ↑','Arterial pressure raised by intubation can increase cerebral blood volume, and if hypertension persists the rise in ICP can lower perfusion pressure. [[K7 s. 1113]]'],
    ['Hypotension','Arterial pressure ↓','Perfusion pressure ↓','An excessive fall in arterial pressure after induction can also impair cerebral perfusion; a vasopressor is given in small doses if needed. [[K7 s. 1113–1114]]'],
    ['Coughing','Bucking on the tube','Sudden rise in ICP','A neuromuscular blocker that facilitates ventilation also helps to prevent sudden pressure rises due to straining and coughing. [[K7 s. 1113]]']
  ],
  uyanma: [
    ['Skin closure','Head still fixed','Prevent movement','Spontaneous breathing may begin during skin closure, but bucking on the tube while the head is fixed in pins can cause cervical or cranial injury. [[K7 s. 1115]]'],
    ['Full access','Dressing and turning the table back','End the anaesthetic','When the dressing is applied and the table is turned back, full access to the patient is restored, the anaesthetics are stopped and neuromuscular block is reversed. [[K7 s. 1115]]'],
    ['Expected response','Rapid awakening','Neurological examination','Extubation in the operating theatre is possible in most elective procedures; in a patient left intubated, agitation is prevented with sedation. [[K7 s. 1115]]'],
    ['Delayed response','Drugs · metabolism · injury','Urgent imaging if needed','Assess for residual drug effects, metabolic disturbance and new neurological injury; some patients need re-operation without delay. [[K7 s. 1115]]']
  ],
  hava: [
    ['Small volume of air','Venous air','Trapping and absorption in the lung','A limited amount of air entering the venous system is trapped in the pulmonary circulation in most patients and is absorbed over time. [[K7 s. 1118]]'],
    ['Rapid entry','Pulmonary artery pressure ↑','Right ventricular afterload ↑','When the air entering exceeds pulmonary clearance, the right ventricle works against the increased load and cardiac output eventually falls. [[K7 s. 1118]]'],
    ['Outflow obstruction','Large air load in the right heart','Sudden circulatory arrest','A large volume of air within the heart can impair valve function and obstruct the right ventricular outflow tract, causing sudden arrest. [[K7 s. 1119]]'],
    ['Right-to-left shunt','Right atrium → PFO','Arterial circulation','If the pressure difference favours right-to-left passage, air can bypass the pulmonary filter and reach the coronary or cerebral circulation. [[K7 s. 1118–1119]]']
  ],
  mudahale: [
    ['Field','Alert the surgeon immediately','Close the entry site','The surgeon limits further air entry by flooding the field with saline or packing it with wet gauze and by sealing the bone edges with wax. [[K7 s. 1120]]'],
    ['Oxygen','Stop N₂O if in use','Ventilate with 100% oxygen','N₂O, which can enlarge bubble volume, is stopped and the patient is ventilated with oxygen only. [[K7 s. 1118]] [[K7 s. 1120]]'],
    ['Aspiration','If a central catheter is in place','Aspirate air','An attempt is made to retrieve air through a catheter that has been placed in a suitable position beforehand; evidence of the effect of this manoeuvre on outcome is limited. [[K7 s. 1119–1120]]'],
    ['Volume','Intravenous fluid','Central venous pressure ↑','Increasing intravascular volume aims to raise the low venous pressure that facilitates air entry into open veins. [[K7 s. 1118]] [[K7 s. 1120]]'],
    ['Pressure','Hypotension','Vasopressor','While fluid therapy aims to increase venous filling, arterial pressure is supported with a vasopressor for hypotension. [[K7 s. 1120]]'],
    ['Jugular compression','Bilateral jugular compression','Back-bleeding from the entry site','A rise in intracranial venous pressure can slow air entry, and blood flowing back from the opening can help the surgeon see the source. [[K7 s. 1120]]'],
    ['PEEP','Venous pressure rise','Shunt risk if PFO present','Although raising cerebral venous pressure with PEEP has been suggested, reversal of the interatrial pressure gradient can lead to paradoxical embolism. [[K7 s. 1120]]'],
    ['No response','Measures insufficient','Head-down and rapid closure','If air entry and the circulatory problem cannot be controlled with the previous measures, the patient is placed head-down and the surgical wound is closed quickly. [[K7 s. 1121]]'],
    ['Arrest','Circulatory arrest continues','Supine advanced life support','If circulatory arrest continues, the patient must be turned supine for resuscitation and advanced cardiac life support algorithms applied. [[K7 s. 1121]]']
  ],
  stereo: [
    ['Opening','Painful surgical phase','Patient asleep','In the asleep–awake–asleep approach, the opening can be performed under anaesthesia, and local anaesthetic applied to the scalp facilitates the conduct of the awake phase. [[K7 s. 1121]]'],
    ['Mapping','Patient awake','Test speech function','To distinguish critical speech areas, the patient must be awake and take part in testing during the surgeon\'s cortical mapping. [[K7 s. 1121]]'],
    ['Closure','Painful closure phase','Patient asleep again','The patient is put back to sleep for closure, and a laryngeal mask can be used during the anaesthetised phases to facilitate airway management. [[K7 s. 1121]]']
  ]
};
const KL08A_RESIMLER = {
  oturus: [
    [185,77,'Head holder','The head is fixed in a three-point holder, and excessive neck flexion can cause swelling of the upper airway through venous obstruction. [[K7 s. 1117]]'],
    [220,310,'Back support','When the back support is raised to make a 60° angle with the horizontal, the patient is in a semi-sitting position. [[K7 s. 1117]]'],
    [435,251,'Hands','The arms are kept at the sides of the trunk and the hands are placed in the lap; the pressure points at the elbows are protected. [[K7 s. 1117]]'],
    [622,168,'Knee','The lower limbs are elevated and the knees are kept flexed, and the heels are supported so that they are protected from pressure. [[K7 s. 1117]]']
  ],
  kateter: [
    [537,140,'Superior vena cava','A multi-orifice catheter is placed beforehand for aspiration; the target site is where the superior vena cava opens into the right atrium. [[K7 s. 1107]]'],
    [508,219,'Catheter holes','A multi-orifice catheter lying at the junction provides the best position for retrieving air that has entered the venous circulation. [[K7 s. 1119]]'],
    [509,288,'Cavoatrial junction','When a saline-filled catheter is used as the V lead, the biphasic appearance of the P wave is most prominent at the junction. [[K7 s. 1119]]'],
    [614,466,'Right atrium','If the catheter is advanced further into the heart, the P wave loses its biphasic appearance and becomes unidirectional. [[K7 s. 1119]]']
  ],
  kateter_res: [
    [375,260,'Superior vena cava','The central catheter is advanced through the superior vena cava; the target site is the junction where the vessel opens into the right atrium. [[K7 s. 1107]]'],
    [357,690,'Multi-orifice catheter tip','When the multi-orifice tip is placed at the cavoatrial junction, it gives the best position for aspiration of venous air. [[K7 s. 1107]] [[K7 s. 1119]]'],
    [330,610,'Cavoatrial junction','When a saline-filled catheter is used as the V lead on the ECG, the most prominent biphasic P wave is seen at the junction. [[K7 s. 1119]]'],
    [290,860,'Right atrium','If the catheter is advanced too far into the right atrium, the P wave loses its biphasic form and becomes unidirectional. [[K7 s. 1119]]'],
    [525,1185,'Tricuspid valve and right ventricle','If the tip goes too far, the pressure trace gives a right ventricular or pulmonary artery waveform but does not show the junction. [[K7 s. 1119]]']
  ],
  doppler: [
    [514,348,'Sternum','Determine the position of the probe relative to the patient\'s sternum when viewed from the front; the typical listening site is to the right of the sternum. [[K7 s. 1120]]'],
    [421,507,'Doppler probe','Over the right atrium, usually between the third and sixth ribs, an intermittent roaring sound interrupting the regular Doppler flow signal suggests air entry. [[K7 s. 1120]]']
  ]
};
const KL08A_DIP = {
  basinc:'The section and the CBF curve are schematic; the thresholds are 15 and 30 mmHg. [[K7 s. 1108]]',
  tedavi:'The volume bar and the pressure gauge are schematic; doses and targets are from the book. [[K7 s. 1109–1110]]',
  kitle:'Midline sagittal section, schematic. [[K7 s. 1111]]',
  induksiyon:'Pressure values are schematic; CPP = MAP − ICP. [[K7 s. 1113–1114]]',
  uyanma:'The volatile agent curve is schematic; the threshold is 0.2 MAC. [[K7 s. 1115]]',
  hava:'Circulation diagram; bubble sizes are schematic. [[K7 s. 1118–1120]]',
  kateter:'Slide the catheter tip; the P wave shapes are schematic. [[K7 s. 1119]]',
  mudahale:'The nine-step treatment sequence in the book is shown with decision points. [[K7 s. 1120–1121]]',
  stereo:'The time axis is schematic. [[K7 s. 1121–1122]]'
};
function kl08aSekil(ad, baslik) {
  return '<div class="viz"><div class="viz-head"><h3>'+baslik+'</h3></div><div data-viz="kl08a_'+ad+'">'+(KL08A_SEMALAR[ad] || KL08A_RESIMLER[ad]).map(row=>'<p><b>'+(KL08A_SEMALAR[ad] ? row[0] : row[2])+'.</b> '+row[3]+'</p>').join('')+'</div><p class="viz-cap" aria-live="polite"></p>'+(KL08A_DIP[ad] ? '<p class="viz-foot">'+KL08A_DIP[ad]+'</p>' : '')+'</div>';
}
SAYFALAR['dersler/klinik/08a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 8 · Lesson 08a',
  baslik:'Intracranial hypertension, supratentorial masses and posterior fossa surgery',
  lede:'How does a mass threaten cerebral perfusion? If end-tidal carbon dioxide suddenly falls during a sitting craniotomy, what finding do you look for and what do you ask of the surgeon?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL08A_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl08a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl08a-basinc"><h2>When does raised intracranial pressure cause ischaemia?</h2>
<p class="intro">Intracranial pressure (ICP) that stays above 15 mmHg is defined as intracranial hypertension. [[K7 s. 1108]]</p>
${kl08aSekil('basinc','Follow the ischaemia cycle')}
<p>A growing mass of tissue or fluid in the skull, a depressed fracture compressing a venous sinus, inadequate absorption of cerebrospinal fluid (CSF) or an increase in cerebral blood volume can raise the pressure. [[K7 s. 1108]] A systemic disorder can produce the same result through cerebral oedema. [[K7 s. 1108]]</p>
<p>A single lesion may combine several mechanisms. [[K7 s. 1108]] A posterior fossa tumour occupies space and causes surrounding oedema. If it compresses the fourth ventricle and blocks CSF outflow, obstructive hydrocephalus also develops. [[K7 s. 1108]] <a href="#/dersler/fizyoloji/46">Review CSF circulation →</a></p>
<p>Patients may initially have no symptoms. [[K7 s. 1108]] With time, headache, nausea, vomiting, papilloedema, focal neurological deficit and altered consciousness may appear. [[K7 s. 1108]] When ICP exceeds 30 mmHg, cerebral blood flow falls progressively, ischaemia worsens oedema, and oedema in turn feeds the pressure rise. [[K7 s. 1108]] If the cycle cannot be broken, progressive neurological damage or herniation may end in death. [[K7 s. 1108]]</p>
<p><b>Recognise the plateau wave.</b> Sudden rises in ICP lasting 1–15 minutes may be accompanied by periodic increases in arterial pressure and reflex bradycardia (Cushing response). [[K7 s. 1108–1109]] In response to ischaemia, autoregulation periodically lowers cerebral vascular resistance and raises arterial pressure. [[K7 s. 1109]] Severe ischaemia and acidosis eventually abolish autoregulation (vasomotor paralysis). [[K7 s. 1109]]</p>
<h3>Where does water accumulate in the brain?</h3>
<ul><li><b>Vasogenic.</b> The most common mechanism is disruption of the blood–brain barrier, with plasma-like fluid passing into brain tissue. [[K7 s. 1109]] A rise in arterial pressure increases this passage. [[K7 s. 1109]] Causes include mechanical trauma, high altitude, inflammatory lesions, tumour, hypertension and infarction. [[K7 s. 1109]]</li>
<li><b>Cytotoxic.</b> In metabolic injury such as hypoxaemia or ischaemia, the cell cannot actively pump sodium out and progressively swells. [[K7 s. 1109]]</li>
<li><b>Interstitial.</b> In obstructive hydrocephalus, CSF passes into the brain interstitium. [[K7 s. 1109]]</li>
<li><b>Osmotic.</b> An acute fall in serum osmolality draws water into cells; oedema can develop this way in water intoxication. [[K7 s. 1109]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-tedavi"><h2>Treating the cause while lowering the pressure</h2>
<p class="intro">In oedema and raised pressure, the priority is to correct any metabolic disturbance and, if indicated, to perform surgery. [[K7 s. 1109]]</p>
${kl08aSekil('tedavi','Choose the temporary measure for the clinical situation')}
<ul><li><b>Oedema around a tumour.</b> Vasogenic oedema due to tumour in particular often responds to dexamethasone, whereas this response is generally not seen in traumatic vasogenic oedema. [[K7 s. 1109]] In a patient receiving corticosteroids, glucose is measured frequently and controlled with an insulin infusion if necessary. [[K7 s. 1109]]</li>
<li><b>Imminent herniation.</b> While other measures are started, moderate hyperventilation lowers PaCO₂ to 30–33 mmHg and acutely reduces cerebral blood flow, blood volume and ICP. [[K7 s. 1109–1110]] Because vasoconstriction can worsen ischaemia, this approach is reserved for the acute period of danger. [[K7 s. 1109–1110]]</li>
<li><b>Osmotic diuresis.</b> Osmotic diuresis lowers pressure temporarily until definitive treatment, mainly by drawing water out of cells in normal brain tissue. [[K7 s. 1109]] Mannitol at 0.25–1 g/kg can rapidly lower intracranial fluid volume and pressure. [[K7 s. 1110]] The effect is determined largely by serum osmolality; the desired range is usually 300–315 mOsm/L. [[K7 s. 1110]]</li>
<li><b>Hypertonic saline.</b> 3% NaCl is sometimes used to reduce oedema and ICP. [[K7 s. 1110]] In hyponatraemia, care is needed because of the risk of osmotic demyelination (central pontine myelinolysis); serum sodium and osmolality are monitored frequently. [[K7 s. 1110]]</li></ul>
<h3>Findings that change the mannitol decision</h3>
<ul><li>Mild vasodilatation can cause transient hypotension. [[K7 s. 1110]] The main drawback is an initial increase in intravascular volume; pulmonary oedema may develop in a patient with borderline cardiac or renal function. [[K7 s. 1110]]</li>
<li>In aneurysm, arteriovenous malformation (AVM) or intracranial haemorrhage, mannitol is generally avoided until the cranium is opened. [[K7 s. 1110]] A haematoma may expand when the surrounding normal tissue shrinks. [[K7 s. 1110]]</li>
<li>In the elderly, rapid osmotic diuresis can tear the fragile bridging veins draining into the sagittal sinus and occasionally cause a subdural haematoma. [[K7 s. 1110]] Cerebral oedema may increase again after osmotic agents. [[K7 s. 1110]]</li></ul>
<p>In traumatic brain injury, head elevation, CSF drainage through a ventriculostomy and metabolic suppression with barbiturates are other options. [[K7 s. 1110]] Decompressive craniectomy has been shown to reduce mortality when ICP stays above 25 mmHg after trauma. [[K7 s. 1110]]</p>
<aside class="note plain"><b>Two circulatory warnings in neurosurgery</b><p>In head injury, a systolic arterial pressure below 80 mmHg is associated with a poor outcome; correcting hypotension and controlling bleeding take priority over imaging and definitive surgery. [[K7 s. 1108]] In thoracic or lumbar spine surgery, injury to an adjacent large vessel can cause sudden, massive blood loss. [[K7 s. 1108]]</p><a href="#/dersler/klinik/08b">Anaesthesia for head injury</a> · <a href="#/dersler/klinik/08c">Spine surgery</a></aside></section>

<section class="wrap blk ders-sec" id="kl08a-kitle"><h2>Assess the mass with imaging, examination and drug history</h2>
<p class="intro">Growth rate, location and intracranial pressure may explain why two masses of the same size give different findings. [[K7 s. 1107]]</p>
${kl08aSekil('kitle','Which function is affected, depending on location?')}
<p>A slowly growing mass can remain silent for a long time even after reaching a large size, whereas a rapidly growing mass can cause symptoms while still small. [[K7 s. 1111]] Headache, seizure, general cognitive decline, impairment of a specific neurological function or a focal deficit may be the first sign. [[K7 s. 1111]]</p>
<ul><li><b>Origin.</b> A mass may be congenital, neoplastic (benign or malignant), infectious (abscess or cyst) or vascular (haematoma or AVM). [[K7 s. 1110]]</li>
<li><b>Primary tumour.</b> Examples of glial origin are astrocytoma, oligodendroglioma and glioblastoma; ependymoma arises from ependymal cells. [[K7 s. 1110]] Meningioma, schwannoma and choroid plexus papilloma may arise from supporting tissues. [[K7 s. 1110–1111]] Childhood examples are medulloblastoma, neuroblastoma and astrocytoma. [[K7 s. 1111]]</li>
<li><b>Location.</b> A supratentorial mass may present with seizure, hemiplegia or aphasia. [[K7 s. 1111]] In an infratentorial location, ataxia, nystagmus and dysarthria suggest cerebellar dysfunction, while cranial nerve palsy, altered consciousness and abnormal breathing suggest brainstem compression. [[K7 s. 1111]]</li></ul>
<h3>What information do you take to the operating theatre?</h3>
<ul><li><b>Timing of the imaging.</b> On CT or MRI, look for cerebral oedema, midline shift of more than 0.5 cm, ventricular displacement or compression. [[K7 s. 1107]] The scan was often taken before dexamethasone was started; in a treated patient the mass effect may have lessened by the time of arrival in theatre. [[K7 s. 1111]]</li>
<li><b>Baseline examination.</b> Record consciousness and cognitive state, existing sensory losses and motor deficits. [[K7 s. 1111]]</li>
<li><b>Drugs and laboratory tests.</b> Ask about corticosteroid, diuretic and anticonvulsant use. [[K7 s. 1111]] Assess for steroid-induced hyperglycaemia, diuretic-induced electrolyte disturbance and the syndrome of inappropriate antidiuretic hormone secretion. [[K7 s. 1111]] Anticonvulsant blood levels may be measured, particularly if seizure control is inadequate. [[K7 s. 1111]]</li>
<li><b>Premedication.</b> Continue corticosteroids and anticonvulsants until surgery. [[K7 s. 1112]] Avoid sedative or opioid premedication, especially if raised ICP is suspected, because hypercapnia from respiratory depression raises the pressure. [[K7 s. 1112]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl08a-induksiyon"><h2>Protecting perfusion at induction and intubation</h2>
<p class="intro">In a patient with a disturbed pressure–volume relationship, the aim is to provide anaesthesia and tracheal intubation without raising ICP and without reducing cerebral blood flow. [[K7 s. 1113]]</p>
${kl08aSekil('induksiyon','Which risk comes to the fore when arterial pressure changes?')}
<h3>What are you setting up the monitors for?</h3>
<ul><li><b>Arterial line.</b> Invasive arterial pressure monitoring and a urinary catheter are added to the standard monitors in most patients. [[K7 s. 1112]] Continuous pressure measurement guides the response to rapid changes during induction, positioning and surgical manipulation. [[K7 s. 1112]] To assess cerebral perfusion pressure, the authors zero the transducer at the level of the external auditory meatus, which is close to the circle of Willis, and record the chosen level. [[K7 s. 1112]]</li>
<li><b>Ventilation.</b> An arterial blood gas is taken for precise control of PaCO₂, and the difference between the arterial measurement and end-tidal CO₂ is determined. [[K7 s. 1112]] Relying on capnography alone misses this difference. [[K7 s. 1112]]</li>
<li><b>Volume and temperature.</b> In a patient who needs vasoactive drugs, central venous access and pressure monitoring may be considered. [[K7 s. 1112]] During a long procedure and diuretic use, the urinary catheter guides fluid therapy through urine output and also allows core temperature measurement. [[K7 s. 1112]]</li>
<li><b>Nerve and muscle.</b> In hemiparesis, the twitch response on the paretic side may be unusually resistant to block, so neuromuscular function is monitored on the intact side. [[K7 s. 1112]] In resection of large pituitary tumours, visual evoked potentials may help prevent optic nerve injury. [[K7 s. 1112]]</li>
<li><b>Intracranial pressure.</b> A ventricular, intraparenchymal or subdural sensor placed by the neurosurgical team can guide perioperative management. [[K7 s. 1112]] The ICP and arterial transducers are zeroed at the same level, which is usually the external auditory meatus. [[K7 s. 1112–1113]] A ventriculostomy also reduces pressure by draining CSF. [[K7 s. 1113]]</li></ul>
<h3>From induction until the dura is opened</h3>
<p>Osmotic diuresis or removal of small volumes of CSF through a ventriculostomy can improve the intracranial pressure–volume relationship before induction. [[K7 s. 1113]] Hypertension increases cerebral blood volume and oedema; if it persists, ICP rises markedly, perfusion pressure falls and there is a risk of herniation. [[K7 s. 1113]] An excessive fall in arterial pressure also endangers perfusion. [[K7 s. 1113]]</p>
<ul><li>Commonly used induction agents are propofol and etomidate, and controlled ventilation is begun after the agent is given. [[K7 s. 1113]] A neuromuscular blocker facilitates ventilation and prevents bucking and coughing, which can raise ICP rapidly. [[K7 s. 1113]]</li>
<li>An intravenous opioid with propofol reduces the sympathetic response, especially in young patients. [[K7 s. 1113]] To prevent tachycardia due to intubation under light anaesthesia, K7 gives the esmolol dose as 0.5–1.0 mcg/kg. [[K7 s. 1113]]</li>
<li>The choice is determined by the patient's response and coexisting disease. [[K7 s. 1113]] Suxamethonium can theoretically raise ICP, especially if intubation is attempted before adequate depth of anaesthesia is reached. [[K7 s. 1113]] The book prefers suxamethonium in rapid sequence induction or when a difficult airway is a concern, because the harm from hypoxaemia and hypercapnia is greater. [[K7 s. 1113]]</li>
<li>In hypertension, a β₁-blocker can be given or anaesthesia can be deepened with additional propofol. [[K7 s. 1113]] A low concentration of volatile agent can also be used; sevoflurane, which best preserves cerebral autoregulation and causes limited vasodilatation, may be preferred when ICP is high. [[K7 s. 1113]]</li>
<li>Nicardipine, nitroprusside, glyceryl trinitrate and hydralazine can adversely affect cerebral blood volume and ICP, so these vasodilators are avoided until the dura is opened. [[K7 s. 1113–1114]] In hypotension, a vasopressor such as phenylephrine is usually given in small, repeated doses. [[K7 s. 1114]]</li></ul>
<aside class="note plain"><b>Atlas note.</b><p>The book gives the esmolol dose as 0.5–1.0 mcg/kg; this unit is a printing error, and the intravenous bolus used for the intubation response is 0.5–1.0 mg/kg.</p></aside></section>

<section class="wrap blk ders-sec" id="kl08a-idame"><h2>Maintenance with the head fixed and safe emergence</h2>
<p class="intro">Once the surgical drapes are in place, access to the airway becomes difficult, and at the end of surgery one must move on to neurological assessment without moving the fixed head. [[K7 s. 1114–1115]]</p>
${kl08aSekil('uyanma','From closure to the neurological examination')}
<p>Frontal, temporal and parieto-occipital craniotomies are performed supine. [[K7 s. 1114]] Elevating the head by 15–30° facilitates venous and CSF drainage, and the head can be turned to the side for surgical exposure. [[K7 s. 1114]] Before and after positioning, confirm the position of the tube by auscultation and check all connections of the breathing circuit. [[K7 s. 1114]] The table is often turned 90° or 180° away from the anaesthetist, and a disconnection under the drapes may go unnoticed. [[K7 s. 1114]]</p>
<ul><li><b>Depth of anaesthesia.</b> Inhalational anaesthesia, total intravenous anaesthesia (TIVA), or an opioid and an intravenous hypnotic (often propofol) with a low dose of inhalational agent can be used. [[K7 s. 1114]] Stimulation is intermittent, but requirements increase at laryngoscopy and intubation, application of the Mayfield pins, skin incision, opening of the dura, manipulation of the periosteum and closure. [[K7 s. 1114]] Unless it interferes with neurophysiological monitoring, neuromuscular block is recommended to prevent movement, bucking on the tube and straining. [[K7 s. 1114]]</li>
<li><b>Early examination.</b> TIVA with remifentanil and propofol facilitates rapid emergence and immediate neurological assessment. [[K7 s. 1114]] The α₂-agonist dexmedetomidine can be used for a similar purpose in awake craniotomy and under general anaesthesia. [[K7 s. 1114]]</li>
<li><b>Ventilation.</b> Aim for normocapnia during maintenance; a lower PaCO₂ offers little benefit and may be associated with cerebral ischaemia and with reduced release of oxygen from haemoglobin. [[K7 s. 1114]] A low respiratory rate with a large tidal volume raises mean airway pressure, can adversely affect ICP through central venous pressure and can injure the lung. [[K7 s. 1114]] To protect the lung, the book recommends a tidal volume of ≤6 mL/kg. [[K7 s. 1114]] In hypoxaemia, PEEP and a higher mean airway pressure may be needed; the effect of PEEP on ICP is variable. [[K7 s. 1114]]</li>
<li><b>Fluids and circulation.</b> An isotonic crystalloid without glucose is used for intravenous fluid replacement. [[K7 s. 1115]] Hyperglycaemia is common and is corrected before surgery because it is thought to worsen ischaemic brain injury. [[K7 s. 1115]] A significant amount of blood loss can be hidden under the drapes or on the floor. [[K7 s. 1115]] Correct both low and high arterial pressure quickly, and maintain euvolaemia even though this is harder under osmotic diuresis. [[K7 s. 1115]]</li></ul>
<h3>The decision to extubate and delayed emergence</h3>
<p>After elective craniotomy, most patients can be extubated at the end of surgery; a patient who stays intubated is given sedation to prevent agitation. [[K7 s. 1115]] Spontaneous breathing may begin during skin closure, but fighting the tube can trigger intracranial haemorrhage or worsen oedema. [[K7 s. 1115]] Movement can cause neck or skull injury, especially while the head is fixed with Mayfield pins. [[K7 s. 1115]]</p>
<p>When the dressing is complete, the table is back in its original position and full access to the patient is available, stop the anaesthetics and reverse the neuromuscular block. [[K7 s. 1115]] Rapid awakening is expected and makes early examination possible. [[K7 s. 1115]] If emergence is delayed, consider excess opioid or sedative effect, an end-tidal volatile agent level that stays above 0.2 minimum alveolar concentration (MAC), a metabolic disturbance and perioperative neurological damage. [[K7 s. 1115]]</p>
<p>If the expected response is not obtained, the patient may go directly from the operating theatre to imaging, and urgent re-exploration may be required. [[K7 s. 1115]] Most patients are admitted to intensive care for close observation. [[K7 s. 1115]]</p></section>

<section class="wrap blk ders-sec" id="kl08a-arka"><h2>Posterior fossa: position, brainstem and CSF loss</h2>
<p class="intro">In posterior fossa surgery, postural hypotension and an increased risk of venous air embolism in the sitting position are added to obstructive hydrocephalus, brainstem injury and pneumocephalus. [[K7 s. 1116]]</p>
${kl08aSekil('oturus','Find the supports in the semi-sitting patient')}
<p>Most posterior fossa explorations can be performed in the modified lateral or prone position; some surgeons prefer the sitting position. [[K7 s. 1116–1117]] In the standard sitting position the back is raised 60° from horizontal, the knees are flexed and the legs are elevated. [[K7 s. 1117]] The head is fixed with a three-point holder with the neck flexed, and the arms are at the sides with the hands in the lap. [[K7 s. 1117]]</p>
<ul><li><b>Pressure and neck.</b> Support pressure points such as the elbow, ischial prominence, heel and forehead. [[K7 s. 1117]] Excessive neck flexion can obstruct venous flow and cause upper airway oedema and, rarely, quadriplegia from cervical cord compression. [[K7 s. 1117]] Pre-existing cervical canal stenosis probably increases susceptibility to cord injury. [[K7 s. 1117]]</li>
<li><b>Hydrocephalus.</b> Even a small mass at the level of the fourth ventricle or the aqueduct of Sylvius can obstruct CSF flow and raise ICP markedly. [[K7 s. 1116]] In such a case the pressure is often lowered by ventriculostomy under local anaesthesia before induction of general anaesthesia. [[K7 s. 1116]]</li>
<li><b>Brainstem.</b> Direct trauma, retraction or interruption of the blood supply from another cause can damage the circulatory and respiratory centres, the cranial nerves or their nuclei. [[K7 s. 1116]] Damage to the respiratory centre is reported almost always to be accompanied by circulatory changes; report any sudden change in pressure, heart rate or rhythm to the surgeon. [[K7 s. 1116]] Rarely, isolated respiratory centre damage without circulatory warning signs can develop when working on the floor of the fourth ventricle. [[K7 s. 1116]]</li>
<li><b>Nerve monitoring.</b> In acoustic neuroma resection, brainstem auditory evoked potentials may help protect the eighth nerve. [[K7 s. 1116]] In electromyography used to protect the facial nerve, the neuromuscular block must be partial. [[K7 s. 1116]] Abnormal breathing at the end of surgery, or failure to maintain the airway after extubation, may be a sign of brainstem injury. [[K7 s. 1116]]</li>
<li><b>Pneumocephalus.</b> In the sitting position, air enters the subarachnoid space as CSF is lost; with marked CSF drainage in cerebral atrophy, air can replace fluid over the brain surface and in the lateral ventricles. [[K7 s. 1117]] After the dura is closed, expansion of this air can compress the brain. [[K7 s. 1118]] Delayed emergence and persistent neurological dysfunction may be seen; because of these risks, nitrous oxide (N₂O) is rarely used in sitting craniotomy. [[K7 s. 1118]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl08a-hava"><h2>When does venous air disturb the circulation?</h2>
<p class="intro">If the pressure inside an open vein is lower than atmospheric pressure, air can enter; this condition can arise in any procedure or position when the surgical wound is above the heart. [[K7 s. 1107]]</p>
${kl08aSekil('hava','Choose the path the air takes in the circulation')}
<p>In sitting craniotomy, the incidence of venous air embolism is 20–40%, higher than in other craniotomy positions. [[K7 s. 1118]] Opening a large cerebral venous sinus during surgery increases the risk. [[K7 s. 1118]] The outcome is determined by the volume of air entering, the rate of entry and the presence of a right-to-left shunt in the heart. [[K7 s. 1118]]</p>
<ul><li><b>If pulmonary clearance is adequate.</b> When only a small volume of air enters, most bubbles are trapped in the pulmonary circulation and gradually absorbed. Most patients tolerate small volumes. [[K7 s. 1118]]</li>
<li><b>If entry exceeds clearance.</b> Pulmonary artery pressure rises progressively, right ventricular afterload increases and cardiac output falls. [[K7 s. 1118]] In heart or lung disease, marked haemodynamic deterioration can develop with smaller amounts of air. [[K7 s. 1118]] A large amount of intracardiac air can impair tricuspid and pulmonary valve function and obstruct right ventricular outflow, causing sudden circulatory arrest. [[K7 s. 1119]]</li>
<li><b>If it passes to the arterial side.</b> A patent foramen ovale (PFO, prevalence 10–25%) can lead to paradoxical embolism through a right-to-left shunt. [[K7 s. 1118]] Normally left atrial pressure is higher; a sustained reversal of the difference favours passage of air into the arterial circulation. [[K7 s. 1119]] The result can be stroke or coronary occlusion, and it may be recognised only after surgery. [[K7 s. 1119]]</li>
<li><b>If N₂O is present.</b> Because N₂O diffuses into the bubble and enlarges it, even a small amount of air can have a marked effect. [[K7 s. 1118]] In experimental animals, the lethal volume of venous air during N₂O anaesthesia fell to between one third and one half of that in controls not given N₂O. [[K7 s. 1118]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-kateter"><h2>Detecting air early and confirming the catheter position</h2>
<p class="intro">Detecting even a small volume of entrained air gives the surgeon the chance to close the source before more air enters. [[K7 s. 1119]]</p>
${kl08aSekil('kateter','Bring the catheter tip to the junction')}
${kl08aSekil('kateter_res','Multi-orifice catheter at the cavoatrial junction')}
<p>A pre-placed multi-orifice catheter lying at the junction of the superior vena cava and the right atrium is optimal for aspirating air. [[K7 s. 1107]] Evidence that aspiration improves clinical outcome is limited, and those who regard a right atrial catheter as mandatory in sitting craniotomy are a minority. [[K7 s. 1119]]</p>
<p>The position can be confirmed by radiography, intravascular electrocardiography (ECG) or transoesophageal echocardiography (TEE); the authors state that TEE is the easiest method. [[K7 s. 1119]] When a saline-filled catheter is used as the V lead of the ECG, the most prominent biphasic P wave marks the cavoatrial junction. [[K7 s. 1119]] If the catheter advances into the heart, the P wave becomes unidirectional. [[K7 s. 1119]] If the catheter is advanced too far, the pressure transducer may show a right ventricular or pulmonary artery waveform, but the pressure trace cannot identify the position of the junction. [[K7 s. 1119]]</p>
<h3>What does the monitor show, and when?</h3>
${kl08aSekil('doppler','Where is the precordial Doppler probe placed?')}
<ul><li><b>TEE and precordial Doppler.</b> The most sensitive monitors available are chosen; these two methods can detect air bubbles as small as 0.25 mL. [[K7 s. 1119–1120]] TEE also allows assessment of bubble volume, passage through a PFO and the effect on cardiac function. [[K7 s. 1120]]</li>
<li><b>Doppler probe.</b> The probe is placed over the right atrium, usually to the right of the sternum between the third and sixth ribs. [[K7 s. 1120]] An intermittent roaring sound interrupting the regular Doppler flow signal indicates air entry. [[K7 s. 1120]]</li>
<li><b>Expired gases.</b> Although less sensitive, they may warn before obvious clinical signs. [[K7 s. 1120]] Areas with reduced perfusion but continued ventilation enlarge the dead space, and end-tidal CO₂ (EtCO₂) falls abruptly in proportion to this increase. [[K7 s. 1118–1120]] A fall in cardiac output from a cause other than embolism can also reduce EtCO₂. [[K7 s. 1120]] Nitrogen may reappear or increase in the expired gas. [[K7 s. 1120]]</li>
<li><b>Blood gas and circulation.</b> Despite increased dead space, PaCO₂ may rise only slightly. [[K7 s. 1118–1119]] EtCO₂ or arterial oxygen saturation may fall before haemodynamic changes, and sometimes sudden hypotension develops before hypoxaemia is noticed. [[K7 s. 1118–1119]] Without echocardiography, obvious diagnostic signs may appear only after a large amount of air has entered. [[K7 s. 1118]] Pressure changes and the mill-wheel murmur are late signs. [[K7 s. 1120]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-mudahale"><h2>Simultaneous response with the surgeon in venous air embolism</h2>
<p class="intro">The first step is to stop air entering the open vessel by informing the surgeon immediately and to ventilate the patient with 100% oxygen. [[K7 s. 1120]]</p>
${kl08aSekil('mudahale','Sequence of response from the entry site to refractory arrest')}
<ol><li><b>Seal the field.</b> Until the entry site is found and closed, the surgeon floods the field with saline or packs it with wet gauze and applies bone wax to the skull edges. [[K7 s. 1120]]</li>
<li><b>Change the gas.</b> If it is being used, stop N₂O and switch to ventilation with 100% oxygen. [[K7 s. 1120]]</li>
<li><b>Try to retrieve the air.</b> If a central venous catheter is in place, aspirate through it. [[K7 s. 1120]]</li>
<li><b>Increase filling.</b> Give intravenous fluid to raise central venous pressure. [[K7 s. 1120]]</li>
<li><b>Support arterial pressure.</b> Give a vasopressor if there is hypotension. [[K7 s. 1120]]</li>
<li><b>Find the entry point.</b> Bilateral jugular compression can slow air entry by raising intracranial venous pressure, and back-bleeding can help the surgeon find the opening. [[K7 s. 1120]]</li>
<li><b>Consider the shunt in the PEEP decision.</b> Some clinicians recommend PEEP to raise cerebral venous pressure, but reversal of the transatrial pressure difference can favour paradoxical embolism through a patent foramen ovale. [[K7 s. 1120]]</li>
<li><b>If measures are insufficient.</b> The patient is placed head-down and the wound is closed quickly. [[K7 s. 1121]]</li>
<li><b>If the circulatory arrest continues.</b> The patient is turned supine and advanced cardiac life support algorithms are applied. [[K7 s. 1121]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl08a-stereo"><h2>Stereotaxy and awake functional testing</h2>
<p class="intro">In a stereotactic procedure, the anaesthetic plan must allow both examination of the awake patient and emergency airway control with the head frame in place. [[K7 s. 1121]]</p>
${kl08aSekil('stereo','At which stage is patient participation required?')}
<p>Stereotaxy may be used in the treatment of involuntary movement disorders, intractable pain and epilepsy, or in the diagnosis and treatment of deep-seated brain tumours. [[K7 s. 1121]] So that the patient can be assessed, procedures are often performed under local anaesthesia; a propofol or dexmedetomidine infusion can be used for sedation and amnesia. [[K7 s. 1121]] Sedation is avoided if ICP is already raised. [[K7 s. 1121]]</p>
<p>If emergency craniotomy is needed, one must be able to provide controlled ventilation and general anaesthesia quickly, but the head-mounted platform and localisation frame make access difficult. [[K7 s. 1121]] Emergency airway options may include face-mask ventilation, a laryngeal mask or orotracheal intubation. [[K7 s. 1121]] If the head is in the frame and intubation is required, awake intubation with a fibreoptic bronchoscope or videolaryngoscope before positioning and surgery may be the safest approach. [[K7 s. 1121]]</p>
<ul><li><b>Cortical mapping.</b> Functional surgery is increasingly performed for lesions adjacent to critical areas such as the speech centre. [[K7 s. 1121]] In the asleep–awake–asleep technique, the patient sleeps during the painful opening and closure and takes part in mapping while awake to identify speech centres such as Broca's area. [[K7 s. 1121]] The technique can be applied with or without an airway device; during the asleep phases a laryngeal mask is often used. [[K7 s. 1121]] Local anaesthetic infiltration of the scalp facilitates awake craniotomy. [[K7 s. 1121]]</li>
<li><b>Deep brain stimulation.</b> To control movement disorders and other diseases, an electrode is advanced through a burr hole in the skull according to radiologically determined coordinates. [[K7 s. 1121]] While the correct site in the target structure is determined by microelectrode recording (MER), the effect of stimulation on the patient is also observed. [[K7 s. 1121–1122]] Sedatives can alter the potentials and make it harder to find the correct depth. [[K7 s. 1122]] Although dexmedetomidine can be used, infusions are stopped for MER and stimulation testing so that the patient can take part in confirming the electrode position. [[K7 s. 1122]]</li></ul>
<h3>Choice of drug in conscious sedation</h3>
<div class="kl08a-ilaclar">
<article><h4>Benzodiazepines</h4><p>They provide anxiolysis through GABA receptors. [[K7 s. 1122]] A high dose can abolish MER, the stimulation threshold may change and dyskinesia may develop. [[K7 s. 1122]]</p></article>
<article><h4>Propofol</h4><p>A widely used, short-acting agent acting through GABA, with a predictable emergence profile. [[K7 s. 1122]] It can abolish tremor, may attenuate MER and may cause dyskinesia and sneezing. [[K7 s. 1122]] In a patient with Parkinson's disease the dose required may be unpredictable. [[K7 s. 1122]]</p></article>
<article><h4>Fentanyl and remifentanil</h4><p>Fentanyl may have little effect on MER, but rigidity can occur. [[K7 s. 1122]] The effect of remifentanil is short, and it can suppress tremor. [[K7 s. 1122]]</p></article>
<article><h4>Dexmedetomidine</h4><p>Through its non-GABA α₂ action it provides anxiolysis and analgesia, and the patient is easily roused. [[K7 s. 1122]] It affects MER less, does not mask signs of parkinsonism and can preserve respiration and haemodynamic stability. [[K7 s. 1122]] A high dose can abolish MER, and hypotension and bradycardia may occur. [[K7 s. 1122]]</p></article>
</div></section>

<section class="wrap blk ders-sec" id="kl08a-p1"><h2>Part I · Multiple true–false</h2><p>Answer each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Case opening</b><p>A craniotomy is being performed in the sitting position for a posterior fossa mass. An intermittent roaring sound interrupts the regular Doppler flow signal, and EtCO₂ falls. [[K7 s. 1118–1120]] What diagnosis do you consider, what do you tell the surgeon and how do you support the circulation?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Consider air entry into an open vein above the level of the heart, and relate the Doppler finding to the fall in EtCO₂ caused by increased pulmonary dead space. [[K7 s. 1118–1120]]</li>
<li>Alert the surgeon immediately, and ask for the field to be sealed with saline or wet gauze and for wax to be applied to the bone edges. [[K7 s. 1120]]</li>
<li>Stop N₂O, ventilate with 100% oxygen and try to aspirate air through the existing central catheter. [[K7 s. 1120]]</li>
<li>Support venous filling with fluid and give a vasopressor for hypotension. [[K7 s. 1120]] Explain the role of jugular compression in locating the entry site and the risk of paradoxical passage through a PFO with PEEP. [[K7 s. 1120]]</li>
<li>If there is no response, describe head-down positioning and rapid closure of the wound and, if the arrest continues, advanced life support in the supine position. [[K7 s. 1121]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the path of air from the open vein to the right heart and the lungs. [[K7 s. 1118–1119]] Add the cavoatrial catheter tip and passage into the arterial circulation through a PFO to the diagram. [[K7 s. 1119–1120]]</div>
<div class="note plain"><b>Additional questions</b><ul><li>What information does a Doppler probe placed over the right atrium provide, and what does TEE show? [[K7 s. 1119–1120]]</li><li>If the circulation does not change while working on the floor of the fourth ventricle, what injury might be missed? [[K7 s. 1116]]</li><li>If the patient does not wake at the expected time, which intracranial causes do you look for in addition to anaesthetic effects? [[K7 s. 1115–1118]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl08a-ozet"><h2>Summary</h2><ul class="ozet">
<li>When assessing a mass, consider its growth rate and location alongside imaging findings of oedema, midline shift and ventricular compression. [[K7 s. 1111]]</li>
<li>If herniation is imminent, brief hyperventilation can buy time, whereas normocapnia is preferred during maintenance for craniotomy. [[K7 s. 1109–1110]] [[K7 s. 1114]]</li>
<li>Measuring arterial pressure and ICP at head level helps assess perfusion. [[K7 s. 1112–1113]]</li>
<li>During posterior fossa surgery, a sudden haemodynamic change suggests brainstem injury. A roaring Doppler signal accompanied by a fall in EtCO₂ suggests air embolism. [[K7 s. 1116]] [[K7 s. 1120]]</li>
<li>While stopping air entry at its source, support oxygenation and the circulation. [[K7 s. 1120–1121]]</li>
<li>In deep brain stimulation, involve the patient in assessing electrode position and stop the sedative infusion for MER. [[K7 s. 1122]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/07b">← Cerebral ischaemia, brain protection strategies and electrophysiological monitoring</a><a href="#/dersler/klinik/08b">Next: Head injury, intracranial aneurysm, AVM and acute ischaemic stroke →</a></nav></section>`
};
