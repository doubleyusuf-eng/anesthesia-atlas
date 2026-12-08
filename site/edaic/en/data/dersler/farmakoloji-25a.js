/* Farmakoloji · Bölüm 25 · Ders 25a: Diyabet ve insülinler (K3 s. 389–393, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far25a-1'] = {
  no: 1, kok: 'Types of diabetes mellitus and insulin physiology', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 389–390]]',
  onermeler: [
    { t: 'Type 1 DM is absolute insulin deficiency due to destruction of the β-cells of the pancreatic islets of Langerhans and is often autoimmune in origin.', d: true, n: 'True. Although it typically begins in childhood or early adulthood, it can occur at any age. [[K3 s. 389]]' },
    { t: 'When glucose enters the β-cells it lowers ATP levels, opening K⁺ channels and hyperpolarising the cell, which initiates insulin release.', d: false, n: 'False. In the β-cell glucose raises ATP and closes K⁺ channels; the resulting depolarisation triggers insulin release through Ca²⁺ entry via voltage-gated Ca²⁺ channels (negative feedback reopens the K⁺ channels). [[K3 s. 389]]' },
    { t: 'Of the insulin reaching the liver via the portal circulation, about half is taken up from the blood and broken down, while glucose is converted to glycogen.', d: true, n: 'True. The liver is the main target organ of insulin, and pulses triggered by glucose are superimposed on continuous basal release. [[K3 s. 389]]' },
    { t: 'Insulin binds to the α subunit of its transmembrane receptor, made up of 2α and 2β subunits; the whole complex is internalised and the tyrosine kinase activity of the β subunit appears to be important.', d: true, n: 'True. Although the exact mechanism by which the complex produces its effect is uncertain, the tyrosine kinase activity of the β subunit appears to be important. [[K3 s. 390]]' },
    { t: 'Insulin has an anabolic effect on carbohydrate metabolism, but its net effects on fat and protein metabolism are lipolytic and proteolytic, respectively.', d: false, n: 'False. Insulin has anabolic effects on carbohydrate, fat and protein metabolism. It inhibits glycogenolysis, lipolysis and protein breakdown. [[K3 s. 390]]' },
  ],
};
VERI.sorular['far25a-2'] = {
  no: 2, kok: 'Insulin preparations and pharmacokinetic profiles', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 390–392]]',
  onermeler: [
    { t: 'Soluble human insulin, with the trade name Actrapid, acts more quickly (in about 15 minutes) after subcutaneous injection than the rapid-acting analogues.', d: false, n: 'False. Despite the confusing name \'Actrapid\', soluble human insulin takes 30 minutes to act after SC injection. The rapid-acting analogues (aspart, glulisine and lispro) take 15 minutes by the same route. [[K3 s. 391]]' },
    { t: 'Insulin is inactivated by gastric enzymes and so cannot be given by the GI route; SC absorption varies with blood flow, central/peripheral injection site and lipodystrophy.', d: true, n: 'True. When soluble human insulin is given IV, it has an almost immediate onset and an effect lasting only a few minutes. [[K3 s. 391]]' },
    { t: 'Intermediate-acting insulins take effect 15 minutes after SC injection and act continuously for 36 hours without a peak.', d: false, n: 'False. Intermediate-acting insulins take effect 1–2 hours after SC injection, peak at 3–12 hours and last 11–24 hours; those lasting up to 36 hours with minimal peaks and troughs are the long-acting insulins. [[K3 s. 391–392]]' },
    { t: 'Zinc or protamine can be added to intermediate-acting insulins to reduce solubility and prolong absorption, and they can be combined with rapid-acting insulins before meals.', d: true, n: 'True. With long-acting insulins it takes several days to reach steady levels. [[K3 s. 391–392]]' },
    { t: 'Insulin aspart (Novorapid), glulisine (Apidra) and lispro (Humalog) have also been recommended in perioperative hyperglycaemia because of their rapid onset.', d: true, n: 'True. They take effect 15 min after SC injection and last up to 5 hours. They are also combined with long-acting insulins in a basal-bolus regimen. [[K3 s. 391]]' },
  ],
};
VERI.sorular['far25a-3'] = {
  no: 3, kok: 'Insulin safety, dosing errors and immunogenicity', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 392]]',
  onermeler: [
    { t: 'In the United Kingdom the standard insulin concentration is 100 units/mL, and it is vital to use a special insulin syringe calibrated to 100 units/mL when drawing up insulin.', d: true, n: 'True. Preparations of 200 or 300 units/mL, made for patients with Type 2 DM and severe insulin resistance, carry a marked risk of dosing error. [[K3 s. 392]]' },
    { t: 'When prescribing, the word \'units\' should be written in full and the abbreviations \'U\' or \'IU\' avoided, to prevent confusion.', d: true, n: 'True. In addition, the full trade name should be written, treatment for hypoglycaemia should be prescribed alongside insulin, and protocols/guidelines should be followed. [[K3 s. 392]]' },
    { t: 'During an intravenous insulin infusion, any glucose/substrate infusion must strictly be withheld for at least several hours to lower the blood glucose rapidly.', d: false, n: 'False. When IV insulin is prescribed, a substrate infusion must be given continuously and simultaneously to prevent hypoglycaemia (e.g. VRIII). [[K3 s. 392]]' },
    { t: 'Porcine insulin differs from human insulin by three amino acids and bovine insulin by only one; bovine insulin is therefore less immunogenic.', d: false, n: 'False. It is the other way round: bovine insulin differs by 3 amino acids and porcine insulin by only 1; porcine insulin is therefore less immunogenic. [[K3 s. 392]]' },
    { t: 'Although animal insulins are no longer given to new patients, existing patients who have been unable to switch to recombinant insulin may still be using them.', d: true, n: 'True. Almost all modern preparations are produced by recombinant DNA technology as human insulin or analogues. [[K3 s. 390–391]]' },
  ],
};

const A25A_NAV = [
  ['dm', 'Types of DM'], ['fizyoloji', 'Structure & Release'], ['preparat', 'Preparations'],
  ['guvenlik', 'Safety & Switching'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/25a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 25 · Lesson 25a', baslik: 'Diabetes and insulins',
  lede: 'The first lesson of Chapter 25 covers the types of diabetes mellitus, the structure of human insulin, the physiology of its release, the profiles of insulin preparations and essential safety rules. [[K3 s. 389–393]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A25A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a25a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a25a-dm">
  <h2>Definition and types of diabetes mellitus</h2>
  <p class="intro">Diabetes mellitus is a group of metabolic disorders characterised by persistent hyperglycaemia resulting from inadequate endogenous insulin secretion or resistance to the action of insulin; it disturbs carbohydrate, fat and protein metabolism and causes multi-organ damage. [[K3 s. 389]]</p>
  <ul class="ozet">
    <li><b>Type 1 and Type 2 DM.</b> These are the two commonest types. <b>Type 1 DM</b> is absolute insulin deficiency, mostly due to autoimmune destruction of the β-cells in the islets of Langerhans; it causes severe hyperglycaemia and dangerous systemic derangements. It often begins in childhood or early adulthood but can develop at any age. <b>Type 2 DM</b>, in contrast to an absolute lack of production, is a chronic condition with insulin resistance; it typically begins at an older age but may also be seen in children. [[K3 s. 389]]</li>
    <li><b>Rare types.</b> <b>Gestational diabetes</b>, which appears in pregnancy and resolves after delivery, and <b>secondary diabetes</b> due to pancreatic destruction/damage or certain endocrine, antiviral and antipsychotic drugs are less common. [[K3 s. 389]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Insulin and glucose in Type 1 and Type 2 diabetes</h3></div><div data-viz="a25a_dm"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The circulating hexagons represent glucose. Particle numbers are schematic. [[K3 s. 389]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a25a-fizyoloji">
  <h2>Insulin physiology: structure, release and receptor</h2>
  <p class="intro">Human insulin is a polypeptide of 51 amino acids formed by removal of the C-peptide from proinsulin; the A and B chains are linked by two disulphide bridges, and there is a third disulphide bridge within the A chain. [[K3 s. 389–390]]</p>
  <div class="viz"><div class="viz-head"><h3>From proinsulin to mature insulin</h3></div><div data-viz="a25a_fizyoloji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic representation of the conversion in Figure 25.1. Dotted lines are disulphide bridges. [[K3 s. 389–390]]</p></div>
  <ul class="ozet">
    <li><b>Release and hepatic first pass.</b> The most potent stimulus is <b>glucose</b>: it enters the β-cells and raises ATP, <b>closing K⁺ channels</b>; depolarisation triggers voltage-gated <b>Ca²⁺</b> entry and insulin release, after which negative feedback reopens the K⁺ channels. Pulses are superimposed on continuous basal release as plasma glucose rises. The portal circulation carries insulin to its main target, the <b>liver</b>, where glucose is converted to glycogen while about half of the insulin is taken up and broken down. [[K3 s. 389]]</li>
    <li><b>Receptor and anabolic effects.</b> Insulin binds to the α subunit of the <b>2α + 2β</b> receptor in the cell membrane and the whole complex is internalised; although the signalling mechanism is not fully understood, the <b>tyrosine kinase activity</b> of the β subunit appears to be important. In the liver and periphery it increases glucose uptake and glycogen synthesis and decreases glycogenolysis (blood glucose ↓); it increases hepatic fatty acid synthesis and triglyceride storage and decreases lipolysis; it increases storage of amino acids as protein and inhibits protein breakdown. In DM, insulin is given to bring blood glucose down to the normal range and prevent widespread tissue damage. [[K3 s. 390]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The C-peptide cleaved from human proinsulin is in reality 31 amino acids; the source text gives it as 34 amino acids. [[K3 s. 389]]</div>
</section>

<section class="wrap blk ders-sec" id="a25a-preparat">
  <h2>Insulin preparations and action profiles</h2>
  <p class="intro">Insulins originally obtained from porcine/bovine pancreas are now produced almost entirely by recombinant DNA technology (human insulin or analogues); animal insulins are no longer given to new patients, but existing patients who have been unable to switch to recombinant insulin may still use them. [[K3 s. 390–391]]</p>
  <div class="viz"><div class="viz-head"><h3>Onset, peak and duration of action of subcutaneous insulin</h3></div><div data-viz="a25a_preparat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Lines show the time ranges given on the hour axis; a single marker shows a specific time. The duration row shows the time when the effect ends. [[K3 s. 391–392]]</p></div>
  <ul class="ozet">
    <li><b>Routes of administration.</b> Because gastric enzymes inactivate insulin it is not given by the GI route; it is given into a site with adequate SC fat (absorption is highly variable depending on blood flow, central/peripheral site and <b>lipodystrophy</b> developing with repeated use) or, rarely, IV (soluble human insulin begins almost instantly and lasts only a few minutes). Action profiles show marked inter-individual variability. [[K3 s. 391]]</li>
    <li><b>Three kinetic groups:</b> short-acting (soluble human + rapid analogues), intermediate-acting and long-acting. Analogues are insulins in which the structure of human insulin has been modified to alter onset and duration. <b>Soluble human insulins</b> (Actrapid, Humulin S) are identical to endogenous insulin; despite the confusing name 'Actrapid' their SC onset is <b>30 min</b>, and they are most often used IV in a <b>VRIII</b> (onset within minutes, much shorter duration). <b>Rapid-acting analogues</b> (aspart [Novorapid], glulisine [Apidra], lispro [Humalog]) begin in <b>15 min</b> SC and last up to <b>5 hours</b>; they are recommended before meals, in basal-bolus regimens and, because of their rapid onset, in perioperative hyperglycaemia. <b>Intermediate-acting</b> insulins (with solubility reduced by zinc or protamine) begin in 1–2 hours SC, peak at 3–12 hours and last 11–24 hours; they can be combined with rapid-acting insulins and taken immediately before a meal. <b>Long-acting</b> insulins last up to 36 hours; they have a slow onset, take several days to reach steady state, and their peaks and troughs, if present, are minimal (1–2 times daily basal + rapid analogue before meals). [[K3 s. 391–392]]</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Group</th><th>Examples</th><th>SC onset</th><th>Peak</th><th>Duration</th><th>Clinical use / Note</th></tr></thead>
    <tbody>
      <tr><td><b>Rapid-acting analogue</b></td><td>Aspart, glulisine, lispro</td><td>15 min</td><td>—</td><td>Up to 5 hours</td><td>Before meals, basal-bolus, perioperative hyperglycaemia</td></tr>
      <tr><td><b>Soluble human insulin</b></td><td>Actrapid, Humulin S</td><td>30 min (IV: min)</td><td>—</td><td>— (IV very short)</td><td>Most often VRIII; despite the name Actrapid, onset is at 30 min</td></tr>
      <tr><td><b>Intermediate-acting</b></td><td>With zinc / with protamine</td><td>1–2 hours</td><td>3–12 hours</td><td>11–24 hours</td><td>Mimics the effect of basal insulin; can be mixed with a rapid-acting insulin</td></tr>
      <tr><td><b>Long-acting</b></td><td>Produced by a similar method (zinc/protamine)</td><td>Slow (steady state: several days)</td><td>Minimal / none</td><td>Up to 36 hours</td><td>Basal-bolus (1–2×/day + rapid analogue before meals)</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a25a-guvenlik">
  <h2>Safe use, adverse effects and non-insulin classes</h2>
  <p class="intro">Insulin is as dangerous as it is life-saving; administration errors are a frequent cause of harm and death. Although the UK standard is 100 units/mL, preparations of 200 or 300 units/mL made for patients with Type 2 DM and severe insulin resistance (who may take several hundred units a day) carry an obvious potential for error. [[K3 s. 392]]</p>
  <ul class="ozet">
    <li><b>Safe prescribing and administration.</b> It is vital to use a special insulin syringe calibrated to 100 units/mL. The word 'units' must be written in full after the number, and <b>'U' or 'IU'</b> must never be used. Recommendations: (1) write the full trade name, (2) avoid abbreviations, (3) prescribe treatment for hypoglycaemia alongside insulin, (4) use protocols and guidelines, (5) with IV insulin (e.g. variable rate IV insulin infusion, VRIII) give a <b>continuous, simultaneous substrate infusion</b> to prevent hypoglycaemia. [[K3 s. 392]]</li>
    <li><b>Adverse effects and switching to non-insulin agents.</b> <b>Hypoglycaemia</b>, which develops if calories or substrate are insufficient, leads to coma and death if untreated. All insulins are immunogenic, but immunological resistance is rare; compared with human insulin, <b>bovine differs by 3</b> and <b>porcine by 1 amino acid</b> (porcine is less immunogenic). In Type 2 DM there are eight non-insulin classes (detailed in the next lesson, <a href="#/dersler/farmakoloji/25b">25b</a>): alpha-glucosidase inhibitors, biguanides, DPP-4 inhibitors (gliptins), GLP-1 agonists, meglitinides, SGLT-2 inhibitors, sulfonylureas and thiazolidinediones (TZDs). [[K3 s. 392–393]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Amount of insulin in an equal volume</h3></div><div data-viz="a25a_guvenlik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The fluid level is the same in the two examples. Dots schematically show insulin concentration. [[K3 s. 392]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a25a-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently, then compare with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far25a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far25a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far25a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a25a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient on high-concentration insulin for Type 2 diabetes with extreme insulin resistance develops perioperative hyperglycaemia and a VRIII is planned. Describe insulin release from the β-cell, the 2α+2β receptor, the difference between SC soluble insulin and a rapid-acting analogue, and the mandatory safety rules during a VRIII.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Glucose enters the β-cell and raises ATP, closing K⁺ channels; depolarisation opens voltage-gated Ca²⁺ channels and triggers insulin release (negative feedback reopens the K⁺ channels), and the liver breaks down ~half of what is released on first pass. [[K3 s. 389]]</li>
    <li>Removal of the C-peptide from proinsulin yields insulin of 51 amino acids with 3 disulphide bridges; in the target cell it binds to the α subunit of the 2α+2β receptor (the tyrosine kinase activity of the β subunit appears to be important) and increases glycogen/fat/protein synthesis. [[K3 s. 389–390]]</li>
    <li>Soluble human insulin (Actrapid, Humulin S) takes effect 30 min after SC injection. When given IV as a VRIII, it acts within minutes and has a very short duration of action; rapid-acting analogues (aspart, glulisine, lispro) take effect 15 min after SC injection and last up to 5 hours (recommended in perioperative hyperglycaemia). [[K3 s. 391]]</li>
    <li>Intermediate-acting insulins with zinc/protamine give an onset of 1–2 h / peak of 3–12 h / duration of 11–24 h; long-acting insulins act for up to 36 hours with little or no peak and need several days to reach steady state. [[K3 s. 391–392]]</li>
    <li>Safety: a calibrated 100 units/mL syringe is essential (200–300 units/mL carries a risk of error); the full trade name and the word 'units' must be written (never U/IU); treatment for hypoglycaemia must be prescribed alongside insulin, and substrate must be infused continuously throughout the IV insulin infusion. [[K3 s. 392]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Show the sequence in the pancreatic β-cell: glucose → ATP ↑ → K⁺ channel closure → Ca²⁺ entry → insulin release. Plot the time–effect curves for rapid-acting analogues, soluble insulin, intermediate-acting insulin and long-acting insulin on the same axes. [[K3 s. 389–392]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How does lipodystrophy affect absorption with repeated SC injections? By how many amino acids do bovine and porcine insulin differ from human insulin? [[K3 s. 391–392]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a25a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Type 1 DM reflects absolute deficiency from autoimmune β-cell destruction, whereas Type 2 DM reflects insulin resistance; gestational and secondary DM are rarer. [[K3 s. 389]]</li>
    <li>Insulin consists of 51 amino acids and is released via the glucose–ATP–K⁺–Ca²⁺ pathway. The liver takes up half of the insulin released. Insulin exerts its anabolic effects via the 2α+2β receptor. [[K3 s. 389–390]]</li>
    <li>SC onset is 15 min with rapid analogues (≤5 h), 30 min with soluble insulin (minutes IV in a VRIII), and 1–2 h with intermediate-acting (peak 3–12 h, duration 11–24 h); long-acting insulin has a slow onset and lasts ≤36 h. [[K3 s. 391–392]]</li>
    <li>A calibrated 100 units/mL syringe, writing 'units' in full (U/IU prohibited), the full trade name and a continuous IV substrate infusion prevent fatal errors; porcine differs by 1 and bovine by 3 amino acids. [[K3 s. 392]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="25a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/24d">← 24d · Antifibrinolytics</a><a href="#/dersler/farmakoloji/25b">Next: 25b · Oral antidiabetic agents and perioperative care of the diabetic patient →</a></nav>
</section>`,
};
