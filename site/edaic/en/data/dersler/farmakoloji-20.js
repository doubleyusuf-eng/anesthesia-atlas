/* Farmakoloji · Bölüm 20: Bağırsak üzerine etkili ilaçlar (K3 s. 306–312, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far20-1'] = {
  no: 1, kok: 'Antacids and H₂ receptor antagonists', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 306–308]]',
  onermeler: [
    { t: '30 mL of 0.3 M sodium citrate given before caesarean section has a limited duration of action, so it should be given less than 10 minutes before surgery.', d: true, n: 'True. It is often given together with ranitidine to reduce gastric acidity, and it acts rapidly. [[K3 s. 306]]' },
    { t: 'Aluminium-containing antacids cause diarrhoea, whereas magnesium-containing antacids cause constipation.', d: false, n: 'False. The reverse is true: aluminium-containing antacids cause constipation (and have a slower onset), whereas magnesium-containing ones cause diarrhoea. [[K3 s. 306]]' },
    { t: 'Cimetidine inhibits hepatic cytochrome P450 and slows the metabolism of lidocaine, diazepam and warfarin.', d: true, n: 'True. It also slows the metabolism of propranolol, phenytoin, TCAs and aminophylline. [[K3 s. 307]]' },
    { t: 'Cimetidine markedly increases lower oesophageal sphincter tone.', d: false, n: 'False. There is no change in gastric emptying time or lower oesophageal sphincter tone. [[K3 s. 307]]' },
    { t: 'Like cimetidine, ranitidine causes marked antiandrogenic side effects.', d: false, n: 'False. It has no antiandrogenic effects; gynaecomastia, impotence and a reduced sperm count are features of cimetidine. [[K3 s. 307–308]]' },
  ],
};
VERI.sorular['far20-2'] = {
  no: 2, kok: 'Proton pump inhibitors (omeprazole)', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 308–309]]',
  onermeler: [
    { t: 'Omeprazole is stable in gastric acid, so it is rapidly absorbed in the stomach without a protective coating.', d: false, n: 'False. Because it is broken down in gastric acid, it is prepared as capsules containing enteric-coated granules so that absorption takes place in the small intestine. [[K3 s. 309]]' },
    { t: 'Omeprazole irreversibly blocks the K⁺/H⁺ ATPase in the parietal cell membrane.', d: true, n: 'True. By blocking the final common pathway of gastric acid secretion, it produces complete achlorhydria. [[K3 s. 308]]' },
    { t: 'Esomeprazole is a pure preparation containing only the R-enantiomer of omeprazole.', d: false, n: 'False. Esomeprazole contains only the S-enantiomer; omeprazole is a racemic mixture of the R- and S-enantiomers. [[K3 s. 308]]' },
    { t: 'Omeprazole therapy may be ineffective in CYP2C19*17 ultra-rapid metabolisers.', d: true, n: 'True. The CYP2C19*3 allele, associated with slow metabolism, occurs in up to 20% of people of Asian ancestry. [[K3 s. 309]]' },
    { t: 'Omeprazole may reduce the antiplatelet effect of clopidogrel by adversely affecting its metabolism to the active form.', d: true, n: 'True. Of all PPIs, it is the most potent CYP2C19 inhibitor. [[K3 s. 309]]' },
  ],
};
VERI.sorular['far20-3'] = {
  no: 3, kok: 'Prokinetics and mucosal protectants', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 309–311]]',
  onermeler: [
    { t: 'The stimulation of gastric muscarinic receptors by metoclopramide cannot be blocked by atropine.', d: false, n: 'False. In addition to peripheral D₂ antagonism, it selectively stimulates gastric muscarinic receptors, and this effect can be blocked by atropine. [[K3 s. 309]]' },
    { t: 'Metoclopramide increases plasma cholinesterase activity in vitro.', d: false, n: 'False. In vitro it inhibits plasma cholinesterase activity and may prolong the effects of drugs metabolised by this enzyme. [[K3 s. 309–310]]' },
    { t: 'Metoclopramide may cause acute hypertension in patients with phaeochromocytoma.', d: true, n: 'True. Acute conduction disturbances may also develop after rapid IV administration. [[K3 s. 309]]' },
    { t: 'Sucralfate may reduce the absorption of ciprofloxacin, warfarin, phenytoin and H₂ antagonists through direct binding.', d: true, n: 'True. In patients with renal impairment or on dialysis, however, aluminium absorption is increased. [[K3 s. 310]]' },
    { t: 'Misoprostol increases uterine tone and may trigger miscarriage.', d: true, n: 'True. Menorrhagia and vaginal bleeding have also been reported with misoprostol, a PGE₁ analogue. [[K3 s. 310–311]]' },
  ],
};

const A20_NAV = [
  ['antasit', 'Antacids & Physiology'], ['h2', 'H₂ Antagonists'],
  ['ppi', 'PPI (Omeprazole)'], ['prokinetik', 'Prokinetics'],
  ['mukoza', 'Mucosal Protectants'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/20'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 20', baslik: 'Drugs acting on the gut',
  lede: 'This chapter covers antacids that neutralise gastric acidity, H₂ receptor antagonists and proton pump inhibitors that reduce acid secretion, gastric motility drugs and mucosal protectants. [[K3 s. 306–311]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A20_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a20-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a20-antasit">
  <h2>Antacids and the physiology of gastric secretion</h2>
  <p class="intro">Gastrin and ACh stimulate parietal cells both directly and indirectly via paracrine histamine release; the main stimulus is histamine, which raises cAMP. [[K3 s. 306]]</p>
  <div class="viz"><div class="viz-head"><h3>Acid secretion in the parietal cell and drug targets</h3></div><div data-viz="a20_pariyetal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative secretion pathways. [[K3 s. 306–308]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Antacid groups</span><ul class="ozet" style="margin-top:8px">
      <li>By neutralising gastric acidity they relieve symptoms of dyspepsia and gastro-oesophageal reflux; although they support ulcer healing, they are less effective than other treatments. [[K3 s. 306]]</li>
      <li><b>Antacids containing aluminium or magnesium.</b> Little is absorbed, and their low water solubility prolongs their action while they remain in the stomach. Aluminium is slower acting, causes constipation and reduces the absorption of drugs such as tetracycline by forming complexes with them; magnesium causes diarrhoea. [[K3 s. 306]]</li>
      <li><b>Sodium bicarbonate and sodium citrate.</b> They are water soluble and have a faster onset than Al/Mg antacids; they are absorbed systemically and can cause metabolic alkalosis if taken in excess. Sodium bicarbonate reacts with acid to release CO₂ and causes belching. [[K3 s. 306]]</li>
      <li><b>Before caesarean section.</b> 30 mL of 0.3 M sodium citrate is often used together with ranitidine to reduce gastric acidity; because its duration of action is limited, it should be given less than 10 minutes before surgery. [[K3 s. 306]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Physiology of gastric secretion</span><ul class="ozet" style="margin-top:8px">
      <li>Gastrin, secreted from G cells of the antral mucosa, and ACh, released from parasympathetic postganglionic fibres, stimulate the parietal cell to secrete H⁺ via gastrin and muscarinic receptors. [[K3 s. 306]]</li>
      <li>Gastrin and ACh also stimulate neighbouring paracrine cells to produce and release histamine. [[K3 s. 306]]</li>
      <li>The main stimulus for acid secretion is activation of the histamine receptor; histamine increases cAMP and acid secretion in the parietal cell. [[K3 s. 306]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a20-h2">
  <h2>H₂ receptor antagonists</h2>
  <p class="intro">Cimetidine and ranitidine block parietal cell H₂ receptors, raising gastric pH and reducing secretion volume (lower oesophageal sphincter (LOS) tone and gastric emptying are unchanged); nizatidine and famotidine are newer agents with increased potency. [[K3 s. 307–308]]</p>
  <ul class="ozet">
    <li>Cimetidine has an imidazole structure and has antiandrogenic effects. [[K3 s. 307]]</li>
    <li>Ranitidine, nizatidine and famotidine do not inhibit hepatic CYP450. [[K3 s. 307–308]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does the choice of H₂ antagonist affect hepatic metabolism?</h3></div><div data-viz="a20_h2_kars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative CYP450 activity. [[K3 s. 307–308]]</p></div>
  <ul class="ozet">
    <li><b>Common uses.</b> They are used in peptic ulcer, reflux oesophagitis, Zollinger–Ellison syndrome and preoperatively when there is a risk of aspiration; cimetidine has not been shown to be useful in active haematemesis. [[K3 s. 307–308]]</li>
    <li><b>Cimetidine.</b> It is the only H₂ antagonist with an imidazole structure. Bradycardia and hypotension develop after rapid IV administration. Confusion, hallucinations and seizures are generally seen only when renal impairment leads to high plasma levels. [[K3 s. 307]] Low-grade aspiration of gastric contents that are no longer acidic increases the risk of hospital-acquired pulmonary infection in ventilated critically ill patients. Through its antiandrogenic effect it causes gynaecomastia, impotence and reduced sperm count in men; by inhibiting CYP450 it slows the metabolism of lidocaine, propranolol, diazepam, phenytoin, TCAs, warfarin and aminophylline. Up to 60% of an oral dose is metabolised by CYP450. It is well absorbed from the small intestine (oral bioavailability about 60%), is 20% protein bound, and about 50% is excreted unchanged in the urine. [[K3 s. 307]]</li>
    <li><b>Ranitidine, nizatidine, famotidine.</b> Ranitidine is more potent than cimetidine and is often preferred because it does not inhibit CYP450; it is widely used with antibiotics for <i>H. pylori</i> eradication and in labour, with no apparent harmful effect on the fetus or the progress of labour. [[K3 s. 307–308]] Rapid IV administration may cause arrhythmia; although there is no firm evidence, it should be avoided in porphyria. It has no antiandrogenic effect; it rarely causes thrombocytopenia, leucopenia, reversible liver function test abnormalities and anaphylaxis. Nizatidine and famotidine are newer agents with increased potency that do not inhibit CYP450. [[K3 s. 308]] Ranitidine is well absorbed, is 15% protein bound, undergoes more first-pass metabolism than cimetidine (oral bioavailability about 50%), and 50% of the dose is excreted unchanged in the urine. [[K3 s. 308]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Parameter</th><th>Cimetidine</th><th>Ranitidine</th></tr></thead>
    <tbody>
      <tr><td>Oral bioavailability</td><td>~60% (well absorbed from the small intestine)</td><td>~50% (well absorbed, more first-pass metabolism)</td></tr>
      <tr><td>Hepatic metabolism</td><td>Partial (up to 60% of an oral dose, CYP450)</td><td>Partial</td></tr>
      <tr><td>Protein binding</td><td>20%</td><td>15%</td></tr>
      <tr><td>CYP450 inhibition</td><td>Yes</td><td>No</td></tr>
      <tr><td>Dose excreted unchanged in urine</td><td>~50%</td><td>50%</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> The book describes ranitidine as in widespread use; because of concerns about NDMA impurity, earlier ranitidine products were withdrawn from the market in the past, and its licensing status varies by country and over time.</div>
</section>

<section class="wrap blk ders-sec" id="a20-ppi">
  <h2>Proton pump inhibitors: omeprazole</h2>
  <p class="intro">Omeprazole, which has one chiral centre, is given as the R/S racemic mixture, or as esomeprazole, which contains only the S-enantiomer. [[K3 s. 308]]</p>
  <ul class="ozet">
    <li>Oral omeprazole reaches the small intestine as enteric-coated granules. [[K3 s. 309]]</li>
    <li>After hepatic metabolism, 80% of the inactive metabolites are excreted in the urine and 20% in the bile. [[K3 s. 309]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does omeprazole stop ion exchange at the proton pump?</h3></div><div data-viz="a20_ppi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative membrane section. [[K3 s. 308–309]]</p></div>
  <ul class="ozet">
    <li><b>Use and mechanism.</b> In addition to the indications for ranitidine, it is given orally or IV when H₂ blockade is inadequate. By irreversibly blocking K⁺/H⁺ ATPase it produces complete achlorhydria; LOS tone and gastric emptying are unchanged. [[K3 s. 308]]</li>
    <li><b>Interactions and side effects.</b> It has limited CYP450 inhibition; although close monitoring is advised with warfarin and phenytoin, their effects are rarely potentiated, and the effects of diazepam may be increased. Rash and GI upset are rare. As the most potent CYP2C19 inhibitor, it may reduce clopidogrel activation; the book lists pantoprazole and esomeprazole as alternatives. [[K3 s. 308–309]]</li>
    <li><b>Kinetics.</b> Because it breaks down in the stomach, it is given in capsules containing enteric-coated granules; it is a prodrug activated in the parietal cell. CYP2C19 and, to a lesser extent, CYP3A4 convert it to inactive metabolites, of which 80% are excreted in urine and 20% in bile. CYP2C19*17 is associated with ultra-rapid metabolism, which may make treatment ineffective. CYP2C19*3 is associated with slow metabolism and occurs in up to 20% of people of Asian ancestry. [[K3 s. 309]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book also lists esomeprazole as an alternative in the clopidogrel interaction; in clinical practice both omeprazole and esomeprazole are avoided with clopidogrel and pantoprazole is preferred.</div>
</section>

<section class="wrap blk ders-sec" id="a20-prokinetik">
  <h2>Drugs affecting gastric motility</h2>
  <p class="intro">Metoclopramide and domperidone are dopamine antagonists; the central antiemetic effects of metoclopramide are covered in <a href="#/dersler/farmakoloji/19a">Lesson 19a</a>. [[K3 s. 309–310]]</p>
  <ul class="ozet">
    <li>Metoclopramide acts through peripheral D₂ antagonism and gastric muscarinic stimulation. [[K3 s. 309]]</li>
    <li>Domperidone does not cross the blood–brain barrier. It is less likely to cause extrapyramidal effects. [[K3 s. 310]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does metoclopramide affect the stomach inlet and outlet?</h3></div><div data-viz="a20_motilite"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative gastric section. [[K3 s. 309–310]]</p></div>
  <ul class="ozet">
    <li><b>Mechanism of metoclopramide.</b> Although it has no local anaesthetic property, it is structurally similar to procainamide. In addition to peripheral D₂ antagonism, it selectively stimulates gastric muscarinic receptors, which can be blocked by atropine; LOS tone increases, the pylorus relaxes, and gastric secretion is unchanged. [[K3 s. 309]]</li>
    <li><b>Effects and kinetics of metoclopramide.</b> Akinesia and oculogyric crisis are the most common extrapyramidal symptoms (EPS); the book states that these are seen only at high doses, in renal impairment, and in the elderly and the young, and adds that they can be treated with the anticholinergic procyclidine. It may cause some sedation, may potentiate the effect of antidepressants and may trigger neuroleptic malignant syndrome. Acute conduction disturbance develops after rapid IV administration and acute hypertension in phaeochromocytoma; it may cause hyperprolactinaemia/galactorrhoea, should be avoided in porphyria, and by inhibiting plasma cholinesterase in vitro it may prolong the effects of drugs metabolised by this enzyme. It is well absorbed, but because of variable first-pass metabolism oral bioavailability is 30–90%; it can be given IV, undergoes conjugation in the liver and is excreted in urine as both conjugates and unchanged drug. [[K3 s. 309–310]]</li>
    <li><b>Domperidone.</b> Because it does not cross the BBB, EPS are less likely; its use in children is limited to chemotherapy/radiotherapy-induced vomiting. It may raise prolactin and cause galactorrhoea and gynaecomastia; because of serious arrhythmias at high doses the IV form has been withdrawn and only tablets or suppositories are available. [[K3 s. 310]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book states that metoclopramide EPS are seen only at certain doses and in certain groups; acute dystonic reactions may also occur within the usual adult dose range.</div>
</section>

<section class="wrap blk ders-sec" id="a20-mukoza">
  <h2>Mucosal protectants and prostaglandin analogues</h2>
  <p class="intro">Sucralfate forms a luminal barrier, whereas misoprostol, a synthetic PGE₁ analogue, both reduces acid secretion and increases mucus production. [[K3 s. 310–311]]</p>
  <ul class="ozet">
    <li>Sucralfate may reduce the absorption of some drugs by binding them in the lumen. [[K3 s. 310]]</li>
    <li>Misoprostol is used for the prevention and treatment of NSAID-induced ulcers. [[K3 s. 310]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Sucralfate coating and mucus layer on the ulcer surface</h3></div><div data-viz="a20_koruma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative mucosal section. [[K3 s. 310–311]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Sucralfate</span><ul class="ozet" style="margin-top:8px">
      <li>It forms a widespread cytoprotective barrier, especially over ulcerated areas; although bacteriostatic effects have been reported, it does not change gastric pH, motility or LOS tone. [[K3 s. 310]]</li>
      <li>Because it is hardly absorbed at all, it has no effect on the CNS or cardiorespiratory system; it may cause mild gastric discomfort. [[K3 s. 310]]</li>
      <li>In patients with renal impairment or on dialysis, aluminium absorption is increased; through direct binding it may reduce the absorption of ciprofloxacin, warfarin, phenytoin and H₂ antagonists. [[K3 s. 310]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Misoprostol</span><ul class="ozet" style="margin-top:8px">
      <li>It is used for the prevention and treatment of ulcers caused by NSAIDs; it inhibits acid secretion and increases mucus. [[K3 s. 310–311]]</li>
      <li>It increases uterine tone and may trigger miscarriage; menorrhagia, vaginal bleeding and severe diarrhoea have been reported. [[K3 s. 311]]</li>
      <li>Hypotension is unlikely at normal doses, but care is needed in cerebrovascular or cardiovascular disease. It is rapidly absorbed from the GI tract; it is metabolised by the body's fatty acid oxidising systems, and the book states that no dose change is needed in renal/hepatic impairment. [[K3 s. 311]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a20-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far20-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far20-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far20-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a20-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Which pharmacological approaches can be used to reduce the risk of aspiration in a pregnant patient scheduled for emergency caesarean section? Explain the mechanisms of action and important side effects of antacids, H₂ antagonists, proton pump inhibitors and metoclopramide.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Sodium citrate (30 mL 0.3 M) is water soluble and acts rapidly; because its duration of action is limited, it is given less than 10 minutes before the start of surgery, often together with ranitidine; as it is absorbed systemically, it can cause metabolic alkalosis if taken in excess. [[K3 s. 306]]</li>
    <li>Ranitidine blocks the parietal cell H₂ receptor, raising pH and reducing volume; it does not inhibit CYP450 and has been used in labour with no apparent harmful effect on the fetus (whereas cimetidine slows the metabolism of many drugs such as lidocaine and warfarin and is antiandrogenic). [[K3 s. 307–308]]</li>
    <li>Omeprazole is activated in the parietal cell and irreversibly blocks K⁺/H⁺ ATPase, producing complete achlorhydria; through CYP2C19 inhibition it may reduce clopidogrel activation. [[K3 s. 308–309]]</li>
    <li>H₂ antagonists and PPIs do not change LOS tone or gastric emptying time; in contrast, metoclopramide, through peripheral D₂ antagonism and muscarinic stimulation, increases LOS tone and relaxes the pylorus. [[K3 s. 307–309]]</li>
    <li>Metoclopramide carries the risks of akinesia, oculogyric crisis (treatable with procyclidine), conduction disturbance with rapid IV administration, hypertension in phaeochromocytoma and plasma cholinesterase inhibition. [[K3 s. 309–310]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw the parietal cell diagram: gastrin and ACh receptors, histamine release from the neighbouring paracrine cell, H₂ receptor → cAMP ↑, and the sites where cimetidine and ranitidine block the histamine receptor and omeprazole blocks the final common pathway (K⁺/H⁺ ATPase). [[K3 s. 306–308]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How do the CYP2C19*17 and CYP2C19*3 polymorphisms affect omeprazole? What are the main warnings and interactions of sucralfate and misoprostol? [[K3 s. 309–311]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a20-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Aluminium antacids cause constipation and bind other drugs. Magnesium antacids cause diarrhoea. A 30 mL dose of 0.3 M sodium citrate is given &lt;10 min before surgery. [[K3 s. 306]]</li>
    <li>Cimetidine inhibits CYP450 and is antiandrogenic; ranitidine, nizatidine and famotidine do not inhibit CYP450. [[K3 s. 307–308]]</li>
    <li>Omeprazole irreversibly blocks K⁺/H⁺ ATPase; it is an enteric-coated prodrug and, as the most potent CYP2C19 inhibitor, may reduce clopidogrel activation. [[K3 s. 308–309]]</li>
    <li>Metoclopramide increases LOS tone and relaxes the pylorus (EPS that respond to procyclidine and a warning about hypertension in phaeochromocytoma); domperidone does not cross the BBB. [[K3 s. 309–310]]</li>
    <li>Sucralfate forms a barrier without being absorbed (pH/LOS unchanged, binds drugs); misoprostol is a PGE₁ analogue (acid ↓, mucus ↑, uterine tone ↑). [[K3 s. 310–311]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="20"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/19b">← 19b · Anticholinergics, antihistamines and other antiemetics</a><a href="#/dersler/farmakoloji/21a">Next: 21a · Fluid compartments and crystalloids →</a></nav>
</section>`,
};
