/* Fizyoloji Ek ders (Bölüm 60 ardından) · Ağrının periferik mekanizmaları
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 399;
   bağlam için K1 = Chambers, Bölüm 60, s. 273–275).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek60.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek60-1'] = {
  no: 1, kok: 'Regarding peripheral opioid receptors in inflammation:', kagit: 'Paper A · physiology, Extra lesson · after Chapter 60', kaynak: '[[K2 s. 399]]',
  onermeler: [
    { t: 'Peripheral inflammation leads to opioid receptor synthesis in the dorsal root ganglion.', d: true, n: 'True. Inflammation triggers receptor synthesis in the cell bodies in the ganglion. [[K2 s. 399]]' },
    { t: 'Opioid receptors made in the dorsal root ganglion are transported only towards the spinal cord; they do not reach the peripheral terminal.', d: false, n: 'False. The receptors are transported along the axon towards the peripheral terminal; they are located at the terminal in the inflamed tissue. [[K2 s. 399]]' },
    { t: 'The endogenous opioid peptides that activate peripheral opioid receptors are released from monocytes, macrophages, and T and B lymphocytes.', d: true, n: 'True. These immune cells arriving at the site of inflammation release endogenous opioid peptides. [[K2 s. 399]]' },
    { t: 'Peripheral opioid receptors are activated only by endogenous peptides; exogenous morphine does not act on them.', d: false, n: 'False. Exogenous morphine also activates peripheral opioid receptors. [[K2 s. 399]]' },
    { t: 'Opioid receptors are ligand-gated ion channels.', d: false, n: 'False. Opioid receptors are G protein-coupled receptors of three classes: μ, κ and δ. [[K1 s. 273]]' },
  ],
};
VERI.sorular['fizek60-2'] = {
  no: 2, kok: 'Regarding glutamate receptors in nociceptive transmission:', kagit: 'Paper A · physiology, Extra lesson · after Chapter 60', kaynak: '[[K2 s. 399]]',
  onermeler: [
    { t: 'A single, brief release of glutamate is enough to prime the NMDA receptor for activation.', d: false, n: 'False. Priming is a secondary process that depends on prolonged release of glutamate or prolonged activation of neurokinin receptors. [[K2 s. 399]]' },
    { t: 'Responses in the normal (physiological) processing of sensory information can be mediated by non-NMDA receptors such as AMPA.', d: true, n: 'True. Non-NMDA receptors mediate the response to a brief stimulus. [[K2 s. 399]]' },
    { t: 'Prolonged activation of neurokinin receptors can prime the NMDA receptor for activation.', d: true, n: 'True. Prolonged activity of non-NMDA receptors or neurokinin receptors primes the NMDA receptor. [[K2 s. 399]]' },
    { t: 'Wind-up is the progressive decrease in the response to repeated presentations of the same stimulus.', d: false, n: 'False. Wind-up is the progressive increase in the response with repeated stimulation. [[K2 s. 399]]' },
    { t: 'Long-term potentiation is related to the changes in synaptic activity seen during memory formation.', d: true, n: 'True. This suggests that long-term potentiation may help form a cellular "memory" for pain. [[K2 s. 399]]' },
  ],
};
VERI.sorular['fizek60-3'] = {
  no: 3, kok: 'Regarding processes linked to the NMDA receptor and approaches to pain management:', kagit: 'Paper A · physiology, Extra lesson · after Chapter 60', kaynak: '[[K2 s. 399]]',
  onermeler: [
    { t: 'Activation of the NMDA receptor starts intracellular secondary events that reduce the responsiveness of the nociceptive system.', d: false, n: 'False. The resulting cascade of secondary events increases the responsiveness of the nociceptive system. [[K2 s. 399]]' },
    { t: 'Conventional pain treatment is based on altering the expression of genes encoding receptors that transmit nociceptive signals.', d: false, n: 'False. The conventional approach is classical ligand–receptor blockade; drugs that regulate gene expression represent a potential new approach. [[K2 s. 399]]' },
    { t: 'Induction of immediate early genes is among the processes in which NMDA receptors play a role.', d: true, n: 'True. It is listed together with wind-up, facilitation, central sensitisation, changes in peripheral receptive fields and long-term potentiation. [[K2 s. 399]]' },
    { t: 'In processes linked to the NMDA receptor, peripheral receptive fields do not change; the change is only in central responses.', d: false, n: 'False. Changes in peripheral receptive fields are also among the processes to which NMDA receptors contribute. [[K2 s. 399]]' },
    { t: 'The ability of NMDA antagonists to weaken these responses suggests that they may play a role in preventing chronic pain.', d: true, n: 'True. The book presents this not as a proven effect but as a possibility arising from the mechanism. [[K2 s. 399]]' },
  ],
};

const DEK60_NAV = [
  ['dek60-opioid', 'Peripheral opioids'], ['dek60-yaklasim', 'Treatment approach'], ['dek60-nmda', 'NMDA receptor'],
  ['dek60-p1', 'Part I'], ['dek60-p2', 'Part II'], ['dek60-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek60'] = {
  grup: 'dersler', eyebrow: 'Physiology · Extra lesson · after Chapter 60', baslik: 'Peripheral mechanisms of pain',
  lede: 'Opioids act not only in the brain and spinal cord but also at the nerve terminal in inflamed tissue; prolonged pain, in turn, makes the nervous system more sensitive through the NMDA receptor. [[K2 s. 399]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK60_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek60-opioid">
  <h2>Peripheral opioid receptors in inflammation</h2>
  <p class="intro">During inflammation, opioid receptors are transported to the nociceptive nerve terminal. Both endogenous opioids and exogenous morphine can then reduce pain locally in the peripheral tissue. [[K2 s. 399]]</p>

  <div class="viz">
    <div class="viz-head"><h3>From the ganglion to the nerve terminal: the journey of the opioid receptor</h3></div>
    <div data-viz="fek60_opioid"></div>
    <p class="viz-cap" aria-live="polite">Press "Play": inflammation begins, the dorsal root ganglion makes receptors, the receptors are transported to the nerve terminal, and opioid peptides from immune cells and morphine activate them. [[K2 s. 399]]</p>
    <p class="viz-foot">Schematic drawing; cell numbers, transport speed and signal intensity are not to scale.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Receptors are made in the cell body of the nociceptive neuron in the dorsal root ganglion and are transported along the axon to the peripheral terminal. Two types of ligand activate the receptor at the terminal: exogenous <b>morphine</b> and <b>endogenous opioid peptides</b> secreted by <b>monocytes, macrophages, and T and B lymphocytes</b> at the site of inflammation. The result is a reduction of the pain signal travelling from the terminal to the spinal cord. [[K2 s. 399]]</p>
    <p>Chapter 60 describes opioid receptors centrally: they are G protein-coupled receptors of the μ, κ and δ classes; they are found most densely in the periaqueductal grey matter, the ventral medulla and the spinal cord, and their endogenous ligands are the enkephalins, endorphins and dynorphin. [[K1 s. 273]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-yaklasim">
  <h2>Blocking the receptor, or preventing it from being made at all?</h2>
  <p class="intro">Pain treatment is traditionally based on preventing the ligand from binding to the receptor; understanding the molecular and genetic mechanisms of nociception suggests a potential new approach to treatment by altering receptor synthesis. [[K2 s. 399]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The two approaches side by side</h3></div>
    <div data-viz="fek60_yaklasim"></div>
    <p class="viz-cap" aria-live="polite">Touch a panel: on the left the receptor stays in place but cannot bind the ligand; on the right, because gene expression is regulated, there are fewer receptors on the membrane. [[K2 s. 399]]</p>
    <p class="viz-foot">Schematic drawing; the book describes the approach on the right as a possibility for future drug development. It is not a clinical treatment.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The aim of classical ligand–receptor blockade is to reduce nociceptive or neuropathic input. In the new approach the drug regulates gene expression and selectively alters the expression of specific receptors involved in transmitting the nociceptive or neuropathic message. [[K2 s. 399]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-nmda">
  <h2>The NMDA receptor: from a brief stimulus to a pain "memory"</h2>
  <p class="intro">Non-NMDA receptors mediate the response to an ordinary stimulus. Prolonged stimulation recruits NMDA receptors, leading to a lasting increase in the sensitivity of the nociceptive system. [[K2 s. 399]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Change the stimulus duration, add the NMDA antagonist</h3></div>
    <div data-viz="fek60_nmda"></div>
    <p class="viz-cap" aria-live="polite">Compare "Brief stimulus" with "Prolonged / repeated stimulus"; then switch on the NMDA antagonist and watch how the increase in response is weakened. [[K2 s. 399]]</p>
    <p class="viz-foot">Schematic model; response bars are not to scale. The atlas adds the Mg²⁺ block and Ca²⁺ influx to the model (see the note below).</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>In the physiological processing of sensory information, the response can be mediated by non-NMDA receptors such as <b>AMPA</b>. Prolonged release of glutamate or activation of <b>neurokinin receptors</b> starts a secondary process: prolonged activity of these receptors primes the NMDA receptor for activation. This process appears critical in the development of abnormal responses to subsequent sensory stimuli. [[K2 s. 399]]</p>
    <p>The NMDA receptor plays a role in the following processes that contribute to medium- or long-term changes in chronic pain: <b>wind-up</b> (the progressive increase in the response with repeated stimulation), facilitation, central sensitisation, changes in peripheral receptive fields, induction of immediate early genes, and <b>long-term potentiation</b>. Long-term potentiation is related to the synaptic changes in memory formation; it may create a cellular "memory" for pain or an increased sensitivity to nociceptive stimuli. [[K2 s. 399]]</p>
    <p>Activation of the receptor starts a chain of secondary events within the cell, and these events increase the responsiveness of the nociceptive system. NMDA antagonists can weaken these responses; this suggests that they may have a role in preventing chronic pain. Within the central nervous system, the secondary hyperalgesia described in Chapter 60 is also thought to result from the release of glutamate, substance P and CGRP from second-order neurons. [[K2 s. 399]] [[K1 s. 275]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="note plain"><b>Atlas note.</b> At the resting membrane potential, Mg²⁺ blocks the NMDA channel. Sustained depolarisation mediated by AMPA or neurokinin receptors relieves this block and primes the channel. Ca²⁺ enters through the open channel and triggers the cascade of intracellular events.</div>
    <div class="note plain"><b>Atlas note.</b> Ketamine and magnesium are NMDA antagonists used clinically. As the book notes, their role in preventing chronic pain remains possible but unproven.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-p1">
  <h2>In Part I</h2>
  <p class="intro">Potential MTF topics from this supplementary lesson include where peripheral opioid receptors are made and how they are transported, their activation by immune cell peptides and by morphine, the class of opioid receptors, the distinct roles of AMPA and NMDA receptors, NMDA receptor priming, wind-up and long-term potentiation, the processes linked to NMDA, NMDA antagonists, and receptor blockade versus regulation of gene expression in treatment. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek60-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek60-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek60-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek60-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How do opioids act in inflamed tissue? Why does prolonged nociceptive stimulation make the nervous system more sensitive?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Start with opioid receptors.</b> G protein-coupled receptors of the μ, κ, δ classes; found at high densities in the central nervous system, particularly in the periaqueductal grey matter, ventral medulla and spinal cord; endogenous ligands are the enkephalins, endorphins and dynorphin. [[K1 s. 273]]</li>
    <li><b>Describe the peripheral mechanism.</b> Inflammation triggers receptor synthesis in the dorsal root ganglion; the receptors are transported along the axon to the peripheral terminal. [[K2 s. 399]]</li>
    <li><b>List the ligands.</b> Monocytes, macrophages and both T and B lymphocytes release endogenous opioid peptides. These peptides and exogenous morphine reduce the pain signal. [[K2 s. 399]]</li>
    <li><b>Distinguish the glutamate receptors.</b> Non-NMDA receptors such as AMPA receptors mediate normal sensory processing. Prolonged glutamate release or neurokinin receptor activity primes the NMDA receptor for activation. [[K2 s. 399]]</li>
    <li><b>List the effects of NMDA receptor activation.</b> Wind-up, facilitation, central sensitisation, changes in peripheral receptive fields, immediate early genes, long-term potentiation (pain "memory"); intracellular secondary events increase responsiveness. [[K2 s. 399]]</li>
    <li><b>Finish with treatment.</b> NMDA antagonists can attenuate these responses and may therefore help prevent chronic pain; alongside conventional ligand–receptor blockade, drugs that regulate gene expression are a possible new approach. [[K2 s. 399]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Two drawings are useful here: on the left, draw the dorsal root ganglion and use an arrow to show receptor transport to the peripheral terminal. At the terminal, show immune cells releasing opioid peptides and indicate exogenous morphine separately. On the right, draw the dorsal horn synapse, glutamate from the presynaptic terminal, AMPA, neurokinin and NMDA receptors on the postsynaptic membrane, and below them response bars growing with repeated stimuli (wind-up).</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Where are peripheral opioid receptors made? Which cells release endogenous opioids? Which receptor mediates the response to a brief stimulus? How is the NMDA receptor primed? What is wind-up? How is long-term potentiation related to pain? What is expected of NMDA antagonists? All the answers are in the sections above. [[K2 s. 399]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek60-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In inflammation the dorsal root ganglion makes opioid receptors, and the receptors are transported along the axon to the peripheral terminal. [[K2 s. 399]]</li>
    <li>The peripheral receptors are activated by the endogenous opioid peptides of monocytes, macrophages, and T and B lymphocytes and by exogenous morphine; the pain signal decreases. [[K2 s. 399]]</li>
    <li>Conventional treatment is ligand–receptor blockade; drugs that selectively alter the expression of genes encoding receptors involved in nociceptive and neuropathic transmission are a possible new route. [[K2 s. 399]]</li>
    <li>Non-NMDA receptors such as AMPA receptors mediate normal sensory processing; prolonged glutamate or neurokinin activity primes the NMDA receptor. [[K2 s. 399]]</li>
    <li>Through wind-up, facilitation, central sensitisation, changes in peripheral receptive fields, immediate early genes and long-term potentiation, NMDA receptor activation may contribute to a cellular "memory" for pain. [[K2 s. 399]]</li>
    <li>NMDA activation increases responsiveness through intracellular secondary events; NMDA antagonists can weaken this and may have a role in preventing chronic pain. [[K2 s. 399]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek60"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/60">← Chapter 60 · Physiology of pain</a>
    <a href="#/dersler/fizyoloji/61">Next: Chapter 61 · The eye and intraocular pressure →</a>
  </nav>
</section>`,
};
