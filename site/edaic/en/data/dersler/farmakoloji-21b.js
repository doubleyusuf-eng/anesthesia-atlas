/* Farmakoloji · Bölüm 21 · Ders 21b: Kolloidler, bikarbonat, mineraller ve beslenme (K3 s. 319–327, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far21b-1'] = {
  no: 1, kok: 'Colloids (gelatin, HES, albumin)', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 319–321]]',
  onermeler: [
    { t: 'The number-average molecular weight best reflects the mean weight of the osmotically active particles of a colloid.', d: true, n: 'True. It is obtained by dividing the total weight of all molecules by the total number of molecules; the manufacturer usually states the weight-average molecular weight, which is generally higher. [[K3 s. 319]]' },
    { t: 'Gelatins, like hydroxyethyl starches, are largely stored in the reticuloendothelial system.', d: false, n: 'False. More than 95% of infused gelatin is excreted unchanged in the urine. Unlike HES, gelatin is not stored in the RES. [[K3 s. 319]]' },
    { t: 'Hydroxyethyl starches have been shown to increase the risk of acute kidney injury in all patient groups.', d: true, n: 'True. They also accumulate in the RES and cause pruritus, and their EU licences have been suspended because of the risk of death/AKI in critically ill patients. [[K3 s. 320]]' },
    { t: 'Human albumin solutions (HAS) provide a marked survival benefit in patients with head injury.', d: false, n: 'False. In patients with head injury, human albumin solutions are associated with worse outcomes. [[K3 s. 321]]' },
    { t: 'Acidic drugs such as warfarin, aspirin, furosemide and amiodarone tend to bind mainly to albumin.', d: true, n: 'True. Basic drugs, in contrast, bind to α₁-acid glycoprotein; in hypoalbuminaemia the free fraction of drugs such as warfarin may increase. [[K3 s. 321]]' },
  ],
};
VERI.sorular['far21b-2'] = {
  no: 2, kok: 'Bicarbonate, magnesium, calcium and phosphorus', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 322–324]]',
  onermeler: [
    { t: 'Hypertonic 4.2% and 8.4% sodium bicarbonate solutions are not irritant to veins and can therefore be given rapidly by a peripheral route.', d: false, n: 'False. They are highly irritant and must be given slowly and only into a central vein; the 8.4% solution contains 1000 mmol/L Na⁺ and HCO₃⁻. [[K3 s. 322–323]]' },
    { t: 'Excessive sodium bicarbonate administration may impair myocardial activity by reducing ionised calcium and may worsen intracellular acidosis through the passage of dissolved CO₂.', d: true, n: 'True. It can also cause hypokalaemia, hypernatraemia, a leftward shift of the oxyhaemoglobin dissociation curve and hypercarbia in a ventilated patient. [[K3 s. 322]]' },
    { t: 'In magnesium toxicity, cardiac arrest is expected even when the plasma level falls below 4 mmol/L.', d: false, n: 'False. At >4 mmol/L, nausea, hyporeflexia and slurred speech occur; at >6, muscle weakness, respiratory depression and bradycardia; at >10 mmol/L, cardiac arrest. [[K3 s. 323]]' },
    { t: 'Calcium chloride contains three times as much Ca²⁺ per gram as calcium gluconate.', d: true, n: 'True. For myocardial stabilisation in hyperkalaemia, 10 mL of 10% CaCl₂ (central) or 30 mL of 10% Ca gluconate is indicated. [[K3 s. 324]]' },
    { t: 'Severe respiratory alkalosis, insulin, adrenaline and refeeding syndrome can cause hypophosphataemia through a shift into cells.', d: true, n: 'True. The normal serum phosphate range is 0.8–1.4 mmol/L, and clinical features include respiratory failure due to diaphragmatic weakness. [[K3 s. 324]]' },
  ],
};
VERI.sorular['far21b-3'] = {
  no: 3, kok: 'Parenteral and enteral nutrition and thiamine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 324–326]]',
  onermeler: [
    { t: 'Strong evidence shows that immune-enhancing enteral feeds containing omega-3, arginine and antioxidants provide a marked clinical benefit.', d: false, n: 'False. The book states that there is no evidence of benefit from disease-specific or immune-enhancing nutrition products. [[K3 s. 326]]' },
    { t: 'Standard parenteral nutrition bags initially contain the full amounts of all required vitamins and trace elements.', d: false, n: 'False. Standard bags generally contain no vitamins or trace elements; these must be added in a sterile pharmacy compounding area. [[K3 s. 324]]' },
    { t: 'In those at risk of refeeding syndrome, energy should be reduced to 10 or even 5 kcal/kg/day, and nitrogen (protein) to 50%.', d: true, n: 'True. High-dose B vitamins, early/frequent electrolyte measurement and aggressive replacement are also required. [[K3 s. 324–325]]' },
    { t: 'Medium-chain triglycerides are not incorporated into chylomicrons but go directly to the liver and cross the mitochondrial membrane passively.', d: true, n: 'True. They are also hydrolysed more rapidly by lipases (theoretical advantages). [[K3 s. 325]]' },
    { t: 'Starting nutrition in a patient depleted of B vitamins may precipitate Wernicke\'s encephalopathy; Pabrinex ampoule 1 contains thiamine, riboflavin and pyridoxine.', d: true, n: 'True. Ampoule 2 contains ascorbic acid, nicotinamide and glucose; IV Pabrinex is recommended for 3 days when starting PN. [[K3 s. 326]]' },
  ],
};

const A21B_NAV = [
  ['kolloid', 'Colloids'], ['bikarbonat', 'Bicarbonate'],
  ['magnezyum', 'Magnesium'], ['ca-p', 'Calcium & Phosphorus'],
  ['pn', 'Parenteral Nutrition'], ['enteral', 'Enteral nutrition & thiamine'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/21b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 21 · Lesson 21b', baslik: 'Colloids, bicarbonate, minerals and nutrition',
  lede: 'Following crystalloids and fluid physiology (<a href="#/dersler/farmakoloji/21a">21a</a>), this lesson covers semisynthetic and plasma-derived colloids, sodium bicarbonate, the main minerals, and parenteral/enteral nutrition and thiamine support. [[K3 s. 319–326]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A21B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a21b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a21b-kolloid">
  <h2>Colloids: gelatins, HES and albumin</h2>
  <p class="intro">Colloids are homogeneous, non-crystalline substances in which large molecules or microscopic particles are dispersed in a second substance; the particles do not settle, cannot be separated by ordinary filtration or centrifugation, and are mostly presented in 0.9% NaCl (sometimes in glucose or a balanced solution). [[K3 s. 319]]</p>
  <ul class="ozet">
    <li>More than 95% of gelatins are excreted unchanged in the urine. [[K3 s. 319]]</li>
    <li>HES may accumulate in the reticuloendothelial system. [[K3 s. 320]]</li>
    <li>Albumin binds acidic drugs in plasma. [[K3 s. 321]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Electrolyte load in two gelatin solutions</h3></div><div data-viz="a21b_kolloid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Plotted by multiplying the concentrations in Table 21.2 by the volume. [[K3 s. 320]]</p></div>
  <ul class="ozet">
    <li><b>Classification.</b> They are divided into semisynthetic colloids (gelatins, dextrans, which are no longer used IV, and hydroxyethyl starches [HES]) and natural human plasma derivatives (human albumin solutions [HAS], plasma protein fraction, fresh frozen plasma, immunoglobulin). [[K3 s. 319]]</li>
    <li><b>Gelatins.</b> High molecular weight proteins made from bovine gelatin by heating and cooling: succinylated (Gelofusine™) or urea cross-linked (Haemaccel™). The number-average molecular weight best reflects the mean weight of the osmotically active particles. Manufacturers usually quote the weight-average molecular weight, which is generally higher. More than 95% of infused gelatin is excreted unchanged in the urine. Gelatins are not stored in the RES. The no-absorption rule and the interaction of forces in the revised Starling equation explain why gelatins often expand plasma volume to a similar extent to crystalloids. The only important side effect is anaphylaxis/anaphylactoid reaction at ~6.2/100,000 (similar to rocuronium); evidence of an effect on coagulation is not conclusive. Because of its calcium content, blood must not be infused through a giving set previously used for Haemaccel™; European guidelines advise avoiding gelatin in patients with severe sepsis or head injury, those at risk of AKI and organ donors. [[K3 s. 319–320]]</li>
    <li><b>Hydroxyethyl starches (HES).</b> Adding hydroxyethyl groups to the anhydroglucose residues of amylopectin increases solubility and reduces metabolism (prolonging the half-life). They are classified by concentration, MW, degree of substitution and C2:C6 ratio, and there are many more preparations than for gelatins. High molecular weight preparations expand plasma volume for the longest time but are associated with adverse effects. The effect of low molecular weight preparations is short-lived. Medium molecular weight preparations offer the best balance. They increase the risk of AKI in all patient groups; the effect on coagulation varies with MW and degree of substitution, and RES accumulation causes pruritus, with anaphylaxis in ~1/20,000. The book notes that EU licences were suspended in 2018 because of the risk of death/AKI in critically ill patients, sepsis, renal failure and cardiac surgery. [[K3 s. 320]]</li>
    <li><b>Albumin and HAS.</b> It makes up ~50% of plasma proteins (the other 50% being α₁/α₂/β/γ-globulin); it has 585 amino acids, a weight of 69,000 Da and a 3-domain α-helical structure, and through its negative charge it makes the largest contribution to colloid oncotic pressure. Acidic drugs (warfarin, aspirin, furosemide, amiodarone) tend to bind to albumin and basic drugs to α₁-acid glycoprotein; hypoalbuminaemia may increase the free fraction. It carries bilirubin, fatty acids, Ca²⁺, Mg²⁺ and, because of its abundance, a significant amount of steroid. It is synthesised in the liver in response to changes in plasma oncotic pressure (10–15 g/day, t½ 20 days), and less than 50% is intravascular (the rest is in skin, muscle, gut, liver and subcutaneous tissue). Synthesis is normally balanced with metabolism; when metabolism or renal/GI loss rises markedly it may fail to keep up and hypoalbuminaemia develops. HAS is used in pancreatitis, burns, plasma exchange, ascites requiring large-volume paracentesis, hepatorenal syndrome, spontaneous bacterial peritonitis and some paediatric nephrotic syndromes; in head injury it is associated with worse outcomes. 4.5% and 5% are iso-oncotic and 20% is hyperoncotic. Plasma from thousands of donors is purified by cold ethanol fractionation or chromatography and then pasteurised, yielding a product containing more than 99% albumin. The UK uses imported plasma because of the risk of vCJD. There are 8 manufacturers, and no two products are identical. [[K3 s. 321]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Colloid</th><th>Na⁺ / Cl⁻ / K⁺ (mmol/L)</th><th>Ca²⁺ / Mg²⁺ (mmol/L)</th><th>Other</th><th>pH</th></tr></thead>
    <tbody>
      <tr><td><b>Gelofusine</b></td><td>154 / 125 / 0.4</td><td>0.4 / 0.4</td><td>Gelatin 40 g</td><td>7.4</td></tr>
      <tr><td><b>Haemaccel 3.5%</b></td><td>145 / 145 / 5.1</td><td>6.25 / 0</td><td>Gelatin 35 g</td><td>7.3</td></tr>
      <tr><td><b>Hespan 6%</b></td><td>154 / 154 / 0</td><td>0 / 0</td><td>Starch 60 g</td><td>5.5</td></tr>
      <tr><td><b>4.5% human albumin</b></td><td>100–160 / 100–160 / &lt;2</td><td>0 / 0</td><td>Albumin 45 g, citrate &lt;15</td><td>6.9 ± 0.5</td></tr>
      <tr><td><b>20% human albumin</b></td><td>50–120 / &lt;40 / &lt;10</td><td>0 / 0</td><td>Albumin 200 g</td><td>6.9 ± 0.5</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> The book states that HES licences were suspended across the EU in 2018; in 2018 a decision was made to keep them on the market with additional measures, and the decision to suspend the licences was taken in 2022.</div>
</section>

<section class="wrap blk ders-sec" id="a21b-bikarbonat">
  <h2>Sodium bicarbonate</h2>
  <p class="intro">In the bicarbonate–carbonic acid system, the main extracellular buffer, carbonic acid rapidly dissociates into dissolved CO₂ and water; the system becomes more effective as pH falls below normal, and the book gives the ratio of dissolved CO₂ to bicarbonate as 20:1. [[K3 s. 322]]</p>
  <ul class="ozet">
    <li>The 1.26% solution contains 150 mmol/L Na⁺ and the same amount of HCO₃⁻. [[K3 s. 322]]</li>
    <li>In the 8.4% solution the concentration of each ion is 1000 mmol/L. [[K3 s. 322]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How do CO₂ and bicarbonate cross the cell membrane?</h3></div><div data-viz="a21b_bikarbonat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic passage. The numbers of particles do not indicate a permeability ratio. [[K3 s. 322]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Solutions and use</span><ul class="ozet" style="margin-top:8px">
      <li>1.26% (150 mmol/L Na⁺ and HCO₃⁻) and 1.4% are isotonic or slightly hypotonic (they contain no Cl⁻ and can be used for maintenance); 4.2% and 8.4% are hypertonic and highly irritant, must be given only into a central vein, and carry a marked sodium load (8.4%: 1000 mmol/L Na⁺ and HCO₃⁻). [[K3 s. 322]]</li>
      <li>Uses: severe inorganic metabolic acidosis (pH &lt;7.1), forced alkaline diuresis, hyperkalaemia, dysrhythmia/QT prolongation in TCA overdose, correction of [H⁺] for enzyme efficiency, CVS stability while the cause is corrected when given slowly (pH &gt;7.1 is thought to reverse myocardial depression and reduced catecholamine sensitivity), and dialysate buffer. [[K3 s. 322]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Side effects and administration</span><ul class="ozet" style="margin-top:8px">
      <li>Hypokalaemia, hypernatraemia and, in overdose, myocardial impairment and dysrhythmias from reduced ionised Ca²⁺ develop; the Hb-O₂ curve shifts to the left. [[K3 s. 322]]</li>
      <li>In a ventilated patient, hypercarbia develops unless ventilation is temporarily increased; because dissolved CO₂ crosses the membrane easily while bicarbonate crosses poorly, intracellular acidosis may worsen and impair myocardial contractility. [[K3 s. 322]]</li>
      <li>The cardiovascular effect depends on which predominates (correction of pH and enzyme kinetics, intracellular acidosis, or hypocalcaemia); it should be given slowly to minimise the adverse effect on ionised Ca²⁺. [[K3 s. 322–323]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The direction of the 20:1 ratio is written the wrong way round in the book; at a normal pH of ~7.4, the ratio of bicarbonate to dissolved CO₂ (HCO₃⁻ : CO₂) is approximately 20:1.</div>
</section>

<section class="wrap blk ders-sec" id="a21b-magnezyum">
  <h2>Magnesium</h2>
  <p class="intro">Magnesium, the second most abundant intracellular cation after K⁺ (99% intracellular), plays a key role as an enzyme cofactor and in ATP function, neurotransmission and neuromuscular excitability (normal 0.7–1.0 mmol/L). [[K3 s. 323]]</p>
  <ul class="ozet">
    <li>&gt;4 mmol/L — nausea, hyporeflexia and slurred speech. [[K3 s. 323]]</li>
    <li>&gt;6 mmol/L — muscle weakness, respiratory depression and bradycardia. [[K3 s. 323]]</li>
    <li>&gt;10 mmol/L — cardiac arrest. [[K3 s. 323]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>4 g MgSO₄ loading in eclampsia</h3></div><div data-viz="a21b_magnezyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The graph shows loading at a constant rate. The maintenance infusion is a separate phase. [[K3 s. 323]]</p></div>
  <ul class="ozet">
    <li><b>Preparation and use.</b> MgSO₄ is presented as a 20% or 50% solution (a 10 mL vial of 50% = 5 g = 20 mmol). In acute severe asthma, 2 g IV over 20 minutes (smooth muscle relaxation is thought to be the mechanism, evidence limited); for seizure prevention in severe pre-eclampsia and treatment of eclampsia, a 4 g loading dose over 5–15 min followed by an infusion of 1 g per hour for 24 h (after an eclamptic seizure, continue the infusion for 24 h after the last seizure; in recurrent seizures, an additional 2–4 g over 5–15 min); torsades de pointes and other VT/SVT; and also as an analgesic adjunct (may reduce opiate requirement). [[K3 s. 323]]</li>
    <li><b>Hypermagnesaemia (&gt;1.05 mmol/L).</b> It is usually due to excessive parenteral administration; a rapid/excessive IV dose may cause flushing, hypotension, weakness, bradycardia and severe CVS depression (&gt;4 mmol/L nausea, hyporeflexia, slurred speech; &gt;6 muscle weakness, respiratory depression, bradycardia; &gt;10 cardiac arrest). It is treated with IV calcium, the physiological antagonist. [[K3 s. 323]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a21b-ca-p">
  <h2>Calcium and phosphorus</h2>
  <p class="intro">Calcium is the central cation in muscle contraction, excitable tissue and messenger functions, whereas phosphorus forms part of ATP, cAMP and 2,3-DPG (normal serum phosphate 0.8–1.4 mmol/L). [[K3 s. 323–324]]</p>
  <ul class="ozet">
    <li>Calcium preparations are used in hypocalcaemic tetany or hyperkalaemia. [[K3 s. 324]]</li>
    <li>IV phosphate is given by prolonged infusion in symptomatic or severe hypophosphataemia. [[K3 s. 324]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How full is the syringe for equivalent calcium?</h3></div><div data-viz="a21b_ca_p"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The syringe scale is the same in both views. [[K3 s. 324]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Calcium</span><ul class="ozet" style="margin-top:8px">
      <li>The main IV preparations are calcium gluconate and calcium chloride; because of the extra mass of gluconate, calcium chloride contains three times as much Ca²⁺ per gram as calcium gluconate. [[K3 s. 323–324]]</li>
      <li>It is used to treat hypocalcaemic tetany or acute hyperkalaemia; in hyperkalaemia, 10 mL of 10% calcium chloride (via a central line) or 30 mL of 10% calcium gluconate is indicated to stabilise the myocardium. [[K3 s. 324]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Phosphorus</span><ul class="ozet" style="margin-top:8px">
      <li>Most is in bone; serum phosphate is regulated by intake and by renal reabsorption controlled by parathyroid hormone. [[K3 s. 324]]</li>
      <li>Common causes of hypophosphataemia are redistribution into cells (refeeding syndrome, severe respiratory alkalosis, sepsis, insulin, adrenaline and glucose; common in the treatment of diabetic hyperglycaemia), increased urinary excretion and reduced intestinal absorption. [[K3 s. 324]]</li>
      <li>Features are arrhythmias, respiratory failure due to muscle weakness (especially of the diaphragm), seizures, confusion and paraesthesia. IV phosphate, available in various preparations, is indicated in symptomatic or severe disease; because rapid administration may cause thrombophlebitis or hypocalcaemia, it is given as a prolonged infusion. [[K3 s. 324]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a21b-pn">
  <h2>Parenteral nutrition and refeeding syndrome</h2>
  <p class="intro">Parenteral nutrition (PN) delivers elemental macronutrients that need no digestion, in an all-in-one bag; because of its high osmolality it generally requires central access. [[K3 s. 324]]</p>
  <ul class="ozet">
    <li>High-osmolality PN generally requires central venous access. [[K3 s. 324]]</li>
    <li>Low-osmolarity solutions can be given through a peripheral vein. [[K3 s. 324]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does the clinical phase change the daily energy target?</h3></div><div data-viz="a21b_pn"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The values beside the lines are daily energy per kg (kcal/kg/day). [[K3 s. 324]]</p></div>
  <ul class="ozet">
    <li><b>Energy, macronutrients and nitrogen.</b> A peripheral vein can be used for low-osmolarity solutions; vitamins and trace elements are added to standard bags in a sterile pharmacy. 20–25 kcal/kg/day is recommended in acute critical illness and 25–30 in recovery (overfeeding is harmful). Up to 60% of the non-protein calories are glucose and up to 40% lipid (LCT with phospholipid/essential fatty acids from soya [the most common], fish, olive oil, and theoretically advantageous medium-chain triglycerides [rapid hydrolysis, direct to the liver without incorporation into chylomicrons, passive mitochondrial entry]). Nitrogen is given as a mixture of essential and non-essential amino acids at 0.8–1.5 g protein (0.13–0.24 g nitrogen)/kg/day. [[K3 s. 324–325]]</li>
    <li><b>Complications and monitoring.</b> Vascular access complications and metabolic complications (refeeding syndrome, fatty liver, abnormal LFTs, hyperglycaemia, micronutrient deficiencies) occur; trace elements should be measured regularly and added to the bag as needed, and Zn, Se, Mn, ferritin, folate, B₁₂ and vitamin D should be measured at the start and after 6 weeks of use. [[K3 s. 325]]</li>
    <li><b>Refeeding syndrome.</b> It develops with fluid/electrolyte shifts during aggressive nutritional rehabilitation of malnourished patients and can be fatal if not detected and treated early. In an at-risk patient, energy should be reduced to 10 or even 5 kcal/kg/day and nitrogen to 50%. Features: hypophosphataemia, hypokalaemia, CCF, peripheral oedema, rhabdomyolysis and seizures; high-dose B vitamins, frequent electrolyte measurement and aggressive replacement are required. [[K3 s. 324–325]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a21b-enteral">
  <h2>Enteral nutrition and thiamine</h2>
  <p class="intro">Enteral nutrition is given by gastric or jejunal tube (~50% of calories from carbohydrate, 30% from lipid and the rest from protein) and most products provide the daily vitamin and mineral requirements; formulations vary in osmolarity, calorie density, protein content and whether they are predigested. [[K3 s. 325–326]]</p>
  <ul class="ozet">
    <li>A standard enteral product provides 1 kcal/mL. [[K3 s. 326]]</li>
    <li>Concentrated products used in fluid restriction can reach 2 kcal/mL. [[K3 s. 326]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>In what form is protein present in an enteral product?</h3></div><div data-viz="a21b_enteral"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic view. The ribbon shows the folding of whole protein and the separate pieces show the predigested product. [[K3 s. 326]]</p></div>
  <ul class="ozet">
    <li><b>Enteral categories and density.</b> They fall into three main groups: polymeric (whole protein), predigested (short peptide/free amino acid; may be useful in malabsorption unresponsive to pancreatic enzymes or in persistent diarrhoea) and disease-specific/immune-enhancing (omega-3, arginine, antioxidants — no evidence of benefit). The standard product is 1 kcal/mL (lactose-free, isotonic; contains fatty acids, simple and complex carbohydrate), and in fluid-restricted patients concentrated products reach up to 2 kcal/mL (they may become hyperosmolar and contribute to diarrhoea); low-Na⁺, low-K⁺ and fibre-containing products are also available. [[K3 s. 326]]</li>
    <li><b>Thiamine (B₁) and Pabrinex.</b> Deficiency is common in alcohol misuse and malnutrition; it causes peripheral neuropathy, cardiomyopathy and Wernicke–Korsakoff syndrome, which can progress to Korsakoff psychosis (thiamine 100 mg/day is recommended for regular alcohol drinkers). Because starting calories in a B vitamin-depleted patient can precipitate Wernicke's, IV B vitamins (Pabrinex) for 3 days are recommended at the start of PN. Pabrinex is supplied as a pair of ampoules: ampoule 1 (thiamine, riboflavin, pyridoxine), ampoule 2 (ascorbic acid, nicotinamide, glucose). Treatment of suspected or established Wernicke's encephalopathy is 2–3 pairs IV or IM 3 times daily; it can also be used in B and C vitamin deficiency. [[K3 s. 326]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a21b-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far21b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far21b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far21b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a21b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Parenteral nutrition is started in a severely malnourished alcohol-dependent intensive care patient, and soon afterwards hypophosphataemia and respiratory distress develop. Explain the energy/nitrogen plan in parenteral nutrition, refeeding syndrome, the management of hypophosphataemia and thiamine prophylaxis.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>In acute critical illness 20–25 kcal/kg/day and 0.8–1.5 g protein/kg/day are recommended, but in patients at risk of refeeding syndrome, energy should be reduced to 10 or even 5 kcal/kg/day and nitrogen to 50%. [[K3 s. 324–325]]</li>
    <li>Refeeding syndrome develops with fluid/electrolyte shifts during aggressive rehabilitation and can be fatal; its features are hypophosphataemia, hypokalaemia, CCF, peripheral oedema, rhabdomyolysis and seizures. [[K3 s. 325]]</li>
    <li>Insulin, glucose and refeeding shift phosphate into cells and can worsen hypophosphataemia (normal serum phosphate 0.8–1.4 mmol/L); it causes arrhythmia, respiratory failure due to diaphragmatic weakness, seizures and confusion, and IV phosphate is given by prolonged infusion because of the risk of thrombophlebitis/hypocalcaemia. [[K3 s. 324]]</li>
    <li>Starting nutritional support in a patient depleted of B vitamins can precipitate Wernicke's encephalopathy. For prophylaxis, IV Pabrinex (ampoules 1 + 2) is given for 3 days at the start of PN. For confirmed or suspected Wernicke's encephalopathy, 2–3 pairs of ampoules are given IV or IM 3 times daily. [[K3 s. 326]]</li>
    <li>Zinc, selenium, manganese, ferritin, folate, B₁₂ and vitamin D should be measured at the start and after 6 weeks of PN; because of the high osmolality, central venous access should be used. [[K3 s. 324–325]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw a diagram of the parenteral nutrition macronutrient proportions (glucose up to 60%, lipid up to 40%), beneath it the energy/nitrogen restriction in refeeding risk, the electrolyte/organ features (including hypophosphataemia) and thiamine (Pabrinex) prophylaxis. [[K3 s. 324–325]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What are the main differences between gelatins and HES? What are the thresholds of hypermagnesaemia and the dangers of rapid/excessive bicarbonate administration? [[K3 s. 319–320]] [[K3 s. 322–323]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a21b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>More than 95% of gelatins are excreted unchanged (no RES accumulation; blood is not given through the same set as Haemaccel™); HES increases the risk of AKI and accumulates in the RES. [[K3 s. 319–320]]</li>
    <li>Albumin binds acidic drugs; HAS is associated with worse outcomes in head injury. [[K3 s. 321]]</li>
    <li>4.2% and 8.4% bicarbonate are given only centrally; a rapid/excessive dose lowers ionised Ca²⁺ and may worsen intracellular acidosis through CO₂ passage. [[K3 s. 322–323]]</li>
    <li>In pre-eclampsia MgSO₄ is given as 4 g + 1 g/h (&gt;10 mmol/L arrest; treatment is IV calcium); CaCl₂ contains 3 times as much Ca²⁺ per gram as gluconate. [[K3 s. 323–324]]</li>
    <li>In patients at risk of refeeding syndrome, energy is reduced to 10 (or even 5) kcal/kg/day and nitrogen to 50%; IV Pabrinex for 3 days is recommended at the start of PN. [[K3 s. 324–326]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="21b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/21a">← 21a · Fluid compartments and crystalloids</a><a href="#/dersler/farmakoloji/22">Next: 22 · Diuretics →</a></nav>
</section>`,
};
