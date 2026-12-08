/* Fizyoloji Ek ders (Bölüm 45 ardından) · EEG, uyarılmış potansiyeller ve uyku
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 63–65; K1 s. 196 çapraz).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek45.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek45-1'] = {
  no: 1, kok: 'On the generation of the EEG and its frequency bands:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 45', kaynak: '[[K2 s. 63–64]]',
  onermeler: [
    { t: 'EEG potentials arise mainly from action potentials in the axons of pyramidal cells.', d: false, n: 'False. The EEG is the algebraic sum of postsynaptic potentials (EPSPs and IPSPs) in pyramidal cell dendrites that run perpendicular to the cortical surface; the depolarisation of a single neurone is too small to be detected from the scalp. [[K2 s. 63]] [[K1 s. 196]]' },
    { t: 'Alpha waves are 8–13 Hz and are most prominent over the parieto-occipital region of an awake, resting person with the eyes closed.', d: true, n: 'True. Their amplitude is about 50 μV and they are symmetrical over both hemispheres; mental activity or arousal disrupts the alpha rhythm. [[K2 s. 64]]' },
    { t: 'Beta waves disappear when the eyes are closed.', d: false, n: 'False. Beta waves (> 13 Hz, less than 50 μV) are found symmetrically over the frontal region and are not affected by eye closure. [[K2 s. 64]]' },
    { t: 'Impulses from the reticular formation interrupt the rhythmic activity of the thalamus and desynchronise cortical waves.', d: true, n: 'True. The EEG rhythm arises from rhythmic discharges of the thalamic nuclei; reticular input disrupts this rhythm and produces the low-voltage, asynchronous trace of wakefulness. [[K2 s. 63–64]]' },
    { t: 'In adults, theta waves may appear during emotional stress.', d: true, n: 'True. Theta waves (4–8 Hz) occur over the parietal and temporal regions in children; in adults they may appear during emotional stress. [[K2 s. 64]]' },
  ],
};
VERI.sorular['fizek45-2'] = {
  no: 2, kok: 'On the abnormal EEG and cerebral ischaemia:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 45', kaynak: '[[K2 s. 64]]',
  onermeler: [
    { t: 'Critical cerebral blood flow is the flow below which ischaemic EEG changes begin within three minutes.', d: true, n: 'True. This is the book\'s definition; normal CBF is 54 mL/100 g/min. [[K2 s. 64]]' },
    { t: 'In an awake person, critical CBF is about 10 mL/100 g/min.', d: false, n: 'False. In the awake state critical CBF is 18–20 mL/100 g/min; 10 mL/100 g/min is the value under isoflurane anaesthesia. [[K2 s. 64]]' },
    { t: 'At the onset of ischaemia, alpha and beta waves disappear and are replaced by high-voltage delta waves.', d: true, n: 'True. If ischaemia is prolonged, the voltage of the slow waves falls and the EEG may become isoelectric. [[K2 s. 64]]' },
    { t: 'A regional increase in slow-wave activity suggests metabolic encephalopathy.', d: false, n: 'False. A regional increase suggests a focal disorder; in metabolic or infectious encephalopathy, slow-wave activity is increased diffusely. [[K2 s. 64]]' },
    { t: 'Critical CBF is lower under halothane anaesthesia than under isoflurane anaesthesia.', d: false, n: 'False. The reverse is true. Critical CBF is 10 with isoflurane and 18 mL/100 g/min with halothane. [[K2 s. 64]]' },
  ],
};
VERI.sorular['fizek45-3'] = {
  no: 3, kok: 'On evoked potentials, consciousness and sleep:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 45', kaynak: '[[K2 s. 64–65]]',
  onermeler: [
    { t: 'The locus coeruleus is a group of neurones in the pontine reticular formation that use noradrenaline.', d: true, n: 'True. Another group of neurones in the midline of the pons forms the raphe nuclei. [[K2 s. 64]]' },
    { t: 'The amplitude of evoked potentials is greater than that of the background EEG.', d: false, n: 'False. The evoked potential is 1–5 μV and the EEG is 10–20 μV; so the signal can be separated from the noise only by averaging many recordings. [[K2 s. 64]]' },
    { t: 'In the brainstem auditory evoked potential, wave I reflects the auditory nerve, and waves IV and V reflect the midbrain.', d: true, n: 'True. Wave II represents the auditory nucleus and wave III the pontine pathway; recording uses vertex (active) and mastoid (reference) electrodes. [[K2 s. 65]]' },
    { t: 'REM sleep is called paradoxical sleep because the EEG shows waves that are of high voltage and even more synchronous than those in deep sleep.', d: false, n: 'False. The paradox is that, while the person is asleep, the brain shows the asynchronous activity characteristic of wakefulness. [[K2 s. 65]]' },
    { t: 'In slow-wave sleep, peripheral vascular tone, blood pressure, respiratory rate and metabolic rate fall.', d: true, n: 'True. This deep, restful sleep develops with maturation of the nervous system. [[K2 s. 65]]' },
  ],
};

const DEK45_NAV = [
  ['dek45-olusum', 'How the EEG arises'], ['dek45-bant', 'Frequency bands'], ['dek45-iskemi', 'Abnormal EEG'],
  ['dek45-up', 'Evoked potential'], ['dek45-uyku', 'Consciousness and sleep'], ['dek45-p1', 'Part I'], ['dek45-p2', 'Part II'], ['dek45-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek45'] = {
  grup: 'dersler', eyebrow: 'Physiology · Supplementary lesson · after Chapter 45', baslik: 'EEG, evoked potentials and sleep',
  lede: 'Microvolt signals recorded at the scalp show how synchronously the cortex is active. How do wakefulness, sleep, ischaemia and evoked responses change these waves? [[K2 s. 63–65]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK45_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek45-olusum">
  <h2>Where the EEG comes from: synchronous synaptic potentials</h2>
  <p class="intro">The EEG is a recording of the spontaneous electrical activity of the brain; it records not the action potentials of single neurones but the postsynaptic potentials of thousands of pyramidal cells occurring at the same time. [[K2 s. 63]] [[K1 s. 196]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Synchrony increases amplitude</h3></div>
    <div data-viz="fek45_senkron"></div>
    <p class="viz-cap" aria-live="polite">Increase the synchrony and watch the summed wave at the scalp; then switch on the reticular input and see the thalamic rhythm break up. [[K2 s. 63]]</p>
    <p class="viz-foot">Schematic model: each dendrite is drawn as a single oscillation; the amplitude and frequency of the summed wave are examples. The book's range: 0–200 μV, from one oscillation every few seconds to 50 per second and above. [[K2 s. 63]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The current arises from the algebraic sum of excitatory and inhibitory postsynaptic potentials (EPSPs, IPSPs) in the dendrites of superficial pyramidal cells. These dendrites run perpendicular to the cortical surface. These potentials are the response to rhythmic discharges of the thalamic nuclei; impulses from the reticular formation interrupt the rhythm and desynchronise the waves. [[K2 s. 63]] K1 draws an analogy: just as the ECG records the synchronous depolarisation of muscle cells, the EEG with its 19 scalp electrodes records the synchronous activity of groups of neurones; the complexity of this activity makes interpretation difficult. [[K1 s. 196]]</p>
    <p>The EEG is analysed by frequency, amplitude and wave pattern. Three types of activity are distinguished: continuous and rhythmic, transient, and background activity. The normal EEG is generally symmetrical over the two hemispheres. [[K2 s. 63–64]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-bant">
  <h2>Frequency bands: from wakefulness to deep sleep</h2>
  <p class="intro">The awake, attentive brain produces irregular (asynchronous), low-voltage (30–80 μV), high-frequency waves; the brain in deep sleep produces regular (synchronous), high-voltage, low-frequency waves. [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The four bands: where and when?</h3></div>
    <div data-viz="fek45_bant"></div>
    <p class="viz-cap" aria-live="polite">Choose a band: read its frequency and amplitude on the strip, and the region where it is most prominent on the head map. [[K2 s. 64]] [[K1 s. 196]]</p>
    <p class="viz-foot">Schematic trace; the frequency limits and amplitudes are from the book, the waveform is representative. [[K2 s. 64]]</p>
  </div>

  <div class="tbl-wrap" style="margin:14px 0 0">
    <table class="tbl">
      <thead><tr><th>Band</th><th>Frequency</th><th>Where and when?</th></tr></thead>
      <tbody>
        <tr><th>β</th><td>&gt; 13 Hz</td><td>Frontal, symmetrical, &lt; 50 μV; not affected by eye closure. [[K2 s. 64]]</td></tr>
        <tr><th>α</th><td>8–13 Hz</td><td>Parieto-occipital, symmetrical, ≈ 50 μV; in an awake, resting person with the eyes closed. Disrupted by activity or mental arousal. [[K2 s. 64]]</td></tr>
        <tr><th>θ</th><td>4–8 Hz</td><td>Parietal and temporal in children; in adults during emotional stress. [[K2 s. 64]]</td></tr>
        <tr><th>δ</th><td>&lt; 4 Hz</td><td>Deep sleep, severe organic brain disease and infants. [[K2 s. 64]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>For alpha and beta waves to be recorded, the thalamocortical projections must be intact and the reticular input ascending to the thalamus must be functional. According to the book, delta activity in deep sleep probably arises when the cortex is released from the influence of lower centres. [[K2 s. 64]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <p style="margin-top:8px">In general anaesthesia the raw EEG shifts from the fast, low-amplitude beta trace of wakefulness to a slow, high-amplitude delta pattern; the BIS converts this change into a number between 0 and 100 (Chapter 45). [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-iskemi">
  <h2>Abnormal EEG and cerebral ischaemia</h2>
  <p class="intro">The abnormal EEG shows three types of disturbance: a diffuse increase in slow waves (metabolic or infectious encephalopathy), a regional increase in slow waves (focal disorder) and high-voltage abnormal discharges (epileptiform disorder). [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Reduce the blood flow: when does the EEG become abnormal?</h3></div>
    <div data-viz="fek45_iskemi"></div>
    <p class="viz-cap" aria-live="polite">Reduce cerebral blood flow and change the anaesthetic state: below the critical threshold the trace first slows and grows larger, and flattens if the ischaemia is prolonged. [[K2 s. 64]]</p>
    <p class="viz-foot">The threshold values are from the book; the transition between threshold and trace and the time scale are schematic. The awake threshold is taken as 19 mL/100 g/min in the model (book: 18–20). [[K2 s. 64]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>In ischaemia the high-frequency alpha and beta waves disappear and are replaced by high-voltage slow delta waves. If ischaemia is prolonged, the voltage of the slow waves falls and the EEG may become isoelectric. [[K2 s. 64]]</p>
    <p><b>Critical cerebral blood flow (CBF)</b> is the flow below which ischaemic EEG changes begin within three minutes. Normal CBF is 54 mL/100 g/min, and critical CBF in the awake state is 18–20 mL/100 g/min; under anaesthesia this threshold is 10 with isoflurane and 18 mL/100 g/min with halothane. [[K2 s. 64]] The clinical uses of the EEG (epilepsy, encephalopathy, brain death, depth of anaesthesia) were covered in Chapter 45. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-up">
  <h2>Evoked potentials: separating signal from noise by averaging</h2>
  <p class="intro">Stimulation of a sensory receptor produces a very small signal in the corresponding cortical area; this signal can be separated from the background EEG only by averaging the recordings that follow repeated stimuli. [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The wave emerges as you average</h3></div>
    <div data-viz="fek45_ortalama"></div>
    <p class="viz-cap" aria-live="polite">Increase the number of stimuli: the random EEG fades and the stimulus-locked wave remains. Then choose a pathway and read the electrode sites and wave names. [[K2 s. 64–65]]</p>
    <p class="viz-foot">Schematic: the noise is modelled as a random signal that decreases in inverse proportion to the square root of the number of recordings averaged; waveforms and latencies are not to scale. Amplitudes are from the book: evoked potential 1–5 μV, EEG 10–20 μV. [[K2 s. 64]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The amplitude of the evoked potential (1–5 μV) is smaller than that of the EEG (10–20 μV). The waves are assessed by latency (the delay between the stimulus and the appearance of the wave) and amplitude (the voltage difference between peak and trough); they are named according to whether they are positive (P) or negative (N) and by their latencies. There are four types according to the pathway stimulated: visual, auditory, brainstem auditory and somatosensory evoked potentials. [[K2 s. 64]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0 0">
    <table class="tbl">
      <thead><tr><th>Type</th><th>Electrodes (active / reference)</th><th>Waves</th></tr></thead>
      <tbody>
        <tr><th>Visual (VEP)</th><td>Occipital cortex / vertex</td><td>N1, P1, N2; the first large positive wave, P1, measures conduction in the visual pathways. [[K2 s. 65]]</td></tr>
        <tr><th>Brainstem auditory (BAEP)</th><td>Vertex / mastoid</td><td>I auditory nerve, II auditory nucleus, III pontine pathway, IV–V midbrain. [[K2 s. 65]]</td></tr>
        <tr><th>Somatosensory (SSEP)</th><td>Parietal area / vertex</td><td>A peripheral nerve is stimulated and the response is recorded over the cortex. [[K2 s. 65]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <p style="margin-top:8px">To protect the spinal cord in spinal surgery, SSEPs are monitored, often together with motor evoked potentials; a fall in amplitude or a prolonged latency suggests neurological injury. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-uyku">
  <h2>Consciousness and sleep: the reticular system tunes the thalamus</h2>
  <p class="intro">Consciousness is awareness of one's surroundings and of one's own thoughts and feelings; it depends on intact cerebral hemispheres and their interaction with the ascending reticular activating system (ARAS) in the brainstem, midbrain, hypothalamus and thalamus. [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>From wakefulness to deep sleep and REM</h3></div>
    <div data-viz="fek45_uyku"></div>
    <p class="viz-cap" aria-live="polite">Choose a state: compare the EEG strip, the highlighted brain structures and the circulatory and respiratory indicators. [[K2 s. 64–65]]</p>
    <p class="viz-foot">Schematic; the positions of the structures are approximate, and the indicators show direction only (the book gives no numbers). [[K2 s. 65]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The reticular formation consists of small nuclei in the pons and medulla, scattered like a network among bundles of fibres. The locus coeruleus in the pontine reticular formation uses noradrenaline; the raphe nuclei lie in the midline of the pons. Some neurones in the pons and midbrain send axons that excite or suppress the thalamus; by tuning the thalamic pacemakers they alter the excitability of the cortex. [[K2 s. 64–65]]</p>
    <p>The non-specific (intralaminar and anterior) nuclei of the thalamus excite the cortex; if their axons also excite inhibitory interneurones in the thalamus, drowsiness begins. The level of consciousness is determined by the activity of the brainstem and hemispheres; the EEG of a conscious person is irregular, fast, low-voltage and asynchronous. Lesions that involve the hemispheres diffusely or that affect the ARAS directly impair consciousness. [[K2 s. 64–65]]</p>
    <p><b>Sleep</b> is a state of unconsciousness in which response to the environment is lost and from which the person can be roused by sensory stimulation; it has two types: slow-wave (non-REM) sleep and REM sleep. On descent into deep sleep the EEG shifts from desynchronised, low-voltage, fast alpha waves to synchronised, high-voltage, slow delta waves. REM sleep is called paradoxical sleep: while the person sleeps, the brain shows the asynchronous activity characteristic of wakefulness. [[K2 s. 65]]</p>
    <p>Slow-wave sleep is deep and restful and develops with maturation of the nervous system. According to the book it begins with inhibition of the midline pontine and medullary nuclei (raphe). Three subcortical regions take part in its generation: the diencephalic sleep zone, formed by parts of the posterior hypothalamus and the surrounding intralaminar and anterior thalamic nuclei, produces synchronous slow waves; stimulation of the forebrain sleep zone in the preoptic area also produces sleep. [[K2 s. 65]]</p>
    <p>Sleep restores the balance of activity in many parts of the brain; its mechanism is unknown. Sleep deprivation causes irritability and slowed thinking; it also affects the systems that regulate blood pressure, heart rate, peripheral vascular tone, muscle activity and basal metabolism, by mechanisms that have not been defined. [[K2 s. 65]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In classic experiments, stimulation of the raphe nuclei produces sleep and their destruction causes insomnia; the book's statement that sleep "begins with inhibition" contradicts this finding. Today the main initiators of slow-wave sleep are considered to be the GABAergic neurones in the preoptic area.</div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book's excerpt breaks off without naming the third region. In classic sources this is the medullary synchronising zone, located in the reticular formation of the medulla at the level of the nucleus of the solitary tract.</div>
</section>

<section class="wrap blk ders-sec" id="dek45-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions on this supplementary lesson may cover the postsynaptic origin of the EEG in pyramidal dendrites and the thalamic rhythm, reticular desynchronisation, the frequencies and sites of the four bands (alpha parieto-occipital and eyes closed, beta frontal and unaffected by eye closure), the three types of abnormal EEG, the EEG in ischaemia and the critical CBF values (54; 18–20; isoflurane 10, halothane 18), the amplitude of evoked potentials and the sources of the BAEP waves, the nuclei of the reticular formation, and the features of paradoxical sleep and slow-wave sleep. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek45-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek45-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek45-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek45-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How is the EEG generated? How does it change in wakefulness, in sleep and in cerebral ischaemia? What is critical cerebral blood flow?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Define it.</b> A recording from the scalp of the spontaneous electrical activity of the brain; 0–200 μV, from one wave every few seconds to above 50 Hz. [[K2 s. 63]]</li>
    <li><b>Explain its source.</b> The algebraic sum of EPSPs and IPSPs in the dendrites of superficial pyramidal cells; thalamic pacemakers set the rhythm and reticular input desynchronises it. What is seen is not a single neurone but groups of neurones acting synchronously. [[K2 s. 63]] [[K1 s. 196]]</li>
    <li><b>List the bands.</b> δ &lt; 4, θ 4–8, α 8–13, β &gt; 13 Hz; α parieto-occipital, eyes closed, ≈ 50 μV; β frontal, unaffected by eye closure; θ in children and in adults during emotional stress; δ in deep sleep, infants and severe organic disease. [[K2 s. 64]]</li>
    <li><b>Compare wakefulness and sleep.</b> Awake: asynchronous, 30–80 μV, fast. Deep sleep: synchronous, high-voltage, slow. REM: asynchronous (paradoxical) EEG during sleep. In anaesthesia, the shift from β to δ and the BIS. [[K2 s. 64–65]] [[K1 s. 196]]</li>
    <li><b>Describe ischaemia.</b> Loss of α and β → high-voltage δ → low-voltage slow waves → isoelectric EEG. [[K2 s. 64]]</li>
    <li><b>Give the critical CBF.</b> The flow below which ischaemic EEG changes begin within three minutes; normal CBF 54, critical 18–20 when awake, 10 with isoflurane, 18 with halothane (mL/100 g/min). [[K2 s. 64]]</li>
    <li><b>Finish with monitoring.</b> Evoked potentials (1–5 μV) are extracted by averaging; in spinal surgery a loss of SSEP amplitude or a prolonged latency suggests neurological injury. [[K2 s. 64]] [[K1 s. 196]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here, draw four short EEG strips one under the other: awake β (small, fast, irregular), eyes-closed α (8–13 Hz), deep-sleep δ (large, slow) and an isoelectric line. Beside them draw a horizontal CBF axis and mark the values 54 (normal), 18–20 (awake critical) and 10 (isoflurane).</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is the activity of a single neurone not seen on the EEG? Why is the alpha rhythm lost when the eyes are opened? How does the reticular formation change the EEG? How does critical CBF change under anaesthesia, and how do isoflurane and halothane differ? How is an evoked potential separated from the EEG, and what do the BAEP waves show? Why is REM sleep paradoxical? The answers are in the sections above. [[K2 s. 63–65]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The EEG is the algebraic sum of EPSPs and IPSPs in pyramidal cell dendrites (0–200 μV); the thalamus sets the rhythm and reticular input desynchronises it. [[K2 s. 63]]</li>
    <li>Activity is divided into three kinds: continuous-rhythmic, transient and background; the normal EEG is symmetrical over the two hemispheres. [[K2 s. 63–64]]</li>
    <li>δ &lt; 4, θ 4–8, α 8–13, β &gt; 13 Hz. α (≈ 50 μV) is parieto-occipital and present with the eyes closed; β (&lt; 50 μV) is frontal and independent of eye closure. [[K2 s. 64]]</li>
    <li>Abnormal EEG: diffuse slow waves (encephalopathy), regional slow waves (focal disorder), high-voltage discharges (epileptiform). In ischaemia α and β disappear, δ appears, then the EEG flattens. [[K2 s. 64]]</li>
    <li>Critical CBF is the flow that produces ischaemic EEG changes within three minutes: 18–20 when awake, 10 with isoflurane and 18 with halothane (mL/100 g/min) (normal 54). [[K2 s. 64]]</li>
    <li>Evoked potentials (1–5 μV) are extracted by averaging and assessed by their latency and amplitude; in the BAEP, I is the auditory nerve, II the auditory nucleus, III the pons, IV–V the midbrain. [[K2 s. 64–65]]</li>
    <li>Consciousness depends on the interaction of the hemispheres with the ARAS. In slow-wave sleep blood pressure, respiration and metabolism fall; in REM sleep the EEG is asynchronous, as in wakefulness. [[K2 s. 64–65]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek45"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/45">← Chapter 45 · The brain</a>
    <a href="#/dersler/fizyoloji/46">Next: Chapter 46 · Cerebrospinal fluid →</a>
  </nav>
</section>`,
};
