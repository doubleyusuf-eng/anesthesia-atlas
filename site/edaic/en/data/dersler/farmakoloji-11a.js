VERI.sorular = VERI.sorular || {};

VERI.sorular['far11a-1'] = {
  no: 1, kok: 'Regarding nerve conduction and local anaesthetic block:', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 170–172]]',
  onermeler: [
    {t:'Hypokalaemia makes the resting membrane potential less negative.', d:false, n:'In hypokalaemia, the ratio of intracellular to extracellular K⁺ rises and the cell interior becomes more negative. [[K3 s. 170]]'},
    {t:'Inactivation of Na⁺ channels normally prevents backward conduction.', d:true, n:'Na⁺ channels are inactivated in the region through which the action potential has just passed. [[K3 s. 170]]'},
    {t:'The form that crosses the phospholipid membrane is the protonated local anaesthetic.', d:false, n:'The uncharged form crosses the membrane and is protonated in the axoplasm. [[K3 s. 171]]'},
    {t:'In vitro, block deepens as the stimulation frequency increases.', d:true, n:'Because the drug has an affinity for open Na⁺ channels, the degree of block is proportional to the stimulation frequency. [[K3 s. 171]]'},
    {t:'At the same pH, a higher pKa speeds up onset.', d:false, n:'When the pKa rises, the uncharged fraction able to cross the membrane falls and onset slows. [[K3 s. 172]]'}
  ]
};
VERI.sorular['far11a-2'] = {
  no: 2, kok:'Regarding systemic effects and distribution:', kagit:'Paper A · Pharmacology', kaynak:'[[K3 s. 174–175]]',
  onermeler:[
    {t:'Bupivacaine dissociates from the cardiac Na⁺ channel more slowly than lidocaine.', d:true, n:'Dissociation is ten times slower with bupivacaine and myocardial depression persists. [[K3 s. 174]]'},
    {t:'Ropivacaine is prepared as a single S enantiomer.', d:true, n:'Ropivacaine is a single S enantiomer and carries a propyl group instead of the butyl group of bupivacaine. [[K3 s. 174]]'},
    {t:'The excitatory phase of CNS toxicity is explained by blockade of inhibitory interneurones.', d:true, n:'Inhibitory interneurones are affected first, and this block produces excitatory symptoms. [[K3 s. 174–175]]'},
    {t:'After subcutaneous injection the systemic concentration is higher than after intercostal injection.', d:false, n:'In the order given, the intercostal route corresponds to the highest level and the subcutaneous route to the lowest. [[K3 s. 175]]'},
    {t:'Fetal acidosis reduces accumulation of local anaesthetic in the fetus.', d:false, n:'With acidosis the ionised fraction rises and the drug accumulates in the fetus by ion trapping. [[K3 s. 175]]'}
  ]
};
VERI.sorular['far11a-3'] = {
  no:3, kok:'Regarding metabolism, toxicity and intravenous regional anaesthesia:', kagit:'Paper A · Pharmacology', kaynak:'[[K3 s. 175–177]]',
  onermeler:[
    {t:'The main site of hydrolysis of cocaine is the plasma.', d:false, n:'Cocaine is the exception among the esters and is hydrolysed in the liver. [[K3 s. 175]]'},
    {t:'Reduced hepatic blood flow can slow the metabolism of amides.', d:true, n:'Metabolism by hepatic amidases can be affected by reduced blood flow or by liver dysfunction. [[K3 s. 175]]'},
    {t:'Lipid emulsion binds the local anaesthetic and removes it from the target organ.', d:true, n:'The lipid sink formed by the emulsion binds drugs that are highly lipid-soluble. [[K3 s. 176]]'},
    {t:'Adverse effects of acute lipid infusion appear to be related to the total dose.', d:true, n:'The book reports a relationship with both the infusion rate and the total dose. [[K3 s. 177]]'},
    {t:'Prilocaine is used at a concentration of 0.5% in intravenous regional anaesthesia.', d:true, n:'A common choice for this technique is 0.5% prilocaine, and lidocaine can also be used. [[K3 s. 177]]'}
  ]
};

(function () {
  const nav = [
    ['lif','Nerve fibre'], ['blok','Preparation and block'], ['ph','Structure and pH'], ['organ','Heart and brain'],
    ['kinetik','Kinetics'], ['toksisite','Toxicity'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];
  function figure(id, title, foot) {
    return `<div class="viz"><div class="viz-head"><h3>${title}</h3></div><div data-viz="a11a_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${foot}</p></div>`;
  }
  // İkişerli sütunlar dar ekranda ajanları yan yana tutar.
  const drugs = [
    ['Amethocaine','8','slow','long','—','8.5','7','75','200','80'],
    ['Cocaine','—','medium','short','0.5','8.6','5','95','—','100'],
    ['Lidocaine','2','fast','medium','>5','7.9','25','70','150','100'],
    ['Prilocaine','2','fast','medium','>5','7.7','33','55','50','100'],
    ['Bupivacaine','8','medium','long','>1.5','8.1','15','95','1000','160'],
    ['Ropivacaine','8','medium','long','>4','8.1','15','94','300','120']
  ];
  const labels = ['Relative potency','Onset','Duration of action','Toxic plasma level (µg/mL)','pKa','Unionised at pH 7.4 (%)','Protein-bound (%)','Relative lipid solubility','Elimination half-life (min)'];
  SAYFALAR['dersler/farmakoloji/11a'] = {
    grup:'dersler', eyebrow:'Pharmacology · Part 2 · Chapter 11 · Lesson 11a',
    baslik:'Physiology, action and toxicity of local anaesthetics',
    lede:'The Na⁺ channel that carries the impulse in the nerve fibre is also the target of the local anaesthetic. [[K3 s. 170–171]] The drug\'s arrival at the heart and brain explains the transition from block to systemic toxicity. [[K3 s. 174–176]]',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="a11a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a11a-lif"><h2>How does the nerve fibre go from rest to excitation?</h2>
<p>At rest the membrane potential is determined mainly by K⁺, whereas a rapid change in Na⁺ permeability initiates the action potential. [[K3 s. 170]]</p>
${figure('lif','From threshold to repolarisation','The two panels share a time axis. Membrane potentials are plotted using the values in the book. Changes in conductance are shown schematically. [[K3 s. 170–171]]')}
<p>On the rising limb of the potential curve, Na⁺ conductance increases first. [[K3 s. 170–171]] The rise in K⁺ conductance appears later and accompanies the return of the potential to its resting value. [[K3 s. 170–171]] The book's figure uses a 0–5 ms window, and the action potential itself lasts 1–2 ms. [[K3 s. 170–171]]</p>
<ul><li><b>Structure of the fibre.</b> Some of the integral proteins in the phospholipid membrane surrounding the axoplasm are ion channels. [[K3 s. 170]]</li>
<li><b>Gradient.</b> The Na⁺/K⁺ ATPase maintains the K⁺ concentration inside at 30 times that outside, and the Na⁺ concentration outside at 10 times that inside. [[K3 s. 170]]</li>
<li><b>Rest.</b> Selective permeability allows K⁺ efflux while intracellular anionic proteins oppose it, and equilibrium is reached at −80 mV. [[K3 s. 170]] Hypokalaemia raises the inside/outside K⁺ ratio and makes the inside more negative. [[K3 s. 170]] Because Na⁺ permeability is very low at rest, the effect of the Na⁺ concentration is small. [[K3 s. 170]]</li>
<li><b>Conduction.</b> An unmyelinated fibre conducts slowly, whereas in a myelinated fibre the impulse travels from one node of Ranvier to the next at a conduction velocity of up to 120 m/s. [[K3 s. 170]] Inactivation of Na⁺ channels behind the advancing impulse normally prevents backward conduction. [[K3 s. 170]]</li></ul></section>

<section class="wrap blk ders-sec" id="a11a-blok"><h2>From the preparation to channel blockade</h2>
<p>The local anaesthetic crosses the membrane in its uncharged form and binds to the inner face of the channel in its ionised form. [[K3 s. 171–172]]</p>
${figure('blok','Follow the two forms of the drug','Schematic/qualitative. [[K3 s. 171–172]]')}
<p>The affinity for open Na⁺ channels explains why the degree of block in vitro is proportional to the stimulation frequency. [[K3 s. 171]] As an additional mechanism, the uncharged drug can dissolve in the membrane, expand the lipoprotein matrix of the channel and inactivate it. [[K3 s. 171]]</p>
<div class="cols"><div class="card"><h3>Solubility and preservatives</h3><p>The hydrochloride salt makes the drug water-soluble. [[K3 s. 171]] Preparations often contain sodium metabisulphite and a fungicide, and multidose vials also contain 1 mg/mL methyl parahydroxybenzoate. [[K3 s. 171]]</p></div>
<div class="card"><h3>Subarachnoid use</h3><p>Because of the risk of arachnoiditis from the preservatives, only additive-free single-dose ampoules are suitable. [[K3 s. 171]] The 80 mg/mL glucose in "heavy" bupivacaine is an exception. [[K3 s. 171]]</p></div>
<div class="card"><h3>Retention at the injection site</h3><p>Adrenaline or felypressin is added to some solutions to slow absorption and prolong the effect. [[K3 s. 171]] Felypressin is a synthetic vasopressin derivative with no antidiuretic effect. [[K3 s. 171]]</p></div>
<div class="card"><h3>Mucosal anaesthesia</h3><p>Lidocaine is available in concentrations of 0.5%–10%. The higher concentrations are used as sprays on mucous membranes. [[K3 s. 171]] A 1% solution contains 10 mg/mL. [[K3 s. 171]]</p></div></div></section>

<section class="wrap blk ders-sec" id="a11a-ph"><h2>Structure, pH and clinical effect</h2>
<p>Local anaesthetics are weak bases with pKa values above 7.4, and at normal pH most of the molecules are ionised. [[K3 s. 171–172]]</p>
${figure('ph','How much of the lidocaine can enter the nerve?','The curves are calculated with the pKa of lidocaine (7.9). The points show the selected pH. [[K3 s. 174]]')}
<p><b>Read the calculation.</b> In the equation pH = pKa + log₁₀([B]/[BH⁺]), B denotes the uncharged base and BH⁺ the protonated form. [[K3 s. 174]] Because the pKa of lidocaine is 7.9, at pH 7.4 the logarithm is −0.5 and [B]/[BH⁺] is about 0.3. [[K3 s. 174]] At pH 7.1 the ratio falls to 0.16. [[K3 s. 174]]</p>
<p>In infected tissue, acidity reduces the fraction that can enter the nerve, and local anaesthesia is usually ineffective. [[K3 s. 173]] The vascularity of the area may also be increased, so the drug is removed more quickly. [[K3 s. 173]]</p>
<ul><li><b>Chemical link.</b> The ester link (−CO.O−) between the aromatic lipophilic end and the hydrophilic end is found in procaine, amethocaine and cocaine. [[K3 s. 171–172]] The amide link (−NH.CO−) is found in lidocaine, prilocaine, bupivacaine, ropivacaine and cinchocaine. [[K3 s. 172]] In solution the esters are relatively unstable, whereas the shelf life of amides can reach two years. [[K3 s. 172]] The structural comparison also shows mepivacaine, and the asterisk marks the chiral centre. [[K3 s. 173]]</li>
<li><b>Potency.</b> The correlation with lipid solubility is strong in vitro and weaker in vivo, because vasodilatation and tissue distribution alter the amount reaching the nerve. [[K3 s. 172]]</li>
<li><b>Duration and onset.</b> Low protein binding is associated with a short duration of action and strong binding with a long one. [[K3 s. 172]] At the same pH, as the pKa rises, the ionised portion that cannot cross the membrane increases and onset slows, whereas a lower pKa speeds up onset. [[K3 s. 172]]</li>
<li><b>Vascular response.</b> Intrinsic vasodilatation affects potency and duration. [[K3 s. 172]] At low concentrations the book ranks vasodilatation as prilocaine &gt; lidocaine &gt; bupivacaine &gt; ropivacaine, and it reports vasoconstriction at high concentrations. [[K3 s. 172]] Cocaine causes only vasoconstriction and inhibits the neuronal reuptake of catecholamines (uptake 1) and monoamine oxidases. [[K3 s. 172]]</li>
<li><b>Clinical block.</b> In addition to the properties of the molecule, the total dose and concentration administered also markedly affect the result. [[K3 s. 172–173]]</li></ul></section>

<section class="wrap blk ders-sec" id="a11a-organ"><h2>Block in the heart and brain</h2>
<p>Na⁺ channel blockade slows the phase 0 upstroke in the heart, whereas in the brain excitation is seen initially because the inhibitory interneurones are affected first. [[K3 s. 174–175]]</p>
<ul><li>The first symptoms are perioral tingling, visual disturbance, tremor and dizziness. [[K3 s. 174–175]]</li><li>Excitation is followed by convulsions. [[K3 s. 175]]</li><li>With generalised depression, coma and apnoea may develop. [[K3 s. 175]]</li></ul>
${figure('sss','How does neuronal activity change when inhibition is lost?','Schematic/qualitative. [[K3 s. 174–175]]')}
<div class="cols"><div class="card"><h3>Lidocaine and bupivacaine</h3><p>Both reduce the maximum rate of rise of phase 0 and prolong the PR interval, QRS duration and the refractory period. [[K3 s. 174]] Lidocaine can be used in ventricular arrhythmias; bupivacaine is not used for this purpose. [[K3 s. 174]]</p></div>
<div class="card"><h3>Why is bupivacaine more toxic?</h3><p>Bupivacaine depresses the myocardium more than lidocaine does. It dissociates from the channel at one tenth the rate of lidocaine, so the depression persists. [[K3 s. 174]] Re-entrant arrhythmia and ventricular fibrillation may develop. [[K3 s. 174]] Tachycardia can increase the frequency-dependent block, and disruption of Ca²⁺ and K⁺ channel function may also contribute to life-threatening arrhythmias. [[K3 s. 174]]</p></div>
<div class="card"><h3>How does ropivacaine differ from bupivacaine?</h3><p>It carries a propyl group instead of butyl and is prepared as a single S enantiomer. [[K3 s. 174]] It dissociates from the cardiac Na⁺ channel faster than bupivacaine, depresses the myocardium less and is less toxic. [[K3 s. 174]] Its effect is slightly shorter and its potency slightly lower, so a slightly higher dose is needed for an equivalent block. [[K3 s. 174]]</p></div></div></section>

<section class="wrap blk ders-sec" id="a11a-kinetik"><h2>From the injection site to elimination</h2>
<p>Systemic absorption is determined jointly by the properties of the agent, the added vasoconstrictor and the injection site. [[K3 s. 175]]</p>
<ul><li>The systemic concentration follows the order, from high to low, of intercostal, caudal, epidural, brachial plexus and subcutaneous injection. [[K3 s. 175]]</li></ul>
${figure('emilim','Passage from the tissue depot into the circulation','Schematic/qualitative. The points show absorbed local anaesthetic. [[K3 s. 171]] [[K3 s. 175]]')}
<p>Accidental injection into a vein or artery can lead to CNS or cardiovascular toxicity with very high systemic levels. [[K3 s. 175]] In the book's example, even less than 10 mg of lidocaine given accidentally into the carotid or vertebral artery rapidly raises the CNS level, causing coma and possibly apnoea and arrest. [[K3 s. 175]]</p>
<ul><li><b>Plasma.</b> Esters as a group are poorly bound, and the order of binding of the amides is bupivacaine &gt; ropivacaine &gt; lidocaine &gt; prilocaine. [[K3 s. 175]] α₁-acid glycoprotein has a high affinity, whereas the more abundant albumin binds a greater total amount of drug. [[K3 s. 175]]</li>
<li><b>Free fraction.</b> When binding increases, the free portion falls. [[K3 s. 175]] As examples the book lists pregnancy, myocardial infarction, renal failure, the postoperative period and infancy. [[K3 s. 175]]</li></ul>
<aside class="note plain"><b>Atlas note.</b> The book says protein binding increases in pregnancy and infancy. In these two situations the levels of binding proteins may fall and the free fraction may rise.</aside>
<ul><li><b>Placenta.</b> Because bupivacaine is more highly protein-bound than lidocaine, less of it crosses the placenta. [[K3 s. 175]] Fetal acidosis increases the ionised fraction and leads to accumulation in the fetus by ion trapping. [[K3 s. 175]] Very little of the rapidly metabolised esters crosses the placenta. [[K3 s. 175]]</li>
<li><b>Esters.</b> Plasma cholinesterases and other esterases rapidly hydrolyse them to inactive products, so the elimination half-life is short. [[K3 s. 175]] Para-aminobenzoate, one of the main metabolites, is associated with hypersensitivity, especially in atopic patients. [[K3 s. 175]] The exception, cocaine, is hydrolysed in the liver and its water-soluble metabolites are excreted in the urine. [[K3 s. 175]]</li>
<li><b>Amides.</b> Because metabolism by amidases in the liver is slower than hydrolysis in plasma, accumulation is more likely during continuous infusion. [[K3 s. 175]] If hepatic blood flow falls or liver function is impaired, metabolism may slow. [[K3 s. 175]]</li></ul></section>

<section class="wrap blk ders-sec" id="a11a-toksisite"><h2>Systemic toxicity and lipid emulsion</h2>
<p>As the blood level rises, CNS toxicity develops first, followed by cardiovascular toxicity. [[K3 s. 176]]</p>
${figure('lipit','How does the lipid sink affect the drug in the target organ?','Schematic/qualitative. [[K3 s. 176]]')}
<p>Because the site of administration and the vasoconstrictor alter absorption, the administered dose alone does not determine toxicity. [[K3 s. 176]] The toxicity values below are plasma concentrations. [[K3 s. 176]]</p>
<h3>Compare the agents</h3><p>A dash indicates that the book's table gives no value. [[K3 s. 176]]</p>
<div class="a11a-profiles">${[0,2,4].map(index=>{
  const [left,right] = drugs.slice(index,index+2);
  return `<table><caption>${left[0]} and ${right[0]} [[K3 s. 176]]</caption><thead><tr><th scope="col">Property</th><th scope="col">${left[0]}</th><th scope="col">${right[0]}</th></tr></thead><tbody>${labels.map((label,i)=>`<tr><th scope="row">${label}</th><td>${left[i+1]}</td><td>${right[i+1]}</td></tr>`).join('')}</tbody></table>`;
}).join('')}</div>
<p>Read the table horizontally. Lidocaine and prilocaine have the same relative potency and onset class, but the unionised fraction at pH 7.4 is larger for prilocaine. [[K3 s. 176]] Although bupivacaine and ropivacaine fall in the same onset and duration classes, their lipid solubilities, elimination half-lives and toxic plasma levels differ. [[K3 s. 176]]</p>
<h3>Intravenous lipid therapy</h3>
<p>The book says that intravenous lipid emulsion has replaced supportive treatment in toxicity, and it gives Intralipid, which is also used in parenteral nutrition, as an example. [[K3 s. 176]]</p>
<aside class="note plain"><b>Atlas note.</b> The book presents lipid emulsion as a replacement for supportive treatment. Lipid is used together with respiratory and circulatory support.</aside>
<p>Lipids can provide an alternative energy substrate, offsetting the suppression of fatty acid metabolism by the local anaesthetic and preventing Na⁺ channel inhibition. [[K3 s. 176]]</p>
<h3>The dosing scheme in the book</h3>
<aside class="note plain"><b>Atlas note.</b> The book gives the 20% lipid bolus as 1.5 mg/kg. The correct unit is mL, and the bolus is 1.5 mL/kg.</aside>
<ul><li><b>Initial.</b> The text gives a bolus of "1.5 mg/kg" of 20% Intralipid over 1 minute (a unit error; see the correction above). [[K3 s. 176]]</li>
<li><b>Infusion.</b> The rate given in the book is 0.25 mL/kg/min. [[K3 s. 176]] In resistant cases the bolus can be repeated and the infusion rate can be doubled. [[K3 s. 176]]</li>
<li><b>Total.</b> The book gives an upper limit of 10 mL/kg for the first 30 minutes. [[K3 s. 176]]</li></ul>
<h3>Adverse effects of acute infusion</h3><p>The risk appears to be related to both the infusion rate and the total dose. [[K3 s. 177]]</p>
<ul><li>Acute kidney injury, cardiac arrest, ventilation-perfusion mismatch and acute lung injury. [[K3 s. 177]]</li>
<li>Venous thromboembolism, fat embolism and fat overload syndrome. [[K3 s. 177]]</li>
<li>Hypersensitivity, allergic reaction, pancreatitis and increased susceptibility to infection. [[K3 s. 177]]</li></ul>
<h3>Intravenous regional anaesthesia</h3><p>In this technique the use of bupivacaine was abandoned after deaths attributed to cardiac toxicity. [[K3 s. 177]] A common choice is 0.5% prilocaine, and lidocaine can also be used. [[K3 s. 177]]</p></section>

<section class="wrap blk ders-sec" id="a11a-p1"><h2>Part I · MTF</h2><p>Mark each statement as true or false independently.</p>
<div data-viz="mtf" data-q="far11a-1"></div><div data-viz="mtf" data-q="far11a-2"></div><div data-viz="mtf" data-q="far11a-3"></div></section>
<section class="wrap blk ders-sec" id="a11a-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>How does a local anaesthetic produce block in a nerve? Explain the weakening of its effect in infected tissue and the findings you would expect when the systemic level rises.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Voltage-sensitive Na⁺ channels, which open at about −50 mV, produce the upstroke of the action potential. [[K3 s. 170]]</li>
<li>The uncharged drug crosses the membrane, is protonated in the axoplasm and binds from the inside, keeping the channel in the inactive state. [[K3 s. 171]]</li>
<li>In infection, acidity reduces the uncharged fraction, and increased vascularity, if present, helps carry the drug away. [[K3 s. 173]]</li>
<li>The systemic level is affected by the properties of the agent, the injection site and the vasoconstrictor. [[K3 s. 175]]</li>
<li>Blockade of inhibitory interneurones initially causes excitation. Convulsions are followed by generalised depression, coma and apnoea. [[K3 s. 174–175]]</li>
<li>Cardiac depression and slowed conduction develop, and the slow dissociation of bupivacaine may favour re-entrant arrhythmia and fibrillation. [[K3 s. 174]]</li></ol>
<div class="note"><b>Draw.</b> Place the Na⁺ channel, the B that crosses the membrane and the BH⁺ that binds on the inside. [[K3 s. 171–172]] Beside it add the uncharged fraction of lidocaine at pH 7.4 and 7.1, then the sequence of CNS and cardiac findings. [[K3 s. 174–176]]</div>
<h3>Possible follow-up questions</h3><ul><li>How does ion trapping arise in fetal acidosis?</li><li>How do the cardiac effects of ropivacaine and bupivacaine differ?</li><li>What role does the lipid sink play in toxicity?</li></ul></section>
<section class="wrap blk ders-sec" id="a11a-ozet"><h2>Summary</h2><ul class="ozet">
<li>The resting potential depends on K⁺ equilibrium, and the rapid upstroke on the opening of voltage-sensitive Na⁺ channels. [[K3 s. 170]]</li>
<li>The uncharged drug crosses the membrane and the protonated form blocks the Na⁺ channel from the inside. [[K3 s. 171]]</li>
<li>The pKa predicts onset, protein binding predicts duration and lipid solubility predicts in vitro potency. [[K3 s. 172]]</li>
<li>The slow dissociation of bupivacaine from the cardiac Na⁺ channel prolongs depression. [[K3 s. 174]]</li>
<li>The injection site affects the systemic level, and protein binding affects placental transfer. [[K3 s. 175]]</li>
<li>CNS toxicity precedes cardiovascular toxicity, and lipid emulsion removes the drug from the target organ. [[K3 s. 176]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="11a"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/10d">← 10d · Individual NSAIDs and COX-2 inhibitors</a><a href="#/dersler/farmakoloji/11b">Next: 11b · Individual local anaesthetics →</a></nav></section>`
  };
})();
