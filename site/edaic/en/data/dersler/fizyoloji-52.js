/* Fizyoloji Bölüm 52 · Sinir aksiyon potansiyeli ve yayılması (K1 İngilizce baskı s. 225–230).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz52-1'] = {
  no: 1, kok: 'Regarding generation of the nerve action potential and the refractory period:', kagit: 'Paper A · physiology, Chapter 52', kaynak: '[[K1 s. 225–230]]',
  onermeler: [
    { t: 'The larger the stimulus above threshold, the larger the amplitude of the action potential.', d: false, n: 'False. The action potential is an all-or-nothing event: once triggered, its amplitude and duration are fixed. [[K1 s. 225]]' },
    { t: 'At the threshold potential (≈ −55 mV), enough voltage-gated Na⁺ channels open for Na⁺ influx to exceed K⁺ efflux.', d: true, n: 'True. With a subthreshold stimulus, K⁺ efflux through the leak channels predominates and the membrane returns to −70 mV. [[K1 s. 225]]' },
    { t: 'The peak of the action potential does not reach the Na⁺ equilibrium potential (≈ +50 mV), because Na⁺ channels inactivate and voltage-gated K⁺ channels open with a delay.', d: true, n: 'True. The action potential peaks at ≈ +30 mV. [[K1 s. 225–226]]' },
    { t: 'The cause of the after-hyperpolarisation is a transient acceleration of the Na⁺/K⁺ pump.', d: false, n: 'False. The cause is slow closure of voltage-gated K⁺ channels: for a short time the membrane is more permeable to K⁺ than at rest and the potential approaches E_K. [[K1 s. 225]]' },
    { t: 'In the relative refractory period the threshold potential is raised, because the K⁺ permeability of the membrane is at its highest.', d: true, n: 'True. Both K⁺ leak channels and voltage-gated K⁺ channels are open; a larger stimulus is needed to overcome the increased K⁺ efflux. [[K1 s. 230]]' },
  ],
};
VERI.sorular['fiz52-2'] = {
  no: 2, kok: 'Regarding propagation of the action potential and conduction velocity:', kagit: 'Paper A · physiology, Chapter 52', kaynak: '[[K1 s. 226–229]]',
  onermeler: [
    { t: 'Local circuit current decays exponentially along the axon with a length constant of a few millimetres.', d: true, n: 'True. Some of the current is stored as charge on the intervening membrane and some leaks across the membrane into the ECF. [[K1 s. 226]]' },
    { t: 'The greater the membrane capacitance, the faster the action potential propagates.', d: false, n: 'False. The greater the capacitance, the longer it takes to change the polarity of the membrane and the slower the propagation; myelin reduces capacitance. [[K1 s. 226–227]]' },
    { t: 'In the peripheral nervous system the myelin sheath is formed by oligodendrocytes.', d: false, n: 'False. It is formed by Schwann cells in the PNS and by oligodendrocytes in the CNS. [[K1 s. 227]]' },
    { t: 'A 10 °C rise in temperature increases the rate of opening of ion channels about 3–4-fold.', d: true, n: 'True. Voltage-gated Na⁺ channels open faster and conduction velocity increases. [[K1 s. 227]]' },
    { t: 'The exposed membrane of a demyelinated axon carries regularly spaced Na⁺ channels like an unmyelinated axon, so conduction remains reliable although slower.', d: false, n: 'False. In a myelinated axon the Na⁺ channels are clustered at the nodes; the membrane under the sheath has no channels, and conduction is impaired when the sheath is lost. [[K1 s. 228–229]]' },
  ],
};
VERI.sorular['fiz52-3'] = {
  no: 3, kok: 'Regarding classification of nerve fibres and local anaesthetics:', kagit: 'Paper A · physiology, Chapter 52', kaynak: '[[K1 s. 229]]',
  onermeler: [
    { t: 'Unmyelinated C fibres are the fibres most resistant to local anaesthetics.', d: true, n: 'True. The easiest to block are the medium-sized myelinated Aδ and B fibres, followed by the larger Aα, Aβ and Aγ fibres. [[K1 s. 229]]' },
    { t: 'The axons of C fibres are thin (0.4–1.2 μm) and myelinated.', d: false, n: 'False. C fibres are unmyelinated; their conduction velocity is 0.5–4.0 m/s. [[K1 s. 229]]' },
    { t: 'The preganglionic neurones of the autonomic nervous system are B fibres and conduct at 4–30 m/s.', d: true, n: 'True. B fibres are narrow (< 3 μm), myelinated fibres. [[K1 s. 229]]' },
    { t: 'The local anaesthetic molecule crosses the neuronal membrane in its ionised form.', d: false, n: 'False. Local anaesthetics are weak bases; only the unionised form can cross the phospholipid bilayer. [[K1 s. 229]]' },
    { t: 'The local anaesthetic, protonated in the axoplasm, binds to the inner face of the voltage-gated Na⁺ channel and prolongs the absolute refractory period indefinitely.', d: true, n: 'True. The ionised molecule cannot diffuse back into the ECF; it blocks the channel in its inactive state and no new action potential arises. [[K1 s. 229]]' },
  ],
};

const D52_NAV = [
  ['d52-tanim', 'All or nothing'], ['d52-olay', 'Channels and phases'], ['d52-yayilim', 'Local circuits'], ['d52-hiz', 'Conduction velocity'],
  ['d52-miyelin', 'Myelin, demyelination'], ['d52-lif', 'Fibre classification'], ['d52-la', 'Local anaesthetics'], ['d52-refrakter', 'Refractory period'],
  ['d52-p1', 'Part I'], ['d52-p2', 'Part II'], ['d52-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/52'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 52', baslik: 'Nerve action potential and its propagation',
  lede: 'The action potential is a brief reversal of the membrane potential: it arises from sequential opening of Na⁺ and K⁺ channels and propagates along the axon through local current circuits; myelin makes this propagation saltatory and thereby faster. [[K1 s. 225–228]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D52_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d52-tanim">
  <h2>What is an action potential?</h2>
  <p class="intro">An action potential is a transient reversal of the membrane potential in excitable cells (neurones, muscle cells, some endocrine cells). [[K1 s. 225]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>All or nothing: stimulus size and response</h3></div>
    <div data-viz="f52_esik"></div>
    <p class="viz-cap" aria-live="polite"><b>The stimulus depolarises the membrane to −62 mV.</b> Below threshold: K⁺ efflux through the leak channels exceeds Na⁺ influx and the membrane returns to −70 mV. Increase the stimulus strength and press Stimulate again. [[K1 s. 225]]</p>
    <p class="viz-foot">Schematic curves; −70, −55 and +30 mV are from the book [[K1 s. 225–226]]. Threshold depends on many factors and is often between −55 and −40 mV [[K1 s. 225]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The event is all or nothing: if the stimulus is below threshold, no action potential arises; once it arises, its amplitude and duration are fixed and do not change as the stimulus gets larger. Because it can propagate, it allows rapid signalling over relatively long distances within the cell. [[K1 s. 225]]</p>
    <p>The action potential usually begins at the axon hillock in motor neurones and at the sensory receptor in sensory afferent neurones. The initiating depolarisation may come from a sensory receptor, a synapse or another part of the nerve. [[K1 s. 225]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-olay">
  <h2>Events that generate the action potential</h2>
  <p class="intro">The action potential is a brief increase in the Na⁺ conductance of the membrane followed by a slower increase in K⁺ conductance. [[K1 s. 225]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Step by step: channels, membrane potential and permeability</h3></div>
    <div data-viz="f52_ap"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Rest.</b> Membrane potential ≈ −70 mV; because the K⁺ leak channels are open it is relatively close to E<sub>K</sub> (≈ −90 mV) (Chapter 51). Press Next. [[K1 s. 225]]</p>
    <p class="viz-foot">Schematic time course (0–6 ms); −90, −70, −55, +30 and +50 mV are from the book [[K1 s. 225–226]]. The permeability axis is logarithmic (0.1–100, relative).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>When the membrane potential reaches threshold, a self-reinforcing cycle begins: depolarisation opens more voltage-gated Na⁺ channels, Na⁺ influx rises and the membrane depolarises further. This rapid upstroke drives the membrane towards the Nernst equilibrium potential for Na⁺ (≈ +50 mV). [[K1 s. 225]]</p>
    <p>The membrane potential peaks at ≈ +30 mV, short of this theoretical limit, for two reasons. Na⁺ channels pass from the open state to the inactivated (refractory) state and Na⁺ permeability falls. Voltage-gated K⁺ channels open slowly in response to depolarisation. The resulting K⁺ efflux drives the membrane potential back towards E<sub>K</sub>. [[K1 s. 225]]</p>
    <p>Because voltage-gated K⁺ channels close slowly, for a short time the membrane is more permeable to K⁺ than at rest: the potential is more negative than the RMP and closer to E<sub>K</sub>. This is called the after-hyperpolarisation. [[K1 s. 225]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-yayilim">
  <h2>Propagation by local circuits</h2>
  <p class="intro">The action potential advances by bringing the neighbouring membrane to threshold through local current circuits formed at the edges of the depolarised region. [[K1 s. 226]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Wave of depolarisation and repolarisation in an unmyelinated axon</h3></div>
    <div data-viz="f52_lokal"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> The inner face of the membrane (ICF) is negatively charged and the outer face (ECF) positively charged. Press Play. [[K1 s. 226–227]]</p>
    <p class="viz-foot">Schematic; the charge signs and current loops are representative. A length constant of "a few millimetres" is from the book [[K1 s. 226]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The action potential is confined to a small patch of membrane: the inside of that patch becomes positive while neighbouring patches remain quiet. Ion movement at the boundary drives current and depolarises the adjacent quiescent membrane. [[K1 s. 226]]</p>
    <p>This current decays exponentially along the axon with a length constant of a few millimetres; some is stored as charge on the intervening membrane and some leaks across the membrane into the ECF. Even so, if the depolarisation produced in the neighbouring membrane reaches threshold, a new action potential arises and the cycle continues until the signal reaches its target. [[K1 s. 226]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-hiz">
  <h2>What determines conduction velocity?</h2>
  <p class="intro">Conduction velocity depends on four factors: axon diameter, transmembrane resistance, membrane capacitance and temperature. [[K1 s. 226–227]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The axon as an electrical cable: diameter, myelin and temperature</h3></div>
    <div data-viz="f52_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>Diameter 1 μm, unmyelinated, 37 °C.</b> The longitudinal resistance of the thin axoplasm is high and current leaks across the membrane: conduction is slow. Change the parameters. [[K1 s. 226–227]]</p>
    <p class="viz-foot">Model; velocity values are representative. The direction of the effects, 3–4-fold per 10 °C, and the values 2 and 120 m/s are from the book [[K1 s. 226–228]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Diameter:</b> as in a copper wire, the intracellular fluid of a thick axon offers less resistance to longitudinal current and conduction is faster. <b>Transmembrane resistance:</b> determines how easily current escapes from the nerve to the ECF; when it is high, leakage is reduced and longitudinal current is maximal. Myelin, made of insulating lipids, increases this resistance. [[K1 s. 226]]</p>
    <p><b>Capacitance:</b> the greater it is, the longer it takes to change the polarity of the membrane and the slower the propagation; myelin reduces capacitance. The time constant is τ = RC: because myelin increases R while decreasing C, the two effects on τ offset each other. [[K1 s. 226–227]]</p>
    <p><b>Temperature:</b> the activity of ion channels, like that of enzymes, is highly temperature-dependent. A 10 °C rise increases the rate of channel opening 3–4-fold; voltage-gated Na⁺ channels open faster and conduction accelerates. [[K1 s. 227]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-miyelin">
  <h2>Myelin and saltatory conduction</h2>
  <p class="intro">By making the action potential "jump" from one node of Ranvier to the next, myelin raises conduction velocity from 2 m/s in an unmyelinated nerve to as much as 120 m/s. [[K1 s. 227–228]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Unmyelinated, myelinated and demyelinated axon</h3></div>
    <div data-viz="f52_salto"></div>
    <p class="viz-cap" aria-live="polite"><b>Myelinated axon.</b> Na⁺ channels are concentrated at the nodes; current passes passively through the internode and the wave jumps from node to node. Change the axon type or start the race. [[K1 s. 227–228]]</p>
    <p class="viz-foot">Schematic; 2 and 120 m/s are from the book [[K1 s. 228]]; the internodal spacing and the speed ratio are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Thicker axons are covered by white, lipid-rich, insulating myelin: the sheath is formed by Schwann cells in the PNS and by oligodendrocytes in the CNS. The sheath covers the axon except at regularly spaced nodes; the exposed membrane at the node is densely packed with voltage-gated Na⁺ channels. [[K1 s. 227–228]]</p>
    <p>In the sheathed segment (internode), local circuit current spreads passively. It spreads rapidly because it does not require interaction with membrane proteins. Myelin prevents loss of current to the ECF and reduces capacitance; thus the neighbouring node is depolarised above threshold. This is called saltatory conduction. [[K1 s. 228]]</p>
    <h3 style="margin:16px 0 8px">Clinical importance: demyelination</h3>
    <p>Myelin is one of the most important determinants of conduction velocity; this is especially important in nerves that need rapid conduction, such as motor and sensory nerves. Autoimmune destruction of myelin occurs in two important diseases: multiple sclerosis (CNS neurones) and Guillain–Barré syndrome (PNS). [[K1 s. 228]]</p>
    <p>A demyelinated neurone differs from a congenitally unmyelinated neurone in the distribution of its Na⁺ channels. In a myelinated neurone the channels are clustered at the nodes and absent from the membrane under the sheath; when the sheath is lost, the exposed membrane has too few channels to sustain conduction. An unmyelinated axon, by contrast, conducts reliably along its whole length, albeit slowly. The clinical picture is loss of sensory, motor, autonomic or cognitive function, depending on the type and site of the nerve involved. [[K1 s. 228–229]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-lif">
  <h2>Functional classification of nerve fibres</h2>
  <p class="intro">Nerve fibres are divided into types A, B and C according to their diameter and conduction velocity; A fibres are further divided into the subtypes α, β, γ and δ in order of decreasing conduction velocity. [[K1 s. 229]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fibre cross-sections and conduction velocity race</h3></div>
    <div data-viz="f52_lif"></div>
    <p class="viz-cap" aria-live="polite"><b>A fibres.</b> Thick (12–20 μm) and myelinated; the fastest, at 70–120 m/s. Select a fibre type. [[K1 s. 229]]</p>
    <p class="viz-foot">The cross-sections and the velocity axis (logarithmic) are schematic; the ranges are from the book [[K1 s. 229]]. The position of the A subtypes on the strip is indicative only (see Atlas note).</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Type</th><th>Myelin</th><th>Diameter</th><th>Conduction velocity</th><th>Function</th></tr></thead>
      <tbody>
        <tr><td>Aα</td><td rowspan="4">Present</td><td rowspan="4">12–20 μm</td><td rowspan="4">70–120 m/s<br>(decreasing α → δ)</td><td>Motor: extrafusal muscle fibres (skeletal muscle contraction)</td></tr>
        <tr><td>Aβ</td><td>Sensory: skin, joint and muscle receptors</td></tr>
        <tr><td>Aγ</td><td>Motor: intrafusal muscle spindle fibres</td></tr>
        <tr><td>Aδ</td><td>Sensory: fast nociceptors, thermoreceptors</td></tr>
        <tr><td>B</td><td>Present</td><td>&lt; 3 μm</td><td>4–30 m/s</td><td>Autonomic preganglionic neurones</td></tr>
        <tr><td>C</td><td>Absent</td><td>0.4–1.2 μm</td><td>0.5–4.0 m/s</td><td>Autonomic postganglionic neurones, slow pain fibres</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-top:6px">The table has been arranged for this atlas; values from [[K1 s. 229]].</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The diameter and conduction velocity ranges given for A fibres (12–20 μm and 70–120 m/s) describe the thickest Aα fibres. The other subtypes are thinner; for example, Aδ fibres are ≈ 2–5 μm in diameter and conduct at ≈ 12–30 m/s.</div>
</section>

<section class="wrap blk ders-sec" id="d52-la">
  <h2>Clinical importance: local anaesthetics</h2>
  <p class="intro">Local anaesthetics block fast voltage-gated Na⁺ channels and so prevent the propagation of new action potentials. [[K1 s. 229]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The path of a local anaesthetic and the sensitivity of fibres</h3></div>
    <div data-viz="f52_la"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Weak base.</b> In the ECF the local anaesthetic exists in unionised (B) and ionised (BH⁺) forms. Press Next. [[K1 s. 229]]</p>
    <p class="viz-foot">Schematic; the numbers of molecules and the ratio of the two forms are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Local anaesthetics are weak bases and only their unionised forms cross the phospholipid bilayer. Because the pH of the axoplasm is lower, the molecule that enters is immediately protonated and cannot diffuse back into the ECF. The ionised molecule binds to the inner face of the inactive voltage-gated Na⁺ channel: the absolute refractory period is prolonged indefinitely and no new action potential arises. [[K1 s. 229]]</p>
    <p>As a general rule, small fibres are more sensitive than large ones, and myelinated fibres more sensitive than unmyelinated fibres of the same diameter; the latter is most probably because the exposed membrane of a myelinated fibre consists only of small areas (the nodes) densely packed with Na⁺ channels. Clinical consequence: the medium-sized myelinated Aδ (fast nociceptive) and B (preganglionic autonomic) fibres are blocked most easily; then come the larger Aα, Aβ and Aγ fibres (touch, pressure, proprioception); unmyelinated C fibres are the most resistant. [[K1 s. 229]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Local anaesthetics bind preferentially to open and inactivated Na⁺ channels; for this reason a frequently stimulated nerve is blocked more quickly (use-dependent block). The book mentions only the inactive state.</div>
</section>

<section class="wrap blk ders-sec" id="d52-refrakter">
  <h2>Refractory period</h2>
  <p class="intro">The refractory period is the time after an action potential during which a new one cannot be triggered at all (absolute refractory period, ARP) or can be triggered only by a larger stimulus (relative refractory period, RRP). [[K1 s. 229]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The second stimulus: timing and size</h3></div>
    <div data-viz="f52_refrakter"></div>
    <p class="viz-cap" aria-live="polite"><b>Second stimulus at 1 ms: ARP.</b> The Na⁺ channels are refractory; however large the stimulus, no new action potential arises. Change the delay and the size of the stimulus. [[K1 s. 229–230]]</p>
    <p class="viz-foot">Schematic; an ARP of ≈ 1 ms and an RRP lasting 2–3 ms after it are from the book [[K1 s. 229–230]]; the shape of the threshold curve is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>ARP</b> begins at the moment voltage-gated Na⁺ channels open and typically lasts ≈ 1 ms: shortly after opening the channels become refractory and cannot reopen until the membrane has regained its negative potential. [[K1 s. 229–230]]</p>
    <p>The <b>RRP</b> lasts 2–3 ms after the ARP ends. Too few Na⁺ channels have recovered for a stimulus to produce a substantial inward current; during repolarisation K⁺ leak and voltage-gated K⁺ channels are open together, so K⁺ permeability is at its highest. A larger stimulus is needed to overcome the increased K⁺ efflux: the threshold is raised. [[K1 s. 230]]</p>
    <p>The refractory period has two functions. Because the membrane behind the depolarised patch is refractory and the membrane ahead is at rest, propagation is unidirectional. It also limits the number of action potentials that can arise in a given time, that is, the frequency. [[K1 s. 230]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-p1">
  <h2>In Part I</h2>
  <p class="intro">Asked in MTFs: the all-or-nothing principle, the values −70 / −55 / +30 / +50 / −90 mV, Na⁺ inactivation and delayed K⁺ opening, the cause of the after-hyperpolarisation, the length constant, the four determinants of conduction velocity, the Schwann cell–oligodendrocyte distinction, the diameter and conduction velocity ranges for A, B and C fibres, the mechanism of action of local anaesthetics and fibre sensitivity, ARP and RRP. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz52-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz52-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz52-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d52-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Can you draw a nerve action potential and explain each phase in terms of ion channels? How does myelin speed up conduction, and where do local anaesthetics interrupt this process?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Transient reversal of the membrane potential in excitable cells; all or nothing; usually begins at the axon hillock or the sensory receptor. [[K1 s. 225]]</li>
    <li><b>Threshold.</b> RMP ≈ −70 mV (E<sub>K</sub> ≈ −90 mV); with a subthreshold stimulus K⁺ leak predominates; at ≈ −55 mV (−55 to −40) Na⁺ influx exceeds K⁺ efflux. [[K1 s. 225]]</li>
    <li><b>Upstroke and peak.</b> Opening of Na⁺ channels by positive feedback; E<sub>Na</sub> ≈ +50 mV is not reached, the peak is ≈ +30 mV: Na⁺ inactivation and delayed K⁺ opening. [[K1 s. 225–226]]</li>
    <li><b>Repolarisation and after-hyperpolarisation.</b> K⁺ efflux; with slow closure of K⁺ channels the potential briefly falls below the RMP. [[K1 s. 225]]</li>
    <li><b>Refractory period.</b> ARP ≈ 1 ms (Na⁺ channels refractory); RRP 2–3 ms (channels partly recovered, K⁺ permeability highest, threshold raised); unidirectional propagation and a frequency limit. [[K1 s. 229–230]]</li>
    <li><b>Propagation and velocity.</b> Local circuits, length constant a few mm; diameter, transmembrane resistance, capacitance (τ = RC), temperature (3–4-fold per 10 °C). [[K1 s. 226–227]]</li>
    <li><b>Myelin and clinical points.</b> Schwann cell / oligodendrocyte, clusters of Na⁺ channels at the nodes, saltatory conduction (2 → 120 m/s); MS and GBS; local anaesthetic: weak base, the unionised form enters, is protonated inside and blocks the Na⁺ channel from within; Aδ/B &gt; Aα/Aβ/Aγ &gt; C. [[K1 s. 228–229]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Put time on the horizontal axis (0–5 ms) and membrane potential on the vertical axis (−90 to +30 mV); draw rest at −70, the threshold line at −55, the rapid upstroke, the peak at +30 and the after-hyperpolarisation falling below the RMP. Add the ARP and RRP intervals above it, and the Na⁺ (early, brief) and K⁺ (late, prolonged) permeability curves beside it. [[K1 s. 226, 230]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the peak not reach E<sub>Na</sub>? Why is the threshold raised in the RRP? Why can a demyelinated axon not conduct like an unmyelinated axon? How does hypothermia affect conduction? Which sensation is lost first in local anaesthetic block, and why? All the answers are in the sections above. [[K1 s. 225–230]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The action potential is an all-or-nothing event; for a stimulus reaching threshold (≈ −55 mV) its amplitude and duration are fixed. [[K1 s. 225]]</li>
    <li>A brief rise in Na⁺ conductance → upstroke (peak ≈ +30 mV, E<sub>Na</sub> ≈ +50 mV); Na⁺ inactivation and delayed K⁺ conductance → repolarisation and after-hyperpolarisation. [[K1 s. 225]]</li>
    <li>Propagation occurs by local current circuits; the current decays with a length constant of a few mm, but as long as it brings the neighbouring membrane to threshold a new action potential arises. [[K1 s. 226]]</li>
    <li>Large diameter, high transmembrane resistance, low capacitance and high temperature speed up conduction. [[K1 s. 226–227]]</li>
    <li>Myelin (Schwann cells in the PNS, oligodendrocytes in the CNS) enables saltatory conduction: from 2 m/s to 120 m/s; it is destroyed in MS and GBS, and the exposed membrane has too few Na⁺ channels. [[K1 s. 227–229]]</li>
    <li>A (12–20 μm, 70–120 m/s) and B (&lt; 3 μm, 4–30 m/s) fibres are myelinated; C fibres (0.4–1.2 μm, 0.5–4.0 m/s) are unmyelinated. [[K1 s. 229]]</li>
    <li>The local anaesthetic enters in the unionised form, is protonated inside, blocks the Na⁺ channel from within and prolongs the ARP indefinitely; the most sensitive are Aδ and B, the most resistant C fibres. [[K1 s. 229]]</li>
    <li>ARP ≈ 1 ms, RRP the following 2–3 ms; the refractory period makes propagation unidirectional and limits frequency. [[K1 s. 229–230]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="52"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/51">← Chapter 51 · The resting membrane potential</a>
    <a href="#/dersler/fizyoloji/53">Next: Chapter 53 · Synapses and the neuromuscular junction →</a>
  </nav>
</section>`,
};
