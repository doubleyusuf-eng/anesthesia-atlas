VERI.sorular = VERI.sorular || {};
VERI.sorular['far02c-1'] = {
  no: 1, kok: 'Renal handling of drugs', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 21–22]]',
  onermeler: [
    { t: 'Glomerular filtration lowers the free drug concentration in the plasma left behind.', d: false, n: 'The free drug concentration in the remaining plasma is the same as in the filtered fraction. [[K3 s. 21]]' },
    { t: 'A highly protein-bound drug can be excreted by active secretion.', d: true, n: 'Protein binding limits the amount removed by filtration, but excretion by tubular secretion is still possible. [[K3 s. 21]]' },
    { t: 'Acidic and basic drugs share the capacity of the same carrier in the proximal tubule.', d: false, n: 'There are separate, capacity-limited transport systems for the two classes of drug. [[K3 s. 21–22]]' },
    { t: 'Probenecid accelerates the tubular secretion of penicillin.', d: false, n: 'Probenecid inhibits the secretion of penicillin. [[K3 s. 22]]' },
    { t: 'A basic drug can be trapped as a cation in acidic urine.', d: true, n: 'Acidic urine favours excretion of a basic drug because the cation cannot be reabsorbed. [[K3 s. 22]]' },
  ],
};
VERI.sorular['far02c-2'] = {
  no: 2, kok: 'Biliary excretion and organ failure', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 22–23]]',
  onermeler: [
    { t: 'Transport of a drug from the hepatocyte into the bile canaliculus requires energy.', d: true, n: 'Secretion occurs against a concentration gradient. [[K3 s. 22]]' },
    { t: 'Hydrolysis of a glucuronide in the gut can allow the active drug to be reabsorbed.', d: true, n: 'Bacterial glucuronidase can release the lipid-soluble active drug. [[K3 s. 22]]' },
    { t: 'In renal failure the loading dose is reduced even if the volume of distribution is unchanged.', d: false, n: 'If the volume of distribution is unchanged, the loading dose is maintained. [[K3 s. 22]]' },
    { t: 'A portocaval shunt can reduce hepatic clearance.', d: true, n: 'A portocaval shunt reduces hepatic clearance and so increases bioavailability. [[K3 s. 23]]' },
    { t: 'A high transaminase level alone indicates severe loss of synthetic function.', d: false, n: 'Despite marked inflammation, the synthetic function of the liver may be preserved. [[K3 s. 23]]' },
  ],
};
VERI.sorular['far02c-3'] = {
  no: 3, kok: 'Pharmacokinetics in neonates and older adults', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 23–24]]',
  onermeler: [
    { t: 'The extracellular fraction of total body water is lower in neonates than in adults.', d: false, n: 'In neonates, water accounts for a high proportion of body weight, and a high proportion of that water is extracellular. [[K3 s. 23–24]]' },
    { t: 'In the neonate the plasma cholinesterase level is low.', d: true, n: 'Plasma cholinesterase levels are low and hepatic P450 activity is markedly reduced. [[K3 s. 24]]' },
    { t: 'In the neonate creatinine clearance per unit weight is less than 10% of the adult value.', d: true, n: 'The comparison refers to clearance per unit body weight. [[K3 s. 24]]' },
    { t: 'Creatinine clearance falls with age.', d: true, n: 'The continuous fall in clearance reflects the decline in renal function. [[K3 s. 24]]' },
    { t: 'In the elderly, polypharmacy can alter the pharmacodynamic response.', d: true, n: 'Drug interactions can alter both the kinetics and the pharmacodynamic response. [[K3 s. 24]]' },
  ],
};
const A02C_NAV = [
  ['renal','Renal excretion'], ['safra','Bile and gut'], ['bobrek','Kidney disease'],
  ['karaciger','Liver disease'], ['yas','The extremes of life'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
SAYFALAR['dersler/farmakoloji/02c'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 2 · Lesson 02c',
  baslik: 'Excretion, disease and the extremes of life',
  lede: 'A drug can leave the plasma by distribution. [[K3 s. 21]] Excretion is the removal of the drug from the body. [[K3 s. 21]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A02C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a02c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a02c-renal">
  <h2>How does a drug pass into the urine?</h2>
  <p class="intro">Free drug is filtered at the glomerulus. Carriers in the proximal tubule can transport it into the urine, and it can be reabsorbed in the distal tubule. [[K3 s. 21–22]]</p>
  <div class="viz"><div class="viz-head"><h3>Which drug is retained in the distal tubule?</h3></div><div data-viz="a02c_idrar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Follow the labelled ion in the lumen and the uncharged drug as it crosses the epithelium. [[K3 s. 22]]</p></div>
  <ul class="iskelet">
    <li><b>Filtration.</b> Small, unbound drug molecules pass into the ultrafiltrate if they dissolve readily in water but poorly in lipids. [[K3 s. 21]] Only free drug in the filtered plasma fraction is removed. [[K3 s. 21]] The free drug concentration in the remaining plasma is the same as in the filtered fraction, and the degree of binding does not change. [[K3 s. 21]]</li>
    <li><b>Secretion.</b> Little of a tightly protein-bound drug is filtered, but it can be actively secreted in the proximal convoluted tubule. [[K3 s. 21]] Carriers use energy to transport various molecules against a gradient. [[K3 s. 21]] If an acidic drug saturates the capacity of the carrier, the clearance of another acidic drug is reduced, whereas a basic drug uses a separate system. [[K3 s. 21–22]] Probenecid inhibits the secretion of penicillin. [[K3 s. 22]]</li>
    <li><b>Reabsorption.</b> In the distal tubule the drug can return by passive diffusion down its concentration gradient. [[K3 s. 22]]</li>
  </ul>
  <h3>What determines the route of excretion?</h3>
  <p>Elimination includes removal from the plasma and covers distribution as well as metabolism. [[K3 s. 21]] The structure and molecular weight of the drug determine the relative contribution of the routes of excretion. [[K3 s. 21]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Route</th><th>Example and distinguishing feature</th></tr></thead><tbody>
  <tr><td>Urine</td><td>One of the main routes; a substantial fraction of pancuronium, which carries a permanent charge, can be excreted unchanged. [[K3 s. 21]]</td></tr>
  <tr><td>Bile → gut</td><td>The other main route; compounds of &gt;30,000 Da are generally neither filtered nor secreted by the kidney and pass mainly into the bile. [[K3 s. 21]]</td></tr>
  <tr><td>Lung</td><td>The main route of exit for volatile anaesthetics. [[K3 s. 21]] Their metabolites may be found in the urine, and those of methoxyflurane can significantly affect renal function. [[K3 s. 21]]</td></tr>
  <tr><td>Tears and breast milk</td><td>Trace amounts of drug can be detected. [[K3 s. 21]]</td></tr>
  </tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a02c-safra">
  <h2>Return of a drug excreted in the bile</h2>
  <p class="intro">If a conjugate that has passed into the bile is broken down in the small intestine, the active drug can return to the liver in the portal blood. [[K3 s. 22]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the enterohepatic circulation</h3></div><div data-viz="a02c_dongu"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Follow the two possible fates of the drug returning to the liver. [[K3 s. 22]]</p></div>
  <p>Secretion from the hepatocyte into the bile canaliculus requires energy because transport occurs against a gradient. Competition for transport and inhibition of transport can occur. [[K3 s. 22]]</p>
  <ul class="iskelet"><li>Steroid-based muscle relaxants are examples of high-molecular-weight drugs excreted in the bile. [[K3 s. 22]]</li><li>Rifampicin passes into the bile unchanged, whereas morphine metabolites are excreted as glucuronide conjugates. [[K3 s. 22]]</li></ul>
  <aside class="note plain"><b>Atlas note.</b> The book attributes the failure of the oral contraceptive when a broad-spectrum antibiotic is used to a reduction in the gut flora and, as a result, in the enterohepatic circulation of oestrogen and progesterone. [[K3 s. 22]] Most broad-spectrum antibiotics do not reduce the efficacy of combined hormonal contraceptives, but enzyme inducers such as rifampicin and rifabutin are considered separately.</aside>
</section>
<section class="wrap blk ders-sec" id="a02c-bobrek">
  <h2>Loading and maintenance doses in kidney disease</h2>
  <p class="intro">The greater the dependence on renal excretion, the more important accumulation becomes in renal failure; even a single dose of a drug whose clearance is entirely renal can be long-acting. [[K3 s. 22]]</p>
  <div class="viz"><div class="viz-head"><h3>If the volume of distribution changes, which dose is affected?</h3></div><div data-viz="a02c_doz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · In both cases renal clearance is reduced. [[K3 s. 22–23]]</p></div>
  <p>If a drug that depends largely on renal excretion is essential, the dose must be reduced. [[K3 s. 22]] Creatinine clearance allows the approximate size of this reduction to be estimated. [[K3 s. 23]]</p>
  <p class="note a02c-formul"><b>Required dose ≈ usual dose × (impaired clearance / normal clearance)</b> [[K3 s. 23]]</p>
  <ul class="iskelet"><li>The British National Formulary tables guide dose reduction according to mild, moderate and severe renal impairment. [[K3 s. 23]]</li><li>The non-depolarising muscle relaxant gallamine was so long-acting in renal failure that dialysis or haemofiltration was needed to lower its plasma level and reverse its effect. [[K3 s. 22]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a02c-karaciger">
  <h2>Kinetics and analgesia in liver disease</h2>
  <p class="intro">There is no measure of liver function comparable to creatinine clearance for renal function. [[K3 s. 23]]</p>
  <table class="tbl"><thead><tr><th>Indicator</th><th>Process reflected</th></tr></thead><tbody>
    <tr><td>INR or prothrombin time, albumin</td><td>Protein synthesis by the liver [[K3 s. 23]]</td></tr>
    <tr><td>Raised transaminases</td><td>Inflammatory damage in the hepatocyte [[K3 s. 23]]</td></tr>
  </tbody></table>
  <div class="viz"><div class="viz-head"><h3>What passes from the hepatocyte into the blood?</h3></div><div data-viz="a02c_test"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Select the test group. [[K3 s. 23]]</p></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Change</th><th>Effect on drug kinetics</th></tr></thead><tbody>
    <tr><td>Protein synthesis falls</td><td>Plasma protein level and drug protein binding fall. [[K3 s. 23]]</td></tr>
    <tr><td>Phase I and II reactions are affected</td><td>Drug metabolism is reduced. [[K3 s. 23]]</td></tr>
    <tr><td>Ascites (fluid accumulation in the abdomen) develops</td><td>Volume of distribution increases. [[K3 s. 23]]</td></tr>
    <tr><td>A portocaval shunt forms</td><td>Hepatic clearance falls and bioavailability increases. [[K3 s. 23]]</td></tr>
  </tbody></table></div>
  <h3>How does encephalopathy limit analgesia?</h3>
  <ol class="iskelet"><li>In severe failure, when ammonia and other molecules cannot be cleared, hepatic encephalopathy can develop. [[K3 s. 23]]</li>
  <li>These patients are very sensitive to benzodiazepines and opioids, and these drugs are avoided if possible. [[K3 s. 23]]</li>
  <li>When strong perioperative analgesia is needed, coagulopathy often precludes a regional technique. [[K3 s. 23]] One of the few remaining options is to titrate an intravenous opioid carefully, bearing in mind the risk of precipitating encephalopathy. [[K3 s. 23]]</li></ol>
</section>
<section class="wrap blk ders-sec" id="a02c-yas">
  <h2>Neonates, infants and older adults</h2>
  <p class="intro">In neonates and young infants, the anatomical and physiological differences are both quantitative and qualitative, whereas in the elderly changes in body composition and organ function affect kinetics. [[K3 s. 23–24]]</p>
  <div class="viz"><div class="viz-head"><h3>Renal clearance with age</h3></div><div data-viz="a02c_yas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">For the neonate the limit relative to the adult level is shown, and for the elderly the direction of change. [[K3 s. 24]]</p></div>
  <div class="cols">
  <div class="card"><h3>Neonates and young infants</h3><ul>
    <li><b>Water.</b> Water accounts for a high proportion of body weight, and a high proportion of that water is extracellular. Diuresis reduces the volume in the hours and days after birth. [[K3 s. 23–24]]</li>
    <li><b>Organs.</b> Relative organ sizes and regional blood flows differ from those of the adult. [[K3 s. 24]] Although the liver is relatively large, its metabolic capacity may be low and it may not work as efficiently as in the adult. [[K3 s. 24]]</li>
    <li><b>Binding.</b> Plasma protein level and binding are low. [[K3 s. 24]] Blood pH tends to be low, which alters the proportion of ionised and non-ionised drug. [[K3 s. 24]] Thus blood composition and acid–base status together affect binding. [[K3 s. 24]]</li>
    <li><b>Enzymes.</b> Some systems are at adult level at birth, but most mature only over a few months. [[K3 s. 24]] Plasma cholinesterase level is low and hepatic cytochrome P450 activity is markedly reduced. [[K3 s. 24]]</li>
    <li><b>Dose.</b> Although most kinetic changes are predictable, exact doses have been determined largely by clinical experience. [[K3 s. 24]] Drugs that have been used safely for a long time and whose dose adjustment is known empirically are preferred. [[K3 s. 24]] There is wide variability between individuals even at the same postconceptional age. [[K3 s. 24]]</li>
  </ul></div>
  <div class="card"><h3>Elderly</h3><ul>
    <li><b>Distribution.</b> Relative loss of muscle mass increases the fat fraction and changes the volume of distribution. [[K3 s. 24]]</li>
    <li><b>Remifentanil.</b> Because muscle esterases contribute significantly to its metabolism, loss of muscle is important for sensitivity to remifentanil. [[K3 s. 24]]</li>
    <li><b>Liver.</b> Hepatic enzyme activity declines with age, and the hepatic clearance of drugs is relatively lower. [[K3 s. 24]]</li>
    <li><b>Comorbidities.</b> Multiple diseases are more likely, and these can directly alter drug kinetics. [[K3 s. 24]]</li>
    <li><b>Polypharmacy.</b> Drug interactions can alter both the pharmacokinetics and the pharmacodynamic response. [[K3 s. 24]]</li>
  </ul></div></div>
  <aside class="note plain"><b>Atlas note.</b> The book states that both nephron number and nephron function reach maturity over the first few months after birth. [[K3 s. 24]] In term infants nephron formation is generally complete at about 36 weeks of gestation and function matures after birth, whereas in premature infants nephron formation may continue.</aside>
</section>
<section class="wrap blk ders-sec" id="a02c-p1">
  <h2>Part I · Multiple true–false</h2>
  <div class="viz"><div data-viz="mtf" data-q="far02c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a02c-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Describe how the kidney handles a drug that depends on renal excretion. How would you assess loading and maintenance doses in renal failure?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>In the glomerulus free drug is filtered, and in the proximal tubule acidic and basic drugs can be secreted by separate active carriers. [[K3 s. 21–22]]</li>
    <li>Passive reabsorption distally depends on ionisation: an acidic drug is retained in alkaline urine and a basic drug in acidic urine. [[K3 s. 22]]</li>
    <li>Relate the loading dose to the volume of distribution. If the volume is unchanged, the loading dose stays the same. If the volume increases with fluid retention, a higher loading dose may be needed. [[K3 s. 22]]</li>
    <li>Falling clearance may require a reduction in repeated doses and a longer dosing interval. [[K3 s. 22]] For an approximate dose, multiply the usual dose by the ratio of impaired to normal creatinine clearance. [[K3 s. 23]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Show glomerular filtration, proximal secretion and distal reabsorption with directional arrows. [[K3 s. 21–22]] Beside it write the volume of distribution for the loading dose and clearance for repeated doses. [[K3 s. 22–23]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How does a drug excreted in the bile return to the circulation? [[K3 s. 22]] Why does perioperative analgesia become difficult in severe liver failure? [[K3 s. 23]] Which tissue change affects sensitivity to remifentanil in the elderly? [[K3 s. 24]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a02c-ozet">
  <h2>Summary</h2><ul class="ozet">
  <li>Urine and bile are the main routes of excretion. Volatile anaesthetics are excreted mainly via the lungs. [[K3 s. 21]]</li>
  <li>In the distal tubule ion trapping can favour excretion, whereas hydrolysis of a glucuronide in the gut can favour reabsorption. [[K3 s. 22]]</li>
  <li>In kidney disease assess the loading dose by the volume of distribution and maintenance by renal clearance. [[K3 s. 22–23]]</li>
  <li>Hepatic synthetic function can be preserved despite raised transaminases. [[K3 s. 23]]</li>
  <li>Late maturation of enzymes in the neonate, and muscle loss, falling clearance and polypharmacy in the elderly, affect the drug response. [[K3 s. 24]]</li>
  </ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="02c"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/02b">← 02b · Distribution and metabolism</a><a href="#/dersler/farmakoloji/03a">Next: 03a · Mechanisms of action and receptor types →</a></nav>
</section>`,
};
