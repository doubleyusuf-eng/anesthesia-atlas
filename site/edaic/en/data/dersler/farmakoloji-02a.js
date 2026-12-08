VERI.sorular = VERI.sorular || {};
VERI.sorular['far02a-1'] = {
  no: 1, kok: 'Oral absorption and bioavailability', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 9–11]]',
  onermeler: [
    { t: 'Most of an aspirin dose is absorbed from the stomach.', d: false, n: 'Despite the rapid onset in the stomach, most absorption takes place in the small intestine because of the surface area provided by the villi. [[K3 s. 9–10]]' },
    { t: 'Propranolol is less ionised in the duodenum than in the stomach.', d: true, n: 'This weak base is ionised in the stomach, whereas in the duodenum its uncharged fraction increases and it can be absorbed. [[K3 s. 9]]' },
    { t: 'For equal bolus doses, oral bioavailability is calculated by dividing the intravenous AUC by the oral AUC.', d: false, n: 'The denominator is the area under the intravenous concentration–time curve and the numerator is the area under the oral curve. [[K3 s. 10–11]]' },
    { t: 'Absorption of tetracycline taken with milk is reduced.', d: true, n: 'Calcium in milk reduces the absorption of tetracycline. [[K3 s. 10]]' },
    { t: 'Phenobarbital increases the oral bioavailability of warfarin.', d: false, n: 'Phenobarbital induces hepatic enzymes and reduces the bioavailability of warfarin. [[K3 s. 10]]' }
  ]
};
VERI.sorular['far02a-2'] = {
  no: 2, kok: 'Hepatic extraction and tissue perfusion', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 11–13]]',
  onermeler: [
    { t: 'The Michaelis constant is the substrate concentration at which the reaction rate reaches half of the maximum rate.', d: true, n: 'At this concentration the enzyme works at 50% of its maximum rate. [[K3 s. 11]]' },
    { t: 'The amount of lidocaine metabolised by the liver is determined largely by hepatic blood flow.', d: true, n: 'Rapid cellular uptake and metabolism maintain the gradient, and bound drug equilibrates rapidly with free drug. [[K3 s. 12]]' },
    { t: 'In phenytoin metabolism, hepatic extraction increases when the enzyme becomes saturated.', d: false, n: 'When the intracellular level remains high, the concentration difference becomes smaller and extraction decreases. [[K3 s. 12]]' },
    { t: 'Shock can markedly reduce subcutaneous drug absorption.', d: true, n: 'Absorption from subcutaneous tissue depends on local and regional blood flow. [[K3 s. 13]]' },
    { t: 'Intramuscular phenytoin is a suitable option if muscle perfusion is adequate.', d: false, n: 'Phenytoin is an example of a drug that cannot be given intramuscularly. [[K3 s. 13]]' }
  ]
};
VERI.sorular['far02a-3'] = {
  no: 3, kok: 'Inhalational and neuraxial administration', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 14–15]]',
  onermeler: [
    { t: 'Inhaled nitric oxide does not enter the pulmonary circulation.', d: false, n: 'It enters the pulmonary circulation and has a short half-life because it binds to haemoglobin. [[K3 s. 14]]' },
    { t: 'High-dose inhaled salbutamol can cause hypokalaemia.', d: true, n: 'Systemic effects of high-dose inhaled β₂-agonists include hypokalaemia and tachycardia. [[K3 s. 14]]' },
    { t: 'Adding bicarbonate to an epidural local anaesthetic speeds the onset of the block.', d: true, n: 'The pH of the solution rises and the uncharged fraction that can cross the membrane increases. [[K3 s. 14–15]]' },
    { t: 'The duration of action of epidural bupivacaine is longer than that of lidocaine.', d: true, n: 'Tissue binding determines the duration of the block, and bupivacaine acts for longer. [[K3 s. 15]]' },
    { t: 'With hyperbaric bupivacaine, the spread of a subarachnoid block can be limited by the patient’s position.', d: true, n: 'When a hyperbaric solution is used, appropriate positioning can limit the extent of spread of the block. [[K3 s. 15]]' }
  ]
};

const A02A_NAV = [
  ['oral', 'Choice of route and oral absorption'], ['ilk', 'Bioavailability'], ['er', 'Extraction'],
  ['mukoza', 'Mucosal routes'], ['kan', 'Muscle and subcutaneous tissue'], ['deri', 'Skin'],
  ['akciger', 'Inhalation'], ['blok', 'Neuraxial routes'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];
SAYFALAR['dersler/farmakoloji/02a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 2 · Lesson 02a', baslik: 'Absorption and routes of administration',
  lede: 'The route by which we give a drug is determined by the target tissue and the available preparation. [[K3 s. 9]] Both drug and patient factors influence the rate and extent of absorption by the chosen route. [[K3 s. 9]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A02A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a02a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a02a-oral">
<h2>Choice of route and oral absorption</h2>
<p class="intro">A rapid onset of absorption in the stomach does not mean that most of the dose is absorbed there. [[K3 s. 9–10]]</p>
<div class="viz"><div class="viz-head"><h3>Which drug crosses the mucosa?</h3></div><div data-viz="a02a_oral"></div><p class="viz-cap" aria-live="polite">Select a drug and watch how the site of absorption changes when ionisation changes. Aspirin begins to be absorbed rapidly in the stomach. [[K3 s. 9–10]]</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 9–10]]</p></div>
<p>In anaesthesia the inhalational, IV, oral, IM, rectal, epidural and intrathecal routes are used often, and the transdermal, subcutaneous and sublingual routes are also options. [[K3 s. 9]]</p>
<p>An oral drug must cross the mucosa to reach the circulation. [[K3 s. 9]] Unless it has a specific carrier, the part that crosses the lipid membrane easily is the uncharged fraction. [[K3 s. 9]] The site of absorption is determined by the properties of the drug together with the pH, which varies along the gastrointestinal tract. [[K3 s. 9]]</p>
<ul class="ozet">
<li><b>Acids.</b> In the acidic stomach aspirin is uncharged and is absorbed faster than bases. [[K3 s. 9]] The effect starts early, and absorption continues even in gastrointestinal stasis. [[K3 s. 10]] Because the villi provide a large surface area, even acidic drugs are absorbed mainly from the small intestine. [[K3 s. 10]]</li>
<li><b>Weak base and permanent charge.</b> Propranolol is ionised in the stomach and is absorbed in the duodenum, where it remains relatively uncharged. [[K3 s. 9]] The salts of vecuronium and glycopyrronium, on the other hand, keep their charge and are not absorbed from the gastrointestinal tract. [[K3 s. 9]]</li>
<li><b>The target may be local.</b> Oral vancomycin in pseudomembranous colitis and antacids in the stomach act without entering the circulation. [[K3 s. 9]] Systemic absorption can cause side effects in this situation. [[K3 s. 9]]</li>
<li><b>If the target is the circulation.</b> The intravenous (IV) route is direct and more reliable. [[K3 s. 9]] Because there is no absorption step, the plasma level is independent of gastrointestinal absorption and of skin or muscle perfusion. [[K3 s. 9]]</li>
<li><b>Drawbacks of the IV route.</b> The preparation is generally more expensive than its oral equivalent. [[K3 s. 9]] The high initial level of some drugs can cause side effects, and central venous access carries its own risks. [[K3 s. 9]] Most intensive care drugs are nevertheless given by IV infusion. [[K3 s. 9]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a02a-ilk">
<h2>How much of an oral dose reaches the circulation?</h2>
<p class="intro">Bioavailability expresses the fraction of the dose reaching the systemic circulation, by comparison with the same IV dose. [[K3 s. 10]]</p>
<div class="viz"><div class="viz-head"><h3>From the oral dose to the systemic circulation</h3></div><div data-viz="a02a_ilk"></div><p class="viz-cap" aria-live="polite">First see how much of the dose is absorbed, then how much remains after passage through the gut wall and liver. [[K3 s. 10]]</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 10–11]]</p></div>
<p>A drug absorbed from the gut goes to the liver by the portal vein; the buccal and rectal mucosa are exceptions to this route. [[K3 s. 10]] First-pass loss can begin even before the drug reaches the liver: for example, GTN is metabolised in the gut wall. [[K3 s. 10]]</p>
<p><b>F<sub>B</sub> = F<sub>A</sub> × F<sub>G</sub> × F<sub>H</sub>.</b> [[K3 s. 10]] For high oral bioavailability, a drug must remain stable in the gastrointestinal tract, be well absorbed and undergo little first-pass metabolism. [[K3 s. 10]]</p>
<div class="viz"><div class="viz-head"><h3>Which area is measured for bioavailability?</h3></div><div data-viz="a02a_alan"></div><p class="viz-cap" aria-live="polite">Examine the numerator and the denominator separately with the oral and IV options. Each is the area under the concentration–time curve measured after the same bolus dose. [[K3 s. 10–11]]</p><p class="viz-foot">Schematic/qualitative. The curves contain no measured data. [[K3 s. 10–11]]</p></div>
<p>Compare the areas under the concentration–time curves (AUC) after equal oral and IV boluses: <b>F<sub>B</sub> = AUC<sub>oral</sub> / AUC<sub>IV</sub></b>. [[K3 s. 10–11]] Bioavailability is generally lowest by the oral route, so an oral dose close to the IV dose may not produce an adequate plasma level. [[K3 s. 10]]</p>
<ul class="ozet">
<li><b>Preparation.</b> Liquids and small particles disperse rapidly. [[K3 s. 10]] Large particles or binders that prevent dissolution in the stomach (for example, enteric coating) can delay absorption. [[K3 s. 10]]</li>
<li><b>Food and drugs.</b> Substances taken together can bind or inactivate a drug. [[K3 s. 10]] Ca²⁺ in milk reduces tetracycline absorption. [[K3 s. 10]]</li>
<li><b>Patient.</b> Congenital or acquired malabsorption alters absorption; examples are coeliac disease and tropical sprue. [[K3 s. 10]] Gastric stasis due to trauma or drugs prolongs the transit time through the gut. [[K3 s. 10]]</li>
<li><b>Enzyme activity.</b> Phenobarbital induces hepatic enzymes, increases first-pass metabolism and so reduces the bioavailability of warfarin. [[K3 s. 10]] Inhibition can act in the opposite direction: cimetidine can increase the bioavailability of propranolol. [[K3 s. 10–11]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a02a-er">
<h2>How much drug does the liver remove from the blood?</h2>
<p class="intro">The extraction ratio (ER) is the fraction of drug removed from the blood by the liver. [[K3 s. 11]]</p>
<div class="viz"><div class="viz-head"><h3>Which step limits extraction?</h3></div><div data-viz="a02a_er"></div><p class="viz-cap" aria-live="polite">Cellular uptake and metabolism are rapid for propofol and lidocaine. [[K3 s. 12]] Select the other groups and compare the limiting step.</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 11–12]]</p></div>
<p>Consider three determinants together: hepatic blood flow, uptake into the hepatocyte and the enzyme capacity of the cell. [[K3 s. 11]] The Michaelis constant (Kₘ) is the substrate concentration at which the enzyme reaches 50% of its maximum rate. [[K3 s. 11]] In the book’s classification, Kₘ is far above clinical concentrations for high-capacity enzymes and close to these concentrations for low-capacity ones. [[K3 s. 11]]</p>
<div class="note plain"><b>Atlas note.</b> The book associates high metabolic capacity with a high Kₘ. The maximum metabolic rate of an enzyme is shown by Vₘₐₓ; Kₘ alone does not determine capacity.</div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Drug group</th><th>Mechanism explaining extraction</th></tr></thead><tbody>
<tr><th>Rapid uptake, high capacity<br>Propofol, lidocaine</th><td>Free drug is taken up rapidly while bound drug dissociates and maintains equilibrium. [[K3 s. 12]] Rapid metabolism sustains the plasma–cell gradient. [[K3 s. 12]] The total amount metabolised is independent of binding and depends largely on blood flow. [[K3 s. 12]]</td></tr>
<tr><th>Low capacity, high binding (&gt;90%)<br>Phenytoin, diazepam</th><td>Extraction is limited by metabolic capacity. [[K3 s. 12]] Competition for binding markedly increases the free concentration; when uptake and metabolism initially speed up, the free plasma level does not change significantly. [[K3 s. 12]] At saturation the intracellular level remains high, the gradient becomes smaller, and uptake and ER fall. [[K3 s. 12]]</td></tr>
<tr><th>Low capacity, low binding</th><td>The total amount metabolised is not affected by changes in blood flow or protein binding. [[K3 s. 12]]</td></tr>
</tbody></table></div>
<p>In the high-binding, low-capacity group, a change in binding is more important than a change in blood flow. [[K3 s. 12]] In drugs with a narrow therapeutic index, saturation can cause marked toxicity, so plasma levels should be monitored regularly, especially when concurrent treatment changes. [[K3 s. 12]]</p>
</section>
<section class="wrap blk ders-sec" id="a02a-mukoza">
<h2>Sublingual, nasal, buccal and rectal routes</h2>
<p class="intro">Bypassing the portal circulation can increase bioavailability, but absorption through the mucosa does not occur at the same rate at every site. [[K3 s. 10–12]]</p>
<div class="viz"><div class="viz-head"><h3>How does the mucosal route affect drug action?</h3></div><div data-viz="a02a_mukoza"></div><p class="viz-cap" aria-live="polite">With sublingual, nasal and buccal administration the effect starts rapidly and the portal circulation is bypassed. [[K3 s. 12]] Select rectal administration and examine the importance of surface area.</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 12]]</p></div>
<ul class="ozet">
<li><b>Rapid effect.</b> The book gives glyceryl trinitrate (GTN) spray in angina and sublingual nifedipine for relatively rapid control of high blood pressure as examples. [[K3 s. 12]]</li>
<li><b>If the oral route cannot be used.</b> The rectal route can be considered: in inflammatory bowel disease steroids can be given for a local effect, and diclofenac suppositories for a systemic analgesic effect. [[K3 s. 12]] There is little evidence that the rectal route is more effective than the oral route. [[K3 s. 12]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book gives sublingual nifedipine as an example for rapid blood pressure control. Because it can lower blood pressure unpredictably, sublingual use of short-acting nifedipine for this purpose is not recommended.</div>
</section>
<section class="wrap blk ders-sec" id="a02a-kan">
<h2>Perfusion in muscle and subcutaneous tissue</h2>
<p class="intro">When the effect is delayed after an injection, consider whether the drug is still in the tissue. [[K3 s. 12–13]]</p>
<div class="viz"><div class="viz-head"><h3>When blood flow returns</h3></div><div data-viz="a02a_kan"></div><p class="viz-cap" aria-live="polite">If perfusion is inadequate, drug remaining in the muscle may not act in time. [[K3 s. 12–13]] Watch the return of flow.</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 12–13]]</p></div>
<div class="cols"><div class="card"><h3>Intramuscular (IM)</h3><ul>
<li>It overcomes the absorption problems of the oral route, and bioavailability approaches 1. [[K3 s. 12]] Onset is usually faster than after oral administration. For some drugs it is almost as rapid as after IV administration. [[K3 s. 12]]</li>
<li>Because absorption depends on local perfusion, a well-perfused site such as the deltoid, quadriceps or gluteus is preferred. [[K3 s. 12–13]] If perfusion is doubtful, the IV route is preferred. [[K3 s. 13]]</li>
<li>Phenytoin cannot be given IM, and cyclizine injection can be painful. [[K3 s. 13]] There is a risk of local abscess, haematoma and inadvertent intravascular injection. [[K3 s. 13]] IM injection should be avoided in coagulation disorders. [[K3 s. 13]]</li>
</ul></div><div class="card"><h3>Subcutaneous</h3><ul>
<li>Some drugs are well absorbed, and this route is preferred for low-dose heparin. [[K3 s. 13]]</li>
<li>If adherence to treatment is difficult, a depot preparation can be useful; antipsychotics and some contraceptives have been used in this way. [[K3 s. 13]]</li>
<li>The absorption of insulin prepared with zinc or protamine can be spread over several hours. [[K3 s. 13]]</li>
<li>When local and regional blood flow falls, especially in shock, absorption can decrease markedly. [[K3 s. 13]]</li>
</ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a02a-deri">
<h2>Local effects in the skin and systemic absorption through it</h2>
<p class="intro">A local effect can be targeted in the skin, and systemic bioavailability can also be increased by bypassing first pass. [[K3 s. 13]]</p>
<div class="viz"><div class="viz-head"><h3>Where does a drug applied to the skin act?</h3></div><div data-viz="a02a_deri"></div><p class="viz-cap" aria-live="polite">Steroids can be used for a local effect in the skin, and fentanyl and nitrates can be given transdermally for a systemic effect. [[K3 s. 13]] Change the target.</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 13–14]]</p></div>
<p>High lipid solubility and good regional perfusion facilitate transdermal absorption, so the thorax and abdomen are preferred to the extremities. [[K3 s. 13]] Patches provide a smoother kinetic profile through slow and constant release. [[K3 s. 13]] Because little drug is released at a time, potent drugs are more suitable for a systemic effect. [[K3 s. 13]]</p>
<p>Compare the two most commonly used topical preparations for skin anaesthesia before venepuncture, skin grafting and minor surgical procedures. [[K3 s. 13]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Preparation</th><th>Effect at the site of application</th></tr></thead><tbody>
<tr><th>EMLA</th><td>It is a eutectic mixture of lidocaine and prilocaine; the book explains the gel phase by the two agents lowering each other’s boiling point. [[K3 s. 13]] Vasoconstriction is seen in the skin. [[K3 s. 13]]</td></tr>
<tr><th>Amethocaine</th><td>It is an ester-linked local anaesthetic and can cause vasodilatation through mild local histamine release. [[K3 s. 13–14]] Venodilatation can be useful before puncture. [[K3 s. 14]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book says that the boiling point falls in a eutectic mixture. What falls in a eutectic mixture is the melting point.</div>
</section>
<section class="wrap blk ders-sec" id="a02a-akciger">
<h2>Where does an inhaled drug go?</h2>
<p class="intro">The method of administration and the droplet diameter determine whether the drug stays on the airway mucosa or reaches the alveolus. [[K3 s. 14]]</p>
<div class="viz"><div class="viz-head"><h3>The path followed by the droplet</h3></div><div data-viz="a02a_akciger"></div><p class="viz-cap" aria-live="polite">Watch how a small droplet can reach the alveolus, then compare the region reached by a large droplet. [[K3 s. 14]]</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 14]]</p></div>
<p>The 70 m² absorptive area of the adult lung can allow the systemic concentration to rise rapidly and the effect to start early at a distant target. [[K3 s. 14]] Volatile anaesthetics are given by inhalation and their final target is the central nervous system (their kinetics are covered in Chapter 9). [[K3 s. 14]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Drug and target</th><th>Consequence of absorption</th></tr></thead><tbody>
<tr><th>Bronchodilator</th><td>An inhaled or nebulised bronchodilator targets the bronchi. [[K3 s. 14]] High-dose inhaled β₂-agonists (for example, salbutamol) can cause tachycardia and hypokalaemia. [[K3 s. 14]]</td></tr>
<tr><th>Inhaled steroid</th><td>Chronic use can cause Cushingoid side effects. [[K3 s. 14]]</td></tr>
<tr><th>Nebulised adrenaline</th><td>It is used in upper airway oedema causing stridor. [[K3 s. 14]] Although the lung metabolises catecholamines easily, absorbed adrenaline can cause marked tachycardia, arrhythmia and hypertension. [[K3 s. 14]]</td></tr>
<tr><th>Topical lidocaine</th><td>If sufficient amounts are absorbed before fibreoptic intubation, systemic toxicity can develop. [[K3 s. 14]]</td></tr>
<tr><th>Inhaled nitric oxide</th><td>It reaches the alveolus and dilates the pulmonary vessels. [[K3 s. 14]] Although it enters the pulmonary circulation, its binding to haemoglobin shortens its half-life, so it does not produce unwanted systemic effects. [[K3 s. 14]]</td></tr>
</tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a02a-blok">
<h2>Epidural and intrathecal administration</h2>
<p class="intro">In epidural local anaesthesia the onset is determined by the fraction that can cross the membrane, and the duration of the block by tissue binding. [[K3 s. 14–15]]</p>
<div class="viz"><div class="viz-head"><h3>Which property of the epidural block changes?</h3></div><div data-viz="a02a_blok"></div><p class="viz-cap" aria-live="polite">Compare the sodium bicarbonate and vasoconstrictor options. Bicarbonate speeds the onset of the block. The vasoconstrictor prolongs its duration. [[K3 s. 15]]</p><p class="viz-foot">Schematic/qualitative. [[K3 s. 14–15]]</p></div>
<p>Local anaesthetics are bases with a pKa greater than 7.4 and are mostly ionised at physiological pH. [[K3 s. 14]] Lidocaine has a lower pKa than bupivacaine, is less ionised and produces a block more rapidly. [[K3 s. 14–15]] For this reason lidocaine is often chosen to top up an existing epidural with an additional dose before surgery. [[K3 s. 15]] The effect of bupivacaine, however, lasts longer. [[K3 s. 15]]</p>
<ul class="ozet">
<li><b>Epidural use.</b> It provides regional analgesia and anaesthesia. [[K3 s. 14]] In acute pain, local anaesthetics, opioids, ketamine and clonidine have been used, whereas in chronic pain steroids are given for diagnosis and treatment. [[K3 s. 14]]</li>
<li><b>Administration and absorption.</b> A single bolus can be given, or repeated boluses or an infusion can be given through a catheter. [[K3 s. 14]] A significant amount of drug can enter the systemic circulation, especially with an infusion. [[K3 s. 15]] The commonly used epidural opioids and local anaesthetics cause serious morbidity at toxic systemic levels. [[K3 s. 15]]</li>
<li><b>Intrathecal route.</b> The intrathecal route requires much less drug than the epidural route. Little enters the circulation and unwanted systemic effects are rare. [[K3 s. 15]] The spread of a subarachnoid block is determined by the volume and type of solution. [[K3 s. 15]] With hyperbaric (“heavy”) bupivacaine, appropriate patient positioning can limit spread. [[K3 s. 15]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a02a-p1">
<h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately and compare your reasoning with the explanation.</p>
<div class="viz"><div data-viz="mtf" data-q="far02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far02a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a02a-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How would you compare bioavailability when the same bolus dose is given orally and intravenously? Explain the path followed by the oral dose and the losses.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The IV dose enters the circulation directly and bypasses the absorption step. [[K3 s. 9]]</li>
<li>Track the concentration over time for each route, calculate the areas under the curves, and divide the oral area by the IV area. [[K3 s. 10–11]]</li>
<li>F<sub>A</sub> is the fraction of the dose absorbed; the preparation and interaction with food can affect this step. [[K3 s. 10]]</li>
<li>The fraction remaining after metabolism in the gut mucosa is F<sub>G</sub>; GTN is an example of this loss. [[K3 s. 10]]</li>
<li>The fraction of the drug arriving at the liver in the portal blood that remains after hepatic metabolism is F<sub>H</sub>; the product of the three fractions gives F<sub>B</sub>. [[K3 s. 10]]</li>
</ol>
<div class="cols"><div class="note"><b>Draw.</b> Mark the three fractions in order from the oral dose to the systemic circulation, and add beside them the direct entry of the IV route and the AUC ratio. [[K3 s. 9–11]]</div><div class="note plain"><b>Possible follow-up questions.</b> How does phenobarbital change the bioavailability of warfarin? [[K3 s. 10]] Why is protein binding important for phenytoin? [[K3 s. 12]] What risk arises when muscle perfusion returns? [[K3 s. 13]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a02a-ozet"><h2>Summary</h2><ul class="ozet">
<li>In oral absorption, the large surface area of the small intestine matters as much as ionisation. [[K3 s. 9–10]]</li>
<li>Part of the absorbed amount can be lost on first pass in the gut wall and the liver. [[K3 s. 10–11]]</li>
<li>For propofol, the amount metabolised is determined by hepatic blood flow; for phenytoin, extraction is determined by metabolic capacity and binding. [[K3 s. 12]]</li>
<li>When perfusion returns, the drug remaining in the tissue can enter the circulation rapidly. [[K3 s. 13]]</li>
<li>Even when a local effect is intended in the airway, systemic toxicity can develop. [[K3 s. 14]]</li>
<li>With an epidural infusion systemic absorption can be marked, whereas with intrathecal administration little drug enters the circulation. [[K3 s. 15]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/01">← 1 · Passage of drugs across cell membranes</a><a href="#/dersler/farmakoloji/02b">Next: 02b · Distribution and metabolism →</a></nav></section>`
};
