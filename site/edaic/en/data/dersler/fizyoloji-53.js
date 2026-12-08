/* Fizyoloji Bölüm 53 · Sinapslar ve nöromüsküler kavşak (K1 İngilizce baskı s. 231–238).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz53-1'] = {
  no: 1, kok: 'For synapses, neurotransmitters, postsynaptic potentials and general anaesthetics:', kagit: 'Paper A · physiology, Chapter 53', kaynak: '[[K1 s. 231–234]]',
  onermeler: [
    { t: 'Signal transmission at electrical synapses is unidirectional and shows a marked synaptic delay.', d: false, n: 'False. Electrical synapses formed by gap junctions are bidirectional and conduct local current without synaptic delay, faster than chemical synapses. [[K1 s. 231]]' },
    { t: 'Glutamate is the most common excitatory neurotransmitter, found at more than 90% of synapses in the brain.', d: true, n: 'True. GABA, the second most common neurotransmitter in the brain, is the main inhibitory neurotransmittery neurotransmitter; glycine is particularly common in the spinal cord and brainstem. [[K1 s. 231]]' },
    { t: 'Spontaneous exocytosis of a single vesicle produces a depolarisation at the postsynaptic membrane large enough to exceed the threshold potential.', d: false, n: 'False. Spontaneous release of a single vesicle produces only a miniature depolarisation of 0.5 mV; it cannot reach threshold and decays back to the resting membrane potential. [[K1 s. 233]]' },
    { t: 'In a chloride-mediated IPSP the Cl⁻ Nernst potential (−70 mV) is close to the resting membrane potential, so membrane voltage changes little, but the chloride clamp makes depolarisation more difficult.', d: true, n: 'True. To reach threshold, excitatory Na⁺ entry must exceed both Cl⁻ entry and K⁺ efflux. [[K1 s. 233]]' },
    { t: 'Benzodiazepines bind to the site between the α and γ subunits of the GABAA receptor and increase the receptor\'s affinity for GABA.', d: true, n: 'True. A subset of GABAA receptors carries this site; the conformational change raises GABA affinity. [[K1 s. 234]]' },
  ],
};
VERI.sorular['fiz53-2'] = {
  no: 2, kok: 'For the structure of the neuromuscular junction, the acetylcholine cycle and the nicotinic receptor:', kagit: 'Paper A · physiology, Chapter 53', kaynak: '[[K1 s. 235–237]]',
  onermeler: [
    { t: 'For the nicotinic ACh receptor at the motor end-plate to open, two ACh molecules must bind to its two α subunits.', d: true, n: 'True. The adult junctional AChR consists of two α, one β, one δ and one ε subunit arranged as a cylinder, and stays open for about 1 ms when activated. [[K1 s. 236]]' },
    { t: 'About 80% of the vesicles in the terminal bouton are docked at the active zone and ready for immediate release.', d: false, n: 'False. Active zone vesicles ready for immediate release are only 1% of the total; about 80% are in the reserve pool and about 20% in the stationary store, which cannot release ACh. [[K1 s. 236]]' },
    { t: 'Because of the safety margin of neuromuscular transmission, muscle relaxants must block 70–80% of ACh receptors to stop transmission.', d: true, n: 'True. An action potential releases >250,000 ACh molecules from 50–100 vesicles, and the end-plate potential far exceeds threshold. [[K1 s. 236]]' },
    { t: 'At the motor end-plate, ACh receptors are concentrated mainly in the troughs of the junctional folds, whereas acetylcholinesterase is concentrated at the crests.', d: false, n: 'False. The crests, directly opposite the active zone, are densely packed with >1,000,000 AChRs; AChE lies mainly in the troughs (junctional folds). [[K1 s. 236]]' },
    { t: 'Stimulation of presynaptic ACh receptors limits ACh release by suppressing the movement of vesicles to the active zone.', d: false, n: 'False. When released ACh binds presynaptic AChRs, Na⁺ enters the terminal bouton and triggers mobilisation of vesicles from the reserve pool to the active zone. [[K1 s. 237]]' },
  ],
};
VERI.sorular['fiz53-3'] = {
  no: 3, kok: 'For drugs acting at the neuromuscular junction, myasthenia gravis and denervation hypersensitivity:', kagit: 'Paper A · physiology, Chapter 53', kaynak: '[[K1 s. 236–238]]',
  onermeler: [
    { t: 'Suxamethonium is rapidly hydrolysed by acetylcholinesterase in the junctional folds and removed from the end-plate.', d: false, n: 'False. Suxamethonium is not hydrolysed by AChE; the channel stays open and the muscle membrane stays depolarised until it diffuses away from the AChR. [[K1 s. 237]]' },
    { t: 'Magnesium and aminoglycosides block presynaptic voltage-gated Ca²⁺ channels and thereby inhibit ACh exocytosis.', d: true, n: 'True. This mechanism explains the risk of muscle weakness in patients receiving prolonged Mg²⁺ infusion in pre-eclampsia. [[K1 s. 237]]' },
    { t: 'In myasthenia gravis, IgG autoantibodies reduce the number of postsynaptic AChRs and flatten the junctional folds, making the end-plate potential smaller.', d: true, n: 'True. About 10% of patients are seronegative for AChR antibodies; the book explains these cases by autoantibodies against the postsynaptic protein MuSK (in reality only some of them have anti-MuSK). [[K1 s. 237]]' },
    { t: 'In extrajunctional ACh receptors that proliferate after denervation, the adult ε subunit replaces the fetal γ subunit.', d: false, n: 'False. On the contrary, in extrajunctional AChRs the fetal γ subunit replaces the adult ε subunit. [[K1 s. 237–238]]' },
    { t: 'Extrajunctional ACh receptors staying open for up to 10 ms and proliferating over the whole muscle membrane predispose to life-threatening hyperkalaemia after suxamethonium.', d: true, n: 'True. The large number of open cation channels and the prolonged open time markedly increase K⁺ efflux into plasma. [[K1 s. 238]]' },
  ],
};

const D53_NAV = [
  ['d53-tur', 'Synapses and messengers'], ['d53-iletim', 'Release and termination'], ['d53-potansiyel', 'EPSP and IPSP'],
  ['d53-ga', 'General anaesthetics'], ['d53-nmj', 'Neuromuscular junction'], ['d53-ilac', 'Drugs acting at the NMJ'],
  ['d53-mg', 'Myasthenia gravis'], ['d53-denerv', 'Denervation'],
  ['d53-p1', 'Part I'], ['d53-p2', 'Part II'], ['d53-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/53'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 53', baslik: 'Synapses and the neuromuscular junction',
  lede: 'Synapses govern signal transmission between two excitable cells. From the action of general anaesthetics at central synapses to muscle relaxants, from myasthenia gravis to denervation hyperkalaemia, the main targets of anaesthetic practice lie at these junctions. [[K1 s. 231–238]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D53_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d53-tur">
  <h2>Types of synapse and classes of neurotransmitter</h2>
  <p class="intro">A synapse is the functional point of contact between two excitable cells where a signal is passed on; transmission occurs either through a chemical messenger or directly through an electrical current. [[K1 s. 231]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Chemical synapse versus electrical synapse</h3></div>
    <div data-viz="f53_tur"></div>
    <p class="viz-cap" aria-live="polite"><b>Chemical synapse.</b> The action potential releases neurotransmitter into the 20–50 nm synaptic cleft; because release, diffusion and receptor binding take time, there is a synaptic delay and transmission is unidirectional. Switch to the electrical synapse. [[K1 s. 231]]</p>
    <p class="viz-foot">Schematic comparison; the 20–50 nm cleft width is from the book [[K1 s. 231]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>At a chemical synapse</b> the action potential reaching the presynaptic membrane triggers the release of a chemical messenger called a neurotransmitter into the 20–50 nm wide <b>synaptic cleft</b>; the messenger excites or inhibits the postsynaptic cell. Because release, diffusion and receptor binding each take time, a <b>synaptic delay</b> arises and the signal passes only from the presynaptic to the postsynaptic cell (<b>unidirectional</b>); the typical example is the neuromuscular junction (NMJ) between the terminal bouton of an α-motor neurone and the motor end-plate of skeletal muscle. [[K1 s. 231]]</p>
    <p><b>At an electrical synapse</b> neighbouring cells are coupled by <b>gap junctions</b> that pass electrical current; the presynaptic action potential directly generates a local current in the postsynaptic cell and so triggers an action potential. With no synaptic delay it is faster than a chemical synapse and the signal can pass in both directions (<b>bidirectional</b>); cardiac muscle, where rapid conduction is essential, is the classic example (Chapter 57). [[K1 s. 231]]</p>
    <p>A neurotransmitter is a substance released by a neurone at a synapse that acts on the postsynaptic cell; most are <b>excitatory</b> (initiating an action potential in nerve and muscle, or secretion in a gland), and <b>glutamate</b>, found at more than 90% of brain synapses, is the commonest excitatory messenger. <b>Inhibitory</b> messengers lower the probability of firing by increasing postsynaptic K⁺ conductance and causing hyperpolarisation, or by increasing Cl⁻ conductance: <b>GABA</b>, the second most common messenger in the brain, is the main inhibitory neurotransmitter, whereas <b>glycine</b> is particularly common in the spinal cord and brainstem. The same messenger can have opposite effects at different receptors; for example <b>acetylcholine (ACh)</b> is excitatory at the nicotinic receptors of the NMJ but gives an inhibitory response at the muscarinic M₂ receptors of the heart. [[K1 s. 231–232]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Group</th><th>Subclasses and examples</th></tr></thead>
    <tbody>
      <tr><td><b>Small molecules (3 main classes)</b></td><td><b>Amines:</b> acetylcholine (ACh), histamine, serotonin (5-HT), catecholamines (noradrenaline, adrenaline, dopamine) · <b>Amino acids:</b> γ-aminobutyric acid (GABA), glycine, glutamate · <b>Purines:</b> ATP, adenosine [[K1 s. 231]]</td></tr>
      <tr><td><b>Large molecules (&gt;50 neuroactive peptides)</b></td><td><b>Opioids:</b> β-endorphin, enkephalins · <b>Tachykinins:</b> substance P, neurokinins · <b>Secretins</b> · <b>Somatostatins</b> [[K1 s. 231]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d53-iletim">
  <h2>Release and termination at a chemical synapse</h2>
  <p class="intro">An action potential reaching the terminal bouton releases neurotransmitter by Ca²⁺-dependent exocytosis; once the messenger has done its job it is rapidly cleared from the cleft to prevent unwanted repeated stimulation. [[K1 s. 232, 235]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four steps from Ca²⁺ entry to clearance</h3></div>
    <div data-viz="f53_iletim"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Ca²⁺ entry.</b> An action potential reaching the terminal bouton opens N-type voltage-gated Ca²⁺ channels; Ca²⁺ diffuses from the ECF into the cell down its electrochemical gradient. Move on to the next step. [[K1 s. 232]]</p>
    <p class="viz-foot">Schematic chemical synapse; vesicle and molecule numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Neurotransmitters are stored in vesicles docked at the <b>active zone</b> of the presynaptic membrane, and occasionally single vesicles fuse spontaneously with the membrane. When an action potential travelling along the axon depolarises the terminal bouton, <b>N-type voltage-gated Ca²⁺ channels</b> open and Ca²⁺ enters from the extracellular fluid (ECF). Axonal Ca²⁺ binds <b>synaptotagmin</b> on the vesicle membrane; this protein, together with the <b>SNARE</b> proteins (soluble N-ethylmaleimide-sensitive fusion attachment protein [SNAP] receptor), triggers exocytosis of 50–100 vesicles. The large amount of neurotransmitter released diffuses across the short cleft down its concentration gradient and binds specific receptors on the postsynaptic membrane. [[K1 s. 232–233]]</p>
    <p>To prevent repeated stimulation of the postsynaptic cell, the neurotransmitter is removed in three ways: <b>diffusion</b> out of the cleft down the concentration gradient (a minor and relatively slow route), <b>breakdown</b> by specific enzymes in the cleft (e.g. hydrolysis of ACh to acetic acid and choline by acetylcholinesterase [AChE]) and <b>neuronal reuptake</b>. Catecholamines such as noradrenaline and dopamine, which are metabolically expensive to synthesise, are taken back across the presynaptic membrane by active transport and repackaged into vesicles for re-release; clinically, selective serotonin reuptake inhibitors (SSRIs) block reuptake of serotonin in the CNS and <b>cocaine</b> blocks reuptake of dopamine, prolonging the action of the messenger. [[K1 s. 235]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d53-potansiyel">
  <h2>Ionotropic and metabotropic receptors: EPSP and IPSP</h2>
  <p class="intro">Postsynaptic receptors open the channel either directly or indirectly through intracellular messengers; the direction of ion current moves the membrane potential towards threshold (EPSP) or away from it (IPSP). [[K1 s. 233]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Number of vesicles, EPSP summation and IPSP</h3></div>
    <div data-viz="f53_potansiyel"></div>
    <p class="viz-cap" aria-live="polite"><b>EPSP · 1 vesicle.</b> Spontaneous exocytosis of a single vesicle produces only a miniature depolarisation of 0.5 mV; it cannot reach threshold (−55 mV) and decays back to −70 mV. Increase the number of vesicles. [[K1 s. 233–234]]</p>
    <p class="viz-foot">Schematic potential curves; the −70 mV RMP, −55 mV threshold, +30 mV peak and 0.5 mV single-vesicle response are from the book [[K1 s. 233–234]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Ionotropic receptors</b> are ligand-gated postsynaptic ion channels; when the neurotransmitter binds, the conformation changes and the channel opens directly. <b>Metabotropic receptors</b> also change shape on binding, but they are linked to membrane ion channels indirectly, generally through intracellular chemical messengers involving a <b>G protein</b>; the muscarinic M₂ ACh receptor of the cardiac pacemaker cells is an important example (Chapter 57). [[K1 s. 233]]</p>
    <p>In an <b>excitatory postsynaptic potential (EPSP)</b> non-specific cation channels open; because Na⁺ entering down its electrochemical gradient exceeds K⁺ leaving, net cation entry depolarises the membrane. There are usually plenty of postsynaptic channels, so the size of the EPSP is determined by the number of vesicles released: spontaneous release of a single vesicle produces a miniature depolarisation of <b>0.5 mV</b>, too small to reach threshold, which decays back to the resting membrane potential (RMP, −70 mV), whereas the summed effect of many vesicles discharged simultaneously by an action potential exceeds threshold (−55 mV) and triggers a postsynaptic action potential. [[K1 s. 233–234]]</p>
    <p>In an <b>inhibitory postsynaptic potential (IPSP)</b> ligand-gated <b>K⁺</b> or <b>Cl⁻ channels</b> open in the postsynaptic membrane. When K⁺ channels open, positively charged K⁺ ions flow from the cell into the synaptic cleft, hyperpolarising the membrane and moving it away from threshold. When Cl⁻ channels open, the Cl⁻ Nernst potential (−70 mV) is at about the same voltage as the RMP, so Cl⁻ entry barely changes the membrane potential; however, an excitatory signal trying to reach threshold must then provide enough Na⁺ entry to overcome the combined effect of Cl⁻ entry and K⁺ efflux, and this is called the <b>chloride clamp</b>. [[K1 s. 233–234]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d53-ga">
  <h2>Clinical relevance: mechanism of action of general anaesthetics</h2>
  <p class="intro">General anaesthetics have been given since 1846, yet their exact mechanisms are still debated; according to the receptor theory, the most plausible explanation, they target two main transmembrane proteins in the CNS. [[K1 s. 233–234]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>GABAA potentiation and NMDA blockade</h3></div>
    <div data-viz="f53_ga"></div>
    <p class="viz-cap" aria-live="polite"><b>GABAA · Benzodiazepine.</b> On the five-subunit Cl⁻ channel, a benzodiazepine binds between the α and γ subunits at a site distinct from the GABA binding site and increases the receptor's affinity for GABA. Select the other drug groups. [[K1 s. 234]]</p>
    <p class="viz-foot">Schematic subunit arrangement; binding sites are conceptual [[K1 s. 234]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>GABAA receptor</b>, which uses the inhibitory transmitter GABA, consists of <b>five subunits</b> arranged around a central Cl⁻ channel. <b>Benzodiazepines</b> attach to a subset of these receptors at a site separate from the GABA binding site, <b>between the α and γ subunits</b>; the resulting conformational change increases the receptor's affinity for GABA. <b>Propofol, thiopental and etomidate</b> also work, at least in part, through GABAA and bind at a site distant from the GABA site to increase Cl⁻ conductance; however, their exact binding sites and why their effects differ from those of benzodiazepines are not yet known. [[K1 s. 234]]</p>
    <p>The tetrameric <b>NMDA receptor</b>, which uses the excitatory transmitter glutamate, is the target of agents that reduce excitatory transmission: <b>ketamine</b> binds at a site distant from the glutamate site (the book describes this as a conformational change that prevents glutamate binding; according to established pharmacology, ketamine is in fact a non-competitive antagonist that blocks the open channel pore); <b>nitrous oxide (N₂O)</b> and <b>xenon (Xe)</b> are also thought to exert their anaesthetic effects through NMDA receptor antagonism. [[K1 s. 234]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d53-nmj">
  <h2>The neuromuscular junction: structure, vesicle pools and safety margin</h2>
  <p class="intro">The neuromuscular junction (NMJ) is the specialised chemical synapse between a myelinated α-motor neurone arising from the anterior horn of the spinal cord and a skeletal muscle cell. [[K1 s. 235]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The NMJ from synthesis to muscle action potential</h3></div>
    <div data-viz="f53_nmj"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Structure and the three vesicle pools.</b> In the terminal bouton, 1% of vesicles, each carrying ≈5000 ACh molecules (one quantum), are docked at the active zone. ≈80% are in the reserve pool and ≈20% in the stationary store; opposite them the end-plate crests carry &gt;1,000,000 AChRs and the troughs contain AChE. [[K1 s. 235–236]]</p>
    <p class="viz-foot">Schematic section of the junction; proportions and subunit arrangement are representative [[K1 s. 235–237]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The axon of the α-motor neurone is myelinated for rapid motor conduction and branches before reaching the junction to stimulate several muscle cells; an α-motor neurone and the muscle cells it stimulates form a <b>motor unit</b>. The junction has three components: <b>terminal boutons</b> carrying ACh vesicles, the <b>synaptic cleft</b> and the <b>motor end-plate</b>, folded into crests and troughs. On the crests directly opposite the active zones, more than <b>1,000,000</b> nicotinic ACh receptors (AChRs) are concentrated in each end-plate, whereas the troughs contain the enzyme <b>AChE</b>. [[K1 s. 235–236]]</p>
    <p>In the axoplasm of the nerve terminal, <b>choline</b> (from the diet or liver synthesis) and <b>acetyl-CoA</b>, made in axonal mitochondria, are converted to ACh by <b>choline-O-acetyltransferase</b>. The ACh is then packaged into vesicles. Each vesicle contains about <b>5000 ACh molecules</b> (one <b>quantum</b>) and the vesicles are divided into three functional pools: <b>active zone vesicles</b> (1%), docked on the presynaptic membrane and ready for immediate release; the <b>reserve pool</b> (≈80%), which advances to replace those used; and the <b>stationary store</b> (≈20%), which does not release its ACh. [[K1 s. 236]]</p>
    <p>When the action potential opens voltage-gated Ca²⁺ channels, the Ca²⁺ that enters initiates exocytosis of <b>&gt;250,000 ACh</b> molecules from 50–100 vesicles at the active zone. The nicotinic AChR, a ligand-gated non-specific cation channel, consists of <b>two α, one β, one δ and one ε</b> subunit arranged as a cylinder; for the channel to open, <b>two ACh molecules must bind the two α subunits</b>. The channel stays open for only <b>≈1 ms</b>, and net cation entry through Na⁺ and K⁺ diffusion depolarises the postsynaptic membrane. Because far more ACh is released than is needed, the resulting <b>end-plate potential (EPP)</b> easily exceeds threshold and triggers the muscle action potential: owing to this clinical <b>safety margin</b>, <b>70–80%</b> of AChRs must be blocked by muscle relaxants to stop transmission. [[K1 s. 236]]</p>
    <p>AChE in the junctional folds (whose active site has <b>anionic</b> and <b>esteratic</b> binding sites) rapidly breaks ACh down into choline and acetic acid. AChRs are found in two further places besides the postsynaptic membrane: <b>presynaptic AChRs</b>, which when bound by released ACh let Na⁺ into the terminal bouton and start mobilisation of vesicles from the reserve pool to the active zone; and <b>extrajunctional AChRs</b> outside the junction, which are very scarce in healthy muscle but proliferate over the whole muscle membrane after denervation. [[K1 s. 236–237]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book states that both breakdown products of ACh are actively transported across the presynaptic membrane for resynthesis [[K1 s. 236]]. In fact the main product taken up into the presynaptic terminal by a high-affinity transporter is choline; the acetyl group comes from acetyl-CoA produced in mitochondria.</div>
</section>

<section class="wrap blk ders-sec" id="d53-ilac">
  <h2>Clinical relevance: drugs acting at the neuromuscular junction</h2>
  <p class="intro">Neuromuscular transmission can be interrupted at different steps, from ACh synthesis and exocytosis to the postsynaptic receptor; anticholinesterases, on the other hand, prolong the life of ACh at the junction. [[K1 s. 236–237]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Presynaptic blockers, muscle relaxants and anticholinesterases</h3></div>
    <div data-viz="f53_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Presynaptic blockers.</b> Hemicholinium blocks choline uptake, Mg²⁺ and aminoglycosides block voltage-gated Ca²⁺ channels, and botulinum toxin targets the vesicle-docking protein SNAP-25; all prevent ACh release. Select the other drug groups. [[K1 s. 236–237]]</p>
    <p class="viz-foot">Schematic sites of action and end-plate response [[K1 s. 236–237]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>At the presynaptic level, <b>hemicholinium</b> blocks choline uptake into the nerve axon and so prevents ACh synthesis. Vesicle exocytosis can be stopped in two ways: <b>Mg²⁺ and aminoglycosides</b> block presynaptic voltage-gated Ca²⁺ channels (this is why patients receiving prolonged Mg²⁺ infusion in pre-eclampsia risk muscle weakness); <b>botulinum toxin</b>, in contrast, cleaves <b>SNAP-25</b>, the protein essential for docking of vesicles on the presynaptic membrane. [[K1 s. 236–237]]</p>
    <p>Depolarising muscle relaxants such as <b>suxamethonium</b> are chemically two ACh molecules joined end to end; the distance between them is exactly right to bind both α subunits of the AChR at once. Behaving like ACh, it opens the cation channel and depolarises the end-plate, but it is <b>not hydrolysed by AChE</b>: the channel stays open for a long time and the muscle membrane stays depolarised. The muscle action potential can fire only once, because the fast voltage-gated Na⁺ channels around the end-plate are inactivated right after opening with depolarisation and cannot return to the resting state until suxamethonium diffuses away from the AChR and the membrane repolarises. The clinical picture is <b>muscle fasciculations</b> followed by <b>flaccid paralysis</b>. [[K1 s. 237]]</p>
    <p><b>Non-depolarising muscle relaxants</b> (aminosteroids and benzylisoquinoliniums) compete with ACh for the AChR binding site; having no intrinsic activity at the receptor, they produce <b>flaccid paralysis</b> without an initial contraction. <b>Anticholinesterases</b> bind reversibly or irreversibly to the anionic and esteratic sites of AChE and stop ACh breakdown. [[K1 s. 236–237]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d53-mg">
  <h2>Clinical relevance: myasthenia gravis</h2>
  <p class="intro">Myasthenia gravis (MG) is an autoimmune disease caused by IgG autoantibodies directed against the nicotinic ACh receptors of the NMJ, with weakness that increases with repeated activity (fatigable weakness). [[K1 s. 237]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>End-plate potential and safety margin during repeated stimulation</h3></div>
    <div data-viz="f53_mg"></div>
    <p class="viz-cap" aria-live="polite"><b>Healthy NMJ.</b> Thanks to the wide safety margin (70–80% block threshold), with repeated stimulation the EPP comfortably exceeds the muscle action potential threshold (100%) every time. Switch to the myasthenia gravis view. [[K1 s. 236–237]]</p>
    <p class="viz-foot">Successive EPP amplitudes (threshold = 100%) illustrate the narrowing safety margin and fatigability [[K1 s. 236–237]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The inflammation triggered by the autoantibody attack not only reduces the number of AChRs but also flattens the folds of the postsynaptic membrane, widening the distribution of AChRs and AChE; reduced ACh–AChR interaction makes the EPP smaller and lowers the probability of generating an action potential in the muscle fibre, producing weakness. According to the book, autoimmune destruction of presynaptic AChRs also means that fewer vesicles are moved from the reserve pool to the active zone during repeated firing, so progressively less ACh is released into the cleft; this is the basis of the <b>rapid fatigue</b> in MG. [[K1 s. 237]]</p>
    <p><b>10% of patients with MG are seronegative</b>, that is, they do not form autoantibodies against the nicotinic AChR; instead they develop autoantibodies against <b>MuSK</b>, a protein in the postsynaptic membrane, causing inflammation of the motor end-plate and the same clinical effects. [[K1 s. 237]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> Human end-plate recordings have shown that in AChR-associated MG quantal ACh release is not reduced, and that the decline in release also seen at healthy synapses brings the end-plate potential below threshold because the postsynaptic safety margin is narrower. In addition, MuSK antibodies are found only in a subgroup of AChR-seronegative cases, not in all of them.</div>
</section>

<section class="wrap blk ders-sec" id="d53-denerv">
  <h2>Clinical relevance: denervation hypersensitivity</h2>
  <p class="intro">After denervation, extrajunctional ACh receptors that spread over the whole muscle membrane differ structurally from junctional receptors and can cause fatal hyperkalaemia when suxamethonium is given. [[K1 s. 237–238]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Adult (ε) and fetal (γ) receptors: K⁺ efflux</h3></div>
    <div data-viz="f53_denerv"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal muscle (2αβδε).</b> ACh receptors are almost exclusively at the motor end-plate and stay open ≈1 ms when activated; the rise in plasma K⁺ after suxamethonium is limited. Switch to the denervated muscle view. [[K1 s. 236–238]]</p>
    <p class="viz-foot">Schematic comparison; the open times of ≈1 ms and ≤10 ms and the limits of 24 hours / ≈100 days are from the book [[K1 s. 236, 238]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Extrajunctional AChRs also have five subunits, but the <b>fetal γ subunit</b> replaces the <b>ε subunit</b> of the adult end-plate. Besides burns and acute spinal cord injury, the classic examples of <b>acute denervation</b>, states of <b>chronic denervation</b> (motor neurone disease and peripheral neuropathies such as Charcot–Marie–Tooth disease) also increase extrajunctional receptors across the whole muscle cell membrane. [[K1 s. 237–238]]</p>
    <p>In these patients, giving suxamethonium can cause life-threatening <b>hyperkalaemia</b> through a combination of two effects: the drug binds both junctional and the many extrajunctional AChRs, opening a large number of cation channels, and the opened extrajunctional channels stay open for <b>up to 10 ms</b> (much longer than junctional receptors), greatly increasing K⁺ efflux from the cell. According to the book, because these receptors take some time to develop after acute denervation, the risk of clinical hyperkalaemia begins <b>24 hours after</b> injury (suxamethonium can be given safely in the first 24 hours); the risk is thought to fall enough after about <b>100 days</b> to allow careful use, while in chronic denervation the response is unpredictable, depending on the number of receptors formed. [[K1 s. 238]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> In clinical practice, the onset and duration of the hyperkalaemia risk after burns and denervation vary with the extent and chronicity of the injury; 100 days is not regarded as a definite safety limit, and suxamethonium is avoided as long as the pathology persists.</div>
</section>

<section class="wrap blk ders-sec" id="d53-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF topics: differences between chemical and electrical synapses (20–50 nm, delay, direction), distribution of glutamate/GABA/glycine, the N-type Ca²⁺ channel and synaptotagmin–SNARE, the 0.5 mV miniature potential and the chloride clamp (−70 mV), general anaesthetics acting through GABAA and NMDA, NMJ vesicle pools (1% / 80% / 20%, 5000 ACh), the 2αβδε structure and the 70–80% safety margin, suxamethonium and non-depolarising block, MG and MuSK, the fetal γ subunit and suxamethonium hyperkalaemia. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz53-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz53-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz53-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d53-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the structure of the neuromuscular junction and how the motor nerve action potential generates an action potential in skeletal muscle. How does suxamethonium block this junction, and why can it be dangerous in a patient with severe burns?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Structure.</b> Terminal bouton of a myelinated α-motor neurone arising from the anterior horn, a 20–50 nm synaptic cleft and a folded motor end-plate: &gt;1,000,000 nicotinic AChRs on the crests, AChE in the troughs. [[K1 s. 231, 235–236]]</li>
    <li><b>Synthesis and pools.</b> Choline + mitochondrial acetyl-CoA → choline-O-acetyltransferase; quantum ≈ 5000 ACh; 1% active zone (docked), ≈80% reserve pool, ≈20% stationary store; presynaptic AChRs mobilise the reserve pool. [[K1 s. 236–237]]</li>
    <li><b>Release and receptor.</b> AP → N-type voltage-gated Ca²⁺ channels → Ca²⁺–synaptotagmin and SNARE → &gt;250,000 ACh from 50–100 vesicles; 2 ACh bind the two α subunits of the 5-subunit (2α, β, δ, ε) AChR → cation channel open ≈1 ms. [[K1 s. 232, 236]]</li>
    <li><b>EPP, safety margin and termination.</b> The net inward cation current from Na⁺ and K⁺ movement brings the EPP well above threshold (70–80% must be blocked); AChE (anionic and esteratic sites) breaks ACh down into choline and acetic acid. [[K1 s. 236]]</li>
    <li><b>Suxamethonium block.</b> Two ACh joined end to end; it binds both α subunits and opens the channel but is not broken down by AChE; with sustained depolarisation the surrounding fast voltage-gated Na⁺ channels fire once and stay inactivated → fasciculation followed by flaccid paralysis. [[K1 s. 237]]</li>
    <li><b>Burns and denervation.</b> Extrajunctional AChRs with the fetal γ subunit proliferate over the whole muscle membrane; suxamethonium holds a large number of channels open for up to 10 ms, causing a large K⁺ efflux and fatal hyperkalaemia (according to the book the first 24 hours are safe, risk begins at &gt;24 hours). [[K1 s. 237–238]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. At the top draw the myelinated axon terminal (terminal bouton), and next to it the Ca²⁺ channel and the three vesicle pools (1% active zone, 80% reserve, 20% stationary). Below, place the motor end-plate folded into crests and troughs: put the 2αβδε nicotinic receptors on the crests and AChE in the troughs; mark the presynaptic and extrajunctional (γ-subunit) AChRs separately. [[K1 s. 235–238]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the difference between chemical and electrical synapses? How does the chloride clamp work? Which receptors do general anaesthetics target? Why does Mg²⁺ infusion in pre-eclampsia cause muscle weakness? What is the mechanism of weakness and fatigue in myasthenia gravis, and which protein is the target in seronegative cases? All the answers are in the sections above. [[K1 s. 231–238]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d53-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>A chemical synapse uses a neurotransmitter across a 20–50 nm cleft, is unidirectional and works with a synaptic delay; an electrical synapse works through gap junctions without delay and is bidirectional. [[K1 s. 231]]</li>
    <li>The commonest excitatory messenger in the brain is glutamate (&gt;90%), the main inhibitory neurotransmitter is GABA, and the inhibitory neurotransmitter common in the spinal cord and brainstem is glycine; ACh is excitatory at the nicotinic receptor and inhibitory at cardiac M₂. [[K1 s. 231–232]]</li>
    <li>Ca²⁺ entering through N-type Ca²⁺ channels empties 50–100 vesicles via synaptotagmin–SNARE; clearance is by diffusion, enzymatic breakdown (AChE) or neuronal reuptake (target of SSRIs and cocaine). [[K1 s. 232, 235]]</li>
    <li>In an EPSP, net cation entry moves the membrane towards threshold (a single vesicle gives 0.5 mV); an IPSP produces hyperpolarisation by K⁺ efflux or a chloride clamp by Cl⁻ entry (−70 mV). [[K1 s. 233–234]]</li>
    <li>General anaesthetics act in the CNS through the five-subunit GABAA receptor (benzodiazepines between α and γ; propofol, thiopental and etomidate by increasing Cl⁻ conductance) and the tetrameric NMDA receptor (antagonism by ketamine, N₂O, Xe). [[K1 s. 234]]</li>
    <li>At the NMJ, 1% of vesicles are at the active zone, 80% in the reserve pool and 20% in the stationary store (quantum ≈ 5000 ACh); the end-plate carries &gt;1,000,000 nicotinic AChRs (2αβδε, open ≈1 ms), and 70–80% must be blocked to stop transmission. [[K1 s. 236]]</li>
    <li>Hemicholinium blocks choline uptake, Mg²⁺/aminoglycosides block Ca²⁺ channels and botulinum toxin blocks SNAP-25; suxamethonium causes flaccid paralysis with fasciculation through persistent depolarisation and Na⁺ channel inactivation, whereas non-depolarising agents cause flaccid paralysis without fasciculation through competitive antagonism. [[K1 s. 236–237]]</li>
    <li>In MG, anti-AChR IgG (anti-MuSK in some of the 10% of cases that are AChR-seronegative) reduces end-plate folds and receptors; in denervation, the proliferating extrajunctional AChRs with the fetal γ subunit (open ≤10 ms) pose a risk of fatal hyperkalaemia with suxamethonium after 24 hours. [[K1 s. 237–238]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="53"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/52">← Chapter 52 · Nerve action potential and its propagation</a>
    <a href="#/dersler/fizyoloji/54">Next: Chapter 54 · Skeletal muscle →</a>
  </nav>
</section>
`,
};
