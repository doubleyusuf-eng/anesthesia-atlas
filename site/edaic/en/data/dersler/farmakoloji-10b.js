VERI.sorular = VERI.sorular || {};
VERI.sorular['far10b-1'] = {
  no: 1, kok: 'Codeine and dihydrocodeine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 146–147]]',
  onermeler: [
    {t:'The main metabolite of codeine is morphine.', d:false, n:'The main product is codeine-6-glucuronide. [[K3 s. 146]]'},
    {t:'Conversion of codeine to morphine depends on CYP2D6.', d:true, n:'CYP2D6 carries out the O-demethylation of codeine. [[K3 s. 146]]'},
    {t:'Intravenous codeine tends to cause hypotension.', d:true, n:'The probable cause is histamine release, and this route is not used. [[K3 s. 146]]'},
    {t:'The oral bioavailability of dihydrocodeine is higher than that of codeine.', d:false, n:'Oral bioavailability is about 20% for dihydrocodeine and 50% for codeine. [[K3 s. 146–147]]'},
    {t:'Poor metabolisers form more morphine from codeine.', d:false, n:'Fast metabolisers form more morphine, and poor metabolisers experience little analgesia. [[K3 s. 146]]'}
  ]
};
VERI.sorular['far10b-2'] = {
  no: 2, kok: 'Fentanyl, alfentanil and remifentanil', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 147–149]]',
  onermeler: [
    {t:'Distribution explains the short duration of action of a low intravenous dose of fentanyl.', d:true, n:'At intravenous doses below 3 µg/kg, distribution determines the short duration of action. [[K3 s. 147]]'},
    {t:'Alfentanil is more lipid soluble than fentanyl.', d:false, n:'Alfentanil has lower lipid solubility, but a larger non-ionised fraction at physiological pH. [[K3 s. 148]]'},
    {t:'When midazolam and alfentanil are given together, the elimination half-life of both drugs is prolonged.', d:true, n:'Both drugs are metabolised by the same hepatic enzymes. [[K3 s. 148]]'},
    {t:'Cholinesterase deficiency prolongs the effect of remifentanil.', d:false, n:'Remifentanil is a poor substrate for plasma cholinesterase and is not affected by this deficiency. [[K3 s. 149]]'},
    {t:'When the remifentanil infusion is stopped, no contribution to postoperative analgesia is expected.', d:true, n:'Rapid breakdown by non-specific esterases keeps the duration of action very short. [[K3 s. 149]]'}
  ]
};
VERI.sorular['far10b-3'] = {
  no: 3, kok: 'Metabolites and opioid antagonism', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 149–153]]',
  onermeler: [
    {t:'Naloxone taken together with oral oxycodone antagonises analgesia systemically.', d:false, n:'Because of marked first-pass metabolism, naloxone has no systemic effect in this combination. [[K3 s. 149]]'},
    {t:'Norpethidine may accumulate in renal failure.', d:true, n:'The half-life of norpethidine is 14–21 hours, and renal failure leads to accumulation. [[K3 s. 150]]'},
    {t:'O-desmethyltramadol shows analgesic activity.', d:true, n:'It is the only tramadol metabolite with a demonstrated analgesic effect. [[K3 s. 151–152]]'},
    {t:'Of the opioid receptors, naloxone has the highest affinity for the µ receptor.', d:true, n:'This pure antagonist reverses opioid effects at κ and δ receptors as well as at µ receptors. [[K3 s. 152]]'},
    {t:'As the dose of buprenorphine increases, NOP effects become dominant.', d:true, n:'At low concentrations, analgesia is mediated by µ receptors. At high doses, NOP receptors mediate anti-analgesia. [[K3 s. 153]]'}
  ]
};

const A10B_NAV = [
  ['kodein','Codeine and dihydrocodeine'], ['anestezi','Fentanyl and its derivatives'], ['oksikodon','Oxycodone'],
  ['petidin','Pethidine and methadone'], ['tramadol','Tramadol and tapentadol'], ['antagonist','Antagonism and partial agonism'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/farmakoloji/10b'] = {
  grup:'dersler', eyebrow:'Pharmacology · Part 2 · Chapter 10 · Lesson 10b', baslik:'Other opioids and opioid antagonists',
  lede:'The analgesic effect of codeine appears to depend on its conversion to morphine, whereas the duration of action of remifentanil is determined by breakdown by esterases. [[K3 s. 146]] [[K3 s. 149]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${A10B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a10b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a10b-kodein">
<h2>Codeine and dihydrocodeine</h2>
<p class="intro">The same dose of codeine may give little analgesia or increase morphine-related side effects, depending on CYP2D6 activity. [[K3 s. 146]]</p>
<div class="viz"><div class="viz-head"><h3>How much morphine is formed from codeine?</h3></div><div data-viz="a10b_kodein"></div><p class="viz-cap" aria-live="polite">CYP2D6 is not inducible and shows genetic polymorphism. [[K3 s. 146]] The proportion of poor metabolisers is estimated at 9% in the United Kingdom and 30% in the Chinese population of Hong Kong. [[K3 s. 146]]</p><p class="viz-foot">The codeine arm of Figure 10.3. Flow is qualitative. Percentages show the proportions metabolised and excreted. [[K3 s. 146]]</p></div>
<p>Of the identified metabolites of codeine, morphine is the only one with significant activity at the µ receptor. [[K3 s. 146]] It has therefore been suggested that codeine may be only a prodrug. [[K3 s. 146]]</p>
<ul class="ozet">
<li><b>Codeine (3-methylmorphine).</b> Its potency is one tenth that of morphine and it is not suitable for severe pain. [[K3 s. 146]] Apart from analgesia, it is used for cough, diarrhoea and anxiety, and as a hypnotic. [[K3 s. 146]]</li>
<li><b>Administration.</b> The oral or intramuscular adult dose is 30–60 mg. [[K3 s. 146]] The intravenous route is not used because of a tendency to hypotension, probably due to histamine release. [[K3 s. 146]] Reports of morphine toxicity have restricted its use under 12 years of age. [[K3 s. 146]]</li>
<li><b>Metabolism.</b> The methyl group reduces hepatic first-pass metabolism, and oral bioavailability (50%) slightly exceeds that of morphine. [[K3 s. 146]] 5–15% is excreted unchanged in urine, and the rest is metabolised in the liver. [[K3 s. 146]] The main pathway is 6-hydroxyglucuronidation to codeine-6-glucuronide. [[K3 s. 146]] N-demethylation converts 10–20% of codeine to norcodeine, and O-demethylation converts up to 15% to morphine. [[K3 s. 146]] Other products include normorphine and hydrocodone. [[K3 s. 146]]</li>
<li><b>Dihydrocodeine.</b> This synthetic opioid, structurally similar to codeine, is roughly twice as potent and is metabolised by similar pathways. [[K3 s. 147]] Its oral bioavailability is about 20%. [[K3 s. 147]] According to limited research, its µ activity appears higher, so the response is less dependent on CYP2D6 and more predictable. [[K3 s. 147]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="a10b-anestezi">
<h2>Fentanyl, alfentanil and remifentanil</h2>
<p class="intro">These three synthetic phenylpiperidines are µ agonists, but prolonging the infusion affects their durations of action differently. [[K3 s. 147–149]]</p>
<div class="viz"><div class="viz-head"><h3>What determines the effect after a bolus and after an infusion?</h3></div><div data-viz="a10b_infuzyon"></div><p class="viz-cap" aria-live="polite">After a small intravenous dose of fentanyl, distribution alone determines the short duration of action. [[K3 s. 147]]</p><p class="viz-foot">Schematic comparison. The markers inside the vessel show the drug, and the cells below show the tissue. [[K3 s. 147–149]]</p></div>
<p>When comparing the speed of onset, consider both lipid solubility and the non-ionised fraction that can cross the membrane. [[K3 s. 148]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Comparison of fentanyl and alfentanil at equipotent doses</caption><thead><tr><th scope="col">Property</th><th scope="col">Fentanyl</th><th scope="col">Alfentanil</th></tr></thead><tbody>
<tr><th scope="row">pKa [[K3 s. 148]]</th><td>8.4</td><td>6.5</td></tr>
<tr><th scope="row">Non-ionised fraction at pH 7.4 [[K3 s. 148]]</th><td>9%</td><td>89%</td></tr>
<tr><th scope="row">Lipid solubility [[K3 s. 148]]</th><td>Higher</td><td>Lower</td></tr>
<tr><th scope="row">Onset of action [[K3 s. 147–148]]</th><td>Rapid</td><td>Faster</td></tr>
</tbody></table></div>
<h3>Fentanyl</h3>
<ul class="ozet">
<li><b>Presentation.</b> A colourless solution for injection contains 50 µg/mL; a transdermal patch delivers 25–100 µg/h over 72 h; a lozenge delivers 200 µg–1.6 mg over 15 min. [[K3 s. 147]] With the patch, plasma steady state is reached in 12 h. [[K3 s. 147]]</li>
<li><b>Surgery.</b> The dose varies over a wide range according to the analgesia and duration of sedation required. [[K3 s. 147]] For minor procedures, intravenous 1–2 µg/kg is effective for about 30 min, and a higher dose is usually needed to blunt the response to laryngoscopy. [[K3 s. 147]] In opioid-based anaesthesia, 50–100 µg/kg acts for about 6 h and a hypnotic is also needed. [[K3 s. 147]]</li>
<li><b>Systemic effects.</b> Its effects are similar to those of morphine, and histamine release is less likely. [[K3 s. 147]] 50–150 µg/kg can markedly reduce or abolish the metabolic stress response to surgery, but is associated with bradycardia and chest wall rigidity. [[K3 s. 147]]</li>
<li><b>Neuraxial use.</b> Spinal 10–25 µg and epidural 25–100 µg have been used to potentiate local anaesthesia. [[K3 s. 147]] Its lipid solubility is about 600 times that of morphine, and the intravenous effect starts rapidly. [[K3 s. 147]] A typical intrathecal dose passes quickly from the CSF into the spinal cord, so it does not cause delayed respiratory depression. [[K3 s. 147]] Morphine enters more slowly, and some reaches the midbrain with CSF flow. [[K3 s. 147]] Respiratory depression is seen with continuous epidural fentanyl or repeated boluses. [[K3 s. 147]]</li>
<li><b>Elimination.</b> In keeping with its large volume of distribution and high lipid solubility, clearance is similar to that of morphine while the elimination half-life is longer. [[K3 s. 147–148]] In the acidic stomach it may be trapped in the ionised state (&gt;99.9%), and in the alkaline small intestine it becomes non-ionised and can be absorbed. [[K3 s. 148]] Because of rapid hepatic first-pass metabolism, no significant rise in systemic level is expected. [[K3 s. 148]] N-demethylation forms norfentanyl, both fentanyl and norfentanyl are hydroxylated, and inactive products are excreted in urine. [[K3 s. 148]]</li>
</ul>
<h3>Alfentanil</h3>
<ul class="ozet">
<li><b>Administration.</b> The colourless solution contains 500 µg/mL or 5 mg/mL. [[K3 s. 148]] A 5–25 µg/kg bolus is used for brief analgesia, and an infusion for sedation. [[K3 s. 148]]</li>
<li><b>Elimination.</b> The initial volume of distribution is much smaller than that of fentanyl, so the elimination half-life is shorter despite a lower clearance. [[K3 s. 148]] Noralfentanil, formed by N-demethylation in the liver, and other metabolites are excreted in urine after conjugation. [[K3 s. 148]]</li>
<li><b>Interaction.</b> Midazolam is also metabolised by CYP3A3/4, and giving them together markedly prolongs both half-lives. [[K3 s. 148]] Erythromycin can prolong the effect of alfentanil by inhibiting hepatic CYP450. [[K3 s. 148]]</li>
</ul>
<h3>Remifentanil</h3>
<ul class="ozet">
<li><b>Presentation.</b> It is a pure µ agonist of similar potency to fentanyl. [[K3 s. 148]] It is supplied in glass vials as a white crystalline powder of 1, 2 or 5 mg of the hydrochloride salt, containing glycine. [[K3 s. 148]] It is not licensed for spinal or epidural use. [[K3 s. 148]] For intravenous infusion, it is stable for 24 h when diluted in most crystalloids or sterile water. [[K3 s. 148]]</li>
<li><b>Co-induction.</b> It is most often used with propofol; from 12 years of age, target-controlled infusion (TCI) is preferred (3–6 ng/mL). [[K3 s. 149]] With manual administration, or under 12 years of age, a 0.5–1 µg/kg bolus over at least 45 s can be followed by an infusion of up to 0.25 µg/kg/min. [[K3 s. 149]]</li>
<li><b>Analgesia.</b> If the plasma target is &gt;5 ng/mL or the rate is &gt;0.2 µg/kg/min, hyperalgesia may develop and the postoperative opioid requirement may be higher than expected. [[K3 s. 149]] Because of its short action, remifentanil does not provide postoperative analgesia. [[K3 s. 149]]</li>
<li><b>Other effects.</b> Like morphine it causes respiratory depression and chest wall rigidity, and because of its ultra-short action, nausea and vomiting appear less frequent. [[K3 s. 149]] Glycopyrronium reverses the fall in heart rate and blood pressure, and naloxone reverses the analgesia. [[K3 s. 149]]</li>
<li><b>Breakdown.</b> It is a poor substrate for plasma cholinesterase, and cholinesterase deficiency and anticholinesterases do not alter its metabolism. [[K3 s. 149]] Hepatic or renal dysfunction does not prolong its effects. [[K3 s. 149]] The carboxylic acid metabolite, excreted in urine, is almost inactive (potency 1/4600) and has a half-life of 2 h in healthy adults. [[K3 s. 149]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="a10b-oksikodon">
<h2>Oxycodone and oral naloxone</h2>
<p class="intro">The profiles of oxycodone and morphine are similar, but individual differences in tolerance may make oxycodone an alternative. [[K3 s. 149]]</p>
<div class="viz"><div class="viz-head"><h3>Agonist and antagonist in the same tablet</h3></div><div data-viz="a10b_ilkgecis"></div><p class="viz-cap" aria-live="polite">Oxycodone is absorbed from the gut, and 85% of an oral dose reaches the systemic circulation. [[K3 s. 149]]</p><p class="viz-foot">Schematic/qualitative drug pathways. [[K3 s. 149–150]]</p></div>
<p>The effect in the gut explains the use of the combination in severe pain with resistant constipation. [[K3 s. 149–150]]</p>
<ul class="ozet"><li><b>Targinact.</b> In the prolonged-release tablet, the fixed oxycodone/naloxone doses are 5 mg/2.5 mg, 10 mg/5 mg, 20 mg/10 mg or 40 mg/20 mg. [[K3 s. 149]]</li>
<li><b>Postoperative use.</b> Despite its prolonged-release formulation, it may have a role after haemorrhoidectomy or pelvic floor repair, when constipation can be a problem. [[K3 s. 150]]</li></ul></section>

<section class="wrap blk ders-sec" id="a10b-petidin">
<h2>Pethidine and methadone</h2>
<p class="intro">The effect of pethidine lasts 120–150 min, while the elimination half-life of its active metabolite norpethidine is 14–21 h. [[K3 s. 150–151]]</p>
<div class="viz"><div class="viz-head"><h3>Where does norpethidine accumulate?</h3></div><div data-viz="a10b_birikim"></div><p class="viz-cap" aria-live="polite">Pethidine, a lipophilic drug commonly used in labour, crosses to the fetus in significant amounts. [[K3 s. 150]] Fetal norpethidine peaks about 4 h after the mother's first intramuscular dose. [[K3 s. 150]] Low fetal clearance triples the half-life of both drugs. [[K3 s. 150]]</p><p class="viz-foot">Schematic section. The rounded marker shows pethidine, and the diamond shows norpethidine. [[K3 s. 150]]</p></div>
<p>Methadone itself has a long plasma half-life, and the metabolites formed in the liver are inactive. [[K3 s. 151]]</p>
<div class="cols"><article class="card"><h3>Pethidine</h3><ul>
<li>This synthetic phenylpiperidine was first designed for its anticholinergic effect, and its analgesic effect was shown later. [[K3 s. 150]]</li>
<li>It is available as tablets and as a 10–50 mg/mL solution for injection. [[K3 s. 150]] As with all opioids, the dose is titrated to effect. [[K3 s. 150]] The intravenous or intramuscular dose is 0.5–1.0 mg/kg, which may be repeated every 2–3 h. [[K3 s. 150]]</li>
<li>It is more lipophilic than morphine and acts faster, with an oral bioavailability of 50%. [[K3 s. 150]]</li>
<li>Hepatic ester hydrolysis forms inactive pethidinic acid, and N-demethylation forms norpethidine, which has half the analgesic potency of pethidine. [[K3 s. 150]] The two metabolites and a small amount of unchanged pethidine are excreted in urine. [[K3 s. 151]]</li>
<li>In addition to the effects shared with morphine, anticholinergic effects cause dry mouth, sometimes tachycardia, milder miosis and possible mydriasis. [[K3 s. 150]] It is said to cause less biliary spasm, but the clinical importance is uncertain. [[K3 s. 150]]</li>
<li>Monoamine oxidase inhibitors (MAOIs) reduce amine breakdown, and pethidine blocks serotonin reuptake. [[K3 s. 150]] When these drugs are used together, central serotonergic hyperactivity may cause coma, circulatory instability, convulsions and hyperpyrexia. [[K3 s. 150]]</li>
</ul></article><article class="card"><h3>Methadone</h3><ul>
<li>Relatively low first-pass metabolism gives an oral bioavailability of 75%. [[K3 s. 151]] The plasma half-life is 18–36 h and it is 90% protein bound. [[K3 s. 151]]</li>
<li>It is used in programmes of slow dose reduction in opioid dependence and causes less sedation than morphine. [[K3 s. 151]]</li>
<li>It may show NMDA antagonism, which is thought to be useful in some neuropathic pains resistant to typical opioids. [[K3 s. 151]]</li>
<li>Up to 40% passes unchanged into urine, and acidic conditions increase this excretion. [[K3 s. 151]]</li>
</ul></article></div>
<div class="note plain"><b>Atlas note.</b> The book regards opioids other than pethidine as safe with MAOIs. Because the same chapter contains a 14-day MAOI warning for tapentadol, and tramadol is also contraindicated with MAOIs, this generalisation does not hold.</div>
</section>

<section class="wrap blk ders-sec" id="a10b-tramadol">
<h2>Tramadol and tapentadol</h2>
<p class="intro">Both drugs combine µ agonism with inhibition of noradrenaline reuptake, and their effects on serotonin differ. [[K3 s. 151–152]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Opioid and monoamine effects</caption><thead><tr><th scope="col">Drug</th><th scope="col">Opioid effect</th><th scope="col">Monoamine effect</th></tr></thead><tbody><tr><th scope="row">Tramadol</th><td>Agonist at all opioid receptors, especially µ</td><td>Noradrenaline and 5-HT reuptake is reduced, and 5-HT release is increased. [[K3 s. 151]]</td></tr><tr><th scope="row">Tapentadol</th><td>µ agonist</td><td>Noradrenaline reuptake is reduced. The effect on 5-HT reuptake is weak. [[K3 s. 152]]</td></tr></tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Which pathways contribute to analgesia?</h3></div><div data-viz="a10b_ikiliyol"></div><p class="viz-cap" aria-live="polite">Tramadol stimulates opioid receptors while reducing noradrenaline and 5-HT reuptake and increasing presynaptic 5-HT release. [[K3 s. 151]]</p><p class="viz-foot">Schematic synapse. The upward arrow shows reuptake, the crossbar shows inhibition, and the downward arrow shows the increase in 5-HT release. [[K3 s. 151–152]]</p></div>
<p>With tramadol, the descending inhibitory pathways of the spinal cord also contribute to analgesia. [[K3 s. 151]] Serotonin syndrome has been reported when tapentadol is used with serotonergic antidepressants. [[K3 s. 152]]</p>
<div class="a10b-karsilastir"><article class="card"><h3>Tramadol</h3><ul>
<li><b>Structure and potency.</b> The enantiomers of this racemic cyclohexanol derivative have specific effects, and its analgesic potency is 1/5–1/10 that of morphine. [[K3 s. 151]]</li>
<li><b>Presentation.</b> It is available as tablets, capsules or sachets (modified release 50–400 mg) and as an intravenous/intramuscular solution (100 mg in 2 mL). [[K3 s. 151]]</li>
<li><b>Effects.</b> At an equianalgesic dose it causes less constipation and respiratory depression than morphine, and other effects are similar. [[K3 s. 151]] Naloxone reverses the analgesia and the respiratory depression. [[K3 s. 151]]</li>
<li><b>Seizures.</b> Seizures may develop with tricyclic antidepressants and selective serotonin reuptake inhibitors (SSRIs), which block central serotonin or noradrenaline reuptake. [[K3 s. 151]] It should not be used in epilepsy. [[K3 s. 151]]</li>
<li><b>Kinetics.</b> It is well absorbed from the gut; oral bioavailability is 70%, rising above 90% with repeated doses. [[K3 s. 151]] Hepatic metabolism by CYP2D6, CYP3A4 and CYP2B6 is followed by glucuronidation. [[K3 s. 151–152]] The products are excreted in urine, and only O-desmethyltramadol has been shown to have analgesic activity. [[K3 s. 151–152]] The volume of distribution is 4 L/kg and the elimination half-life is 5–6 h. [[K3 s. 152]]</li>
</ul></article><article class="card"><h3>Tapentadol</h3><ul>
<li><b>Structure and use.</b> Of the four stereoisomers of this alkylbenzene, only the R,R isomer is in medical use. [[K3 s. 152]] In acute or chronic moderate or severe pain, the starting dose is 50 mg every 4–6 h. [[K3 s. 152]]</li>
<li><b>Presentation.</b> It is available as immediate-release 50–75 mg tablets, a 20 mg/mL oral solution and 50–250 mg sustained-release preparations. [[K3 s. 152]]</li>
<li><b>Interaction.</b> It can trigger seizures, and caution is needed in epilepsy or a history of seizures. [[K3 s. 152]] Drugs that lower the seizure threshold, such as SSRIs, tricyclic antidepressants and antipsychotics, may increase the risk. [[K3 s. 152]] Because of noradrenaline reuptake inhibition, the manufacturer recommends a 14-day interval between tapentadol and an MAOI. [[K3 s. 152]]</li>
<li><b>Kinetics.</b> Extensive hepatic first-pass metabolism reduces bioavailability to 30%. [[K3 s. 152]] The main pathway is glucuronidation, and a small proportion undergoes oxidation by CYP2C9, CYP2C19 and CYP2D6 before further glucuronidation. [[K3 s. 152]] The metabolites are inactive, and excretion is mainly renal. [[K3 s. 152]] Protein binding is 20%, the volume of distribution is about 550 litres, and the elimination half-life is 4 h. [[K3 s. 152]]</li>
</ul></article></div></section>

<section class="wrap blk ders-sec" id="a10b-antagonist">
<h2>Naloxone and partial agonists</h2>
<p class="intro">The pure antagonist naloxone reverses opioid effects at µ, κ and δ receptors, and its highest affinity is for the µ receptor. [[K3 s. 152]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Receptor profiles of the drugs</caption><thead><tr><th scope="col">Drug</th><th scope="col">Agonist effect</th><th scope="col">Antagonist effect</th></tr></thead><tbody><tr><th scope="row">Naloxone</th><td>None</td><td>µ, κ, δ [[K3 s. 152]]</td></tr><tr><th scope="row">Nalorphine</th><td>κ</td><td>µ [[K3 s. 153]]</td></tr><tr><th scope="row">Pentazocine</th><td>κ and δ partial</td><td>µ [[K3 s. 153]]</td></tr><tr><th scope="row">Buprenorphine</th><td>µ partial, NOP very weak partial</td><td>κ and δ [[K3 s. 153]]</td></tr><tr><th scope="row">Nalbuphine</th><td>κ partial</td><td>µ partial [[K3 s. 153]]</td></tr></tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Agonist at which receptor, antagonist at which?</h3></div><div data-viz="a10b_reseptor"></div><p class="viz-cap" aria-live="polite">Naloxone is a pure antagonist and its highest affinity is for the µ receptor. [[K3 s. 152]]</p><p class="viz-foot">Schematic response. A wave indicates agonism and a straight line indicates antagonism. A small wave or a broken line indicates a partial effect. A dash means that the source does not specify an effect at that receptor. [[K3 s. 152–153]]</p></div>
<p>Partial agonists have had variable success in pain control and in reversing opioid-induced respiratory depression, and their use is not widespread. [[K3 s. 152]]</p>
<ul class="ozet">
<li><b>Naloxone.</b> In opioid overdose, the preferred intravenous dose is 1–4 µg/kg. [[K3 s. 152]] Its effect lasts 30–40 min; because the effect of morphine or high-dose fentanyl is longer, a further dose or an infusion may be needed. [[K3 s. 152]] Hypertension, pulmonary oedema and cardiac arrhythmia are sometimes seen, as is anti-analgesia in people who have not previously received opioids. [[K3 s. 152]]</li>
<li><b>Pentazocine.</b> It provides analgesia with very little respiratory depression, but is rarely used because of nausea, vomiting, hallucinations and dysphoria. [[K3 s. 153]]</li>
<li><b>Buprenorphine.</b> Its structure is similar to that of morphine, its potency is higher, and its binding to the receptor prolongs the effect for up to 10 h. [[K3 s. 153]] It is supplied as sublingual tablets and a transdermal patch. [[K3 s. 153]] µ analgesia is seen at low concentration, while as the dose increases the NOP effect becomes dominant and anti-analgesia develops. [[K3 s. 153]] CYP3A4 metabolism is followed by conjugation, and 70% passes into bile and the rest into urine. [[K3 s. 153]] Nausea and vomiting are severe and prolonged. [[K3 s. 153]]</li>
<li><b>Nalbuphine.</b> It is equipotent with morphine, and both respiratory depression and analgesia appear to show a ceiling effect. [[K3 s. 153]] Naloxone can reverse its effects. [[K3 s. 153]]</li></ul></section>

<section class="wrap blk ders-sec" id="a10b-p1"><h2>Part I · Multiple true/false</h2><p>Answer each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far10b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a10b-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Compare the onset of action of fentanyl and alfentanil. How do the durations of action of these two drugs and of remifentanil change when the infusion is prolonged? What are the consequences for postoperative analgesia and antagonism?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Fentanyl acts rapidly because of its high lipophilicity, and distribution ends the effect of a small intravenous dose. [[K3 s. 147]]</li>
<li>In alfentanil, the high non-ionised fraction at pH 7.4 explains its faster onset than fentanyl at equipotent doses. [[K3 s. 148]]</li>
<li>Tissue saturation with fentanyl, and infusion for sedation with alfentanil, prolong the duration of action. [[K3 s. 147–148]]</li>
<li>Remifentanil is used for co-induction with propofol, and because it is rapidly broken down by non-specific esterases, prolonging the infusion does not significantly change the context-sensitive half-time. [[K3 s. 149]]</li>
<li>No analgesic contribution is expected once remifentanil is stopped, and if hyperalgesia has developed the postoperative opioid requirement may increase. [[K3 s. 149]]</li>
<li>The effect of high-dose fentanyl may outlast that of naloxone, and a further dose or an infusion may be needed for antagonism. [[K3 s. 152]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw three parallel pathways. Mark distribution and tissue saturation for fentanyl, the non-ionised fraction and the infusion effect for alfentanil, and breakdown by esterases for remifentanil. [[K3 s. 147–149]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How does midazolam alter the elimination of alfentanil? [[K3 s. 148]] How is the effect of remifentanil on heart rate and blood pressure reversed? [[K3 s. 149]]</div></div></section>
<section class="wrap blk ders-sec" id="a10b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The conversion of codeine to morphine by CYP2D6 explains the variability in analgesia and toxicity. [[K3 s. 146]]</li>
<li>Tissue saturation prolongs the effect of fentanyl, while esterases keep breaking down remifentanil rapidly even when the infusion is prolonged. [[K3 s. 147]] [[K3 s. 149]]</li>
<li>First-pass metabolism separates systemic analgesia from antagonism in the gut in the oral oxycodone/naloxone combination. [[K3 s. 149–150]]</li>
<li>Norpethidine accumulates in renal failure and is associated with seizures. [[K3 s. 150]]</li>
<li>For tramadol and tapentadol, a history of seizures and concurrent antidepressants are important. [[K3 s. 151–152]]</li>
<li>The duration of action of naloxone may be shorter than that of the opioid it antagonises. [[K3 s. 152]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="10b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/10a">← 10a · Opioids: physiology, receptors and morphine</a><a href="#/dersler/farmakoloji/10c">Next: 10c · NSAIDs: mechanism of action, non-specific COX inhibitors and paracetamol →</a></nav></section>`
};
