VERI.sorular = VERI.sorular || {};
VERI.sorular['far12b-1'] = {
  no: 1, kagit: 'Paper A · Pharmacology', kok: 'Action and breakdown of suxamethonium', kaynak: '[[K3 s. 187]]',
  onermeler: [
    { t: 'Most of the first intravenous dose reaches the neuromuscular junction.', d: false, n: 'Because of rapid plasma hydrolysis, only 20% reaches the junction. [[K3 s. 187]]' },
    { t: 'Persistent depolarisation inactivates nearby voltage-sensitive sodium channels.', d: true, n: 'Local currents inactivate channels within 1–2 mm and interrupt conduction. [[K3 s. 187]]' },
    { t: 'Succinylmonocholine is a potent metabolite.', d: false, n: 'Succinylmonocholine, the first hydrolysis product, has only weak activity. [[K3 s. 187]]' },
    { t: 'Anticholinesterases deepen a partial Phase I block.', d: true, n: 'Anticholinesterases deepen a Phase I block but antagonise a Phase II block. [[K3 s. 187]]' },
    { t: 'Post-tetanic potentiation disappears in a partial Phase II block.', d: false, n: 'Post-tetanic potentiation is seen in Phase II, not in Phase I. [[K3 s. 187]]' },
  ],
};
VERI.sorular['far12b-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology', kok: 'Systemic effects of suxamethonium', kaynak: '[[K3 s. 187–189]]',
  onermeler: [
    { t: 'Bradycardia is often more severe after the second dose.', d: true, n: 'Bradycardia may become marked with a repeat dose, and atropine can prevent it. [[K3 s. 187]]' },
    { t: 'In paraplegia, the first six months are the period of particular risk for hyperkalaemia.', d: true, n: 'In paraplegia, the risk is particularly high in the first six months. In progressive muscle disease, the risk increases as more muscle becomes involved. [[K3 s. 188]]' },
    { t: 'The risk of reflux rises together with intragastric pressure.', d: false, n: 'Lower oesophageal sphincter tone also rises, so the risk of reflux does not increase. [[K3 s. 189]]' },
    { t: 'Concurrent thiopental can offset the rise in intraocular pressure.', d: true, n: 'With thiopental the pressure may remain unchanged or even fall. [[K3 s. 189]]' },
    { t: 'The likelihood of anaphylaxis is lower than with non-depolarising relaxants.', d: false, n: 'The book reports that anaphylaxis is about twice as likely with suxamethonium as with non-depolarising relaxants. [[K3 s. 189]]' },
  ],
};
VERI.sorular['far12b-3'] = {
  no: 3, kagit: 'Paper A · Pharmacology', kok: 'Malignant hyperthermia and suxamethonium apnoea', kaynak: '[[K3 s. 189–191]]',
  onermeler: [
    { t: 'The dibucaine number measures the amount of cholinesterase in plasma.', d: false, n: 'The number gives the percentage inhibition of the enzyme by dibucaine and thus helps identify the enzyme variant. [[K3 s. 191]]' },
    { t: 'Dantrolene blocks calcium release from the reticulum in striated muscle.', d: true, n: 'By binding to the ryanodine receptor, it uncouples excitation from contraction. [[K3 s. 190]]' },
    { t: 'Malignant hyperthermia can occur even if previous anaesthetics were uneventful.', d: true, n: 'Having had many previous anaesthetics does not exclude the possibility of malignant hyperthermia. [[K3 s. 189]]' },
    { t: 'A positive response to caffeine alone on muscle biopsy places the patient in the equivocal group.', d: true, n: 'A person who responds to only one of the two agents is classified as MHE. [[K3 s. 190]]' },
    { t: 'Eu:Es and Eu:Eu can give the same dibucaine number.', d: true, n: 'The number is 80 in both, but with Eu:Es the duration of block is prolonged. [[K3 s. 191]]' },
  ],
};

const A12B_NAV = [['blok','Block and breakdown'],['etki','Systemic effects'],['mh','Malignant hyperthermia'],['tedavi','Dantrolene'],['apne','Prolonged block'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/12b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 12 · Lesson 12b', baslik: 'Depolarising muscle relaxants',
  lede: 'Suxamethonium relaxes muscle rapidly and briefly. [[K3 s. 186]] The action begins at the junction, while its duration is largely determined by hydrolysis in plasma. [[K3 s. 187]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A12B_NAV.map(([id,ad],i) => `<button type="button" data-scroll="a12b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12b-blok">
<h2>Block at the junction, breakdown in plasma</h2>
<p class="intro">Introduced in 1952, suxamethonium had the advantage over tubocurarine of producing profound relaxation rapidly and for a short time. [[K3 s. 186]]</p>
<div class="viz"><div class="viz-head"><h3>How does depolarisation interrupt conduction?</h3></div><div data-viz="a12b_kavsak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Arrows show the net movement of the drug. [[K3 s. 187]]</p></div>
<ul class="ozet">
<li><b>Structure and presentation.</b> Think of the molecule as two acetylcholine (ACh) molecules joined back to back through their acetyl groups. [[K3 s. 186]] The colourless solution contains 50 mg/mL and is stored at 4 °C. [[K3 s. 186]]</li>
<li><b>Use.</b> It gives rapid relaxation in rapid sequence induction. [[K3 s. 186–187]] It has also been used by infusion for short surgical procedures. [[K3 s. 187]]</li>
<li><b>Onset.</b> The drug stimulates the nicotinic ACh receptor and depolarises the membrane. [[K3 s. 187]] Plasma cholinesterase (pseudocholinesterase) is found in the liver and plasma, not at the junction. [[K3 s. 187]] Depolarisation therefore lasts longer than that produced by ACh. [[K3 s. 187]]</li>
<li><b>Loss of conduction.</b> Local currents generated by the sustained depolarisation inactivate voltage-sensitive Na⁺ channels within 1–2 mm. [[K3 s. 187]] When this area can no longer conduct a new action potential, the muscle relaxes. [[K3 s. 187]]</li>
<li><b>Termination.</b> Because of rapid hydrolysis, only 20% of the first intravenous dose reaches the junction. [[K3 s. 187]] When the plasma concentration falls, the gradient reverses and conduction at the junction recovers. [[K3 s. 187]]</li>
<li><b>Metabolites.</b> The first hydrolysis yields choline and the weakly active succinylmonocholine. [[K3 s. 187]] The same enzyme breaks succinylmonocholine down to succinic acid and choline. [[K3 s. 187]] Because of this rapid metabolism, less than 10% of the drug is excreted in urine. [[K3 s. 187]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book names the molecule moving away from the junction when the gradient reverses as ACh. Here, the molecule returning from the junction to plasma is suxamethonium.</div>
<h3>Response to stimulation in a partial block</h3>
<p>An initial Phase I block can turn into Phase II with additional doses. [[K3 s. 187]] Phase II resembles a non-depolarising block, but its mechanism is thought to be different and probably presynaptic. [[K3 s. 187]]</p>
<div class="tbl-wrap"><table class="tbl a12b-faz"><thead><tr><th>Criterion</th><th>Phase I</th><th>Phase II / non-depolarising</th></tr></thead><tbody>
<tr><th>Single twitch</th><td>Decreases</td><td>Decreases [[K3 s. 187]]</td></tr>
<tr><th>Train-of-four (T₄:T₁)</th><td>&gt; 0.7</td><td>&lt; 0.7 [[K3 s. 187]]</td></tr>
<tr><th>1 Hz stimulation</th><td>Response is sustained</td><td>Fade [[K3 s. 187]]</td></tr>
<tr><th>Post-tetanic potentiation</th><td>Absent</td><td>Present [[K3 s. 187]]</td></tr>
<tr><th>Anticholinesterase</th><td>Block deepens</td><td>Block is antagonised [[K3 s. 187]]</td></tr>
</tbody></table></div></section>
<section class="wrap blk ders-sec" id="a12b-etki">
<h2>Potassium efflux and other systemic effects</h2>
<p class="intro">Depolarisation moves K⁺ out of the cell. [[K3 s. 188]] In healthy people, serum K⁺ rises only slightly. In patients with extensive burns or neuromuscular disease, sudden K⁺ release can cause cardiac arrest. [[K3 s. 188]]</p>
<div class="viz"><div class="viz-head"><h3>In which situations does the K⁺ response change?</h3></div><div data-viz="a12b_potasyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Arrows show K⁺ efflux. Receptor and ion numbers are schematic. [[K3 s. 188]]</p></div>
<p>Extrajunctional ACh receptors proliferating on the muscle surface carry the fetal γ subunit instead of the adult ε. [[K3 s. 188]] When stimulated, they release K⁺ into the circulation. [[K3 s. 188]]</p>
<ul class="ozet">
<li><b>Timing of risk.</b> With burns &gt; 10%, the risk begins about 24 hours after injury and can last up to 18 months. [[K3 s. 188]] In paraplegia, the first 6 months are particularly risky. [[K3 s. 188]] In progressive muscle disease the risk persists and increases with the amount of muscle involved. [[K3 s. 188]] Immobility due to trauma carries a risk by a similar mechanism. [[K3 s. 188]]</li>
<li><b>Renal failure.</b> On its own it does not increase the risk of a sudden hyperkalaemic response. [[K3 s. 188]] In acute failure, however, a severely abnormal baseline serum K⁺ level can increase the risk of arrhythmia. [[K3 s. 188]]</li>
<li><b>Rhythm.</b> Muscarinic stimulation at the sinus node can cause sinus or nodal bradycardia and ventricular arrhythmias. [[K3 s. 187]] Bradycardia often worsens with the second dose, is often more marked in children, and can be prevented with atropine. [[K3 s. 187]]</li>
<li><b>Myalgia.</b> It is seen most often in young women who mobilise early after surgery. [[K3 s. 188]] Pretreatment with a small dose of a non-depolarising relaxant (for example vecuronium), diazepam or dantrolene has had limited success. [[K3 s. 188]]</li>
<li><b>Eye.</b> Intraocular pressure, normally 10–15 mmHg, rises by about 10 mmHg for a few minutes, which is important in patients with a perforated globe. [[K3 s. 189]] The mechanism is partly explained: tonic myofibrils contract and choroidal vessels dilate transiently. [[K3 s. 189]] With concurrent thiopental the pressure may remain unchanged or even fall. [[K3 s. 189]]</li>
<li><b>Stomach.</b> Intragastric pressure rises by about 10 cmH₂O. [[K3 s. 189]] Lower oesophageal sphincter tone also increases, so the risk of reflux does not rise. [[K3 s. 189]]</li>
<li><b>Anaphylaxis.</b> It occurs in about 1 in 10000 administrations, and the likelihood is twice that with non-depolarising relaxants. [[K3 s. 189]] Other important complications are malignant hyperthermia and prolonged block. [[K3 s. 189]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a12b-mh">
<h2>Malignant hyperthermia: from rigidity to heat production</h2>
<p class="intro">In malignant hyperthermia (MH), excessive Ca²⁺ flux through the abnormal RYR1 channel causes generalised muscle rigidity. [[K3 s. 189]]</p>
<div class="viz"><div class="viz-head"><h3>Where is Ca²⁺ released from, and where is ATP consumed?</h3></div><div data-viz="a12b_kalsiyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 189]]</p></div>
<ul class="ozet">
<li><b>Predisposition.</b> Inheritance is autosomal dominant, and in the United Kingdom the incidence is 1 in 50000–70000. [[K3 s. 189]] Of cases, 62% are male and 38% female. [[K3 s. 189]] It can also occur in people who have had many uneventful anaesthetics. [[K3 s. 189]]</li>
<li><b>Channel.</b> The mechanism is incompletely understood. MH is closely associated with the RYR1 channel, which is encoded on chromosome 19 and lies in the sarcoplasmic reticulum membrane. [[K3 s. 189]] Of the isoforms encoded by three separate genes, RYR1 is found mainly in skeletal muscle, RYR2 in the heart and RYR3 in the brain. [[K3 s. 189]]</li>
<li><b>Energy cost.</b> Normally, the release of stored Ca²⁺ into the cytoplasm through the main channel, RYR1, initiates contraction. [[K3 s. 189]] Pumping the excessively released Ca²⁺ back increases ATP consumption, and therefore CO₂, heat and lactate production. [[K3 s. 189]] Eventually, cell breakdown causes myoglobinaemia and hyperkalaemia. [[K3 s. 189]]</li>
<li><b>Diagnosis.</b> The muscle biopsy specimen is tested for its response to 2% halothane and caffeine (2 mmol/L). [[K3 s. 190]] Patients are classified as susceptible (MHS) if both responses are positive, equivocal (MHE) if only one is positive, and non-susceptible (MHN) if both are negative. [[K3 s. 190]]</li>
<li><b>Choice of drugs.</b> The drugs the book regards as safe are opioids, thiopental, propofol, etomidate, ketamine, benzodiazepines, atropine, local anaesthetics and N₂O. [[K3 s. 190]] The book recommends referral of suspected cases in the United Kingdom to the MH investigation unit in Leeds. [[K3 s. 190]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a12b-tedavi">
<h2>Treatment of malignant hyperthermia and dantrolene</h2>
<p class="intro">Dantrolene binds to the ryanodine receptor in striated muscle and blocks Ca²⁺ release from the reticulum, thereby uncoupling electrical excitation from contraction. [[K3 s. 190]]</p>
<div class="viz"><div class="viz-head"><h3>Where in the muscle does each of the two drugs act?</h3></div><div data-viz="a12b_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative drug comparison. [[K3 s. 187]] [[K3 s. 190]]</p></div>
<ul class="ozet">
<li><b>Dose in suspected MH.</b> The book's treatment summary describes intravenous dantrolene in 1 mg/kg increments up to 10 mg/kg. [[K3 s. 189]] In the detailed drug chapter the starting dose is 2.5 mg/kg, and 1 mg/kg is given every 5 minutes until the metabolic features begin to improve. [[K3 s. 190]] No firm upper limit is stated here, but there is very little additional benefit above 10 mg/kg. [[K3 s. 190]]</li>
<li><b>Concurrent treatment.</b> For aggressive cooling, the bladder and, if open, the peritoneum are lavaged with ice-cold saline. [[K3 s. 189]] Biochemical and haematological abnormalities are corrected. [[K3 s. 189]] Because MH can recur, treatment is continued in intensive care until the signs have completely resolved. [[K3 s. 189]]</li>
<li><b>Outcome.</b> Before dantrolene came into use in 1979, mortality could reach 70%. [[K3 s. 189]] The book reports mortality with treatment below 5%. [[K3 s. 189]]</li>
<li><b>Indications.</b> Treatment and prophylaxis of MH, neuroleptic malignant syndrome, chronic spasticity of voluntary muscle and ecstasy poisoning. [[K3 s. 190]]</li>
<li><b>Presentation.</b> It is available as capsules and as vials containing orange powder. [[K3 s. 190]] Each vial contains 20 mg dantrolene, 3 g mannitol and sodium hydroxide. [[K3 s. 190]] The solution made up with 60 mL water has a pH of 9.5. [[K3 s. 190]] Extravasation causes marked irritation, and because of the mannitol, intravenous administration is followed by diuresis. [[K3 s. 190]]</li>
<li><b>Selectivity.</b> Vascular smooth muscle and cardiac muscle are generally unaffected because they do not rely primarily on stored Ca²⁺ release for contraction. [[K3 s. 190]] Dantrolene does not alter the muscle action potential and generally has very little effect on the clinical duration of action of non-depolarising relaxants. [[K3 s. 190]]</li>
<li><b>Side effects.</b> Weakness of skeletal muscle can lead to respiratory failure. [[K3 s. 190]] Chronic use is associated with hepatitis and pleural effusion. [[K3 s. 190]]</li>
<li><b>Kinetics.</b> Oral bioavailability is variable, and about 85% is bound to albumin in plasma. [[K3 s. 190]] It is metabolised in the liver and excreted in urine. [[K3 s. 190]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a12b-apne">
<h2>Prolonged block and the dibucaine number</h2>
<p class="intro">Inherited or acquired low plasma cholinesterase activity can prolong a suxamethonium block. [[K3 s. 190]] The dibucaine number helps identify the inherited enzyme variant. [[K3 s. 191]]</p>
<div class="viz"><div class="viz-head"><h3>Same dibucaine number, different duration of block?</h3></div><div data-viz="a12b_dibukain"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Inhibition measured with benzoylcholine. Eu:Eu is shown with every selection for comparison. [[K3 s. 191]]</p></div>
<ul class="ozet">
<li><b>Genetics.</b> Single amino acid changes can alter enzyme activity. [[K3 s. 190]] At a single locus on chromosome 3, the usual (Eu), dibucaine-resistant atypical (Ea), silent (Es, no enzyme) and fluoride-resistant (Ef) alleles give rise to 10 genotypes. [[K3 s. 190–191]]</li>
<li><b>Duration.</b> 96% of the population are Eu homozygotes and metabolise the drug rapidly. [[K3 s. 190]] Heterozygosity occurs in up to 4%, and the block may be prolonged by up to 10 minutes. [[K3 s. 190]] With very rare genotypes the block can last several hours. [[K3 s. 190–191]]</li>
<li><b>Support.</b> Sedation and ventilation can be provided until spontaneous resolution. [[K3 s. 191]] As another option, the book states that the block can be reversed with fresh frozen plasma, which supplies the enzyme. [[K3 s. 191]]</li>
<li><b>Measurement.</b> Dibucaine (cinchocaine), an amide-type local anaesthetic, inhibits the normal enzyme more strongly than the variants. [[K3 s. 191]] With benzoylcholine as substrate and dibucaine at 10⁻⁵ mol/L, inhibition is 80% for Eu:Eu and 20% for Ea:Ea. [[K3 s. 191]] Other measurable values lie in the range 20–80%. [[K3 s. 191]] This percentage is called the dibucaine number; this test does not measure the amount of enzyme in plasma. [[K3 s. 191]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl a12b-gen"><caption>Frequency by genotype, prolongation of block (+ signs) and dibucaine number. [[K3 s. 191]]</caption>
<thead><tr><th>Genotype</th><th>Frequency</th><th>Block</th><th>Dibucaine number</th></tr></thead><tbody>
${[['Eu:Eu','%96','Normal','80'],['Eu:Ea','1:25','+','60'],['Eu:Es','1:90','+','80'],['Eu:Ef','1:200','+','75'],['Ea:Ea','1:2800','++++','20'],['Ea:Ef','1:20000','++','50'],['Es:Ea','1:29000','++++','20'],['Es:Es','1:100000','++++','−'],['Ef:Es','1:150000','++','60'],['Ef:Ef','1:154000','++','70']].map(([g,f,b,d])=>`<tr><th scope="row">${g}</th><td>${f}</td><td>${b}</td><td>${d}</td></tr>`).join('')}
</tbody></table></div>
<h3>Acquired factors that can reduce activity</h3><ul class="ozet">
<li>Pregnancy, liver disease, renal or cardiac failure, thyrotoxicosis and cancer. [[K3 s. 191]]</li>
<li>Drugs may act directly or as substrates or inhibitors of acetylcholinesterase. [[K3 s. 191]] The book lists metoclopramide, ketamine, oral contraceptives, lithium, lidocaine, ester-type local anaesthetics, cytotoxic agents, edrophonium, neostigmine and trimetaphan. [[K3 s. 191]]</li></ul></section>

<section class="wrap blk ders-sec" id="a12b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="far12b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a12b-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How does suxamethonium produce a block? If the block lasts longer than expected, how would you explain this, how would you interpret the dibucaine number, and how would you support the patient?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Nicotinic receptor stimulation sustains depolarisation, nearby Na⁺ channels are inactivated, and a new action potential cannot be conducted. [[K3 s. 187]]</li>
<li>The duration of block depends on hydrolysis in plasma. [[K3 s. 187]] Genetic variants or acquired causes can reduce enzyme activity. [[K3 s. 190–191]]</li>
<li>The dibucaine number is the percentage inhibition: 80 in Eu:Eu and 20 in Ea:Ea. [[K3 s. 191]] It does not show the amount of enzyme. [[K3 s. 191]]</li>
<li>Sedation and ventilation can be provided until spontaneous recovery. [[K3 s. 191]] The book also mentions fresh frozen plasma as a source of enzyme. [[K3 s. 191]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw the plasma and the junction. Mark the part of the first dose that reaches the junction, the zone of depolarisation, and the direction of the gradient after plasma hydrolysis. [[K3 s. 187]]</div><div class="note plain"><b>Possible follow-up questions.</b> How would you distinguish Phase I from Phase II with 1 Hz stimulation? [[K3 s. 187]] Why does the K⁺ response change in burns? [[K3 s. 188]] Which step does dantrolene affect in MH? [[K3 s. 189–190]]</div></div></section>
<section class="wrap blk ders-sec" id="a12b-ozet"><h2>Summary</h2><ul class="ozet">
<li>20% of the first intravenous dose reaches the junction, and the rate of hydrolysis determines the duration of block. [[K3 s. 187]]</li>
<li>Proliferation of extrajunctional receptors predisposes to sudden, severe hyperkalaemia. [[K3 s. 188]]</li>
<li>In MH, excessive Ca²⁺ release leads to rigidity, and pumping Ca²⁺ back increases ATP consumption. [[K3 s. 189]] Dantrolene blocks the release. [[K3 s. 190]]</li>
<li>The dibucaine number helps assess the genetic variant, and the same number can be seen with different durations of block. [[K3 s. 191]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/12a">← 12a · Neuromuscular junction and block monitoring</a><a href="#/dersler/farmakoloji/12c">Next: 12c · Non-depolarising muscle relaxants →</a></nav></section>`,
};
