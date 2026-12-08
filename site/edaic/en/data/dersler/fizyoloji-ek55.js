/* Fizyoloji Ek ders (Bölüm 55 ardından) · Omurilik refleksleri, kas tonusu ve postür
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 62–63).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek55.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek55-1'] = {
  no: 1, kok: 'Spinal cord reflex circuits:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 55', kaynak: '[[K2 s. 62]]',
  onermeler: [
    { t: 'Alpha motor neurones are about 5 μm in diameter and conduct more slowly than gamma motor neurones.', d: false, n: 'False. Alpha motor neurones are ≈ 14 μm in diameter and conduct rapidly; it is the gamma motor neurones that are ≈ 5 μm and conduct more slowly. [[K2 s. 62]]' },
    { t: 'The Renshaw cell receives collaterals of motor neurone axons and uses its own axon to inhibit the same or neighbouring motor neurones.', d: true, n: 'True. The Renshaw cell is a special inhibitory interneurone that is driven by the motor neurone\'s own output and suppresses it or its neighbours. [[K2 s. 62]]' },
    { t: 'The latent period of a reflex response is due to synaptic delay.', d: true, n: 'True. Together with stimulus specificity and spatial or temporal facilitation, a latent period due to synaptic delay is one of the properties of reflexes. [[K2 s. 62]]' },
    { t: 'Spinal cord interneurones have low excitability and do not discharge spontaneously.', d: false, n: 'False. Interneurones are highly excitable and may have high spontaneous discharge rates. [[K2 s. 62]]' },
    { t: 'The final common efferent pathway of a reflex arc is the motor neurone running to the effector organ.', d: true, n: 'True. Information arriving via the receptor and afferent neurone is integrated by interneurones in the spinal cord; the only route out is the motor neurone to the effector. [[K2 s. 62]]' },
  ],
};
VERI.sorular['fizek55-2'] = {
  no: 2, kok: 'The stretch (myotatic) reflex and the lengthening reaction:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 55', kaynak: '[[K2 s. 62]]',
  onermeler: [
    { t: 'Ia afferents synapse in the spinal cord with the motor neurones of the stretched muscle and of synergist muscles.', d: true, n: 'True. This is why Ia impulses cause both the stretched muscle and its synergists to contract. [[K2 s. 62]]' },
    { t: 'The antagonist muscle relaxes through a direct inhibitory synapse from the Ia afferent onto the antagonist motor neurone.', d: false, n: 'False. Ia collaterals synapse on an inhibitory interneurone; this interneurone suppresses the antagonist (reciprocal inhibition). [[K2 s. 62]]' },
    { t: 'The phasic component of the stretch reflex is weak and long-lasting and arises from secondary (type II) fibres.', d: false, n: 'False. The phasic component is brief and intense and arises from primary (Ia) fibres; the weak, long-lasting component is the tonic component and arises from type II fibres. [[K2 s. 62]]' },
    { t: 'In the lengthening reaction, the force produced by the contracting muscle is the stimulus for its own relaxation.', d: true, n: 'True. In a strong contraction the alpha motor neurone is inhibited and the muscle fibres are protected from damage; the reaction may also take part in regulating tension during normal muscle activity. [[K2 s. 62]]' },
    { t: 'The latency of the stretch reflex is long because the pathway is polysynaptic.', d: false, n: 'False. The pathway is monosynaptic; this is why the latency is short. [[K2 s. 62]]' },
  ],
};
VERI.sorular['fizek55-3'] = {
  no: 3, kok: 'The withdrawal reflex, muscle tone and posture:', kagit: 'Paper A · physiology, Supplementary lesson · after Chapter 55', kaynak: '[[K2 s. 62–63]]',
  onermeler: [
    { t: 'The receptors of the withdrawal reflex are the primary afferent endings in the muscle spindles.', d: false, n: 'False. The receptors are pain receptors at the free nerve endings of Aδ and C fibres; withdrawal is a cutaneous reflex. [[K2 s. 62]]' },
    { t: 'The reflex persists after receptor discharge ends because reverberating interneurone circuits produce afterdischarge.', d: true, n: 'True. Reverberating circuits formed by interneurone branches re-excite the motor neurone and prolong its discharge. [[K2 s. 62]]' },
    { t: 'Without gamma motor neurone activity during muscle contraction, Ia discharge from the spindle would increase.', d: false, n: 'False. Without gamma activity, Ia discharge falls as the muscle shortens and the CNS cannot track the rate or extent of shortening; gamma activity also shortens the intrafusal fibres and maintains the discharge (alpha–gamma coactivation). [[K2 s. 63]]' },
    { t: 'The utricle and saccule respond to linear acceleration, and the semicircular canals respond to rotation.', d: true, n: 'True. The utricle and saccule produce reflexes via the vestibulospinal tracts; the canals initiate reflex responses in the eye, neck and proximal arm muscles. [[K2 s. 63]]' },
    { t: 'The vestibulospinal and reticulospinal tracts maintain muscle tone by exciting the alpha and gamma motor neurones of antigravity muscles.', d: true, n: 'True. In postural control these two tracts govern the motor neurones of the muscles that work against gravity. [[K2 s. 63]]' },
  ],
};

const DEK55_NAV = [
  ['dek55-yay', 'Reflex arc'], ['dek55-germe', 'Stretch reflex'], ['dek55-cekilme', 'Withdrawal'],
  ['dek55-tonus', 'Muscle tone'], ['dek55-postur', 'Posture'], ['dek55-p1', 'Part I'], ['dek55-p2', 'Part II'], ['dek55-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek55'] = {
  grup: 'dersler', eyebrow: 'Physiology · Supplementary lesson · after Chapter 55', baslik: 'Spinal reflexes, muscle tone and posture',
  lede: 'The spinal cord produces fast, purposeful movements through circuits that can act independently of the brain. How are these circuits organised, and how do they maintain muscle tone and posture? [[K2 s. 62–63]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK55_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek55-yay">
  <h2>The reflex arc and the cells of the spinal cord</h2>
  <p class="intro">A reflex is the automatic, involuntary, stereotyped response to a stimulus, mediated by a receptor, an afferent pathway and an effector organ; it may be simple or complex. [[K2 s. 62]]</p>

  <div class="viz">
    <div class="viz-head"><h3>From stimulus to response: follow the reflex arc step by step</h3></div>
    <div data-viz="fek55_yay"></div>
    <p class="viz-cap" aria-live="polite">Press "Play": the impulse travels from the receptor to the interneurone, then to the motor neurone and the muscle. Then compare a single stimulus, two neighbouring stimuli and rapid successive stimuli. [[K2 s. 62]]</p>
    <p class="viz-foot">Schematic drawing; synaptic delay and threshold are not to scale. Diameters are from the book: alpha ≈ 14 μm, gamma ≈ 5 μm. [[K2 s. 62]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Information arriving via the receptor and afferent neurone is integrated by interneurones in the spinal cord; the final common efferent pathway is the motor neurone running to the effector. There are two types of motor neurone in the anterior horn: thick, fast-conducting alpha motor neurones and thin, slower-conducting gamma motor neurones. Interneurones are highly excitable and may have high spontaneous discharge rates. [[K2 s. 62]]</p>
    <p>The <b>Renshaw cell</b>, a special interneurone, receives collaterals of motor neurone axons and uses its own axon to inhibit the same or neighbouring motor neurones. Properties of reflexes include stimulus specificity, a latent period due to synaptic delay, and spatial or temporal facilitation. [[K2 s. 62]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-germe">
  <h2>The stretch reflex and the lengthening reaction</h2>
  <p class="intro">The stretch (myotatic) reflex is the monosynaptic reflex that makes a stretched muscle contract (the knee jerk); the lengthening reaction, in contrast, relaxes a muscle that is contracting very strongly. [[K2 s. 62]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Stretch the muscle, then contract it very strongly</h3></div>
    <div data-viz="fek55_germe"></div>
    <p class="viz-cap" aria-live="polite">Press "Stretch": watch the discharge in the Ia and type II fibres, the contraction of the agonist and synergist, and the inhibition of the antagonist. Then select "Strong contraction". [[K2 s. 62]]</p>
    <p class="viz-foot">Schematic model; discharge traces and force are not to scale. The receptor of the lengthening reaction (Golgi tendon organ) is an atlas addition; see the note below.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The primary endings of the muscle spindle detect stretch, and Ia fibres carry the signal to the spinal cord. The Ia axon synapses with the motor neurones of the same muscle and of <b>synergist</b> muscles; its collaterals suppress the <b>antagonist</b> via an inhibitory interneurone (reciprocal inhibition). Because the pathway has a single synapse, the latency is short. Secondary (type II) afferents activate synergists and reinforce the reflex. [[K2 s. 62]]</p>
    <p>The reflex has two components: a brief, intense <b>phasic</b> component produced by Ia activity, and a weaker, longer-lasting <b>tonic</b> component produced by type II activity. [[K2 s. 62]]</p>
    <p>The <b>lengthening reaction</b> is a protective reflex that inhibits the alpha motor neurone during a strong contraction: it protects muscle fibres from damage and may take part in regulating tension during normal muscle activity. The force produced by the muscle is the stimulus for its own relaxation. [[K2 s. 62]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book calls the secondary fibres "type IIa"; the established nomenclature is simply group (type) II. The lengthening reaction is triggered by Golgi tendon organs (Ib fibres), which lie in series at the muscle–tendon junction and sense tension [[K1 s. 247]].</div>
</section>

<section class="wrap blk ders-sec" id="dek55-cekilme">
  <h2>The withdrawal and crossed extensor reflexes</h2>
  <p class="intro">The withdrawal reflex is an important cutaneous reflex that rapidly moves the body away from a painful or harmful stimulus. [[K2 s. 62]]</p>

  <div class="viz">
    <div class="viz-head"><h3>A foot stepping on a nail: four responses in two legs</h3></div>
    <div data-viz="fek55_cekilme"></div>
    <p class="viz-cap" aria-live="polite">Press "Play" and see how the motor neurone discharge continues after the stimulus has stopped. [[K2 s. 62]]</p>
    <p class="viz-foot">Schematic drawing; the number of interneurones and the duration of afterdischarge are not to scale. [[K2 s. 62]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The receptors are pain receptors at the free nerve endings of Aδ and C fibres, and the effectors are skeletal muscles that move the body away. Several interneurones lie between the pain receptor and the alpha motor neurone: the pathway is <b>polysynaptic</b> and causes the flexors to contract. [[K2 s. 62]]</p>
    <p>The response continues after the stimulus has ended because reverberating circuits formed by interneurone branches re-excite the motor neurone: this is called <b>afterdischarge</b>. Interneurones that cross the spinal cord excite the extensor motor neurones on the opposite side (<b>crossed extensor reflex</b>). The simultaneous inhibition of the antagonists while one group of motor neurones is activated is called <b>reciprocal innervation</b>; while the flexors contract, the extensors relax. [[K2 s. 62]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-tonus">
  <h2>Muscle tone and alpha–gamma coactivation</h2>
  <p class="intro">Muscle tone is the reflex resistance of a muscle to passive stretch: a steady level of tonic motor neurone activity holds the muscle at a preset length. [[K2 s. 63]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Keeping the spindle taut in a contracting muscle</h3></div>
    <div data-viz="fek55_koakt"></div>
    <p class="viz-cap" aria-live="polite">First contract the muscle with alpha alone, then with alpha + gamma; compare the intrafusal fibre and the Ia discharge. [[K2 s. 63]]</p>
    <p class="viz-foot">Schematic model; discharge rates are not to scale. For spindle structure see Chapter 55. [[K1 s. 246–247]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Tone is needed above all to maintain posture against gravity. When a muscle contracts and shortens, Ia discharge from the spindle tends to decrease; if that happened, the CNS could not sense the speed and extent of shortening. [[K2 s. 63]]</p>
    <p>Spontaneous gamma motor neurone activity prevents this: the intrafusal fibres shorten together with the extrafusal fibres, their central regions, which contain no sarcomeres, stay taut, and afferent discharge continues. Thus <b>coactivation</b> of alpha and gamma motor neurones maintains Ia discharge throughout the contraction. Direct stimulation of gamma motor neurones can initiate movement, but this does not normally happen. [[K2 s. 63]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-postur">
  <h2>Control of posture</h2>
  <p class="intro">Postural control is the maintenance of the position of the head, trunk and limbs in space; it is achieved by reflexes acting on the muscles of the eyes, neck, trunk and proximal limbs. [[K2 s. 63]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Reflexes that maintain posture: choose an input</h3></div>
    <div data-viz="fek55_postur"></div>
    <p class="viz-cap" aria-live="polite">Touch a reflex type to see the stimulus, receptor, pathway and which muscles respond. [[K2 s. 63]]</p>
    <p class="viz-foot">Schematic drawing. [[K2 s. 63]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The vestibulospinal and reticulospinal tracts control the motor neurones of the muscles that work against gravity (postural, antigravity muscles). Postural reflexes fall into two groups: <b>static reflexes</b>, which act against gravity, and <b>vestibular reflexes</b>, which respond to acceleratory forces. [[K2 s. 63]]</p>
    <p>Static reflexes are stretch reflexes combined into complex patterns: when standing, the muscles that hold the knee in extension are constantly stretched and so stay reflexly contracted. Segmental static reflexes can produce responses on both sides of the body through reciprocal innervation; stimulation of the labyrinths can produce general static reflexes. <b>Righting reflexes</b>, arising from the skin, labyrinths and muscle proprioceptors, control the contraction needed to assume and maintain posture; visual reflexes facilitate this. [[K2 s. 63]]</p>
    <p>Linear acceleration of the head is sensed by the utricle and saccule, and rotation by the semicircular canals. These pathways excite the alpha and gamma motor neurones of antigravity muscles and thereby maintain muscle tone. Vision and the vestibular system together report head position; vestibular signals are continuously compared with visual signals. [[K2 s. 63]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions on this supplementary lesson may cover the definition and properties of a reflex, the diameters and conduction velocities of alpha and gamma motor neurones, the Renshaw cell, synergist excitation and reciprocal inhibition in the stretch reflex, the phasic and tonic components, the lengthening reaction, the receptors of the withdrawal reflex, afterdischarge and the crossed extensor reflex, alpha–gamma coactivation, and how the utricle and saccule differ from the semicircular canals. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek55-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek55-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek55-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek55-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Define the reflex arc. Compare the stretch reflex with the withdrawal reflex and explain how muscle tone is maintained."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Begin with the definition.</b> Reflex: an automatic, involuntary, stereotyped response mediated by a receptor, an afferent pathway and an effector; it is integrated by interneurones in the spinal cord, and the final common pathway is the motor neurone. Properties: stimulus specificity, a latent period due to synaptic delay, spatial and temporal facilitation. [[K2 s. 62]]</li>
    <li><b>List the cells.</b> Alpha motor neurone (≈ 14 μm, fast), gamma motor neurone (≈ 5 μm, slow), highly excitable interneurones, and the Renshaw cell, which receives collateral input from a motor neurone and inhibits that neurone in turn. [[K2 s. 62]]</li>
    <li><b>Draw the stretch reflex.</b> Spindle → Ia → alpha motor neurone of the same muscle and synergists (monosynaptic, short latency); Ia collateral → inhibitory interneurone → antagonist (reciprocal inhibition). Phasic (Ia) and tonic (type II) components. [[K2 s. 62]]</li>
    <li><b>Add the lengthening reaction.</b> In a strong contraction it inhibits the alpha motor neurone and protects the fibres; the force generated by the muscle triggers its relaxation. [[K2 s. 62]]</li>
    <li><b>Compare with the withdrawal reflex.</b> Cutaneous reflex; Aδ and C free endings; polysynaptic; flexor contraction; afterdischarge through reverberating circuits; crossed extensor on the opposite side; reciprocal innervation. [[K2 s. 62]]</li>
    <li><b>Explain tone.</b> Reflex resistance to passive stretch; tonic activity of motor neurones. When Ia discharge would fall during contraction, alpha–gamma coactivation shortens the intrafusal fibre and maintains the discharge. [[K2 s. 63]]</li>
    <li><b>Finish with posture.</b> The vestibulospinal and reticulospinal tracts excite the alpha and gamma motor neurones of antigravity muscles; static, righting and vestibular reflexes (utricle and saccule for linear acceleration, semicircular canals for angular acceleration); vision and vestibular information are continuously compared. [[K2 s. 63]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is a cross-section of the spinal cord: on the left, a spindle in the agonist muscle, the Ia fibre entering through the dorsal root, a "+" synapse onto the agonist alpha motor neurone in the anterior horn, and a "−" connection to the antagonist alpha motor neurone via an inhibitory interneurone. Beside it, in a second section, draw the pain fibre → several interneurones → ipsilateral flexor "+", extensor "−", and crossing the midline to the contralateral extensor "+".</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why is the latency of the stretch reflex short? Why is the antagonist inhibited through an interneurone rather than directly? Why does the withdrawal response continue after the stimulus ends? Why does the spindle not fall silent in a contracting muscle? Can gamma motor neurones initiate movement? What stimulus does the utricle detect, and what stimulus do the semicircular canals detect? All the answers are in the sections above. [[K2 s. 62–63]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>A reflex is an involuntary, stereotyped response mediated by a receptor, an afferent pathway and an effector. It is integrated by interneurones, the final common pathway is the motor neurone, and it shows stimulus specificity, a latent period and facilitation. [[K2 s. 62]]</li>
    <li>The alpha motor neurone is ≈ 14 μm and fast, the gamma motor neurone ≈ 5 μm and slow; the Renshaw cell is driven by motor neurone collaterals and inhibits the same and neighbouring motor neurones. [[K2 s. 62]]</li>
    <li>The stretch reflex is monosynaptic: Ia makes the stretched muscle and its synergists contract and, via an interneurone, suppresses the antagonist. The phasic component arises from Ia, the tonic component from type II. [[K2 s. 62]]</li>
    <li>The lengthening reaction inhibits the alpha motor neurone in a strong contraction and so protects the fibres; the force generated by the muscle triggers its relaxation. [[K2 s. 62]]</li>
    <li>The withdrawal reflex is a polysynaptic cutaneous reflex starting from Aδ and C pain endings; it makes the flexors contract, continues through afterdischarge, and gives a crossed extensor response on the opposite side. [[K2 s. 62]]</li>
    <li>Muscle tone is reflex resistance to passive stretch; alpha–gamma coactivation maintains Ia discharge during contraction. [[K2 s. 63]]</li>
    <li>Posture is maintained by the vestibulospinal and reticulospinal tracts acting on antigravity muscles; static, righting and vestibular reflexes (utricle and saccule for linear acceleration, semicircular canals for angular acceleration) combine with visual information. [[K2 s. 63]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek55"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/55">← Chapter 55 · Muscle spindles and Golgi tendon organs</a>
    <a href="#/dersler/fizyoloji/56">Next: Chapter 56 · Smooth muscle →</a>
  </nav>
</section>`,
};
