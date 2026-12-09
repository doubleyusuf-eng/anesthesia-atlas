VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22b-1'] = {
  no: 1, kok: 'Block level and organ function', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1801–1804]]',
  onermeler: [
    {t:'The upper limit of motor block is usually more cranial than that of sympathetic block.', d:false, n:'Sympathetic block can reach the highest level, whereas motor block usually stays a few segments below the sensory block. [[K7 s. 1801]]'},
    {t:'In a high block, conduction in the cardiac accelerator fibres may be interrupted.', d:true, n:'Blockade of sympathetic fibres arising from T1–T4 can contribute to bradycardia. [[K7 s. 1802]]'},
    {t:'A marked fall in tidal volume is usual in a high thoracic block.', d:false, n:'Tidal volume is preserved, while weakening of forced expiration slightly reduces vital capacity. [[K7 s. 1803]]'},
    {t:'Parasympathetic control of the bladder may be affected by a lumbosacral block.', d:true, n:'Lumbar and sacral block can interrupt both sympathetic and parasympathetic control. [[K7 s. 1804]]'},
    {t:'The direct effect of phenylephrine is to increase heart rate.', d:false, n:'Its direct alpha-adrenergic effect increases vascular resistance, and the reflex response may worsen bradycardia. [[K7 s. 1803]]'}
  ]
};
VERI.sorular['kl22b-2'] = {
  no:2, kok:'Patient selection and drug interruption', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1806–1811]]',
  onermeler:[
    {t:'Infection at the puncture site is an absolute contraindication.', d:true, n:'The book classes infection at the puncture site as an absolute contraindication and sepsis as a relative one. [[K7 s. 1806]]'},
    {t:'A pre-existing neurological deficit should be documented at the preoperative examination.', d:true, n:'The book recommends documenting existing deficits in detail during the preoperative neurological examination, as it may be difficult to tell whether subsequent deterioration is due to the block. [[K7 s. 1807]]'},
    {t:'The book defines a safe residual anti-Xa threshold for rivaroxaban.', d:false, n:'Testing may be considered before the recommended waiting period has elapsed, but an acceptable level of activity has not been defined. [[K7 s. 1809]]'},
    {t:'Stopping antiplatelet therapy after recent coronary stent placement can lead to acute myocardial infarction.', d:true, n:'Stent thrombosis can be followed by acute ST-elevation myocardial infarction. [[K7 s. 1811]]'},
    {t:'The recommended interruption for dabigatran is independent of renal function.', d:false, n:'The book reports longer interruption as creatinine clearance falls. [[K7 s. 1809–1810]]'}
  ]
};
VERI.sorular['kl22b-3'] = {
  no:3, kok:'Heparin and the neuraxial catheter', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1811–1813]]',
  onermeler:[
    {t:'A bloody epidural puncture necessarily requires cancellation of surgery.', d:false, n:'If systemic heparin is planned, the risk is discussed with the surgeon and close postoperative monitoring is needed. [[K7 s. 1811]]'},
    {t:'If LMWH has been used for more than four days, a platelet count is requested before the block.', d:true, n:'Heparin-induced thrombocytopenia can also occur with low molecular weight heparin. [[K7 s. 1812]]'},
    {t:'If twice-daily LMWH is to be started, the catheter is removed before the first dose.', d:true, n:'In this regimen, the timing of the first dose must take into account both the interval since the block and the interval since catheter removal. [[K7 s. 1812]]'},
    {t:'With once-daily LMWH, at least 24 hours are recommended between the first and second doses.', d:true, n:'The first dose is given no earlier than 12 hours after needle placement, and the second no earlier than 24 hours after the first. [[K7 s. 1812]]'},
    {t:'The study conditions for prophylaxis with fondaparinux include a single needle pass.', d:true, n:'The book also specifies an atraumatic block and no indwelling catheter. [[K7 s. 1812–1813]]'}
  ]
};

// Her dalın kısa yolu SVG'de, klinik koşulları canlı açıklamada görünür.
const KL22B_DALLAR = {
  lif: [
    ['Sympathetic', ['Small myelinated B fibre','Temperature sensitivity','Most cranial limit'], 'Sympathetic block assessed by temperature sensitivity can reach two or more segments above the sensory level determined by pain and light touch. [[K7 s. 1801]]'],
    ['Sensory', ['Dorsal root','Somatic and visceral afferents','Loss of pain transmission'], 'When conduction in the dorsal root fibres is interrupted, transmission of painful stimuli from both the body wall and the internal organs is blocked. [[K7 s. 1801]]'],
    ['Motor', ['Ventral root','Impulses to skeletal muscle','Loss of muscle tone'], 'Motor block usually stays a few segments below the sensory block, so pain and movement tests may not show the same upper limit. [[K7 s. 1801]]']
  ],
  dolasim: [
    ['Veins', ['T5–L1 vasomotor fibres','Pooling in the viscera and legs','Reduced effective circulating volume'], 'Dilatation of the capacitance vessels keeps blood in the venous bed, and cardiac output often falls. [[K7 s. 1802]]'],
    ['Arteries', ['Arterial dilatation','Fall in systemic resistance','Compensation above the block'], 'If the sensory block is limited to the lower thoracic dermatomes, vasoconstriction above the block can limit the fall in blood pressure caused by arterial dilatation. [[K7 s. 1802]]'],
    ['High block', ['Rise of the sympathetic block','Block of the T1–T4 accelerator fibres','Bradycardia and hypotension'], 'A high block prevents compensatory vasoconstriction. If bradycardia accompanies arterial dilatation and venous pooling, blood pressure can fall sharply. [[K7 s. 1802]]']
  ],
  organ: [
    ['Respiration', ['Block of the abdominal muscles','Weakening of forced expiration','Small fall in vital capacity'], 'Innervation of the diaphragm by C3–C5 fibres via the phrenic nerve explains why tidal volume is preserved even with a high thoracic block. [[K7 s. 1803]]'],
    ['Bowel', ['Reduced sympathetic tone','Vagal predominance','Active peristalsis'], 'The bowel contracts and becomes smaller, peristalsis continues, and a block added to general anaesthesia can improve operating conditions in intestinal surgery. [[K7 s. 1804]]'],
    ['Bladder', ['Lumbosacral block','Loss of autonomic control','Temporary urinary retention'], 'When sympathetic and parasympathetic control of the bladder is interrupted, retention can persist until the block wears off. [[K7 s. 1804]]'],
    ['Stress response', ['Surgical trauma','Somatic and visceral afferents','Systemic neuroendocrine response'], 'The systemic response accompanying local inflammation is suppressed most when afferent transmission is blocked before the incision and the block is continued after surgery. [[K7 s. 1804–1805]]']
  ],
  secim: [
    ['Absolute', ['Infection at the puncture site','Absolute contraindication','Do not perform a neuraxial block'], 'Inability to obtain consent, coagulopathy or another bleeding diathesis, severe hypovolaemia and raised intracranial pressure also belong to this group. [[K7 s. 1806]]'],
    ['Relative', ['Pre-existing deficit','Relative contraindication','Examination and individual risk assessment'], 'In selected patients the perioperative benefit may outweigh the neurological risk, and a detailed record of existing deficits is the basis of assessment. [[K7 s. 1807]]'],
    ['Controversial', ['Previous back surgery at the puncture site','Controversial contraindication','Consider both patient and procedural factors'], 'Complex surgery, long procedures, major blood loss and manoeuvres that may impair breathing also belong to the book\'s controversial group. [[K7 s. 1807]]']
  ],
  oral: [
    ['Rivaroxaban',['Last dose → block','72 h interruption','Catheter removal → first dose: 6 h'], 'If rivaroxaban has been given with the catheter in place, waiting 22–26 hours before removal or assessing anti-Xa activity is recommended. [[K7 s. 1809]]'],
    ['Apixaban',['Last dose → block','72 h interruption','Catheter removal → first dose: 6 h'], 'The book gives recommendations similar to those for rivaroxaban, but states that if apixaban is given accidentally after surgery, 26–30 hours should pass before the catheter is removed. [[K7 s. 1809]]'],
    ['Edoxaban',['Last dose → block','72 h interruption','Catheter removal → first dose: 6 h'], 'If edoxaban has been given with the catheter in place, waiting 20–28 hours before removal or performing an anti-Xa test is recommended. [[K7 s. 1809]]'],
    ['Betrixaban',['Last dose → block','3 days\' interruption','Catheter removal → first dose: 5 h'], 'If betrixaban is given with the catheter in place, waiting 72 hours before removal is recommended, and a block should not be performed if creatinine clearance is below 30 mL/min. [[K7 s. 1809]]']
  ],
  klirens: [
    ['>80',['Creatinine clearance >80 mL/min','Withhold dabigatran','72 h before the block'], 'If an earlier procedure is considered, thrombin time or ecarin clotting time can be assessed, but the dabigatran activity regarded as safe has not been defined. [[K7 s. 1809–1810]]'],
    ['50–79',['Creatinine clearance 50–79 mL/min','Withhold dabigatran','96 h before the block'], 'In this range the book extends the 72-hour interruption used for patients with better renal function to 96 hours. [[K7 s. 1809–1810]]'],
    ['30–49',['Creatinine clearance 30–49 mL/min','Withhold dabigatran','120 h before the block'], 'If creatinine clearance is 30–49 mL/min, the recommended drug-free interval before the block is 120 hours. [[K7 s. 1810]]'],
    ['<30',['Creatinine clearance <30 mL/min','Dabigatran use','Neuraxial anaesthesia is not recommended'], 'For the lowest clearance group, the book advises avoiding neuraxial anaesthesia rather than giving a longer waiting time. [[K7 s. 1810]]']
  ],
  trombosit: [
    ['Maintenance',['Thienopyridine or ticagrelor','Catheter removal','Return to maintenance therapy'], 'For ticlopidine, clopidogrel and prasugrel, treatment can restart at catheter removal if no loading dose is planned, and a similar recommendation is given for ticagrelor. [[K7 s. 1811]]'],
    ['Loading',['Thienopyridine or ticagrelor','Catheter removal','Wait 6 h before giving a loading dose'], 'When deciding the interval between catheter removal and the next dose, consider whether a loading dose is needed. [[K7 s. 1811]]'],
    ['Dipyridamole',['Drug interruption → block: 24 h','Catheter removal','Restart: after 6 h'], 'For dipyridamole the book defines the interruption before the block and the wait after catheter removal separately. [[K7 s. 1811]]']
  ],
  heparin: [
    ['Low-dose SC',['5000 units of subcutaneous UFH','4–6 h after the dose','Block or catheter removal'], 'Low-dose subcutaneous unfractionated heparin prophylaxis alone is not a contraindication to a block or to catheter removal. [[K7 s. 1811]]'],
    ['Systemic',['Neuraxial block first','At least 1 h','Heparin during surgery'], 'If systemic heparin will be given during surgery, an interval of at least one hour can be left between the block and the drug. [[K7 s. 1811]]'],
    ['Infusion',['Heparin with the catheter in place','Pause or stop the infusion','Assess coagulation'], 'If a heparin infusion is started after an epidural catheter has been placed, the catheter is removed only after heparin has been paused and coagulation assessed. [[K7 s. 1811]]']
  ],
  dmah: [
    ['Twice-daily dosing',['Block → first dose: at least 12 h','Remove the catheter before the first dose','Removal → dose: at least 4 h'], 'In a twice-daily plan, both the time since the block and the time since catheter removal are considered for the first postoperative dose. [[K7 s. 1812]]'],
    ['Once-daily dosing',['Needle placement → first dose: at least 12 h','First dose → second dose: at least 24 h','Is the patient taking any other drug that affects haemostasis?'], 'If there is no other drug affecting haemostasis, the catheter may stay in place with a once-daily regimen. [[K7 s. 1812]]'],
    ['Catheter removal with once-daily dosing',['Last LMWH dose','Remove the catheter after 12 h','Wait 4 h for the next dose'], 'The 12 hours before catheter removal start from the last drug dose, whereas the wait for the next dose starts from catheter removal. [[K7 s. 1812]]']
  ],
  hedef: [
    ['Warfarin',['Production of factors','VII, IX, X and prothrombin','Reduced production'], 'Warfarin reduces the production of several factors, so prothrombin time and INR are considered in the assessment before a block. [[K7 s. 1808–1809]]'],
    ['Anti-Xa',['Factor Xa','Formation of thrombin from prothrombin','Inhibition at the Xa level'], 'The figure places fondaparinux, rivaroxaban and apixaban at the Xa step, and the effect of factor Xa inhibitors can be assessed with Xa inhibition tests. [[K7 s. 1808–1810]]'],
    ['Heparins',['Unfractionated heparin or LMWH','Factor Xa and thrombin','Inhibition at two targets'], 'In the book\'s coagulation diagram, unfractionated heparin and low molecular weight heparin are connected to both the Xa and the thrombin steps. [[K7 s. 1808–1809]]'],
    ['Dabigatran',['Prothrombin → thrombin','Direct thrombin inhibition','Fibrin formation is affected'], 'Dabigatran targets active thrombin, and thrombin clotting time tests can be used to investigate its effect. [[K7 s. 1809–1810]]']
  ],
  uyanik: [
    ['Lumbar block in adults',['Block together with general anaesthesia','Risk of movement ↔ patient feedback','Timing is debated'], 'Some clinicians perform lumbar epidural or spinal puncture under deep sedation or anaesthesia. [[K7 s. 1815]]'],
    ['Thoracic / cervical',['Thoracic or cervical puncture','Except in unusual circumstances','Awake, responsive patient'], 'There is broader agreement that the patient should be awake and responsive during the procedure, although opinion is not unanimous. [[K7 s. 1815]]'],
    ['Child',['Paediatric neuraxial procedure','Especially caudal or epidural','Usually under general anaesthesia'], 'Young children may find it difficult to cooperate, which can limit the use of regional anaesthesia alone. Paediatric caudal and epidural blocks are usually performed under general anaesthesia. [[K7 s. 1807]] [[K7 s. 1815]]']
  ]
};

const KL22B_NAV = [
  ['kok','Root and fibre'], ['basinc','Circulation'], ['organ','Organ responses'], ['secim','Patient selection'],
  ['oral','Oral anticoagulants'], ['trombosit','Antiplatelets'], ['heparin','Unfractionated heparin'],
  ['dmah','LMWH'], ['obstetri','Obstetric decision'], ['uyanik','Wakefulness'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl22bSekil(ad, baslik) {
  const dallar = KL22B_DALLAR[ad] || [];
  const okuma = dallar.map(([etiket, yol, aciklama]) =>
    `<li><b>${etiket}.</b> ${yol.join(' → ')}. ${aciklama.match(/\[\[.*?\]\]$/)[0]} ${aciklama}</li>`).join('');
  const liste = okuma ? '<ul>'+okuma+'</ul>' : '';
  const tasinacak = ['secim','oral','trombosit','heparin','dmah','uyanik'].includes(ad);
  return `${tasinacak ? liste : ''}<div class="viz kl22b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22b_${ad}">${tasinacak ? '' : liste}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}
SAYFALAR['dersler/klinik/22b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 22 · Lesson 22b',
  baslik:'Physiology of neuraxial block, indications and contraindications, and anticoagulant guidelines',
  lede:'How well does the level of loss of pain sensation explain the circulatory response? How are the block, catheter removal and restarting of the drug timed in a patient receiving antithrombotic therapy?',
  html: `<nav class="wrap ders-nav" aria-label="In this lesson">${KL22B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl22b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22b-kok"><h2>One injection, different block levels</h2>
<p class="intro">At least when the block begins, the main site of action is thought to be the nerve root, but structures within the spinal cord may also be affected in spinal and epidural anaesthesia. [[K7 s. 1800]]</p>
${kl22bSekil('lif','Which function are you examining?')}
<p class="viz-foot">The coloured roots show the typical block limit of the selected function. The segment ranges are schematic. [[K7 s. 1801]]</p>
<ul><li><b>Spinal.</b> Local anaesthetic injected into the cerebrospinal fluid comes into direct contact with the roots in the subarachnoid space, and a dense sensory and motor block can be achieved with a small volume and dose. [[K7 s. 1800–1801]]</li>
<li><b>Epidural and caudal.</b> The drug surrounds the roots in the epidural space, and a neuraxial block needs a larger volume and more drug molecules. [[K7 s. 1800–1801]] The ideal level for an epidural injection is the midpoint of the dermatomes to be anaesthetised. [[K7 s. 1801]]</li>
<li><b>Surgical conditions.</b> Afferent transmission of somatic and visceral pain is interrupted in the dorsal root, and motor and autonomic outflow in the ventral root. [[K7 s. 1801]] When loss of pain is accompanied by loss of skeletal muscle tone, conditions become favourable for surgery. [[K7 s. 1801]]</li></ul>
<p>Small and myelinated fibres are generally blocked more easily than large and unmyelinated fibres. [[K7 s. 1801]] The fall in local anaesthetic concentration with distance from the injection level, together with fibre properties, explains differential block. [[K7 s. 1801]] <a href="#/dersler/farmakoloji/11a">Mechanism of action of local anaesthetics</a></p>
<p>Sympathetic outflow is thoracolumbar: small myelinated preganglionic B fibres leave with the spinal nerves at T1–L2 and can travel many levels in the chain before synapsing in the ganglion. [[K7 s. 1801–1802]] Parasympathetic outflow is craniosacral, and the vagus, the tenth cranial nerve, is spared by a neuraxial block. [[K7 s. 1802]] The organ response is determined by decreased sympathetic tone, unopposed parasympathetic tone, or both together. [[K7 s. 1802]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-basinc"><h2>Why does blood pressure fall as the block rises?</h2>
<p class="intro">The fall in blood pressure varies. Heart rate may also decrease, and both effects become more marked with an extensive sympathetic block spreading to more cranial dermatomes. [[K7 s. 1802]]</p>
${kl22bSekil('dolasim','Three components of the circulatory response')}
<p>Sympathetic fibres arising from T5–L1 are the main determinants of vasomotor tone in arterial and venous smooth muscle. [[K7 s. 1802]] A head-up position and compression of the vena cava by the gravid uterus can increase venous pooling and worsen hypotension. [[K7 s. 1802]] Sudden bradycardia, complete heart block or cardiac arrest, sometimes seen in spinal anaesthesia, may be explained by unopposed vagal tone. [[K7 s. 1802]]</p>
<h3>Distinguish prevention from treatment</h3>
<p>In a healthy patient without prior hypovolaemia, a preblock intravenous fluid load of 10–20 mL/kg does not reliably prevent hypotension. [[K7 s. 1802]] In the third trimester, displacing the uterus to the left reduces the mechanical obstruction to venous return in some pregnant women. [[K7 s. 1802]] Hypotension that develops despite these measures should be treated without delay. [[K7 s. 1803]]</p>
${kl22bSekil('konum','Redistribution of blood in the head-down position')}
<ul><li><b>Venous return.</b> The head-down position can provide autotransfusion, and an intravenous bolus of 5–10 mL/kg may help if cardiac and renal function can cope with the fluid load when the block wears off. [[K7 s. 1803]]</li>
<li><b>Heart rate.</b> Excessive or symptomatic bradycardia is treated with atropine, and hypotension with a vasopressor. [[K7 s. 1803]] Phenylephrine produces vasoconstriction and an increase in systemic resistance through direct alpha agonism, and it can worsen reflex bradycardia. [[K7 s. 1803]]</li>
<li><b>Choice of agent.</b> Ephedrine increases heart rate and contractility through direct and indirect beta effects, and constricts vessels through an indirect alpha effect. [[K7 s. 1803]] For obstetric neuraxial hypotension the book prefers phenylephrine, and noradrenaline (norepinephrine) has also been proposed to restore blood pressure. [[K7 s. 1803]]</li>
<li><b>Reflex response.</b> Serotonin release accompanying reduced venous return affects the Bezold–Jarisch reflex, and some investigators have suggested that the 5-HT antagonist ondansetron may attenuate this reflex and reduce hypotension. [[K7 s. 1803]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl22b-organ"><h2>Respiration, digestion, bladder and surgical stress</h2>
<p class="intro">Even in a high thoracic block, tidal volume can be preserved while the contribution of the abdominal muscles to forced expiration is reduced, and this distinction matters in a patient with limited respiratory reserve. [[K7 s. 1803]]</p>
${kl22bSekil('organ','Select an organ to follow the change in function')}
<h3>If respiratory reserve is limited</h3>
<p>In severe chronic lung disease, the patient may depend on the intercostal and abdominal muscles for active inspiration or expiration. [[K7 s. 1803]] A high block affects these muscles and makes coughing and clearing secretions difficult, so the block is used with care, but avoiding airway instrumentation and positive pressure ventilation may be beneficial. [[K7 s. 1803]]</p>
<p>For surgery above the umbilicus, regional anaesthesia alone may not be suitable for a patient with severe lung disease. [[K7 s. 1803]] In the same patient, especially after upper abdominal or thoracic surgery, thoracic epidural analgesia with dilute local anaesthetic and an opioid, or an intrathecal opioid, may be useful. [[K7 s. 1803–1804]] There are data suggesting that in high-risk groups postoperative thoracic epidural analgesia may reduce pneumonia and respiratory failure, improve oxygenation and shorten mechanical ventilation. [[K7 s. 1804]]</p>
<h3>Abdomen and urinary system</h3>
<ul><li><b>Bowel and liver.</b> After open abdominal surgery, epidural analgesia with local anaesthetic and minimal use of systemic opioids hasten the return of gastrointestinal function. [[K7 s. 1804]] If mean arterial pressure falls, hepatic blood flow also decreases, and this relationship is not specific to neuraxial techniques. [[K7 s. 1804]]</li>
<li><b>Kidney and bladder.</b> When systemic pressure is normal, autoregulation preserves renal blood flow and renal function is affected very little. [[K7 s. 1804]] If a urinary catheter will not be inserted, the shortest-acting local anaesthetic that provides adequate anaesthesia for surgery and the lowest safe intravenous fluid volume are preferred. [[K7 s. 1804]] If the patient has a history of urinary retention, check for bladder distension after the block. [[K7 s. 1804]] <a href="#/dersler/fizyoloji/71">Physiology of micturition</a></li></ul>
<h3>Extent of the stress response</h3>
<p>Surgical trauma raises ACTH, cortisol, adrenaline (epinephrine), noradrenaline and vasopressin levels and activates the renin–angiotensin–aldosterone system. [[K7 s. 1804–1805]] Intraoperative or postoperative hypertension, tachycardia, hyperglycaemia, protein catabolism, suppression of the immune response and changes in renal function may be seen. [[K7 s. 1805]]</p>
<p>A neuraxial block can partially suppress this response in major invasive abdominal or thoracic surgery, and completely in lower limb surgery. [[K7 s. 1805]] For the strongest suppression, the block should start before the incision and continue after surgery. [[K7 s. 1805]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-secim"><h2>Which patient, which surgery?</h2>
<p class="intro">For many procedures below the neck, a neuraxial block can be used alone or together with general anaesthesia, but the surgery must be suitable and the patient must give informed consent. [[K7 s. 1805]]</p>
${kl22bSekil('secim','Examination of the back before the procedure')}
<p>Neuraxial block is best suited as the primary anaesthetic technique for lower abdominal, groin, urogenital, rectal and lower limb surgery, and lumbar spine surgery can also be performed under spinal anaesthesia. [[K7 s. 1805]] In upper abdominal procedures such as gastrectomy, these techniques are chosen less often because it is difficult to safely achieve the sensory level needed for patient comfort. [[K7 s. 1805]]</p>
<p>When discussing benefits and risks, prepare the patient mentally and explain that leg movements may be greatly reduced or completely absent until the block wears off. [[K7 s. 1805]] Manoeuvres that affect breathing, such as pneumoperitoneum or pneumothorax, and unusually long procedures are generally performed under general anaesthesia, to which a neuraxial block may be added. [[K7 s. 1805]]</p>
<ul><li><b>Absolute.</b> Lack of consent, infection at the puncture site, coagulopathy or bleeding diathesis, severe hypovolaemia and raised intracranial pressure, especially associated with an intracranial mass, belong to this group. [[K7 s. 1806]]</li>
<li><b>Relative.</b> These include sepsis, inability to cooperate, an existing neurological deficit, demyelinating lesion, stenotic valve disease, left ventricular outflow tract obstruction and severe spinal deformity. [[K7 s. 1806–1807]] In sepsis or bacteraemia, carrying the organism into the epidural or subarachnoid space is a theoretical risk. [[K7 s. 1806]]</li>
<li><b>Spread in stenosis.</b> Severe aortic or mitral stenosis and hypertrophic obstructive cardiomyopathy are among the relative contraindications. [[K7 s. 1806]] In valve stenosis, safe administration may be possible with close monitoring and control of the block level, especially if limited dermatomal spread, such as a saddle block, is sufficient. [[K7 s. 1806]]</li>
<li><b>Controversial.</b> Previous back surgery at the target level, complex or long operations, major blood loss and manoeuvres that will impair breathing are assessed separately. [[K7 s. 1807]]</li></ul>
<p>On inspection and palpation of the back, look for scars, scoliosis and skin lesions, and assess how easily the spinous processes can be identified. [[K7 s. 1806]] Routine screening is not required in a healthy patient, but appropriate tests should be performed if the history suggests a coagulation disorder. [[K7 s. 1806]]</p>
<p>In patients with a pre-existing deficit or demyelinating disease, it may be impossible to tell whether subsequent deterioration reflects a block complication or an independent exacerbation of the disease. [[K7 s. 1807]] In a retrospective review of 567 patients with pre-existing neuropathy, two developed new or worsened neuropathy, which is a relatively low risk. [[K7 s. 1807]] Investigators note that an injured nerve may be susceptible to additional damage, and although some clinicians avoid a block, the individual balance of benefit and risk may support its use. [[K7 s. 1807]]</p>
<p>Dementia, psychosis or emotional instability can make the necessary cooperation difficult, and the decision is made case by case. [[K7 s. 1807]] A regional technique alone may not be suitable in a small child without sedation, and a regional block is often added to general anaesthesia in children. [[K7 s. 1807]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-oral"><h2>Oral anticoagulants: three distinct intervals</h2>
<p class="intro">In the ASRA recommendations reported by the book, the intervals are assessed separately: from the last dose to the block, from catheter removal to the first postoperative dose, and from a dose given with the catheter in place to removal. [[K7 s. 1808–1810]]</p>
${kl22bSekil('oral','Select a factor Xa inhibitor')}
<details class="kl22b-basvuru"><summary>If a dose is given accidentally with the catheter in place</summary><p>In this case, count from the last dose given towards catheter removal, rather than counting backwards from the planned next dose. [[K7 s. 1809–1810]]</p><ul>
<li>For rivaroxaban, a wait of 22–26 hours or an anti-Xa measurement before removal is recommended. [[K7 s. 1809]]</li>
<li>The reported wait is 26–30 hours for apixaban and 20–28 hours for edoxaban, and for edoxaban an anti-Xa measurement is also an option. [[K7 s. 1809]]</li>
<li>For betrixaban, waiting 72 hours before removing the catheter is recommended, which differs from the 5 hours given for returning to treatment after planned removal. [[K7 s. 1809]]</li>
<li>For dabigatran, 34–36 hours are left from the accidental dose to removal, and 6 hours from planned removal to return to treatment. [[K7 s. 1810]]</li></ul></details>
<p>The incidence of epidural haematoma has been reported as about one in 150,000 epidurals, and as the use of antithrombotic drugs increases, the number of patients exposed to this risk rises. [[K7 s. 1808]] Because the rarity of the event makes clinical studies difficult, most recommendations rest on expert opinion and case series. [[K7 s. 1808]] The intervals here are the recommendations reported in the book's 2022 edition, and the book asks that the latest version of the guideline be consulted in practice. [[K7 s. 1808]]</p>
<ul><li><b>Warfarin.</b> It reduces the production of factors VII, IX, X and prothrombin. [[K7 s. 1809]] Unless it was stopped weeks earlier, a normal prothrombin time and international normalised ratio (INR) are generally documented before a block. [[K7 s. 1808]]</li>
<li><b>Target and test.</b> Unfractionated heparin and low molecular weight heparin (LMWH) inhibit factor Xa and thrombin, and the effect of rivaroxaban, apixaban and fondaparinux is on factor Xa. [[K7 s. 1809]] Xa inhibition can be assessed with an anti-Xa test, and the effect of the direct thrombin inhibitor dabigatran with thrombin clotting time tests. [[K7 s. 1809–1810]]</li>
<li><b>Early procedure.</b> If a block is considered without 72 hours having passed after stopping rivaroxaban, anti-Xa activity can be measured, but an acceptable activity threshold has not been defined. [[K7 s. 1809]]</li>
<li><b>Interrupting treatment.</b> Before stopping an antiplatelet or antithrombotic drug, discuss it with the physicians managing the patient's treatment, and when oral anticoagulation is interrupted and thrombotic risk is high, bridging with heparin can be considered. [[K7 s. 1808–1810]]</li></ul>
${kl22bSekil('hedef','Find the drug\'s site of action during coagulation')}
<p>In the book's diagram, the pathway beginning with factor XII, prekallikrein and high molecular weight kininogen and the tissue factor–VII pathway meet at the level of factor X. [[K7 s. 1808–1809]] Factors XI, IX and VIII are shown in the first pathway, and the common pathway includes formation of thrombin from prothrombin and of fibrin from fibrinogen, breakdown of fibrin by plasmin, and D-dimer. [[K7 s. 1808]] <a href="#/dersler/fizyoloji/72">Physiology of haemostasis</a></p>
<h3>Dabigatran and renal function</h3>
<p>Because dabigatran clearance depends on renal function, recommendations can be adjusted to the patient's condition (reliable determination of renal function, age not above 65, and no hypertension or antiplatelet use). [[K7 s. 1809]]</p>
${kl22bSekil('klirens','How long to withhold dabigatran before the block according to creatinine clearance')}
<p>The catheter is removed 6 hours before dabigatran is restarted, and if a dose was given with the catheter in place, allow 34–36 hours before removal. [[K7 s. 1810]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-trombosit"><h2>Antiplatelet therapy and the risk of stent thrombosis</h2>
<p class="intro">In a patient with a normal coagulation profile who takes no other drug affecting clotting, aspirin or other NSAIDs alone do not increase the risk of spinal haematoma from a block or from removal of an epidural catheter. [[K7 s. 1810]]</p>
${kl22bSekil('trombosit','Which therapy is resumed at catheter removal?')}
<p>Neuraxial procedures are generally avoided until the effect of the more potent antiplatelets has worn off and platelet function has recovered, and the waiting time varies with the agent. [[K7 s. 1810]]</p>
<table class="kl22b-tablo"><caption>Interruption before a block reported in the book</caption><thead><tr><th scope="col">Agent</th><th scope="col">From the last dose</th></tr></thead><tbody>
<tr><th scope="row">Ticlopidine</th><td>10 days [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Clopidogrel</th><td>5–7 days [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Prasugrel</th><td>7–10 days [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Ticagrelor</th><td>5–7 days [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Abciximab</th><td>24–48 hours [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Eptifibatide</th><td>4–8 hours [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Dipyridamole</th><td>24 hours [[K7 s. 1811]]</td></tr></tbody></table>
<p>The metabolites of clopidogrel and prasugrel block the P2Y12 receptor and prevent aggregation, and ticagrelor inhibits the same receptor directly. [[K7 s. 1810–1811]] Prasugrel and ticagrelor inhibit platelets more strongly than clopidogrel. [[K7 s. 1811]]</p>
<p>In a patient with a recently placed coronary stent, stopping the drug can result in stent thrombosis and acute ST-elevation myocardial infarction. [[K7 s. 1811]] The benefit of the neuraxial technique and the risk of interrupting treatment should therefore be weighed together with the patient and the physicians managing the treatment. [[K7 s. 1811]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-heparin"><h2>Unfractionated heparin: dose, route and catheter</h2>
<p class="intro">For unfractionated heparin (UFH), distinguish subcutaneous prophylaxis, systemic heparin to be given during surgery, and intravenous therapy that has already started. [[K7 s. 1811]]</p>
${kl22bSekil('heparin','Select the route of administration for unfractionated heparin')}
<ul><li><b>Prophylaxis.</b> A block or catheter removal is recommended 4–6 hours after a subcutaneous dose of 5000 units, and higher subcutaneous prophylactic doses require additional delay. [[K7 s. 1811]]</li>
<li><b>Systemic heparin plan.</b> A bloody spinal or epidural catheter placement does not necessarily require cancellation of surgery; the risk should be discussed with the surgeon and the patient monitored carefully after surgery. [[K7 s. 1811]] Coagulation is assessed before the catheter is removed, and the book specifies catheter removal 1 hour before or 2–4 hours after a systemic heparin dose. [[K7 s. 1811]]</li>
<li><b>Therapeutic dose.</b> Neuraxial anaesthesia should be avoided in a patient receiving therapeutic intravenous heparin with a prolonged partial thromboplastin time. [[K7 s. 1811]]</li>
<li><b>Cardiac surgery.</b> The risk of spinal haematoma with the anticoagulation required for these procedures is uncertain, and the authors limit epidural analgesia after off-pump coronary bypass to rare cases in which the expected benefit outweighs the risk. [[K7 s. 1811]]</li></ul>
<p>Prompt recognition and evacuation of a symptomatic epidural haematoma increases the chance of preserving neurological function. [[K7 s. 1811–1812]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-dmah"><h2>LMWH: once-daily versus twice-daily dosing</h2>
<p class="intro">When calculating the timing of the first postoperative LMWH dose, consider together the frequency of administration and whether the catheter is in place. [[K7 s. 1812]]</p>
${kl22bSekil('dmah','Follow the postoperative dosing plan')}
<p>After enoxaparin came into use in the USA in 1993, spinal haematomas associated with neuraxial anaesthesia were reported. [[K7 s. 1812]] In most cases the drug had been given during surgery or in the early postoperative period, and some patients were also taking an antiplatelet. [[K7 s. 1812]]</p>
<ul><li><b>Before the block.</b> If LMWH has been used for more than 4 days, a platelet count is requested because of the possibility of heparin-induced thrombocytopenia. [[K7 s. 1812]] Wait 12 hours before the block after a usual dose and 24 hours after a high dose. An example of a high dose is enoxaparin 1 mg/kg every 12 hours. [[K7 s. 1812]] In an elderly patient or one with reduced renal function who has received a high dose, anti-Xa activity should be checked. [[K7 s. 1812]]</li>
<li><b>Bloody procedure.</b> After discussion with the surgeon, postponing LMWH treatment for 24 hours is recommended. [[K7 s. 1812]]</li>
<li><b>Fondaparinux.</b> Prophylaxis with this anti-Xa agent in neuraxial anaesthesia is recommended only if the conditions in the studies are met: a single needle pass should suffice, the block should be atraumatic and no indwelling catheter should be left. [[K7 s. 1812–1813]] If the conditions cannot be met, another method of thromboprophylaxis is considered. [[K7 s. 1813]]</li>
<li><b>Fibrinolysis.</b> Neuraxial anaesthesia should not be performed in a patient who has received fibrinolytic or thrombolytic therapy. [[K7 s. 1813]]</li></ul>
<p>The authors recommend using the ASRA Coags Regional app for the perioperative management of drugs affecting coagulation, and following institutions' current recommendations as drug options increase. [[K7 s. 1813–1814]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-obstetri"><h2>Urgent or emergency procedures in obstetrics</h2>
<p class="intro">The SOAP decision aid assumes that the pregnant or postpartum patient has normal renal function, a body weight above 40 kg and no other neuraxial contraindication. [[K7 s. 1813–1814]]</p>
${kl22bSekil('soap','Base the decision on the dose group, time since the last dose and coagulation status')}
<p>The coagulation criterion for UFH is a normal aPTT or undetectable anti-Xa activity. [[K7 s. 1813]] The intervals below are counted from the last subcutaneous dose and belong to the book's two separate obstetric diagrams. [[K7 s. 1813–1814]]</p>
<h3>Unfractionated heparin branches</h3>
<ul><li><b>Low dose.</b> In a patient receiving 5000 units twice or three times daily, the risk of a neuraxial procedure is probably low if more than 4–6 hours have passed since the last dose. [[K7 s. 1813]] If the patient presents earlier and the coagulation criterion is met, the same conclusion is reached; if it cannot be shown to be met, the risks of difficult airway, general anaesthesia and spinal epidural haematoma are compared. [[K7 s. 1813]]</li>
<li><b>Intermediate dose.</b> For 7500–10,000 units twice daily, with a total daily dose of up to 20,000 units, the time limit is 12 hours. [[K7 s. 1813]] If at least 12 hours have passed and the coagulation criterion is met, the risk is probably low, and if the criterion cannot be shown, the decision depends on urgency, comorbidities and airway risk. [[K7 s. 1813]] If 12 hours have not yet passed, individual risks are weighed when the test is favourable, and if there is no favourable test, avoiding the procedure is considered because of the increased likelihood of haematoma. [[K7 s. 1813]]</li>
<li><b>High dose.</b> The diagram specifies a single dose above 10,000 units and a daily total above 20,000 units. [[K7 s. 1813]] If at least 24 hours have passed, the risk is probably low when the coagulation criterion is met. If the criterion is not met at that time, consider avoiding the procedure. [[K7 s. 1813]] If less than 24 hours have passed, there is very little data to guide the assessment, and the option of not performing the procedure is considered because of the increased risk of haematoma. [[K7 s. 1813]]</li></ul>
<h3>Low molecular weight heparin branches</h3>
<ul><li><b>Low-dose examples.</b> Subcutaneous enoxaparin up to 40 mg once daily or 30 mg twice daily, and dalteparin 5000 units once daily. [[K7 s. 1814]] If at least 12 hours have passed since the last dose, the risk of the procedure is probably low. [[K7 s. 1814]]</li>
<li><b>High-dose examples.</b> Subcutaneous enoxaparin is given as 1 mg/kg twice daily or 1.5 mg/kg once daily, and dalteparin as 120 units/kg twice daily or 200 units/kg once daily. [[K7 s. 1814]] If at least 24 hours have passed after a high dose, the risk is probably low. [[K7 s. 1814]] If the relevant interval has not elapsed after a low or high dose, avoiding the procedure is considered, and the possible risk of haematoma is weighed against the risk of general anaesthesia. [[K7 s. 1814]]</li>
<li><b>Intermediate dose.</b> The book gives as examples enoxaparin above 40 mg once daily and dalteparin above 5000 units once daily, and for twice-daily regimens, doses below 1 mg/kg and 120 units/kg respectively. [[K7 s. 1814]] There is insufficient published data to recommend a specific delay between 12 and 24 hours in this group. [[K7 s. 1814]]</li></ul>
<div class="note"><b>Atlas note.</b> The book's intermediate-dose box repeats the enoxaparin doses in the low- and high-dose boxes (30 mg twice daily, 1.5 mg/kg once daily) and gives dalteparin as 2000 units/kg instead of 200. [[K7 s. 1814]] In the original SOAP consensus, intermediate dose is the range above the low dose and below the high dose: enoxaparin >40 mg once daily or >30 mg twice daily but <1 mg/kg twice daily or <1.5 mg/kg once daily; dalteparin >5000 units once daily but <120 units/kg twice daily or <200 units/kg once daily.</div>
<details class="kl22b-basvuru"><summary>How to read the three outcomes in the decision tree</summary>
<ul><li><b>Risk probably low.</b> The time and, if needed, the coagulation result meet the criteria of the relevant branch, and the assessment rests on the diagram's assumptions about patient selection. [[K7 s. 1813–1814]]</li>
<li><b>Weigh the risks.</b> Especially with intermediate-dose UFH, a favourable test alone may not be enough, and the time of the last dose changes which branch is followed with the same test result. [[K7 s. 1813]]</li>
<li><b>Consider avoiding the procedure.</b> The possibly increased risk of spinal epidural haematoma influences the decision, and in the LMWH diagram this risk is considered together with the risk of general anaesthesia. [[K7 s. 1813–1814]]</li></ul></details>
<p>The SOAP consensus does not define a legal standard of care, and the clinical judgement of the responsible physician, who takes each patient's circumstances into account, is essential. [[K7 s. 1814]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-uyanik"><h2>Should the patient be awake during the block?</h2>
<p class="intro">Whether a lumbar block to be added to general anaesthesia should be performed before or after induction is debated. [[K7 s. 1815]]</p>
${kl22bSekil('uyanik','Site of procedure and patient feedback')}
<p>The arguments in favour of putting the patient to sleep are that most patients would choose sleep if offered the choice, and that the chance of sudden movement that could cause injury is reduced. [[K7 s. 1815]] An awake patient, on the other hand, can report paraesthesia and pain on injection, and both symptoms have been associated with postoperative neurological deficits. [[K7 s. 1815]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>An urgent neuraxial procedure is being considered in a pregnant woman receiving thromboprophylaxis. How would information about the last dose guide your decision? How would your approach change if hypotension and bradycardia develop after the block? [[K7 s. 1802–1803]] [[K7 s. 1813–1814]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Assess consent, the puncture site, volume status, bleeding diathesis and raised intracranial pressure. [[K7 s. 1806]]</li>
<li>Distinguish UFH from LMWH, find out the dose group and the time of the last dose, and check the SOAP assumptions regarding renal function, body weight and additional contraindications. [[K7 s. 1813–1814]]</li>
<li>In the UFH branch, include the aPTT or anti-Xa result in the decision when needed, and in uncertainty weigh urgency, comorbidities, difficult airway and haematoma risks. [[K7 s. 1813]]</li>
<li>Explain venous pooling and arterial dilatation after the block, the involvement of the cardiac accelerator fibres in a high block, and the effect of the gravid uterus on venous return. [[K7 s. 1802]]</li>
<li>In the third trimester, displace the uterus to the left, treat hypotension without delay, and justify phenylephrine, which the book prefers for the obstetric patient, and atropine for marked or symptomatic bradycardia. [[K7 s. 1802–1803]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the intermediate-dose subcutaneous UFH branch and show how the coagulation result changes the decision on either side of the 12-hour limit. [[K7 s. 1813]]</div>
<div class="note plain"><b>Follow-up questions.</b> When would you remove the catheter in a patient receiving once-daily LMWH? [[K7 s. 1812]] How does a recently placed coronary stent affect the decision to interrupt the drug? [[K7 s. 1811]] Which two symptoms reported by an awake patient are important during the procedure? [[K7 s. 1815]]</div></section>
<section class="wrap blk ders-sec" id="kl22b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The sensory level does not show the upper limit of the sympathetic block, and motor block usually stays lower. [[K7 s. 1801]]</li>
<li>Pooling and falling vascular resistance may be joined by bradycardia in a high block, and severe hypotension is treated without delay. [[K7 s. 1802–1803]]</li>
<li>Consent, coagulation, puncture site, volume status and intracranial pressure are central to patient selection. [[K7 s. 1806]]</li>
<li>In antithrombotic therapy, the timing of the last dose, the procedure and catheter removal relative to one another matters as much as the drug and dose. [[K7 s. 1809–1812]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/22a">← Role of neuraxial blocks and vertebral canal–spinal cord anatomy</a><a href="#/dersler/klinik/22c">Next: Neuraxial techniques and spinal anaesthesia →</a></nav></section>`
};

