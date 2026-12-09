VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22a-1'] = {
  no: 1, kok: 'Choice of neuraxial block and safety', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1784–1788]]',
  onermeler: [
    {t:'If neuraxial anaesthesia is chosen, general anaesthesia cannot be given for the same operation.',d:false,n:'The block can be used alone or combined with general anaesthesia. [[K7 s. 1784]]'},
    {t:'Giving a fluid preload before the block in a healthy patient with no prior hypovolaemia reliably prevents hypotension.',d:false,n:'Under these conditions, an intravenous fluid preload of 10–20 mL/kg did not prevent hypotension. [[K7 s. 1785]]'},
    {t:'In an elderly patient with diastolic dysfunction, a large fluid volume given during the block can lead to fluid overload when the sympathetic block wears off.',d:true,n:'Large intravenous volumes given during the block can cause fluid overload, especially when sympathetic tone returns. [[K7 s. 1787]]'},
    {t:'General anaesthesia that remains light relative to the stimulus can increase myocardial oxygen consumption.',d:true,n:'With inadequate depth of anaesthesia, hypertension and tachycardia can develop, and both increase myocardial oxygen consumption. [[K7 s. 1787–1788]]'},
    {t:'A 2017 meta-analysis of major trunk and lower limb surgery showed a survival advantage for the neuraxial technique.',d:false,n:'The analysis could not show a survival advantage, although some outcomes such as pulmonary complications were less frequent. [[K7 s. 1788]]'}
  ]
};
VERI.sorular['kl22a-2'] = {
  no: 2, kok: 'Boundaries of the vertebral canal', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1792–1798]]',
  onermeler: [
    {t:'The pedicle notches, together with those of the adjacent vertebra, form the foramen through which the spinal nerve exits.',d:true,n:'The superior and inferior pedicle notches contribute to the formation of the intervertebral foramen. [[K7 s. 1792]]'},
    {t:'The space immediately deep to the ligamentum flavum is the subdural space.',d:false,n:'Approaching from behind, the epidural space is reached first, deep to the ligamentum flavum. [[K7 s. 1794]]'},
    {t:'Failure of fusion of the S5 laminae contributes to the formation of the sacral hiatus.',d:true,n:'Failure of fusion of the S5 laminae and part or all of the S4 laminae forms the caudal opening. [[K7 s. 1792]]'},
    {t:'The filum terminale is a continuation of the pia mater.',d:true,n:'This extension of the pia passes through the dura and attaches the conus medullaris to the periosteum of the coccyx. [[K7 s. 1798]]'},
    {t:'In the adult, the dural sac normally ends at the same level as the spinal cord.',d:false,n:'The spinal cord usually ends at the L1 level, whereas the dural sac most often extends to S2. [[K7 s. 1797–1798]]'}
  ]
};
VERI.sorular['kl22a-3'] = {
  no: 3, kok: 'Course of the roots and circulation of the spinal cord', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1797–1800]]',
  onermeler: [
    {t:'Two anterior spinal arteries supply the anterior part of the spinal cord.',d:false,n:'The anterior artery is single and supplies the anterior two thirds of the spinal cord in cross-section. [[K7 s. 1799–1800]]'},
    {t:'The T1 spinal nerve exits below the corresponding vertebra.',d:true,n:'From T1 onwards, the spinal nerves exit below the corresponding vertebra. [[K7 s. 1797]]'},
    {t:'The posterior spinal arteries run medial to the dorsal roots.',d:true,n:'The paired posterior spinal arteries descend along the posterior surface of the spinal cord, medial to the dorsal roots. [[K7 s. 1799]]'},
    {t:'The artery of Adamkiewicz is typically unilateral and most often arises from the left.',d:true,n:'This large radicular artery arises from the aorta, is typically unilateral and, according to the book, almost always arises from the left. [[K7 s. 1799]]'},
    {t:'A block near the intervertebral foramen can lead to subarachnoid injection.',d:true,n:'The dural sheath accompanies most nerve roots for a short distance beyond the canal. [[K7 s. 1798]]'}
  ]
};

// Aynı açıklama, şekil yüklenmeden önce de okura sunulur.
const KL22A_SEKIL = {
  teknik: [
    ['Single injection','A spinal, epidural or caudal block can be performed as a single injection. [[K7 s. 1786]]'],
    ['Intermittent bolus','When a catheter is left in place, the drug can be given as intermittent boluses. [[K7 s. 1786]]'],
    ['Continuous infusion','Administration can be continued by infusion through the catheter, providing postoperative analgesia. [[K7 s. 1784–1786]]']
  ],
  sonuc: [
    ['Respiration','As pain-related respiratory splinting eases, oxygenation may improve. [[K7 s. 1787]] Reduced opioid use may decrease atelectasis; the atelectasis in the drawing shows this possibility schematically. [[K7 s. 1787]]'],
    ['Coagulation','A reduction in surgery-induced hypercoagulability and an increase in tissue blood flow are among the proposed protective mechanisms. [[K7 s. 1787]] The drawing illustrates differences in blood flow velocity and clot formation schematically; the book gives no numerical values. [[K7 s. 1787]]'],
    ['Bowel','Increased peristalsis and reduced systemic opioid requirement may contribute to earlier return of bowel function. [[K7 s. 1787]]']
  ],
  kalp: [
    ['Spinal block','Sympathetic block can lower arterial pressure, and this fall may be accompanied by bradycardia. [[K7 s. 1784]]'],
    ['Deep general anaesthesia','Most general anaesthetics depress the myocardium and many cause vasodilatation. [[K7 s. 1788]] Marked hypotension may develop as anaesthesia deepens. [[K7 s. 1788]]'],
    ['Light general anaesthesia','Inadequate depth of anaesthesia relative to the surgical stimulus can lead to hypertension and tachycardia. [[K7 s. 1788]]']
  ],
  kemik: [
    ['Vertebral body','The large, cylindrical body of the lumbar vertebra forms the anterior boundary of the canal. [[K7 s. 1792]]'],
    ['Pedicle','The pedicle extends between the body and the transverse process and forms part of the lateral wall of the bony ring. [[K7 s. 1792]]'],
    ['Transverse process','The transverse processes extend to either side, and the facet joints lie close to them. [[K7 s. 1792]]'],
    ['Superior articular surface','You see the surface of one of the two facets that articulate with the vertebra above. [[K7 s. 1792]]'],
    ['Lamina','The lamina extends between the transverse process and the spinous process and forms part of the posterior portion of the bony ring. [[K7 s. 1792]]'],
    ['Spinous process','The spinous process lies in the midline at the back of the ring. [[K7 s. 1792]]'],
    ['Vertebral foramen','When the vertebrae are stacked, the openings in the centre of the rings form the canal that houses the spinal cord and its membranes. [[K7 s. 1792]]']
  ],
  sakrum: [
    ['Fused sacral vertebrae','The sacrum looks like a single bone because the five sacral vertebrae normally fuse together. [[K7 s. 1789–1792]]'],
    ['Posterior foramen','Despite fusion of the sacral vertebrae, the anterior and posterior foramina of each level remain separate. [[K7 s. 1792]]'],
    ['Sacral hiatus','The bony margins of the midline caudal opening are defined by the unfused laminae at S5 and part or all of S4. [[K7 s. 1792–1793]]']
  ],
  katman: [
    ['Dorsal ligaments','The midline path runs from the supraspinous ligament to the interspinous ligament and then to the ligamentum flavum. [[K7 s. 1793–1794]]'],
    ['Epidural space','As the needle passes through the ligamentum flavum, resistance to injection of air or saline is suddenly lost. [[K7 s. 1785]]'],
    ['Subarachnoid space','In spinal puncture, the needle crosses the epidural space, pierces the dura and arachnoid, and free flow of cerebrospinal fluid is seen. [[K7 s. 1785]]']
  ],
  yas: [
    ['Adult','The spinal cord usually ends at L1 and the dural sac most often at S2. [[K7 s. 1797–1798]]'],
    ['Child','The spinal cord ends at approximately L3, and the level of termination rises with growth. [[K7 s. 1797–1798]] The dural sac, however, often reaches S3 in the child. [[K7 s. 1798]]']
  ],
  damar: [
    ['Anterior circulation','The single anterior spinal artery, arising from the vertebral artery at the base of the skull, descends along the anterior surface of the spinal cord. [[K7 s. 1799]]'],
    ['Posterior circulation','The two posterior spinal arteries arise from the posterior inferior cerebellar arteries and descend medial to the dorsal roots. [[K7 s. 1799]]'],
    ['Radicular contribution','Blood from the intercostal arteries in the thorax and the lumbar arteries in the abdomen supplements blood flow in the anterior and posterior spinal arteries. [[K7 s. 1799]]']
  ]
};
const kl22aFig = (id, baslik, dip) => `<figure class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22a_${id}"><ul>${KL22A_SEKIL[id].map(([ad,m])=>`<li><b>${ad}</b> · ${m}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p><figcaption class="viz-foot">${dip}</figcaption></figure>`;
const KL22A_NAV = [
  ['teknik','Administration'],['sonuc','Outcomes'],['kalp','Patient selection'],['kemik','Bony canal'],
  ['katman','Ligaments and membranes'],['yas','Termination levels'],['damar','Blood supply'],['p1','Part I'],['p2','Part II'],['ozet','Summary']
];
SAYFALAR['dersler/klinik/22a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 22 · Lesson 22a', baslik:'The role of neuraxial blocks and anatomy of the vertebral canal and spinal cord',
  lede:'Which risks does spinal anaesthesia change in an elderly patient with a hip fracture? Why do the levels at which the spinal cord and the dural sac end matter separately for lumbar and caudal procedures?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL22A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl22a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22a-teknik"><h2>When and how is neuraxial block used?</h2>
<p class="intro">Spinal, epidural and caudal anaesthesia are together called neuraxial anaesthesia. [[K7 s. 1786]] The block may be sufficient alone for surgery, may be used together with general anaesthesia, or may provide postoperative analgesia. [[K7 s. 1784]]</p>
${kl22aFig('teknik','Choose the mode of drug delivery','On the left a needle or catheter in a midline sagittal section, on the right a timeline; the timeline does not indicate dose or interval. [[K7 s. 1784–1786]]')}
<p>In the figure, first choose the single injection, then move on to the catheter options. [[K7 s. 1786]] With repeated boluses through a catheter, the drug is given in separate administrations, whereas with an infusion delivery is continuous. [[K7 s. 1786]] The marks on the timeline represent the mode of administration and do not define the dose or interval of the boluses. [[K7 s. 1786]]</p>
<p>These blocks began to be used in surgery at the beginning of the twentieth century and spread worldwide. [[K7 s. 1786]] Reports of permanent neurological damage, particularly from the United Kingdom, raised safety concerns. [[K7 s. 1786]] A large epidemiological study in the 1950s showed that complications were rare when experienced practitioners used aseptic technique and newer, safer local anaesthetics. [[K7 s. 1786]]</p>
<ul><li><b>Uses.</b> Labour analgesia, caesarean section, orthopaedic surgery, perioperative analgesia and chronic pain management are the main examples. [[K7 s. 1786]] Caudal epidural anaesthesia is a commonly used regional technique in children. [[K7 s. 1786]]</li>
<li><b>Scope of the epidural.</b> Continuous epidural administration offers a wider range of uses than a single-dose spinal and can be performed at the lumbar, thoracic or cervical level. [[K7 s. 1785]] Besides surgical anaesthesia, it is used for obstetric analgesia, postoperative pain and chronic pain management. [[K7 s. 1785]]</li>
<li><b>Onset and density.</b> An epidural block takes 10–20 minutes to develop, longer than a spinal block, and producing a less dense block may be clinically useful. [[K7 s. 1785]]</li>
<li><b>Dose and inadvertent injection.</b> The amount of local anaesthetic needed for epidural anaesthesia is greater than for a spinal, and the amount is determined by both volume and concentration. [[K7 s. 1785]] If a full epidural dose is accidentally given intrathecally or intravascularly, toxic effects are almost inevitable. [[K7 s. 1785]]</li></ul>
<p>Unwanted effects range from transient back pain to severe permanent neurological deficit and death. [[K7 s. 1786]] The practitioner must know the anatomy, the pharmacology of the drug and its toxic doses, maintain meticulous sterile technique, and respond quickly to any physiological disturbance that arises. [[K7 s. 1786]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-sonuc"><h2>Which perioperative outcomes may change?</h2>
<p class="intro">In some studies, postoperative morbidity was lower with a block used alone or added to general anaesthesia. [[K7 s. 1786–1787]] The evidence from studies suggesting that perioperative mortality may be reduced is weaker. [[K7 s. 1787]]</p>
${kl22aFig('sonuc','From possible mechanism to clinical outcome','The same organ side by side without and with a block; the drawings show the proposed mechanisms schematically. [[K7 s. 1787]]')}
<ul><li><b>Circulation and bleeding.</b> Venous thrombosis, pulmonary embolism, vascular graft occlusion and, in high-risk patients, cardiac complications may be less frequent. [[K7 s. 1787]] Bleeding and transfusion requirements may also be reduced. [[K7 s. 1787]]</li>
<li><b>Respiration.</b> In chronic lung disease, pneumonia and respiratory depression may be reduced after upper abdominal or thoracic surgery. [[K7 s. 1787]] After major abdominal or thoracic surgery, epidural analgesia may markedly reduce the need for mechanical ventilation and the duration of ventilation. [[K7 s. 1787]]</li>
<li><b>Systemic drug load.</b> Neuraxial block may reduce the need for higher systemic anaesthetic and opioid doses. [[K7 s. 1787]] Reduced opioid use may decrease the frequency of atelectasis, hypoventilation and aspiration pneumonia, and may shorten the duration of ileus. [[K7 s. 1787]]</li>
<li><b>Stress response.</b> Suppression of the neuroendocrine response to surgery is also among the mechanisms put forward to explain the better outcomes. [[K7 s. 1787]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl22a-kalp"><h2>Choice in the elderly patient with heart disease and in obstetrics</h2>
<p class="intro">In an elderly patient with severe coronary artery disease or a low ejection fraction, the fact that a spinal was recommended at consultation does not mean the technique will be safer in every situation. [[K7 s. 1787]]</p>
${kl22aFig('kalp','Which load on the myocardium changes?','The arterial pressure trace and the O₂ delivery–consumption balance are schematic and contain no numerical values. [[K7 s. 1787–1788]]')}
<p>The aim is to prevent a fall in myocardial perfusion pressure due to hypotension and an increase in myocardial oxygen consumption due to hypertension or tachycardia. [[K7 s. 1787]] Spinal anaesthesia with very little or no intravenous sedation may reduce the likelihood of postoperative delirium or cognitive impairment. [[K7 s. 1787]] However, many patients need sedation to ensure comfort and cooperation. [[K7 s. 1787]]</p>
<div class="kl22a-kartlar"><div class="card"><h3>Before the block</h3><p>Lack of patient consent, coagulopathy, severe hypovolaemia, raised intracranial pressure and infection at the injection site are the main contraindications. [[K7 s. 1785]]</p></div>
<div class="card"><h3>During the block</h3><p>Hypotension should be anticipated and its severity limited. [[K7 s. 1785]] In a healthy patient who was not initially hypovolaemic, giving 10–20 mL/kg of intravenous fluid before the block did not prevent hypotension. [[K7 s. 1785]] Atropine is used for excessive or symptomatic bradycardia, and a vasopressor for hypotension. [[K7 s. 1785]]</p></div>
<div class="card"><h3>As the block wears off</h3><p>In an elderly patient with diastolic dysfunction, giving a large volume of intravenous fluid can lead to fluid overload, especially after surgery when the sympathetic block wears off. [[K7 s. 1787]]</p></div></div>
<details><summary>How do the findings on fluid administration differ between healthy patients and those with diastolic dysfunction?</summary><p>The first observation concerns whether fluid given before the block prevented hypotension in a patient who was not initially hypovolaemic. [[K7 s. 1785]] The second observation concerns the outcome, after the block wears off, of large volumes in an elderly patient with diastolic dysfunction. [[K7 s. 1787]] In one the measured outcome is hypotension, in the other the danger to watch for is fluid overload. [[K7 s. 1785]] [[K7 s. 1787]]</p></details>
<h3>How should the evidence in hip fracture surgery be interpreted?</h3>
<p>For major procedures such as open reduction and internal fixation of a femoral neck fracture, the findings on the effect of the choice of technique on survival are conflicting. [[K7 s. 1788]] In a 2018 cohort using Canadian data, survival was better in hospitals that gave neuraxial anaesthesia to 20–25% of hip fracture patients. [[K7 s. 1788]] This association may reflect hospital-level differences in care, such as experienced teams taking the patient to surgery quickly. [[K7 s. 1788]]</p>
<p>A 2017 meta-analysis could not show a survival advantage for neuraxial anaesthesia in major trunk or lower limb surgery and found that general anaesthesia may be protective against myocardial infarction. [[K7 s. 1788]] On the other hand, fewer pulmonary complications, intensive care admissions, thromboembolic events and surgical site infections were reported in those who received a neuraxial block, alone or with general anaesthesia. [[K7 s. 1788]]</p>
<details><summary>Which question does the percentage in the cohort answer?</summary><p>The denominator is the number of patients treated for hip fracture at a given hospital. The percentage shows the proportion who received neuraxial anaesthesia. [[K7 s. 1788]] We cannot infer from this observation by what percentage survival would increase in an individual patient, because the groups compared in the study are hospitals. [[K7 s. 1788]]</p></details>
<h3>Which outcome matters in childbirth?</h3>
<p>Epidural analgesia is common in labour and vaginal delivery. [[K7 s. 1788]] Caesarean section is most often performed under spinal or epidural anaesthesia, and with either technique the mother can remain awake and experience the birth. [[K7 s. 1788]]</p>
<p>In large population studies from the United Kingdom and the USA, regional anaesthesia for caesarean section was associated with lower maternal morbidity and mortality than general anaesthesia. [[K7 s. 1788]] The lower frequency of aspiration and failed intubation may explain much of the difference. [[K7 s. 1788]] The wider use of videolaryngoscopes may also reduce adverse outcomes related to a difficult airway during caesarean section under general anaesthesia. [[K7 s. 1788]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-kemik"><h2>How does the bony ring become a canal?</h2>
<p class="intro">While the vertebral bodies and the discs between them bear the weight of the body, the spine allows movement in several planes. [[K7 s. 1789]] The stacked bony rings form a protected pathway for the spinal cord and nerves. [[K7 s. 1789–1792]]</p>
${kl22aFig('kemik','View of a lumbar vertebra from above','The body is in front and the spinous process is behind. [[K7 s. 1792]]')}
<ul><li><b>Cervical region.</b> The atlas, the first of the seven cervical vertebrae, has no body. [[K7 s. 1789–1792]] The atlas has special articulations with the base of the skull and the second vertebra, so the articular surfaces of the second vertebra, the axis, are also atypical. [[K7 s. 1792]]</li>
<li><b>Thorax and lumbar region.</b> Each of the twelve thoracic vertebrae articulates with the corresponding ribs, and there are five lumbar vertebrae in the lumbar region. [[K7 s. 1789–1792]] Intervertebral discs join adjacent vertebral bodies. [[K7 s. 1792]]</li>
<li><b>Joints and nerve exit.</b> Each vertebra has four small synovial facet joints, two articulating with the vertebra above and two with the vertebra below. [[K7 s. 1792]] The superior and inferior notches of adjacent pedicles combine to form the intervertebral foramina, through which the spinal nerves leave the canal on both sides. [[K7 s. 1792]]</li>
<li><b>Sacrum and coccyx.</b> The five sacral vertebrae fuse into a single bone, but the anterior and posterior foramina remain separate at each level. [[K7 s. 1789–1792]] Caudal to the sacrum lie the small, rudimentary coccygeal vertebrae. [[K7 s. 1789]] The S5 laminae and part or all of the S4 laminae normally do not fuse and form the sacral hiatus, the caudal opening of the canal. [[K7 s. 1792–1793]]</li></ul>
${kl22aFig('sakrum','Distinguish the openings on the posterior surface of the sacrum','Follow the posterior foramina at the sides downwards, then find the caudal opening of the canal in the midline. [[K7 s. 1792–1793]]')}
<p>Compare the wide opening in the lumbar vertebra seen from above with the opening at the lowest part of the sacrum seen from behind. [[K7 s. 1792–1793]] In the first you look into the canal through the ring of a single vertebra, in the second you see the lower end of the canal formed by the fused sacral vertebrae. [[K7 s. 1792–1793]]</p>
<p>The spine in lateral view has a double C shape, and the convexity of the cervical and lumbar regions faces forwards. [[K7 s. 1793]] The ligaments provide support and, together with the muscles, maintain this shape. [[K7 s. 1793]]</p>
<p>Related anatomy lessons · <a href="#/dersler/anatomi/03a">Cervical, thoracic and lumbar vertebrae</a> · <a href="#/dersler/anatomi/03b">Sacrum and intervertebral ligaments</a></p></section>

<section class="wrap blk ders-sec" id="kl22a-katman"><h2>Which space is reached from the midline?</h2>
<p class="intro">The midline approach uses the oval opening between the laminae and spinous processes of adjacent vertebrae. [[K7 s. 1793]] What distinguishes an epidural from a spinal procedure is which membrane the needle crosses and which finding is seen at the tip. [[K7 s. 1785]]</p>
${kl22aFig('katman','From the posterior ligaments to the cerebrospinal fluid','Lumbar midline sagittal section; layer thicknesses are not to scale, and the resistance trace is qualitative. [[K7 s. 1785]] [[K7 s. 1793–1794]]')}
<figure class="viz"><div class="viz-head"><h3>Midline sagittal anatomy at L3–L4</h3></div><div data-viz="kl22a_katman_resim"></div><p class="viz-cap" aria-live="polite"></p><figcaption class="viz-foot">The anatomical layers from beneath the skin to the dural sac and the position of the Tuohy needle are schematic. [[K7 s. 1785]] [[K7 s. 1793–1794]]</figcaption></figure>
<p>In the anterior part of the spine, the anterior and posterior longitudinal ligaments join and support the vertebral bodies and discs. [[K7 s. 1793]] The supraspinous ligament, interspinous ligament and ligamentum flavum contribute to the stability of the posterior part. [[K7 s. 1793]] Besides the spinal cord and meninges, the canal also contains fat and the venous plexus. [[K7 s. 1794]]</p>
<ul><li><b>Epidural.</b> A potential space with relatively well-defined boundaries lies between the dura and the ligamentum flavum. [[K7 s. 1794]]</li>
<li><b>Subdural.</b> The arachnoid, immediately inside the thick, dense dura, is generally adherent to it. [[K7 s. 1794]] The subdural space between them is a potential space with poorly defined boundaries. [[K7 s. 1794]]</li>
<li><b>Subarachnoid.</b> The space between the pia, closely adherent to the surface of the spinal cord, and the arachnoid contains cerebrospinal fluid (CSF). [[K7 s. 1794]] Each of these three membranes is a continuation of its cranial counterpart. [[K7 s. 1794]]</li></ul>
<h3>Block at the root level</h3><p>At the onset of the block, the nerve root is thought to be the main site of action. [[K7 s. 1784]] Interruption of efferent autonomic conduction in the spinal roots produces a sympathetic block. [[K7 s. 1784]] The sympathetic block, assessed by temperature sensation, may extend two or more segments above the sensory block assessed by pain and light touch. [[K7 s. 1784]] The sensory block also usually extends several segments higher than the motor block. [[K7 s. 1784]]</p>
<p><a href="#/dersler/klinik/22b">Physiology of the block and patient selection</a> · <a href="#/dersler/anatomi/03c">Meninges, CSF and spinal cord anatomy</a></p></section>

<section class="wrap blk ders-sec" id="kl22a-yas"><h2>Conus or dural sac?</h2>
<p class="intro">In lumbar puncture the lower end of the spinal cord matters, whereas in a caudal procedure the lower end of the dural sac matters. [[K7 s. 1797–1798]] Both of these termination levels change with age. [[K7 s. 1797–1798]]</p>
${kl22aFig('yas','Change the age and compare the two termination levels','Sagittal section through the lumbar vertebrae and sacrum. The conus medullaris is the lower end of the spinal cord; the filum terminale attaches it to the coccyx. [[K7 s. 1798]] The intervals between levels are schematic.')}
<p>Read the figure from top to bottom. [[K7 s. 1797–1798]] The line representing the dural sac extends below the marker for the end of the spinal cord, because the sac also contains the roots going to lower levels. [[K7 s. 1797–1798]] When you select the child, observe that both markers move lower, and decide which one you will take into account in a caudal procedure. [[K7 s. 1797–1798]]</p>
<p>The spinal cord begins at the foramen magnum and in the adult usually extends to the L1 level. [[K7 s. 1797]] At each spinal level the anterior and posterior roots join, and the spinal nerves, from C1 to S5, exit through the intervertebral foramina. [[K7 s. 1797]] The cervical nerves exit above the corresponding vertebra, from T1 onwards the nerves exit below the corresponding vertebra, and there are eight cervical roots for seven cervical vertebrae. [[K7 s. 1797]]</p>
<ul><li><b>Cauda equina.</b> The level at which the cervical and upper thoracic roots leave the spinal cord is close to the level at which they exit the canal. [[K7 s. 1797]] The lower roots, however, extend downwards within the canal to reach their own foramina and form the cauda equina, which looks like a horse's tail. [[K7 s. 1797]]</li>
<li><b>Lumbar puncture.</b> Performing a subarachnoid puncture below L1 in the adult and below L3 in the child generally avoids injury to the spinal cord by the needle. [[K7 s. 1784]] Because the lower roots, which move freely in the fluid within the dural sac, can be pushed aside as the needle approaches, the likelihood of cauda equina injury is low. [[K7 s. 1797]]</li>
<li><b>Caudal procedure.</b> The subarachnoid and subdural spaces, together with the dural sac, usually extend to S2 in the adult and often to S3 in the child. [[K7 s. 1798]] This difference in level matters when avoiding inadvertent dural puncture in caudal anaesthesia. [[K7 s. 1798]]</li>
<li><b>Block near the foramen.</b> The dural sheath surrounding most nerve roots continues for a short distance after the root leaves the canal. [[K7 s. 1798]] Therefore, with a block close to the foramen, the drug may reach the subdural or subarachnoid space. [[K7 s. 1798]]</li></ul>
<p>The filum terminale, extending from the lower end of the spinal cord, is of pial origin, passes through the dura and attaches the conus medullaris to the periosteum of the coccyx. [[K7 s. 1798]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-damar"><h2>The contribution of the anterior and posterior circulation</h2>
<p class="intro">One anterior and two posterior spinal arteries contribute to the blood supply of the spinal cord and roots. [[K7 s. 1799–1800]] In cross-section, the anterior artery supplies the anterior two thirds and the pair of posterior arteries supplies the posterior third. [[K7 s. 1799]]</p>
${kl22aFig('damar','From the origin of the artery to the territory it supplies','On the left an anterior view of the spinal cord, on the right a cross-section (anterior at the bottom). Distinguish the fraction of the cord supplied in cross-section from the extent of the supply along the lower cord. [[K7 s. 1799–1800]]')}
<p>Among the radicular arteries, the artery of Adamkiewicz (arteria radicularis magna), which is generally markedly larger, arises from the aorta. [[K7 s. 1799]] It is typically unilateral, almost always arises from the left, and provides the main blood flow to the anterior part of the lower two thirds of the spinal cord along its length. [[K7 s. 1799]] Injury to this vessel can cause anterior spinal artery syndrome. [[K7 s. 1799]]</p>
<div class="note plain"><b>Atlas note.</b> The book says that the artery of Adamkiewicz almost always arises from the left; in fact, in most cases (about three quarters) it is on the left and in a proportion it is on the right.</div>
<details><summary>How would you show “two thirds” in a drawing?</summary><p>First draw a cross-section and mark the anterior territory supplied by the single anterior spinal artery. [[K7 s. 1799–1800]] Then draw the spinal cord lengthwise and show the anterior part of the lower two thirds, to which the artery of Adamkiewicz mainly contributes. [[K7 s. 1799]] In the first drawing the fraction describes the distribution of the cross-sectional area, in the second it describes the longitudinal location of the supplied part. [[K7 s. 1799]]</p></details></section>

<section class="wrap blk ders-sec" id="kl22a-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>At consultation, an elderly patient with serious heart disease is told that “surgery can be done under spinal anaesthesia”. [[K7 s. 1787]] How would you evaluate this view? Explain the importance of hypotension and fluid load.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>With either technique, the aim is to preserve myocardial perfusion and to avoid hypertension and tachycardia, which increase oxygen consumption. [[K7 s. 1787–1788]]</li>
<li>Spinal block can cause hypotension and bradycardia, and the need for sedation should also be considered when weighing the possible cognitive benefit in the elderly. [[K7 s. 1787]]</li>
<li>In diastolic dysfunction, large volumes can cause fluid overload when the block wears off. [[K7 s. 1787]] Atropine is used for symptomatic or excessive bradycardia, and a vasopressor for hypotension. [[K7 s. 1785]]</li>
<li>Under general anaesthesia, I would assess the depth together with the surgical stimulus, and I would not promise a survival advantage for the neuraxial technique in major surgery. [[K7 s. 1788]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Starting from behind in the midline, list the three dorsal ligaments, stop in the epidural space, then pass through the dura and arachnoid to reach the CSF. [[K7 s. 1785]] [[K7 s. 1793–1794]] State the expected finding at each of the two targets. [[K7 s. 1785]]</div>
<h3>Further questions</h3><ul><li>What difference in care might the hospital-level association in the hip fracture cohort reflect? [[K7 s. 1788]]</li><li>Why do you look at separate termination levels for lumbar puncture and caudal block? [[K7 s. 1797–1798]]</li><li>Into which two spaces can a block near the foramen spread? [[K7 s. 1798]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Neuraxial block can provide surgical anaesthesia or analgesia, and in an elderly patient with heart disease the choice requires weighing the circulatory effects of both techniques. [[K7 s. 1786–1788]]</li>
<li>Loss of resistance after the ligamentum flavum corresponds to the epidural space, and free CSF flow after the dura and arachnoid corresponds to the subarachnoid space. [[K7 s. 1785]]</li>
<li>The typical termination levels in the adult are L1 for the conus and S2 for the sac, and in the child approximately L3 and often S3. [[K7 s. 1797–1798]]</li>
<li>The anterior spinal artery supplies the anterior two thirds of the cross-section, and the artery of Adamkiewicz is the main contributor to the anterior blood supply of the lower spinal cord. [[K7 s. 1799]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/21b">← Anaesthesia outside the operating theatre (NORA): MRI, endoscopy and interventional units</a><a href="#/dersler/klinik/22b">Next: Neuraxial block physiology, indications–contraindications and anticoagulant guidelines →</a></nav></section>`
};
