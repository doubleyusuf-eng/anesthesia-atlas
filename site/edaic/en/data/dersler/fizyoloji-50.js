/* Fizyoloji Bölüm 50 · Omurilik (K1 İngilizce baskı s. 211–220).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz50-1'] = {
  no: 1, kok: 'For the anatomy and blood supply of the spinal cord:', kagit: 'Paper A · physiology, Chapter 50', kaynak: '[[K1 s. 211–212]]',
  onermeler: [
    { t: 'In the adult, the spinal cord ends at about the L3 vertebral level.', d: false, n: 'False. The cord ends at L1/2 in adults and at about L3 in neonates. [[K1 s. 211]]' },
    { t: 'The spinal cord has 31 segments, and the number of cervical spinal nerve pairs is one more than the number of cervical vertebrae.', d: true, n: 'True. There are 8 cervical, 12 thoracic, 5 lumbar, 5 sacral segments and 1 coccygeal segment. There are 7 cervical vertebrae but 8 pairs of cervical nerves. [[K1 s. 211]]' },
    { t: 'The dorsal columns are supplied by the anterior spinal artery.', d: false, n: 'False. The anterior spinal artery supplies the anterior two thirds of the cord, which includes almost all structures except the dorsal columns. The posterior spinal arteries supply the dorsal columns. [[K1 s. 212]]' },
    { t: 'The position of the artery of Adamkiewicz varies, but it is most often on the left between T8 and L1.', d: true, n: 'True. It is the largest radicular artery supporting the anterior spinal artery; it most often arises from the left posterior intercostal artery. [[K1 s. 212]]' },
    { t: 'The lateral horns in the thoracic segments correspond to the preganglionic sympathetic neurones.', d: true, n: 'True. The lateral horn is shown only in the thoracic region and contains the preganglionic sympathetic neurones. [[K1 s. 211–212]]' },
  ],
};
VERI.sorular['fiz50-2'] = {
  no: 2, kok: 'For the sensory and motor pathways:', kagit: 'Paper A · physiology, Chapter 50', kaynak: '[[K1 s. 213–216]]',
  onermeler: [
    { t: 'In the dorsal column–medial lemniscus pathway, the second-order neurones cross to the opposite side in the medulla.', d: true, n: 'True. The first-order neurone synapses in the gracile or cuneate nucleus; the second-order neurone crosses over in the sensory decussation and ascends to the thalamus in the medial lemniscus. [[K1 s. 213]]' },
    { t: 'The first-order neurones of the spinothalamic pathway ascend in the ipsilateral dorsal column up to the medulla.', d: false, n: 'False. They may ascend or descend 1–2 levels in Lissauer’s tract, then synapse in the dorsal horn; the second-order neurone crosses over in the anterior commissure. [[K1 s. 213–214]]' },
    { t: 'Dorsal column fibres from the lower body run in the lateral cuneate tract.', d: false, n: 'False. Fibres from the lower body run in the medial gracile tract, those from the upper body in the lateral cuneate tract. [[K1 s. 213]]' },
    { t: 'Of the corticospinal fibres that remain in the medullary pyramids, 90% cross over and descend in the lateral corticospinal tract.', d: true, n: 'True. The 10% that do not cross form the anterior corticospinal tract on the same side; most of these cross over in the spinal cord at the anterior commissure. [[K1 s. 216]]' },
    { t: 'γ-Motor neurones excite extrafusal muscle fibres and initiate muscle contraction.', d: false, n: 'False. Extrafusal fibres are excited by α-motor neurones; γ-motor neurones excite the intrafusal fibres (muscle spindles) responsible for proprioception. [[K1 s. 216]]' },
  ],
};
VERI.sorular['fiz50-3'] = {
  no: 3, kok: 'For acute spinal cord injury:', kagit: 'Paper A · physiology, Chapter 50', kaynak: '[[K1 s. 214–220]]',
  onermeler: [
    { t: 'In an injury above T8, loss of intercostal tone increases the functional residual capacity.', d: false, n: 'False. Loss of intercostal tone reduces the outward spring of the chest wall; therefore FRC falls. [[K1 s. 216]]' },
    { t: 'Spinal shock begins with spastic paralysis and brisk reflexes below the level of injury.', d: false, n: 'False. It begins with flaccid paralysis and loss of reflexes (spinal shock); spastic paralysis and brisk reflexes develop within the following 3 weeks. [[K1 s. 217]]' },
    { t: 'In an injury above T6, arteriolar and venous dilatation leads to hypotension (neurogenic shock).', d: true, n: 'True. Sympathetic outflow to the arterioles is interrupted; venous pooling reduces venous return and increases the risk of thromboembolism. [[K1 s. 217]]' },
    { t: 'In Brown-Séquard syndrome, pain and temperature sensation are lost on the same side below the lesion.', d: false, n: 'False. Motor weakness and loss of dorsal column sensation occur on the same side. Pain and temperature sensation are lost on the opposite side. [[K1 s. 214]]' },
    { t: 'Suxamethonium is contraindicated 24 hours after the injury.', d: true, n: 'True. Depolarisation of newly formed extrajunctional acetylcholine receptors can raise plasma K⁺ markedly. [[K1 s. 220]]' },
  ],
};

const D50_NAV = [
  ['d50-anatomi', 'Anatomy'], ['d50-kesit', 'Cross-section and tracts'], ['d50-kan', 'Blood supply'], ['d50-duyu', 'Sensory pathways'],
  ['d50-ayrisik', 'Dissociated sensory loss'], ['d50-motor', 'Corticospinal tract'], ['d50-sinif', 'Classification'], ['d50-duzey', 'Respiration and circulation'],
  ['d50-diger', 'Other systems'], ['d50-eksik', 'Incomplete injury'], ['d50-yonetim', 'Initial management'],
  ['d50-p1', 'Part I'], ['d50-p2', 'Part II'], ['d50-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/50'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 50', baslik: 'Spinal cord',
  lede: 'The spinal cord is the sole conduit for sensory, motor and (apart from the vagus) autonomic information between the brain and the periphery. Knowing where each tract lies in cross-section helps you predict the signs of a lesion and how the level of injury affects organ function. [[K1 s. 211–216]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D50_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d50-anatomi">
  <h2>Anatomy of the spinal cord</h2>
  <p class="intro">The spinal cord begins at the foramen magnum as the continuation of the medulla oblongata and descends in the vertebral canal, but it is much shorter than the vertebral column. [[K1 s. 211]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The spinal cord in the vertebral canal: adult and neonate</h3></div>
    <div data-viz="f50_uzun"></div>
    <p class="viz-cap" aria-live="polite"><b>Adult.</b> The cord ends at L1/2 with the conus medullaris; CSF extends in the dural sac down to ≈ S2, and the filum terminale tethers the cord to the coccyx. Switch to the neonate or touch a group of segments. [[K1 s. 211]]</p>
    <p class="viz-foot">Schematic sagittal view; all levels are from the book [[K1 s. 211]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Like the brain, the spinal cord is surrounded by three meninges: pia, arachnoid and dura mater. CSF surrounds the cord in the subarachnoid space. Where the cord ends, the pia and dura fuse to form the filum terminale. [[K1 s. 211]]</p>
    <p>Each of the 31 segments gives off a pair of spinal nerves: 8 cervical (one pair more than the cervical vertebrae), 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal. Apart from C1 and C2, the nerves leave the canal through the intervertebral foramina. There are two enlargements: the cervical enlargement at C4–T1, corresponding to the brachial plexus supplying the upper limb, and the lumbar enlargement at L2–S3, corresponding to the lumbar plexus supplying the lower limb. The bundle of nerves that continue down the canal to their own foramina after the cord ends is the cauda equina. [[K1 s. 211]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-kesit">
  <h2>Cross-section: grey matter and tracts</h2>
  <p class="intro">In cross-section the cord is oval: in the centre is the “H”-shaped grey matter, and around it the white matter divided into tracts. [[K1 s. 211]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cross-section map: touch a tract</h3></div>
    <div data-viz="f50_kesit"></div>
    <p class="viz-cap" aria-live="polite"><b>Grey matter.</b> Unmyelinated axons together with interneurone and motor neurone cell bodies; in the centre is the central canal containing CSF. The tips of the “H” are the dorsal (posterior) and ventral (anterior) horns. Touch a tract. [[K1 s. 211]]</p>
    <p class="viz-foot">Schematic cross-section: ascending tracts are shown on the left half, descending on the right; in reality each tract is present on both sides. The extrapyramidal tracts are listed without a location [[K1 s. 212]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>There is a deep anterior median sulcus in front and a shallow posterior median sulcus behind. In the thoracic region there are also lateral horns, corresponding to the preganglionic sympathetic neurones. The columns of myelinated axons (tracts) in the white matter are divided into ascending tracts with sensory axons and descending tracts with motor axons. [[K1 s. 211]]</p>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Tract</th><th>Direction</th><th>Carries</th></tr></thead>
      <tbody>
        <tr><td><b>Dorsal (posterior) columns</b>: gracile, cuneate</td><td>Ascending</td><td>Proprioception (position sense), vibration, two-point discrimination (fine touch)</td></tr>
        <tr><td><b>Anterior and lateral spinothalamic</b></td><td>Ascending</td><td>Pain, temperature, crude touch, pressure</td></tr>
        <tr><td><b>Anterior and posterior spinocerebellar</b></td><td>Ascending</td><td>Proprioception from muscles and joints to the cerebellum</td></tr>
        <tr><td><b>Anterior and lateral corticospinal</b> (pyramidal)</td><td>Descending</td><td>Upper motor neurone axons synapse in the ventral horn with α-motor neurones (lower motor neurones) that stimulate muscle</td></tr>
        <tr><td><b>Extrapyramidal</b>: rubro-, tecto-, vestibulo-, olivo-, reticulospinal</td><td>Descending</td><td>Arise from brainstem nuclei and do not pass through the medullary pyramids; their main role is to control posture and muscle tone</td></tr>
      </tbody>
    </table></div>
    <p class="small muted">[[K1 s. 211–212]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-kan">
  <h2>Blood supply and anterior spinal artery syndrome</h2>
  <p class="intro">The cord is supplied by three arteries from the posterior circulation (circle of Willis, Chapter 45); this flow is not enough to perfuse the cord below the cervical region, so the contribution of the radicular arteries is essential. [[K1 s. 212]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arterial territories and aortic cross-clamp</h3></div>
    <div data-viz="f50_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal flow.</b> The anterior spinal artery supplies the anterior two thirds and the two posterior spinal arteries the posterior third; both are supported by the radicular arteries. Press “Clamp the aorta”. [[K1 s. 212]]</p>
    <p class="viz-foot">Schematic; the position of the artery of Adamkiewicz varies, and its most common position (left, T8–L1) is drawn [[K1 s. 212]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The anterior spinal artery arises from branches of the right and left vertebral arteries, descends in the anterior median sulcus and supplies almost all structures except the dorsal columns. The largest of the radicular arteries supporting it is the artery of Adamkiewicz; it most often arises from the left posterior intercostal artery, a branch of the aorta. The two posterior spinal arteries arise from the posterior inferior cerebellar arteries (PICA) and run just medial to the dorsal roots. [[K1 s. 212]]</p>
    <p>Venous blood drains from three anterior and three posterior spinal veins in the pia mater into a tortuous plexus, and from there into the epidural venous plexus. [[K1 s. 212]]</p>
  </div>
  <div class="note" style="margin-top:12px"><b>Clinical relevance: anterior spinal artery syndrome.</b> The artery of Adamkiewicz can be damaged or occluded by atherosclerosis, aortic dissection, or a surgical clamp during aneurysm repair; flow to the anterior two thirds is cut off. The α-motor neurones in the anterior horn (lower motor neurone signs at the level of the lesion) and the corticospinal tract (upper motor neurone signs below the level) are affected, and paraplegia develops; damage to the spinothalamic tracts impairs pain and temperature sensation, and damage to sacral parasympathetic neurones impairs bladder and bowel function. Proprioception and vibration are preserved, because the dorsal columns are supplied by the posterior spinal arteries. [[K1 s. 212–213]]</div>
</section>

<section class="wrap blk ders-sec" id="d50-duyu">
  <h2>The main sensory pathways</h2>
  <p class="intro">Sensation is carried from receptor to cortex by a chain of three neurones; the two main pathways differ in the level at which they cross to the opposite side. [[K1 s. 213]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Follow the signal: DCML and spinothalamic pathways</h3></div>
    <div data-viz="f50_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Receptor.</b> The stimulus is encoded by repetitive firing of action potentials. Choose a pathway and step through it. [[K1 s. 213]]</p>
    <p class="viz-foot">Schematic (inspired by Figure 50.2); the sites of synapses and decussation are from the book [[K1 s. 213–214]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Each receptor type is specific for its own modality: the proprioceptor signals limb position, the nociceptor tissue damage (which may cause pain), the thermoreceptor temperature, and the mechanoreceptor touch. Perception, however, depends on the pathway, not the receptor: pressing on the eye stimulates the optic nerve and gives the impression of light, although the stimulus is pressure, not photons. [[K1 s. 213]]</p>
    <p>The first-order neurone is pseudounipolar; its cell body lies just outside the cord, in the dorsal root ganglion, the swelling of the dorsal root. The second-order neurone carries the signal to the thalamus and the third-order neurone through the internal capsule to the cortex. The primary somatosensory cortex is the first area to process the information and is somatotopically organised (sensory homunculus): the hands and lips occupy a large area because of their importance in touch. [[K1 s. 213]]</p>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th></th><th>Dorsal column–medial lemniscus (DCML)</th><th>Spinothalamic pathway</th></tr></thead>
      <tbody>
        <tr><td><b>Carries</b></td><td>Two-point discrimination, vibration, proprioception</td><td>Crude touch, pressure, temperature, pain</td></tr>
        <tr><td><b>First-order neurone</b></td><td>Very long; enters through the dorsal root and ascends in the ipsilateral dorsal column: lower body in the medial gracile tract, upper body in the lateral cuneate tract (“the foot treads on grass”: <i>grass</i> → gracile)</td><td>Enters through the dorsal root; in Lissauer’s tract it may ascend or descend 1–2 vertebral levels</td></tr>
        <tr><td><b>First synapse</b></td><td>Gracile and cuneate nuclei in the medulla</td><td>Dorsal horn</td></tr>
        <tr><td><b>Decussation</b></td><td>Medulla (sensory decussation); fibres ascend through the brainstem in the medial lemniscus to reach the thalamus</td><td>Spinal cord: the anterior commissure in front of the central canal; the contralateral spinothalamic tract carries it to the thalamus</td></tr>
      </tbody>
    </table></div>
    <p class="small muted">The name DCML comes from the two structures the signal passes through: the dorsal columns of the cord and the medial lemniscus in the brainstem. [[K1 s. 213–214]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-ayrisik">
  <h2>Clinical relevance: dissociated sensory loss</h2>
  <p class="intro">Because the two pathways cross at different levels, a lesion can disrupt one and spare the other: pain and temperature are preserved while two-point discrimination, vibration and proprioception are lost, or the reverse. This relatively rare pattern is called dissociated sensory loss. [[K1 s. 214]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Choose the lesion: which sensation is lost, on which side?</h3></div>
    <div data-viz="f50_ayrisik"></div>
    <p class="viz-cap" aria-live="polite"><b>Brown-Séquard syndrome (left hemisection).</b> Below the lesion there is motor weakness and loss of two-point discrimination, proprioception and vibration on the left, and loss of pain and temperature on the right. Choose another lesion. [[K1 s. 214]]</p>
    <p class="viz-foot">Schematic body map; the boundaries of the areas of loss are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Brown-Séquard syndrome</b> is a hemisection of the cord. It is caused by trauma (e.g. a gunshot wound), inflammatory disease (e.g. multiple sclerosis) or local compression (a spinal cord tumour or an infection such as tuberculosis). [[K1 s. 214]]</p>
    <p>In <b>syringomyelia</b> the central canal gradually widens (a syrinx) and destroys its surroundings. The spinothalamic axons crossing in the anterior commissure are usually damaged first: pain and temperature are lost at the level of the syrinx, often in the upper limbs, and dorsal column sensation is preserved. [[K1 s. 214–215]]</p>
    <p><b>Lateral medullary syndrome</b> is a brainstem stroke: when the PICA is occluded, the lateral medulla infarcts. Because it contains the spinothalamic tracts from the opposite half of the body and the trigeminal nerve nuclei, pain and temperature are lost on the opposite side of the body and on the same side of the face. Possible accompanying features: vestibular nuclei (nystagmus, vertigo), inferior cerebellar peduncle (ataxia), nucleus ambiguus (IX and X: dysphagia, hoarseness), sympathetic chain (ipsilateral Horner’s syndrome). [[K1 s. 215]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-motor">
  <h2>Course of the corticospinal tract</h2>
  <p class="intro">The corticospinal (pyramidal) tract is the most important descending pathway, because it is the main route of the somatic motor neurones: it reaches the muscle from the cortex through two neurones, the upper and the lower motor neurone. [[K1 s. 215]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From cortex to muscle: upper and lower motor neurone</h3></div>
    <div data-viz="f50_motor"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Motor cortex.</b> It lies in the precentral gyrus; it is the final common output of the brain and initiates movement. Step through it. [[K1 s. 215]]</p>
    <p class="viz-foot">Schematic (inspired by Figure 50.3); the 90%/10% ratio is from the book [[K1 s. 215–216]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The upper motor neurone passes through the posterior limb of the internal capsule. In the pons a large proportion of the fibres synapse in the pontine nuclei, which form the ventral part of the pons; the postsynaptic fibres pass backwards to the cerebellum through the middle cerebellar peduncle. Of the remaining fibres, 90% cross in the medullary pyramids and descend in the lateral corticospinal tract; the 10% that do not cross form the anterior corticospinal tract on the same side, and most of these cross over in the cord at the anterior commissure before synapsing. On reaching the target level, the upper motor neurone synapses with the lower motor neurone in the ventral horn. [[K1 s. 215–216]]</p>
    <p>The lower motor neurone leaves the CNS and travels to skeletal muscle. The α-motor neurones leave the anterior horn and form the spinal nerve; the nerve passes through the intervertebral foramen to become a peripheral nerve and makes the extrafusal fibres contract. The γ-motor neurones stimulate the intrafusal fibres (muscle spindles) responsible for proprioception (Chapter 55). [[K1 s. 216]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that the pontine fibres go to the cerebellum through the “<i>middle cerebral peduncle</i>”; the correct term is the middle cerebellar peduncle (<i>brachium pontis</i>).</div>
</section>

<section class="wrap blk ders-sec" id="d50-sinif">
  <h2>Classification of acute spinal cord injury</h2>
  <p class="intro">Spinal cord injury is often devastating and permanent neurological damage is common; it is classified by level, stability of the spine and completeness of the damage. [[K1 s. 216]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three columns and completeness: is the fracture stable, is the injury complete?</h3></div>
    <div data-viz="f50_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Anterior column only.</b> If the fracture is confined to the anterior column it is not regarded as unstable. Touch another column or change the completeness. [[K1 s. 216]]</p>
    <p class="viz-foot">Schematic lateral view of a vertebra; the column boundaries are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Level.</b> Most injuries are in the cervical and thoracic regions, and lumbar injury is much less common; the higher the level, the greater the loss. <b>Stability.</b> The spine is divided anatomically into anterior, middle and posterior columns; unstable fractures (those that may extend beyond the anterior column) must be fixed to prevent further damage to the cord. The highly mobile cervical spine is particularly prone to unstable fracture; fortunately, the canal also has the most room for the cord at the cervical level. [[K1 s. 216]]</p>
    <p><b>Completeness.</b> About half of injuries are complete transections: there is no motor or sensory function below the level. If some function remains below the level (e.g. sacral sparing), the injury is incomplete. [[K1 s. 216]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-duzey">
  <h2>How does the level of injury affect respiration and circulation?</h2>
  <p class="intro">The level of injury determines which organs stay connected to the brain; the respiratory and circulatory effects become more severe as the lesion rises. [[K1 s. 216–217]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Change the injury level: which muscles lose their nerve supply, and which sympathetic outflow is interrupted?</h3></div>
    <div data-viz="f50_duzey"></div>
    <p class="viz-cap" aria-live="polite"><b>Level C6.</b> The diaphragm is not directly affected (phrenic nerve C3–C5), but the intercostals are paralysed; because it is above T6 and T1, neurogenic shock and bradycardia are expected. Move the level. [[K1 s. 216–217]]</p>
    <p class="viz-foot">Model: the threshold levels (C3, C5, T1, T6, T8) and the fall in vital capacity of up to 50% are from the book [[K1 s. 216–217]]; transitions are drawn in steps.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Respiration.</b> Respiratory failure is common, and respiratory complications are the most frequent cause of death. Above T8, intercostal paralysis removes the “bucket-handle” movement, leaving inspiration to the diaphragm alone. Loss of intercostal tone reduces the outward spring of the chest wall; FRC falls because it is the volume at which the elastic recoil of the lung inwards equals this outward spring. Below C5 the diaphragm is not directly affected, but the chest wall, having lost its tone, is drawn inwards as the diaphragm contracts (paradoxical movement); vital capacity falls by up to 50%. At C3 and above all the respiratory muscles are paralysed: immediate ventilatory support is required, and often long-term mechanical ventilation or phrenic nerve stimulation. [[K1 s. 216–217]]</p>
    <p>Paralysis of the external intercostal and abdominal muscles markedly reduces forced expiratory flows: FEV₁ falls greatly, cough is severely impaired and secretions cannot be cleared. Weak inspiration causes basal atelectasis, low compliance and V̇/Q̇ mismatch; low lung volume reduces surfactant production, lowering compliance further and increasing the work of breathing. In cervical injury, neurogenic pulmonary oedema of unclear mechanism rarely develops. [[K1 s. 217]]</p>
    <p><b>Circulation.</b> The effects arise from sympathetic interruption. Above T6, sympathetic outflow to the systemic arterioles is cut: arteriolar vasodilatation causes hypotension (neurogenic shock); with venodilatation, venous pooling increases the risk of thromboembolism and, by reducing venous return, worsens the hypotension. Above T1, the sympathetic cardioaccelerator nerves are interrupted and unopposed parasympathetic activity causes bradycardia. Because cardiac output cannot be raised by heart rate, stroke volume must be maintained with adequate preload: hypovolaemia is poorly tolerated after a high spinal cord injury. [[K1 s. 217]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-diger">
  <h2>Nervous, digestive and metabolic effects</h2>
  <p class="intro">Below the level, motor, sensory and autonomic fibres are interrupted; the picture of the first days changes over the following weeks. [[K1 s. 217]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The weeks after injury</h3></div>
    <div data-viz="f50_zaman"></div>
    <p class="viz-cap" aria-live="polite"><b>First day · Spinal shock.</b> Flaccid paralysis and loss of reflexes below the level. Advance the time or touch a system. [[K1 s. 217]]</p>
    <p class="viz-foot">Schematic timeline; only “3 weeks” is from the book [[K1 s. 217]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Peripheral nervous system.</b> Within 3 weeks after spinal shock, spastic paralysis and brisk reflexes develop. Below the level there is no somatic or visceral sensation. [[K1 s. 217]]</p>
    <p><b>Digestive system.</b> The enteric nervous system is semi-autonomous but is affected by the sudden interruption of sympathetic fibres: the parasympathetic action of the vagus is left unopposed. Delayed gastric emptying and paralytic ileus are common; abdominal distension can further impair ventilation. In a high lesion, unless gastric protection is given (e.g. with an H₂ receptor antagonist such as ranitidine), gastric ulceration is almost inevitable because of unopposed vagal acid secretion. Because the sensation of defaecation is lost, constipation develops; regular laxatives and bowel care are important to prevent faecal impaction. [[K1 s. 217]]</p>
    <p><b>Metabolism.</b> Loss of sympathetic outflow below the level impairs thermoregulation: dilatation of the skin arterioles causes heat loss, and because sweating is impaired, overheating can cause hyperthermia. Hyperglycaemia from the stress response is common; blood glucose should be kept under control to prevent hyperglycaemia from worsening ischaemic cord injury. [[K1 s. 217–218]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Ranitidine was withdrawn from the market in many countries in 2020 because of contamination with the probable carcinogen NDMA. Gastric protection today is given with another H₂ antagonist (e.g. famotidine) or a proton pump inhibitor.</div>
</section>

<section class="wrap blk ders-sec" id="d50-eksik">
  <h2>Common patterns of incomplete injury</h2>
  <p class="intro">In incomplete injury the cord is partially damaged and some motor and sensory function remains below the level; the site of the damage in cross-section determines the signs. [[K1 s. 218]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four patterns: damage on the section, signs in the clinic</h3></div>
    <div data-viz="f50_eksik"></div>
    <p class="viz-cap" aria-live="polite"><b>Anterior spinal artery syndrome.</b> The dorsal columns are preserved; all other motor and sensory function is lost. Choose a pattern. [[K1 s. 218]]</p>
    <p class="viz-foot">Schematic sections (inspired by Figure 50.4); for the cauda equina, nerve roots rather than the cord are drawn.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The anterior spinal artery and Brown-Séquard syndromes were described above. <b>Central cord syndrome</b> is the most common incomplete injury: it usually occurs in an elderly patient with cervical spondylosis after hyperextension of the neck, sometimes in a young patient after high-energy trauma. Below the lesion there is weakness of the upper and lower limbs, variable sensory loss and frequent autonomic dysfunction (especially of the bladder). It is now thought to be caused by selective axonal damage in the lateral columns at the level of injury, with relative sparing of the grey matter. [[K1 s. 218–219]]</p>
    <p><b>Cauda equina syndrome</b> is not strictly a spinal cord injury but resembles one. In the adult the cord ends at L1/2 and gives rise to the “horse’s tail” formed by the L1–S5 roots; a lesion at L2 and below compresses these roots, not the cord, that is, the sensory afferents, the parasympathetic fibres and the lower motor neurones. Typical picture: severe leg weakness, with sensation at least partly preserved; the most common sensory disturbance is saddle anaesthesia (anus, buttocks, perineum, genital region); autonomic dysfunction is very common, and urinary retention is almost always present. [[K1 s. 219]]</p>
    <p>The most common cause is acute central intervertebral disc herniation, a surgical emergency requiring lumbar discectomy; others are metastasis, trauma and epidural abscess. What matters to the anaesthetist: an association with continuous spinal anaesthesia through a small-bore spinal catheter; it is unclear whether this was due to the hyperbaric 5% lidocaine used or to small amounts of neurotoxic chlorhexidine mixing into the CSF. [[K1 s. 219]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In central cord syndrome the weakness is typically markedly worse in the upper limbs than in the lower limbs. The book does not state this distinction, but it is the key clue to the clinical diagnosis.</div>
</section>

<section class="wrap blk ders-sec" id="d50-yonetim">
  <h2>Initial management of acute spinal cord injury</h2>
  <p class="intro">The mechanical part of the damage (e.g. axonal damage from rotational and shearing forces) is irreversible; the aim of treatment is to prevent secondary spinal cord damage. [[K1 s. 219]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The secondary damage chain and the suxamethonium clock</h3></div>
    <div data-viz="f50_sekonder"></div>
    <p class="viz-cap" aria-live="polite"><b>Spinal cord ischaemia</b> is the most common cause of secondary damage: systemic hypoxaemia or spinal cord hypoperfusion. Touch a cause or move the time since injury. [[K1 s. 219–220]]</p>
    <p class="viz-foot">Schematic cause–effect diagram; 24 hours and PaO₂ &gt; 10 kPa are from the book [[K1 s. 220]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Multiple injuries are common in the trauma patient: 25% of cervical spine injuries are accompanied by traumatic brain injury. Anaesthetic management often begins in the resuscitation room of the emergency department, and increasingly in the pre-hospital setting; with the ABCDE approach the life-threatening problem is treated first, and immobilisation is maintained whenever spinal trauma is suspected. The cervical spine is traditionally immobilised with a rigid collar, sandbags on either side of the head and straps securing the head to a backboard, and the thoracic and lumbar spine by keeping the patient flat and still on a level surface; when moving the patient the spine is kept in line by “log-rolling”. The routine rigid collar is now being questioned: it delays transfer, may not immobilise if poorly fitted, and in some fracture types can increase cord damage; it also makes laryngoscopy much more difficult and creates a risk of hypoxaemia at induction. [[K1 s. 219]]</p>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Step</th><th>Points specific to spinal cord injury</th></tr></thead>
      <tbody>
        <tr><td><b>A · Airway</b></td><td><i>Head tilt</i> can worsen the fracture; jaw thrust is considered safer. High-flow O₂ for the conscious patient, intubation and ventilation for the unconscious; if intubation will be needed, do it early. Difficult intubation is expected: inadequate positioning, RSI with cricoid pressure, manual in-line stabilisation of the cervical spine (MILS), maxillofacial injury, blood and debris in the mouth. Because of the possibility of a skull base fracture, nasal intubation and high-flow nasal O₂ are not used.</td></tr>
        <tr><td><b>Induction</b></td><td>The risk of aspiration requires RSI; if cricoid pressure impairs the laryngoscopic view, the threshold to release it is kept low, because avoiding hypoxaemia at induction is more important than anything else. The best agent is debated; in trauma a cardiostable drug (e.g. ketamine) may be needed. Suxamethonium can be used for the initial RSI; 24 hours after the injury it is contraindicated: depolarisation of newly formed extrajunctional acetylcholine receptors markedly raises plasma K⁺ (Chapter 53). If head injury is suspected, the sympathetic response to laryngoscopy is suppressed so that ICP does not rise (e.g. with a fast-acting, potent opioid).</td></tr>
        <tr><td><b>B · Breathing</b></td><td>In the acute phase PaO₂ is kept &gt; 10 kPa. Associated chest injuries (flail chest, haemothorax) are dealt with immediately. The respiratory effects of cervical injury make hypoxaemia particularly common; if the conscious patient cannot oxygenate adequately or becomes hypercapnic, intubation and ventilation are required.</td></tr>
        <tr><td><b>C · Circulation</b></td><td>To reduce secondary ischaemic damage, hypovolaemia is treated immediately with fluid. In trauma the most likely cause of hypotension is bleeding: the source is sought clinically and radiologically (chest and pelvic X-ray, abdominal ultrasound, CT). Hypotension with bradycardia may be due to the unopposed parasympathetic innervation of the heart: atropine or glycopyrronium is given.</td></tr>
        <tr><td><b>D · Disability (neurological status)</b></td><td>Level of consciousness by GCS or AVPU (alert, responds to voice, responds to pain, unresponsive), pupil size and light response, tendon reflexes. In a patient with impaired consciousness, imaging of both the brain and the spine is almost always required.</td></tr>
        <tr><td><b>E · Everything else</b></td><td>Plasma glucose and electrolytes are checked and corrected. Once the patient is stable, a full secondary survey includes log-rolling the patient to examine the spine and flanks and assess anal tone. Hypothermia is common (prolonged exposure at the scene, cold IV fluid and blood, undressing for examination): the patient is kept warm.</td></tr>
      </tbody>
    </table></div>
    <p class="small muted">[[K1 s. 219–220]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in the MTF: the levels at which the cord ends, the number of segments and the enlargements, what the tracts in cross-section carry, arterial territories and the artery of Adamkiewicz, where the DCML and spinothalamic pathways cross, the 90%/10% division of the corticospinal fibres, α- and γ-motor neurones, patterns of dissociated sensory loss and incomplete injury, the level thresholds (C3, C5, T1, T6, T8), spinal and neurogenic shock, the 24-hour limit for suxamethonium. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz50-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz50-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz50-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d50-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>“Draw a cross-section of the spinal cord and show the main tracts and its blood supply. Why are respiration and circulation impaired in a patient with a complete spinal cord injury at C6, and what would you consider in the initial anaesthetic management?”</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Anatomy.</b> Foramen magnum to L1/2 (≈ L3 in the neonate); 31 segments; H-shaped grey matter, thoracic lateral horn (preganglionic sympathetic); ascending and descending tracts in the white matter. [[K1 s. 211]]</li>
    <li><b>Tracts.</b> Dorsal columns: proprioception, vibration, two-point discrimination; spinothalamic: pain, temperature, crude touch, pressure; spinocerebellar; corticospinal (UMN → α-motor neurone in the ventral horn); extrapyramidal: posture and tone. [[K1 s. 211–212]]</li>
    <li><b>Decussation.</b> DCML in the medulla, spinothalamic in the cord (anterior commissure), 90% of the corticospinal fibres in the pyramids; hence dissociated sensory loss and the Brown-Séquard pattern. [[K1 s. 213–216]]</li>
    <li><b>Blood supply.</b> Anterior spinal artery the anterior two thirds (everything except the dorsal columns), two posterior spinal arteries the posterior third; radicular support is essential, the largest being Adamkiewicz (left, T8–L1); in ASA syndrome the dorsal columns are spared. [[K1 s. 212–213]]</li>
    <li><b>Respiration at C6.</b> The diaphragm works (C3–C5) but the intercostals are paralysed: no bucket-handle movement, FRC falls, with paradoxical movement VC falls by up to 50%; FEV₁ and cough are impaired; atelectasis, reduced compliance, V̇/Q̇ mismatch. [[K1 s. 216–217]]</li>
    <li><b>Circulation and other systems at C6.</b> Above T6 neurogenic shock (vaso- and venodilatation), above T1 bradycardia; maintain preload. Spinal shock, ileus, ulcer prophylaxis, impaired thermoregulation, hyperglycaemia. [[K1 s. 217–218]]</li>
    <li><b>Initial management.</b> The aim is to prevent secondary damage; ABCDE and spinal immobilisation; jaw thrust, MILS, difficult intubation, no nasal route; RSI, cardiostable agent, no suxamethonium after 24 hours; PaO₂ &gt; 10 kPa; in hypotension look for bleeding first, in bradycardia atropine/glycopyrronium; keep warm. [[K1 s. 219–220]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends beginning the answer with a diagram [[S6 s. 11]]. Draw the H-shaped grey matter inside an oval section; mark the dorsal columns behind (gracile medial, cuneate lateral), the lateral corticospinal and spinothalamic tracts laterally, and the anterior corticospinal tract in front. Separate the anterior two thirds as the hatched “anterior spinal artery” and the posterior third as “posterior spinal arteries”. [[K1 s. 211–212]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is pain lost on the opposite side in Brown-Séquard syndrome? How does paraplegia occur after aortic aneurysm repair, and which sensation is preserved? How do C3 and C6 injuries differ in respiration? What is the difference between spinal shock and neurogenic shock? Why is suxamethonium dangerous after 24 hours? All the answers are in the sections above. [[K1 s. 212–220]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d50-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In the adult the cord ends at L1/2 (≈ L3 in the neonate) and CSF extends to ≈ S2; there are 31 segments, with enlargements at C4–T1 and L2–S3. [[K1 s. 211]]</li>
    <li>The dorsal columns carry fine sensation, the spinothalamic tracts pain and temperature, and the corticospinal tracts the axons of the upper motor neurone. [[K1 s. 211–212]]</li>
    <li>The anterior spinal artery supplies everything except the dorsal columns; its occlusion causes paraplegia, loss of pain and temperature, and bladder and bowel dysfunction, with proprioception and vibration preserved. [[K1 s. 212–213]]</li>
    <li>The DCML crosses in the medulla and the spinothalamic pathway in the cord: the dissociated sensory loss of Brown-Séquard, syringomyelia and lateral medullary syndrome arises from this. [[K1 s. 213–215]]</li>
    <li>90% of corticospinal fibres cross in the pyramids; the α-motor neurone stimulates extrafusal and the γ-motor neurone intrafusal fibres. [[K1 s. 215–216]]</li>
    <li>Thresholds: C3 and above all the respiratory muscles, above T8 the intercostals, above T6 neurogenic shock, above T1 bradycardia; spinal shock turns to spasticity in 3 weeks. [[K1 s. 216–217]]</li>
    <li>Central cord syndrome is the most common incomplete injury; in cauda equina syndrome saddle anaesthesia and urinary retention stand out. [[K1 s. 218–219]]</li>
    <li>The aim of initial management is to prevent secondary ischaemic damage: immobilisation, PaO₂ &gt; 10 kPa, correction of hypovolaemia; after 24 hours suxamethonium is contraindicated. [[K1 s. 219–220]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="50"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/49">← Chapter 49 · Intracranial pressure and head injury</a>
    <a href="#/dersler/fizyoloji/51">Next: Chapter 51 · Resting membrane potential →</a>
  </nav>
</section>`,
};
