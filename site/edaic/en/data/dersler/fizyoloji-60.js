/* Fizyoloji Bölüm 60 · Ağrı fizyolojisi (K1 İngilizce baskı s. 272–275).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz60-1'] = {
  no: 1, kok: 'Regarding the definition and classification of pain and nociceptors:', kagit: 'Paper A · physiology, Chapter 60', kaynak: '[[K1 s. 272]]',
  onermeler: [
    { t: 'Nociception is the brain\'s interpretation of noxious signals as an unpleasant experience.', d: false, n: 'False. This is the definition of pain; nociception is the encoding of noxious signals into action potentials and their transmission from the periphery to the CNS. [[K1 s. 272]]' },
    { t: 'Chronic pain is now defined as pain that persists beyond the expected healing time after tissue injury.', d: true, n: 'True. This definition has replaced the old, arbitrary 12-week limit. [[K1 s. 272]]' },
    { t: 'A nociceptor is an encapsulated, myelinated mechanoreceptor.', d: false, n: 'False. A nociceptor is a free, unmyelinated nerve ending. [[K1 s. 272]]' },
    { t: 'At the site of tissue injury, serotonin is released from platelets in response to vascular damage.', d: true, n: 'True. Histamine, in contrast, is released from mast cells. [[K1 s. 272]]' },
    { t: 'Visceral pain is sharp and well localised.', d: false, n: 'False. Visceral pain is dull, diffuse and poorly localised; it is superficial (cutaneous) pain that is sharp and well localised. [[K1 s. 272]]' },
  ],
};
VERI.sorular['fiz60-2'] = {
  no: 2, kok: 'Regarding pain fibres and pathways:', kagit: 'Paper A · physiology, Chapter 60', kaynak: '[[K1 s. 272–273]]',
  onermeler: [
    { t: 'C fibres are unmyelinated, with conduction velocities of 0.5–4.0 m/s.', d: true, n: 'True. Small-diameter, unmyelinated axons conduct slowly; they carry the dull, poorly localised second pain. [[K1 s. 272–273]]' },
    { t: 'Aδ fibres respond to thermal, mechanical and chemical stimuli; C fibres respond only to mechanical and thermal stimuli.', d: false, n: 'False. It is the other way round: Aδ fibres transmit signals in response to mechanical and thermal stimuli. C fibres do so in response to thermal, mechanical and chemical stimuli. [[K1 s. 272]]' },
    { t: 'The first-order neuron synapses in the substantia gelatinosa (lamina II) or nucleus proprius (laminae III–V) of the dorsal horn.', d: true, n: 'True. The neurotransmitter at this synapse is substance P. [[K1 s. 273]]' },
    { t: 'The second-order neuron of the spinothalamic tract ascends to the brainstem on the same side without crossing.', d: false, n: 'False. The second-order neuron crosses in the anterior commissure and ascends to the thalamus in the contralateral spinothalamic tract. [[K1 s. 273]]' },
    { t: 'Pain and temperature signals from the face reach the spinal part of the trigeminal nucleus.', d: true, n: 'True. The main trigeminal nucleus receives touch and proprioception from the face and mouth, and the mesencephalic nucleus receives jaw proprioception. [[K1 s. 273]]' },
  ],
};
VERI.sorular['fiz60-3'] = {
  no: 3, kok: 'Regarding pain modulation and pathological pain:', kagit: 'Paper A · physiology, Chapter 60', kaynak: '[[K1 s. 273–275]]',
  onermeler: [
    { t: 'Opioid receptors are ion-channel receptors.', d: false, n: 'False. The μ, κ and δ opioid receptors are G protein-coupled receptors. [[K1 s. 273]]' },
    { t: 'Opioid receptor stimulation reduces substance P release by decreasing Ca²⁺ entry into the presynaptic terminal.', d: true, n: 'True. The other mechanism is opening of postsynaptic K⁺ channels, which hyperpolarises the second-order neuron. [[K1 s. 274]]' },
    { t: 'The descending inhibitory pathway arises from the periaqueductal grey matter and descends through the raphe nuclei in the medulla to the dorsal horn.', d: true, n: 'True. Its main neurotransmitters are thought to be serotonin and noradrenaline. [[K1 s. 274]]' },
    { t: 'Allodynia is an increased pain response to a stimulus that normally causes pain.', d: false, n: 'False. That is hyperalgesia; allodynia is the perception of a stimulus that does not normally cause pain (light touch, a cool breeze) as painful. [[K1 s. 275]]' },
    { t: 'In complex regional pain syndrome, the density of the underlying bone in the affected limb increases.', d: false, n: 'False. Osteoporosis develops in the underlying bone. [[K1 s. 275]]' },
  ],
};

const D60_NAV = [
  ['d60-tanim', 'Definition and classification'], ['d60-nosiseptor', 'Nociceptors and fibres'], ['d60-yollar', 'Pain pathways'],
  ['d60-kapi', 'Segmental inhibition'], ['d60-opioid', 'Endogenous opioids'], ['d60-inen', 'Descending inhibition'],
  ['d60-hiper', 'Hyperalgesia and allodynia'], ['d60-noropatik', 'Neuropathic pain'], ['d60-krps', 'Sympathetic system and CRPS'],
  ['d60-p1', 'Part I'], ['d60-p2', 'Part II'], ['d60-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/60'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 60', baslik: 'Physiology of pain',
  lede: 'A nociceptor converts a noxious stimulus into an action potential. Two types of fibre and the spinothalamic tract carry the signal to the cortex. The spinal cord and brainstem modulate the signal along the way, and the brain perceives pain. [[K1 s. 272–274]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D60_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d60-tanim">
  <h2>Pain, nociception and classification</h2>
  <p class="intro">Pain is a perception, whereas nociception is the transmission of signals on which that perception is based. [[K1 s. 272]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Classes of pain</h3></div>
    <div data-viz="f60_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Two axes.</b> Acute/chronic by duration, nociceptive/neuropathic by origin. Tap a box. [[K1 s. 272]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The International Association for the Study of Pain (IASP) defines pain as an unpleasant sensory and emotional experience associated with, or described in terms of, actual or potential tissue damage. <b>Nociception</b> is the encoding of noxious signals into action potentials and their transmission from the periphery to the CNS; <b>pain</b> is the perception that arises when the brain interprets these signals. [[K1 s. 272]]</p>
    <p>Acute pain used to be defined as lasting &lt;12 weeks and chronic pain as lasting &gt;12 weeks. In place of this arbitrary limit, chronic pain is now defined as pain that persists beyond the expected healing time after tissue injury. [[K1 s. 272]]</p>
    <div class="note plain" style="margin-top:10px"><b>Atlas note.</b> The IASP definition was updated in 2020: "an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage". The book gives the old (1979) definition.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-nosiseptor">
  <h2>Nociceptors and pain fibres</h2>
  <p class="intro">A nociceptor is a free, unmyelinated nerve ending that initiates an action potential in response to stimuli produced by cell damage; the signal is carried by fast Aδ and slow C fibres. [[K1 s. 272]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Injury, mediators and pain at two speeds</h3></div>
    <div data-viz="f60_lifler"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Injury.</b> Damaged cells release K⁺, mast cells release histamine and platelets release serotonin; with inflammation bradykinin rises and leukotrienes and prostaglandins are synthesised. Press "Play". [[K1 s. 272]]</p>
    <p class="viz-foot">Model: the velocities are the values given in the book (Aδ ≈ 20 m/s, C 0.5–4.0 m/s); the distance and time scales are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Aδ fibre</th><th>C fibre</th></tr></thead>
    <tbody>
      <tr><td><b>Stimulus</b></td><td>Mechanical, thermal</td><td>Thermal, mechanical, chemical</td></tr>
      <tr><td><b>Axon</b></td><td>Myelinated, thicker than C</td><td>Unmyelinated, thin</td></tr>
      <tr><td><b>Conduction velocity</b></td><td>≈ 20 m/s</td><td>0.5–4.0 m/s</td></tr>
      <tr><td><b>Pain</b></td><td>First pain: sharp, well localised</td><td>Subsequent dull, poorly localised pain</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">For fibre classification see Chapter 52. [[K1 s. 272–273]]</p>
</section>

<section class="wrap blk ders-sec" id="d60-yollar">
  <h2>Pain pathways: spinothalamic and trigeminal</h2>
  <p class="intro">Pain reaches the cortex through three neurons: the first-order neuron synapses in the dorsal horn (in the trigeminal nucleus for the face), the second-order neuron crosses and ascends to the thalamus, and the third-order neuron goes to the somatosensory cortex. [[K1 s. 273]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From nociceptor to cortex, step by step</h3></div>
    <div data-viz="f60_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · First-order neuron.</b> A C or Aδ fibre brings the signal to the substantia gelatinosa (Rexed lamina II) or nucleus proprius (laminae III, IV, V) of the dorsal horn. Press "Next". [[K1 s. 273]]</p>
    <p class="viz-foot">Schematic section of spinal cord and brain; lamina boundaries and the positions of the tracts are representative. The spinothalamic tract is also covered in Chapter 50.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Spinothalamic pathway:</b> the neurotransmitter between the first- and second-order neurons is substance P. The second-order neuron crosses to the opposite side in the anterior commissure, ascends along the spinal cord in the spinothalamic tract and synapses with the third-order neuron in the thalamus. [[K1 s. 273]]</p>
    <p><b>Trigeminal pathway:</b> sensation from the face travels mostly in the trigeminal nerve, and a few fibres from the oropharynx and ear travel in the facial, glossopharyngeal and vagus nerves. All of them synapse in the trigeminal nucleus (the equivalent of the dorsal horn of the spinal cord); substance P is thought to be the mediator here as well. The three parts of the nucleus, which extends from the medulla to the midbrain, receive different sensations (in the figure). The second-order neurons cross immediately and ascend to the thalamus, and the third-order neurons go to the somatosensory cortex. [[K1 s. 273]]</p>
    <div class="note plain" style="margin-top:10px"><b>Atlas note.</b> The book also calls the trigeminal nucleus the "Gasserian ganglion"; this is an error. The Gasserian (trigeminal) ganglion is the peripheral sensory ganglion that contains the cell bodies of the first-order neurons; it is not the nucleus in the brainstem.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-kapi">
  <h2>Pain modulation and segmental inhibition</h2>
  <p class="intro">The intensity of pain does not always match the severity of the injury: soldiers with severe battle wounds may feel little pain, yet traumatic amputation of a limb will certainly stimulate nociceptors. So the signal reaching the brain is modulated on the way, by three mechanisms: segmental inhibition, the endogenous opioid system and descending inhibition. [[K1 s. 273]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Gate control theory (1965)</h3></div>
    <div data-viz="f60_kapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Gate open.</b> When only the C fibre is firing, the second-order neuron passes the signal to the spinothalamic tract. Increase the activity of the mechanoreceptor fibre. [[K1 s. 273–274]]</p>
    <p class="viz-foot">Schematic model of the theory; the theory is now largely discredited. Firing levels are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Rubbing a wound, or applying heat or ice, reduces pain; this observation led to the gate control theory in 1965. At that time, pain was thought to be carried only by C fibres, and touch, pressure and vibration by Aδ fibres. According to the theory, the two fibres converge on the same second-order neuron, and as Aδ activity increases, transmission of pain signals from the C fibre decreases. [[K1 s. 273]]</p>
    <p>The theory was largely disproved when interneurons carrying only Aδ nociceptive signals were found. Even so, other segmental mechanisms may exist: transcutaneous electrical nerve stimulation (TENS) reduces pain in some patients by stimulating Aδ fibres with skin electrodes. [[K1 s. 273]]</p>
    <div class="note plain" style="margin-top:10px"><b>Atlas note.</b> In the original theory of Melzack and Wall, the fibres that close the gate are the large-diameter myelinated Aβ mechanoreceptor fibres, and TENS also mainly stimulates Aβ fibres. Aδ fibres are thinly myelinated; the book's wording "large-diameter" is not correct when they are compared with Aβ.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-opioid">
  <h2>The endogenous opioid system</h2>
  <p class="intro">Stimulation of opioid receptors reduces transmission between the first- and second-order neurons, that is, it blocks pain transmission. [[K1 s. 273–274]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Opioid action at the dorsal horn synapse</h3></div>
    <div data-viz="f60_opioid"></div>
    <p class="viz-cap" aria-live="polite"><b>No opioid.</b> The action potential reaches the presynaptic terminal, Ca²⁺ enters, substance P is released and the second-order neuron fires. Add the opioid. [[K1 s. 273–274]]</p>
    <p class="viz-foot">Schematic synapse; the numbers of ions and vesicles are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Opioid receptors are found throughout the CNS, especially in the periaqueductal grey matter (PAG), the ventral medulla and the spinal cord. Their three classes (μ, κ, δ) are G protein-coupled receptors; the endogenous ligands are the enkephalins, endorphins and dynorphin. There are two ways of acting: opening postsynaptic K⁺ channels to hyperpolarise the second-order neuron, and blocking Ca²⁺ entry into the presynaptic terminal to reduce substance P release. [[K1 s. 273–274]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-inen">
  <h2>Descending inhibition</h2>
  <p class="intro">Neurons descending from the brainstem to the spinal cord suppress the synapse between the first- and second-order neurons and so reduce the perception of pain. [[K1 s. 274]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>PAG → raphe magnus → dorsal horn</h3></div>
    <div data-viz="f60_inen"></div>
    <p class="viz-cap" aria-live="polite"><b>Pathway off.</b> The nociceptive signal passes fully from the first-order to the second-order neuron and on to the third-order neuron. Press "Activate descending pathway". [[K1 s. 274]]</p>
    <p class="viz-foot">Schematic; the magnitudes of the drug effects are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>PAG neurons descend through the raphe nuclei in the medulla (raphe magnus) to the dorsal horn and influence the activity of the ascending second-order neurons. Their main neurotransmitters are thought to be serotonin and noradrenaline. This partly explains the analgesic effect of selective serotonin reuptake inhibitors and tricyclic antidepressants; the analgesia of the α2-adrenergic agonist clonidine is also thought to result from its enhancing the activity of this pathway. [[K1 s. 274]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-hiper">
  <h2>Hyperalgesia and allodynia</h2>
  <p class="intro">In hyperalgesia a painful stimulus hurts more; in allodynia a non-painful stimulus hurts. [[K1 s. 275]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Injured skin, its surroundings and the stimulus</h3></div>
    <div data-viz="f60_hiper"></div>
    <p class="viz-cap" aria-live="polite"><b>Injured area · painful stimulus.</b> The threshold of the sensitised nociceptors is lowered; there is more pain than in normal skin: primary hyperalgesia. Choose an area and a stimulus. [[K1 s. 275]]</p>
    <p class="viz-foot">Model: the pain levels are qualitative and representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Primary hyperalgesia</b> occurs in the injured tissue (such as sunburnt skin): substance P, bradykinin and histamine sensitise the nociceptors and lower the action potential threshold. <b>Secondary hyperalgesia</b> occurs in the tissue around the injury: stimulated second-order neurons release more substance P, calcitonin gene-related peptide (CGRP) and glutamate and sensitise neighbouring second-order neurons. Because the spinal cord and brain are somatotopically organised, these neighbours correspond to the tissue surrounding the injury. [[K1 s. 275]]</p>
    <p>Hyperalgesia may protect the injured tissue from further damage; allodynia has no benefit. Light touch or a cool breeze may be perceived as pain; allodynia is a common feature of neuropathic pain conditions such as trigeminal neuralgia. The mechanism is unclear; one possible explanation is rewiring of the spinal cord circuitry, with nociceptor interneurons and mechanoreceptor interneurons changing places. [[K1 s. 275]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-noropatik">
  <h2>Neuropathic pain</h2>
  <p class="intro">Neuropathic pain is pain caused by a lesion or disease of the somatosensory nervous system; it arises not from stimulation of nociceptors but from damage to the neuron itself. [[K1 s. 272, 275]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How does a damaged nerve fire spontaneously?</h3></div>
    <div data-viz="f60_noropati"></div>
    <p class="viz-cap" aria-live="polite"><b>Diabetic neuropathy.</b> Ischaemia of the myelinated fibre causes demyelination; the exposed axon generates ectopic action potentials, perceived as stabbing or burning pain. [[K1 s. 275]]</p>
    <p class="viz-foot">Schematic; firing frequencies are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The source may be peripheral or central. The PNS may be affected by diabetes, infections such as herpes zoster, or cancer invasion, and the CNS by multiple sclerosis or spinal cord injury. Nociceptive pain is usually sharp or aching; neuropathic pain is episodic, like an electric shock, or burning, and abnormal sensations such as paraesthesia and allodynia are common. [[K1 s. 275]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-krps">
  <h2>The sympathetic nervous system and complex regional pain syndrome</h2>
  <p class="intro">Tissue trauma damages the sympathetic nerves as well as the somatic nerves; in a small number of patients, chronic sympathetic dysfunction of unknown cause develops, namely complex regional pain syndrome (CRPS). [[K1 s. 275]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The affected limb in CRPS</h3></div>
    <div data-viz="f60_krps"></div>
    <p class="viz-cap" aria-live="polite"><b>Five findings</b> are seen at the site of injury. Tap a finding. [[K1 s. 275]]</p>
    <p class="viz-foot">Schematic comparison of the affected and healthy limbs.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Findings: vasomotor changes (the limb is warmer or colder than the opposite side), sudomotor changes (in the book sweating decreases; clinically it may also increase), reduced hair and nail growth, osteoporosis of the underlying bone, and neuropathic pain in which hyperalgesia and allodynia are common. The role of the sympathetic system in acute pain is controversial (Chapter 59). [[K1 s. 275]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: the difference between pain and nociception, acute/chronic and nociceptive classes, mediators and their sources, properties of Aδ and C fibres, synapses of the spinothalamic and trigeminal pathways, gate theory, sites and mechanisms of action of opioid receptors, neurotransmitters of descending inhibition, definitions of hyperalgesia and allodynia, and the findings of neuropathic pain and CRPS. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz60-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz60-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz60-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d60-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"When a nail goes into your foot, how does the pain signal reach your brain? How is this signal modulated on the way?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definitions.</b> IASP definition of pain; nociception is signal transmission, pain is the brain's interpretation. [[K1 s. 272]]</li>
    <li><b>Nociceptor.</b> Free, unmyelinated ending; K⁺, histamine, bradykinin, leukotrienes and prostaglandins, serotonin. [[K1 s. 272]]</li>
    <li><b>Fibres.</b> Aδ myelinated, ≈ 20 m/s, first sharp pain; C unmyelinated, 0.5–4.0 m/s, dull second pain. [[K1 s. 272–273]]</li>
    <li><b>Pathway.</b> First-order neuron → lamina II or III–V, substance P → second-order neuron crosses in the anterior commissure, spinothalamic tract → thalamus → third-order neuron → somatosensory cortex. Trigeminal nucleus for the face. [[K1 s. 273]]</li>
    <li><b>Segmental inhibition.</b> Rubbing, heat, ice; gate theory (1965) and why it was disproved; TENS. [[K1 s. 273]]</li>
    <li><b>Opioids.</b> PAG, ventral medulla, spinal cord; μ, κ, δ, G protein-coupled; postsynaptic K⁺ channels open, presynaptic Ca²⁺ entry decreases. [[K1 s. 273–274]]</li>
    <li><b>Descending inhibition.</b> PAG → raphe magnus → dorsal horn; serotonin and noradrenaline; SSRIs, tricyclics, clonidine. [[K1 s. 274]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a section of the spinal cord: the synapse between the first- and second-order neurons in the dorsal horn, crossing in the anterior commissure, the ascending spinothalamic tract, the thalamus and the cortex. Add the descending PAG → raphe magnus pathway to the synapse from above, and the pre/postsynaptic effect of the opioid receptor. [[K1 s. 273–274]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Compare Aδ and C fibres. Why was the gate theory disproved? What is the difference between hyperalgesia and allodynia? How does neuropathic pain arise? What are the findings of CRPS? All the answers are in the sections above. [[K1 s. 272–275]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Nociception is the encoding and transmission of the signal, and pain is the brain's perception of it; chronic pain is pain that persists beyond the expected healing time. [[K1 s. 272]]</li>
    <li>Nociceptive pain is superficial, deep or visceral; neuropathic pain arises from damage to the neuron itself. [[K1 s. 272]]</li>
    <li>Aδ: myelinated, ≈ 20 m/s, first pain; C: unmyelinated, 0.5–4.0 m/s, dull second pain. [[K1 s. 272–273]]</li>
    <li>Three-neuron pathway: dorsal horn (substance P) → crossing → spinothalamic tract → thalamus → cortex; trigeminal nucleus for the face. [[K1 s. 273]]</li>
    <li>Modulation: segmental inhibition (gate theory largely disproved), opioids (K⁺ channels open, Ca²⁺ entry decreases), descending inhibition (serotonin, noradrenaline). [[K1 s. 273–274]]</li>
    <li>Primary hyperalgesia is nociceptor sensitisation in the injured tissue, secondary hyperalgesia reflects sensitisation of second-order neurons that represent the surrounding tissue; in allodynia a non-painful stimulus hurts. [[K1 s. 275]]</li>
    <li>Neuropathic pain: ectopic firing in demyelinated axons and in irregularly sprouting endings; CRPS: vasomotor, sudomotor and trophic changes, osteoporosis, neuropathic pain. [[K1 s. 275]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="60"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/59">← Chapter 59 · Autonomic nervous system</a>
    <a href="#/dersler/fizyoloji/ek60">Next: Extra lesson · Peripheral mechanisms of pain →</a>
  </nav>
</section>`,
};
