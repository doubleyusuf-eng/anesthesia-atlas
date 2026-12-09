VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01h-1'] = {
  no: 1, kagit: 'Paper B · Pain', kok: 'Radicular pain and epidural injection', kaynak: '[[K7 s. 2070–2075]]',
  onermeler: [
    {t:'Adding an opioid to the epidural steroid increases the analgesic benefit.', d:false, n:'Adding an opioid provides no further benefit and may substantially increase the risk. [[K7 s. 2072]]'},
    {t:'If pain resolves completely after the first injection, a single injection is enough.', d:true, n:'A repeat injection may be considered only after a good but temporary response. [[K7 s. 2072–2073]]'},
    {t:'In a selective root block, the aim is for contrast to spread into the epidural space.', d:false, n:'In a selective block, the fluid tracks along the nerve and does not enter the epidural space. [[K7 s. 2073]]'},
    {t:'Advancing a stylet-guided catheter above S2 via the caudal route can puncture the dural sac.', d:true, n:'A catheter that eases targeting carries a risk of thecal perforation above S2. [[K7 s. 2075]]'},
    {t:'A lasting benefit of epidural steroid beyond three months has been demonstrated.', d:false, n:'Long-term studies have not shown a benefit that persists beyond three months. [[K7 s. 2070]]'}
  ]
};
VERI.sorular['ag01h-2'] = {
  no: 2, kagit: 'Paper B · Pain', kok: 'Thermal and chemical neurolysis', kaynak: '[[K7 s. 2076–2078]]',
  onermeler: [
    {t:'In thermal radiofrequency ablation, motor response is tested at 2 Hz.', d:true, n:'2 Hz is used for motor testing and 50 Hz for sensory testing. [[K7 s. 2076]]'},
    {t:'At the cryoprobe tip, expansion of pressurised gas produces cooling.', d:true, n:'When high-pressure carbon dioxide or nitrous oxide expands, the probe tip cools rapidly. [[K7 s. 2076]]'},
    {t:'Neurolytic phenol spares motor fibres.', d:false, n:'Phenol and alcohol act non-selectively on visceral, sensory and motor fibres. [[K7 s. 2077]]'},
    {t:'Phenol in glycerin is hyperbaric.', d:true, n:'In subarachnoid use, phenol in glycerin is hyperbaric and alcohol is hypobaric. [[K7 s. 2078]]'},
    {t:'After the neurolytic agent is given, the lumen is cleared before the needle is withdrawn.', d:true, n:'Flushing with air or saline aims to prevent damage to superficial structures by the neurolytic agent. [[K7 s. 2078]]'}
  ]
};
VERI.sorular['ag01h-3'] = {
  no: 3, kagit: 'Paper B · Pain', kok: 'Stimulation, vertebral augmentation and rehabilitation', kaynak: '[[K7 s. 2081–2089]]',
  onermeler: [
    {t:'The frequency of conventional TENS is below 10 Hz.', d:false, n:'Conventional use has a frequency of 80–100 Hz; low-frequency use is below 10 Hz. [[K7 s. 2081]]'},
    {t:'An external pulse generator can be used for the first trial of spinal cord stimulation.', d:true, n:'During the trial, the posterior epidural electrodes are connected to an external generator. [[K7 s. 2081]]'},
    {t:'In kyphoplasty, the balloon is inflated after the cement is injected.', d:false, n:'The balloon is first inflated and deflated, then cement is placed into the cavity created. [[K7 s. 2086]]'},
    {t:'Muscle tension can be monitored with electromyographic biofeedback.', d:true, n:'By watching muscle tension, the patient can learn to regulate the physiological response that aggravates pain. [[K7 s. 2088]]'},
    {t:'Exercise in water can provide continuous resistance.', d:true, n:'In water, range of motion may increase and resistance is provided throughout the movement. [[K7 s. 2089]]'}
  ]
};

const AG01H_DALLAR = {
  yayilim: [
    ['Transforaminal', 'Foramen of the affected root', 'Contrast spreads into the epidural space', 'Also rule out intravascular spread', 'In this approach the needle is directed under fluoroscopy to the foramen of the affected nerve root. [[K7 s. 2073]] Before giving the steroid, use contrast to answer two questions. [[K7 s. 2073]] Does the fluid spread into the epidural space, and is there inadvertent intravascular injection? [[K7 s. 2073]]'],
    ['Selective root', 'Needle outside the foramen', 'Solution tracks along the nerve', 'Helps identify the surgical level', 'In a selective root block, the aim is not for the solution to reach the epidural space through the foramen. [[K7 s. 2073]] A surgeon planning foraminotomy at a particular level can interpret the response to local anaesthetic given along the nerve together with imaging and presenting findings. [[K7 s. 2073]]'],
    ['Caudal', 'Altered anatomy after surgery', 'Spread to the target may be limited', 'Risk of dural puncture when steering the catheter', 'Postoperative changes that make the lumbar approach difficult are a reason for caudal entry, but disruption of the epidural space may limit drug distribution here as well. [[K7 s. 2075]] The possible benefit of a stylet-guided catheter is weighed against the risk of thecal perforation when it is advanced above S2. [[K7 s. 2075]]']
  ],
  epidural: [
    ['Complete response','First injection','Pain completely resolved','Single injection is enough','If pain has completely disappeared after the first injection, a routine series of injections is not planned. [[K7 s. 2072–2073]] The next step depends on the patient\'s response. More frequent injections increase the risk of adrenal suppression and systemic side effects. [[K7 s. 2073]]'],
    ['Temporary response','First injection','Good response, then recurrence','A repeat injection may be considered after 2–4 weeks','When a good but temporary response is obtained, a second injection can be considered after 2–4 weeks. [[K7 s. 2073]] Do not confuse this interval with the time between the first injection and pain onset; the benefit of the first administration is more marked in the first two weeks of pain. [[K7 s. 2070]]'],
    ['Early pain','Immediately after the injection','Pain may increase temporarily','Steroid effect usually within 12–48 h','An increase in the presenting pain immediately after the injection may be temporary. [[K7 s. 2072]] While the local anaesthetic in the mixture gives earlier analgesia, the anti-inflammatory effect of the steroid usually appears within 12–48 h. [[K7 s. 2072]]']
  ],
  termal: [
    ['Thermal RFA','Motor 2 Hz · Sensory 50 Hz','60–90 °C · 1–3 min','Pain may return with regeneration','Fluoroscopic placement is accompanied by stimulation responses and impedance measurement. [[K7 s. 2076]] Temperature and duration are adjusted to the target so that the nerve is ablated while excess damage to surrounding tissue is limited. [[K7 s. 2076]]'],
    ['Cooled RFA','Cooling the needle with sterile water','Charring may be reduced','The lesion may be larger','The spread of a thermal lesion depends not only on the temperature at the needle tip but also on needle thickness and heating time. [[K7 s. 2076]] A cooled needle can create a larger lesion even while working at a lower temperature. [[K7 s. 2076]]'],
    ['Cryoneurolysis','Motor 2–5 Hz · Sensory 50–100 Hz','Freezing and thawing','At least two cycles · 2 min per cycle','The motor and sensory stimulation frequencies used to confirm probe position are distinct from the mechanism that freezes the tissue. [[K7 s. 2076]] The fall in temperature at the tip results from expansion of high-pressure gas, and analgesia may last from weeks to months. [[K7 s. 2076]]']
  ],
  noroliz: [
    ['Upper abdomen','Intra-abdominal neoplasm','Coeliac plexus / splanchnic nerve','Diagnostic block with local anaesthetic first','Upper abdominal pain in pancreatic cancer may respond to neurolysis of the coeliac plexus or splanchnic nerves. [[K7 s. 2077]] A diagnostic block helps to assess how much the pain carried by the targeted pathway may be reduced and which functions may be lost with the block. [[K7 s. 2078]]'],
    ['Pelvis','Pelvic tumour','Lumbar sympathetic chain / hypogastric plexus / ganglion impar','Saddle block: bowel and bladder dysfunction','In pelvic tumours there are several sympathetic targets. [[K7 s. 2077]] A saddle block may also give relief in intractable pain, but when discussing this option the patient should be told that bowel and bladder dysfunction is an expected result. [[K7 s. 2077]]'],
    ['Rib','Painful rib metastasis','Intercostal target','Weigh benefit and morbidity together','Intercostal neurolysis may be useful for pain from rib metastases. [[K7 s. 2077–2078]] Initial pain relief does not guarantee lasting success; over time the original pain may return or new pain due to nerve damage may appear. [[K7 s. 2077]]']
  ],
  ayrim: [
    ['Saline','Placebo step','Pain disappeared with saline','Ask how long the effect lasted','K7 links a short-lived response to a placebo effect and a profound, long-lasting response to a psychogenic mechanism. [[K7 s. 2079]] The strength of this interpretation is limited; it is difficult to show with certainty which pathways have been affected in a differential block. [[K7 s. 2078]]'],
    ['Sympathetic','Blood pressure fell','Relief with sympathetic signs only','Possible sympathetic mediation','Look at which functional change accompanies the loss of pain. [[K7 s. 2079]] For example, if pain resolves with a fall in blood pressure while sensation to pinprick and light touch and motor function remain intact, a sympathetic contribution is considered. [[K7 s. 2079]]'],
    ['Somatic','Somatosensory block developed','Pain relief first occurs at this stage','Possible somatic mediation','Absence of analgesia before the change in sensory examination, followed by pain relief together with somatosensory block, suggests a contribution of the somatic pathway. [[K7 s. 2079]] After each injection the same clinical functions are reassessed. [[K7 s. 2079]]'],
    ['Motor','Motor block developed','Block in the painful dermatomes','If pain persists, consider a central source','For pain that persists even after motor block, K7 suggests a possible central or psychogenic mechanism. [[K7 s. 2079]] If pain remains marked although block has been confirmed in several dermatomes, a further nerve block is unlikely to be useful. [[K7 s. 2080]]']
  ],
  rehab: [
    ['Muscle tension','Muscle tension that increases with pain','Electromyographic feedback','Learning the relaxation response','By monitoring muscle tension, the patient tries to regulate a physiological variable that is normally involuntary. [[K7 s. 2088]] As this skill develops, the patient can make more effective use of the relaxation response and coping skills against the muscle tension that aggravates pain. [[K7 s. 2088]]'],
    ['Acute oedema','Acute injury and oedema','Cold application','Vasoconstriction may reduce oedema','Both heat and cold can reduce spasm, and the findings that accompany the pain guide the choice. [[K7 s. 2088]] Cold is particularly effective in acute injury and oedema, whereas deep heating methods are particularly useful for deep muscle and joint pain. [[K7 s. 2088]]'],
    ['Limited movement','Other exercises not tolerated','Exercise in water','Range of motion and continuous resistance','When previous physiotherapy has not helped, the methods used, the current sessions and the suitability of the home programme are reconsidered. [[K7 s. 2088–2089]] Movement in water can offer a patient who cannot take part in other exercises the chance to increase joint range of motion while working against continuous resistance. [[K7 s. 2089]]']
  ]
};
const ag01hOkuma = id => AG01H_DALLAR[id].map(([, , , , metin]) => '<p>'+metin+'</p>').join('');

const AG01H_DENEME = [
  {ad:'Placement', sonuc:'Posterior epidural space', metin:'Temporary electrodes are placed in the posterior epidural space under fluoroscopy. [[K7 s. 2081–2083]] In the dual-electrode example, the advance of the right and left electrodes can be followed separately on the anteroposterior view, and the lateral view allows epidural entry to be assessed. [[K7 s. 2083]]'},
  {ad:'Trial', sonuc:'5–7 days with an external generator', metin:'Before the system is fully implanted, the clinical response obtained with the external generator is assessed. [[K7 s. 2081–2082]] The typical duration of stimulation with temporary electrodes is five to seven days. [[K7 s. 2081]]'},
  {ad:'Functional response', sonuc:'Participation in physiotherapy', metin:'If a patient who cannot adequately tolerate physiotherapy because of CRPS becomes able to work harder during the trial, the trial may be extended. [[K7 s. 2082]] For CRPS of the lower limb, the other target that may facilitate participation in physiotherapy is the dorsal root ganglion. [[K7 s. 2083]]'},
  {ad:'Permanent system', sonuc:'Implantation after a positive response', metin:'If the trial is positive, the temporary set-up with an external generator is replaced by a fully implantable system. [[K7 s. 2081–2082]] Early success does not mean that long-term efficacy will not change; in some patients the analgesic effect fades over time. [[K7 s. 2082]]'}
];
const AG01H_RESIM = {
  tens: {giris:'Conventional TENS delivers stimulation externally through electrodes over the painful dermatome. [[K7 s. 2081]]', noktalar:[
      [125,462,'External generator','Conventionally the generator delivers stimulation at 10–30 mA, 50–80 µs pulse width and 80–100 Hz frequency. [[K7 s. 2081]]'],
      [737,382,'Surface electrode','The electrode is placed over the dermatome in which pain is felt. [[K7 s. 2081]]'],
      [891,382,'Other surface electrode','In conventional use, stimulation is typically delivered through skin electrodes for 30 minutes several times a day. [[K7 s. 2081]]']
    ]},
  scs: {giris:'Temporary SCS electrodes are placed in the posterior epidural space. [[K7 s. 2081]]', noktalar:[
      [548,179,'Right electrode','In the dual-electrode example, the tip of the right electrode is in its final position at the top of T10. [[K7 s. 2083]]'],
      [462,255,'Left electrode','In the book\'s placement sequence, the left electrode is advanced into the epidural space through the Tuohy needle. [[K7 s. 2083]]'],
      [545,386,'Electrode body','In the first trial, the temporary electrodes are connected to an external pulse generator. [[K7 s. 2081]]']
    ]},
  balon: {giris:'Balloon inflation and deflation are followed by PMMA injection. [[K7 s. 2086]]', noktalar:[
      [568,149,'Inflated balloon','In kyphoplasty, the balloon is advanced through the trocar and inflated in the vertebral body. [[K7 s. 2086]]'],
      [768,415,'Trocar','The trocar through which the balloon will pass is placed percutaneously; direct nerve injury may occur during placement. [[K7 s. 2086]]'],
      [402,176,'Vertebral body','After the balloon is deflated, PMMA is delivered into the cavity created in the vertebral body. [[K7 s. 2086]]']
    ]}
};
const ag01hResimOkuma = id => AG01H_RESIM[id].noktalar.map(([, , ad, metin]) => '<p><b>'+ad+'.</b> '+metin+'</p>').join('');
const ag01hNav = [
  ['enj','Bier and epidural'], ['termal','Heat and cold'], ['kimya','Chemical neurolysis'],
  ['ayir','Differential block'], ['uyar','Neuromodulation'], ['kemik','Vertebral augmentation'],
  ['ekip','Multidisciplinary treatment'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/agri/01h'] = {
  grup:'dersler', eyebrow:'Pain · Chapter 1 · Lesson 01h',
  baslik:'Intravenous regional block, neurolytic techniques, neuromodulation and multidisciplinary treatment',
  lede:'How do you test the source of pain with a block? In which patient does temporary relief suggest a further intervention, and in which does it signal time gained for rehabilitation?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${ag01hNav.map(([id,ad]) => '<button type="button" data-scroll="ag01h-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01h-enj"><h2>Sympathetic block of the limb and epidural injection for radicular pain</h2>
<p class="intro">A Bier block can interrupt the sympathetic innervation of a limb, whereas an epidural steroid injection is intended to reduce pain radiating from a compressed nerve root. [[K7 s. 2070]]</p>
<div class="viz"><div class="viz-head"><h3>How do you proceed after the first epidural injection?</h3></div><div data-viz="ag01h_epidural">${ag01hOkuma('epidural')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Choice of drug in a Bier block</h3>
<ul>
<li>A typical intravenous regional block uses a total of 50 mL of 0.5% lidocaine. [[K7 s. 2070]]</li>
<li>The local anaesthetic can be used alone or combined with 150 µg of clonidine, and in some cases 15–30 mg of ketorolac is also added. [[K7 s. 2070]]</li>
</ul>
<p>For the technique, see <a href="#/dersler/klinik/23c">the lesson on the upper limb and Bier block</a>.</p>
<h3>Which types of pain respond to epidural steroids?</h3>
<p>After a disc herniation, inflammation can develop around the root, and clinical improvement appears to be linked to resolution of root oedema. [[K7 s. 2070]] In radicular pain, an epidural steroid is more effective than local anaesthetic alone. [[K7 s. 2070]]</p>
<p>The benefit is most marked within the first two weeks after pain onset; if there is no nerve compression or irritation, the expected gain is small. [[K7 s. 2070]] The injection may provide earlier relief, but long-term studies have not shown a lasting benefit beyond three months. [[K7 s. 2070]]</p>
<h3>Preparation, volume and accompanying drugs</h3>
<ul>
<li><b>Steroid.</b> The two commonly used preparations are methylprednisolone acetate and triamcinolone diacetate, with a dose of 40–80 mg for each. [[K7 s. 2071]] Dexamethasone is used increasingly because its particles are smaller than a red cell; if suspensions with larger particles enter a vessel, they can cause embolic complications. [[K7 s. 2071]]</li>
<li><b>Volume.</b> The steroid can be diluted with saline or given with local anaesthetic; 6–10 mL is used for lumbar injection and 10–20 mL for caudal injection. [[K7 s. 2071–2072]]</li>
<li><b>Muscle spasm.</b> In marked spasm, local anaesthetic may be useful and provides early analgesia until the anti-inflammatory effect of the steroid begins, usually at 12–48 h. [[K7 s. 2072]] The presenting pain may temporarily worsen after the injection. [[K7 s. 2072]]</li>
<li><b>Safety.</b> Intrathecal or subdural spread of local anaesthetic can cause leg weakness and falls, and intravascular injection is also possible. [[K7 s. 2072]] Adding an opioid provides no further benefit and may substantially increase the risk. [[K7 s. 2072]]</li>
<li><b>End of procedure.</b> To prevent a fistula tract and skin discolouration, the steroid remaining in the lumen is cleared before the needle is withdrawn. [[K7 s. 2072]] Higher doses or more frequent repetition increase the risk of adrenal suppression and systemic side effects. [[K7 s. 2073]]</li>
</ul>
<h3>Reaching the target</h3>
<ul><li><b>Caudal approach</b> · ${AG01H_DALLAR.yayilim[2][4]}</li></ul>
<div class="viz"><div class="viz-head"><h3>Spread of the solution within and outside the foramen</h3></div><div data-viz="ag01h_yayilim">${ag01hOkuma('yayilim')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the anteroposterior diagram, the moving dots show the path taken by the solution. [[K7 s. 2073–2075]]</p></div>
<p>An injection may be more effective when given at the level of the lesion. [[K7 s. 2072]] Most practitioners use fluoroscopy and confirm placement by injecting radiopaque contrast. [[K7 s. 2073]]</p>
<ul>
<li><b>Transforaminal epidural steroid injection (TFESI).</b> Under fluoroscopy, the needle is directed to the foramen of the affected root, and contrast is used to confirm epidural spread and exclude intravascular uptake before steroid injection. [[K7 s. 2073]] In radicular pain it may be more effective than the standard interlaminar approach, whereas the technically easier parasagittal interlaminar approach may give a similar result. [[K7 s. 2073]]</li>
<li><b>Selective nerve root block.</b> The needle does not enter the foramen, and the solution tracks along the nerve and stays outside the epidural space. [[K7 s. 2073]] A surgeon assessing the level of foraminotomy can use this diagnostic response together with imaging and clinical findings. [[K7 s. 2073]]</li>
<li><b>Caudal approach.</b> The caudal route can be chosen when scarring left by previous lumbar surgery makes lumbar entry difficult, but altered anatomy may also prevent the steroid from reaching the target. [[K7 s. 2075]] Steering with a stylet-guided catheter in the sacral and epidural canal may improve the result, but there is a risk of thecal sac perforation above S2. [[K7 s. 2075]]</li>
<li><b>Intrathecal steroid.</b> This route is not recommended because the ethylene glycol preservative in the suspension has been linked to arachnoiditis after inadvertent subarachnoid injection. [[K7 s. 2075]]</li>
</ul>
<div class="card"><h3>Short case · Right radicular pain</h3><p>In K7's example of degenerative disc disease, for a C7–T1 injection the Tuohy needle lies just to the right of the midline on the anteroposterior view. [[K7 s. 2072]] On the lateral view, contrast confirms the epidural position, and live fluoroscopy helps to reduce the risk of inadvertent intravascular injection. [[K7 s. 2074]]</p><p>In the lumbar example, the local anaesthetic and steroid that follow the contrast spread to several epidural levels and the neural foramen. [[K7 s. 2075]]</p></div>
</section>
<section class="wrap blk ders-sec" id="ag01h-termal"><h2>Interrupting nerve conduction with heat and cold</h2>
<p class="intro">In radiofrequency ablation (RFA), current passing through the active electrode at the tip of a special needle generates heat, whereas in cryoneurolysis the tissue is frozen and thawed in succession. [[K7 s. 2075–2076]]</p>
<div class="viz"><div class="viz-head"><h3>How does the tissue around the active tip change?</h3></div><div data-viz="ag01h_termal">${ag01hOkuma('termal')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The size of the lesion and the speed of the animation are schematic. [[K7 s. 2076]]</p></div>
<h3>Radiofrequency ablation</h3>
<ul>
<li><b>Confirming position.</b> The needle is placed under fluoroscopy; before ablation, impedance is measured through the electrode and a response to electrical stimulation is sought. [[K7 s. 2076]] Motor response is tested at 2 Hz and sensory response at 50 Hz. [[K7 s. 2076]]</li>
<li><b>Limit of the lesion.</b> Depending on the target, the electrode is held at 60–90 °C for 1–3 min, in an attempt to limit damage to surrounding tissue. [[K7 s. 2076]] The heat lesion is usually oval, and its size is affected by needle thickness, tip temperature and heating time. [[K7 s. 2076]]</li>
<li><b>Cooled and pulsed application.</b> Cooling the needle with sterile water may reduce charring and can create a larger lesion at a lower temperature. [[K7 s. 2076]] Pulsed radiofrequency at 42 °C is also being investigated in various pain conditions. [[K7 s. 2076]]</li>
<li><b>Targets.</b> Trigeminal rhizotomy and rhizotomy of the medial branches that innervate the facet joints are common applications, and RFA has also been used for dorsal root rhizotomy and lumbar sympathectomy. [[K7 s. 2076]] Because of nerve regeneration, relief is usually limited to 3–12 months. [[K7 s. 2076]]</li>
</ul>
<h3>Cryoneurolysis and intercostal pain</h3>
<ul>
<li><b>Probe.</b> As pressurised carbon dioxide or nitrous oxide expands, the probe tip cools rapidly to −50 to −70 °C; the probe is passed through a 12–16 G catheter. [[K7 s. 2076]]</li>
<li><b>Stimulation and cycles.</b> Position is confirmed with 2–5 Hz for motor response and 50–100 Hz for sensory response, and usually at least two freeze–thaw cycles of 2 min each are applied. [[K7 s. 2076]]</li>
<li><b>Effect.</b> Cryoanalgesia, which can last for weeks or months, is most often used to produce a long-lasting block in peripheral nerves and may be particularly useful after thoracotomy. [[K7 s. 2076]]</li>
</ul>
<p>Neuropathic pain is common after thoracotomy and similar procedures. [[K7 s. 2076]] A diagnostic intercostal block with local anaesthetic can show which nerves contribute to chronic chest or abdominal pain and can also be used for longer analgesia. [[K7 s. 2076]]</p>
<p>The main risks of intercostal block are pneumothorax and local anaesthetic toxicity. [[K7 s. 2076]] In intercostal neuralgia, RFA may give palliative benefit but can cause deafferentation pain. [[K7 s. 2076]]</p>
<p>Related lessons · <a href="#/dersler/klinik/23g">Chest wall blocks</a> · <a href="#/dersler/farmakoloji/11a">Local anaesthetic toxicity</a>.</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-kimya"><h2>Selecting the patient and the target for chemical neurolysis</h2>
<p class="intro">In severe, refractory cancer pain, a neurolytic block may be considered if usual treatment is inadequate or causes intolerable side effects. [[K7 s. 2077]] In cancer patients, the most frequently performed blocks are of the coeliac plexus, lumbar sympathetic chain, hypogastric plexus and ganglion impar. [[K7 s. 2077]]</p>
<ul>${AG01H_DALLAR.noroliz.map(([ad, , , , metin]) => '<li><b>'+ad+'</b> · '+metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Alcohol and phenol in glycerin in the subarachnoid space</h3></div><div data-viz="ag01h_noroliz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The cross-section is schematic. The arrow shows the direction of gravity. [[K7 s. 2078]]</p></div>
<p>Chemical neurolysis is used occasionally in refractory benign neuralgia and rarely in peripheral vascular disease. [[K7 s. 2077]] Alternative methods of pain relief should be weighed beforehand because the loss of motor and sensory function can be severe. [[K7 s. 2077]]</p>
<p>Even when the initial response is very good, in most patients the original pain may return within weeks or months, or new deafferentation or central pain may develop. [[K7 s. 2077]]</p>
<h3>What kind of damage is produced?</h3>
<p>Alcohol and phenol temporarily destroy nerve fibres or ganglia, and visceral, sensory and motor fibres are affected similarly. [[K7 s. 2077]]</p>
<ul>
<li><b>Ethyl alcohol, 50–100%.</b> It removes membrane phospholipids and precipitates lipoproteins in axons and Schwann cells. [[K7 s. 2077]] Because the injection is very painful, local anaesthetic is usually given first. [[K7 s. 2077]] It can be used undiluted in a peripheral nerve, and mixed 1:1 with bupivacaine in a sympathetic block, where a large volume is needed. [[K7 s. 2077]]</li>
<li><b>Phenol, 6–12%.</b> It coagulates proteins and is usually given painlessly. [[K7 s. 2077]] Its aqueous solution can be 6% or 8%, it can also be given in glycerol, and a 12% solution can be prepared with radiopaque contrast. [[K7 s. 2077]]</li>
</ul>
<h3>Targets for cancer pain and their potential adverse effects</h3>
<ul>
<li>In painful intra-abdominal tumours, especially pancreatic cancer, neurolysis of the coeliac plexus or splanchnic nerves can be effective. [[K7 s. 2077]] Many clinicians prefer alcohol for a coeliac block and phenol for a lumbar sympathetic block. [[K7 s. 2078]]</li>
<li>In pelvic tumour pain, the lumbar sympathetic chain, hypogastric plexus and ganglion impar can be targeted. [[K7 s. 2077]] In refractory pelvic malignancy pain, a neurolytic saddle block can give relief, but bowel and bladder dysfunction is expected. [[K7 s. 2077]]</li>
<li>In painful rib metastases, intercostal neurolysis may be useful. [[K7 s. 2077–2078]] Pituitary adenolysis or cordotomy may also be considered in end-of-life palliation. [[K7 s. 2078]]</li>
</ul>
<h3>From diagnostic block to neurolysis</h3>
<p>At least one diagnostic block with local anaesthetic alone is performed first, so that the responsible pathway, the expected analgesia and the possible loss of function can be assessed. [[K7 s. 2078]] Immediately before the neurolytic agent is given, local anaesthetic is injected again under fluoroscopy. [[K7 s. 2078]] Before the needle is withdrawn, the lumen is flushed with air or saline to protect superficial structures. [[K7 s. 2078]]</p>
<p>A cancer patient at high risk of venous thromboembolism may have interrupted anticoagulation for the diagnostic block. [[K7 s. 2078]] Obtaining consent for neurolysis in advance can make it easier to proceed directly to chemical neurolysis in the same session if the diagnostic block relieves the pain. [[K7 s. 2078]]</p>
<p>In subarachnoid neurolysis a very small volume (0.1 mL) is used; alcohol is hypobaric and phenol in glycerin is hyperbaric. [[K7 s. 2078]] The patient is positioned so that the solution moves to the appropriate level and stays confined around the dorsal horn. [[K7 s. 2078]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-ayir"><h2>Interpreting the response in a differential block</h2>
<p class="intro">The differential block, proposed to distinguish somatic, sympathetic and psychogenic mechanisms, is seldom used because it is difficult to determine which fibres are actually blocked. [[K7 s. 2078]]</p>
<div class="viz"><div class="viz-head"><h3>At which step did the pain change?</h3></div><div data-viz="ag01h_ayrim">${ag01hOkuma('ayrim')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>What can concentration and anatomy distinguish?</h3>
<p>The pharmacological approach rests on the assumption that fibres may differ in their sensitivity to local anaesthetic. [[K7 s. 2078]] The reported order of sensitivity is preganglionic sympathetic B, pain-carrying Aδ, somatosensory Aβ, motor Aα and finally C fibres. [[K7 s. 2078]]</p>
<p>Changing the concentration can block some fibres while sparing others, but the critical concentration needed for sympathetic block varies from person to person. [[K7 s. 2078–2079]] In addition to fibre diameter, contact time, the length of nerve exposed to the drug and impulse frequency also affect conduction block. [[K7 s. 2079]] For this reason many clinicians prefer an anatomical distinction. [[K7 s. 2079]]</p>
<ul>
<li><b>Sympathetic target.</b> The stellate ganglion for the head, neck and arm, the coeliac plexus for the abdomen, the hypogastric plexus for the pelvis and lumbar paravertebral sympathetic block for the leg can be used. [[K7 s. 2079]]</li>
<li><b>Somatic target.</b> Selective nerve root, intercostal nerve, and cervical, brachial or lumbosacral plexus blocks can be chosen. [[K7 s. 2079]]</li>
</ul>
<h3>Epidural trial in thoracic pain</h3>
<p>If the technique of sympathetic block in the thorax carries a serious risk of pneumothorax, a differential epidural block can be considered. [[K7 s. 2079]] The K7 table also notes that chloroprocaine can be used instead of lidocaine. [[K7 s. 2080]]</p>
<div class="ag01h-dozlar">
<div class="card"><h4>Placebo</h4><p>Saline is given to assess how pain changes before the local anaesthetic. [[K7 s. 2079–2080]]</p></div>
<div class="card"><h4>Sympatholytic step</h4><p>The target is the sympathetic fibres, and the table lists 0.5% lidocaine. [[K7 s. 2080]]</p></div>
<div class="card"><h4>Somatic step</h4><p>The solution given for somatic block is 1% lidocaine. [[K7 s. 2080]]</p></div>
<div class="card"><h4>All fibres</h4><p>The solution specified for all fibres, while motor function is also assessed, is 2% lidocaine. [[K7 s. 2079–2080]]</p></div>
</div>
<p>After each injection, pain, sympathetic signs such as a fall in blood pressure, pinprick and light touch sensation, and motor function are assessed together. [[K7 s. 2079]]</p>
<ul>
<li>The book links profound and prolonged relief after saline to a psychogenic component and short relief to a placebo effect; interpretation of the technique is debated. [[K7 s. 2078–2079]]</li>
<li>If analgesia coincides only with sympathetic signs, sympathetic mediation is possible. If analgesia first occurs with somatosensory block, somatic mediation is possible. [[K7 s. 2079]] Pain that persists despite motor block may suggest a supraspinal or psychogenic origin. [[K7 s. 2079]]</li>
<li>The risks of a neuraxial procedure are compounded by hypotension and blockade of the T1–T4 cardiac accelerator fibres, so the level should not exceed the T5 dermatome. [[K7 s. 2080]] After the catheter is placed, the injections and the rest of the procedure are continued under monitoring. [[K7 s. 2080]]</li>
</ul>
<h3>Another route in abdominal pain</h3>
<p>If marked pain persists although many dermatomes of the painful region are blocked, predominantly central pain may be considered and a new nerve block is unlikely to help. [[K7 s. 2080]]</p>
<p>If pain from the anterior abdominal wall is suspected, an ultrasound-guided transversus abdominis plane (TAP) block can give short- or long-lasting relief and may be an alternative to a differential epidural block. [[K7 s. 2080]] <a href="#/dersler/klinik/23h">Abdominal wall blocks</a></p>
<p>Pain that does not respond to a TAP block may be visceral or central in origin. [[K7 s. 2080]] Visceral pain may respond to a coeliac or splanchnic block and then to splanchnic RFA or chemical neurolysis, and in predominantly central pain, multidisciplinary treatment including counselling and biofeedback may be helpful. [[K7 s. 2080]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-uyar"><h2>Neuromodulation: where is the stimulation delivered?</h2>
<p class="intro">In acute and chronic pain, electrical stimulation can provide analgesia through the skin, with epidural electrodes, or with electrodes placed in the central nervous system. [[K7 s. 2080]]</p>
<div class="viz"><div class="viz-head"><h3>Stimulation through the skin · Find the generator and electrodes</h3></div><div data-viz="ag01h_tens">${ag01hResimOkuma('tens')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Transcutaneous electrical nerve stimulation (TENS)</h3>
<p>TENS may have a place in mild to moderate acute pain, chronic low back pain, arthritis and neuropathic pain. [[K7 s. 2081]] According to the gate control theory, input from large epicritic afferents competes with input from small pain fibres. [[K7 s. 2081]] An alternative explanation is that rapid stimulation blocks conduction in small pain afferents. [[K7 s. 2081]]</p>
<ul>
<li><b>Conventional TENS.</b> Electrodes are placed over the painful dermatome and the generator delivers intermittent direct current; typical use is 30 minutes several times a day. [[K7 s. 2081]] Current is 10–30 mA, pulse width 50–80 µs and frequency 80–100 Hz. [[K7 s. 2081]]</li>
<li><b>Low-frequency TENS.</b> Some patients resistant to conventional treatment respond to acupuncture-like stimulation, with a pulse width above 200 µs, a frequency below 10 Hz and a duration of 5–15 min. [[K7 s. 2081]] Unlike conventional use, its effect can be partially reversed by naloxone, which suggests a role for endogenous opioids. [[K7 s. 2081]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Stimulation electrodes in the posterior epidural space</h3></div><div data-viz="ag01h_scs">${ag01hResimOkuma('scs')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Spinal cord stimulation (SCS)</h3>
<ul>${AG01H_DENEME.slice(0,2).map(adim => '<li>'+adim.metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>From trial to implantation</h3></div><div data-viz="ag01h_deneme">${AG01H_DENEME.map(adim => '<p>'+adim.metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>The name dorsal column stimulation comes from the explanation that analgesia results from direct stimulation of the large Aβ fibres in these columns. [[K7 s. 2081]] In the trial, temporary electrodes are placed in the posterior epidural space and connected to an external pulse generator, and the benefit is monitored for 5–7 days. [[K7 s. 2081]]</p>
<p>In complex regional pain syndrome (CRPS), the trial can be extended if the patient can tolerate more intensive physiotherapy. [[K7 s. 2081–2082]] With a positive response, a fully implanted system is used, although in some patients efficacy declines over time. [[K7 s. 2082]]</p>
<ul>
<li><b>Neuropathic and segmental pain.</b> SCS can be effective in sympathetically mediated pain, spinal cord lesions with localised segmental pain, phantom limb pain, adhesive arachnoiditis and peripheral neuropathies. [[K7 s. 2081]]</li>
<li><b>Other pain conditions that may respond.</b> Ischaemic leg pain due to peripheral vascular disease, post-thoracotomy pain, intercostal or postherpetic neuralgia, angina, and abdominal or pelvic visceral pain belong to this group. [[K7 s. 2081]]</li>
<li><b>After back surgery.</b> Pain that persists despite surgery usually has nociceptive and neuropathic components, and these patients may also benefit from SCS. [[K7 s. 2081]]</li>
<li><b>Direction on imaging.</b> In the fluoroscopic placement example, the right electrode reaches the top of T10 while the left electrode advances through the Tuohy needle; the lateral view shows epidural entry. [[K7 s. 2082–2083]]</li>
</ul>
<h3>Dorsal root ganglion, peripheral nerve and brain</h3>
<ul>
<li><b>Dorsal root ganglion (DRG).</b> In CRPS of the lower limb it can be an effective alternative to SCS and can improve tolerance of physiotherapy. [[K7 s. 2083]] In the K7 example, right T11 and bilateral T12 are stimulated, and the Tuohy needle enters the lateral epidural space one level below the electrode that exits through the contralateral foramen. [[K7 s. 2084]] Infection, lead migration and lead fracture can occur with SCS and DRG stimulation. [[K7 s. 2084]]</li>
<li><b>Peripheral nerve stimulation (PNS).</b> The electrode is placed near the damaged nerve percutaneously, with or without ultrasound, or under direct vision at surgery. [[K7 s. 2084]] The use of less invasive, removable electrodes with an external pulse generator has widened the scope of the method. [[K7 s. 2084]]</li>
<li><b>Occipital nerve.</b> Stimulation can be useful in occipital neuralgia and migraine headache. [[K7 s. 2084]] In the book's anteroposterior image, the right electrode lies below the nuchal ridge and the left electrode is advanced through the introducer needle. [[K7 s. 2085]]</li>
<li><b>Deep brain stimulation (DBS).</b> It is used in refractory cancer pain and refractory non-malignant neuropathic pain. [[K7 s. 2085]] In nociceptive pain, usually in patients with cancer or chronic low back pain, the stereotactic target is the periaqueductal and periventricular grey matter. [[K7 s. 2085]]</li>
<li><b>Thalamic target and risk.</b> In neuropathic pain, the ventral posterolateral and ventral posteromedial nuclei of the thalamus are often chosen. [[K7 s. 2085]] DBS may also help in movement disorders, headache and neuropsychiatric disease, and its most serious complications are intracranial haemorrhage and infection. [[K7 s. 2085]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01h-kemik"><h2>Vertebral augmentation: where is the cement delivered?</h2>
<p class="intro">In pathological or osteoporotic vertebral compression fracture, vertebral augmentation with polymethylmethacrylate (PMMA) cement may be useful. [[K7 s. 2086]]</p>
<div class="viz"><div class="viz-head"><h3>Kyphoplasty · Stage before the cement is delivered</h3></div><div data-viz="ag01h_balon">${ag01hResimOkuma('balon')}</div><p class="viz-cap" aria-live="polite"></p></div>
<ul>
<li><b>Vertebroplasty.</b> Cement is injected directly through a trocar needle placed at the target. [[K7 s. 2086]]</li>
<li><b>Kyphoplasty.</b> A balloon advanced through a percutaneous trocar is inflated in the vertebral body, and after it is deflated, cement is delivered into the cavity created. [[K7 s. 2086]] In the book's anteroposterior and lateral examples, inflated balloons are seen at L2, and at L3 PMMA is seen in the cavity of a previous bilateral balloon procedure. [[K7 s. 2086]]</li>
<li><b>Kiva.</b> After a recent compression fracture, a coil is advanced into the vertebral body to increase vertebral height, and a polyetheretherketone (PEEK) implant can be placed over the coil. [[K7 s. 2086]] For the implant, the anteroposterior view shows the coil reaching the appropriate width, the lateral view shows cavity formation, and PMMA can then be delivered into the implant. [[K7 s. 2086–2087]]</li>
<li><b>Sacroplasty.</b> In a sacral insufficiency fracture, cement may help to stabilise the fracture. [[K7 s. 2086]]</li>
</ul>
<p>Anteroposterior and lateral fluoroscopy make it easier to deliver the cement to the right place. [[K7 s. 2086]] Direct nerve injury by the trocar, bleeding, cement leakage outside the bone and embolic events are possible complications. [[K7 s. 2086]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-ekip"><h2>Aim and method in multidisciplinary treatment</h2>
<p class="intro">Coping skills for pain can be taught individually or in a group, and every chronic pain rehabilitation programme should include exercise. [[K7 s. 2087–2088]]</p>
<ul>${AG01H_DALLAR.rehab.map(([ad, , , , metin]) => '<li><b>'+ad+'</b> · '+metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Vascular response to heat and cold application</h3></div><div data-viz="ag01h_rehab"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vessel diameter and flow rate are shown schematically. [[K7 s. 2088]]</p></div>
<h3>Psychological interventions</h3>
<ul>
<li><b>Cognitive therapy.</b> The patient's attitude to pain can influence how pain is perceived, and maladaptive attitudes increase suffering and loss of function. [[K7 s. 2087]] Distraction and imagery are commonly taught coping skills. [[K7 s. 2087]]</li>
<li><b>Behavioural (operant) therapy.</b> This approach accepts that chronic pain behaviour is shaped by its own consequences. [[K7 s. 2087]] The book gives the attention shown by a spouse as an example of positive reinforcement that can sustain pain behaviour. [[K7 s. 2087]] The therapist, together with the family and healthcare team, supports the pain-reducing consequences that the book describes as negative reinforcement, and tries to reduce the positive reinforcers that strengthen pain behaviour. [[K7 s. 2087]]</li>
<li><b>Relaxation.</b> Patients are taught to change the arousal and increased sympathetic tone that accompany pain, and the most commonly used method is progressive muscle relaxation. [[K7 s. 2088]]</li>
<li><b>Biofeedback.</b> The patient learns to monitor and regulate an involuntary physiological variable; as the skill develops, a relaxation response can be produced and the muscle tension that aggravates pain can be reduced. [[K7 s. 2088]] The most commonly monitored variables are muscle tension by electromyography and temperature by thermal feedback. [[K7 s. 2088]]</li>
<li><b>Hypnosis.</b> In this method, closely related to biofeedback, patients are taught to move away from the painful experience by focusing on other sensations, feeling the pain elsewhere and using imagery. [[K7 s. 2088]] Effectiveness varies markedly between individuals, and patients with chronic headache and those with musculoskeletal disease benefit most from relaxation techniques. [[K7 s. 2088]]</li>
</ul>
<h3>Heat, cold and movement in physiotherapy</h3>
<p>Heat and cold can provide analgesia by easing muscle spasm, and the gate control theory may partly explain this effect. [[K7 s. 2088]] Heat reduces joint stiffness and increases blood flow, whereas cold can reduce tissue oedema through vasoconstriction. [[K7 s. 2088]]</p>
<ul>
<li><b>Superficial heat.</b> The book gives hot packs, paraffin baths and fluidotherapy under the heading of heating by contact, hydrotherapy as convection and infrared radiation as an example of radiation. [[K7 s. 2088]]</li>
<li><b>Deep heat.</b> Ultrasound, short-wave and microwave diathermy are more effective in pain arising from deep joints and muscles. [[K7 s. 2088]]</li>
<li><b>Cold.</b> It is particularly effective in pain due to acute injury and oedema and can relieve spasm. [[K7 s. 2088]] Cold packs, ice massage or a coolant spray containing ethyl chloride or fluoromethane can be used. [[K7 s. 2088]]</li>
<li><b>Graded exercise.</b> It prevents the joint stiffness, muscle atrophy and contractures that contribute to pain and loss of function. [[K7 s. 2088]] McKenzie exercises are particularly useful in lumbar disc displacement. [[K7 s. 2088]]</li>
<li><b>If previous physiotherapy was found unhelpful.</b> The effect of the earlier method, the suitability of current sessions for the patient and the home exercise programme are reviewed together. [[K7 s. 2088–2089]] In those who cannot tolerate other treatments, therapy in water can be particularly useful because it increases range of motion and provides continuous resistance. [[K7 s. 2089]]</li>
</ul>
<h3>Acupuncture</h3>
<p>It can be a complementary option in chronic musculoskeletal pain and headache. [[K7 s. 2089]] Needles are inserted at specific points defined by meridians and stimulated by twirling or with a mild electric current; the relationship of the entry points to classical nerve anatomy is not clear. [[K7 s. 2089]]</p>
<p>Its mechanism of action and place in treatment are debated; in some studies the ability of naloxone to antagonise the effect suggests release of endogenous opioids. [[K7 s. 2089]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01h-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01h-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01h-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01h-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>CRPS of the lower limb</h3><p>In a patient with complex regional pain syndrome of the lower limb, pain limits intensive physiotherapy. [[K7 s. 2081–2083]] Which stimulation methods would you discuss? How would clinical improvement during the trial guide your next step?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Sympathetically mediated neuropathic pain may respond to spinal cord stimulation. [[K7 s. 2081]]</li>
<li>First connect the posterior epidural electrodes to an external pulse generator and assess efficacy during a trial lasting 5–7 days. [[K7 s. 2081]]</li>
<li>The patient's ability to take part in more intensive physiotherapy may be a reason to extend the trial. [[K7 s. 2082]]</li>
<li>With a positive response, discuss a fully implantable system, noting that efficacy may decline over time. [[K7 s. 2082]]</li>
<li>In CRPS of the lower limb, dorsal root ganglion stimulation can also improve tolerance of physiotherapy. [[K7 s. 2083]] Explain the possibility of infection, lead migration and fracture with both methods. [[K7 s. 2084]]</li>
</ol><div class="note"><b>Draw / Explain.</b> Draw the connection from the temporary posterior epidural electrode to the external generator and describe the move from a positive trial to the permanent system. [[K7 s. 2081–2082]]</div>
<div class="note plain"><b>Additional questions.</b> If a damaged peripheral nerve were targeted, where would the electrode be placed? [[K7 s. 2084]] What are two advantages of therapy in water for a patient who cannot tolerate other exercises? [[K7 s. 2089]]</div></section>
<section class="wrap blk ders-sec" id="ag01h-ozet"><h2>Summary</h2><ul class="ozet">
<li>In epidural steroid use, patient selection rests on root irritation or compression, and the decision to repeat rests on the duration of response to the first injection. [[K7 s. 2070–2073]]</li>
<li>In thermal ablation and cryoneurolysis, position can be tested with motor and sensory stimulation before a tissue lesion is created. [[K7 s. 2076]]</li>
<li>Before chemical neurolysis, a diagnostic block is an opportunity to assess both the expected analgesia and the possible loss of function. [[K7 s. 2078]]</li>
<li>Pain that persists despite adequate dermatomal block may suggest a central mechanism. [[K7 s. 2080]]</li>
<li>In a spinal cord stimulation trial, the extent to which pain limits participation in physiotherapy is also important. [[K7 s. 2081–2082]]</li>
<li>In vertebral augmentation, the distribution of the cement is monitored with anteroposterior and lateral views. [[K7 s. 2086]]</li>
<li>In chronic pain, coping skills and graded exercise complete rehabilitation. [[K7 s. 2087–2088]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01h"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/01g">← Medial branch, transsacral, pudendal and sympathetic blocks</a><a href="#/dersler/agri">Contents →</a></nav></section>`
};
