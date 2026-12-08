/* Farmakoloji · Bölüm 18 · Ders 18a: Hipnotikler ve anksiyolitikler (K3 s. 279–284, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far18a-1'] = {
  no: 1, kok: 'GABA receptors and benzodiazepines', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 279–282]]',
  onermeler: [
    { t: 'Stimulation of GABAB receptors hyperpolarises the neurone by increasing Cl⁻ conductance.', d: false, n: 'False. It is the GABAA receptor that increases Cl⁻ conductance; the metabotropic GABAB receptor increases K⁺ conductance. [[K3 s. 279]]' },
    { t: 'Because the pKa of midazolam is 6.5, it exists mainly in the un-ionised form at physiological pH.', d: true, n: 'True. At physiological pH, 89% is in the un-ionised, lipid-soluble form. [[K3 s. 280]]' },
    { t: 'Glucuronic acid conjugation of lorazepam in the liver produces active metabolites.', d: false, n: 'False. Lorazepam metabolites are inactive; it is diazepam and midazolam that form active metabolites. [[K3 s. 280–281]]' },
    { t: 'Alfentanil is metabolised by the same hepatic P450 isoenzyme (3A3/4) as midazolam.', d: true, n: 'True. When given together, their effects may be prolonged. [[K3 s. 280]]' },
    { t: 'Diazepam has the lowest clearance of the benzodiazepines discussed.', d: true, n: 'True. Its clearance is 0.2–0.5 mL/kg/min; use as an infusion greatly prolongs its half-life. [[K3 s. 281]]' },
  ],
};
VERI.sorular['far18a-2'] = {
  no: 2, kok: 'Other benzodiazepines, flumazenil and Z-drugs', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 281–284]]',
  onermeler: [
    { t: 'In status epilepticus in children aged 1–12 years, the dose of lorazepam is 50–100 μg/kg.', d: true, n: 'True. It is given intravenously, sublingually or rectally, up to a maximum of 4 mg. For patients aged >12 years, the dose is 4 mg. [[K3 s. 281]]' },
    { t: 'The elimination half-life of flumazenil is longer than that of most benzodiazepines.', d: false, n: 'False. The half-life of flumazenil is relatively short, about 1 hour; therefore an additional dose or an infusion may be needed. [[K3 s. 282]]' },
    { t: 'Chlordiazepoxide is a benzodiazepine used to treat the symptoms of alcohol withdrawal.', d: true, n: 'True. It was the first BDZ derivative introduced into clinical use. [[K3 s. 282]]' },
    { t: 'Flumazenil can always be given safely in overdose involving more than one drug.', d: false, n: 'False. Caution is needed in mixed-drug overdose because it may precipitate seizures. [[K3 s. 282]]' },
    { t: 'Among the Z-drugs, zopiclone has the longest elimination half-life.', d: true, n: 'True. Zopiclone has a half-life of ~5 hours, zolpidem 2 hours and zaleplon 1 hour. [[K3 s. 284]]' },
  ],
};
VERI.sorular['far18a-3'] = {
  no: 3, kok: 'Dexmedetomidine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 283–284]]',
  onermeler: [
    { t: 'The pharmacologically active form of medetomidine is the R-enantiomer.', d: false, n: 'False. Dexmedetomidine is the S-enantiomer; the R-form has no pharmacological activity. [[K3 s. 283]]' },
    { t: 'Dexmedetomidine has an α₂ to α₁ receptor selectivity ratio of 1600:1.', d: true, n: 'True. This selectivity is eight times as high as that of clonidine. [[K3 s. 283]]' },
    { t: 'Buccal administration gives a bioavailability of over 75% and prevents initial hypertension.', d: true, n: 'True. Oral bioavailability is below 20%, whereas buccal absorption is high. [[K3 s. 284]]' },
    { t: 'In severe renal failure the dose should be reduced because of accumulation of an active metabolite.', d: false, n: 'False. It is converted in the liver by Phase I and II reactions to inactive metabolites; only hepatic dysfunction requires dose reduction. [[K3 s. 284]]' },
    { t: 'Its decongestant and antisialagogue effects may be an advantage in sedation for fibreoptic intubation.', d: true, n: 'True. These effects are useful. The airway also remains patent, and respiration appears to be preserved. [[K3 s. 284]]' },
  ],
};

const A18A_NAV = [
  ['gaba', 'GABA'], ['midazolam', 'Midazolam'], ['digerbdz', 'Other BDZs'],
  ['flumazenil', 'Flumazenil & Z-drugs'], ['deks', 'Dexmedetomidine'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/18a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 18 · Lesson 18a', baslik: 'Hypnotics and anxiolytics',
  lede: 'This lesson covers drugs that act through GABA, the main inhibitory system in the central nervous system (benzodiazepines, Z-drugs and flumazenil), as well as the α₂-agonist dexmedetomidine. [[K3 s. 279–284]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A18A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a18a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a18a-gaba">
  <h2>GABA receptors and benzodiazepine structure</h2>
  <p class="intro">γ-Aminobutyric acid (GABA) is the main inhibitory neurotransmitter in the central nervous system and acts through GABAA and GABAB receptors. [[K3 s. 279]]</p>
  <div class="viz"><div class="viz-head"><h3>How GABAA and GABAB receptors act</h3></div><div data-viz="a18a_gaba"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative depiction of the receptors. [[K3 s. 279]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">GABAA and BDZ subtypes</span><ul class="ozet" style="margin-top:8px">
      <li>It is a ligand-gated Cl⁻ channel made up of five subunits (2α, β, δ and γ; several variants), is mainly (but not exclusively) postsynaptic and is widespread in the CNS. [[K3 s. 279]]</li>
      <li>GABA increases the frequency of channel opening and Cl⁻ conductance, hyperpolarising the membrane; BDZs bind to the α subunit of the activated receptor and potentiate the effect. [[K3 s. 279]]</li>
      <li>The specific α subunit determines the pharmacology: BZ1 (spinal cord, cerebellum) is responsible for anxiolysis; BZ2 (spinal cord, hippocampus, cortex) for sedation and the anticonvulsant effect. [[K3 s. 279]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">GABAB, BDZ use and structure</span><ul class="ozet" style="margin-top:8px">
      <li>GABAB is metabotropic (G-protein and second messengers); it increases K⁺ conductance and hyperpolarises the neurone. It is found pre- and postsynaptically in the brain and in the dorsal horn of the spinal cord; baclofen reduces spasticity acting only on GABAB. [[K3 s. 279]]</li>
      <li>BDZs are used for premedication, sedation for minor procedures, and as anxiolytic, hypnotic and anticonvulsant agents. [[K3 s. 279]]</li>
      <li>The basic structure is a benzene ring and a 7-membered (5 C, 2 N) diazepine ring; activity requires a carbonyl group at position 2, a second benzene ring and a halogen on the first ring. [[K3 s. 280]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book lists the GABAA subunits as 2α, β, δ, γ and links BZ1 with anxiolysis and BZ2 with sedation; the common composition is 2α, 2β, 1γ, and sedation is associated with α1 (BZ1) and anxiolysis with α2-containing receptors.</div>
</section>

<section class="wrap blk ders-sec" id="a18a-midazolam">
  <h2>Midazolam and its pH-dependent ring structure</h2>
  <p class="intro">The structure of midazolam changes with the surrounding pH; this property makes it unique among the benzodiazepines. [[K3 s. 280]]</p>
  <div class="viz"><div class="viz-head"><h3>Ring closure from vial to plasma</h3></div><div data-viz="a18a_midazolam"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic detail of the ring change in Figure 18.1. Only the core that opens and closes is shown. [[K3 s. 280–281]]</p></div>
  <ul class="ozet">
    <li><b>Presentation and transition.</b> At pH 3.5 it is a clear solution; the open ring is water-soluble and does not cause pain on injection. At pH &gt;4 the ring closes and it becomes lipid-soluble; with a pKa of 6.5, 89% is un-ionised at physiological pH. [[K3 s. 280]]</li>
    <li><b>Use.</b> IV sedation for minor procedures (a potent amnesic) and sedation of ventilated patients in the ICU; for premedication it is given orally (~40% bioavailability), intranasally or IM. [[K3 s. 280]]</li>
    <li><b>Kinetics.</b> Its short duration of action is due to distribution. Hydroxylation produces active 1-α hydroxymidazolam, which is conjugated with glucuronic acid and excreted by the kidney; &lt;5% is converted to oxazepam. [[K3 s. 280]]</li>
    <li><b>Interaction.</b> Because alfentanil is metabolised by the same P450 isoenzyme (3A3/4), their effects may be prolonged when given together. [[K3 s. 280]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a18a-digerbdz">
  <h2>Other benzodiazepines and comparative kinetics</h2>
  <p class="intro">Diazepam, lorazepam, temazepam and chlordiazepoxide differ in half-life, clearance and the formation of active metabolites. [[K3 s. 281–282]]</p>
  <div class="viz"><div class="viz-head"><h3>From diazepam to its active metabolites</h3></div><div data-viz="a18a_bdz_met"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Metabolic pathways of Figure 18.2. The particles show the direction of conversion. [[K3 s. 280–282]]</p></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Parameter</th><th>Diazepam</th><th>Midazolam</th><th>Lorazepam</th></tr></thead>
    <tbody>
      <tr><td>Protein binding (%)</td><td>95</td><td>95</td><td>95</td></tr>
      <tr><td>Elimination t½ (hours)</td><td>20–45</td><td>1–4</td><td>10–20</td></tr>
      <tr><td>Volume of distribution (L/kg)</td><td>1.0–1.5</td><td>1.0–1.5</td><td>0.75–1.30</td></tr>
      <tr><td>Active metabolites</td><td>Yes</td><td>Yes</td><td>No</td></tr>
      <tr><td>Clearance (mL/kg/min)</td><td>0.2–0.5</td><td>6–10</td><td>1.0–1.5</td></tr>
    </tbody>
  </table></div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Diazepam.</b> High lipid solubility favours oral absorption and a rapid onset of central effects; it is ~95% bound to albumin and does not induce enzymes. [[K3 s. 281]] In the liver it is oxidised to active metabolites (desmethyldiazepam, oxazepam, temazepam) and excreted in the urine as glucuronides; during infusion the context-sensitive half-time becomes very long. [[K3 s. 281]] It may cause some cardiorespiratory depression; liver failure and cimetidine prolong its effect, opioids/alcohol accentuate respiratory depression, and like other BDZs it reduces MAC. [[K3 s. 281]]</li>
    <li><b>Lorazepam.</b> It is well absorbed orally and IM, ~95% protein-bound, and forms inactive metabolites by glucuronidation that are excreted in the urine; it is anxiolytic and amnesic in premedication. [[K3 s. 281]] It is first-line in status epilepticus: IV, sublingual or rectal 50–100 μg/kg (max 4 mg) at 1–12 years, 4 mg at &gt;12 years. [[K3 s. 281]]</li>
    <li><b>Temazepam.</b> It is used as a night-time sedative and for anxiolytic premedication and has no distinctive features. [[K3 s. 282]] It is well absorbed from the gut, 75% protein-bound, with a Vd of 0.8 L/kg and a t½ of ~8 hours; 80% is excreted unchanged in the urine, while glucuronidation occurs in the liver and very little is converted to oxazepam; it may produce a hangover effect the next day. [[K3 s. 282]]</li>
    <li><b>Chlordiazepoxide.</b> It was the first clinical BDZ; it is used as an anxiolytic sedative in alcohol withdrawal and for short-term anxiety, with the daily regimen individually titrated from 5 mg 3 times daily to 25 mg 4 times daily. [[K3 s. 282]] Its oral bioavailability is high, its complex metabolic pathway produces several active metabolites. Its t½ is 5–30 hours and may be longer in older patients. [[K3 s. 282]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book states that &lt;5% of midazolam is converted to oxazepam and that 80% of temazepam is excreted unchanged in the urine; the minor metabolite of midazolam is 4-hydroxymidazolam, whereas temazepam is excreted in the urine mainly as a conjugated metabolite.</div>
</section>

<section class="wrap blk ders-sec" id="a18a-flumazenil">
  <h2>Flumazenil and Z-drugs</h2>
  <p class="intro">Flumazenil competitively reverses the effects of benzodiazepines, whereas Z-drugs are structurally distinct hypnotics that act on the BDZ receptor. [[K3 s. 282–284]]</p>
  <ul class="ozet"><li>It is given IV in 100 μg increments and acts within 2 minutes. [[K3 s. 282]]</li><li>Because its half-life is about 1 hour, an additional dose or an infusion may be needed. [[K3 s. 282]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>How does flumazenil compete for the same binding site?</h3></div><div data-viz="a18a_flumazenil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative view of the receptor. [[K3 s. 282–283]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Flumazenil (imidazobenzodiazepine)</span><ul class="ozet" style="margin-top:8px">
      <li>It reverses excessive sedation after minor procedures and the effects of BDZ overdose; caution is needed in mixed-drug overdose because it may precipitate seizures. [[K3 s. 282]]</li>
      <li>It is a competitive antagonist with some agonist activity; its precipitation of seizures may be due to inverse agonist activity. [[K3 s. 283]]</li>
      <li>It may cause nausea and vomiting; it may precipitate anxiety, agitation and seizures, especially in epileptic patients. [[K3 s. 283]]</li>
      <li>It is 50% protein-bound; it undergoes extensive hepatic metabolism to inactive compounds, which are excreted in the urine. [[K3 s. 283]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Z-drugs (non-BDZ hypnotics)</span><ul class="ozet" style="margin-top:8px">
      <li>Zopiclone (t½ ~5 h), zolpidem (2 h) and zaleplon (1 h) act through the BDZ receptor but are not structurally BDZs. [[K3 s. 284]]</li>
      <li>Although they were developed to overcome dependence and next-day sedation, they carry all the side effects of BDZs. [[K3 s. 284]]</li>
      <li>Switching is recommended only if there is intolerance specific to one particular BDZ; in general intolerance, intolerance to Z-drugs is equally likely to develop. [[K3 s. 284]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a18a-deks">
  <h2>The α₂-agonist: dexmedetomidine</h2>
  <p class="intro">Dexmedetomidine is the active S-enantiomer of medetomidine and, with its high α₂ selectivity, produces sedation close to physiological sleep (the R-form is inactive). [[K3 s. 283]]</p>
  <div class="viz"><div class="viz-head"><h3>Why does arterial pressure change direction with dexmedetomidine?</h3></div><div data-viz="a18a_deks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The vessel lumen and noradrenaline release are shown schematically/qualitatively. [[K3 s. 283–284]]</p></div>
  <ul class="ozet">
    <li><b>Presentation and use.</b> The vial contains a colourless 100 μg/mL solution, typically diluted to 4–8 μg/mL. It is used for mild–moderate sedation (RASS) in ICU patients (usually ventilated), for procedural sedation (including paediatric) and in balanced general anaesthesia. [[K3 s. 283]]</li>
    <li><b>Dose.</b> In the ICU the starting dose is 0.7 μg/kg/h (range 0.2–1.4 μg/kg/h). In anaesthesia, the loading infusion runs at 1 μg/kg/h for 10 min, followed by maintenance at 0.2–0.6 μg/kg/h. Infusion rates of 5–10 μg/kg/h have rarely been described when dexmedetomidine is used as the sole agent for general anaesthesia. [[K3 s. 283]]</li>
    <li><b>CNS effects.</b> The α₂:α₁ ratio is 1600:1 (8 times as selective as clonidine). It produces sedation and anxiolysis. EEG findings support the resemblance to physiological sleep. Some protocols report less delirium. Analgesia results from reduced release of transmitters involved in nociception in the substantia gelatinosa of the dorsal horn of the spinal cord. [[K3 s. 283]]</li>
    <li><b>CVS and respiration.</b> Hypertension develops first through vascular α₂B receptors, followed by hypotension and bradycardia through reduced central NA; this profile is more frequent during the loading phase, asystole has rarely been reported with dexmedetomidine alone, and extreme caution is needed in conduction defects. [[K3 s. 284]] Respiration appears not to be impaired and the airway remains open; its decongestant and antisialagogue effects may be an advantage in fibreoptic intubation. [[K3 s. 284]]</li>
    <li><b>Kinetics.</b> Oral absorption is unpredictable (bioavailability &lt;20%). Buccal administration gives a bioavailability of &gt;75% and prevents initial hypertension. It is 94% protein-bound and crosses easily into the brain; inactive metabolites formed by Phase I (hydroxylation) and Phase II (glucuronidation, methylation) are excreted in the urine, and the dose is reduced only in hepatic impairment. Distribution t½ is 6 min, elimination t½ ~2 h, clearance ~40 L/h and Vd 118 L (increased in hypoalbuminaemia). [[K3 s. 284]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book gives the anaesthetic loading dose as 1 μg/kg/h over 10 minutes; the standard adult loading dose is a total of 1 μg/kg given over 10 minutes.</div>
</section>

<section class="wrap blk ders-sec" id="a18a-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far18a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a18a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A midazolam or dexmedetomidine infusion is planned for sedation in intensive care. Explain the mechanism of action and pharmacokinetic properties of the two drugs, and how to reverse the effects of midazolam if excessive sedation develops.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Midazolam binds to the α subunit of the GABAA receptor and potentiates Cl⁻ conductance; dexmedetomidine is α₂-selective (1600:1) and inhibits NA release in the locus coeruleus. [[K3 s. 279]] [[K3 s. 283]]</li>
    <li>At pH 3.5, midazolam is in its open-ring form, is water-soluble and is painless on injection. At pH &gt;4, the ring closes and midazolam becomes lipid-soluble (pKa 6.5, 89% un-ionised at physiological pH). [[K3 s. 280]]</li>
    <li>The clearance of midazolam, 6–10 mL/kg/min, is higher than that of diazepam; it forms active 1-α hydroxymidazolam, which is conjugated and then excreted by the kidneys, and may interact with alfentanil via CYP3A3/4. [[K3 s. 280–281]]</li>
    <li>Dexmedetomidine provides sedation close to physiological sleep and analgesia; it gives a biphasic BP response, appears not to impair respiration, has a t½ of ~2 hours, and the dose is reduced only in hepatic impairment. [[K3 s. 283–284]]</li>
    <li>Flumazenil acts within 2 min in 100 μg IV increments; because of its short t½ (~1 h) an additional dose or infusion may be needed; it may precipitate seizures in mixed-drug overdose or epilepsy. [[K3 s. 282–283]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw the equilibrium scheme of midazolam at pH 3.5 (open, ionised) and pH 7.4 (closed, lipophilic), beside it the blood pressure–heart rate curve for dexmedetomidine loading/maintenance, and the titration in 100 μg increments for flumazenil. [[K3 s. 280]] [[K3 s. 282]] [[K3 s. 284]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why is the half-life prolonged in a diazepam infusion? What is the dose of lorazepam in status epilepticus? When should one switch to Z-drugs? [[K3 s. 281–282]] [[K3 s. 284]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a18a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>GABAA increases Cl⁻ conductance and the metabotropic GABAB increases K⁺ conductance; baclofen acts only through GABAB. [[K3 s. 279]]</li>
    <li>Midazolam is water-soluble at pH 3.5 (painless), 89% un-ionised and lipophilic at physiological pH, and has a clearance of 6–10 mL/kg/min. [[K3 s. 280–281]]</li>
    <li>Diazepam has the lowest clearance (0.2–0.5 mL/kg/min) and has active metabolites; lorazepam forms inactive metabolites. [[K3 s. 281]]</li>
    <li>Flumazenil is a competitive antagonist (t½ ~1 h); an additional dose/infusion may be needed, and there is a risk of seizures in epilepsy/mixed-drug overdose. [[K3 s. 282–283]]</li>
    <li>Dexmedetomidine (α₂:α₁ 1600:1) has a biphasic BP effect, appears to preserve respiration and is converted in the liver to inactive metabolites. [[K3 s. 283–284]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="18a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/17">← 17 · Antihypertensives</a><a href="#/dersler/farmakoloji/18b">Next: 18b · Antidepressants →</a></nav>
</section>`,
};
