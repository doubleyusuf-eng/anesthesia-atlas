/* Fizyoloji Bölüm 45 · Beyin (K1 İngilizce baskı s. 192–197).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz45-1'] = {
  no: 1, kok: 'Regarding the gross anatomy of the brain:', kagit: 'Paper A · physiology, Chapter 45', kaynak: '[[K1 s. 192–193]]',
  onermeler: [
    { t: 'The brain receives about 5% of resting cardiac output.', d: false, n: 'False. The brain receives 15% of resting cardiac output, far more than its weight would predict. [[K1 s. 192]]' },
    { t: 'The cerebellum makes up about 10% of brain volume yet contains more than half of the neurons in the brain.', d: true, n: 'True. This reflects its central role in refining movement. [[K1 s. 193]]' },
    { t: 'Sensory afferents other than olfactory neurons synapse in the lateral thalamic nuclei before reaching the cortex.', d: true, n: 'True. The thalamus is the relay station for sensory information; the olfactory pathway is the exception. [[K1 s. 192]]' },
    { t: 'Damage to the right cerebellar hemisphere causes ataxia of the left limbs.', d: false, n: 'False. Cerebellar damage causes ipsilateral (same-side) ataxia; left hemiplegia occurs with damage to the right motor cortex. [[K1 s. 193]]' },
    { t: 'Most descending motor tracts of the pyramidal system decussate in the medulla, in the swellings called the pyramids.', d: true, n: 'True. The ascending sensory fibres of the dorsal column–medial lemniscus pathway also decussate in the medulla. [[K1 s. 193]]' },
  ],
};
VERI.sorular['fiz45-2'] = {
  no: 2, kok: 'Regarding the meninges, neuroglia and venous drainage:', kagit: 'Paper A · physiology, Chapter 45', kaynak: '[[K1 s. 194–195]]',
  onermeler: [
    { t: 'In a subdural haematoma, blood collects between the dura and the arachnoid after a bridging vein ruptures.', d: true, n: 'True. The subdural space is a potential space between the dura and the arachnoid. [[K1 s. 194]]' },
    { t: 'The subarachnoid space lies between the dura and the arachnoid.', d: false, n: 'False. The subarachnoid space lies between the arachnoid and the pia and contains cerebrospinal fluid. [[K1 s. 194]]' },
    { t: 'Like neurons, neuroglial cells are incapable of division at any stage of life.', d: false, n: 'False. Neurons cannot proliferate, whereas neuroglia continue to divide throughout life. [[K1 s. 194]]' },
    { t: 'The dural venous sinuses have no valves and do not collapse; this partly explains the high risk of air embolism in neurosurgery.', d: true, n: 'True. Because they are formed from dura, the sinuses differ from other veins. [[K1 s. 195]]' },
    { t: 'The spinal epidural space extends from the foramen magnum to the level of the second lumbar vertebra.', d: false, n: 'False. The epidural space extends from the sacrococcygeal membrane to the foramen magnum. [[K1 s. 194]]' },
  ],
};
VERI.sorular['fiz45-3'] = {
  no: 3, kok: 'Regarding the cerebral circulation, stroke and the EEG:', kagit: 'Paper A · physiology, Chapter 45', kaynak: '[[K1 s. 194–197]]',
  onermeler: [
    { t: 'About two-thirds of cerebral blood comes from the internal carotid arteries.', d: true, n: 'True. The two vertebral arteries supply the remainder. [[K1 s. 194]]' },
    { t: 'The posterior cerebral arteries are terminal branches of the internal carotid arteries.', d: false, n: 'False. The PCAs arise from the bifurcation of the basilar artery; they are connected to the ICA by the PCom. [[K1 s. 194]]' },
    { t: 'A lacunar infarct does not cause higher cerebral dysfunction, and its prognosis is much better than that of an anterior or posterior circulation infarct.', d: true, n: 'True. The signs (e.g. motor hemiparesis) may be out of proportion to the small size of the infarct, but the cortex is spared. [[K1 s. 196]]' },
    { t: 'The frequency of α waves is 8–13 Hz.', d: true, n: 'True. δ 0–4, θ 4–8, α 8–13, β > 13 Hz. [[K1 s. 196]]' },
    { t: 'Unlike the other anaesthetic agents, ketamine increases EEG activity and the BIS number.', d: true, n: 'True. This is one of the problems with using BIS; N₂O and opioids, by contrast, do not change the BIS number. [[K1 s. 196]]' },
  ],
};

const D45_NAV = [
  ['d45-bolge', 'Five regions'], ['d45-serebrum', 'Cerebrum'], ['d45-dien', 'Diencephalon'], ['d45-sap', 'Brainstem'],
  ['d45-serebellum', 'Cerebellum'], ['d45-meninks', 'Meninges'], ['d45-glia', 'Neuroglia'], ['d45-willis', 'Circle of Willis'],
  ['d45-ven', 'Venous drainage'], ['d45-inme', 'Stroke'], ['d45-eeg', 'EEG'], ['d45-ssep', 'SSEP'], ['d45-bis', 'BIS'],
  ['d45-p1', 'Part I'], ['d45-p2', 'Part II'], ['d45-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/45'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 45', baslik: 'Brain',
  lede: 'The regions, coverings, supporting cells and vessels of the brain; in clinical practice, stroke, the EEG, evoked potentials and monitoring of depth of anaesthesia. [[K1 s. 192–197]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D45_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d45-bolge">
  <h2>The five regions of the brain</h2>
  <p class="intro">The brain carries out sensory, motor and higher functions and coordinates the other systems; its metabolism is high, and it receives 15% of resting cardiac output, far more than its weight would predict. [[K1 s. 192]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Five regions on a midline section</h3></div>
    <div data-viz="f45_bolgeler"></div>
    <p class="viz-cap" aria-live="polite"><b>Telencephalon (cerebrum).</b> The largest part; it fills the anterior and middle cranial fossae. Touch a region. [[K1 s. 192]]</p>
    <p class="viz-foot">Schematic midline (sagittal) section; proportions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The five regions are the telencephalon (cerebrum), diencephalon, mesencephalon (midbrain), cerebellum and rhombencephalon (pons and medulla oblongata). The medulla, pons and midbrain together form the brainstem. [[K1 s. 192–193]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-serebrum">
  <h2>Cerebrum: hemispheres, lobes, deep nuclei</h2>
  <p class="intro">The telencephalon has three subdivisions: the right and left cerebral hemispheres, the deep basal ganglia and the limbic system. [[K1 s. 192]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The four lobes and the dominant hemisphere</h3></div>
    <div data-viz="f45_loblar"></div>
    <p class="viz-cap" aria-live="polite"><b>Frontal lobe.</b> Most of it is devoted to higher functions; the premotor and primary motor cortices in its posterior part plan and initiate movement. Touch a lobe or switch the hemisphere. [[K1 s. 192]]</p>
    <p class="viz-foot">Schematic lateral view; lobe boundaries are approximate.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The hemispheres support memory, thought, planning and language; they are also needed for sensory perception and the initiation of voluntary movement. The two hemispheres are joined by the corpus callosum, a thick bundle of myelinated axons. The outer layer, the cortex, is grey matter because it is rich in cell bodies; the deeper layers are white matter because of their high proportion of myelinated axons; the large surface of the cortex is folded into gyri (ridges) and sulci (grooves). [[K1 s. 192]]</p>
    <p>The basal ganglia are nuclei deep within the hemispheres; classically they are regarded as part of the extrapyramidal system, which coordinates fine motor control, muscle tone and posture. The limbic system, on either side of the thalamus, plays a role in long-term memory, emotion and behaviour. [[K1 s. 192]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book places Wernicke's area between the temporal and frontal lobes; its classical location is the posterior part of the superior temporal gyrus in the dominant hemisphere. The primary auditory cortex is also found in both temporal lobes, not only on the left.</div>
</section>

<section class="wrap blk ders-sec" id="d45-dien">
  <h2>Diencephalon: thalamus and hypothalamus</h2>
  <p class="intro">The thalamus is the relay station that carries sensory information to the cortex; the hypothalamus regulates autonomic functions and links the nervous system to the endocrine system. [[K1 s. 192–193]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Sensory pathways pass through the thalamus; smell does not</h3></div>
    <div data-viz="f45_aktarim"></div>
    <p class="viz-cap" aria-live="polite"><b>Touch.</b> The afferent fibre synapses in the lateral thalamic nucleus. From there, the signal is relayed to the primary somatosensory cortex in the postcentral gyrus. Choose a sense and play. [[K1 s. 192]]</p>
    <p class="viz-foot">Schematic pathway drawing.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The medial structures of the thalamus play a role in pain perception, awareness and sleep regulation. The lateral geniculate nucleus of the metathalamus relays visual information from the optic nerve to the primary visual cortex, and the medial geniculate nucleus relays auditory information to the primary auditory cortex. The subthalamic nucleus in the subthalamus is thought to belong to the basal ganglia. [[K1 s. 192–193]]</p>
    <p>The hypothalamus controls the pituitary, a major endocrine gland (Chapter 80); it also plays a role in appetite and satiety, thirst and control of osmolarity, thermoregulation and the circadian rhythm. [[K1 s. 193]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-sap">
  <h2>Brainstem: midbrain, pons, medulla</h2>
  <p class="intro">The brainstem connects the hemispheres to the spinal cord and cerebellum; the centres most essential for life are in the medulla. [[K1 s. 193]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The three levels of the brainstem and what they contain</h3></div>
    <div data-viz="f45_sap"></div>
    <p class="viz-cap" aria-live="polite"><b>Midbrain.</b> It connects the hindbrain to the hemispheres; the aqueduct of Sylvius within it joins the third ventricle to the fourth ventricle (Chapter 46). Touch a level. [[K1 s. 193]]</p>
    <p class="viz-foot">Schematic anterior view; the nuclei are shown at their approximate levels.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The midbrain contains the nuclei of the oculomotor (III) and trochlear (IV) nerves and the red nuclei, which relay extrapyramidal pathways from the cerebellum and cortex to the spinal cord. The pons ("bridge") connects the cerebellum to the brainstem and the medulla to the midbrain, and contains the nuclei of cranial nerves V–VIII; the pneumotaxic and apneustic centres, which are part of the respiratory centre, lie at the pons–medulla junction. [[K1 s. 193]]</p>
    <p>The medulla connects the brain to the spinal cord. Most of the descending motor tracts of the pyramidal system decussate in the swellings called the pyramids, and the ascending sensory fibres of the dorsal column–medial lemniscus pathway also decussate in the medulla. The respiratory and vasomotor centres, the extrinsic autonomic regulation of the heart, and stereotyped reflexes such as vomiting, swallowing, sneezing, gagging and coughing depend on the medulla. [[K1 s. 193]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-serebellum">
  <h2>Cerebellum: it does not start movement, it corrects it</h2>
  <p class="intro">The cerebellum makes up only 10% of brain volume yet contains more than 50% of the neurons; the motor cortex initiates movement, and the cerebellum makes it smooth, coordinated and accurate. [[K1 s. 193]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which side does the lesion affect?</h3></div>
    <div data-viz="f45_capraz"></div>
    <p class="viz-cap" aria-live="polite"><b>Right motor cortex.</b> Because the pyramidal tract crosses to the opposite side in the medulla, damage causes left hemiplegia. Choose the site of the lesion. [[K1 s. 193]]</p>
    <p class="viz-foot">Schematic anterior view; the pathways are simplified.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The cerebellum builds a "working model" of the environment from experience and carries out motor learning; so damage to it causes ataxia and impaired motor learning, not paralysis. The central vermis handles motor and postural control of the trunk, and the hemispheres on either side handle coordination of the limbs. [[K1 s. 193]]</p>
    <p>On each side, three peduncles carry afferent and efferent signals between the cerebellum and the brainstem: according to the book, the superior and middle peduncles connect to the pons and the inferior peduncle to the medulla. [[K1 s. 193]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The superior cerebellar peduncle connects the cerebellum to the midbrain, not to the pons; it is the middle peduncle that connects to the pons.</div>
</section>

<section class="wrap blk ders-sec" id="d45-meninks">
  <h2>Meninges and spaces</h2>
  <p class="intro">Three membranes cover the brain and spinal cord, from outside inwards: the dura mater, arachnoid mater and pia mater. [[K1 s. 193–194]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Membranes and spaces in the skull and the spine</h3></div>
    <div data-viz="f45_meninks"></div>
    <p class="viz-cap" aria-live="polite"><b>Brain.</b> The dura has two layers; the dural venous sinuses lie between these two layers. Touch a layer or switch to the spinal cord. [[K1 s. 194]]</p>
    <p class="viz-foot">Schematic section; thicknesses are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The thick dura consists of an outer periosteal layer and an inner meningeal layer and forms four inward folds: the falx cerebri, which separates the hemispheres; the tentorium cerebelli, which separates the occipital lobes from the cerebellum; the falx cerebelli, which separates the cerebellar hemispheres beneath the tentorium; and the ring-shaped diaphragma sellae, which surrounds the pituitary in the sella turcica. The arachnoid is a thin, cobweb-like membrane; the pia is very thin and highly vascular, and adheres to the surface of the brain and spinal cord. Below the end of the spinal cord, the pia continues as the filum terminale and, together with the dura, tethers the cord to the coccyx. [[K1 s. 194]]</p>
    <p>Between the dura and the arachnoid lies the subdural space, a potential space; the subarachnoid space between the arachnoid and the pia contains cerebrospinal fluid (CSF). In the vertebral canal, the spinal dura is separated from the ligamenta flava and from the periosteum of the vertebral bodies, pedicles and laminae by the epidural (extradural) space; this space contains lymphatics, spinal nerve roots, loose connective tissue and the epidural venous plexus, and extends from the sacrococcygeal membrane to the foramen magnum. [[K1 s. 194]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-glia">
  <h2>Neuroglia: four supporting cells</h2>
  <p class="intro">Four types of cell, the neuroglia, support the neurons of the CNS; unlike neurons, which cannot proliferate, neuroglia divide throughout life. [[K1 s. 194]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The four glial cells around a neuron</h3></div>
    <div data-viz="f45_glia"></div>
    <p class="viz-cap" aria-live="polite"><b>Astrocyte.</b> The most abundant glial cell; it links neurons to blood vessels and forms the blood–brain barrier, providing the neuron with a constant external environment (Chapter 47). Touch a cell. [[K1 s. 194]]</p>
    <p class="viz-foot">Schematic drawing.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Oligodendrocytes, like Schwann cells in the periphery, wrap axons in myelin, which is an electrical insulator (Chapter 52). Ependymal cells form the epithelial lining of the ventricles and the central canal of the spinal cord. Microglia are the specialised macrophages of the CNS. [[K1 s. 194]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-willis">
  <h2>Arterial supply and the circle of Willis</h2>
  <p class="intro">The brain is supplied by four arteries: the two internal carotid arteries (ICA) and the two vertebral arteries; two-thirds of the blood comes from the ICAs. The distinctive feature of the cerebral circulation is the circle of Willis, which joins these vessels at the base. [[K1 s. 194]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The circle of Willis: occlude a vessel</h3></div>
    <div data-viz="f45_willis"></div>
    <p class="viz-cap" aria-live="polite"><b>Complete circle.</b> The ICAs supply the anterior circulation and the vertebrobasilar system the posterior circulation; the ACom joins the two ACAs, and the PComs join the two circulations. Touch a vessel to occlude it. [[K1 s. 194–195]]</p>
    <p class="viz-foot">Schematic view from below; the adequacy of collateral flow is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The ACAs are branches of the ICA and supply the superior and medial parts of the hemispheres; the small anterior communicating artery (ACom) connects the two ACAs. The MCAs arise from the ICA and supply the lateral surface of the hemispheres. The two vertebral arteries unite to form the single basilar artery; its branches supply the brainstem. The basilar artery divides to give the PCAs, which supply the occipital lobes and the medial part of the temporal lobes. The posterior communicating arteries (PCom) connect the PCA to the ICA on each side. [[K1 s. 194]]</p>
    <p>The vessels supplied by the ICA (ACA, ACom, MCA) form the anterior circulation, and those supplied by the vertebral arteries (basilar artery, PCA, PCom) form the posterior circulation. In theory the circle should provide collateral flow to an occluded vessel; but it is often anatomically incomplete, and stroke is the third leading cause of death in the United Kingdom. [[K1 s. 195–196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-ven">
  <h2>Venous drainage</h2>
  <p class="intro">The cerebral veins fall into two systems, superficial and deep; the blood finally drains into the two internal jugular veins. [[K1 s. 195]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dural sinuses: valveless, non-collapsing channels</h3></div>
    <div data-viz="f45_ven"></div>
    <p class="viz-cap" aria-live="polite"><b>Venous flow.</b> Blood from the superficial and deep veins flows through the dural sinuses to the internal jugular veins. Follow the flow or open the wall. [[K1 s. 195]]</p>
    <p class="viz-foot">Schematic lateral view; the positions of the sinuses are approximate.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The superficial system is formed by the dural venous sinuses between the two layers of the dura mater (superior and inferior sagittal, cavernous, transverse, sigmoid). Because they are made of dura, they have no valves and do not collapse; this is partly why the risk of air embolism in neurosurgery is high. The deep system consists of the classical veins that drain the deep structures of the brain; these unite to form the vein of Galen, which, according to the book, opens into the inferior sagittal sinus. [[K1 s. 194–195]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The vein of Galen does not drain into the inferior sagittal sinus; it joins it to form the straight sinus (sinus rectus), which opens into the confluence of sinuses.</div>
</section>

<section class="wrap blk ders-sec" id="d45-inme">
  <h2>Clinical importance: stroke and the Bamford classification</h2>
  <p class="intro">The Bamford classification divides ischaemic stroke into three types according to the circulation affected: anterior circulation, posterior circulation and lacunar infarct. [[K1 s. 195–196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The occluded circulation, infarct area and signs</h3></div>
    <div data-viz="f45_bamford"></div>
    <p class="viz-cap" aria-live="polite"><b>Anterior circulation infarct (ACI).</b> A thrombus or embolus occludes the anterior circulation and causes a large cortical infarct; the most commonly involved vessel is the MCA. Choose a stroke type. [[K1 s. 195]]</p>
    <p class="viz-foot">Schematic; infarct areas are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>ACI (subclassified as total or partial) affects the medial, superior and lateral parts of the hemispheres and produces three groups of signs: contralateral weakness if the motor cortex is involved, homonymous hemianopia if the optic tract is involved, and higher cerebral dysfunction such as dysphasia or visuospatial impairment, depending on whether the dominant or non-dominant parietal lobe is involved. [[K1 s. 195]]</p>
    <p>In a posterior circulation infarct, vertebrobasilar occlusion causes cerebellar dysfunction (ataxia, nystagmus), cranial nerve palsies or loss of consciousness with brainstem involvement, and homonymous hemianopia with occipital lobe involvement. In a lacunar infarct, a small subcortical vessel is occluded; because deep structures through which motor or sensory axons pass, such as the lateral thalamus or the posterior limb of the internal capsule, are affected, the signs (e.g. motor hemiparesis) are out of proportion to the small size of the infarct. There is no higher cerebral dysfunction, and the prognosis is much better than for ACI and POCI. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-eeg">
  <h2>EEG: frequency bands and clinical use</h2>
  <p class="intro">The electroencephalogram (EEG) records the electrical activity of the brain with 19 scalp electrodes; because the potential of a single neuron is too small to be detected from the scalp, what is recorded is the synchronous depolarisation of groups of neurons. [[K1 s. 196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>EEG bands and clinical patterns</h3></div>
    <div data-viz="f45_eeg"></div>
    <p class="viz-cap" aria-live="polite"><b>β wave (> 13 Hz).</b> The fast, low-amplitude trace of wakefulness. Choose a band or a clinical pattern. [[K1 s. 196]]</p>
    <p class="viz-foot">Model: the traces are synthetic; the frequency ranges are from the book [[K1 s. 196]], the amplitudes are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>It is like the ECG, which records the synchronous depolarisation of the atrial and then the ventricular myocytes; but because brain activity is so complex, it is difficult to interpret. Activity is classified by frequency: δ 0–4, θ 4–8, α 8–13, β &gt; 13 Hz. [[K1 s. 196]]</p>
    <p>Uses in anaesthesia: <b>diagnosis of epilepsy</b> (regular, synchronous activity of neurons during a seizure; in intensive care, non-convulsive status epilepticus is an important differential diagnosis in a patient who does not wake when sedation is paused), <b>diagnosis of encephalopathy</b> (progressive increase in slow-wave activity), <b>an adjunctive test in brain death</b> (isoelectric EEG; not required by UK law, but used for confirmation in other countries) and <b>depth of anaesthesia</b> in theatre and intensive care (e.g. burst suppression in barbiturate coma). [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-ssep">
  <h2>Somatosensory evoked potentials (SSEP)</h2>
  <p class="intro">SSEP monitoring is used in spinal surgery to reduce the risk of spinal cord damage; it is usually applied together with motor evoked potentials. [[K1 s. 196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Peripheral stimulus, cortical response</h3></div>
    <div data-viz="f45_ssep"></div>
    <p class="viz-cap" aria-live="polite"><b>Baseline response.</b> A peripheral nerve is stimulated; the response is recorded from scalp electrodes placed over the somatosensory cortex. Apply the stimulus, then increase the simulated spinal cord strain. [[K1 s. 196]]</p>
    <p class="viz-foot">Model: the waveform and numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>During spinal surgery, a fall in the amplitude of the SSEP signal or a prolonged latency suggests neurological damage. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-bis">
  <h2>Clinical importance: depth of anaesthesia and BIS</h2>
  <p class="intro">In general anaesthesia the raw EEG shifts from the fast, low-amplitude β trace of wakefulness to a slow, high-amplitude δ pattern. [[K1 s. 196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Agent and dose: EEG and BIS number</h3></div>
    <div data-viz="f45_bis"></div>
    <p class="viz-cap" aria-live="polite"><b>Propofol.</b> As the dose increases, the EEG slows and the BIS falls: there is a dose–response relationship. Change the agent and the dose. [[K1 s. 196]]</p>
    <p class="viz-foot">Model: the curves are representative; the values 0, 100 and 40–60 are from the book [[K1 s. 196]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The bispectral index (BIS) tries to reduce the very complex EEG to a single dimensionless number; the aim is to help assess depth of anaesthesia and to prevent intraoperative awareness. The frontal EEG is converted to a number between 0 (no electrical activity in the brain) and 100 (fully awake); 40–60 is considered appropriate for surgery. [[K1 s. 196]]</p>
    <p>Problems: BIS shows a dose–response relationship with propofol, inhalational agents and midazolam; but N₂O and opioids, which are synergistic clinically, do not change the number, while ketamine increases EEG activity and the BIS. Studies are conflicting: in B-Aware, BIS guidance reduced the risk of awareness with recall by 82%; in B-Unaware, it did not reduce it more than monitoring the end-tidal concentration of the volatile anaesthetic. [[K1 s. 196–197]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: 15% of cardiac output, the five regions, the functions of the lobes and the dominant hemisphere (97% left), thalamic relay and the olfactory exception, the roles of the hypothalamus, the brainstem nuclei and decussation in the medulla, the cerebellum’s share of brain volume (10%) and of brain neurons (over 50%) and ipsilateral ataxia, the dural folds and spaces, glial types, the circle of Willis and the circulations, the properties of the sinuses, the Bamford types, the EEG bands and their uses, SSEP, BIS and its studies. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz45-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz45-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz45-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d45-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Can you draw and describe the circle of Willis? What happens if one vessel is occluded? According to the Bamford classification, what are the types of ischaemic stroke and their clinical signs?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Introduction.</b> The brain receives 15% of resting cardiac output; it is supplied by four arteries: two ICAs (two-thirds of the blood) and two vertebral arteries. [[K1 s. 192, 194]]</li>
    <li><b>Vessels of the circle.</b> ACAs (branches of the ICAs supplying the superior and medial parts of the hemispheres), ACom, MCAs (lateral surface), basilar artery (union of the two vertebrals; brainstem), PCAs (bifurcation of the basilar; occipital and medial temporal), PComs (PCA–ICA). [[K1 s. 194]]</li>
    <li><b>Anterior and posterior circulation.</b> ACA, ACom, MCA are anterior; basilar, PCA, PCom are posterior. [[K1 s. 195]]</li>
    <li><b>Collateral flow.</b> In theory the circle provides collateral flow in occlusion, but it is often incomplete; stroke is the third leading cause of death in the United Kingdom. [[K1 s. 196]]</li>
    <li><b>ACI.</b> Total or partial; most often the MCA; large cortical infarct: contralateral weakness, homonymous hemianopia, dysphasia or visuospatial impairment. [[K1 s. 195]]</li>
    <li><b>POCI and lacunar infarct.</b> POCI: ataxia, nystagmus, cranial nerve palsies or loss of consciousness, homonymous hemianopia. LACI: small subcortical vessel, lateral thalamus or posterior limb of the internal capsule; disproportionate signs (e.g. motor hemiparesis), no higher cerebral dysfunction, better prognosis. [[K1 s. 195–196]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a hexagonal ring in the view from below: the two ACAs in front with the ACom between them, the MCAs arising from the ICAs at the sides, the PCAs from the bifurcation of the basilar artery behind, and a PCom on each side; add below it the two vertebral arteries uniting to form the basilar artery. Separate the anterior and posterior circulations with two colours. [[K1 s. 194–195]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How is the brain drained venously, and why are the sinuses prone to air embolism? The meninges and subdural haematoma? Why does cerebellar damage give signs on the same side? The EEG bands and their use in anaesthesia? What are the limitations of BIS? All the answers are in the sections above. [[K1 s. 193–197]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The brain receives 15% of cardiac output; its five regions are the telencephalon, diencephalon, mesencephalon, cerebellum and rhombencephalon; the midbrain, pons and medulla form the brainstem. [[K1 s. 192–193]]</li>
    <li>Frontal lobe: planning and movement; parietal lobe: sensory integration; temporal lobe: hearing, language and memory; occipital lobe: vision; the dominant hemisphere (97% left) handles structure and order, the non-dominant hemisphere spatial awareness. [[K1 s. 192]]</li>
    <li>The thalamus is the relay station for all senses except smell, and the hypothalamus provides autonomic and endocrine control; the medulla contains the pyramidal decussation, the vital centres and the stereotyped reflexes. [[K1 s. 192–193]]</li>
    <li>The cerebellum refines movement and supports motor learning; damage causes ataxia on the same side, whereas motor cortex damage causes hemiplegia on the opposite side. [[K1 s. 193]]</li>
    <li>Dura (four folds), arachnoid, pia; subdural haematoma arises from a bridging vein, CSF lies in the subarachnoid space; glia: astrocyte, oligodendrocyte, ependymal cell, microglia. [[K1 s. 194]]</li>
    <li>The circle of Willis joins the two ICAs and the vertebrobasilar system but is often incomplete; the dural sinuses have no valves and do not collapse (air embolism). [[K1 s. 194–196]]</li>
    <li>Bamford: ACI (most often MCA), POCI, lacunar infarct (disproportionate signs, good prognosis). [[K1 s. 195–196]]</li>
    <li>EEG bands δ 0–4, θ 4–8, α 8–13, β &gt; 13 Hz; in SSEP, a fall in amplitude or prolonged latency suggests damage; BIS target 40–60, it does not reflect N₂O and opioids, and rises with ketamine. [[K1 s. 196–197]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="45"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/44">← Chapter 44 · Neuron structure and function</a>
    <a href="#/dersler/fizyoloji/ek45">Next: Extra lesson · EEG, evoked potentials and sleep →</a>
  </nav>
</section>`,
};
