VERI.sorular = VERI.sorular || {};
VERI.sorular['far04-1'] = {
  no: 1, kok: 'Preparations, absorption and distribution', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 40–41]]',
  onermeler: [
    { t: 'A polyvinyl chloride giving set is preferred for glyceryl trinitrate.', d: false, n: 'Because polyvinyl chloride absorbs the drug, a polyethylene giving set is preferred. [[K3 s. 40]]' },
    { t: 'During migraine, metoclopramide may speed the absorption of an analgesic.', d: true, n: 'Metoclopramide reduces gastrointestinal stasis. [[K3 s. 41]]' },
    { t: 'P-glycoprotein in the gut pumps drugs from the lumen into the cell.', d: false, n: 'The pump transports drugs from the cell into the lumen. [[K3 s. 41]]' },
    { t: 'Giving a β-blocker beforehand may affect the time to the first fasciculation after suxamethonium.', d: true, n: 'A β-blocker may reduce cardiac output, and cardiac output is the main determinant of the time to fasciculation. [[K3 s. 41]]' },
    { t: 'Dicobalt edetate is the chelator used in lead poisoning.', d: false, n: 'Sodium calcium edetate binds lead, and dicobalt edetate binds cyanide. [[K3 s. 41]]' },
  ],
};
VERI.sorular['far04-2'] = {
  no: 2, kok: 'Metabolism and excretion', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 41–43]]',
  onermeler: [
    { t: 'Amiodarone inhibits the CYP2C9-mediated metabolism of S-warfarin.', d: true, n: 'The level of active warfarin may rise and coagulopathy may develop. [[K3 s. 41]]' },
    { t: 'Dexamethasone prolongs the duration of action of vecuronium through CYP3A4 induction.', d: false, n: 'Induction accelerates breakdown and shortens the duration of action of vecuronium. [[K3 s. 42]]' },
    { t: 'Grapefruit juice inhibits CYP3A4 activity.', d: true, n: 'Grapefruit juice is an inhibitor of this isoenzyme. [[K3 s. 42]]' },
    { t: 'Alkalinisation of the urine increases the renal excretion of aspirin.', d: true, n: 'Aspirin is one of the weak acids whose excretion is increased in alkaline urine. [[K3 s. 42]]' },
    { t: 'Probenecid accelerates the renal excretion of penicillin.', d: false, n: 'Probenecid slows excretion and thereby increases the effect of penicillin. [[K3 s. 43]]' },
  ],
};
VERI.sorular['far04-3'] = {
  no: 3, kok: 'Pharmacodynamic interactions and isoeffect curves', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 42–44]]',
  onermeler: [
    { t: 'Neostigmine directly displaces a non-depolarising muscle relaxant from the nicotinic receptor.', d: false, n: 'Neostigmine inhibits acetylcholinesterase. Acetylcholine levels rise, and acetylcholine competes with the relaxant at the receptor. [[K3 s. 43]]' },
    { t: 'The interaction between naloxone and an opioid is competitive antagonism.', d: true, n: 'Naloxone reverses the opioid effect through this direct interaction. [[K3 s. 42]]' },
    { t: 'Both milrinone and adrenaline increase intracellular cAMP.', d: true, n: 'Milrinone inhibits phosphodiesterase, while adrenaline stimulates a G protein-coupled receptor. [[K3 s. 43]]' },
    { t: 'In summation, both drugs have an independent effect.', d: true, n: 'The combined effect is the sum of the two independent effects. [[K3 s. 43]]' },
    { t: 'Reaching the same target with ½ and ¼ of the concentrations that are effective alone suggests synergism.', d: true, n: 'When A is at half its effective concentration, one quarter of the effective concentration of B is sufficient. This point lies below the line of additivity. [[K3 s. 44]]' },
  ],
};

const A04_NAV = [['tur','Types of interaction'],['dagilim','Absorption and distribution'],['metabolizma','Metabolism and excretion'],['yanit','Receptor and response'],['esetki','Isoeffect'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/04'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 4', baslik: 'Drug interaction',
  lede: 'One drug can increase or decrease the effect of another. [[K3 s. 40]] This change may lead to an unwanted effect, but it can also be used therapeutically. [[K3 s. 40]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A04_NAV.map(([id,ad]) => `<button type="button" data-scroll="a04-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a04-tur">
<h2>Where does an interaction begin?</h2>
<p class="intro">To classify an interaction, look at what changes: the properties of the preparation, the way the body handles the drug, or the response the drug produces. [[K3 s. 40]]</p>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Type of interaction</th><th>Example</th></tr></thead><tbody>
<tr><th>Pharmaceutical</th><td>Properties of the preparation: physical or chemical incompatibility. Bicarbonate and calcium mixed in the same giving set precipitate in solution. [[K3 s. 40]]</td></tr>
<tr><th>Pharmacokinetic</th><td>Handling of the drug by the body: inhibition of metabolism. By slowing the metabolism of S-warfarin, amiodarone can raise the plasma level of the active drug. [[K3 s. 41]]</td></tr>
<tr><th>Pharmacodynamic</th><td>Receptor system: competitive antagonism. Naloxone reverses the opioid effect at the same receptor system. [[K3 s. 42]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Where does the precipitate form in the giving set?</h3></div><div data-viz="a04_tur"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 40–42]]</p></div>
<p>The likelihood of a significant interaction rises markedly with the number of drugs, and coexisting disease often makes the consequences worse. [[K3 s. 40]] In the past, a significant interaction was found in up to one in six drug charts, whereas today electronic prescribing systems can give warnings. [[K3 s. 40]]</p>
<p>Ten or more agents may be used even in uncomplicated general anaesthesia. [[K3 s. 40]] These can interact with one another or, more often, with drugs the patient is already taking. [[K3 s. 40]]</p>
<h3>How is pharmaceutical incompatibility recognised?</h3>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Combination</th><th>Physical or chemical result</th></tr></thead><tbody>
<tr><th>Sodium bicarbonate and calcium</th><td>Calcium carbonate precipitates when sodium bicarbonate and calcium are given together through the same giving set. [[K3 s. 40]]</td></tr>
<tr><th>Insulin and dextrose solution</th><td>Without any visible change, insulin may be denatured and lose its effect. [[K3 s. 40]]</td></tr>
<tr><th>Paraldehyde and syringe</th><td>Because the drug can react with the equipment, paraldehyde is given with a glass syringe. [[K3 s. 40]]</td></tr>
<tr><th>Glyceryl trinitrate and giving set</th><td>Polyvinyl chloride absorbs the drug, so a polyethylene giving set is preferred. [[K3 s. 40]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a04-dagilim">
<h2>Absorption and distribution</h2>
<p class="intro">As a drug passes from the gut to the blood, binding in the lumen, gut motility and transport back from the cell to the lumen can alter absorption. [[K3 s. 40–41]]</p>
<div class="viz"><div class="viz-head"><h3>If efflux in the gut changes</h3></div><div data-viz="a04_pgp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 41]]</p></div>
<ul class="ozet">
<li><b>Binding in the lumen.</b> Activation with steam opens cracks in charcoal and enlarges its surface area. [[K3 s. 40–41]] Charcoal adsorbs drugs in the stomach onto its surface and can prevent their absorption. [[K3 s. 40]]</li>
<li><b>Transit rate.</b> Metoclopramide, which reduces the gastrointestinal stasis that develops with migraine, helps treatment by speeding the absorption of a co-administered analgesic. [[K3 s. 41]]</li>
<li><b>Efflux.</b> P-glycoprotein (PGP) is an efflux transporter located in the lumen-facing membrane of cells along the gut. [[K3 s. 41]] It pumps many drugs back into the lumen and so lowers oral bioavailability. [[K3 s. 41]]</li>
</ul>
<h3>What changes the distribution of a drug that has reached the blood?</h3>
<div class="cols"><div class="card"><h4>Blood flow</h4><p>If cardiac output falls with β-blockers, the blood flow that carries the absorbed drug to its site of action is reduced. [[K3 s. 41]] Cardiac output is the main determinant of the time from suxamethonium to the first fasciculation, so the effect of a previously given β-blocker is important. [[K3 s. 41]]</p><p>Regional flows may not change to the same degree: a relatively large fall in liver blood flow can slow elimination. [[K3 s. 41]]</p></div>
<div class="card"><h4>Chelation</h4><p>A chelator binds a toxic element and prevents tissue damage; it can be used in overdose or in iron overload in haemochromatosis. [[K3 s. 41]]</p><ul><li>In lead poisoning, sodium calcium edetate is given by slow intravenous infusion. [[K3 s. 41]]</li><li>Dicobalt edetate binds cyanide ions and is used in the cyanide poisoning that can develop after a prolonged sodium nitroprusside infusion. [[K3 s. 41]]</li></ul></div></div>
<h3>Protein binding or metabolism?</h3>
<p>It has been suggested that competition for binding sites explains many interactions, but this is generally not true. [[K3 s. 41]] This matters only for highly protein-bound drugs whose metabolising enzymes are nearly saturated at therapeutic drug concentrations. [[K3 s. 41]]</p>
<ul class="ozet"><li><b>Phenytoin.</b> If another drug displaces phenytoin at the upper end of the therapeutic range, binding may fall by 10%, from 90% to 81%. [[K3 s. 41]] Free phenytoin almost doubles. [[K3 s. 41]] Although hepatocytes increase metabolism, the enzymes saturate easily, zero-order kinetics take over and the plasma level stays high. [[K3 s. 41]]</li>
<li><b>Warfarin.</b> In most interactions attributed to protein binding, what actually changes is the capacity to metabolise the drug. [[K3 s. 41]] The most common example in practice is the addition of amiodarone to warfarin therapy. [[K3 s. 41]] Amiodarone inhibits the CYP2C9-mediated metabolism of S-warfarin. The concentration of active warfarin may therefore rise markedly, and iatrogenic coagulopathy may develop. [[K3 s. 41]] Phenylbutazone, a non-steroidal anti-inflammatory drug, shows a similar interaction. [[K3 s. 41]]</li></ul></section>

<section class="wrap blk ders-sec" id="a04-metabolizma">
<h2>Metabolism and excretion</h2>
<p class="intro">The result of inhibiting an enzyme depends on whether the enzyme inactivates the drug or forms the active metabolite. [[K3 s. 42]]</p>
<div class="viz"><div class="viz-head"><h3>How can the same change in enzyme activity produce different effects?</h3></div><div data-viz="a04_enzim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 42]]</p></div>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Agent</th><th>Enzyme and result</th></tr></thead><tbody>
<tr><th>Anticonvulsants and dexamethasone</th><td>CYP3A4 induction shortens the duration of action of vecuronium. [[K3 s. 42]]</td></tr>
<tr><th>Rifampicin</th><td>It can induce CYP2B6, 2C9, 2D6 and 3A4. [[K3 s. 42]]</td></tr>
<tr><th>Cimetidine and ranitidine</th><td>Cimetidine is much more potent than ranitidine in inhibiting CYP1A2, 2D6 and 3A4. [[K3 s. 42]]</td></tr>
<tr><th>Omeprazole and clopidogrel</th><td>In the proposed mechanism, omeprazole inhibits CYP2C19, prevents the activation of clopidogrel and reduces the antiplatelet effect. [[K3 s. 42]]</td></tr>
<tr><th>Foods and drinks</th><td>Grapefruit juice suppresses CYP3A4, broccoli induces CYP1A2 and ethanol induces CYP2E1. [[K3 s. 42]]</td></tr>
</tbody></table></div>
<p>The book also counts losartan, like clopidogrel, among the prodrugs that require activation by cytochrome P450. [[K3 s. 42]]</p>
<div class="note plain"><b>Atlas note.</b> The book describes losartan as a prodrug that requires activation. Both losartan itself and its main active metabolite antagonise the AT₁ receptor.</div>
<p><b>Renal excretion.</b> When the urine is alkalinised with sodium bicarbonate, the excretion of weak acids such as aspirin and barbiturates increases. [[K3 s. 42]] In aspirin overdose, fluid infusion has been used for diuresis and sodium bicarbonate to increase renal aspirin excretion. [[K3 s. 42]]</p></section>

<section class="wrap blk ders-sec" id="a04-yanit">
<h2>From receptor to clinical response</h2>
<p class="intro">In a direct interaction, the drugs act on the same receptor system. In an indirect interaction, different mechanisms produce the same outcome. [[K3 s. 42]]</p>
<div class="viz"><div class="viz-head"><h3>How does neostigmine reverse the effect of a muscle relaxant?</h3></div><div data-viz="a04_kavsak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 43]]</p></div>
<p>To recognise beneficial interactions and unwanted effects in anaesthesia and intensive care, review the mechanism of every drug on the prescription. [[K3 s. 43]]</p>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Drugs</th><th>Mechanism of interaction and clinical outcome</th></tr></thead><tbody>
<tr><th>Flumazenil or naloxone</th><td>In overdose, through competitive antagonism flumazenil reverses the benzodiazepine effect and naloxone reverses the opioid effect. [[K3 s. 42]]</td></tr>
<tr><th>Phenylephrine and α₁-blockers</th><td>Alfuzosin, doxazosin, indoramin, prazosin, tamsulosin and terazosin, used in benign prostatic hyperplasia, belong to this group. [[K3 s. 42]] Because of this common but easily overlooked direct interaction, an α-agonist may be ineffective in anaesthesia-related hypotension. [[K3 s. 42]]</td></tr>
<tr><th>Monoamine oxidase inhibitors (MAOIs)</th><td>Pethidine suppresses reuptake and so indirectly potentiates the noradrenaline increase produced by the MAOI. [[K3 s. 42]] Because MAOIs also increase serotonin, serotonin syndrome can be triggered by selective serotonin reuptake inhibitors or high-dose fentanyl. [[K3 s. 42]]</td></tr>
<tr><th>Milrinone and adrenaline</th><td>Milrinone inhibits phosphodiesterase inside the cell, while adrenaline stimulates a G protein-coupled receptor. [[K3 s. 43]] Both positive inotropes increase intracellular cAMP and together can increase contractility. [[K3 s. 43]]</td></tr>
<tr><th>Ramipril and β-blocker</th><td>They lower blood pressure additively through the renin–angiotensin system and adrenoceptors. [[K3 s. 43]]</td></tr>
<tr><th>Diuretics and digoxin</th><td>Diuretics can alter the potassium level and lead to digoxin toxicity. [[K3 s. 43]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a04-esetki">
<h2>Reading the combined effect</h2>
<p class="intro">An isobologram shows the concentrations at which two drugs together produce the same target effect. [[K3 s. 43–44]]</p>
<div class="viz"><div class="viz-head"><h3>How much B is needed when A is at half the concentration required on its own?</h3></div><div data-viz="a04_izobol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are schematic; the marked concentration fractions are the example from the book. [[K3 s. 44]]</p></div>
<p>The name comes from the Greek words for “equal” (isos) and “effect” (bolus). [[K3 s. 43]] A and B alone reach the target at a and b mmol.L⁻¹ respectively. [[K3 s. 43–44]] The 1 on each axis represents the concentration of that drug that is effective alone. [[K3 s. 44]]</p>
<p>The straight line joining the points at 1 on the two axes represents additivity; if the curve is not linear, the drugs are interacting. [[K3 s. 44]] If b/4 is sufficient alongside a/2 instead of b/2 for the same response, the curve is concave and suggests synergism. [[K3 s. 44]] If more than b/2 is needed, the curve is convex and suggests antagonism. [[K3 s. 44]]</p>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Combined effect</th><th>How can you recognise it?</th></tr></thead><tbody>
<tr><th>Summation</th><td>Each drug is effective alone and the effects add up. [[K3 s. 43]] The book gives the example of midazolam and propofol at induction of anaesthesia. Giving them together reduces the amount of propofol needed for the same effect. [[K3 s. 43]]</td></tr>
<tr><th>Potentiation</th><td>A drug that does not show the relevant effect alone enhances the effect of the active drug. [[K3 s. 43]] Probenecid, which has no antibiotic effect, increases the effect of a dose of penicillin by reducing renal excretion. [[K3 s. 43]]</td></tr>
<tr><th>Synergism</th><td>The combined effect exceeds the expected sum. The drugs often produce similar effects through different mechanisms. [[K3 s. 43]] Propofol and remifentanil in maintenance of anaesthesia are an example. [[K3 s. 43]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book gives midazolam and propofol as an example of summation. Synergy has been demonstrated at induction, and a reduction in propofol requirement alone does not prove additivity.</div>
<p>If an adverse effect is unacceptable at the full dose of a single drug, even a combined effect lower than expected can be useful. [[K3 s. 44]] The book gives as an example the combined use of an ACE inhibitor and an angiotensin II receptor antagonist in some patients with hypertension. [[K3 s. 44]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives dual blockade as a useful example in hypertension. Because of the risks of renal dysfunction, hyperkalaemia and hypotension, this combination is generally not recommended; in selected cases where it is unavoidable, specialist supervision and close monitoring are needed.</div></section>

<section class="wrap blk ders-sec" id="a04-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately and check your reasoning.</p>
<div class="viz"><div data-viz="mtf" data-q="far04-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far04-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far04-3"></div></div></section>
<section class="wrap blk ders-sec" id="a04-p2"><h2>Part II · SOE 2 (Pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>Classify drug interactions with examples. How would you assess, with an isobologram, the contribution of two drugs to the same anaesthetic effect?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Give the precipitation of calcium and bicarbonate in the same giving set as an example of pharmaceutical incompatibility. [[K3 s. 40]]</li>
<li>A pharmacokinetic interaction alters absorption, distribution, metabolism or excretion. [[K3 s. 40–42]] For example, amiodarone slows the breakdown of S-warfarin. [[K3 s. 41]]</li>
<li>In a pharmacodynamic interaction, naloxone directly antagonises the opioid effect, whereas neostigmine indirectly reverses non-depolarising block by increasing acetylcholine. [[K3 s. 42–43]]</li>
<li>In summation, independent effects add up; in synergism the sum is exceeded; in potentiation one of the drugs does not show the relevant effect alone. [[K3 s. 43]]</li>
<li>Keep the target response constant and, with the concentration fraction of A at ½, compare the required fraction of B with the line of additivity. [[K3 s. 44]]</li>
</ol><div class="note"><b>Draw.</b> Place the fractions of A and B on the axes and join the points at 1 on the axes. [[K3 s. 44]] For A = ½, draw the synergistic, additive and antagonistic isoeffect curves passing through the points B = ¼, ½ and ¾. [[K3 s. 44]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Why might the free phenytoin concentration remain high? [[K3 s. 41]] In the probenecid example, which property distinguishes potentiation? [[K3 s. 43]]</div></section>
<section class="wrap blk ders-sec" id="a04-ozet"><h2>Summary</h2><ul class="ozet">
<li>Pharmaceutical incompatibility can inactivate a drug even without forming a visible precipitate. [[K3 s. 40]]</li>
<li>PGP induction can reduce the oral bioavailability of susceptible drugs. [[K3 s. 41]]</li>
<li>Enzyme inhibition can reduce the breakdown of the active drug or the activation of a prodrug. [[K3 s. 42]]</li>
<li>Different mechanisms can contribute to the same clinical response. [[K3 s. 42–43]]</li>
<li>A point below the line of additivity on an isobologram suggests synergism if the drug combination produces the same effect. [[K3 s. 44]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="04"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/03b">← 03b · Drug–receptor interaction: agonism, antagonism, tolerance</a><a href="#/dersler/farmakoloji/05">Next: 5 · Isomerism →</a></nav></section>`,
};
