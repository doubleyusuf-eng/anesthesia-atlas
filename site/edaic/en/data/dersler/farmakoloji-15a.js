VERI.sorular = VERI.sorular || {};
VERI.sorular['far15a-1'] = {
  no: 1, kagit: 'Paper A · Pharmacology', kok: 'Action potential and arrhythmia mechanisms', kaynak: '[[K3 s. 238–240]]',
  onermeler: [
    { t: 'In the SA node, slow L-type channels open at −40 mV.', d: true, n: 'At this threshold, Ca²⁺ entry produces the depolarisation. [[K3 s. 238]]' },
    { t: 'During the phase 2 plateau of a contractile cell, a stronger stimulus starts a new depolarisation.', d: false, n: 'The plateau lies within the absolute refractory period. [[K3 s. 238]]' },
    { t: 'In the AV nodal re-entry model, the refractory period of the slow pathway is longer than that of the fast pathway.', d: false, n: 'The slow pathway recovers earlier. [[K3 s. 240]]' },
    { t: 'In ischaemic myocardium, if an afterpotential reaches threshold, a tachyarrhythmia may start.', d: true, n: 'Ischaemia can produce oscillations in membrane potential that can reach threshold. [[K3 s. 239]]' },
    { t: 'In WPW, the bundle of Kent lies within the AV node.', d: false, n: 'The bundle of Kent is an accessory pathway separate from the AV node. [[K3 s. 240]]' },
  ],
};
VERI.sorular['far15a-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology', kok: 'Effects and toxicity of digoxin', kaynak: '[[K3 s. 241–243]]',
  onermeler: [
    { t: 'Digoxin shortens the refractory period of the AV node.', d: false, n: 'Direct and vagal effects lengthen the refractory period. [[K3 s. 241]]' },
    { t: 'Hypokalaemia increases the cardiac toxicity of digoxin.', d: true, n: 'Correcting hypokalaemia is part of the treatment of toxicity. [[K3 s. 243]]' },
    { t: 'In a person taking digoxin, characteristic ST depression alone indicates toxicity.', d: false, n: 'This ECG change is one of the effects of digoxin that can be seen without toxicity. [[K3 s. 242]]' },
    { t: 'Renal failure prolongs the elimination half-life of digoxin.', d: true, n: 'Digoxin is largely excreted unchanged by the kidney. [[K3 s. 242]]' },
    { t: 'Fab has a higher affinity for digoxin than the digoxin receptor does.', d: true, n: 'This difference in affinity removes digoxin from its site of action. [[K3 s. 243]]' },
  ],
};
VERI.sorular['far15a-3'] = {
  no: 3, kagit: 'Paper A · Pharmacology', kok: 'Distinguishing features of SVT drugs', kaynak: '[[K3 s. 243–246]]',
  onermeler: [
    { t: 'Adenosine converts atrial flutter to sinus rhythm.', d: false, n: 'The flutter circuit does not depend on the AV node, and adenosine slows the ventricular response. [[K3 s. 243]]' },
    { t: 'Dipyridamole can enhance the effect of adenosine by blocking its uptake.', d: true, n: 'Blocking uptake can potentiate the effect of adenosine. [[K3 s. 244]]' },
    { t: 'The oral bioavailability of verapamil is about 25% because of first-pass metabolism.', d: true, n: 'Although intestinal absorption is about 90%, first-pass loss is high. [[K3 s. 245]]' },
    { t: 'Esmolol is rapidly hydrolysed by erythrocyte esterases.', d: true, n: 'This metabolism limits the elimination half-life to 10 min. [[K3 s. 246]]' },
    { t: 'Quinidine enhances the effect of depolarising muscle relaxants.', d: true, n: 'The effect of both depolarising and non-depolarising relaxants is increased. [[K3 s. 246]]' },
  ],
};

const A15A_NAV = [
  ['potansiyel','Action potential'], ['devre','Arrhythmias'], ['sinif','Classification'], ['digoksin','Digoxin'],
  ['adenozin','Adenosine'], ['verapamil','Verapamil'], ['beta','β-blokerler'], ['kinidin','Quinidine'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];

SAYFALAR['dersler/farmakoloji/15a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 15 · Lesson 15a',
  baslik: 'Arrhythmias, classification and drugs for supraventricular tachyarrhythmias',
  lede: 'Slowing conduction in the atrioventricular (AV) node can terminate a tachycardia dependent on this node. [[K3 s. 243]] In atrial fibrillation, on the other hand, the same node is targeted to control the ventricular rate. [[K3 s. 242]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A15A_NAV.map(([id, ad],i) => `<button type="button" data-scroll="a15a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a15a-potansiyel">
<h2>Which cell determines the heart’s rhythm?</h2>
<p class="intro">The sinoatrial (SA) node in the right atrium has the highest rate of spontaneous depolarisation of any cardiac tissue and therefore sets the heart rate. [[K3 s. 238]]</p>
<div class="viz"><div class="viz-head"><h3>From the nodal potential to the five phases of the myocyte</h3></div><div data-viz="a15a_potansiyel"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative curves; no time scale is used. [[K3 s. 238–239]]</p></div>
<p>The distinct action potentials of pacemaker, conducting and contractile tissues allow the heart to function as a coordinated unit. [[K3 s. 238]] In the node the pacemaker potential climbs slowly to threshold, whereas the resting potential of the contractile cell is more stable at about −80 mV. [[K3 s. 238]]</p>
<div class="note plain"><b>Atlas note.</b> The book describes Cl⁻ efflux in phase 1. The main current of early repolarisation is the transient outward K⁺ current.</div>
</section>
<section class="wrap blk ders-sec" id="a15a-devre">
<h2>How does an impulse enter a loop?</h2>
<p class="intro">Of the two anatomically and physiologically distinct pathways of the AV node, the fast-conducting limb recovers late and the slow-conducting limb recovers early. [[K3 s. 240]]</p>
<div class="viz"><div class="viz-head"><h3>From a normal beat to a self-sustaining tachycardia</h3></div><div data-viz="a15a_devre"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. The arrows show the direction of conduction and the cross marks the refractory pathway. [[K3 s. 240]]</p></div>
<ul class="ozet">
<li><b>Re-entry.</b> The action potential is followed by a refractory period, and if a returning impulse finds recovered tissue, the circuit can behave like an ectopic focus. [[K3 s. 239–240]] In Wolff–Parkinson–White (WPW) syndrome, a similar circuit uses an accessory pathway (the bundle of Kent) that is separate from the AV node. [[K3 s. 240]]</li>
<li><b>Increased automaticity.</b> In ischaemia or hypokalaemia the resting potential of contractile tissue may become unstable and the tissue may reach threshold before the SA node. [[K3 s. 239]]</li>
<li><b>Afterpotentials.</b> In ischaemic myocardium, oscillations in membrane potential can reach threshold and trigger a tachyarrhythmia. [[K3 s. 239]]</li>
<li><b>Bradyarrhythmia.</b> The book describes failure of conduction from the SA node to the surrounding tissue. [[K3 s. 240]] Second- and third-degree block are clinically important; atropine, β stimulation or pacing may be required. [[K3 s. 240]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a15a-sinif">
<h2>Mechanism of action and clinical use</h2>
<p class="intro">The Vaughan–Williams classification separates drugs by mechanism of action, but it does not include digoxin and adenosine. [[K3 s. 240–241]]</p>
<table class="tbl"><thead><tr><th>Subclass</th><th>Na⁺ channel blockers</th></tr></thead><tbody>
<tr><th scope="row">Ia</th><td>Quinidine, procainamide, disopyramide. [[K3 s. 241]]</td></tr>
<tr><th scope="row">Ib</th><td>Lidocaine, mexiletine, phenytoin. [[K3 s. 241]]</td></tr>
<tr><th scope="row">Ic</th><td>Flecainide, propafenone. [[K3 s. 241]]</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>The refractory period when the Na⁺ channel is blocked</h3></div><div data-viz="a15a_sinif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 241]]</p></div>
<p>The subgroups of class I are separated by their effects on the refractory period. [[K3 s. 241]] Classes can overlap; for example, the book attributes class I, II and III activity to sotalol. [[K3 s. 240]]</p>
<div class="cols"><div class="card"><h3>Other classes</h3><ul>
<li><b>II · β-adrenoceptor blockade.</b> Propranolol, atenolol, esmolol. [[K3 s. 241]]</li>
<li><b>III · K⁺ channel blockade.</b> Amiodarone, bretylium, sotalol. [[K3 s. 241]]</li>
<li><b>IV · Ca²⁺ channel blockade.</b> Verapamil, diltiazem. [[K3 s. 241]]</li></ul></div>
<div class="card"><h3>Groups by use</h3><ul>
<li><b>Supraventricular tachyarrhythmia (SVT).</b> Digoxin, adenosine, verapamil, β-blockers, quinidine. [[K3 s. 240]]</li>
<li><b>Ventricular tachyarrhythmia (VT).</b> Lidocaine, mexiletine. [[K3 s. 240]]</li>
<li><b>SVT and VT.</b> Amiodarone, flecainide, procainamide, disopyramide, propafenone, sotalol. [[K3 s. 240]]</li>
<li><b>Digoxin toxicity.</b> Phenytoin. [[K3 s. 240]]</li></ul></div></div></section>
<section class="wrap blk ders-sec" id="a15a-digoksin">
<h2>Digoxin · force of contraction and ventricular response</h2>
<p class="intro">Digoxin increases the force of contraction and excitability of the myocardium while slowing AV conduction. [[K3 s. 241]]</p>
<div class="viz"><div class="viz-head"><h3>How does digoxin change the ionic balance of the myocyte?</h3></div><div data-viz="a15a_digoksin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 241]]</p></div>
<div class="note plain"><b>Atlas note.</b> The book says that the rise in Na⁺ increases exchange with extracellular Ca²⁺. When intracellular Na⁺ rises, Ca²⁺ extrusion through the Na⁺/Ca²⁺ exchanger decreases and Ca²⁺ accumulates in the cell.</div>
<p>Digoxin directly prolongs the refractory period and slows conduction in the AV node and bundle of His. Its indirect effect increases ACh release at cardiac muscarinic receptors, further slowing conduction and prolonging the refractory period. [[K3 s. 241]]</p>
<p>In atrial fibrillation (AF), the atrial rate is too high for a 1:1 ventricular response. [[K3 s. 242]] Slowing AV conduction lowers the ventricular rate, lengthens the time for coronary blood flow, and increases ventricular filling and cardiac output. [[K3 s. 242]]</p>
<div class="cols"><div class="card"><h3>Preparations and dose</h3><ul>
<li>A glycoside obtained from the leaf of Digitalis lanata (foxglove), it is supplied as 62.5–250 µg tablets, a 50 µg/mL elixir and a 100–250 µg/mL intravenous (IV) preparation. [[K3 s. 241]]</li>
<li>Intramuscular absorption is variable, and injection is associated with pain and tissue necrosis. [[K3 s. 241]]</li>
<li>Loading is 1.0–1.5 mg in divided doses over 24 h, maintenance is 125–500 µg daily, and the therapeutic range is 1–2 µg/L. [[K3 s. 241]]</li></ul></div>
<div class="card"><h3>Use</h3><ul><li>It is widely used in AF and flutter, and has very little effect in the normal heart. [[K3 s. 241]]</li>
<li>In heart failure the initial increase in output may not be sustained, and other drugs may give better results. [[K3 s. 241]]</li>
<li>Digoxin is avoided in ventricular extrasystoles or VT because the increased excitability may trigger ventricular fibrillation. [[K3 s. 241]]</li></ul></div></div>
<h3>When does an ECG change suggest toxicity?</h3>
<ul class="ozet"><li><b>Expected ECG.</b> PR prolongation, characteristic ST depression, T-wave flattening and QT shortening alone do not indicate toxicity. [[K3 s. 242]]</li>
<li><b>Cardiac side effects.</b> The therapeutic ratio is low and side effects are common. [[K3 s. 242]] Ventricular ectopic beats, bigeminy, any type of AV block including third degree, junctional rhythm, and atrial or ventricular tachycardia may develop. [[K3 s. 242]] Hypokalaemia, hypercalcaemia and pH changes can precipitate these. [[K3 s. 242]]</li>
<li><b>DC cardioversion.</b> At toxic levels a shock can trigger severe ventricular arrhythmia. [[K3 s. 242]] The book recommends stopping digoxin 24 h before elective cardioversion. [[K3 s. 242]]</li>
<li><b>Non-cardiac effects.</b> Anorexia, nausea, vomiting, diarrhoea and lethargy may occur. [[K3 s. 242]] Visual problems, including impaired red–green discrimination, and headache are common. [[K3 s. 242]] Gynaecomastia develops with long-term use. A rash occurs rarely and may be accompanied by eosinophilia. [[K3 s. 242]]</li></ul>
<h3>Which drugs change the digoxin level?</h3>
<ul class="ozet"><li><b>Increase it.</b> Amiodarone, captopril, erythromycin, carbenoxolone and verapamil. [[K3 s. 242]]</li>
<li><b>Decrease it.</b> Antacids, colestyramine, phenytoin and metoclopramide. [[K3 s. 242]]</li>
<li><b>Variable effect.</b> Nifedipine and diltiazem may leave the level unchanged or raise it slightly. [[K3 s. 242]]</li></ul>
<h3>Assessing and treating toxicity</h3>
<p>Plasma levels above 2.5 µg/L are associated with toxicity, and serious problems are uncommon below 10 µg/L. [[K3 s. 242]] The relationship between level and clinical severity is weak. [[K3 s. 242]] The book describes doses above 30 mg as invariably fatal unless digoxin-specific antibody fragments (Fab) are given. [[K3 s. 242]]</p>
<ul class="ozet"><li><b>Lavage.</b> It requires caution because by increasing vagal tone it may worsen bradycardia or cause arrest. [[K3 s. 243]]</li>
<li><b>Potassium.</b> Both hyperkalaemia, which can develop through pump inhibition, and hypokalaemia, which increases cardiac toxicity, are corrected. [[K3 s. 243]]</li>
<li><b>Rhythm.</b> In symptomatic bradycardia atropine or pacing is preferred, because a catecholamine infusion may trigger additional arrhythmias. [[K3 s. 243]] In ventricular arrhythmia lidocaine or phenytoin may be used. [[K3 s. 243]]</li>
<li><b>Specific Fab.</b> A level above 20 µg/L, a life-threatening arrhythmia or uncontrolled hyperkalaemia is an indication. [[K3 s. 243]] The IgG fragment binds digoxin more strongly than the digoxin receptor does, displacing digoxin from its site of action. [[K3 s. 243]] The inactive complex is excreted by the kidney, and hypersensitivity or anaphylaxis may develop on re-exposure. [[K3 s. 243]]</li></ul></section>
<section class="wrap blk ders-sec" id="a15a-adenozin">
<h2>Adenosine · short-acting nodal block</h2>
<p class="intro">The transient fall in ventricular rate with adenosine helps to distinguish the mechanism of the tachyarrhythmia. [[K3 s. 243]]</p>
<div class="viz"><div class="viz-head"><h3>Does the rate slow, or is the circuit broken?</h3></div><div data-viz="a15a_adenozin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic rhythm strips show the same time span. AF: atrial fibrillation. [[K3 s. 243]]</p></div>
<p>This natural purine nucleoside, found in all cells, consists of the base adenine and the pentose sugar D-ribose. [[K3 s. 243]] The book explains its action in the heart through A₁ receptors specific to the SA and AV nodes. [[K3 s. 243]] Opening of K⁺ channels hyperpolarises the membrane, Gᵢ proteins reduce cAMP, and a marked slowing of rate is seen in the AV node. [[K3 s. 243]]</p>
<ul class="ozet"><li><b>Administration.</b> The colourless 3 mg/mL solution is supplied in vials and stored at room temperature. [[K3 s. 243]] The IV bolus dose is increased stepwise from 3 to 12 mg and is preferably given through a central cannula. [[K3 s. 244]]</li>
<li><b>Rhythm.</b> Because of its short half-life the side effects are brief, but they can be very distressing for the patient. [[K3 s. 243]] By shortening the atrial refractory period it can initiate AF or flutter. [[K3 s. 243]] It is contraindicated in second- or third-degree AV block and in sick sinus syndrome. [[K3 s. 243]]</li>
<li><b>Non-cardiac effects.</b> Chest discomfort, dyspnoea and facial flushing may occur. [[K3 s. 244]] The risk of bronchospasm requires caution in asthma. [[K3 s. 244]]</li>
<li><b>Interactions.</b> Dipyridamole may enhance the effect by blocking cellular uptake, and methylxanthines, especially aminophylline, may antagonise the effect. [[K3 s. 244]]</li></ul></section>
<section class="wrap blk ders-sec" id="a15a-verapamil">
<h2>Verapamil · three sites where L-type channel blockade acts</h2>
<p class="intro">Verapamil is a competitive Ca²⁺ channel antagonist, and its effect is relatively prominent in cardiac tissue. [[K3 s. 244]]</p>
<div class="viz"><div class="viz-head"><h3>Calcium current through the L-type channel</h3></div><div data-viz="a15a_verapamil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 244]]</p></div>
<ul class="ozet"><li><b>Preparations.</b> Film-coated and modified-release tablets are available, as well as a 2.5 mg/mL IV solution. [[K3 s. 244]]</li>
<li><b>Use.</b> In SVT it can slow the rate or restore sinus rhythm, and it is also used in AF and flutter. [[K3 s. 244]] Other uses are angina prophylaxis and hypertension. [[K3 s. 244]]</li>
<li><b>Accessory pathway.</b> In SVT accompanying WPW, conduction through the accessory pathway may increase and trigger VT. [[K3 s. 244]] If left ventricular function is impaired, heart failure may develop. [[K3 s. 244]]</li>
<li><b>Concurrent use.</b> With digoxin, β-blockers or halothane, the slowing of AV conduction may result in severe bradycardia and AV block. [[K3 s. 244]] Verapamil can increase serum digoxin. [[K3 s. 244]] Grapefruit juice has been reported to raise verapamil levels, and its consumption is avoided during treatment. [[K3 s. 244]]</li></ul></section>
<section class="wrap blk ders-sec" id="a15a-beta">
<h2>β-blockers and esmolol · rate control</h2>
<p class="intro">By antagonising the action of catecholamines, β-blockers slow both impulse formation and AV conduction. [[K3 s. 245]]</p>
<div class="viz"><div class="viz-head"><h3>The interval between two beats under β-blockade</h3></div><div data-viz="a15a_beta"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 245]]</p></div>
<ul class="ozet"><li><b>Class effects.</b> The class I membrane-stabilising effect shown by some is probably of limited clinical importance. [[K3 s. 245]] Sotalol also blocks K⁺ channels and prolongs repolarisation (class III). [[K3 s. 245]]</li>
<li><b>Rhythm.</b> Antiarrhythmic use is limited to rate control in paroxysmal SVT, AF and sinus tachycardia due to raised catecholamines. [[K3 s. 245]] After acute myocardial infarction they can reduce arrhythmias and prevent new infarcts. [[K3 s. 245]]</li>
<li><b>Other uses.</b> Hypertension, angina, myocardial infarction, thyrotoxicosis, anxiety, migraine prophylaxis and topical treatment in glaucoma. [[K3 s. 245]]</li></ul>
<div class="cols"><div class="card"><h3>Clinical role and formulations of esmolol</h3>
<p>Esmolol, which is relatively cardioselective with a rapid onset and offset of action, is used in the short-term treatment of perioperative tachycardia and hypertension and in acute SVT. [[K3 s. 245]] It has no intrinsic sympathomimetic or membrane-stabilising activity. [[K3 s. 245]]</p>
<ul><li>The clear 2.5 g/10 mL preparation is diluted before infusion, and the dose is 50–200 µg.kg⁻¹.min⁻¹. [[K3 s. 245]]</li><li>The 100 mg/10 mL preparation is titrated in 10 mg boluses according to effect. [[K3 s. 245]]</li></ul></div>
<div class="card"><h3>Side effects of esmolol</h3><ul><li>At high doses β₂ blockade requires caution in asthma. [[K3 s. 245]]</li><li>Like other β-blockers it can precipitate heart failure, and its short duration of action limits the duration of these side effects. [[K3 s. 245]]</li><li>It irritates veins, and extravasation can lead to tissue necrosis. [[K3 s. 245]]</li></ul></div></div></section>
<section class="wrap blk ders-sec" id="a15a-kinidin">
<h2>Quinidine · refractory period and vagal tone</h2>
<p class="intro">Options with fewer side effects have reduced the use of quinidine, but it can still be used in SVT, including AF and flutter, and in ventricular ectopic beats. [[K3 s. 246]]</p>
<div class="viz"><div class="viz-head"><h3>Phase 0 and the refractory period with quinidine</h3></div><div data-viz="a15a_kinidin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 246]]</p></div>
<div class="note plain"><b>Atlas note.</b> The book says that quinidine does not change the action potential duration. K⁺ channel blockade by quinidine may prolong repolarisation and the action potential duration.</div>
<p>Quinidine also antagonises vagal tone. [[K3 s. 246]]</p>
<p>In AF or flutter, AV conduction is slowed with a β-blocker, a Ca²⁺ channel antagonist or digoxin before quinidine. [[K3 s. 246]] Otherwise AV conduction may increase and the ventricular rate may equal the atrial rate. [[K3 s. 246]]</p>
<ul class="ozet"><li><b>Heart and circulation.</b> Side effects are common and are unacceptable in up to 30% of patients. [[K3 s. 246]] Heart block, vagolytic sinus tachycardia and ventricular arrhythmias may occur. [[K3 s. 246]] On the ECG the PR and QT may lengthen and the QRS may widen. [[K3 s. 246]] Direct myocardial depression, worsened by α-blockade or hyperkalaemia, may cause hypotension. [[K3 s. 246]]</li>
<li><b>Cinchonism.</b> Central nervous system toxicity presents with tinnitus, blurred vision, hearing impairment, headache and confusion. [[K3 s. 246]]</li>
<li><b>Interactions.</b> Quinidine displaces digoxin from its binding sites and raises the serum level. [[K3 s. 246]] Phenytoin, which induces hepatic enzymes, lowers the quinidine level, whereas the inhibitor cimetidine raises it. [[K3 s. 246]] The effect of depolarising and non-depolarising muscle relaxants is increased. [[K3 s. 246]]</li></ul>
<h3>Compare the kinetics of the drugs</h3>
<div class="tbl-wrap"><table class="tbl a15a-kinetik"><thead><tr><th>Drug</th><th>Absorption and distribution</th><th>Elimination</th></tr></thead><tbody>
<tr><th scope="row">Digoxin</th><td>Absorption from the gut depends on the formulation, oral bioavailability is &gt;70%, protein binding ≈25%, and volume of distribution is 5–10 L/kg. [[K3 s. 242]] The volume increases markedly in thyrotoxicosis and decreases in hypothyroidism. [[K3 s. 242]]</td><td>Hepatic metabolism is minimal; most is excreted unchanged by glomerular filtration and active tubular secretion. [[K3 s. 242]] The half-life is ≈35 h and is markedly prolonged in renal failure. [[K3 s. 242]]</td></tr>
<tr><th scope="row">Adenosine</th><td>After an IV bolus it is taken up by erythrocytes. [[K3 s. 244]]</td><td>It is rapidly deaminated in plasma, with a half-life of less than 10 s. [[K3 s. 244]]</td></tr>
<tr><th scope="row">Verapamil</th><td>Oral absorption is ≈90%, bioavailability is ≈25% because of marked first-pass metabolism, protein binding is ≈90%, and volume of distribution is 3–5 L/kg. [[K3 s. 245]]</td><td>At least 12 inactive metabolites formed in the liver are excreted in the urine. [[K3 s. 245]] The half-life is 3–7 h and is prolonged at high doses by saturation of hepatic enzymes. [[K3 s. 245]]</td></tr>
<tr><th scope="row">Esmolol</th><td>It is used only IV, is 60% protein bound, and its volume of distribution is 3.5 L/kg. [[K3 s. 246]]</td><td>Erythrocyte esterases form an inactive acid metabolite with a long half-life and methyl alcohol, and the half-life of esmolol is 10 min. [[K3 s. 246]] Because these esterases differ from plasma cholinesterase, the effect of suxamethonium is not prolonged. [[K3 s. 246]]</td></tr>
<tr><th scope="row">Quinidine</th><td>It is well absorbed from the gut, with oral bioavailability ≈75% and protein binding ≈90%. [[K3 s. 246]]</td><td>Its hepatic metabolites are active and are excreted mainly in the urine; the elimination half-life is 5–9 h. [[K3 s. 246]]</td></tr>
</tbody></table></div></section>
<section class="wrap blk ders-sec" id="a15a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far15a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far15a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far15a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a15a-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>What do you expect to see after giving adenosine in re-entrant tachycardia involving the AV node and in atrial flutter? Explain the difference in terms of the circuit, the receptor and the kinetics of the drug.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>When an early atrial impulse finds the fast pathway refractory, it travels down the slow pathway. [[K3 s. 240]]</li>
<li>Returning up the recovered fast pathway, it can re-enter the slow pathway, whose refractory period is short. [[K3 s. 240]]</li>
<li>In the nodes, A₁ activation opens K⁺ channels, hyperpolarisation develops and cAMP falls via Gᵢ. [[K3 s. 243]]</li>
<li>When the circuit involving the AV node is interrupted, sinus rhythm may return. [[K3 s. 243]]</li>
<li>The flutter circuit persists because it does not depend on the AV node, but the slower ventricular response makes flutter easier to recognise on the ECG. [[K3 s. 243]]</li>
<li>The effect of the IV bolus is brief; because of plasma deamination and uptake by erythrocytes the half-life is under 10 s. [[K3 s. 244]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Mark the two nodal pathways and the descent and return of the early impulse. [[K3 s. 240]] Beside it, place the atrial rhythm that persists in flutter and the ventricular response slowed by adenosine. [[K3 s. 243]]</div><div class="note plain"><b>Possible follow-up questions.</b> How would dipyridamole or aminophylline alter the response? [[K3 s. 244]] What risk does verapamil carry in WPW? [[K3 s. 244]]</div></div></section>
<section class="wrap blk ders-sec" id="a15a-ozet"><h2>Summary</h2><ul class="ozet">
<li>If an early impulse finds the fast pathway refractory and the slow pathway open, re-entry can begin. [[K3 s. 240]]</li>
<li>Among the class I subgroups the refractory period lengthens (Ia), shortens (Ib) or stays the same (Ic), respectively. [[K3 s. 241]]</li>
<li>In AF, digoxin lowers the ventricular rate, allowing more time for ventricular filling. [[K3 s. 242]]</li>
<li>Adenosine can terminate a tachycardia dependent on the AV node, whereas in flutter it slows the ventricular response. [[K3 s. 243]]</li>
<li>Verapamil targets the L-type channels, and β-blockers target the action of catecholamines. [[K3 s. 244–245]]</li>
<li>In AF and flutter, if AV conduction is not slowed beforehand, quinidine may allow the ventricular rate to reach the atrial rate. [[K3 s. 246]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="15a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/14b">← 14b · β-adrenoceptor antagonists</a><a href="#/dersler/farmakoloji/15b">Next: 15b · Ventricular and mixed-action antiarrhythmics →</a></nav></section>`,
};
