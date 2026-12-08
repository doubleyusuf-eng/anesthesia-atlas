/* Fizyoloji Bölüm 44 · Nöronun yapısı ve işlevi (K1 İngilizce baskı s. 189–191).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz44-1'] = {
  no: 1, kok: 'On the functions of the nervous system and signal transmission:', kagit: 'Paper A · physiology, Chapter 44', kaynak: '[[K1 s. 189]]',
  onermeler: [
    { t: 'The three main functions of the nervous system are sensory input, integration and motor output.', d: true, n: 'True. Receptors detect a change and generate an action potential, the CNS processes the input and makes a decision, and neurons carry the signal to muscles and glands. [[K1 s. 189]]' },
    { t: 'Salivary secretion does not require motor output because it is a glandular secretion.', d: false, n: 'False. Even salivary secretion requires smooth muscle contraction; motor output is the only way of interacting with the external environment. [[K1 s. 189]]' },
    { t: 'In large myelinated nerves, conduction velocity can reach 120 m/s.', d: true, n: 'True. Conduction along the axon is relatively fast, whereas transmission across a chemical synapse is slower. [[K1 s. 189]]' },
    { t: 'Transmission across a chemical synapse is faster than conduction along the axon.', d: false, n: 'False. It is the other way round: nerve conduction is relatively fast and transmission across a chemical synapse is slower. [[K1 s. 189]]' },
    { t: 'Endocrine signalling is much slower than neural signalling because the hormone is carried to the target organ by the circulation.', d: true, n: 'True. The brain synthesises hormones and releases them into the circulation; the transport time slows endocrine signalling. [[K1 s. 189]]' },
  ],
};
VERI.sorular['fiz44-2'] = {
  no: 2, kok: 'On neuron structure and neuron types:', kagit: 'Paper A · physiology, Chapter 44', kaynak: '[[K1 s. 189–190]]',
  onermeler: [
    { t: 'The action potential usually arises first in the dendrites because the inputs are received there.', d: false, n: 'False. Even though input arrives at the dendrites, the action potential usually arises first at the axon hillock, where the density of voltage-gated Na⁺ channels is highest and the threshold is lowest. [[K1 s. 189]]' },
    { t: 'In the peripheral nervous system myelin is produced by Schwann cells, and in the CNS by oligodendrocytes.', d: true, n: 'True. Myelin consists of multiple layers of electrically insulating lipid and protein and speeds up conduction. [[K1 s. 189]]' },
    { t: 'Groups of cell bodies are called ganglia in the CNS and nuclei in the PNS.', d: false, n: 'False. It is the other way round: nuclei in the CNS and ganglia in the PNS. Cell bodies form grey matter, and myelinated axons form white matter. [[K1 s. 189]]' },
    { t: 'Pyramidal cells have a round cell body and few dendrites; they are found in the cerebellum.', d: false, n: 'False. The cell body of a pyramidal cell is triangular (hence the name), with a single axon and many dendrites, which it uses to integrate many afferent signals. It is found in the cerebral cortex and hippocampus. [[K1 s. 190]]' },
    { t: 'Amacrine cells of the retina are an example of anaxonic neurons.', d: true, n: 'True. In an anaxonic neuron the axon and dendrites cannot be distinguished. [[K1 s. 190]]' },
  ],
};
VERI.sorular['fiz44-3'] = {
  no: 3, kok: 'On the divisions of the nervous system and the layers of a peripheral nerve:', kagit: 'Paper A · physiology, Chapter 44', kaynak: '[[K1 s. 191]]',
  onermeler: [
    { t: 'Each fascicle is surrounded by endoneurium.', d: false, n: 'False. Endoneurium surrounds individual nerve fibres; the perineurium surrounds the fascicle, and the epineurium surrounds the whole nerve and its blood vessels. [[K1 s. 191]]' },
    { t: 'Somatic motor neurons are under voluntary control and are typically multipolar.', d: true, n: 'True. They receive input from many dendrites and conduct the resulting action potential to skeletal muscle through a single axon. [[K1 s. 191]]' },
    { t: 'Renshaw cells are excitatory interneurons.', d: false, n: 'False. Renshaw cells are simple inhibitory interneurons. [[K1 s. 191]]' },
    { t: 'The enteric nervous system functions relatively independently of the CNS, but the brain can influence it through autonomic neurons.', d: true, n: 'True. This is why the enteric system is sometimes called the "second brain". [[K1 s. 191]]' },
    { t: 'To reach the axon, a local anaesthetic must pass through the epineurium, perineurium and endoneurium, from outside to inside.', d: true, n: 'True. The connective tissue layers separate and insulate the axons; to act, the local anaesthetic must diffuse through all three. [[K1 s. 191]]' },
  ],
};

const D44_NAV = [
  ['d44-islev', 'Functions'], ['d44-yapi', 'Neuron structure'], ['d44-tip', 'Neuron types'],
  ['d44-bolum', 'Divisions'], ['d44-sinir', 'Peripheral nerve'],
  ['d44-p1', 'Part I'], ['d44-p2', 'Part II'], ['d44-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/44'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 44', baslik: 'Neuronal structure and function',
  lede: 'The nervous system is a complex network of specialised cells called neurons. It coordinates and controls the other organ systems. This chapter describes the parts of the neuron, the types of neuron, the divisions of the nervous system and the layers of a peripheral nerve. [[K1 s. 189]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D44_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d44-islev">
  <h2>Functions of the nervous system and signalling pathways</h2>
  <p class="intro">The nervous system has three basic tasks: sensory input, integration and motor output; neurons carry these out with two kinds of signal, neural and endocrine. [[K1 s. 189]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From stimulus to response: three functions and two signalling pathways</h3></div>
    <div data-viz="f44_sinyal"></div>
    <p class="viz-cap" aria-live="polite"><b>Sensory input.</b> A receptor detects a change in the internal or external environment and generates an action potential; the signal travels to the brain and spinal cord, that is, the central nervous system (CNS). Step through the stages, or race the neural and endocrine pathways. [[K1 s. 189]]</p>
    <p class="viz-foot">Schematic. Only the speed of 120 m/s comes from the book [[K1 s. 189]]. The times shown indicate relative durations.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The CNS processes the input and makes the decision on the basis of this integration. Motor output carries the action potential to muscles and glands; this is the only way of interacting with the external environment, and even salivary secretion requires smooth muscle contraction. This is why most of the nervous system is devoted to producing movement. [[K1 s. 189]]</p>
    <p><b>In the neural pathway</b> the action potential travels from the presynaptic cell body to the axon terminal. The signal then crosses an electrical or chemical synapse to the postsynaptic cell (a neuron, muscle cell or gland cell). Conduction along the axon is fast (up to 120 m/s in large myelinated nerves), whereas transmission across a chemical synapse is slower. <b>In the endocrine pathway</b> the brain synthesises a hormone and releases it into the circulation; because it is carried by the circulation, this pathway is much slower. [[K1 s. 189]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d44-yapi">
  <h2>Neuron structure</h2>
  <p class="intro">The neuron is the functional unit of the nervous system; although they differ in detail, every neuron has a cell body, dendrites, an axon and an axon terminal. [[K1 s. 189–190]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Stimulate a neuron: input at the dendrite, action potential at the axon hillock</h3></div>
    <div data-viz="f44_noron"></div>
    <p class="viz-cap" aria-live="polite"><b>Dendrites.</b> These are branched processes; they receive signals from other neurons through synapses and conduct them towards the cell body. Touch a part, or follow the signal with "Stimulate". [[K1 s. 189]]</p>
    <p class="viz-foot">Schematic neuron (parts of Figure 44.1 [[K1 s. 190]]); proportions and speeds are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>cell body</b> contains cytoplasm, a nucleus and organelles like other cells; protein synthesis and ATP production take place here. Because the mature neuron lacks the centrioles needed for cell division, it cannot enter mitosis. In the brain and spinal cord the cell bodies make up grey matter; clusters of cell bodies are called nuclei in the CNS and ganglia in the peripheral nervous system (PNS). [[K1 s. 189]]</p>
    <p>The <b>axon</b> is the long process arising from the cell body; the action potential arises at the axon hillock and is conducted away from the cell body. Because of its high density of voltage-gated Na⁺ channels, the hillock is the site of the lowest threshold in the cell. The axon may be unmyelinated or myelinated: myelin is produced by Schwann cells in the PNS and by oligodendrocytes in the CNS. Myelin, composed of multiple layers of insulating lipid and protein, speeds up conduction (Chapter 52); the lipid gives white matter its colour. At the axon terminal the neuron connects to another cell through a synapse; in a motor neuron this synapse is the neuromuscular junction. [[K1 s. 189]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Mature neurons also contain centrioles (as the basal body of the primary cilium). That they do not divide is attributed not to the absence of centrioles but to their having permanently exited the cell cycle (being postmitotic).</div>
</section>

<section class="wrap blk ders-sec" id="d44-tip">
  <h2>Neuron types</h2>
  <p class="intro">The same parts are arranged in different ways to form different neuron morphologies; the book lists six classes. [[K1 s. 190]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Six neuron classes: shape and where they are found</h3></div>
    <div data-viz="f44_tipler"></div>
    <p class="viz-cap" aria-live="polite"><b>Multipolar.</b> Dendrites enter the cell body directly without merging. The classic example is the motor neuron. Select a class. [[K1 s. 190]]</p>
    <p class="viz-foot">Schematic drawings (unipolar and anaxonic added to the four types in Figure 44.2 [[K1 s. 190]]).</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Class</th><th>Shape</th><th>Example</th></tr></thead>
      <tbody>
        <tr><td>Unipolar</td><td>A single axon arises from the cell body</td><td>Rare in humans; cochlea</td></tr>
        <tr><td>Bipolar</td><td>Cell body between the dendrites and the axon</td><td>Retina, olfactory neurons</td></tr>
        <tr><td>Pseudounipolar</td><td>Bipolar origin; cell body displaced to the side, near the middle of the axon</td><td>Most sensory neurons</td></tr>
        <tr><td>Multipolar</td><td>Dendrites enter the cell body without merging</td><td>Motor neuron</td></tr>
        <tr><td>Anaxonic</td><td>Axon and dendrites indistinguishable, a large tree attached to the cell body</td><td>Amacrine cell in the retina</td></tr>
        <tr><td>Pyramidal</td><td>Triangular cell body, one axon, many dendrites: integrates many afferent signals</td><td>Cerebral cortex, hippocampus</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Cochlear spiral ganglion neurons are usually classified as bipolar; a true unipolar neuron is very rare in humans.</div>
</section>

<section class="wrap blk ders-sec" id="d44-bolum">
  <h2>Divisions of the nervous system</h2>
  <p class="intro">The nervous system works as a whole, but it is traditionally divided into the CNS and the PNS. [[K1 s. 191]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CNS and PNS: which cell does what?</h3></div>
    <div data-viz="f44_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Brain.</b> The site of higher-order integration of sensory input, motor output, thinking and learning. Touch a box on the map. [[K1 s. 191]]</p>
    <p class="viz-foot">Schematic classification map; the body drawing is not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>CNS.</b> The spinal cord contains the long sensory and motor tracts that carry information between the periphery and the CNS, and local integrative networks. Within the CNS, interneurons connect neurons to one another; as examples the book gives Renshaw cells (simple inhibitory interneurons), multipolar cells and pyramidal cells. [[K1 s. 191]]</p>
    <p><b>PNS.</b> Sensory (afferent) neurons carry information from the external environment and the internal organs to the CNS; most are pseudounipolar, with their cell bodies in the dorsal root ganglion, on a process beside the axon. Somatic motor (efferent) neurons are under voluntary control and are typically multipolar: they receive input from many dendrites and conduct the action potential to skeletal muscle through a single axon. Enteric neurons form an extensive network surrounding the gastrointestinal tract; because it works relatively independently of the CNS it is also called the "second brain", but the brain can influence it through autonomic neurons. Autonomic neurons carry out the primitive "housekeeping" of the internal organs and emergency responses; they mediate involuntary functions and are classified as sympathetic or parasympathetic (Chapter 59). [[K1 s. 191]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Pyramidal cells are generally projection neurons that send axons to distant regions and are not counted as interneurons; "multipolar" is likewise a name for a shape, not a function.</div>
</section>

<section class="wrap blk ders-sec" id="d44-sinir">
  <h2>Layers of the peripheral nerve and local anaesthetic</h2>
  <p class="intro">A peripheral nerve is a bundle made up of many axons; connective tissue physically separates the axons and electrically insulates them, producing a layered, onion-like structure. [[K1 s. 191]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Nerve cross-section: which layers does local anaesthetic cross to reach the axon?</h3></div>
    <div data-viz="f44_katman"></div>
    <p class="viz-cap" aria-live="polite"><b>Epineurium.</b> The thick outer layer of the nerve; it surrounds the fascicles and their blood vessels together. With "Inject", watch the local anaesthetic spread inwards, or touch a layer. [[K1 s. 191]]</p>
    <p class="viz-foot">Schematic cross-section; layer thicknesses and diffusion time are illustrative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>From outside to inside: the <b>epineurium</b> surrounds the fascicles and their vessels; the <b>perineurium</b> gathers many nerve fibres into bundles called fascicles and supports them; the <b>endoneurium</b> is the thin connective tissue surrounding each nerve fibre. A myelinated axon is wrapped by the myelin of a Schwann cell; an axon ensheathed in myelin is often called a nerve fibre. [[K1 s. 191]]</p>
    <p>Clinical consequence: to act on the axons, the local anaesthetic must diffuse through these three layers, crossing in turn the epineurium, perineurium and endoneurium. [[K1 s. 191]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d44-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions cover: the three functions of the nervous system, the speed of neural and endocrine signalling (120 m/s, synaptic delay), the parts of the neuron, the lowest threshold at the axon hillock, the cells that make myelin, grey and white matter, nuclei and ganglia, the six neuron classes and their examples, CNS and PNS cell types, the Renshaw cell, the enteric system and the three layers of a peripheral nerve. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz44-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz44-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz44-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d44-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Could you draw a typical neuron and describe its parts? In a peripheral nerve block, which layers does the local anaesthetic cross to reach the axon?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Framework.</b> The neuron is the functional unit of the nervous system; the nervous system carries out sensory input, integration and motor output, and uses neural and endocrine signals. [[K1 s. 189]]</li>
    <li><b>Cell body.</b> Nucleus, organelles; protein synthesis and ATP. No centrioles, hence no mitosis (according to the book). Grey matter; nuclei in the CNS, ganglia in the PNS. [[K1 s. 189]]</li>
    <li><b>Dendrite and axon.</b> The dendrite carries synaptic input to the cell body; the action potential arises at the axon hillock, which is rich in Na⁺ channels, and is conducted away from the cell body. Myelin: Schwann cells in the PNS, oligodendrocytes in the CNS; it speeds up conduction (up to 120 m/s) and makes white matter. [[K1 s. 189]]</li>
    <li><b>Axon terminal.</b> Connects to another cell through a synapse; the neuromuscular junction in a motor neuron. Transmission across a chemical synapse is slower than axonal conduction. [[K1 s. 189]]</li>
    <li><b>Neuron types.</b> Unipolar, bipolar (retina, olfactory), pseudounipolar (most sensory neurons, dorsal root ganglion), multipolar (motor neuron), anaxonic (amacrine), pyramidal (cortex, hippocampus). [[K1 s. 190–191]]</li>
    <li><b>Peripheral nerve.</b> From outside to inside: epineurium (fascicles and vessels), perineurium (fascicle), endoneurium (single fibre); the local anaesthetic must cross all three. [[K1 s. 191]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On the left draw a cell body with dendrites, the axon hillock, a myelinated axon with nodes of Ranvier between myelin segments, and terminal boutons; show the direction of the action potential with an arrow. To the right add a cross-section of a peripheral nerve: the outer ring is the epineurium, inside it fascicles surrounded by perineurium, and within each fascicle fibres with endoneurium. [[K1 s. 190–191]]</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why does the action potential start at the axon hillock rather than the dendrite? Which cells make myelin? Where does the colour of grey and white matter come from? What type is a sensory neuron, and where is its cell body? Why is the enteric system called the "second brain"? All the answers are in the sections above. [[K1 s. 189–191]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d44-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Three functions: sensory input → integration in the CNS → motor output to muscles and glands; motor output is the only way of interacting with the external environment. [[K1 s. 189]]</li>
    <li>Neural signalling is fast (up to 120 m/s in a myelinated nerve), transmission across a chemical synapse is slower, and endocrine signalling is much slower. [[K1 s. 189]]</li>
    <li>Cell body: synthesis and ATP, no mitosis; grey matter; nuclei in the CNS, ganglia in the PNS. [[K1 s. 189]]</li>
    <li>The action potential arises at the axon hillock, which has the lowest threshold; myelin (Schwann cell/oligodendrocyte) speeds up conduction and makes white matter; the terminal of a motor neuron is the neuromuscular junction. [[K1 s. 189]]</li>
    <li>Six classes: unipolar, bipolar, pseudounipolar (most sensory), multipolar (motor), anaxonic (amacrine), pyramidal (cortex). [[K1 s. 190]]</li>
    <li>PNS: sensory (afferent), somatic motor (efferent, voluntary), enteric ("second brain") and autonomic (involuntary; sympathetic, parasympathetic) neurons; the Renshaw cell is an inhibitory interneuron. [[K1 s. 191]]</li>
    <li>Nerve layers from outside to inside: epineurium, perineurium, endoneurium; local anaesthetic crosses all three. [[K1 s. 191]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="44"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/43">← Chapter 43 · Exercise testing</a>
    <a href="#/dersler/fizyoloji/45">Next: Chapter 45 · The brain →</a>
  </nav>
</section>`,
};
