/* Farmakoloji · Bölüm 22 · Diüretikler (K3 s. 328–333, Türkçe çalışma çevirisinin sayfaları). Pilot ders: biçim örneği. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far22-1'] = {
  no: 1, kok: 'Thiazide diuretics', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 328–330]]',
  onermeler: [
    { t: 'Their main site of action is the thick ascending limb of the loop of Henle.', d: false, n: 'False. Thiazides mainly inhibit Na⁺ and Cl⁻ reabsorption in the early segment of the distal tubule; loop diuretics act in the thick ascending limb. [[K3 s. 328]] [[K3 s. 330]]' },
    { t: 'They may cause hypercalcaemia by reducing renal Ca²⁺ excretion.', d: true, n: 'True. Loop diuretics, by contrast, increase Ca²⁺ excretion. [[K3 s. 329–330]]' },
    { t: 'Their antihypertensive effect continues to increase in proportion to the dose.', d: false, n: 'False. The antihypertensive effect reaches its maximum at a low dose. [[K3 s. 329]]' },
    { t: 'The hypokalaemia they cause may prolong the effect of non-depolarising muscle relaxants.', d: true, n: 'True. This thiazide interaction is important in anaesthesia. [[K3 s. 330]]' },
    { t: 'Chlorothiazide is absorbed from the gut better than bendroflumethiazide.', d: false, n: 'False. Bendroflumethiazide is well absorbed; absorption of chlorothiazide is incomplete and variable. [[K3 s. 330]]' },
  ],
};
VERI.sorular['far22-2'] = {
  no: 2, kok: 'Loop diuretics, amiloride and spironolactone', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 330–332]]',
  onermeler: [
    { t: 'Furosemide increases renal blood flow.', d: true, n: 'True. Blood is redirected from the juxtaglomerular region to the outer cortex; thiazides, by contrast, reduce renal blood flow. [[K3 s. 329–330]]' },
    { t: 'In acute pulmonary oedema, the benefit of furosemide is seen only after diuresis begins.', d: false, n: 'False. Preload and dyspnoea fall before any change that could be attributed to diuresis. [[K3 s. 330]]' },
    { t: 'The oral bioavailability of bumetanide is higher than that of furosemide.', d: true, n: 'True. It is 65% for furosemide and 95% for bumetanide. [[K3 s. 331]]' },
    { t: 'Amiloride causes hypokalaemic, hypochloraemic metabolic alkalosis.', d: false, n: 'False. This picture is characteristic of thiazide and loop diuretics; amiloride sometimes causes hyperkalaemia. [[K3 s. 331]]' },
    { t: 'The diuresis produced by spironolactone is limited.', d: true, n: 'True. Only 2% of Na⁺ reabsorption is under the control of aldosterone. [[K3 s. 331]]' },
  ],
};
VERI.sorular['far22-3'] = {
  no: 3, kok: 'Mannitol and acetazolamide', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 332–333]]',
  onermeler: [
    { t: 'Mannitol is reabsorbed in the renal tubules.', d: false, n: 'False. It is freely filtered at the glomerulus and not reabsorbed; this is why it raises the osmolality of the filtrate. [[K3 s. 332]]' },
    { t: 'If the blood–brain barrier is damaged, mannitol may increase cerebral oedema.', d: true, n: 'True. Mannitol crosses the barrier and draws water into the brain. [[K3 s. 332]]' },
    { t: 'The ICP-lowering effect of mannitol persists with prolonged administration.', d: false, n: 'False. The acute reduction does not continue during prolonged administration. [[K3 s. 332]]' },
    { t: 'The elimination half-life of mannitol is 100 minutes.', d: true, n: 'True. Being filtered and not reabsorbed explains this short half-life. [[K3 s. 333]]' },
    { t: 'Acetazolamide produces alkaline urine.', d: true, n: 'True. H⁺ excretion is inhibited, HCO₃⁻ is not reabsorbed and the urine becomes alkaline. [[K3 s. 333]]' },
  ],
};

const A22_NAV = [
  ['gruplar', 'Groups'], ['tiyazid', 'Thiazides'], ['loop', 'Loop'], ['tutucu', 'K⁺-sparing'],
  ['mannitol', 'Mannitol'], ['ka', 'Acetazolamide'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/22'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 22', baslik: 'Diuretics',
  lede: 'Diuretics are drugs that act on the kidney to increase urine production. [[K3 s. 328]] The differences between the groups are largely determined by where in the nephron they act. [[K3 s. 328–333]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A22_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a22-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a22-gruplar">
  <h2>Six groups and their sites of action in the nephron</h2>
  <p class="intro">The kidney maintains fluid, electrolyte and acid–base balance; it also has an endocrine function, secreting renin and erythropoietin. [[K3 s. 328]] Diuretics fall into six groups. [[K3 s. 328]]</p>
  <div class="viz"><div class="viz-head"><h3>Where in the nephron does each group act?</h3></div><div data-viz="a22_yer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The highlighted segment shows the site of action of the selected group (Figure 22.1). [[K3 s. 328–333]]</p></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Group</th><th>Example</th><th>K⁺ and acid–base balance</th></tr></thead>
    <tbody>
      <tr><td><b>Thiazides</b></td><td>Bendroflumethiazide, chlorothiazide, metolazone</td><td>Hypokalaemia, hypochloraemic alkalosis [[K3 s. 328]]</td></tr>
      <tr><td><b>Loop</b></td><td>Furosemide, bumetanide</td><td>Hypokalaemia, hypochloraemic alkalosis [[K3 s. 330]]</td></tr>
      <tr><td><b>K⁺-sparing</b></td><td>Amiloride</td><td>Sometimes hyperkalaemia; does not cause alkalosis [[K3 s. 331]]</td></tr>
      <tr><td><b>Aldosterone antagonist</b></td><td>Spironolactone, potassium canrenoate</td><td>Hyperkalaemia [[K3 s. 331–332]]</td></tr>
      <tr><td><b>Osmotic</b></td><td>Mannitol</td><td>Not stated in the book</td></tr>
      <tr><td><b>Carbonic anhydrase inhibitor</b></td><td>Acetazolamide</td><td>Hyperchloraemic acidosis, alkaline urine [[K3 s. 333]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a22-tiyazid">
  <h2>Thiazides</h2>
  <p class="intro">They are moderately potent diuretics chemically related to the sulphonamides; they inhibit Na⁺ and Cl⁻ reabsorption in the early segment of the distal tubule. [[K3 s. 328]]</p>
  <div class="viz"><div class="viz-head"><h3>Why does Na⁺ reaching the distal tubule cause K⁺ loss?</h3></div><div data-viz="a22_tiyazid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 328]]</p></div>
  <ul class="ozet">
    <li><b>Use.</b> Mild heart failure and hypertension, alone or with other drugs. [[K3 s. 328]] They have also been used in diabetes insipidus: the diuresis reduces glomerular filtration, and the proximal tubule reabsorbs more Na⁺ and water. [[K3 s. 328]] They have also been used in renal tubular acidosis. [[K3 s. 328]]</li>
    <li><b>Metolazone.</b> Shows a very strong synergistic effect with a loop diuretic; useful in severe oedema. [[K3 s. 328]]</li>
    <li><b>Cardiovascular and renal.</b> The antihypertensive effect appears to depend on reductions in plasma volume and systemic vascular resistance; it reaches its maximum at a low dose. [[K3 s. 329]] They may reduce renal blood flow and glomerular filtration rate. [[K3 s. 329]]</li>
    <li><b>Biochemical.</b> Hypokalaemia (dangerous arrhythmias in patients taking digoxin; controlled with oral K⁺ or a K⁺-sparing diuretic), hypercalcaemia, hyponatraemia, hypomagnesaemia, hypochloraemic alkalosis. [[K3 s. 329]] Because they are secreted by the same tubular pathway as uric acid, they may precipitate gout. [[K3 s. 329]] Thiazides slightly increase bicarbonate excretion by reducing carbonic anhydrase activity. [[K3 s. 328]]</li>
    <li><b>Metabolic.</b> Reduced glycogenesis, reduced insulin secretion and increased glycogenolysis raise blood glucose, particularly in patients with diabetes. [[K3 s. 329]] Cholesterol and triglycerides increase. [[K3 s. 329]]</li>
    <li><b>Rare.</b> Aplastic and haemolytic anaemia, leucopenia, agranulocytosis, thrombocytopenia; impotence, rash, photosensitivity; pancreatitis with bendroflumethiazide. [[K3 s. 329]]</li>
    <li><b>Interaction.</b> Hypokalaemia may prolong the effect of non-depolarising muscle relaxants; NSAIDs antagonise thiazides. [[K3 s. 330]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Kinetics</th><th>Bendroflumethiazide</th><th>Chlorothiazide</th></tr></thead>
    <tbody>
      <tr><td>Absorption</td><td>Good</td><td>Incomplete and variable</td></tr>
      <tr><td>Onset (oral)</td><td colspan="2">Within 90 minutes</td></tr>
      <tr><td>Duration</td><td>18–24 hours</td><td>Half as long</td></tr>
      <tr><td>Elimination</td><td>70% metabolised in the liver to active metabolites; the rest excreted unchanged in urine</td><td>Poorly lipid soluble; excreted by the kidney without metabolism</td></tr>
    </tbody>
  </table></div>
  <p class="small muted">The differences between the drugs lie in the rate of absorption (lipid solubility) and in the onset and duration of action (tubular handling). [[K3 s. 328]] [[K3 s. 330]]</p>
</section>

<section class="wrap blk ders-sec" id="a22-loop">
  <h2>Loop diuretics</h2>
  <p class="intro">Furosemide and bumetanide (carboxylic acid derivatives) inhibit Na⁺ and Cl⁻ reabsorption in the thick ascending limb of the loop of Henle and, to a lesser extent, in the early distal tubule. [[K3 s. 330]] The countercurrent multiplier is disrupted, the medulla loses its hypertonicity and water reabsorption in the collecting system falls. [[K3 s. 330]] Because this segment has a large capacity for NaCl reabsorption, the effect is marked. [[K3 s. 330]]</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Effect</th><th>Thiazide</th><th>Loop</th></tr></thead>
    <tbody>
      <tr><th>Renal blood flow</th><td>Decreases. [[K3 s. 329]]</td><td>Increases; blood is redirected to the outer cortex. [[K3 s. 330]]</td></tr>
      <tr><th>Ca²⁺ excretion</th><td>Decreases; hypercalcaemia may develop. [[K3 s. 329]]</td><td>Increases; hypocalcaemia may develop. [[K3 s. 330]]</td></tr>
      <tr><th>Glucose</th><td>Tends to rise, especially in diabetes. [[K3 s. 329]]</td><td>Hyperglycaemia is less common. [[K3 s. 330]]</td></tr>
      <tr><th>Lipids</th><td>Cholesterol and triglycerides increase. [[K3 s. 329]]</td><td>Both increase; they usually return to normal with long-term treatment. [[K3 s. 330]]</td></tr>
      <tr><th>Hearing</th><td>Not stated. [[K3 s. 329–330]]</td><td>Rapid administration of high doses increases the risk of deafness, particularly in patients with renal failure or those taking aminoglycosides. Bumetanide is less ototoxic but may cause myalgia. [[K3 s. 330–331]]</td></tr>
    </tbody>
  </table></div>
  <div class="viz"><div class="viz-head"><h3>How does urinary calcium excretion change?</h3></div><div data-viz="a22_kars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The Ca²⁺ particles in the urine show relative excretion. [[K3 s. 329–331]]</p></div>
  <ul class="ozet">
    <li><b>Use.</b> Peripheral and pulmonary oedema in severe heart failure; chronic and acute renal failure. [[K3 s. 330]]</li>
    <li><b>Cardiovascular.</b> Arteriolar vasodilatation reduces systemic vascular resistance. [[K3 s. 330]] In acute pulmonary oedema, preload and dyspnoea fall before diuresis. [[K3 s. 330]]</li>
    <li><b>Biochemical.</b> Like thiazides, loop diuretics can cause hyponatraemia, hypokalaemia, hypomagnesaemia and hypochloraemic alkalosis. [[K3 s. 330]] Hyperuricaemia sometimes occurs, and gout is seen occasionally. [[K3 s. 330]]</li>
    <li><b>Interaction.</b> Lithium levels may rise. [[K3 s. 331]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Kinetics</th><th>Furosemide</th><th>Bumetanide</th></tr></thead>
    <tbody>
      <tr><td>Oral bioavailability</td><td>65%</td><td>95%</td></tr>
      <tr><td>Protein binding</td><td colspan="2">> 95%</td></tr>
      <tr><td>Excretion</td><td colspan="2">Largely unchanged in urine</td></tr>
    </tbody>
  </table></div>
  <p class="small muted">Both are well absorbed from the gut. [[K3 s. 331]]</p>
</section>

<section class="wrap blk ders-sec" id="a22-tutucu">
  <h2>Potassium-sparing diuretics and aldosterone antagonists</h2>
  <p class="intro">Both disrupt the mechanism that couples Na⁺ reabsorption to K⁺ excretion in the distal tubule; the diuresis is weak and K⁺ is retained. [[K3 s. 331]]</p>
  <div class="viz"><div class="viz-head"><h3>In the distal tubule cell, Na⁺ enters and K⁺ leaves</h3></div><div data-viz="a22_aldo"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Ion fluxes are shown qualitatively. [[K3 s. 331]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Amiloride</span><p style="margin-top:8px">A weak diuretic; often given with loop diuretics to prevent hypokalaemia. [[K3 s. 331]] It blocks Na⁺/K⁺ exchange in the distal convoluted tubule. [[K3 s. 331]] Hyperkalaemia sometimes develops. [[K3 s. 331]] It is poorly absorbed from the gut, minimally protein bound and not metabolised. [[K3 s. 331]]</p></div>
    <div class="card"><span class="tag clin">Spironolactone</span><p style="margin-top:8px">A competitive aldosterone antagonist; only an oral preparation exists. [[K3 s. 331]] Parenteral potassium canrenoate is converted to canrenone, which is also a metabolite of spironolactone. [[K3 s. 331]] The effect takes several days to develop. [[K3 s. 331]] It is used in ascites, nephrotic syndrome and Conn’s syndrome. [[K3 s. 331]]</p></div>
  </div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Spironolactone side effects.</b> Hyperkalaemia is commonest in renal impairment; ACE inhibitors also increase the risk of hyperkalaemia by lowering aldosterone levels. [[K3 s. 332]] Hyponatraemia may occur. [[K3 s. 332]] Through its antiandrogenic effect it causes gynaecomastia in men and menstrual irregularity in women. [[K3 s. 332]] It is contraindicated in Addison’s disease. [[K3 s. 332]]</li>
    <li><b>Spironolactone kinetics.</b> Incompletely absorbed from the gut, highly protein bound, rapidly metabolised and excreted in urine. [[K3 s. 332]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a22-mannitol">
  <h2>Osmotic diuretic: mannitol</h2>
  <p class="intro">Mannitol is a polyhydric alcohol derived from a carbohydrate. [[K3 s. 332]] It is freely filtered at the glomerulus and not reabsorbed; by raising the osmolality of the filtrate it increases urine volume. [[K3 s. 332]]</p>
  <div class="viz"><div class="viz-head"><h3>With an intact and with a damaged blood–brain barrier</h3></div><div data-viz="a22_mannitol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 332]]</p></div>
  <ul class="ozet">
    <li><b>Use.</b> To reduce ICP in cerebral oedema or neurosurgery; to protect renal function perioperatively in jaundiced patients and in major vascular surgery. [[K3 s. 332]]</li>
    <li><b>Preparation and dose.</b> A 10% or 20% solution in water. [[K3 s. 332]] For raised ICP, 1 g/kg initially, then 0.1–0.2 g/kg. [[K3 s. 332]] If serum osmolality exceeds 320 mOsm/kg, no further dose is given because of the risk of renal failure. [[K3 s. 332]]</li>
    <li><b>Cardiovascular.</b> Circulating volume, preload and cardiac output initially increase; heart failure may be precipitated in a susceptible patient. [[K3 s. 332]]</li>
    <li><b>Renal.</b> The osmotic diuresis may reduce intravascular volume; renal blood flow increases. [[K3 s. 332]]</li>
    <li><b>CNS.</b> ICP falls acutely; with prolonged administration this effect does not persist. [[K3 s. 332]] The rate of CSF formation may decrease. [[K3 s. 332]] Allergic reactions are rare. [[K3 s. 332]]</li>
    <li><b>Kinetics.</b> Very poorly absorbed from the gut; given IV, it distributes throughout the extracellular fluid. [[K3 s. 333]] Because it is not reabsorbed, its elimination half-life is 100 minutes; it is not significantly metabolised. [[K3 s. 333]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The 320 mOsm/kg threshold is not an absolute stopping rule on its own; renal function and volume status are also monitored while mannitol is given.</div>
</section>

<section class="wrap blk ders-sec" id="a22-ka">
  <h2>Carbonic anhydrase inhibitor: acetazolamide</h2>
  <p class="intro">Acetazolamide is a weak diuretic; it is used more often for prophylaxis against mountain sickness. [[K3 s. 333]] It inhibits carbonic anhydrase non-competitively in the proximal tubule. [[K3 s. 333]]</p>
  <div class="viz"><div class="viz-head"><h3>What happens to H⁺ and HCO₃⁻ when the enzyme is inhibited?</h3></div><div data-viz="a22_ka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 333]]</p></div>
  <ul class="ozet">
    <li><b>Biochemical.</b> Na⁺ and water excretion increase slightly and the driving force for K⁺ secretion grows. [[K3 s. 333]] The urine is alkaline even in the presence of hyperchloraemic acidosis. [[K3 s. 333]]</li>
    <li><b>Eye.</b> It inhibits aqueous humour production; the book states it is used as eye drops in glaucoma. [[K3 s. 333]]</li>
    <li><b>Kinetics.</b> Oral bioavailability above 95%; highly protein bound, excreted unchanged in urine. [[K3 s. 333]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> In glaucoma acetazolamide is given systemically (orally); the carbonic anhydrase inhibitor used as eye drops is dorzolamide.</div>
</section>

<section class="wrap blk ders-sec" id="a22-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far22-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far22-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far22-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a22-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient taking furosemide and bendroflumethiazide for heart failure presents for surgery. Describe the sites of action of these drugs and the side effects that matter in anaesthesia.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Thiazides inhibit Na⁺/Cl⁻ reabsorption in the early distal tubule, loop diuretics in the thick ascending limb. [[K3 s. 328]] [[K3 s. 330]]</li>
    <li>Na⁺ reaching the distal tubule is exchanged for K⁺ and H⁺: hypokalaemia and hypochloraemic alkalosis. [[K3 s. 328]] [[K3 s. 330]]</li>
    <li>Hypokalaemia may prolong the effect of non-depolarising muscle relaxants; dangerous arrhythmias may be triggered with digoxin. [[K3 s. 329–330]]</li>
    <li>Hyponatraemia, hypomagnesaemia; Ca²⁺ rises with thiazides and falls with loop diuretics. [[K3 s. 329–330]]</li>
    <li>Glucose and lipids may rise; rapid high-dose furosemide may cause deafness. [[K3 s. 329–330]]</li>
    <li>Metolazone shows strong synergy with a loop diuretic; NSAIDs antagonise thiazides, and lithium levels rise with loop diuretics. [[K3 s. 328]] [[K3 s. 330–331]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw a nephron and mark the sites of action of the diuretic groups: proximal tubule (acetazolamide), thick ascending limb (loop), early distal tubule (thiazide), distal tubule (amiloride, spironolactone); mannitol is filtered at the glomerulus and not reabsorbed in the tubule. [[K3 s. 328–333]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why does spironolactone produce only limited diuresis? Why may mannitol be harmful in head injury? How does acetazolamide work in mountain sickness? [[K3 s. 331–333]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a22-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Thiazides inhibit Na⁺/Cl⁻ reabsorption in the early distal tubule and loop diuretics in the thick ascending limb; both cause hypokalaemic, hypochloraemic alkalosis. [[K3 s. 328]] [[K3 s. 330]]</li>
    <li>Thiazides and loop diuretics have opposite effects on renal Ca²⁺ excretion and on renal blood flow. [[K3 s. 329–330]]</li>
    <li>Amiloride and spironolactone are weak diuretics and retain K⁺; spironolactone is antiandrogenic. [[K3 s. 331–332]]</li>
    <li>Mannitol is filtered and not reabsorbed; with an intact blood–brain barrier it draws water out of the brain. [[K3 s. 332]]</li>
    <li>Acetazolamide reduces H⁺ excretion: alkaline urine, metabolic acidosis. [[K3 s. 333]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="22"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/21b">← 21b · Colloids, bicarbonate, minerals and nutrition</a><a href="#/dersler/farmakoloji/23a">Next: 23a · Bacteria and the principles of antibiotic therapy →</a></nav>
</section>`,
};
