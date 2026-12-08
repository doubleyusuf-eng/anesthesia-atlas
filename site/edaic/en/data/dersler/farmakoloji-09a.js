VERI.sorular = VERI.sorular || {};
VERI.sorular['far09a-1'] = {
  no: 1, kok: 'Anatomical targets and lipid theories', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 105–106]]',
  onermeler: [
    { t: 'Evoked potential data point to the limbic system as the primary target.', d: false, n: 'The most likely primary target indicated by the data is the thalamus. [[K3 s. 105]]' },
    { t: 'Ketamine deviates markedly from the correlation between lipid solubility and potency.', d: true, n: 'This property of ketamine makes it difficult to explain the effects of all agents through lipid interactions. [[K3 s. 105]]' },
    { t: 'The perturbation theory predicts disruption of the lipids surrounding specific channels.', d: true, n: 'The theory proposes disruption of annular lipids, which are associated with specific channels and differ in composition from the bilayer. [[K3 s. 106]]' },
    { t: 'A 1 °C rise in temperature thickens the membrane and so potentiates anaesthesia.', d: false, n: 'Despite a similar thickening, the effect of a temperature rise on anaesthesia is in the opposite direction. [[K3 s. 106]]' },
    { t: 'S-etomidate is clinically inactive because it is less lipid-soluble than R-etomidate.', d: false, n: 'The two isomers have the same solubility in lipid. [[K3 s. 105]]' },
  ],
};
VERI.sorular['far09a-2'] = {
  no: 2, kok: 'The GABAₐ receptor and the glycine channel', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 106–108]]',
  onermeler: [
    { t: 'The GABAₐ receptor has two agonist sites for GABA.', d: true, n: 'In the channel complex, GABA can bind to two sites. [[K3 s. 108]]' },
    { t: 'The benzodiazepine modulatory site is on the β subunit.', d: false, n: 'The benzodiazepine site is at the α/γ interface. [[K3 s. 106]]' },
    { t: 'Sensitivity to etomidate is higher in the β2 and β3 subunits than in β1.', d: true, n: 'Sensitivity to etomidate changes when the subunit composition changes, and β1 is less sensitive. [[K3 s. 107]]' },
    { t: 'Propofol prolongs the open time of the glycine channel.', d: true, n: 'This additional effect distinguishes propofol from etomidate, which is selective for GABAₐ. [[K3 s. 107]]' },
    { t: 'Volatile anaesthetics have been shown to affect the glycine response stereoselectively.', d: false, n: 'Volatile agents potentiate the effect of glycine, but there is no evidence of stereoselectivity. [[K3 s. 107]]' },
  ],
};
VERI.sorular['far09a-3'] = {
  no: 3, kok: 'Excitatory transmission and the receptor profiles of agents', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 107–108]]',
  onermeler: [
    { t: 'Ketamine inhibits the NMDA receptor competitively.', d: false, n: 'Ketamine is a non-competitive inhibitor of the NMDA receptor. [[K3 s. 108]]' },
    { t: 'Magnesium modulates the NMDA receptor.', d: true, n: 'Glutamate activates the receptor, while magnesium modulates the response. [[K3 s. 108]]' },
    { t: 'Xenon and nitrous oxide reduce excitatory transmission via NMDA receptors.', d: true, n: 'Both agents inhibit the NMDA receptor non-competitively. [[K3 s. 108]]' },
    { t: 'Isoflurane reduces transmission at the central nicotinic acetylcholine receptor.', d: true, n: 'Isoflurane inhibits neuronal nicotinic acetylcholine receptors. [[K3 s. 107]]' },
    { t: 'Propofol is inhibitory at the 5-HT₃ receptor.', d: true, n: 'Propofol inhibits both the neuronal nicotinic receptor and the 5-HT₃ receptor. [[K3 s. 107]]' },
  ],
};

const A09A_NAV = [
  ['yer', 'Anatomical targets'], ['lipit', 'Lipid theories'], ['gaba', 'GABAₐ'], ['profil', 'Receptor profiles'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/09a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 9 · Lesson 09a', baslik: 'Mechanisms of general anaesthetic action',
  lede: 'A mechanism must explain both the loss of conscious awareness and the loss of response to noxious stimuli (antinociception). [[K3 s. 105]] The same mechanism must also be able to explain how these effects can be reversed. [[K3 s. 105]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A09A_NAV.map(([id, ad]) => `<button type="button" data-scroll="a09a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09a-yer">
  <h2>Awareness, memory and immobility</h2>
  <p class="intro">The effects of general anaesthetics in the brain and spinal cord explain the loss of consciousness, the suppression of explicit memory and the change in the physiological response to nociception. [[K3 s. 105]]</p>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>Sites of action in a brain section and the spinal cord</h3></div><div data-viz="a09a_yer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative map of regions. [[K3 s. 105]] [[K3 s. 107]]</p></div>
  <p>Auditory and sensory evoked potentials suggest the thalamus as the most likely primary target. [[K3 s. 105]] The memory-related limbic system and certain cortical areas are important secondary targets. [[K3 s. 105]]</p>
  <p>The spinal action appears more marked with halogenated volatile agents than with intravenous agents. [[K3 s. 105]] The activity here is related to immobility rather than to awareness. [[K3 s. 107]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-lipit">
  <h2>What does lipid solubility explain?</h2>
  <p class="intro">At the beginning of the twentieth century, Meyer and Overton, independently of each other, found a linear relationship between lipid solubility and potency for anaesthetics of very different structures. [[K3 s. 105]]</p>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>How far does lipid solubility explain the anaesthetic effect?</h3></div><div data-viz="a09a_lipit"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative comparison. The line shows the direction of the relationship on logarithmic axes. [[K3 s. 105–106]]</p></div>
  <p>As the oil:gas partition coefficient rises, MAC falls. [[K3 s. 106]] The relationship appears linear on two logarithmic axes. [[K3 s. 106]] The examples in the book are nitrous oxide, xenon, desflurane, sevoflurane, enflurane, isoflurane, halothane and methoxyflurane. [[K3 s. 106]]</p>
  <p>The first interpretation was a non-specific effect in a lipophilic environment. [[K3 s. 105]] In the lipid-rich cell membrane, the bilayer and the annular lipids are among the candidate sites. [[K3 s. 105–106]]</p>
  <div class="cols">
    <div class="card"><h3>Bilayer · critical volume</h3><p>According to the theory, an agent entering the bilayer alters the arrangement of the phospholipids, expands the membrane and disrupts the function of the channels that span it. [[K3 s. 106]] The hypothesis rests on calculating the volume of anaesthetic needed for this expansion. [[K3 s. 106]]</p></div>
    <div class="card"><h3>Annular lipids · perturbation</h3><p>The composition of the phospholipids surrounding the ion channel like a ring differs from that of the rest of the bilayer. [[K3 s. 106]] The perturbation theory proposes that the arrangement of these lipids around specific channels is disrupted. [[K3 s. 106]]</p></div>
  </div>
  <p>The temperature step in the figure tests the prediction of the hypothesis: a 1 °C rise thickens the membrane as much as a volatile agent does, yet the anaesthetic effect weakens. [[K3 s. 106]] In the isomer comparison, lipid solubility stays constant while the anaesthetic effect changes. [[K3 s. 105]]</p>
  <p>Ketamine deviates markedly from the solubility–potency relationship. [[K3 s. 105]] The identification of receptor proteins in the central nervous system has offered another explanation: the correlation may reflect the lipophilic nature of specific protein binding sites. [[K3 s. 106]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-gaba">
  <h2>From the GABAₐ channel to hyperpolarisation</h2>
  <p class="intro">Sensitivity to general anaesthetics is higher in ligand-gated channels than in voltage-gated channels. [[K3 s. 106]] The GABAₐ and nicotinic acetylcholine receptors belong to the family of ligand-gated channels with five subunits. [[K3 s. 106]]</p>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>From the binding site to the chloride current</h3></div><div data-viz="a09a_gaba"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative channel model. [[K3 s. 106–108]]</p></div>
  <p>When the chloride channel in the centre of the figure stays open for longer, more Cl⁻ enters the cell and the membrane becomes hyperpolarised. [[K3 s. 107]] Etomidate, propofol and barbiturates share this effect with the halogenated volatile agents. [[K3 s. 107]]</p>
  <ul>
    <li><b>GABA.</b> The receptor has two agonist binding sites for gamma-aminobutyric acid, both associated with the α subunits. [[K3 s. 106]] [[K3 s. 108]]</li>
    <li><b>Benzodiazepine site.</b> Diazepam, temazepam and midazolam are agonists at the α/γ interface, and flumazenil is an antagonist. [[K3 s. 106]] [[K3 s. 108]]</li>
    <li><b>General anaesthetic site.</b> Etomidate, propofol, barbiturates and halogenated volatile agents are agonists at a site associated with the β subunit. [[K3 s. 106–108]] Agonists at both modulatory sites act as positive allosteric modulators. [[K3 s. 108]]</li>
  </ul>
  <p>There are at least 30 types of GABAₐ receptor, according to subunit composition. [[K3 s. 107]] β2 and β3 are more sensitive to etomidate than β1. [[K3 s. 107]] Etomidate is presented as the pure R(+) isomer. [[K3 s. 106–107]] The S(−) isomer is clinically inactive, and the two isomers differ 30-fold in their activity at the GABAₐ receptor. [[K3 s. 107]] This stereospecificity supports a protein target. [[K3 s. 106–107]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-profil">
  <h2>Agent profiles at inhibitory and excitatory channels</h2>
  <p class="intro">Anaesthetics can suppress neuronal signalling by enhancing inhibitory transmission or by reducing excitatory transmission. [[K3 s. 107–108]]</p>
  <div class="tbl-wrap"><table class="tbl a09a-profiller"><caption>Relative effect at central receptors [[K3 s. 107]]</caption><thead><tr><th scope="col" rowspan="2">Agent</th><th scope="colgroup" colspan="2">Inhibitory neurotransmitters</th><th scope="colgroup" colspan="2">Excitatory neurotransmitters</th></tr><tr><th scope="col">GABAₐ</th><th scope="col">Glycine</th><th scope="col">NMDA</th><th scope="col">Neuronal nACh</th></tr></thead><tbody>
    <tr><th scope="row">Propofol</th><td>++++</td><td>+</td><td>0</td><td>−</td></tr>
    <tr><th scope="row">Thiopental</th><td>+++++</td><td>++</td><td>0</td><td>−</td></tr>
    <tr><th scope="row">R-etomidate</th><td>+++++</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><th scope="row">S-etomidate</th><td>0</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><th scope="row">Ketamine</th><td>0</td><td>0</td><td>−</td><td>0</td></tr>
    <tr><th scope="row">Isoflurane</th><td>++++</td><td>+++</td><td>0</td><td>−</td></tr>
    <tr><th scope="row">Nitrous oxide</th><td>0</td><td>0</td><td>−</td><td>0</td></tr>
    <tr><th scope="row">Xenon</th><td>0</td><td>0</td><td>−</td><td>0</td></tr>
  </tbody><tfoot><tr><td colspan="5">+: enhances the effect of the neurotransmitter; −: reduces it; 0: no effect. nACh: central nicotinic acetylcholine receptor. [[K3 s. 107]]</td></tr></tfoot></table></div>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>Select an agent and read its effect at the four receptors</h3></div><div data-viz="a09a_profil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative display. The number of plus signs shows the relative degree of potentiation, the minus sign a reduction, and zero that no effect is seen. [[K3 s. 107]]</p></div>
  <div class="cols">
    <div class="card"><h3>Glycine</h3><p>Glycine, the main inhibitory transmitter of the spinal cord and brainstem, acts through a chloride channel similar to that of GABAₐ. [[K3 s. 107]] All volatile anaesthetics markedly potentiate the effect of glycine. [[K3 s. 107]] Stereoselectivity has not been demonstrated for this effect. [[K3 s. 107]]</p></div>
    <div class="card"><h3>NMDA</h3><p>Glutamate activates the NMDA receptor, and magnesium modulates it. [[K3 s. 108]] This receptor takes part in the long-term potentiation of signalling associated with learning and memory. [[K3 s. 108]] Ketamine, nitrous oxide and xenon contribute to anaesthesia by non-competitively inhibiting glutamate signalling at the NMDA receptor. [[K3 s. 108]]</p></div>
  </div>
  <h3>Compare the profiles</h3>
  <ul>
    <li><b>Thiopental and R-etomidate:</b> both score five plus signs in the GABAₐ column. [[K3 s. 107]] Thiopental also potentiates the glycine response and reduces the nicotinic response. [[K3 s. 107]]</li>
    <li><b>Isoflurane and propofol:</b> the table shows equal potentiation at GABAₐ receptors, but isoflurane potentiates the glycine response more strongly. [[K3 s. 107]]</li>
    <li><b>Ketamine, nitrous oxide and xenon:</b> of the four targets shown, only the NMDA receptor is affected by these agents. [[K3 s. 107]]</li>
  </ul>
  <p>Etomidate is selective for GABAₐ. [[K3 s. 107]] Propofol also prolongs the open time of the glycine channel and inhibits neuronal nicotinic acetylcholine and 5-HT₃ receptors. [[K3 s. 107]] Barbiturates can also reduce the effect of glutamate, but their potency for this effect is lower than their potency at GABAₐ. [[K3 s. 108]]</p>
  <div class="note plain"><b>Atlas note</b><p>In its final comparison, the book says that barbiturates inhibit GABAₐ function. The correct statement is that barbiturates enhance GABA-mediated inhibition by prolonging the channel open time.</p></div>
</section>
<section class="wrap blk ders-sec" id="a09a-p1">
  <h2>Part I · Multiple true/false</h2><p>Judge each statement separately.</p>
  <div data-viz="mtf" data-q="far09a-1"></div><div data-viz="mtf" data-q="far09a-2"></div><div data-viz="mtf" data-q="far09a-3"></div>
</section>
<section class="wrap blk ders-sec" id="a09a-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><h3>Opening question</h3><p>Which anatomical sites are involved in general anaesthesia, and what effects occur at each? Test the lipid theories using the example of etomidate and describe two different receptor mechanisms.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Awareness and the response to noxious stimuli are lost, and the effects are reversible. [[K3 s. 105]]</li>
    <li>The thalamus is the likely primary target, and limbic and cortical areas also contribute. [[K3 s. 105]] The spinal effect is related particularly to immobility. [[K3 s. 107]]</li>
    <li>The critical volume hypothesis rests on expansion of the bilayer, and the perturbation theory on the lipids around the channel. [[K3 s. 106]]</li>
    <li>R- and S-etomidate dissolve equally in lipid, yet only the R isomer is anaesthetic. [[K3 s. 105]] This distinction supports a specific protein interaction. [[K3 s. 106–107]]</li>
    <li>A longer open time of the GABAₐ channel increases chloride entry and leads to hyperpolarisation. [[K3 s. 107]]</li>
    <li>Ketamine, nitrous oxide and xenon suppress the excitatory pathway by inhibiting the NMDA receptor non-competitively. [[K3 s. 108]]</li>
  </ol>
  <div class="note"><b>Draw</b><p>Separate the brain and spinal cord targets. [[K3 s. 105]] Next to them, mark the bilayer and the annular lipids. [[K3 s. 105–106]] Show chloride entry for GABAₐ and suppression of the glutamate response for NMDA. [[K3 s. 107–108]]</p></div>
  <p><b>Possible follow-up questions</b> How does the temperature finding test the critical volume hypothesis? [[K3 s. 106]] How would you distinguish propofol from etomidate through the glycine channel? [[K3 s. 107]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The thalamus is the likely primary target, and anaesthetic action in the spinal cord is linked to immobility. [[K3 s. 105]] [[K3 s. 107]]</li>
    <li>Despite a similar membrane thickening, a rise in temperature does not potentiate anaesthesia. [[K3 s. 106]]</li>
    <li>The clinical difference between the isomers of etomidate arises despite equal lipid solubility. [[K3 s. 105]]</li>
    <li>A longer open time of the GABAₐ channel leads to hyperpolarisation. [[K3 s. 107]]</li>
    <li>Volatile agents potentiate the inhibitory effect of glycine. [[K3 s. 107]] Ketamine, nitrous oxide and xenon suppress the excitatory NMDA pathway. [[K3 s. 108]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="09a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/08b">← 08b · Medicinal chemistry mini-glossary</a><a href="#/dersler/farmakoloji/09b">Next: 09b · Intravenous anaesthetics: barbiturates and propofol →</a></nav>
</section>`,
};
