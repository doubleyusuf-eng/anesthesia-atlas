VERI.sorular = VERI.sorular || {};
VERI.sorular['far02b-1'] = {
  no: 1, kok: 'Tissue distribution and the blood-brain barrier', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 15–16]]',
  onermeler: [
    { t: 'Dextran 70 stays in the plasma because of its molecular size.', d: true, n: 'It is too large to cross the vascular endothelium. [[K3 s. 15]]' },
    { t: 'Non-depolarising muscle relaxants must enter the muscle cell to act.', d: false, n: 'They pass from muscle capillaries into the surrounding tissue and act outside the cells. [[K3 s. 15]]' },
    { t: 'In the perfusion-based distribution model, the drug reaches fat before muscle.', d: false, n: 'Blood flow to fat is lower than that to muscle, so the drug reaches fat last. [[K3 s. 15–16]]' },
    { t: 'In meningitis, penicillin entry into the brain increases.', d: true, n: 'Inflammation makes the barrier more permeable, allowing penicillin to enter the brain and treat the infection. [[K3 s. 16]]' },
    { t: 'Glycopyrronium crosses the blood-brain barrier easily.', d: false, n: 'The charge carried by the quaternary nitrogen makes crossing difficult. [[K3 s. 16]]' },
  ],
};
VERI.sorular['far02b-2'] = {
  no: 2, kok: 'Placental transfer and drug levels in the fetus', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 16–18]]',
  onermeler: [
    { t: 'Increased protein binding in the mother speeds placental transfer.', d: false, n: 'When free drug in maternal blood falls, transfer slows. [[K3 s. 16]]' },
    { t: 'When fetal pH falls, the ionised fraction of bupivacaine in the fetus increases.', d: true, n: 'Back-transfer of the charged form is restricted and the fetal level may rise. [[K3 s. 17]]' },
    { t: 'The half-lives of pethidine and norpethidine may be prolonged up to threefold in the fetus.', d: true, n: 'In the fetus, the clearance of both compounds is reduced. [[K3 s. 17]]' },
    { t: 'Thiopental was detected in the umbilical artery within 30 seconds.', d: false, n: 'Thiopental was first detected in the umbilical vein. [[K3 s. 17]] The peak level in the artery occurs within 3 minutes of maternal injection. [[K3 s. 17]]' },
    { t: 'If the mother cannot metabolise suxamethonium, the amount crossing to the fetus may increase.', d: true, n: 'An inherited enzyme deficiency may keep the mother\'s drug level high. [[K3 s. 18]]' },
  ],
};
VERI.sorular['far02b-3'] = {
  no: 3, kok: 'Metabolic pathways, inherited differences and interactions', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 18–21]]',
  onermeler: [
    { t: 'Hydrolysis is a phase II reaction.', d: false, n: 'Hydrolysis, together with oxidation and reduction, is part of phase I. [[K3 s. 18]]' },
    { t: 'Multiple functional copies of the CYP2D6 gene may speed the conversion of codeine to morphine.', d: true, n: 'When all the copies are expressed, morphine is formed rapidly and side effects predominate. [[K3 s. 19]]' },
    { t: 'The rate of acetylation of isoniazid depends on the NAT2 isoenzyme.', d: true, n: 'Inherited NAT2 differences produce rapid and slow acetylator phenotypes. [[K3 s. 20]]' },
    { t: 'Hofmann degradation of cisatracurium depends on temperature and pH.', d: true, n: 'This breakdown in plasma occurs spontaneously. [[K3 s. 19]]' },
    { t: 'Cimetidine inhibits hepatic microsomal enzymes.', d: true, n: 'Cimetidine, which has an imidazole structure, can raise drug levels by inhibition. [[K3 s. 20–21]]' },
  ],
};

(function () {
  const nav = [['dagilim','Distribution'],['beyin','Blood-brain barrier'],['fetus','Transfer to the fetus'],['faz1','Phase I'],['faz2','Phase II and inheritance'],['enzim','Enzyme interactions'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  function sekil(ad, baslik, kaynak) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="a02b_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative depiction. ${kaynak}</p></div>`;
  }
  function tablo(basliklar, satirlar) {
    return `<div class="tbl-wrap"><table class="tbl a02b-tablo"><thead><tr>${basliklar.map(b => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map(([ad, metin]) => `<tr><th scope="row">${ad}</th><td>${metin}</td></tr>`).join('')}</tbody></table></div>`;
  }
  SAYFALAR['dersler/farmakoloji/02b'] = {
    grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 2 · Lesson 02b', baslik: 'Distribution and metabolism',
    lede: 'The plasma level of a drug may fall as it distributes to the tissues. [[K3 s. 15–16]] If a metabolite is as active as the parent drug, the plasma level of the parent drug does not show how long the effect will last. [[K3 s. 18]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="a02b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a02b-dagilim">
  <h2>Which tissue does the drug reach first?</h2>
  <p class="intro">Distribution is determined by regional blood flow together with molecular size, lipid solubility, ionisation and protein binding, which govern passage of the drug across membranes. [[K3 s. 15]]</p>
  <ul>
    <li>High blood flow: brain, lung, kidney, thyroid and adrenal gland. [[K3 s. 15]]</li>
    <li>Intermediate blood flow: muscle. [[K3 s. 15]]</li>
    <li>Very low blood flow: adipose tissue. [[K3 s. 15]]</li>
  </ul>
  ${sekil('perfuzyon','Order of distribution by blood flow','[[K3 s. 15–16]]')}
  <p>The three tissue groups in the figure form a model that explains why the plasma levels of drugs able to leave the plasma fall after administration. [[K3 s. 15–16]]</p>
  ${tablo(['Distribution','What determines the limit?'],[
    ['Confined to plasma','Dextran 70 is too large to cross the vascular endothelium. [[K3 s. 15]] The protein-bound fraction of warfarin is so large that the free amount able to leave the circulation is too small to measure. [[K3 s. 15]]'],
    ['Limited distribution','Bulky, polar, poorly lipid-soluble non-depolarising muscle relaxants pass from the blood into muscle tissue through fenestrated capillaries. [[K3 s. 15]] They act extracellularly without crossing the cell membrane. [[K3 s. 15]]'],
    ['Widespread','Lipid solubility is generally high. [[K3 s. 15]] If the molecule is small, weak drug-protein interactions do not limit distribution. [[K3 s. 15]] Adipose tissue retains amiodarone, the thyroid retains iodine and bone retains tetracyclines, removing these substances from the circulation. [[K3 s. 15]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-beyin">
  <h2>What crosses the blood-brain barrier?</h2>
  <p class="intro">The blood-brain barrier separates the circulation from the central nervous system both anatomically and functionally. [[K3 s. 16]]</p>
  ${sekil('bariyer','Three different patterns of passage at the same barrier','[[K3 s. 16]]')}
  <p>In the healthy barrier, the main routes of passage are active transport and facilitated diffusion. [[K3 s. 16]] The book gives glucose and insulin as examples of active, carrier-mediated passage. [[K3 s. 16]]</p>
  <div class="note plain"><b>Atlas note.</b> The book states that glucose is actively transported. Glucose crosses the blood-brain barrier by facilitated diffusion via GLUT1.</div>
  <ul>
    <li><b>Charge.</b> The charge on the quaternary nitrogen of glycopyrronium limits its passage across the barrier. [[K3 s. 16]] Atropine, a tertiary amine, can cause confusion or centrally mediated paradoxical bradycardia. [[K3 s. 16]]</li>
    <li><b>Transporters and enzymes.</b> ABC transporters protect the brain from toxins, some antibiotics and cytotoxic drugs. [[K3 s. 16]] Monoamine oxidase in the barrier converts monoamines to inactive metabolites during passage. [[K3 s. 16]]</li>
    <li><b>Physical damage.</b> If the barrier is disrupted, central neurotransmitters may enter the blood. [[K3 s. 16]] This may partly explain the marked circulatory disturbance seen in head injury and subarachnoid haemorrhage. [[K3 s. 16]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a02b-fetus">
  <h2>Transfer across the placenta to the fetus</h2>
  <p class="intro">The difference between maternal and fetal free drug concentrations, and placental blood flow, determine how quickly the two circulations equilibrate. [[K3 s. 16]]</p>
  ${sekil('plasenta','On which side is protein binding increased?','[[K3 s. 16]]')}
  <p>Adjacent syncytiotrophoblast and fetal capillary membranes initially separate maternal and fetal blood. These membranes later fuse. [[K3 s. 16]] A phospholipid membrane lets lipid-soluble molecules through more easily than polar ones. [[K3 s. 16]]</p>
  <p>The placenta is less selective than the blood-brain barrier. [[K3 s. 16]] Even drugs of moderate lipid solubility appear to cross easily and may be present in significant amounts in cord blood. [[K3 s. 16]] Fetal pH is lower, so protein binding may differ. [[K3 s. 16]] The fetus metabolises some drugs, and the rate of metabolism increases with maturation. [[K3 s. 16]]</p>
  <h3>At what stage of pregnancy does the risk arise?</h3>
  <ul>
    <li><b>Organogenesis.</b> Distinguish effects in the early first trimester in particular from effects at delivery. [[K3 s. 17]] Because of species differences, animal studies may not exclude the possibility of serious teratogenicity in humans. [[K3 s. 17]]</li>
    <li><b>Delayed effect.</b> A teratogenic effect may not be apparent for years. [[K3 s. 17]] The book gives stilboestrol use in pregnancy as an example, with daughters predisposed to ovarian cancer at puberty. [[K3 s. 17]]</li>
    <li><b>Treatment decision.</b> The book recommends assessing the safety of every drug, avoiding drugs throughout pregnancy where possible and, when necessary, choosing a drug with a long record of safe use. [[K3 s. 17]] In epilepsy, the risk of seizure-related fetal hypoxic damage requires antiepileptic treatment to continue, and with an artificial heart valve, anticoagulation must continue despite its risks. [[K3 s. 17]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> In the stilboestrol example the book mentions ovarian cancer. The classic association with intrauterine exposure is clear cell adenocarcinoma of the vagina or cervix in daughters.</div>
  <h3>Compare drugs at delivery</h3>
  <p>The drugs in the neonatal circulation depend on the type of analgesia and whether delivery is operative. [[K3 s. 17]] Small, lipid-soluble drugs reach higher concentrations than large polar molecules. [[K3 s. 17]]</p>
  ${tablo(['Drug','Passage and clinical significance'],[
    ['Bupivacaine','It is the most widely used local anaesthetic in epidural analgesia. [[K3 s. 17]] Its pKa is higher than that of lidocaine, so it is more ionised at physiological pH and crosses the placenta less readily. [[K3 s. 17]] If fetal pH falls further with placental insufficiency, the charged fraction increases and cannot return. [[K3 s. 17]] This ion trapping may bring the fetal level close to toxicity at delivery. [[K3 s. 17]]'],
    ['Pethidine','Pethidine, widely used for labour analgesia, is highly lipid-soluble and crosses to the fetus in significant amounts. [[K3 s. 17]] Its less lipophilic metabolite norpethidine may accumulate in the fetus, and levels peak about 4 hours after the first maternal intramuscular dose. [[K3 s. 17]] Low fetal clearance prolongs the half-life of both compounds up to threefold. [[K3 s. 17]]'],
    ['Thiopental','In experimental measurements, the drug was detected in the umbilical vein within 30 seconds of maternal injection. [[K3 s. 17]] In serial samples, the peak level in the umbilical artery, and therefore in the fetus, was reached within 3 minutes of maternal injection. [[K3 s. 17]] There is no evidence that the fetal outcome is affected when the interval from a sleep-inducing maternal dose to delivery is up to 20 minutes. [[K3 s. 17]]'],
    ['Non-depolarising agents','Because they are large and polar, they essentially do not cross the placenta and do not affect the fetal neuromuscular junction. [[K3 s. 18]]'],
    ['Suxamethonium','Very little crosses and the effect is usually small. [[K3 s. 18]] If an inherited enzyme deficiency in the mother impairs metabolism, the level in maternal blood may remain high and transfer may become significant. [[K3 s. 18]] If the fetus also carries the defect, some depolarising block may develop at the junction. [[K3 s. 18]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-faz1">
  <h2>Metabolism and phase I</h2>
  <p class="intro">Metabolism generally reduces activity and converts the drug to a more polar, water-soluble product that can pass into bile or urine, the main routes of excretion. [[K3 s. 18]]</p>
  ${sekil('etkinlik','Activity after conversion','[[K3 s. 18]]')}
  <p>For a prodrug, metabolic conversion is an intended part of treatment. [[K3 s. 18]] Enalaprilat is formed from enalapril, 6-monoacetylmorphine from diamorphine, and valdecoxib from parecoxib. [[K3 s. 18]]</p>
  <h3>What do the names of phase I enzymes tell us?</h3>
  <p>Phase I, also called functionalisation, is non-synthetic and comprises oxidation, reduction and hydrolysis. [[K3 s. 18]] In oxidation in particular, the non-specific mixed-function oxidases of the hepatic endoplasmic reticulum are involved. [[K3 s. 18]] When the reduced enzyme combines with carbon monoxide, it absorbs light most strongly at a wavelength of 450 nm. [[K3 s. 18]] The name P450 comes from this wavelength. [[K3 s. 18]]</p>
  <p>Amino acid sequence identity is 40% within a family and 55% within a subfamily. [[K3 s. 18]] The first number indicates the family (CYP1, CYP2), the letter the subfamily (CYP1A, CYP1B), and the last number the isoform (CYP1A1, CYP1A2). [[K3 s. 18]]</p>
  <p>P450 enzymes are also found in the intestinal mucosa, lung, brain and kidney. [[K3 s. 18]] The high local fluoride concentration produced in the kidney by CYP2E1 from methoxyflurane explains the renal failure associated with this drug. [[K3 s. 18]]</p>
  ${tablo(['Isoenzyme','Drugs it metabolises'],[
    ['CYP2B6','Propofol [[K3 s. 19]]'],
    ['CYP2C9','S-warfarin, losartan, parecoxib, propofol [[K3 s. 19]]'],
    ['CYP2C19','Clopidogrel, omeprazole, phenytoin, diazepam, losartan [[K3 s. 19]]'],
    ['CYP2D6','Metoprolol, flecainide, codeine [[K3 s. 19]]'],
    ['CYP2E1','Paracetamol, isoflurane, halothane, sevoflurane [[K3 s. 19]]'],
    ['CYP3A4','Vecuronium, lidocaine, alfentanil, fentanyl, midazolam, temazepam, diazepam [[K3 s. 19]]'],
    ['CYP3A5','Diazepam [[K3 s. 19]] and midazolam [[K3 s. 18]]']
  ])}
  <p>A drug may be metabolised by more than one isoenzyme. [[K3 s. 18]] For midazolam, look at both the CYP3A4 and CYP3A5 rows. [[K3 s. 18]]</p>
  <h3>Pathways other than P450</h3>
  ${tablo(['Site and pathway','Substrate, product or result'],[
    ['Mitochondria · monoamine oxidase','Breaks down adrenaline, noradrenaline and dopamine. [[K3 s. 19]] Genetic differences or exogenous inhibitors may raise circulating monoamines and cause serious cardiovascular effects. [[K3 s. 19]]'],
    ['Cytoplasm · alcohol dehydrogenase','Ethanol is converted to acetaldehyde, and acetaldehyde is then oxidised to acetic acid. [[K3 s. 19]] Alcohol dehydrogenase is easily saturated, so plasma ethanol rises rapidly as intake continues. [[K3 s. 19]]'],
    ['Tissue cytoplasm · esterases','In various tissues, including liver and muscle, they metabolise esters such as etomidate, aspirin, atracurium and remifentanil. [[K3 s. 19]]'],
    ['Lung · angiotensin-converting enzyme','Converts angiotensin I to angiotensin II and can also break down bradykinin. [[K3 s. 19]]'],
    ['Plasma','Cisatracurium breaks down spontaneously by Hofmann degradation, which depends on pH and temperature. [[K3 s. 19]] Suxamethonium is hydrolysed by plasma cholinesterase. [[K3 s. 19]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-faz2">
  <h2>Phase II and inherited differences</h2>
  <p class="intro">Phase II (conjugation, or the synthetic phase) increases the water solubility of the drug or metabolite and so facilitates excretion in bile or urine. [[K3 s. 19–20]]</p>
  ${sekil('konjugasyon','Which molecule undergoes conjugation?','[[K3 s. 19–20]]')}
  <p>The reactions mostly occur in the hepatic endoplasmic reticulum, and the lung may also contribute. [[K3 s. 20]] Acetylation in particular also occurs in the lung and spleen. [[K3 s. 20]] Because phase I is usually affected first in liver failure, lorazepam, which undergoes predominantly phase II metabolism, is less affected. [[K3 s. 20]]</p>
  ${tablo(['Conjugation','Example'],[
    ['Glucuronidation','Morphine and propofol [[K3 s. 19]]'],
    ['Sulphation','Quinol metabolite of propofol [[K3 s. 19]]'],
    ['Acetylation','Isoniazid and sulphonamides [[K3 s. 19]]'],
    ['Methylation','Catechol compounds such as noradrenaline [[K3 s. 19]]']
  ])}
  <h3>Why does the response to the same drug vary?</h3>
  <p>Inherited differences in enzyme structure alter metabolism. [[K3 s. 20]] In anaesthesia, differences in CYP2D6, plasma cholinesterase and acetylation are particularly important. [[K3 s. 20]]</p>
  <ul>
    <li><b>Codeine.</b> Other cytochromes also have variants, but the CYP2D6, CYP2C9 and CYP2C19 polymorphisms stand out clinically. [[K3 s. 18–19]] In some CYP2D6 variants, the metabolism of codeine is defective. [[K3 s. 19]] If multiple gene copies are all expressed, an ultra-rapid metaboliser converts codeine rapidly to morphine and may experience the side effects of morphine instead of the expected analgesia. [[K3 s. 19]]</li>
    <li><b>Suxamethonium.</b> Plasma cholinesterase is relatively non-specific. [[K3 s. 20]] In some autosomal recessive variants, hydrolysis is slow and muscle paralysis may be prolonged. [[K3 s. 20]] To distinguish the variants, the degree of in vitro inhibition by fluoride or the local anaesthetic dibucaine is compared. [[K3 s. 20]]</li>
    <li><b>Hydralazine and isoniazid.</b> In the liver, N-acetyltransferase type 2 (NAT2) acetylates these drugs. [[K3 s. 20]] Inherited isoenzyme differences cause rapid or slow acetylation and thus determine both the pharmacokinetic and pharmacodynamic profile. [[K3 s. 20]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a02b-enzim">
  <h2>Enzyme induction and inhibition</h2>
  <p class="intro">When hepatic microsomal enzyme activity changes, the plasma levels of drugs may also change. [[K3 s. 20]]</p>
  ${sekil('etkilesim','Change the pattern of alcohol use','[[K3 s. 20–21]]')}
  <p>Induction speeds the metabolism of the inducing drug itself and of other drugs. [[K3 s. 20]] Inhibition is seen particularly with drugs of imidazole structure such as cimetidine. [[K3 s. 20]]</p>
  ${tablo(['Drug group or agent','Effect on microsomal enzymes'],[
    ['Antibiotics','Rifampicin induces. [[K3 s. 21]] Metronidazole, isoniazid and chloramphenicol inhibit. [[K3 s. 21]]'],
    ['Alcohol','Chronic abuse induces; acute use inhibits. [[K3 s. 21]]'],
    ['Inhalational anaesthetics','Enflurane and halothane induce. [[K3 s. 21]]'],
    ['Barbiturates','Phenobarbital and thiopental induce. [[K3 s. 21]]'],
    ['Anticonvulsants','Phenytoin and carbamazepine induce. [[K3 s. 21]]'],
    ['Hormones','Glucocorticoids induce. [[K3 s. 21]]'],
    ['MAO inhibitors','Phenelzine and tranylcypromine inhibit. [[K3 s. 21]]'],
    ['H₂ antagonists','Cimetidine inhibits. [[K3 s. 21]]'],
    ['Other agents','Smoking induces. [[K3 s. 21]] Amiodarone and grapefruit juice inhibit. [[K3 s. 21]]']
  ])}
</section>
<section class="wrap blk ders-sec" id="a02b-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately and check your reasoning.</p>
  <div class="viz"><div data-viz="mtf" data-q="far02b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far02b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a02b-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Starting with suxamethonium given to the mother, describe how protein binding, placental transfer and inherited differences in metabolism affect the risk of fetal neuromuscular block.</b></p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li>Establish the general principle of transfer. Placental flow and the free drug gradient between the two sides determine the rate of equilibration. [[K3 s. 16]]</li>
    <li>Specify where protein binding occurs. High maternal protein binding slows transfer to the fetus, whereas high fetal protein binding increases it. [[K3 s. 16]]</li>
    <li>Return to the drug. Suxamethonium is hydrolysed by plasma cholinesterase and under usual conditions very little crosses to the fetus. [[K3 s. 18–19]]</li>
    <li>If the maternal enzyme is defective, hydrolysis may be slow, and a level that stays high in maternal blood may increase placental transfer. [[K3 s. 18]] [[K3 s. 20]]</li>
    <li>If the fetus has also inherited the defect, depolarising block may develop at the fetal neuromuscular junction. [[K3 s. 18]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw maternal blood, the placenta and fetal blood. Show the transfer of free drug with an arrow. At each end of the arrow, indicate the effect of the inherited enzyme defect on that side. [[K3 s. 16]] [[K3 s. 18]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which enzyme difference does dibucaine distinguish? [[K3 s. 20]] How does back-transfer of bupivacaine change when fetal pH falls? [[K3 s. 17]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a02b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>A drug able to leave the plasma distributes first to organs with high blood flow, then to muscle, and last to fat. [[K3 s. 15–16]]</li>
    <li>At the blood-brain barrier, molecular size, lipid solubility and barrier integrity affect passage. [[K3 s. 16]]</li>
    <li>The difference in free drug concentration drives placental transfer, and fetal acidosis can keep bupivacaine in the ionised form. [[K3 s. 16–17]]</li>
    <li>Metabolism can activate a prodrug. [[K3 s. 18]] For some drugs, conjugation occurs without phase I. [[K3 s. 19–20]]</li>
    <li>An inherited enzyme difference may speed the formation of morphine from codeine or slow the hydrolysis of suxamethonium. [[K3 s. 19–20]]</li>
    <li>Induction may lower the plasma drug level and inhibition may raise it. [[K3 s. 20]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/02a">← 02a · Absorption and routes of administration</a><a href="#/dersler/farmakoloji/02c">Next: 02c · Excretion, disease and the extremes of life →</a></nav>
</section>`
  };
})();
