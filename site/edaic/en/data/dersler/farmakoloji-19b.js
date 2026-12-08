/* Farmakoloji · Bölüm 19 · Ders 19b: Antikolinerjikler, antihistaminikler ve diğer antiemetikler (K3 s. 300–305, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far19b-1'] = {
  no: 1, kok: 'Anticholinergics and cyclizine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 300–302]]',
  onermeler: [
    { t: 'Glycopyrronium is a tertiary amine and therefore crosses the blood–brain barrier easily.', d: false, n: 'False. Glycopyrronium is a charged quaternary amine and cannot cross the blood–brain barrier, so it has no central effects. [[K3 s. 300–301]]' },
    { t: 'Atropine and hyoscine are racemic mixtures, and only the l-isomers are active.', d: true, n: 'True. Only l-atropine and l-hyoscine are pharmacologically active. [[K3 s. 300]]' },
    { t: 'The oral bioavailability of glycopyrronium is below 5%, and 80% is excreted unchanged in the urine.', d: true, n: 'True. Absorption from the gut is negligible, and it is minimally metabolised. [[K3 s. 301]]' },
    { t: 'Atropine increases lower oesophageal sphincter tone and so reduces the risk of reflux.', d: false, n: 'False. Atropine reduces lower oesophageal sphincter tone; it is cyclizine that increases lower oesophageal sphincter tone. [[K3 s. 301–302]]' },
    { t: 'The parenteral preparation of cyclizine is made up with lactic acid at pH 3.2, so injection may be painful.', d: true, n: 'True. Both IM and IV injection may be particularly painful. [[K3 s. 302]]' },
  ],
};
VERI.sorular['far19b-2'] = {
  no: 2, kok: 'Ondansetron and NK1 antagonists', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 302–303]]',
  onermeler: [
    { t: 'Ondansetron antagonises 5-HT₃ receptors both peripherally and centrally.', d: true, n: 'True. It blocks peripheral activation triggered by transmitter release from gut enterochromaffin cells and interrupts vagal signalling through central 5-HT₃ receptors to the vomiting centre. [[K3 s. 303]]' },
    { t: 'Ondansetron is highly effective against vomiting caused by motion sickness and dopamine agonists.', d: false, n: 'False. It is ineffective against vomiting caused by motion sickness or dopamine agonists. [[K3 s. 302]]' },
    { t: 'Ondansetron is extensively metabolised in the liver, so the dose should be reduced in liver failure.', d: true, n: 'True. It is converted to inactive metabolites by hydroxylation and glucuronide conjugation; t½ is 3 h. [[K3 s. 303]]' },
    { t: 'Fosaprepitant is the oral prodrug preparation of aprepitant.', d: false, n: 'False. Aprepitant is an oral NK1 antagonist, whereas fosaprepitant is its intravenous prodrug preparation. [[K3 s. 303]]' },
    { t: 'Aprepitant and fosaprepitant reduce the antiemetic effect of ondansetron.', d: false, n: 'False. They appear to potentiate the effects of other antiemetics (ondansetron and dexamethasone). [[K3 s. 303]]' },
  ],
};
VERI.sorular['far19b-3'] = {
  no: 3, kok: 'Dexamethasone, nabilone, lorazepam and acupuncture', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 303–304]]',
  onermeler: [
    { t: 'Dexamethasone is first-line and highly effective for the urgent treatment of established postoperative vomiting.', d: false, n: 'False. Dexamethasone is effective for preventing PONV when given at the start of anaesthesia; it is not effective for established vomiting. [[K3 s. 303–304]]' },
    { t: 'Low-dose dexamethasone regimens (3.3 mg) have been shown to be less effective than higher doses.', d: false, n: 'False. Low-dose regimens (3.3 mg) appear to be as effective as higher doses. [[K3 s. 304]]' },
    { t: 'A single low dose of dexamethasone is not associated with the common adverse effects of chronic glucocorticoid use.', d: true, n: 'True. The mechanism may involve prostaglandin antagonism, endorphin release or reduced 5-HT release in the GIT. [[K3 s. 304]]' },
    { t: 'Lorazepam can prevent anticipatory nausea associated with repeated doses of chemotherapy.', d: true, n: 'True. Besides its amnesic and sedative properties, it may alter central connections to the VC. [[K3 s. 304]]' },
    { t: 'To prevent PONV, acupuncture should be performed about 4 cm from the distal wrist crease while the patient is awake.', d: true, n: 'True. It is applied between the tendons of flexor carpi radialis and palmaris longus and has no adverse effects. [[K3 s. 304]]' },
  ],
};

const A19B_NAV = [
  ['antikolinerjik', 'Anticholinergics'], ['antihistaminik', 'Cyclizine'],
  ['5ht3', 'Ondansetron'], ['nk1', 'Aprepitant'], ['diger', 'Others & acupuncture'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/19b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 19 · Lesson 19b', baslik: 'Anticholinergics, antihistamines and other antiemetics',
  lede: 'Following the discussion of the physiology of vomiting and dopamine antagonists (see <a href="#/dersler/farmakoloji/19a">19a</a>), this lesson covers antimuscarinics, the H₁ antagonist cyclizine, 5-HT₃ and NK1 antagonists, dexamethasone, nabilone, lorazepam and acupuncture. [[K3 s. 300–304]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A19B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a19b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a19b-antikolinerjik">
  <h2>Anticholinergics: hyoscine, atropine and glycopyrronium</h2>
  <p class="intro">These are selective muscarinic antagonists with very little nicotinic activity at normal doses; the natural tertiary amines (atropine, hyoscine) cross the blood–brain barrier (BBB), whereas the charged quaternary amine glycopyrronium does not. [[K3 s. 300]]</p>
  <div class="viz"><div class="viz-head"><h3>Which anticholinergic crosses the blood–brain barrier?</h3></div><div data-viz="a19b_antikol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic cross-section. The degrees of effect are compared in Table 19.3 below. [[K3 s. 300–301]]</p></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Property</th><th>Hyoscine</th><th>Atropine</th><th>Glycopyrronium</th></tr></thead>
    <tbody>
      <tr><td>Antiemetic potency</td><td>++</td><td>+</td><td>0</td></tr>
      <tr><td>Sedation / amnesia</td><td>+++</td><td>+</td><td>0</td></tr>
      <tr><td>Antisialagogue effect</td><td>+++</td><td>+</td><td>++</td></tr>
      <tr><td>Mydriasis</td><td>+++</td><td>+</td><td>0</td></tr>
      <tr><td>Placental transfer</td><td>++</td><td>++</td><td>0</td></tr>
      <tr><td>Bronchodilatation</td><td>+</td><td>++</td><td>++</td></tr>
      <tr><td>Heart rate</td><td>+</td><td>+++</td><td>++</td></tr>
    </tbody>
  </table></div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Structure and isomerism.</b> Atropine and hyoscine are esters of tropic acid with tropine/scopine; they are racemic mixtures and only l-hyoscine and l-atropine are active. [[K3 s. 300]]</li>
    <li><b>Hyoscine.</b> When given with an intramuscular opioid as premedication, it reduces PONV and causes sedation and amnesia. It can cause a central anticholinergic syndrome with excitation, ataxia, hallucinations, behavioural abnormalities and drowsiness. Absorption is variable and oral bioavailability is 10–50%; transdermal administration is effective for PONV and motion sickness despite low plasma levels. It is extensively metabolised by liver esterases (a small fraction is excreted unchanged in the urine), and its duration of action is shorter than that of atropine. [[K3 s. 300]]</li>
    <li><b>Atropine.</b> It is used to treat bradycardia, reduce salivation and counteract the side effects of anticholinesterases. Its cardiovascular effects preclude its use for PONV. It is less sedative than hyoscine and, in the book's words, less likely to cause a "central cholinergic crisis". After a small IV dose it may initially cause bradycardia (an effect on the vagal nucleus or partial agonism at cardiac muscarinic receptors). [[K3 s. 301]] It causes more marked bronchodilatation than hyoscine (dead space ↑), reduced bronchial secretions, a weaker antisialagogue effect than hyoscine, reduced lower oesophageal sphincter (LOS) tone, a small reduction in gastric acid secretion, fever in children through inhibition of sweating, and an increase in intraocular pressure when applied topically (critical in glaucoma). It is absorbed rapidly but unpredictably, is 50% protein-bound, is broken down by liver esterases, and only a very small fraction is excreted unchanged in the urine. [[K3 s. 301]]</li>
    <li><b>Glycopyrronium.</b> It is indicated for antisialagogue premedication, bradycardia and prevention of the adverse effects of anticholinesterases. Because of its charged quaternary structure its oral bioavailability is &lt;5%, it does not cross the BBB, it is minimally metabolised and 80% is excreted unchanged in the urine. [[K3 s. 301]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> Under atropine the book uses the phrase "central cholinergic crisis"; because atropine is an antimuscarinic agent, the correct term is "central anticholinergic syndrome".</div>
</section>

<section class="wrap blk ders-sec" id="a19b-antihistaminik">
  <h2>Antihistamines: cyclizine</h2>
  <p class="intro">Cyclizine, a piperazine-derivative H₁ antagonist, also has anticholinergic properties that may contribute significantly to its antiemetic effect. [[K3 s. 302]]</p>
  <ul class="ozet"><li>Parenteral cyclizine is made up with lactic acid at pH 3.2. [[K3 s. 302]]</li><li>Oral bioavailability is about 75%. [[K3 s. 302]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>How do cyclizine and atropine affect the lower oesophageal sphincter?</h3></div><div data-viz="a19b_siklizin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The width of the lumen shows the direction of the change in tone. The cross-section is qualitative and not to scale. [[K3 s. 301–302]]</p></div>
  <ul class="ozet">
    <li><b>Presentation and use.</b> The parenteral preparation is made up with lactic acid at pH 3.2; IM and IV injection may be particularly painful. It is used in motion sickness, radiotherapy, PONV, opioid-induced vomiting and Ménière's disease. [[K3 s. 302]]</li>
    <li><b>Effects and kinetics.</b> It increases lower oesophageal sphincter tone; a mild rise in heart rate may follow IV administration, and extrapyramidal symptoms and sedation are rare. Oral absorption is good and oral bioavailability is ~75%; surprisingly little is known about the rest of its kinetics. [[K3 s. 302]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19b-5ht3">
  <h2>5-HT₃ antagonists: ondansetron</h2>
  <p class="intro">Ondansetron, a carbazole, antagonises 5-HT₃ receptors both peripherally and centrally. [[K3 s. 302–303]]</p>
  <div class="viz"><div class="viz-head"><h3>Where does ondansetron interrupt vagal transmission?</h3></div><div data-viz="a19b_5ht3"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic pathway. The dots show 5-HT release and the propagation of the vagal signal. [[K3 s. 302–303]]</p></div>
  <ul class="ozet">
    <li><b>Presentation and use.</b> It is available as tablets (4–8 mg), orodispersible strawberry-flavoured lyophilisate (4–8 mg), suppositories (16 mg) and a clear 2 mg/mL solution for slow IV injection. It is indicated for chemotherapy/radiotherapy-induced and perioperative nausea and vomiting; it is ineffective for motion sickness and dopamine agonist-induced vomiting. It is licensed in children &gt;2 years and should be given just before emergence from anaesthesia. [[K3 s. 302]]</li>
    <li><b>Effects and kinetics.</b> It is well tolerated; it may cause headache, flushing, constipation and, after rapid IV injection, bradycardia. It is well absorbed from the GIT (~60% bioavailability), is 75% protein-bound, and is converted to inactive metabolites by hydroxylation and glucuronide conjugation (t½ 3 h). The dose should be reduced in hepatic impairment. [[K3 s. 303]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19b-nk1">
  <h2>Neurokinin 1 antagonists: aprepitant and fosaprepitant</h2>
  <p class="intro">NK1 antagonists block the effects of substance P in the brainstem nuclei of the dorsal vagal complex and appear particularly useful in delayed chemotherapy-induced nausea and vomiting (CINV). [[K3 s. 303]]</p>
  <ul class="ozet"><li>Aprepitant is given orally. [[K3 s. 303]]</li><li>Fosaprepitant is the intravenous prodrug of aprepitant. [[K3 s. 303]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Substance P and NK1 blockade in the dorsal vagal complex</h3></div><div data-viz="a19b_nk1"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic synapse. The shapes of the receptor and ligand are representative. [[K3 s. 303]]</p></div>
  <ul class="ozet">
    <li><b>Use and kinetics.</b> Oral aprepitant and the IV prodrug fosaprepitant are used in CINV and PONV; they appear to potentiate the effects of ondansetron and dexamethasone. Oral bioavailability is ~60% and protein binding is 97%; CYP3A4 converts aprepitant to weakly active metabolites excreted in urine and faeces. [[K3 s. 303]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19b-diger">
  <h2>Other antiemetics and acupuncture</h2>
  <p class="intro">Dexamethasone, nabilone, lorazepam and acupuncture have a place in antiemetic prophylaxis or treatment, with different timing and mechanisms of action. [[K3 s. 303–304]]</p>
  <ul class="ozet"><li>Acupuncture is performed while the patient is awake. [[K3 s. 304]]</li><li>Dexamethasone is given at the start of anaesthesia and ondansetron just before emergence. [[K3 s. 302–304]]</li><li>In chemotherapy, lorazepam can prevent anticipatory nausea. Nabilone has been used as an antiemetic after chemotherapy. Aprepitant appears useful in delayed nausea and vomiting. [[K3 s. 303–304]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>How is the acupuncture point found on the wrist?</h3></div><div data-viz="a19b_zamanlama"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Palmar view. You can select the tendons and the application site between them. [[K3 s. 302–304]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Dexamethasone (steroid)</span><ul class="ozet" style="margin-top:8px">
      <li>It is a synthetic glucocorticoid; it has an established role in preventing PONV when given at the start of anaesthesia but is not effective for established vomiting. Low-dose regimens (3.3 mg) appear as effective as high doses. [[K3 s. 303–304]]</li>
      <li>Although the mechanism is not fully known, it may involve prostaglandin antagonism, endorphin release (improved mood and increased appetite) and reduced GIT 5-HT release through an anti-inflammatory effect. A single low dose is not associated with the adverse effects of chronic glucocorticoid use. [[K3 s. 304]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Nabilone, lorazepam and acupuncture</span><ul class="ozet" style="margin-top:8px">
      <li><b>Cannabinoid (nabilone).</b> It acts at the vomiting centre and has been used as an antiemetic after chemotherapy. [[K3 s. 304]]</li>
      <li><b>Benzodiazepine (lorazepam).</b> It is amnesic and sedative; in chemotherapy it may alter central connections to the VC and can prevent anticipatory nausea. [[K3 s. 304]]</li>
      <li><b>Acupuncture.</b> It is effective in preventing PONV; it is performed while the patient is awake, ~4 cm from the distal wrist skin crease, between the tendons of flexor carpi radialis and palmaris longus, and has no adverse effects. [[K3 s. 304]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a19b-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far19b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a19b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You are weighing antimuscarinics, cyclizine, ondansetron and dexamethasone in a patient at high risk of PONV. Describe the main differences between tertiary and quaternary anticholinergics, the effect of cyclizine on the lower oesophageal sphincter, and the differences in action/timing between ondansetron and dexamethasone.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Tertiary amines (atropine, hyoscine) cross the BBB and can cause a central anticholinergic syndrome; the charged quaternary ammonium compound glycopyrronium does not cross the BBB and is not antiemetic (80% excreted unchanged in the urine). [[K3 s. 300–301]]</li>
    <li>Hyoscine is a strong antiemetic/sedative/antisialagogue, whereas atropine is used for bradycardia, is not given for PONV because of its CVS effects, and reduces LOS tone. [[K3 s. 300–301]]</li>
    <li>Cyclizine (H₁ + anticholinergic) increases LOS tone, has an oral bioavailability of ~75%, and its parenteral form with lactic acid at pH 3.2 may be painful on injection. [[K3 s. 302]]</li>
    <li>Ondansetron blocks peripheral and central 5-HT₃ receptors; it is given just before emergence (t½ 3 h, dose ↓ in liver failure) and is ineffective in motion sickness. [[K3 s. 302–303]]</li>
    <li>Dexamethasone (low dose 3.3 mg) is effective for preventing PONV when given at the start of anaesthesia but not for established vomiting; its mechanism is uncertain (prostaglandin antagonism, endorphin release, reduced GIT 5-HT release are possible). [[K3 s. 303–304]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Trace the pathway from enterochromaffin cell 5-HT release via peripheral 5-HT₃ receptors, vagal afferents and central 5-HT₃ receptors to the vomiting centre. Alongside it, show whether tertiary and quaternary amines cross the BBB. [[K3 s. 300–301]] [[K3 s. 303]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What is the difference between aprepitant and fosaprepitant? Where is the acupuncture point for PONV prevention, and when should acupuncture be performed? [[K3 s. 303–304]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a19b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Atropine and hyoscine cross the BBB (the l-isomers are active); the charged quaternary ammonium compound glycopyrronium does not cross the BBB and 80% is excreted unchanged in the urine. [[K3 s. 300–301]]</li>
    <li>Cyclizine (H₁ + anticholinergic) increases LOS tone; its pH 3.2 parenteral solution may be painful. [[K3 s. 302]]</li>
    <li>Ondansetron is a peripheral/central 5-HT₃ antagonist, given just before emergence, and is ineffective in motion sickness. [[K3 s. 302–303]]</li>
    <li>Aprepitant (oral) and fosaprepitant (IV prodrug) block the action of substance P at NK1 receptors in the dorsal vagal complex. [[K3 s. 303]]</li>
    <li>Dexamethasone (3.3 mg) given at induction prevents PONV but is ineffective once vomiting has started. Acupuncture is performed while the patient is awake, ~4 cm from the distal wrist crease. [[K3 s. 303–304]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="19b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/19a">← 19a · Physiology of nausea and vomiting and dopamine antagonists</a><a href="#/dersler/farmakoloji/20">Next: 20 · Drugs acting on the gut →</a></nav>
</section>`,
};
