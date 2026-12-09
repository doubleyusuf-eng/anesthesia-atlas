VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23a-1'] = {
  no: 1, kok: 'Patient selection and complications', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1863–1865]]',
  onermeler: [
    { t: 'Local infection at the entry site is an absolute contraindication.', d: false, n: 'The contraindication is relative because infection can be carried deeper from the entry site. [[K7 s. 1864]]' },
    { t: 'In a posterior lumbar plexus block, proximity to the retroperitoneal space is important when assessing bleeding risk.', d: true, n: 'In a patient taking anticoagulants, this proximity should be considered when weighing the benefits and risks. [[K7 s. 1864]]' },
    { t: 'Persistent motor loss may require neurology consultation and a nerve conduction study.', d: true, n: 'Persistent motor loss, complete loss of sensation and severe pain suggest further assessment. [[K7 s. 1865]]' },
    { t: 'In collapse due to systemic local anaesthetic toxicity, lidocaine is the antiarrhythmic of choice.', d: false, n: 'In this situation lidocaine is avoided as an antiarrhythmic. [[K7 s. 1865]]' },
    { t: 'Bacterial colonisation decreases the longer a catheter remains in place.', d: false, n: 'Colonisation increases with time; clinical follow-up for infection is needed. [[K7 s. 1864]]' }
  ]
};

VERI.sorular['kl23a-2'] = {
  no: 2, kok: 'Visualising the nerve and the needle', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1867–1870]]',
  onermeler: [
    { t: 'A motor response below 0.2 mA does not prove intraneural placement.', d: true, n: 'There is little evidence to support this suggested threshold as a definitive diagnostic criterion. [[K7 s. 1868]]' },
    { t: 'Paraesthesia during injection suggests that the needle tip may be inside the nerve.', d: true, n: 'If paraesthesia develops, the needle should be redirected, and its occurrence during injection is a warning of intraneural placement. [[K7 s. 1867]]' },
    { t: 'A high-frequency probe has greater tissue penetration than a low-frequency probe.', d: false, n: 'High frequency increases resolution while reducing penetration. [[K7 s. 1869]]' },
    { t: 'A peripheral nerve imaged in short axis can have a honeycomb appearance.', d: true, n: 'The characteristic pattern in the cross-section of a nerve is a honeycomb. [[K7 s. 1869]]' },
    { t: 'The in-plane approach allows the needle shaft to be followed.', d: true, n: 'The needle advances parallel to the plane of the sound waves. [[K7 s. 1869–1870]]' }
  ]
};

VERI.sorular['kl23a-3'] = {
  no: 3, kok: 'Continuous block and fascial planes', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1871–1874]]',
  onermeler: [
    { t: 'The effect of a perineural infusion is determined by concentration alone, independent of the total dose.', d: false, n: 'Evidence suggests that the total mass of drug determines the effect of the block. [[K7 s. 1871]]' },
    { t: 'Perineural local anaesthetic can be given as patient-controlled boluses.', d: true, n: 'Boluses can be used alone or together with a basal infusion. [[K7 s. 1871]]' },
    { t: 'A perineural infusion affecting the femoral nerve increases the risk of falls.', d: true, n: 'The size of the increase in risk and the loss of function responsible are uncertain. [[K7 s. 1873]]' },
    { t: 'A fascial plane block blocks a specific nerve more reliably than a direct perineural injection.', d: false, n: 'Because the specific nerve is not targeted directly, the likelihood of blocking it is lower. [[K7 s. 1874]]' },
    { t: 'A single injection into a fascial plane can affect several dermatomes.', d: true, n: 'Local anaesthetic can spread to several nerves in the same plane. [[K7 s. 1874]]' }
  ]
};

SAYFALAR['dersler/klinik/23a'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 23 · Lesson 23a',
  baslik: 'Peripheral nerve blocks: principles, ultrasound, catheters and fascial planes',
  lede: 'When choosing a block, the surgical site, the expected duration of pain and patient-specific risks must be weighed together. [[K7 s. 1863–1865]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="kl23a-secim"><span>01</span>Patient selection</button>
<button type="button" data-scroll="kl23a-harita"><span>02</span>Regional coverage</button>
<button type="button" data-scroll="kl23a-risk"><span>03</span>Risk and preparation</button>
<button type="button" data-scroll="kl23a-teknik"><span>04</span>Locating the nerve</button>
<button type="button" data-scroll="kl23a-ultrason"><span>05</span>Ultrasound</button>
<button type="button" data-scroll="kl23a-kateter"><span>06</span>Continuous block</button>
<button type="button" data-scroll="kl23a-fasya"><span>07</span>Fascial plane</button>
<button type="button" data-scroll="kl23a-p1"><span>08</span>Part I</button>
<button type="button" data-scroll="kl23a-p2"><span>09</span>Part II</button>
<button type="button" data-scroll="kl23a-ozet"><span>10</span>Summary</button>
</nav>
<section class="wrap blk ders-sec" id="kl23a-secim">
<h2>What problem will the block solve?</h2>
<p class="intro">After the history and physical examination, weigh the risk the patient would face with general anaesthesia against the benefit expected from the block. [[K7 s. 1863]]</p>
<div class="viz"><div class="viz-head">Risk–benefit balance and expected duration of pain</div><div data-viz="kl23a_secim">
<p><b>Scales and timeline.</b> Comorbidity, opioid intolerance and prolonged pain tip the balance in favour of a regional technique; if pain will outlast a single injection, a perineural infusion is considered. [[K7 s. 1863]] [[K7 s. 1873]]</p>
</div><p class="viz-cap" aria-live="polite">Select a patient characteristic to see the relationship between the problem and the expected gain. [[K7 s. 1863]]</p></div>
<p>Although the anatomical relationships have stayed the same, the ways of finding the nerve have changed: Winnie’s paraesthesia-seeking approach was followed by nerve stimulation and then ultrasound guidance. [[K7 s. 1863]] Today a regional anaesthesia plan covers not only the intraoperative requirement but also pain management in the following days and the patient’s recovery. [[K7 s. 1860]] [[K7 s. 1863]]</p>
<h3>Expected gain for the patient</h3>
<ul><li><b>The burden of general anaesthesia.</b> If general anaesthesia is riskier in a patient with multiple comorbidities, the risk–benefit balance often tips towards a regional technique. [[K7 s. 1863]] Potent analgesia may be accompanied by a reduced stress response, lower systemic analgesic consumption and a reduced need for general anaesthesia. [[K7 s. 1863]]</li>
<li><b>Distinguish opioid tolerance from opioid intolerance.</b> A patient with obstructive sleep apnoea or a high risk of nausea may benefit from needing less opioid for the same analgesia. [[K7 s. 1863]] In a patient with opioid tolerance or chronic pain, or one expected to have prolonged postoperative pain, a continuous peripheral block (perineural infusion) may give the best analgesia. [[K7 s. 1863]]</li>
<li><b>Recovery period.</b> Regional analgesia can reduce opioid-related side effects and speed recovery; it may also reduce the development of chronic postoperative pain. [[K7 s. 1860]] [[K7 s. 1863]]</li></ul>
<h3>What to discuss with the surgical team</h3>
<p>Match the planned procedure to the regional anatomy: ask in advance where the tourniquet will go, where a skin or bone autograft will be harvested, and the estimated duration of surgery. [[K7 s. 1863]] When deciding between a single injection and a continuous block, consider together the expected severity of pain, how long it will last and the anticipated course of recovery. [[K7 s. 1863]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-harita">
<h2>Where does the surgical field lie relative to the block?</h2>
<p class="intro">When choosing the injection site, determine which part of the operative field will be numbed and which nerve may fall outside that area. [[K7 s. 1860–1862]]</p>
<div class="viz"><div class="viz-head">Block level: which branch is blocked and which is spared?</div><div data-viz="kl23a_harita">
<p><b>Brachial plexus and lower limb nerve tree.</b> Interscalene, cord-level and axillary injection sites, and popliteal sciatic and saphenous blocks; the branches that are blocked and those that are spared. [[K7 s. 1860–1862]]</p>
</div><p class="viz-cap" aria-live="polite">Select a region and follow the area covered by the block and the complementary nerve. [[K7 s. 1860–1862]]</p></div>
<div class="viz"><div class="viz-head">Anatomical block levels in the upper and lower limb</div><div data-viz="kl23a_haritaResim">
<p><b>Brachial plexus and lower limb nerves.</b> Interscalene, supraclavicular, infraclavicular, axillary and popliteal–saphenous levels. [[K7 s. 1860–1862]]</p>
</div><p class="viz-cap" aria-live="polite">Switch between the upper and lower limb views to explore the block levels. [[K7 s. 1860–1862]]</p></div>
<h3>Upper limb</h3>
<p>Among <a href="#/dersler/klinik/23b">brachial plexus blocks</a>, the interscalene approach can be chosen for the shoulder and proximal humerus, and the supraclavicular, infraclavicular or axillary approach for surgery distal to the mid-humerus. [[K7 s. 1860]] A successful interscalene block almost always also affects the ipsilateral phrenic nerve; severe lung disease and contralateral phrenic palsy are particularly important. [[K7 s. 1860–1861]] Bilateral interscalene block is contraindicated. [[K7 s. 1861]]</p>
<p>A block at cord level gives dense surgical anaesthesia at and below the elbow; the upper arm and shoulder are outside its coverage. [[K7 s. 1861]] As with the other brachial plexus approaches, the intercostobrachial nerve (T2 dermatome) is spared. [[K7 s. 1861]] In the axillary approach the axillary, musculocutaneous and medial brachial cutaneous nerves are mostly spared because they leave the plexus proximal to the injection site. [[K7 s. 1861]] The musculocutaneous nerve can be blocked separately to numb the lateral forearm. [[K7 s. 1861]]</p>
<p>For a limited operative field, or to complete an incomplete plexus block, <a href="#/dersler/klinik/23c">a single terminal nerve</a> can be blocked along its course. [[K7 s. 1861]] For surgery of about 45–60 minutes on a limb, intravenous regional anaesthesia (Bier block) can provide dense surgical anaesthesia. [[K7 s. 1861]]</p>
<h3>Lower limb</h3>
<ul><li>A <a href="#/dersler/klinik/23d">femoral block</a> alone is rarely sufficient for surgical anaesthesia; it is often used for analgesia after hip, thigh, knee and ankle surgery. [[K7 s. 1861]]</li>
<li>On the first day after total knee arthroplasty, patients with a <a href="#/dersler/klinik/23e">continuous adductor canal catheter</a> can walk further; the femoral block group is limited by muscle weakness and the group without a block by pain. [[K7 s. 1861]]</li>
<li>The <a href="#/dersler/klinik/23f">sciatic nerve</a> can be blocked along its course; the surgical site may be the posterior thigh, knee, leg, ankle or foot. [[K7 s. 1861]] The popliteal approach covers the foot and ankle while sparing most of the hamstring muscles; being able to lift the foot by flexing the knee makes walking easier. [[K7 s. 1862]]</li>
<li>With every sciatic approach, saphenous sensation to the medial leg and medial ankle remains; adding a saphenous or femoral block completes anaesthesia below the knee. [[K7 s. 1862]] Anaesthesia of the whole foot requires blocks of all five nerves at the ankle. More than one nerve can be blocked through a single needle insertion, and blocking all five may not be necessary for limited surgery. [[K7 s. 1862]]</li></ul>
<h3>Neck and trunk</h3>
<p>A <a href="#/dersler/klinik/23g">superficial cervical plexus block</a> targets the cutaneous branches, whereas the deep approach targets the C2–C4 roots as they emerge from the vertebral foramina. [[K7 s. 1862]] Randomised studies have not shown a difference in the quality of surgical anaesthesia; hemidiaphragmatic paralysis can occur with either approach. [[K7 s. 1862]]</p>
<p>The highest blood level of local anaesthetic per dose given is seen with intercostal block; if several levels are to be blocked, the risk of systemic toxicity must be considered. [[K7 s. 1862]] The thoracic paravertebral space is bounded posteriorly by the superior costotransverse ligament, anterolaterally by the parietal pleura, medially by the vertebrae and intervertebral foramina, and above and below by the rib heads. [[K7 s. 1862]]</p>
<p>The <a href="#/dersler/klinik/23h">transversus abdominis plane (TAP) block</a> targets the subcostal (T12), ilioinguinal (L1) and iliohypogastric (L1) nerves and numbs the ipsilateral lower abdomen below the umbilicus. [[K7 s. 1862]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-risk">
<h2>Which finding changes the plan?</h2>
<p class="intro">Cooperation, conditions at the entry site, and the patient’s neurological or respiratory reserve change the risk of the same block in different patients. [[K7 s. 1864–1865]]</p>
<table class="tbl"><thead><tr><th>Finding after the block</th><th>Approach</th></tr></thead><tbody>
<tr><td>Mild paraesthesia, reduced sensation described by the patient</td><td>Explain the findings to the patient and review at intervals; most resolve spontaneously. [[K7 s. 1864–1865]]</td></tr>
<tr><td>Persistent motor loss, absent sensation, severe pain</td><td>Discussion with the surgical team; neurological assessment and nerve conduction study. [[K7 s. 1865]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head">Possible mechanisms of nerve injury</div><div data-viz="kl23a_risk">
<p><b>Short- and long-axis sections.</b> Local ischaemia due to high injection pressure or a vasoconstrictor, neurotoxic effect of the local anaesthetic, and direct trauma. [[K7 s. 1864]]</p>
</div><p class="viz-cap" aria-live="polite">Compare the pathways to follow for mild sensory change, persistent motor loss and circulatory collapse. [[K7 s. 1864–1865]]</p></div>
<ul><li><b>The patient who cannot stay still.</b> Understanding the procedure and cooperating are important for safety; in children, and in some patients with developmental disability, dementia or a movement disorder, the risk of the procedure may be higher. [[K7 s. 1864]] Weigh the risk of performing a block under deep sedation or general anaesthesia against the expected benefit. [[K7 s. 1864]]</li>
<li><b>Bleeding.</b> A bleeding disorder and anticoagulant therapy increase the risk of local haematoma or haemorrhage. [[K7 s. 1864]] Proximity to the retroperitoneal space in the posterior lumbar plexus approach, and to the neuraxis in the paravertebral approach, is particularly important. [[K7 s. 1864]]</li>
<li><b>Pleura and diaphragm.</b> Pneumothorax can occur with paravertebral, intercostal and supraclavicular blocks. [[K7 s. 1864]] In severe respiratory impairment or unilateral diaphragmatic paralysis, phrenic block from an interscalene or cervical plexus block on the functioning side can have severe consequences. [[K7 s. 1865]]</li>
<li><b>Infection.</b> A needle advanced through an infected entry site could theoretically carry the organism to the nerve and surrounding tissues; local infection is a relative contraindication. [[K7 s. 1864]] An indwelling catheter can become a focus of infection; the risk in a patient with systemic infection is not known. [[K7 s. 1864]]</li></ul>
<h3>Interpreting a neurological finding</h3>
<p>Peripheral neuropathy or previous nerve injury may increase the likelihood of prolonged or permanent sensory and motor loss. [[K7 s. 1864]] Persistent neuropathic complaints are more common after brachial plexus and distal upper limb blocks than after lower limb or trunk blocks. [[K7 s. 1864]]</p>
<p>The mechanism is not settled; local ischaemia due to high injection pressure or a vasoconstrictor, the neurotoxic effect of the local anaesthetic, and direct nerve trauma are possible explanations. [[K7 s. 1864]] Mild paraesthesia and reduced sensation described by the patient usually resolve spontaneously; inform the patient and review at intervals. [[K7 s. 1864–1865]] For persistent motor loss, complete loss of sensation or severe pain, consider neurological assessment and a nerve conduction study in discussion with the surgical team. [[K7 s. 1865]]</p>
<h3>Systemic toxicity and circulatory collapse</h3>
<div class="viz"><div class="viz-head">From recognising toxicity to refractory collapse</div>
<div data-viz="kl23a_kollaps">
<p><b>Diagnosis · Seizure or collapse → Recognise systemic toxicity.</b> Local anaesthetic can cause seizures or circulatory collapse if it is injected intravascularly or absorbed from perivascular tissues. [[K7 s. 1865]] Start supportive measures immediately. [[K7 s. 1865]]</p>
<p><b>Support · Circulatory collapse → Help and resuscitation.</b> In cardiovascular collapse, call for help and start cardiopulmonary resuscitation. [[K7 s. 1865]]</p>
<p><b>Drug choice · Reduced adrenaline doses → Intravenous lipid emulsion.</b> Give adrenaline in reduced, incremental doses and infuse intravenous lipid emulsion. [[K7 s. 1865]]</p>
<p><b>Drugs to avoid · Lidocaine as an antiarrhythmic → Beta blocker, CCB, vasopressin.</b> Avoid lidocaine as an antiarrhythmic, beta blockers, calcium channel blockers and vasopressin. [[K7 s. 1865]]</p>
<p><b>Refractory collapse · Other measures fail → Prepare for bypass.</b> If collapse persists despite other interventions, prepare for cardiopulmonary bypass. [[K7 s. 1865]]</p>
</div><p class="viz-cap" aria-live="polite">Follow the drug choices in resuscitation for collapse and the next step if there is no response. [[K7 s. 1865]]</p></div>
<p>Intravascular injection or absorption from the perivascular tissues can cause <a href="#/dersler/farmakoloji/11a">local anaesthetic systemic toxicity</a>; when seizures and cardiovascular collapse develop, supportive measures start immediately. [[K7 s. 1865]] In collapse, call for help, start cardiopulmonary resuscitation, give reduced doses of adrenaline in increments and administer intravenous lipid emulsion; if other measures fail, prepare for cardiopulmonary bypass. [[K7 s. 1865]]</p>
<p>Remember the drug choices that differ from standard advanced life support: avoid lidocaine as an antiarrhythmic, and also beta blockers, calcium channel blockers and vasopressin. [[K7 s. 1865]]</p>
<h3>Before the needle touches the skin</h3>
<ul><li><b>Drug.</b> When choosing the <a href="#/dersler/farmakoloji/11b">local anaesthetic</a>, determine the desired onset, duration of action and balance between sensory and motor block; take systemic toxicity and site-specific risks into account. [[K7 s. 1865]]</li>
<li><b>Environment.</b> Standard anaesthetic monitors, supplemental oxygen, resuscitation drugs and equipment should be immediately available. [[K7 s. 1860]] [[K7 s. 1866]] Monitor with pulse oximetry, non-invasive blood pressure and ECG; end-tidal carbon dioxide and inspired oxygen fraction measurement should also be possible. [[K7 s. 1866]]</li>
<li><b>Patient and operator.</b> Positioning should be comfortable for the patient and ergonomic for the operator. [[K7 s. 1866]] Intravenous premedication can be considered to reduce anxiety and discomfort; a commonly used short-acting benzodiazepine and opioid are titrated so that the patient’s response to verbal stimuli is preserved. [[K7 s. 1866]] Sterile technique is used throughout the procedure. [[K7 s. 1866]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-teknik">
<h2>Field block, paraesthesia and motor response</h2>
<p class="intro">In a field block the target is the terminal cutaneous branches; in nerve stimulation, the proximity of the needle tip to a motor nerve is judged by the resulting muscle response. [[K7 s. 1866]] [[K7 s. 1868]]</p>
<div class="viz"><div class="viz-head">Nerve stimulator circuit and current for motor response</div><div data-viz="kl23a_uyari">
<p><b>Stimulator, insulated needle and return electrode.</b> 0–5 mA, usually 1 or 2 Hz; most practitioners inject when a motor response is obtained at 0.2–0.5 mA. [[K7 s. 1868]]</p>
</div><p class="viz-cap" aria-live="polite">Select the current at which a motor response is obtained and see what conclusion can be drawn from this finding. [[K7 s. 1868]]</p></div>
<h3>What area does a field block cover?</h3>
<p>Surgeons can inject local anaesthetic into the territory of the terminal cutaneous nerves to reduce incision pain; for small, superficial procedures a field block can be used alone or as an addition to another technique. [[K7 s. 1866]]</p>
<ul><li>For neck or shoulder procedures, the cutaneous branches of the superficial cervical plexus can be targeted. [[K7 s. 1866]]</li><li>For a procedure on the inner aspect of the arm proximal to the elbow, a brachial plexus block can be completed with an intercostobrachial field block. [[K7 s. 1866–1867]]</li><li>As part of an ankle block, the subcutaneous nerves innervating the foot and ankle can be targeted. [[K7 s. 1866]]</li></ul>
<p>A field block may be undesirable if the injected fluid obscures or distorts the surgical anatomy; tissue acidosis caused by infection can also prevent the local anaesthetic from working. [[K7 s. 1866]]</p>
<h3>When paraesthesia occurs</h3>
<p>In the past the needle was advanced towards the nerve or plexus guided by surface landmarks and anatomical relationships; contact with a sensory nerve produced an abnormal sensation in its territory. [[K7 s. 1867]] Today the paraesthesia-seeking method for locating a nerve is rarely taught; if paraesthesia is felt, the direction of the needle is changed. [[K7 s. 1867]] Paraesthesia that appears during injection indicates that the needle tip may be inside the nerve. [[K7 s. 1867]]</p>
<h3>Stimulator circuit and injection</h3>
<p>The battery-powered stimulator delivers 0–5 mA through a cable connected to the needle hub; the stimulation frequency is usually 1 or 2 Hz. [[K7 s. 1868]] The insulation of the needle concentrates the current at the tip, and the return electrode attached to the patient completes the circuit. [[K7 s. 1868]] Near a motor nerve, the contraction specific to that nerve is seen. [[K7 s. 1868]]</p>
<p>To obtain a twitch, the needle is often directed until a response is obtained below 0.5 mA; evidence that this value applies to every block is limited. [[K7 s. 1868]] Similarly, a response below 0.2 mA cannot be said to show intraneural position with certainty. [[K7 s. 1868]] In practice most clinicians inject when a motor response is obtained at 0.2–0.5 mA. [[K7 s. 1868]] In adults, for most blocks performed with this technique, a total of 30–40 mL of local anaesthetic is given in divided doses with gentle aspiration between doses. [[K7 s. 1868]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-ultrason">
<h2>Choosing the probe and the needle plane</h2>
<p class="intro">Ultrasound is the main method used to teach nerve localisation and needle guidance; it can be used alone or together with nerve stimulation. [[K7 s. 1868–1869]]</p>
<div class="viz"><div class="viz-head">Know the probe’s contact surface</div><div data-viz="kl23a_problar">
<p><b>Linear array · Flat contact surface.</b> A linear probe preserves image geometry; needle visibility falls when the needle advances steeply. [[K7 s. 1869]]</p>
<p><b>Convex array · Curved contact surface.</b> For a deep target, a curved array can allow more sound reflected from a steeply angled needle to return to the probe. [[K7 s. 1869–1870]]</p>
</div><p class="viz-cap" aria-live="polite">Select the flat and curved surfaces to explore the relationship between target depth and needle visibility. [[K7 s. 1869–1870]]</p></div>
<h3>Where does the grey shade on the screen come from?</h3>
<p>The piezoelectric crystals in the probe emit sound waves of 1–20 MHz; tissues of different density reflect these waves back to different degrees. [[K7 s. 1869]] The returning sound deforms the crystals and generates a voltage; the amplitude and return time of the signal are converted into a two-dimensional grey-scale image. [[K7 s. 1869]] <a href="#/dersler/fizik/23">Physics of ultrasound</a></p>
<p>Echogenicity describes how much a tissue transmits or reflects sound. [[K7 s. 1869]] Hypoechoic structures, through which sound passes easily, appear dark or black; hyperechoic structures, which reflect more sound, appear bright or white. [[K7 s. 1869]]</p>
<h3>Depth first, then the angle of the needle</h3>
<ul><li><b>Superficial target.</b> At high frequency resolution increases and tissue penetration decreases; this gives a clearer image of superficial nerves. [[K7 s. 1869]] Because a linear array preserves image geometry, it is often the first choice. [[K7 s. 1869]]</li>
<li><b>Deep target.</b> A low frequency reaches deeper, but image detail is reduced. [[K7 s. 1869]] When the needle follows a steep course to reach a deep nerve, it becomes difficult to see with a linear probe; a convex probe can improve the image by increasing the sound returning from the needle. [[K7 s. 1869–1870]]</li></ul>
<h3>Separate the axis of the nerve from the plane of the needle</h3>
<p>The nerve is best seen in short axis, that is, in cross-section; the characteristic appearance resembles a honeycomb. [[K7 s. 1869]] The terms “in-plane” and “out-of-plane”, used for the needle, describe the course of the needle relative to the plane of the ultrasound beam. [[K7 s. 1869–1870]]</p>
<div class="viz"><div class="viz-head">In-plane and out-of-plane: how does the needle appear on the screen?</div><div data-viz="kl23a_duzlem">
<p><b>In-plane.</b> The needle advances parallel to the sound plane; the whole shaft is followed. [[K7 s. 1869]]</p>
<p><b>Out-of-plane.</b> The needle is not parallel to the sound plane; on the screen only the crossing point is seen. [[K7 s. 1869–1870]]</p>
</div><p class="viz-cap" aria-live="polite">Select the two approaches and compare how much of the needle shaft remains in the image plane. [[K7 s. 1869–1870]]</p></div>
<p>In the in-plane approach the needle advances parallel to the sound plane; this approach is used more often because the whole shaft can be followed as it nears the target and passes through surrounding structures. [[K7 s. 1869]] In the out-of-plane approach the needle is not parallel to the sound plane. [[K7 s. 1869]]</p>
<p>Unlike stimulation alone, ultrasound allows the final volume of the injection to be adjusted according to the observed spread. [[K7 s. 1869]] A spread that surrounds the target nerve is generally sought; for this a smaller total volume, often 10–30 mL, is enough. [[K7 s. 1869]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-kateter">
<h2>When a single injection will not last long enough</h2>
<p class="intro">In a continuous peripheral nerve block, a percutaneous catheter is placed next to the nerve; local anaesthetic given through the catheter prolongs the block. [[K7 s. 1871–1872]]</p>
<div class="viz"><div class="viz-head">Find the catheter’s skin entry and tip</div><div data-viz="kl23a_kateter">
<p><b>Skin entry · Percutaneous passage.</b> The catheter is placed percutaneously. [[K7 s. 1871–1872]]</p>
<p><b>Catheter tip · Infusion site.</b> Local anaesthetic is given through the catheter adjacent to the nerve, prolonging the block. [[K7 s. 1871–1872]]</p>
<p><b>Peripheral nerve · Target structure.</b> The aim is for the catheter tip to stay next to the peripheral nerve. [[K7 s. 1871–1872]]</p>
</div><p class="viz-cap" aria-live="polite">Starting from the skin entry, identify the catheter tip next to the nerve. [[K7 s. 1871–1872]]</p></div>
<h3>Who may benefit?</h3>
<p>A catheter is generally reserved for postoperative pain that will be hard to control with oral analgesics and is not expected to pass before the effect of a single injection wears off. [[K7 s. 1873]] In the presence of chronic pain or opioid tolerance, a perineural infusion can also provide adequate analgesia. [[K7 s. 1863]]</p>
<ul><li><b>Pain and sleep.</b> Pain at rest and on movement, additional analgesic requirement, opioid-related side effects and sleep disturbance may be reduced. [[K7 s. 1871]]</li>
<li><b>Function and discharge.</b> In some patients satisfaction, walking and functional ability may improve; return to passive joint movement may be earlier. [[K7 s. 1871]] The time to readiness for discharge and the time until actually leaving the hospital or rehabilitation centre may be shortened. [[K7 s. 1871]]</li>
<li><b>Persistent pain.</b> There are findings suggesting that a sciatic, femoral or paravertebral perineural infusion in the early postoperative period may reduce the risk of chronic postsurgical pain. [[K7 s. 1871]]</li></ul>
<h3>Choosing the catheter and infusion</h3>
<p>Catheters may be stimulating or non-stimulating, flexible or relatively rigid. Designs include through-the-needle catheters, over-the-needle catheters and suture catheters. [[K7 s. 1871]] Evidence that any single design gives better results is limited. [[K7 s. 1871]]</p>
<p>For infusions, long-acting agents such as ropivacaine or bupivacaine are almost always chosen because the ratio of sensory to motor block is more favourable. [[K7 s. 1871]] To limit motor block, 0.1–0.2% ropivacaine or bupivacaine is often used; however, the available evidence suggests that the total mass of drug, rather than the concentration, determines the effect. [[K7 s. 1871]]</p>
<p>The drug can be given as patient-controlled or automated boluses alone, as a basal infusion alone, or, as is often done, both together. [[K7 s. 1871]] Unlike single-injection practice, no adjuvant added to a perineural infusion has been shown to be beneficial. [[K7 s. 1871]] Infusions can be continued outside hospital with small, portable elastomeric or electronic pumps. [[K7 s. 1871–1873]]</p>
<h3>Which risks should you look for during follow-up?</h3>
<ul><li>Serious complications are relatively uncommon; they include systemic local anaesthetic toxicity, retained catheter, nerve injury and infection. [[K7 s. 1873]]</li>
<li>Bacterial colonisation increases the longer the catheter stays; watch for signs and symptoms of infection. [[K7 s. 1864]] If the catheter is providing benefit and there is no suspicion of infection, no fixed time point has been defined for its removal. [[K7 s. 1864]]</li>
<li>An infusion affecting the femoral nerve increases the risk of falls; this includes fascial plane blocks whose effect arises mainly from femoral block. [[K7 s. 1873]] The magnitude of the increase and the relative contribution of loss of sensory or motor function or proprioception are not known. [[K7 s. 1873]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-fasya">
<h2>When the needle’s target shifts from the nerve to the plane</h2>
<p class="intro">In a fascial plane block, local anaesthetic is deposited in a high volume into the tissue plane in which the target nerves run. [[K7 s. 1860]] [[K7 s. 1874]]</p>
<div class="viz"><div class="viz-head">Perineural injection versus fascial plane spread</div><div data-viz="kl23a_fasya">
<p><b>Around the nerve.</b> A specific nerve is more likely to be blocked. [[K7 s. 1874]]</p>
<p><b>Fascial plane (TAP example).</b> A large volume reaches several nerves; because the concentration falls, block of a specific nerve is less predictable. [[K7 s. 1862]] [[K7 s. 1874]]</p>
</div><p class="viz-cap" aria-live="polite">Change the target to compare injection around a specific nerve with spread along a fascial plane. [[K7 s. 1874]]</p></div>
<p>Fascial plane blocks have become popular as an alternative to traditional lower limb peripheral nerve blocks or thoracic epidural analgesia. [[K7 s. 1874]] When choosing, answer two separate questions: how many nerve territories can be reached with a single entry, and is a block of sufficient density expected for surgery? [[K7 s. 1874]]</p>
<ul><li><b>Area of coverage.</b> Several nerves or dermatomes that might need separate injections with the traditional approach can be blocked with a single injection into a suitable plane. [[K7 s. 1874]] The fact that plane blocks are generally more superficial and can reduce the number of entries may offer a safety advantage. [[K7 s. 1874]]</li>
<li><b>Volume and density.</b> When the volume needed for wide spread increases, the local anaesthetic concentration is usually reduced; as a result the likelihood of providing surgical anaesthesia falls. [[K7 s. 1874]]</li>
<li><b>Reaching the target.</b> Because the anaesthetic is not deposited directly around the nerve, the likelihood of successfully blocking a specific nerve is lower than with direct perineural injection. [[K7 s. 1874]] A fascial plane block is therefore suitable especially when the aim is analgesia. [[K7 s. 1874]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-p1">
<h2>Part I · True / False</h2>
<p>Answer each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23a-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="kl23a-p2">
<h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Oral examination opening</h3><p>The patient is expected to have postoperative pain that will be difficult to control with oral analgesics and will outlast the effect of a single injection. [[K7 s. 1873]] How would you decide whether to recommend a continuous peripheral block to the patient?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li>I weigh the individual risk on the basis of history, examination, previous neurological findings, anticoagulation and infection at the entry site. [[K7 s. 1863–1864]]</li>
<li>I discuss the operative field, tourniquet, graft site and expected duration of pain with the surgeon and determine the nerve that must be covered. [[K7 s. 1863]]</li>
<li>I prepare standard monitoring, oxygen and resuscitation equipment. I plan to use sterile technique and premedication that preserves the patient’s ability to respond to verbal stimuli. [[K7 s. 1866]]</li>
<li>I choose the probe according to target depth and needle angle, and use ultrasound to follow the needle and the spread of anaesthetic. [[K7 s. 1869]]</li>
<li>I place the percutaneous catheter tip adjacent to the nerve and give a long-acting local anaesthetic as a basal infusion, boluses or both. [[K7 s. 1871–1872]]</li>
<li>I monitor the benefit of analgesia, signs of infection and new neurological complaints, and take the risk of falls into account if the femoral nerve is involved. [[K7 s. 1864–1865]] [[K7 s. 1873]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the cross-section of the nerve, the in-plane needle course and the local anaesthetic spreading around the nerve; for a continuous block, show the position of the catheter tip. [[K7 s. 1869]] [[K7 s. 1872]]</div>
<h3>Possible follow-up questions</h3><ul><li>How would you decide on the injection volume and the motor response with stimulation alone?</li><li>Which neurological findings require further investigation?</li><li>Why does covering a wide area with a fascial plane block not guarantee surgical anaesthesia?</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-ozet">
<h2>Summary</h2><ul class="ozet">
<li>In patient selection, identify two separate requirements: the coverage of the operative field and how long analgesia must last. [[K7 s. 1863]]</li>
<li>Assess patient-specific risks before the block; standard monitors, oxygen and resuscitation equipment should be immediately accessible. [[K7 s. 1864–1866]]</li>
<li>A motor response obtained with the stimulator suggests proximity to the nerve; no single current threshold proves intraneural position. [[K7 s. 1868]]</li>
<li>Circumferential spread observed with ultrasound guides the final volume of the injection. [[K7 s. 1869]]</li>
<li>A perineural catheter can provide analgesia that outlasts a single injection; the risk of falls increases if the femoral nerve is involved. [[K7 s. 1871]] [[K7 s. 1873]]</li>
<li>In a fascial plane block, wide spread is suitable for analgesia; dense surgical block in a specific nerve is less predictable. [[K7 s. 1874]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/22e">← Neuraxial block complications (PDPH, haematoma, total spinal, TNS)</a><a href="#/dersler/klinik/23b">Next: Brachial plexus blocks (interscalene, supraclavicular, infraclavicular, axillary) →</a></nav>
</section>
`
};
