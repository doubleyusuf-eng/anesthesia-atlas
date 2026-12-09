VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08c-1'] = {
  no: 1, kok: 'Positioning and bleeding in spine surgery', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1136–1138]]',
  onermeler: [
    { t: 'In the prone position, abdominal compression empties the epidural veins.', d: false, n: 'Compression can impede venous return and distend the epidural veins, increasing blood loss. [[K7 s. 1137]]' },
    { t: 'Awake fibreoptic intubation is an option in cervical instability.', d: true, n: 'The other option is intubation after induction with in-line stabilisation of the neck. [[K7 s. 1136]]' },
    { t: 'A foam head pillow always protects the orbit from pressure during long procedures.', d: false, n: 'Foam can, over time, press on the orbit, chin and maxilla. [[K7 s. 1137]]' },
    { t: 'In thoracic spine surgery, injury to an adjacent great vessel can cause sudden, massive bleeding.', d: true, n: 'This possibility exists in thoracic and lumbar procedures. [[K7 s. 1138]]' },
    { t: 'Controlled hypotension reduces the risk of visual loss.', d: false, n: 'This technique, proposed to reduce bleeding, may increase the risk of perioperative visual loss. [[K7 s. 1137]]' }
  ]
};
VERI.sorular['kl08c-2'] = {
  no: 2, kok: 'Clinical features of a pituitary tumour', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1139–1141]]',
  onermeler: [
    { t: 'Compression of the optic chiasm can present as bitemporal hemianopia.', d: true, n: 'Loss of both temporal visual fields is the classic sign of chiasmal compression. [[K7 s. 1141]]' },
    { t: 'In pituitary insufficiency due to compression, TSH secretion is usually the first function to be impaired.', d: false, n: 'Loss usually begins with the gonadotrophins, followed by GH, ACTH and TSH. [[K7 s. 1141]]' },
    { t: 'Dopamine receptor antagonists increase prolactin secretion.', d: true, n: 'These drugs can increase prolactin release. [[K7 s. 1139]]' },
    { t: 'A GH-secreting adenoma in an adult can make tracheal intubation difficult.', d: true, n: 'In acromegaly, the most serious anaesthetic problem is difficult tracheal intubation. [[K7 s. 1141]]' },
    { t: 'Hypoglycaemia is not expected in pituitary apoplexy.', d: false, n: 'Haemorrhage into the pituitary can cause acute panhypopituitarism, circulatory instability and hypoglycaemia. [[K7 s. 1141]]' }
  ]
};
VERI.sorular['kl08c-3'] = {
  no: 3, kok: 'Anaesthesia for transsphenoidal surgery', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1140–1142]]',
  onermeler: [
    { t: 'A slightly head-up supine position eliminates the possibility of venous air embolism.', d: false, n: 'This position can predispose to venous air embolism. [[K7 s. 1140]]' },
    { t: 'Visual evoked potentials can be monitored in large tumours involving the optic nerves.', d: true, n: 'This monitoring is an option in large tumours with optic nerve involvement. [[K7 s. 1141]]' },
    { t: 'A lumbar drain can be used to reduce the likelihood of CSF leak after the dura is closed.', d: true, n: 'The drain also helps to lower intracranial pressure and improve the surgical view. [[K7 s. 1142]]' },
    { t: 'Effective neuromuscular blockade is important while working under the microscope.', d: true, n: 'The aim is to prevent patient movement during microscopic dissection. [[K7 s. 1142]]' },
    { t: 'Diabetes insipidus can also begin during the operation.', d: true, n: 'It is seen more often after surgery and is frequently transient. [[K7 s. 1140]]' }
  ]
};

const KL08C_NAV = [
  ['plan','Surgical plan'], ['pron','Prone position'], ['izlem','Spinal cord monitoring'],
  ['vaka','Pituitary case'], ['hormon','Hormones and adenomas'], ['yol','Surgical route'],
  ['anestezi','Anaesthesia for pituitary surgery'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/klinik/08c'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 8 · Lesson 08c', baslik: 'Spinal surgery and pituitary tumour resection',
  lede: 'When turning a patient for spine surgery, the circulation, eyes and spinal cord must be protected. [[K7 s. 1136–1138]] In pituitary surgery, the visual field loss and hormone pattern suggest which structures the mass is affecting. [[K7 s. 1140–1141]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL08C_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl08c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl08c-plan">
<h2>Surgical approach and airway plan in spine surgery</h2>
<p class="intro">The most common surgical indication is symptomatic compression of the spinal cord or a nerve root due to trauma or degeneration. [[K7 s. 1135]]</p>
<div class="viz"><h3>How does the surgical approach change the anaesthetic plan?</h3><div data-viz="kl08c_plan"></div><p class="viz-cap" aria-live="polite">Ventilation and positioning requirements change with the surgical route. [[K7 s. 1136]]</p></div>
<p>A disc or osteophyte can protrude towards the spinal canal or intervertebral foramen and cause compression. [[K7 s. 1135]] In adults, disc prolapse commonly occurs at the fourth or fifth lumbar level or the fifth or sixth cervical level. [[K7 s. 1135]] Spondylosis with osteophytes is usually seen in older age and affects the lower cervical spine more often than the lumbar region. [[K7 s. 1135–1136]]</p>
<ul>
<li><b>Aim of surgery.</b> A deformity such as scoliosis can be corrected, the spinal cord can be decompressed, or the spine whose integrity has been disrupted by trauma or degeneration can be fused. [[K7 s. 1136]] Other indications are resection of a tumour or vascular malformation and drainage of an abscess or haematoma. [[K7 s. 1136]]</li>
<li><b>Baseline assessment.</b> Record any existing neurological deficits and assess the range of neck movement. [[K7 s. 1136]] In the airway examination, look for anatomical differences and for the extent to which disease, traction, a collar or another device restricts the neck. [[K7 s. 1136]]</li>
<li><b>Unstable cervical spine.</b> Fibreoptic intubation can be performed with the patient awake, or the trachea can be intubated after induction with in-line stabilisation of the head and neck. [[K7 s. 1136]]</li>
<li><b>Surgical route.</b> A transthoracic approach requires one-lung ventilation. [[K7 s. 1136]] When anterior and posterior approaches are combined, the patient must be repositioned in the middle of the operation. [[K7 s. 1136]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl08c-pron">
<h2>Which structures are protected in the prone position?</h2>
<p class="intro">For most spine procedures, induction and tracheal intubation are performed supine, and the patient is then turned prone with the neck kept neutral. [[K7 s. 1136]]</p>
<div class="viz"><h3>Supports and contact points in lateral view</h3><div data-viz="kl08c_pron"></div><p class="viz-cap" aria-live="polite">While the chest is supported, the abdomen should hang free. [[K7 s. 1137]]</p></div>
<p>For an anterior cervical procedure, the supine position makes anaesthetic management easier, but the trachea, oesophagus, recurrent laryngeal nerve, sympathetic chain, carotid artery and jugular vein may be injured. [[K7 s. 1136]] The sitting position is sometimes chosen for cervical procedures and the lateral position for lumbar procedures. [[K7 s. 1136]]</p>
<div class="kl08c-grid">
<div class="card"><h3>Head and eyes</h3><p>The head can be turned to the side without exceeding the patient's usual range of movement, but more often it is supported face down on a pillow or fixed with pins or a clamp. [[K7 s. 1136–1137]] Protect both eyeballs from pressure, because corneal abrasion or retinal ischaemia can develop. [[K7 s. 1137]]</p><p>A special head pillow allows the eyes, nose and ears to be checked at intervals. [[K7 s. 1137]] Even a foam pillow can press on the chin, orbit and maxilla over time. [[K7 s. 1137]] Because it is difficult to turn the head on a pillow, pin fixation may be chosen in long procedures to free the face from pressure. [[K7 s. 1137]]</p></div>
<div class="card"><h3>Chest, abdomen and arms</h3><p>To ease ventilation, the thorax is placed on parallel foam or gel rolls, on another soft support, or on the special supports of the frame. [[K7 s. 1137]] The arms can be comfortably placed at the sides of the trunk, or extended with the elbows flexed, avoiding excessive abduction of the shoulder. [[K7 s. 1137]]</p><p>Contact at the nose, ears, forehead, chin, breasts and genital region can cause pressure injury. [[K7 s. 1137]]</p></div>
</div>
<p>Hypotension can develop when the patient is turned. [[K7 s. 1137]] Especially in obese patients, abdominal compression can impede venous return, distend the epidural veins and increase surgical bleeding. [[K7 s. 1137]] When the abdomen can hang freely over the chest rolls, the rise in venous pressure may be reduced. [[K7 s. 1137]]</p>
<div class="viz"><h3>How does abdominal compression cause epidural venous engorgement?</h3><div data-viz="kl08c_ven"></div><p class="viz-cap" aria-live="polite">When the abdomen is free, the vena cava stays open and the rise in epidural venous pressure is reduced. [[K7 s. 1137]]</p></div>
<h3>Visual loss and the risk at extubation</h3>
<ul><li><b>Mechanism.</b> The causes of perioperative visual loss are ischaemic optic neuropathy, perioperative glaucoma, and hypotension or emboli at the cortical level. [[K7 s. 1137]]</li>
<li><b>Risk factors.</b> Prolonged surgery in the head-down position, large blood loss, relative hypotension, diabetes, obesity and smoking increase the risk. [[K7 s. 1137]] When considering controlled hypotension, which was once recommended to reduce bleeding, bear in mind that it may increase the risk of visual loss. [[K7 s. 1137]]</li>
<li><b>Airway.</b> Facial and airway oedema can develop in a patient who remains head down for a long time. [[K7 s. 1137]] If reintubation is needed, securing the airway can be more difficult than at the start. [[K7 s. 1137]]</li></ul><details><summary>What do you check once the chest support is in place?</summary>
<p>Having the thorax on the support eases ventilation, but if the abdomen also rests on the support, venous return can still be impeded. [[K7 s. 1137]] Continue checking the face too, because a soft pillow that looks suitable at the start of the operation can cause pressure over time. [[K7 s. 1137]]</p></details>
</section>

<section class="wrap blk ders-sec" id="kl08c-izlem">
<h2>Anticipating blood loss and monitoring spinal cord function</h2>
<p class="intro">Excessive distraction during instrumentation can injure the spinal cord, so a method is needed that can detect loss of function while the operation is under way. [[K7 s. 1136–1138]]</p>
<div class="viz"><h3>How is motor function assessed during distraction?</h3><div data-viz="kl08c_izlem"></div><p class="viz-cap" aria-live="polite">A wake-up test or continuous evoked potential monitoring can be used. [[K7 s. 1138]]</p></div>
<p>Fusion and instrumentation at multiple levels can be accompanied by major blood loss, so a red cell salvage device is often used. [[K7 s. 1136]] In thoracic and lumbar procedures, injury to adjacent great vessels can suddenly cause massive bleeding. [[K7 s. 1138]] If significant blood loss is expected or the patient has heart disease, invasive arterial pressure monitoring is considered before the patient is turned or positioned. [[K7 s. 1138]]</p>
<ul><li><b>Wake-up test.</b> Bear in mind that distraction can injure the spinal cord during fixation with a Harrington rod or pedicle screws. [[K7 s. 1136]] With nitrous oxide and opioid anaesthesia or total intravenous anaesthesia, the patient can be woken after distraction to test motor function. [[K7 s. 1138]] Once movement is shown to be preserved, anaesthesia is deepened again. [[K7 s. 1138]]</li>
<li><b>Continuous monitoring.</b> Somatosensory and motor evoked potentials allow monitoring without waking the patient. [[K7 s. 1138]] Deep inhalational anaesthesia and neuromuscular paralysis are avoided, and propofol, opioid or ketamine infusions are used. [[K7 s. 1138]]</li></ul><details><summary>Which two questions should you answer separately before turning the patient?</summary>
<p><b>When should I monitor arterial pressure?</b> The decision depends on the expected blood loss and the patient's known heart disease; if an arterial line is needed, choose the insertion site before turning the patient. [[K7 s. 1138]]</p>
<p><b>When will I assess spinal cord function?</b> With a wake-up test, you look for a motor response after distraction; if you choose continuous evoked potential monitoring, you arrange the anaesthetic technique accordingly from the start. [[K7 s. 1138]]</p></details>
</section>

<section class="wrap blk ders-sec" id="kl08c-vaka">
<h2>Case card · Amenorrhoea, galactorrhoea and visual field loss</h2>
<div class="card"><p>A 41-year-old woman comes to theatre for resection of a 10 mm pituitary tumour. [[K7 s. 1138]] In addition to amenorrhoea and galactorrhoea, she has recently developed reduced visual acuity and bitemporal hemianopia. [[K7 s. 1138]]</p></div>
<div class="viz"><h3>Which finding points to which mechanism?</h3><div data-viz="kl08c_bulgu"></div><p class="viz-cap" aria-live="polite">In this case, features of hormone excess and of compression of an adjacent structure are present together. [[K7 s. 1138–1141]]</p></div>
<p>Tumours in or around the sella account for 10–15% of intracranial neoplasms. [[K7 s. 1140]] Pituitary adenoma is the most common, followed by craniopharyngioma and parasellar meningioma. [[K7 s. 1140]] Primary malignant tumours of the pituitary and metastases are rare. [[K7 s. 1140]]</p>
<p>Functioning tumours that secrete hormones produce symptoms while relatively small, usually when under 10 mm in diameter. [[K7 s. 1140]] The hypersecretion pattern in this woman fits a prolactin-secreting adenoma, the most common type of secretory adenoma. [[K7 s. 1141]] Compression of the optic chiasm explains the loss of the temporal visual field in both eyes. [[K7 s. 1141]]</p>
<p>Other tumours may present later, with signs of raised intracranial pressure such as headache, nausea and vomiting, or with visual disturbance and pituitary insufficiency caused by compression of adjacent structures. [[K7 s. 1140–1141]]</p>
<ul><li><b>Progressive compression.</b> As normal glandular tissue is compressed, secretion of gonadotrophins is usually impaired first, followed by growth hormone, ACTH and finally TSH. [[K7 s. 1141]] Diabetes insipidus can also be seen before surgery. [[K7 s. 1141]]</li>
<li><b>Sudden deterioration.</b> Rarely, haemorrhage into the gland leads to pituitary apoplexy. [[K7 s. 1141]] Signs of a rapidly expanding mass, haemodynamic instability and hypoglycaemia may be seen together with acute panhypopituitarism. [[K7 s. 1141]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08c-hormon">
<h2>From hormone pattern to anaesthetic risk</h2>
<p class="intro">The hormone secreted explains clinical pictures ranging from the metabolic features of ACTH excess to the difficult intubation of growth hormone excess. [[K7 s. 1141]]</p>
<div class="viz"><h3>The clinical face of a secretory adenoma</h3><div data-viz="kl08c_adenom"></div><p class="viz-cap" aria-live="polite">The skeletal effect of growth hormone excess depends on whether the epiphyses are open or closed. [[K7 s. 1141]]</p></div>
<div class="kl08c-grid"><div class="card"><h3>ACTH-secreting adenoma</h3><p>In Cushing's disease, central obesity, moon face, abdominal striae, proximal muscle weakness, hypertension and osteoporosis may be seen. [[K7 s. 1141]] Glucose tolerance is usually impaired, but overt diabetes occurs in under 20%. [[K7 s. 1141]] Hirsutism, acne and amenorrhoea are also common in women. [[K7 s. 1141]]</p></div>
<div class="card"><h3>Growth hormone-secreting adenoma</h3><p>These adenomas are often large. [[K7 s. 1141]] Overgrowth of the whole skeleton while the epiphyses are open before puberty leads to gigantism. [[K7 s. 1141]] In adults, acromegaly develops after the epiphyses have closed; the growth is prominent in the soft tissues and in acral regions such as the hands, feet, nose and mandible. [[K7 s. 1141]]</p><p>Osteoarthritis frequently involves the temporomandibular joint and the spine. [[K7 s. 1141]] Diabetes, myopathy and neuropathy are common, and hypertension, premature coronary artery disease and, in some patients, cardiomyopathy accompany the picture. [[K7 s. 1141]] The most serious anaesthetic problem is difficult tracheal intubation. [[K7 s. 1141]]</p></div></div>
<h3>Matching hormones to targets for the case</h3>
<p>Different cells in the anterior lobe secrete specific hormones. [[K7 s. 1138]] Hypothalamic regulatory peptides reach the adenohypophysis through the portal capillary system. [[K7 s. 1139]] FSH, LH, ACTH, TSH and their releasing hormones are under negative feedback from target-organ products. [[K7 s. 1139]] For example, when circulating thyroid hormone rises, both TSH-releasing factor and TSH are suppressed. [[K7 s. 1139]]</p>
<ul><li><b>ACTH and TSH.</b> Adrenocorticotrophic hormone stimulates glucocorticoid secretion from the adrenal cortex; the ability of the adrenal cortex to produce normal amounts of glucocorticoid depends on pituitary ACTH, whereas mineralocorticoid production does not show the same dependence. [[K7 s. 1139]] Thyroid-stimulating hormone accelerates the synthesis and release of thyroxine and is necessary for normal thyroid function. [[K7 s. 1139]]</li>
<li><b>FSH and LH.</b> Follicle-stimulating hormone and luteinising hormone are necessary for normal testosterone production, spermatogenesis and cyclical ovarian function. [[K7 s. 1138–1139]]</li>
<li><b>GH and prolactin.</b> Growth hormone increases tissue growth, protein synthesis and fatty acid mobilisation. [[K7 s. 1139]] Cellular glucose uptake and utilisation decrease while insulin secretion increases. [[K7 s. 1139]] Prolactin supports breast development in pregnancy, and dopamine receptor antagonists increase prolactin secretion. [[K7 s. 1139]]</li>
<li><b>Posterior lobe.</b> The neurohypophysis includes the posterior lobe, the pituitary stalk and the median eminence. [[K7 s. 1138]] Antidiuretic hormone (ADH, vasopressin) is synthesised in supraoptic neurones and oxytocin in paraventricular neurones. Both hormones travel along axons to the posterior lobe, where they are released. [[K7 s. 1139]]</li>
<li><b>ADH and oxytocin.</b> ADH secretion is regulated primarily by hypothalamic osmoreceptors and, to a lesser extent, by peripheral vascular stretch receptors. [[K7 s. 1139]] ADH regulates extracellular osmolarity and blood volume by altering the water permeability of the collecting ducts. [[K7 s. 1139]] Oxytocin contributes to milk ejection during suckling through the myoepithelial cells of the areola and increases uterine activity at delivery. [[K7 s. 1139]]</li></ul>
<details><summary>Which two hormones do you distinguish when interpreting the galactorrhoea in this case?</summary>
<p>In this case, galactorrhoea accompanying amenorrhoea points to prolactin excess from the most common type of secretory adenoma. [[K7 s. 1138–1141]] During suckling, oxytocin released from the posterior lobe acts on myoepithelial cells in the areola to promote milk ejection. [[K7 s. 1139]]</p></details>
<p><a href="#/dersler/fizyoloji/80">Review the hormone axes · Hypothalamus and pituitary</a></p></section>

<section class="wrap blk ders-sec" id="kl08c-yol">
<h2>By which route is the sella reached?</h2>
<p class="intro">The pituitary is attached to the brain by a stalk and lies in a depression of the sphenoid bone called the sella turcica. [[K7 s. 1139]]</p>
<div class="viz"><h3>From the roof of the sphenoid sinus to the sella</h3><div data-viz="kl08c_sella"></div><p class="viz-cap" aria-live="polite">The sinus roof and the floor of the sella form the last bony boundary of the surgical route. [[K7 s. 1140]]</p></div>
<ul><li><b>Anterior, posterior and inferior boundaries.</b> Bone surrounds the gland in these three directions. [[K7 s. 1139]]</li>
<li><b>Lateral relations.</b> The cavernous sinus explains the close relationship with the cavernous part of the carotid artery and with cranial nerves III, IV, V1 and VI. [[K7 s. 1139–1140]]</li>
<li><b>Superior boundary.</b> The diaphragma sellae, a thick fold of dura, forms the roof of the sella and usually encircles the stalk tightly. [[K7 s. 1140]] The optic nerves and chiasm lie very close to the stalk, and the hypothalamus lies immediately above the stalk and is continuous with it. [[K7 s. 1140]]</li></ul>
<div class="viz"><h3>Surgical route by size and extension of the mass</h3><div data-viz="kl08c_yol"></div><p class="viz-cap" aria-live="polite">In describing the approach, the book considers the tumour diameter and the suprasellar extension together. [[K7 s. 1140]]</p></div>
<p>In the book's description, tumours under 10 mm in diameter are usually approached by the transsphenoidal route. [[K7 s. 1140]] Bifrontal craniotomy is described for larger tumours and those with marked suprasellar extension. [[K7 s. 1140]] In the case card, the diameter is given as exactly 10 mm, and the degree of suprasellar extension is not stated. [[K7 s. 1138]]</p>
<p>The book reports that with antibiotic prophylaxis, morbidity and mortality are markedly lower with the transsphenoidal approach. [[K7 s. 1140]] In the microscopic procedure described, the gingival mucosa under the upper lip is incised, the nasal cavity is entered and the surgeon proceeds along the nasal septum. [[K7 s. 1140]] The surgeon passes through the roof of the sphenoid sinus to reach the floor of the sella. [[K7 s. 1140]]</p>
<p class="atlas-not"><strong>Atlas note:</strong> The book describes the sublabial microscopic procedure and craniotomy for tumours over 10 mm. Today, most macroadenomas are also removed by the endoscopic endonasal transsphenoidal route; craniotomy is reserved for selected cases with wide suprasellar or lateral extension.</p></section>

<section class="wrap blk ders-sec" id="kl08c-anestezi">
<h2>Anaesthetic plan for transsphenoidal resection</h2>
<p class="intro">The anaesthetic principles that apply to craniotomy are used here too, but signs of raised intracranial pressure are uncommon in these patients. [[K7 s. 1142]]</p>
<div class="viz"><h3>From induction to recovery</h3><div data-viz="kl08c_surec"></div><p class="viz-cap" aria-live="polite">The operative plan covers prophylaxis for infection and hormone deficiency, preparation for bleeding, and postoperative disturbance of water balance. [[K7 s. 1140–1142]]</p></div>
<div class="viz"><h3>Theatre set-up for transsphenoidal resection</h3><div data-viz="kl08c_surec_res"></div><p class="viz-cap" aria-live="polite">Head-up tilt, precordial Doppler, large-bore venous access, lumbar drain and microscope are planned together. [[K7 s. 1140–1142]]</p></div>
<div class="kl08c-grid">
<div class="card"><h3>Before induction</h3><p>Most centres give prophylactic glucocorticoids. [[K7 s. 1140]] The book states that intravenous antibiotic prophylaxis and 100 mg of hydrocortisone are generally given before induction. [[K7 s. 1142]] Monitoring is planned similarly to craniotomy, and large-bore venous access is preferred for possible massive bleeding. [[K7 s. 1141]]</p></div>
<div class="card"><h3>Dissection under the microscope</h3><p>Effective neuromuscular blockade prevents the patient moving while the surgeon works with the microscope. [[K7 s. 1142]] Many clinicians do not use nitrous oxide, to avoid problems related to postoperative pneumocephalus. [[K7 s. 1142]] A lumbar drain is often placed to lower intracranial pressure, improve surgical exposure and reduce the likelihood of cerebrospinal fluid (CSF) leak when the dura is closed. [[K7 s. 1142]]</p></div>
<div class="card"><h3>Bleeding and nerve injury</h3><p>A solution containing adrenaline (epinephrine) must be injected to reduce mucosal bleeding. [[K7 s. 1140]] Throughout the procedure, blood and tissue debris from the surgical field can collect in both the pharynx and the stomach. [[K7 s. 1140]] Inadvertent entry into the cavernous sinus or internal carotid artery can cause serious bleeding, and cranial nerves can also be damaged. [[K7 s. 1140]] Visual evoked potentials can be monitored in large tumours involving the optic nerves. [[K7 s. 1141]]</p></div>
<div class="card"><h3>Position and endocrine monitoring</h3><p>The supine, slightly head-up position can predispose to venous air embolism. [[K7 s. 1140]] Precordial Doppler can be used to detect embolism. [[K7 s. 1141]] Loss of pituitary function is among the possible consequences of the procedure. [[K7 s. 1140]] Diabetes insipidus can develop in up to 40% of patients after surgery, but it is mostly transient and, less often, begins during the operation. [[K7 s. 1140]]</p></div></div>
<p><a href="#/dersler/klinik/08a">Review the principles of craniotomy · Intracranial hypertension and mass surgery</a></p><details><summary>Which monitoring tool for which complication?</summary>
<p>The finding that may call for visual evoked potential monitoring is tumour involvement of the optic nerves. [[K7 s. 1141]] The question answered by precordial Doppler is whether air has entered the venous circulation. [[K7 s. 1141]] Large-bore venous access is also planned for possible major vessel bleeding. [[K7 s. 1140–1141]]</p></details>
</section>

<section class="wrap blk ders-sec" id="kl08c-p1"><h2>Part I · Multiple true/false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl08c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 41-year-old patient's 10 mm pituitary mass is accompanied by amenorrhoea, galactorrhoea and bitemporal hemianopia. [[K7 s. 1138]] How do you put the findings together? If transsphenoidal resection is planned, what preparations do you make?</p></div>
<details><summary>Answer outline</summary><ol>
<li>Hormone excess suggests a prolactin-secreting adenoma, and the visual field loss suggests optic chiasmal compression. [[K7 s. 1141]]</li>
<li>In assessing the approach, I ask about suprasellar extension as well as diameter. [[K7 s. 1140]] Before induction I plan intravenous antibiotic and glucocorticoid cover; the hydrocortisone dose stated in the book is 100 mg. [[K7 s. 1142]]</li>
<li>For cavernous sinus or carotid bleeding I secure large-bore venous access. [[K7 s. 1140–1141]] In the slightly head-up position I bear in mind the possibility of air embolism and consider using precordial Doppler. [[K7 s. 1140–1141]]</li>
<li>For microscopic surgery I provide neuromuscular blockade for immobility. [[K7 s. 1142]] On recovery I watch for pituitary insufficiency and for diabetes insipidus, which is usually transient. [[K7 s. 1140]]</li></ol></details>
<details><summary>Draw/Explain</summary><p>On a section through the sella, show the sphenoid sinus below, the cavernous sinuses at the sides, and the close relationship between the stalk and optic chiasm above. [[K7 s. 1139–1140]] On this drawing, explain the surgical route, the likely source of bleeding and the patient's visual field loss.</p></details>
<details><summary>Follow-up questions</summary><ul><li>Which circulatory and metabolic findings suggest pituitary apoplexy?</li><li>How does a GH-secreting adenoma change your airway assessment?</li><li>In terms of neuromuscular blockade, how does this plan differ from motor evoked potential monitoring in spinal instrumentation?</li></ul></details></section>
<section class="wrap blk ders-sec" id="kl08c-ozet"><h2>Summary</h2><ul>
<li>In the prone patient, keep the neck neutral, support the chest and leave the abdomen free, and check the pressure points on the face regularly. [[K7 s. 1136–1137]]</li>
<li>Spinal cord monitoring changes the choice of anaesthetic; continuous evoked potential monitoring requires avoiding neuromuscular paralysis. [[K7 s. 1138]]</li>
<li>In a pituitary mass, hormone excess, insufficiency of the intact gland and compression of adjacent structures give different clinical clues. [[K7 s. 1140–1141]]</li>
<li>In transsphenoidal resection, include the possibility of vessel injury, venous air embolism, hormone deficiency and diabetes insipidus in the operative plan. [[K7 s. 1140–1141]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/08b">← Head injury, intracranial aneurysm, AVM and acute ischaemic stroke</a><a href="#/dersler/klinik/09a">Next: Cerebrovascular disease and epilepsy →</a></nav></section>`
};
