/* Fizyoloji Bölüm 55 · Kas iğcikleri ve Golgi tendon organları (K1 İngilizce baskı s. 246–248).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz55-1'] = {
  no: 1, kok: 'Regarding the muscle spindle:', kagit: 'Paper A · physiology, Chapter 55', kaynak: '[[K1 s. 246–247]]',
  onermeler: [
    { t: 'The muscle spindle capsule contains 20–30 intrafusal fibres.', d: false, n: 'False. The capsule contains 3–12 specialised intrafusal fibres. [[K1 s. 246]]' },
    { t: 'Intrafusal fibres lie parallel to extrafusal fibres; stretching the extrafusal fibres changes the intrafusal fibre length.', d: true, n: 'True. The parallel arrangement allows the spindle to sense muscle length. [[K1 s. 246]]' },
    { t: 'In a nuclear chain fibre the nuclei are spread along the fibre; there is no central dilatation.', d: true, n: 'True. In a nuclear bag fibre, by contrast, the nuclei are gathered in the central dilatation. [[K1 s. 246]]' },
    { t: 'Type II afferent fibres report both the intrafusal fibre length and its rate of change.', d: false, n: 'False. Type II fibres report only static length; it is type Ia fibres that report length and its rate of change together. [[K1 s. 247]]' },
    { t: 'γ-motor neurons innervate the contractile polar ends of the intrafusal fibres, and each supplies several spindles.', d: true, n: 'True. The sensory fibres, by contrast, wrap around the non-contractile central region. [[K1 s. 247]]' },
  ],
};
VERI.sorular['fiz55-2'] = {
  no: 2, kok: 'Regarding Golgi tendon organs, spindle afferents and α–γ coactivation:', kagit: 'Paper A · physiology, Chapter 55', kaynak: '[[K1 s. 247]]',
  onermeler: [
    { t: 'The Golgi tendon organ lies parallel to the extrafusal fibres and senses muscle length.', d: false, n: 'False. It lies in series with the extrafusal fibres and senses muscle tension. [[K1 s. 247]]' },
    { t: 'Each Golgi tendon organ is innervated by one type Ia afferent and one γ-motor neuron.', d: false, n: 'False. It is innervated by a single type Ib afferent neuron; it has no motor innervation. [[K1 s. 247]]' },
    { t: 'Golgi tendon organs are located at the junction of skeletal muscle and tendon.', d: true, n: 'True. They are stretch receptors at the muscle–tendon junction. [[K1 s. 247]]' },
    { t: 'In voluntary contraction, α- and γ-motor neurons are stimulated simultaneously.', d: true, n: 'True. Contraction of the intrafusal ends prevents the spindle from slackening as the muscle shortens and preserves its sensitivity. [[K1 s. 247]]' },
    { t: 'Type Ia afferent fibres receive input only from nuclear chain fibres.', d: false, n: 'False. Ia fibres receive input from both nuclear bag and nuclear chain fibres, whereas type II fibres receive input from nuclear chain fibres only. [[K1 s. 247]]' },
  ],
};
VERI.sorular['fiz55-3'] = {
  no: 3, kok: 'Regarding reflexes and muscle tone:', kagit: 'Paper A · physiology, Chapter 55', kaynak: '[[K1 s. 247–248]]',
  onermeler: [
    { t: 'In the knee-jerk reflex, the synapse between the type Ia afferent and the α-motor neuron is excitatory and its neurotransmitter is glutamate.', d: true, n: 'True. This synapse lies in the ventral horn of the spinal cord. [[K1 s. 247]]' },
    { t: 'In the knee-jerk reflex, inhibition of the hamstring occurs through a direct GABAergic synapse of the Ia fibre onto the hamstring α-motor neuron.', d: false, n: 'False. The Ia fibre acts via an inhibitory interneuron that releases glycine onto the hamstring α-motor neuron. [[K1 s. 247–248]]' },
    { t: 'The Jendrassik manoeuvre accentuates the knee-jerk reflex by reducing γ-motor neuron firing.', d: false, n: 'False. It increases γ-motor firing; the background stretch in the spindle increases and the reflex is accentuated. [[K1 s. 248]]' },
    { t: 'The baroreceptor reflex is an example of a reflex whose signal originates from the autonomic nervous system.', d: true, n: 'True. The knee-jerk reflex arises from a peripheral sensory afferent, and the gag reflex from a cranial nerve. [[K1 s. 247]]' },
    { t: 'After acute spinal cord injury the muscles are initially hypotonic or flaccid; after about 2 weeks tone increases and spasticity develops.', d: true, n: 'True. The first phase is spinal shock; the mechanism of the later rise in γ-motor activity is unknown. [[K1 s. 248]]' },
  ],
};

const D55_NAV = [
  ['d55-igcik', 'Muscle spindle'], ['d55-yanit', 'Ia and II fibres'], ['d55-koakt', 'α–γ koaktivasyonu'], ['d55-golgi', 'Golgi tendon organ'],
  ['d55-refleks', 'Reflex arc'], ['d55-diz', 'Knee-jerk reflex'], ['d55-tonus', 'Tone and spinal shock'],
  ['d55-p1', 'Part I'], ['d55-p2', 'Part II'], ['d55-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/55'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 55', baslik: 'Muscle spindles and Golgi tendon organs',
  lede: 'The muscle spindle measures muscle length; the Golgi tendon organ measures tension. Both provide sensory input for proprioception and for reflex arcs such as the knee-jerk reflex. The γ-motor supply to the spindle regulates muscle tone. [[K1 s. 246–248]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D55_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d55-igcik">
  <h2>Proprioception and the structure of the muscle spindle</h2>
  <p class="intro">Proprioception is the perception of stimuli related to the position of the body in space and to postural balance: mechanoreceptors in muscle, joints and tendons carry information on joint position, movement, vibration and pressure to the CNS. There are two main receptors: the muscle spindle, which detects changes in length, and the Golgi tendon organ, which detects tension. [[K1 s. 246]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Muscle spindle: fibres and nerves</h3></div>
    <div data-viz="f55_igcik"></div>
    <p class="viz-cap" aria-live="polite"><b>Capsule.</b> It contains 3–12 intrafusal fibres, which lie parallel to the extrafusal fibres. Select a part. [[K1 s. 246]]</p>
    <p class="viz-foot">Schematic drawing; fibre numbers and sizes are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The middle of each intrafusal fibre is a non-contractile elastic region, and its two ends are contractile. In a <b>nuclear bag fibre</b> the nuclei are gathered in the central dilatation; a <b>nuclear chain fibre</b> has no dilatation and its nuclei are arranged along the fibre. [[K1 s. 246]]</p>
    <p>The spindle has its own sensory and motor nerves. Sensory fibres wrap around the middle region of the intrafusal fibres; γ-motor neurons go to the contractile ends, and each innervates several spindles. [[K1 s. 246–247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-yanit">
  <h2>Ia and II fibres: length and rate</h2>
  <p class="intro">The type Ia fibre reports both the static length of the intrafusal fibre and the rate of change of length; the type II fibre reports static length only. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Stretch ramp and the response of the two afferents</h3></div>
    <div data-viz="f55_gerim"></div>
    <p class="viz-cap" aria-live="polite"><b>Ramp.</b> As the muscle is stretched, Ia firing rises with velocity; once the length is held constant, both fibres remain at a level matching the new length. Change the stretch velocity. [[K1 s. 247]]</p>
    <p class="viz-foot">Model: firing rates are representative; the book gives no figures.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The difference comes from the input: Ia fibres receive input from both nuclear bag and nuclear chain fibres, whereas type II fibres receive input only from nuclear chain fibres. [[K1 s. 247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-koakt">
  <h2>α–γ coactivation</h2>
  <p class="intro">In voluntary contraction, α- and γ-motor neurons are stimulated together; the spindle therefore stays sensitive even as the muscle shortens. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Does the spindle slacken as the muscle shortens?</h3></div>
    <div data-viz="f55_koakt"></div>
    <p class="viz-cap" aria-live="polite"><b>α + γ.</b> While the extrafusal fibres shorten, the intrafusal ends also contract; the middle region stays taut and Ia firing continues. [[K1 s. 247]]</p>
    <p class="viz-foot">Schematic; the "α only" condition is constructed to show what γ prevents.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Because the intrafusal fibres lie in parallel, the spindle shortens and slackens when the muscle shortens. γ stimulation prevents this slackening: the sensitivity of the spindle is maintained even if the muscle shortens and the load changes. [[K1 s. 246–247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-golgi">
  <h2>Golgi tendon organ: a tension receptor in series</h2>
  <p class="intro">Golgi tendon organs are stretch receptors at the muscle–tendon junction; because they lie in series with the extrafusal fibres rather than in parallel, they sense tension, not length. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Spindle in parallel, tendon organ in series</h3></div>
    <div data-viz="f55_seri"></div>
    <p class="viz-cap" aria-live="polite"><b>Passive stretch.</b> The muscle lengthens: both the spindle in parallel and the tendon organ in series are stretched. Select "Isometric contraction". [[K1 s. 246–247]]</p>
    <p class="viz-foot">Model: shows the logic of the arrangement; the spindle response is drawn as if there were no γ stimulation.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Muscle spindle</th><th>Golgi tendon organ</th></tr></thead>
    <tbody>
      <tr><td><b>Location</b></td><td>Within the muscle, encapsulated</td><td>Muscle–tendon junction</td></tr>
      <tr><td><b>Arrangement</b></td><td>Parallel to extrafusal fibres</td><td>In series with extrafusal fibres</td></tr>
      <tr><td><b>Senses</b></td><td>Length (Ia: length and velocity)</td><td>Tension</td></tr>
      <tr><td><b>Sensory nerve</b></td><td>Ia and II</td><td>Single Ib fibre</td></tr>
      <tr><td><b>Motor nerve</b></td><td>γ-motor neuron</td><td>None</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 246–247]]</p>
</section>

<section class="wrap blk ders-sec" id="d55-refleks">
  <h2>The reflex arc and its classification</h2>
  <p class="intro">A reflex is an automatic, predictable response to a stimulus, usually not under voluntary control. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>A five-link arc, two classifications</h3></div>
    <div data-viz="f55_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>The simplest arc:</b> sensory receptor → afferent neuron → one or more synapses → efferent neuron → effector organ. Select a category. [[K1 s. 247]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>By number of synapses:</b> monosynaptic (knee-jerk reflex) or polysynaptic. A polysynaptic example is the withdrawal reflex: a limb that touches a hot object is pulled away entirely by the coordinated contraction and relaxation of many muscle groups. <b>By origin of the signal:</b> peripheral sensory afferent (knee-jerk reflex), autonomic nervous system (baroreceptor reflex), cranial nerve (gag reflex). [[K1 s. 247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-diz">
  <h2>Knee-jerk reflex</h2>
  <p class="intro">Tapping the patellar tendon with a hammer contracts the quadriceps and extends the knee; this knee (patellar) reflex is classically regarded as monosynaptic. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From tap to extension, step by step</h3></div>
    <div data-viz="f55_diz"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Tap.</b> When the patellar tendon is struck, the quadriceps is stretched together with the muscle spindles within it. Press "Next". [[K1 s. 247]]</p>
    <p class="viz-foot">Schematic spinal cord section and leg; signal speeds are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The links of the arc: the receptors are the spindles of the quadriceps; the afferents are type Ia fibres, which relay information about the degree of stretch via the dorsal root to the ventral horn; the synapse in the ventral horn is made directly with the α-motor neuron and is excitatory and glutamatergic; the efferent α-motor neuron travels in the spinal nerve to the quadriceps and innervates several muscle fibres; the effector is the contracting quadriceps. [[K1 s. 247]]</p>
    <p>Because the arc has a single synapse, the latent period between spindle stimulation and contraction is short. The Ia fibre also branches and suppresses the α-motor neuron of the antagonist muscle (hamstring) through a glycinergic inhibitory interneuron; the quadriceps contracts unopposed. According to the book's footnote, this relaxation occurs via a polysynaptic pathway; that is, the reflex is not entirely monosynaptic. [[K1 s. 247–248]]</p>
    <p>Descending inputs from the brain adjust the strength of the reflex. If the tendon is struck repeatedly and rapidly, the reflex disappears. In the <b>Jendrassik manoeuvre</b> the patient clenches their teeth or tries to pull their interlocked hands apart; γ-motor firing increases, the background stretch in the spindle increases and the reflex is accentuated. [[K1 s. 248]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-tonus">
  <h2>Muscle tone and spinal shock</h2>
  <p class="intro">Muscle tone is the continuous baseline level of muscle contraction; it is controlled by descending extrapyramidal supraspinal neurons that stimulate the γ-motor neurons of the spindles. [[K1 s. 248]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The γ loop: normal, acute injury, after 2 weeks</h3></div>
    <div data-viz="f55_tonus"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> γ stimulation shortens the intrafusal ends, stretches the middle region and increases Ia firing; Ia excites the α-motor neurons through the monosynaptic arc, and the extrafusal fibres contract: tone. [[K1 s. 248]]</p>
    <p class="viz-foot">Schematic; activity levels are representative, and the book gives no figures (only ≈ 2 weeks).</p>
  </div>
  <div class="card" style="margin-top:16px"><span class="tag clin">Clinical relevance · spinal shock</span>
    <p style="margin-top:8px">In acute spinal cord injury the supraspinal pathways are interrupted; the γ-motor neurons fall silent and the muscles become hypotonic or flaccid: <b>spinal shock</b>. After about 2 weeks γ-motor activity becomes excessive and tone rises: <b>spasticity</b>. The mechanism of this increase is unknown. [[K1 s. 248]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Microneurography studies have shown that γ (fusimotor) activity is not markedly increased in spasticity. The increased tone is nowadays attributed more to changes in the excitability of α-motor neurons and in spinal interneuron circuits.</div>
</section>

<section class="wrap blk ders-sec" id="d55-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTFs: the number of intrafusal fibres and their two types, the input and the information reported by Ia and II fibres, γ-motor innervation and coactivation, the location, arrangement and innervation of the Golgi tendon organ, reflex classifications, the synapses and neurotransmitters of the knee-jerk reflex, the Jendrassik manoeuvre, spinal shock. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz55-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz55-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz55-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d55-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the structure of the muscle spindle. How does the knee-jerk reflex arise, and what happens to muscle tone after acute spinal cord injury?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Proprioception.</b> Perception of position and postural balance; the spindle senses length, the Golgi tendon organ senses tension. [[K1 s. 246]]</li>
    <li><b>Structure of the spindle.</b> 3–12 intrafusal fibres in the capsule, parallel to the extrafusal fibres; the middle does not contract, the ends do; nuclear bag and nuclear chain fibres. [[K1 s. 246]]</li>
    <li><b>Nerves.</b> Ia: bag + chain, length and velocity; II: chain only, length only; γ-motor: contractile ends, to several spindles. α–γ coactivation preserves sensitivity. [[K1 s. 247]]</li>
    <li><b>Golgi tendon organ.</b> Muscle–tendon junction, in series, tension; single Ib fibre, no motor nerve. [[K1 s. 247]]</li>
    <li><b>Knee-jerk reflex.</b> Spindle → Ia, dorsal root → excitatory glutamatergic synapse onto the α-motor neuron in the ventral horn → quadriceps; Ia branch → glycinergic interneuron → hamstring relaxes. Disappears with rapid repetition, increased by Jendrassik. [[K1 s. 247–248]]</li>
    <li><b>Tone and spinal shock.</b> Descending extrapyramidal pathways → γ → Ia → α → tone. In acute injury γ falls silent, muscles hypotonic or flaccid; after ≈ 2 weeks γ is overactive, spasticity. [[K1 s. 248]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a nuclear bag and a nuclear chain fibre within a capsule; mark the Ia and II fibres wrapping around the middle and the γ-motor neuron going to the ends. Add the knee-jerk reflex arc beside it: spindle, Ia, dorsal root ganglion, a "+" synapse and a "−" interneuron in the ventral horn, quadriceps and hamstring. [[K1 s. 246–248]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the spindle sense length and the tendon organ tension? What would happen without coactivation? Is the knee-jerk reflex truly monosynaptic? How does the Jendrassik manoeuvre act? Give an example of a polysynaptic reflex. All the answers are in the sections above. [[K1 s. 246–248]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The muscle spindle lies in parallel and senses length; the Golgi tendon organ lies in series and senses tension. [[K1 s. 246–247]]</li>
    <li>The spindle contains 3–12 intrafusal fibres: nuclear bag fibres, whose nuclei are gathered centrally, and nuclear chain fibres, whose nuclei are arranged along the fibre. [[K1 s. 246]]</li>
    <li>Ia reports length and velocity, II reports length only; γ-motor neurons innervate the contractile ends; the Golgi tendon organ has no motor nerve, and its sensory nerve is a single Ib fibre. [[K1 s. 247]]</li>
    <li>α–γ coactivation prevents the spindle from slackening as the muscle shortens. [[K1 s. 247]]</li>
    <li>Reflexes are classified by the number of synapses (mono-/polysynaptic) and by the origin of the signal (peripheral afferent, autonomic, cranial nerve). [[K1 s. 247]]</li>
    <li>Knee-jerk reflex: the Ia–α synapse is excitatory (glutamate), the interneuron to the antagonist is inhibitory (glycine); Jendrassik increases it, rapid repetition extinguishes it. [[K1 s. 247–248]]</li>
    <li>Tone is the baseline contraction set by descending pathways via γ-motor neurons; the muscles are flaccid in spinal shock and become spastic after ≈ 2 weeks. [[K1 s. 248]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="55"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/54">← Chapter 54 · Skeletal muscle</a>
    <a href="#/dersler/fizyoloji/ek55">Next: Supplementary lesson · Spinal reflexes, muscle tone and posture →</a>
  </nav>
</section>`,
};
