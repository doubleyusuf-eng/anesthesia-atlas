VERI.sorular = VERI.sorular || {};
VERI.sorular['far03b-1'] = {
  no: 1, kok: 'Binding equilibrium and agonist response', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 32–35]]',
  onermeler: [
    {t: 'At equilibrium, the ligand stops dissociating from the receptor.', d: false, n: 'At equilibrium, association and dissociation continue at the same rate. [[K3 s. 33]]'},
    {t: 'The equilibrium association constant is the reciprocal of the dissociation constant.', d: true, n: 'Because Kₐ = 1/Kᴅ, their units are also reciprocals. [[K3 s. 33]]'},
    {t: 'A partial agonist occupying all receptors reaches the maximum response of a full agonist.', d: false, n: 'Even when all receptors are occupied, the intrinsic activity of a partial agonist is insufficient for a full response. [[K3 s. 34]]'},
    {t: 'An inverse agonist can reduce the activity a receptor shows without a ligand.', d: true, n: 'It shifts the equilibrium towards the inactive form and reduces spontaneous activation. [[K3 s. 34–35]]'},
    {t: 'An antagonist has negative intrinsic activity.', d: false, n: 'An antagonist has zero intrinsic activity. [[K3 s. 34]]'}
  ]
};
VERI.sorular['far03b-2'] = {
  no: 2, kok: 'Antagonism and allosteric modulation', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 36–38]]',
  onermeler: [
    {t: 'In reversible competitive block, the original maximum response can be reached by increasing the agonist dose.', d: true, n: 'Increasing the concentration of an agonist that competes for the same site can displace the antagonist. [[K3 s. 36–37]]'},
    {t: 'pA₂ is the negative logarithm of the agonist concentration that raises the dose ratio to two.', d: false, n: 'Take the negative logarithm of the antagonist concentration that produces this dose ratio. [[K3 s. 37]]'},
    {t: 'The potency of rocuronium is one fifth that of vecuronium.', d: true, n: 'Giving five times the dose for an equivalent effect means that the threshold level of receptor occupancy is reached sooner. [[K3 s. 37]]'},
    {t: 'Benzodiazepines can increase the action of GABA at the GABA-A receptor.', d: true, n: 'Benzodiazepines act as positive allosteric modulators in this complex. [[K3 s. 38]]'},
    {t: 'The α-adrenoceptor blockade produced by phenoxybenzamine is overcome by increasing the catecholamine concentration.', d: false, n: 'The binding of phenoxybenzamine is irreversible. [[K3 s. 38]]'}
  ]
};
VERI.sorular['far03b-3'] = {
  no: 3, kok: 'Spare receptors and repeated drug administration', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 38–39]]',
  onermeler: [
    {t: 'For a maximal response at the motor end plate, acetylcholine must occupy all receptors.', d: false, n: 'Occupation of a small fraction of the receptors is sufficient for a maximal response. [[K3 s. 38]]'},
    {t: 'When ephedrine is given at short intervals, noradrenaline stores may become depleted.', d: true, n: 'Because the stores are depleted before they can refill, the indirect sympathomimetic response weakens rapidly. [[K3 s. 38]]'},
    {t: 'In the continuous presence of dobutamine, the number of β-receptors on the myocardial cell surface may fall.', d: true, n: 'Loss of surface receptors is an example of desensitisation. [[K3 s. 39]]'},
    {t: 'With chronic opioid use, reduced receptor affinity may contribute to tolerance.', d: true, n: 'Possible mechanisms include a decrease in the density or affinity of central receptors. [[K3 s. 39]]'},
    {t: 'Interrupting a continuous nitrate infusion allows the sulfhydryl groups to be regenerated.', d: true, n: 'When these groups in vascular smooth muscle are regenerated, the pharmacological effect can be regained. [[K3 s. 39]]'}
  ]
};

const A03B_NAV = [['denge','Binding'],['agonist','Agonism'],['blok','Antagonism'],['yedek','Spare receptors'],['tekrar','Repeated doses'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/03b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 3 · Lesson 03b',
  baslik: 'Drug–receptor interaction: agonism, antagonism, tolerance',
  lede: 'A drug may bind strongly to a receptor yet produce no response. [[K3 s. 33–34]] The effect of the same dose may also change when the drug is given repeatedly. [[K3 s. 38]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A03B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="a03b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a03b-denge">
<h2>Under what condition are ligand and receptor at equilibrium?</h2>
<p class="intro">Ligand (L) and free receptor (R) combine to form the LR complex, and the complex can dissociate again. [[K3 s. 32–33]]</p>
<div class="viz"><div class="viz-head"><h3>Compare the rates of association and dissociation</h3></div><div data-viz="a03b_denge"></div><p class="viz-cap" aria-live="polite">To find the association rate, multiply k₁ by the concentrations of free ligand and free receptor. [[K3 s. 33]] The dissociation rate depends only on the concentration of the bound complex and on k₂. [[K3 s. 33]]</p><p class="viz-foot">Schematic/qualitative binding model. [[K3 s. 32–33]]</p></div>
<p>According to the law of mass action, the rate in each direction is proportional to the concentrations of the reactants in that direction. [[K3 s. 33]] Square brackets denote concentration; k₁ is the rate constant of association and k₂ that of dissociation. [[K3 s. 33]]</p>
<div class="cols"><div class="card"><h3>Dissociation constant</h3><p>Equating the two rates at equilibrium gives Kᴅ = [L] × [R] / [LR] = k₂/k₁. [[K3 s. 33]] The unit of Kᴅ is mmol·L⁻¹. [[K3 s. 33]]</p></div>
<div class="card"><h3>Association constant</h3><p>Kₐ = 1/Kᴅ indicates the strength of binding and its unit is L·mmol⁻¹. [[K3 s. 33]] Affinity, like the fit of a key to a lock, describes how strongly the ligand binds to the receptor. [[K3 s. 33]]</p></div></div>
<p>Ariëns’ view that the response is proportional to receptor occupancy formed the basis of pharmacodynamic modelling. [[K3 s. 33]] To explain partial and inverse agonists, and also spare receptors, receptor occupancy alone is insufficient. [[K3 s. 33]]</p>
</section>

<section class="wrap blk ders-sec" id="a03b-agonist">
<h2>Agonism and the dose–response curve</h2>
<p class="intro">Intrinsic activity (IA, efficacy) shows how large an effect the drug can produce after it binds. [[K3 s. 33]]</p>
<div class="viz"><div class="viz-head"><h3>Same ceiling or same dose?</h3></div><div data-viz="a03b_agonist"></div><p class="viz-cap" aria-live="polite">As you increase the dose on the linear axis, watch first the rise of the response and then the flattening of the curve. [[K3 s. 35]] When the same relationship is plotted on a logarithmic axis, the curve becomes S-shaped. [[K3 s. 35]]</p><p class="viz-foot">Schematic/qualitative curves. A and B are full agonists and C is a partial agonist. In the mixture view, the dashed curve shows a fixed submaximal dose of C with increasing doses of A. [[K3 s. 34–36]]</p></div>
<ul><li><b>Read horizontally.</b> Compare the doses at which curves A and B cross the same response level. [[K3 s. 35]] B needs a higher dose, but both full agonists reach the same maximum. [[K3 s. 35]]</li>
<li><b>Read vertically.</b> Look at the responses of A and C at a high dose. [[K3 s. 34–35]] The low ceiling of C shows a difference in efficacy that cannot be overcome by increasing the dose. [[K3 s. 34–35]]</li></ul>
<p>The different forms of the receptor are in equilibrium, and in the absence of an agonist the inactive form predominates. [[K3 s. 33]] When the agonist shifts the equilibrium to the active form, the molecular events that produce the effect begin. [[K3 s. 33]]</p>
<div class="tbl-wrap"><table class="tbl a03b-tablo"><thead><tr><th>Ligand</th><th>What happens after binding?</th></tr></thead><tbody>
<tr><th>Full agonist<br>IA = 1</th><td>Thanks to high affinity and full intrinsic activity, it produces the greatest response obtainable from the receptor. [[K3 s. 34]]</td></tr>
<tr><th>Partial agonist<br>0 &lt; IA &lt; 1</th><td>The active form cannot become completely dominant. [[K3 s. 34]] The conversion of activation into effect is limited. [[K3 s. 34]] It is an agonist on its own, but even if it occupies all receptors at a high dose, the response is smaller than that of the full agonist. [[K3 s. 34]] Buprenorphine behaves in this way at the μ-opioid receptor. [[K3 s. 34]]</td></tr>
<tr><th>Antagonist<br>IA = 0</th><td>Its affinity may be high. [[K3 s. 33]] It binds equally to active and inactive forms and, without changing the equilibrium, can prevent the binding of a ligand with greater efficacy. [[K3 s. 33–35]]</td></tr>
<tr><th>Inverse agonist<br>−1 ≤ IA &lt; 0</th><td>Some receptors occasionally switch to the active form even without a ligand and show measurable basal activity. [[K3 s. 34]] An inverse agonist of moderate or high affinity prefers the inactive form, reduces spontaneous activation and can act in the opposite direction to the endogenous agonist. [[K3 s. 34–35]] Inverse agonism may be full or partial. [[K3 s. 34]]</td></tr></tbody></table></div>
<ul><li><b>Potency.</b> In the simple binding model of the book, a low Kᴅ corresponds to higher potency. [[K3 s. 34]] ED₅₀ is the dose that produces 50% of the maximum response, and the book notes that for many drugs this corresponds to Kᴅ. [[K3 s. 34]]</li>
<li><b>Combined use.</b> The partial agonist C, at a fixed submaximal dose, adds to the effect of a low dose of the full agonist A. [[K3 s. 34–36]] As the dose of A rises, the curves cross and the response of the mixture stays below that of A alone. [[K3 s. 36]] To reach the full response again, A must displace C from the same receptors. [[K3 s. 34]]</li>
<li><b>Examples of inverse agonism.</b> It was first described at the benzodiazepine binding site, and the convulsants acting at this site have no clinical relevance. [[K3 s. 35]] Ketanserin is an inverse agonist at the 5-HT₂C receptor. [[K3 s. 35]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a03b-blok">
<h2>Can increasing the agonist dose overcome the block?</h2>
<p class="intro">Binding of an antagonist may be reversible or irreversible. [[K3 s. 37–38]]</p>
<div class="viz"><div class="viz-head"><h3>Position and ceiling of the curve in reversible block</h3></div><div data-viz="a03b_blok"></div><p class="viz-cap" aria-live="polite">With a competitive antagonist present, more agonist is needed for the same response. [[K3 s. 37]] The curve shifts to the right in parallel, and the highest attainable response is preserved. [[K3 s. 36]]</p><p class="viz-foot">Schematic/qualitative log(dose)–response curves. The solid line shows the agonist alone, the dashed line the agonist in the presence of the antagonist. [[K3 s. 36–37]]</p></div>
<div class="cols"><div class="card"><h3>Competitive antagonism</h3><p>The two molecules compete for the same binding site. [[K3 s. 37]] The proportion of receptors each occupies depends on their relative amounts and affinities. [[K3 s. 37]]</p><p>The <b>dose ratio (DR)</b> is the ratio of the agonist concentrations needed for the same response with and without the antagonist, respectively. [[K3 s. 37]]</p><p><b>pA₂</b> is the negative logarithm of the antagonist concentration that makes the dose ratio 2. [[K3 s. 37]] It compares the potency of different competitive antagonists at the same receptor. [[K3 s. 37]]</p></div>
<div class="card"><h3>Non-competitive antagonism</h3><p>The antagonist binds to a separate site and prevents activation by changing the shape of the receptor. [[K3 s. 37]] In the classical model, agonist binding and Kᴅ do not change, and increasing the agonist cannot overcome the blockade. [[K3 s. 36–37]]</p><p>On detailed study, most of these inhibitors also alter agonist binding. [[K3 s. 37]] For this reason, current classification groups them together with negative allosteric modulators. [[K3 s. 37]]</p></div></div>
<p>Allosteric modulation explains some of the reversible effects. [[K3 s. 37–38]] The modulator binds to a distant site and changes the binding properties of the agonist. [[K3 s. 37–38]] Without a marked effect of its own, it can increase (positive) or decrease (negative) the response to the same dose of agonist. [[K3 s. 38]]</p>
<p>An irreversible antagonist may occupy the site where the agonist binds or a distant site. [[K3 s. 38]] In both cases, increasing the agonist cannot displace the bound antagonist. [[K3 s. 38]]</p>
<div class="tbl-wrap"><table class="tbl a03b-tablo"><thead><tr><th>Drug or group</th><th>Target and interaction</th></tr></thead><tbody>
<tr><th>Non-depolarising muscle relaxants</th><td>They compete with acetylcholine for the cholinergic sites of the nicotinic receptor at the neuromuscular junction. [[K3 s. 37]]</td></tr>
<tr><th>β-blockers</th><td>They compete with noradrenaline at β-adrenergic receptors in the heart. [[K3 s. 37]]</td></tr>
<tr><th>Ketamine</th><td>It antagonises the action of glutamate at the NMDA receptor in the central nervous system (CNS) in a non-competitive manner. [[K3 s. 37]]</td></tr>
<tr><th>Benzodiazepines</th><td>They potentiate the action of GABA at the GABA-A receptor complex by positive allosteric modulation. [[K3 s. 38]]</td></tr>
<tr><th>Phenoxybenzamine</th><td>It binds irreversibly to α-adrenoceptors and prevents the action of catecholamines. [[K3 s. 38]]</td></tr>
<tr><th>Clopidogrel</th><td>It is an antiplatelet prodrug. [[K3 s. 38]] Its active metabolite binds irreversibly to the ADP receptor coupled to the Gᵢ protein. [[K3 s. 38]]</td></tr></tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book writes the target of clopidogrel as “PY2Y12”. The correct name of the receptor is P2Y₁₂.</div>
<p><b>Bowman’s principle.</b> At the neuromuscular junction, the less potent antagonist usually has a faster onset of action. [[K3 s. 37]] The potency of rocuronium is one fifth that of vecuronium, and five times the dose is needed for the same effect. [[K3 s. 37]] More molecules therefore reach the junction, so the receptor occupancy needed for full effect is achieved sooner. This is a clear clinical benefit. [[K3 s. 37]]</p>
</section>

<section class="wrap blk ders-sec" id="a03b-yedek">
<h2>Spare receptors and the motor end plate</h2>
<p class="intro">When acetylcholine (ACh) binds to its receptors at the neuromuscular junction, the motor end plate is depolarised. [[K3 s. 38]]</p>
<div class="viz"><div class="viz-head"><h3>ACh response as irreversible block increases</h3></div><div data-viz="a03b_yedek"></div><p class="viz-cap" aria-live="polite">When a small amount of irreversible inhibitor is given, the ACh curve shifts to the right. [[K3 s. 38]] As long as enough receptors are available, a higher ACh dose can produce the former maximum. [[K3 s. 38]]</p><p class="viz-foot">Schematic/qualitative. In the upper row, receptors with filled pockets show the irreversible block. The solid curve shows the response without block, the dashed curve the selected level of block. [[K3 s. 38]]</p></div>
<p>A small amount of ACh can occupy a small fraction of the receptors and produce the maximum response. [[K3 s. 38]] The remaining spare receptors give some protection against loss of transmission in the presence of a toxin. [[K3 s. 38]]</p>
<ul><li><b>While reserve remains,</b> the irreversible inhibitor disables some receptors. [[K3 s. 38]] To obtain the former response, ACh must occupy a larger fraction of the available receptors. [[K3 s. 38]]</li>
<li><b>Once the reserve is exhausted,</b> more than three quarters of the receptors have been irreversibly blocked. [[K3 s. 38]] However much the ACh dose is increased, the initial maximum cannot be reached and the slope falls. [[K3 s. 38]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a03b-tekrar">
<h2>Why does the response change with repeated doses?</h2>
<p class="intro">With repeated administration, the response produced by the same dose may increase or decrease. [[K3 s. 38]]</p>
<ul><li><b>Ephedrine.</b> With frequent doses, noradrenaline stores are depleted and the response rapidly becomes smaller. [[K3 s. 38]]</li>
<li><b>Adrenaline or dobutamine.</b> With continuous exposure, β-receptors are lost from the surface of myocardial cells. [[K3 s. 39]]</li>
<li><b>Opioids.</b> Receptor density or affinity may fall, and the dose needed for the same effect rises. [[K3 s. 39]]</li>
<li><b>Nitrates.</b> With uninterrupted infusion, the sulfhydryl groups in vascular smooth muscle are depleted. [[K3 s. 39]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Noradrenaline stores with repeated doses of ephedrine</h3></div><div data-viz="a03b_tekrar"></div><p class="viz-cap" aria-live="polite">When ephedrine is given at short intervals, the noradrenaline stores have no chance to refill. [[K3 s. 38]] The next dose of the same drug produces a smaller response. [[K3 s. 38]]</p><p class="viz-foot">Schematic/qualitative. The dots represent stored and released noradrenaline. [[K3 s. 38]]</p></div>
<div class="cols"><div class="card"><h3>Tachyphylaxis</h3><p>The effect of doses repeated at short intervals falls rapidly. [[K3 s. 38]] The most frequent cause is depletion of stores before there is a chance for the transmitter to be resynthesised. [[K3 s. 38]] Ephedrine is an indirectly acting sympathomimetic amine. [[K3 s. 38]]</p></div>
<div class="card"><h3>Desensitisation</h3><p>The loss of response is chronic and develops over a longer period. [[K3 s. 39]] The structure of the receptor may change or the number of receptors may truly fall. [[K3 s. 39]] The term is often used synonymously with tachyphylaxis. [[K3 s. 39]]</p></div></div>
<p>In <b>tolerance</b>, a higher dose is needed to reach the previous effect. [[K3 s. 39]] With chronic opioid use or abuse, the sensitivity of CNS receptors to opioids changes. [[K3 s. 39]]</p>
<p>With prolonged, uninterrupted nitrate infusion, the sulfhydryl groups in vascular smooth muscle are depleted. [[K3 s. 39]] A break of a few hours at night, when the need for vasodilatation is probably lowest, allows these groups to be regenerated and the effect to return. [[K3 s. 39]]</p>
</section>

<section class="wrap blk ders-sec" id="a03b-p1">
<h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far03b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a03b-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>How do you read the log(dose)–response curve of a full agonist? How does the curve change when a partial agonist, a reversible competitive antagonist or a non-competitive antagonist is added separately?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Label the axes log(dose) and response. The sigmoid curve of a full agonist reaches the maximum response. [[K3 s. 34–35]]</li>
<li>Interpret the horizontal position of the curve as potency and the ceiling it reaches as maximum effect. [[K3 s. 34–35]]</li>
<li>A partial agonist alone has a low ceiling. [[K3 s. 34]] When added, it increases the response at a low dose of the full agonist, then, by competing for the same site, pulls the response below that of the full agonist alone. [[K3 s. 34–36]]</li>
<li>Show the parallel rightward shift with a competitive antagonist and describe the dose ratio from the agonist concentrations at the same response. [[K3 s. 36–37]]</li>
<li>In classical non-competitive block, Kᴅ is preserved but activation is prevented and the ceiling falls. [[K3 s. 36–37]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Take the full agonist as the reference on separate sets of axes. Add the partial agonist and the mixture to the first, and in the other two compare the ceilings in competitive and non-competitive block. [[K3 s. 34–37]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How does an inverse agonist affect basal activity? [[K3 s. 34–35]] How do spare receptors change the curve in irreversible block? [[K3 s. 38]] What is depleted in the examples of ephedrine and nitrates? [[K3 s. 38–39]]</div></div></section>
<section class="wrap blk ders-sec" id="a03b-ozet">
<h2>Summary</h2><ul class="ozet">
<li>Kᴅ and Kₐ are measures of affinity. [[K3 s. 33]] Intrinsic activity determines how binding is reflected in the response. [[K3 s. 33–34]]</li>
<li>The response of a partial agonist is limited even at full receptor occupancy, whereas an inverse agonist reduces constitutive activity. [[K3 s. 34–35]]</li>
<li>In reversible competitive block the ceiling is preserved; in classical non-competitive block it falls. [[K3 s. 36–37]]</li>
<li>At the motor end plate, spare receptors allow the maximum response to be reached despite some irreversible block. [[K3 s. 38]]</li>
<li>In tachyphylaxis the response falls rapidly, in desensitisation the loss develops over a longer period, and in tolerance the dose needed for an equivalent effect increases. [[K3 s. 38–39]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/03a">← 03a · Mechanisms of action and receptor types</a><a href="#/dersler/farmakoloji/04">Next: 4 · Drug interactions →</a></nav></section>`
};
