VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22e-1'] = {
  no: 1, kok: 'When the block rises higher than expected', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1846–1849]]',
  onermeler: [
    { t: 'Nausea may begin before hypotension.', d: true, n: 'Nausea is often seen before the fall in blood pressure. [[K7 s. 1846]]' },
    { t: 'The most common cause of apnoea in a high spinal is phrenic paralysis.', d: false, n: 'Medullary hypoperfusion due to prolonged severe hypotension is more often responsible. [[K7 s. 1847]]' },
    { t: 'A block that reaches the cranial nerves is called a total spinal.', d: true, n: 'Spread to the cranial nerves is the distinguishing feature of a total spinal. [[K7 s. 1847]]' },
    { t: 'The effect of a subdural injection always begins immediately.', d: false, n: 'When an epidural dose is given subdurally, onset may be delayed by 15–30 minutes. [[K7 s. 1849]]' },
    { t: 'Cardiac arrest during spinal anaesthesia has also been reported in young, healthy patients.', d: true, n: 'Many of the reported arrests are in this group, and bradycardia has often preceded them. [[K7 s. 1847]]' }
  ]
};
VERI.sorular['kl22e-2'] = {
  no: 2, kok: 'Post-dural puncture headache', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1850–1851]]',
  onermeler: [
    { t: 'A headache that worsens on lying supine is typical.', d: false, n: 'The pain increases on sitting or standing and eases on lying flat. [[K7 s. 1850]]' },
    { t: 'With a pencil-point needle of the same gauge, the risk is lower than with a cutting-tip needle.', d: true, n: 'Both the gauge and the tip shape of the needle affect the probability of PDPH. [[K7 s. 1851]]' },
    { t: 'A prophylactic blood patch is recommended after every accidental dural puncture.', d: false, n: 'Not everyone develops a headache, and the efficacy of prophylaxis has not been found convincing. [[K7 s. 1851]]' },
    { t: 'The patient\'s own blood can be used for an epidural blood patch.', d: true, n: '15–20 mL of autologous blood is injected into the epidural space at the level of the puncture or one space below. [[K7 s. 1851]]' },
    { t: 'Failure to see CSF during the procedure rules out PDPH.', d: false, n: 'Damage to the dura by the needle tip can cause a headache even after an apparently uneventful epidural. [[K7 s. 1850]]' }
  ]
};
VERI.sorular['kl22e-3'] = {
  no: 3, kok: 'Pain and neurological findings after the block wears off', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1852–1855]]',
  onermeler: [
    { t: 'The definition of TNS includes motor loss.', d: false, n: 'In transient neurological symptoms, back pain radiating to the legs is not accompanied by a motor or sensory deficit. [[K7 s. 1854–1855]]' },
    { t: 'Removal of an epidural catheter can also be associated with haematoma.', d: true, n: 'Some haematomas have appeared immediately after the catheter was removed. [[K7 s. 1852]]' },
    { t: 'When a haematoma is suspected, imaging and neurosurgical assessment are urgent.', d: true, n: 'Because neuronal ischaemia can leave permanent sequelae, MRI or CT and consultation are requested immediately. [[K7 s. 1852]]' },
    { t: 'The prognosis of an epidural abscess is related to the neurological deficit at diagnosis.', d: true, n: 'The degree of functional loss at diagnosis is important in predicting the outcome. [[K7 s. 1853]]' },
    { t: 'If injection is painful, stop injecting immediately and withdraw the needle.', d: true, n: 'A painful injection requires stopping; with persistent paraesthesia the needle is redirected. [[K7 s. 1852]]' }
  ]
};

// İlk çizim yüklenirken ve betiksiz okumada adımların açıklamaları erişilebilir kalır.
const KL22E_AKIS = {
  risk: [
    ['Response', 'Injection in the right place', 'Excessive physiological response', 'Spread and circulation', 'Urinary retention, high block, total spinal, cardiac arrest, anterior spinal artery syndrome and Horner syndrome belong to this group. [[K7 s. 1844–1845]]'],
    ['Intervention', 'Needle or catheter', 'Trauma or wrong site', 'Loss of tissue and function', 'Back pain, headache from a dural leak, diplopia or tinnitus, root or spinal cord injury, cauda equina syndrome and bleeding into the spinal canal may occur. [[K7 s. 1845–1846]]'],
    ['Toxicity', 'Local anaesthetic', 'Systemic or neural effect', 'Pattern of symptoms', 'The drug toxicity heading covers systemic local anaesthetic toxicity, transient neurological symptoms and cauda equina syndrome. [[K7 s. 1845–1846]]']
  ],
  yuksek: [
    ['Early clue', 'Nausea or dyspnoea', 'Arm numbness and weakness', 'Assess the block level', 'Breathlessness or arm weakness suggests that the spinal or epidural block has spread above the expected dermatomal level. [[K7 s. 1846]]'],
    ['Breathing', 'Cervical spread', 'Respiratory insufficiency', 'Oxygen and ventilation', 'Reassure the patient, give oxygen and support breathing. [[K7 s. 1847]] If respiratory insufficiency becomes evident, intubation and mechanical ventilation may be needed. [[K7 s. 1847]]'],
    ['Circulation', 'Hypotension and bradycardia', 'Rapid fluids and vasopressor', 'Early atropine for bradycardia', 'For hypotension, give intravenous fluid rapidly and use an intravenous vasopressor. [[K7 s. 1847]] Ephedrine or adrenaline (epinephrine) can raise heart rate and arterial pressure together. [[K7 s. 1847]]']
  ],
  yer: [
    ['Intrathecal', 'Epidural or caudal dose', 'Entry into the subarachnoid space', 'Rapid-onset total spinal', 'The amount used for epidural and caudal anaesthesia is 5–10 times the spinal dose. [[K7 s. 1849]] When this amount is given intrathecally by mistake, onset is usually rapid. [[K7 s. 1849]]'],
    ['Subdural', 'Between dura and arachnoid', 'Space extending to the cranium', 'Delayed, patchy block', 'Because the subdural potential space extends into the skull, the drug can spread higher than in the epidural space. [[K7 s. 1849]] With an epidural dose, a block resembling a high spinal, delayed by 15–30 minutes and patchy in places, may be seen. [[K7 s. 1849]]'],
    ['Intravascular', 'Injection into an epidural vein', 'High serum level', 'CNS and cardiac signs', 'The needle tip may lie in an epidural vein, or the drug may be given through a catheter that has later entered a vein. [[K7 s. 1848]] Tinnitus and unusual sensations in the tongue are early clues. [[K7 s. 1848]]']
  ],
  bas: [
    ['Leak', 'Opening in the dura', 'CSF loss exceeds production', 'Intracranial hypotension', 'In the proposed mechanism, cerebrospinal fluid (CSF) leaks through the dural opening faster than it is produced, and intracranial pressure falls. [[K7 s. 1850]]'],
    ['Position', 'Sitting or standing', 'Increased headache', 'Relief on lying flat', 'The membranes that support the brain, especially the dura and tentorium, are stretched. [[K7 s. 1850]] Traction on vessels and cranial nerves can also contribute to the pain. [[K7 s. 1850]]'],
    ['Accompanying features', 'Traction on a cranial nerve', 'Diplopia or tinnitus', 'Ask about accompanying findings', 'When double vision develops, the sixth cranial nerve is most often affected. [[K7 s. 1850]] The fall in pressure due to CSF loss can also tear intracerebral veins and cause subdural haematoma. [[K7 s. 1850]]']
  ],
  yama: [
    ['Level of entry', 'Level of the dural puncture', 'Same space or one space below', 'Target: epidural space', 'First establish at which space the puncture occurred. [[K7 s. 1851]] In a blood patch, the blood is given into the epidural space outside the dura, not into the space containing CSF. [[K7 s. 1851]]'],
    ['Effect', '15–20 mL autologous blood', 'Mass effect or clotting', 'Reduction in CSF leak', 'The aim of the injection is to stop the ongoing CSF loss. [[K7 s. 1851]] Intracranial pressure may take time to recover after the leak stops. [[K7 s. 1851]]'],
    ['First patch', 'Patients with headache', 'First blood patch', 'About 90% respond', 'The denominator for the first response rate is all patients who received a first blood patch. [[K7 s. 1851]] Although the pain often goes immediately, explain to the patient that full relief may take a few hours. [[K7 s. 1851]]'],
    ['Second patch', 'Those who did not respond to the first patch', 'Second blood patch', 'About 90% of this group experience pain relief', 'When reading the second percentage, change the denominator. [[K7 s. 1851]] This time it concerns the patients who did not benefit from the first injection and had a second blood patch. [[K7 s. 1851]]']
  ],
  agri: [
    ['Haematoma', 'Sudden back and leg pain', 'Loss of power or sphincter function', 'Immediate MRI/CT and consultation', 'Sharp pain may be accompanied by motor weakness, sphincter dysfunction, or both. [[K7 s. 1852]] Onset is usually more sudden than with an epidural abscess. [[K7 s. 1852]]'],
    ['Abscess', 'Back pain and fever', 'Radicular pain or deficit', 'Investigate urgently for an abscess', 'Back pain with fever after an epidural should suggest an abscess. [[K7 s. 1853]] If radicular pain or a neurological deficit develops, investigation is even more urgent. [[K7 s. 1853]]'],
    ['TNS', 'Spinal block wears off', 'Pain radiating to the leg', 'No motor or sensory loss', 'Transient neurological symptoms (TNS) are also described as transient radicular irritation. [[K7 s. 1854]] The pain begins after the spinal anaesthetic wears off and resolves spontaneously within a few days. [[K7 s. 1854–1855]]']
  ],
  apse: [
    ['Local pain', 'Pain over the spine', 'Increases with percussion', 'Opportunity for early diagnosis', 'In the first stage, percussion over the spine increases the back pain. [[K7 s. 1853]]'],
    ['Root pain', 'The character of the pain changes', 'Spread along the nerve root', 'Speed up the investigation', 'In the second stage, radicular pain develops. [[K7 s. 1853]]'],
    ['Loss of function', 'Motor or sensory deficit', 'The sphincter may also be affected', 'Assess neurological function', 'The third stage involves loss of muscle power, sensation or sphincter function. [[K7 s. 1853]]'],
    ['Paralysis', 'Advanced neurological involvement', 'Paraplegia or paralysis', 'The deficit at diagnosis is related to prognosis', 'The fourth stage is characterised by paralysis. [[K7 s. 1853]] The speed of progression through the stages can vary, and early diagnosis is important. [[K7 s. 1853]]']
  ],
  kateter: [
    ['During placement', 'Persistent paraesthesia', 'Possible root trauma', 'Change the direction of the needle', 'Persistent paraesthesia and pain while the drug is being given are two separate warnings. [[K7 s. 1852]] With a painful injection, the first action is to stop giving the drug immediately and withdraw the needle. [[K7 s. 1852]]'],
    ['On withdrawal', 'Needle still in place', 'Catheter needs to be withdrawn', 'Withdraw together with the needle', 'Pulling the catheter alone back through the needle can leave a sheared piece in the tissue. [[K7 s. 1854]] If a piece has sheared off, the next decision depends on which tissue it remains in. [[K7 s. 1854]]'],
    ['After shearing', 'Where the fragment remains', 'Epidural space or superficial tissue', 'Observation or surgical removal', 'For a fragment remaining in the epidural space, the approach of many experts is to observe the patient. [[K7 s. 1854]] For a fragment remaining in superficial tissue, the book recommends surgical removal. [[K7 s. 1854]]']
  ],
  vaka: [
    ['Spinal dose', 'CSF from the epidural needle', 'Single injection with the spinal dose', 'Hold the needle and syringe in place briefly', 'The spinal dose can be given through the epidural needle. [[K7 s. 1856]] To reduce backflow of the drug through the large dural hole, the needle and syringe are held in place for a few moments. [[K7 s. 1856]]'],
    ['Catheter', 'Thread the catheter into the subarachnoid space', 'Continuous spinal anaesthesia', 'Redose if necessary', 'The catheter allows additional spinal doses and can reduce the incidence of post-dural puncture headache. [[K7 s. 1856]] Well below L2, the catheter should not be advanced more than 2–3 cm, to avoid cauda equina injury. [[K7 s. 1856]]'],
    ['General', 'Difficult airway', 'Awake fibreoptic intubation', 'Then general anaesthesia', 'If the neuraxial technique is abandoned, the option is to secure the patient\'s airway with awake fibreoptic intubation and then proceed to general anaesthesia. [[K7 s. 1855–1856]]']
  ]
};
const KL22E_RISKLER = [
  { ad: 'Young pregnant woman', alt: 20, ust: 50, oran: 'up to 20–50%',
    aciklama: 'Consider accidental dural puncture with a large-bore epidural needle in a young pregnant patient. [[K7 s. 1851]] Patient characteristics and needle gauge act in the same direction, and the book states that the highest risk is expected under these conditions. [[K7 s. 1851]]' },
  { ad: 'Caesarean section', alt: 3, ust: 4, oran: 'as low as 3–4%',
    aciklama: 'This time the procedure is spinal anaesthesia for caesarean section with a fine pencil-point needle. [[K7 s. 1851]] Pregnancy is common to both examples, but the nature of the procedure and the needle differ. [[K7 s. 1851]] The values shown are the low rates reported in these studies. [[K7 s. 1851]]' },
  { ad: 'Elderly man', alt: 0, ust: 1, oran: 'below 1%',
    aciklama: 'Read the expected risk of PDPH in an elderly man having spinal anaesthesia with a 27 G pencil-point needle. [[K7 s. 1851]] The book gives the incidence as less than one per cent without specifying an exact rate. [[K7 s. 1851]]' }
];
const KL22E_NAV = [
  ['risk','Complication map'], ['yuksek','High block'], ['yer','Injection site'], ['bas','Headache'],
  ['igne','PDPH risk and treatment'], ['agri','Back and leg pain'], ['apse','Infection and catheter'],
  ['vaka','Case'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl22eSekil(ad) {
  return '<div class="viz"><div data-viz="kl22e_' + ad + '"><ul>' +
    KL22E_AKIS[ad].map(a => '<li><b>' + a.slice(1, 4).join(' → ') + '</b> · ' + a[4] + '</li>').join('') + '</ul></div><p class="viz-cap" aria-live="polite"></p></div>';
}
SAYFALAR['dersler/klinik/22e'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 22 · Lesson 22e',
  baslik: 'Complications of neuraxial block (PDPH, haematoma, total spinal, TNS)',
  lede: 'A high block that begins with nausea, a headache that worsens on standing, and back pain with weakness require different decisions. [[K7 s. 1846–1847]] [[K7 s. 1850–1852]]',
  html: `
<nav class="wrap ders-nav">${KL22E_NAV.map(([id,ad]) => '<button data-scroll="kl22e-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl22e-risk"><h2>Recognise the complication by its mechanism</h2>
<p>Adverse effects after spinal, epidural and caudal block range from mild complaints to permanent disability and life-threatening conditions. [[K7 s. 1844]] The first distinction is between an excessive effect of a drug given in the right place, a problem related to the needle or catheter, and drug toxicity. [[K7 s. 1844]]</p>
${kl22eSekil('risk')}
<p>Procedural complications include ineffective or inadequate anaesthesia, subdural block, unintended subarachnoid block during an epidural procedure, and intravascular injection. [[K7 s. 1845–1846]] A catheter that is cut and left in situ, arachnoiditis, meningitis and epidural abscess are considered under the same heading. [[K7 s. 1845]]</p>
<h3>Event counts observed in one study</h3>
<p>Read each column together with its own number of procedures. [[K7 s. 1846]] There were 40,640 spinal and 30,413 epidural procedures, and the cells show the numbers of events reported in them. [[K7 s. 1846]]</p>
<table class="kl22e-sayilar"><caption>Serious events associated with spinal and epidural anaesthesia in the prospective study in France. [[K7 s. 1846]]</caption>
<thead><tr><th scope="col">Event</th><th scope="col">Spinal</th><th scope="col">Epidural</th></tr></thead>
<tbody><tr><th scope="row">Cardiac arrest</th><td>26</td><td>3 [[K7 s. 1846]]</td></tr><tr><th scope="row">Death</th><td>6</td><td>0 [[K7 s. 1846]]</td></tr><tr><th scope="row">Seizure</th><td>0</td><td>4 [[K7 s. 1846]]</td></tr><tr><th scope="row">Cauda equina syndrome</th><td>5</td><td>0 [[K7 s. 1846]]</td></tr><tr><th scope="row">Paraplegia</th><td>0</td><td>1 [[K7 s. 1846]]</td></tr><tr><th scope="row">Radiculopathy</th><td>19</td><td>5 [[K7 s. 1846]]</td></tr></tbody></table>
<p>For example, the 26 arrests and 6 deaths in the spinal group are separate outcomes. [[K7 s. 1846]] There are 4 reported cases of seizure in the epidural group; no seizure was recorded after spinal anaesthesia in the same series. [[K7 s. 1846]]</p>
<h3>How should reports of harm be interpreted?</h3>
<p>In a large study of regional anaesthesia, serious complications of spinal and epidural anaesthesia were found to be rare. [[K7 s. 1846]] The closed claims files of the American Society of Anesthesiologists, in turn, show the reasons for claims related to regional anaesthesia in the operating theatre. [[K7 s. 1846]]</p>
<ul><li><b>Share of claims.</b> Over the 20 years during 1980–1999, 18% of all claims relate to regional anaesthesia. [[K7 s. 1846]]</li>
<li><b>Outcome.</b> In 64% of these files the injury was judged to be temporary or non-disabling. [[K7 s. 1846]] Death is reported in 13%, permanent nerve damage in 10%, permanent brain damage in 8% and other permanent harm in 4%. [[K7 s. 1846]]</li>
<li><b>Technique and patient group.</b> 42% of regional anaesthesia claims relate to lumbar epidural and 34% to spinal anaesthesia, and obstetric patients predominate. [[K7 s. 1846]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl22e-yuksek"><h2>Support breathing and circulation together when the block rises</h2>
<p>Overdose, failure to reduce the standard dose in an elderly, pregnant, obese or very short patient, unusual sensitivity, or unexpected spread can lead to a high block. [[K7 s. 1846]] Nausea may appear before the measured blood pressure falls. [[K7 s. 1846]]</p>
${kl22eSekil('yuksek')}
<div class="cols"><article class="card"><h3>High spinal and total spinal</h3><p>When a spinal block rises to cervical levels, severe hypotension, bradycardia and respiratory insufficiency develop. [[K7 s. 1847]] The picture with loss of consciousness, apnoea and hypotension is called a high spinal, and a total spinal when the cranial nerves are also involved. [[K7 s. 1847]]</p><p>The apnoea is attributed less to phrenic paralysis from blockade of the C3–C5 roots than to severe, sustained hypotension reducing medullary perfusion. [[K7 s. 1847]] In the reported anterior spinal artery syndrome, prolonged severe hypotension together with a rise in spinal canal pressure is thought to play a part. [[K7 s. 1847]]</p></article>
<article class="card"><h3>From bradycardia to arrest</h3><p>Some of the older reports of arrest date from before routine pulse oximetry. [[K7 s. 1847]] Excessive sedation, unrecognised hypoventilation and hypoxia may have contributed to these events. [[K7 s. 1847]]</p><p>In large prospective studies, the incidence of arrest during spinal anaesthesia has been reported to be as high as 1/1,500. [[K7 s. 1847]] Many of the cases are young, healthy patients, and bradycardia has often preceded the arrest. [[K7 s. 1847]] Hypovolaemia, hypotension and bradycardia must be treated without delay. [[K7 s. 1847]]</p></article></div>
<p><b>Sacral effects.</b> Blockade of the S2–S4 root fibres with local anaesthetic lowers bladder tone and suppresses the micturition reflex. [[K7 s. 1848]] Epidural opioids can also impair normal micturition. [[K7 s. 1848]] <a href="#/dersler/fizyoloji/71">Physiology of the micturition reflex →</a></p>
</section>
<section class="wrap blk ders-sec" id="kl22e-yer"><h2>When the expected block does not develop, think about where the drug went</h2>
<p>The failure rate is low but measurable, and generally falls as the operator gains experience. [[K7 s. 1848]] CSF flowing from the spinal needle does not by itself guarantee successful anaesthesia. [[K7 s. 1848]]</p>
${kl22eSekil('yer')}
<ul><li><b>Inadequate spinal.</b> The needle may move during injection, the needle opening may not have fully entered the subarachnoid space, or the drug may be given into the subdural space or the nerve root sheath. [[K7 s. 1848]] <a href="#/dersler/klinik/22d">Causes of a failed epidural block →</a></li>
<li><b>Subdural block.</b> Because the amount of drug prepared for an epidural is larger, an epidural dose given in the wrong place has more serious consequences than a spinal dose given in the wrong place. [[K7 s. 1849]] The effects can last from one hour to several hours. [[K7 s. 1849]] Supportive treatment is given as for a high spinal, with intubation, mechanical ventilation and circulatory support if necessary. [[K7 s. 1849]]</li>
<li><b>Prevention.</b> In epidural and caudal procedures, aspirate carefully through the needle or catheter before every injection, use a test dose and give the local anaesthetic in divided doses. [[K7 s. 1848–1849]] Treat each fraction like a new test dose and monitor the patient closely for early signs. [[K7 s. 1848]] These measures help to reduce the risk of both intravascular injection and unintended total spinal. [[K7 s. 1848–1849]]</li></ul>
<h3>Local anaesthetic systemic toxicity (LAST)</h3>
<p>In epidural and caudal block, intravascular injection can raise the serum drug level rapidly; the usual spinal dose is too small to cause systemic toxicity. [[K7 s. 1848]] Excessive absorption can also produce toxic blood levels, but this route is uncommon with an appropriate epidural or caudal dose. [[K7 s. 1854]]</p>
<div class="cols"><article class="card"><h4>Which signs?</h4><p>In the central nervous system, seizures and loss of consciousness may be seen; in the circulation, hypotension, arrhythmia, reduced contractility and asystole. [[K7 s. 1848]]</p><p>As nerve-blocking potency increases, the capacity to cause seizures and cardiac toxicity follows a similar ranking. [[K7 s. 1849]] Chloroprocaine has relatively low potency and is metabolised very rapidly. [[K7 s. 1849]] Lidocaine and mepivacaine are in the intermediate group; levobupivacaine, ropivacaine, bupivacaine and tetracaine are in the most potent and most toxic group. [[K7 s. 1849]] <a href="#/dersler/farmakoloji/11a">Actions and toxicity of local anaesthetics →</a></p></article>
<article class="card"><h4>If arrest develops</h4><ol><li>Start advanced cardiac life support. [[K7 s. 1848]]</li><li>Give a 1.5 mL/kg bolus of 20% lipid emulsion. [[K7 s. 1848]] The book gives 0.25 mL/kg for the continuing infusion but does not state the time unit. [[K7 s. 1848]]</li><li>Give adrenaline (epinephrine) in increments of 1 microgram/kg rather than a large dose of 10 micrograms/kg. [[K7 s. 1849]]</li><li>If cardiac function does not return, additional lipid can be given up to 10 mL/kg. [[K7 s. 1849]] If there is no response to resuscitation, cardiopulmonary bypass can be used. [[K7 s. 1849]]</li></ol><p>Lipid emulsion forms a reservoir in the blood that sequesters local anaesthetic, helping to draw the drug away from the heart and brain. [[K7 s. 1848–1849]]</p><p class="note plain"><b>Atlas note.</b> The book does not give the time unit for the lipid infusion; in current LAST checklists the continuing rate is 0.25 mL/kg/min.</p></article></div></section>
<section class="wrap blk ders-sec" id="kl22e-bas"><h2>Post-dural puncture headache (PDPH)</h2>
<p>The distinguishing question is in which position the pain worsens. [[K7 s. 1850]] A headache that worsens on sitting or standing and eases on lying flat usually begins 12–72 hours after the procedure, sometimes immediately. [[K7 s. 1850]]</p>
${kl22eSekil('bas')}
<ul><li><b>After which procedure?</b> PDPH can develop after procedures that cross the dura, such as diagnostic lumbar puncture, myelography and spinal anaesthesia. [[K7 s. 1850]] Accidental dural puncture occurs when an epidural needle passes through the epidural space into the subarachnoid space. [[K7 s. 1850]] An epidural catheter can also puncture the dura at any time. [[K7 s. 1850]]</li>
<li><b>Was the puncture recognised?</b> CSF flowing from the epidural needle or obtained on catheter aspiration usually reveals the puncture immediately. [[K7 s. 1850]] PDPH can also develop after an apparently uneventful epidural anaesthetic, simply because the needle tip has grazed through the dura. [[K7 s. 1850]]</li>
<li><b>What is the pain like?</b> It is typically bilateral, felt in the forehead, behind the eyes or in the occipital region, and radiates to the neck. [[K7 s. 1850]] It may be constant or throbbing, and photophobia and nausea may accompany it. [[K7 s. 1850]]</li>
<li><b>What other causes are there?</b> When assessing the headache of a patient with a history of dural puncture, also consider migraine, caffeine withdrawal, meningeal infection and subarachnoid haemorrhage. [[K7 s. 1851]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl22e-igne"><h2>Needle tip, patient characteristics and blood patch</h2>
<p>Who will have a headache after a dural puncture depends both on the gauge and tip shape of the needle and on the characteristics of the patient. [[K7 s. 1851]]</p>
<div class="viz"><div data-viz="kl22e_igne"><p>When the needles have the same gauge, the probability of headache with a cutting tip is higher than with a pencil-point needle. [[K7 s. 1851]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Under which conditions does the risk change?</h3>
<div class="viz"><div data-viz="kl22e_oran"><ul>${KL22E_RISKLER.map(r => '<li><b>' + r.ad + ' · ' + r.oran + '</b> ' + r.aciklama + '</li>').join('')}</ul></div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li>A larger needle, young age, female sex and pregnancy are associated with increased risk. [[K7 s. 1851]] Accidental dural puncture with a large-bore epidural needle in a young pregnant woman combines these factors, and the expected risk can be as high as 20–50%. [[K7 s. 1851]]</li>
<li>In an elderly man with a 27 G pencil-point needle, the expected rate is below 1%. [[K7 s. 1851]] In obstetric patients given spinal anaesthesia for caesarean section with a fine pencil-point needle, rates as low as 3–4% have been reported. [[K7 s. 1851]]</li></ul>
<h3>Conservative treatment and blood patch</h3>
<ol><li><b>Position and analgesia.</b> Lying supine reduces the hydrostatic pressure that drives fluid out through the dural opening, and so reduces the headache. [[K7 s. 1851]] Paracetamol, non-steroidal anti-inflammatory drugs (NSAIDs) or opioids can be used for the pain. [[K7 s. 1851]]</li>
<li><b>Fluids, caffeine and avoiding straining.</b> Oral or intravenous fluids and caffeine stimulate CSF production. [[K7 s. 1851]] Caffeine also constricts the intracranial vessels, because cerebral vasodilatation is thought to develop in response to the intracranial pressure that falls with the CSF leak. [[K7 s. 1851]] Stool softeners and a soft diet aim to reduce straining with a Valsalva manoeuvre. [[K7 s. 1851]]</li>
<li><b>Other approach.</b> Sphenopalatine ganglion block, with local anaesthetic applied to the posterior nasopharynx on swabs, is a suggested option. [[K7 s. 1851]] Despite conservative treatment, the headache can last for days. [[K7 s. 1851]]</li>
<li><b>Epidural blood patch.</b> 15–20 mL of autologous blood is injected into the epidural space at the level of the dural puncture or one space below. [[K7 s. 1851]] This commonly used and effective treatment is thought to stop the continuing CSF leak by mass effect or by forming a clot. [[K7 s. 1851]]</li>
<li><b>Assessing the response.</b> The pain usually resolves immediately and completely, but it may take a few hours for CSF production to raise intracranial pressure again. [[K7 s. 1851]] About 90% respond to the first patch, and about 90% of those who did not respond to the first experience pain relief after the second injection. [[K7 s. 1851]]</li></ol>
${kl22eSekil('yama')}
<div class="viz"><div class="viz-head"><h3>Performing an epidural blood patch</h3></div><div data-viz="kl22e_yama_resim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">15–20 mL of autologous blood is injected into the epidural space; a prophylactic blood patch is not recommended. [[K7 s. 1851]]</p></div>
<p>The authors of the book do not recommend a prophylactic blood patch after accidental dural puncture. [[K7 s. 1851]] Not every patient develops PDPH, and prophylactic application has not been shown to be sufficiently effective. [[K7 s. 1851]]</p></section>
<section class="wrap blk ders-sec" id="kl22e-agri"><h2>When there is back and leg pain, ask about neurological function</h2>
<p>Mild local pain after the procedure is a common complaint, whereas a persistent neurological deficit requires exclusion of haematoma and abscess, even after an apparently uneventful block. [[K7 s. 1850]] [[K7 s. 1852]]</p>
${kl22eSekil('agri')}
<div class="viz"><div class="viz-head"><h3>Sagittal section of epidural haematoma and abscess</h3></div><div data-viz="kl22e_agri_resim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Back pain with neurological loss requires urgent imaging and neurosurgical assessment. [[K7 s. 1852–1853]]</p></div>
<h3>Local tissue trauma and direct nerve injury</h3>
<p>Trauma as the needle passes through skin, subcutaneous tissue, muscle and ligaments causes bruising and local inflammation. [[K7 s. 1850]] Reflex muscle spasm may accompany it. [[K7 s. 1850]] Up to 25–30% of patients having general anaesthesia also report postoperative back pain, and chronic back pain is common in the population. [[K7 s. 1850]]</p>
<p>Local tenderness or pain is often mild and self-limiting, sometimes lasting weeks. [[K7 s. 1850]] If treatment is needed, paracetamol or an NSAID is usually enough, but back pain can also be the first warning of a haematoma or abscess. [[K7 s. 1850]]</p>
<ul><li><b>Root and spinal cord.</b> Performing the block below the level where the conus ends can prevent spinal cord injury. [[K7 s. 1852]] The book gives the level of the conus as L1 in adults and L3 in children. [[K7 s. 1852]] Most peripheral neuropathies caused by direct trauma to a root recover, and some are permanent. [[K7 s. 1852]]</li>
<li><b>Warning during the procedure.</b> With persistent paraesthesia during neuraxial anaesthesia or analgesia, redirect the needle. [[K7 s. 1852]] If the injection is painful, stop immediately and withdraw the needle. [[K7 s. 1852]] Injection into the spinal cord can cause paraplegia, and conus injury can cause dysfunction of the sacral nerves alone. [[K7 s. 1852]]</li>
<li><b>After delivery.</b> Lateral femoral cutaneous neuropathy and foot drop were described among the complications of childbirth even before obstetric epidural analgesia became widespread. [[K7 s. 1852]] The timing of a new deficit alone does not indicate direct block-related damage. [[K7 s. 1852]]</li></ul>
<h3>Do not delay the decision in haematoma</h3>
<p>Damage to the epidural veins by the needle or catheter often causes small bleeds without clinical consequences. [[K7 s. 1852]] The incidence of spinal canal haematoma has been estimated at about 1/150,000 for epidural block and about 1/220,000 for spinal anaesthesia. [[K7 s. 1852]]</p>
<ul><li><b>In whom, and when?</b> The great majority of reported cases have a disease-related or drug-related coagulation disorder. [[K7 s. 1852]] Removal of the catheter, as well as its insertion, can cause bleeding, and some haematomas developed immediately after removal. [[K7 s. 1852]]</li>
<li><b>If in doubt.</b> Request magnetic resonance imaging (MRI) or computed tomography (CT) together with an immediate neurosurgical consultation. [[K7 s. 1852]] Delay can result in permanent sequelae from neuronal ischaemia, and good neurological recovery has been reported in many patients who had early surgical decompression. [[K7 s. 1852]]</li>
<li><b>Decision before the procedure.</b> The book recommends avoiding neuraxial anaesthesia in the presence of coagulopathy, marked thrombocytopenia, platelet dysfunction, or fibrinolytic/thrombolytic therapy. [[K7 s. 1853]] In these patients the practice guidelines should be reviewed, and the balance of benefits and risks should be discussed explicitly when obtaining informed consent. [[K7 s. 1853]]</li></ul>
<h3>The pattern of drug and position in TNS</h3>
<p>First described in 1993, TNS is most often associated with hyperbaric lidocaine, with a reported incidence of up to 12%. [[K7 s. 1854–1855]] It has been reported at 2% with tetracaine and 1% with bupivacaine. [[K7 s. 1855]] It has also been seen with mepivacaine, prilocaine, procaine and subarachnoid ropivacaine, and cases have been reported after epidural anaesthesia. [[K7 s. 1855]]</p>
<p>The highest incidence is in day-case patients, especially men operated on in the lithotomy position. [[K7 s. 1855]] The lowest incidence has been reported in inpatients operated on in positions other than lithotomy. [[K7 s. 1855]]</p></section>
<section class="wrap blk ders-sec" id="kl22e-apse"><h2>Epidural abscess, from the first clue to treatment</h2>
<p>Epidural abscess is rare but can have severe consequences, and the reported incidence varies from one in 6,500 epidurals to one in 500,000 epidurals. [[K7 s. 1853]] Most anaesthesia-related cases involve an epidural catheter. [[K7 s. 1853]] In one series the mean time from catheter insertion to symptoms was 5 days, and in some patients presentation was delayed for weeks. [[K7 s. 1853]]</p>
${kl22eSekil('apse')}
<h3>When an abscess is suspected</h3>
<ol><li>If the catheter is still in place, remove it and send the tip for culture. [[K7 s. 1853–1854]] Examine the insertion site for infection, sample any pus that comes out on squeezing, and take blood cultures. [[K7 s. 1854]]</li>
<li>If suspicion is high, treatment covering staphylococci can be started after cultures are taken. [[K7 s. 1854]] The most common organisms are <i>Staphylococcus aureus</i> and <i>S. epidermidis</i>. [[K7 s. 1854]]</li>
<li>Perform MRI or CT to confirm or exclude the diagnosis, and consult neurosurgery and infectious diseases specialists without delay. [[K7 s. 1854]]</li>
<li>Besides antibiotics, decompression by laminectomy is usually needed. [[K7 s. 1854]] Percutaneous drainage under fluoroscopy or CT guidance has also been performed. [[K7 s. 1854]]</li></ol>
<div class="cols"><article class="card"><h3>Meningitis, arachnoiditis and sterility</h3><p>Contamination of equipment or of the injected solution, or carrying skin organisms inwards, can cause infection in the subarachnoid space. [[K7 s. 1853]] A catheter left in place can become colonised with skin flora. [[K7 s. 1853]]</p><p>A strict sterile technique must be used. [[K7 s. 1853]] If institutional policy allows relatives to be present in the delivery room, they are told to avoid contaminating the sterile tray when approaching it. [[K7 s. 1853]] They are asked to wear a mask to prevent oral flora from reaching the tray. [[K7 s. 1853]]</p></article>
<article class="card"><h3>Prevention when using catheters</h3><p>The recommended measures are to reduce catheter manipulation, keep the system closed whenever possible, and use a bacterial filter with 0.22 µm pores. [[K7 s. 1854]] Another recommendation is to remove the catheter after a set time, or to change the catheter, filter and solution. [[K7 s. 1854]] Some clinicians remove or replace all epidural catheters after 4 days. [[K7 s. 1854]]</p>
<p>Pulling the catheter back through the needle in situ can cause it to be cut and left in the tissue. [[K7 s. 1854]] If withdrawal is necessary, remove the two together with care. [[K7 s. 1854]] If the sheared fragment is in the epidural space, many experts recommend leaving it in place and observing; if it is in superficial tissue, removing it surgically. [[K7 s. 1854]]</p></article></div>
${kl22eSekil('kateter')}</section>
<section class="wrap blk ders-sec" id="kl22e-vaka"><h2>Case · Cystoscopy and ureteric stent</h2>
<article class="card"><p>A 56-year-old man, scheduled for cystoscopy and ureteric stent insertion for a large kidney stone, has a history of C3–C6 fusion and L3–L5 laminectomy with fusion. [[K7 s. 1855]] He cannot flex or extend his neck, and his airway is Mallampati IV. [[K7 s. 1855]] After the options are explained, he chooses epidural anaesthesia, but the dura is punctured at the L1–L2 attempt. [[K7 s. 1856]]</p></article>
${kl22eSekil('vaka')}
<p>Cystoscopy and ureteric stent insertion usually require general or neuraxial anaesthesia, and the choice rests on the patient's preference after informed consent. [[K7 s. 1855]] The absence of neck movement and the airway anatomy suggest that intubation, and possibly ventilation, will be difficult. [[K7 s. 1855]]</p>
<p>Anatomy altered by lumbar surgery can make the procedure more difficult and increase the risk of failure, accidental dural puncture during epidural placement, paraesthesia and unpredictable drug spread. [[K7 s. 1855]] Sympathectomy and the fall in pressure develop more slowly with an epidural than with a spinal. [[K7 s. 1856]] In both, marked hypotension is treated with a vasoconstrictor and fluid, and bradycardia with an anticholinergic. [[K7 s. 1856]]</p>
<p><b>Repeat the epidural through an adjacent space?</b> Some of the local anaesthetic can pass through the large dural hole into the subarachnoid space. [[K7 s. 1856]] The sensory and motor block can therefore rise higher than expected. [[K7 s. 1856]]</p></section>
<section class="wrap blk ders-sec" id="kl22e-p1"><h2>Part I · Multiple true/false</h2><p>Assess each statement separately.</p>
<div data-viz="mtf" data-q="kl22e-1"></div><div data-viz="mtf" data-q="kl22e-2"></div><div data-viz="mtf" data-q="kl22e-3"></div></section>
<section class="wrap blk ders-sec" id="kl22e-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<p><b>Scenario.</b> A patient with cervical and lumbar fusion and a Mallampati IV airway has chosen an epidural for a ureteric stent. [[K7 s. 1855–1856]] CSF flows from the epidural needle at L1–L2. [[K7 s. 1856]] What options do you offer the patient?</p>
<h3>Answer outline</h3><ol class="iskelet"><li>Relate the limited neck movement to difficult intubation and possible difficult ventilation, and the lumbar surgery to technical failure and unpredictable spread. [[K7 s. 1855]]</li><li>Explain the options of a spinal dose through the epidural needle, continuous spinal with a subarachnoid catheter, and general anaesthesia after awake fibreoptic intubation. [[K7 s. 1856]]</li><li>Address backflow with a single injection, cauda equina injury with continuous spinal, and the risk of a high block if an epidural is given at an adjacent level. [[K7 s. 1856]]</li></ol>
<p><b>Draw/Describe.</b> Show the three options after the dural puncture in a branching diagram, and describe step by step the support of oxygenation, ventilation and circulation if a high block develops. [[K7 s. 1847]] [[K7 s. 1856]]</p>
<h3>Follow-up questions</h3><ul><li>How do you ask about the relationship of the headache to position?</li><li>At which space and with how much blood do you perform the blood patch?</li><li>Which investigation and consultation do you request for sudden back pain and loss of power after catheter removal?</li></ul></section>
<section class="wrap blk ders-sec" id="kl22e-ozet"><h2>Summary</h2><ul class="ozet"><li>With a rising block, take nausea and arm weakness seriously, and support oxygenation, ventilation and circulation. [[K7 s. 1846–1847]]</li><li>A headache that eases on lying flat suggests PDPH, and an epidural blood patch is an effective treatment. [[K7 s. 1850–1851]]</li><li>Look for a haematoma with acute pain and motor loss, and for an abscess with back pain and fever. [[K7 s. 1852–1853]]</li><li>In TNS there is pain radiating to the legs after the block wears off, and sensory and motor function are preserved on examination. [[K7 s. 1854–1855]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22e"></div>
<div class="ders-gec"><a href="#/dersler/klinik/22d">← Epidural and caudal anaesthesia</a><a href="#/dersler/klinik/23a">Next: Peripheral nerve blocks: principles, ultrasound, catheters and fascial planes →</a></div></section>`
};
