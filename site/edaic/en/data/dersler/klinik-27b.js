VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27b-1'] = {
  no: 1, kok: 'Death, brain damage and vascular access', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2331–2334]]',
  onermeler: [
    { t: '47% of patients undergoing central venous procedures died.', d: false, n: 'The denominator is the number of closed claims involving central venous access. [[K7 s. 2333]]' },
    { t: 'Oesophageal intubation can be missed even when capnography is used.', d: true, n: 'Misinterpretation of the capnogram can prevent recognition of oesophageal intubation. [[K7 s. 2332]]' },
    { t: 'Stroke has been reported in claims associated with carotid cannulation.', d: true, n: 'Inadvertent carotid cannulation is associated with brain damage and stroke. [[K7 s. 2333]]' },
    { t: 'In guidewire embolism claims, care was generally judged appropriate.', d: false, n: 'Wire or catheter emboli were mostly attributed to substandard care. [[K7 s. 2333]]' },
    { t: 'In peripheral vascular access claims, arterial spasm is the most common cause.', d: false, n: 'In this review, 91% of claims involved limb injury from extravasation of fluid or drugs from a peripheral venous line. [[K7 s. 2333]]' },
  ],
};
VERI.sorular['kl27b-2'] = {
  no: 2, kok: 'Special patient groups and equipment', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2335–2341]]',
  onermeler: [
    { t: 'Maternal neuropathy may develop from obstetric causes.', d: true, n: 'Early neurological assessment can help distinguish obstetric causes from the effects of a neuraxial procedure. [[K7 s. 2335–2336]]' },
    { t: 'In children, respiratory arrests were most often seen during surgery.', d: false, n: 'In the registry, cardiovascular arrests occurred mostly during surgery, whereas respiratory arrests occurred more often after surgery. [[K7 s. 2338]]' },
    { t: 'The risk of perioperative arrest is increased in children with a single ventricle.', d: true, n: 'Among children with congenital heart disease, a single ventricle carries particular risk. [[K7 s. 2338–2339]]' },
    { t: 'Barcode drug identification can reduce administration errors.', d: true, n: 'The book states that barcode scanning may be useful in addition to clear labelling. [[K7 s. 2341]]' },
    { t: 'In gas delivery system claims, technical failure was three times as common as misuse.', d: false, n: 'Among the 72 claims reviewed, equipment misuse was three times as common as technical failure. [[K7 s. 2340]]' },
  ],
};
VERI.sorular['kl27b-3'] = {
  no: 3, kok: 'Airway trauma, positioning and nerve injury', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2342–2346]]',
  onermeler: [
    { t: 'Easy intubation excludes tracheal injury.', d: false, n: 'Tracheal injury has been reported even after routine, apparently easy intubations. [[K7 s. 2342]]' },
    { t: 'In the lateral decubitus position, the chest roll is placed caudal to the axilla.', d: true, n: 'The roll should relieve the contact pressure of the dependent shoulder against the bed without pressing directly on the plexus. [[K7 s. 2344]]' },
    { t: 'Ulnar neuropathy can develop even when the elbow is padded.', d: true, n: 'Additional elbow padding was documented in many cases. [[K7 s. 2343]]' },
    { t: 'High lithotomy is associated with lower limb neuropathy.', d: true, n: 'With high lithotomy, or lithotomy lasting more than two hours, the peroneal nerve in particular may be affected. [[K7 s. 2344]]' },
    { t: 'Fibrillation potentials are not expected on electromyography in the first few days after acute nerve injury.', d: true, n: 'Fibrillation potentials support a diagnosis of chronic denervation. [[K7 s. 2345]]' },
  ],
};

const kl27bSekil = (ad, baslik, metin, foot = '') => `<figure class="viz kl27b-viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl27b_${ad}"></div><figcaption class="viz-cap" aria-live="polite">${metin}</figcaption>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</figure>`;
const kl27bNav = [
  ['olum','Death and brain damage'], ['damar','Cannulation'], ['anne','Obstetrics'], ['blok','Regional anaesthesia'],
  ['pediatri','Paediatrics'], ['mac','Outside the operating theatre'], ['hata','Equipment and human error'], ['hava','Airway'],
  ['sinir','Neuropathy'], ['poz','Positioning'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
SAYFALAR['dersler/klinik/27b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 27 · Lesson 27b',
  baslik: 'Mortality, cannulation, equipment, airway and positioning/nerve injuries',
  lede: 'Which denominator should you use to interpret the proportions reported in closed claims? Which findings suggest a missed extravasation, an airway injury or nerve compression?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${kl27bNav.map(([id,ad]) => '<button type="button" data-scroll="kl27b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl27b-olum"><h2>What changed in death and brain damage claims?</h2>
<p class="intro">Of 6,750 closed claims reviewed between 1975 and 2000, 2,613 involved brain damage or death, and the share of these outcomes among all claims fell over time. [[K7 s. 2331]]</p>
${kl27bSekil('mortalite','Share of severe outcomes: trend, mechanism, care','Choose a view: share by year, mechanism or substandard care. [[K7 s. 2331–2332]]','The 1975 and 2000 values are from the book; the line between them shows only the trend. [[K7 s. 2331]]')}
<p>The trend in death and permanent brain damage was analysed by the year in which the damage occurred, not by the year the claim was closed. [[K7 s. 2333]] Retrospective data collection began in 1985, and the figure uses data collected up to December 2003. [[K7 s. 2333]]</p>
<ul><li><b>Respiratory mechanism.</b> Difficult airway, oesophageal intubation and unexpected extubation were associated with severe outcomes. [[K7 s. 2332]] In claims where care was judged inadequate, oesophageal intubation, premature extubation and inadequate ventilation stood out. [[K7 s. 2332]]</li>
<li><b>Cardiovascular mechanism.</b> Usually several factors played a role together. [[K7 s. 2332]] By the late 1980s, respiratory and cardiovascular events contributed similarly to severe brain damage or death. [[K7 s. 2332]]</li>
<li><b>From monitor to decision.</b> The relative decline in deaths attributed to respiratory causes was linked to the spread of pulse oximetry and capnometry. [[K7 s. 2332]] However, oesophageal intubation can still be missed when the capnogram is misinterpreted. [[K7 s. 2332]] <a href="#/dersler/fizik/11a">How the capnogram is formed and read →</a></li>
<li><b>Rescue decision.</b> In the 2019 review of difficult tracheal intubation claims, clinical judgement errors were common. [[K7 s. 2332]] When patients could neither be intubated nor ventilated, delays in establishing a surgical airway persisted. [[K7 s. 2332]]</li></ul>
<p>In the 2010 analysis of UK NHS claims data, airway claims were associated with worse outcomes and higher compensation than other claims. [[K7 s. 2333]] The strongest association with death was seen in claims involving airway procedures or central venous catheterisation. [[K7 s. 2333]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-damar"><h2>What injury should be sought after cannulation?</h2>
<p class="intro">In central venous procedures, entry into the wrong vessel, wire embolism and catheter tip position are important. [[K7 s. 2333]] In peripheral venous access, most claims are related to fluid or drug escaping outside the vessel. [[K7 s. 2333]]</p>
${kl27bSekil('juguler','Find the target and the neighbouring artery in the cross-section of the neck','Internal jugular vein cannulation should be confirmed by several methods, including ultrasound. [[K7 s. 2333]]')}
<h3>Central line</h3><p>Of 6,449 claims reviewed in the ASA database, 1.7% were related to central venous procedures. [[K7 s. 2333]] In 47% of the claims in this subgroup, the patient had died. [[K7 s. 2333]]</p>
<ul><li><b>Wire or catheter embolism.</b> The harm was mostly milder than in other central line injuries, but care was generally judged substandard. [[K7 s. 2333]]</li>
<li><b>Perforation and tamponade.</b> Tamponade developing after line placement often led to a death claim. [[K7 s. 2333]] The authors of the 2004 analysis recommended reviewing the post-procedure chest radiograph and repositioning lines that lie inside the heart or at an acute angle. [[K7 s. 2333]]</li>
<li><b>Other injuries.</b> Carotid puncture, haemothorax, pneumothorax and bloodstream infections were reported. [[K7 s. 2333]] Stroke and brain damage were the subject of claims in cases where the carotid was cannulated. [[K7 s. 2333]]</li></ul>
<h3>Peripheral line</h3><p>In a separate review, 2% of 6,849 claims were related to peripheral vascular access. [[K7 s. 2333]] In 91% of these, extravasation of fluid or drugs from a peripheral venous catheter had injured the limb. [[K7 s. 2333]] Air embolism, infection, and circulatory insufficiency due to arterial spasm or thrombosis were also causes of claims. [[K7 s. 2333–2334]]</p>
<p>In peripheral venous catheter claims, the largest patient group was those undergoing cardiac surgery. [[K7 s. 2334]] A possible explanation is that when the arms are tucked at the sides, the insertion site is out of the anaesthesia team's view. [[K7 s. 2334]] Radial artery catheters have led to few claims, whereas femoral artery catheters may lead to more serious complications and higher legal risk. [[K7 s. 2334]]</p>
<details><summary>Outcomes reported in 127 intravenous catheter claims</summary><ul>
<li>Skin loss or necrosis 28%, swelling/inflammation/infection 17%, nerve damage 17%. [[K7 s. 2334]]</li>
<li>Fasciotomy scar 16%, air embolism 8%, burn from treatment of IV infiltration 3%. [[K7 s. 2334]]</li>
<li>Other outcomes and unfounded claims 6% each. [[K7 s. 2334]]</li></ul></details>
${kl27bSekil('iv','Outcomes in intravenous catheter claims','The bars show the proportion of the 127 claims involving each outcome. [[K7 s. 2334]]')}</section>

<section class="wrap blk ders-sec" id="kl27b-anne"><h2>What outcome is measured in obstetrics?</h2>
<p class="intro">Maternal mortality surveillance, records of complications during delivery and closed claims show different outcomes of obstetric anaesthesia. [[K7 s. 2334–2335]]</p>
${kl27bSekil('obstetri','From data source to measured outcome','Choose a source: the denominator and the outcome measured vary by data source. [[K7 s. 2334–2335]]')}
<p>In the USA, anaesthesia-related maternal mortality was reported as 2.9 per million live births in 1979–1990 and 1.2 in 1991–2002. [[K7 s. 2334–2335]] Less frequent use of general anaesthesia, lower epidural bupivacaine doses, and improved airway protocols and devices may have contributed to this decline. [[K7 s. 2335]] The increasingly common practice of giving the dose in divided portions through the epidural catheter instead of a single bolus is also among the possible explanations. [[K7 s. 2335]]</p>
<ul><li><b>Complications at delivery.</b> In the New York study, complications were reported more often in women undergoing caesarean section, those living in rural areas and those with comorbidities. [[K7 s. 2335]] Neuraxial complications such as post-dural puncture headache came first, followed by systemic problems such as aspiration and cardiac events. [[K7 s. 2335]] Dosing errors and inadvertent overdose were also reported. [[K7 s. 2335]]</li>
<li><b>Neonatal outcome.</b> In cases where anaesthesia was thought to have contributed, delay, lack of communication and inadequate care were associated with poor outcome. [[K7 s. 2335]] In an emergency caesarean section, prolonging attempts to establish a neuraxial block may harm the fetus. [[K7 s. 2335]] Lack of communication between obstetrician and anaesthetist about the urgency of delivery was thought to have contributed to neonatal death and brain damage. [[K7 s. 2335]]</li>
<li><b>Maternal outcome.</b> In maternal death claims, difficult airway, haemorrhage and high neuraxial block were reported. [[K7 s. 2335]] In the 2019 review, among maternal death or brain damage claims, the causes most likely to result in payment were high block, embolic events and failed intubation. [[K7 s. 2336]]</li>
<li><b>Nerve injury after delivery.</b> The most common subject of claims in obstetric anaesthesia was nerve injury after regional anaesthesia. [[K7 s. 2335]] Early neurology consultation is recommended, because delivery itself, as well as neuraxial anaesthesia or analgesia, can be the cause. [[K7 s. 2335–2336]] Retained fragments of epidural catheter have also been the subject of claims. [[K7 s. 2335]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-blok"><h2>Source of injury after regional anaesthesia</h2>
<p class="intro">In most claims associated with peripheral block, the injury was temporary; in severe injuries associated with regional anaesthesia, cardiac arrest and epidural haematoma stood out. [[K7 s. 2336]]</p>
${kl27bSekil('bolgesel','Distribution by outcome in peripheral block claims','The percentages describe claims related to peripheral nerve block. [[K7 s. 2336]]')}
<p>In obstetric and non-obstetric patients, neuraxial haematoma was associated with the patient's own coagulopathy or treatment-related coagulation disorder. [[K7 s. 2336]] In one review, cardiac arrest associated with neuraxial anaesthesia contributed to about one third of death or brain damage claims in both groups. [[K7 s. 2336]] Inadvertent intravenous injection and local anaesthetic toxicity were also among the causes of these severe outcomes. [[K7 s. 2336]]</p>
<h3>How is postoperative neuropathy interpreted?</h3>
<ul><li><b>Frequency and predisposition.</b> Nerve injury is the third most common cause of anaesthesia-related claims. [[K7 s. 2336]] In a study retrospectively reviewing patient records and claims data, perioperative nerve injury was found in 112 of 380,680 patients (0.03%). [[K7 s. 2336]] Hypertension, diabetes and smoking were associated with higher risk. [[K7 s. 2336]]</li>
<li><b>Mechanism.</b> Compression, stretch, ischaemia, other trauma or an unidentified cause may play a role. [[K7 s. 2336]] Inappropriate positioning can cause compression and ischaemia, but upper limb injury has been reported even in awake patients during spinal anaesthesia. [[K7 s. 2336]]</li>
<li><b>Timing.</b> In many peripheral nerve injuries, symptoms appear more than 48 hours after surgery and anaesthesia. [[K7 s. 2336–2337]] Some injuries may have developed after the patient had left the operating theatre. [[K7 s. 2336–2337]]</li>
<li><b>Assessment of care.</b> In ASA records, care was judged inadequate in few claims involving ulnar nerve injury. [[K7 s. 2336]] In the 2018 review of peripheral nerve injury after general anaesthesia, no cause could be identified in about half of the cases, and care was judged appropriate in 91%. [[K7 s. 2337]] Ischaemia, inflammation, genetic predisposition and the “double crush” mechanism are possible contributors. [[K7 s. 2337]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-pediatri"><h2>From claim records to arrest registries in children</h2>
<p class="intro">In a 2007 review of 532 claims in children under 16 years between 1973 and 2000, the share of death and brain damage claims fell over three decades. [[K7 s. 2337]]</p>
${kl27bSekil('cocuk','Which event\'s share fell?','The first two views use claims data and the last uses paediatric arrest records. [[K7 s. 2337–2338]]')}
<p>Despite the decline in their share, death and brain damage were the main severe outcomes leading to claims. [[K7 s. 2337]] In the 1990s, cardiovascular events were, together with respiratory events, among the leading causes of paediatric claims. [[K7 s. 2337]] Better monitoring and new airway techniques may have contributed to the decline in respiratory events leading to claims. [[K7 s. 2337]] Children with ASA physical status 3, 4 or 5 were more likely to be the subject of a claim for death or brain damage. [[K7 s. 2337]]</p>
<h3>Mechanism and timing of arrest</h3><p>In the Pediatric Perioperative Cardiac Arrest Registry, which collects data from about 80 North American centres, 193 arrests were reported between 1998 and 2004. [[K7 s. 2338]]</p>
<ul><li><b>Cardiovascular (41%).</b> This was the most common arrest group; hypovolaemia and hyperkalaemia predominated in this group. [[K7 s. 2338]] Arrests of cardiovascular cause occurred most often during surgery. [[K7 s. 2338]] Vascular injury during central venous catheter placement also contributed to some arrests. [[K7 s. 2338]]</li>
<li><b>Respiratory (27%).</b> The most common associated event was laryngospasm; these arrests were seen mostly after surgery. [[K7 s. 2338]]</li>
<li><b>Congenital heart disease.</b> In these children, perioperative arrest was more likely to be of cardiovascular cause. [[K7 s. 2338–2339]] Single ventricle in particular, as well as aortic stenosis and cardiomyopathy, were associated with increased risk of arrest. [[K7 s. 2339]]</li>
<li><b>Obesity and sleep apnoea.</b> In obese children presenting for surgery, obstructive sleep apnoea, sensitivity to opioids and the risk of respiratory arrest are particularly important. [[K7 s. 2339]] Death and neurological damage have been reported after tonsillectomy in children at risk of sleep apnoea. [[K7 s. 2339]] To prevent death due to perioperative apnoea, postoperative monitoring should be prolonged in at-risk children. [[K7 s. 2339]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-mac"><h2>Risk outside the operating theatre and during monitored anaesthesia care</h2>
<p class="intro">54% of claims for anaesthesia outside the operating theatre involved death, compared with 29% of claims inside the operating theatre. [[K7 s. 2339]]</p>
${kl27bSekil('bakim','Remote location, sedation and fire','Both respiratory arrest during monitored anaesthesia care and burns from a surgical fire have led to claims. [[K7 s. 2339]]')}
<p>The most common sites of claims outside the operating theatre were the endoscopy unit and the cardiac catheterisation laboratory. [[K7 s. 2339]] In these cases the most commonly used technique was monitored anaesthesia care, and respiratory events were responsible for the large majority of injuries. [[K7 s. 2339]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-hata"><h2>Equipment, drugs and human error</h2>
<p class="intro">In 72 claims related to gas delivery systems, misuse of equipment was three times as common as technical failure and was associated with severe injury. [[K7 s. 2340]]</p>
${kl27bSekil('ekipman','At which stage can you break the chain of errors?','Choose a defence layer: the chain stops at that layer. [[K7 s. 2340–2341]]','The layer view is schematic; the layers are the book\'s prevention recommendations. [[K7 s. 2340–2341]]')}
<p>Gas delivery claims decreased over time and made up only 1% of all claims in the 2000s. [[K7 s. 2340]] In many fatal events, chance circumstances, wrong decisions and technical errors follow one another and form a chain of accidents. [[K7 s. 2340]] In fixation error, the person misses the truly critical problem while focusing on a less important problem or a wrong solution. [[K7 s. 2340]]</p>
<h3>Which conditions increase the likelihood of error?</h3><ul>
<li><b>Lack of preparation.</b> Skipping the equipment check or preoperative assessment, haste, carelessness and pressure to get the work done. [[K7 s. 2341]]</li>
<li><b>Lack of experience and training.</b> Unfamiliarity with the anaesthetic technique or the equipment used. [[K7 s. 2341]]</li>
<li><b>Working environment.</b> Inability to see the surgical field or inadequate communication with the surgical team. [[K7 s. 2341]]</li>
<li><b>Physical and emotional factors.</b> Fatigue or distraction by personal problems. [[K7 s. 2341]]</li></ul>
<p>It has been suggested that up to 20% of drug doses given to hospital inpatients may be incorrect. [[K7 s. 2340]] In ASA claims data, 4% of claims involved drug administration errors. [[K7 s. 2340]] The most commonly reported errors were giving the wrong dose or giving the wrong drug after a syringe mix-up, and inadvertent administration of adrenaline was found to be particularly dangerous. [[K7 s. 2340]]</p>
<p>Scanning barcoded labels can reduce drug errors. [[K7 s. 2341]] Protocols and algorithms in areas where anaesthesia is given support the use of pre-procedure checklists, standardisation of the response to adverse events, and reduction of errors at handover of care. [[K7 s. 2341]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-hava"><h2>Which symptoms are important after an airway procedure?</h2>
<p class="intro">Sore throat and difficulty swallowing usually resolve spontaneously, but may sometimes be the non-specific first symptoms of a more severe injury. [[K7 s. 2342]]</p>
${kl27bSekil('cihaz','Distinguish the tube, the cuff and the laryngeal mask','The airway can be injured when an endotracheal tube or laryngeal mask is inserted. [[K7 s. 2342]]')}
<p>In addition to endotracheal tubes, especially those with a stylet, oral or nasal airways, gastric tubes, transoesophageal echocardiography probes, oesophageal bougies and emergency airway procedures also carry a risk of trauma. [[K7 s. 2342]]</p>
<ul><li><b>Teeth.</b> The most common permanent airway injury is dental trauma. [[K7 s. 2342]] In a series reviewing 600,000 surgical procedures, injury requiring treatment and repair by a dentist was seen about once in 4,500 procedures. [[K7 s. 2342]] Most cases were related to laryngoscopy and intubation; the upper incisors were most often injured. [[K7 s. 2342]]</li>
<li><b>Preassessment.</b> Tracheal intubation, poor pre-existing dental condition and difficult airway features increase the risk of dental trauma. [[K7 s. 2342]] Ask about limited neck movement, previous head and neck surgery, craniofacial anomaly and history of difficult intubation. [[K7 s. 2342]] The condition of the teeth and any dental work should be documented, and the ASA difficult airway algorithm should be immediately accessible in every location where anaesthesia is given. [[K7 s. 2342]]</li>
<li><b>Larynx and trachea.</b> Vocal cord paralysis, granuloma and arytenoid dislocation are among laryngeal injuries. [[K7 s. 2342]] Most tracheal injuries were associated with emergency surgical tracheotomy, and a few with intubation; some intubations had appeared easy and routine. [[K7 s. 2342]] Excessive movement of the tube in the trachea and pressure necrosis from cuff overinflation are possible mechanisms. [[K7 s. 2342]]</li>
<li><b>Pharynx and oesophagus.</b> Difficult intubation, age over 60 years and female sex are associated with pharyngo-oesophageal perforation. [[K7 s. 2342]] As with tracheal perforation, signs and symptoms may be delayed. [[K7 s. 2342]] Throat or neck pain and cough may be followed by fever, dysphagia and dyspnoea as mediastinitis, abscess or pneumonia develop. [[K7 s. 2342]]</li></ul>
${kl27bSekil('perforasyon','Follow the course of findings after the procedure','Choose a stage: symptoms may be delayed. [[K7 s. 2342]]','The axial section and timeline are schematic. [[K7 s. 2342]]')}
<p>Delayed subcutaneous emphysema or pneumothorax, unexpected fever and sepsis suggest oesophageal perforation. [[K7 s. 2342]] In 5 of 13 patients reviewed, the perforation contributed to death, and in other reports mortality has reached 50%. [[K7 s. 2342]] Rupture of the trachea or oesophagus leads to serious claims; after repeated failed airway attempts, considering mediastinitis early is the best opportunity to limit the damage. [[K7 s. 2333]] Early diagnosis and treatment are associated with a better outcome. [[K7 s. 2342]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-sinir"><h2>Ulnar neuropathy and delayed symptoms</h2>
<p class="intro">The ulnar nerve is the most commonly injured of the peripheral nerves; the first symptoms are often noticed more than 24 hours after surgery. [[K7 s. 2343]]</p>
<h3>How should postoperative symptoms be assessed?</h3><ul>
<li><b>Symptoms.</b> For a postoperative sensory or motor deficit, assess and record both functions. [[K7 s. 2344]] Explain to the patient that this is usually temporary. [[K7 s. 2344]]</li>
<li><b>If symptoms last beyond 24 hours.</b> Request assessment by a neurologist, a physical medicine and rehabilitation specialist or a hand surgeon who is familiar with perioperative nerve injury. [[K7 s. 2344]]</li>
<li><b>Nerve conduction studies and EMG.</b> These can help document whether the injury is new or chronic. [[K7 s. 2344–2345]] Fibrillation potentials are seen in chronic denervation; they are not expected in the first days of acute injury. [[K7 s. 2345]]</li></ul>
${kl27bSekil('noropati','The ulnar nerve in the cubital tunnel','Rotate the forearm: in pronation, the tunnel faces the arm board. In supination, it moves away from the point of pressure. [[K7 s. 2343]]','The elbow section is schematic. [[K7 s. 2343]]')}
${kl27bSekil('dirsek','Pronation and supination views on the arm board','In pronation the ulnar groove rests on the pad; in supination the elbow rests on the olecranon. [[K7 s. 2343]]')}
<p>In a retrospective review of more than one million patients, ulnar neuropathy lasting more than three months was seen in about one of every 2,700 patients. [[K7 s. 2343]] Male sex, hospital stay longer than 14 days, and a very thin or obese body habitus were associated with risk. [[K7 s. 2343]] More than half of the patients regained full sensory and motor function within a year. [[K7 s. 2343]]</p>
<ul><li><b>Technique.</b> Anaesthetic technique was not identified as a risk factor; 25% of the cases had received monitored anaesthesia care or regional anaesthesia for the lower limb. [[K7 s. 2343]]</li>
<li><b>Elbow.</b> With the forearm in pronation, the ulnar nerve in the cubital tunnel may be subjected to external pressure; supination prevents this pressure. [[K7 s. 2343]] Ulnar neuropathy has also been reported in many patients in whom additional padding of the elbow was documented. [[K7 s. 2343]]</li>
<li><b>Pressure-prone sites.</b> External pressure can impair the nerve's perfusion and cellular integrity, leading to oedema, ischaemia and necrosis. [[K7 s. 2344]] Nerves passing through a closed compartment or running superficially, such as the peroneal nerve around the fibula, are particularly susceptible. [[K7 s. 2344]]</li>
<li><b>Lower limb.</b> High lithotomy, or lithotomy lasting more than two hours, is associated especially with peroneal neuropathy. [[K7 s. 2344]] Hypotension, thin body habitus, advanced age, vascular disease, diabetes and smoking are other risk factors. [[K7 s. 2344]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-poz"><h2>Which area do you protect when positioning?</h2>
<p class="intro">When the patient cannot move in response to pain, even a position tolerated for a short time can cause damage over time. [[K7 s. 2345]]</p>
${kl27bSekil('pozisyon','Position of the chest roll in a patient lying on the side','In the lateral decubitus position, the chest roll is used to reduce pressure on the dependent shoulder and brachial plexus. [[K7 s. 2344]]')}
<p>Disease can accentuate the physiological response to a change in position; general and regional anaesthesia can limit cardiovascular compensation. [[K7 s. 2345]] Both techniques abolish protective reflexes, leaving the patient vulnerable to injury. [[K7 s. 2345]]</p>
<ul><li><b>Before induction.</b> At the preanaesthetic visit, assess postural limitations and, in the consent discussion, explain that some peripheral neuropathies can develop despite all precautions. [[K7 s. 2344–2345]] If there is a contracture or other limitation of flexibility, when appropriate try the position with the patient awake and ask whether it causes discomfort. [[K7 s. 2344–2345]]</li>
<li><b>Before draping.</b> Check the final position and, in most cases, keep the head and neck neutral. [[K7 s. 2344]] Do not force joints to the extreme of flexion or extension. [[K7 s. 2345]] If possible, avoid steep Trendelenburg and the shoulder supports used in this position. [[K7 s. 2344]] Limit shoulder abduction and external rotation, and do not abduct the arm more than 90°. [[K7 s. 2344]]</li>
<li><b>Contact points.</b> Pad beneath nerves, bony prominences and areas that may contact the table and its attachments. [[K7 s. 2344–2345]] There should be no continuous external pressure on the knee, ankle and heel. [[K7 s. 2344]] The position and the pads used should be recorded. [[K7 s. 2344]]</li>
<li><b>When repositioning.</b> Monitors are often disconnected temporarily; during this time haemodynamic deterioration or hypoventilation may go unnoticed. [[K7 s. 2345]]</li></ul>
${kl27bSekil('temas','Three structures vulnerable to pressure','Choose a structure: the nerve at the fibular head, a closed compartment and the eyeball. [[K7 s. 2346]]','The sections and the pressure gauge are schematic. To prevent venous air embolism in the sitting position, venous pressure must be kept adequate and open veins must be ligated. [[K7 s. 2346]]')}
${kl27bSekil('litotomi','Leg-holder post and fibular head in high lithotomy','The compression point of the common peroneal nerve at the fibular neck and the risk of compartment syndrome. [[K7 s. 2344]][[K7 s. 2346]]')}
<h3>Complication and prevention by position</h3>
<div class="kl27b-tablo"><table><thead><tr><th scope="col">Risk and position</th><th scope="col">Point to check</th></tr></thead><tbody>
<tr><th scope="row">Venous air embolism · sitting, prone, reverse Trendelenburg</th><td>Maintain adequate venous pressure and ligate open veins. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Alopecia · supine, lithotomy, Trendelenburg</th><td>Avoid prolonged hypotension, pad the head and change the head position from time to time. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Back pain · any position</th><td>Support the lumbar region, use padding and flex the hips slightly. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Limb compartment syndrome · especially lithotomy</th><td>Maintain perfusion pressure and relieve external pressure. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Corneal abrasion · any position, especially prone</th><td>Tape the eyelids or lubricate the eye. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Finger amputation · any position</th><td>Before readjusting the table, check for protruding fingers at risk of being crushed. [[K7 s. 2345–2346]]</td></tr>
<tr><th scope="row">Brachial plexus · any position</th><td>Prevent stretch or direct pressure at the neck, shoulder and axilla. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Common peroneal nerve · lithotomy, lateral decubitus</th><td>Prevent continuous pressure on the proximal lateral aspect of the fibula. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Radial nerve · any position</th><td>Avoid pressure on the lateral aspect of the humerus. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Ulnar nerve · any position</th><td>Prevent continuous pressure over the ulnar groove. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Retinal ischaemia · prone, sitting</th><td>Continuous pressure on the eyeball can cause blindness; protect the eye from pressure. [[K7 s. 2345–2346]]</td></tr>
<tr><th scope="row">Skin necrosis · any position</th><td>Avoid continuous pressure over bony prominences. [[K7 s. 2346]]</td></tr>
</tbody></table></div>
<p><b>Why does compartment pressure rise?</b> Bleeding into a closed space after vascular puncture, or prolonged obstruction of venous outflow, can lead to compartment syndrome, especially if hypotension is also present. [[K7 s. 2346]] In severe cases, if the pressure is not relieved, muscle necrosis, myoglobinuria and kidney damage may develop. [[K7 s. 2346]] Surgical decompression is achieved by fasciotomy in a limb and by laparotomy in the abdominal compartment. [[K7 s. 2346]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl27b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl27b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>After repeated failed airway attempts, you are asked to assess throat and neck pain, and later fever and difficulty swallowing. [[K7 s. 2333]] [[K7 s. 2342]] Which injury would you suspect, and which findings support your answer?</p></div>
<details open><summary>Answer outline</summary><ol><li>The initial sore throat is non-specific; the history of the procedure and the delayed symptoms suggest pharyngo-oesophageal perforation and mediastinitis. [[K7 s. 2333]] [[K7 s. 2342]]</li>
<li>Subcutaneous emphysema, pneumothorax, unexpected fever or sepsis are consistent with perforation. [[K7 s. 2342]] Dysphagia and dyspnoea may accompany mediastinitis, abscess or pneumonia. [[K7 s. 2342]]</li>
<li>After repeated attempts, mediastinitis should be considered early; in perforation, early diagnosis and treatment are associated with a better outcome. [[K7 s. 2333]] [[K7 s. 2342]]</li></ol></details>
<p><b>Draw/Explain.</b> Show the initial symptoms, the delayed findings and the possible complications in chronological order. [[K7 s. 2342]]</p>
<h3>Additional questions</h3><ul><li>Which two mechanisms can explain tracheal injury after an apparently easy intubation? [[K7 s. 2342]]</li><li>How do you document dental status and difficult airway risk before the next anaesthetic? [[K7 s. 2342]]</li><li>In cases where intubation and ventilation could not be achieved, which decision did reviews of the claims identify as delayed? [[K7 s. 2332]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl27b-ozet"><h2>Summary</h2><ul>
<li>In severe injury, it is important to interpret monitor data correctly and to recognise delay in the decision for a surgical airway. [[K7 s. 2332]]</li>
<li>In central procedures confirm the vessel; for peripheral access, assess the limb for extravasation. [[K7 s. 2333–2334]]</li>
<li>Regularly reassess the patient, the monitors, the surgical field and the position. [[K7 s. 2341]]</li>
<li>In new neuropathy, record sensory and motor function; if symptoms last beyond 24 hours, request specialist assessment. [[K7 s. 2344]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="27b"></div>
<nav class="kl27b-gecis" aria-label="Lesson navigation"><a href="#/dersler/klinik/27a">← Medicolegal aspects, ASA closed claims analysis and adverse anaesthetic outcomes</a><a href="#/dersler/klinik/27c">Next: Awareness under anaesthesia, visual loss (POVL), spinal arrest and anaphylaxis →</a></nav></section>`
};
