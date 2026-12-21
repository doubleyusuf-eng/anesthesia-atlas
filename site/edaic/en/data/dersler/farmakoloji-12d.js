VERI.sorular = VERI.sorular || {};
VERI.sorular['far12d-1'] = {
  no: 1, kok: 'Edrophonium and neostigmine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 199–202]]',
  onermeler: [
    { t: 'Edrophonium forms a covalent bond with AChE.', d: false, n: 'No true covalent bond forms; hydrogen bonding of the hydroxyl group stabilises the complex and acetylcholine can compete for the enzyme. [[K3 s. 199–200]]' },
    { t: 'Edrophonium also increases acetylcholine release.', d: true, n: 'Edrophonium both slows the hydrolysis of acetylcholine and increases its release. [[K3 s. 199–200]]' },
    { t: 'Edrophonium has a slower onset of action than neostigmine.', d: false, n: 'Edrophonium has a faster onset of action than neostigmine. [[K3 s. 200]]' },
    { t: 'Neostigmine can prolong the effect of suxamethonium.', d: true, n: 'Neostigmine also inhibits plasma cholinesterase. [[K3 s. 200]]' },
    { t: 'Neostigmine has high oral bioavailability.', d: false, n: 'Neostigmine is poorly absorbed from the gut, so its oral bioavailability is low. [[K3 s. 202]]' }
  ]
};
VERI.sorular['far12d-2'] = {
  no: 2, kok: 'Carbamates and organophosphorus compounds', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 200–203]]',
  onermeler: [
    { t: 'Carbamylated AChE is hydrolysed more slowly than acetylated AChE.', d: true, n: 'The carbamylated enzyme stays non-functional for longer. [[K3 s. 200]]' },
    { t: 'The effect of pyridostigmine lasts longer than that of neostigmine.', d: true, n: 'Longer action and fewer autonomic effects are the reasons pyridostigmine is preferred in myasthenia gravis. [[K3 s. 202]]' },
    { t: 'Physostigmine is a quaternary amine.', d: false, n: 'Physostigmine is a tertiary amine and crosses the blood–brain barrier. [[K3 s. 202]]' },
    { t: 'Organophosphorus compounds phosphorylate the anionic site of AChE.', d: false, n: 'Phosphorylation occurs at the esteratic site of the enzyme. [[K3 s. 202]]' },
    { t: 'Pralidoxime reactivates phosphorylated AChE.', d: true, n: 'Pralidoxime promotes hydrolysis of the complex. [[K3 s. 203]]' }
  ]
};
VERI.sorular['far12d-3'] = {
  no: 3, kok: 'Selectivity, dose and excretion of sugammadex', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 203–204]]',
  onermeler: [
    { t: 'Sugammadex is a β-cyclodextrin.', d: false, n: 'Sugammadex belongs to the family of γ-cyclodextrins, which have eight sugar units. [[K3 s. 203]]' },
    { t: 'Sugammadex can reverse vecuronium-induced block.', d: true, n: 'Sugammadex is licensed to reverse block induced by either vecuronium or rocuronium. [[K3 s. 203]]' },
    { t: 'When T2 appears on train-of-four stimulation, the routine sugammadex dose is 2 mg.kg⁻¹.', d: true, n: 'The dose is 2 mg.kg⁻¹ for a T2 response and 4 mg.kg⁻¹ for a block with some post-tetanic twitch activity. [[K3 s. 203]]' },
    { t: 'Sugammadex shows linear kinetics at therapeutic doses.', d: true, n: 'Its kinetics are linear over the therapeutic range and the volume of distribution is 11–14 litres. [[K3 s. 204]]' },
    { t: 'Sugammadex is excreted by the kidneys without being metabolised.', d: true, n: 'Elimination is by the renal route only and the effective half-life is 2.5 hours. [[K3 s. 204]]' }
  ]
};

const A12D_NAV = [
  ['enzim','Edrophonium'], ['karbamat','Carbamates'], ['fosfat','Organophosphorus compounds'],
  ['halka','Cyclodextrins'], ['doz','Sugammadex dose'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];

SAYFALAR['dersler/farmakoloji/12d'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 12 · Lesson 12d', baslik: 'Reversal agents',
  lede: 'In the past only anticholinesterases were used to reverse non-depolarising block. [[K3 s. 199]] Sugammadex, however, binds the muscle relaxant directly. [[K3 s. 203]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A12D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a12d-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12d-enzim">
<h2>Acetylcholine breakdown and the role of edrophonium</h2>
<p class="intro">Anticholinesterases inhibit acetylcholinesterase (AChE), slowing the breakdown of acetylcholine (ACh) and increasing the amount of ACh available at the neuromuscular junction. [[K3 s. 199]]</p>
<div class="viz"><div class="viz-head"><h3>How does edrophonium block the active site?</h3></div><div data-viz="a12d_enzim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 199–200]]</p></div>
<p>AChE is also found outside the junction. [[K3 s. 199]] For this reason glycopyrronium bromide or atropine is often added to the anticholinesterase to prevent bradycardia and excessive salivation. [[K3 s. 199]]</p>
<p>There are three forms of inhibition. [[K3 s. 199]] Edrophonium is the only agent that produces readily reversible inhibition. The other agents either form a carbamylated complex or inactivate the enzyme irreversibly. [[K3 s. 199–202]]</p>
<div class="cols">
<div class="card"><h3>Muscle strength in crisis</h3><p>Edrophonium, a phenolic quaternary amine, rapidly distinguishes the two crises when given intravenously at 2–10 mg. [[K3 s. 199]] Muscle strength improves in myasthenic crisis. In cholinergic crisis, the patient's condition worsens. [[K3 s. 199]]</p></div>
<div class="card"><h3>Absorption and excretion</h3><p>The quaternary structure limits lipid solubility, so there is no oral absorption and the drug crosses neither the blood–brain barrier nor the placenta. [[K3 s. 200]] Up to 65% is excreted unchanged in the urine; the remainder undergoes glucuronidation in the liver and passes into the bile. [[K3 s. 200]]</p></div></div>
<p>The muscarinic effects of edrophonium are mild, although bradycardia and salivation may still occur. [[K3 s. 200]]</p>
</section>
<section class="wrap blk ders-sec" id="a12d-karbamat">
<h2>How long do carbamates keep the enzyme occupied?</h2>
<p class="intro">Neostigmine, pyridostigmine and physostigmine carbamylate AChE and are called acid-transferring or time-dependent inhibitors. [[K3 s. 200]]</p>
<div class="viz"><div class="viz-head"><h3>Recovery of enzyme activity</h3></div><div data-viz="a12d_karbamat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 200]]</p></div>
<p>Neostigmine also inhibits plasma cholinesterase, so it can prolong the effect of suxamethonium. [[K3 s. 200]]</p>
<div class="a12d-ilaclar">
<article class="card"><h3>Neostigmine</h3><ul>
<li>A quaternary amine, supplied as tablets or an intravenous solution; a combined preparation with glycopyrronium bromide also exists. [[K3 s. 201]]</li>
<li>For reversal of non-depolarising block, 0.05 mg.kg⁻¹ is given intravenously. [[K3 s. 201]] In myasthenia gravis, the effect of a 15–30 mg oral dose lasts up to 4 hours. [[K3 s. 201]] Urinary retention is another indication. [[K3 s. 201]]</li>
<li>On its own it provokes bradycardia, and its place in treating supraventricular tachycardia is limited. [[K3 s. 201]] It can trigger bronchospasm in asthma. [[K3 s. 202]] Salivation and bowel motility increase, and abdominal cramps may develop. [[K3 s. 202]]</li>
<li>It is poorly absorbed from the gut and has low oral bioavailability, a small volume of distribution and minimal protein binding. [[K3 s. 202]] It does not cross the blood–brain barrier, is partly metabolised in the liver and about 55% is excreted unchanged in the urine. [[K3 s. 202]]</li></ul></article>
<article class="card"><h3>Pyridostigmine</h3><ul><li>A quaternary amine that does not cross the blood–brain barrier. [[K3 s. 202]]</li><li>Compared with neostigmine, pyridostigmine has a slower onset, a longer duration of action and fewer autonomic effects. [[K3 s. 202]] The latter two properties make it the preferred agent for myasthenia gravis, its main indication. [[K3 s. 202]]</li><li>It depends more on renal elimination than neostigmine does. [[K3 s. 202]]</li></ul></article>
<article class="card"><h3>Physostigmine</h3><ul><li>As a tertiary amine it is well absorbed from the gut and crosses the blood–brain barrier. [[K3 s. 202]]</li><li>It has been used in the past to treat anticholinergic poisoning. [[K3 s. 202]]</li></ul></article></div>
<div class="tbl-wrap"><table class="tbl a12d-kiyas"><caption>Onset of action and proportion excreted unchanged in urine</caption>
<thead><tr><th scope="col">Drug</th><th scope="col">Onset relative to neostigmine</th><th scope="col">Fraction excreted</th></tr></thead>
<tbody><tr><th scope="row">Edrophonium</th><td>Faster [[K3 s. 200]]</td><td>Up to 65% [[K3 s. 200]]</td></tr>
<tr><th scope="row">Neostigmine</th><td>Reference drug</td><td>About 55% [[K3 s. 202]]</td></tr>
<tr><th scope="row">Pyridostigmine</th><td>Slower [[K3 s. 202]]</td><td>75% [[K3 s. 202]]</td></tr></tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a12d-fosfat">
<h2>Organophosphorus compounds</h2>
<p class="intro">Organophosphorus compounds phosphorylate the esteratic site of AChE, forming a complex resistant to hydrolysis and reactivation. [[K3 s. 202]]</p>
<div class="viz"><div class="viz-head"><h3>From phosphorylation to recovery of enzyme function</h3></div><div data-viz="a12d_fosfat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 202–203]]</p></div>
<ul class="ozet"><li>These highly toxic compounds include the insecticide tetraethyl pyrophosphate (TEPP) and the nerve agent sarin (GB). [[K3 s. 202]] They are highly lipid soluble, are absorbed rapidly through the skin and also inhibit plasma cholinesterase. [[K3 s. 202]]</li>
<li>Poisoning causes autonomic instability through nicotinic and muscarinic effects; initial central stimulation may be followed by depression, coma and apnoea. [[K3 s. 202]]</li>
<li>Besides oximes, atropine, anticonvulsants and ventilation may be needed. [[K3 s. 203]]</li>
<li>Ecothiopate iodide has been used in glaucoma; the book attributes the improved trabecular drainage to relaxation of the ciliary muscle. [[K3 s. 202]]</li></ul>
<div class="cols"><div class="note plain"><b>Atlas note.</b> The book says ecothiopate relaxes the ciliary muscle. In fact, it enhances the action of endogenous acetylcholine, increasing ciliary muscle contraction and accommodation.</div>
<div class="note plain"><b>Atlas note.</b> The book gives the name of the oxime as "obidoxine". The correct name is obidoxime.</div></div>
</section>
<section class="wrap blk ders-sec" id="a12d-halka">
<h2>What does the cyclodextrin ring capture?</h2>
<p class="intro">Cyclodextrins have a hydrophilic outer surface and a relatively hydrophobic inner cavity. [[K3 s. 203]]</p>
<div class="viz"><div class="viz-head"><h3>Ring size and the target of sugammadex</h3></div><div data-viz="a12d_halka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The rings are schematic. The number of sugar units in each ring is taken from the source. [[K3 s. 203]]</p></div>
<ul class="ozet"><li>Complex formation increases the solubility and bioavailability of hydrophobic drugs. [[K3 s. 203]] Cholesterol is taken into the ring and the complex is removed to prepare a cholesterol-free product. [[K3 s. 203]] Fragrances and toxins can also be complexed for their release and consumption. [[K3 s. 203]]</li>
<li>Sugammadex, a selective relaxant binding agent (SRBA), encapsulates the aminosteroids rocuronium and vecuronium and removes them from the plasma and the neuromuscular junction. [[K3 s. 203]] It is licensed to reverse block induced by either agent, and the expected side effects of anticholinesterases are generally not seen. [[K3 s. 203]]</li>
<li>It was approved in Europe in 2008. Concerns about hypersensitivity delayed US approval until 2015. [[K3 s. 203]] It has been used in suspected rocuronium anaphylaxis, but the book notes that this use is not included in approved anaphylaxis guidelines. [[K3 s. 203]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a12d-doz">
<h2>Match the sugammadex dose to the depth of block</h2>
<p class="intro">For routine reversal, use post-tetanic twitch activity and the train-of-four (TOF) response to select the sugammadex dose. [[K3 s. 203]]</p>
<table class="tbl"><caption>Reversal with sugammadex</caption><thead><tr><th>Clinical situation</th><th>Dose</th></tr></thead><tbody>
<tr><td>Rocuronium or vecuronium, T2 response on TOF</td><td>2 mg/kg [[K3 s. 203]]</td></tr>
<tr><td>Rocuronium or vecuronium, post-tetanic twitch</td><td>4 mg/kg [[K3 s. 203]]</td></tr>
<tr><td>Emergency reversal immediately after 1.2 mg/kg rocuronium</td><td>16 mg/kg [[K3 s. 204]]</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Sugammadex dose and encapsulation of rocuronium</h3></div><div data-viz="a12d_doz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Qualitative schematic. Sugammadex traps free rocuronium in plasma within its ring. [[K3 s. 203]] Routine doses apply to rocuronium and vecuronium. The emergency dose applies to the specified rocuronium regimen. [[K3 s. 203–204]]</p></div>
<p>The solution is supplied at a concentration of 100 mg.mL⁻¹ in 2 or 5 mL vials and has a shelf life of 3 years. [[K3 s. 203]] Emergency reversal requires many vials. [[K3 s. 204]]</p>
<div class="cols"><div class="card"><h3>Displacement</h3><p>Flucloxacillin, diclofenac, fusidic acid and the selective oestrogen receptor modulator toremifene can displace bound rocuronium or vecuronium, and the block may recur. [[K3 s. 204]]</p></div>
<div class="card"><h3>Capture</h3><p>If the ring captures other drugs, those drugs may become less effective. [[K3 s. 204]] The possible loss of contraceptive efficacy should be discussed with patients taking oral contraceptives, who should be advised to use additional contraception for seven days after sugammadex. [[K3 s. 204]]</p></div></div>
<ul class="ozet"><li><b>Kinetics.</b> At therapeutic doses the kinetics are linear and the volume of distribution is 11–14 litres. [[K3 s. 204]] It is excreted only by the kidneys without being metabolised and its effective half-life is 2.5 hours. [[K3 s. 204]]</li>
<li><b>Side effects.</b> Concern about hypersensitivity persists; NAP6 identified a single case of anaphylaxis attributed to sugammadex. [[K3 s. 204]] Severe bradycardia is very rare. [[K3 s. 204]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a12d-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="far12d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12d-3"></div></div></section>
<section class="wrap blk ders-sec" id="a12d-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How do neostigmine and sugammadex act when reversing rocuronium block? Compare their doses and expected side effects.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Carbamylation of AChE by neostigmine slows ACh breakdown at the junction. [[K3 s. 199–201]]</li>
<li>In non-depolarising block the intravenous dose is 0.05 mg.kg⁻¹. [[K3 s. 201]] Bradycardia, bronchospasm in asthma, increased salivation and increased bowel motility are expected. [[K3 s. 201–202]] Glycopyrronium bromide or atropine is often added to prevent bradycardia and excessive secretions. [[K3 s. 199]]</li>
<li>Sugammadex encapsulates rocuronium within its γ-cyclodextrin ring. [[K3 s. 203]]</li>
<li>Use 4 mg.kg⁻¹ when post-tetanic twitch activity is present and 2 mg.kg⁻¹ when T2 appears on TOF stimulation. [[K3 s. 203]] In an emergency, immediately after 1.2 mg.kg⁻¹ rocuronium, the sugammadex dose is 16 mg.kg⁻¹. [[K3 s. 204]]</li>
<li>The typical anticholinesterase effects are generally not seen with sugammadex. [[K3 s. 203]] Hypersensitivity and, very rarely, severe bradycardia may occur. [[K3 s. 204]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> On one side, ACh remaining at the junction because of carbamylation of AChE; on the other, the sugammadex ring enclosing rocuronium. [[K3 s. 199–200]] [[K3 s. 203]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Which interaction can cause the block to recur? What would you discuss with someone taking an oral contraceptive? [[K3 s. 204]]</div></div></section>
<section class="wrap blk ders-sec" id="a12d-ozet"><h2>Summary</h2><ul class="ozet">
<li>Edrophonium competes with ACh for the active site and increases ACh release. [[K3 s. 199–200]]</li>
<li>The carbamyl group delays recovery of enzyme activity. [[K3 s. 200]]</li>
<li>Organophosphorus compounds phosphorylate the esteratic site; recovery in practice depends on synthesis of new enzyme. [[K3 s. 202]]</li>
<li>Sugammadex binds rocuronium and vecuronium selectively. [[K3 s. 203]]</li>
<li>When choosing the sugammadex dose, use the response to stimulation for routine reversal and distinguish this from emergency reversal of rocuronium-induced block. [[K3 s. 203–204]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/12c">← 12c · Non-depolarising muscle relaxants</a><a href="#/dersler/farmakoloji/13a">Next: 13a · Adrenergic physiology and natural catecholamines →</a></nav></section>`
};
