VERI.sorular = VERI.sorular || {};
VERI.sorular['kl10b-1'] = {
  no: 1, kok: 'Presynaptic disease and acute paralysis', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1189–1194]]',
  onermeler: [
    { t: 'In LEMS, repeated muscular effort makes weakness more marked.', d: false, n: 'Repeated effort may increase strength in LEMS. [[K7 s. 1189]]' },
    { t: 'In botulism, flaccid paralysis may progress downwards from the face.', d: true, n: 'Acute facial and bulbar weakness is followed by symmetrical, descending paralysis. [[K7 s. 1192]]' },
    { t: 'A positive wound culture is essential for the diagnosis of tetanus.', d: false, n: 'The diagnosis is clinical, and wound culture is positive in only about 30–50% of cases. [[K7 s. 1192]]' },
    { t: 'Marked blood pressure fluctuations may occur in Guillain–Barré syndrome.', d: true, n: 'Autonomic involvement may cause fluctuations in pulse and blood pressure. [[K7 s. 1194]]' },
    { t: 'If a blocker is needed for intubation in acute flaccid paralysis, the usual dose is recommended.', d: false, n: 'A blocker may not be needed; if used, the dose is kept lower than usual and its effect is monitored. [[K7 s. 1193]]' },
  ],
};
VERI.sorular['kl10b-2'] = {
  no: 2, kok: 'Organ involvement and anaesthesia in the dystrophies', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1195–1200]]',
  onermeler: [
    { t: 'In Becker dystrophy, cardiomyopathy may develop before severe skeletal muscle weakness.', d: true, n: 'Clinical signs of cardiac involvement may appear before muscle weakness becomes severe. [[K7 s. 1196]]' },
    { t: 'In Duchenne, enlargement of the calves can be explained by fat infiltration.', d: true, n: 'Fatty infiltration of the calf muscles causes pseudohypertrophy. [[K7 s. 1195]]' },
    { t: 'In myotonic dystrophy, nondepolarising block reliably abolishes myotonic contraction.', d: false, n: 'Contraction may persist even when the response to the blocker is normal. [[K7 s. 1199]]' },
    { t: 'In Duchenne, rhabdomyolysis has been reported with an inhalational anaesthetic even without suxamethonium.', d: true, n: 'In Duchenne, rhabdomyolysis and hyperkalaemia associated with inhalational anaesthetics have been reported in cases not given suxamethonium. [[K7 s. 1198]]' },
    { t: 'In myotonic dystrophy, distal muscle weakness may be prominent.', d: true, n: 'Atrophy and weakness preferentially affect the cranial muscles and the distal limb muscles. [[K7 s. 1196]]' },
  ],
};
VERI.sorular['kl10b-3'] = {
  no: 3, kok: 'Muscle stiffness, attacks and biopsy', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1200–1204]]',
  onermeler: [
    { t: 'In paramyotonia congenita, stiffness triggered by cold eases with movement.', d: false, n: 'Stiffness worsens with movement. [[K7 s. 1200]]' },
    { t: 'Potassium above 7 mEq/L between attacks suggests secondary hyperkalaemic paralysis.', d: true, n: 'This value outside an attack calls for a search for a secondary cause. [[K7 s. 1202]]' },
    { t: 'In hypokalaemic paralysis, perioperative hyperventilation is avoided.', d: true, n: 'Alkalosis can lower plasma potassium. [[K7 s. 1202]]' },
    { t: 'In a myopathy of uncertain diagnosis, a family history of uneventful anaesthesia makes suxamethonium a safe option.', d: false, n: 'A family history is not enough to predict the later response. [[K7 s. 1204]] Suxamethonium is avoided because of the risk of an unpredictable response to neuromuscular blockade and severe hyperkalaemia. [[K7 s. 1204]]' },
    { t: 'In quadriceps biopsy, a separate block may be needed for the anterolateral skin.', d: true, n: 'An additional injection around the lateral femoral cutaneous nerve may be needed to supplement the femoral block. [[K7 s. 1204]]' },
  ],
};

SAYFALAR['dersler/klinik/10b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 10 · Lesson 10b',
  baslik: 'Paraneoplastic neuromuscular syndromes, muscular dystrophies, myotonias and periodic paralysis',
  lede: 'With repeated movement, does the muscle become stronger or stiffer? How does the patient\'s pattern of weakness change your plan for intubation, choice of drugs and postoperative ventilation?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="kl10b-para">Paraneoplastic syndromes</button>
<button type="button" data-scroll="kl10b-enf">Infectious conditions</button>
<button type="button" data-scroll="kl10b-noron">Guillain–Barré and ALS</button>
<button type="button" data-scroll="kl10b-distrofi">Muscular dystrophies</button>
<button type="button" data-scroll="kl10b-anestezi">Anaesthesia in dystrophy</button>
<button type="button" data-scroll="kl10b-miyotoni">Congenital myotonias</button>
<button type="button" data-scroll="kl10b-paralizi">Periodic paralysis</button>
<button type="button" data-scroll="kl10b-vaka">Muscle biopsy</button>
<button type="button" data-scroll="kl10b-p1">Part I</button>
<button type="button" data-scroll="kl10b-p2">Part II</button>
<button type="button" data-scroll="kl10b-ozet">Summary</button>
</nav>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-para">
<h2>Which structure is affected?</h2>
<p class="intro">A paraneoplastic syndrome develops when the cancer-related immune response impairs the function of a tissue distant from the primary tumour and its metastases. [[K7 s. 1188]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>LEMS</b> · Antibody against the presynaptic Ca²⁺ channel → Reduced acetylcholine release → Proximal weakness. [[K7 s. 1189]] In LEMS, strength may improve with repeated movement. A dry mouth suggests autonomic involvement. [[K7 s. 1189]]</li>
<li><b>Limbic encephalitis</b> · Central nervous system → Behavioural change and seizures → Investigate for underlying cancer. [[K7 s. 1189]] Small cell lung cancer may still be undiagnosed when neurological symptoms appear. [[K7 s. 1189]]</li>
<li><b>Neuromyotonia</b> · Peripheral nerve → Continuous muscle fibre activity → Myokymia and painful cramps. [[K7 s. 1190]] Continuous rippling of the muscle is a visible sign of peripheral nerve hyperexcitability. [[K7 s. 1190]]</li>
<li><b>Stiff person</b> · Axial rigidity → Paraspinal involvement → Difficulty walking and falls. [[K7 s. 1190]] In advanced disease, spinal deformity illustrates the functional consequences of axial muscle stiffness. [[K7 s. 1190]]</li>
<li><b>Polymyositis</b> · Inflammatory myopathy → Oropharyngeal weakness → Dysphagia and aspiration. [[K7 s. 1190]] Patients presenting with recurrent pneumonia may have both thoracic muscle weakness and impaired swallowing. [[K7 s. 1190]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>How much acetylcholine does the nerve terminal release in LEMS?</h3></div>
<div data-viz="kl10b_para"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1189]]</p></div>
<p>Myasthenia gravis, an autoimmune disease associated with thymic hyperplasia and thymoma, can also be considered in this group. [[K7 s. 1188]] The book discusses LEMS, limbic encephalitis, neuromyotonia, stiff person syndrome, myotonic dystrophy and polymyositis in this context. [[K7 s. 1188–1189]]</p>
<h3>Lambert–Eaton myasthenic syndrome (LEMS)</h3>
<p>LEMS is most often associated with small cell lung cancer, but it can also occur with other malignancies or as an autoimmune disease without an underlying cancer. [[K7 s. 1189]] The small cell tumour carries the same voltage-gated calcium channels as those at the motor nerve terminal and triggers the autoimmune response in the paraneoplastic case. [[K7 s. 1189]] Because of antibodies directed against these channels, the number of acetylcholine quanta released from the presynaptic terminal onto the motor end plate is markedly reduced. [[K7 s. 1189]]</p>
<p>Weakness typically starts in the proximal muscles of the legs and may spread to the arms, bulbar muscles and respiratory muscles. [[K7 s. 1189]] Dry mouth and, in men, erectile dysfunction are clues to accompanying autonomic involvement. [[K7 s. 1189]]</p>
<p>When the patient repeats the same movement, muscle strength increases in LEMS, whereas the improvement obtained with anticholinesterases is more limited than in myasthenia gravis. [[K7 s. 1189]] Guanidine hydrochloride and 3,4-diaminopyridine, which increase presynaptic acetylcholine release, often give marked benefit. [[K7 s. 1189]] Corticosteroids, other immunosuppressants or plasmapheresis may also be helpful. [[K7 s. 1189]]</p>
<h3>Which findings distinguish the other syndromes?</h3>
<ul class="kl10b-bulgular">
<li><b>Limbic encephalitis.</b> The degenerative process may involve the brain, brainstem, cerebellum and spinal cord. [[K7 s. 1189]] Personality change, hallucinations, seizures and variable degrees of dementia may be accompanied by autonomic dysfunction and asymmetrical sensory loss in the limbs. [[K7 s. 1189]] About 60% of cases are paraneoplastic, and the association with small cell lung cancer is strong. [[K7 s. 1189]] The neurological picture often begins before the cancer is diagnosed. [[K7 s. 1189]] Treatment includes immunosuppressive drugs and treatment of any underlying tumour. [[K7 s. 1189]]</li>
<li><b>Neuromyotonia.</b> Hyperexcitability of the peripheral nerve is frequently associated with cancer, but it may be hereditary or occur with diabetic, drug-induced, toxin-induced or other acquired neuropathies. [[K7 s. 1190]] Muscle movement that appears to ripple continuously under the skin is myokymia. [[K7 s. 1190]] Stiffness, difficulty relaxing the muscle, painful cramps, excessive sweating and muscle hypertrophy may be seen. [[K7 s. 1190]] Immunoglobulin, plasma exchange and anticonvulsants are treatment options. [[K7 s. 1190]]</li>
<li><b>Stiff person syndrome.</b> In this rare condition, which the book typically associates with cancer, progressive stiffness may spread from the axial muscles to the proximal limbs. [[K7 s. 1190]] Advanced paraspinal rigidity may lead to marked spinal deformity, difficulty walking and frequent falls. [[K7 s. 1190]] Treatment of the cancer, if present, may be accompanied by immunoglobulin and benzodiazepines. [[K7 s. 1190]]</li>
<li><b>Polymyositis.</b> Inflammation of skeletal muscle causes weakness, especially of the proximal limbs, and rapid fatigue. [[K7 s. 1190]] Weakness of the thoracic muscles and dysphagia due to oropharyngeal involvement predispose to aspiration and recurrent pneumonia. [[K7 s. 1190]] Conduction disturbance may cause arrhythmia. [[K7 s. 1190]] In addition to treating any underlying tumour, options include plasma exchange, immunoglobulin, corticosteroids, methotrexate, ciclosporin and tumour necrosis factor alpha inhibitors. [[K7 s. 1190]]</li>
</ul>
<h3>During intubation and surgery</h3>
<p>In LEMS and other paraneoplastic neuromuscular syndromes, sensitivity to both depolarising and non-depolarising neuromuscular blockers is very high. [[K7 s. 1191]] Volatile anaesthesia alone often provides adequate relaxation for intubation and most surgical procedures. [[K7 s. 1191]] If a blocker is needed, it is given in small increments and the neuromuscular response is monitored closely. [[K7 s. 1191]] Because of marked debility, benzodiazepines, opioids and other sedatives are given only with great care, or not at all. [[K7 s. 1191]]</p>
<p><a href="#/dersler/farmakoloji/12a">Neuromuscular junction and block monitoring →</a></p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-enf">
<h2>Flaccid paralysis, or spasm triggered by stimulation?</h2>
<p class="intro">Weakness threatens the airway and ventilation in acute flaccid paralysis and botulism. In tetanus, prolonged pharyngeal or thoracic spasm poses the same threat. [[K7 s. 1191–1193]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>Viral prodrome</b> · Fever and systemic symptoms → Lower motor neurone involvement → Severe flaccid weakness. [[K7 s. 1191]] Aseptic meningitis may accompany severe paralysis following a febrile prodrome. [[K7 s. 1191]]</li>
<li><b>Lockjaw</b> · Persistent motor discharge → Stimulus-induced spasm → Contraction of pharyngeal and thoracic muscles. [[K7 s. 1192]] Failure of the pharyngeal or thoracic muscles to relax explains the threat to breathing. [[K7 s. 1192]]</li>
<li><b>Ptosis and facial weakness</b> · Facial and bulbar muscles → Symmetrical descending paralysis → Airway and respiratory support. [[K7 s. 1192]] Acute weakness of the facial and ocular muscles followed by descending paralysis suggests botulism. [[K7 s. 1192]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Where does botulinum toxin block neuromuscular transmission?</h3></div>
<div data-viz="kl10b_enf"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1192]]</p></div>
<h3>Acute flaccid paralysis</h3>
<p>Viral infection involves the lower motor neurones in the brainstem and spinal cord. [[K7 s. 1191]] Poliomyelitis used to be the most common example, but syndromes due to West Nile virus and various enteroviruses are now more prominent. [[K7 s. 1191]] Nausea, vomiting, malaise, headache, abdominal cramps and diarrhoea may be seen at the onset. [[K7 s. 1191]] Fever, rash and lymphadenopathy may be followed by severe weakness and aseptic meningitis, which can spread to the whole neuraxis. [[K7 s. 1191]]</p>
<p>Cerebrospinal fluid analysis, virus isolation from oropharyngeal and stool samples, and rising serum antibody titres support the clinical suspicion and confirm the diagnosis. [[K7 s. 1191]]</p>
<h3>Tetanus</h3>
<p>Painful, intermittent spasm and stiffness of the masseter and neck muscles present as lockjaw. [[K7 s. 1191]] Contraction of the facial muscles produces a grinning expression (risus sardonicus), and spastic hyperextension of the neck and back produces opisthotonus. [[K7 s. 1191]] The disease is rare in countries where vaccination is widespread, but it may be seen in people who inject substances subcutaneously. [[K7 s. 1191]]</p>
<p>The book reports about 250,000 deaths a year worldwide from tetanus, which is a major health problem in developing countries. [[K7 s. 1191]]</p>
<p>The anaerobe Clostridium tetani, found in soil and animal faeces, enters through a wound, and clinical signs usually appear 7–21 days after the injury. [[K7 s. 1192]] The bacterium's exotoxin tetanospasmin is transported retrogradely within the motor axon to reach the spinal cord. [[K7 s. 1192]] Continuous motor neurone discharge causes generalised stiffness, and emotion, sound or touch may trigger intermittent spasms. [[K7 s. 1192]]</p>
<aside class="note"><b>Atlas note.</b> The book describes C. tetani as Gram-negative. [[K7 s. 1192]] In fact, the organism is a Gram-positive anaerobic bacillus.</aside>
<ul class="kl10b-bulgular">
<li><b>Diagnosis.</b> The clinical picture is decisive, and wound culture is positive in about 30–50% of cases. [[K7 s. 1192]]</li>
<li><b>Autonomic involvement.</b> Autonomic dysfunction is common, and urinary catecholamines are often very high. [[K7 s. 1192]] Reduced inhibition of preganglionic sympathetic neurones may explain the hyperadrenergic state. [[K7 s. 1192]] Extreme hypertension, tachycardia and hyperpyrexia may develop. [[K7 s. 1192]]</li>
<li><b>Complications.</b> Severe contraction can cause muscle or tendon rupture, fractures and rhabdomyolysis. [[K7 s. 1192]] Pneumonia, urinary retention and renal failure may also be seen. [[K7 s. 1192]] Sustained spasm of the pharyngeal or thoracic muscles may cause acute airway obstruction and respiratory failure in severe cases. [[K7 s. 1192]]</li>
</ul>
<h3>Botulism</h3>
<p>The toxin of the anaerobic Gram-positive Clostridium botulinum blocks presynaptic acetylcholine release. [[K7 s. 1192]] The disease, which is rare but can be fatal, begins with acute, symmetrical facial weakness, ophthalmoplegia, ptosis and bulbar weakness. [[K7 s. 1192]] Symmetrical flaccid paralysis then progresses downwards and can rapidly lead to airway obstruction or respiratory failure. [[K7 s. 1192]]</p>
<p>Motor neurone involvement dominates the clinical picture, but sensory neurones and cholinergic autonomic neurones may also be affected. [[K7 s. 1192]] Mydriasis, blurred vision, inability to sweat and orthostatic hypotension are signs of autonomic involvement. [[K7 s. 1192]] The book reports about 200 cases a year in the USA. [[K7 s. 1192]]</p>
<p>With antitoxin and appropriate support, mortality is below 5%, but airway support and mechanical ventilation may be needed for months. [[K7 s. 1192–1193]] Without treatment, mortality is 40–50%. [[K7 s. 1193]]</p>
<p>In adults, the history usually includes eating improperly stored foods containing toxin or spores, especially home-canned foods. [[K7 s. 1193]] A colonised wound after subcutaneous injection of substances may also be the source. [[K7 s. 1193]] Prolonged antibiotic use may alter the intestinal flora and predispose to colonisation in both infants and adults. [[K7 s. 1193]] Because it may contain spores, honey should not be given to infants. [[K7 s. 1193]] Very rare cases have also been reported after cosmetic botulinum toxin injections. [[K7 s. 1193]]</p>
<p>K7 also discusses deliberate exposure to botulinum toxin as a public health risk. [[K7 s. 1193]]</p>
<h3>The problem facing the anaesthetist</h3>
<p>Involvement of the bulbar and respiratory muscles creates a risk of acute aspiration and respiratory failure. [[K7 s. 1193]] Supportive treatment is mostly given in the intensive care unit, and the anaesthetist may be called for urgent intubation, mechanical ventilation or, in tetanus, muscle relaxant therapy. [[K7 s. 1193]] In clinically evident disease, the need for the operating theatre is rare and is usually limited to emergency or urgent procedures. [[K7 s. 1193]] In acute flaccid paralysis or botulism, a relaxant may not be needed for intubation and surgery. [[K7 s. 1193]]</p>
<p>If needed, a lower-than-usual dose is given and the block is monitored closely. [[K7 s. 1193]] After surgery, close observation for airway problems and respiratory failure is required, and great care is needed when giving analgesics, including opioids, and sedatives. [[K7 s. 1193]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-noron">
<h2>How does the course of weakness change the assessment?</h2>
<p class="intro">In Guillain–Barré syndrome, symmetrical paralysis begins suddenly and ascends, whereas in amyotrophic lateral sclerosis (ALS) weakness is painless and progressive. [[K7 s. 1194]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>Sudden and ascending</b> · Peripheral nerves and roots → Symmetrical ascending paralysis → Ventilation and autonomic monitoring. [[K7 s. 1194]] Marked fluctuations in blood pressure and pulse indicate autonomic involvement accompanying acute loss of motor function. [[K7 s. 1194]]</li>
<li><b>Progressive and painless</b> · Motor cortex and spinal cord → Motor neurone degeneration → Airway and ventilation. [[K7 s. 1194]] Patients with ALS and progressive painless weakness often first need the anaesthetic team when they require respiratory support. [[K7 s. 1194]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>In which direction does weakness spread?</h3></div>
<div data-viz="kl10b_noron"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1192]] [[K7 s. 1194]]</p></div>
<h3>Guillain–Barré syndrome</h3>
<p>In this autoimmune process involving the peripheral nerves and nerve roots, limb numbness, pain and paraesthesia accompany motor loss. [[K7 s. 1194]] Marked fluctuations in heart rate and blood pressure suggest dysautonomia. [[K7 s. 1194]] It is among the common neuromuscular emergencies, with an annual incidence in the USA of 1–2 per 100,000 people and more than 6000 hospital admissions a year. [[K7 s. 1194]]</p>
<p>An altered immune response to infection is thought to be the trigger. [[K7 s. 1194]] Symptoms often begin 10–14 days after an acute upper respiratory tract infection or diarrhoea. [[K7 s. 1194]] Associated agents include cytomegalovirus, Epstein–Barr, Zika and varicella-zoster viruses, Mycoplasma pneumoniae and Campylobacter jejuni. [[K7 s. 1194]] An association with COVID-19 has also been reported. [[K7 s. 1194]]</p>
<p>In 30% of cases the disease progresses rapidly to quadriplegia, and up to 40% require intubation and mechanical ventilation. [[K7 s. 1194]] The acute case is usually encountered in the emergency department or intensive care unit when airway and ventilatory support are needed, and is rarely seen in the operating theatre. [[K7 s. 1194]]</p>
<h3>Amyotrophic lateral sclerosis</h3>
<p>In ALS, also known as Lou Gehrig disease, motor neurone degeneration develops in the motor cortex and spinal cord. [[K7 s. 1194]] In the USA, 1–2 new cases per 100,000 people are seen each year. [[K7 s. 1194]] The situation most often encountered by the anaesthetist is the need for airway management and mechanical ventilation in the emergency department or intensive care unit. [[K7 s. 1194]]</p>
<p>In both diseases, if a blocker has to be used during surgery, the neuromuscular response is monitored closely. [[K7 s. 1194]] Perioperative anxiolytics and opioids are given carefully and their effects monitored, with particular caution in acute Guillain–Barré syndrome. [[K7 s. 1194]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-distrofi">
<h2>From the distribution of weakness to organ involvement</h2>
<p class="intro">In hereditary muscular dystrophies, necrosis and regeneration of muscle fibres lead over time to degeneration and progressive weakness. [[K7 s. 1195]] General debility makes clearance of secretions and walking after surgery difficult, and the risk of respiratory failure and pulmonary aspiration increases. [[K7 s. 1195]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>Proximal in a child</b> · Gait disturbance → Calf pseudohypertrophy → Assess cough and cardiac function. [[K7 s. 1195–1196]] Calf enlargement due to fatty infiltration may accompany progressive, symmetrical proximal weakness. [[K7 s. 1195]]</li>
<li><b>Proximal in an adolescent</b> · Distribution similar to Duchenne → Slower progression → Possible early cardiomyopathy. [[K7 s. 1196]] In Becker muscular dystrophy, cardiomyopathy may develop before severe skeletal muscle involvement. [[K7 s. 1196]]</li>
<li><b>Cranial and distal</b> · Myotonic dystrophy → Multisystem involvement → Assess cardiac conduction. [[K7 s. 1196–1197]] When delayed relaxation accompanies distal wasting, consider a conduction defect, which may precede other manifestations. [[K7 s. 1196–1197]]</li>
<li><b>Face and shoulder</b> · Facioscapulohumeral type → Respiratory muscles usually spared → Cardiac involvement rare. [[K7 s. 1197]] A distinctive feature of this pattern is the usual sparing of respiratory muscles despite weakness of the face and shoulder girdle. [[K7 s. 1197]]</li>
<li><b>Shoulder or hip</b> · Limb-girdle dystrophy → Possible hypoventilation → Ask about respiratory infections. [[K7 s. 1197–1198]] Recurrent respiratory infections may be part of the disease when the shoulder or pelvic girdle is affected. [[K7 s. 1198]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Why does the calf look enlarged in Duchenne muscular dystrophy?</h3></div>
<div data-viz="kl10b_distrofi"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1195]]</p></div>
<h3>Duchenne muscular dystrophy</h3>
<p>Duchenne, the most common and most severe muscular dystrophy, shows X-linked recessive inheritance and affects males almost exclusively. [[K7 s. 1195]] About 1–3 cases occur per 10,000 live male births, and symptoms usually begin between the ages of 3 and 5 years. [[K7 s. 1195]] In these patients the dystrophin protein in the sarcolemma of the muscle fibre is abnormal. [[K7 s. 1195]]</p>
<ul class="kl10b-bulgular">
<li><b>First signs.</b> Symmetrical proximal weakness disturbs gait. [[K7 s. 1195]] The enlarged appearance of the muscle, especially in the calf, is due to pseudohypertrophy from fat infiltration. [[K7 s. 1195]] Intellectual impairment is common but usually not progressive. [[K7 s. 1195]]</li>
<li><b>Course.</b> Weakness and contractures lead over time to kyphoscoliosis, and many patients use a wheelchair by the age of 12 years. [[K7 s. 1195]] Glucocorticoids may delay progression by up to 2–3 years in some patients. [[K7 s. 1195]]</li>
<li><b>Laboratory.</b> Plasma creatine kinase (CK) reaches 10–100 times normal even at an early stage, and this rise may reflect increased permeability of the muscle cell membrane. [[K7 s. 1195]] Plasma myoglobin may also be raised, and in the book the diagnosis is confirmed by muscle biopsy. [[K7 s. 1195]] In female carriers, high CK and variable degrees of muscle weakness are common, and cardiac involvement is rare. [[K7 s. 1195]]</li>
<li><b>Lung.</b> Loss of respiratory muscle strength makes the cough ineffective, secretions accumulate and lung infections recur. [[K7 s. 1195]] Advanced kyphoscoliosis together with muscle loss can produce a severe restrictive ventilatory defect. [[K7 s. 1195–1196]] As the disease progresses, pulmonary hypertension is common. [[K7 s. 1196]]</li>
<li><b>Heart.</b> Although degeneration of cardiac muscle is common, dilated or hypertrophic cardiomyopathy is seen in only 10% of patients. [[K7 s. 1196]] Mitral regurgitation due to papillary muscle dysfunction is seen in up to 25%. [[K7 s. 1196]] The ECG may show PR prolongation, changes in the QRS complex and ST segment, prominent R waves in the right precordial leads and deep Q waves in the left precordial leads. [[K7 s. 1196]] Atrial arrhythmias are common. [[K7 s. 1196]] Deaths at a young age are mostly related to recurrent lung infection, respiratory failure or cardiomyopathy. [[K7 s. 1196]]</li>
</ul>
<h3>Becker muscular dystrophy</h3>
<p>Inheritance is X-linked recessive as in Duchenne, but the frequency is about one in 30,000 male births. [[K7 s. 1196]] The clinical picture is similar, onset is usually in adolescence and progression is slower. [[K7 s. 1196]] Intellectual disability is rarer. [[K7 s. 1196]] Patients often reach the fourth or fifth decade of life, and some may live into their eighties. [[K7 s. 1196]] Death is usually from respiratory complications. [[K7 s. 1196]] In some cases cardiomyopathy develops and may appear before severe skeletal muscle weakness. [[K7 s. 1196]]</p>
<h3>Myotonic dystrophy</h3>
<p>Myotonia is delayed relaxation of a muscle that has contracted after electrical stimulation or percussion, and its most common cause is myotonic dystrophy. [[K7 s. 1196]] This multisystem disease shows autosomal dominant inheritance, has a frequency of one in 8000, and usually becomes symptomatic in the second or third decade of life. [[K7 s. 1196]] Paraneoplastic cases associated with thymoma have also been reported. [[K7 s. 1196]]</p>
<p>Myotonia predominates early and weakness and atrophy later. [[K7 s. 1196]] The orbicularis muscles around the eyes and mouth, the masseter and the sternocleidomastoid are affected. [[K7 s. 1196]] Unlike most myopathies, the distal muscles of the limbs are more involved than the proximal muscles. [[K7 s. 1196]] CK is normal or mildly raised. [[K7 s. 1196]]</p>
<ul class="kl10b-bulgular">
<li><b>Stiffness.</b> The reduction of stiffness as movement continues is called the warm-up phenomenon, and stiffness often increases in the cold. [[K7 s. 1197]] Mexiletine, phenytoin, baclofen, dantrolene or carbamazepine may be used in treatment. [[K7 s. 1197]]</li>
<li><b>Breathing and swallowing.</b> Vital capacity is reduced, chronic hypoxaemia may predispose to cor pulmonale, and gastrointestinal hypomotility to aspiration. [[K7 s. 1197]] Excessive sleepiness with sleep apnoea may be seen. [[K7 s. 1197]]</li>
<li><b>Heart.</b> Cardiomyopathy, atrial arrhythmia or various degrees of heart block may develop before the other symptoms. [[K7 s. 1197]] A pacemaker may be fitted even in an asymptomatic patient with a marked conduction defect. [[K7 s. 1197]]</li>
<li><b>Other systems.</b> Early cataract and frontal balding, and pancreatic, adrenal, thyroid and gonadal insufficiency may be seen. [[K7 s. 1197]] Uterine atony may prolong labour and increase the likelihood of retained placenta. [[K7 s. 1197]]</li>
</ul>
<h3>Facioscapulohumeral and limb-girdle dystrophy</h3>
<p>Facioscapulohumeral dystrophy is autosomal dominant, has a frequency of about 1–3 per 100,000 and affects both sexes. [[K7 s. 1197]] Women are more often asymptomatic than men. [[K7 s. 1197]] It usually appears in the second or third decade with weakness of the face and shoulder girdle, the legs are affected less often and the respiratory muscles are usually spared. [[K7 s. 1197]]</p>
<p>The course is variable but progression is slow, CK is normal or mildly raised and life expectancy is little affected. [[K7 s. 1197]] Cardiac involvement is rare, but it has been reported that the atrium could not be paced when atrial electrical activity was lost. [[K7 s. 1197]] In this situation it is still possible to pace the ventricle. [[K7 s. 1197]]</p>
<p>The limb-girdle dystrophies are genetically heterogeneous. [[K7 s. 1197]] The severe childhood autosomal recessive dystrophy and the incompletely defined recessive Erb (scapulohumeral) and Leyden–Moebius (pelvifemoral) types belong to this group. [[K7 s. 1197–1198]]</p>
<p>Onset varies from childhood to the second or third decade of life. [[K7 s. 1198]] Slowly progressive weakness involves the shoulder girdle, the hip girdle or both, and CK is usually raised. [[K7 s. 1198]] Cardiac involvement is relatively rare, but may present with frequent arrhythmias or congestive heart failure. [[K7 s. 1198]] Hypoventilation and recurrent respiratory tract infections may be seen. [[K7 s. 1198]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-anestezi">
<h2>The same blocker, different risks</h2>
<p class="intro">In the anaesthetic plan, respiratory reserve, aspiration risk and cardiac involvement are as decisive as the type of dystrophy. [[K7 s. 1198–1199]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>Duchenne / Becker</b> · Measure respiratory reserve → Vital capacity &lt; 30% of predicted → Plan temporary ventilation. [[K7 s. 1198]] Patients with a vital capacity below 30% of predicted often need temporary postoperative mechanical ventilation. [[K7 s. 1198]]</li>
<li><b>Myotonic dystrophy</b> · Suxamethonium → Laryngeal or diaphragmatic contraction → Ventilation may be difficult. [[K7 s. 1199]] Contraction of the diaphragm, chest wall or laryngeal muscles can make ventilation difficult or even impossible. [[K7 s. 1199]]</li>
<li><b>Other dystrophies</b> · Usually a normal response → Phenotypes may overlap → Use non-depolarising agents with caution. [[K7 s. 1199–1200]] Although the response is usually normal in facioscapulohumeral and limb-girdle dystrophy, suxamethonium is avoided. [[K7 s. 1199–1200]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Vital capacity and respiratory support in Duchenne and Becker muscular dystrophy</h3></div>
<div data-viz="kl10b_anestezi"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1198]]</p></div>
<h3>Duchenne or Becker</h3>
<ul class="kl10b-bulgular">
<li><b>Preparation.</b> Because weakness of the respiratory muscles and gastric hypomotility increase the risk of aspiration, opioid or sedative premedication is avoided. [[K7 s. 1198]] Kyphoscoliosis and flexion contractures of the limbs or neck may make surgical positioning difficult. [[K7 s. 1198]]</li>
<li><b>Choice of relaxant.</b> The response to suxamethonium is unpredictable, and the drug is avoided for fear of provoking severe hyperkalaemia and possible malignant hyperthermia. [[K7 s. 1198]] The proposed association between Duchenne and Becker and malignant hyperthermia has not been proven. [[K7 s. 1198]] Some patients respond normally to non-depolarising blockers, while others are very sensitive. [[K7 s. 1198]]</li>
<li><b>Technique and recovery.</b> In Duchenne, rhabdomyolysis and hyperkalaemia associated with inhalational anaesthetics have been reported even without suxamethonium. [[K7 s. 1198]] In advanced disease, volatile agents may cause marked respiratory and circulatory depression, and local or regional anaesthesia may be preferred. [[K7 s. 1198]] Respiratory complications account for most perioperative morbidity. [[K7 s. 1198]] Those with a vital capacity below 30% of predicted are in the highest-risk group and often need temporary postoperative mechanical ventilation. [[K7 s. 1198]]</li>
</ul>
<h3>Myotonic dystrophy</h3>
<p>The risk of perioperative respiratory and cardiac complications is increased. [[K7 s. 1198]] Problems arise especially in patients with severe weakness or whose diagnosis is unknown to the surgical and anaesthetic teams. [[K7 s. 1198–1199]] In some patients the diagnosis was reached while investigating prolonged apnoea after general anaesthesia. [[K7 s. 1199]]</p>
<ul class="kl10b-bulgular">
<li><b>Induction.</b> Even a small dose of an opioid, sedative, inhalational or intravenous anaesthetic may cause sudden and prolonged apnoea, so premedication is avoided. [[K7 s. 1199]] Uneventful induction with propofol and inhalational agents has also been reported. [[K7 s. 1199]] Nitrous oxide and inhalational agents may be used for maintenance, and the proposed association with malignant hyperthermia has not been proven. [[K7 s. 1199]]</li>
<li><b>Ventilation.</b> Suxamethonium can cause strong myotonic contraction of the diaphragm, chest wall or laryngeal muscles, making ventilation difficult or even impossible. [[K7 s. 1199]] It is therefore relatively contraindicated. [[K7 s. 1199]] Regional anaesthesia may be preferred, but it does not always prevent contraction. [[K7 s. 1199]]</li>
<li><b>Block and reversal.</b> The response to non-depolarising blockers has been reported as normal, but these drugs do not reliably relieve or prevent myotonic contraction. [[K7 s. 1199]] Neostigmine and physostigmine may worsen myotonia. [[K7 s. 1199]] If needed, a short-acting non-depolarising agent is used, and reversal with an anticholinesterase is avoided when possible. [[K7 s. 1199]]</li>
<li><b>Recovery.</b> Shivering may trigger myotonic contraction, and pethidine often prevents shivering and so may prevent contraction. [[K7 s. 1199]] The main complications are prolonged hypoventilation, atelectasis, aspiration and pneumonia. [[K7 s. 1199]] The likelihood of pulmonary complications is greater in those undergoing upper abdominal surgery or with advanced proximal weakness. [[K7 s. 1199]] Arrhythmias are monitored closely, lung clearance is supported with physiotherapy and incentive spirometry, and aspiration prophylaxis is given. [[K7 s. 1199]]</li>
</ul>
<details><summary>If the non-depolarising blocker acted normally, has the risk of myotonic contraction passed?</summary><p>No. In myotonic dystrophy, myotonic contraction may persist even when the measured response to neuromuscular blockade is normal. [[K7 s. 1199]] The fact that an anticholinesterase during reversal and shivering during recovery can trigger contraction makes these two periods especially important. [[K7 s. 1199]]</p></details>
<h3>Other dystrophies</h3>
<p>In facioscapulohumeral and limb-girdle dystrophies, the response to anaesthesia is usually normal. [[K7 s. 1199–1200]] Because of the variety and overlap of the clinical pictures, sedative-hypnotics, opioids and non-depolarising blockers are used carefully, and suxamethonium is avoided. [[K7 s. 1199–1200]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-miyotoni">
<h2>How does stiffness change when activity continues?</h2>
<p class="intro">Congenital myotonia presents early in life with generalised stiffness, whereas in paramyotonia the stiffness triggered by cold increases with movement. [[K7 s. 1200]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>Warm-up phenomenon</b> · Myotonic dystrophy → Stiffness on initiating movement → Stiffness may ease with repetition. [[K7 s. 1197]] Patients who report that relaxation becomes easier with continued movement are describing the warm-up phenomenon. [[K7 s. 1197]]</li>
<li><b>Paradoxical stiffness</b> · Paramyotonia congenita → Cold-induced muscle stiffness → Stiffness worsens with movement. [[K7 s. 1200]] Consider paramyotonia if resuming movement after exposure to cold increases stiffness. [[K7 s. 1200]]</li>
<li><b>Spasm during surgery</b> · Neuromuscular blocking agent → Possible trismus and generalised spasm → Difficult intubation and ventilation. [[K7 s. 1200]] A neuromuscular blocking agent may paradoxically cause spasm. Dilute local anaesthetic may help if persistent contraction is confined to the surgical field. [[K7 s. 1200]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Compare muscle relaxation during repeated movement.</h3></div>
<div data-viz="kl10b_miyotoni"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1197]] [[K7 s. 1200]]</p></div>
<h3>Myotonia congenita</h3>
<p>The Thomsen type is autosomal dominant and the Becker type is autosomal recessive. [[K7 s. 1200]] Involvement is limited to skeletal muscle, and weakness is very mild or absent. [[K7 s. 1200]] The almost continuous contraction of the muscles leads to marked muscle development in many patients. [[K7 s. 1200]] Cardiac involvement is not expected and life expectancy is normal. [[K7 s. 1200]]</p>
<p>Antimyotonic treatment options are phenytoin, mexiletine, quinine sulphate and procainamide. [[K7 s. 1200]] Tocainide, dantrolene, prednisone, acetazolamide and taurine have also been used. [[K7 s. 1200]]</p>
<h3>Paramyotonia congenita</h3>
<p>In this very rare autosomal dominant disease, cold triggers transient stiffness and sometimes weakness. [[K7 s. 1200]] Worsening stiffness with activity distinguishes paramyotonia from true myotonia. [[K7 s. 1200]] After an attack, serum potassium may rise in a manner similar to hyperkalaemic periodic paralysis. [[K7 s. 1200]] Mexiletine and tocainide have been used to block the response to cold. [[K7 s. 1200]]</p>
<h3>Spasm in the operating theatre</h3>
<p>Hypothermia is avoided, and an unusual response to suxamethonium and myotonic contraction during surgery can be expected. [[K7 s. 1200]] A neuromuscular blocker may paradoxically cause generalised spasm, including trismus, and hence difficulty with intubation and ventilation. [[K7 s. 1200]] If resistant contraction develops in the surgical field, infiltration of dilute local anaesthetic into the muscle may give relief. [[K7 s. 1200]]</p>
<p>A positive in vitro malignant hyperthermia test has not been reported in these two types of myotonia. [[K7 s. 1200]] In a resected muscle specimen, prolonged myotonic contraction is seen with suxamethonium. [[K7 s. 1200]] Excessive contraction during anaesthesia is therefore more likely to reflect a flare-up of the myotonia. [[K7 s. 1200]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-paralizi">
<h2>Which decision does the potassium result change?</h2>
<p class="intro">In periodic paralysis, partial depolarisation of the muscle fibre membrane at rest prevents the generation of new action potentials. [[K7 s. 1201]] This loss of excitability causes spontaneous attacks of transient weakness or paralysis. [[K7 s. 1201]]</p>
<details class="kl10b-ozet"><summary>Compare clinical patterns</summary><ul class="kl10b-bulgular">
<li><b>Low during an attack</b> · Low plasma potassium → Avoid glucose-containing IV fluids → Monitor potassium and ECG. [[K7 s. 1201–1202]] Intravenous fluids containing glucose may lower potassium. [[K7 s. 1202]] Hyperventilation may also lower potassium by causing alkalosis. [[K7 s. 1202]]</li>
<li><b>Thyrotoxic pattern</b> · Low K⁺ during an attack of weakness → High thyroid hormone levels and low TSH → Treat hyperthyroidism. [[K7 s. 1201]] In thyrotoxic paralysis, the primary treatment targets hyperthyroidism. Non-selective beta blockade is used for tachycardia. [[K7 s. 1201–1202]]</li>
<li><b>High during an attack</b> · Hyperkalaemic paralysis → Suxamethonium contraindicated → Monitor potassium closely. [[K7 s. 1201–1202]] In hyperkalaemic paralysis, the risk of a further rise in potassium with suxamethonium determines drug choice. [[K7 s. 1202]]</li>
<li><b>High between attacks</b> · K⁺ > 7 mEq/L → Consider a secondary form → Treat the cause and restrict K⁺. [[K7 s. 1202]] A potassium level above 7 mEq/L between attacks suggests secondary hyperkalaemic paralysis. [[K7 s. 1202]]</li>
</ul></details>
<div class="viz"><div class="viz-head"><h3>Which ion shows a change in conductance during an attack?</h3></div>
<div data-viz="kl10b_paralizi"></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic diagram, not to scale. [[K7 s. 1201]]</p></div>
<h3>What to expect between attacks?</h3>
<p>Symptoms usually begin in childhood and the respiratory muscles are typically spared. [[K7 s. 1201]] The book describes attacks as episodes lasting a few hours, and notes that weakness mostly lasts less than an hour but may also last for days. [[K7 s. 1201]] Between attacks, muscle strength and serum potassium are usually normal. [[K7 s. 1201]] In some patients, frequent attacks may leave long-term, progressive weakness over time. [[K7 s. 1201]] Hypothermia increases both the frequency and the severity of attacks. [[K7 s. 1201]]</p>
<p>The primary channelopathies are due to dominantly inherited mutations in voltage-gated sodium, calcium or potassium channels, and the secondary forms are acquired. [[K7 s. 1201]] Different defects in the same channel may lead to different clinical pictures, and mutations in different channels may lead to similar clinical appearances. [[K7 s. 1201]] Although the clinical classification does not identify the specific channel, it guides prognosis and treatment. [[K7 s. 1201]]</p>
<ul class="kl10b-bulgular">
<li><b>Hypokalaemic form.</b> Serum potassium is usually low during weakness, and potassium conductance in the muscle membrane is reduced. [[K7 s. 1201]] In the hyperkalaemic form, potassium rises during the attack and sodium conductance is increased. [[K7 s. 1201]] In both, fluid and electrolytes shift, and the muscle membrane cannot respond to direct or indirect stimulation. [[K7 s. 1201]]</li>
<li><b>Thyrotoxic periodic paralysis.</b> Marked attacks of weakness, most often in Asian men, are accompanied by high thyroid hormones, low thyroid-stimulating hormone and hypokalaemia. [[K7 s. 1201]] The mainstay of treatment is correction of the underlying hyperthyroidism. [[K7 s. 1201]]</li>
<li><b>Potassium loss from the kidney or gut.</b> With severe loss, weakness may be episodic, and potassium may be found to be much lower than in the other hypokalaemic forms. [[K7 s. 1201–1202]] To prevent attacks, the underlying disease is treated, potassium is replaced and acidosis or alkalosis is corrected. [[K7 s. 1201–1202]]</li>
<li><b>Barium salts.</b> When taken in excess, they may block potassium channels and cause hypokalaemic paralysis. [[K7 s. 1202]] Treatment is to stop barium intake and give oral potassium. [[K7 s. 1202]]</li>
<li><b>Secondary hyperkalaemic form.</b> Potassium above 7 mEq/L between attacks of weakness suggests a secondary cause. [[K7 s. 1202]] Treatment is directed at the underlying disease and potassium is restricted. [[K7 s. 1202]]</li>
</ul>
<details><summary>Why does the potassium measured after the weakness resolves matter?</summary><p>In primary periodic paralysis, muscle strength and serum potassium are usually normal between attacks. [[K7 s. 1201]] If the potassium measured between attacks exceeds 7 mEq/L, the secondary hyperkalaemic form is considered and the underlying disease is investigated. [[K7 s. 1202]]</p></details>
<h3>The perioperative goal is to prevent attacks</h3>
<p>Plasma potassium is measured frequently and abnormal values are corrected, while the ECG is monitored closely to detect arrhythmias. [[K7 s. 1202]] Because shivering and hypothermia may trigger or worsen an attack, core temperature is maintained throughout the operation. [[K7 s. 1202]]</p>
<p>In hypokalaemic paralysis, including the thyrotoxic form, glucose infusion and alkalosis can lower plasma potassium. [[K7 s. 1202]] Glucose-containing intravenous fluids and hyperventilation are avoided, and use of potassium-lowering drugs such as insulin and adrenaline is minimised. [[K7 s. 1202]] In thyrotoxic paralysis, tachycardia is treated with nonselective beta blockade. [[K7 s. 1202]]</p>
<p>The response to neuromuscular blockers is unpredictable, so neuromuscular function is monitored closely when they are used. [[K7 s. 1202]] In hypokalaemic periodic paralysis, increased sensitivity to non-depolarising blockers is expected. [[K7 s. 1202]] Because of the danger of hyperkalaemia, suxamethonium is contraindicated in hyperkalaemic paralysis and may be undesirable in the other forms. [[K7 s. 1202]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-vaka">
<h2>Case card · Myopathy not yet diagnosed</h2>
<p class="intro">A 16-year-old male patient with progressive proximal weakness is suspected of having a primary myopathy and a quadriceps biopsy is planned. [[K7 s. 1203]]</p>
<div class="viz"><div class="viz-head"><h3>Select the muscle target and the anterolateral skin separately.</h3></div>
<div data-viz="kl10b_vaka"><p>A femoral block can be used for quadriceps biopsy, and an additional block may be needed for the anterolateral skin. [[K7 s. 1204]]</p></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The green area schematically shows the anterolateral skin.</p></div>
<h3>Which finding changes the plan before biopsy?</h3>
<p>Hereditary, inflammatory, endocrine, metabolic and toxic diseases enter the differential diagnosis. [[K7 s. 1203]] Muscle biopsy can complement the findings of clinical examination, laboratory tests, nerve conduction studies and electromyography. [[K7 s. 1203]] While awaiting a definitive diagnosis, organ problems that may accompany a primary myopathy are sought. [[K7 s. 1203]]</p>
<ul class="kl10b-bulgular">
<li><b>Respiratory reserve.</b> In muscle weakness, the respiratory muscles may also be affected. [[K7 s. 1203]] Ask about dyspnoea and usual activity levels. Request pulmonary function tests if the patient reports marked exertional dyspnoea. [[K7 s. 1203]]</li>
<li><b>Aspiration.</b> Dysphagia, regurgitation, recurrent lung infections or abdominal bloating suggest the risk of aspiration. [[K7 s. 1203]] On the chest radiograph, gastric distension due to smooth muscle or autonomic dysfunction can be assessed together with inspiratory effort, parenchyma and heart size. [[K7 s. 1203]]</li>
<li><b>Heart.</b> Arrhythmia, mitral valve prolapse and cardiomyopathy are sought. [[K7 s. 1203]] A 12-lead ECG helps to exclude conduction defects. [[K7 s. 1203]]</li>
<li><b>Correctable causes.</b> Metabolic causes should have been investigated by measuring sodium, potassium, magnesium, calcium and phosphate. [[K7 s. 1203]] Thyroid, adrenal and pituitary disorders must also be excluded. [[K7 s. 1203]] CK alone may not be a guide, but very high values such as 10 times normal generally suggest muscular dystrophy or polymyositis. [[K7 s. 1203]]</li>
</ul>
<details><summary>If CK is 10 times normal, how does the pre-biopsy assessment change?</summary><p>This value increases the likelihood of dystrophy or polymyositis. [[K7 s. 1203]] For the anaesthetic plan, it is still necessary to assess the patient's exercise capacity, swallowing difficulty, past lung infections and the cardiac conduction system. [[K7 s. 1203]]</p></details>
<h3>Technique suited to the procedure and the patient</h3>
<p>Most muscle biopsies can be performed under local or regional anaesthesia, and if additional intravenous sedation is needed, a small dose of midazolam may be used. [[K7 s. 1203–1204]] Spinal and epidural anaesthesia are also options. [[K7 s. 1204]]</p>
<p>For quadriceps biopsy, a femoral nerve block can provide good anaesthesia. [[K7 s. 1204]] A separate injection around the lateral femoral cutaneous nerve may be needed for the anterolateral thigh skin. [[K7 s. 1204]] If the patient cannot cooperate, or local or regional anaesthesia is inadequate, general anaesthesia may be needed, and a plan for this possibility is prepared in advance. [[K7 s. 1204]]</p>
<p>In general anaesthesia, the aims are to prevent aspiration and to limit respiratory and circulatory depression. [[K7 s. 1204]] Neuromuscular blockers, and, depending on the situation, agents that may trigger malignant hyperthermia, are avoided if possible. [[K7 s. 1204]] That the patient or a family member has previously had uneventful general anaesthesia may be reassuring, but it does not guarantee the later response. [[K7 s. 1204]]</p>
<p>For induction and maintenance, a combination of a benzodiazepine, propofol and a short-acting opioid may be used, with or without nitrous oxide. [[K7 s. 1204]] In a patient with increased aspiration risk, the trachea is intubated. [[K7 s. 1204]] If a blocker is essential, a short-acting non-depolarising agent is preferred. [[K7 s. 1204]] Suxamethonium is avoided because of the possibility of unusual responses such as myotonic contraction, prolonged effect or phase II block, severe hyperkalaemia and triggering of malignant hyperthermia. [[K7 s. 1204]]</p>
</section>
<section class="wrap blk ders-sec" id="kl10b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl10b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl10b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl10b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="kl10b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 16-year-old male patient with progressive proximal weakness presents for a quadriceps biopsy. [[K7 s. 1203]] In this myopathy, whose subtype you do not yet know, which findings change your anaesthetic technique?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I ask about activity level, exertional dyspnoea and swallowing, and if there is marked exertional dyspnoea I measure respiratory function. [[K7 s. 1203]]</li>
<li>I look for a conduction defect on the ECG, and assess inspiration, parenchyma, heart size and gastric distension with the chest radiograph. [[K7 s. 1203]]</li>
<li>I review the electrolytes and endocrine causes, and interpret the CK elevation together with the clinical picture. [[K7 s. 1203]]</li>
<li>If cooperation is adequate I consider a local or regional technique, and I separately consider whether a femoral block for the quadriceps covers the anterolateral skin. [[K7 s. 1203–1204]]</li>
<li>If the block is inadequate I move to general anaesthesia, and intubate if aspiration risk is increased. [[K7 s. 1204]] I avoid suxamethonium, and if a blocker is needed I choose a short-acting non-depolarising agent. [[K7 s. 1204]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Show the biopsy muscle and the anterolateral skin on the front of the thigh. [[K7 s. 1203–1204]] Explain which blocks may be needed for the two targets. [[K7 s. 1204]]</div>
<h3>Follow-up questions</h3><ul><li>How much does previous uneventful anaesthesia change your plan? [[K7 s. 1204]]</li><li>What are your reasons for avoiding suxamethonium? [[K7 s. 1204]]</li><li>Which vital capacity value suggests the need for temporary ventilation in Duchenne or Becker? [[K7 s. 1198]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl10b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In LEMS, repeated effort may increase strength, yet sensitivity to both classes of blocker is marked. [[K7 s. 1189–1191]]</li>
<li>Think of botulism in descending flaccid paralysis, and of Guillain–Barré syndrome in sudden ascending paralysis with dysautonomia. [[K7 s. 1192–1194]]</li>
<li>In Duchenne and Becker, cardiac and respiratory involvement affect the anaesthetic plan. [[K7 s. 1198]] In myotonic dystrophy, even small sedative doses may cause prolonged apnoea. [[K7 s. 1199]]</li>
<li>In paramyotonia, stiffness triggered by cold increases with movement. [[K7 s. 1200]]</li>
<li>In periodic paralysis, the attack-prevention plan includes monitoring potassium, rhythm and core temperature. [[K7 s. 1202]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="10b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/10a">← Myasthenia gravis: pathophysiology, drug interactions and anaesthetic management</a><a href="#/dersler/klinik/11a">Next: Assessment of renal function and anaesthetics in impaired renal function →</a></nav></section>`,
};
