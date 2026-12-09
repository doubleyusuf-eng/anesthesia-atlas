VERI.sorular = VERI.sorular || {};
VERI.sorular['kl16b-1'] = {
  no: 1,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Evaluate perioperative management in head and neck cancer surgery.',
  kaynak: '[[K7 s. 1478–1484]]',
  onermeler: [
    {
      t: 'Rocuronium should be preferred to facilitate intubation when a Medtronic Xomed NIM endotracheal tube is used.',
      d: false,
      n: 'Non-depolarising muscle relaxants are contraindicated because they interfere with EMG nerve integrity monitoring; suxamethonium or propofol without a relaxant may be used for intubation. [[K7 s. 1481–1482]]'
    },
    {
      t: 'If a radial forearm flap is planned, neither an arterial catheter nor an intravenous cannula should be placed in the donor arm.',
      d: true,
      n: 'Arterial and venous cannulation are avoided in the operative arm from which the radial forearm flap will be taken. [[K7 s. 1479]]'
    },
    {
      t: 'If electrocautery is to be used during tracheostomy, FiO₂ should be lowered to 30% or less, if possible, at entry into the trachea.',
      d: true,
      n: 'FiO₂ is lowered to 30% or less on entering the trachea to reduce the risk of an airway fire; the easiest approach is not to use cautery to enter the trachea. [[K7 s. 1482]]'
    },
    {
      t: 'Use of vasoconstrictor agents should be minimised after microvascular free flap anastomosis.',
      d: true,
      n: 'After the anastomosis, blood pressure is kept at the patient\'s baseline; vasoconstrictors such as phenylephrine are minimised because they may reduce flap perfusion. [[K7 s. 1483]]'
    },
    {
      t: 'After bilateral neck dissection, the hypoxic ventilatory drive is markedly increased.',
      d: false,
      n: 'Bilateral neck dissection can denervate the carotid sinuses and carotid bodies, causing postoperative hypertension and loss of the hypoxic drive. [[K7 s. 1483]]'
    }
  ]
};

VERI.sorular['kl16b-2'] = {
  no: 2,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Evaluate the statements on maxillofacial surgery, ear surgery and oral procedures.',
  kaynak: '[[K7 s. 1485–1490]]',
  onermeler: [
    {
      t: 'Le Fort II and III fractures may coexist with a skull base fracture, which is a contraindication to nasal intubation.',
      d: true,
      n: 'In Le Fort II and III fractures, nasal intubation must be considered carefully because of a possible associated skull base fracture. [[K7 s. 1485]][[K7 s. 1487]]'
    },
    {
      t: 'In tympanoplasty, stopping nitrous oxide after the graft is placed does not change middle ear pressure.',
      d: false,
      n: 'After the graft is placed the middle ear becomes a closed space; if N₂O is stopped, negative middle ear pressure develops and may displace the graft. [[K7 s. 1489]]'
    },
    {
      t: 'Deep neuromuscular block is recommended during acoustic neuroma resection to protect the facial nerve.',
      d: false,
      n: 'Intraoperative paralysis makes it impossible to identify the facial nerve by direct nerve stimulation; it should not be used without discussion with the surgeon. [[K7 s. 1489]]'
    },
    {
      t: 'In middle ear surgery, induction and maintenance with propofol reduce postoperative nausea and vomiting.',
      d: true,
      n: 'Induction and maintenance with propofol have been shown to reduce PONV in middle ear surgery; prophylaxis with dexamethasone and a 5-HT₃ receptor antagonist should also be considered. [[K7 s. 1490]]'
    },
    {
      t: 'In adults undergoing minor oral surgical procedures, up to 20 mL of 2% lidocaine with 1:100 000 adrenaline can generally be given safely.',
      d: false,
      n: 'Most oral surgeons use 2% lidocaine with 1:100 000 adrenaline in volumes not exceeding 12 mL, and 0.5% bupivacaine with 1:200 000 adrenaline in volumes not exceeding 8 mL, in adults. [[K7 s. 1490]]'
    }
  ]
};

VERI.sorular['kl16b-3'] = {
  no: 3,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Evaluate emergencies after head and neck surgery and the case of bleeding after sinus surgery.',
  kaynak: '[[K7 s. 1483–1493]]',
  onermeler: [
    {
      t: 'Asymptomatic hypocalcaemia after thyroidectomy requires urgent intravenous calcium salts.',
      d: false,
      n: 'Symptomatic hypocalcaemia is a medical emergency and is treated with intravenous calcium salts; asymptomatic hypocalcaemia can be treated with oral calcium preparations. [[K7 s. 1484]]'
    },
    {
      t: 'In a bleeding patient who is awake after endoscopic sinus surgery, can cough and swallow, and shows no sign of aspiration, sedation should be avoided.',
      d: true,
      n: 'Sedation is avoided so that airway reflexes are not impaired; the head of the bed is raised, systolic hypertension is treated aggressively and the surgeon is informed. [[K7 s. 1492]]'
    },
    {
      t: 'In a patient returned to theatre for uncontrolled bleeding after sinus surgery, the preferred technique is rapid sequence induction.',
      d: true,
      n: 'The patient now has a full stomach, is hypovolaemic and may be more difficult to intubate; after the hypovolaemia is corrected, rapid sequence induction with agents such as ketamine or etomidate is preferred. [[K7 s. 1492]]'
    },
    {
      t: 'In uncontrolled epistaxis, ligation of the internal maxillary artery and anterior ethmoid artery may be required.',
      d: true,
      n: 'The arterial supply of the nose comes from the internal maxillary artery and the anterior ethmoid artery; ligation may be required if epistaxis cannot be stopped. [[K7 s. 1493]]'
    },
    {
      t: 'In a patient undergoing intermaxillary fixation, removal of the throat pack must be confirmed both before fixation and before extubation.',
      d: true,
      n: 'Extubating a patient whose jaws are wired shut and whose throat pack has been left in place causes life-threatening obstruction; confirm pack removal at both stages. [[K7 s. 1488]]'
    }
  ]
};

const KL16B_NAV = [
  ['kanser', 'Head and neck cancer'],
  ['sinir', 'Nerve monitoring and tracheostomy'],
  ['maksi', 'Maxillofacial surgery'],
  ['kulak', 'Ear surgery'],
  ['oral', 'Oral procedures'],
  ['olgu', 'Case discussion'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl16bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl16b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/16b'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 16 · Lesson 16b',
  baslik: 'Head and neck cancer, maxillofacial surgery and ear surgery',
  lede: 'How do you secure the airway in an irradiated neck? Why is a muscle relaxant avoided when using a NIM tube, when is the nasal route risky in Le Fort fractures, and how does nitrous oxide affect a middle ear graft? [[K7 s. 1478–1490]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL16B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl16b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl16b-kanser"><h2>Head and neck cancer surgery: assessment, airway and preparation</h2>
<p class="intro">Head and neck cancer operations call for a comprehensive perioperative plan because of long operating times, an airway distorted by obstructing tumour or radiotherapy, a high burden of cardiopulmonary comorbidity, and the need for microsurgical reconstruction. [[K7 s. 1477–1479]]</p>
${kl16bSekil('havayolu', 'Airway decision flow: head and neck cancer', 'Choose a step: how does the choice of induction technique depend on whether surgery will end with a tracheostomy and whether the patient can cooperate? [[K7 s. 1478]]', 'The options in the book are arranged as a decision flow; vascular access and warming are in the card below.')}
<p>Head and neck cancer surgery includes procedures such as laryngectomy, glossectomy, pharyngectomy, parotidectomy, hemimandibulectomy and radical neck dissection. [[K7 s. 1477]] An endoscopic examination is often performed after induction of anaesthesia before these operations. [[K7 s. 1477]] If a tracheostomy is planned, its timing depends on the degree of preoperative airway compromise. [[K7 s. 1477]] Some procedures involve extensive reconstructive surgery, such as free microvascular muscle flap transfer, which requires a long operating time. [[K7 s. 1477–1478]]</p>
<h3>Patient profile, comorbidities and ERAS preparation</h3>
<p>The typical patient presenting for head and neck cancer surgery is elderly and has often used tobacco and alcohol heavily for many years; patients without a history of heavy tobacco and alcohol use are usually infected with human papillomavirus (HPV). [[K7 s. 1478]] Common comorbid conditions include chronic obstructive pulmonary disease (COPD), coronary artery disease, hypertension, diabetes, alcoholism and malnutrition. [[K7 s. 1478]] These patients benefit from an enhanced recovery after surgery (ERAS) programme, which includes correcting the nutritional deficit over several days before surgery and hydration with a carbohydrate–protein drink in the 24 hours before surgery. [[K7 s. 1478]]</p>
<h3>Airway strategy and preparation before induction</h3>
<p>Airway management may be made difficult by abnormal airway anatomy, which can include an obstructing lesion, or by preoperative radiotherapy that has made the airway structures fibrotic and distorted their shape. [[K7 s. 1478]] If there is concern about possible airway problems, intravenous induction is avoided and a safe alternative is chosen according to the patient's ability to cooperate. [[K7 s. 1478]]</p>
<div class="cols">
  <div class="card"><h4>Airway options</h4><ul>
    <li><b>Cooperative patient.</b> Awake direct or fibreoptic laryngoscopy may be preferred. [[K7 s. 1478]]</li>
    <li><b>Non-cooperative patient.</b> Inhalation induction with preservation of spontaneous ventilation can be followed by direct or fibreoptic intubation. [[K7 s. 1478]]</li>
    <li><b>Elective tracheostomy.</b> Because many head and neck cancer operations already end with a temporary or permanent tracheostomy, elective tracheostomy under local anaesthesia before induction of general anaesthesia is often a prudent option. [[K7 s. 1478]]</li>
    <li><b>Emergency tracheostomy preparation.</b> In every operation in which a difficult airway is known or suspected and a tracheostomy has not been performed before induction, appropriate equipment and competent personnel for emergency tracheostomy must be immediately available during induction of anaesthesia. [[K7 s. 1478]]</li>
  </ul></div>
  <div class="card"><h4>Intraoperative vascular access, monitoring and warming</h4><ul>
    <li><b>Arterial cannulation and peripheral lines.</b> Because of the long duration of the procedures, significant blood loss and frequent cardiopulmonary comorbidity, arterial cannulation may be used for blood pressure monitoring and intermittent laboratory sampling; at least two large-bore intravenous lines should be placed. [[K7 s. 1478–1479]]</li>
    <li><b>Central venous access.</b> If a central venous line is considered necessary, the surgeon should be consulted to make sure that the planned internal jugular or subclavian approach will not interfere with the surgical procedures; antecubital or femoral veins are reasonable alternatives. [[K7 s. 1479]]</li>
    <li><b>Radial forearm flap restriction.</b> If a radial forearm flap is planned, neither an arterial catheter nor an intravenous cannula should be placed in the donor arm. [[K7 s. 1479]]</li>
    <li><b>Checks before draping and normothermia.</b> Because the arms are typically tucked at the sides, the arterial and intravenous lines in the upper extremities must be confirmed to be working before the sterile surgical drapes are applied. [[K7 s. 1479]] A urinary catheter with temperature monitoring is preferably inserted and a forced-air warming blanket is used to maintain normal body temperature, because intraoperative hypothermia and the resulting vasoconstriction can compromise perfusion of the microvascular free flap. [[K7 s. 1479]]</li>
  </ul></div>
</div>
<p><a href="#/dersler/klinik/02d">Surgical airway and difficult airway management →</a></p></section>

<section class="wrap blk ders-sec" id="kl16b-sinir"><h2>Nerve monitoring, tracheostomy and intraoperative management</h2>
<p class="intro">In anterior neck and parotid operations, protection of the cranial and laryngeal nerves may require restriction of neuromuscular block; the transition to tracheostomy is a critical phase in which the team must manage both the risk of airway fire and the gas leak during ventilation. [[K7 s. 1479–1484]]</p>
${kl16bSekil('nim', 'Vagus branches, NIM tube, tracheostomy and free flap', 'Follow the five steps: vagus branches, position of the NIM electrodes, effect of non-depolarising block on the EMG, transition to tracheostomy, and free flap perfusion. [[K7 s. 1479–1483]]', 'Anatomy, EMG trace and flow rates are schematic.')}
<p>In anterior neck operations, surgeons increasingly use intraoperative nerve integrity monitoring (NIM) to help protect the superior laryngeal, recurrent laryngeal and vagus nerves (cranial nerve X), and the anaesthetist may be asked to place a special nerve integrity monitoring endotracheal tube (Medtronic Xomed NIM endotracheal tube). [[K7 s. 1479]] During neck dissection, thyroidectomy or parotidectomy, the surgeon may ask that neuromuscular blockers (NMBs) not be given, so that nerves such as the spinal accessory or facial nerve can be identified and preserved by direct nerve stimulation. [[K7 s. 1482]]</p>
<h3>Branches of the vagus nerve and rules for the NIM endotracheal tube</h3>
<p>The vagus nerve arises from the medulla oblongata, branches at the superior and inferior vagal ganglia in the neck, and gives off the pharyngeal plexus of the vagus as its first major branch. [[K7 s. 1480]] It then gives off the superior laryngeal nerve, which divides into the internal and external laryngeal nerves, and then the recurrent laryngeal nerve, after which it supplies autonomic motor and sensory fibres to the thoracic and abdominal viscera further down. [[K7 s. 1480–1481]]</p>
<div class="tbl-wrap"><table class="tbl kl16b-tbl"><thead><tr><th>Nerve / Branch</th><th>Anatomical course and function</th><th>Consequence of injury</th></tr></thead><tbody>
<tr><td>Superior laryngeal · internal branch</td><td>Provides sensory innervation of the laryngeal mucosa above the vocal cords [[K7 s. 1480]]</td><td>The book gives no separate finding; superior laryngeal nerve injury can cause hoarseness and reduced voice volume [[K7 s. 1480]]</td></tr>
<tr><td>Superior laryngeal · external branch</td><td>Innervates the inferior pharyngeal constrictor muscles and the cricothyroid muscle; contraction of the cricothyroid raises voice pitch by lengthening, tensing and adducting the vocal folds [[K7 s. 1480]]</td><td>At risk in anterior neck and especially thyroid surgery; can cause hoarseness and reduced voice volume [[K7 s. 1480]]</td></tr>
<tr><td>Recurrent laryngeal nerve</td><td>Innervates all laryngeal muscles except the cricothyroid, responsible for phonation and glottic opening; passes just behind the thyroid gland [[K7 s. 1480]]</td><td>The nerve at highest risk of injury in thyroid surgery; unilateral injury can cause a voice change or hoarseness, and bilateral injury aphonia and respiratory distress [[K7 s. 1480]]</td></tr>
</tbody></table></div>
<p>When the Medtronic Xomed NIM electromyographic (EMG) tube is placed, suxamethonium should be used for intubation, or no relaxant should be given at all, as with a propofol-based approach without a muscle relaxant, and the tube should be fixed in the midline. [[K7 s. 1481–1482]] If a lubricant is used, it must never contain local anaesthetic. [[K7 s. 1481]] A slightly larger endotracheal tube should be chosen to facilitate mucosal contact with the electrodes, and the electrode band of the NIM tube should be placed at the level of the vocal cords. [[K7 s. 1481–1482]] Because nerve integrity is monitored by continuous EMG activity (Medtronic Xomed NIM-Response 3.0), non-depolarising muscle relaxants interfere with EMG monitoring and are contraindicated. [[K7 s. 1482]]</p>
<h3>Steps of tracheostomy</h3>
<ol>
  <li><b>Suction and fire prevention.</b> Just before the trachea is entered surgically, the endotracheal tube and hypopharynx are thoroughly suctioned to limit aspiration of blood and secretions; if electrocautery is used during dissection, FiO₂ is lowered to 30% or less if possible on entering the trachea to reduce the risk of fire, but the easiest approach is for the surgeon not to use electrocautery to enter the trachea. [[K7 s. 1482]]</li>
  <li><b>Cuff deflation and withdrawal.</b> When dissection has reached the trachea, the cuff of the endotracheal tube is deflated to prevent it from being punctured by the scalpel; when the tracheal wall is incised, the endotracheal tube is withdrawn so that its tip lies just cephalad to the incision (ventilation is difficult at this point because of the large leak through the tracheal incision). [[K7 s. 1482]]</li>
  <li><b>Placement and confirmation of the new tube.</b> A sterile cuffed tracheostomy tube is placed in the trachea, its cuff is inflated, and it is connected to a sterile extension of the breathing circuit; as soon as correct placement is confirmed by capnography and bilateral chest auscultation, the original endotracheal tube can be removed completely. [[K7 s. 1482]]</li>
  <li><b>High-pressure alarm after the procedure.</b> An increase in peak inspiratory pressure (PIP) immediately after tracheostomy usually indicates an incorrectly positioned tube, bronchospasm, debris or secretions in the trachea, or, rarely, pneumothorax. [[K7 s. 1482]]</li>
</ol>
<h3>Maintenance, free flap, transfusion and postoperative complications</h3>
<ul>
  <li><b>Cerebral perfusion and head-up position.</b> Moderate controlled hypotension can be useful to limit blood loss; however, when the tumour invades the carotid artery or jugular vein (jugular invasion can raise cerebral venous pressure), moderate hypotension can compromise cerebral perfusion. [[K7 s. 1482]] If head-up tilt is used, the arterial pressure transducer should be zeroed at brain level (external auditory meatus) to determine cerebral perfusion pressure most accurately; head-up tilt also increases the risk of venous air embolism. [[K7 s. 1482–1483]]</li>
  <li><b>Microvascular free flap perfusion.</b> After re-anastomosis of the free flap, blood pressure should be kept at the patient's baseline. [[K7 s. 1483]] Because flap perfusion may be reduced by vasoconstriction, the use of vasoconstrictor agents such as phenylephrine should be minimised; similarly, vasodilators such as sodium nitroprusside or hydralazine should be avoided so as not to lower graft perfusion pressure. [[K7 s. 1483]]</li>
  <li><b>Transfusion and fluid balance.</b> Transfusion decisions should balance the patient's immediate surgical risks against the possibility that transfusion-related immunosuppression increases the cancer recurrence rate. [[K7 s. 1483]] In microvascular free flaps, rheological factors make a moderately low haematocrit (27–30%) desirable; to optimise graft perfusion in the postoperative period, excessive diuresis should be avoided during free flap surgery. [[K7 s. 1483]]</li>
  <li><b>Cardiovascular instability.</b> In radical neck dissection, manipulation of the carotid sinus and stellate ganglion has been associated with wide swings in blood pressure, bradycardia, arrhythmias, sinus arrest and prolonged QT intervals; local anaesthetic infiltration of the carotid sheath usually alleviates these problems. [[K7 s. 1483]] Bilateral neck dissection, on the other hand, can lead to postoperative hypertension and loss of the hypoxic ventilatory drive through denervation of the carotid sinuses and carotid bodies. [[K7 s. 1483]]</li>
  <li><b>Postoperative airway threats and hypoparathyroidism.</b> The main postoperative complications are hypocalcaemia due to acute hypoparathyroidism, and threats to airway integrity from bleeding, haematoma formation, and bilateral vocal cord paralysis with stridor resulting from bilateral recurrent laryngeal nerve injury. [[K7 s. 1483]] Postoperative hypoparathyroidism, resulting from injury to the parathyroid glands or their blood supply during thyroidectomy or neck dissection, or from intentional or unintentional removal of all four glands, occurs in up to 49% of thyroidectomy patients as a transient and up to 33% as a permanent condition. [[K7 s. 1483–1484]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl kl16b-tbl"><thead><tr><th>Postoperative hypocalcaemia</th><th>Clinical features (depending on rate and severity)</th><th>Management</th></tr></thead><tbody>
<tr><td>Acute severe systemic findings</td><td>Laryngospasm, bronchospasm, arrhythmias associated with QT prolongation, congestive heart failure [[K7 s. 1484]]</td><td>Symptomatic hypocalcaemia is a medical emergency; it is treated with intravenous calcium salts [[K7 s. 1484]]</td></tr>
<tr><td>Neurological symptoms and signs</td><td>Range from perioral paraesthesia, numbness of the distal extremities and carpopedal spasm to confusion, delirium and seizure activity [[K7 s. 1484]]</td><td>Asymptomatic hypocalcaemia can be treated with oral calcium preparations [[K7 s. 1484]]</td></tr>
</tbody></table></div>
<p><a href="#/dersler/klinik/14b">Management of thyroid and parathyroid diseases →</a> · <a href="#/dersler/klinik/25c">Transfusion complications →</a></p></section>

<section class="wrap blk ders-sec" id="kl16b-maksi"><h2>Maxillofacial reconstruction and orthognathic surgery</h2>
<p class="intro">In maxillofacial procedures performed for trauma, developmental malformation, radical cancer surgery or skeletal malocclusion, the possibility of a skull base fracture determines the decision on nasal intubation, while wiring of the jaws and the throat pack determine the safety of extubation. [[K7 s. 1484–1488]]</p>
${kl16bSekil('lefort', 'Le Fort fractures, nasal intubation and the shared airway', 'Choose a view: compare the Le Fort I, II and III fracture planes, the nasal tube options, and the rules for the throat pack and intermaxillary fixation. [[K7 s. 1484–1488]]', 'Fracture lines and tube routing are schematic.')}
<p>Maxillofacial reconstruction is often required to correct the effects of trauma such as mandibular or maxillary fractures, to correct developmental malformations, or to carry out radical cancer operations such as maxillectomy and mandibulectomy; orthognathic procedures for skeletal malocclusion, such as Le Fort and mandibular osteotomies, share similar surgical and anaesthetic techniques. [[K7 s. 1484]]</p>
<h3>Preoperative airway assessment and nasal intubation</h3>
<p>Because these patients often have airway difficulties, particular attention should be paid to mouth opening, mask fit, neck mobility, micrognathia, retrognathia, maxillary protrusion (overbite), macroglossia, dental pathology, nasal patency, and the presence of intraoral lesions or debris. [[K7 s. 1484]] If problems are anticipated with mask ventilation or endotracheal intubation, the airway should be secured before induction of general anaesthesia by fibreoptic nasal intubation, fibreoptic oral intubation, or tracheostomy under local anaesthesia facilitated by careful sedation. [[K7 s. 1484]]</p>
<div class="cols">
  <div class="card"><h4>Nasal tube selection and pressure necrosis</h4><p>In dental and oral surgery, a straight endotracheal tube cut at nostril level and fitted with a flexible-angle connector, or a nasal RAE tube with a preformed right-angle bend at nose level, is generally preferred, and the tube is directed cephalad over the patient's forehead. [[K7 s. 1484–1486]] In every nasal intubation, pressure of the tube on the tissues at the nasal opening must be prevented, because in long operations it can cause local tissue pressure necrosis. [[K7 s. 1485]]</p></div>
  <div class="card"><h4>Warning for Le Fort II and III fractures</h4><p>Le Fort II and III fractures may coexist with a skull base fracture, which is a contraindication to nasal intubation; for this reason, the possibility of nasal intubation in Le Fort II and III fractures must be considered carefully. [[K7 s. 1485]][[K7 s. 1487]]</p></div>
</div>
<h3>Intraoperative hazards, the throat pack and safe extubation</h3>
<p>Maxillofacial reconstructive and orthognathic operations can be long and cause significant blood loss; slight head elevation, controlled hypotension and local infiltration with adrenaline solutions are used to reduce bleeding. [[K7 s. 1487]] Because the patient's arms are usually tucked at the sides, two intravenous lines and typically an arterial line are placed before surgery; with head-up tilt the arterial blood pressure transducer is zeroed at brain level (external auditory meatus), and care is taken against the increased risk of venous air embolism. [[K7 s. 1487]] Because of the proximity of the airway to the surgical field, the arrangement of the team, and the head of the patient often being turned 90° or 180° away from the anaesthetist, the risk of critical intraoperative airway problems, such as kinking of the endotracheal tube, disconnection, or puncture by a surgical instrument, is increased. [[K7 s. 1487]] Monitoring of end-tidal CO₂, peak inspiratory pressures and breath sounds through an oesophageal stethoscope is therefore very important; the use of electrocautery or laser near the airway raises the risk of fire. [[K7 s. 1487]]</p>
<div class="note warn"><b>Safety.</b> The oropharyngeal (“throat”) pack placed to reduce blood and debris reaching the larynx and trachea must be removed at the end of surgery, and the pharynx must be suctioned; extubating a patient whose jaws are wired shut and whose throat pack has not been removed causes life-threatening airway obstruction. [[K7 s. 1487–1488]] The question “Has the throat pack been removed?” should be asked again both before intermaxillary fixation is started and before the endotracheal tube is removed. [[K7 s. 1488]]</div>
<p>If there is a risk of postoperative tissue oedema in structures that could obstruct the airway, such as the tongue or pharynx, the patient should be observed closely and, if necessary, kept sedated and intubated for several hours or overnight after the operation. [[K7 s. 1488]] In such uncertain situations, extubation can be performed over an endotracheal tube exchanger (for example the Cook Airway Exchange Catheter with a Rapi-Fit adapter), which facilitates re-intubation and provides oxygenation if airway obstruction develops immediately; the surgical team must also be prepared for emergency tracheotomy or cricothyrotomy. [[K7 s. 1488]] If there is no risk of oedema or bleeding, extubation can be attempted when the patient is fully awake and there is no sign of ongoing bleeding; in patients with intermaxillary fixation (maxillomandibular wiring), suction apparatus and appropriate wire-cutting tools must be kept at the bedside at all times for vomiting or airway emergencies. [[K7 s. 1488]]</p></section>

<section class="wrap blk ders-sec" id="kl16b-kulak"><h2>Ear surgery: anatomy, nitrous oxide and recovery</h2>
<p class="intro">Anatomy of the middle ear and temporal bone, gas diffusion in the closed space after a tympanoplasty graft, protection of the facial nerve, microsurgical haemostasis, and postoperative vertigo and nausea and vomiting are the main anaesthetic topics in ear surgery. [[K7 s. 1488–1490]]</p>
${kl16bSekil('ortakulak', 'Coronal anatomy of the middle ear and temporal bone', 'Schematic drawing. Touch the numbered structures of the middle ear and temporal bone to explore their anaesthetic and surgical relationships. [[K7 s. 1488–1490]]')}
<p>Common ear operations are stapedectomy or stapedotomy, tympanoplasty and mastoidectomy; myringotomy with insertion of tympanostomy tubes, the most common paediatric surgical procedure, is covered separately in its own chapter. [[K7 s. 1488]] <a href="#/dersler/klinik/19c">Paediatric recovery and procedures →</a></p>
<h3>Nitrous oxide dynamics and the tympanoplasty graft</h3>
${kl16bSekil('n2o', 'Nitrous oxide and middle ear pressure in tympanoplasty', 'Use the sliders to set when the graft is placed and when N₂O is stopped. See how N₂O diffusion or late discontinuation puts pressure on the graft once the middle ear is closed. [[K7 s. 1488–1489]]', 'The curve is qualitative; the 15–30 minute washout time is taken from the book.')}
<p>Nitrous oxide is not commonly used in ear surgery anaesthesia; because its blood solubility is higher than that of nitrogen, it diffuses into air-containing spaces faster than nitrogen (the main component of air) is absorbed into the circulation. [[K7 s. 1488]] The rises in middle ear pressure produced by nitrous oxide are normally well tolerated through passive gas escape via the Eustachian tube; however, in patients with a history of chronic ear problems such as otitis media or sinusitis, the Eustachian tubes are often blocked and nitrous oxide can rarely cause hearing loss or rupture of the tympanic membrane. [[K7 s. 1488–1489]] During tympanoplasty, pressure does not build up because the middle ear is initially open to the atmosphere; but when the surgeon places the tympanic membrane graft, the middle ear becomes a closed space. [[K7 s. 1489]] If N₂O diffuses into the gas remaining in this space after the graft, middle ear pressure rises and can displace the graft; conversely, stopping nitrous oxide after the graft has been placed also creates negative middle ear pressure that can dislodge the graft. [[K7 s. 1489]] For this reason, in tympanoplasty nitrous oxide is either not used at all (the authors' preference) or stopped before the graft is placed; the washout time depends on alveolar ventilation and fresh gas flows, but 15–30 minutes is generally recommended. [[K7 s. 1489]] <a href="#/dersler/farmakoloji/09f">Nitrous oxide and medical gases →</a></p>
<div class="tbl-wrap"><table class="tbl kl16b-tbl"><thead><tr><th>Principle in ear surgery</th><th>Perioperative practice</th></tr></thead><tbody>
<tr><td>Microsurgical haemostasis</td><td>Because even a very small amount of blood can obscure the field, slight (15°) head elevation, infiltration or topical application of 1:50 000–1:200 000 adrenaline, and moderate controlled hypotension are used [[K7 s. 1489]]</td></tr>
<tr><td>Emergence and head dressing</td><td>Because coughing on the tube during emergence (especially with neck movement while the head is being bandaged) can raise venous pressure and increase bleeding and middle ear pressure, deep extubation is often used [[K7 s. 1489]]</td></tr>
<tr><td>Facial nerve protection</td><td>In procedures such as glomus tumour or acoustic neuroma resection, paralysis produced with NMBs makes it impossible to identify the facial nerve by direct nerve stimulation; intraoperative paralysis is not used without discussion with the surgical team [[K7 s. 1489]]</td></tr>
<tr><td>Postoperative vertigo and PONV</td><td>Because the inner ear is closely related to balance, postoperative vertigo and PONV may occur; induction and maintenance with propofol reduce PONV in middle ear surgery, and Decadron (dexamethasone) before induction and a 5-HT₃ blocker before emergence should be considered [[K7 s. 1489–1490]]</td></tr>
<tr><td>Walking and fall safety</td><td>Patients are carefully assessed for vertigo in the postoperative period, and their walking is closely monitored to minimise the risk of falls [[K7 s. 1490]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl16b-oral"><h2>Office-based oral surgery and sedation</h2>
<p class="intro">Although minor oral surgical procedures can be performed in an office or clinic with local anaesthesia and sedation, airway protection, local anaesthetic dose limits, and emergency preparedness at hospital standard are indispensable. [[K7 s. 1490–1491]]</p>
${kl16bSekil('oral', 'Local anaesthetic volume limits in oral surgery', 'Choose the drug and adjust the volume slider: the adult upper limit is 12 mL for lidocaine and 8 mL for bupivacaine. [[K7 s. 1490]]', 'The limits are for adults; the choice of sedation and setting is in the list below.')}
<p>Most minor oral surgical procedures (for example tooth extraction) generally do not exceed 1 hour and are performed in a clinic or office setting using local anaesthesia (nerve block or infiltration) supported by varying degrees of sedation. [[K7 s. 1490]] If intravenous sedation is given or the procedure is complex, a competent anaesthetist should be present; if deep sedation or general anaesthesia is to be given, these must be administered by a competent anaesthetist in person. [[K7 s. 1490]]</p>
<ul>
  <li><b>Airway protection and standard of care.</b> A bite block and an oropharyngeal throat pack usually protect the airway; in mild to moderate sedation the pack prevents irrigation fluid and dental debris from entering the airway, whereas deep sedation and general anaesthesia require more advanced airway management by a competent anaesthetist. [[K7 s. 1490]] Whether planned or unintended, deep sedation or general anaesthesia in an office or clinic setting requires that appropriate equipment, supplies and drugs be immediately available, so that any problem that may arise can be resolved as safely as with the standard of care in a hospital or ambulatory surgery centre. [[K7 s. 1490]]</li>
  <li><b>Local anaesthetic volumes and paediatric risk.</b> In adults, most oral surgeons use 2% lidocaine with 1:100 000 adrenaline in amounts not exceeding 12 mL, and 0.5% bupivacaine with 1:200 000 adrenaline in amounts not exceeding 8 mL; articaine is widely used in Europe. [[K7 s. 1490]] So that the dose permitted for the patient's body weight is not exceeded, the surgeon must inform the anaesthetist of the local anaesthetic used, its concentration and the volume injected; paediatric patients are at particular risk of local anaesthetic toxicity from overdose or accidental intravascular injection. [[K7 s. 1490]] <a href="#/dersler/farmakoloji/11a">Local anaesthetic toxicity →</a></li>
  <li><b>Intravenous sedation and choice of hospital.</b> In adults, small doses of fentanyl and midazolam before local anaesthetic injection are usually sufficient; sedation can be supplemented with additional small doses of fentanyl, midazolam or a propofol infusion, and incremental propofol doses of 20–30 mg are often used when brief deep sedation or general anaesthesia is needed. [[K7 s. 1491]] These techniques require a high level of cooperation between surgeon and anaesthetist; if risk is increased by pre-existing medical conditions, a non-ideal airway or the extent of the surgical procedure, it is safer for the procedure to be performed under general endotracheal anaesthesia in a hospital or ambulatory surgery centre. [[K7 s. 1491]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl16b-olgu"><h2>Case discussion: stridor and bleeding after sinus surgery</h2>
<p class="intro">Inspiratory stridor beginning with a coughing fit during emergence in the PACU after endoscopic sinus surgery, followed by haemoptysis, opens two different emergency pathways depending on the patient's level of alertness and reflex status. [[K7 s. 1491–1493]]</p>
${kl16bSekil('olgu', 'Stridor and bleeding after sinus surgery: decision flow', 'Advance through the steps: follow the differential diagnosis of acute stridor, bleeding management according to level of consciousness, induction for reoperation, and the conditions for safe extubation. [[K7 s. 1491–1493]]')}
<div class="card"><h4>Case summary (K7 case discussion)</h4><p>A 50-year-old man has a coughing fit while emerging in the post-anaesthesia care unit (PACU) after uneventful endoscopic sinus surgery; immediately afterwards his breathing appears laboured, with marked inspiratory stridor, and the next coughing fit is accompanied by haemoptysis. [[K7 s. 1491]]</p></div>
<div class="cols">
  <div class="card"><h4>Differential diagnosis of inspiratory stridor</h4><ul>
    <li><b>Laryngospasm.</b> Involuntary spasm of the laryngeal muscles that can be triggered by blood or secretions stimulating the superior laryngeal nerve. [[K7 s. 1491]] <a href="#/dersler/klinik/19c">Management of laryngospasm →</a></li>
    <li><b>Laryngeal oedema.</b> May result from an allergic drug reaction, hereditary or iatrogenic angioedema, or traumatic intubation. [[K7 s. 1491]]</li>
    <li><b>Foreign body aspiration.</b> One of the causes of acute inspiratory stridor. [[K7 s. 1491]]</li>
    <li><b>Vocal cord dysfunction.</b> Residual muscle relaxant effect, hypocalcaemic alkalotic tetany, intubation trauma or paradoxical vocal cord motion. [[K7 s. 1491]]</li>
  </ul></div>
  <div class="card"><h4>Initial approach to haemoptysis</h4><ul>
    <li><b>Patient with depressed consciousness.</b> Patients who are not fully awake continue to gag and cough because of secretions, raising venous pressure, worsening bleeding and possibly aspirating blood. [[K7 s. 1492]] Although, because of its physiological pH, aspiration of blood is not as severe as aspiration of acidic gastric contents, in a patient with depressed consciousness the airway should be secured immediately by awake intubation or rapid sequence induction. [[K7 s. 1492]]</li>
    <li><b>Awake patient with intact airway reflexes.</b> If the patient is awake enough to cough and swallow and is not aspirating blood, the first priority is to reduce the bleeding as quickly as possible: the head of the bed is raised to lower venous and arterial pressures at the bleeding site, systolic hypertension of any degree is treated aggressively with IV antihypertensives, sedation is avoided to preserve airway reflexes, the surgeon is informed, and the operating theatre is alerted in case of reoperation. [[K7 s. 1492]]</li>
  </ul></div>
</div>
<h3>Induction for reoperation, nasal arteries and extubation</h3>
<p>If bleeding continues despite these measures and surgical intervention is needed, hypovolaemia must be corrected before induction of general anaesthesia; although it is hard to estimate the degree of hypovolaemia because much of the blood may have been swallowed, changes in vital signs, postural hypotension and haematocrit provide guidance. [[K7 s. 1492]] Cross-matched blood should be immediately available and a second large-bore intravenous line should be established. [[K7 s. 1492]] From an anaesthetic standpoint, this patient is now entirely different from the patient who entered the first operation: he has a full stomach, is hypovolaemic and may be more difficult to intubate. [[K7 s. 1492]] The preferred technique is rapid sequence induction (RSI); the choice and dose of induction agent, such as ketamine or etomidate, must take into account the possibility of hypotension due to ongoing hypovolaemia, competent personnel and appropriate equipment for emergency tracheostomy must be immediately available, and an orogastric tube should be placed after induction and intubation to decompress the stomach. [[K7 s. 1492]] The arterial supply of the nose is provided by the internal maxillary artery and the anterior ethmoid artery; in uncontrolled epistaxis they may need to be ligated. [[K7 s. 1493]] Because the risk of aspiration persists, extubation should not be attempted until the patient is fully awake and has regained airway reflexes; although it is difficult to limit coughing and straining against the tube in an emerging patient, intravenous lidocaine or dexmedetomidine can be useful here. [[K7 s. 1493]]</p></section>

<section class="wrap blk ders-sec" id="kl16b-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl16b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl16b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>How would you structure the perioperative management of a patient who has previously received radiotherapy to the neck and is scheduled for total laryngectomy, bilateral neck dissection and a radial forearm free flap because of an obstructing laryngeal tumour? [[K7 s. 1478–1484]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
  <li><b>Preoperative optimisation and airway.</b> I assess advanced age, a history of tobacco/alcohol or HPV, and the comorbidities COPD/CAD/malnutrition, and ask about several days of ERAS nutrition and 24 hours of carbohydrate–protein support. [[K7 s. 1478]] Because of radiotherapy-related fibrosis and obstruction I avoid IV induction; I plan awake fibreoptic/direct laryngoscopy in a cooperative patient, inhalational induction with spontaneous ventilation in an uncooperative patient, or elective tracheostomy under local anaesthesia before induction, and I keep the emergency tracheostomy team ready. [[K7 s. 1478]]</li>
  <li><b>Vascular access and heat conservation.</b> I do not place an arterial or IV catheter in the arm from which the radial forearm flap will be taken; I use the opposite arm or other suitable sites for at least two large-bore IV lines and an arterial cannula. If central access is needed, I discuss the site with the surgeon, considering the antecubital or femoral veins as alternatives. I also insert a temperature-sensing urinary catheter. [[K7 s. 1479]] Before the sterile drapes are applied I check the lines in the arms tucked at the sides, and I ensure normothermia with a forced-air warming blanket to protect the free flap from vasoconstriction. [[K7 s. 1479]]</li>
  <li><b>Nerve monitoring and transition to tracheostomy.</b> If a NIM tube is to be used, I place a larger-size tube at the level of the vocal cords and in the midline with a lubricant containing no local anaesthetic, and I do not use non-depolarising NMBs. [[K7 s. 1481–1482]] At entry into the trachea, after suctioning, if cautery is to be used I lower FiO₂ to ≤30%, deflate the cuff and withdraw the tube cephalad to the incision, and I remove the old tube after confirming the new tracheostomy tube by capnography and auscultation. [[K7 s. 1482]]</li>
  <li><b>Free flap, haemodynamics and postoperative threats.</b> With head-up tilt I zero the transducer at the external auditory meatus and watch for venous air embolism; after the anastomosis I keep blood pressure at baseline, minimise vasoconstrictors, avoid vasodilators and excessive diuresis, and keep the haematocrit around 27–30%. [[K7 s. 1482–1483]] In bilateral dissection I monitor the patient for carotid sinus/stellate ganglion responses, postoperative hypertension, loss of hypoxic drive, and hypocalcaemia due to hypoparathyroidism. [[K7 s. 1483–1484]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw the superior laryngeal (internal and external) and recurrent laryngeal branches of the vagus nerve (CN X) in the neck, the muscle/mucosal areas they innervate, and the findings of unilateral/bilateral injury; then lay out step by step the two pathways of intervention in a patient bleeding after sinus surgery, according to level of consciousness. [[K7 s. 1480]][[K7 s. 1491–1493]]</div>
<div class="note plain"><b>Additional questions.</b> How long before the graft is placed should N₂O be stopped in tympanoplasty, and what happens if it is stopped after the graft? [[K7 s. 1489]] Why does nasal intubation require caution in Le Fort II–III fractures, and what should be at the bedside in intermaxillary fixation? [[K7 s. 1485]][[K7 s. 1488]] What are the adult volume limits of lidocaine and bupivacaine in oral surgery? [[K7 s. 1490]]</div></section>

<section class="wrap blk ders-sec" id="kl16b-ozet"><h2>Summary</h2><ul class="ozet">
  <li>In head and neck cancer, avoid IV induction if radiotherapy or obstruction has compromised the airway. Options include awake intubation, inhalational induction with spontaneous ventilation, or tracheostomy before induction. Be prepared for an emergency tracheostomy. [[K7 s. 1478]]</li>
  <li>No vascular/arterial line is placed in the arm from which a radial forearm flap will be taken; non-depolarising NMB is contraindicated with a NIM tube, and after free flap anastomosis vasoconstrictors, vasodilators and excessive diuresis are avoided. [[K7 s. 1479]][[K7 s. 1482–1483]]</li>
  <li>In Le Fort II–III fractures, the risk of a skull base fracture restricts nasal intubation; in intermaxillary fixation removal of the throat pack is confirmed twice, and suction and wire cutters are kept at the bedside. [[K7 s. 1485]][[K7 s. 1488]]</li>
  <li>In tympanoplasty N₂O is avoided or stopped 15–30 min before the graft; in acoustic neuroma, NMB is discussed for facial nerve stimulation, and in ear surgery vertigo and PONV are actively prevented. [[K7 s. 1489–1490]]</li>
  <li>If a patient with haemoptysis after sinus surgery is awake, the head is raised, hypertension is treated and no sedation is given; at reoperation, hypovolaemia is corrected and RSI is performed, and the patient is extubated when fully awake. [[K7 s. 1492–1493]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="16b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/16a">← Airway endoscopy, laser safety and nose–sinus surgery</a><a href="#/dersler/klinik/17a">Next: Principles of orthopaedic anaesthesia (cement, tourniquet, fat embolism, DVT) and femur fracture →</a></nav></section>`
};
