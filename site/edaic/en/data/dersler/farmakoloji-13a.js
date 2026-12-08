VERI.sorular = VERI.sorular || {};
VERI.sorular['far13a-1'] = {
  no: 1, kok: 'Autonomic transmission and receptor signalling', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 206–210]]',
  onermeler: [
    { t: 'Parasympathetic ganglia lie in the lateral horn of the spinal cord.', d: false, n: 'These ganglia lie near or within the target organ. [[K3 s. 206]]' },
    { t: 'The postganglionic sympathetic fibre reaching the sweat gland releases acetylcholine.', d: true, n: 'Both preganglionic and postganglionic sympathetic fibres supplying sweat glands release acetylcholine. [[K3 s. 208–209]]' },
    { t: 'Adrenaline released from the adrenal medulla into the circulation acts as a hormone.', d: true, n: 'The preganglionic fibre directly stimulates the chromaffin cell and adrenaline is released into the blood. [[K3 s. 208]]' },
    { t: 'α₂ stimulation activates adenylate cyclase.', d: false, n: 'Via Gi, α₂ inhibits adenylate cyclase and lowers cAMP. [[K3 s. 210]]' },
    { t: 'D₁ stimulation causes vasodilatation in mesenteric vessels.', d: true, n: 'The peripheral D₁ vascular response is seen in the renal and mesenteric circulation. [[K3 s. 210]]' }
  ]
};
VERI.sorular['far13a-2'] = {
  no: 2, kok: 'Adrenaline and noradrenaline', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 210–212]]',
  onermeler: [
    { t: 'In a low-dose adrenaline infusion, β effects predominate.', d: true, n: 'At low doses, cardiac output and myocardial oxygen consumption rise. [[K3 s. 210–211]]' },
    { t: 'When adrenaline is given subcutaneously, it is absorbed faster than from muscle.', d: false, n: 'Intramuscular absorption is faster than subcutaneous absorption. [[K3 s. 211]]' },
    { t: 'Adrenaline lowers pulmonary vascular resistance.', d: false, n: 'The bronchi dilate while pulmonary vascular resistance rises. [[K3 s. 211]]' },
    { t: 'A noradrenaline infusion may cause reflex bradycardia.', d: true, n: 'With peripheral vasoconstriction, systolic and diastolic pressure rise while the pulse may slow. [[K3 s. 212]]' },
    { t: 'Endogenous noradrenaline is inactivated mainly by uptake 2.', d: false, n: 'The main mechanism is active transport back into the nerve terminal, that is uptake 1. [[K3 s. 212]]' }
  ]
};
VERI.sorular['far13a-3'] = {
  no: 3, kok: 'Organ effects and kinetics of dopamine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 213]]',
  onermeler: [
    { t: 'Dopamine crosses the blood–brain barrier.', d: false, n: 'The precursor that can cross the barrier is L-dopa. [[K3 s. 213]]' },
    { t: 'Dopamine reduces the carotid body response to hypoxaemia.', d: true, n: 'During a dopamine infusion, the sensitivity of the carotid body to low oxygen is reduced. [[K3 s. 213]]' },
    { t: 'Dopamine stimulates the release of endogenous noradrenaline.', d: true, n: 'This indirect effect contributes, along with direct receptor stimulation, to the circulatory effects of dopamine. [[K3 s. 213]]' },
    { t: 'Dopamine suppresses prolactin release from the pituitary.', d: true, n: 'The fall in prolactin secretion is one of the central effects of dopamine. [[K3 s. 213]]' },
    { t: 'The half-life of dopamine is about 3 minutes.', d: true, n: 'Despite a half-life of about 3 minutes, the clinical effect lasts 10 minutes. [[K3 s. 213]]' }
  ]
};

const A13A_NAV = [['otonom','Autonomic pathways'],['reseptor','Receptors'],['adrenalin','Adrenaline'],['noradrenalin','Noradrenaline'],['dopamin','Dopamine'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/13a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 13 · Lesson 13a',
  baslik: 'Adrenergic physiology and natural catecholamines',
  lede: 'When noradrenaline is released from a nerve terminal, it increases heart rate, whereas during a systemic infusion the pulse may slow. [[K3 s. 212]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A13A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a13a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a13a-otonom">
<h2>How does the autonomic nerve reach its target?</h2>
<p class="intro">The first fibre of both the sympathetic and parasympathetic pathways uses the same transmitter, but the position of the ganglion and the signal reaching the target differ. [[K3 s. 206–209]]</p>
<div class="viz"><div class="viz-head"><h3>Which transmitter is released at the ganglion and at the target?</h3></div><div data-viz="a13a_yollar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 206–209]]</p></div>
<p>The autonomic system regulates the internal environment involuntarily and is anatomically separate from the somatic system. [[K3 s. 206]] The efferent limb controls organs and smooth muscle; the afferent limb carries visceral sensation, sometimes with somatic nerves, and can take part in the reflex arc. [[K3 s. 206]]</p>
<p>The neocortex controls the hypothalamus, the central integrator. [[K3 s. 206]] Gut secretions are regulated locally, some reflexes are processed in the spinal cord, and vital baroreceptor responses in the medulla. [[K3 s. 206]]</p>
<div class="cols"><div class="card"><h3>Parasympathetic outflow</h3><ul>
<li>Cranial nerves III, VII, IX and X reach the eye, salivary glands, heart, bronchi, the gut as far as the splenic flexure, and the ureters. [[K3 s. 206]]</li>
<li>S2–S4 fibres go to the distal bowel, bladder and genital organs. [[K3 s. 206]]</li>
<li>In both outflows the ganglion lies within or near the organ, and the postganglionic transmitter is acetylcholine (ACh). [[K3 s. 206]]</li>
<li>Anticholinergics and anticholinesterases modulate this system. [[K3 s. 206]]</li></ul></div>
<div class="card"><h3>Sympathetic outflow</h3><ul>
<li>The fibre leaving the T1–L2 lateral horn reaches the anterior primary ramus and from there the sympathetic chain through the white ramus communicans. [[K3 s. 206]]</li>
<li>The synapse may be made at the same or an adjacent level, or the fibre may run forward in a splanchnic nerve and end in a prevertebral ganglion. [[K3 s. 206]]</li>
<li>The unmyelinated postganglionic fibre returning from the chain to the adjacent spinal nerve passes through the grey ramus communicans and stimulates adrenoceptors with noradrenaline. [[K3 s. 206–207]]</li></ul></div></div>
<p><b>Abbreviations in the anatomy diagram.</b> DRG is the dorsal root ganglion, APR the anterior primary rami, WRC and GRC the white and grey rami communicantes, PVG the prevertebral ganglion, and SC the sympathetic chain. [[K3 s. 207]]</p>
<div class="note plain"><b>Atlas note.</b> The book attributes the parasympathetic postganglionic ACh effect to a nicotinic receptor. The receptor on the target organ is muscarinic; the receptor in the autonomic ganglion is nicotinic.</div>
</section>
<section class="wrap blk ders-sec" id="a13a-reseptor">
<h2>From receptor to second messenger</h2><p class="intro">Directly acting sympathomimetics bind to an adrenoceptor or dopamine receptor; indirectly acting ones stimulate noradrenaline release. [[K3 s. 208]]</p>
<div class="viz"><div class="viz-head"><h3>Which receptor starts which signal?</h3></div><div data-viz="a13a_sinyal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 210]]</p></div>
<p>In sympathomimetics, an amine side chain is attached to C1 of the benzene ring. [[K3 s. 208]] Hydroxyl groups at C3 and C4 define the catechol (3,4-dihydroxybenzene) and hence the catecholamine structure. [[K3 s. 208]]</p>
<p>The book groups the natural catecholamines, synthetic agents and other inotropes separately. [[K3 s. 208]] In the natural group, the biosynthetic pathways of dopamine, noradrenaline and adrenaline are linked. [[K3 s. 208–209]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Receptor</th><th>Site and response to stimulation</th></tr></thead><tbody>
<tr><th>α₁</th><td>Vascular smooth muscle contracts. [[K3 s. 210]]</td></tr><tr><th>α₂</th><td>These receptors are widespread in the nervous system. Their stimulation produces sedation and analgesia and dampens sympathetic responses. [[K3 s. 210]]</td></tr>
<tr><th>β₁</th><td>In the heart, contractility and rate increase. [[K3 s. 210]]</td></tr>
<tr><th>β₂</th><td>Bronchial, vascular and uterine smooth muscle relaxes; the receptor is also present in the heart. [[K3 s. 210]]</td></tr>
<tr><th>β₃</th><td>Lipolysis increases in adipose tissue. [[K3 s. 210]]</td></tr>
<tr><th>D₁</th><td>Centrally regulates extrapyramidal activity; peripherally dilates renal and mesenteric vessels. [[K3 s. 210]]</td></tr>
<tr><th>D₂</th><td>Centrally suppresses pituitary hormone release; peripherally suppresses further noradrenaline release. [[K3 s. 210]]</td></tr></tbody></table></div>
<div class="note plain"><b>Atlas note.</b> In the book's translated table, platelet aggregation appears in the β₁ row. The adrenergic receptor that mediates platelet aggregation is α₂.</div>
</section>
<section class="wrap blk ders-sec" id="a13a-adrenalin">
<h2>Adrenaline</h2><p class="intro">The dose determines the circulatory effect of adrenaline: β effects predominate at low infusion rates and α₁ effects predominate at high doses. [[K3 s. 210–211]]</p>
<div class="viz"><div class="viz-head"><h3>Circulatory response as the dose changes</h3></div><div data-viz="a13a_adrenalin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 210–211]]</p></div>
<h3>Preparations and uses of the three natural catecholamines</h3>
<div class="tbl-wrap"><table class="tbl a13a-preparat"><thead><tr><th>Drug and content of the clear solution</th><th>Use</th></tr></thead><tbody>
<tr><td><b>Adrenaline</b><br>0.1–1 mg.mL⁻¹. [[K3 s. 208]]</td><td>Bolus in asystole or anaphylaxis; infusion (0.01–0.5 µg.kg⁻¹.min⁻¹) in a critically ill patient with circulatory failure. [[K3 s. 208]]</td></tr>
<tr><td><b>Noradrenaline</b><br>0.2–2 mg.mL⁻¹ acid tartrate, equivalent to 0.1–1 mg.mL⁻¹ base; the preservative is sodium metabisulphite. [[K3 s. 211]]</td><td>Intravenous infusion to increase systemic vascular resistance (0.05–0.5 µg.kg⁻¹.min⁻¹). [[K3 s. 211]]</td></tr>
<tr><td><b>Dopamine</b><br>5 mL of water contains 200 or 800 mg of dopamine and sodium metabisulphite. [[K3 s. 212]]</td><td>Used to improve haemodynamics and urine output. [[K3 s. 212]]</td></tr></tbody></table></div>
<h3>Other uses of adrenaline</h3><ul>
<li>In acute upper airway obstruction, nebulised adrenaline temporarily reduces swelling by vasoconstriction. [[K3 s. 208]]</li>
<li>The book describes a 1% ophthalmic solution for open-angle glaucoma and a metered-dose inhaler delivering 280 µg for anaphylaxis associated with insect stings or drugs. [[K3 s. 208]]</li>
<li>It is presented with local anaesthetic at a concentration of 1 in 80000–200000 and is often used before dissection for vasoconstriction. [[K3 s. 208]] [[K3 s. 211]]</li>
<li>To prevent arrhythmia with halothane, the book limits the dose to 100 µg in 10 min, and advises avoiding infiltration in areas supplied by end arteries to preserve perfusion. [[K3 s. 211]]</li>
<li>Extravasation may cause tissue necrosis. [[K3 s. 211]]</li></ul>
<div class="cols"><div class="card"><h3>Respiratory, neurological and renal effects</h3><ul>
<li>Bronchodilatation is potent, minute ventilation increases slightly, and secretions may become thick and sticky. [[K3 s. 211]]</li>
<li>Pulmonary vascular resistance increases. [[K3 s. 211]]</li>
<li>Minimum alveolar concentration (MAC) and the peripheral pain threshold rise. [[K3 s. 211]]</li>
<li>Renal blood flow falls moderately, and increased bladder sphincter tone may make voiding difficult. [[K3 s. 211]]</li></ul></div>
<div class="card"><h3>Metabolism and electrolytes</h3><ul>
<li>Basal metabolic rate increases; liver and muscle glycogenolysis, lipolysis and gluconeogenesis are stimulated, and plasma glucose rises. [[K3 s. 211]]</li>
<li>β₂ stimulation initially increases insulin secretion. A subsequent α effect often suppresses secretion, accentuating the rise in plasma glucose. [[K3 s. 211]]</li>
<li>Glucagon and lactate rise, and free fatty acids released by lipase increase hepatic oxidation and ketogenesis. [[K3 s. 211]] These effects limit its use, especially in diabetes. [[K3 s. 211]]</li>
<li>Direct stimulation of tubular transport and increased renin–aldosterone production increase Na⁺ reabsorption. [[K3 s. 211]]</li>
<li>K⁺ first rises transiently through release from the liver, then is taken into cells through β₂ stimulation. [[K3 s. 211]]</li></ul></div></div>
<h3>Absorption and breakdown</h3><p>Oral adrenaline is inactivated, and subcutaneous absorption is slower than intramuscular absorption. [[K3 s. 211]] Tracheal absorption is erratic; the book mentions this route when vascular access cannot be obtained in an emergency. [[K3 s. 211]]</p>
<p>In the liver, kidney and blood, mitochondrial monoamine oxidase (MAO) and catechol O-methyltransferase (COMT) rapidly metabolise adrenaline; the half-life is about 2 minutes. [[K3 s. 211]] Inactive 3-methoxy-4-hydroxymandelic acid (vanillylmandelic acid, VMA) and metadrenaline conjugated with glucuronic acid or sulphate are excreted in the urine. [[K3 s. 211]]</p>
</section>
<section class="wrap blk ders-sec" id="a13a-noradrenalin">
<h2>Noradrenaline</h2><p class="intro">Noradrenaline acts mainly on α₁ receptors and also stimulates β receptors. Its effects on heart rate and cardiac output differ between endogenous release and systemic infusion. [[K3 s. 212]]</p>
<div class="viz"><div class="viz-head"><h3>Release from the nerve terminal or infusion?</h3></div><div data-viz="a13a_noradrenalin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 212]]</p></div>
<div class="cols"><div class="card"><h3>During infusion</h3><ul>
<li>Myocardial oxygen consumption increases, and coronary flow rises through coronary vasodilatation. [[K3 s. 212]]</li>
<li>Venoconstriction increases venous return, and pulmonary vascular resistance may rise. [[K3 s. 212]]</li>
<li>Vasoconstriction reduces renal and hepatic blood flow. [[K3 s. 212]]</li>
<li>In the pregnant uterus, reduced blood flow may cause fetal bradycardia, and uterine contraction may cause fetal asphyxia. [[K3 s. 212]]</li></ul></div>
<div class="card"><h3>Excess effect and interaction</h3><ul>
<li>Excess causes hypertension, bradycardia, headache and severe peripheral vasoconstriction, and sometimes limb ischaemia and gangrene develop. [[K3 s. 212]]</li>
<li>Extravasation may cause tissue necrosis. [[K3 s. 212]]</li>
<li>Although it acts directly, its effect may be intensified and prolonged in patients taking MAO inhibitors, so caution is needed. [[K3 s. 212]]</li></ul></div></div>
<h3>Where does released noradrenaline go?</h3><ul>
<li><b>Uptake 1.</b> The main route of termination is active transport back into the nerve terminal. [[K3 s. 212]] Here noradrenaline is reused or broken down by MAO; COMT is absent in sympathetic nerves. [[K3 s. 212]]</li>
<li><b>Uptake 2.</b> In this less important route, noradrenaline diffuses away from the nerve into the circulation. [[K3 s. 212]] Inactive VMA formed through COMT and normetadrenaline conjugated with glucuronic acid or sulphate are excreted in the urine. [[K3 s. 212]]</li>
<li><b>Lung and half-life.</b> Unlike adrenaline and dopamine, noradrenaline undergoes pulmonary uptake of up to 25% during passage through the lungs; with rapid metabolism its half-life is about 2 minutes. [[K3 s. 212]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a13a-dopamin">
<h2>Dopamine</h2><p class="intro">Dopamine acts on α, β, D₁ and D₂ receptors, and the circulatory response varies with the infusion rate and from patient to patient. [[K3 s. 213]]</p>
<div class="viz"><div class="viz-head"><h3>Which effect predominates at each infusion rate?</h3></div><div data-viz="a13a_dopamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 213]]</p></div>
<p>Some brain cells and interneurones of autonomic ganglia release dopamine as a transmitter without converting it to noradrenaline. [[K3 s. 212]] As a drug, dopamine stimulates the release of endogenous noradrenaline in addition to its direct receptor effect. [[K3 s. 213]]</p>
<ul><li><b>Circulation.</b> As with other inotropes, adequate preload is needed to limit tachycardia. [[K3 s. 213]] Dopamine is less arrhythmogenic than adrenaline, and extravasation may cause tissue necrosis. [[K3 s. 213]]</li>
<li><b>Respiration.</b> The carotid body response to hypoxaemia is reduced, and pulmonary vascular resistance rises. [[K3 s. 213]]</li>
<li><b>Splanchnic circulation and diuresis.</b> Mesenteric vasodilatation via D₁ has been demonstrated. [[K3 s. 213]] The improvement in urine output may be due entirely to suppression of Na⁺ reabsorption in the proximal tubule and to improved cardiac output and blood pressure. [[K3 s. 213]]</li>
<li><b>Central effects.</b> Dopamine regulates extrapyramidal movement and suppresses prolactin secretion. [[K3 s. 213]] Its precursor L-dopa crosses the blood–brain barrier; dopamine does not. [[K3 s. 213]]</li>
<li><b>Gastrointestinal.</b> Stimulation of the chemoreceptor trigger zone causes nausea and vomiting, and gastric transit time is prolonged. [[K3 s. 213]]</li>
<li><b>Interaction.</b> The effects of this directly acting amine may be markedly intensified and prolonged in patients taking MAO inhibitors. [[K3 s. 213]]</li></ul>
<h3>Administration and kinetics</h3><p>It is given only intravenously, preferably through a central vein. [[K3 s. 213]] Onset is within 5 minutes, the effect lasts 10 minutes, and the half-life is about 3 minutes. [[K3 s. 213]] About 25% of the dose is converted to noradrenaline in sympathetic nerve terminals. [[K3 s. 213]]</p>
<p>In the liver, kidney and plasma, MAO and COMT form inactive 3,4-dihydroxyphenylacetic acid and homovanillic acid (HVA). [[K3 s. 213]] The metabolites are excreted in the urine as sulphate and glucuronide conjugates. [[K3 s. 213]]</p>
</section>
<section class="wrap blk ders-sec" id="a13a-p1"><h2>Part I · MTF</h2><p>Mark each statement as true or false.</p>
<div class="viz"><div data-viz="mtf" data-q="far13a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a13a-p2"><h2>Part II · SOE 2 (Pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>Compare the circulatory effects of the three natural catecholamines. How do receptor selectivity, mode of administration and infusion rate account for the differences?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>α₁ stimulation increases intracellular Ca²⁺ in smooth muscle and causes vasoconstriction. [[K3 s. 210]]</li>
<li>β₁ increases the rate and contractility of the heart, and β₂ relaxes vascular smooth muscle. [[K3 s. 210]]</li>
<li>With adrenaline, a low dose increases cardiac output and may lower diastolic pressure, while a high dose raises systemic resistance through α₁. [[K3 s. 210–211]]</li>
<li>During a noradrenaline infusion, reflex bradycardia may accompany the vasoconstriction and rise in pressure, whereas endogenous release causes tachycardia. [[K3 s. 212]]</li>
<li>At low dopamine infusion rates, β₁ effects predominate. At higher rates, α effects usually predominate. Dopamine also triggers endogenous noradrenaline release. [[K3 s. 213]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw arrows to the relevant circulatory response from low and high doses for adrenaline, from the nerve terminal and infusion for noradrenaline, and from two infusion rates for dopamine. [[K3 s. 210–213]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How are the uptake pathways of noradrenaline distinguished? [[K3 s. 212]] What are the possible explanations for increased diuresis with dopamine? [[K3 s. 213]]</div></div></section>
<section class="wrap blk ders-sec" id="a13a-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the autonomic ganglion, the myelinated preganglionic fibre releases ACh and the nicotinic receptor is stimulated. [[K3 s. 208]]</li>
<li>In α₁ signalling IP₃ and Ca²⁺ rise, in β signalling cAMP rises, and in α₂ and D₂ signalling cAMP falls. [[K3 s. 210]]</li>
<li>As the dose of adrenaline rises, the α₁ effect that increases vascular resistance comes to the fore. [[K3 s. 210–211]]</li>
<li>A noradrenaline infusion raises blood pressure while cardiac output may fall. [[K3 s. 212]]</li>
<li>With dopamine, β₁ effects predominate up to 10 µg.kg⁻¹.min⁻¹, and at higher rates α effects tend to predominate. [[K3 s. 213]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="13a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/12d">← 12d · Reversal agents</a><a href="#/dersler/farmakoloji/13b">Next: 13b · Synthetic sympathomimetics →</a></nav></section>`
};
