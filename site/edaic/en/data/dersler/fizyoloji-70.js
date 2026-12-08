/* Fizyoloji Bölüm 70 · Asit–baz fizyolojisi (K1 İngilizce baskı s. 329–337).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz70-1'] = {
  no: 1, kok: 'For acid–base chemistry and the Henderson–Hasselbalch equation:', kagit: 'Paper A · physiology, Chapter 70', kaynak: '[[K1 s. 329–330]]',
  onermeler: [
    { t: 'A strong acid is an acid that dissociates only partially in solution.', d: false, n: 'False. A strong acid dissociates completely in solution; it is a weak acid that dissociates partially. [[K1 s. 329]]' },
    { t: 'A fall in arterial pH from 7.4 to 7.0 raises the H⁺ concentration from 40 to 100 nmol/L.', d: true, n: 'True. Because pH is logarithmic, a fall of 0.4 units means that [H⁺] more than doubles. [[K1 s. 329]]' },
    { t: 'The lower the pKa of an acid, the stronger the acid.', d: true, n: 'True. A high Ka means more dissociation, that is, more free H⁺; because pKa = −log₁₀Ka, a low pKa indicates a strong acid. [[K1 s. 330]]' },
    { t: 'The pKa of the HCO₃⁻/H₂CO₃ equilibrium is 7.4.', d: false, n: 'False. The pKa is 6.1; 7.4 is the normal plasma pH. [[K1 s. 330]]' },
    { t: 'Putting HCO₃⁻ 24 mmol/L and PaCO₂ 5.3 kPa into the Henderson–Hasselbalch equation gives a pH of 7.4.', d: true, n: 'True. pH = 6.1 + log₁₀[24 / (0.23 × 5.3)] ≈ 7.4. [[K1 s. 330]]' },
  ],
};
VERI.sorular['fiz70-2'] = {
  no: 2, kok: 'For acid–base disorders, base excess and anion gap:', kagit: 'Paper A · physiology, Chapter 70', kaynak: '[[K1 s. 330–332]]',
  onermeler: [
    { t: 'Base excess is negative in metabolic acidosis.', d: true, n: 'True. BE is negative in metabolic acidosis and positive in metabolic alkalosis; the normal range is −2 to +2 mEq/L. [[K1 s. 331]]' },
    { t: 'CO₂ insufflation in laparoscopy is a cause of metabolic acidosis.', d: false, n: 'False. Exogenous CO₂ is a volatile acid and causes hypercapnic (respiratory) acidosis. [[K1 s. 331]]' },
    { t: 'Chronic gastrointestinal HCO₃⁻ loss causes a high anion gap metabolic acidosis.', d: false, n: 'False. GI loss of HCO₃⁻ and renal tubular acidosis are causes of normal anion gap metabolic acidosis. [[K1 s. 332]]' },
    { t: 'Hypoalbuminaemia lowers the anion gap; for this reason a metabolic acidosis may be missed.', d: true, n: 'True. Albumin is the main unmeasured anion; in an intensive care patient a metabolic acidosis may be present even though the anion gap looks normal. [[K1 s. 332]]' },
    { t: 'The metabolism of citrate in massive transfusion causes metabolic acidosis.', d: false, n: 'False. Citrate is metabolised to HCO₃⁻ and causes metabolic alkalosis. [[K1 s. 331]]' },
  ],
};
VERI.sorular['fiz70-3'] = {
  no: 3, kok: 'For the regulation of pH and the consequences of acid–base disorders:', kagit: 'Paper A · physiology, Chapter 70', kaynak: '[[K1 s. 333–336]]',
  onermeler: [
    { t: 'About 80% of filtered HCO₃⁻ is reabsorbed in the collecting duct.', d: false, n: 'False. About 80% is reabsorbed in the proximal convoluted tubule, independent of plasma pH; the remainder is reabsorbed in the distal tubule and collecting duct. [[K1 s. 333–334]]' },
    { t: 'The body can eliminate fixed acids only through renal filtration and excretion.', d: true, n: 'True. Fixed acids such as phosphoric, sulphuric and keto acids cannot be excreted by the lung. [[K1 s. 333]]' },
    { t: 'Alkalosis increases the fraction of ionised Ca²⁺ in plasma.', d: false, n: 'False. In alkalosis more Ca²⁺ binds to albumin, the ionised fraction falls and effective hypocalcaemia develops; in acidosis H⁺ displaces Ca²⁺ from albumin and increases the ionised fraction. [[K1 s. 335]]' },
    { t: 'For each 1 °C fall in body temperature, blood pH rises by about 0.015.', d: true, n: 'True. In hypothermia the solubility of CO₂ in blood also increases and PaCO₂ falls. [[K1 s. 336]]' },
    { t: 'When acidosis and hypercapnia are present together, the increase in alveolar ventilation is about double that produced by acidosis alone.', d: true, n: 'True. Hypercapnia strongly stimulates both peripheral and central chemoreceptors. [[K1 s. 333]]' },
  ],
};

const D70_NAV = [
  ['d70-ph', 'Acid, base, pH'], ['d70-hh', 'Henderson–Hasselbalch'], ['d70-sinif', 'Disorders'], ['d70-be', 'Base excess'],
  ['d70-ag', 'Anion gap'], ['d70-tampon', 'Buffers'], ['d70-solunum', 'Respiratory regulation'], ['d70-hco3', 'Kidney: HCO₃⁻'],
  ['d70-amonyak', 'Ammoniagenesis'], ['d70-sistem', 'Systemic effects'], ['d70-elektrolit', 'Electrolytes, CNS, bone'],
  ['d70-isi', 'Temperature and pH'], ['d70-stewart', 'Stewart approach'],
  ['d70-p1', 'Part I'], ['d70-p2', 'Part II'], ['d70-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/70'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 6 · Chapter 70', baslik: 'Acid–base physiology',
  lede: 'Body pH is held in the narrow range of 7.35–7.45; buffers act immediately, the lung within minutes and the kidney within days. This chapter covers classifying the disorders, base excess, the anion gap and the Stewart approach. [[K1 s. 329–337]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D70_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d70-ph">
  <h2>Acid, base and pH</h2>
  <p class="intro">An acid is a substance that donates protons (H⁺), a base one that accepts protons; pH is the logarithmic measure of the free H⁺ concentration. [[K1 s. 329]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How much does H⁺ change when pH changes?</h3></div>
    <div data-viz="f70_ph"></div>
    <p class="viz-cap" aria-live="polite"><b>pH 7.40.</b> [H⁺] 40 nmol/L: normal body pH. Move the pH slider. [[K1 s. 329]]</p>
    <p class="viz-foot">[H⁺] values are calculated from the definition pH = −log₁₀[H⁺]; 40 and 100 nmol/L are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The word "acid" comes from the Latin <i>acidus</i> (sour). Early chemists defined an acid as a substance whose aqueous solution tastes sour, turns litmus red and releases flammable hydrogen gas with some metals, and a base as one whose solution tastes bitter, turns litmus blue and forms a salt with an acid. [[K1 s. 329]]</p>
    <p><b>Brønsted–Lowry:</b> in aqueous solution an acid–base reaction is the transfer of H⁺ from one molecule to another. In the reaction HA + B ⇌ BH⁺ + A⁻, HA is the acid, B the base, BH⁺ the conjugate acid and A⁻ the conjugate base. A <b>strong acid</b> dissociates completely in solution, a <b>weak acid</b> only partially. [[K1 s. 329]]</p>
    <p><b>pH = −log₁₀[H⁺]</b>; it has no unit. Because the scale is logarithmic, a small change in pH is a large change in [H⁺]: a fall from 7.4 to 7.0 more than doubles [H⁺]. If the arterial pH is &lt; 7.35 there is <b>acidaemia</b>, if it is &gt; 7.45 there is <b>alkalaemia</b>. [[K1 s. 329]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-hh">
  <h2>Ka, pKa and the Henderson–Hasselbalch equation</h2>
  <p class="intro">The pKa tells how far a weak acid dissociates; the Henderson–Hasselbalch equation relates pH to the pKa and the ratio of conjugate base to acid. [[K1 s. 329–330]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>pH from HCO₃⁻ and PaCO₂</h3></div>
    <div data-viz="f70_hh"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal plasma.</b> HCO₃⁻ 24 mmol/L, PaCO₂ 5.3 kPa: 6.1 + log₁₀(24 / 1.22) ≈ 7.4. Change the HCO₃⁻ or the PaCO₂. [[K1 s. 330]]</p>
    <p class="viz-foot">The pH is calculated from the equation; there is no compensation in this model, and the two values are changed independently.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Ka</b> is the ionisation constant of the equilibrium HA ⇌ H⁺ + A⁻: when the forward (k₁) and reverse (k₂) reaction rates are equal, Ka = k₁/k₂ = [H⁺][A⁻]/[HA]. <b>pKa = −log₁₀Ka</b>; it equals the pH when the acid and conjugate base forms are at equal concentration, and it is mostly used to describe weak acids. A high Ka (low pKa) means more dissociation and a stronger acid, a low Ka (high pKa) a weaker acid; a small fall in pKa greatly increases acidity. [[K1 s. 329–330]]</p>
    <p>Taking the negative logarithm of [H⁺] = Ka·[HA]/[A⁻] gives the equation: <b>pH = pKa + log₁₀([conjugate base]/[acid])</b>. [[K1 s. 330]]</p>
    <p>The most important physiological buffer is the <b>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</b> system: H₂CO₃ is the acid, water the base, HCO₃⁻ the conjugate base and H₃O⁺ the conjugate acid. The pKa is 6.1 and [H₂CO₃] is related to PaCO₂ (kPa) by the solubility coefficient 0.23: <b>pH = 6.1 + log₁₀(HCO₃⁻ / (0.23 × PaCO₂))</b>. [[K1 s. 330]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-sinif">
  <h2>Classification of acid–base disorders</h2>
  <p class="intro">Acid–base disorders fall into four classes according to the direction of the pH change (acidosis or alkalosis) and its origin (respiratory or metabolic). [[K1 s. 330]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The four disorders: primary change, causes, compensation</h3></div>
    <div data-viz="f70_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Respiratory acidosis.</b> V̇A falls: pH &lt; 7.35, PaCO₂ &gt; 6.0 kPa. When it lasts for days, the kidney increases HCO₃⁻ reabsorption. Select a disorder. [[K1 s. 330–331]]</p>
    <p class="viz-foot">Schematic; the thresholds and the lists of causes are from the book, the arrow lengths are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The acid of respiratory origin is CO₂; because it can be eliminated as a gas it is called a <b>volatile acid</b>. Acids that cannot be eliminated as a gas, such as lactic acid, are <b>fixed acids</b>. [[K1 s. 330]]</p>
    <p><b>Respiratory acidosis</b> arises from hypoventilation: depression of the respiratory centre (opioid, obesity hypoventilation syndrome), neuromuscular disease (Guillain–Barré, myasthenia gravis), chest wall disorders (flail chest), airway disease (asthma, COPD) and parenchymal disease (ARDS). In anaesthesia, inadequate mechanical ventilation (deliberate permissive hypercapnia in ARDS), increased CO₂ production in malignant hyperthermia and an external CO₂ load (rebreathing of expired gas, insufflation in laparoscopy) also cause hypercapnic acidosis. An HCO₃⁻ of &gt; 26 mmol/L through metabolic compensation is seen in COPD, ARDS and obesity hypoventilation. [[K1 s. 330–331]]</p>
    <p><b>Metabolic acidosis</b> is an increase in endogenous (lactic acid) or exogenous (salicylate) fixed acid; because the acid is buffered by HCO₃⁻, the HCO₃⁻ is &lt; 22 mmol/L and the pH &lt; 7.35. The lung rapidly increases V̇A and lowers PaCO₂ (respiratory compensation). <b>Respiratory alkalosis</b> (PaCO₂ &lt; 4.7 kPa, pH &gt; 7.45) occurs through central causes (head injury, pain, anxiety, progesterone in pregnancy, salicylate poisoning), through peripheral chemoreceptor stimulation in hypoxaemia (high altitude), through J receptor stimulation in pulmonary embolism and oedema, and through excessive mechanical ventilation. <b>Metabolic alkalosis</b> (HCO₃⁻ &gt; 26 mmol/L without a primary respiratory acidosis) develops through exogenous alkali (sodium bicarbonate, citrate converted to HCO₃⁻ in massive transfusion) or through loss of endogenous acid (severe vomiting, nasogastric drainage; via the kidney with diuretics). [[K1 s. 331]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book describes metabolic alkalosis as the rarest of the main disorders; yet it is one of the commonest acid–base disorders in hospital patients, especially surgical and intensive care patients (nasogastric drainage, diuretics, transfusion).</div>
</section>

<section class="wrap blk ders-sec" id="d70-be">
  <h2>Base excess</h2>
  <p class="intro">In a mixed disorder the Henderson–Hasselbalch approach cannot separate the metabolic and respiratory components; base excess (BE) gives the metabolic component as a number. [[K1 s. 331]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How is BE defined and how is it used?</h3></div>
    <div data-viz="f70_be"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Sample.</b> A blood sample is taken. Press "Next". [[K1 s. 331]]</p>
    <p class="viz-foot">Schematic titration; the pH 7.2, BE −8 mEq/L and lactate 3 mmol/L in the example case are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>BE is the amount of acid or base that must be added to bring the blood to pH 7.40 after correction to a PaCO₂ of 5.3 kPa and a temperature of 37 °C. In this way the respiratory component is removed from the calculation: in blood with a pH of 7.40 and a PaCO₂ of 5.3 kPa the BE is 0; it is negative in metabolic acidosis and positive in metabolic alkalosis. The normal range is −2 to +2 mEq/L. [[K1 s. 331]]</p>
    <p>BE is useful in looking for the cause of a metabolic acidosis. In a patient with pneumonia and a pH of 7.2, BE −8 mEq/L and lactate 3 mmol/L, lactate accounts for only 3 mEq/L of the deficit; there must be another source of acid for the remaining 5 mEq/L. According to the history this may be acute kidney injury, in which fixed acids cannot be excreted. [[K1 s. 331]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-ag">
  <h2>Anion gap</h2>
  <p class="intro">The anion gap is the apparent difference between the measured cations and the measured anions and is used to distinguish the cause of a metabolic acidosis. [[K1 s. 331–332]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cation and anion columns: why does the gap widen or narrow?</h3></div>
    <div data-viz="f70_ag"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10–20 mEq/L; the gap is filled by unmeasured anions such as sulphate, phosphate and plasma proteins. Select a condition. [[K1 s. 332]]</p>
    <p class="viz-foot">The column heights are representative; only the normal range of 10–20 mEq/L is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The blood gas analyser measures only the commonest ions: <b>anion gap = (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻)</b>, normally 10–20 mEq/L. [[K1 s. 332]]</p>
    <p><b>High anion gap</b> metabolic acidosis is due to an increase in endogenous anions (lactic acid in anaerobic metabolism, fixed acids that accumulate in acute kidney injury, keto acids in diabetic ketoacidosis) or to exogenous anions (salicylate, ethanol, methanol, ethylene glycol). <b>Normal anion gap</b> metabolic acidosis is much rarer: chronic gastrointestinal HCO₃⁻ loss or renal tubular acidosis. [[K1 s. 332]]</p>
    <p>The main unmeasured anion is albumin. Hypoalbuminaemia, which is common in intensive care, lowers the anion gap; for this reason the gap may look normal in a patient with a metabolic acidosis and the acidosis may be missed. [[K1 s. 332]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Ethanol itself is not an anion; with alcohol use it is alcoholic ketoacidosis and lactate that widen the gap. In methanol and ethylene glycol poisoning too, it is the acid metabolites (formate, glycolate, oxalate) that widen the gap.</div>
</section>

<section class="wrap blk ders-sec" id="d70-tampon">
  <h2>Regulation of pH: buffers</h2>
  <p class="intro">pH is maintained by three mechanisms: buffers act immediately, respiration within minutes and the kidney within days; because acidosis is much commoner than alkalosis, all three mainly limit the harm of acidosis. [[K1 s. 332]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The HCO₃⁻ buffer: why is it good against acid and weak against alkali?</h3></div>
    <div data-viz="f70_tampon"></div>
    <p class="viz-cap" aria-live="polite"><b>pH 7.4.</b> We are 1.3 units above the pKa of 6.1: most of the system is in the HCO₃⁻ form, ready to bind added H⁺. Press "Add acid" or "Add base". [[K1 s. 332]]</p>
    <p class="viz-foot">The curve is drawn from the Henderson–Hasselbalch equation (pKa 6.1); it behaves like a closed system, and elimination of CO₂ by the lung is not shown.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Buffer</th><th>Site</th><th>The book's emphasis</th></tr></thead>
    <tbody>
      <tr><td><b>H₂CO₃/HCO₃⁻</b></td><td>Extracellular</td><td>The most important extracellular buffer: HCO₃⁻ is plentiful in plasma and CO₂ can be eliminated by the lung. Because the pKa is 6.1, at pH 7.4 it is a good buffer against acid and a weak buffer against alkali.</td></tr>
      <tr><td><b>Haemoglobin</b></td><td>Extracellular (blood)</td><td>Histidine side chains bind H⁺; deoxyhaemoglobin binds better than oxyhaemoglobin (Haldane effect, Chapter 9).</td></tr>
      <tr><td><b>Phosphate (H₂PO₄⁻/HPO₄²⁻)</b></td><td>Intracellular, urine</td><td>It is insignificant extracellularly because there is little of it there; it is important in intracellular fluid and urine, where the concentration is high.</td></tr>
      <tr><td><b>Proteins</b></td><td>Intracellular</td><td>Amine side chains buffer acid and carboxyl side chains buffer alkali. The role of plasma proteins is small; the concentration is high within cells.</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>A buffer is a substance that, when acid or base is added to plasma, rapidly resists the change in pH according to Le Chatelier's principle. Buffers are salts of weak acids or bases: they release H⁺ when a stronger base is added and bind H⁺ when a stronger acid is added. A mild physiological alkalosis is expected in pregnancy (Chapter 82). [[K1 s. 332]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-solunum">
  <h2>Respiratory regulation</h2>
  <p class="intro">PaCO₂ is inversely proportional to alveolar ventilation and determines pH: when V̇A rises the pH rises, when it falls the pH falls; the respiratory centre responds to a disturbance of pH within minutes. [[K1 s. 332–333]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Stimulus, sensor and ventilatory response</h3></div>
    <div data-viz="f70_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>Metabolic acidosis.</b> The carotid bodies sense the acidosis; V̇A increases in proportion to the degree of acidosis, mainly through an increase in tidal volume (Kussmaul breathing). Select a stimulus. [[K1 s. 333]]</p>
    <p class="viz-foot">Schematic; only the "double" ratio is from the book, the other bar lengths are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In metabolic acidosis the respiratory rate changes little and the tidal volume increases; this pattern of breathing, which is common in diabetic ketoacidosis, is called <b>Kussmaul breathing</b> (chemoreceptors: Chapter 22). Hypercapnia is sensed by both peripheral and central chemoreceptors and is a potent stimulus: when acidosis and hypercapnia are present together, the increase in V̇A is double that of acidosis alone. [[K1 s. 333]]</p>
    <p>Alkalaemia reduces stimulation of the carotid bodies, but V̇A falls only to a limited extent: ventilation must continue in order to maintain PAO₂. [[K1 s. 333]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-hco3">
  <h2>Kidney: fixed acid excretion and HCO₃⁻ reabsorption</h2>
  <p class="intro">Over days the kidney corrects a pH disturbance in three ways: it excretes fixed acids, it reabsorbs filtered HCO₃⁻ in a controlled manner, and it makes new HCO₃⁻ by ammoniagenesis. [[K1 s. 333]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>HCO₃⁻ reabsorption in the proximal tubule: five steps</h3></div>
    <div data-viz="f70_pct"></div>
    <p class="viz-cap" aria-live="polite"><b>Start.</b> HCO₃⁻ is freely filtered at the glomerulus but cannot cross the apical membrane of the tubule directly. Press "Next". [[K1 s. 333]]</p>
    <p class="viz-foot">Schematic PCT cell; the step numbers are the same as in Figure 70.1 of the book, and the stoichiometry of the transporters is not shown.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Fixed acid excretion.</b> The only way of eliminating phosphoric, sulphuric and keto acids is renal filtration and excretion. [[K1 s. 333]]</p>
    <p><b>HCO₃⁻ reabsorption.</b> About 80% of filtered HCO₃⁻ is reabsorbed in the proximal convoluted tubule (PCT), independent of plasma pH. The H⁺ secreted into the lumen combines with HCO₃⁻; the CO₂ formed with the help of carbonic anhydrase (CA) on the brush border is lipid-soluble and so enters the cell, where CA carries out the reverse reaction. H⁺ secretion occurs by secondary active transport: the Na⁺/H⁺ antiporter uses the Na⁺ gradient established by the basolateral Na⁺/K⁺-ATPase; HCO₃⁻ leaves into the blood via the sodium bicarbonate cotransporter. The net result is that the HCO₃⁻ in the filtrate has been returned to the blood. [[K1 s. 333–334]]</p>
    <p>The remaining HCO₃⁻ is reabsorbed in the distal convoluted tubule and collecting ducts by type A intercalated cells and principal cells, again by a similar route that relies on H⁺ secretion. Normally almost all of the filtered HCO₃⁻ is reabsorbed; in alkalaemia less is reabsorbed, urinary HCO₃⁻ increases and urinary pH rises. [[K1 s. 334]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-amonyak">
  <h2>Ammoniagenesis</h2>
  <p class="intro">In acidosis the kidney produces from glutamine both new HCO₃⁻ and NH₄⁺, which is excreted in the urine; it excretes H⁺ with a very high capacity even into acidic filtrate. [[K1 s. 334]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the liver to the collecting duct: the path of NH₄⁺</h3></div>
    <div data-viz="f70_nh4"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Liver.</b> In acidosis the liver produces glutamine instead of converting NH₄⁺ and HCO₃⁻ to urea. Press "Next". [[K1 s. 334]]</p>
    <p class="viz-foot">Schematic nephron; the numbers of molecules are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Glutamine reaches the PCT cells in the blood and is broken down into NH₄⁺ and HCO₃⁻. NH₄⁺ is secreted into the lumen in exchange for Na⁺ (again driven by the basolateral Na⁺/K⁺-ATPase), while HCO₃⁻ passes into the blood in exchange for Cl⁻ and corrects the acidosis. The kidney must then excrete the NH₄⁺: in the thick ascending limb of the loop of Henle NH₄⁺ is reabsorbed in place of K⁺ on the Na⁺/K⁺/2Cl⁻ transporter, in the medullary interstitium it loses an H⁺ to become NH₃, and it diffuses into the medullary collecting duct, which is permeable to NH₃. In sustained acidosis the abundant H⁺ in the tubular fluid binds NH₃ and re-forms NH₄⁺; because the collecting duct is not permeable to NH₄⁺, the NH₄⁺ is excreted in the urine. For each molecule of glutamine metabolised, one H⁺ is excreted into the filtrate. [[K1 s. 334]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-sistem">
  <h2>Systemic consequences: molecule, cardiovascular system and respiration</h2>
  <p class="intro">pH alters the function of enzymes, the ionisation of molecules and ion channels; the clinical effects are assessed system by system. [[K1 s. 334]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Heart, vessels and lung in acidosis and alkalosis</h3></div>
    <div data-viz="f70_etki"></div>
    <p class="viz-cap" aria-live="polite"><b>Mild acidosis.</b> Direct myocardial depression reduces stroke volume, but catecholamines released from the adrenal medulla offset it. Select a state or an organ. [[K1 s. 334]]</p>
    <p class="viz-foot">Schematic; only the pH 7.0 threshold is from the book, the arrow thicknesses are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Molecular level.</b> Outside a narrow pH range enzymes are denatured; ionisation of molecules alters their passage across membranes, their shape and their function; when the permeability of the ion channels of the neuronal membrane changes, the resting membrane potential (RMP) and the action potential are affected. [[K1 s. 334]]</p>
    <p><b>Cardiovascular.</b> It is difficult to separate the effects of acidosis and of hypercapnia. Hypercapnia causes the adrenal medulla to release catecholamines. Below a pH of 7.0 the negative inotropy of acidosis outweighs the positive effect of adrenaline; increased parasympathetic outflow opposes the catecholamine effect on heart rate and causes bradycardia. Through these two effects cardiac output falls. [[K1 s. 334]]</p>
    <p>Ventricular ectopics and atrial fibrillation are common in acidosis, whatever its origin, because of increased adrenaline and electrolyte disturbance. [[K1 s. 334]] Acidosis constricts arterioles, whereas hypercapnia dilates many vascular beds such as skin and brain (the bounding pulse of the hypercapnic patient). Alkalosis increases the response of the myocardium to catecholamines, raising contractility and O₂ requirement; coronary vasoconstriction and a leftward shift of the oxyhaemoglobin curve reduce O₂ delivery. [[K1 s. 335]]</p>
    <p><b>Respiration.</b> The main effect of acidosis is an increase in V̇A: the carotid bodies stimulate the respiratory centre in the medulla at a low pH, and the central chemoreceptors do so in hypercapnia (Chapter 22). Acidosis shifts the oxyhaemoglobin curve to the right and alkalosis to the left (Chapter 8). Hypercapnia causes bronchodilatation through the direct effect of CO₂ on smooth muscle and bronchoconstriction through increased parasympathetic outflow; in the otherwise healthy hypercapnic patient the indirect effect predominates, and airway resistance and work of breathing increase. [[K1 s. 335]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-elektrolit">
  <h2>Electrolytes, central nervous system and bone</h2>
  <p class="intro">pH alters plasma K⁺ and ionised Ca²⁺; because CO₂ crosses easily into the brain, nervous system signs are particularly marked in respiratory disorders. [[K1 s. 335]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>K⁺ and ionised Ca²⁺ as pH changes</h3></div>
    <div data-viz="f70_kca"></div>
    <p class="viz-cap" aria-live="polite"><b>pH 7.40.</b> K⁺ at baseline; albumin-bound and ionised Ca²⁺ in balance. Move the pH slider. [[K1 s. 335]]</p>
    <p class="viz-foot">The baseline K⁺ of 4.0 mmol/L is representative; 0.6 mmol/L per 0.1 pH unit is from the book. The Ca²⁺ fractions are schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Potassium.</b> The hyperkalaemia that is common in acidosis can cause arrhythmias: each fall of 0.1 pH units raises plasma K⁺ by 0.6 mmol/L. It used to be thought that H⁺ was exchanged for intracellular K⁺; today it is thought that acidosis impairs the Na⁺/K⁺-ATPase and K⁺ leaks out of the cells. When plasma K⁺ is high, total body K⁺ is often depleted; if K⁺ is not replaced while the acidosis is being treated, hypokalaemia may develop. [[K1 s. 335]]</p>
    <p><b>Calcium.</b> Plasma Ca²⁺ exists in the biologically active ionised form and in a protein-bound, non-ionised form (Chapter 81). In acidosis H⁺ competes for the same binding sites on albumin, displaces Ca²⁺ and increases the ionised fraction; alkalosis reduces the ionised fraction and causes effective hypocalcaemia. Hypocalcaemia increases the Na⁺ permeability of the neuronal membrane and destabilises the RMP: spontaneous depolarisation of sensory receptors produces paraesthesia, and of motor neurons produces tetany. [[K1 s. 335]]</p>
    <p><b>CNS.</b> H⁺ cannot cross the blood–brain barrier because it is charged, whereas the highly lipid-soluble CO₂ does. Cerebral blood flow (CBF) is directly proportional to PaCO₂ between 3.5 and 8.0 kPa (Chapter 49); respiratory acidosis causes headache, confusion, impaired consciousness, extensor plantar responses and asterixis (CO₂ flapping tremor). Hypocapnoea causes an alkalosis in the brain; the RMP of neurons becomes unstable and respiratory alkalosis may trigger a seizure. <b>Bone.</b> In chronic metabolic acidosis bone phosphate is used up in buffering H⁺ and the bone is decalcified; in chronic renal failure this contributes to renal osteodystrophy. [[K1 s. 335]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The rule of 0.6 mmol/L per 0.1-unit fall in pH applies mostly to mineral (hyperchloraemic) metabolic acidosis. In organic acidoses such as lactic acidosis and ketoacidosis, and in respiratory acidosis, K⁺ changes much less.</div>
</section>

<section class="wrap blk ders-sec" id="d70-isi">
  <h2>Temperature and pH; hypothermic cardiopulmonary bypass</h2>
  <p class="intro">As temperature falls the dissociation of water decreases; blood pH rises and PaCO₂ falls, whereas the blood gas analyser always measures the sample at 37 °C. [[K1 s. 336]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Values measured at 37 °C and the true values at the patient's temperature</h3></div>
    <div data-viz="f70_isi"></div>
    <p class="viz-cap" aria-live="polite"><b>37 °C.</b> Measured and true values are the same: pH 7.40, PaCO₂ 5.3 kPa. Lower the temperature or select a bypass strategy. [[K1 s. 336]]</p>
    <p class="viz-foot">The pH change of 0.015/°C is from the book; the PaCO₂ curve is a representative interpolation through the points at 37 °C (5.3 kPa) and 27 °C (3.3 kPa).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In pure water the equilibrium H₂O ⇌ H⁺ + OH⁻ shifts to the left in the cold, free H⁺ falls and pH rises. The pH of blood also rises by 0.015 for each 1 °C fall; the solubility of CO₂ in blood increases and PaCO₂ falls. If the patient is near 37 °C the measured pH is close to the true one; in hypothermia, however, the pH measured at 37 °C is clearly lower than the true value and the PaCO₂ higher, and the values can be corrected mathematically. For example, in a patient at 27 °C, a pH of 7.4 and a PaCO₂ of 5.3 kPa measured at 37 °C become 7.55 and 3.3 kPa after correction. [[K1 s. 336]]</p>
    <p><b>Clinical importance.</b> In hypothermic cardiopulmonary bypass the PaCO₂, and so the pH, is determined by the perfusionist. In <b>pH-stat</b> CO₂ is added to the circuit and the values corrected to the patient's temperature are kept normal; it is claimed to offset the leftward shift in hypothermia and improve O₂ delivery. But the increased PaCO₂ dilates the cerebral vessels, increases CBF and abolishes cerebral autoregulation; the increased CBF may increase the embolic load and raise the risk of postoperative cognitive dysfunction and stroke. [[K1 s. 336]]</p>
    <p>In <b>alpha-stat</b> the alkaline shift due to hypothermia is allowed, the values measured at 37 °C are kept normal and a true pH of &gt; 7.45 is accepted; it is thought to preserve cerebral autoregulation and cellular electrochemical neutrality, and so enzyme function. Despite many studies, which is superior in hypothermic bypass and deep hypothermic circulatory arrest is uncertain. [[K1 s. 336]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-stewart">
  <h2>The Stewart approach</h2>
  <p class="intro">The traditional approach explains most clinical situations but falls short in the complex disorders of intensive care; the Stewart approach relates pH to three independent variables. [[K1 s. 336]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Stewart–Fencl–Story calculator</h3></div>
    <div data-viz="f70_stewart"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal values.</b> Na⁺ 140, Cl⁻ 102 mmol/L, albumin 42 g/L: both BDE values are 0. Change the values or load the intensive care case. [[K1 s. 337]]</p>
    <p class="viz-foot">The starting Na⁺ and Cl⁻ values are representative; the equations, 42 g/L and the case values are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The Stewart approach, developed in the 1980s, was academically sound but found too complex for routine use; with the simplified version of Story and colleagues in 2004 it attracted renewed interest in intensive care. There are three independent variables: <b>PaCO₂</b>, which depends on the balance of CO₂ production and alveolar ventilation; <b>strong ions</b>, which are always fully dissociated (Na⁺, K⁺, Cl⁻; in plasma strong cations outnumber strong anions and the difference is the <b>strong ion difference</b>); and the plasma proteins, which are partially dissociated and mostly albumin, that is <b>weak acids</b>. [[K1 s. 336]]</p>
    <p>The simple model is two equations: <b>BDE<sub>NaCl</sub> = [Na⁺] − [Cl⁻] − 38</b> (the base deficit excess for Na⁺/Cl⁻/free water, mEq/L) and <b>BDE<sub>Alb</sub> = 0.25 × (42 − [albumin, g/L])</b>. BDE<sub>NaCl</sub> is the Stewart equivalent of the traditional BE: &gt; 0 indicates alkalaemia, &lt; 0 acidaemia, and its magnitude is the degree of the disturbance. Because albumin is negatively charged, hypoalbuminaemia causes a metabolic alkalosis; BDE<sub>Alb</sub> gives its degree. These simple equations agree surprisingly well with the original Stewart equations. [[K1 s. 337]]</p>
    <p><b>Case.</b> In a patient ventilated for days who developed severe sepsis after a laparotomy for bowel perforation: pH 7.45, PaO₂ 12.1, PaCO₂ 5.0 kPa, HCO₃⁻ 26 mmol/L, Na⁺ 147, Cl⁻ 115 mmol/L, albumin 12 g/L. By Henderson–Hasselbalch there seems to be no disorder; yet BDE<sub>NaCl</sub> = −6 mEq/L shows a hyperchloraemic metabolic acidosis and BDE<sub>Alb</sub> = +7.5 mEq/L shows the alkalosis of severe hypoalbuminaemia. [[K1 s. 337]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics covered in MTF questions: the relationship between pH and [H⁺], the pKa, the Henderson–Hasselbalch equation and normal values, the thresholds and causes of the four disorders, base excess, the anion gap and the effect of hypoalbuminaemia, buffers, HCO₃⁻ reabsorption and ammoniagenesis, K⁺ and Ca²⁺ changes, temperature correction, pH-stat and alpha-stat, the Stewart equations. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz70-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz70-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz70-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d70-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Define pH. How does the body maintain pH against an added acid load? Describe how the kidneys reabsorb filtered HCO₃⁻."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opener. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> pH = −log₁₀[H⁺]; 7.4 = 40 nmol/L; at 7.0, 100 nmol/L. Acidaemia &lt; 7.35, alkalaemia &gt; 7.45. [[K1 s. 329]]</li>
    <li><b>Equation.</b> pH = 6.1 + log₁₀(HCO₃⁻ / (0.23 × PaCO₂)); 24 mmol/L and 5.3 kPa → 7.4. [[K1 s. 330]]</li>
    <li><b>Buffers (immediate).</b> Extracellular: HCO₃⁻ (plentiful, CO₂ eliminated by the lung, pKa 6.1 → good against acid), Hb histidines; intracellular: phosphate and proteins. [[K1 s. 332]]</li>
    <li><b>Respiration (minutes).</b> The carotid bodies sense acidosis, and the central and peripheral chemoreceptors sense hypercapnia; the increase in V̇A is mainly due to a rise in tidal volume (Kussmaul breathing). [[K1 s. 333]]</li>
    <li><b>Kidney (days).</b> Fixed acid excretion (the only route), HCO₃⁻ reabsorption, ammoniagenesis. [[K1 s. 333–334]]</li>
    <li><b>PCT mechanism.</b> H⁺ secretion by the Na⁺/H⁺ antiporter → CO₂ formed by CA in the lumen → diffusion into the cell → H⁺ + HCO₃⁻ formed by CA in the cell → HCO₃⁻ to the blood with Na⁺; 80% of the filtered load, independent of pH. [[K1 s. 333–334]]</li>
    <li><b>Ammoniagenesis.</b> Glutamine → NH₄⁺ + new HCO₃⁻; NH₃ binds H⁺ in the collecting duct and is trapped as NH₄⁺; one H⁺ is excreted per glutamine. [[K1 s. 334]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a rectangle with three compartments: tubular lumen, PCT cell, blood. In the lumen HCO₃⁻ + H⁺ → H₂CO₃ → CO₂ + H₂O (CA), an arrow for CO₂ into the cell, the reverse reaction in the cell (CA), the Na⁺/H⁺ antiporter apically, the Na⁺/K⁺-ATPase and the Na⁺–HCO₃⁻ cotransporter basolaterally; number the steps 1–5. [[K1 s. 333–334]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is base excess and how is it interpreted? What are the causes of a high anion gap acidosis, and how does hypoalbuminaemia affect the gap? How does acidosis change K⁺ and Ca²⁺? What is the difference between pH-stat and alpha-stat in hypothermic bypass? What are the independent variables of the Stewart approach? [[K1 s. 331–337]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>An acid is a proton donor, a base an acceptor; pH = −log₁₀[H⁺], 7.4 = 40 nmol/L; acidaemia &lt; 7.35, alkalaemia &gt; 7.45. A low pKa means a strong acid. [[K1 s. 329–330]]</li>
    <li>pH = 6.1 + log₁₀(HCO₃⁻ / (0.23 × PaCO₂)): 24 mmol/L and 5.3 kPa give 7.4. [[K1 s. 330]]</li>
    <li>Thresholds: respiratory acidosis PaCO₂ &gt; 6.0, alkalosis &lt; 4.7 kPa; metabolic acidosis HCO₃⁻ &lt; 22, alkalosis &gt; 26 mmol/L. [[K1 s. 330–331]]</li>
    <li>BE: the acid or base that brings blood corrected to a PaCO₂ of 5.3 kPa and 37 °C to pH 7.40; normal −2 to +2 mEq/L. Anion gap (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10–20 mEq/L; hypoalbuminaemia lowers the gap. [[K1 s. 331–332]]</li>
    <li>Buffers: HCO₃⁻ and Hb extracellularly, phosphate and proteins intracellularly; the lung corrects within minutes, the kidney within days. [[K1 s. 332–333]]</li>
    <li>Kidney: the only route of fixed acid excretion; 80% of HCO₃⁻ is reabsorbed in the PCT by CA and the Na⁺/H⁺ antiporter; ammoniagenesis excretes one H⁺ per glutamine and makes new HCO₃⁻. [[K1 s. 333–334]]</li>
    <li>Acidosis: below pH 7.0 cardiac output falls, arrhythmias are common, K⁺ rises by 0.6 mmol/L per 0.1-unit fall in pH, ionised Ca²⁺ rises; alkalosis causes effective hypocalcaemia, and respiratory alkalosis may cause seizures. CBF rises linearly with PaCO₂ between 3.5 and 8.0 kPa. [[K1 s. 334–335]]</li>
    <li>In cooled blood the pH rises by 0.015/°C and PaCO₂ falls; pH-stat adds CO₂, alpha-stat allows the alkaline shift. Stewart: BDE<sub>NaCl</sub> = Na⁺ − Cl⁻ − 38, BDE<sub>Alb</sub> = 0.25 × (42 − albumin). [[K1 s. 336–337]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="70"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/69">← Chapter 69 · Renal regulation of water and electrolyte balance</a>
    <a href="#/dersler/fizyoloji/ek70">Next: Supplementary lesson · Acid–base compensation: intracellular buffers, in vitro and in vivo buffer lines →</a>
  </nav>
</section>`,
};
