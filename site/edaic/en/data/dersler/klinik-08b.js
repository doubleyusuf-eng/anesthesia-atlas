VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08b-1'] = {
  no: 1, kok: 'First decisions in head injury', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1123–1128]]',
  onermeler: [
    {t:'A GCS of 8 on admission alone meets the book\'s intubation criterion of a persistently low GCS.', d:false, n:'A GCS ≤8 on admission is associated with a poor prognosis. [[K7 s. 1123]] The score criterion given for intubation is a GCS persistently below 8. [[K7 s. 1126]]'},
    {t:'In a hypotensive patient, control of bleeding takes precedence over a brain CT.', d:true, n:'Control of bleeding and correction of hypotension take precedence over imaging. [[K7 s. 1127]]'},
    {t:'A nasogastric tube can be inserted blindly and safely in a patient with a skull base fracture.', d:false, n:'The tube can advance into the cranium through the fracture line. [[K7 s. 1126]]'},
    {t:'Polyuria with inappropriately dilute urine can develop after pituitary injury.', d:true, n:'The possibility of diabetes insipidus is investigated with urine and serum osmolality. [[K7 s. 1128]]'},
    {t:'Hypothermia has improved survival in traumatic brain injury.', d:false, n:'The studies reported in the book have not shown a survival benefit. [[K7 s. 1125]]'}
  ]
};
VERI.sorular['kl08b-2'] = {
  no: 2, kok: 'Aneurysmal subarachnoid haemorrhage', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1129–1133]]',
  onermeler: [
    {t:'In an enlarging aneurysm, the most common physical examination finding is third nerve palsy.', d:true, n:'Before rupture, the most common complaint is headache and the most common examination finding is oculomotor nerve palsy. [[K7 s. 1129]]'},
    {t:'With a GCS of 14, a motor deficit changes the WFNS grade from II to III.', d:true, n:'With a GCS of 13–14, the grade is II without a motor deficit and III with one. [[K7 s. 1131]]'},
    {t:'The site of a delayed ischaemic infarct always coincides with the artery showing spasm.', d:false, n:'The distribution of spasm often does not coincide with the infarct. [[K7 s. 1131]]'},
    {t:'A brain tissue oxygen tension below 20 mmHg is a cause for concern.', d:true, n:'Tissue oxygen monitoring can guide the treatment of vasospasm. [[K7 s. 1132]]'},
    {t:'A rapid fall in intracranial pressure before the dura is opened prevents rebleeding.', d:false, n:'Loss of the tamponade over the aneurysm can facilitate rebleeding. [[K7 s. 1133]]'}
  ]
};
VERI.sorular['kl08b-3'] = {
  no: 3, kok: 'AVM and acute ischaemic stroke', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1134–1135]]',
  onermeler: [
    {t:'AVM haemorrhage is most often subarachnoid.', d:false, n:'AVMs more often bleed into the brain parenchyma. [[K7 s. 1134]]'},
    {t:'AVM embolisation can facilitate subsequent excision.', d:true, n:'Occlusion of the feeding vessels may be sufficient on its own or may facilitate surgery. [[K7 s. 1134]]'},
    {t:'Hyperaemia can develop after AVM resection.', d:true, n:'Altered autoregulation in the remaining normal brain may explain hyperaemia and swelling. [[K7 s. 1134–1135]]'},
    {t:'In proximal large artery occlusion, revascularisation should not be delayed for an arterial line.', d:true, n:'The aim is to start endovascular treatment as quickly as possible. [[K7 s. 1135]]'},
    {t:'The authors recommend keeping the pressure at or below 140/90 mmHg in most patients after the vessel is opened.', d:true, n:'Pressure control after recanalisation differs from the approach before clot retrieval. [[K7 s. 1135]]'}
  ]
};

const KL08B_DALLAR = {
  havayolu: [
    ['Make the decision','Ventilation and reflexes','Intubation or close observation','If the gag reflex is lost or ventilation is inadequate, do not wait for the score to fall. [[K7 s. 1126]] Even in the absence of these findings, intubation is required if the GCS is persistently below 8. [[K7 s. 1126]]'],
    ['Prepare','Full stomach and neck injury','Preoxygenation and stabilisation','Unless a cervical injury has been excluded by imaging, keep the head in neutral alignment throughout airway management. [[K7 s. 1126]] Plan an induction and rapid neuromuscular blockade that limit the rise in ICP during intubation. [[K7 s. 1126]]'],
    ['Intubate','Videolaryngoscopy','Have the bougie ready','With manual stabilisation maintained, videolaryngoscopy usually allows intubation with the head in a neutral position. [[K7 s. 1126]]'],
    ['If difficult','Alternative intubation technique','If unsuccessful, surgical airway','If videolaryngoscopy proves difficult, fibreoptic intubation or an intubating laryngeal mask can be considered. [[K7 s. 1126]] If airway attempts fail, a surgical airway is established. [[K7 s. 1126]]']
  ],
  basinc: [
    ['Hypotension','Fall after induction','Support perfusion','Vasodilatation and hypovolaemia together can lower the arterial pressure. [[K7 s. 1127]] When needed, an α-adrenergic agonist and volume replacement are given. [[K7 s. 1127–1128]]'],
    ['Hypertension','Surgical stimulus or rise in ICP','Identify the cause','Hypertension is common with surgical stimulation. [[K7 s. 1128]] If arterial pressure and intracranial pressure (ICP) rise together with bradycardia, consider the Cushing reflex. [[K7 s. 1128]]'],
    ['Threatened herniation','Acute intracranial hypertension','Urgent neurosurgery','Osmotic therapy and barbiturates can be used. [[K7 s. 1125]] Hyperventilation causes cerebral vasoconstriction; if used, it should be used to prevent imminent herniation. [[K7 s. 1125]]']
  ],
  derlenme: [
    ['Focal lesion','Focal lesion removed','Consider extubation','In a young patient who was awake before surgery, extubation may be possible after a focal lesion has been removed. [[K7 s. 1128]] In making this decision, besides the preoperative level of consciousness, assess any associated chest or abdominal injury and pre-existing disease. [[K7 s. 1128]]'],
    ['Diffuse injury','Diffuse brain injury','Keep intubated','The end of surgery alone is not sufficient reason to remove the tube in a patient with diffuse brain injury. [[K7 s. 1128]] The book recommends that these patients remain intubated. [[K7 s. 1128]]'],
    ['ICP high','Persistent intracranial hypertension','Continue ICP treatment','If ICP is still high at the end of surgery, continue neuromuscular blockade and sedation. [[K7 s. 1128]] CSF drainage and head elevation are also parts of continuing treatment. [[K7 s. 1128]]']
  ],
  iskemi: [
    ['Doppler','Flow velocity >200 cm/s','Indicator of severe spasm','A flow velocity above 200 cm/s on transcranial Doppler indicates severe spasm. [[K7 s. 1132]] A Lindegaard ratio >3, which compares the flow velocities of the middle cerebral artery and the cervical carotid, is also regarded in the book as an indicator of severe spasm. [[K7 s. 1132]]'],
    ['Tissue oxygen','Tissue PO₂ <20 mmHg','Oxygenation concern','A brain tissue oxygen tension below 20 mmHg is cause for concern. [[K7 s. 1132]] This monitoring can guide the treatment of vasospasm. [[K7 s. 1132]]'],
    ['Refractory spasm','Symptoms despite treatment','Catheter-based treatment','In a refractory case, a vasodilator can be given through a catheter, or angioplasty performed, or both. [[K7 s. 1132]] Radiological improvement in vessel calibre is not always accompanied by clinical improvement. [[K7 s. 1132]]']
  ],
  girisim: [
    ['Coiling','Endovascular intervention','Plan anticoagulation','In the great majority of aneurysms the endovascular route is chosen, and general anaesthesia is often used. [[K7 s. 1133]] Coiling requires heparin and radiological contrast. [[K7 s. 1133]] Agree on the target activated clotting time with the interventional team and clarify whether protamine reversal is needed. [[K7 s. 1133]]'],
    ['Dura closed','Pressure around the aneurysm','Preserve the tamponade','In open craniotomy, a rapid fall in ICP before the dura is opened removes the pressure supporting the aneurysm and can lead to rebleeding. [[K7 s. 1133]]'],
    ['Dura open','Surgical field','Reduce retraction','After the dura is opened, mannitol is often given to improve surgical exposure and reduce the need for brain retraction. [[K7 s. 1133]]']
  ],
  avm: [
    ['Embolisation','Feeding vessels','Occlude the vessel','In a hybrid operating theatre or neurointerventional unit, endovascular occlusion of the feeding vessels is often attempted first. [[K7 s. 1134]] Interventions using coils, tissue glue or balloons can provide definitive treatment or facilitate excision. [[K7 s. 1134]]'],
    ['Resection','Potential for extensive blood loss','Large-bore venous access','Blood loss during resection can be large, and several large-bore venous cannulae are needed. [[K7 s. 1134]] Hyperventilation and mannitol can be used to facilitate surgical access. [[K7 s. 1134]]'],
    ['Emergence','Hypertension after resection','Consider cerebral blood flow','Hypertension on emergence is usually controlled with drugs that do not increase cerebral blood flow, for example a β-blocker. [[K7 s. 1135]]']
  ],
  inme: [
    ['tPA given','Vessel still occluded','Pressure <180 mmHg','If tissue plasminogen activator (tPA) has been given, the book targets an arterial pressure below 180 mmHg during endovascular treatment. [[K7 s. 1135]]'],
    ['tPA not given','Vessel still occluded','Maintain perfusion','While awaiting clot retrieval and stenting, relative hypertension may be preferred to preserve cerebral perfusion. [[K7 s. 1135]]'],
    ['Vessel opened','After recanalisation','≤140/90 mmHg in most patients','Once the occluded vessel is opened, the authors recommend tight control of pressure, keeping it at or below 140/90 mmHg in most patients. [[K7 s. 1135]]']
  ]
};
const KL08B_GKS = [
  ['Eye opening',['None','To pain','To voice','Spontaneous']],
  ['Best verbal response',['None','Incomprehensible sounds','Inappropriate words','Confused conversation','Oriented']],
  ['Best motor response',['None','Extension to pain','Decorticate flexion to pain','Withdrawal from pain','Localising pain','Obeys commands']]
];
const KL08B_OLCEK = {
  'Hunt–Hess': [
    ['I','No symptoms, or very mild headache and slight neck stiffness. [[K7 s. 1130]]'],
    ['II','Moderate or severe headache and neck stiffness, with no neurological deficit other than cranial nerve palsy. [[K7 s. 1130]]'],
    ['III','Drowsiness, confusion or mild focal deficit. [[K7 s. 1130]]'],
    ['IV','Stupor and moderate or severe hemiparesis, possibly with early decerebrate rigidity and vegetative disturbances. [[K7 s. 1130]]'],
    ['V','Deep coma, decerebrate rigidity and an appearance suggesting imminent death. [[K7 s. 1130]]']
  ],
  WFNS: [
    ['I','GCS is 15 and there is no motor deficit. [[K7 s. 1131]]'],
    ['II','GCS is 13–14 and there is no motor deficit. [[K7 s. 1131]]'],
    ['III','GCS is 13–14 and there is a motor deficit. [[K7 s. 1131]]'],
    ['IV','GCS is 7–12; a motor deficit may or may not be present. [[K7 s. 1131]]'],
    ['V','GCS is 3–6; a motor deficit may or may not be present. [[K7 s. 1131]]']
  ],
  Fisher: [
    ['1','No subarachnoid blood is seen on CT. [[K7 s. 1131]]'],
    ['2','Blood is diffuse, or the vertical blood layer is ≤1 mm thick. [[K7 s. 1131]]'],
    ['3','A local clot, a vertical blood layer thicker than 1 mm, or both are seen. [[K7 s. 1131]]'],
    ['4','An intracerebral or intraventricular clot is present; subarachnoid haemorrhage is diffuse or absent. [[K7 s. 1131]]']
  ]
};
const KL08B_RESIM = {
  willis: {
    giris:'You are looking at the base of the brain from below. The frontal lobes are at the top and the cerebellum at the bottom. Starting from the sac, find the arteries and the third nerve. [[K7 s. 1129]]',
    noktalar:[
      {x:557,y:353,ad:'Saccular aneurysm sac',metin:'Rupture of a saccular aneurysm is the most common cause of subarachnoid haemorrhage. [[K7 s. 1129]]'},
      {x:502,y:381,ad:'Anterior communicating artery',metin:'The sac is seen where this short vessel joins the anterior cerebral artery. [[K7 s. 1129]]'},
      {x:428,y:431,ad:'Internal carotid artery',metin:'The circular opening is the cross-section of the vessel. [[K7 s. 1129]]'},
      {x:326,y:415,ad:'Middle cerebral artery',metin:'Follow the thick branch extending outwards from the internal carotid. [[K7 s. 1129]]'},
      {x:394,y:533,ad:'Posterior communicating artery',metin:'Follow the connection between the internal carotid and the posterior cerebral artery. [[K7 s. 1129]]'},
      {x:587,y:603,ad:'Oculomotor nerve',metin:'The third cranial nerve, passing just beside the circle of Willis at the base of the brain. The book does not mention this nerve; it is only a position marker. [[K7 s. 1129]]'},
      {x:506,y:621,ad:'Basilar artery tip',metin:'The basilar artery divides here into the two posterior cerebral arteries. [[K7 s. 1129]]'},
      {x:687,y:603,ad:'Posterior cerebral artery',metin:'Follow the upper branch extending outwards from the basilar tip. [[K7 s. 1129]]'}
    ]
  },
  trombektomi: {
    giris:'In the longitudinal section of the middle cerebral artery, find the mesh gripping the clot. [[K7 s. 1135]]',
    noktalar:[
      {x:552,y:187,ad:'Thrombus',metin:'Proximal large artery occlusion; the goal is the earliest possible revascularisation. [[K7 s. 1135]]'},
      {x:326,y:165,ad:'Stent retriever',metin:'The book mentions clot retrieval and stent placement; the detail of the mesh is schematic. [[K7 s. 1135]]'},
      {x:126,y:180,ad:'Microcatheter',metin:'In endovascular intervention, the device reaches the vessel through a catheter; the drawing is schematic. [[K7 s. 1135]]'},
      {x:918,y:74,ad:'Branches beyond the bifurcation',metin:'Branches beyond the occlusion; the aim is to open the vessel as early as possible. [[K7 s. 1135]]'}
    ]
  },
  servikal: {
    giris:'Until radiography excludes a cervical injury, the head is kept in the neutral position throughout airway management. [[K7 s. 1126]]',
    noktalar:[
      {x:308,y:365,ad:'Manual stabilisation',metin:'An assistant maintains the neutral position of the head with manual in-line stabilisation during airway manipulation. [[K7 s. 1126]]'},
      {x:512,y:607,ad:'Neutral head–neck axis',metin:'In a patient in whom cervical injury has not been excluded, videolaryngoscopy and in-line stabilisation usually allow intubation in this position. [[K7 s. 1126]]'}
    ]
  },
  anevrizma: {
    giris:'Identify the sac of the saccular aneurysm and the arterial bifurcation from which it arises. [[K7 s. 1129]]',
    noktalar:[
      {x:500,y:176,ad:'Saccular aneurysm sac',metin:'Rupture of this type of aneurysm is the most common cause of subarachnoid haemorrhage. [[K7 s. 1129]]'},
      {x:502,y:455,ad:'Arterial bifurcation',metin:'Aneurysms often lie at branching points of the arteries at the base of the brain, most often in the anterior part of the circle of Willis. [[K7 s. 1129]]'}
    ]
  }
};
const kl08bResimMetni = ad => '<p>'+KL08B_RESIM[ad].giris+'</p>'+KL08B_RESIM[ad].noktalar.map(n => '<p><b>'+n.ad+'</b> · '+n.metin+'</p>').join('');
const kl08bSekil = (ad, baslik, yedek = '', ayak = '') => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl08b_${ad}">${yedek || (KL08B_DALLAR[ad] || []).map(([dal,,,metin]) => '<p><b>'+dal+'</b> · '+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${ayak ? '<p class="viz-foot">'+ayak+'</p>' : ''}</div>`;
const KL08B_NAV = [
  ['travma','Severity of injury'],['havayolu','Emergency assessment'],['ameliyat','Anaesthesia in trauma'],
  ['anevrizma','Aneurysm'],['sak','Grading the haemorrhage'],['iskemi','Delayed ischaemia'],
  ['girisim','Coiling and clipping'],['avm','AVM'],['inme','Acute stroke'],['p1','Part I'],['p2','Part II'],['ozet','Summary']
];
SAYFALAR['dersler/klinik/08b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 8 · Lesson 08b', baslik:'Head injury, intracranial aneurysm, AVM and acute ischaemic stroke',
  lede:'Which finding in head injury requires action before imaging? In a bleeding aneurysm or an occluded cerebral artery, what determines the pressure target?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL08B_NAV.map(([id,ad]) => '<button type="button" data-scroll="kl08b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl08b-travma"><h2>Primary injury and preventable secondary injury</h2>
<p class="intro">In head injury, outcome is determined as much by the later development of hypoxaemia, hypercapnia, hypotension and raised intracranial pressure as by the neuronal damage at the moment of impact. [[K7 s. 1123]]</p>
${kl08bSekil('gks','Glasgow Coma Scale · select the responses and compare the total with the thresholds',KL08B_GKS.map(([ad,yanit])=>'<p><b>'+ad+'</b> · '+yanit.map((v,i)=>v+' ('+(i+1)+')').join(', ')+'. [[K7 s. 1124]]</p>').join(''),'Scoring criteria [[K7 s. 1124]] · ≤8 and 35% [[K7 s. 1123]] · persistently <8 [[K7 s. 1126]]')}
<p>Head injury contributes to up to 50% of trauma deaths. [[K7 s. 1122]] Most patients are young, and 10–40% have an associated abdominal, chest, long bone or spinal injury. [[K7 s. 1122–1123]] Patients may arrive intoxicated, and in intensive care sepsis and acute respiratory distress syndrome (ARDS) may develop. [[K7 s. 1123]]</p>
<p>The Glasgow Coma Scale (GCS) is generally related to the severity of injury and to outcome. [[K7 s. 1123]] When the GCS on admission is ≤8, mortality is about 35%. [[K7 s. 1123]] A midline shift of more than 5 mm and ventricular compression on imaging are also clearly associated with a poor prognosis. [[K7 s. 1123]]</p>
<p><b>State the time when interpreting the score.</b> The score on admission gives information about the severity of injury. [[K7 s. 1123]] For the airway decision, however, one assesses whether the low score persists, together with ventilation and the gag reflex. [[K7 s. 1126]] A GCS of exactly 8 places the patient on admission in the group associated with a poor prognosis. [[K7 s. 1123]] If this patient has hypoventilation or loss of the gag reflex, one does not wait for the score to fall further before intubating. [[K7 s. 1126]]</p>
<h3>Which lesion does the pattern of injury suggest?</h3>
<ul><li><b>Fracture.</b> A skull fracture markedly increases the likelihood of an intracranial lesion. [[K7 s. 1124]] A linear fracture is often accompanied by an epidural or subdural haematoma, and a depressed fracture by a contusion of the underlying brain. [[K7 s. 1124]] A skull base fracture may show cerebrospinal fluid (CSF) rhinorrhoea, pneumocephalus, cranial nerve palsy or a carotid–cavernous sinus fistula. [[K7 s. 1124]]</li>
<li><b>Contusion.</b> Damage may remain on the brain surface or may cause haemorrhage in the deep structures of the hemispheres or in the brainstem. [[K7 s. 1124]] Sudden deceleration can produce frontal impact (coup) and occipital countercoup (contrecoup) lesions together. [[K7 s. 1124]]</li>
<li><b>Haemorrhage and vascular injury.</b> The formation and enlargement of an epidural, subdural or intracerebral haematoma contribute to secondary injury. [[K7 s. 1123]] Epidural and subdural haematomas can occur alone, and a contusion more often accompanies a subdural haematoma. [[K7 s. 1124–1125]] Penetrating injury, traumatic vessel occlusion and dissection are also possible. [[K7 s. 1124]]</li></ul>
<p>Surgery is usually chosen for repair of a depressed fracture, evacuation of epidural, subdural and selected intracerebral haematomas, or debridement of a penetrating wound. [[K7 s. 1125]] Decompressive craniectomy makes room for the swollen brain, and the skull is reconstructed once the oedema subsides. [[K7 s. 1125]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-havayolu"><h2>Airway, neck and circulation in the emergency department</h2>
<p class="intro">While neurological and surgical assessment continues, airway patency is established, oxygenation and ventilation are ensured, the cervical spine is protected and hypotension is corrected. [[K7 s. 1125]]</p>
${kl08bSekil('servikal','Neutral head position during airway management',kl08bResimMetni('servikal'))}
<p>Obstruction and hypoventilation are common, and hypoxaemia is seen in up to 70% of patients with severe head injury. [[K7 s. 1125]] Pulmonary contusion, fat emboli and neurogenic pulmonary oedema can worsen hypoxaemia. [[K7 s. 1125]] Neurogenic oedema is attributed to marked systemic and pulmonary hypertension produced by intense sympathetic activity. [[K7 s. 1125]]</p>
${kl08bSekil('havayolu','Airway decision pathway: indication, preparation, intubation, rescue','','Decision points, doses and rescue options [[K7 s. 1125–1126]]')}
<ol><li><b>Give oxygen while assessing the airway.</b> Every patient receives supplemental oxygen, bearing in mind the effect of drugs or alcohol. [[K7 s. 1125]] Because the incidence of cervical injury can reach 10%, it is assumed to be present until excluded radiologically. [[K7 s. 1125–1126]] Hypoventilation, loss of the gag reflex or a GCS persistently below 8 requires intubation; other patients are observed closely for deterioration. [[K7 s. 1126]]</li>
<li><b>Induction.</b> All patients are considered to have a full stomach, and aspiration precautions are taken during ventilation and intubation; the protective value of the Sellick manoeuvre is disputed. [[K7 s. 1126]] After preoxygenation, propofol (1.5–3.0 mg/kg) and a rapid-acting neuromuscular blocker reduce the effect of intubation on ICP. [[K7 s. 1126]] Rocuronium is frequently used. [[K7 s. 1126]] Suxamethonium may cause a mild, transient rise in ICP in closed head injury, but securing the airway without delay takes priority. [[K7 s. 1126]]</li>
<li><b>Intubation and rescue.</b> A rigid collar makes intubation more difficult; manual in-line stabilisation and videolaryngoscopy usually allow the head to be kept neutral. [[K7 s. 1126]] A tracheal tube introducer (bougie) is kept ready. [[K7 s. 1126]] If videolaryngoscopy is difficult, a fibreoptic technique or an intubating laryngeal mask can be tried, and if attempts fail, a surgical airway is established. [[K7 s. 1126]]</li>
<li><b>Skull base fracture.</b> CSF rhinorrhoea or otorrhoea, haemotympanum, periorbital ecchymosis (raccoon eyes) or retroauricular ecchymosis (Battle sign) suggest a fracture. [[K7 s. 1126]] Blind nasal intubation and blind nasogastric tube insertion are avoided, because the tube may enter the brain through the fracture line. [[K7 s. 1126]]</li></ol>
<h3>If the patient is hypotensive, CT can wait</h3>
<p>Hypotension is almost always due to an associated injury, often intra-abdominal. [[K7 s. 1126]] In children a scalp laceration can bleed enough to cause hypovolaemia, and in spinal cord injury loss of sympathetic tone from spinal shock can lower the pressure. [[K7 s. 1126–1127]] Because a systolic pressure below 80 mmHg predicts a poor outcome, control of bleeding and correction of hypotension come before imaging and definitive neurosurgical treatment. [[K7 s. 1127]]</p>
<p>Glucose-containing and hypotonic fluids are avoided, and crystalloid and blood products are given as required. [[K7 s. 1127]] In patients with multiple injuries and massive blood loss, a massive transfusion protocol that maintains the supply of red cell concentrate, fresh frozen plasma and platelets is started. [[K7 s. 1127]] Invasive monitoring of arterial pressure, central venous pressure and ICP is valuable but must not delay diagnosis and treatment. [[K7 s. 1127]]</p>
<p>Arrhythmias and changes in the T or U wave, ST segment and QT interval on the ECG are common; these may reflect altered autonomic function without cardiac injury. [[K7 s. 1127]] The decision for surgical or medical treatment is based on clinical findings and imaging. [[K7 s. 1127]] The patient is stabilised first, and monitoring of the critically ill patient continues during imaging. [[K7 s. 1127]]</p>
<p>A restless or uncooperative patient may need general anaesthesia for imaging. [[K7 s. 1127]] Giving sedation without securing the airway can cause aspiration and, through hypercapnia or hypoxaemia, a further rise in ICP. [[K7 s. 1127]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-ameliyat"><h2>Preserving perfusion in trauma surgery</h2>
<p class="intro">The aim during anaesthesia is to limit rises in ICP by preserving cerebral perfusion; in a rapidly deteriorating patient, setting up invasive monitors must not delay surgical decompression. [[K7 s. 1127]]</p>
${kl08bSekil('basinc','From the monitor trace to cerebral perfusion pressure','','Waveforms and pressure values are schematic; CPP = MAP − ICP, target 70–110 mmHg [[K7 s. 1128]]')}
<p>ICP monitoring is usually indicated if there is a large contusion, a mass lesion, intracerebral haemorrhage or oedema on imaging. [[K7 s. 1125]] Monitoring is also considered when a non-neurosurgical procedure is planned in a patient with signs of intracranial hypertension. [[K7 s. 1125]] A sustained ICP above 60 mmHg is associated with severe disability or death. [[K7 s. 1125]]</p>
<p>Threatened herniation requires urgent neurosurgical intervention. [[K7 s. 1125]] Randomised trials have not shown early high-dose glucocorticoid therapy to be effective, and hypothermia has not improved survival either. [[K7 s. 1125]] For the approach to mass lesions see the <a href="#/dersler/klinik/08a">lesson on intracranial hypertension</a>, and for the physiology of perfusion see the <a href="#/dersler/fizyoloji/48">lesson on cerebral blood flow</a>.</p>
<ul><li><b>Pressure and ventilation.</b> The book gives a cerebral perfusion pressure range of 70–110 mmHg for head injury surgery. [[K7 s. 1128]] In hypertension, an induction agent can be added; if there is no hypercapnia, the inhalational agent can be increased, or an antihypertensive given. [[K7 s. 1128]] With tachycardia, esmolol is usually effective, and vasodilators are avoided until the dura is opened. [[K7 s. 1128]] To avoid excessively reducing oxygen delivery, hyperventilation that lowers PaCO₂ below 35 mmHg is avoided unless there are signs of impending herniation. [[K7 s. 1128]]</li>
<li><b>Coagulation and pulmonary function.</b> In severe brain injury a large amount of brain thromboplastin is released, and disseminated intravascular coagulation or ARDS is sometimes seen. [[K7 s. 1128]] Aspiration and neurogenic oedema can also impair lung function. [[K7 s. 1128]] When positive end-expiratory pressure (PEEP) is applied, ICP monitoring helps to assess the adequacy of cerebral perfusion pressure. [[K7 s. 1128]]</li>
<li><b>Polyuria and the gastrointestinal tract.</b> Inappropriately dilute and copious urine, especially after pituitary injury, suggests diabetes insipidus. [[K7 s. 1128]] Other possible causes of polyuria are excluded, and the diagnosis is confirmed with urine and serum osmolality. [[K7 s. 1128]] In patients not receiving prophylaxis, gastrointestinal bleeding from stress ulcers is common. [[K7 s. 1128]]</li>
</ul>
${kl08bSekil('derlenme','Can the tracheal tube be removed when surgery ends?','','Decision factors [[K7 s. 1128]]')}
</section>

<section class="wrap blk ders-sec" id="kl08b-anevrizma"><h2>How is a saccular aneurysm recognised?</h2>
<p class="intro">Cerebral aneurysms typically form at the bifurcations of the arteries at the base of the brain, most of them in the anterior part of the circle of Willis. [[K7 s. 1129]]</p>
${kl08bSekil('anevrizma','Sites of saccular aneurysms in the circle of Willis',kl08bResimMetni('anevrizma'),'View from below, schematic. ACA/MCA/PCA: anterior/middle/posterior cerebral artery · ACoA/PCoA: anterior/posterior communicating artery · ICA: internal carotid · SCA: superior cerebellar artery · III: oculomotor nerve [[K7 s. 1129]]')}
${kl08bSekil('anevrizma_res','Aneurysm and neighbouring structures at the base of the brain',kl08bResimMetni('willis'),'Schematic drawing, not to scale.')}
<p>Saccular aneurysm and arteriovenous malformation (AVM) are common causes of non-traumatic intracranial haemorrhage. [[K7 s. 1129]] Elective surgery to prevent haemorrhage, or urgent surgery or interventional neuroradiological treatment to prevent post-haemorrhage complications, may be chosen. [[K7 s. 1129]] Haemorrhages due to hypertension, sickle cell disease or vasculitis are usually treated medically. [[K7 s. 1129]]</p>
<ul><li><b>Frequency.</b> Some estimates put the frequency of saccular aneurysm at 5%, and only a small proportion develop complications. [[K7 s. 1129]] About 10–30% of patients have more than one aneurysm. [[K7 s. 1129]]</li>
<li><b>The cost of rupture.</b> Rupture of a saccular aneurysm is the most common cause of subarachnoid haemorrhage (SAH), with an acute mortality of about 10%. [[K7 s. 1129]] About 25% of those who survive the first bleed die of delayed complications in the following three months, and up to 50% of survivors are left with a neurological deficit. [[K7 s. 1129]] The aim is to prevent rupture, but most patients present after rupture. [[K7 s. 1129]]</li>
<li><b>Before rupture.</b> In an enlarging aneurysm, the most common complaint is headache and the most common examination finding is third cranial nerve palsy. [[K7 s. 1129]] Brainstem dysfunction, visual field loss, trigeminal involvement, cavernous sinus syndrome, seizures and hypothalamic–pituitary dysfunction may also be seen. [[K7 s. 1129]]</li>
<li><b>From diagnosis to intervention.</b> The most commonly used methods are magnetic resonance imaging, angiography and helical CT angiography. [[K7 s. 1129]] For coiling or clipping, the patient is taken to the operating theatre, or more often to the hybrid suite. [[K7 s. 1129]] Most patients diagnosed before rupture are aged 40–60 and otherwise healthy. [[K7 s. 1129]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-sak"><h2>Grading the haemorrhage after rupture</h2>
<p class="intro">The typical onset is a sudden, severe headache, often accompanied by nausea and vomiting, without focal neurological deficit. [[K7 s. 1130]]</p>
<div class="tbl-wrap"><table class="tbl kl08b-tablo"><thead><tr><th>Grade</th><th>Hunt–Hess (clinical)</th><th>WFNS (GCS, motor deficit)</th><th>Fisher (CT)</th></tr></thead><tbody>${KL08B_OLCEK['Hunt–Hess'].map(([d,m],i)=>'<tr><th>'+d+'</th><td>'+m+'</td><td>'+KL08B_OLCEK.WFNS[i][1]+'</td><td>'+(KL08B_OLCEK.Fisher[i] ? '<b>'+KL08B_OLCEK.Fisher[i][0]+'</b> · '+KL08B_OLCEK.Fisher[i][1] : '—')+'</td></tr>').join('')}</tbody></table></div>
${kl08bSekil('olcek','WFNS map and Fisher CT appearance','<p>The grade definitions are in the table above. [[K7 s. 1130–1131]]</p>','The CT slice and thickness scale are schematic; grades [[K7 s. 1130–1131]]')}
<p>A sudden rise in ICP can rapidly lower cerebral perfusion pressure and cause transient loss of consciousness. [[K7 s. 1130]] If ICP does not fall quickly after the initial rise, the patient usually dies. [[K7 s. 1130]] A large clot can cause focal signs, while a small bleed may present only with mild headache, vomiting and neck stiffness. [[K7 s. 1130]]</p>
<p>The Hunt–Hess and World Federation of Neurosurgical Societies (WFNS) scales grade the clinical severity of the haemorrhage. [[K7 s. 1130]] The motor deficit criterion of the WFNS table excludes cranial neuropathies and includes dysphasia. [[K7 s. 1131]] The Fisher grade uses the blood load on CT and is described in the book as the best predictor of the likelihood of vasospasm and of outcome. [[K7 s. 1130]]</p>
<h3>From examination to grade</h3>
<ul><li><b>Hunt–Hess.</b> In a patient with headache and neck stiffness, a cranial nerve palsy alone does not exclude grade II. [[K7 s. 1130]] Finding drowsiness, confusion or a mild focal deficit suggests grade III. [[K7 s. 1130]]</li>
<li><b>WFNS.</b> When the GCS is 14, reporting the total score alone is not enough; an accompanying motor deficit changes the grade from II to III. [[K7 s. 1131]] When the GCS falls to the 7–12 range, both the presence and the absence of a motor deficit are consistent with grade IV. [[K7 s. 1131]]</li>
<li><b>Fisher.</b> A vertical blood layer of exactly 1 mm is grade 2, and one exceeding 1 mm meets the criterion for grade 3. [[K7 s. 1131]] A local clot is also sufficient for grade 3. [[K7 s. 1131]] Diffuse subarachnoid blood, or no subarachnoid blood at all, together with a clot in the ventricle or brain parenchyma is consistent with grade 4. [[K7 s. 1131]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-iskemi"><h2>Delayed cerebral ischaemia after SAH</h2>
<p class="intro">Delayed cerebral ischaemia occurs in 30% of patients, usually 4–14 days after the haemorrhage, and is an important cause of death and morbidity. [[K7 s. 1131]]</p>
${kl08bSekil('iskemi','Vasospasm: vessel narrowing, Doppler velocity and tissue oxygen','','Velocity, ratio and tissue PO₂ are representative of the degree of narrowing (ICA velocity assumed to be 50 cm/s); the thresholds are from the book: 200 cm/s, 3, 20 mmHg [[K7 s. 1132]]')}
<p>Recurrent aneurysm rupture and hydrocephalus are also delayed complications. [[K7 s. 1131]] Because the distribution of arterial spasm often does not coincide with the areas of infarction, other mechanisms are also considered. [[K7 s. 1131]] Clinical findings depend on the severity of ischaemia and infarction and on the distribution of the affected vessels. [[K7 s. 1132]]</p>
<ul><li><b>Cortical spreading depolarisation.</b> A wave of neuronal depolarisation advancing through grey matter is followed by inhibition. [[K7 s. 1131–1132]] The wave can increase or decrease cerebral blood flow, and in the injured brain the inadequate perfusion that follows can cause ischaemia. [[K7 s. 1132]] NMDA receptor antagonists such as ketamine can modulate these waves. [[K7 s. 1132]]</li>
<li><b>Microthrombosis.</b> SAH is thought to contribute to platelet activation and to the formation of microthrombi that can lead to ischaemia. [[K7 s. 1132]]</li>
<li><b>Symptomatic vasospasm.</b> The calcium channel antagonist nimodipine is used to reduce the effects of delayed ischaemia after SAH. [[K7 s. 1132]] If the response is inadequate, the traditional triple-H approach combines volume expansion, haemodilution and induced hypertension. [[K7 s. 1132]] Reviews cited in the book question hypervolaemia, recommend maintaining euvolaemia and note that hypertension may be the most useful component. [[K7 s. 1132]] Milrinone has been proposed to increase flow but is not standard treatment. [[K7 s. 1132]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-girisim"><h2>Rebleeding and ischaemia in aneurysm intervention</h2>
<p class="intro">In both coiling and open surgery, the aim of anaesthesia is to prevent rupture or rebleeding and to avoid conditions that favour ischaemia or vasospasm. [[K7 s. 1133]]</p>
${kl08bSekil('girisim','Pressure difference across the aneurysm sac: coil, dura closed, dura open','','Pressure values are schematic; difference = MAP − ICP [[K7 s. 1133–1134]]')}
<ul><li><b>Initial examination.</b> Neurological findings are recorded, and hypertension, renal disease, heart disease and ischaemic cerebrovascular disease are sought. [[K7 s. 1132]] The ECG changes common after SAH do not in themselves indicate underlying heart disease. [[K7 s. 1132]] A rise in troponin is associated with myocardial injury and may predict a poor outcome; stress-related cardiomyopathy may also be seen. [[K7 s. 1132–1133]]</li>
<li><b>Premedication.</b> In most patients who are awake after rupture and have normal ICP, sedation given to prevent rebleeding is continued until induction. [[K7 s. 1133]] If ICP remains raised, premedication is limited or omitted to avoid hypercapnia. [[K7 s. 1133]]</li>
<li><b>Blood and circulation.</b> Because rupture or rebleeding can cause fatal blood loss, blood must be immediately available before surgery starts. [[K7 s. 1133]] Intra-arterial pressure monitoring is useful, and sudden rises in pressure during intubation and surgical stimulation are prevented. [[K7 s. 1133]] Judicious volume loading helps to provide adequate depth of anaesthesia without excessively lowering the pressure. [[K7 s. 1133]] In patients taking a calcium channel blocker, an angiotensin receptor blocker or an ACE inhibitor, systemic vasodilatation and reduced resistance predispose to hypotension. [[K7 s. 1133]] In the neuroradiology suite too, the team must be ready to monitor and alter pressure as in open surgery. [[K7 s. 1133]]</li></ul>
<p>Controlled hypotension has been used to facilitate clipping by reducing the mean arterial pressure and the transmural tension in the aneurysm wall. [[K7 s. 1133–1134]] The likelihood of rupture or rebleeding may fall, and if bleeding occurs, blood loss may be limited and the surgical view improved. [[K7 s. 1134]] Slight head elevation and a volatile anaesthetic used together increase the effect of hypotensive drugs. [[K7 s. 1134]]</p>
<p>In an unintended rupture, the surgeon may request temporary hypotension to control the bleeding. [[K7 s. 1134]] Neurophysiological monitoring can be used to detect possible ischaemia while the clip is applied, and hypothermic circulatory arrest is rarely used for large basilar artery aneurysms. [[K7 s. 1134]] If neurological status permits, most patients are extubated at the end of surgery, and rapid emergence allows a neurological examination in the operating theatre before transfer to intensive care. [[K7 s. 1134]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-avm"><h2>AVM: from feeding vessel to emergence</h2>
<p class="intro">An arteriovenous malformation is a developmental disorder that forms arteriovenous fistulae and usually enlarges over time. [[K7 s. 1134]]</p>
${kl08bSekil('avm','AVM: feeding artery, nidus, draining vein and treatment stages','','Schematic [[K7 s. 1134–1135]]')}
<p>An AVM can become symptomatic at any age; haemorrhage is most common between the ages of 10 and 30 and is intracerebral more often than subarachnoid. [[K7 s. 1134]] Headache and seizures are also common presentations. [[K7 s. 1134]] High blood flow with low vascular resistance can rarely lead to high-output heart failure. [[K7 s. 1134]]</p>
<p>During embolisation, unintended embolisation of arteries supplying normal brain, systemic embolism or pulmonary embolism may occur. [[K7 s. 1134]] After resection, altered autoregulation in the remaining normal brain can lead to hyperaemia and swelling. [[K7 s. 1134–1135]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-inme"><h2>Acute ischaemic stroke before and after the vessel is opened</h2>
<p class="intro">In occlusion of a proximal large cerebral artery, randomised trials have shown that urgent endovascular intervention markedly improves outcome compared with thrombolysis alone. [[K7 s. 1135]]</p>
${kl08bSekil('inme','How do tPA and recanalisation change the pressure target?','','The time axis and the zone of relative hypertension are schematic (the book gives no figures); pressure targets [[K7 s. 1135]]')}
${kl08bSekil('inme_res','Mechanical thrombectomy in the middle cerebral artery',kl08bResimMetni('trombektomi'),'Schematic drawing, not to scale.')}
<p>The treatment options are endovascular intervention, thrombolysis with tPA, or both together. [[K7 s. 1135]] Under the principle “time is brain”, the aim is the earliest possible revascularisation, and preparations such as arterial line placement should not delay endovascular treatment. [[K7 s. 1135]] Without treatment the risk of death and disability is immediate, and the authors state that these patients meet the criteria for ASA physical status 5E. [[K7 s. 1135]]</p>
<p>In later analyses of the early trials, general anaesthesia during endovascular embolectomy was associated with worse outcomes than sedation and monitoring. [[K7 s. 1135]] Nevertheless, many centres prefer general anaesthesia, and many patients need it. [[K7 s. 1135]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl08b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="kl08b-vaka"><h3>Case opening</h3><p>A patient presents with a sudden, severe headache and vomiting, with no obvious focal deficit. [[K7 s. 1130]] You suspect aneurysm rupture. How do you report the severity of the haemorrhage, and how do you prepare for coiling?</p></div>
<details><summary>Answer outline</summary><ol>
<li>I document the level of consciousness and the findings on neurological examination, and report the clinical severity with Hunt–Hess or WFNS and the distribution of blood on CT with the Fisher grade. [[K7 s. 1130–1132]]</li>
<li>I look for associated cardiac, renal and cerebrovascular disease and assess a rise in troponin for possible myocardial injury. [[K7 s. 1132]] I plan sedation according to ICP. [[K7 s. 1133]]</li>
<li>I have blood ready, monitor arterial pressure, and prevent a sudden rise at intubation and an excessive fall with anaesthesia. [[K7 s. 1133]] I discuss heparin, contrast, the target activated clotting time and any need for protamine with the team. [[K7 s. 1133]]</li>
<li>At emergence I assess neurological status. [[K7 s. 1134]] During follow-up I watch for rebleeding, hydrocephalus and delayed ischaemia. [[K7 s. 1131]]</li></ol></details>
<p><b>Draw/Explain.</b> Draw the two branches leading to WFNS II and III with the same GCS, then explain how a thin layer of blood and a local clot on CT are each graded on the Fisher scale. [[K7 s. 1131]]</p>
<details><summary>Additional questions</summary><ul><li>Why does premedication change if ICP is high?</li><li>How does a rapid fall in ICP before the dura is opened facilitate rebleeding?</li><li>Which mechanisms could explain persistence of the clinical picture after SAH despite angiographic improvement?</li></ul></details></section>
<section class="wrap blk ders-sec" id="kl08b-ozet"><h2>Summary</h2><ul>
<li>In trauma, ensure oxygenation, protect the cervical spine and restore circulation during neurological assessment. [[K7 s. 1125]]</li>
<li>In SAH, assess clinical severity and the blood load on CT separately; mechanisms other than vasospasm can also contribute to delayed ischaemia. [[K7 s. 1130–1132]]</li>
<li>In AVM resection, be prepared for blood loss, and afterwards for hyperaemia and hypertension on emergence. [[K7 s. 1134–1135]]</li>
<li>In ischaemic stroke, do not delay opening the vessel, and guide blood pressure management by tPA use and recanalisation status. [[K7 s. 1135]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08b"></div>
<nav class="kl08b-gecis" aria-label="Lesson navigation"><a href="#/dersler/klinik/08a">← Intracranial hypertension, supratentorial masses and posterior fossa surgery</a><a href="#/dersler/klinik/08c">Next: Spine surgery and pituitary tumour resection →</a></nav></section>`
};
